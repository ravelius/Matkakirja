#!/usr/bin/env python3
"""KONTEKSTIVAHTI kaikille rooleille (omistaja 31.10.2026 klo 22.17: "Jokainen rooli näkee oman kokonsa ja luovuttaa
työnsä rajalla."). Asennus: bash tools/hooks/asenna-kontekstivahti-hook.sh (omistaja ajaa itse; käyttäjätaso
~/.claude/settings.json, joten koskee myös roolien worktreitä).

Rooli päätellään session kansiosta (cwd), rajat kortti nollaus-ja-luovutus 1 (pehmeä–kova) TOKENEINA (KK:N PÄÄTÖS 2.12. 09.52,
P-261202-15: samat kohdat kuin ennen ikkunan vaihtoa 1 M → 400 k, ei prosentteja): Postivahti 130–200 k; muut 10 k × 2/3 × (aloituksen
lukema +15 / +25), kuitenkin vähintään 10 k × (lukema +5 / +10) (lukema = vanha % 1 M:n ikkunasta, Matkakirja-posti/aloituslukemat.json,
KK 14.11. 16.15; kolmannes alas KK 1.12. 21.55); lukema puuttuu → Laitetestaaja ja Äänittäjä 200–270 k, muut 170–230 k.
Viesti näyttää tokenit ja osuuden mallin ikkunasta (IKKUNAT).
APULAISET (KK 1.12. 21.55): apulaisen oma konteksti ≥ 170 k → käsky palata ennen 200 k:ta, myös Matkakirja-fablessa. Päätoimittajan ja Keskustelukanavan
yhteinen kansio Matkakirja-fable ohitetaan: sillä on oma vahti (pt-taulu-muistutus.py). Koskee vain kansioita
/Users/Shared/Claude/Matkakirja-* ja /Users/Shared/Claude/wt/* (ei omistajan muita projekteja).
Mittaus enintään kerran 2 minuutissa ja muistutus enintään kerran 10 minuutissa per laji ja sessio
(tila /Users/Shared/Claude/hooks/.kontekstivahti-tila.json). Ei koskaan estä mitään; virheessä hiljaa.
"""
import json
import os
import re
import sys
import time

TILA = "/Users/Shared/Claude/hooks/.kontekstivahti-tila.json"
OHITA = "/Users/Shared/Claude/Matkakirja-fable"
KOSKEE = ("/Users/Shared/Claude/Matkakirja-", "/Users/Shared/Claude/wt/")  # KK 31.10. 22.2x: ei omistajan muita projekteja
MITTAUSVALI = 120
VALI = 600
APULAISRAJA = 170_000  # KK 1.12. 21.55: apulainen palaa ennen 200 k:ta
IKKUNAT = {"claude-opus": 400_000, "claude-fable": 400_000, "claude-sonnet": 400_000}  # vain %-näyttöön (get_usage 2.12. 09.5x: contextWindow 400000)
IKKUNA = 400_000  # oletus, jos mallia ei tunnisteta


def ikkuna(malli):
    return next((v for k, v in IKKUNAT.items() if str(malli or "").startswith(k)), IKKUNA)
LOPPU_TAVUT = 3_000_000
ALOITUSLUKEMAT = "/Users/Shared/Claude/Matkakirja-posti/aloituslukemat.json"  # Postivahti mittaa nollauksen jälkeen
# Kansion (tai työpuun) nimen alku → avain aloituslukemat.json:ssa (osoitekirja.md)
ROOLIAVAIMET = (
    ("matkakirja-3d-selvittaja", "NS"), ("ns-", "NS"),
    ("matkakirja-natiivi-ui", "NUI"), ("nui-", "NUI"),
    ("matkakirja-pelikoodari", "PK"), ("pk-", "PK"),
    ("matkakirja-karttaseppa", "KS"), ("ks-", "KS"),
    ("matkakirja-linnanrakentaja", "LAV"), ("lav-", "LAV"),
    ("matkakirja-sisaltokirjuri", "SK"),
    ("matkakirja-julkaisija", "JU"),
    ("matkakirja-valoseppa", "VS"), ("valoseppa-", "VS"),
    ("proto-kk-nayttamo", "Näyttämöseppä"),
    ("matkakirja-asemataulu", "Näyttämöseppä"),  # NSe:n ikkuna on Asemataulun kansiossa (osoitekirja 13.11.; KK 15.11. 11.14)
)

