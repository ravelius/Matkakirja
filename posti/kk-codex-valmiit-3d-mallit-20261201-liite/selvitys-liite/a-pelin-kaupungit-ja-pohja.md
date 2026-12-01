# A. Pelin kaupungit ja pohja 3D-mallien hakuun (1.12.2026)

MK = Matkakirja-fable, NR = proto-3d/Matkakirja-proto haara `julkaisija/juna-224`, SU = scratchpad/keskustelukanava/suunnitelmat.

## 1. Kaupungit

| lista | määrä | lähde |
|---|---|---|
| (a) Laudan kaupungit (maailmankartta, ainoa lauta) | **277**, joista Euroopan pakasta **61** | MK js/packs/maailmankartta.js:208–1010 (`CITIES`; Eurooppa r. 209–308); Euroopan lähdepakka js/packs/europe.js:19–280 (`EU_CITIES`) |
| (b) Aloituskaupungit (`start:true`) | **21**, Euroopassa 6: Lontoo, Istanbul, Pariisi, Ateena, Moskova, Tukholma | maailmankartta.js r. 209, 210, 213, 265, 273, 288 |
| (c1) Sallitut 3D-kaupungit (Google 3D Tiles; natiivin opas, lennot ja kuumailmapallot) | **44** tuotannossa (+2 kokeilua: Giza, Peking) | MK tools/pollo/sallitut.js:16–66 (Pöllö-worker, ei worker/-kansiossa). Natiivi lukee listan palvelimelta: NR Assets/Matkakirja/Linssit/Ydin/Kierros/OpasSallitut.cs:1–4; pallot UI/KaupunkiPallot.cs:1, UiNakymat.cs:540 |
| (c2) Natiivin oma 3D-kaupunki (talot koodilla) | **5**: Amsterdam, Lontoo, Pariisi, Rooma, Wien | NR Assets/StreamingAssets/talot/<id>.json; kortti kaupungit 6 ("Viisi ensin") ja 13 ("Nyt vain Pariisi") |
| (d) Pääkaupunkikokoelma (kokoelmat/paakaupungit.json) | **106** pistettä (104 pääkaupunki + 2 hallinnon paikka), jotka EIVÄT ole laudan pysäkkejä; lisäksi 90 maan pääkaupunki on laudan kaupunki | MK js/packs/paakaupungit.js:4–6, 10 (`PAAKAUPUNKIPISTEET`); vienti tools/vienti/kokoelmat.mjs:854; laudan pääkaupungit js/packs/laudan-paakaupungit.js:13 |

paakaupungit.json-tiedostoa EN LÖYTÄNYT levyltä; luku lähdetaulusta.

**Euroopan 61 laudan kaupunkia:** Lontoo, Istanbul, Dublin, Edinburgh, Pariisi, Marseille, Lissabon, Madrid, Barcelona, Granada, Sevilla, Amsterdam, Bryssel, Košice, Ljubljana, Luxemburg, Minsk, Chișinău, Belgrad, Vaduz, Monaco, Skopje, Tirana, Zagreb, Bern, Bratislava, Podgorica, Berliini, Praha, Wien, Budapest, Varsova, Krakova, Alpit, Venetsia, Firenze, Rooma, Sisilia, Valletta, Ateena, Kreeta, Dubrovnik, Sarajevo, Sofia, Bukarest, Kiova, Odessa, Moskova, Pietari, Helsinki, Tampere, Tallinna, Riika, Vilna, Tukholma, Oslo, Bergen, Kööpenhamina, Rovaniemi, Tromssa, Islanti. (Alpit, Sisilia, Kreeta, Islanti = alueita.)

**44 sallittua** = kaikki Euroopan 61:stä paitsi nämä 17: Istanbul, Minsk, Chișinău, Vaduz, Skopje, Varsova, Alpit, Dubrovnik, Sarajevo, Kiova, Odessa, Moskova, Pietari, Tallinna, Riika, Rovaniemi, Tromssa (ajettu; perustelut sallitut.js:9–11, 56).

## 2. Pariisin tarpeet

Nähtävyydet (SU/20261130-pariisi-realistiseksi-liite/i-pariisin-kohteet.tsv, 54 riviä; Tripo-tila SU/20261120-tripo-mallit-peliin-liite/luettelo.tsv):

