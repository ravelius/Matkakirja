#!/usr/bin/env python3
"""TALON KUNTOTARKASTUS (omistaja 12.11.2026 klo 08.5x, KK 08.57; suunnitelma
scratchpad/keskustelukanava/suunnitelmat/20261112-kuntotarkastus.md). Mittaa, ei kysy.

Ajo kerran päivässä klo 06.30 (launchd fi.matkakirja.kunto-paiva, PT-3; ennen ajastettu Sonnet-sessio):
  python3 -I kuntotarkastus.py [--viikko PROS --nollaus ISO] [--kirjaa]
Pikatila 10 min välein (launchd fi.matkakirja.kunto, PT-3): --pika, --tulosta, --posti, --lahetetty, --kuittaa;
katso lohko PIKATARKISTUS alempana.
Tulostaa KK:lle menevän viestin (≤ 15 riviä). --kirjaa lisää päivän rivin historiaan (yksi rivi per päivä;
saman päivän uusinta korvaa rivin). Vain luku: ei muuta mitään muuta.

Luvut ja rajat päättää KK (suunnitelman v1). v1:n arviot:
 1 SEISOKKI = roolin pisin tauko sessiolokeissa 24 h:n aikana, jos sillä on nyt työlistassa "työn alla"/"jonossa"-rivi.
 4 KIERROKSET = Macin ajoja samalle tunnukselle (JU:n jonoloki) 24 h:n aikana.
 5 ODOTUS KK:N KATSEELLE: ei v1:ssä (ei halpaa mittaria).
 6 MACIN AJOJONO: JU ei kirjaa jonoon tuloa → v1 näyttää ajojen määrän ja pisimmän ajon.
"""
import argparse
import csv
import datetime as dt
import glob
import json
import os
import re
import subprocess
import statistics
import difflib

REPO = "/Users/Shared/Claude/Matkakirja-fable"
PROJ = "/Users/koodaus/.claude/projects"
HIST = os.environ.get("KUNTO_HISTORIA") or "/Users/Shared/Claude/_kunto/historia.csv"
TYOLISTA = f"{REPO}/scratchpad/asemataulu/data/talo/tyolista.json"
MEMORY = f"{PROJ}/-Users-Shared-Claude-Matkakirja-fable/memory/MEMORY.md"
KK_ALOITUS = f"{REPO}/scratchpad/keskustelukanava/aloitus.md"
KK_ARKISTO = f"{REPO}/scratchpad/keskustelukanava/arkisto"
JU = "/Users/Shared/Claude/julkaisija-tyokalut"
MACLOKI = f"{JU}/jono-20261103-ilta.txt"
LINKKI = f"{JU}/linkki-224-uutta"
IKKUNA = 1_000_000

ROOLIT = {  # projektikansion pääte → lyhenne
    "3d-selvittaja": "NS", "aanittaja": "ÄÄ", "asemataulu": "AT", "julkaisija": "JU", "karttaseppa": "KS",
    "laitetestaaja": "LT", "linnanrakentaja": "LAV", "linssiseppa-2": "VS", "natiivi-ui": "NUI",
    "pelikoodari": "PK", "posti": "PV", "sisaltokirjuri": "SK", "fable": "PT/KK",
}
TEKIJA = {"Natiivi-UI": "NUI", "Äänittäjä": "ÄÄ", "Karttaseppä": "KS", "Pelikoodari": "PK", "Sisältökirjuri": "SK",
          "Natiiviseppä": "NS", "Lavastaja": "LAV", "Valoseppä": "VS", "Julkaisija": "JU"}
TS = re.compile(r'"timestamp":"([0-9T:.\-]+)Z"')


def eratyopuut(listaus):
    """Erätyöpuut (wt/ ja .claude/worktrees) git worktree list --porcelain -tulosteesta; None, jos listaus on tyhjä."""
    puut = [r[len("worktree "):] for r in listaus.splitlines() if r.startswith("worktree ")]
    if not puut:
        return None
    return [p for p in puut if p.startswith("/Users/Shared/Claude/wt/") or "/.claude/worktrees/" in p]


def git(*a):
    return subprocess.run(["git", "-C", REPO, *a], capture_output=True, text=True).stdout


def koko_kt(p):
    try:
        return round(os.path.getsize(p) / 1024, 1)
    except OSError:
        return None


def utc(s):
    return dt.datetime.fromisoformat(s[:19]).replace(tzinfo=dt.timezone.utc)


def sessiot(alku):
    """{rooli: [(tiedosto, [aikaleimat], malli)]} 24 h:n ikkunasta."""
    out = {}
    for kansio in glob.glob(f"{PROJ}/-Users-Shared-Claude-Matkakirja-*"):
        rooli = ROOLIT.get(kansio.split("Matkakirja-", 1)[1])
        if not rooli:
            continue
        for f in glob.glob(f"{kansio}/*.jsonl"):
            if os.path.getmtime(f) < alku.timestamp():
                continue
            ajat, malli = [], ""
            with open(f, encoding="utf-8", errors="replace") as h:
                for rivi in h:
                    m = TS.search(rivi)
                    if m:
                        ajat.append(utc(m.group(1)))
                    if not malli and '"model":"claude-' in rivi:
                        mm = re.search(r'"model":"(claude-[a-z0-9\-]+)"', rivi)
                        malli = mm.group(1) if mm else ""
            if not ajat:
                continue
            r = rooli
            if rooli == "PT/KK":
                r = "KK" if "fable" in malli else "PT"
            out.setdefault(r, []).append((f, ajat, malli))
    return out


def kk_aloitusmuisti(tiedostot, alku):
    """KK-sessioiden muisti 20. mallikutsun kohdalla (≈ aloituksen jälkeen), suurin %."""
    suurin = None
    for f, ajat, _ in tiedostot:
        if min(ajat) < alku:
            continue
        n, k = 0, None
        with open(f, encoding="utf-8", errors="replace") as h:
            for rivi in h:
                if '"type":"assistant"' not in rivi or '"usage"' not in rivi:
                    continue
                try:
                    u = json.loads(rivi)["message"]["usage"]
                except (ValueError, KeyError, TypeError):
                    continue
                k = u.get("input_tokens", 0) + u.get("cache_read_input_tokens", 0) + u.get("cache_creation_input_tokens", 0)
                n += 1
                if n >= 20:
                    break
        if k:
            p = round(100 * k / IKKUNA, 1)
            suurin = p if suurin is None else max(suurin, p)
    return suurin


def macloki(nyt):
    """JU:n jonolokin rivit 24 h ajalta (lokissa vain HH.MM: luetaan lopusta, yksi vuorokausiraja)."""
    try:
        rivit = open(MACLOKI, encoding="utf-8", errors="replace").read().splitlines()
    except OSError:
        return []
    out, paiva, edel = [], nyt.date(), None
    for r in reversed(rivit):
        m = re.match(r"(\d\d)\.(\d\d) ", r)
        if not m:
            continue
        t = dt.time(int(m.group(1)), int(m.group(2)))
        if edel is not None and t > edel:
            paiva -= dt.timedelta(days=1)
        edel = t
        hetki = dt.datetime.combine(paiva, t)
        if hetki < nyt - dt.timedelta(hours=24):
            break
        out.append(r)
    return out


JONOT_PY = os.environ.get("KUNTO_JONOT", "/Users/Shared/Claude/julkaisija-tyokalut/tyolista-nyt.py")
JONOT_TILA = os.environ.get("KUNTO_JONOT_TILA", "/Users/Shared/Claude/_kunto/jonot-erot-paiva.txt")
KK_RIVI = os.environ.get("KUNTO_KK_RIVI", "/Users/Shared/Claude/julkaisija-tyokalut/kk-rivi.zsh")


def jonot_erot(paiva, laheta=True):
    """JU 7.12.2026 (P-261207-56; tehtävä 20261207-kahden-tyon-saanto-tarkistukseksi-ju M9): työlista vs tehtäväkansiot
    (tyolista-nyt.py jonot --erot). Erot > 0 → enintään yksi rivi KK:lle päivässä (tila JONOT_TILA). → (erot | None, tiedosto)."""
    ulos = os.path.join(os.path.dirname(JONOT_TILA), f"jonot-erot-{paiva}.tsv")
    try:
        r = subprocess.run(["python3", "-I", JONOT_PY, "jonot", "--erot", "--json", "--ulos", ulos], capture_output=True, text=True, timeout=120)
        n = int(json.loads(r.stdout.strip().splitlines()[-1]).get("erot", 0))
    except (OSError, subprocess.SubprocessError, ValueError, IndexError):
        return None, ""
    if n and laheta:
        try:
            vanha = open(JONOT_TILA, encoding="utf-8").read().strip()
        except OSError:
            vanha = ""
        if vanha != paiva:
            subprocess.run(["zsh", KK_RIVI, "JU", "ILMOITUS", f"JONOT EROT {n}: työlista ja tehtäväkansiot eroavat → {ulos} "
                            "(tyolista-nyt.py jonot --erot; korjaus KK:n hyväksynnällä: jonot --korjaa <tiedosto>) [P-261207-56]"],
                           capture_output=True, text=True, timeout=60)
            with open(JONOT_TILA, "w", encoding="utf-8") as f:
                f.write(paiva + "\n")
    return n, ulos


