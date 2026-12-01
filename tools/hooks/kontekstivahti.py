#!/usr/bin/env python3
"""KONTEKSTIVAHTI kaikille rooleille (omistaja 31.10.2026 klo 22.17: "Jokainen rooli näkee oman kokonsa ja luovuttaa
työnsä rajalla."). Asennus: bash tools/hooks/asenna-kontekstivahti-hook.sh (omistaja ajaa itse; käyttäjätaso
~/.claude/settings.json, joten koskee myös roolien worktreitä).

Rooli päätellään session kansiosta (cwd), rajat kortti nollaus-ja-luovutus 1 (pehmeä–kova): Postivahti 13–20;
muut 2/3 × (aloituksen lukema +15 / +25), kuitenkin vähintään lukema +5 / +10 (Matkakirja-posti/aloituslukemat.json,
KK 14.11. 16.15; kolmannes alas KK 1.12. 21.55); lukema puuttuu → Laitetestaaja ja Äänittäjä 20–27, muut 17–23.
APULAISET (KK 1.12. 21.55): apulaisen oma konteksti ≥ 170 k → käsky palata ennen 200 k:ta, myös Matkakirja-fablessa. Päätoimittajan ja Keskustelukanavan
yhteinen kansio Matkakirja-fable ohitetaan: sillä on oma vahti (pt-taulu-muistutus.py). Koskee vain kansioita
/Users/Shared/Claude/Matkakirja-* ja /Users/Shared/Claude/wt/* (ei omistajan muita projekteja).
Mittaus enintään kerran 2 minuutissa ja muistutus enintään kerran 10 minuutissa per laji ja sessio
(tila /Users/Shared/Claude/hooks/.kontekstivahti-tila.json). Ei koskaan estä mitään; virheessä hiljaa.
"""
import json
import os
import sys
import time

TILA = "/Users/Shared/Claude/hooks/.kontekstivahti-tila.json"
OHITA = "/Users/Shared/Claude/Matkakirja-fable"
KOSKEE = ("/Users/Shared/Claude/Matkakirja-", "/Users/Shared/Claude/wt/")  # KK 31.10. 22.2x: ei omistajan muita projekteja
MITTAUSVALI = 120
VALI = 600
APULAISRAJA = 170_000  # KK 1.12. 21.55: apulainen palaa ennen 200 k:ta
IKKUNA = 1_000_000  # get_usage: contextWindow 1000000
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


def rajat(cwd):
    nimi = os.path.basename(cwd.rstrip("/")).lower()
    if "posti" in nimi:
        return "Postivahti", 13, 20
    luku = aloituslukema(cwd)
    if luku is not None:  # kortti nollaus-ja-luovutus 1 (KK 1.12. 21.55)
        return f"rooli, aloitus {luku} %", max(round((luku + 15) * 2 / 3), luku + 5), max(round((luku + 25) * 2 / 3), luku + 10)
    if "laitetestaaja" in nimi:
        return "Laitetestaaja", 20, 27
    if "aanittaja" in nimi:
        return "Äänittäjä", 20, 27
    return "rooli", 17, 23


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


def konteksti_prosentti(polku):
    tokenit = konteksti_tokenit(polku)
    return None if tokenit is None else round(100 * tokenit / IKKUNA)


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
    p = konteksti_prosentti(polku)
    rooli, pehmea, kova = rajat(cwd)
    teksti = None
    if p is not None and p >= pehmea:
        laji = "kova" if p >= kova else "pehmea"
        if nyt - float(t.get(f"{laji}:{sessio}", 0)) >= VALI:
            t[f"{laji}:{sessio}"] = nyt
            if laji == "kova":
                teksti = (f"KONTEKSTIVAHTI (hook): konteksti {p} % ≥ {kova} % : KOVA RAJA ({rooli}, kortti nollaus-ja-luovutus 1). Lopeta uudet "
                          "työt, vie vaihe turvalliseen kohtaan, kirjoita luovutus (/Users/Shared/Claude/luovutukset/<rooli>-<pvm>-<klo>.md) "
                          "ja nollaa itsesi (clear_session self), ei viestiä Postivahdille. Toistuu 10 min välein.")
            else:
                teksti = (f"KONTEKSTIVAHTI (hook): konteksti {p} % ≥ {pehmea} % : pehmeä raja ({rooli}, kortti nollaus-ja-luovutus 1). Ei uusia "
                          f"isoja tehtäviä; luovutus ja nollaus ensimmäisellä luontevalla tauolla, viimeistään {kova} %:ssa.")
    kirjoita_tila(t)
    if teksti:
        tulosta(d, teksti)


if __name__ == "__main__":
    try:
        main()
    except Exception:  # noqa: BLE001 — hook ei saa koskaan kaataa vuoroa
        pass
