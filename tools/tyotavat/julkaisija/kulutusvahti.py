#!/usr/bin/env python3
"""KULUTUSVAHTI: löytää suuret hukkakäytöt Clauden käytöstä (omistaja 16.12.2026 klo 08.28, P-261216-2, S-55).

LaunchAgent fi.matkakirja.kulutusvahti ajaa neljästi päivässä (01.40, 07.40, 13.40, 19.40) ennen Johtajan katsausta.
Lukee kaikkien sessioiden lokit (~/.claude/projects), joten se EI riipu Claude-tilistä eikä mistään sessiosta.
Löydös → yksi PAATETTAVA-rivi Johtajan postiin (kk-posti), koko raportti kulutusvahti-raportti.md. Ei löydöstä → vain raportti.

  python3 -I kulutusvahti.py                 mittaa 24 h, kirjoittaa historian ja raportin, postittaa löydökset
  python3 -I kulutusvahti.py --ei-postia     sama ilman postia
  python3 -I kulutusvahti.py --tausta N      täyttää historian N edelliseltä vuorokaudelta (kerran)
  python3 -I kulutusvahti.py --tila          viimeisin ajo; paluuarvo 1, jos yli 8 h vanha (aloitus ja tilinvaihto)

M = miljoona painotettua tokenia: syöte 1, välimuistin kirjoitus 1,25/2, välimuistin luku 0,1, tuotos 5. Ei mallin hintaa.
"""
import collections, glob, json, os, re, statistics, sys, time
from datetime import datetime

T = os.path.dirname(os.path.abspath(__file__))
JUURI = os.environ.get("KV_JUURI", os.path.expanduser("~/.claude/projects"))
HIST = os.environ.get("KV_HIST", T + "/kulutusvahti-historia.tsv")
RAP = os.environ.get("KV_RAPORTTI", T + "/kulutusvahti-raportti.md")
ROOLIT = {"3d-selvittaja": "NS", "pelikoodari": "PK", "karttaseppa": "KS", "linssiseppa-2": "VS", "natiivi-ui": "NUI",
          "linnanrakentaja": "LAV", "julkaisija": "JU", "nahtavyysrakentaja": "NR", "asemataulu": "SUUNNITTELU",
          "posti": "POSTIVAHTI", "aanittaja": "ÄÄ", "chat": "CHAT", "sisaltokirjuri": "SK"}
TEKIJAT = ("NS", "PK", "KS", "VS", "NUI", "LAV", "JU", "NR", "ÄÄ", "SK")   # työn tekijät (nousu: summa vs. muiden tekijöiden mediaani)
# Rajat. Suhteelliset vertaavat roolin omaan 7 vrk:n mediaaniin, kiinteät pätevät aina.
R = dict(nousu=1.6, nousu_min=12.0,      # rooli kuluttaa yli 1,6 x tavallisensa ja yli 12 M
         fable=70.0,                     # Fable yhteensä 24 h (16.12. mitattu noin 97 M ennen muutoksia)
         tiedosto_lukuja=8, tiedosto_merkkia=300_000,   # sama tiedosto Readilla kerta toisensa jälkeen
         heratykset=130, heratys_m=8.0,  # taustaherätyksiä roolilla 24 h ja niiden hinta (KK 17.12. 02.1x: Postivahti ≤ 130/vrk)
         konteksti=220_000, konteksti_m=10.0,           # keskimääräinen konteksti kutsua kohti
         tulosteet=5_000_000,            # työkalujen tulosteet merkkeinä roolilla 24 h
         aloitus_kutsuja=10, aloitus_osuus=0.30, aloitus_n=8,
         alku5=80_000, alku5_n=2)   # KK:N PÄÄTÖS 17.12. 13.20: konteksti keskustelun 5. kutsulla ≤ 80 k; hälytys, kun mediaani ylittyy ja aloituksia ≥ 2. Edellä: keskustelun 10 ensimmäistä kutsua: osuus roolista, keskusteluja


def ts(s):
    return datetime.fromisoformat(s.replace("Z", "+00:00")).timestamp()


def hinta(u):
    cc = u.get("cache_creation") or {}
    w = (1.25 * cc.get("ephemeral_5m_input_tokens", 0) + 2 * cc.get("ephemeral_1h_input_tokens", 0)) if cc \
        else 2 * u.get("cache_creation_input_tokens", 0)
    return (u.get("input_tokens", 0) + w + .1 * u.get("cache_read_input_tokens", 0) + 5 * u.get("output_tokens", 0)) / 1e6