def mittaa(a):
    nyt_l = dt.datetime.now()
    nyt = dt.datetime.now(dt.timezone.utc)
    alku = nyt - dt.timedelta(hours=24)
    git("fetch", "-q", "origin")
    L = {}
    try:
        rivit = json.load(open(TYOLISTA, encoding="utf-8"))["rivit"]
    except (OSError, ValueError, KeyError):
        rivit = []
    ses = sessiot(alku)

    # 1 SEISOKKI
    aktiiviset = {}  # rooli → vanhimman aktiivisen rivin ts (ts = viimeisin muutos ≥ syntyhetki; varovainen alaraja)
    for x in rivit:
        if x.get("tila") in ("työn alla", "jonossa"):
            r = TEKIJA.get(x.get("tekija"), x.get("tekija"))
            t = dt.datetime.fromtimestamp(x.get("ts", 0) / 1000, dt.timezone.utc)
            aktiiviset[r] = min(aktiiviset.get(r, t), t)
    pisin, kuka = 0, "-"
    for r, tt in ses.items():
        if r not in aktiiviset:
            continue
        raja_t = max(alku, aktiiviset[r])
        ajat = [raja_t] + sorted(t for _, a_, _ in tt for t in a_ if t >= raja_t) + [nyt]
        for x, y in zip(ajat, ajat[1:]):
            g = (y - x).total_seconds() / 60
            if g > pisin:
                pisin, kuka = g, f"{r} {x.astimezone().strftime('%H.%M')}–{y.astimezone().strftime('%H.%M')}"
    L["1 seisokki min"] = (round(pisin), 30, kuka)

    # 2 ALOITUKSEN HINTA
    luov = {}
    for p in git("ls-tree", "--name-only", "origin/main", "docs/raportit/").split():
        m = re.match(r"docs/raportit/viesti-(.+?)-luovutus-(\d{8}-\d{4})", p)
        if m and (m.group(1) not in luov or p > luov[m.group(1)]):
            luov[m.group(1)] = p
    ju = sorted(glob.glob(f"{JU}/LUOVUTUS-ju-sivusessio-*.md"))
    kokot = {f"luovutus {k}": round(int(git("cat-file", "-s", f"origin/main:{p}") or 0) / 1024, 1)
             for k, p in luov.items() if p >= f"docs/raportit/viesti-{k}-luovutus-{(nyt_l - dt.timedelta(days=7)):%Y%m%d}"}
    if ju:
        kokot["luovutus JU"] = koko_kt(ju[-1])
    for p in glob.glob(f"{REPO}/docs/aloitusviestit/*.md"):
        kokot["aloitus " + os.path.basename(p)[:-3]] = koko_kt(p)
    yli = sorted(f"{k} {v}" for k, v in kokot.items() if v and v > 8)
    L["2 aloitus yli 8 kt"] = (len(yli), 0, ", ".join(yli[:4]))
    L["2 KK aloitus.md kt"] = (koko_kt(KK_ALOITUS), 15, "")
    jn, jf = jonot_erot(nyt_l.strftime("%Y-%m-%d"), laheta=bool(getattr(a, "kirjaa", False)))   # JU 7.12. (P-261207-56): ennen jarjestys.md:n koko
    L["2 jonot erot"] = (jn, 0, jf)
    L["2 MEMORY.md kt"] = (koko_kt(MEMORY), 10, "")
    L["2 KK muisti aloituksen jälkeen %"] = (kk_aloitusmuisti(ses.get("KK", []), alku), 10, "20. mallikutsu")

    # 3 NOLLAUKSET
    noll = {r: sum(1 for _, a_, _ in tt if min(a_) >= alku) for r, tt in ses.items()}
    L["3 nollaukset KK"] = (noll.get("KK", 0), 12, "")
    muut = sorted(((v, r) for r, v in noll.items() if r != "KK"), reverse=True)
    L["3 nollaukset muut (suurin)"] = (muut[0][0] if muut else 0, 20, ", ".join(f"{r} {v}" for v, r in muut[:5]))
    rm = sorted(((kk_aloitusmuisti(tt, alku) or 0, r) for r, tt in ses.items() if r != "KK"), reverse=True)
    L["3 roolin muisti aloituksen jälkeen %"] = (rm[0][0] if rm else None, 10, ", ".join(f"{r} {v}" for v, r in rm[:4]))

    # 4 KIERROKSET + 6 MAC
    ml = macloki(nyt_l)
    ajot = {}
    for r in ml:
        m = re.match(r"\d\d\.\d\d AJO ([A-ZÄÖ]+) (\S+) ([0-9a-f]{7,})", r)
        if m:
            ajot.setdefault(f"{m.group(1)} {m.group(2)}", []).append(m.group(3))
    n = [len(v) for v in ajot.values()]
    top = max(ajot.items(), key=lambda kv: len(kv[1]), default=("-", []))
    L["4 asioita yli 3 kierroksen"] = (sum(1 for v in n if v > 3), 0,
                                     f"suurin {top[0]} {len(top[1])}; mediaani {statistics.median(n) if n else 0}")
    kestot = [int(m.group(1)) for r in ml for m in [re.search(r" kesto (\d+) min", r)] if m]
    L["6 Mac-ajoja"] = (len(kestot), None, f"pisin ajo {max(kestot, default=0)} min; jonoon tuloa ei kirjata")

    # 7 TULOS
    versiot = [p for p in glob.glob(f"{LINKKI}/*.aika") if os.path.getmtime(p) >= alku.timestamp()]
    valmiit = [x for x in rivit if x.get("tila") in ("valmis", "tehty") and x.get("ts", 0) / 1000 >= alku.timestamp()]
    pariisi = [x for x in rivit if "Pariisi" in x.get("otsikko", "") and x.get("tila") not in ("valmis", "tehty")]
    L["7 linkkiin versioita"] = (len(versiot), None, "")
    L["7 suljettuja rivejä"] = (len(valmiit), None, "")
    L["7 Pariisi avoimia rivejä"] = (len(pariisi), None, "")

    # 8 SÄÄNTÖJEN KASVU: vanhan Raamatun kt- ja kohtamittarit poistuivat (KK 12.11. 17.30, vanhan js:n poisto vaihe 1);
    #   korttien koko ja 24 h:n muutokset näkyvät kohdassa 13 (kirjaa tila).

    # 9 VANHAT RIVIT
    vanhat = [x for x in rivit if x.get("tila") == "työn alla" and nyt.timestamp() - x.get("ts", 0) / 1000 > 6 * 3600]
    omistaja = [x for x in rivit if x.get("tila") == "odottaa" and re.match(r"\s*SINÄ", (x.get("lisa") or "") + (x.get("teksti") or ""))
                and nyt.timestamp() - x.get("ts", 0) / 1000 > 86400]
    L["9 työn alla yli 6 h"] = (len(vanhat), 0, ", ".join(x["otsikko"][:30] for x in vanhat[:3]))
    L["9 omistajaa odottaa yli 1 vrk"] = (len(omistaja), 0, ", ".join(x["otsikko"][:30] for x in omistaja[:3]))

    # 10 VARAT
    st = os.statvfs("/System/Volumes/Data")
    gi = round(st.f_bavail * st.f_frsize / 2**30)
    L["10 levy vapaana Gi"] = (gi, 150, "")
    if a.viikko is not None and a.nollaus:
        loppu = dt.datetime.fromisoformat(a.nollaus)
        if loppu.tzinfo is None:
            loppu = loppu.astimezone()
        kulunut = (nyt - (loppu - dt.timedelta(days=7))).total_seconds()
        if a.viikko > 0 and kulunut > 0:
            taysi = loppu - dt.timedelta(days=7) + dt.timedelta(seconds=kulunut * 100 / a.viikko)
            # P-261211-19 (omistaja 10.07): tilin pitää kestää tavoiteaikaan (kulutus/tavoite.txt: ISO-aika ja selite); tavoite voittaa nollauksen
            tav, tsel = loppu, "nollausta"
            try:
                tt = open("/Users/Shared/Claude/julkaisija-tyokalut/kulutus/tavoite.txt").read().split(None, 1)
                tv = dt.datetime.fromisoformat(tt[0]).astimezone()
                if tv > nyt: tav, tsel = min(tv, loppu), (tt[1].strip() if len(tt) > 1 else "tavoitetta")
            except (OSError, ValueError, IndexError):
                pass
            L["10 viikkoraja %"] = (a.viikko, None, f"tahdilla täysi {taysi.astimezone():%d.%m. %H.%M}" +
                                    (f" ENNEN {tsel}" if taysi < tav else ""))

    # 11 KK:N OMAT VIRHEET
    eilen = (nyt_l - dt.timedelta(days=1)).strftime("%Y%m%d")
    osumat = 0
    for p in glob.glob(f"{KK_ARKISTO}/jarjestys-historia-*.md"):
        if re.search(r"(\d{8})", os.path.basename(p)).group(1) >= eilen:
            osumat += sum(1 for r in open(p, encoding="utf-8", errors="replace") if re.search(r"virhe|oikaisu", r, re.I))
    L["11 KK virhe/oikaisu-rivit"] = (osumat, None, "")

    # 12 PÄÄLLEKKÄISET KIRJAUKSET (KK 12.11. 09.02): lähes samat MEMORY.md-rivit ja avoimet työlistan otsikot
    def parit(tekstit, raja):
        n, esim = 0, []
        for i, x in enumerate(tekstit):
            for y in tekstit[i + 1:]:
                if difflib.SequenceMatcher(None, x.lower(), y.lower()).ratio() >= raja:
                    n += 1
                    esim.append(f"{x[:22]} ≈ {y[:22]}")
        return n, esim
    try:
        mem = [re.sub(r"\(.*?\.md\)", "", r).strip("- \n") for r in open(MEMORY, encoding="utf-8") if r.startswith("- [")]
    except OSError:
        mem = []
    m_n, m_e = parit(mem, 0.6)
    t_n, t_e = parit([x.get("otsikko", "") for x in rivit if x.get("tila") not in ("valmis", "tehty")], 0.8)
    L["12 päällekkäisiä kirjauksia"] = (m_n + t_n, None, f"muisti {m_n}, työlista {t_n}: " + "; ".join((m_e + t_e)[:2]))
    # 13 RAAMATUN OVI (KK 12.11. 09.26; tools/kirjaa.mjs tila): punaiset rivit yhteensä
    try:
        o = json.loads(subprocess.run(["node", f"{REPO}/tools/kirjaa.mjs", "--juuri", REPO, "tila", "--json"],
                                      capture_output=True, text=True, timeout=120).stdout)
        pun = [f"{r['nimi']} {r['arvo']}" for r in o["rivit"] if r["punainen"]]
        L["13 Raamatun ovi punaisia"] = (o["punaisia"], 0, ", ".join(pun)[:120])
    except (OSError, ValueError, KeyError, subprocess.SubprocessError):
        L["13 Raamatun ovi punaisia"] = (None, None, "kirjaa.mjs ei vielä mainissa")
    # 14 VAHDIT (KK 12.11. 11.45, Raamattu 7.41): tools/kunto/VAHDIT.md vs. ajossa olevat
    puuttuu = vahdit_puuttuu(git("show", "origin/main:tools/kunto/VAHDIT.md"))
    L["14 vahteja poissa"] = (None if puuttuu is None else len(puuttuu), 0,
                              "VAHDIT.md puuttuu" if puuttuu is None else ", ".join(puuttuu)[:120])
    # 15 TYÖPUUT (kortti agentit-ja-komennot 11; KK 29.11.2026 08.06: vain wt/ + .claude/worktrees, ei kotikansioita eikä Codexin puita)
    try:
        puut = eratyopuut(git("worktree", "list", "--porcelain"))
        if puut is None:
            raise OSError
        L["15 työpuita talossa"] = (len(puut), 19, "")
    except (OSError, subprocess.SubprocessError):
        L["15 työpuita talossa"] = (None, 19, "git worktree list ei onnistunut")
    # 16 VARMUUSKOPIOT (KK 12.11. 12.04): uusin bundle NAS:lla ≤ 30 h (KK 24.11. 09.01; ent. 2 vrk), GitHub-peili ≤ 3 h (ikä tunteina)
    nas = "/Volumes/NAS-Homes/samireivinen/Matkakirja-arkisto/natiivi-git-bundlet"
    bundlet = glob.glob(f"{nas}/proto-3d-*.bundle")
    if bundlet:
        ika = (nyt.timestamp() - max(os.path.getmtime(b) for b in bundlet)) / 3600
        L["16 bundle ikä h"] = (round(ika), 30, "")
    else:
        L["16 bundle ikä h"] = (None, 30, "NAS ei liitetty tai ei bundleja")
    peili = "/Users/Shared/Claude/proto-3d/lokit/varmuuskopio-viimeisin.txt"
    try:
        L["16 peili ikä h"] = (round((nyt.timestamp() - os.path.getmtime(peili)) / 3600), 3, "")
    except OSError:
        L["16 peili ikä h"] = (None, 3, "tilatiedosto puuttuu")
    return nyt_l, L


