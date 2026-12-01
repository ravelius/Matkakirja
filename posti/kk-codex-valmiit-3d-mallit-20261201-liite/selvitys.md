# Valmiiden 3D-mallien selvitys (P-261201-31), SUUNNITTELU 1.12.2026

## Yhteenveto omistajalle

1. Ensin tehtiin lähdekartta: 15 lähdelajia ja noin 110 nimettyä lähdettä (myös GitHub, kuten kysyit). Haku tehtiin vain lähteistä, joiden säännöt sallivat sen. Mitään ei ladattu.
2. Pariisista löytyi 2 547 vapaasti lisensoitua mallia: patsaita ja muistomerkkejä 381, nähtävyyksiä 290, katukalusteita 507, ajoneuvoja 485, puita ja kasveja 655, eläimiä 297.
3. Tarkemmin katsoin 97 mallia: 45 kelpaa (lupa ja tekijä kunnossa), 5 kelpaa varauksin, 10 hylkäsin, 1 on epävarma, 3 on vain vertailuun ja 33 odottaa tilin tarkistusta.
4. Viisi parasta löytöä: Wallace-kaivo neljänä skannauksena (kaksi varmasti Pariisista) · Fontaine Saint-Michel kokonaisena · Louvren patsassarja (25 mallia, osa valmiiksi kevennettyjä) · Kööpenhaminan taidemuseon 371 vapaata patsasskannausta · Rodinin Ajattelija ja Baryen leijona.
5. Katukalusteista löytyivät myös Davioud-penkki, Morris-pylväs, bukinistien laatikot, postilaatikko ja bistrotuoli.
6. Ei löydy: pariisilainen katulyhty, lehtikioski, Guimardin metron sisäänkäynti, sanisette, bateau-mouche, plataani eikä yhtään pelivalmista kokonaista nähtävyysrakennusta. Pont Alexandre III, Madeleine, Tour Montparnasse ja 11 muuta nähtävyyttä puuttuvat kokonaan.
7. Löydöt ovat raskaita valokuvamittauksia (useimmat 31 000–3 000 000 kolmiota, kymmeniä megatavuja); pelin raja nähtävyydelle on noin 34 000. Jokainen vaatii kevennyksen, ja laatu on arvioitu vain esikatselukuvasta.
8. Lisenssimerkintä ei riitä: 18 nähtävyysmallista hylkäsin 6, koska lataaja ei ollut tekijä.
9. GitHub: 5 löytöä (yleisiä CC0-kaupunkipaketteja), Pariisin kohteita 0. Hugging Face: 3 CC0-kokoelmaa, nähtävyyksiä 0.
10. Kesken: Sketchfabin rajapinta asetti pyyntörajan. 61 Euroopan kaupungista haettu 36; 25 kaupunkia, osa eläimistä ja pikkuesineet ovat hakematta.

## 1. Tila rehellisesti

| Osa | Tila |
|---|---|
| Lähdekartta ennen hakua | VALMIS: liite b (+ b1, b2), robots.txt luettu 134 isännältä |
| Pariisi: patsaat, nähtävyydet, katukalusteet | VALMIS: haku, tilin ja kommenttien tarkistus, esikatselukuvat (liite d) |
| Pariisi: ajoneuvot, kasvit | Haku tehty; TILEJÄ EI TARKISTETTU |
| Pariisi: eläimet | 10 hakua 23:sta; tilit tarkistamatta |
| Pariisi: muu rekvisiitta | EI HAETTU (34 hakua) |
| Muut kaupungit | 35 haettu (2 092 mallia, tilit tarkistamatta), 25 EI HAETTU (liite f) |
| Muut lähteet | Poly Haven, SMK, Commons, 3DMR, CC0-paketit, ORCA (liite c) |
| Koodivarastot | GitHub noin 45 varastoa, Hugging Face (liitteet e1, e2); GitLab, Codeberg, Zenodo kieltävät rajapinnan |

Miksi kesken: Sketchfabin rajapinta vastasi HTTP 429 noin 1 170 pyynnön jälkeen (klo 18.21–18.36, noin 1,3 pyyntöä sekunnissa). Syy on oma: ajoin neljää hakujonoa rinnakkain (kukin 1,5 s välein), eli tahti oli kaksinkertainen aiottuun. Pysäytin kaiken enkä yrittänyt uudelleen. Wikimedia vastasi samoin 20 peräkkäisen haun jälkeen.

## 2. Pariisi lajeittain (Sketchfab, CC BY ja CC0, vain ladattavat)

| Laji | Malleja | Nimi vastaa hakua | Tarkemmin katsottu |
|---|---|---|---|
| Patsaat ja muistomerkit | 381 | 254 | 24: KÄY 22, epävarma 1, ei sovi 1 |
| Nähtävyydet | 290 | 160 | 18: KÄY 7, varauksin 3, tarkistettava 2, hylätty 6 |
| Katukalusteet | 507 | 376 | 24: KÄY 16, varauksin 2, tarkistettava 1, ei 2, vertailuun 3 |
| Ajoneuvot (ei autot) | 485 | 388 | 15: tarkistettava 14, hylätty 1 |
| Puut ja kasvit | 655 | 474 | 11: tarkistettava |
| Eläimet | 297 | 269 | 5: tarkistettava |

