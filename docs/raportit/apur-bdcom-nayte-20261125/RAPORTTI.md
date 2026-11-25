# Apur BDCOM: liikkeiden lajit katutason kyltteihin, näyte (KS 25.11.2026; KK:N PÄÄTÖS 12.15; ei juridinen neuvo)

## Vastaus lyhyesti
Aineistosta saa liikkeen lajin ranskaksi: 81 liikepaikasta **76 (93,8 %)** saa osoitteensa liikkeen (R = 12 m). Vain 28 paikassa osoitteella on yksi liike; muissa osoitteella on 2–3 liikettä samassa pisteessä, joten **tarkka liike ikkunaa kohden ei selviä** aineistosta. Lisenssi ODbL 1.0: nimeäminen ja samoin ehdoin jako (PAATETTAVA-rivi 1795607087.469, 25.11. klo 13.44). Koko Pariisi 60 845 liikettä, noin 1,33 Mt tekstinä (pakattuna 0,36 Mt). Pelin dataan ei tehty muutoksia.

## M1 Lähde ja lisenssi (haettu 25.11.2026)
Lähde: https://www.apur.org/en/open-data-maps/open-data/bdcom-parisian-retail-database (13.41); tiivistelmä https://www.apur.org/open_data/resume_licence_ODbl.pdf; nimikkeistö https://www.apur.org/open_data/BDCOM_2023_OD.xlsx; rajapinta https://carto2.apur.org/apur/rest/services/BDCOM/bdcom2023/MapServer/0 (tieto siitä opendata.apur.org:n hakurajapinnasta, lisenssikenttä "ODbL-1.0", kerros muutettu 25.7.2025).
Lisenssin nimi: ODbL (Open Database License). Sanatarkasti sivulta: "The dataset is licensed under the ODbL (Open Database License)." ja "Credit the source (Apur) appropriately. Share any improvements or modifications to this dataset under the same conditions (ODbL)." Tiivistelmästä: "Vous devez mentionnez la source et la date de la dernière mise à jour de la base de données pour toute utilisation publique de celle‐ci, ou pour toute création produite à partir de la base de données" ja "si vous utilisez publiquement une version adaptée de cette base de données, ou que vous produisiez une création à partir d'une base de données adaptée, vous devez aussi offrir cette base de données adaptée selon les termes de la licence ODbL." Tiivistelmä sanoo, että vain koko lisenssisopimus pitää (koko sopimustekstiä ei luettu).
Aineisto: kenttätyö kesäkuu 2023, päivitys noin kolmen vuoden välein; sivun mukaan 83 154 tilaa, joista 60 845 liikettä ja kaupallista palvelua. Lataustapa: KML, CSV, GeoJSON, Shapefile ja REST-API; näyte haettiin API:sta GeoJSON-muodossa vain kahdelta alueelta, nimikenttää (ens, liikkeen nimi) ei pyydetty. Koko paketin tiedostokoko: Ei tiedetä (ei ladattu).
Robots: robots-loki.txt, rivejä 63 (osoitteita 63, OK 53, VIRHE 10); carto2.apur.org: ei robots.txt; opendata.apur.org: Crawl-delay 60, noudatettu. Virheet: cnrtl.fr 503 kolmesti (ks. poikkeamat), larousse.fr 301 (kohde haettu erikseen).

## M2 Näyte: nayte.tsv
Koekortteli 42 riviä (toimivia 42, tyhjiä 0, koodeja 21), vertailukatu Rue Saint-Paul 51 riviä (toimivia 51, tyhjiä 0, koodeja 26). **Aineiston rajapinnassa ei ole tyhjiä tiloja eikä toimistoja** (194 koodista yksikään ei ala A:lla, summa 60 845). Koekorttelin 42:sta yksi on kioski. Nimi on aineiston nimi sellaisenaan, paitsi että tuotemerkit (Acadomia) on poistettu hakasulkein.