| tila nyt | kohteet |
|---|---|
| Koodimalli (Koodimallit.Oletus) | Eiffel-torni (tsv r. 9), Grand Palais, Invalidit, Louvre, Notre-Dame, Orsay, Palais Garnier, Panthéon, Riemukaari, Sacré-Cœur, Sainte-Chapelle, Tour Montparnasse, Carrousel, Petit Palais, Kuumailmapallo (r. 56) |
| OhjelmaKohde (koodi) | Concorden aukio, Pompidou, Saint-Eustache, Tour Saint-Jacques, Hôtel de Ville, Pont Neuf, Pont Alexandre III, Madeleine, Palais Bourbon, Saint-Sulpice |
| Tripo-otto, koodimalli seisoo (P-261120-18) | Invalidit, Notre-Dame, Palais Garnier, Sainte-Chapelle, Hôtel de Ville, Madeleine (luettelo r. 28–36) |
| Tripo-otto, ei pelissä | Arc du Carrousel, Porte Saint-Denis (luettelo r. 44–45), Saint-Victorin luostari |
| Kadonnut, Tripo-haamu pelissä | Bastilji, Galerie des Machines, Grand Châtelet, Les Halles, Trocadéro; Temple-torni ja Palais d'Orsay haamuina; Tuileries koodimallina |
| Ei 3D:tä | Luxembourgin puisto, Place des Vosges, ND:n kukko |
| Puuttuu | Viaduc de Passy, Montmartren köysirata, Pont de Bir-Hakeim (SU/20261130-pariisin-toistuvat-rakenteet.md:54); haaran `nahtavyysrakentaja/hakeim-koysirata` tilaa EN SAANUT TARKISTETTUA |

Patsaat: yleiset PatsasSeisova, -Ratsastaja, -Rintakuva OSM-pisteisiin (SU/20261130-toistuvat-rakenteet-liite/f-mita-pelissa-on.md:84). Puuttuvat nimetyt: Carrousel-sillan 4 kulmapatsasta, Tournellen Pyhä Genoveva (SU/20261128-pariisin-sillat-ensin.md:46, 53). Louvren Ludvig XIV on LR:n oma (proto-3d/_tyo/linssiseppa2/JONO.md:464). Muita nimettyjä EN LÖYTÄNYT.

Katukalusteet (toistuvat-rakenteet.md:39; f-raportti r. 45–54): **jo koodilla** Morris-pylväs, lehtikioski, Wallace-kaivo, penkit (3 lajia), katu-, seinä- ja siltalyhdyt, bussikatos, pyöräasema ja -telineet, bukinistien laatikot, karuselli. **Puuttuu** (r. 45–53): metron sisäänkäynnin lajit (Guimard, Cassien-Bernard), porraskadun kaide, rauta-aidat, lasiterassi, lasikatokset, irtotuolit.

Ajoneuvot: bussi koodilla (g3-autokoodi.md:21); jokialukset koodilla: turistialus, proomu, vene, asuntoproomu (SU/20261130-jokiristeily.md:20); kaksipyöräiset jonossa (automallien-luvat.md luku 4 G; pariisi-realistiseksi.md:435); metroviadukti ja metrojuna EI pelissä (f-raportti r. 94).

Puut: nyt yksi puu-1 (1 128 kolmiota) kaikille; suunnitelma oma Puukone (pariisi-realistiseksi.md:64, 77). Lajit plataani, lehmus, hevoskastanja, vaahtera, pagodipuu, poppeli, marjakuusi (r. 124–136); pensaat C.4 (r. 150).

Eläimet: EN LÖYTÄNYT Pariisin suunnitelmista yhtään 3D-eläintä. Sääntö: "Hahmot, eläimet ja esineet Tripolla, katukalusteet koodilla" (docs/raamattu/aiheet/grafiikan-tuotanto.md:11).

## 3. Tekniset rajat

