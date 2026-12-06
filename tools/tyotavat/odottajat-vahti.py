#!/usr/bin/env python3
"""Asemataulun VAATII TOIMIA -vahti (omistaja 12.10.2026 klo 11.1x: "miten taulun saisi päivittymään heti kun kysymys tulee").

Lukee Clauden sessioiden tilatiedostot ~/.claude/sessions/<pid>.json kahden sekunnin välein. Kun session tila on "waiting"
(lupakysely tai kysymys odottaa omistajaa roolin ikkunassa) vähintään VIIVE sekuntia, tulostaa rivin
    ODOTTAA|<rooli>|<mitä odottaa>|<doc_id>|<alkoi HH.MM>
ja kun odotus päättyy (tai sessio sulkeutuu), rivin
    JATKUU|<rooli>|<doc_id>
Käynnistyessä ensimmäinen rivi on TILA|<doc_id,doc_id,...> (kaikki juuri nyt odottavat), jotta valvoja voi poistaa vanhentuneet
toimi-*-odottaa-dokumentit. Jokainen rivi on Monitor-tapahtuma: valvoja (Postivahti) kirjoittaa talo/<doc_id> tai poistaa sen.
TYHJÄKÄYNTI (KK 15.10.2026; omistaja 14.10. 20.2x "kuka pitää huolen että codex ja claude eivät jää vahingossa
tyhjäkäynnille?"; 15.10. seitsemän roolia lepäsi 1–3 h huomaamatta): kun roolin tila on "idle" vähintään TYHJA_MIN
minuuttia, tulostuu rivi
    TYHJÄKÄYNTI|<rooli>|<min> min|<levossa klo HH.MM>
enintään kerran tunnissa roolia kohden (tila säilyy uudelleenkäynnistyksen yli). PT antaa roolille seuraavan erän
työlistalta tai toteaa levon oikeutetuksi. Ohjaavat sessiot ja Laitetestaaja eivät hälytä.

POSTIVAHTI HILJAA (KK 22.11. 06.48; yö 01.51–06.45 seisoi, kun Postivahti ei noussut nollauksestaan): rivi
    POSTIVAHTI-HILJAA|<min> min|<syy>
kun Postivahdin sessio puuttuu, on ollut levossa vähintään PV_HILJAA_MIN minuuttia tai ei ole noussut
PV_NOLLAUS_MIN minuutissa nollauksesta (sessionId vaihtui). Toistuu enintään PV_VALI välein. PT herättää Postivahdin.

KESKEN-TEHTÄVÄ (KK 28.11. 02.04; LAV ja NUI seisoivat 3 h tehtävä kesken): rooli levossa >= KESKEN_TEHTAVA_MIN minuuttia ja sen
uusimmasta tehtäväkansiosta (tehtavat/*-<pääte>, TEHTAVA.md:n aika) puuttuu PALAUTUS.md → rivi KESKEN-TEHTAVA|<rooli>|<min>|<kansio>
ja ILMOITUS KK:n postiin (kk-rivi.zsh PT ILMOITUS … --polku TEHTAVA.md), kerran samaa lepoa ja tehtävää kohden.

Käyttö: python3 -u /Users/Shared/Claude/hooks/odottajat-vahti.py [--kerran | --tyhjat | --kesken]
  --kesken: tulosta nyt kesken jääneet (kuiva ajo, ei kk-riviä) ja lopeta
  --tyhjat: tulosta nyt tyhjäkäynnillä olevat roolit kerran (ei tilamuutosta) ja lopeta
"""
import glob
import json
import os
import sys
import time

