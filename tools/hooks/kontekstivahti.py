#!/usr/bin/env python3
"""KONTEKSTIVAHTI kaikille rooleille (omistaja 31.10.2026 klo 22.17: "Jokainen rooli näkee oman kokonsa ja luovuttaa
työnsä rajalla."). Asennus: bash tools/hooks/asenna-kontekstivahti-hook.sh (omistaja ajaa itse; käyttäjätaso
~/.claude/settings.json, joten koskee myös roolien worktreitä).

Rooli päätellään session kansiosta (cwd), rajat kortti nollaus-ja-luovutus 1 (pehmeä–kova) todellisina prosentteina
mallin ikkunasta (KK:N PÄÄTÖS 2.12. 09.48; ikkuna 400 k kaikilla malleilla): Postivahti 30–40, muut roolit 40–50.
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
IKKUNAT = {"claude-opus": 400_000, "claude-fable": 400_000, "claude-sonnet": 400_000}  # get_usage 2.12. 09.5x: contextWindow 400000 (KK:N PÄÄTÖS 09.48)
IKKUNA = 400_000  # oletus, jos mallia ei tunnisteta


def ikkuna(malli):
    return next((v for k, v in IKKUNAT.items() if str(malli or "").startswith(k)), IKKUNA)
LOPPU_TAVUT = 3_000_000
def rajat(cwd):
    """Todelliset prosentit (KK:N PÄÄTÖS 2.12. 09.48, kortti nollaus-ja-luovutus 1): Postivahti 30/40, muut roolit 40/50."""
    nimi = os.path.basename(cwd.rstrip("/")).lower()
    if "posti" in nimi:
        return "Postivahti", 30, 40
    return "rooli", 40, 50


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


def konteksti_prosentti(polku):
    tokenit = konteksti_tokenit(polku)
    return None if tokenit is None else round(100 * tokenit / ikkuna(viimeinen_malli(polku)))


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
