#!/usr/bin/env python3
"""ASEMATAULUN MUISTUTUS Päätoimittajalle (omistaja 12.10.2026 klo 21.4x: "tee korjaus joka pitää huolen
että työlista ja asemataulu pysyy päivitettynä kaikissa tilanteissa") + KONTEKSTIVAHTI (omistaja 15.10.2026
klo 14.39: "selvitä miksi päätoimittajan konteksti pääsi karkaamaan ja varmista että ... jatkossa ei tapahdu").

Hook (vain Päätoimittajan checkout, Matkakirja-fable/.claude/settings.local.json):
- PostToolUse SendMessage|send_message: kun PT:n viesti kuittaa, lukitsee tai kertoo junasta/TF:stä,
  lisätään kontekstiin muistutus kirjata se Asemataulun tiedostoihin.
- UserPromptSubmit: kun omistaja kirjoittaa (ei roolien viestit eikä ajastukset), muistutus lisätä uusi
  pyyntö työlistaan.
- KONTEKSTIVAHTI (molemmat tapahtumat, myös roolien viestit): lukee session oman tallenteen viimeisen
  mallikutsun kontekstin TOKENEINA (KK:N PÄÄTÖS 2.12. 09.52, P-261202-15, kortti nollaus-ja-luovutus 1: samat kohdat kuin ennen ikkunan
  vaihtoa 1 M → 400 k): PT pehmeä 200 k / kova 270 k; KK (JOHTAJA) ennakko 230 k, nollaus 250 k (omistaja 10.12. 12.24).
  Viesti kertoo kummankin säännön, koska koukku ei tiedä roolia. Ei riipu Postivahdista.
- KK:N VÄLITTÄMÄT OMISTAJAN PÄÄTÖKSET (2.11.2026): UserPromptSubmit-viesti KK:lta (from=KK:n id), jonka rivi alkaa
  "OMISTAJAN PÄÄTÖS|OMISTAJAN PYYNTÖ|OMISTAJA klo", muistuttaa kirjaamaan sen työlistaan tools/asemataulu/tyolista.py:llä
  (omistaja puhuu vain Keskustelukanavan kautta, joten ennen näitä viestejä ei muistutettu lainkaan).
- TYÖLISTAN AKTIIVISET VANHENTUNEET (molemmat tapahtumat): enintään 3 "työn alla" -riviä, joiden ts on yli 3 h mutta alle 48 h vanha.
Muistutus enintään kerran 10 minuutissa per laji ja sessio (tila /Users/Shared/Claude/hooks/.pt-taulu-tila.json).
Ei koskaan estä mitään; virheessä hiljaa.
"""
import json
import os
import re
import subprocess
import sys
import time

TILA = os.environ.get("PT_TAULU_TILA") or "/Users/Shared/Claude/hooks/.pt-taulu-tila.json"
VALI = 600
DATA = os.environ.get("PT_TAULU_DATA") or "/Users/Shared/Claude/Matkakirja-fable/scratchpad/asemataulu/data/talo"
TARKISTIN = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "asemataulu", "tarkista-junat.py")
if not os.path.exists(TARKISTIN):  # asennettu kopio /Users/Shared/Claude/hooks/ (KK 2.11.)
    TARKISTIN = "/Users/Shared/Claude/Matkakirja-fable/tools/asemataulu/tarkista-junat.py"
# vain KK:n lähettämä viesti, jonka rivi alkaa päätöksellä tai pyynnöllä (KK 2.11. 12.1x: PT:n lainaus laukaisi muistutuksen KK:ssa)
KK_IDT = ("local_d5f31591-21fa-4cb0-bab3-bcd3435d075a", "local_37f7c945-e1a0-4638-90b8-93c389a36fbe",
          "local_231e4bad-b9fe-41b8-8b45-02e35c45ebbe")  # sami.reivinen, vvi, päätili (CLAUDE.md)
OMISTAJAN_VIESTI = re.compile(r"(?m)^\s*(OMISTAJAN PÄÄTÖS|OMISTAJAN PYYNTÖ|OMISTAJA) klo")
TYOLISTA_KOMENTO = "python3 -I tools/asemataulu/tyolista.py"
VANHA_H = 3
JUNA = re.compile(r"KUITATTU|LUKITSE|OMISTAJA PYYSI|BUILD 1\d\d|TF 1\d\d|juna(an)? 1\d\d", re.I)
IKKUNA = 400_000  # vain %-näyttöön (get_usage 2.12. 09.5x: contextWindow 400000 sekä Opus (PT) että Fable (KK))
PT_PEHMEA, PT_KOVA, KK_ENNAKKO, KK_NOLLAUS = 200_000, 270_000, 230_000, 250_000  # P-261202-15; P-261210-13 (omistaja 12.24, Johtaja): JOHTAJA ennakko 230 k, nollaus 250 k (oli 180/200, P-261206-23)
LOPPU_TAVUT = 3_000_000  # viimeinen mallikutsu löytyy tallenteen lopusta


