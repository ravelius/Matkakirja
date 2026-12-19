# KIRJASTOT · uusi peli (Swift): kartta, maa, valo ja kaupungin elämä (yksi rivi per kirjasto; ovi: node tools/kirjaa.mjs kortti KIRJASTOT-SWIFT <tiedosto>; muut uuden pelin kortit: KIRJASTOT-swift*.md; vanha peli: KIRJASTOT*.md) [P-261219-13]

Polut swift-repon Sources/-kansiosta ilman .swift-päätettä. "tarkistamatta 19.12." = LUKIJAN alkukommenteista päättelemä rivi; rooli oikaisee omansa seuraavassa palautuksessa ja poistaa merkinnän (KK 19.12. 20.39).

| Nimi | Polku | Mitä tekee | Missä käytössä | Vastuu |
|---|---|---|---|---|
| maa-ruutuun-swift | Kokoonpano/{MaanPiirto,MaanKytkenta}, Maailma/Maa/{MaaLaatta,MaaSaumat,Laattavalinta,KameranAvaruus,KaupunginMaa}, Varjostimet/Maa.slang | Valitsee maan laatat kamerasta, tekee verkot ja piirtää karttakuvat. Vanha: maa (tarkistamatta 19.12.) | kaikki kaupungit | KS |
| maaruudut-kokoonpano | Kokoonpano/MaanRuudut, Maailma/Maa/{MaaRuudut,MaanMaalaus,MaanRuutuLuku,LajiPisteessa}, Aineisto/Lajikentta, Varjostimet/MaaMaalaus.slang | Maa terävänä läheltä: ruudut maalataan lajikentästä. Vanha: elava-laattapiirto (tarkistamatta 19.12.) | kaupungit | KS |
| maan-kuva-arkki-swift | Kokoonpano/MaanKuvaArkit | Maan karttakuvat arkkiin ilman hukkatilaa. (tarkistamatta 19.12.) | kaikki kaupungit | JU |
| maan-jako-swift | Aineisto/Maanjako + Tyokalut/maanjako | Kaupungin maan pinnat suorareunaisiksi alueiksi (MKJAKO02). (tarkistamatta 19.12.) | kaupungit (työkalu + peli) | VS, KS |
| maapallo-laatat-swift* (OSA maalaatat-swift) | Aineisto/{Laattahakija,Laattaluettelo,Md5,Laattapaketti}, Kokoonpano/PallonHaku, Maailma/Maa/{SavyEsivanhemmasta,RannanLaatat,Varastotavut} | Maapallon tarkat laatat tarpeen mukaan, tarkistus ja sävy esivanhemmasta. (tarkistamatta 19.12.) | maapallo, kaikki kaupungit | JU |
| maapohja-tyokalu-swift | Tyokalut/maapohja/*, Maailma/Maa/{Maapohja,Jaa,KaupunginHaivytys,KaupunkikuvanUlkoreuna} | Maailman pohjapaketti horisonttiin: navat, jäätiköt, kaupungin väri, häivytys, raiteiden väri. (tarkistamatta 19.12.) | maapallo, kaupunkien reunat | KS, VS, PK |
| maan-savy-swift | Maailma/Maa/KorkeudenSavy, Kokoonpano/MaanSavy | Kaupungin sävy liukuu maailman sävyyn kameran korkeudella. (tarkistamatta 19.12.) | kaikki kaupungit | PK |
| korkeus-swift | Aineisto/KorkeusRuudukko, Maailma/{Kaupunki,Maa/Seisomapinta}, Tyokalut/korkeus | Maan korkeus ja yksi seisomapinta, jolla kaikki piirretty seisoo. Vanha: maan-korkeus, maan-tasoitus (tarkistamatta 19.12.) | maa, talot, puut, kalusteet, kamera | KS, NS |
| raiteet-maahan-swift | Aineisto/Raiteet/Raiteet, Maailma/Maa/{RaideRuudukko,RaideMaalaus}, Varjostimet/Raide.slang | Raiteet maan pintaan. Vanha: katunauhat (osin) (tarkistamatta 19.12.) | kaupungit | KS |
| liikenne-raiteilla-swift | Aineisto/Raiteet/Liikennedata, Maailma/Liikenne/*, Kokoonpano/{LiikenteenKerros,LiikenteenMuodot} | Junat, metrot ja ratikat kiskoilla: reitit, aikataulu, väistö, vaunut. Vanha: autot (vain ajoneuvoliikkeen vastine osin) (tarkistamatta 19.12.) | kaupungit | PK |
| rajat-swift | Aineisto/Maarajat, Maailma/Maa/RajojenViivat, Kokoonpano/RajojenPiirto, Varjostimet/{Raja,RajaValinta}.slang, Tyokalut/rajat | Maiden rajat pallon pinnalla. (tarkistamatta 19.12.) | maapallo | PK |
| nimet-swift | Aineisto/Maannimet, Maailma/Nimet/NimienKynnykset, Kokoonpano/Nimet/{NimienPiirto,Nimikontrasti}, Peli/Pelitila/KartanValinta, Tyokalut/maannimet | Maiden ja kaupunkien nimet, näkyvyyskynnykset, kontrasti ja valinta napauttamalla. (tarkistamatta 19.12.) | maapallo, kartta | PK |
| reitit-swift | Peli/Reitit/*, Kokoonpano/Reitit/*, Varjostimet/{Reitti,ReittiValinta}.slang | Laudan reittiviivat, näkyvyys ja siirron esitys ruudussa. (tarkistamatta 19.12.) | maapallo, matka | PK |
| vesi-swift | Aineisto/Vesi/*, Maailma/Vesi/*, Piirto/Vesi, Kokoonpano/{VedenPiirto,VedenPurku}, Varjostimet/Vesi.slang, Tyokalut/vesikentta | Joet, kanavat ja lammet: kenttä, rantaviiva, pinta, verkko, "onko tässä vettä". (tarkistamatta 19.12.) | kaupungit, kamera, kulku | KS, VS, JU |
| veden-heijastus-swift | Kokoonpano/Heijastus | Rantojen, talojen ja siltojen heijastus veteen. Vanha: seinepeili (tarkistamatta 19.12.) | vesi | VS |
| sillat-swift | Aineisto/Sillat/SiltaTiedot, Maailma/Sillat/{SillanMuoto,SiltaVerkko,SiltaLuvut,SillanKaide,SillanYlakansi} | Sillat kaupungin datasta verkoiksi. Vanha: sillat, siltaluettelo (tarkistamatta 19.12.) | kaupungit | KS, NS |
| kannet-swift | Aineisto/Sillat/{KansiTiedot,RaideTiedot,TerassiTiedot}, Maailma/Sillat/{KansienLahde,KansienVerkko,KansienPinnat,KannenMuoto,RaidekansienAsemat,RaidekansienTuet,SuojatietKannella} | Katu-, raide- ja terassikannet, tuet, metroasemat ja suojatiet kansilla. Vanha: sillat (osin) (tarkistamatta 19.12.) | kaupungit, kulku | NS, NUI, JU |
| rannat-swift | Aineisto/Rannat/RantaTiedot, Maailma/Rannat/{Rannat,RantaLuvut,RantaVerkko,RantojenLahde,RantojenTila,KatuProfiili,HarjaSillalla}, Kokoonpano/RantojenPiirto | Rantamuurit ja alalaiturit. Vanha: rannat (tarkistamatta 19.12.) | kaupungit | KS, JU |
| laiturin-kadut-swift | Maailma/Rannat/KannenAjoradat | Laiturin kannelle ajoradat. Vanha: rannat (osin) (tarkistamatta 19.12.) | rannat | KS |
| muurinkivi | Maailma/Rannat/MuurinKivi | Rantamuurin kivet, saumat ja kaide. Vanha: rannat (osin) (tarkistamatta 19.12.) | rannat | KS-2 |
| kalusteet-swift | Aineisto/Kalusteet/*, Maailma/Kalusteet/{KalusteidenData,KalusteidenMuodot,KalusteidenTila,KalusteRajat}, Kalusteet/Muodot/*, Kokoonpano/KalusteidenKerros | Katukalusteet datasta: muodot, arkit, instanssit ja tasot. Vanha: kalusteet (tarkistamatta 19.12.) | kaupungit | LAV |
| kalusteen-piirto-swift | Piirto/Kaluste, Varjostimet/{Kaluste,VarjoKaluste}.slang | Kalusteiden instanssipiirto. Vanha: kalusteet (osin) (tarkistamatta 19.12.) | kalusteet | VS |
| suojatiet-swift | Maailma/Kalusteet/{Suojatiet,SuojatienSuoristus,SuojatietTiedosto}, Tyokalut/suojatiet | Suojatiet kohtisuoraan reunasta reunaan. (tarkistamatta 19.12.) | kadut, sillat | LAV, KS |
| katuverkko-swift | Aineisto/Kadut/Katuverkko + Tyokalut/lajikentta | Kaupungin kadut ja maan lajit yhdellä komennolla (KVK1). Vanha: katunauhat (tarkistamatta 19.12.) | maa, kulku | KS |
| puut-swift | Aineisto/Puut/*, Maailma/Puut/{PuidenData,PuidenLuettelo,PuidenTila,PuidenMallipiirto,PuidenPohjat}, Kokoonpano/PuidenKerros, Varjostimet/Puun*.slang, VarjoPuu.slang, Tyokalut/{puumalli,puulajit} | Puut datasta: lajimallit neljällä tasolla, instanssit ja piirto. Vanha: puukone (tarkistamatta 19.12.) | kaupungit | LAV |
| puuhoito-swift | Maailma/Puut/PuuHoito | Leikatut puurivit puudatasta. (tarkistamatta 19.12.) | puut | LAV |
| taivas-swift | Kokoonpano/TaivaanPiirto, Varjostimet/Taivas.slang, Tyokalut/{taivaskuva,taivasraidat.py} | Taivas, usva ja valon suunta. Vanha: taivas (tarkistamatta 19.12.) | kaikki näkymät | VS |
| varjot-kytkenta | Kokoonpano/Varjot | Auringon varjot koko kaupunkiin kadulta lentoon. Vanha: kaupungin-valo (osin) (tarkistamatta 19.12.) | kaupungit | VS |
| varjosaanto-swift | Maailma/Varjot/Varjosaanto | Varjojen sääntö yhdestä paikasta. (tarkistamatta 19.12.) | varjot | VS |
| varjokehat-swift | Maailma/Varjot/Varjokehat, Varjostimet/Yhteiset/Varjo.slangh | Varjokehät (sisäkkäiset varjoalueet). (tarkistamatta 19.12.) | varjot | VS |
| varjoasetus-swift | Maailma/Varjot/Varjoasetus | Varjokuvan koko ja hakujen määrä yhdestä tietueesta. (tarkistamatta 19.12.) | varjot, laatutasot | VS |
| elava-kello-swift | Kokoonpano/ElavaKello | Yksi kertyvä kello ja lepo elävälle pinnalle. Vanha: lepo, kartan-lepo (tarkistamatta 19.12.) | vesi, liikenne | VS |