def rooli(kansio, malli):
    k = kansio.replace("-Users-Shared-Claude-Matkakirja-", "")
    if k == "fable":
        return "JOHTAJA" if "fable" in malli else "PT"
    return ROOLIT.get(k, k.replace("-Users-Shared-Claude", "muu"))


def mittaa(a, b):
    """Lokit aikaväliltä [a, b). Sama vastaus (message id) lasketaan kerran, viimeinen usage voittaa."""
    vast = {}       # id -> (rooli, M, konteksti, laji, keskustelu, malli)
    luvut = collections.defaultdict(lambda: [0, 0]); tulos = collections.Counter(); her = collections.Counter()
    nahty = set(); viides = {}   # lokitiedosto -> (rooli, konteksti 5. kutsulla), jos 5. kutsu osuu välille
    for p in glob.iglob(JUURI + "/**/*.jsonl", recursive=True):
        try:
            if os.path.getmtime(p) < a:
                continue
            f = open(p, encoding="utf-8", errors="ignore")
        except OSError:
            continue
        kansio = os.path.relpath(p, JUURI).split(os.sep)[0]; sub = "/subagents/" in p
        laji, malli, kaytot, vuoro, jarj, idt = "alku", "", {}, 0, 0, set()
        with f:
            for rivi in f:
                if '"timestamp"' not in rivi:
                    continue
                try:
                    d = json.loads(rivi); t = ts(d["timestamp"])
                except Exception:
                    continue
                if t >= b:
                    continue
                m = d.get("message") or {}; c = m.get("content"); osat = c if isinstance(c, list) else []
                if d.get("type") == "assistant":
                    mm = m.get("model", "")
                    if mm.startswith("claude"):
                        malli = mm
                    for x in osat:
                        if isinstance(x, dict) and x.get("type") == "tool_use":
                            kaytot[x["id"]] = (x["name"], (x.get("input") or {}).get("file_path", ""))
                    u = m.get("usage")
                    if u and m.get("id") and mm.startswith("claude") and not sub and len(idt) < 5 and m["id"] not in idt:
                        idt.add(m["id"])   # kutsut lokin alusta, myös ennen mittausväliä
                        if len(idt) == 5 and t >= a:
                            viides[p] = (rooli(kansio, malli), u.get("input_tokens", 0) + u.get("cache_read_input_tokens", 0) + u.get("cache_creation_input_tokens", 0))
                    if t >= a and u and m.get("id") and mm.startswith("claude"):
                        k = u.get("input_tokens", 0) + u.get("cache_read_input_tokens", 0) + u.get("cache_creation_input_tokens", 0)
                        if m["id"] not in vast:
                            jarj += 1
                        vast[m["id"]] = (rooli(kansio, malli) + (" apulaiset" if sub else ""), hinta(u), k, laji, p, malli, jarj <= R["aloitus_kutsuja"])
                elif d.get("type") == "user":
                    teksti = c if isinstance(c, str) else "".join(x.get("text", "") for x in osat if isinstance(x, dict) and x.get("type") == "text")
                    tr = [x for x in osat if isinstance(x, dict) and x.get("type") == "tool_result"]
                    r = rooli(kansio, malli) + (" apulaiset" if sub else "")
                    for x in tr:
                        if t < a or x.get("tool_use_id") in nahty:
                            continue
                        nahty.add(x.get("tool_use_id")); y = x.get("content")
                        n = len(y) if isinstance(y, str) else sum(len(z.get("text", "")) for z in y or [] if isinstance(z, dict))
                        nimi, polku = kaytot.get(x.get("tool_use_id"), ("?", ""))
                        tulos[r] += n
                        if nimi == "Read" and polku:
                            luvut[(r, polku)][0] += 1; luvut[(r, polku)][1] += n
                    if teksti and not tr and not d.get("isMeta") and not teksti.startswith("<system-reminder>"):
                        vuoro += 1
                        laji = "alku" if vuoro == 1 else "heratys" if "<task-notification>" in teksti else "viesti" if "<cross-session-message" in teksti else "muu"
                        if laji == "heratys" and t >= a:
                            her[r] += 1
    roolit = collections.defaultdict(lambda: dict(m=0.0, kutsut=0, kont=0, alku=0.0, her=0.0, kesk=set(), alut=set(), a5=[]))
    fable = 0.0
    for r, h, k, laji, p, malli, alussa in vast.values():
        x = roolit[r]; x["m"] += h; x["kutsut"] += 1; x["kont"] += k; x["kesk"].add(p)
        if alussa:
            x["alku"] += h; x["alut"].add(p)
        if laji == "heratys":
            x["her"] += h
        if "fable" in malli:
            fable += h
    for r, k in viides.values():
        roolit[r]["a5"].append(k)
    return roolit, fable, luvut, tulos, her