def lue_tila():
    try:
        with open(TILA, encoding="utf-8") as f:
            return json.load(f)
    except (OSError, ValueError):
        return {}


def kirjoita_tila(t):
    try:
        tmp = TILA + ".tmp"
        with open(tmp, "w", encoding="utf-8") as f:
            json.dump(t, f)
        os.replace(tmp, TILA)
    except OSError:
        pass


def saa_muistuttaa(laji, sessio="", vali=VALI):
    # 14.10.2026: raja per sessio (PT ja Keskustelukanava jakavat kansion, eivät saa kuluttaa toistensa muistutuksia)
    avain = f"{laji}:{sessio}" if sessio else laji
    t = lue_tila()
    nyt = time.time()
    if nyt - float(t.get(avain, 0)) < vali:
        return False
    t[avain] = nyt
    kirjoita_tila(t)
    return True


def konteksti_tokenit(polku):
    """Viimeisen pääkeskustelun mallikutsun konteksti tokeneina, tai None."""
    with open(polku, "rb") as f:
        f.seek(0, os.SEEK_END)
        koko = f.tell()
        f.seek(max(0, koko - LOPPU_TAVUT))
        rivit = f.read().splitlines()
    for rivi in reversed(rivit):
        if b'"usage"' not in rivi:
            continue
        try:
            e = json.loads(rivi)
        except ValueError:
            continue
        if e.get("type") != "assistant" or e.get("isSidechain"):
            continue
        u = (e.get("message") or {}).get("usage") or {}
        tokenit = u.get("input_tokens", 0) + u.get("cache_read_input_tokens", 0) + u.get("cache_creation_input_tokens", 0)
        if tokenit:
            return tokenit
    return None


def kontekstivahti(d, sessio):
    """PT ja KK jakavat kansion, eikä koukku tiedä roolia: viesti kertoo kummankin säännön, sessio toimii omansa mukaan."""
    polku = str(d.get("transcript_path") or "")
    if not polku or not os.path.exists(polku):
        return None
    tokenit = konteksti_tokenit(polku)
    if tokenit is None or tokenit < min(KK_ENNAKKO, PT_PEHMEA):
        return None
    p = f"{round(tokenit / 1000)} k ({round(100 * tokenit / IKKUNA)} % ikkunasta)"
    LUOV = ("luovutus tiedostoksi /Users/Shared/Claude/luovutukset/<rooli>-<pvm>-<klo>.md (≤ 8 kt, ei työpuuta/haaraa/PR:ää), "
            "tallenne (python3 tools/tallenna-keskustelu.py <keskustelu-uuid> <Rooli>), nollaus (clear_session self), ei viestiä Postivahdille")
    # 10.12. 12.24: viesti alkaa pienemmästä rajasta (PT 200 k, JOHTAJA 230 k); kumpikin osa vasta oman rajansa jälkeen.
    kk = (f"JOHTAJA (nollaus {KK_NOLLAUS // 1000} k): aloitus.md, nollaa itsesi heti." if tokenit >= KK_NOLLAUS else
          f"JOHTAJA: {KK_ENNAKKO // 1000} k:ssa ennakko ja aloitus.md ajan tasalle, nollaus {KK_NOLLAUS // 1000} k:ssa työn rajalla ilman korttia (kortti nollaus-ja-luovutus 3)."
          if tokenit >= KK_ENNAKKO else f"JOHTAJA: ei toimia (ennakko {KK_ENNAKKO // 1000} k).")
    if tokenit >= PT_KOVA:
        if not saa_muistuttaa("konteksti-kova", sessio, VALI):
            return None
        return (f"KONTEKSTIVAHTI (hook): konteksti {p} ≥ 270 k: KOVA RAJA (kortti nollaus-ja-luovutus 1 ja 10). "
                f"PÄÄTOIMITTAJA: lopeta uudet työt: {LUOV}; toistuu 10 min välein. {kk}")
    if tokenit >= KK_NOLLAUS:
        if not saa_muistuttaa("konteksti-kknollaus", sessio, VALI):
            return None
        pt = (f"PÄÄTOIMITTAJA: pehmeä raja, ei uusia isoja tehtäviä; ensimmäisellä luontevalla tauolla, viimeistään 270 k:ssa: {LUOV}. "
              if tokenit >= PT_PEHMEA else "PÄÄTOIMITTAJA: ei toimia. ")
        return f"KONTEKSTIVAHTI (hook): konteksti {p} (kortti nollaus-ja-luovutus 1). {pt}{kk}"
    if not saa_muistuttaa("konteksti-pehmea", sessio, 2 * VALI):
        return None
    pt = (f"PÄÄTOIMITTAJA: pehmeä raja, ei uusia isoja tehtäviä; ensimmäisellä luontevalla tauolla, viimeistään 270 k:ssa: {LUOV}. "
          if tokenit >= PT_PEHMEA else "PÄÄTOIMITTAJA: ei toimia. ")
    return f"KONTEKSTIVAHTI (hook): konteksti {p} (kortti nollaus-ja-luovutus 1). {pt}{kk}"