KANSIO = os.path.expanduser("~/.claude/sessions")
VALI = 2.0
VIIVE = 10.0
TYHJA_MIN = 10  # KK 13.11. 10.22 (omistajan kysymys: sessiot käyntiin), ennen 20
TYHJA_VALI = 3600
TYHJA_TILA = "/Users/Shared/Claude/hooks/.tyhjakaynti-tila.json"
EI_TYHJA = {"KESKUSTELUKANAVA", "CHAT", "JOHTAJA", "PÄÄTOIMITTAJA", "Postivahti", "Asemataulu", "Laitetestaaja", "SUUNNITTELU"}
# SUUNNITTELU (ent. Näyttämöseppä) lepää, kunnes omistaja pyytää uutta suunnitelmaa (KK 17.11. 00.3x)
EI_TYHJA_ALKU = ("SUUNNITTELU", "Näyttämöseppä")
PV_NIMI = "Postivahti"
PV_HILJAA_MIN = 30
PV_NOLLAUS_MIN = 10
PV_VALI = 1800
PV_TILA = "/Users/Shared/Claude/hooks/.postivahti-hiljaa-tila.json"


def rooli(nimi):
    nimi = (nimi or "").strip()
    return nimi.split(" (")[0].strip() or "Tuntematon"


def doc_id(r):
    s = r.lower()
    for a, b in (("ä", "a"), ("ö", "o"), ("å", "a"), ("é", "e")):
        s = s.replace(a, b)
    s = "".join(c if c.isalnum() else "-" for c in s).strip("-")
    while "--" in s:
        s = s.replace("--", "-")
    return "toimi-" + s + "-odottaa"


def lue():
    tilat = {}
    for p in glob.glob(os.path.join(KANSIO, "*.json")):
        try:
            with open(p, encoding="utf-8") as f:
                d = json.load(f)
        except (OSError, ValueError):
            continue
        sid = d.get("hostSessionId") or d.get("sessionId") or p
        tilat[sid] = d
    return tilat


def odottaa(d):
    return str(d.get("status", "")) == "waiting"


def tyhjat(nyt, hetki):
    """[(rooli, minuutit, alkoi HH.MM)] rooleista, joiden tila on ollut 'idle' vähintään TYHJA_MIN minuuttia."""
    tulos = []
    for d in nyt.values():
        r = rooli(d.get("name"))
        if r in EI_TYHJA or r.startswith(EI_TYHJA_ALKU) or str(d.get("status", "")) != "idle":
            continue
        alku = (d.get("statusUpdatedAt") or 0) / 1000.0
        minuutit = int((hetki - alku) / 60) if alku else 0
        if minuutit >= TYHJA_MIN:
            tulos.append((r, minuutit, time.strftime("%H.%M", time.localtime(alku))))
    return sorted(tulos, key=lambda x: -x[1])


def lue_json(polku):
    try:
        with open(polku, encoding="utf-8") as f:
            return json.load(f)
    except (OSError, ValueError):
        return {}


def kirjoita_json(polku, d):
    try:
        with open(polku + ".tmp", "w", encoding="utf-8") as f:
            json.dump(d, f)
        os.replace(polku + ".tmp", polku)
    except OSError:
        pass


def ilmoita_tyhjat(nyt, hetki):
    tila = lue_json(TYHJA_TILA)
    muuttui = False
    for r, minuutit, alkoi in tyhjat(nyt, hetki):
        if hetki - float(tila.get(r, 0)) < TYHJA_VALI:
            continue
        print("TYHJÄKÄYNTI|%s|%d min|levossa klo %s" % (r, minuutit, alkoi), flush=True)
        tila[r] = hetki
        muuttui = True
    if muuttui:
        kirjoita_json(TYHJA_TILA, tila)


def postivahti_syy(nyt, hetki, tila):
    """(minuutit, syy) tai None. Päivittää tila-sanakirjan nollausseurannan."""
    pv = [d for d in nyt.values() if rooli(d.get("name")) == PV_NIMI]
    if not pv:
        alku = float(tila.setdefault("puuttuu_alkaen", hetki))
        m = int((hetki - alku) / 60)
        return (m, "Postivahdin sessiota ei löydy") if m >= PV_NOLLAUS_MIN else None
    tila.pop("puuttuu_alkaen", None)
    d = max(pv, key=lambda x: x.get("updatedAt") or 0)
    sid = str(d.get("sessionId") or "")
    if sid != tila.get("sid"):
        if tila.get("sid"):
            tila["nollattu"] = hetki
            tila["noussut"] = False
        tila["sid"] = sid
    st = str(d.get("status", ""))
    if st != "idle":
        tila["noussut"] = True
        return None
    alku = (d.get("statusUpdatedAt") or 0) / 1000.0
    m = int((hetki - alku) / 60) if alku else 0
    if tila.get("nollattu") and not tila.get("noussut"):
        mn = int((hetki - float(tila["nollattu"])) / 60)
        if mn >= PV_NOLLAUS_MIN:
            return (mn, "nollauskuittaus puuttuu: ei noussut nollauksesta")
    if m >= PV_HILJAA_MIN:
        return (m, "levossa klo %s alkaen" % time.strftime("%H.%M", time.localtime(alku)))
    return None