Autot: oma taulukkonsa 20261201-automallien-luvat.md (34 mallista lupa kelpaa 13:lle).

## 3. Parhaat löydöt (lisenssi luettu mallin tietueesta, tili ja kommentit tarkistettu)

| Malli | Tili | Lisenssi | Kolmiot, paino | Mihin pelissä |
|---|---|---|---|---|
| [Wallace-kaivo, Pariisi 15.](https://sketchfab.com/3d-models/1a7c20af5680473e9d3a7ccadb314bad) | metadsign | CC BY 4.0 | 100 092, 21.4 Mt | Kevyin skannaus (RealityScan); vertaa koodimalliin |
| [Wallace-kaivo](https://sketchfab.com/3d-models/5be06c9f4f904e71a4a85da53812b8e9) | mauricesvay | CC BY 4.0 | 273 760, 25.8 Mt | Tarkempi ja suosituin |
| [Fontaine Saint-Michel](https://sketchfab.com/3d-models/eaf9fe64f1fb498fb60bcc4986e2d736) | Dystopia | CC BY 4.0 | 788 122, 118.8 Mt | Uusi nähtävyys, koko julkisivu |
| [Diana (Louvre), kevyt](https://sketchfab.com/3d-models/84dbfc59f41a4ceaa71be6cce3bc3899) | meryon | CC BY 4.0 | 31 026, 1.4 Mt | Puistopatsas; sarjassa 25 Louvren patsasta |
| [Marlyn hevonen, kevyt](https://sketchfab.com/3d-models/864497a206024c8e832b5127e9e23f2f) | meryon | CC BY 4.0 | 158 508, 5.5 Mt | Concorden aukio, Louvre |
| [Rodin, Ajattelija](https://sketchfab.com/3d-models/08a1e693c9674a3292dec2298b09e0ae) | rigsters | CC BY 4.0 | 50 974, 89.0 Mt | Lähellä pelin kolmiorajaa |
| [Barye, Leijona ja käärme](https://sketchfab.com/3d-models/d5e6b6a11da646f68a5fcba661dcae99) | rigsters | CC BY 4.0 | 160 042, 164.1 Mt | Tuileries'n puisto |
| [Fontaine de l'Observatoire](https://sketchfab.com/3d-models/2fd367e20a32409b9e85a812b09f152c) | HoangHiepVu | CC BY 4.0 | 467 210, 38.6 Mt | Luxembourgin puiston eteläpää |
| [Riemukaari reliefeineen](https://sketchfab.com/3d-models/f5096afb1a3345e2bf1a82231d9f89c4) | HoangHiepVu | CC BY 4.0 | 1 098 347, 72.0 Mt | Huippu puuttuu: reliefit osiksi tai vertailuun |
| [Davioud-penkki](https://sketchfab.com/3d-models/27894b8bfd154d558be66580983fbd2c) | metadsign | CC BY 4.0 | 1 000 014, 58.5 Mt | Kevennettävä |
| [Morris-pylväs](https://sketchfab.com/3d-models/3092cbf7e3524781a82703cde08272db) | maxgomes | CC BY 4.0 | 168 948, 33.3 Mt | Puhelinskannaus |
| [Ranskalainen bistrotuoli](https://sketchfab.com/3d-models/6b0a51cfa9784a60ae82e05db38f9ec0) | deltahedra | CC BY 4.0 | 17 246, 1.3 Mt | Terassien irtotuolit (puuttuvat pelistä) |

Luotettavat tekijät (omia valokuvamittauksia): HoangHiepVu (93 mallia), meryon, mauricesvay, alban, metadsign, Dystopia, rigsters, edemaistre, adresen, nebulousflynn.
Hylätyt ja syy (liite d luku 2): Notre-Dame 3D Warehousesta kopioituna; kaksi Notre-Damea YouTube-videoista ja Google Mapsista; Eiffel-torni ja Sacré-Cœur, joiden esikatselukuva näyttää karttapalvelun ilmakuvamallilta (päätelmä kuvasta); yksi ilman alkuperätietoa.
Teoksen oma suoja: Ranskassa ei ole kaupallista panoraamavapautta. Louvren pyramidi, Stravinsky-suihkulähde, Pompidou ja muut alle 70 vuotta sitten kuolleiden tekijöiden teokset jätetään pois, vaikka skannaus olisi CC BY.

## 4. Muut lähteet (liite c)

- SMK Open, Kööpenhamina: 371 public domain -patsasta rajapinnasta ilman avainta (Laokoon, Michelangelon Mooses ja Kuoleva orja, Kiekonheittäjä, Nefertiti). STL ilman pintakuvia: sopii puisto- ja museopatsaiksi yhdellä materiaalilla.
- Poly Haven (CC0, 522 mallia): katulyhdyt 2, lyhty, paloposti, roska-astia, penkit, kahvikärry, rautaportti, hevospatsas, rintakuva, istutuslaatikot. Puita 20, ei yhtään Pariisin lajia.
- Wikimedia Commons: 11 901 3D-tiedostoa (CC0 5 814, CC BY 1 458, SA noin 3 300), vain STL. Pariisi-haulla 15, joista 10 kelpaa lisenssiltään (mm. Rodin, Claudel, Riemukaari 1 Mt).
- 3DMR: 11 Pariisin nähtävyyttä CC0-massamalleina (Notre-Dame, Panthéon, Sainte-Chapelle, Sacré-Cœur, Colonne de Juillet…), lisätty 30.11.2026. Ei koristeita: mitat ja kattomuodot vertailuun.
- NVIDIA ORCA Bistro: pariisilaiskatu, CC BY 4.0, 2,8 milj. kolmiota; osat (lyhdyt, tuolit, markiisit) irrotettavissa, sisältö todettavissa vasta latauksen jälkeen.

## 5. Koodivarastot (omistajan kysymys 18.25; liitteet e1, e2)

GitHub: 5 löytöä. KayKit City Builder Bits (CC0, lisenssitiedosto luettu itse), M3-org/base-meshes (CC0, 900 harmaata perusmallia: penkit, lyhdyt, suihkulähteet, pylväät), kayquer/kit-cidade-lowpoly ja kit-props-brasil-lowpoly (CC0, mutta varasto luotu 8.11.2026 ja tekijä tarkistamatta), Kenneyn aloituspaketti. Osittain käyviä noin 10, omistajan korttia vaativia 2, hylättyjä noin 12 (esim. streets-gl: mallit kopioitu Steam Workshopista). Pariisin nähtävyyksiä, patsaita tai katukalusteita ei löytynyt yhtään. Varaston LICENSE koskee usein vain koodia; GitHub on lähinnä tunnettujen CC0-pakettien peili.
Hugging Face: 3 uudelleenpakattua CC0-kokoelmaa (Kenney 4 451, Quaternius 797, Smithsonian 3 451 mallia); lupa luetaan silti alkuperäisestä lähteestä. Objaverse on sekalisenssinen. Eurooppalaisia nähtävyyksiä 0.

## 6. Muut kaupungit (liite f)

Omat 3D-kaupungit: Lontoo 142 osuvaa mallia (Big Ben 20, kaksikerrosbussi 13, puhelinkoppi 7), Rooma 109 (Colosseum 24, Forum 10), Amsterdam 58 (kanaalitalot 11), Wien 27 (Strauss- ja Fiaker-muistomerkit). Tilit tarkistamatta, joten luvut ovat ylärajoja.
Italia ja Kreikka (lupakortti 10): Rooman ja Venetsian löydöt on merkitty [IT]; Italian julkisten teosten mallit veisivät sovelluksen pois Italian App Storesta. Firenze, Sisilia, Ateena ja Kreeta jäivät hakematta, sama varaus.

## 7. Omistajan selattavaksi (sivut kieltävät tekoälyagentit; KK 18.23)

1. kenney.nl/assets: CC0-paketit (City Kit, Car Kit); sopiiko tyyli kaukotasoon.
2. myminifactory.com/scantheworld: museopatsaiden skannaukset; lisenssi mallin sivulta (usein NC).
3. 3d.si.edu: Smithsonianin CC0-mallit, laajempi kuin Sketchfab-tili (172).
4. parismuseescollections.paris.fr/fr/les-collections-en-3d: Pariisin museoiden veistokset 3D:nä.
5. fab.com, haku "Paris": näkyykö malleja, joita Sketchfabin rajapinta ei näytä.

## 8. Korttiehdokkaat (oma lisenssi tai epäselvä lupa; KK 18.23)

1. threedscans.com: Pariisin kaupungin veistosvaraston sarvikuono, pantteri ja koirat sekä Louvren kohteita; lisenssilausetta ei löytynyt sivuilta.
2. Commonsin CC BY-SA -patsaat (Rodin ja Pradier Geneven museosta, Milon Venus).
3. Napoleon ratsain (norgeotloic): tehty Artec 3D:n näyteskannauksesta.
4. polyfork-catalog (GitHub): 3 726 low poly -mallia, oma lisenssi ja CC BY 4.0.
5. Quaterniuksen uudet paketit (lisenssi QAL 28.8.2026 alkaen).

## 9. Päätettävää

- A. Kokeilu neljällä: Wallace-kaivo (100 000), Ajattelija (51 000), Diana (31 000), Fontaine Saint-Michel (788 000) → lataus, kevennys, vertailu koodimalliin. Luvat on luettu mallisivun tietueesta (P-261201-28).
- B. Loput haut toisena päivänä yhdellä jonolla: 25 kaupunkia, eläimet, rekvisiitta ja 33 mallin tilit.
- C. SMK:n patsaista 10–20 puistopatsaiksi.

Liitteet: 20261201-valmiit-3d-mallit-selvitys-liite/ (a kaupungit ja pohja · b lähdekartta · b1, b2 ehdot · c muut lähteet · d Pariisin löydöt · e1 GitHub · e2 Hugging Face · f muut kaupungit · kuvat/ 5 kokoomakuvaa · tyokalut/).