def vahdit_puuttuu(teksti, ladatut=None):
    """VAHDIT.md:n (origin/main) rivit '- tyyppi | tunniste | omistaja | kuvaus' → lista puuttuvista 'omistaja:tunniste'."""
    rivit = [r[2:].split("|") for r in (teksti or "").splitlines() if r.startswith("- ") and r.count("|") >= 3]
    if not rivit:
        return None
    if ladatut is None:
        ladatut = subprocess.run(["launchctl", "list"], capture_output=True, text=True).stdout
    puuttuu = []
    for osat in rivit:
        tyyppi, tunniste, omistaja = (x.strip() for x in osat[:3])
        if tyyppi == "launchagent":
            ok = any(r.split("\t")[-1] == tunniste for r in ladatut.splitlines())
        elif tyyppi == "prosessi":
            ok = subprocess.run(["pgrep", "-f", tunniste], capture_output=True).returncode == 0
        elif tyyppi == "tiedosto":
            ok = os.path.exists(tunniste)
        else:
            continue
        if not ok:
            puuttuu.append(f"{omistaja}:{tunniste}")
    return puuttuu


def punainen(nimi, arvo, raja, lisa=""):
    if "ENNEN nollausta" in lisa:
        return True
    if raja is None or arvo is None:
        return False
    if nimi.startswith("10 levy"):
        return arvo < raja
    return arvo > raja


def lue_historia():
    try:
        return list(csv.DictReader(open(HIST, encoding="utf-8")))
    except OSError:
        return []


# ---------------------------------------------------------------------------------------------------------------
# PIKATARKISTUS (PT-3; suunnitelma scratchpad/keskustelukanava/suunnitelmat/20261122-tyon-alla-nakyma.md luku 4;
# KK:N PÄÄTÖS 22.11. 11.17, omistaja P-261122-12: kokonaisuus tarkistetaan, kooste 3 h välein).
#   --pika                 vain lukee (ei git fetchiä, ei mallia), alle 5 s; laskee L1–L14 ja K1–K13, kirjoittaa
#                          _kunto/kunto-nyt.json ja ylläpitää _kunto/viat.tsv:tä; klo 09/12/15/18/21 ensimmäinen ajo
#                          tasatunnin jälkeen lisää rivin _kunto/kooste.tsv:hen.
#   --tulosta              ≤ 8 riviä KK:lle (punaiset ja keltaiset). Ilman --pika lukee viimeisimmän kunto-nyt.json:n.
#   --posti                1–4 riviä Postivahdille ("KUNTO OK HH.MM · levy N Gi" tai valmiit "→ X: …" -rivit);
#                          sama viesti enintään kerran 3 tunnissa (tila _kunto/posti-tila.json).
#   --lahetetty ID [ID…]   Postivahti merkitsee rivin lähetetyksi (ID on rivin lopun suluissa: "(kunto L4-ÄÄ)").
#   --kuittaa T "teksti"   KK kirjaa kuittauksen kunto-nyt.json:iin ja viat.tsv:n avoimelle riville.
# Tarkistus, jonka lähde puuttuu, saa värin "ei mitattu" eikä kaada ajoa. Tiedostot kirjoitetaan .tmp → os.replace.
# Odotetut tulevat lähteet: _kunto/kiintio.json (Postivahti-1: {"viikko": prosentti, "nollaus": ISO, "ikkuna5h": prosentti}),
# _kunto/viestiraja.log (PT-4: rivi per epäonnistunut lähetys, alussa "YYYY-MM-DD HH:MM" tai "HH.MM").
# ---------------------------------------------------------------------------------------------------------------
import fcntl
import time
import urllib.request

KUNTO = os.path.dirname(HIST)
NYT_JSON = f"{KUNTO}/kunto-nyt.json"
VIAT = f"{KUNTO}/viat.tsv"
KOOSTE = f"{KUNTO}/kooste.tsv"
POSTI_TILA = f"{KUNTO}/posti-tila.json"
KIINTIO = f"{KUNTO}/kiintio.json"
UNITY_SEIS = "/Users/Shared/Claude/julkaisija-tyokalut/UNITY-SEIS.paalla"   # P-261214-1
UNITY_VAHDIT = ("fi.matkakirja.junaportti", "ipad-tarkistus-vahti.zsh")    # Unity-junan vahdit; seis UNITY_SEIS:n ollessa päällä
VIESTIRAJA = f"{KUNTO}/viestiraja.log"
SESSIOT = os.path.expanduser("~/.claude/sessions")
JUNA_LOG = "/Users/Shared/Claude/proto-3d/lokit/kaannospalvelu/juna.log"
SIVU = "/Users/Shared/Claude/proto-3d/jako/index.html"
SIVU_URL = "http://127.0.0.1:8743/"
KOOTTU = f"{LINKKI}/seuraava-koottu.txt"
LINKKI_NRO = f"{JU}/linkki-224-numero.txt"
LUKOT = ["/tmp/matkakirja-ipad.lukko", "/tmp/ju-laite.lukko"]
POYTA = f"{REPO}/scratchpad/keskustelukanava/poyta.md"
HOOKIT = "/Users/Shared/Claude/hooks"
KOOSTE_TUNNIT = (9, 12, 15, 18, 21)
VALI_POSTI = 3 * 3600
KK_SAA = {"K1", "K3", "K4", "K8", "K9", "K10", "K13"}  # talon viat, jotka menevät KK:lle suoraan (luku 4.4)