def ilmoita_postivahti(nyt, hetki):
    tila = lue_json(PV_TILA)
    syy = postivahti_syy(nyt, hetki, tila)
    if syy and hetki - float(tila.get("ilmoitettu", 0)) >= PV_VALI:
        print("POSTIVAHTI-HILJAA|%d min|%s" % syy, flush=True)
        tila["ilmoitettu"] = hetki
    elif not syy:
        tila["ilmoitettu"] = 0
    kirjoita_json(PV_TILA, tila)


ETA = "/Users/Shared/Claude/julkaisija-tyokalut/apu/etaohjaus-tila.py"   # S-03 (JU 27.11. Muisti pala 8; PT kytki)


def ilmoita_etaohjaus(nahty):
    import subprocess
    try:
        o = subprocess.run([sys.executable, "-I", ETA], capture_output=True, text=True, timeout=60).stdout
    except Exception:
        return
    tp = "/Users/Shared/Claude/hooks/.etaohjaus-nahty.json"   # sama rivi enintään kerran 6 h:ssa, myös vahdin uudelleenkäynnistyksen yli
    vanha = lue_json(tp) or {}
    nyt = time.time()
    vanha = {k: v for k, v in vanha.items() if nyt - v < 6 * 3600}
    for r in o.splitlines():
        if r.startswith("ETÄOHJAUS POIS, ") and r not in nahty and r not in vanha:
            nahty.add(r); vanha[r] = nyt
            print("ETÄOHJAUS-POIS|" + r[len("ETÄOHJAUS POIS, "):], flush=True)
    kirjoita_json(tp, vanha)


KESKEN_TEHTAVA_MIN = 60   # KK 28.11. 02.04: LAV 22.57–02.03 ja NUI 22.25–02.03 seisoivat TEHTAVA.md ilman PALAUTUS.md:tä
KESKEN_TILA = "/Users/Shared/Claude/hooks/.kesken-tehtava-tila.json"
TEHTAVAT = "/Users/Shared/Claude/Matkakirja-fable/scratchpad/keskustelukanava/tehtavat"
KK_RIVI = "/Users/Shared/Claude/julkaisija-tyokalut/kk-rivi.zsh"
ROOLIN_PAATE = {"Karttaseppä": "ks", "Lavastaja": "lav", "Natiivi-UI": "nui", "Pelikoodari": "pk", "Valoseppä": "vs",
                "Natiiviseppä": "ns", "Sisältökirjuri": "sk", "Julkaisija": "ju", "Korttelirakentaja": "kr",
                "Äänittäjä": "aa", "Nähtävyysrakentaja": "nr"}


def uusin_tehtava(paate):
    """Roolin uusin tehtäväkansio (TEHTAVA.md:n muokkausaika) tai None."""
    paras = None
    for k in glob.glob(os.path.join(TEHTAVAT, "*-" + paate)):
        t = os.path.join(k, "TEHTAVA.md")
        try:
            m = os.path.getmtime(t)
        except OSError:
            continue
        if paras is None or m > paras[0]:
            paras = (m, k)
    return paras[1] if paras else None


