# PELISSÄ NYT · mitä pelaaja näkee ja millä tavalla se on tehty (yksi rivi per asia, uusi tila korvaa vanhan; ovi: node tools/kirjaa.mjs pelissa <tiedosto>) [P-261129-24]

## Valo ja varjot

| Asia | Tila | Miten tehty | Kytkin ja oletus | Versio | Tekijä | Kirjasto |
|---|---|---|---|---|---|---|
| Talojen varjot kadulla kävellessä | PÄÄLLÄ | oma syvyyskartta auringosta kävelijän ympäriltä: tasot 1–2 100 m, häive 30–38 m; tasot 3–4 200 m, häive 68–76 m (KatuVarjoSaanto.cs r. 148) | valo katuvarjo kartta, oletus 1 | c04b15bdea | VS | kaupungin-valo |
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
| Illan valo: ikkunat palavat | KYTKIN | pelaajalle ei iltaa; vain kortin kaukoikkunat-kaupungit eli Pariisi (IkkunaIlta.cs) | kehittäjän säädin ilta.osuus tai talot ilta, oletus 0 (lähtöarvo 0,23) | koodi 224.248 | VS | – |
| Katulyhtyjen valo illalla: lasi hohtaa, läikkä maassa | KYTKIN | LY1: kalusteina piirretyt lyhdyt syttyvät illan mukana; Pont Neufin omat lyhdyt LY2:ssa | kehittäjän säädin ilta.osuus tai talot ilta, oletus 0 | 2b6467806, säädin 1fca87b5b0 | VS | kalusteet |
| Unityn oma aurinkovarjo (päävalon varjokartta) | KYTKIN | URP:n varjot pois, auto = vain kun maamerkki ruudulla (LampoSaadot.cs r. 17 ja 37–43); kadun varjo tulee omasta kartasta | varjot pois\|auto\|paalle, oletus pois | – | VS | – |
| Illan valo: himmeä viileä valo, varjot häipyvät | KYTKIN | ei pelaajalle | kehittäjän säädin ilta.osuus tai talot ilta, oletus 0 | 8ee470e525 | VS | kaupungin-valo |
| Talojen ja kalusteiden varjot kadulla | PÄÄLLÄ | syvyyskartta auringosta 100 m (tasot 3–4 200 m) kävelijän ympäriltä; heittäjät talot ja katukalusteet ≤ 46 m (KatuVarjoKartta.cs) | valo katuvarjo kartta, kalusteet-0\|1, oletus 1 | c04b15bdea | VS | kaupungin-valo |
| Talojen varjon reuna kadulla sileänä viivana | PÄÄLLÄ | rajan paikka etäisyyskartasta tekseliä tarkemmin, nurkat terävinä, kaikki kaupungit ja lukijat (KatuVarjo.hlsl r. 138, KatuVarjoSiluetti.shader) | valo katuvarjo kartta reuna-0\|reuna-1, oletus 1 | 6749465dbf | VS | kaupungin-valo |
| Valo ja varjo kävellessä kuin valokuvassa | PÄÄLLÄ | valokuvan päivä referenssitaulun luvuin (taivas/julkisivu 0,465), sävykäyrä KarttaFilmissä (varvas 0,002); alle 1 km | kuva kavely.valokuva 0\|1 oletus 1 | e941541e1f | VS | kaupungin-valo |
| Macin kävely: pehmeät varjot (myös autot, ihmiset, puut), nurkkavarjo, Seinen peilikuva | PÄÄLLÄ | taso 4 vain Macin kävelyssä: 4 kaskadia, GTAO, SSR, peili (TasoNeljaKuva.cs, SeinePeili.cs) | – | e01877182e | NS | laatutasot |
| Uuden iPadin ja perus-Macin kävely: syvät nurkat, kiveyksen syvyys, Seinen peili rantaan | PÄÄLLÄ | taso 3: GTAO, SSR, parallaksi, peili 0,35 lähivedessä ja rantamuurissa (TasoNeljaKuva, ElavaMaa, SeinePeili) | laatutaso tehokas 2\|3\|4\|auto | 7911cb1d21 | NS | laatutasot |
| Kävelyalueilla taivaan valo koko korttelissa: kapeat kadut ja sisäpihat tummempia | PÄÄLLÄ | Macilla laskettu horisonttikartta 1 m, kärjessä, häive 50 m; alueet 3 ja 1 (AlueValo.cs, KatuTaivas.hlsl r. 94) | valo aluevalo 0\|1, oletus 1 | 676e2a2ed3 | VS | kaupungin-valo |
| Lähitalojen osien oma varjo: syvennysten ja parvekkeiden nurkat tummempia | PÄÄLLÄ | kerran laskettu kärjen väriin kokoajassa, kaikki kaupungit (OsanOmaVarjo.cs, LahiTaloKokoaja.cs r. 300) | valo osavarjo 0\|1, oletus 1 | 676e2a2ed3 | VS | kaupungin-valo |
| Uuden iPadin ja Macin kävely: talot ja nähtävyydet heijastuvat laseissa ja autoissa | PÄÄLLÄ | tasot 3–4: normaalikuvaan (TaloSyvyys.cs), SSR (raja 0,8: terävä), kiilto lasille (vähintään 0,35), autoille, pihan kivelle | laatutaso tehokas 2\|3\|4\|auto | 54eedac665 | NS | laatutasot |
| Kävelyalueilla taivaan valo koko korttelissa: kapeat kadut ja sisäpihat tummempia, myös mäessä | PÄÄLLÄ | Macilla laskettu 1 m kartta 27 kävelyalueelle, maa talojen juurista, häive 50 m (AlueValo.cs, KatuTaivas.hlsl r. 97) | valo aluevalo 0\|1, oletus 1 | 9af11a41d2 | VS | kaupungin-valo |
| Uuden iPadin ja Macin kävely: talot heijastuvat laseissa ja autoissa, pehmeä ympäristövarjo | PÄÄLLÄ | tasot 3–4: SSR (TasoNeljaKuva), GTAO-koonti muille kuin maalle (GtaoKoonti.cs) | laatutaso tehokas 2\|3\|4\|auto | 6a7cadd61 | NS | laatutasot |
| Latvusten valoläikät kadulla puiden alla | PÄÄLLÄ | maassa, rungoissa, kalusteissa, ihmisissä ja seinissä, lehvästön läpivalo: latvuskartta ja katuvarjo (KatuVarjo.hlsl, Puukone.shader) | katuvarjo latvus 0\|1\|auto, oletus auto (tasot 2–4) | dfb32930a7 | VS | kaupungin-valo |

## Taivas, utu ja kuva