# Session nimi (ennen " (") → työlistan tekijälyhenne. Sama nimen luku kuin hooks/odottajat-vahti.py:n rooli().
NIMI_LYH = {
    "PÄÄTOIMITTAJA": "PT", "CHAT": "CHAT", "JOHTAJA": "KK", "KESKUSTELUKANAVA": "KK", "Julkaisija": "JU", "Natiiviseppä": "NS",
    "Natiivi-UI": "NUI", "Pelikoodari": "PK", "Valoseppä": "VS", "Karttaseppä": "KS", "Lavastaja": "LAV",
    "Sisältökirjuri": "SK", "Äänittäjä": "ÄÄ", "TARKASTAJA": "TARK", "Postivahti": "PV", "KIRJURI": "KIR",
    "Kirjuri": "KIR", "SUUNNITTELU": "SUUNNITTELU", "Korttelirakentaja": "KR", "Nähtävyysrakentaja": "NR", "Linssiseppä": "LS", "Laitetestaaja": "LT",
}
TUNNETUT = set(NIMI_LYH.values()) | {"Codex"}
ILMAN_SESSIOTA = {"Codex"}             # tekijä, jolla ei ole Claude-sessiota
PALVELUROOLIT = {"KK", "PV", "KIR", "TARK"}  # eivät tee työlistan rivejä; L4/L5/L9 eivät koske
TYOROOLIT = {"JU", "NS", "NUI", "PK", "VS", "KS", "LAV", "SK", "ÄÄ"}  # L9 jonon vajaus
AVOIN = ("työn alla", "jonossa", "odottaa")
VARIT = ("punainen", "keltainen", "vihreä", "ei mitattu")


def _lue_json(p, oletus=None):
    try:
        with open(p, encoding="utf-8") as f:
            return json.load(f)
    except (OSError, ValueError):
        return oletus


def _kirjoita(p, teksti):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p + ".tmp", "w", encoding="utf-8") as f:
        f.write(teksti)
    os.replace(p + ".tmp", p)


def _lukko():
    os.makedirs(KUNTO, exist_ok=True)
    h = open(f"{KUNTO}/.lukko", "w")
    fcntl.flock(h, fcntl.LOCK_EX)
    return h


def _hhmm(t):
    return t.strftime("%H.%M")


def _mtime(p):
    try:
        return os.path.getmtime(p)
    except OSError:
        return None


def _elossa(pid):
    try:
        os.kill(int(pid), 0)
        return True
    except PermissionError:
        return True
    except (OSError, ValueError):
        return False


def _num(x, oletus=9999):
    try:
        return float(x)
    except (TypeError, ValueError):
        return oletus


def lue_sessiot(hetki):
    """{lyhenne: {"tila", "min", "nimi"}} ~/.claude/sessions/*.json:sta (odottajat-vahti.py:n tapa); sama rooli
    useaan kertaan → uusin updatedAt. Kuolleen PID:n tiedosto ohitetaan."""
    out = {}
    for p in glob.glob(os.path.join(SESSIOT, "*.json")):
        d = _lue_json(p, {}) or {}
        nimi = str(d.get("name") or "").split(" (")[0].strip()
        if not nimi or (d.get("pid") and not _elossa(d["pid"])):
            continue
        lyh = NIMI_LYH.get(nimi, nimi)
        alku = (d.get("statusUpdatedAt") or 0) / 1000.0
        x = {"tila": str(d.get("status", "")), "min": int((hetki - alku) / 60) if alku else 0, "nimi": nimi,
             "paiv": d.get("updatedAt") or 0}
        if lyh not in out or x["paiv"] > out[lyh]["paiv"]:
            out[lyh] = x
    return out


def jonoloki_hanta(nyt_l, minuutit, tavua=200_000):
    """[(hetki, rivi)] jonolokin lopusta viimeisiltä `minuutit` minuutilta (lokissa vain HH.MM; vuorokausiraja kuten macloki)."""
    try:
        with open(MACLOKI, "rb") as f:
            f.seek(0, 2)
            koko = f.tell()
            f.seek(max(0, koko - tavua))
            rivit = f.read().decode("utf-8", "replace").splitlines()
    except OSError:
        return None
    out, paiva, edel = [], nyt_l.date(), None
    for r in reversed(rivit):
        m = re.match(r"(\d\d)\.(\d\d) ", r)
        if not m or int(m.group(1)) > 23:
            continue
        t = dt.time(int(m.group(1)), int(m.group(2)))
        if edel is not None and t > edel:
            paiva -= dt.timedelta(days=1)
        edel = t
        hetki = dt.datetime.combine(paiva, t)
        if hetki > nyt_l + dt.timedelta(minutes=1):  # huomisen näköinen = eiliseltä
            hetki -= dt.timedelta(days=1)
        if hetki < nyt_l - dt.timedelta(minutes=minuutit):
            break
        out.append((hetki, r))
    return out


def lukot():
    """[(polku, pid, kuka, elossa)] Julkaisijan ajolukoista."""
    out = []
    for p in LUKOT:
        if not os.path.isdir(p):
            continue
        try:
            kuka = open(f"{p}/kuka", encoding="utf-8", errors="replace").read().strip()
        except OSError:
            kuka = ""
        try:
            pid = open(f"{p}/pid", encoding="utf-8").read().strip()
        except OSError:
            osat = kuka.split()
            pid = osat[1] if len(osat) > 1 and osat[1].isdigit() else ""
        out.append((p, pid, kuka, _elossa(pid) if pid else None))
    return out


def T(tunnus, nimi, vari, luku, selite, kenelle, **muut):
    return {"tunnus": tunnus, "nimi": nimi, "vari": vari, "luku": luku, "selite": selite, "kenelle": kenelle, **muut}


def _tyhja(v):
    return v is None or v == "" or v == []


def l14_viat(rivit):
    """L14 (KK 13.14): rivit, joilla on kenttä pala mutta puuttuu paketti tai pala_nro, sekä kirjaston palat ilman riviä.
    Palat johdetaan riveistä (palaluetteloa ei ole), joten 'pala ilman riviä' = Kirjasto-paketin pala, jonka nimi on tyhjä.
    Palauttaa (viat, ilman_rivia), viat sisältää molemmat."""
    viat, ilman_rivia = [], []
    for x in rivit:
        if not isinstance(x, dict) or _tyhja(x.get("pala")):
            continue
        if _tyhja(x.get("paketti")) or _tyhja(x.get("pala_nro")):
            viat.append(x)
            continue
        if str(x.get("paketti", "")).lower().startswith("kirjasto"):
            nimet = x["pala"] if isinstance(x["pala"], list) else [x["pala"]]
            if any(not str(n or "").strip() for n in nimet):
                viat.append(x)
                ilman_rivia.append(str(x.get("otsikko", ""))[:40])
    return viat, ilman_rivia