PITKAT = {"NS": "Natiiviseppä", "KS": "Karttaseppä", "VS": "Valoseppä", "ÄÄ": "Äänittäjä"}


def aloituslukema(cwd):
    """Roolin aloituksen lukema (%) Postivahdin tiedostosta, tai None. Avain kansion nimestä (ROOLIAVAIMET)."""
    nimi = os.path.basename(cwd.rstrip("/")).lower()
    avain = next((a for alku, a in ROOLIAVAIMET if nimi.startswith(alku)), None)
    if not avain:
        return None
    try:
        with open(ALOITUSLUKEMAT, encoding="utf-8") as f:
            data = json.load(f)
        # Postivahti kirjoittaa osin pitkillä nimillä (Natiiviseppä, Karttaseppä): pitkä nimi ensin, sitten lyhenne
        luku = next((data[k].get("luku") for k in (PITKAT.get(avain), avain) if k and isinstance(data.get(k), dict)
                     and data[k].get("luku") is not None), None)
        return int(luku) if luku is not None else None  # merkkijono ("ei luettu") → ValueError → None
    except (OSError, ValueError, TypeError, AttributeError):
        return None


ROOLI_PEHMEA, ROOLI_KOVA = 150_000, 180_000  # KK:N PÄÄTÖS 7.12.2026 15.00 (TAHTI P-261207-37): roolien nollausraja 180 k, NR 200 k (ennen 250 k, 6.12. 00.35)
NR_PEHMEA, NR_KOVA = 170_000, 200_000


def rajat(cwd):
    """Kiinteä raja kaikille rooleille (KK:N PÄÄTÖS 7.12. 15.00): muut 150–180 k, NR 170–200 k, Postivahti 130–180 k; CHAT oma (P-261206-23)."""
    r, p, k = _rajat(cwd)
    if r == "CHAT":
        return r, p, k
    if r == "NR":
        return r, NR_PEHMEA, NR_KOVA
    if r == "Postivahti":
        return r, p, min(k, ROOLI_KOVA)
    return r, ROOLI_PEHMEA, ROOLI_KOVA


def _rajat(cwd):
    """Pehmeä ja kova raja tokeneina (KK:N PÄÄTÖS 2.12. 09.52, P-261202-15; kortti nollaus-ja-luovutus 1). Vanhat %-luvut olivat 1 M:n
    ikkunasta, joten 1 % = 10 k."""
    nimi = os.path.basename(cwd.rstrip("/")).lower()
    if "posti" in nimi:
        return "Postivahti", 130_000, 200_000
    if nimi == "matkakirja-chat":  # P-261206-20; P-261206-23 (OMISTAJAN PÄÄTÖS 6.12. 16.49, Johtaja 16.50): CHAT ennakko 330 k, nollaus 350 k
        return "CHAT", 330_000, 350_000
    if nimi.startswith(("matkakirja-nahtavyysrakentaja", "nr-")):  # P-261207-11 (KK:N PÄÄTÖS 7.12. 08.41): NR kokeena 250–300 k
        return "NR", 250_000, 300_000
    luku = aloituslukema(cwd)
    if luku is not None:  # kortti nollaus-ja-luovutus 1 (KK 1.12. 21.55)
        return (f"rooli, aloitus {luku * 10} k", 10_000 * max(round((luku + 15) * 2 / 3), luku + 5),
                10_000 * max(round((luku + 25) * 2 / 3), luku + 10))
    if "laitetestaaja" in nimi:
        return "Laitetestaaja", 200_000, 270_000
    if "aanittaja" in nimi:
        return "Äänittäjä", 200_000, 270_000
    return "rooli", 170_000, 230_000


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


def konteksti_tokenit(polku, apulainen=False):
    """Viimeisen mallikutsun konteksti tokeneina (pääkeskustelu, tai apulaisen oma tallenne), tai None (sama laskenta kuin pt-taulu-muistutus.py)."""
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
        if e.get("type") != "assistant" or bool(e.get("isSidechain")) != apulainen:
            continue
        u = (e.get("message") or {}).get("usage") or {}
        tokenit = u.get("input_tokens", 0) + u.get("cache_read_input_tokens", 0) + u.get("cache_creation_input_tokens", 0)
        if tokenit:
            return tokenit
    return None