| asia | luku | lähde |
|---|---|---|
| Muoto | GLB omalla lukijalla (`GlbLukija`), ajon aikana ämpäristä; POSITION, NORMAL, TEXCOORD_0, uint16/uint32. Pakettiluettelossa ei glTFastia eikä FBX-tuojaa (NR Packages/manifest.json) | SU/20261120-tripo-mallit-peliin-liite/pysyva-lataus-muisti.md:74, 103 |
| Pintakuva | ASTC 4×4 -atlas: 1024² = 1,33 Mt, 2048² = 5,33 Mt | sama :106 |
| Nähtävyys (Tripo) | kevyt LOD1 noin 34 000 kolmiota, atlas 1024², ei normaalikarttaa, noin 4 Mt/malli; tarkka noin 86 000 kolmiota | sama :3, 108–124 |
| Autot | nyt lähiauto 1 336–1 472, kauko 142–150, bussi 2 500/300; kolmioraja 18 000, lähiverkko 8 autolle alle 45 m, enintään 64 autoa; valmismalli 33–38 k sopii 1–3 lähimmälle, väliin 5–8 k taso | SU/20261130-pariisi-realistiseksi-liite/g3-autokoodi.md:21, 73–74; automallien-luvat.md:69–73 |
| Puut | 60 000 kolmiota (Mobile), ehdotus 150 000 / 300 000 / 600 000 | pariisi-realistiseksi.md:120, 252 |
| Ruutu M1-iPad | 1,0–4,5 milj. kolmiota, 650–940 kutsua | pariisi-realistiseksi.md:54 |
| Vanha linja 23.9. | glTF/GLB, glTFast, mobiiliraja noin 300 k | paatokset-2026-09.md:2315 |
| Toistuvat osat | yksi mesh/tyyppi, jaettu materiaali | mallit-ja-3d.md:15 |

## 4. Aiemmat haut ja päätökset

| kohde | lähde | lisenssi | päätös | viite |
|---|---|---|---|---|
| 34 museoveistosta, NL-sali | Sketchfab: Rijksmuseum (Moshe Caine 4, Thomas Flynn 2, Kees Veling 1, Zoilo 1) + RMO 26 | 8 CC BY 4.0, 26 CC0 | ladattu, pelissä | NR Linssit/Resources/Museo/alankomaat/sali.json:5472→; paatokset-2026-09.md:12226, 12253 |
| Rodin, Kolme haamua | Sketchfab SaschaGoto, 58 391 kolmiota | CC BY 4.0 | hyväksytty; 4 muuta hylätty (ei lisenssiä, tekoäly, Scan the World) | proto-3d/_tyo/sisaltokirjuri/rodin-kolme-haamua-haku-20261013.md; _valmiit/taidemuseo-ranska-kolme-haamua-vara-vienti-20261017/LAHTEET.md:8 |
| Sokrateen bysti | SMK KAS635 | PDM | hyväksytty; Sketchfab "Sokrates Head MARCHI" CC BY hylätty (esikuva tuntematon) | paatokset-2026-09.md:9829 |
| Olavinlinna; Château des Allymes | Sketchfab Senaatti-kiinteistöt; VirtualPhoto3D (5,9 milj.) | CC BY 4.0 | ladattu; Allymes: omistaja "ei aloiteta" | :9269–9273; :9781 |
| Linja 24.9. | Smithsonian 3D, Three D Scans, Poly Haven, ambientCG, Kenney | CC0/PD | kelpaavat; Scan the World, British Museum hylätty (NC) | :3739 |
| DC-3 | ei löytynyt (Sketchfab, Poly Pizza, Kenney, Quaternius) | – | tehty itse | NR Kartta/Malli/LISENSSI.md:14 |
| Autot, 34 Sketchfab-mallia | Paris Atlas -sivu | CC BY / NC | 13 arvioitu, 21 hylätty | automallien-luvat.md:15–33; P-261201-28…30 |
| Tripo-merkkirakennukset | Codex/Tripo | oma | P-261117-57: koristeelliset Tripolla (kaukaa kevyt, läheltä tarkka), tavalliset talot koodilla; P-261120-18: loput Tripot peliin, ellei koodiversiota ole; P-261117-91: koodi korvaa sopimattoman Tripon; P-261120-17: pienoiskuvat pois maailmankartalta | docs/raamattu/paatokset/2026-11.md:241, 419, 275, 418 (`loki-hae` ei löydä näitä tunnuksia) |

**B 9** = docs/raamattu/B-linjaukset.md:11: "9. Kaupungit rakennetaan koodilla yhteisistä osista, ei yksittäisinä malleina." Lisäksi kortit kaupungit 1 ja grafiikan-tuotanto 6.

Luvat: docs/raamattu/aiheet/lisenssit-ja-lataukset.md:6 (CC0, CC BY, PD, LO 2.0; ei NC, ND, muu SA, maksullinen), :8 (lupa alkuperäiseltä sivulta), :10 (rajapinnat, robots.txt). **Huom. :15:** Italian julkiset teokset → sovellus pois Italian App Storesta; Kreikan muistomerkkien 3D piiloon Kreikassa (koskee Rooman, Firenzen, Ateenan patsaita).