def lista_tarkistukset(rivit, ses, loki, lukko, nyt_l, hetki):
    """L1–L14 (luku 4.2)."""
    out = []
    tyon_alla = [x for x in rivit if x.get("tila") == "työn alla"]
    tekijan = {}
    for x in rivit:
        if x.get("tekija"):
            tekijan.setdefault(str(x["tekija"]), []).append(x)
    ota = lambda xs, n=3: "; ".join(str(x.get("otsikko", ""))[:40] for x in xs[:n])

    # L1 työn alla ilman tekijää
    l1 = [x for x in tyon_alla if not str(x.get("tekija") or "").strip()]
    out.append(T("L1", "Työn alla ilman tekijää", "punainen" if l1 else "vihreä", len(l1), ota(l1), ["PT"]))
    # L2 roolilla kaksi työn alla
    l2 = {t: xs for t, xs in tekijan.items() if sum(1 for x in xs if x.get("tila") == "työn alla") > 1}
    out.append(T("L2", "Roolilla kaksi työn alla", "punainen" if l2 else "vihreä", len(l2),
                 ", ".join(f"{t} {sum(1 for x in xs if x.get('tila') == 'työn alla')}" for t, xs in l2.items()), ["PT"]))
    # L3 tekijä ei ole yksi tunnettu lyhenne (avoimet rivit)
    l3 = sorted({str(x.get("tekija")) for x in rivit if x.get("tila") in AVOIN and x.get("tekija")
                 and str(x.get("tekija")) not in TUNNETUT})
    out.append(T("L3", "Tekijä ei ole tunnettu lyhenne", "punainen" if l3 else "vihreä", len(l3), ", ".join(l3)[:120], ["PT"]))

    # roolin ajo Julkaisijan jonossa: jonolokin rivi "HH.MM [AJO ]<LYH> …" 30 min sisällä tai lukon kuka-kentässä
    def ajossa(lyh, minuutit=30):
        raja = nyt_l - dt.timedelta(minutes=minuutit)
        for h, r in loki or []:
            m = re.match(r"\d\d\.\d\d (?:AJO )?(\S+) ", r)
            if h >= raja and m and m.group(1) == lyh:
                return True
        return any(re.search(r"(^|[\s-])%s(\s|$)" % re.escape(lyh), " ".join(k.split()[3:])) for _, _, k, _ in lukko)

    # L4 työn alla, rooli levossa yli 30 min, ei ajoa
    l4, viestit = [], []
    for x in tyon_alla:
        t = str(x.get("tekija") or "")
        s = ses.get(t)
        if not t or t in PALVELUROOLIT or t in ILMAN_SESSIOTA or not s or s["tila"] != "idle" or s["min"] < 30:
            continue
        if loki is not None and ajossa(t):
            continue
        l4.append(f"{t} {s['min']} min")
        otsikko = str(x.get("otsikko", ""))[:90]
        viestit.append({"id": f"L4-{t}", "kenelle": t, "teksti": f"Jatka: {otsikko}"})
        if s["min"] >= 60:
            viestit.append({"id": f"L4-PT-{t}", "kenelle": "PT",
                            "teksti": f"KUNTO L4: {t} levossa {s['min']} min, rivi työn alla: {otsikko[:60]}"})
    out.append(T("L4", "Työn alla, rooli levossa yli 30 min", "punainen" if l4 else "vihreä", len(l4), ", ".join(l4),
                 sorted({v["kenelle"] for v in viestit}) or ["rooli", "PT"], viestit=viestit))
    # L5 rooli töissä yli 20 min ilman työn alla -riviä ("tekee muuta kuin rivinsä" ei mitattavissa)
    tyossa_t = {str(x.get("tekija")) for x in tyon_alla}
    l5 = [f"{r} {s['min']} min" for r, s in ses.items() if s["tila"] == "busy" and s["min"] >= 20
          and r not in PALVELUROOLIT and r in TUNNETUT and r not in tyossa_t]
    out.append(T("L5", "Rooli töissä ilman työn alla -riviä", "punainen" if l5 else "vihreä", len(l5),
                 ", ".join(l5) + ("" if l5 else "(osa 'tekee muuta kuin rivinsä' ei mitattu)"), ["PT"]))
    # L6 ajo jonossa, ei riviä työn alla (punainen vasta, kun vika on kestänyt 10 min: katso kesto_rajat)
    if loki is None:
        out.append(T("L6", "Ajo jonossa ilman työn alla -riviä", "ei mitattu", None, "jonoloki ei luettavissa", ["PT"]))
    else:
        roolit = set()
        for h, r in loki:
            m = re.match(r"\d\d\.\d\d (?:AJO )?(\S+) ", r)
            if m and h >= nyt_l - dt.timedelta(minutes=30) and m.group(1) in TUNNETUT - {"JU", "PT", "KK"}:
                roolit.add(m.group(1))
        l6 = sorted(r for r in roolit if r not in tyossa_t)
        out.append(T("L6", "Ajo jonossa ilman työn alla -riviä", "punainen" if l6 else "vihreä", len(l6), ", ".join(l6),
                     ["PT"], punainen_vasta_min=10))
    # jonot
    jonot = {t: sorted((x for x in xs if x.get("tila") == "jonossa"), key=lambda x: (_num(x.get("jarj")), -_num(x.get("ts"), 0)))
             for t, xs in tekijan.items()}
    # L7 jonon kaksi ensimmäistä samalla paikalla
    l7 = [t for t, j in jonot.items() if len(j) >= 2 and _num(j[0].get("jarj")) == _num(j[1].get("jarj"))]
    out.append(T("L7", "Jonon kaksi ensimmäistä samalla paikalla", "keltainen" if l7 else "vihreä", len(l7), ", ".join(sorted(l7)), ["KK"]))
    # L8 VIKA-rivi ei jonon alussa
    l8 = []
    for t, j in jonot.items():
        vika = [i for i, x in enumerate(j) if str(x.get("otsikko", "")).upper().startswith("VIKA")]
        muu = [i for i, x in enumerate(j) if i not in vika]
        if vika and muu and max(vika) > min(muu):
            l8.append(t)
    out.append(T("L8", "VIKA-rivi ei jonon alussa", "keltainen" if l8 else "vihreä", len(l8), ", ".join(sorted(l8)), ["KK"]))
    # L9 jono vajaa (alle kaksi aloitettavaa)
    l9 = [f"{t} {len(jonot.get(t, []))}" for t in sorted(TYOROOLIT) if t in ses and len(jonot.get(t, [])) < 2]
    out.append(T("L9", "JONO VAJAA (alle 2 aloitettavaa)", "keltainen" if l9 else "vihreä", len(l9), ", ".join(l9), ["KK"]))
    # L10 kärkirivi työn alla tai jonon ensimmäisenä ilman omistajalle-tekstiä
    ehd = tyon_alla + [j[0] for j in jonot.values() if j]
    l10 = [x for x in ehd if x.get("karki") and not str(x.get("omistajalle") or "").strip()]
    out.append(T("L10", "Kärkirivi ilman omistajalle-tekstiä", "keltainen" if l10 else "vihreä", len(l10), ota(l10, 2), ["KK"]))
    # L11 tila ja vaihe ristiriidassa. Asennussivu ei lue vaiheita kesken / ei aloitettu (JU 22.11., tyo-osio.py), joten
    # suljetun rivin vanha kesken-vaihe ei ole vika (P-261214-17); vain jonossa oleva rivi, joka näkyy omistajalle valmiina.
    l11 = [x for x in rivit if x.get("tila") == "jonossa" and x.get("omistaja_vaihe") == "valmis"]
    out.append(T("L11", "Tila ja vaihe ristiriidassa", "punainen" if l11 else "vihreä", len(l11), ota(l11, 2), ["PT"]))
    # L12 sivun työosio vanhempi kuin työlista yli 3 min
    ms, mt = _mtime(SIVU), _mtime(TYOLISTA)
    if ms is None or mt is None:
        out.append(T("L12", "Sivu vanhempi kuin työlista", "ei mitattu", None, "sivu tai työlista puuttuu", ["JU"]))
    else:
        ero = round((mt - ms) / 60)
        pun = ero > 3 and hetki - mt > 180
        out.append(T("L12", "Sivu vanhempi kuin työlista", "punainen" if pun else "vihreä", max(ero, 0),
                     f"sivu {_hhmm(dt.datetime.fromtimestamp(ms))}, lista {_hhmm(dt.datetime.fromtimestamp(mt))}", ["JU"]))
    # L13 ajo jonossa ilman työlistan riviä: vaatii jonoloki-rivin kentän RIVI (JU-4)
    rivilliset = [r for _, r in (loki or []) if " RIVI " in r or "RIVI=" in r]
    if not rivilliset:
        out.append(T("L13", "Ajo ilman työlistan riviä", "ei mitattu", None,
                     "jonoloki ei vielä kirjaa rivin otsikkoa (JU-4)", ["JU"]))
    else:
        otsikot = {str(x.get("otsikko", "")) for x in rivit}
        ilman = [r for r in rivilliset if not any(o and o in r for o in otsikot)]
        out.append(T("L13", "Ajo ilman työlistan riviä", "keltainen" if ilman else "vihreä", len(ilman), ilman[0][:60] if ilman else "", ["JU"]))
    # L14 pala-kenttään (KK 13.14): kirjaston pala ilman riviä TAI rivi, jolla pala mutta ei paketti/pala_nro
    l14, ilman_rivia = l14_viat(rivit)
    out.append(T("L14", "Pala ilman pakettia, numeroa tai riviä", "keltainen" if l14 else "vihreä", len(l14),
                 ota(l14, 2) or ("" if not ilman_rivia else "; ".join(ilman_rivia[:2])), ["PT"]))
    return out


