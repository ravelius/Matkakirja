#!/usr/bin/env python3
"""Isoisän ja pulun tekstiparien tilataulu (T1; KK 22.11.2026 19.47: SK tekee tarkistimen itse).

Lukee 61 fokusvirtaa (node tools/tekstiparit/pura.mjs), mittaa jokaisen parin ja kirjoittaa taulun.
Vain luku pelikoodiin; ei kirjoita tekstejä eikä kokoa niitä muusta aineistosta (Raamattu R-1.15).

Muoto (kortti tekstit-ja-kieli, sääntö 5; Pariisin tyyli 11.11.2026): isoisä noin 250 merkkiä, pulu noin 150,
yksi kommentti, isoisällä yksi kuva, pululla enintään yksi kuva. Raja: noin 250 / 150 saa ylittyä tasan sen verran kuin
hyväksytty vanha teksti (tekstit-ja-kieli EI VIKA), joten taulu näyttää ylityksen, mutta tyyli-sarake käyttää
hyväksyntärajoina 280 ja 180 (kortin tarinakohderajat).

Käyttö:  python3 -I tools/tekstiparit/tilataulu.py [--md polku] [--json]
Paluukoodi 0 aina (tilataulu ei ole portti); yhteenveto viimeisellä rivillä.
"""
import json, re, subprocess, sys, os

ISOISA_RAJA, PULU_RAJA = 280, 180
VANHA_ALKU = re.compile(r"^[^.]{2,40}, [a-zäö]+ 1873\.")  # "Paikka, kuukaudessa 1873." (kirjoitustapa b)


def lataa():
    juuri = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    r = subprocess.run(["node", os.path.join("tools", "tekstiparit", "pura.mjs")], cwd=juuri, capture_output=True, text=True)
    if r.returncode != 0:
        sys.exit("pura.mjs epäonnistui: " + r.stderr.strip()[:300])
    return json.loads(r.stdout)


def rivi(x):
    t = x.get("teksti") or ""
    ko = x["kommentit"]
    pulu = sum(len(k) for k in ko)
    syyt = []
    if VANHA_ALKU.match(t): syyt.append("alkaa 'Paikka, kuukausi 1873.'")
    if len(ko) != 1: syyt.append("%d pulun kommenttia" % len(ko))
    if len(t) > ISOISA_RAJA: syyt.append("isoisä %d > %d" % (len(t), ISOISA_RAJA))
    if pulu > PULU_RAJA: syyt.append("pulu %d > %d" % (pulu, PULU_RAJA))
    if not x["isoisaKuva"]: syyt.append("isoisän kuva puuttuu")
    if x["puluKuvia"] > 1: syyt.append("pulun kuvia %d" % x["puluKuvia"])
    return dict(id=x["id"], isoisa=len(t), pulu=pulu, kommentteja=len(ko), isoisaKuva=x["isoisaKuva"],
                puluKuvia=x["puluKuvia"], aanite=x["aanite"], tyyli=not syyt, syyt=syyt)


def main():
    a = sys.argv[1:]
    lataa_kaikki = lataa()  # kaikki löydetyt fokusvirrat (yhteenvedon nimittäjä)
    rivit = sorted((rivi(x) for x in lataa_kaikki if not x.get("virhe")), key=lambda r: r["id"])
    k = sum(r["tyyli"] for r in rivit)
    if "--json" in a:
        print(json.dumps(rivit, ensure_ascii=False, indent=1)); return
    jx = lambda b: "on" if b else "ei"
    out = ["| kaupunki | isoisä | pulu | komm. | isoisän kuva | pulun kuvia | äänite | Pariisin tyyli | syyt |", "|---|---|---|---|---|---|---|---|---|"]
    for r in rivit:
        out.append("| %s | %d | %d | %d | %s | %d | %s | %s | %s |" % (r["id"], r["isoisa"], r["pulu"], r["kommentteja"], jx(r["isoisaKuva"]), r["puluKuvia"], jx(r["aanite"]), "kyllä" if r["tyyli"] else "ei", "; ".join(r["syyt"])))
    yh = "TEKSTIPARIT: %d/%d paria taulussa; Pariisin tyyli kyllä %d, ei %d; isoisä yli %d: %d, pulu yli %d: %d, isoisän kuva puuttuu: %d" % (
        len(rivit), len(lataa_kaikki), k, len(rivit) - k, ISOISA_RAJA, sum(r["isoisa"] > ISOISA_RAJA for r in rivit), PULU_RAJA,
        sum(r["pulu"] > PULU_RAJA for r in rivit), sum(not r["isoisaKuva"] for r in rivit))
    teksti = "\n".join(out)
    if "--md" in a:
        polku = a[a.index("--md") + 1]
        otsikko = ""
        if os.path.exists(polku):  # säilytä tiedoston alku (otsikko ja selite) taulun edeltä
            vanha = open(polku, encoding="utf-8").read()
            i = vanha.find("| kaupunki |")
            if i < 0:  # ei taulua vielä: säilytä koko tiedosto otsikkona
                otsikko = vanha.rstrip("\n") + "\n\n" if vanha.strip() else ""
            else:
                otsikko = vanha[:i]
        with open(polku, "w", encoding="utf-8") as f: f.write(otsikko + teksti + "\n\n" + yh + "\n")
    else:
        print(teksti)
    print(yh)


main()