def viimeinen_malli(polku):
    """Viimeisen mallikutsun malli tallenteen lopusta (ikkuna mallin mukaan), tai None."""
    try:
        with open(polku, "rb") as f:
            f.seek(0, os.SEEK_END)
            f.seek(max(0, f.tell() - LOPPU_TAVUT))
            mallit = re.findall(rb'"model":"(claude-[a-z0-9.-]+)"', f.read())
        return mallit[-1].decode() if mallit else None
    except OSError:
        return None


def k(n):
    return f"{round(n / 1000)} k"


def tulosta(d, teksti):
    tapahtuma = d.get("hook_event_name") or "PostToolUse"
    print(json.dumps({"hookSpecificOutput": {"hookEventName": tapahtuma, "additionalContext": teksti}}, ensure_ascii=False))


def apulaisvahti(d, agentti):
    """Apulaisen tallenne: <session tallenne ilman .jsonl>/subagents/agent-<id>.jsonl."""
    polku = str(d.get("transcript_path") or "")
    if not agentti.isalnum():
        return
    oma = os.path.join(polku.removesuffix(".jsonl"), "subagents", f"agent-{agentti}.jsonl")
    t = lue_tila()
    nyt = time.time()
    if nyt - float(t.get(f"mittaus:apulainen:{agentti}", 0)) < MITTAUSVALI:
        return
    t[f"mittaus:apulainen:{agentti}"] = nyt
    kirjoita_tila(t)
    if not os.path.exists(oma):
        return
    tokenit = konteksti_tokenit(oma, apulainen=True)
    if tokenit is not None and tokenit >= APULAISRAJA:
        tulosta(d, f"KONTEKSTIVAHTI (hook): apulaisen konteksti {tokenit // 1000} k ≥ {APULAISRAJA // 1000} k. Palaa ennen 200 k:ta: "
                   "vie vaihe turvalliseen kohtaan ja palauta heti tulos, polut ja kesken jäänyt (≤ 15 riviä); ei uusia lukuja.")


def main():
    try:
        d = json.load(sys.stdin)
    except ValueError:
        return
    cwd = str(d.get("cwd") or os.getcwd())
    agentti = str(d.get("agent_id") or "")
    if agentti:
        if cwd.startswith(KOSKEE):
            apulaisvahti(d, agentti)
        return
    if cwd.rstrip("/") == OHITA or not cwd.startswith(KOSKEE):
        return
    polku = str(d.get("transcript_path") or "")
    sessio = str(d.get("session_id") or "")
    if not polku or not os.path.exists(polku):
        return
    t = lue_tila()
    nyt = time.time()
    if nyt - float(t.get(f"mittaus:{sessio}", 0)) < MITTAUSVALI:
        return
    t[f"mittaus:{sessio}"] = nyt
    tokenit = konteksti_tokenit(polku)
    rooli, pehmea, kova = rajat(cwd)
    teksti = None
    if tokenit is not None and tokenit >= pehmea:
        laji = "kova" if tokenit >= kova else "pehmea"
        p = f"{k(tokenit)} ({round(100 * tokenit / ikkuna(viimeinen_malli(polku)))} % ikkunasta)"
        if nyt - float(t.get(f"{laji}:{sessio}", 0)) >= VALI:
            t[f"{laji}:{sessio}"] = nyt
            if laji == "kova":
                teksti = (f"KONTEKSTIVAHTI (hook): konteksti {p} ≥ {k(kova)}: KOVA RAJA ({rooli}, kortti nollaus-ja-luovutus 1). Lopeta uudet "
                          "työt, vie vaihe turvalliseen kohtaan, kirjoita luovutus (/Users/Shared/Claude/luovutukset/<rooli>-<pvm>-<klo>.md) "
                          "ja nollaa itsesi (clear_session self), ei viestiä Postivahdille. Toistuu 10 min välein.")
            else:
                teksti = (f"KONTEKSTIVAHTI (hook): konteksti {p} ≥ {k(pehmea)}: pehmeä raja ({rooli}, kortti nollaus-ja-luovutus 1). Ei uusia "
                          f"isoja tehtäviä; luovutus ja nollaus ensimmäisellä luontevalla tauolla, viimeistään {k(kova)}:ssa.")
    kirjoita_tila(t)
    if teksti:
        tulosta(d, teksti)


if __name__ == "__main__":
    try:
        main()
    except Exception:  # noqa: BLE001 — hook ei saa koskaan kaataa vuoroa
        pass