| Asia | Tila | Miten tehty | Kytkin ja oletus | Versio | Tekijä | Kirjasto |
|---|---|---|---|---|---|---|
| Taivas kaupungissa: vuorokaudenaika ja aurinko oikeasta kellosta | PÄÄLLÄ | kohteen paikallinen aurinkoaika UtcNow:sta, kupoli ja kameran tausta (KaupunkiKuva.cs r. 553–558 ja 653) | – | TARKISTAMATTA | VS | taivas |
| Kallistetun kartan taivas ja utu, yläreuna häipyy taivaaseen | PÄÄLLÄ | maalattu 360° taivas pilvikupuna usvan yllä (Karttataivas.cs, KIRJASTOT taivas-rivi) | taivas kartta pois\|utu\|vaalea\|sini, oletus TARKISTAMATTA | 224.226, 224.230 | VS | taivas |
| Utu kävellessä: kaukaiset talot sumenevat etäisyyden mukaan | PÄÄLLÄ | yksi lineaarinen sumu, jonka noin 33 varjostinta lukevat; utun ajaksi kaukotaso 200 km, jotta talot ja puut sumenevat (PalloKierto.KaukorajaEnintaan) | – | ecd09f1526 | VS | taivas |
| Ilmaperspektiivi: kaukainen katu vaalenee ja lämpenee kohti aurinkoa | PÄÄLLÄ | utun väri katseen ja auringon suunnasta, katu 15–4200 m, lento alle 300 m 300–14000 m (IlmaUtu Horisonttiusva.cs, Aurinko.cs UtuRuutu) | kuva utu 0\|1, oletus 1 | ecd09f1526 | VS | taivas |
| Horisonttiusva kallistetulla kartalla ja viisto usva matalissa kulmissa | PÄÄLLÄ | Aurinko.cs r. 87 UsvaSallittu = true; Matalakulma.cs r. 143–144 ja 172 (kauko 1 500–16 000 m, ViistoPaalla = true) | usva pois\|paalle, viistousva 0\|1, usvakauas; oletus päällä | ennen 224.226 | VS | – |
| Kartan filmi: vinjetti, sävy, terävöinti ja rae | PÄÄLLÄ | yksi materiaalipassi ennen jälkikäsittelyä kartan kameroille, rae vaihtuu vain kameran liikkuessa (KarttaFilmi.cs r. 12–28, 181–182) | karttafilmi 0\|1, oletus 1 | ennen 224.226 | VS | – |
| Sävytys ja hillitty bloom kaupunkinäkymässä | PÄÄLLÄ | URP-volyymi Neutral-tonemappaus ja hillitty bloom kaupunkinäkymän ajan (KaupunkiKuva.cs r. 10–11); kävelyssä TARKISTAMATTA | Documents/kaupunki-kuva-pois.txt (A/B) | ennen 224.226 | VS | – |
| Hehku ja halaatio kävellessä ja kartalla | PÄÄLLÄ | KarttaFilmin passiin hehku 0,15 ja punainen halaatio 0,2 (KuvaSaadotRivitVS.cs r. 49–66; koodin oletus 0) | kuva-oletukset.json kavely.hehku.voima 0.15, kavely.halaatio.voima 0.2, samat kartta.* | 224.250 | VS | – |
| HDR-kuva | PÄÄLLÄ | URP-assettien SupportsHDR 1, kameran HDR (LampoSaadot.cs r. 36 HdrOletus = true) | hdr pois\|paalle\|oletus, oletus päällä | ennen 224.226 | VS | – |
| Reunanpehmennys laitteittain | PÄÄLLÄ | MSAA 4 Ultra-tasolla (iPad), 1 Mobile- ja PC-tasolla, Ultralla kuumana ja lentäen 1 (Ultra_RPAsset.asset, Ruudunpaivitys.cs r. 565); TAA vain seikkailussa (Laatutaso.cs r. 20–25) | PlayerPrefs laatutaso | ennen 224.226 | NS | – |
| Kuvan tarkkuus laitteittain | PÄÄLLÄ | piirtoskaala Mobile 0,8, PC ja Ultra 1 (Settings/*_RPAsset.asset m_RenderScale), lämpö pienentää (Ruudunpaivitys.cs r. 560–585); taso valitaan käynnistyksessä laitemallista (Laatutaso.cs Valitse) | PlayerPrefs laatutaso, oletus auto | ennen 224.226 | NS | – |
| Kadulla kuva tarkentuu täyteen laatuun, kun kamera pysähtyy | PÄÄLLÄ | TARKISTAMATTA (versiorivi 224.252; tiedostoa ei haettu) | TARKISTAMATTA | 224.252 | TARKISTAMATTA | – |
| Kävelyn kuva teräväksi ja sulavammaksi (STP-skaalain ja ajallinen reunanpehmennys MSAA 4:n tilalle) | PÄÄLLÄ | KavelyKuva.cs; kadun pinnat syvyydessä ja liikkeessä; pistesuoto; sama kuva myös kuumana (ei kriittisenä) | pohjakoe kavelykuva 0\|1, oletus 1 (0,55) | 36eb8bd42f | NS | kavelyn-kuva |
| Lentokoneen lennon kuvasävy | PÄÄLLÄ | URP-volyymi Filmipino: hehku 0,3, kontrasti +8, saturaatio −6, lämpö +7, vinjetti 0,24, rae 0,22 (KuvaSaadotRivitVS.cs r. 69–79) | kehittäjän Kuvan efektit -paneeli (lento.*) | ennen 224.226 | VS | – |
| Iltataivas ja purppura kajo | KYTKIN | ei pelaajalle | kehittäjän säädin ilta.osuus tai talot ilta, oletus 0 | 8ee470e525 | VS | taivas |
| Sävykoe: luonnollisemmat maan, veden, puiden ja nähtävyyksien värit ja kevyt filmi | KYTKIN | yksi teho albedoon ja filmiin, 0 = ennallaan (SavyRealismi.hlsl) | savy realismi 0..1 tai kortin savyRealismi, oletus 0 | 69ceb04bbe | NS | savy-realismi |
| Hehku ja halaatio kartalla, kävellen pois | PÄÄLLÄ | KarttaFilmin passiin hehku 0,15 ja halaatio 0,2 vain kartalla; kävellen 0 (kortti valo-ja-materiaalit 5) | kuva-oletukset.json kartta.* 0.15/0.2, kavely.* 0 | 73072080af | VS | – |
| Kuvan laatu laitetasoittain ja valinta Kuvan laatu | PÄÄLLÄ | 4 tasoa yhdestä taulusta Kartta/Resources/laatutasot.json (LaatuTaulu.cs); Mac kävely 1,0 TAA | päävalikko Kuvan laatu, oletus Automaattinen | 17db8afa3 | NS | laatutasot |

## Maa ja kadun pinta

| Asia | Tila | Miten tehty | Kytkin ja oletus | Versio | Tekijä | Kirjasto |
|---|---|---|---|---|---|---|
| Maa läheltä lajeittain: asfaltti, reunakivi, kiveys, laatta, nurmi, hiekka, vesi | PÄÄLLÄ | maan varjostin ElavaMaa.hlsl lajipalasta maailman metreissä (ElavaMaa.cs r. 292 Sallittu = true, Kivetty = true) | valo maa 0\|1, oletus 1 | ennen 224.226 | NS, VS | maa |
| Kävelyn maa: viivat, suojatiet ja reunakivet kadun päähän asti | PÄÄLLÄ | kävelytila silmä alle 10 m, lähiraja 120–200 m (ElavaMaa.cs r. 43 Kavely = true; Komennot.cs r. 73) | maa kavely 0\|1, oletus 1 | 224.260 | NS | maa |
| Kadun kuvatut pinnat: asfaltin rae, nupukivet, laatat ja reunakivi | PÄÄLLÄ | kirjaston kuvapinnat maahan, oletus kortin "pinnat" mukaan eli vain Pariisi (PintaSaanto.cs r. 36, kaupungit.json r. 14) | pinnat maa 0\|1, oletus 1 Pariisissa | 224.249 | VS | maa, ainekirjasto |
| Kadun kuluma: ajourat ja kourun lika | PÄÄLLÄ | samassa maan pinnassa (ElavaMaa.hlsl r. 1322–1331, käytetyt pinnat LAHTOTILA.md) | pinnat maa | 224.249 | VS | maa |
| Lika maassa seinän juuressa | TEKEMÄTTÄ | jonossa NS:lle tien pinnan jälkeen (pienet-viat.md MYÖHEMMIN, P-261129-21) | – | – | NS | maa |
| Bussi- ja pyöräkaistat, nuolet, BUS- ja pysäköintimerkit, pysäkin siksak | PÄÄLLÄ | maan varjostimessa katunauhoista, vain kävellen, ikkuna 380 m, häive 90–120 m (KartanElama.Maamerkinnat.cs r. 1–12, 26) | maa merkinnat 0\|1, oletus 1 | 224.262 | NS | katunauhat, maa |
| Kaivonkannet, puiden ritilät ja varoituslaatat | PÄÄLLÄ | maamerkintöjen varjostin (KartanElama.Maamerkinnat.cs r. 2), kansi k3: sauma ja nostoreiät (MaamerkkiAtlas.cs) | maa merkinnat kannet 0\|1, laatat 0\|1, oletus 1 | fb49762f21 | NS, LAV | maa |
| Suojatiet ja kaistaviivat | PÄÄLLÄ | suojatien raidat KartanElama.Suojatiet (KartanElama.Maamerkinnat.cs r. 12); kaistaviivan piirtäjä TARKISTAMATTA | TARKISTAMATTA | 224.251, katko 224.264 | NS | katunauhat |
| Kadulle laskeutuessa katu valmis heti ilman keltaista tai harmaata välivaihetta | PÄÄLLÄ | TARKISTAMATTA (versiorivit) | TARKISTAMATTA | 224.251, 224.254 | NS | maa |
| Maa ja autojen renkaat tarkalla paikalla myös mäessä | PÄÄLLÄ | kaavan maa piirretyn maan tasolle ja maalaattojen tarkkuus (5e089850f, 6303b6790 junassa); tapa TARKISTAMATTA | – | 224.266 | NS | maan-korkeus |
| Nähtävyyden maa tasainen jalanjäljen alla | PÄÄLLÄ | tasot kohteen tiedoista, sama kaava kartalla ja CPU:lla (KohdeTasa.hlsl; Komennot.cs r. 1491 kommentti: keino 2 oletus) | ohjelmakohteet pohja nyt\|kartta\|tasoitus | TARKISTAMATTA | NS | maan-tasoitus |
| Tien ja aukion pinta vaihtuu vain rajaa pitkin, pyörätielle oma pinta | TYÖN ALLA | 20261129-tien-pinta-vaihtuu-vain-rajaa-pitkin-ns (nyt aukion kiveys 4,5 m:n etäisyydestä ajoradasta, TEHTAVA.md) | – | – | NS | maa |
| Maa läheltä lajeittain: asfaltti, reunakivi, kiveys, laatta, nurmi, hiekka, vesi; rajat suoria tai kaaria | PÄÄLLÄ | ElavaMaa.hlsl EmaRaja lajipalan etäisyyskentästä (ElavaLaji.cs laji25) | valo maa 0\|1, oletus 1 | 435eac53b4 | NS, VS, KS | maa |
| Katu reunakivestä reunakiveen asfalttia pyöräkaistoineen, puiston käytävät vaaleaa soraa | PÄÄLLÄ | lajipala laji26: katutila OSM-leveyksistä (ElavaLaji R, PY), sora EmaSora, asfaltti EmaAsfaltti 1:2,5 julkisivusta (avain -a3) | valo maa 0\|1, oletus 1 | 8d6079adc9 | KS | maa |
| Kadun pienet merkit: asfaltin paikkaukset ja saumat, suorakaidekannet, palopostikannet ja metron tuuletusritilät | PÄÄLLÄ | maan varjostin, sääntökortti maan-pienet-merkit.json + OSM-data maakannet-pariisi.json (Maamerkinnat.PienetSaannot) | maa merkinnat paikat 0 | 450a21268 | KS | maa |

## Talot ja julkisivut

| Asia | Tila | Miten tehty | Kytkin ja oletus | Versio | Tekijä | Kirjasto |
|---|---|---|---|---|---|---|
| Pariisin talotyypit kaukaa: Haussmannin kivitalo 50 %, vanha rapattu 20 %, tiili 12 %, uudempi 10 %, julkinen kivitalo 8 % | PÄÄLLÄ | talopalat TaloKerros-varjostimella, tyyppi tunnisteesta osuuksien mukaan (kaupungit.json r. 15–25 talotyypit) | – | ennen 224.226 | KS | talojen-tyyliperheet |
| Seinien ja kattojen kuvatut pinnat: kalkkikivilohkot saumoineen, rappaus, tiili | PÄÄLLÄ | ainekirjaston yksi ASTC-pino (StreamingAssets/aineet), kerros = aine | – (kortin pinnat) | 224.239, lohkot 224.240, rappaus 224.258 | VS, NS | ainekirjasto |
| Kaukotalon kuluma: noki, valumat ja kosteusraja | PÄÄLLÄ | Aine.hlsl AineKulumaV r. 84, voimat r. 106–107, TaloKerros.shader r. 443 (käytetyt pinnat LAHTOTILA.md) | – | TARKISTAMATTA | VS | ainekirjasto |
| Lähitalon käytön jäljet: valumat ikkunalautojen alla, roiskeraja sokkelissa, ruoste kaiteissa ja ovissa | PÄÄLLÄ | Aine.hlsl AineSeinaJaljet, OhjelmaKohde.shader LahiKivi/LahiOsa, TaloKerros LahiSeinaJaljet | pinnat kuluma 0\|1\|loki, oletus 1 | 466691c820 | VS | ainekirjasto |
| Katot: mansardi 75 %, aumakatto 24 %, tasakatto 1 %, sinkki, räystäs 0,55 m; myös ympäristön taloissa | PÄÄLLÄ | perhekortti tyyliperheet/pariisi.json (katto.muodot, materiaali sinkki) | – | ennen 224.226 (ympäristö 224.226) | KS | talojen-tyyliperheet |
| Sileä pystysaumainen sinkkikatto | PÄÄLLÄ | sinkin kuvalähde a = ambientCG Metal036 (Komennot.cs r. 1361 kommentti) | pinnat sinkki a\|b, oletus a | 224.258 | VS | ainekirjasto |
| Katon jako taloittain: alarinne ± 12 %, palomuuri 0,45 m | PÄÄLLÄ | TaloKerros-varjostin; ylärinteen ja tasakaton Voronoi-jako pois (Komennot.cs r. 1408–1419 kommentit) | talot kattojako 0\|1, oletus 1; talot kattoxz, oletus 0 | TARKISTAMATTA | VS | talojen-tyyliperheet |
| Piippurivit palomuureilla | PÄÄLLÄ | lähitalossa LahiTaloKokoaja.Piiput (LahiTalo.cs r. 5); kaukotalossa kortin piippu.paikka naapuriseina | – | 224.247 | KS | talojen-tyyliperheet |
| Julkisivun rytmi: ikkunat ja parvekkeet vaihtelevat kerroksittain ja taloittain | PÄÄLLÄ | kortin rytmi true (kaupungit.json r. 14), globaali _vsRytmiPois 0 | talot rytmi 0\|1, oletus kortti (Pariisi 1) | 224.239 (Kesken-rivi) | VS | talojen-tyyliperheet |
| Ikkunoiden syvyys: pielet, laudat ja kivilista heittävät varjon | PÄÄLLÄ | maalattu parallaksi ja suunnattu varjo (Julkisivu.hlsl r. 401–448), vain kortin syvyys-kaupungit eli Pariisi | talot syvyys 0\|1\|2, oletus 2 | 224.238 | VS | – |
| Ikkunaluukut: osa kiinni, rimat ja saumat, seudun värit | PÄÄLLÄ | TaloKerros.shader r. 824 LuukkuAuki 0,55, kiinni-arpa kanava 2 | – | 224.231, 224.233, 224.236 | VS | luukut |
| Lähitalot 3D:nä 60 m:n säteellä: julkisivu, katto ja piiput seuraavat kävelijää | PÄÄLLÄ | LahiTalo.cs r. 31–42 käynnistää seurannan, kortin "liikkeet"-kaupungit; katutaso LahiLiikkeet 45 m (LahiLiikkeet.cs r. 2, 45) | liikkeet talo 0\|seuraa, oletus päällä | 224.247 | KR, KS | lahikeha |
| Koekorttelin 3D-koristeet: sokkeli, konsolit, otsalistat, pilasterit, veistetyt päät, kartussit | PÄÄLLÄ | Bd Saint-Germainin koealue, koetaso 3; hampaat otsalistan edessä (LahiTaloKoristeet.cs r. 372) | liikkeet koe kevyt 0\|1, oletus 1 | 224.249; a4fe49b838 | KR, NR | talojen-tyyliperheet |
| Lähitalon ikkunat ja ovet: karmit, puitteet, ikkunalauta, kaksilehtiset ovet | PÄÄLLÄ | OhjelmaKohde-verkko; lasi ja karmi OhjelmaKohde.shader JsLasiJaKarmi, _vsIkkunaLasiPois 0 (Komennot.cs r. 1456) | ikkunalasi 0\|1, oletus 1 | 224.243, ovet 224.245 | VS, KR | talojen-tyyliperheet |
| Lähi-ikkunoissa heijastuu taivas, osassa verho | PÄÄLLÄ | Fresnel-heijastus lasin pintalajilla 7 (LahiTalo.cs r. 805, LahiTaloKokoaja.cs r. 263); verhot TARKISTAMATTA | – | 224.248 | VS | – |
| Parvekekaiteiden, ikkunoiden ja ovien rauta- ja puupinta | PÄÄLLÄ | TalonOsaPinnat.cs, oletus kortin pinnat (Pariisi) | pinnat talonosat 0\|1, oletus 1 Pariisissa | 224.249 | VS | ainekirjasto |
| Liikkeiden sisätilat lasin takana: hyllyt, tiskit, oikea liiketyyppi | PÄÄLLÄ | piirretyt huonekuvat pinona (16 huonetta, 8 tyyppiä; kirjaselät), painot kortista (SisatilaKirjasto.cs r. 1–8, 87; kaupungit.json r. 15) | sisatilat 0\|1\|2, oletus 2 Pariisissa | 224.259, aaf2ed251 | VS, LAV, KS | – |
| Näyteikkunoissa ja autoissa heijastuu taivas ja katu | PÄÄLLÄ | kuutio kävelijän paikasta, tahko laitetaulusta (128–512); lasi, ikkunat ja autot lukevat sen (OhjelmaKohde.shader r. 1492, TaloKerros.shader r. 1292) | heijastus 0\|1, oletus 1 | f290a6bf9e | VS | katuheijastus |
| Auton maalipinnan heijastus puhtaaksi läheltä | TYÖN ALLA | 20261129-auton-heijastus-lahelta-puhtaaksi-vs (KK merkitsi 3f43a3330 KORJATTAVAKSI) | – | – | VS | – |
| Kaupungin kattoväri jatkuu pohjan taloihin kauempana | PÄÄLLÄ | varjostimessa, lähiraja 1 500–3 000 m (KattoSavy.cs r. 23 Paalla = true, r. 32) | kattosavy paalle\|pois, oletus päällä | 224.226 | NS | – |
| Lähitalon katon kuvapinta, markiisien kangas | TEKEMÄTTÄ | PN4b osa 2 JATKO 25.11. (A-luvun9 r. 15); onko myöhemmin tehty: TARKISTAMATTA | – | – | VS | ainekirjasto |
| Ikkunat: osa luukuista kiinni, osa ikkunoista auki, läheltä verho tai huone | PÄÄLLÄ | sama arpa lähellä ja kaukana, osuudet perhekortista; myös laatikkotalot (MT04); huone ja verho arvasta | asuntoikkunat 2 | ce1ed3a5fa | VS | luukut |
| Holvikäytävä katutasossa: kaaret, pilarit, tumma käytävä ja lyhdyt läheltä ja kaukaa | PÄÄLLÄ | seinät datasta (Resources/arkadit, OSM-relaatiot mukana); LahiArkadiSaanto.cs, kauko LahiArkadi.cs | liikkeet arkadi 0\|1, oletus 1 | 2b6e467e9a | LAV | talojen-tyyliperheet |
| Lähitalon katon kuvapinta | PÄÄLLÄ | lähitalon katto-osat (saumat, kattoikkunan katto, kouru) kirjaston kattokuvalla samalla aineella ja voimalla kuin kaukotalon katto; rinne leivotun talon (OhjelmaKohde.shader LahiKatto) | pinnat talonosat 0/1/loki, oletus 1 | 778287885a | VS | ainekirjasto |
| Markiisien kangas | TEKEMÄTTÄ | kirjastossa ei kangaskerrosta; uusi aine vaatii lähteen | – | – | VS | ainekirjasto |
| Talo alkaa pylväikön, porttikäytävän ja holvikäytävän yläpuolelta | PÄÄLLÄ | talopalat leikataan datan kaistoista (katetut_kaistat.py); holvikäytävä talon alapintaan; merkin malli pois listalla | – | 9da4cb338d | KS | talojen-tyyliperheet |
| Koekorttelin kivisaumat, katutason urat ja sinkkikaton poikkisaumat kolmiulotteisina | PÄÄLLÄ | koetaso 4: LahiTaloSaumat.cs osat/talo-kivi-harkko.json-arkista, maalattu sauma pois maskin bitillä 4 | pariisi.json lahitalo.koetaso 4 | 750a56ca82 | LAV | talojen-tyyliperheet |
| Liput ja markiisit tuulessa | PÄÄLLÄ | lähimarkiisin helma ja lähiseinälipun kangas (alle 14 m) kaupungin tuulessa, tankoliput samasta tuulesta; KaupunginTuuli.cs, Tuuli.cs | ui kartanelama tuuli 1\|0\|tila, oletus 1 | 5c60a8f88 | NUI | puukone |
| Pintojen suuret sävy- ja kiiltolaikut | PÄÄLLÄ | Aine.hlsl AineVaihtelu, AineVaihtelu.cs, AineVaihteluSaanto.cs | pinnat vaihtelu 0\|1\|loki, oletus 1 | 2473b7170f | VS | ainekirjasto |
| Kattoantennit piippujen kyljessä | PÄÄLLÄ | katuosa-kattoantenni.json, LahiTaloKatto.Antenni, 35 % lähitalojen piipuista | ui kartanelama kalusteet pariisi-osat 0\|1, oletus 1 | 81f28e742 | LAV | kalusteet |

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
| Louvren pihan kolme sivua ja Rivolin puoli kolmiulotteisina: arkadit, syvät ikkunat frontonein, kaiteet | PÄÄLLÄ | samat julkisivuosat sivulohkon mitoin; OhjelmaKohdePariisiLouvre.cs r. 352–363 | – | 0522d43420 | NR | nahtavyysmallit |
| Orsay, Louvre ja Sainte-Chapelle kirjaston kivellä, liuske- ja sinkkikatot, pölyinen lasi | PÄÄLLÄ | kohdetunniste pintalajissa; KirjastoPinnat OhjelmaKohdePariisiOpera.cs r. 184, OhjelmaKohde.shader KohdeKivi, KohdePinta | pinnat sillat, oletus 1 | 5d27a0a6f8 | NR | nahtavyysmallit |
| Louvren ulkokehä kadulta: Flore, Grande Galerie porttikaarineen, Rivolin siipi ja Marsan kolmiulotteisina | PÄÄLLÄ | pihan julkisivuosat sivulohkon mitoin, kaksi omaa verkkoa; OhjelmaKohdePariisiLouvre.cs r. 348–383 | – | 0619aeb845 | NR | nahtavyysmallit |
| Louvren Cour Carréen pihan neljä sivua ikkunajulkisivuina, keskellä päätykolmiot, Horlogen pihan puoli | PÄÄLLÄ | pihan julkisivuosat sivulohkon mitoin, oma verkko; OhjelmaKohdePariisiLouvre.cs r. 352–441 | – | a63931a03a | NR | nahtavyysmallit |
| Sainte-Chapellen ikkunat lasimaalauksina, ruusu säteittäisenä | PÄÄLLÄ | kortin lasimaalaus-sävy (laji 23), ruusulle kärkikohtainen pinta; OhjelmaKohdePariisiSainteChapelle.cs r. 28–125 | – | a63931a03a | NR | nahtavyysmallit |
| Louvren itäpääty Perrault'n kolonnadina: pylväsparit, loggia, palkisto ja kaide, päätykolmio | PÄÄLLÄ | OsaPylvaikko lohkojen kolonnadi, -keski ja -paaty mitoin, OhjelmaKohdePariisiLouvre.cs r. 455 | – | d5932c7503 | NR | nahtavyysmallit |
| Pylväikkö kirjastossa: pylväät yksin tai pareittain suoran palkiston alla, loggia tai vapaa rivi | PÄÄLLÄ | OsaPylvaikko luvuin pylvaikko.*, OhjelmaKohdeOsatPaviljonki.cs r. 1103; seuraava käyttäjä Palais-Royal (H4) | – | d5932c7503 | NR | nahtavyysmallit |
| Palais-Royalin pihan pylväiköt: pylväät, palkisto, kaide ja katto; sivuilla takaseinä ovineen | PÄÄLLÄ | OSM-viivat NR6:n OsaPylvaikkona, mitat lohkoista, OhjelmaKohdePylvaikot.cs; talon laatikko KS:n palaan asti | – | 6c09e6025c | NR | nahtavyysmallit |
| Louvren Cour Carréen pihan sivut: 1. kerroksessa kolmio- ja kaarifrontonit vuorotellen, ylimpänä kaarifrontonit, päätykolmiot | PÄÄLLÄ | sivulohkon mitoin, frontoni.vuorottelu arkista; OhjelmaKohdeOsatPaviljonki.cs r. 715 | – | 99b629a68f | NR | nahtavyysmallit |
| Louvren matalat kaari-ikkunat yhtenäisinä kaarina (Carrousel'n galleria, puisto, kolonnadin kivijalka) | PÄÄLLÄ | Suippokaari H < W/2 segmenttikaarena, OhjelmaKohdeOsatGootti.cs r. 22 | – | 99b629a68f | NR | nahtavyysmallit |
| Riemukaari kirjaston kalkkikivellä: lohkojen rae, laikut ja valumat listojen alla; veistokset, kohokuvat ja friisi ennallaan | PÄÄLLÄ | KirjastoPinnat-kääre, OhjelmaKohdePariisiEtoile.cs r. 55 | pinnat sillat, oletus 1 | 1ecbd5f2c6 | NR | nahtavyysmallit |
| Sacré-Cœurin takaosan puolikupoli ja kappelit umpinaisia, kiinni rungossa (kirjaston Puolikupoli) | PÄÄLLÄ | OsaPuolikupoli, OhjelmaKohdeOsatPuolikupoli.cs r. 26; OhjelmaKohdePariisiSacreCoeur.cs r. 117 | – | 77f840f23d | NR | nahtavyysmallit |
| Sacré-Cœurin kuuden kupolin ja lyhdyn liitokset umpinaisia, kannen alapinta ja rummun ikkunat suljettu | PÄÄLLÄ | ScKupoli_, OhjelmaKohdePariisiSacreCoeur.cs; KupoliTestit.cs | – | 98bea59509 | NR | nahtavyysmallit |
| Orsay, Louvre ja Sainte-Chapelle + 12 muuta: kiven laikut, kuvatut katot, pölyinen lasi | PÄÄLLÄ | KirjastoPintaKohteet (OhjelmaKohdePariisiOpera.cs); ei Hôtel de Ville, Sacré-Cœur, Pont Neuf | pinnat sillat, oletus 1 | 7f009d744c | VS | nahtavyysmallit |
| Orsay, Louvre ja Sainte-Chapelle + 14 muuta (korvaa rivin Orsay, Louvre ja Sainte-Chapelle + 12 muuta): kiven laikut, kuvatut katot, pölyinen lasi | PÄÄLLÄ | KirjastoPintaKohteet (OhjelmaKohdePariisiOpera.cs); ei Sacré-Cœur | pinnat sillat, oletus 1 | f145723dea | NR | nahtavyysmallit |
| Nähtävyyksien kulta, pronssi, kupari ja lyijy kuluneina metalleina | PÄÄLLÄ | OhjelmaKohde.shader AinePinta 5, 8–10; taso 4: kullan ja pronssin SSR-paino | – | 1e8b91595b | VS | aineet |
| Orsay, Louvre ja Sainte-Chapelle + 20 muuta (korvaa rivit + 12 ja + 14 muuta): kiven laikut, katot, pölyinen lasi | PÄÄLLÄ | KirjastoPintaKohteet; Sacré-Cœur ilman valumia, Montparnassen lasi ennallaan, ei Concorde | pinnat sillat, oletus 1 | 97fae9333d | NR | nahtavyysmallit |
| Pont de Bir-Hakeim ja Montmartren köysirata | PÄÄLLÄ | OhjelmaKohteet KaikkiKohteet; BirHakeim ja Koysirata, rataosat OhjelmaKohdeOsatRata.cs; ei kävelyä sillalla, ei vaunujen liikettä, ei veistoksia | ohjelmakohteet, oletus 1 | c70b790033 | NR | nahtavyysmallit |
| Pariisin kuusi uutta nähtävyyttä | PÄÄLLÄ | OhjelmaKohteet.PariisiUudet.cs, OhjelmaKohdePariisi*.cs; OsaKierrepylvas; ei sisätiloja eikä aseman halleja | ohjelmakohteet, oletus 1 | 1a02795a48 | NR | nahtavyysmallit |
| Saint-Eustachen, Saint-Sulpicen, Sainte-Chapellen ja Notre-Damen lyhdyt, kappelien katot ja tornihuiput umpinaisina | PÄÄLLÄ | Pyora-profiilit jatkuvat samasta säteestä; PyoraSaumaTestit | – | 88b4e45b47 | NR | nahtavyysmallit |

## Sillat, rannat ja vesi

| Asia | Tila | Miten tehty | Kytkin ja oletus | Versio | Tekijä | Kirjasto |
|---|---|---|---|---|---|---|
| Keskustan käsin mitatut sillat: Royal, Saint-Louis, Sully, Notre-Dame, Tournelle, Louis-Philippe, Marie, Saint-Michel, au Change, au Double, Arcole, Archevêché, Concorde, Arts, Senghor, Carrousel | PÄÄLLÄ | kortti + KasinSillat (OhjelmaKohdeSillat.cs r. 153–200) | – | ennen 224.226 | KS | sillat |
| Muut Pariisin sillat datasta (Alma, Austerlitz, Iéna, Mirabeau, Bercy ym., 44 riviä) | PÄÄLLÄ | GeneroidutSillat.cs, Resources/sillat/pariisi.json; käsin tehty voittaa samalla kohdalla (r. 4) | – | ennen 224.226 | KS | sillat |
| Pont Neuf ja Pont Alexandre III omina malleina | PÄÄLLÄ | OhjelmaKohteet.cs r. 1400–1402 | – | ennen 224.226 | KS | sillat, nahtavyysmallit |
| Silta liittyy tiehen, kansi nousee pehmeänä kaarena | PÄÄLLÄ | TARKISTAMATTA (versiorivit) | – | 224.226, 224.230 | KS | sillat |
| Pont Royal: korikaaret, reunalista, rengaskivet, pilarien hatut, kaiteen kivet, medaljonki, tulva-asteikot ja renkaat | PÄÄLLÄ | PS2–PS4; rengaskivien kylki vain avainkivessä (OhjelmaKohdeSillat.cs r. 860); segmenttikaari puuttuu (r. 86) | – | 224.266; a4fe49b838 | KS, LAV, NR | sillat |
| Holvin kiviladonta ja kosteusvyö todellisesta vedestä | PÄÄLLÄ | PS3 O4 (11435650d7 junassa); kivirivit eivät erotu noin 50 m:stä (PS3 M3 EI) | – | TARKISTAMATTA | LAV | sillat |
| Siltojen ja rantamuurin kalkkikivi ja raudan pinta | PÄÄLLÄ | SiltaPinnat.cs kortin pinnat-oletuksella (7941f7842) | pinnat sillat 0\|1, oletus 1 Pariisissa | TARKISTAMATTA | VS | ainekirjasto, sillat |
| Kivisiltojen kaiteet ja lyhdyt läheltä | PÄÄLLÄ | TARKISTAMATTA (versiorivi) | – | 224.240 | KS | sillat |
| Siltojen omat lyhdyt illalla (Pont Neuf, Pont Alexandre III): lasi hohtaa, läikkä kannessa | KYTKIN | LY2 697dab08b junassa; syttyy illan mukana | kehittäjän säädin ilta.osuus tai talot ilta, oletus 0 | 697dab08b, säädin 1fca87b5b0 | VS | sillat |
| Siltojen erät 2–6: kiilat, syvennykset, patsasjalustat, rautakaaren täyte, maalin väri, Pont Neuf ja Alexandre III kirjaston osiin | TEKEMÄTTÄ | jakamatta; lukitun listan raja kysytään omistajalta Royalin kuvan jälkeen (A-luvun9 r. 60–64) | – | – | KS, LAV | sillat |
| Sillan ja rantamuurin käytön jäljet: ruoste saumoissa, valumat listan alta | TYÖN ALLA | 20261129-kaytetyt-pinnat-lahelta-vs; nyt kosteusraja ja kalkkiraita (OhjelmaKohde.shader r. 975–982) | – | – | VS | sillat |
| Seine virtaa kadun alapuolella kivimuurien välissä | PÄÄLLÄ | joki alas: maa laskee uomaan (JokiAlas.hlsl), oletus 1 kun kaupungin kortissa rannat.joki_alas (JokiAlas.cs r. 1–5 ja 228–240) | joki alas 0\|1, oletus 1 | 224.258 | KS, NS | rannat |
| Rantamuuri ja alalaituri | PÄÄLLÄ | yhteinen rakentaja RantaMuuri striimikartan vesikentästä, mitat arkista ranta-muuri-kivi-pysty (JokiAlasMuuri.cs r. 1–3) | joki alas | 224.258 | KS, LAV | rannat |
| Rintamuuri ylärannalla, aukot rantaportaille | PÄÄLLÄ | JokiAlasRintamuuri.cs r. 1–3 (RantaRintamuuri, arkki ranta-rintamuuri-kivi) | joki alas | 224.261 | KS | rannat |
| Rantaportaat kadulta laiturille | PÄÄLLÄ | OhjelmaKohdeRantaPortaat.cs | joki alas | 224.258, 224.260 | KS | rannat |
| Alalaiturien kiveys, reunakivirivi, kivipollarit ja kiinnitysrenkaat | PÄÄLLÄ | JokiAlasLaituri.cs lukee arkit ranta-laituri-reunakivi, -kiinnitysrengas (pyöreä levy, tappi, silmukka), -pollari-kivi | joki alas | 879f6e778c | KS, LAV | rannat |
| Puurivi alalaiturilla muurin edessä | PÄÄLLÄ | KartanElama.Puut.cs r. 661 RANTAPUUT joki alas -tilassa | joki alas | 224.264 | KS | rannat |
| Laiturin hiekkakaista | PÄÄLLÄ | TARKISTAMATTA (versiorivi) | joki alas | 224.260 | KS | rannat |
| Seinen vesi: pehmeä väreily ja auringonvälke | PÄÄLLÄ | StriimiVesi, välke yhteisen auringon suunnasta (Valopohja, StriimiVesiKerros.shader) | – | 224.226, suunta b0c31b4a7f | KS, VS | rannat |
| Vesi jatkuu siltojen kaarien alta | PÄÄLLÄ | TARKISTAMATTA (versiorivi) | – | 224.245 | KS | sillat |
| Kivinen rantareuna saumoineen ja musteviivoineen kaikilla vesillä | PÄÄLLÄ | maan varjostin EmaRanta (ElavaMaa.cs r. 79 Ranta = true) | valo maa ranta 0\|1\|2, oletus 2 | ennen 224.226 | VS | maa, rannat |
| Vastarannan muurin kylki maalattuna kauempaa | PÄÄLLÄ | veden pikseli kivimuurin kyljeksi (ElavaMaa.cs r. 89 RantaMuuri = true) | valo maa ranta 2 | 224.229 | VS | maa |
| Siltojen lyhdyt vedessä joki alas -tilassa | TARKISTAMATTA | PS2 JATKO 1; korjaus b30b66fa51 ei ollut junassa 28.11. (A-luvun9 r. 57); nykytila TARKISTAMATTA | – | – | KS | sillat |
| Siltojen ja rantamuurin valumat, sillan raudan ruoste ja kannen ajourat | PÄÄLLÄ | OhjelmaKohde.shader SiltaKivi, SiltaPinta, AineAjourat | pinnat kuluma 0\|1\|loki, oletus 1 | 466691c820 | VS | ainekirjasto |
| Kaupungin lähivesi liikkuu myös kameran levätessä | PÄÄLLÄ | Lahivesi.cs pitää kartan piirrossa pohja-animaationa (30 fps), kun EmaVettä on ruudun lähialueella | Lahivesi.Kaytossa, oletus true | 28087653bd | NS | elava-kerros |
| Pont Royal: korikaaret, rengaskivet, porrastetut hatut, holvikivet, vesiraja, valumat, medaljonki, tulva-asteikot | PÄÄLLÄ | PS2–PS5; ikä kärkiväreinä kortista, myös rengaskivissä (rengas_savy 0,97) | – | 224.266; 7ae9929787 | KS, LAV, NR | sillat |
| Laivat ja asuntoproomut joella | PÄÄLLÄ | alukset siltojen aukkojen kautta (myös Pont Neuf, Pont Alexandre III), kaiteelliset turistialukset kiertävät Citén ja Saint-Louis'n, proomut muurilla; Jokialukset.cs | ui kartanelama jokialukset 1\|0\|tila, oletus 1 | fc328fe7db | PK | jokialukset |
| Seinessä heijastuu taivas, ranta ja silta | PÄÄLLÄ | lähivesi lukee kuution ilman vesipeiliä; taivaan liuku, aaltojen karheus (ElavaMaa.hlsl EmaVesiKuutio); kaikki joet | heijastus 0\|1, oletus 1 | 252067c15c | VS | katuheijastus |
| Turistialusten silmukka Alman mutkan läpi Iénan sillan eteen | PÄÄLLÄ | kohteet/pariisi.json keskiviiva, sillat/pariisi.json Debilly | – | c608daa0e | KS | jokialukset |
| Seitsemän kivikaarta lähteen mukaan: Marien kiilapilarit ja syvennykset, Archevêchén lasikaide ja päätepylväät | PÄÄLLÄ | kortin malli sillat/pariisi.json; OhjelmaKohdeSillat.cs PilariKiila, PilarinSyvennys, PaaPylvas | – | 38031a02e | KS | sillat |
| Keskustan käsin mitatut sillat (korvaa saman nimisen rivin): 13 kortin mallista, 6 KasinSillat-taulukosta | PÄÄLLÄ | kortti + KasinSillat (OhjelmaKohdeSillat.cs) | – | 38031a02e | KS | sillat |
| Metron sillat kaduilla: kannet pylväillä, yläkansi ajosillalla, asemat, rampit | PÄÄLLÄ | OSM-radat viaduktit/pariisi.json + kortti viaduktit/eurooppa.json (MetroViaduktit) | – | 962358300 | KS | sillat |
| Betonikaaret Carrousel ja Tournelle: kulmapatsaat jalustoilla, teleskooppilyhdyt, patsaspylväs | PÄÄLLÄ | kortin malli sillat/pariisi.json (patsaat, lyhdyt); SiltaLahiOsat.cs SillanKulmapatsaat, PatsasPylvas, Teleskooppilyhdyt | – | 494652e6f | KS | sillat |
| Keskustan käsin mitatut sillat (korvaa saman nimisen rivin): 14 kortin mallista, 5 KasinSillat-taulukosta | PÄÄLLÄ | kortti + KasinSillat (OhjelmaKohdeSillat.cs) | – | 494652e6f | KS | sillat |

## Kalusteet, kilvet ja liikkeet

| Asia | Tila | Miten tehty | Kytkin ja oletus | Versio | Tekijä | Kirjasto |
|---|---|---|---|---|---|---|
| Katulyhdyt, penkit ja pollarit kadun varrella | PÄÄLLÄ | Kalustepaketin pisteet lähikehässä, L1-osat kaupungin kortista (Pariisi vihreä lyhty ja penkki); KartanElama.Kalusteet.cs r. 1–33 | ui kartanelama kalusteet 1\|0, oletus 1 (r. 33) | 224.206; Pariisi 224.209 | NUI, KS, LAV | kalusteet |
| Liikennevalot risteyksissä | PÄÄLLÄ | L1 Liikennevalo; vaihtuvat: vastakkaiset suunnat vuorotellen, keltainen välissä, jakso 50 s (LiikennevaloVaihe.cs r. 18), linssit hehkuvat lähiversiossa | ui kartanelama ky7 1\|0, oletus 1 | 5336c0abeb | NUI, LAV | kalusteet |
| Valurauta ja puu lyhdyissä, penkeissä ja mainostolpissa läheltä | PÄÄLLÄ | Kirjaston kuvapinnat, raudassa kuluma; KalustePinnat.cs r. 1–3; Pariisin rivillä "pinnat" (kaupungit.json r. 14) | pinnat kalusteet 0\|1\|loki, oletus 1 "pinnat"-kaupungissa | 224.249 | VS | kalusteet, ainekirjasto |
| Morris-pylväät (kerma julistepinta, tummanvihreä kupu) | PÄÄLLÄ | KAL1 7 → MorrisPylvas, arkki katuosa-morris-pylvas.json (lohkoinen kupu, uurrettu sokkeli); tiheyssääntö, pariisi.json | ui kartanelama kalusteet pariisi-osat 0\|1, oletus 1 | fb49762f21 | KS, LAV, NUI | kalusteet |
| Julisteet mainostolpissa (Carmen, Le Chat Noir ym. 10 kpl) | PÄÄLLÄ | Julistearkki ladataan kerran, kun kalustepinnat ovat päällä (StreamingAssets/julisteet); KalustePinnat.cs r. 3 | pinnat kalusteet, oletus 1 Pariisissa | 224.249 | NUI, SK | kalusteet |
| Mupi-mainostaulut | PÄÄLLÄ | KAL1-koodi 35 muunnelma 1 → Mupi (KartanKalusteet.cs r. 86–89), julisteet samasta arkista | kalusteet, oletus 1 | TARKISTAMATTA | KS, NUI | kalusteet |
| Metron sisäänkäynnit ja metron merkit | PÄÄLLÄ | Koodi 9 → MetroSisaankaynti (rautakaide pinnoin, lähi 582 / kauko 246 kolmiota), MetroMasto kortista (pariisi.json) | kalusteet, oletus 1 | 85a029c96f | KS, LAV | kalusteet |
| Kävelijä kiertää metron sisäänkäynnin kaiteet | PÄÄLLÄ | Kalusteiden estekoodit kulkukarttaan (KulkuKarttaKomento.cs r. 126–151); sha dbaf8a166b junassa | – | 224.267 | PK | kävely |
| Lehtikioskit | PÄÄLLÄ | Koodi 8 → Lehtikioski, arkki katuosa-lehtikioski.json (avoin myyntipuoli, kupera katto); tiheyssääntö, pariisi.json | ui kartanelama kalusteet pariisi-osat 0\|1, oletus 1 | fb49762f21 | LAV, KS | kalusteet |
| Kahvilaterassit, aurinkovarjot, lasiseinät, vihreät jäteastiat | PÄÄLLÄ | Koodit 12 KahvilaTerassi (tuolit vastakkain tai kolme), 50 TerassiVarjo, 47 TerassiLasiseina, 49 Jateastia; pariisi.json | kalusteet, oletus 1 | 224.211; varjot ja astiat 224.244; lasi 224.245 | KS, LAV, NUI | kalusteet |
| Wallace-lähteet, postilaatikot, bussikatokset ja -pysäkit, roska-astiat, bukinistit | PÄÄLLÄ | Koodit 10/1, 13, 14, 29, 22, 27 (pariisi.json); tiheyssääntö lisää puuttuvia (roska-astia 20–30 m, bukinisti 14 m) | kalusteet, oletus 1 | 224.211 (lajeittain TARKISTAMATTA) | KS, LAV | kalusteet |
| Pyöräasemat, apteekin ristit, latauspylväät, historia- ja opastekilvet, seinäkellot, puun kuopat | PÄÄLLÄ | Koodit 36, 41, 42, 43, 44, 45 ja ApteekinRisti kortista (pariisi.json) | kalusteet, oletus 1 | 224.240 (pyörät, ristit); kellot 224.245; muut TARKISTAMATTA | KS, LAV | kalusteet |
| Suihkulähteet (pieni tai iso, vesi nousee ja laskee) | PÄÄLLÄ | Paketin pisteet (Pariisi 689) L1-osista, koko YMP1-aineistosta; Linssit/Unity/KartanElama.Suihkut.cs r. 1–9 | ui kartanelama suihkut 1\|0, oletus 1 (Piirtoluokat.cs r. 132) | TARKISTAMATTA | NUI, LAV, KS | lahikeha |
| Patsaat (seisova, ratsastaja, rintakuva) ja ulkoportaat | PÄÄLLÄ | patsaat YMP1-pisteistä, muunnelma tyypistä; portaat porraskatuina (Porraskatu.cs) | ui kartanelama patsaat/portaat, oletus 1 | eab2fcd656 | NUI, LAV, KS | lahikeha |
| Pollarit suojateiden pielissä, yksisuuntaisen kadun merkit, kadunnimikyltit kulmissa (ilman tekstiä) | PÄÄLLÄ | Sääntöosat katunauhoista taustatehtävänä; KartanElama.Saannot.cs r. 1–12 | ui kartanelama saannot, oletus 1 KOKEILUVERSIO (r. 33) | TARKISTAMATTA | PK, KS | kalusteet |
| Katulyhdyt pyörätien vieressä, eivät pyörätien päällä | PÄÄLLÄ | Tolpat siirretään pyörätien reunaviivojen ulkopuolelle paketin paistossa (pyoratie_tolpat.py), laskuri PyoratieTolpat.cs; sha 1f85311660 junassa | – | 224.266 | KS | kalusteet, katunauhat |
| Muut kadun osat (roska-astiat, penkit, pollarit, valot, merkit) pois pyörätieltä ja ajoradalta | TYÖN ALLA | 20261129-sijoittelun-lajitaulu-ks: kaikki kadun osat yhden lajitaulun kautta; omistaja P-261129-19 "Liikenne merkki ei voi olla kadulla" | – | – | KS | kalusteet |
| Lyhtyjen lasi hehkuu illalla ja valoläikkä kadulla | PÄÄLLÄ | Lyhdyn lasin kärjet merkitään, ElavaKohde hohtaa illalla, Valolaikat lasin keskeltä; KartanElama.Kalusteet.cs r. 15–17; Kartta/Valolaikat.cs r. 158 | Valolaikat.Kaytossa oletus true | TARKISTAMATTA | VS | kaupungin-valo |
| Liikkeiden ikkunat, ovet, kylttinauhat ja markiisit katutasossa (maalattu, kauempana) | PÄÄLLÄ | Talon varjostin maalaa; markiisi sama väri kuin lähellä (TaloKerros.cs MarkiisiLajit) | – | a1bbcecca8 | VS | talojen-tyyliperheet |
| Liikkeet, ovet, porttikäytävät ja ikkunat kolmiulotteisina kävellessä | PÄÄLLÄ | Katutason seinät talopalasta, osat arkista taustalla, 45 m; LahiLiikkeet.cs r. 1–3, 27; portin kaari 16 osaa | liikkeet 0\|oletus\|1, oletus päällä Pariisissa | 224.247; 3727f1718c | KS, NR | talojen-tyyliperheet |
| Raudan ja puun pinta liikkeiden julkisivuissa, ovissa ja kaiteissa läheltä | PÄÄLLÄ | Kuvapinnat lähitalon osiin; Kartta/TalonOsaPinnat.cs r. 2 (A-luvun9-tila PN4b osa 2) | pinnat talonosat 0\|1\|loki, oletus 1 Pariisissa | 224.249 | VS | ainekirjasto |
| Liike oikealla paikallaan (kahvilan kohdalla kahvila, kirjakaupan kohdalla kirjakauppa) | PÄÄLLÄ | Paikat ja tyypit OpenStreetMap-paketista, ilman pakettia arpa; LahiLiikkeet.cs r. 658–660; sha 07f8b71e44 junassa | liikkeet paikat 0\|1, oletus 1 | 224.267 | KS | talojen-tyyliperheet |
| Kadunnimet ja talonumerot kilpiin (teksti näkyy) | PÄÄLLÄ | Nimi katunauhasta, numero vain osoitetaulusta, kirjainarkki ja yksi tekstiverkko alle 40 m:n päässä (KartanElama.Kilvet.cs, LahiLiikkeet.Kilvet.cs, KilpiTeksti.shader) | – | 879f6e778c | LAV | kalusteet |
| Erän 7 katuosat ja rantojen uudet osat Pariisin kaduille | TYÖN ALLA | Osa-arkit junassa (LAV3 9337be191b, 57 arkkia), peliin kytkentä 20261129-kilvet-ja-katuosat-peliin-asti-lav | – | 9337be191b (ei näy) | LAV | kalusteet, rannat |
| Pehmeä viileä varjo kalusteiden alla maan tasalla | PÄÄLLÄ | Kosketusvarjo: ellipsi jalan alle yhdellä piirrolla, vain silmä alle 10 m, täysi 25 m, häipyy 60 m:iin; Kartta/Kosketusvarjot.cs r. 1–6, 17 | Kosketusvarjot.Kaytossa oletus true (r. 26) | TARKISTAMATTA | VS | kaupungin-valo |
| Kadun osat omilla paikoillaan: ei osia ajoradalla, pyörätiellä eikä suojatiellä | PÄÄLLÄ | yhden lajitaulun kysely paketissa ja pelissä, vain Pariisi (KatuSijoittelija.cs, sijoittelu-lajit.json) | – | 5c8640b6c | KS | sijoittelu |
| Muurit, aidat, patsaat ja lyhdyt pysyvät, kun katsetta käännetään | PÄÄLLÄ | valinta kameran paikasta ja lajit suunnittain, ei katseesta; määrärajan reunalla osa kutistuu ja rajan siirto häivyttää (ElamanValinta.cs) | ei kytkintä | 2d358274e4 | NS | lahikeha |
| Kävelijä kiertää penkit, puut, kioskit, pylväät, muurit, aidat ja metron kaiteet | PÄÄLLÄ | Lajitaulu Elava/kulkuesteet.json → piirron listat kulkukarttaan (KulkuKarttaKomento.cs KiinteatEsteet); portit ja polut aukkoina | kulkukartta esteet 0\|1, oletus 1 | 70619cac9d | PK | kävely |
| Leipomon ja kahvilan ovella i-nappi ja pöytä: Pulu lentää pöydälle ja kertoo kuplina | PÄÄLLÄ | lähimmät alle 20 m kävelyssä, loppu kuittauksesta tai 7 m:n päässä (LiikeEsittelyKone.cs, LiikeEsittely.cs) | pulu liike-esittely 0\|1, oletus 1 | ac62d2873d | KS | liike-esittely |
| Käymälät | PÄÄLLÄ | KAL1 37 → Kaymala, arkki katuosa-kaymala.json (lieriö, kupera katto); pariisi.json | ui kartanelama kalusteet pariisi-osat 0\|1, oletus 1 | fb49762f21 | LAV, KS | kalusteet |
| Liikkeen kyltissä lajin sana, markiisi lajin värissä, apteekin risti, suljetulla rullakaihdin | PÄÄLLÄ | sana rakennetun osan eteen, risti myös arvotulle; LahiLiikkeet.cs, EtuValilla | liikkeet julkisivu 0\|1, oletus 1 | 5c3b296900 | LAV | kalusteet |
| Kadun osat omilla paikoillaan, metron kaide jalkakäytävällä | PÄÄLLÄ | lajitaulun kysely paketissa ja pelissä, Pariisi; metron säde mallista (sijoittelu-lajit.json) | – | 6900b479bf | KS | sijoittelu |
| Kalusteet tarkentuvat lähestyessä | PÄÄLLÄ | Alle 25 m lähiversio instansseittain, 25–28 m dither, kauempana 64 m:n ruutuverkot taustasäikeessä; KartanElama.Kalusteet.cs r. 812 | ui kartanelama ky7 1\|0, oletus 1 | 5336c0abeb | NUI | kalusteet |
| Aita aukeaa polun ja portin kohdalla, vieressä oleva muuri ei katoa | PÄÄLLÄ | Piirto ohittaa kulkukartan aukot; karsinta palan päistä ja harjalta | kulkukartta esteet, oletus 1 | 2ab3b25360 | NS | kävely |
| Metron sisäänkäynti asemansa lajilla: Guimard, kivi tai moderni, kyltissä METROPOLITAIN, MÉTRO tai METRO | PÄÄLLÄ | koodi 9:n muunnelma OSM-tunnisteesta tai asemarivistä (metrolajit.json), kortin rivi; KaMetroSisaankaynti, Kilvet.cs | metrolajit 0\|1, oletus 1 | 1c095a7f73 | LAV | kalusteet |
| Porraskadut askelmin, keskikaitein ja lyhdyin | PÄÄLLÄ | OSM-porrasviiva askelmina korkeimman maan mukaan koko leveydeltä, tasanteet, keskikaide, lyhdyt, kävely; Porraskatu.cs | ui kartanelama portaat, oletus 1 | cb524e9a3 | NUI | porraskatu |
| Kahvilan lasiterassi lämmittimineen, oven lasikatos | PÄÄLLÄ | 52 moduuleina lasiterassit.json-pituudesta, läpinäkyvä lasi (KalusteLasi), pöydät sisällä; 54 lähteelliselle ovelle | kartanelama lasiterassit, oletus 1 | 422660d51a | LAV | kalusteet |
| Metron sisäänkäynti asemansa lajilla, myös maanalaiseksi merkityt suut | PÄÄLLÄ | koodi 9:n muunnelma OSM-tunnisteesta tai asemarivistä; level −1 -suut mukana (51 uutta) | metrolajit 0\|1, oletus 1 | e456603f71 | LAV | kalusteet |
| Kadunnimikilpi pelin oven ja ajoportin vieressä, katukalusteet irti julkisivuista | PÄÄLLÄ | KilpiOvet.cs, KatuSijoittelija.KilpiPelinAukoista; kalustepaketti julkisivusäännöllä, Pariisi | – | 8e1b3b868 | KS | sijoittelu |
| Liikkeen ulkohylly (leipomo, kukkakauppa) | PÄÄLLÄ | katuosa-ulkohylly.json, 1–3 moduulia näyteikkunan edessä, liikejulkisivu.json hylly | ui liikkeet, katuosat, oletus 1 | fa5daf342 | LAV | kalusteet |
| Pysäköintiautomaatit | PÄÄLLÄ | katuosa-pysakointiautomaatti.json, KaArkista (OhjelmaKohdeKalusteet.cs); OSM-automaatit | ui kartanelama kalusteet pariisi-osat 0\|1, oletus 1 | 81f28e742 | LAV | kalusteet |
| Lasinkeräysastiat | PÄÄLLÄ | katuosa-lasinkerays.json, KaArkista (OhjelmaKohdeKalusteet.cs) | ui kartanelama kalusteet pariisi-osat 0\|1, oletus 1 | 81f28e742 | LAV | kalusteet |
| Potelet (pallopäiset pollarit) | PÄÄLLÄ | katuosa-pollari.json, kalustelaji 3 pariisi.json-kortista | ui kartanelama kalusteet pariisi-osat 0\|1, oletus 1 | 81f28e742 | LAV | kalusteet |

## Ihmiset

| Asia | Tila | Miten tehty | Kytkin ja oletus | Versio | Tekijä | Kirjasto |
|---|---|---|---|---|---|---|
| Ihmisiä kävelee kadulla ympärilläsi (24 uudella, 6 vanhalla laitteella) | PÄÄLLÄ | Enintään 2 kävelijää kuvassa, mieluummin kaukana; uusi tulee vain peitosta tai kuvan ulkopuolelta; KadunKulkijat.Nakyma.cs r. 215 | ihmiset koe 0\|1\|2, oletus 2 | fdcd0009d1 | NUI, LAV | kadun-ihmiset |
| Neljäkymmentä ihmistä kadulla (lähellä nykyiset hahmot, kauempana kevyet leivotut) | POIS | Omistaja: ihmisiä on liikaa (P-261130-7) | – | 12cc163f2b | NUI | kadun-ihmiset |
| Pehmeä pysähtyminen ilman jarrutusliukua | TYÖN ALLA | IH3:n M14 samassa kansiossa; nyt kiihtyvyys 1,4 ja jarrutus 2,2 m/s² (KadunKulkijat.cs r. 138) | – | – | NUI | ihmiset |
| Ihmisillä eriväriset asut, istuvat vaatteet, farkkujen kulumat läheltä | PÄÄLLÄ | LAV:n 24 ohikulkija-asua (IhmisAsut), muotokartta sävyttää vaatteen; KartanElama.Kulkijat.cs r. 11–14 | ihmiset koe kartta 0\|1, oletus 1 (KadunKulkijat.cs r. 106) | 224.245; 224.253; 224.257 | LAV, NUI | ihmiset |
| Ihmiset kävelevät usealla eri tavalla, vauhti vaihtelee | PÄÄLLÄ | Kävelyliikkeet asukirjastosta (liikkeet/), vauhti keskim. 1,25 m/s (0,8–1,8); KadunKulkijat.cs r. 127; KartanElama.Kulkijat.cs r. 12 | – | 224.254 | NUI, LAV | ihmiset |
| Osa ihmisistä pysähtyy odottamaan, katselemaan tai juttelemaan ja lähtee taas | PÄÄLLÄ | Pysähdyslajit odottaa, katselee, juttelee; kesto 4–15 s, väli 12–34 s, kuvassa vähintään 2 seisojaa; KadunKulkijat.cs r. 466–476 | – | 224.255 | NUI | ihmiset |
| Ihmiset väistävät toisiaan ja pelaajaa, kulkevat pareittain | PÄÄLLÄ | Kaista, väistö ja parit ytimessä: väli toisiin 0,9 m, pelaajaan 1,4 m, pari 0,7 m; KadunKulkijat.cs r. 128–129 | – | 224.245 (TARKISTAMATTA erikseen) | NUI | ihmiset |
| Ihmisen varjo kadulla (haalenee päätä kohti, tulee esiin pehmeästi) | PÄÄLLÄ | Toinen aine kulkijaan (KulkijaVarjo), enintään 5 lähintä 25 m:n sisällä; KartanElama.Kulkijat.cs r. 58–80 | ihmiset.varjo: koodissa 0, kuva-oletukset.json r. 2: 1 | 224.255; 224.263 | VS, NUI | ihmiset |
| Ihmiset kävelevät maan päällä myös pihoilla ja rinteillä, kengät näkyvissä | PÄÄLLÄ | Kaltevuus kulkusuuntaan ja pihan nosto (KartanElama.Kulkijat.cs r. 42–43), yhteinen maan asento; sha 66e3dc90cd ja 16418f6557 junassa | – | 224.264; mäki 224.267 | NUI, PK | ihmiset, maan-korkeus |
| Paikallaan pysyvä ihminen seisoo (ei kävele paikallaan) | PÄÄLLÄ | Seisovaa ei työnnetä liukuen; häneen törmäävä jarruttaa askelin ja kääntyy, seisoja lähtee tauolta; juuri liikkuu vain askelvauhdissa; KadunKulkijat.cs r. 1211 | – | fdcd0009d1 | NUI | kadun-ihmiset |
| Pienet ihmiset kartalla lähelle zoomatessa ja lennokilla | PÄÄLLÄ | L2- ja L3-hahmot astuvat jaloin (KartanIhmiset.cs r. 336); täysikokoisia; pysyvät, kunnes poistuvat kuvasta tai peittyvät (Pito.Koko) | ui kartanelama ihmiset 1\|0, oletus 1 | 284c32ba0d | NUI, LAV | ihmiset, lahikeha |
| Kartan pienet ihmiset väistyvät kävelijän lähellä uusien tieltä | PÄÄLLÄ | Kartan ihmiset pois 60 m:n säteeltä, kun kadun kulkijat ovat voimassa; KadunKulkijat.cs r. 93; KartanElama.Kulkijat.cs r. 6–7 | – | TARKISTAMATTA | NUI | ihmiset |
| Ihmisiä 40 kpl myös kauempana (kevyet leivotut hahmot) ja reitit suojateiden kautta | TEKEMÄTTÄ | Kevyet kaukohahmot tulevat IH3:ssa; katuväen reitinhaku sääntötaululla (IH1) odottaa KV11–KV12:ta (suunnitelma 20261124-kavely-vapaasti-ja-reitit.md r. 246, 270) | – | – | NUI, PK | ihmiset |
| Puiston penkillä istuu ihmisiä (yhdellä 2, toisella 1) ja kahvilan pöydissä istuja | PÄÄLLÄ | Lähimmät penkit 15–60 m:ssä, terassilla enintään 2; yhden pöydän kahvila ja Pulun pöytä jäävät tyhjiksi; KadunIstujat.cs r. 25–29, KartanElama.Istujat.cs | – | 12cc163f2b | NUI | kadun-ihmiset |
| Ihmiset eivät ilmesty eivätkä katoa kuvassa | PÄÄLLÄ | Yhteinen vartija kartan ihmisille, kävelijöille ja istujille laskee synnyt, poistot ja jaloitta liikkuvat kuvassa; loki 2 s välein "MATKAKIRJA ihmiset: …"; IhmisNakyvyys.cs r. 21 | – | fdcd0009d1 | NUI | kadun-ihmiset |

## Autot ja liikenne

| Asia | Tila | Miten tehty | Kytkin ja oletus | Versio | Tekijä | Kirjasto |
|---|---|---|---|---|---|---|
| Autoja ajaa kaduilla läheltä katsottaessa (kaukaa ei pisteitä) | PÄÄLLÄ | Paikka ajasta, vain kameran lähellä; enintään 64 autoa, 0,30 ms, raja ei alle 16; AutoAikaraja.cs, KartanElama.Autot.cs | ui kartanelama autot 1\|0, oletus 1 | 224.199 | NS, NUI, PK | elama |
| Autojen muoto ja värit: yksi viistoperämalli, kori eri värein, lasit, renkaat ja valot omin värein | POIS | Korvattu viidellä ajoneuvolla yhdestä mittataulusta (P-261129-17); vanha laatikkoprofiili poistettu VeneMallit.cs:stä | – | – | PK | elama |
| Autot oikean auton muotoisiksi: renkaat, kaltevat lasit, valot, peilit, useita malleja, taksit ja bussit, enemmän autoja | PÄÄLLÄ | 5 mallia: AutoMittataulu.cs, AutoRakentaja.cs; tarkka alle 45 m (8 autoa); bussi loivilla pääkaduilla | – | 570bdeb02e | PK | elama |
| Autojen renkaat tiellä (ei ilmassa), myös mäissä ja Roomassa | PÄÄLLÄ | Renkaan alareuna mallin origossa, nosto vain vilkunnan vara (ennen 0,3 m); KartanElama.Autot.cs r. 27–28 | – | 224.266 | PK | elama, maan-korkeus |
| Autot kallistuvat mäessä tien mukaan | PÄÄLLÄ | Korkeus, nousu ja sivukallistus neljän pyörän maasta (sillalla kansi); KartanElama.Autot.cs r. 191; sha c99dfb53a3 junassa | – (ei kytkintä) | 224.265 | PK | elama, maan-korkeus |
| Autot ajavat sillan kannella eivätkä veden pinnassa | PÄÄLLÄ | Autot, lyhdyt ja kävelijän kansi samasta joki alas -tilasta kuin sillan verkko (JokiAlas.KalusteLaskenta) | joki alas 0\|1, oletus 1 | da57e69897 | NS, KS | elama, sillat |
| Autot väistyvät kadonneen rakennuksen jalanjäljeltä ja nimen tai merkin alta | PÄÄLLÄ | Lisävara jalanjäljen ympärillä puoli auton pituutta, nimen tai 3D-merkin ruutulaatikkoon osuva auto pois; KartanElama.Autot.cs r. 8, 30 | – | TARKISTAMATTA | NUI | elama |
| Taivas ja katu heijastuvat autojen maalissa ja laseissa | PÄÄLLÄ (versiorivi "Kesken") | Pieni heijastuskuutio silmän korkeudelta (taivas ja talot), vain kävellessä; Kartta/KatuHeijastus.cs r. 1–6 | kytkin oletus 1 (KatuHeijastus.cs r. 72; 0 = ei piirtoa) | 224.265 | VS | kaupungin-valo |
| Auton heijastus läheltä puhtaaksi | PÄÄLLÄ | maali lukee kuution tason 4,6 ja lasi 4,0, normaali pyöristetty (KatuHeijastus.hlsl KatuHeijAuto, KatuHeijPyorista) | heijastus 0\|1\|tila, oletus 1 | 2dc781bd9c | VS | katuheijastus |
| Pysäköidyt autot kadun varrella | PÄÄLLÄ | Maalattujen ruutujen keskelle ajosuuntaan (sama lasku kuin maalaus, myös asuinkadut), täyttö 0,7, vain läheltä; PysakoidytAutot.cs, Maamerkinnat.MerkintaPuoli | ui kartanelama pysakoidyt 1\|0, oletus 1 | 4bbe9b92e | NUI | autot |
| Raitiovaunut | POIS | Poistettu omistajan sanalla 7.11.2026 klo 16.43 (KartanElama.Autot.cs r. 3); P-tunnusta ei rivillä | – | – | NS | elama |
| Kaksipyöräiset liikenteessä (pyöräilijät, skootterit ajossa) | TEKEMÄTTÄ | Koodissa vain seisovat pyörät telineissä ja skootteririvit kalusteina (OhjelmaKohdeKalusteKoodit.cs r. 4, 95–100) | – | – | – | kalusteet |
| Seisovat kaupunkipyörät ja skootterit kallistuvat rinteen mukaan | PÄÄLLÄ | Yhteinen maan asento kaikelle maassa olevalle; sha 16418f6557 junassa | – | 224.267 | PK | kalusteet, maan-korkeus |
| Varjo autojen alla | PÄÄLLÄ | pehmeä laikku auton mitoista samassa kosketusvarjojen piirrossa (KartanElama.Autot.cs, Kosketusvarjot.cs) | maassa kv nurkka 0\|1, oletus 1 | dab584bce8 | VS | kaupungin-valo |
| Autot ajavat kaistalla vaihtelevin välein (ryhmiä ja aukkoja), pienin väli 8 m | PÄÄLLÄ | Linssit/Ydin/Elava/KartanAutot.cs (Valit, PieninValiM) | – | 3e7d9d97ee | PK | – |
| Pysäköidyt skootterit ja pyörät kadun varrella | PÄÄLLÄ | vapaisiin ruutuihin ja kalustekaistalle, kalusteiden ruutuverkoissa, renkaat maassa (PysakoidytKaksipyoraiset.cs, KartanElama.Kaksipyoraiset.cs) | kartanelama kaksipyoraiset 0\|1, oletus 1 | a97960fac | NUI | autot |
| Ajavia autoja kaistalla kaupungin kortin välillä (Pariisi 30 m) | PÄÄLLÄ | kortin AutoValiM, PK:n välijakauma (KartanAutot.cs Lue) | kartanelama autotiheys 0\|1, oletus 1 | a97960fac | NUI | autot |
| Ajavat skootterit ja pyörät autojen väleissä | KYTKIN | ei kuljettajia (KK 16.42); KaksipyoraisetAjossa.cs | kartanelama kaksipyoraiset ajavat 0\|1, oletus 0 | a97960fac | NUI | autot |
| Pysäköidyt autot myös kävelyalueiden asuinkaduilla ilman pysäköintitietoa | PÄÄLLÄ | Rinnakkain ajopuolella alueella + 150 m; katunauhat.py Oletus | – | 325d8740b8 | KS | katunauhat, kavelyalueet |
| Autot oikean näköisiä: kaareva kori, kiiltävä maali, istuimet lasin takana, pyörivät pyörät, illalla valot | PÄÄLLÄ | lajit kaupungin kortista (tyyliperheet/autot/), AutoRakentaja.cs, ElavaKohde.shader; lähiautoja 4/8/16/32 | ui kartanelama autot 1, oletus 1 | f08831d62b | PK | autot |
| Autot pysähtyvät punaisiin valoihin ja kääntyvät risteyksissä vilkku päällä, jarruvalot palavat | PÄÄLLÄ | lähikaistojen autot simuloinnissa: risteysverkko, kaari, pysähdys ennen suojatietä, jono; kaukana aika; AutoLiike.cs, KartanElama.Autot.cs | – | aecbd99f4 | PK | autot |
| Ajavat skootterit ja pyörät autojen väleissä, myös jonossa ja valoissa | KYTKIN | ei kuljettajia; simuloidulla kaistalla autojen välissä, muuten aika; KaksipyoraisetAjossa.cs | kartanelama kaksipyoraiset ajavat 0\|1, oletus 0 | aecbd99f4 | NUI, PK | autot |

## Puut ja kasvit

| Asia | Tila | Miten tehty | Kytkin ja oletus | Versio | Tekijä | Kirjasto |
|---|---|---|---|---|---|---|
| Pariisin katu- ja puistopuut kartalla (noin 261 500 puuta) | PÄÄLLÄ | KS:n puupaketti (puistot ja puurivit) kameraan kääntyvinä latvuskortteina, maa korkeusmallista; KartanElama.Puut.cs r. 1–5 | ei pelaajan kytkintä (QA pohjakoe luokka puut) | TARKISTAMATTA (koodi 8.11.2026) | KS, NUI | puut |
| Puut kaikissa kaupungeissa (myös ilman omaa puuaineistoa) | PÄÄLLÄ | Laattapuut kartan vektorilaatasta (puistot, puurivit, metsät), enintään 70 000 lähintä, yksi kutsu; KartanElama.Laatat.Puut.cs r. 1–12, 94 | Laatat.PuutPaalla oletus true (r. 94) | 224.227 | NUI | puut |
| Puilla eri muotoja (pyöreä, kartio, sateenvarjo, matala ym.) ja lehti- tai havupuu | PÄÄLLÄ (kartan elämässä) | Muotoperhe arvotaan maan kortin jakaumasta puun koodiin, havupuu vain havuperheistä; Kartta/PuuPerheet.cs r. 1–10 | – | TARKISTAMATTA | NUI, LAV | puut |
| Lähipuut verkkopuina kävellessä (oikea koko, ihminen mahtuu latvuksen alle) | PÄÄLLÄ | Verkkopuut Puukoneen lajimalleina, vanha kehä piiloon; ≤ 60 000 kolmiota; KartanElama.Puukone.cs | ui kartanelama puukone 1\|0, oletus 1 | f81d862c20 | NUI | lahikeha, puukone |
| Katupuissa kaarna ja yksittäiset lehdet läheltä, lehdissä vastavalon kuulto | PÄÄLLÄ | Puukoneessa kaarna lajikortin tyypistä (laikukas, uurteinen, suomuinen, sileä) kohoumineen, lehtiarkit, kuulto; PuukoneYhteinen.hlsl PkKaarna | ui kartanelama puukone 1\|0, oletus 1 | 2a9bad1af | NUI | puukone |
| Tuileries'n tiheässä puistossa lähimmät puut täysinä | PÄÄLLÄ | Verkkopuiden piiri renkaana ja näkökentän sektorina, loput korttipuina, piiri seuraa kameraa; KartanElama.Lahikeha.cs r. 15–21 | – | 224.257 | NUI | lahikeha |
| Latvuksessa lehtikimppuja ja valoaukkoja, kun katsoo puun alta ylös | PÄÄLLÄ | Samalla paikalla oleva nähtävyysalueen puu jää piirtämättä, ettei sileä latvus peitä lehvästöä; KartanElama.Lahikeha.cs r. 62–63 | – | 224.259 | NUI | lahikeha |
| Lähimmät puut heti paikoillaan laskeuduttaessa kävelemään | PÄÄLLÄ | sha 0bb6460b87 junassa (20261129-lahipuut-nakyvat-laskun-jalkeen-nui) | – | 224.264 | NUI | lahikeha |
| Pehmeä varjo puiden juurella maan tasalla | PÄÄLLÄ | Kosketusvarjon lähteinä kartan puut ja nähtävyysalueen puut; Kartta/Kosketusvarjot.cs r. 3–4 | Kosketusvarjot.Kaytossa oletus true (r. 26) | TARKISTAMATTA | VS | kaupungin-valo |
| Puiden vuodenaika (syksyllä ruska, talvella harvat, keväällä vaaleat) | KYTKIN | Vain LIVE-tilassa: kuukausi ja leveyspiiri, havupuu aina vihreä; PuidenKausi.cs r. 1–10; LIVE oletus pois (Saatila.cs r. 21), pelaajan ☾-valinta TARKISTAMATTA | puut kausi 1–12\|live (QA) | TARKISTAMATTA | VS | puut |
| Seinen alalaitureilla puurivi muurin edessä, latvat näkyvät kadulle | PÄÄLLÄ | Versiorivi (20261129-seinen-laiturin-puurivi-ks); koodikohtaa ei luettu | TARKISTAMATTA | 224.264 | KS | puut, rannat |
| Pensasaidat, aidat ja muurit (Tuileries, Louvre, koko Pariisi) | PÄÄLLÄ | YMP1-viivat 6 lajina + puistojen kivikaide, rauta-aita, altaan reunus ja tuolit (KartanViivat.cs r. 31, PuistonRajat.cs) | ViivatPaalla true | 78e852447 | KS, NUI | kalusteet |
| Kukkapenkit ja istutukset aukioilla, puistoissa ja pihoilla | PÄÄLLÄ | Versiorivit; maan lajina (ks. luonnos 1, Maa ja kadun pinta) | TARKISTAMATTA | 224.209; koko Pariisi 224.211 | KS, VS | maa |
| Ruukkupuut ja kiviruukut kadulla | PÄÄLLÄ | Kalustekoodi 23 (0 puulaatikko, 1 kivi; pariisi.json) | kalusteet, oletus 1 | 224.233 (Amsterdam, Rooma, Wien); Pariisi TARKISTAMATTA | KS, LAV | kalusteet |
| Puut väistyvät kadonneen rakennuksen hologrammin tieltä ja palaavat | PÄÄLLÄ | Versiorivit; latvussääntö OhjelmaKohteet.Latvussaanto (Komennot.cs r. 1109–1112) | puut latvus 0\|1 (QA); oletus TARKISTAMATTA | 224.175 | NS | kadonnut-ihme |
| Puut eivät kasva merkkirakennusten pohjien sisällä eivätkä liu'u niiden alle | PÄÄLLÄ | Versiorivit | TARKISTAMATTA | 224.201; Sacré-Cœur 224.242 | KS | puut |
| Katupuut korkeina kävellessä: runko näkyy, latvus kattojen tasolla | PÄÄLLÄ | Lähikehässä katupuut lajin arkin mitoin (PuuPerheet.KatuMitat), kortti ja verkkopuu samat; kartta ennallaan | ui kartanelama puut lahi katu0\|katu1, oletus 1 | 21d7388d98 | NS | lahikeha, puut |
| Puut lajeittain ja tuulessa | PÄÄLLÄ | 9 lajikorttia × 6 muunnelmaa, 3 tasoa 0–150 m, varjo valoläikkineen kadulle, tuuli 15–30 kuvaa/s; KartanElama.Puukone.cs | ui kartanelama puukone 1\|0, oletus 1 | 4e96a566d6 | NUI | puukone |
| Pensasaidat lehtinä | PÄÄLLÄ | YMP1-pensasaidat puksipuun pensaina 0,9 m välein 60 m:n sisällä, vanha laatikko ytimenä TEE 13:een asti; KartanElama.Puukone.cs TEE 11 | ui kartanelama puukone 1\|0, oletus 1 | f81d862c20 | NUI | puukone |
| Lähipuut verkkopuina kävellessä (oikea koko) | PÄÄLLÄ | Puukoneen lajimallit NS4:n mitoin, piiri lajeittain, kehän reunalla korttipuu; KartanElama.Puukone.cs | ui kartanelama puukone 1\|0, oletus 1 | 4e96a566d6 | NUI | lahikeha, puukone |
| Pensasaidat ja ruukkupuut lehtinä | PÄÄLLÄ | Pensasaidat puksipuuna 60 m:n sisällä (vanha laatikko pois 50 m), ruukkupuun latvus puksipuuna; KartanElama.Puukone.cs | ui kartanelama puukone 1\|0, oletus 1 | 4e96a566d6 | NUI | puukone |
| Kaukopuut lajeittain (yli 150 m) | PÄÄLLÄ | Kartan korttipuu Puukoneen lajista: vaippa, lehtiarkin oksakortti, lajin väri, runko ja PkTuuli; lähipuiden syvyys vain väripassista; KartanElama.PuukoneKauko.cs | ui kartanelama puukone 1\|0, oletus 1 | ea189a6fa | NUI | puukone |
| Ruohotupsut nurmella kävellessä | PÄÄLLÄ | nurmimaski z14-laatasta (MaanPinnat), tupsut kameran ympärillä yhdellä piirrolla, KartanElama.Ruoho.cs + Ruoho.shader; säde taso 2 4 m, 3 8 m, 4 12 m; iPhone ei | ui kartanelama ruoho, oletus 1 | d9a675f0a | NS | ruoho |
| Kukkapenkit kasveina | PÄÄLLÄ | YMP1-istutusten kasvit kävelijän maassa, puksipuu ≥ 12 m² ja reiän reunalla, kasvit + puut ≤ kolmioraja; KartanElama.Istutukset.cs | ui kartanelama puukone istutus-1\|istutus-0, oletus 1 | 5de47a11a | NUI | puukone |
| Puistojen leikatut puurivit | PÄÄLLÄ | Ruudukkopuut leikattuina; kadun varsi ja keskikaista vapaina, sukulistaa ei vaadita; PuuHoito.cs, KartanElama.PuuHoito.cs | ui kartanelama puukone hoito-1\|hoito-0, oletus 1 | 5de47a11a | NUI | puukone |
| Pariisin puulajit lajikorteista | PÄÄLLÄ | 24 lajikorttia (15 uutta, 22 sukua + paju), rantapuu kupu; puut/lajit/, PuukoneKirjasto.cs, Lehtiarkki.cs | ui kartanelama puukone 1\|0, oletus 1 | 92936460e | NUI | puukone |

## Kävely ja kamera

| Asia | Tila | Miten tehty | Kytkin ja oletus | Versio | Tekijä | Kirjasto |
|---|---|---|---|---|---|---|
| Kävele-nappi laskee kävelemään ja Lentoon-nappi nostaa takaisin (Pariisi) | PÄÄLLÄ | Vierailu maan pinnalla: kamera laskee kattojen yli kävelijän silmään; Kartta/PalloKierto.Kavely.cs r. 1–9, Linssit/Ydin/Kavely/Vierailu.cs | – | 224.240 | PK, NUI | kävely, kamera |
| Kävele-nappi harmaa, jos 40 m:n sisällä ei ole kuljettavaa maata | PÄÄLLÄ | Esitarkistus taustalla, kun katsepiste on levossa; Kartta/PalloKierto.Kavele.cs r. 1–10 | Lahikeha.Koe oletus true (Linssit/Ydin/Lahikeha/Lahikeha.cs r. 37) | TARKISTAMATTA | PK | kävely |
| Laskupaikan valinta napauttamalla karttaa: kamera lähestyy ja laskee 4–7 s:ssa | PÄÄLLÄ | Napautus → maan piste → merkki; estetty → lähin kuljettava 150 m:n sisällä, muuten harmaa merkki; PalloKierto.Kavele.cs r. 15–25 | – | TARKISTAMATTA (peruuttamaton lähtö 224.260) | PK, NUI | kävely, kamera |
| Esittelylennon jälkeen lasku kävelemään Tuileries'n kadonneen palatsin eteen avoimelle hiekalle | PÄÄLLÄ | Versiorivit | TARKISTAMATTA | 224.241; hiekalle 224.242 | NS, PK | kävely |
| Käy paikan päällä: lasku kohteen ulkopuolelle katselupaikalle, kohde edessä | PÄÄLLÄ | Katselupaikka kohteen säteen ja keskipisteen mukaan; Kartta/PalloKierto.Vierailu.cs r. 50, 307–339 | – | 224.260; Louvren nappi aina näkyvissä 224.265 | PK, NUI | kävely |
| Silmän korkeus 1,70 m, katse alas −35° ja ylös 80° | PÄÄLLÄ | Kävelijä on näkymätön piste + katse; Linssit/Ydin/Kavely/Kavelija.cs r. 69 | – | 224.240 (TARKISTAMATTA arvon aika) | PK | kävely |
| Kameran pehmeys kävellessä (ei nykäyksiä, rinteessä ei pystyviivettä) | PÄÄLLÄ | Kameralaite tasoittaa kävelijän tavoitteen käsialaprofiililla Katu (kortti kamera 2, 6, 7); Linssit/Ydin/Kavely/MaassaKavely.cs r. 1–5, 52 | – | TARKISTAMATTA | PK, NS | kamera |
| Sormiveto kääntää katsetta sormen tahdissa, nopea pyyhkäisy kääntää kauemmas | PÄÄLLÄ | Asteet pikseliltä ruudun kuvakulmasta 1:1, kerroin vedon nopeudesta (ohjain.json kavely.KatseVeto); PalloKierto.Kavely.cs r. 49, 81–82 | – | 224.245; 1:1 224.259 | PK | kamera |
| Kiikari nipistyksellä (kuvakulma 58° → 15°) | PÄÄLLÄ | Fov kapenee nipistyksellä, rullalla ja + / −; MaassaKavely.cs r. 5, 14 | – | TARKISTAMATTA | PK | kamera |
| Liike- ja kameratappi sekä näppäimet (vauhti 1,4 m/s, reipas 2,8 m/s) | PÄÄLLÄ | Vasen tappi liike, oikea katse 67,5°/s, nuolet ja WASD (shift reipas); Kavelija.cs r. 69–72; PalloKierto.Kavely.cs r. 7 | – | TARKISTAMATTA | PK, NUI | kävely |
| Napautuskävely: napauta katua tai seinää, kävelijä kulkee reittiä pitkin (enintään 150 m) | PÄÄLLÄ | Reitinhaku kulkukartalla (0,5 m:n ruutu, irti seinistä, suosii väljää), yli 100 m:n reitillä vauhti enintään 5,6 m/s; KavelyReitinhaku.cs r. 1–17; Kavelija.cs r. 81 | – | 224.242 | PK | kävely |
| Kohdepiste ja kevyt katkoviiva maassa reitistä | PÄÄLLÄ | Musteen täplä paperireunalla reitin päähän, katkoviiva lyhenee kävellessä, katoaa perillä; Kartta/PalloKierto.KavelyViiva.cs r. 1–9 | – | 224.245 | PK | kävely |
| Reitti suojateiden kautta, vilkas ajorata vain ylityksenä | KYTKIN | Kulkusääntö (kulkusaanto.json: jalkakäytävä 1, hiljainen 2, vilkas 40); KavelyReitinhaku.cs r. 18–25 | kulkukartta saanto 0\|1, oletus 0 (KulkuSaanto.cs r. 31; KulkuKarttaKomento.cs r. 55) | – | PK, NS | kävely |
| Kävely ilman näkymättömiä seiniä (kartta seuraa kävelijää) | PÄÄLLÄ | Liukuva kehä: uusi ±150 m:n kulkukartta taustalla reunan lähestyessä; Linssit/Ydin/Kulku/LiukuvaKeha.cs r. 23 | LiukuvaKeha.Paalla oletus true (r. 23) | 224.242 | NS, PK | kävely |
| Siltojen yli kävellen kantta pitkin, kaide pysäyttää, silloilta suoraan kadulle | PÄÄLLÄ | Kulkupinnat (kansi, rantamuurin harja) vain kävelijälle; KIRJASTOT-peli rivi kävely | – | 224.240; kaide 224.243; kadulle 224.245 | PK, KS | kävely, sillat |
| Montmartrella maa ei nouse näkymän eteen | PÄÄLLÄ | Versiorivi; silmä tasoitetun maan yllä (MaassaKavely.cs r. 52) | TARKISTAMATTA | 224.245 | PK | kävely |
| Kävelyn merkit eivät näy puiden runkojen päällä | PÄÄLLÄ | Versiorivi | TARKISTAMATTA | 224.241 | NUI | – |
| Pulu lentää 3D-hahmona viereesi kävelyvierailulla ja elehtii puheen tahdissa | PÄÄLLÄ | UI/Pulu/KavelyPulu.cs (koodia ei luettu) | TARKISTAMATTA | 224.262 | NUI | – |
| Kävelyn kevyt piirto (kävelyn oma kevennetty kuva) | PÄÄLLÄ | Saapumisrauha.KevytPiirto = true (Kartta/Saapumisrauha.cs r. 89); KK:n päätös 25.11. "pidetään" | – | TARKISTAMATTA | NS | – |
| Kävelyn kohde ei katoa: reunalappu metreineen ruudun reunalla ja ei pääsyä -värähdys | TYÖN ALLA | 20261129-kavelyn-kohde-reunalappu-ja-ei-paasya-nui (vain TEHTAVA.md; alkaa IH3:n jälkeen) | – | – | NUI | kävely |
| Pitkä matka katuverkkoa pitkin ja Lentoon-nappi välähtää yli 300 m:n matkalla | TEKEMÄTTÄ | KV12 (PK + NS) suunnitelmassa 20261124-kavely-vapaasti-ja-reitit.md r. 17, 208, 298; git grep "KV12" koodissa 0 | – | – | PK, NS | kävely |
| Kävelykunto-raportti kaupungeittain | TEKEMÄTTÄ | KV14 (KS + JU) suunnitelmassa r. 223, 310 | – | – | KS, JU | – |
| Napautus joen taakse tai korttelien päähän vie kävelijän katuja ja siltaa pitkin perille (enintään 500 m reittiä) | PÄÄLLÄ | Katuverkko katunauhapaketista taustasäikeessä ja A*; Linssit/Ydin/Kavely/KatuVerkko.cs, Kavelija.cs | kulkukartta kauko 0\|1, oletus 1 | 841bee2195 | PK | kävely |
| Pulu tulee kävelyssä maailmaan vain, kun pyydät esittelyä (i-nappi) | PÄÄLLÄ | Noston palkki, puhe ja eleet eivät kutsu 3D-Pulua; Peli/PulunNakyvyys.cs, UI/Pulu/KavelyPulu.cs; kaikki kaupungit | – | cb76848508 | NUI | pulun-nakyvyys |
| Kävelypaikan valinta lennosta: kamera laskee suoraan alas, katse pysyy valinnan suunnassa | PÄÄLLÄ | Linssit/Ydin/Kavely/Vierailu.cs (ValintaSuuntima, VapaaLahestyminen), PalloKierto.Kavele.cs | – | 9f1082236a | PK | kävely |
| Ruudun alin 2/5 kävelee sormen vedolla, ylempi kääntää katsetta; vedon aikana hento raja | PÄÄLLÄ | Ydin/Kavely/KavelyAlueVeto.cs, PalloKierto.Kavely.cs, UI/KavelyVetoRaja.cs; ohjain.json kavely.AlueVeto | – | be5ab10b7c | PK | kävely |
| iPadin kävely terävämpi ja kevyempi | PÄÄLLÄ | taso 2: terävöinti 0,4 SSAO:n tilalle, kaukotalot kevyemmin (KavelyKuvaPassi.cs, TaloEtaisyys.cs) | pohjakoe saasto 0\|1, oletus taulusta | e01877182e | NS | laatutasot |
| Käy paikan päällä: lasku katselupaikalle, kohde edessä | PÄÄLLÄ | PalloKierto.Vierailu.cs r. 50, 307–339; nappi noston kuvan edessä (Pinnaus.Maassa.cs NappiKuvanPaalle) | – | 224.260; iPhone-pysty 226d821f09 | PK, NUI | kävely |
| Kamera risteilyaluksen keulakannelle (kehittäjäkomento ja mittari) | KYTKIN | kamera liukuu kannelle ja kulkee aluksen mukana; ruutuaika p50/p95 ja lämpö lokiin; KansiKyyti.cs | ui kartanelama jokialukset kansi [lat lon] [s]\|pois\|tila | b42d75207b | PK | kamera |
| Katetun käytävän ja pylväikön alla voi kävellä, Péristyle de Chartres kadulta pihalle | PÄÄLLÄ | kattosääntö: alaraja ≥ 2,2 m ei estä, läpikulkuviiva avaa talon, KulkuKartta.cs | kulkukartta katto 0\|1, oletus 1 | 6c09e6025c | NR | kävely |
| Risteilyaluksen kyyti: nousu kannelle, katse vapaa ja poistuminen yhtenä liikkeenä (komennolla; napit NUI:lta) | KYTKIN | Kyytikierros-osa, KansiKyyti (katse, Pois), PalloKierto.KyytiNousu/KyytiPois | ui kartanelama jokialukset kyyti nouse\|pois\|katse\|tila | 4870829f16 | PK | kyytikierros |
| Kamera liukuu museossa, taivaalla, ajattelijassa ja dioraamassa ilman hyppyjä; museon siirrot ≤ 12 s | PÄÄLLÄ | KameraKirjoittajan portti, Liikepohja ja kasiala museo.* | – | b5773ff068 | PK | kamera |
| Laskeutumisen tähtäin ei osoita suljetun rakennuksen sisään vaan liukuu ulos, kaikissa kaupungeissa | PÄÄLLÄ | katettu alue ilman yhteyttä ulos ei ole kuljettavaa maata, KulkuKartta.cs r. 744 | kulkukartta katto 0\|1, oletus 1 | 99b629a68f | NR | kävely |
| Ruudun alin 4/15 kävelee sormen vedolla, ylempi kääntää katsetta; vedon aikana hento raja | PÄÄLLÄ | Ydin/Kavely/KavelyAlueVeto.cs, PalloKierto.Kavely.cs, UI/KavelyVetoRaja.cs; ohjain.json kavely.AlueVeto.Osuus 0.2667 | – | 0a85fc37b2 | PK | kävely |
| Risteilyaluksen kyyti: nousu kannelle ja laiturilta, katse vapaa, pois laiturilla (komennolla; napit NUI:lta) | KYTKIN | Kyytikierros, Risteily, KansiKyyti | ui kartanelama jokialukset kyyti nouse\|pois [laituri N]\|katse\|tila | 063183cf50 | PK | kyytikierros |
| Piirtovara: yksi säädin ja luopumisjärjestys | PÄÄLLÄ | Kuormassa kävellessä vähemmän veneitä, katuvarjon häive 38 → 23 m, puiden lähikehä 150 → 90 m, liukuen; Piirtovara.cs | ui kartanelama piirtovara tila\|kaikki\|auto\|taso | ff13eae88 | NUI | piirtovara |
| Risteilyaluksen kyyti: nousu kannelle, katse vapaa ja poistuminen (komennolla; napit NUI:lta); kannella lähiorigo päällä | KYTKIN | Kyytikierros, KansiKyyti, LahiOrigo | ui kartanelama jokialukset kyyti nouse\|pois\|katse\|tila | 2aabe73498 | PK | kyytikierros |
| Risteilyaluksen kyyti: nousu kannelle ja viideltä laiturilta (myös Eiffel-torni), katse vapaa, pois laiturilla (komennolla; napit NUI:lta) | KYTKIN | Kyytikierros, Risteily, KansiKyyti | ui kartanelama jokialukset kyyti nouse\|pois [laituri N]\|katse\|tila | 3f9ee1c6ba | PK | kyytikierros |
| ISS:n sauva, dioraaman veto, lentopelin näppäimet ja seikkailun katse kiihtyvät ja pysähtyvät samalla jousella kuin kartan sauvat | PÄÄLLÄ | Ohjainakseli ja Ohjainkaytos (ohjain.json), Peliohjain.cs | – | 1883e2949d | PK | kamera |

## Lento ja saapuminen

| Asia | Tila | Miten tehty | Kytkin ja oletus | Versio | Tekijä | Kirjasto |
|---|---|---|---|---|---|---|
| Latausruutu: nimi, iskulause (William lukee), palkki ja isot kuvat; lento alkaa vasta valmiista kaupungista | PÄÄLLÄ | Kuumana lento alkaa nopeammin; noston 1. kuva vasta perillä; PeliOhjain.Latausruutu.cs r. 1–8 | TARKISTAMATTA | 015cfe8611 | PK, NUI | – |
| Latausruudun alla muisti siivotaan, lennon aikana keruu odottaa | PÄÄLLÄ | Roskien keruu pois lennon ja alkulennon odotuksen ajaksi, pakotettu keruu lukitun latauskuvan alla; Kartta/LentoKeruu.cs r. 1–8 | TARKISTAMATTA | 224.208 | NS | muistin-siivous |
| Kaupungin nimi ja iskulause jäävät näkyviin, kun lento alkaa, kamera lentää kirjainten läpi | PÄÄLLÄ | Versiorivit (3D-kirjaimet portiksi 224.206) | TARKISTAMATTA | 224.262 | NUI | – |
| Saapumislento: matala esittelykierros nähtävyyksien yli (Pariisi, Lontoo, Amsterdam, Wien, Rooma) | PÄÄLLÄ | Versiorivit; yksi sulava rata ja looginen kallistus | TARKISTAMATTA | 224.206; sulava rata 224.222–224.223 | NS | kamera |
| Esittelylennon kohdetekstit (nimi ja valmistumisvuosi) kohteen yllä, kuvat oikeassa reunassa | PÄÄLLÄ | Versiorivit | TARKISTAMATTA | 224.201; vuosi 224.239; kuvat 224.240; nimet pysyvät 224.259 | NUI | – |
| Pariisin esittelylento päättyy poltetun palatsin paikalle Louvren viereen ja laskeutuu kävelemään | PÄÄLLÄ | Versiorivit | TARKISTAMATTA | 224.239; lasku 224.241 | NS, PK | kävely |
| Isoisän tarina alkaa heti kierroksen jälkeen ja kulkee lähestymisen ja laskun ajan | PÄÄLLÄ | Versiorivit; UI/Pulu/Saapumisesitys.cs r. 1–8 | TARKISTAMATTA | 224.240; Pariisi 224.260 | NUI | – |
| Musiikki alkaa jo nimen ja latausruudun kanssa | PÄÄLLÄ | Versiorivi | TARKISTAMATTA | 224.232 | NUI | – |
| Saapuessa nähtävyyksien havainnekuvat liukuvat esiin, alareunassa nimi ja vuosi | PÄÄLLÄ | Versiorivit | TARKISTAMATTA | 224.246 | NUI | – |
| Automaattilennoilla ruudulla vain Ohita-nappi ja luennan teksti, Pulu ja napit palaavat maassa | PÄÄLLÄ | Versiorivi | TARKISTAMATTA | 224.261 | NUI | – |
| Raskas työ odottaa saapumislennon loppuun ja tulee näkyviin häivyttäen | PÄÄLLÄ | Saapumisrauha: työ alkaa, kun saapumisajo on ohi ja kamera levossa; Kartta/Saapumisrauha.cs r. 8–13 | TARKISTAMATTA | 224.208–224.209 | NS | – |
| Pelin alkulento Louvrelle ilman nytkähdystä | PÄÄLLÄ | Versiorivit | TARKISTAMATTA | 224.227; 224.243 | NS | kamera |
| Lento toiseen kaupunkiin ja paluu (matkalento) | PÄÄLLÄ | PalloKierto.AjaMatka mitoittaa keston ja huipun (Kartta/Komennot.cs r. 1002–1015, QA-komento matkalento) | TARKISTAMATTA | TARKISTAMATTA | NS | kamera |
| Kamera kallistuu kevyesti kaarteissa kaikissa lennoissa, perillä horisontti suorassa | PÄÄLLÄ | PalloKierto.KallistusSallittu = true (Kartta/PalloKierto.cs r. 1606) | TARKISTAMATTA (KallistusSallittu oletus true) | 224.209–224.210 | NS | kamera |
| Kamera lähtee pehmeästi levosta, iso käännös pehmeä, kartta kääntyy pohjoiseen pehmeästi | PÄÄLLÄ | Versiorivit; kameran runko ja pehmennykset KIRJASTOT-peli rivi kamera | TARKISTAMATTA | 224.231; 224.238 | NS | kamera |
| Kamera ei nytkähdä, kun tartut karttaan tai vaihdat kohdetta kesken lennon | PÄÄLLÄ | Versiorivi | TARKISTAMATTA | 224.236 | NS | kamera |
| Vapaa lento ohjaimella (huippunopeus, kääntö, kameran kulma) | PÄÄLLÄ | Lentoydin kuin drone, kulma pystyvedolla, vauhtivipu; KIRJASTOT-peli rivi lento-ohjaus (koodia ei luettu) | TARKISTAMATTA | 224.227 | PK, NUI | lento-ohjaus |
| Saapumislennon nykäykset: vaihemittari, nimien poiminta perille, keruun raja lennon mittaiseksi | PÄÄLLÄ (tekninen, ei näkyvää muutosta) | sha 1e1860924f junassa (20261129-saapumislennon-nykaykset-ns; VERSIORIVI ei) | – | 1e1860924f | NS | muistin-siivous |
| Saapumislennon pitkät nykäykset pois: keruu palasina ja vähemmän roskaa | TYÖN ALLA | 20261129-lennon-keruu-palasina-ja-vahemman-roskaa-ns (TEHTAVA.md ja päätettävät, ei PALAUTUS.md); omistaja 28.11. 22.44 P-261128-35 | – | – | NS | muistin-siivous |
| iPadin kadun ruutuaika takaisin (13–18 kuvaa/s kadulla) | TYÖN ALLA | 20261129-ipadin-ruutuaika-takaisin-ks: mittari ja erittely laatutason kanssa (vain TEHTAVA.md) | – | – | KS | – |
| Kuumalla laitteella latausruudun odotus on enintään 15 s ja lento lähtee ilman reitin palojen odotusta | PÄÄLLÄ | KaikkiLadattuPaatos.cs, Saapumisvalmius.cs, kuumana reitin haku seis | – | d750d6617b | NUI | – |
| Kaupungin nimi ja slogan tulevat ruudulle tökkimättä | PÄÄLLÄ | Kirjainten tulon aikana rakentajat ja taustan haut tauolla, keruu odottaa; LatausTahti.cs, EsittelyTekstit.cs | – | d750d6617b | NUI | – |
| Pulun kommentti kuuluu heti isoisän tarinan jälkeen, myös ilmassa | PÄÄLLÄ | Pulun vuoro ennen kysymyslappua; väli isoisän luennan lopusta enintään 1,0 s; KohtausMaassa.cs, Saapumisesitys.cs | – | cb76848508 | NUI | – |
| Alku- ja saapumislento kulkevat tasaisella kellolla: pitkä ruutu ei heitä kameraa eteenpäin | PÄÄLLÄ | LentoKelloPaatos: tahti ruutuajoista, velka takaisin ≤ 1,15 × tahti, katto 1 s; PalloKierto.Etene | – | 7f6f799c3a | PK | kamera |
| Alku- ja saapumislento kulkevat tasaisessa tahdissa (30 tai 60 kuvaa/s laitteen mukaan) | PÄÄLLÄ | lentotahti.json tasoittain; Kartta/LentoTahdistus.cs, CesiumAB.cs (ms-katto) | LentoTahdistus.Tila 1 | 9450203661 | NS | muistin-siivous |
| Saapuessa isot kuvat tulevat ennen kuin kartta alkaa kallistua; kaupungissa ilman kallistusta perillä | PÄÄLLÄ | Kuvat kallistavan zoomauksen alussa samassa ruudussa lukon kanssa; LatausKuvaSaanto.KuvatEnnenKallistusta, PeliOhjain.KaupunginSynty.cs KuvatEnnen* | – | 07e9202f90 | PK | latausruutu |
| Isoisän tarina alkaa 2 s viimeisen lento-osan alun jälkeen | PÄÄLLÄ | Peli/LennonLuentaAjoitus.cs, PeliOhjain.Saapumisluenta.cs | – | 0a85fc37b2 | PK | – |
| Kysymys "Haluatko nähdä kadonneen palatsin?" aina isoisän ja Pulun jälkeen, myös ilman laskua maahan | PÄÄLLÄ | KohtausMaassa.MitenAlkaa (r. 82), KohtausMaassaOhjain.Alkaa (r. 93); data _loppunakyma.maassa.kadonnut | – | 26e5c4dd45 | PK | kadonnut-ihme |
| Alku- ja saapumislennossa maa pysyy yhtenä pintana (ei välähdystä, ei sinistä suorakaidetta) | PÄÄLLÄ | lajikerros latauskuvan alla, aito maa pois matalalla kierroksella; Kartta/ElavaMaaLento.cs AlkulentoMaa | ElavaMaa.LentoKevennys 1 | 1b624f656f | NS | maa |
| Uudessa pelissä aloituskaupungin oma isoisän teksti, Pulun Pöllö-sarja ja palatsikysymys; aarreteksti pois | PÄÄLLÄ | Peli/AloitusKaupunginKulku.cs, UI/Pulu/LivianPaljastus.cs, KohtausMaassa.PuluSarjaTulee | AloitusAarre.Kaytossa, oletus false | 2e30bfc55e | PK | – |
| Pelin alku ei pysähdy: pelin tiedot luetaan taustalla ennen aloitusta | PÄÄLLÄ | Jäsennys taustasäikeessä, aloitus odottaa (Peli/PelinDataJasennys.cs, PeliOhjain.cs r. 633); nostot taustalla (NostoKerros.cs r. 523) | – | 7d3309af3b | PK | latausruutu |
| Alku- ja saapumislennossa maa pysyy yhtenä pintana (ei välähdystä, ei sinistä suorakaidetta); kadulla aito maa täytenä | PÄÄLLÄ | lajikerros latauskuvan alla, aito maa pois vain MatalaKierroksella; Kartta/ElavaMaaLento.cs AlkulentoMaa | ElavaMaa.LentoKevennys 1 | 285d936e8c | NS | maa |

## Kartta

| Asia | Tila | Miten tehty | Kytkin ja oletus | Versio | Tekijä | Kirjasto |
|---|---|---|---|---|---|---|
| Kartan veto noston kuvan päältä: pystyveto liikuttaa karttaa, vaaka selaa kuvia, napautus suurentaa | PÄÄLLÄ | KarttaPortti.KuvanVetoKartalle → PalloKierto.EleKartalle (UI/PinnausJaksot.cs) | – | 226d821f09 | PK | kävely |

## Käyttöliittymä

| Asia | Tila | Miten tehty | Kytkin ja oletus | Versio | Tekijä | Kirjasto |
|---|---|---|---|---|---|---|
| Noston zoom-napit piilossa maassa kävellessä, näkyvät nostossa ilmassa | PÄÄLLÄ | NostonZoomPino.cs, NostonZoomNapit.cs | – | d750d6617b | NUI | – |
| Aloitusnäkymässä ei äänipainiketta; äänet oletuksena päällä | PÄÄLLÄ | nappi poistettu portilta, äänimaisema asetuksen mukaan (Aloitusnakyma.cs, Asetukset Kytkin.Aanimaisema) | asetukset Äänimaisema, oletus päällä | 2222f6259 | NUI | – |
| Aloitusruutu ja Jatka peliä näkyvät käynnistyksessä (musta ruutu korjattu) | PÄÄLLÄ | Assets/link.xml säilyttää URP:n MetalFX-skaalaimet (karsinta kaatoi putken); vahti LinkXmlTestit | ei kytkintä | 8afb0934da | NS | ei kirjastoa |
| Aloitusnäkymässä ei esittelynappia; esittely nettisivulla | PÄÄLLÄ | nappi poistettu portilta, esittelykortti avautuu yhä komennolla (Aloitusnakyma.cs, Apuraha.cs) | ui apuraha auki, pelaajalla ei nappia | 2b932906f | NUI | – |