def historia():
    h = collections.defaultdict(list)
    try:
        for r in open(HIST, encoding="utf-8"):
            o = r.rstrip("\n").split("\t")
            if len(o) == 3:
                h[o[1]].append((float(o[0]), float(o[2])))
    except OSError:
        pass
    return h


def lisaa_historia(b, roolit, fable):
    with open(HIST, "a", encoding="utf-8") as f:
        for r, x in roolit.items():
            f.write(f"{b:.0f}\t{r}\t{x['m']:.2f}\n")
        f.write(f"{b:.0f}\tFABLE\t{fable:.2f}\n")


def loydokset(roolit, fable, luvut, tulos, her, hist, nyt):
    """(avain, M-arvio järjestykseen, teksti)"""
    L = []
    f = lambda x: f"{x:.1f}".replace(".", ",")
    if fable > R["fable"]:
        L.append(("Fable yhteensä", fable - R["fable"], f"Fable yhteensä {f(fable)} M/vrk, raja {R['fable']:.0f}"))
    # KK 17.12. 02 (katsaus, kohta 2): tekijän nousu = rooli + sen apulaiset yhteensä verrattuna MUIDEN tekijöiden saman
    # vuorokauden summien mediaaniin (NS 14 + apulaiset 57 = 71 M oli samaa luokkaa kuin KS 63: turha hälytys).
    # Muut (JOHTAJA, PT, POSTIVAHTI, CHAT ...) verrataan kuten ennen omaan 7 vrk:n mediaaniin.
    summa = {r: roolit.get(r, {}).get("m", 0) + roolit.get(r + " apulaiset", {}).get("m", 0) for r in TEKIJAT}
    for r in TEKIJAT:
        muut = [s for q, s in summa.items() if q != r and s > 1]
        med = statistics.median(muut) if len(muut) >= 3 else 0
        if med and summa[r] > R["nousu_min"] and summa[r] > R["nousu"] * med:
            oma, ap = roolit.get(r, {}).get("m", 0), roolit.get(r + " apulaiset", {}).get("m", 0)
            L.append((f"{r} nousu", summa[r] - med, f"{r} {f(summa[r])} M/vrk (itse {f(oma)} + apulaiset {f(ap)}), muiden tekijöiden mediaani {f(med)}"))
    for r, x in roolit.items():
        if r.replace(" apulaiset", "") not in TEKIJAT:
            v = [m for e, m in hist.get(r, []) if nyt - 7.6 * 86400 < e < nyt - 12 * 3600 and m > 1]
            med = statistics.median(v) if len(v) >= 4 else 0
            if med and x["m"] > R["nousu_min"] and x["m"] > R["nousu"] * med:
                L.append((f"{r} nousu", x["m"] - med, f"{r} {f(x['m'])} M/vrk, tavallisesti {f(med)}"))
        n = len(x["alut"])
        if n >= R["aloitus_n"] and x["alku"] > R["aloitus_osuus"] * x["m"] and "apulaiset" not in r:
            L.append((f"{r} aloitukset", x["alku"] / 2, f"{r} {n} aloitusta vie {f(x['alku'])} M ({100*x['alku']/x['m']:.0f} %)"))
        a5 = x.get("a5") or []
        if len(a5) >= R["alku5_n"] and statistics.median(a5) > R["alku5"]:
            med = statistics.median(a5)
            L.append((f"{r} aloituksen pituus", (med - R["alku5"]) * 2 * len(a5) / 1e6,
                      f"{r} aloitus {med/1000:.0f} k viidennellä kutsulla ({len(a5)} aloitusta, tavoite {R['alku5']//1000} k)"))
        if her[r] > R["heratykset"] and x["her"] > R["heratys_m"]:
            L.append((f"{r} herätykset", x["her"] / 2, f"{r} {her[r]} taustaherätystä vie {f(x['her'])} M"))
        ka = x["kont"] / max(1, x["kutsut"])
        if ka > R["konteksti"] and x["m"] > R["konteksti_m"]:
            L.append((f"{r} konteksti", x["m"] * (1 - 150_000 / ka) / 2, f"{r} konteksti keskimäärin {ka/1000:.0f} k"))
        if tulos[r] > R["tulosteet"]:
            L.append((f"{r} tulosteet", tulos[r] / 4e6 * 2, f"{r} tulosteita {tulos[r]/1e6:.1f} milj. merkkiä".replace(".", ",", 1)))
    for (r, p), (n, c) in luvut.items():
        if n >= R["tiedosto_lukuja"] and c > R["tiedosto_merkkia"]:
            L.append((f"{r} {os.path.basename(p)}", c / 4e6 * 5, f"{r} luki {os.path.basename(p)} {n} kertaa ({c/1000:.0f} k merkkiä)"))
    return sorted(L, key=lambda x: -x[1])