def talo_tarkistukset(rivit, ses, loki, lukko, nyt_l, hetki, ladatut, edellinen):
    """K1–K13 (luku 4.3)."""
    out = []
    agentit = {}
    for r in ladatut.splitlines()[1:]:
        o = r.split("\t")
        if len(o) == 3:
            agentit[o[2]] = (o[0], o[1])
    paiva = 8 <= nyt_l.hour < 22

    # K1 junan kulku; juna on pysyvällä tauolla (launchd palauttaa 78) → "tauolla", ei punaista
    try:
        with open(JUNA_LOG, "rb") as f:
            f.seek(0, 2)
            f.seek(max(0, f.tell() - 4000))
            viim = f.read().decode("utf-8", "replace").strip().splitlines()[-1]
    except (OSError, IndexError):
        viim = None
    JUNA_AGENTIT = ("fi.matkakirja.juna", "fi.matkakirja.juna-vahti")
    puuttuu = [a for a in JUNA_AGENTIT if a not in agentit]
    # tauko: juna.login viimeisin rivi "tauko …" tai agentti palauttaa 78 (EX_CONFIG); tauolla agentin puuttuminen ei ole vika
    tauko = (viim is not None and "tauko" in viim.lower()) or agentit.get("fi.matkakirja.juna", ("", ""))[1] == "78" \
        or os.path.exists(UNITY_SEIS)   # P-261214-1: vanha Unity-peli seis, juna ja sen vahdit pysäytetty tarkoituksella
    if tauko:
        tila = "ladattu" if not puuttuu else "ei ladattuna: " + ", ".join(puuttuu)
        out.append(T("K1", "Junan kulku", "vihreä", "tauolla", f"juna pysyvällä tauolla (launchd {tila}); ei mitata",
                     ["JU", "KK"], tauolla=True))
    elif puuttuu:
        out.append(T("K1", "Junan kulku", "punainen", len(puuttuu), "agentti ei ladattuna: " + ", ".join(puuttuu), ["JU", "KK"]))
    elif viim is None:
        out.append(T("K1", "Junan kulku", "ei mitattu", None, "juna.log puuttuu", ["JU", "KK"]))
    else:
        ika = round((hetki - (_mtime(JUNA_LOG) or hetki)) / 60)
        pun = paiva and ika > 150
        out.append(T("K1", "Junan kulku", "punainen" if pun else "vihreä", ika, f"viimeisin rivi {ika} min sitten", ["JU", "KK"]))

    # K2 valmiit odottavat versiota
    try:
        koottu = [r for r in open(KOOTTU, encoding="utf-8", errors="replace").read().splitlines() if r.strip()]
        nro = (open(LINKKI_NRO, encoding="utf-8").read().split() or ["?"])[0]  # "228 0abf21e89"
        aika = _mtime(f"{LINKKI}/224.{nro}.aika")
    except OSError:
        koottu, aika = None, None
    if koottu is None or aika is None:
        out.append(T("K2", "Valmiit odottavat versiota", "ei mitattu", None, "seuraava-koottu.txt tai linkin aika puuttuu", ["KK"]))
    else:
        h = round((hetki - aika) / 3600, 1)
        kelt = bool(koottu) and paiva and h > 6
        out.append(T("K2", "Valmiit odottavat versiota", "keltainen" if kelt else "vihreä", len(koottu),
                     f"{len(koottu)} riviä odottaa; viimeisin linkki 224.{nro} {h} h sitten", ["KK"]))

    # K3 ajojono: JUMI tai yli 60 min odotus 30 min sisällä → punainen; muut KK-HÄLYTYKSET → keltainen; kuollut lukko → punainen
    if loki is None:
        out.append(T("K3", "Ajojono", "ei mitattu", None, "jonoloki ei luettavissa", ["JU", "KK"]))
    else:
        raja = nyt_l - dt.timedelta(minutes=30)
        hal = [r for h, r in loki if h >= raja and ("KK-HÄLYTYS" in r or "HÄLYTYS JUMI" in r) and "KOE" not in r]
        jumi = [r for r in hal if "JUMI" in r or "odottanut yli 60 min" in r]
        kuolleet = [f"{os.path.basename(p)} PID {pid}" for p, pid, _, e in lukko if e is False]
        if jumi or kuolleet:
            vari, sel = "punainen", "; ".join(kuolleet + [r[6:90] for r in jumi[:2]])
        elif hal:
            vari, sel = "keltainen", f"{len(hal)} KK-hälytystä 30 min sisällä (menevät jo KK:lle): {hal[0][6:80]}"
        else:
            vari, sel = "vihreä", "ei hälytyksiä 30 min; lukot " + (", ".join(f"{os.path.basename(p)} elossa" for p, *_ in lukko) or "vapaat")
        out.append(T("K3", "Ajojono", vari, len(jumi) + len(kuolleet) + len(hal), sel, ["JU", "KK"]))

    # K4 roolien lepo: waiting yli 30 min; rooli, jolla rivi työn alla mutta ei sessiota
    odott = [f"{r} {s['min']} min" for r, s in ses.items() if s["tila"] == "waiting" and s["min"] >= 30]
    tyossa_t = {str(x.get("tekija")) for x in rivit if x.get("tila") == "työn alla" and x.get("tekija")}
    ilman = sorted(t for t in tyossa_t if t not in ses and t not in ILMAN_SESSIOTA and t in TUNNETUT)
    out.append(T("K4", "Roolien lepo", "punainen" if odott or ilman else "vihreä", len(odott) + len(ilman),
                 ", ".join(["odottaa " + x for x in odott] + ["ei sessiota " + x for x in ilman]), ["PT", "KK"]))

    # K5 vahdit: VAHDIT.md vs. ajossa; luettelosta puuttuvat käynnissä olevat; asennetun hookin ero repoon
    teksti = git("show", "origin/main:tools/kunto/VAHDIT.md")
    puuttuu = vahdit_puuttuu(teksti, ladatut)
    if puuttuu is not None and tauko:  # tauolla olevan junan agentit eivät ole puuttuvia vahteja
        puuttuu = [p for p in puuttuu if p.split(":", 1)[1] not in JUNA_AGENTIT + UNITY_VAHDIT]
    if puuttuu is None:
        out.append(T("K5", "Vahdit", "ei mitattu", None, "VAHDIT.md puuttuu", ["PT", "JU"]))
    else:
        tunnisteet = {os.path.basename(r[2:].split("|")[1].strip()) for r in teksti.splitlines()
                      if r.startswith("- ") and r.count("|") >= 3}
        ps = subprocess.run(["pgrep", "-fl", "vahti"], capture_output=True, text=True).stdout
        kaynnissa = set(re.findall(r"([\w.-]*vahti[\w.-]*\.(?:zsh|sh|py))", ps))
        omat = {a for a in agentit if a.startswith(("fi.matkakirja.", "app.matkakirja."))}
        luetteloton = sorted((kaynnissa - tunnisteet) | (omat - tunnisteet))
        hookit = []
        try:
            puu = {r.split("\t")[1].rsplit("/", 1)[1]: r.split()[2] for r in git("ls-tree", "origin/main", "tools/hooks/").splitlines()}
            asennetut = [n for n in puu if os.path.isfile(f"{HOOKIT}/{n}")]
            if asennetut:
                hashit = git("hash-object", *[f"{HOOKIT}/{n}" for n in asennetut]).split()
                hookit = [n for n, hh in zip(asennetut, hashit) if hh != puu[n]]
        except (IndexError, ValueError):
            pass
        kenelle = sorted({p.split(":")[0] for p in puuttuu} | ({"PT"} if hookit else set())) or ["PT", "JU"]
        osat = (["puuttuu " + ", ".join(p.split(":", 1)[1] for p in puuttuu)] if puuttuu else []) + \
               (["asennettu hook eroaa reposta: " + ", ".join(hookit)] if hookit else []) + \
               (["luettelosta puuttuu " + ", ".join(luetteloton)] if luetteloton else [])
        vari = "punainen" if puuttuu or hookit else ("keltainen" if luetteloton else "vihreä")
        # viestit omistajittain: kukin saa vain omat puuttuvansa; PT myös hookien eron
        viestit = []
        for om in sorted({p.split(":")[0] for p in puuttuu} | ({"PT"} if hookit else set())):
            omat_p = [p.split(":", 1)[1] for p in puuttuu if p.split(":")[0] == om]
            teksti = "; ".join((["vahti ei käynnissä: " + ", ".join(omat_p)] if omat_p else []) +
                               (["asennettu hook eroaa reposta: " + ", ".join(hookit)] if hookit and om == "PT" else []))
            if om in TUNNETUT:
                viestit.append({"id": f"K5-{om}", "kenelle": om, "teksti": f"KUNTO K5: {teksti} (tools/kunto/VAHDIT.md)"})
        out.append(T("K5", "Vahdit", vari, len(puuttuu) + len(hookit) + len(luetteloton), "; ".join(osat)[:300], kenelle,
                     viestit=viestit))

    # K6 Postivahdin kirjaus _kunto/kiintio.json
    mk = _mtime(KIINTIO)
    if mk is None:
        out.append(T("K6", "Postivahti", "ei mitattu", None, "kiintio.json puuttuu (Postivahti-1)", ["PT"]))
    else:
        ika = round((hetki - mk) / 60)
        # Postivahdin herätys 3000 s (P-261207-37) → raja 60 min (ennen 30 min: punainen joka herätysvälillä, P-261214-17)
        out.append(T("K6", "Postivahti", "punainen" if ika > 60 else "vihreä", ika, f"kirjaus {ika} min sitten", ["PT"]))

    # K7 Kirjuri: päivän tapahtumaloki uudempi kuin poyta.md yli 30 min
    ml, mp = _mtime(f"{KK_ARKISTO}/tapahtumat-{nyt_l:%Y%m%d}.tsv"), _mtime(POYTA)
    if ml is None or mp is None:
        out.append(T("K7", "Kirjuri", "ei mitattu", None, "päivän tapahtumaloki tai poyta.md puuttuu", ["PT"]))
    else:
        ero = round((ml - mp) / 60)
        out.append(T("K7", "Kirjuri", "punainen" if ero > 30 else "vihreä", max(ero, 0),
                     f"loki {_hhmm(dt.datetime.fromtimestamp(ml))}, pöytä {_hhmm(dt.datetime.fromtimestamp(mp))}", ["PT"]))

    # K8 viestiraja: 3 epäonnistumista 30 min sisällä
    try:
        vr = open(VIESTIRAJA, encoding="utf-8", errors="replace").read().splitlines()[-200:]
    except OSError:
        vr = None
    if vr is None:
        out.append(T("K8", "Viestit", "ei mitattu", None, "viestiraja.log puuttuu (PT-4)", ["KK", "PT"]))
    else:
        n = 0
        for r in vr:
            m = re.match(r"(\d{4}-\d\d-\d\d)[ T](\d\d)[:.](\d\d)", r) or re.match(r"()(\d\d)\.(\d\d) ", r)
            if not m:
                continue
            pv = dt.date.fromisoformat(m.group(1)) if m.group(1) else nyt_l.date()
            h = dt.datetime.combine(pv, dt.time(int(m.group(2)), int(m.group(3))))
            if dt.timedelta(0) <= nyt_l - h <= dt.timedelta(minutes=30):
                n += 1
        out.append(T("K8", "Viestit", "punainen" if n >= 3 else "vihreä", n, f"{n} epäonnistunutta lähetystä 30 min", ["KK", "PT"]))

    # K9 levy
    st = os.statvfs("/System/Volumes/Data")
    gi = round(st.f_bavail * st.f_frsize / 2**30)
    vari = "punainen" if gi < 100 else ("keltainen" if gi < 110 else "vihreä")
    out.append(T("K9", "Levy", vari, gi, f"{gi} Gi vapaana (raja 110 / 100)", ["JU", "KK"]))

    # K10 kiintiö Postivahdin kirjauksesta
    k = _lue_json(KIINTIO)
    try:
        viikko = float(k["viikko"])
        loppu = dt.datetime.fromisoformat(str(k["nollaus"]))
        if loppu.tzinfo is None:
            loppu = loppu.astimezone()
        osuus = (dt.datetime.now(dt.timezone.utc) - (loppu - dt.timedelta(days=7))).total_seconds() / (7 * 86400)
        pun = viikko >= 95 or (viikko > 50 and osuus > 0 and viikko / 100 > 1.15 * osuus)
        out.append(T("K10", "Kiintiö", "punainen" if pun else "vihreä", viikko,
                     f"viikko {viikko:.0f} %, aikaa kulunut {100 * osuus:.0f} %", ["KK"]))
    except (TypeError, KeyError, ValueError):
        out.append(T("K10", "Kiintiö", "ei mitattu", None, "kiintio.json puuttuu tai ilman kenttiä viikko ja nollaus", ["KK"]))

    # K11 KK itse: waiting yli 10 min (konteksti ei mitattu: aloituslukemat.json kertoo vain aloituslukeman)
    kk = ses.get("KK")
    if kk is None:
        out.append(T("K11", "KK itse", "punainen", None, "KK:n sessiota ei löydy", ["PT"]))
    else:
        pun = kk["tila"] == "waiting" and kk["min"] >= 10
        out.append(T("K11", "KK itse", "punainen" if pun else "vihreä", kk["min"],
                     f"KK {kk['tila']} {kk['min']} min (konteksti ei mitattu)", ["PT"]))

    # K12 sivu ja palvelin
    try:
        with urllib.request.urlopen(SIVU_URL, timeout=2) as v:
            vastaa = v.status == 200
    except Exception:  # noqa: BLE001 – mikä tahansa verkkovirhe = ei vastaa
        vastaa = False
    osat = [] if "fi.matkakirja.jako-palvelin" in agentit else ["jako-palvelin ei ladattuna"]
    if not vastaa:
        osat.append("sivu ei vastaa (127.0.0.1:8743)")
    tyo = "fi.matkakirja.tyo-osio" in agentit
    vari = "punainen" if osat else ("vihreä" if tyo else "keltainen")
    out.append(T("K12", "Sivu ja palvelin", vari, int(vastaa),
                 "; ".join(osat) or ("sivu vastaa" + ("" if tyo else "; tyo-osio-agentti ei vielä ladattuna (JU-2)")), ["JU"]))

    # K13 tarkistus itse: edellisen kunto-nyt.json:n ikä tämän ajon alkaessa
    try:
        ed = dt.datetime.fromisoformat(edellinen["aikaleima"]).timestamp()
        ika = round((hetki - ed) / 60)
        out.append(T("K13", "Tarkistus itse", "punainen" if ika > 30 else "vihreä", ika,
                     f"edellinen tarkistus {ika} min sitten", ["KK"]))
    except (TypeError, KeyError, ValueError):
        out.append(T("K13", "Tarkistus itse", "ei mitattu", None, "ensimmäinen ajo (ei edellistä kunto-nyt.json:ia)", ["KK"]))
    return out


