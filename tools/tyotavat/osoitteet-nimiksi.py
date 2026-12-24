#!/usr/bin/env python3
"""Sähköpostiosoitteet pois peilattavasta tiedostosta (omistajan päätös 24.12.2026 klo 11.02, P-261224-25).

Käyttö: python3 -I osoitteet-nimiksi.py <lähde> <tulos>   (peili.sh)
Tilin osoite vaihtuu lyhyeksi nimeksi (päätili, vvi-tili …). Vastaavuus on vain varaston ulkopuolella: osoitekirjan
(OSOITEKIRJA tai /Users/Shared/Claude/osoitekirja.md) osa "## Tilien lyhyet nimet", rivit "| nimi | osoite | org |".
Jos osoitteen muotoinen teksti jää, tulosta ei kirjoiteta ja paluuarvo on 1; osoitetta ei tulosteta, vain rivinumero.
"""
import os
import re
import sys

OSOITEKIRJA = os.environ.get('OSOITEKIRJA', '/Users/Shared/Claude/osoitekirja.md')
OTSIKKO = '## Tilien lyhyet nimet'
OSOITE = re.compile(r'[\w.%+-]+(?:@|%40)(?:[^\W_](?:[\w-]*[^\W_])?\.)+[^\W\d_]{2,}')
# Ei henkilön osoitteita: commit-merkintä, ssh-osoite, varatut esimerkkitunnukset ja tiedostonimet (kuva@2x.png).
SALLITTU = re.compile(r'^(?:noreply@anthropic\.com|git@github\.com)$|[@.]example(?:\.(?:com|org|net))?$|\.invalid$'
                      r'|\.(?:png|jpe?g|webp|gif|tiff?|svg|fbx|glb|json|mjs|js|css|md)$', re.I)


def tilit(polku=OSOITEKIRJA):
    """{osoite: lyhyt nimi} osoitekirjasta; puuttuva kirja tai osa = tyhjä."""
    try:
        teksti = open(polku, encoding='utf8').read()
    except OSError:
        return {}
    osa = teksti.partition(OTSIKKO)[2].partition('\n## ')[0]
    return {m[2].lower(): m[1] for m in re.finditer(r'^\| (\S+) \| (\S+@\S+) \|', osa, re.M)}


def nimiksi(teksti, nimet):
    if not nimet:
        return teksti
    r = re.compile(r'(?<![\w.%+-])(' + '|'.join(re.escape(a).replace('@', '(?:@|%40)') for a in nimet)
                   + r')(?![A-Za-z0-9])(?:-tili(?=[a-zäö]*\b))?(?!-[\w-]*\.[A-Za-z]|\.[A-Za-z0-9])', re.I)
    return r.sub(lambda m: nimet[m[1].replace('%40', '@').lower()], teksti)


def jaljella(teksti):
    """Rivinumerot, joilla on yhä osoitteen muotoinen teksti."""
    return [i for i, rivi in enumerate(teksti.split('\n'), 1)
            if any(not SALLITTU.search(m[0].replace('%40', '@')) for m in OSOITE.finditer(rivi))]


def main(lahde, tulos):
    with open(lahde, encoding='utf8', newline='') as f:
        teksti = nimiksi(f.read(), tilit())
    jai = jaljella(teksti)
    if jai:
        print(f'OSOITE-EPÄILY, ei kopioitu: {lahde} rivit {", ".join(map(str, jai[:8]))}', file=sys.stderr)
        return 1
    with open(tulos, 'w', encoding='utf8', newline='') as f:
        f.write(teksti)
    return 0


if __name__ == '__main__':
    sys.exit(main(*sys.argv[1:3]))