def taulumuistutus(d, tapahtuma, sessio):
    if tapahtuma == "UserPromptSubmit":
        p = str(d.get("prompt") or "")
        if any(f'from="{k}"' in p for k in KK_IDT) and OMISTAJAN_VIESTI.search(p):
            if saa_muistuttaa("omistaja-kk", sessio):
                return ("ASEMATAULU (hook): Keskustelukanava välitti omistajan päätöksen tai pyynnön. Kirjaa se työlistaan "
                        f"samassa vuorossa: {TYOLISTA_KOMENTO} lisaa \"OTSIKKO\" --teksti \"…\" --lisa \"…\" (uusi) tai "
                        f"{TYOLISTA_KOMENTO} tilanne \"OTSIKKO\" \"teksti\" [--juna N] (olemassa oleva rivi); valmis: … valmis \"OTSIKKO\" \"teksti\".")
            return None
        if not p.strip() or "cross-session-message" in p or p.lstrip().startswith(("JONOKIERROS", "<", "Another Claude session")):
            return None
        if saa_muistuttaa("omistaja", sessio):
            return ("ASEMATAULU (hook): jos omistajan viesti on uusi pyyntö tai päätös: Keskustelukanava välittää sen "
                    "sanatarkasti Päätoimittajalle, ja Päätoimittaja lisää sen työlistaan "
                    f"({DATA}/tyolista.json: oma paketti tai Työn alla -rivi) samassa vuorossa.")
        return None
    viesti = str((d.get("tool_input") or {}).get("message") or "")
    if JUNA.search(viesti) and saa_muistuttaa("juna", sessio):
        return ("ASEMATAULU (hook): päivitä tämä kuittaus/junatapahtuma tiedostoihin "
                f"{DATA}/junat.json (Valmiina / Työn alla) ja tyolista.json (paketin tilanne, 'Junassa N:') "
                "ennen vuoron loppua; Postivahti vie muuttuneet tiedostot tauluun.")
    return None


def junarivivahti(d, sessio):
    """Junarivien muoto (omistaja 2.11.2026): ajaa tarkistimen paikalliselle talo-kansiolle ja ilmoittaa virheet
    (enintään 3 riviä, kerran 5 min välein per sessio). Aikaraja 10 s; virheessä hiljaa."""
    if not os.path.isdir(DATA) or not os.path.exists(TARKISTIN):
        return None
    try:
        r = subprocess.run([sys.executable, "-I", TARKISTIN, "--kansio", DATA], capture_output=True, text=True, timeout=10)
    except (OSError, subprocess.SubprocessError):
        return None
    virheet = [x[7:] for x in r.stdout.splitlines() if x.startswith("VIRHE: ")]
    if not virheet or not saa_muistuttaa("junarivit", sessio, 300):
        return None
    return ("JUNARIVIT VIRHEELLISET: %d virhettä, korjaa junat.json tools/asemataulu/juna.py:llä (ei käsin): %s"
            % (len(virheet), " | ".join(v[:140] for v in virheet[:3])))


