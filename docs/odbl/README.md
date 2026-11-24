# ODbL-johdetut aineistot ja niiden tekotapa (Matkakirja)

Tämä sivu on Matkakirjan ODbL 1.0 -tarjous (4.6): kerrotaan, mitkä pelin tiedostot on johdettu OpenStreetMap-datasta, millä lisenssillä ne jaetaan ja mistä tekotavan saa maksutta. Lähde: © OpenStreetMap contributors, Open Database License (ODbL) 1.0, <https://opendatacommons.org/licenses/odbl/1-0/> ja <https://www.openstreetmap.org/copyright>.
Taustaselvitys: `docs/raportit/odbl-osm-apur-tilanne-20261124.md`. Ei juridinen neuvo.

## Mitä tämä koskee
Vain alla lueteltuja johdettuja tietokantoja (tiedostoja), ei koodia, kuvia, ääniä eikä muuta peliä. Johdettu tiedosto pidetään omana erillisenä tiedostonaan eikä sulauteta muuhun talotietokantaan (ODbL 4.5 a). Tiedoston sisällä on lähde ja lisenssi (`lahde`, `lisenssi` tai "© OpenStreetMap contributors, ODbL").

## Johdetut tiedostot ja tekotapa

| Aineisto | Tiedosto | Tekotapa (julkinen, tässä repossa) | OSM-lähde |
|---|---|---|---|
| Vesipinnat (meri, järvet, joet) | `vesi-<nimi>.bytes` + `.json`, navigointimaski `vesi-<nimi>-maski.png` | `tools/vesipinta/vesipinta.mjs`, `alue-osm.mjs`, `vesirelaatiot.mjs`; ohje `tools/vesipinta/LUEMINUT.md` | osmdata `water-polygons-split-4326`, Geofabrik `<maa>-latest-free.shp.zip` |
| Reitit (kadut, raitiotiet, metro, vesiväylät, puistot, satamat) | `reitit-<nimi>.json` | `tools/vesipinta/reitit.mjs` | Geofabrik free-shp |
| Kohteet (lautat, piiput, maailmanpyörät, suihkulähteet, vesialueet) | `kohteet-<nimi>.json` | `tools/vesipinta/pbf-kohteet.mjs` | Geofabrik `<maa>-latest.osm.pbf` |
| Rakennukset ja kohteiden jalanjäljet (OSM-pohjapiirrokset) | `rakennukset-<id>.json`, jalanjälki-geojson | `tools/vesipinta/rakennukset.mjs`, `jalanjaljet.mjs` | Geofabrik `<maa>.osm.pbf` |
| Liputangot | liput-tiedosto (`man_made=flagpole` + OSM-korkeus) | `tools/vesipinta/liput.mjs` | Geofabrik `<maa>.osm.pbf` |
| Maanpinta- ja pintamallin rakennuskorkeudet | `korkeus-<id>-lahi.png` + `.json` (krediittirivi "© OpenStreetMap contributors (ODbL)" kun `--rakennukset` on käytössä) | `tools/vesipinta/korkeus.mjs --rakennukset` ja `kohde-korkeus.mjs` (jalanjälki-geojson tulee `jalanjaljet.mjs`:stä, siis OSM:stä) | OSM-rakennukset |
| Kaupunkien tiet yövaloille | `kartta/tiet-v1/<id>.json` | `tools/kartta/tee-tiet.mjs` (OSM-haku pois käytöstä: työkalu odottaa Geofabrik-aineistoa) | Geofabrik-aineisto |
| Kaupunkikeskustan kartta | `assets/kartat/<kaupunki>-keskusta.png` | `tools/piirra-kaupunkikartta.mjs` | OSM-aineisto |
| Kaupunkikeskustan paikka | `data/kaupunkikeskustat.json` | `tools/sisalto/kaupunkikeskustat.mjs` (sama rajoitus) | OSM-tarkistus |

Tekotapa = skriptit ja niiden ohjeet; taulukon skriptit ovat tässä (julkisessa) repossa. Tiedostot voi tuottaa uudelleen ajamalla ne Geofabrikin ja osmdatan aineistosta; syötteiden osoitteet ovat `tools/vesipinta/LUEMINUT.md`:ssä.

## Vielä julkaisematta (omistajan päätös odottaa)
Natiivipuolen johdetut tiedostot (`ymparisto/*.json`, `sillat/*.json`, `valmis-aanet/*.json`, ämpärin `talot/`) ja niiden tekoskriptit ovat natiivireposessa, joka on yksityinen. Niiden julkaisu tekotavaksi tähän kansioon on avoin (työlista: ODbL; KK 00.01). Tähän taulukkoon lisätään rivit, kun julkaisu on päätetty; pelin ODbL-ilmoituksen lisälause osoitteesta lisätään vasta silloin.

## Lähteet ja maininta
- © OpenStreetMap contributors, ODbL (verkko: Lähteet-sivu; peli: Tietoja › Lähteet).
- Geofabrik GmbH (aluepaketit, <https://download.geofabrik.de>) ja osmdata.openstreetmap.de (vesipolygonit) ovat jakelukanavia; data on OSM:n.
- Apur (Emprises bâties Paris) ei ole vielä käytössä; kun otetaan, tähän ja Lähteet-sivuille lisätään maininta "Données: Apur, Emprises bâties Paris (MAJ 29.7.2025), licence ODbL" ja taulukko pidetään omana erillisenä tiedostonaan.