## M3 Liitos: liitos.tsv
Menetelmä: BDCOM-piste (osoitepiste, 1,0 m julkisivusta) lähimpään liikepaikkaan pisteen suora etäisyys ikkunan/oven keskeltä, vain Boulevard Saint-Germainin pisteet ≤ 10 m koekorttelin katuseinistä; raja 12 m. Liikepaikat laskettiin pelin paloista v34 koekortteli_laske.py:llä (60 + 21 täsmää).
| raja m | näyteikkunat /60 | ovet /21 | yhteensä /81 |
|---|---|---|---|
| 5 | 33 | 10 | 43 |
| 8 | 47 | 18 | 65 |
| **12 (valittu)** | **56 (93,3 %)** | **20 (95,2 %)** | **76 (93,8 %)** |
| 15 | 59 | 21 | 80 |
| 20 | 60 | 21 | 81 |
Liittämättömiä rajalla 12 m: 4 näyteikkunaa, 1 ovi. Osoitteessa on usein useita liikkeitä samassa pisteessä: yksikäsitteisiä 28 paikkaa; muille sarakkeessa koodit ja laji-vaihtoehdot, joista peli voi valita järjestyksen (seq) mukaan, mutta seq:n suuntaa kadulla ei tiedetä.

## M4 Kylttilajit: kyltit.tsv
40 lajia, 103 koodia 224:stä; kattaa 45 116 / 60 845 liikettä (74,1 %). Muut koodit (esim. kiinteistönvälitys, kauneushoito, pesulat, remontit) jäävät ilman lajia. Oikeinkirjoitus: CNRTL (TLFi) tai Larousse, osoite rivillä; hakusanan otsikko verrattu jokaiseen (33 sanaa + TABAC CNRTL, 6 Larousse: café, brasserie, traiteur, vêtement, caviste, épicerie); monikot (CHAUSSURES, MEUBLES, ANTIQUITÉS, VÊTEMENTS, SPORTS, CYCLES, JOUETS, JOURNAUX) tavallisia monikoita, GALERIE D'ART aineiston omasta nimestä.
Brändi- ja yritysnimigrep kaikissa kolmessa taulukossa = 0 (lista: nimikkeistön omat merkit Monoprix, Citadines, Acadomia ja lisäksi Franprix, Carrefour, Zara, Sephora, Starbucks, McDonald, Vuitton, Dior, Armani, Ralph Lauren, Flore, Deux Magots, Lipp).

## M6 Paketin koko
60 845 liikettä (API:n lukumäärä). Rivi "lat lon koodi" näytteessä 23,0 tavua/liike raakana → 60 845 × 23,0 = 1,33 Mt; gzip näytteellä 6,1 t/liike → 0,36 Mt (näytteessä on vain 93 riviä, joten gzip-luku on arvio). Tiivis binääri (2 × 16-bit paikka palassa + 1 tavu laji = 5 t) = 0,29 Mt (laskettu, ei toteutettu).

## Jos peliin (KK päättää)
ODbL-taulukko omana tiedostonaan mainintoineen (KK 24.11. 14.12): "Données : Apur, BDCOM 2023 (mise à jour 25.7.2025), licence ODbL"; tarjous (ODbL 4.6) puuttuu yhä (docs/raportit/odbl-osm-apur-tilanne-20261124.md).

## Poikkeamat
- Yksi WebSearch tehtiin osoitteen löytämiseksi ennen hae-robots.py:tä; sen jälkeen kaikki haut hae-robots.py:llä.
- cnrtl.fr vastasi 503 kolmesti (13.49–13.50), ja skripti jatkoi seuraaviin sanoihin (29 onnistunutta) ennen kuin KS pysäytti sen; puuttuvat sanat haettiin Laroussesta, ei cnrtl:stä.
- Skriptit eivät ole kansiossa (konekohtaiset polut); menetelmä on kirjattu yllä.
