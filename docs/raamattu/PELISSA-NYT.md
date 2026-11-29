# PELISSÄ NYT · mitä pelaaja näkee ja millä tavalla se on tehty (yksi rivi per asia, uusi tila korvaa vanhan; ovi: node tools/kirjaa.mjs pelissa <tiedosto>) [P-261129-24]

## Valo ja varjot

| Asia | Tila | Miten tehty | Kytkin ja oletus | Versio | Tekijä | Kirjasto |
|---|---|---|---|---|---|---|
| Talojen varjot kadulla kävellessä | PÄÄLLÄ | oma syvyyskartta auringosta 100 m kävelijän ympäriltä, häive 30–38 m; heittäjät talot ja lähitalon 3D-osat, ei nähtävyydet (KatuVarjoKartta.cs r. 1–4, KatuVarjoSaanto.cs r. 29) | valo katuvarjo kartta, oletus 1 | 224.250 | VS | kaupungin-valo |
| Kadun varjon pituus auringon korkeudesta | PÄÄLLÄ | varjon pituus auringon korkeuden kotangentista (Kosketusvarjot.cs r. 34 KatuPitka) | valo katuvarjo pitka 0\|1, oletus 1 | 224.250 | VS | kaupungin-valo |
| Taivaan valo seinillä: kapean kadun alakerrat tummempia, aurinkoinen katu lämmittää varjon puolta | PÄÄLLÄ | talojen korkeuskartta ylhäältä 256², 160 m, luetaan kärjessä, loppuu 38 m:ssä (KatuVarjoKartta.cs r. 9–10, 36) | … kartta taivas-0\|taivas-1, oletus 1 | 224.258 | VS | kaupungin-valo |
| Seinän juuren ja räystään alustan tummennus | PÄÄLLÄ | maalatulla seinällä TaloKerros.shader LiitosTummennus, vain kävellen (KuvaSaadotRivitVS.cs r. 24–32) | kuva-oletukset.json kavely.liitostummennus 0.6 (koodin oletus 0) | TARKISTAMATTA | VS | kaupungin-valo |
| Nurkkavarjot: maa seinän juuressa, aukkojen pielet, listojen ja parvekkeiden alapinnat, nähtävyyksien kaaret | TYÖN ALLA | 20261129-nurkkavarjot-pariisin-kavelyyn-vs; nyt maan varjostin ei lue seinää eikä lähitalon 3D-osissa ole peittoa (LAHTOTILA.md) | – | – | VS | kaupungin-valo |
| Talojen ja nähtävyyksien litistetty kova varjo maassa | PÄÄLLÄ | verkko maan päälle jonossa 2993, peitto 0,50; aurinko 235° (KovaVarjo.cs r. 9–13, KovaVarjoGeometria.cs r. 13) | maavarjot 0\|1 (vain nähtävyydet), oletus TARKISTAMATTA | ennen 224.226 | VS | kaupungin-valo |
| Nähtävyyksien syvennysten tummuus ja leivottu itsevarjo | PÄÄLLÄ | leivotaan latauksessa (OhjelmaKohdeItsevarjo.cs r. 16 Leivo = true), _NdSyvennys ja _Itsevarjo 1 (KokeiluKytkimet.cs Alku) | valo nd 1\|2\|3, oletus 3 (P-261126-1) | TARKISTAMATTA | VS | nahtavyysmallit |
| Nähtävyyksien täytevalo ja reunan tummennus kiinteästä suunnasta | PÄÄLLÄ | KovaVarjo.cs r. 18 ValoKiintea = true ja r. 21 ValoMuoto = true | valokiintea 0\|1, valomuoto 0\|1, oletus 1 | TARKISTAMATTA | VS | kaupungin-valo |
| Valon suunta yhdestä auringosta kaikelle 3D:lle (myös kuu) | TYÖN ALLA | 20261129-valon-suunta-yhdesta-lahteesta-vs; nyt talot 235°, elämä 200°/50°, taivas oma kello, Seinen vesi kameran katseesta, kuulla ei suuntaa (LAHTOTILA.md) | – | – | VS | kaupungin-valo |
| Pilvien varjot kartalla | PÄÄLLÄ | koko ruudun passi syvyyskuvasta, peitto 0,55 ja voima 0,32, liukuvat vain kameran liikkuessa (KarttaPilvet.cs r. 11–40 ja 73–76); kävellessä TARKISTAMATTA | karttapilvet 0\|1, oletus 1 | ennen 224.226 (pehmeämmät 224.226) | VS | taivas |
| Maaston rinnevalo kartalla | PÄÄLLÄ | kartan oma aurinko 315° / 35° (Aurinko.cs r. 79, KuvaSaadotRivitVS.cs r. 18–19) | valo pois\|paalle\|oletus, oletus päällä | ennen 224.226 | VS | – |
| Illan valo: ikkunat palavat | KYTKIN | pelaajalle ei iltaa: valaistujen osuus 0, vain QA-komento; vain kortin kaukoikkunat-kaupungit eli Pariisi (IkkunaIlta.cs r. 1–4) | talot ilta [osuus] [kirkkaus], oletus 0 (lähtöarvo 0,23) | koodi 224.248 | VS | – |
| Katulyhtyjen valo illalla: lasi hohtaa, läikkä maassa | KYTKIN | LY1: kalusteina piirretyt lyhdyt syttyvät illan mukana; Pont Neufin omat lyhdyt eivät (LY1 PALAUTUS.md VALINTA 1) | talot ilta, oletus 0 | 2b6467806 | VS | kalusteet |
| Unityn oma aurinkovarjo (päävalon varjokartta) | KYTKIN | URP:n varjot pois, auto = vain kun maamerkki ruudulla (LampoSaadot.cs r. 17 ja 37–43); kadun varjo tulee omasta kartasta | varjot pois\|auto\|paalle, oletus pois | – | VS | – |