# --- viat.tsv: tunnus, tila (auki/kiinni), alku, loppu, kesto_min, kuittaus, selite ---------------------------
VIAT_KENTAT = ["tunnus", "tila", "alku", "loppu", "kesto_min", "kuittaus", "selite"]
AIKA = "%Y-%m-%d %H.%M"


def lue_viat():
    try:
        return list(csv.DictReader(open(VIAT, encoding="utf-8"), delimiter="\t"))
    except OSError:
        return []


def kirjoita_viat(viat):
    import io
    b = io.StringIO()
    w = csv.DictWriter(b, fieldnames=VIAT_KENTAT, delimiter="\t", lineterminator="\n", extrasaction="ignore")
    w.writeheader()
    w.writerows(viat[-2000:])
    _kirjoita(VIAT, b.getvalue())


def paivita_viat(tarkistukset, nyt_l):
    """Avaa viat punaisille, sulkee palanneet. Palauttaa avointen rivien sanakirjan {tunnus: rivi}."""
    viat = lue_viat()
    auki = {v["tunnus"]: v for v in viat if v.get("tila") == "auki"}
    for t in tarkistukset:
        pun = t["vari"] == "punainen"
        v = auki.get(t["tunnus"])
        if pun and v is None:
            v = {"tunnus": t["tunnus"], "tila": "auki", "alku": nyt_l.strftime(AIKA), "loppu": "", "kesto_min": "",
                 "kuittaus": "", "selite": str(t["selite"])[:160].replace("\t", " ")}
            viat.append(v)
            auki[t["tunnus"]] = v
        elif v is not None and not pun:
            v["tila"], v["loppu"] = "kiinni", nyt_l.strftime(AIKA)
            v["kesto_min"] = str(round((nyt_l - dt.datetime.strptime(v["alku"], AIKA)).total_seconds() / 60))
            del auki[t["tunnus"]]
        elif v is not None:
            v["selite"] = str(t["selite"])[:160].replace("\t", " ")
    kirjoita_viat(viat)
    return auki, viat


def kooste(viat, nyt_l):
    """Klo 09/12/15/18/21 ensimmäinen ajo tasatunnin jälkeen: rivi kooste.tsv:hen (viat ja pisin vika jaksolla)."""
    if nyt_l.hour not in KOOSTE_TUNNIT:
        return
    avain = f"{nyt_l:%Y-%m-%d}\t{nyt_l.hour:02d}"
    try:
        vanhat = open(KOOSTE, encoding="utf-8").read()
    except OSError:
        vanhat = "pvm\ttunti\tjakso\tviat\tpisin_min\tpisin\tauki_nyt\n"
    if any(r.startswith(avain + "\t") for r in vanhat.splitlines()):
        return
    loppu = nyt_l.replace(minute=0, second=0, microsecond=0)
    alku = loppu - dt.timedelta(hours=3)
    jaksolla = []
    for v in viat:
        try:
            a = dt.datetime.strptime(v["alku"], AIKA)
            l = dt.datetime.strptime(v["loppu"], AIKA) if v.get("loppu") else nyt_l
        except (KeyError, ValueError):
            continue
        if a < loppu and l > alku:
            jaksolla.append((round((l - a).total_seconds() / 60), v["tunnus"]))
    pisin = max(jaksolla, default=(0, "-"))
    auki = sum(1 for v in viat if v.get("tila") == "auki")
    rivi = f"{avain}\t{alku:%H.%M}–{loppu:%H.%M}\t{len(jaksolla)}\t{pisin[0]}\t{pisin[1]}\t{auki}\n"
    _kirjoita(KOOSTE, vanhat + rivi)


def pika():
    alku_t = time.time()
    nyt_l = dt.datetime.now().astimezone()
    nyt_n = nyt_l.replace(tzinfo=None)
    hetki = alku_t
    edellinen = _lue_json(NYT_JSON)
    try:
        rivit = [x for x in json.load(open(TYOLISTA, encoding="utf-8"))["rivit"] if isinstance(x, dict)]
    except (OSError, ValueError, KeyError, TypeError):
        rivit = None
    ses = lue_sessiot(hetki)
    loki = jonoloki_hanta(nyt_n, 24 * 60)
    lukko = lukot()
    ladatut = subprocess.run(["launchctl", "list"], capture_output=True, text=True).stdout
    tark = []
    if rivit is None:
        tark += [T(f"L{i}", "Työlista", "ei mitattu", None, "tyolista.json ei luettavissa", ["PT"]) for i in range(1, 15)]
        rivit = []
    else:
        tark += lista_tarkistukset(rivit, ses, loki, lukko, nyt_n, hetki)
    tark += talo_tarkistukset(rivit, ses, loki, lukko, nyt_n, hetki, ladatut, edellinen)

    with _lukko():
        auki, viat = paivita_viat(tark, nyt_n)
        for t in tark:
            v = auki.get(t["tunnus"])
            t["alku"] = v["alku"] if v else None
            t["kuittaus"] = v["kuittaus"] or None if v else None
            # punainen vasta, kun vika on kestänyt rajan yli (L6: 10 min); sitä ennen keltainen
            raja = t.pop("punainen_vasta_min", None)
            if raja and v and (nyt_n - dt.datetime.strptime(v["alku"], AIKA)).total_seconds() < raja * 60:
                t["vari"] = "keltainen"
        kooste(viat, nyt_n)
        d = {"aikaleima": nyt_l.isoformat(timespec="seconds"), "klo": _hhmm(nyt_l),
             "kesto_s": round(time.time() - alku_t, 2),
             "levy_gi": next((t["luku"] for t in tark if t["tunnus"] == "K9"), None),
             **{v: sum(1 for t in tark if t["vari"] == v) for v in VARIT},
             "tarkistukset": tark}
        d["kesto_s"] = round(time.time() - alku_t, 2)
        _kirjoita(NYT_JSON, json.dumps(d, ensure_ascii=False, indent=1))
    return d


def tulosta(d):
    """≤ 8 riviä KK:lle."""
    if not d:
        print("KUNTO: kunto-nyt.json puuttuu (aja --pika)")
        return
    ika = round((time.time() - dt.datetime.fromisoformat(d["aikaleima"]).timestamp()) / 60)
    vanha = f" · MYÖHÄSSÄ {ika} min" if ika > 30 else ""
    print(f"KUNTO klo {d['klo']}{vanha}: {d['punainen']} punaista, {d['keltainen']} keltaista, "
          f"{d['ei mitattu']} ei mitattu · levy {d.get('levy_gi')} Gi")
    rivit = [t for t in d["tarkistukset"] if t["vari"] == "punainen"] + [t for t in d["tarkistukset"] if t["vari"] == "keltainen"]
    nayta = rivit[:7] if len(rivit) <= 7 else rivit[:6]
    for t in nayta:
        k = f" · kuitattu: {t['kuittaus']}" if t.get("kuittaus") else ""
        a = f" (vika klo {t['alku'][-5:]} alkaen)" if t.get("alku") else ""
        print(f"{t['vari']} {t['tunnus']} {t['nimi']}: {t['luku']} – {str(t['selite'])[:110]}{a}{k} → {', '.join(t['kenelle'])}")
    if len(rivit) > len(nayta):
        print(f"… ja {len(rivit) - len(nayta)} muuta: {', '.join(t['tunnus'] for t in rivit[len(nayta):])} ({NYT_JSON})")


