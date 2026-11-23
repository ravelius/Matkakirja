# referenssi — referenssitaulu ja rinnakkaiskuva (RT1)

Työkalu: `node tools/referenssi.mjs <komento>`; jatkaa `tools/hae-viitekuvat.mjs`:ää (lisenssisuodatin, tiedoston arviointi, vaihdettava siirto). Testit: `tests/referenssi.test.mjs`.

| komento | tekee |
|---|---|
| `ehdota <taso>/<laji> "<haku tai Category:…>" [--n 8]` | ehdokkaat Commonsista (lisenssi, tekijä, koko), valinta-arkki `ehdokkaat.png` |
| `lisaa <taulu> "File:…" --rooli <rooli> [--ruutu x,y,w,h]` | lataa kerran (pidempi sivu ≤ 1600 px), hylkää muun kuin CC0, PD, CC BY, CC BY-SA ENNEN latausta, kirjaa `taulu.json` ja `LAHTEET.tsv` |
| `ruutu <taulu> k<n> x,y,w,h` | osan rajaus valokuvassa (pikseleinä tallennetussa kuvassa) |
| `taulu <taulu>` | `TAULU.md`, arkki `arkki.png` (≤ 1000 px; jokaisen kuvan alla tekijä ja lisenssi), skenaariorivi, kysymykset K1–K9 |
| `rinnakkain <taulu> <pelikuva> --peliruutu x,y,w,h [--kuva k<n>]` | `<laji>-rinnakkain.png` (täysikokoinen) ja `-1000.png`; osa on kummassakin puoliskossa samankorkuinen |
| `vastaa <taulu> <kansio>` | laskee K2 ja K3 kortista, kirjoittaa vastauspohjan K1–K9 |
| `kattavuus <kaupunki>` | kortin lajeista ne, joilla on hyväksytty taulu: x / y |

Roolit: edestä, sivulta, yksityiskohta, kadulla-10, kadulla-30, yleiskuva. Tekstit `docs/referenssit/<taso>/<laji>/` (gittiin); kuvat, välimuisti ja `pyynnot.log` `/Users/Shared/Claude/referenssit/` (ei gittiin).

Verkko: KAIKKI pyynnöt kulkevat `tools/hae-robots.py`:n kautta (robots ennen jokaista osoitetta, ≥ 8 s väli, yleinen tunniste ilman sähköpostia; Wikimedian pyynnöissä yhteysosoite (omistaja 20.48), peräkkäin). 429 ja 5xx: odotus 30/60/120/240/480 s ja uusi yritys. Toinen ajo ei tee pyyntöjä, koska rajapinnan vastaukset ja kuvat ovat välimuistissa; jokainen oikea pyyntö kirjataan `pyynnot.log`:iin. Välimuisti tyhjennetään poistamalla `_valimuisti/`.

Taulun kentät: `laji, taso, nimi, suoja, tuntomerkit[], mitat[] (kortti_avain), varit[] (srgb), kuluma[], sijoitus[], kuvat[], pelipaikka, kortti {laji, yksikko, vari{}}, ei_tiedeta[], hyvaksytty`. Muoto ja esimerkki: suunnitelma `20261123-referenssit-ja-tyonkulku-liite/palat-ja-mallit.md` luku A.