def tyolistavanhat(d, sessio):
    """Yli 3 h päivittämättömät työn alla/kesken -rivit ja keskeneräiset rivit, joiden uusin tilanne sanoo valmis
    (omistaja 2.11. 11.49: "Työlistassa on vielä vanhoja juttuja"); enintään 3 kumpaakin, kerran 10 min per sessio."""
    polku = os.path.join(DATA, "tyolista.json")
    if not os.path.exists(polku):
        return None
    with open(polku, encoding="utf-8") as f:
        tl = json.load(f)
    nyt = time.time() * 1000
    vanhat = []
    valmiit = []
    for r in tl.get("rivit") or []:
        if not isinstance(r, dict) or not str(r.get("tila", "")) == "työn alla":  # jonomalli 10.11.: vain todella työn alla
            continue
        uusin = str(r.get("tilanne", "")).split("\n")[0]
        if re.search(r"\bvalmis\b|valmiina junassa|junassa 2\d\d \(TF", uusin, re.I) and not re.search(r"\bei valmis|kun .* valmis", uusin, re.I):
            valmiit.append(str(r.get("otsikko", "?"))[:60])
        ts = r.get("ts")
        if isinstance(ts, str) and ts.strip().isdigit():
            ts = int(ts)
        if isinstance(ts, bool) or not isinstance(ts, (int, float)):
            continue
        ika_h = (nyt - ts) / 3_600_000
        # KK 16.11. 20.1x (suunnitelma 20261116-aina-toita.md kohta 5): "työn alla ilman tuoretta tilannetta" -muistutus poistettu.
        if False and ika_h > VANHA_H:
            vanhat.append((ika_h, str(r.get("otsikko", "?"))[:60]))
    if not (vanhat or valmiit) or not saa_muistuttaa("tyolista-vanha", sessio):
        return None
    vanhat.sort(reverse=True)
    osat = []
    if vanhat:
        osat.append("työn alla -rivejä ilman tuoretta tilannetta: "
                    + "; ".join("%s (%d h)" % (o, h) for h, o in vanhat[:3]))
    if valmiit:
        osat.append("tilanne sanoo valmis mutta tila ei: " + "; ".join(valmiit[:3]))
    return (f"TYÖLISTA (hook): {'. '.join(osat)}. Päivitä: "
            f"{TYOLISTA_KOMENTO} tilanne \"OTSIKKO\" \"teksti\" [--juna N] tai valmis.")


def odottavat_aamulla(d, sessio):
    """Odottaa-rivit kerran päivässä aamulla (omistaja 2.11.2026 klo 11.59): ensimmäisellä tapahtumalla klo 6–12."""
    nyt = time.localtime()
    if not 6 <= nyt.tm_hour < 12:
        return None
    polku = os.path.join(DATA, "tyolista.json")
    if not os.path.exists(polku):
        return None
    with open(polku, encoding="utf-8") as f:
        tl = json.load(f)
    odottavat = [r for r in tl.get("rivit") or [] if isinstance(r, dict) and str(r.get("tila", "")) == "pidossa"]
    if not odottavat or not saa_muistuttaa("odottavat-" + time.strftime("%Y%m%d", nyt), sessio, vali=86400):
        return None
    return (f"TYÖLISTA (hook, kerran päivässä aamulla): käy {len(odottavat)} Odottaa-riviä läpi: valmiit valmiiksi, "
            f"korvautuneet pois, jatkuvat Työn alle, muille tämän päivän tilanne ({TYOLISTA_KOMENTO} tilanne|valmis).")


def sanavahti(d, sessio):
    """SANAVAHTI (muisti pala 5, 17.11.2026): lähtevän viestin varoitus (S-01, S-02, omistajan nimi ehdossa, KK:N PÄÄTÖS ilman
    hakua) ja omistajan viestin talteenottomuistutus. Vain varoitusrivi, ei estä. Säännöt: sanavahti-saannot.json."""
    import importlib.util
    polku = os.path.join(os.path.dirname(os.path.abspath(__file__)), "sanavahti.py")
    if not os.path.exists(polku):
        return None
    spec = importlib.util.spec_from_file_location("sanavahti", polku)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m.hook_teksti(d) or None


def main():
    try:
        d = json.load(sys.stdin)
    except ValueError:
        return
    tapahtuma = d.get("hook_event_name") or "PostToolUse"
    sessio = str(d.get("session_id") or "")
    tekstit = []
    for osa in (kontekstivahti, junarivivahti, tyolistavanhat, odottavat_aamulla, lambda d_, s_: taulumuistutus(d_, tapahtuma, s_),
                sanavahti):
        try:
            t = osa(d, sessio)
        except Exception:  # noqa: BLE001 — yksi osa ei saa kaataa toista
            t = None
        if t:
            tekstit.append(t)
    if tekstit:
        print(json.dumps({"hookSpecificOutput": {"hookEventName": tapahtuma, "additionalContext": "\n".join(tekstit)}},
                         ensure_ascii=False))


if __name__ == "__main__":
    try:
        main()
    except Exception:  # noqa: BLE001 — hook ei saa koskaan kaataa vuoroa
        pass