def raportti(b, roolit, fable, luvut, tulos, her, L):
    f = lambda x: f"{x:.1f}".replace(".", ",")
    o = [f"# Kulutusvahti {time.strftime('%d.%m.%Y klo %H.%M', time.localtime(b))} (24 h; S-55, P-261216-2)", "",
         f"Yhteensä {f(sum(x['m'] for x in roolit.values()))} M, josta Fable {f(fable)} M.", "", "## Löydökset (suurin ensin)"]
    o += [f"- {t}" for _, _, t in L] or ["- ei löydöksiä"]
    o += ["", "## Roolit", "| rooli | M | keskusteluja | kutsuja | konteksti ka k | aloitukset M | herätyksiä | herätykset M | tulosteet milj. | aloitus 5. kutsulla k (mediaani, kpl) |", "|---|---|---|---|---|---|---|---|---|---|"]
    for r, x in sorted(roolit.items(), key=lambda y: -y[1]["m"]):
        a5 = "%.0f (%d)" % (statistics.median(x["a5"]) / 1000, len(x["a5"])) if x.get("a5") else "–"   # launchd:n python 3.9: ei sisäkkäisiä lainausmerkkejä
        o.append(f"| {r} | {f(x['m'])} | {len(x['kesk'])} | {x['kutsut']} | {x['kont']/x['kutsut']/1000:.0f} | {f(x['alku'])} | {her[r]} | {f(x['her'])} | {f(tulos[r]/1e6)} | {a5} |")
    o += ["", "## Eniten luetut tiedostot"]
    o += [f"- {r}: {os.path.basename(p)} {n} kertaa, {c/1000:.0f} k merkkiä" for (r, p), (n, c) in sorted(luvut.items(), key=lambda y: -y[1][1])[:8]]
    return "\n".join(o) + "\n"


def main(a):
    if "--tila" in a:
        try:
            ika = (time.time() - os.path.getmtime(RAP)) / 3600
        except OSError:
            print("KULUTUSVAHTI EI OLE AJANUT: launchctl list | grep kulutusvahti"); return 1
        r = open(RAP, encoding="utf-8").read().split("## Roolit")[0].strip()
        print(r[:1200]); print(f"ikä {ika:.1f} h" + (" VANHA: launchctl list | grep kulutusvahti" if ika > 8 else ""))
        return 1 if ika > 8 else 0
    nyt = time.time()
    if "--tausta" in a:
        for i in range(int(a[a.index("--tausta") + 1]), 0, -1):
            b = nyt - i * 86400; ro, fa, *_ = mittaa(b - 86400, b); lisaa_historia(b, ro, fa)
            print(time.strftime("%d.%m.", time.localtime(b)), "%.1f M, Fable %.1f" % (sum(x["m"] for x in ro.values()), fa), flush=True)
        return 0
    ro, fa, lu, tu, he = mittaa(nyt - 86400, nyt)
    L = loydokset(ro, fa, lu, tu, he, historia(), nyt); lisaa_historia(nyt, ro, fa)
    with open(RAP, "w", encoding="utf-8") as fh:
        fh.write(raportti(nyt, ro, fa, lu, tu, he, L))
    print(time.strftime("%d.%m. %H.%M"), f"löydöksiä {len(L)}:", " · ".join(t for _, _, t in L)[:600])
    if L and "--ei-postia" not in a:
        import importlib.util
        s = importlib.util.spec_from_file_location("uk", T + "/uk.py"); uk = importlib.util.module_from_spec(s); s.loader.exec_module(uk)
        uk.kk_rivi_lisaa("kulutusvahti", "PAATETTAVA", "HUKKA: " + " · ".join([t for _, _, t in L[:3]] + [t for k, _, t in L[3:] if k.endswith("aloituksen pituus")]) + ". Päätä yksi korjaus tai kirjaa syy.", RAP)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
