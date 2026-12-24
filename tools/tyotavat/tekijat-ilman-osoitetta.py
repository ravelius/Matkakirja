#!/usr/bin/env python3
"""Kuvaajien sähköpostiosoitteet pois kirjastoon vietävistä riveistä (P-261224-25).

Käyttö: python3 -I tekijat-ilman-osoitetta.py <lähde> <tulos>      (kirjasto-rivit.tsv, aineet-rivit.tsv, VALMIS.md)
        python3 -I tekijat-ilman-osoitetta.py --tarkista <tiedosto>…   (paluuarvo 1, jos jossakin on osoite)
Panoramaxin tuottajan nimi on usein hänen osoitteensa. Lisenssi vaatii tekijän, joten tunnus jää ja verkkotunnus lähtee:
oma verkkotunnus → "tunnus (palvelu)", yleinen postipalvelu → "tunnus". Kuvan numero, lisenssi ja sarakkeet eivät muutu.
Osoitetta ei tulosteta, vain tiedosto ja rivinumerot. Lähde ei muutu.
"""
import importlib.util
import os
import re
import sys

_s = importlib.util.spec_from_file_location('osoitteet_nimiksi', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'osoitteet-nimiksi.py'))
_o = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_o)

YLEISET = {'gmail', 'googlemail', 'hotmail', 'outlook', 'live', 'msn', 'yahoo', 'icloud', 'me', 'mac', 'aol', 'gmx', 'proton', 'protonmail',
           'orange', 'wanadoo', 'free', 'laposte', 'sfr', 'bbox', 'web', 'mail', 'posteo', 'mailbox'}


def tekijaksi(m):
    if _o.SALLITTU.search(m[0].replace('%40', '@')):
        return m[0]
    tunnus, verkko = re.split('@|%40', m[0], maxsplit=1)
    palvelu = verkko.split('.')[-2].lower()
    return tunnus if palvelu in YLEISET else f'{tunnus} ({palvelu})'


def puhdista(teksti):
    return _o.OSOITE.sub(tekijaksi, teksti)


def lue(polku):
    with open(polku, encoding='utf8', newline='') as f:
        return f.read()


def main(args):
    if len(args) >= 2 and args[0] == '--tarkista':
        viat = [(p, _o.jaljella(lue(p))) for p in args[1:]]
        for p, r in viat:
            if r:
                print(f'OSOITE: {p} rivit {", ".join(map(str, r))}', file=sys.stderr)
        return int(any(r for _, r in viat))
    if len(args) != 2 or args[0].startswith('--'):
        print(__doc__, file=sys.stderr)
        return 2
    if os.path.realpath(args[0]) == os.path.realpath(args[1]):
        print('HYLÄTTY: tulos on sama tiedosto kuin lähde', file=sys.stderr)
        return 2
    teksti = puhdista(lue(args[0]))
    jai = _o.jaljella(teksti)
    if jai:
        print(f'OSOITE-EPÄILY, ei kirjoitettu: {args[0]} rivit {", ".join(map(str, jai))}', file=sys.stderr)
        return 1
    with open(args[1], 'w', encoding='utf8', newline='') as f:
        f.write(teksti)
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