## Taivas, utu ja kuva

| Asia | Tila | Miten tehty | Kytkin ja oletus | Versio | Tekijä | Kirjasto |
|---|---|---|---|---|---|---|
| Taivas kaupungissa: vuorokaudenaika ja aurinko oikeasta kellosta | PÄÄLLÄ | kohteen paikallinen aurinkoaika UtcNow:sta, kupoli ja kameran tausta (KaupunkiKuva.cs r. 553–558 ja 653) | – | TARKISTAMATTA | VS | taivas |
| Kallistetun kartan taivas ja utu, yläreuna häipyy taivaaseen | PÄÄLLÄ | maalattu 360° taivas pilvikupuna usvan yllä (Karttataivas.cs, KIRJASTOT taivas-rivi) | taivas kartta pois\|utu\|vaalea\|sini, oletus TARKISTAMATTA | 224.226, 224.230 | VS | taivas |
| Utu kävellessä: kaukaiset talot sumenevat etäisyyden mukaan | PÄÄLLÄ | yksi lineaarinen sumu, jonka noin 33 varjostinta lukevat; maassa haara Aurinko.cs r. 431–466, lasketaan vaakasuorasta katseesta, väri ei riipu suunnasta eikä auringosta | – | ennen 224.226 | VS | – |
| Ilmaperspektiivi: kaukainen katu vaalenee ja lämpenee kohti aurinkoa | TYÖN ALLA | 20261129-va4-ilmaperspektiivi-kavelyyn-ja-lentoon-vs (nyt väri sama joka suuntaan, TEHTAVA.md LÄHTÖTILA) | – | – | VS | – |
| Horisonttiusva kallistetulla kartalla ja viisto usva matalissa kulmissa | PÄÄLLÄ | Aurinko.cs r. 87 UsvaSallittu = true; Matalakulma.cs r. 143–144 ja 172 (kauko 1 500–16 000 m, ViistoPaalla = true) | usva pois\|paalle, viistousva 0\|1, usvakauas; oletus päällä | ennen 224.226 | VS | – |
| Kartan filmi: vinjetti, sävy, terävöinti ja rae | PÄÄLLÄ | yksi materiaalipassi ennen jälkikäsittelyä kartan kameroille, rae vaihtuu vain kameran liikkuessa (KarttaFilmi.cs r. 12–28, 181–182) | karttafilmi 0\|1, oletus 1 | ennen 224.226 | VS | – |
| Sävytys ja hillitty bloom kaupunkinäkymässä | PÄÄLLÄ | URP-volyymi Neutral-tonemappaus ja hillitty bloom kaupunkinäkymän ajan (KaupunkiKuva.cs r. 10–11); kävelyssä TARKISTAMATTA | Documents/kaupunki-kuva-pois.txt (A/B) | ennen 224.226 | VS | – |
| Hehku ja halaatio kävellessä ja kartalla | PÄÄLLÄ | KarttaFilmin passiin hehku 0,15 ja punainen halaatio 0,2 (KuvaSaadotRivitVS.cs r. 49–66; koodin oletus 0) | kuva-oletukset.json kavely.hehku.voima 0.15, kavely.halaatio.voima 0.2, samat kartta.* | 224.250 | VS | – |
| HDR-kuva | PÄÄLLÄ | URP-assettien SupportsHDR 1, kameran HDR (LampoSaadot.cs r. 36 HdrOletus = true) | hdr pois\|paalle\|oletus, oletus päällä | ennen 224.226 | VS | – |
| Reunanpehmennys laitteittain | PÄÄLLÄ | MSAA 4 Ultra-tasolla (iPad), 1 Mobile- ja PC-tasolla, Ultralla kuumana ja lentäen 1 (Ultra_RPAsset.asset, Ruudunpaivitys.cs r. 565); TAA vain seikkailussa (Laatutaso.cs r. 20–25) | PlayerPrefs laatutaso | ennen 224.226 | NS | – |
| Kuvan tarkkuus laitteittain | PÄÄLLÄ | piirtoskaala Mobile 0,8, PC ja Ultra 1 (Settings/*_RPAsset.asset m_RenderScale), lämpö pienentää (Ruudunpaivitys.cs r. 560–585); taso valitaan käynnistyksessä laitemallista (Laatutaso.cs Valitse) | PlayerPrefs laatutaso, oletus auto | ennen 224.226 | NS | – |
| Kadulla kuva tarkentuu täyteen laatuun, kun kamera pysähtyy | PÄÄLLÄ | TARKISTAMATTA (versiorivi 224.252; tiedostoa ei haettu) | TARKISTAMATTA | 224.252 | TARKISTAMATTA | – |
| Kävelyn kuva teräväksi ja sulavammaksi (STP-skaalain ja ajallinen reunanpehmennys MSAA 4:n tilalle) | TYÖN ALLA | 20261129-kavelyn-kuva-terava-ja-rauhallinen-ns (VA5) | – | – | NS | – |
| Lentokoneen lennon kuvasävy | PÄÄLLÄ | URP-volyymi Filmipino: hehku 0,3, kontrasti +8, saturaatio −6, lämpö +7, vinjetti 0,24, rae 0,22 (KuvaSaadotRivitVS.cs r. 69–79) | kehittäjän Kuvan efektit -paneeli (lento.*) | ennen 224.226 | VS | – |

## Maa ja kadun pinta

| Asia | Tila | Miten tehty | Kytkin ja oletus | Versio | Tekijä | Kirjasto |
|---|---|---|---|---|---|---|
| Maa läheltä lajeittain: asfaltti, reunakivi, kiveys, laatta, nurmi, hiekka, vesi | PÄÄLLÄ | maan varjostin ElavaMaa.hlsl lajipalasta maailman metreissä (ElavaMaa.cs r. 292 Sallittu = true, Kivetty = true) | valo maa 0\|1, oletus 1 | ennen 224.226 | NS, VS | maa |
| Kävelyn maa: viivat, suojatiet ja reunakivet kadun päähän asti | PÄÄLLÄ | kävelytila silmä alle 10 m, lähiraja 120–200 m (ElavaMaa.cs r. 43 Kavely = true; Komennot.cs r. 73) | maa kavely 0\|1, oletus 1 | 224.260 | NS | maa |
| Kadun kuvatut pinnat: asfaltin rae, nupukivet, laatat ja reunakivi | PÄÄLLÄ | kirjaston kuvapinnat maahan, oletus kortin "pinnat" mukaan eli vain Pariisi (PintaSaanto.cs r. 36, kaupungit.json r. 14) | pinnat maa 0\|1, oletus 1 Pariisissa | 224.249 | VS | maa, ainekirjasto |
| Kadun kuluma: ajourat ja kourun lika | PÄÄLLÄ | samassa maan pinnassa (ElavaMaa.hlsl r. 1322–1331, käytetyt pinnat LAHTOTILA.md) | pinnat maa | 224.249 | VS | maa |
| Lika maassa seinän juuressa | TEKEMÄTTÄ | jonossa NS:lle tien pinnan jälkeen (pienet-viat.md MYÖHEMMIN, P-261129-21) | – | – | NS | maa |
| Bussi- ja pyöräkaistat, nuolet, BUS- ja pysäköintimerkit, pysäkin siksak | PÄÄLLÄ | maan varjostimessa katunauhoista, vain kävellen, ikkuna 380 m, häive 90–120 m (KartanElama.Maamerkinnat.cs r. 1–12, 26) | maa merkinnat 0\|1, oletus 1 | 224.262 | NS | katunauhat, maa |
| Kaivonkannet, puiden ritilät ja varoituslaatat | PÄÄLLÄ | sama maamerkintöjen varjostin (KartanElama.Maamerkinnat.cs r. 2) | maa merkinnat kannet 0\|1, laatat 0\|1, oletus 1 | 224.262 (laatat 224.266) | NS | maa |
| Suojatiet ja kaistaviivat | PÄÄLLÄ | suojatien raidat KartanElama.Suojatiet (KartanElama.Maamerkinnat.cs r. 12); kaistaviivan piirtäjä TARKISTAMATTA | TARKISTAMATTA | 224.251, katko 224.264 | NS | katunauhat |
| Kadulle laskeutuessa katu valmis heti ilman keltaista tai harmaata välivaihetta | PÄÄLLÄ | TARKISTAMATTA (versiorivit) | TARKISTAMATTA | 224.251, 224.254 | NS | maa |
| Maa ja autojen renkaat tarkalla paikalla myös mäessä | PÄÄLLÄ | kaavan maa piirretyn maan tasolle ja maalaattojen tarkkuus (5e089850f, 6303b6790 junassa); tapa TARKISTAMATTA | – | 224.266 | NS | maan-korkeus |
| Nähtävyyden maa tasainen jalanjäljen alla | PÄÄLLÄ | tasot kohteen tiedoista, sama kaava kartalla ja CPU:lla (KohdeTasa.hlsl; Komennot.cs r. 1491 kommentti: keino 2 oletus) | ohjelmakohteet pohja nyt\|kartta\|tasoitus | TARKISTAMATTA | NS | maan-tasoitus |
| Tien ja aukion pinta vaihtuu vain rajaa pitkin, pyörätielle oma pinta | TYÖN ALLA | 20261129-tien-pinta-vaihtuu-vain-rajaa-pitkin-ns (nyt aukion kiveys 4,5 m:n etäisyydestä ajoradasta, TEHTAVA.md) | – | – | NS | maa |

## Talot ja julkisivut

| Asia | Tila | Miten tehty | Kytkin ja oletus | Versio | Tekijä | Kirjasto |
|---|---|---|---|---|---|---|
| Pariisin talotyypit kaukaa: Haussmannin kivitalo 50 %, vanha rapattu 20 %, tiili 12 %, uudempi 10 %, julkinen kivitalo 8 % | PÄÄLLÄ | talopalat TaloKerros-varjostimella, tyyppi tunnisteesta osuuksien mukaan (kaupungit.json r. 15–25 talotyypit) | – | ennen 224.226 | KS | talojen-tyyliperheet |
| Seinien ja kattojen kuvatut pinnat: kalkkikivilohkot saumoineen, rappaus, tiili | PÄÄLLÄ | ainekirjaston yksi ASTC-pino (StreamingAssets/aineet), kerros = aine | – (kortin pinnat) | 224.239, lohkot 224.240, rappaus 224.258 | VS, NS | ainekirjasto |
| Kaukotalon kuluma: noki, valumat ja kosteusraja | PÄÄLLÄ | Aine.hlsl AineKulumaV r. 84, voimat r. 106–107, TaloKerros.shader r. 443 (käytetyt pinnat LAHTOTILA.md) | – | TARKISTAMATTA | VS | ainekirjasto |
| Lähitalon käytön jäljet: valumat ikkunalautojen alla, roiskeraja sokkelissa, ruoste kaiteissa ja ovissa | TYÖN ALLA | 20261129-kaytetyt-pinnat-lahelta-vs; nyt lähikiven valuman voima 0 (OhjelmaKohde.shader r. 861), talon osissa ei kulumaa | – | – | VS | aineet |
| Katot: mansardi 75 %, aumakatto 24 %, tasakatto 1 %, sinkki, räystäs 0,55 m; myös ympäristön taloissa | PÄÄLLÄ | perhekortti tyyliperheet/pariisi.json (katto.muodot, materiaali sinkki) | – | ennen 224.226 (ympäristö 224.226) | KS | talojen-tyyliperheet |
| Sileä pystysaumainen sinkkikatto | PÄÄLLÄ | sinkin kuvalähde a = ambientCG Metal036 (Komennot.cs r. 1361 kommentti) | pinnat sinkki a\|b, oletus a | 224.258 | VS | ainekirjasto |
| Katon jako taloittain: alarinne ± 12 %, palomuuri 0,45 m | PÄÄLLÄ | TaloKerros-varjostin; ylärinteen ja tasakaton Voronoi-jako pois (Komennot.cs r. 1408–1419 kommentit) | talot kattojako 0\|1, oletus 1; talot kattoxz, oletus 0 | TARKISTAMATTA | VS | talojen-tyyliperheet |
| Piippurivit palomuureilla | PÄÄLLÄ | lähitalossa LahiTaloKokoaja.Piiput (LahiTalo.cs r. 5); kaukotalossa kortin piippu.paikka naapuriseina | – | 224.247 | KS | talojen-tyyliperheet |
| Julkisivun rytmi: ikkunat ja parvekkeet vaihtelevat kerroksittain ja taloittain | PÄÄLLÄ | kortin rytmi true (kaupungit.json r. 14), globaali _vsRytmiPois 0 | talot rytmi 0\|1, oletus kortti (Pariisi 1) | 224.239 (Kesken-rivi) | VS | talojen-tyyliperheet |
| Ikkunoiden syvyys: pielet, laudat ja kivilista heittävät varjon | PÄÄLLÄ | maalattu parallaksi ja suunnattu varjo (Julkisivu.hlsl r. 401–448), vain kortin syvyys-kaupungit eli Pariisi | talot syvyys 0\|1\|2, oletus 2 | 224.238 | VS | – |
| Ikkunaluukut: osa kiinni, rimat ja saumat, seudun värit | PÄÄLLÄ | TaloKerros.shader r. 824 LuukkuAuki 0,55, kiinni-arpa kanava 2 | – | 224.231, 224.233, 224.236 | VS | luukut |
| Lähitalot 3D:nä 60 m:n säteellä: julkisivu, katto ja piiput seuraavat kävelijää | PÄÄLLÄ | LahiTalo.cs r. 31–42 käynnistää seurannan, kortin "liikkeet"-kaupungit; katutaso LahiLiikkeet 45 m (LahiLiikkeet.cs r. 2, 45) | liikkeet talo 0\|seuraa, oletus päällä | 224.247 | KR, KS | lahikeha |
| Koekorttelin 3D-koristeet: sokkeli, konsolit, otsalistat, pilasterit, veistetyt päät, kartussit | PÄÄLLÄ | vain Boulevard Saint-Germainin koealueella (LahiTaloSeuranta.cs r. 101–135), koetaso 3 (LahiTaloKoeSaanto.cs r. 11) | – | 224.249; päät 91b682e3e | KR, NR | talojen-tyyliperheet |
| Lähitalon ikkunat ja ovet: karmit, puitteet, ikkunalauta, kaksilehtiset ovet | PÄÄLLÄ | OhjelmaKohde-verkko; lasi ja karmi OhjelmaKohde.shader JsLasiJaKarmi, _vsIkkunaLasiPois 0 (Komennot.cs r. 1456) | ikkunalasi 0\|1, oletus 1 | 224.243, ovet 224.245 | VS, KR | talojen-tyyliperheet |
| Lähi-ikkunoissa heijastuu taivas, osassa verho | PÄÄLLÄ | Fresnel-heijastus lasin pintalajilla 7 (LahiTalo.cs r. 805, LahiTaloKokoaja.cs r. 263); verhot TARKISTAMATTA | – | 224.248 | VS | – |
| Parvekekaiteiden, ikkunoiden ja ovien rauta- ja puupinta | PÄÄLLÄ | TalonOsaPinnat.cs, oletus kortin pinnat (Pariisi) | pinnat talonosat 0\|1, oletus 1 Pariisissa | 224.249 | VS | ainekirjasto |
| Liikkeiden sisätilat lasin takana: hyllyt, tiskit, oikea liiketyyppi | PÄÄLLÄ | piirretyt huonekuvat pinona (16 huonetta, 8 tyyppiä), painot kortista (SisatilaKirjasto.cs r. 1–8, 87; kaupungit.json r. 15) | sisatilat 0\|1\|2, oletus 2 Pariisissa | 224.259, liike 224.267 | VS, LAV | – |
| Näyteikkunoissa ja autoissa heijastuu taivas ja katu | PÄÄLLÄ | kuutio silmän korkeudelta, taivas ja talot, tahko kerrallaan (KatuHeijastus.cs r. 1–7, r. 72 kytkin = 1); 20261129-autot-ja-nayteikkunat-heijastavat-vs palautettu | heijastus 0\|1, oletus 1 | 224.265 (Kesken) | VS | – |
| Auton maalipinnan heijastus puhtaaksi läheltä | TYÖN ALLA | 20261129-auton-heijastus-lahelta-puhtaaksi-vs (KK merkitsi 3f43a3330 KORJATTAVAKSI) | – | – | VS | – |
| Kaupungin kattoväri jatkuu pohjan taloihin kauempana | PÄÄLLÄ | varjostimessa, lähiraja 1 500–3 000 m (KattoSavy.cs r. 23 Paalla = true, r. 32) | kattosavy paalle\|pois, oletus päällä | 224.226 | NS | – |
| Lähitalon katon kuvapinta, markiisien kangas | TEKEMÄTTÄ | PN4b osa 2 JATKO 25.11. (A-luvun9 r. 15); onko myöhemmin tehty: TARKISTAMATTA | – | – | VS | ainekirjasto |

## Nähtävyydet

| Asia | Tila | Miten tehty | Kytkin ja oletus | Versio | Tekijä | Kirjasto |
|---|---|---|---|---|---|---|
| Koodilla: Notre-Dame, Eiffel, Panthéon, Opéra, Louvre, Invalidit, Sainte-Chapelle, Sacré-Cœur, Grand Palais, Orsay, Montparnasse, Petit Palais, Riemukaari, Carrousel, kuumailmapallo | PÄÄLLÄ | Koodimallit.cs r. 15, 19 | koodimallit <alue>, oletus 1 | ennen 224.226 | KS, NR | nahtavyysmallit |
| Koodilla aina: Hôtel de Ville, Madeleine, Palais Bourbon, Tour Saint-Jacques, Saint-Eustache, Saint-Sulpice, Pompidou, Concorden aukio | PÄÄLLÄ | OhjelmaKohteet.cs r. 1399–1413 KaikkiKohteet ilman Tripo-korvausta | – | ennen 224.226 | KS | nahtavyysmallit |
| Kalkkikivi läheltä 14 kohteella (Opéra, Panthéon, Notre-Dame, Hôtel de Ville, Madeleine, Sulpice, Eustache, Bourbon, Petit ja Grand Palais, Sacré-Cœur, Saint-Jacques, Pont Neuf, Invalidit) | PÄÄLLÄ | kirjaston kivi (PN4, PN4c) | pinnat sillat, oletus 1 | 224.252–224.257 | KS, VS | ainekirjasto |
| Orsay, Louvre ja Sainte-Chapelle ilman kirjaston kiveä | TEKEMÄTTÄ | Orsay hinta yli rajan, Louvren pihat tyyppiseiniä, Sainte-Chapelle pois (PN4 osat 4–5 JATKO) | pinnat kivikoe 0\|1, oletus 0 (QA) | – | KS | nahtavyysmallit |
| Louvren Denonin pihajulkisivu kolmiulotteiseksi | TYÖN ALLA | 20261129-louvre-lahelta-nr (NR2) | – | – | NR | nahtavyysmallit |
| Louvren altaat: oikea vesi, väreily, taivaan heijastus ja suihkulähteet katutasolla | PÄÄLLÄ | yhteinen allasvesi koodimallin lapsena, silmä alle 40 m ja altaaseen alle 250 m (AltaanVesiKatutaso.cs r. 1–6) | altaat katuvesi on\|pois | 224.235, 224.239, 224.240 | KS | nahtavyysmallit |
| Riemukaari kirjaston osista: veistosryhmät, kohokuvat, friisi, holvin kasetit | PÄÄLLÄ | OhjelmaKohdePariisiEtoile.cs, koodina aina (Koodimallit.cs r. 19) | – | 224.245 | NR | nahtavyysmallit |
| Notre-Damen julkisivu: ruusuikkuna, kuninkaiden galleria, kolme portaalia | PÄÄLLÄ | OhjelmaKohdePariisiNotreDame.cs | – | 224.238 | KS | nahtavyysmallit |
| Notre-Damen lasimaalaukset | PÄÄLLÄ | OhjelmaKohde.shader LasimaalausPinta, globaali _vsLasimaalausPois 0 (Komennot.cs r. 1450); illan hehku TARKISTAMATTA (pelaajalla ei iltaa) | lasimaalaus 0\|1, oletus 1 | 224.239 | VS | aineet |
| Panthéonin ja Invalidien kupolit, portiikit ja katot | PÄÄLLÄ | OhjelmaKohdePariisiPantheon.cs, OhjelmaKohdePariisiInvalides.cs | – | 224.238, 224.239 | KS | nahtavyysmallit |
| Madeleinen ja Hôtel de Villen portaat, kivijalka ja aukio | PÄÄLLÄ | OhjelmaKohdeRakennukset.cs | – | 224.238 | KS | nahtavyysmallit |
| Kadonneet palatsit (Tuileries, Palais d'Orsay, Palais de l'Industrie) | PÄÄLLÄ | haamut suoraan datasta Resources/Kadonneet/pariisi.json, näkyvyys datan kentästä (Koodimallit.cs r. 20–23) | – | ennen 224.226 | KS | kadonnut-ihme |
| Ohut sepiaviiva nähtävyyksien ympärillä kaikilta etäisyyksiltä | PÄÄLLÄ | OhjelmaKohde.shader, globaali _KynaPois 0 (Komennot.cs r. 1462) | kyna 0\|1, oletus 1 | ennen 224.226 | VS | nahtavyysmallit |
| Musteääriviiva nähtävyyksille kaukaa | PÄÄLLÄ | Nahtavyysalue.cs r. 2813 (_AariviivaPois 0) | aariviiva 0\|1, oletus 1 | ennen 224.226 | VS | nahtavyysmallit |
| Musteviiva 1:1-koodimalleille | KYTKIN | globaali _KoodiViiva 0 (Komennot.cs r. 1432) | koodiviiva 0\|1, oletus 0 | – | VS | nahtavyysmallit |
| Kullan ja lasin auringon välke, joka sytyttää hehkun | PÄÄLLÄ | OhjelmaKohde.shader yli 1,0:n, vain filmin ollessa päällä (KuvaSaadotRivitVS.cs r. 34–40; koodin oletus 0) | kuva-oletukset.json kartta.kirkkaat 1 | 224.250 | VS | aineet |

## Sillat, rannat ja vesi

| Asia | Tila | Miten tehty | Kytkin ja oletus | Versio | Tekijä | Kirjasto |
|---|---|---|---|---|---|---|
| Keskustan käsin mitatut sillat: Royal, Saint-Louis, Sully, Notre-Dame, Tournelle, Louis-Philippe, Marie, Saint-Michel, au Change, au Double, Arcole, Archevêché, Concorde, Arts, Senghor, Carrousel | PÄÄLLÄ | kortti + KasinSillat (OhjelmaKohdeSillat.cs r. 153–200) | – | ennen 224.226 | KS | sillat |
| Muut Pariisin sillat datasta (Alma, Austerlitz, Iéna, Mirabeau, Bercy ym., 44 riviä) | PÄÄLLÄ | GeneroidutSillat.cs, Resources/sillat/pariisi.json; käsin tehty voittaa samalla kohdalla (r. 4) | – | ennen 224.226 | KS | sillat |
| Pont Neuf ja Pont Alexandre III omina malleina | PÄÄLLÄ | OhjelmaKohteet.cs r. 1400–1402 | – | ennen 224.226 | KS | sillat, nahtavyysmallit |
| Silta liittyy tiehen, kansi nousee pehmeänä kaarena | PÄÄLLÄ | TARKISTAMATTA (versiorivit) | – | 224.226, 224.230 | KS | sillat |
| Pont Royal: korikaaret, reunalista, rengaskivet, pilarien hatut, kaiteen kivet, medaljonki, tulva-asteikot ja renkaat | PÄÄLLÄ | PS2–PS4 rakentajan osat ja arkit; segmenttikaari puuttuu (OhjelmaKohdeSillat.cs r. 86) | – | 224.259, 224.262, 224.266 | KS, LAV, NR | sillat |
| Holvin kiviladonta ja kosteusvyö todellisesta vedestä | PÄÄLLÄ | PS3 O4 (11435650d7 junassa); kivirivit eivät erotu noin 50 m:stä (PS3 M3 EI) | – | TARKISTAMATTA | LAV | sillat |
| Siltojen ja rantamuurin kalkkikivi ja raudan pinta | PÄÄLLÄ | SiltaPinnat.cs kortin pinnat-oletuksella (7941f7842) | pinnat sillat 0\|1, oletus 1 Pariisissa | TARKISTAMATTA | VS | ainekirjasto, sillat |
| Kivisiltojen kaiteet ja lyhdyt läheltä | PÄÄLLÄ | TARKISTAMATTA (versiorivi) | – | 224.240 | KS | sillat |
| Siltojen omat lyhdyt illalla (Pont Neuf, Pont Alexandre III): lasi hohtaa, läikkä kannessa | KYTKIN | LY2 697dab08b junassa; syttyy vain QA:n illalla | talot ilta, oletus 0 | 697dab08b | VS | sillat |
| Siltojen erät 2–6: kiilat, syvennykset, patsasjalustat, rautakaaren täyte, maalin väri, Pont Neuf ja Alexandre III kirjaston osiin | TEKEMÄTTÄ | jakamatta; lukitun listan raja kysytään omistajalta Royalin kuvan jälkeen (A-luvun9 r. 60–64) | – | – | KS, LAV | sillat |
| Sillan ja rantamuurin käytön jäljet: ruoste saumoissa, valumat listan alta | TYÖN ALLA | 20261129-kaytetyt-pinnat-lahelta-vs; nyt kosteusraja ja kalkkiraita (OhjelmaKohde.shader r. 975–982) | – | – | VS | sillat |
| Seine virtaa kadun alapuolella kivimuurien välissä | PÄÄLLÄ | joki alas: maa laskee uomaan (JokiAlas.hlsl), oletus 1 kun kaupungin kortissa rannat.joki_alas (JokiAlas.cs r. 1–5 ja 228–240) | joki alas 0\|1, oletus 1 | 224.258 | KS, NS | rannat |
| Rantamuuri ja alalaituri | PÄÄLLÄ | yhteinen rakentaja RantaMuuri striimikartan vesikentästä, mitat arkista ranta-muuri-kivi-pysty (JokiAlasMuuri.cs r. 1–3) | joki alas | 224.258 | KS, LAV | rannat |
| Rintamuuri ylärannalla, aukot rantaportaille | PÄÄLLÄ | JokiAlasRintamuuri.cs r. 1–3 (RantaRintamuuri, arkki ranta-rintamuuri-kivi) | joki alas | 224.261 | KS | rannat |
| Rantaportaat kadulta laiturille | PÄÄLLÄ | OhjelmaKohdeRantaPortaat.cs | joki alas | 224.258, 224.260 | KS | rannat |
| Alalaiturien kiveys, reunakivirivi, kivipollarit ja kiinnitysrenkaat | PÄÄLLÄ | JokiAlasLaituri.cs r. 1–3 (RantaLaituri, arkit ranta-reunakivi, -kiinnitysrengas, -pollari-kivi) | joki alas | 224.263, renkaat 224.267 | KS, LAV | rannat |
| Puurivi alalaiturilla muurin edessä | PÄÄLLÄ | KartanElama.Puut.cs r. 661 RANTAPUUT joki alas -tilassa | joki alas | 224.264 | KS | rannat |
| Laiturin hiekkakaista | PÄÄLLÄ | TARKISTAMATTA (versiorivi) | joki alas | 224.260 | KS | rannat |
| Seinen vesi: pehmeä väreily ja auringonvälke | PÄÄLLÄ | StriimiVesi, aurinko kameran katseesta (StriimiVesiKerros.shader r. 110–115) | – | 224.226 | KS | rannat |
| Vesi jatkuu siltojen kaarien alta | PÄÄLLÄ | TARKISTAMATTA (versiorivi) | – | 224.245 | KS | sillat |
| Kivinen rantareuna saumoineen ja musteviivoineen kaikilla vesillä | PÄÄLLÄ | maan varjostin EmaRanta (ElavaMaa.cs r. 79 Ranta = true) | valo maa ranta 0\|1\|2, oletus 2 | ennen 224.226 | VS | maa, rannat |
| Vastarannan muurin kylki maalattuna kauempaa | PÄÄLLÄ | veden pikseli kivimuurin kyljeksi (ElavaMaa.cs r. 89 RantaMuuri = true) | valo maa ranta 2 | 224.229 | VS | maa |