def posti_rivit(d, tila, hetki):
    """[(id, rivi)] lähetettävät; tila = posti-tila.json ({"lahetetty": {id: aika}, "ensin": {id: aika}})."""
    lah, ensin = tila.setdefault("lahetetty", {}), tila.setdefault("ensin", {})
    pun = {t["tunnus"]: t for t in d["tarkistukset"] if t["vari"] == "punainen"}
    # suljetut viat pois tilasta (sama vika voi taas lähteä heti, kun se avautuu uudelleen)
    for tila_d in (lah, ensin):
        for i in list(tila_d):
            if i == "K13-myöhässä":
                continue
            tun = i.split("-")[0] if not i.startswith("KK-") else i.split("-")[1]
            if tun not in pun:
                del tila_d[i]
    ehd = []  # (järjestys, id, rivi)
    for tun, t in pun.items():
        sel = str(t["selite"])[:140]
        if t.get("viestit"):
            for v in t["viestit"]:
                ehd.append((2 if v["kenelle"] == "PT" else 3, v["id"], f"→ {v['kenelle']}: {v['teksti']} (kunto {v['id']})"))
        else:
            for k in t["kenelle"]:
                if k == "KK" or k not in TUNNETUT:
                    continue
                ehd.append((2 if k == "PT" else 3, f"{tun}-{k}", f"→ {k}: KUNTO {tun} klo {d['klo']}: {t['nimi']}: {sel} (kunto {tun}-{k})"))
        muut = sorted({v["kenelle"] for v in t.get("viestit") or []} or {k for k in t["kenelle"] if k != "KK" and k in TUNNETUT})
        mennyt = f" Mennyt myös {', '.join(muut)}:lle." if muut else ""
        kuittaa = f' Kuittaa: kuntotarkastus.py --kuittaa {tun} "<mitä tehdään>"'
        if tun in KK_SAA and "KK" in t["kenelle"]:
            ehd.append((1, f"KK-{tun}", f"→ KK: KUNTO klo {d['klo']}: {t['nimi']}: {sel}.{mennyt}{kuittaa} (kunto KK-{tun})"))
        elif not t.get("kuittaus"):
            # PT:lle tai JU:lle mennyt punainen, jota ei ole kuitattu 60 minuutissa → KK:lle
            ekat = [a for i, a in ensin.items() if i.split("-")[0] == tun]
            if ekat and hetki - min(ekat) >= 3600:
                ehd.append((1, f"KK-{tun}", f"→ KK: KUNTO klo {d['klo']}: {t['nimi']}: {sel}. Mennyt {', '.join(muut)}:lle "
                                            f"klo {time.strftime('%H.%M', time.localtime(min(ekat)))}, ei kuitattu.{kuittaa} (kunto KK-{tun})"))
    ehd = [(j, i, r) for j, i, r in sorted(ehd) if hetki - float(lah.get(i, 0)) >= VALI_POSTI]
    return [(i, r) for _, i, r in ehd]


def posti(d):
    hetki = time.time()
    if not d:
        print("KUNTO MYÖHÄSSÄ: kunto-nyt.json puuttuu")
        return
    ika = round((hetki - dt.datetime.fromisoformat(d["aikaleima"]).timestamp()) / 60)
    with _lukko():
        tila = _lue_json(POSTI_TILA, {}) or {}
        rivit = posti_rivit(d, tila, hetki)
        _kirjoita(POSTI_TILA, json.dumps(tila, ensure_ascii=False))
    out = []
    if ika > 30 and hetki - float(tila.get("lahetetty", {}).get("K13-myöhässä", 0)) >= VALI_POSTI:
        out.append(f"→ KK: KUNTO MYÖHÄSSÄ (viimeksi klo {d['klo']}, {ika} min sitten): launchd fi.matkakirja.kunto ei aja. "
                   f"(kunto K13-myöhässä)")
    out += [r for _, r in rivit]
    if not out:
        n = d.get("punainen", 0)
        print(f"KUNTO OK {d['klo']} · levy {d.get('levy_gi')} Gi" if not n else
              f"KUNTO {d['klo']} · {n} punaista (jo lähetetty) · levy {d.get('levy_gi')} Gi")
        return
    print("\n".join(out[:4]))


def lahetetty(idt):
    hetki = time.time()
    with _lukko():
        tila = _lue_json(POSTI_TILA, {}) or {}
        for i in idt:
            tila.setdefault("lahetetty", {})[i] = hetki
            tila.setdefault("ensin", {}).setdefault(i, hetki)
        _kirjoita(POSTI_TILA, json.dumps(tila, ensure_ascii=False))
    print("merkitty lähetetyksi: " + ", ".join(idt))


def kuittaa(tunnus, teksti):
    nyt = dt.datetime.now()
    merkinta = f"{nyt:%H.%M} {teksti}".replace("\t", " ").replace("\n", " ")
    with _lukko():
        viat = lue_viat()
        osui = [v for v in viat if v.get("tunnus") == tunnus and v.get("tila") == "auki"]
        for v in osui:
            v["kuittaus"] = merkinta
        if osui:
            kirjoita_viat(viat)
        d = _lue_json(NYT_JSON)
        if d:
            for t in d["tarkistukset"]:
                if t["tunnus"] == tunnus:
                    t["kuittaus"] = merkinta
            _kirjoita(NYT_JSON, json.dumps(d, ensure_ascii=False, indent=1))
    print(f"kuitattu {tunnus}: {merkinta}" + ("" if osui else " (ei avointa vikaa viat.tsv:ssä; kirjattu vain kunto-nyt.json:iin)"))


def pika_main(a):
    if a.kuittaa:
        kuittaa(a.kuittaa[0], a.kuittaa[1])
        return
    if a.lahetetty:
        lahetetty(a.lahetetty)
        return
    d = pika() if a.pika else _lue_json(NYT_JSON)
    if a.tulosta:
        tulosta(d)
    if a.posti:
        posti(d)
    if a.pika and not (a.tulosta or a.posti):
        print(f"KUNTO {d['klo']}: {d['punainen']} punaista, {d['keltainen']} keltaista, {d['ei mitattu']} ei mitattu; "
              f"{d['kesto_s']} s")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--viikko", type=float, help="viikkorajan käyttö prosentteina (get_usage)")
    ap.add_argument("--nollaus", help="viikkorajan nollaushetki ISO")
    ap.add_argument("--kirjaa", action="store_true")
    ap.add_argument("--pika", action="store_true", help="L1–L14 ja K1–K13 → _kunto/kunto-nyt.json, viat.tsv, kooste.tsv")
    ap.add_argument("--tulosta", action="store_true", help="≤ 8 riviä KK:lle (punaiset ja keltaiset)")
    ap.add_argument("--posti", action="store_true", help="1–4 riviä Postivahdille")
    ap.add_argument("--lahetetty", nargs="+", metavar="ID", help="Postivahti: rivi lähetetty")
    ap.add_argument("--kuittaa", nargs=2, metavar=("TUNNUS", "TEKSTI"), help="KK kuittaa vian")
    a = ap.parse_args()
    if a.pika or a.tulosta or a.posti or a.lahetetty or a.kuittaa:
        pika_main(a)  # pikatila ei koske historia.csv:hen eikä aja git fetchiä
        return
    nyt, L = mittaa(a)
    hist = lue_historia()
    paiva = nyt.strftime("%Y-%m-%d")
    eilen = next((h for h in reversed(hist) if h.get("pvm") != paiva), {})
    rivit = []
    for k, (v, raja, lisa) in L.items():
        e = eilen.get(k, "")
        pun = punainen(k, v, raja, lisa)
        t = f"{'🔴' if pun else '·'} {k}: {v}" + (f" (eilen {e})" if e != "" else "") + (f" [raja {raja}]" if raja is not None else "") + (f" – {lisa}" if lisa else "")
        rivit.append((not pun, t))
    rivit.sort(key=lambda x: x[0])
    pun = sum(1 for p, _ in rivit if not p)
    print(f"KUNTOTARKASTUS {nyt:%d.%m.%Y %H.%M}: {pun} rajan yli")
    tiivis = [t for _, t in rivit]
    if len(tiivis) > 14:  # ≤ 15 riviä: punaiset aina, vihreät yhdistetään
        pun_r = [t for p, t in rivit if not p]
        muut = [t.lstrip("· ") for p, t in rivit if p]
        tila = 14 - len(pun_r)
        koko = len(muut)
        ryhmat = [muut[i::tila] for i in range(tila)] if tila > 0 else [muut]
        tiivis = pun_r + ["· " + " | ".join(r) for r in ryhmat if r]
        if koko == 0:
            tiivis = pun_r
    print("\n".join(tiivis[:14]))
    if a.kirjaa:
        os.makedirs(os.path.dirname(HIST), exist_ok=True)
        uusi = {"pvm": paiva, **{k: v for k, (v, _, _) in L.items()}}
        hist = [h for h in hist if h.get("pvm") != paiva] + [uusi]
        kentat = list(dict.fromkeys(k for h in hist for k in h))
        tmp = HIST + ".tmp"
        with open(tmp, "w", encoding="utf-8", newline="") as f:
            w = csv.DictWriter(f, fieldnames=kentat)
            w.writeheader()
            w.writerows(hist)
        os.replace(tmp, HIST)


if __name__ == "__main__":
    main()
