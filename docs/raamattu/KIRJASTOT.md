# KIRJASTOT · yhteiset osat (yksi rivi per kirjasto; ovi: node tools/kirjaa.mjs kortti KIRJASTOT <tiedosto>)

Uusi toteutus nimeää rivin, jota se jatkaa; valmis sisältää vanhan poiston. Polut Assets/Matkakirja/:n alla, ilman .cs-päätettä; tyyliperheet/ = Kartta/Resources/tyyliperheet/. Käyttöpaikat ja tila eivät kuulu riville (C-talo 13).

| Nimi | Polku | Mitä tekee | Vastuu |
|---|---|---|---|
| kamera | Linssit/Ydin/Kamera/ (Kameralaite, Seurantaohjaaja, Kamerajohtaja, Liikepohja, Kameratarkastus) + Kamerasauma (S2 sauma, S4 leikkaus) + Kameratila.IlmoitaKatkos (saman ajurin katkos saumataan portissa, syy katkos; portin 8. akseli katsepisteen korkeus; K4b 15fb3559a) + Kasiala.Siirtymat.VierailuLasku/VierailuNousu (vierailun siirtymä portille; KV1b 2f0d36891, ei vielä junassa) + Kartta/KameraKirjoittaja (Leikkaa + Leikkaussyy, Saumaa; SaumaS kasiala.json-portti) | Kameran runko ja ajurit, Kolmivaihe, saumat ja leikkaukset, radan tarkastus ja ainoa kirjoitus Unityn kameraan | PK |
| lento-ohjaus | Linssit/Ydin/Kamera/LentoOhjaus, KulmaVipu, KeskivipuAsettelu; Linssit/Ydin/Kierros/VapaaNopeusVipu; UI/Keskivipu | Jatkaa kameraa: kulma kartan pystyvedolla, pallon vauhtivipu ja lentoydin kuin drone (RAJAPINTA.md) | NUI (kulmaveto, vauhtivipu), PK (ydin) |
| kadonnut-ihme | Kartta/KadonnutPortti, HoloTayte, OhjelmaKohteet, KadonnutMalliMittari; Resources/OhjelmaKohdeHaamu.shader; tyokalut/kadonnut-malli.py | Kadonnut rakennus portista hologrammiksi ja malliksi, halkaistu malli ja "Katso sisään" (RAJAPINTA.md) | NS |
| valohahmot | Kartta/ValoHahmot + Resources/ValoHahmo.shader + Resources/Kadonneet/valohahmot.png | Halkaistun kadonneen tarinan henkilöt hologrammin ääriviivahahmoina ja valitun tason kynttilänsävy | NS |
| taivas | Kartta/Karttataivas, KarttaPilvet + Resources/Karttataivas.shader, KarttataivasMaalattu.png, KarttataivasPilvet.png | Kartan taivas: liukuväri, Pariisin maalattu 360°-kuva, pilvikupu, taivaanranta ja pilvien varjot | VS |
| maa | Shaders/Cesium/ElavaMaa.hlsl + Kartta/ElavaLaji + Kartta/Resources/OhjelmaKohde.shader (MaaLaatat, MaaViiva) | Maan pinta läheltä lajeittain ja koodimallin pihan laatoitus | VS |
| maan-tasoitus | Kartta/KohdeTasoLasku, KorkeusKerroin (KohdeTasot), OhjelmaKohdeGeometria (TasonKorkeus) + Shaders/Cesium/KohdeTasa.hlsl | Kohteen maa tasaiseksi jalanjäljen alle: tasot kohteen tiedoista, korkeus reunalta tai sisäänkäynniltä, sama kaava kartalla, taloissa ja CPU:lla | NS |
| nahtavyysmallit | Kartta/OhjelmaKohdeGeometria*, OhjelmaKohdePariisi*, OhjelmaKohdeOsat, OhjelmaKohdeOsatPiha, Kohdetyyli + Resources/OhjelmaKohde.shader | Nähtävyyksien koodimallit ja pinnat sekä pääkohteen osat kortista (piha, kivijalka, portaat) | KS (osat), VS (pinta) |
| kaupungin-valo | Kartta/KaupunginValo, Kosketusvarjot + Linssit/Ydin/Valo/KaupunginValoLaskenta + Resources/Kosketusvarjo.shader | Kaupungin valo ja varjot: pilvien ja talojen varjot sekä kosketusvarjot maan tasalla | VS |
| lahikeha | Linssit/Ydin/Lahikeha/Lahikeha + Linssit/Unity/KartanElama.Lahikeha + Kartta/PalloKierto.Lahikeha + UI/Pinnaus.Maassa | Kartan elämä silmän korkeudelta vierailun kehällä: verkkopuut, väistävät ihmiset, linnut ja merkit | NUI |
| nostokuva | UI/Kuvat, NostonKuvaKartalla, PinnausJaksot, PinnausSymboli; Linssit/Ydin/Soikio; Kartta/Resources/PiirrosKerros.shader | Noston kuva ilman kehystä: soikea reuna, ristihäivytys ja symboli (RAJAPINTA.md) | NUI |
| janaselain | UI/Janaselain.cs + Peli/JanaSaannot.cs | Kosketettava jana: luennan kelaus nostopalkin viivasta | NUI |
| nakyvyys | Kartta/Horisonttiusva, NakyvyysLoki, PalloKierto | Nimien ja merkkien yksi näkyvyyssääntö usvassa (`ui nakyvyys`) | NUI |
| tarinarivi | UI/TarinariviSaanto, TarinariviLista, NostoSisalto | Noston tarinarivi nimen alle ja merkistä avatun kortin otsikko (`ui tarinarivit`) | NUI |
| sillat | tyyliperheet/osat/silta-*.json + Kartta/Resources/sillat/<kaupunki>.json + Kartta/OhjelmaKohdeSillat, GeneroidutSillat | Sillat kirjaston osista, paikka ja kansi kartasta, kaupunkitiedosto vain korjaus | LAV (arkit), KS (rakentaja) |
| rannat | tyyliperheet/osat/ranta-*.json | Rannan osat (muurit, laiturit, luiskat, portaat) osa-arkkeina | LAV (arkit), KS (rakentaja) |
| kirkot | tyyliperheet/osat/kirkko-*.json | Kirkkojen huiput osa-arkkeina | LAV (arkit), KS (rakentaja) |
| kalusteet | tyyliperheet/kalusteet/<solmu>.json + Kartta/OhjelmaKohdeKalustekortit, OhjelmaKohdeKalusteKoodit, OhjelmaKohdeKalusteet + Linssit/Unity/KartanElama.Kalusteet | Katukalusteet kaupungin kortista yhdellä valintasäännöllä | LAV |
| talojen-tyyliperheet | tyyliperheet/<perhe>.json, tyylikartta.json, osat/talo-*.json + Kartta/TyyliPerheet, TyyliKartta, Talo* | Talojen ja kattojen tyyli seuduittain perhekortista ja tyylikartasta; lähiosat (ikkunat, ovet, ajoportti, näyteikkuna, parvekekaide) talo-arkeista, jotka talotyypin lahiosat-kenttä valitsee | KS, LAV (kortit, talo-arkit) |
| luukut | TaloKerros.shader | Ikkunaluukut, osa kiinni (LuukkuAuki 0,55, kiinni-arpa kanava 2) | VS |
| kohdekortit | tyyliperheet/kohteet/<solmu>.json | Pääkohteiden (K1) tyyli korttina: pinnat, piha, sokkeli ja portaat; tarkistus KohdekortitTestit | LAV (kortit), KS (Kohdetyyli) |
| korttilukija | Kartta/KorttiLukija, KorttiLukijaLataus + tyyliperheet/puu.json | Yhteinen korttien lukija: ketju juureen, lähin solmu voittaa; tarkistus KorttiLukijaTestit | KS |
| aineet | Kartta/OhjelmaKohdeAineet + Resources/OhjelmaKohde.shader (AinePinta, AINEKIILTO) + AINEET.md | Koodimallien yksi ainetaulu, 21 ainetta; ainenimien vartija OhjelmaKohdeAineetTestit.KorttienAinenimetTaulussa (lähtölista 0) | VS (aineet), KS (kytkentä malleihin) |
| maan-korkeus | Kartta/MaanPintaRuudukko, KorkeusRuudukko, MaastoKysely | HaeRaaka | KS, NS |
| ihmiset | tyokalut-ihmiset (ihmiset_blender.py, ihmiset-asetukset.json, arkki_blender.py, tarkista_kortit.py, kortit/) | MakeHumanin CC0-pohjasta perushahmot yhdellä Mixamo-luurangolla, vaihdettavat vaate- ja hiusosat glb:nä (tarkka ja kevyt), värialueet ja piilotusmaskit TEXCOORD_1:ssä, osakortit ja korttitarkistus; ei vielä pelissä (IH4/IH3 runko, dccb89c86 junassa) | LAV |