def keskeneraiset(nyt, hetki):
    """[(rooli, minuutit, alkoi HH.MM, kansio, idle-alku)]: levossa >= KESKEN_TEHTAVA_MIN ja uusimmasta tehtävästä puuttuu PALAUTUS.md."""
    tulos = []
    for d in nyt.values():
        r = rooli(d.get("name"))
        paate = ROOLIN_PAATE.get(r)
        if not paate or str(d.get("status", "")) != "idle":
            continue
        alku = (d.get("statusUpdatedAt") or 0) / 1000.0
        minuutit = int((hetki - alku) / 60) if alku else 0
        if minuutit < KESKEN_TEHTAVA_MIN:
            continue
        k = uusin_tehtava(paate)
        try:   # PT 2.12.: KK:n tuore jako (TEHTAVA.md kirjoitettu levon alun jälkeen) ei ole kesken jäänyt työ
            uusi = os.path.getmtime(os.path.join(k, "TEHTAVA.md")) > alku if k else False
        except OSError:
            uusi = False
        if k and not uusi and not os.path.exists(os.path.join(k, "PALAUTUS.md")):
            tulos.append((r, minuutit, time.strftime("%H.%M", time.localtime(alku)), k, alku))
    return tulos


def ilmoita_kesken(nyt, hetki, laheta=True):
    import subprocess
    tila = lue_json(KESKEN_TILA)
    muuttui = False
    for r, minuutit, alkoi, k, alku in keskeneraiset(nyt, hetki):
        avain = r + "|" + os.path.basename(k)
        if tila.get(avain) == alku:   # sama lepo, sama tehtävä: kerran
            continue
        teksti = "%s levossa %d min (klo %s alkaen), uusin tehtävä %s ilman PALAUTUS.md:tä" % (r, minuutit, alkoi, os.path.basename(k))
        print("KESKEN-TEHTAVA|%s|%d min|%s" % (r, minuutit, os.path.basename(k)), flush=True)
        if laheta:
            try:
                subprocess.run(["zsh", KK_RIVI, "PT", "ILMOITUS", teksti, "--polku", os.path.join(k, "TEHTAVA.md")],
                               capture_output=True, text=True, timeout=60)
            except Exception:
                continue
            tila[avain] = alku
            muuttui = True
    if muuttui:
        kirjoita_json(KESKEN_TILA, tila)


def main():
    if "--kesken" in sys.argv:   # kuiva ajo: tulostaa, ei lähetä kk-riviä
        ilmoita_kesken(lue(), time.time(), laheta=False)
        return
    if "--tyhjat" in sys.argv:
        for r, minuutit, alkoi in tyhjat(lue(), time.time()):
            print("TYHJÄKÄYNTI|%s|%d min|levossa klo %s" % (r, minuutit, alkoi))
        return
    kerran = "--kerran" in sys.argv
    ilmoitetut = {}  # sid -> doc_id
    nyt = lue()
    alussa = sorted({doc_id(rooli(d.get("name"))) for d in nyt.values() if odottaa(d)})
    print("TILA|" + ",".join(alussa), flush=True)
    if kerran:
        return
    seuraava_tyhja = 0.0
    seuraava_eta, eta_nahty = 0.0, set()
    while True:
        nyt = lue()
        hetki = time.time()
        if hetki >= seuraava_tyhja:
            ilmoita_tyhjat(nyt, hetki)
            ilmoita_postivahti(nyt, hetki)
            ilmoita_kesken(nyt, hetki)
            seuraava_tyhja = hetki + 60
        if hetki >= seuraava_eta:
            ilmoita_etaohjaus(eta_nahty)
            seuraava_eta = hetki + 600
        for sid, d in nyt.items():
            if not odottaa(d) or sid in ilmoitetut:
                continue
            alku = (d.get("statusUpdatedAt") or 0) / 1000.0
            if hetki - alku < VIIVE:
                continue
            r = rooli(d.get("name"))
            di = doc_id(r)
            mita = str(d.get("waitingFor") or "kysymys")
            print("ODOTTAA|%s|%s|%s|%s" % (r, mita, di, time.strftime("%H.%M", time.localtime(alku))), flush=True)
            ilmoitetut[sid] = di
        for sid in list(ilmoitetut):
            d = nyt.get(sid)
            if d is None or not odottaa(d):
                print("JATKUU|%s|%s" % (rooli((d or {}).get("name")) if d else "?", ilmoitetut[sid]), flush=True)
                del ilmoitetut[sid]
        time.sleep(VALI)


if __name__ == "__main__":
    main()
