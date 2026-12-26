# KIRJASTOT · uusi peli (Swift): peli, sisältö ja käyttöliittymä (yksi rivi per kirjasto; ovi: node tools/kirjaa.mjs kortti KIRJASTOT-SWIFT-PELI <tiedosto>; muut uuden pelin kortit: KIRJASTOT-swift*.md; vanha peli: KIRJASTOT*.md) [P-261219-13]

Polut swift-repon Sources/-kansiosta ilman .swift-päätettä. "tarkistamatta 19.12." = LUKIJAN alkukommenteista päättelemä rivi; rooli oikaisee omansa seuraavassa palautuksessa ja poistaa merkinnän (KK 19.12. 20.39).

| Nimi | Polku | Mitä tekee | Missä käytössä | Vastuu |
|---|---|---|---|---|
| kamera-swift | Ydin/Kamera, Peli/{Peli,Ohjaus,Siirtyma,Lento,Liikeluvut,Syote}, Kokoonpano/{Eleet,KameraKohtaan} | Yksi kamera 1,7 metristä tuhansiin kilometreihin, ohjaus, lasku ja nousu. Vanha: kamera (tarkistamatta 19.12.) | koko peli | PK, KS |
| pallo-swift | Peli/PalloSormenAlla | Maan kohta pysyy sormen alla kadulta avaruuteen. Vanha: kamera (PalloKierto) (tarkistamatta 19.12.) | maapallo, kaupunki | PK |
| kaukorata-swift | Peli/{Kaukorata,Kaukolento}, Kokoonpano/Katselu/Kaukokutsut | Kameran pitkä rata pallon yli: lento, loitonnus, paluu. Vanha: lento-ohjaus (tarkistamatta 19.12.) | matka | PK |
| kohdelento-swift | Peli/Kohdelento, Kokoonpano/Katselu/Kohteelle | Lento nähtävyyden luo ja saapuminen. Vanha: lento-ohjaus (tarkistamatta 19.12.) | kaupungit | PK |
| katselupaikat-swift | Peli/{Katselupaikka,Katselupaikalla,KatselupaikallePalautus}, Peli/Kulku/{Katselupaikat,Pintaruudukko}, Maailma/Kulku/Kulkuaineisto, Kokoonpano/Katselu/{Katselukartta,KatselunKytkenta,Katselunlahteet,Katselupalvelu,Katselutyo}, Ydin/HarvaRuudukko | Laskee kohteelle katselupaikat ja näkölinjat taustalla. Vanha: pallokuvat (osin) (tarkistamatta 19.12.) | kaupungit | PK, NUI |
| katselun-esteet-swift | Peli/Kulku/Katselunesteet | Mikä peittää näkymän katselupaikalta. Vanha: nakyvyys (tarkistamatta 19.12.) | katselupaikat | PK |
| kavely-swift | Peli/{Kavely,Konekavely}, Peli/Kulku/{Kulkukartta,Napautuskavely,Reitinhaku,Kavelyalue} | Kävely silmän korkeudella, napautuskävely ja reitinhaku (A*); laskeutumispisteen kävelyalue (tarkkailupaikat.json kavelyalue, hidastus reunalla) ja näköalapaikan katseen sektori. Vanha: kävely, kavelyalueet | katselupaikat, kadut | PK |
| pelitila-swift | Peli/Pelitila/{Pelitila,Arvonta}, Kokoonpano/Pelitila/{Pelitilalohkot,Pelitilareitti,Paikanpalautus} | Pelin tila lohkoina, teon reitti, arvontakaava ja paikan palautus. (tarkistamatta 19.12.) | koko peli, tallennus | PK |
| matka-laudalla-swift | Peli/Pelitila/{Lauta,Lautamatka,Seuraavatkohteet}, Kokoonpano/Pelitila/{Lautamuunnos,Lautamatkalohko}, Aineisto/Kokoelmat/Lautadata | Reittiverkko ja eteneminen kaupungista toiseen. (tarkistamatta 19.12.) | matka | PK |
| matka-sovellukseen-swift | Kokoonpano/Pelitila/Matkansovellus | Matkan käynnistys ja uusi matka sovelluksessa. (tarkistamatta 19.12.) | koko peli | PK |
| matkan-talous-swift | Peli/Pelitila/Matkantalous, Aineisto/Kokoelmat/Laattamaarat | Tulot ja laatat. (tarkistamatta 19.12.) | matka | PK |
| kaupat-swift | Peli/Pelitila/Kaupat | Kaupat pelin tilassa. (tarkistamatta 19.12.) | matka | PK |
| kysely-swift | Peli/Pelitila/Kysely | Kyselyn säännöt. (tarkistamatta 19.12.) | aarretehtävä | PK |
| kyselyn-aineisto-swift | Kokoonpano/Pelitila/Kyselymuunnos, Aineisto/Kokoelmat/Kyselykokoelmat | Kyselyn aineisto paketista pelin tilaan. (tarkistamatta 19.12.) | kysely | LAV |
| tarinakaari-swift | Peli/Pelitila/Kohtaaminen | Tarinakaaren kohtaamiset. Vanha: tarinarivi (osin) (tarkistamatta 19.12.) | kysely, tarina | PK |
| kulkutarjonta-swift | Peli/Pelitila/Kulkutarjonta, Kokoonpano/Nimet/Siirtokohteet | Mitä kulkutapoja on tarjolla ja miksi, kohteet kartalle. Vanha: kyytikierros (osin) (tarkistamatta 19.12.) | Liiku-liuku | NUI |
| aani-swift | Aani/Aani, AlustaApple/AaniLaite, Kokoonpano/{AanenKytkenta,AanenPortit} (swift-repon AANI.md) | Musiikki, luenta ja tehosteet yhden ytimen ja porttien kautta. (aanibussit tms. en hakenut) (tarkistamatta 19.12.) | koko peli | NUI |
| valikkopohja-swift | Valikot/Pohja/{Rakenne,Rakenneasettelu,Valikkotila,Valikkonakyma,Liike,Tyyli,Valimuisti,Kytkin} (Tyyli/tyyli.txt) | Näkymä datana: asettelu, kerrokset, kosketus, vieritys, siirtymät, tyylin luvut. (tarkistamatta 19.12.) | kaikki näkymät | NUI |
| teksti-swift | Valikot/Teksti/{Asettelu,Merkkikuva,Viivaikonit,Vertailupiirto,KiinteatKuvat,Pinnat}, Piirto/{Teksti,Pinta}, Kokoonpano/Teksti/{TekstinPiirto,NakymanPiirto}, Ydin/TekstiAvain, Tyokalut/merkkikuva | Tekstin asettelu ja piirto merkkikuvasta, ikonit ja väripinnat. Vanha: kirjasimet (tarkistamatta 19.12.) | kaikki näkymät | NUI, VS |
| kokoelmanakyma-swift | Valikot/Pohja/{Kokoelma,Suurennos}, Kokoonpano/Nakymat/Kokoelmanakymat, Palat/{Julisteet,Aarteet} | Galleria ja kuvan suurennos. (tarkistamatta 19.12.) | julisteet, aarteet | NUI |
| kortin-kaiutin-swift | Valikot/Pohja/Kaiutin, Palat/Merkinta/Kaiutin | Kortin kaiutinnappi. Vanha: korttilukija (osin) (tarkistamatta 19.12.) | kortit | NUI |
| nakymat-swift* (nakymien-kokoaja) | Kokoonpano/Nakymat/{Nakymat,Kulku,KosketuksenJako,NakymienKokoaja,NakymienRakentaja,NakymanRuutu,Eteneminen,Palatyypit,Valikkonakymat}, Kokoonpano/{Laitesyote,SisallonMuunnos} | Näkymien kulku, kosketuksen jako, sisältö tilasta ja yksi piirtokohta. (tarkistamatta 19.12.) | kaikki näkymät | NUI |
| nakyman-kuvat-swift | Kokoonpano/{Kuvataulu}, Kokoonpano/Nakymat/{Kuvalahde,Kuvaportti} | Näkymä pyytää kuvan avaimella, portti toimittaa. (tarkistamatta 19.12.) | kaikki näkymät | NUI |
| pala-swift | Palat/Esimerkki, Kokoonpano/Palaluettelo, Tyokalut/palaluettelo (swift-repon RUNKO.md "Uusi pala") | Uuden näkymän malli: oma kansio ja tekstit, luettelo syntyy komennolla. (tarkistamatta 19.12.) | jokainen uusi näkymä | ei merkitty (PÄÄTELTY: SUUNNITTELU) |
| latauksen-kuvasarja-swift | Palat/Lataus/{Kuvasarja,Lataus}, Kokoonpano/Nakymat/Esittelykuvat, Tyokalut/esittelykuvat | Latausruutu ja kuvasarja ennen latausta. Vanha: latausruutu (tarkistamatta 19.12.) | lataus | NUI, LAV |
| kysymyksen-nakyma-swift | Palat/Kysymys/{Kysymys,Tiimalasi}, Kokoonpano/{KyselynKytkenta,Nakymat/Kyselynakyma} | Aarretehtävän kortti, kysymys ja tiimalasi. (tarkistamatta 19.12.) | aarretehtävä | NUI |
| nahtavyys-kortin-sisalto-swift | Palat/{Nahtavyys,Paljastus}, Kokoonpano/Nakymat/{Nahtavyydet,Paljastusnakyma,Korostus}, Aineisto/Kokoelmat/Kohdekuvat | Nähtävyyden kortti, aarteen paljastus ja kohteen korostus. Vanha: kohdekortit, noston-pieni-kuva-ui (osin) (tarkistamatta 19.12.) | kaupungit | NUI |
| saapumiskortti-swift | Palat/Saapumiskortti, Kokoonpano/Nakymat/SaapumiskortinKytkenta | Saapumiskortti sana kerrallaan. (tarkistamatta 19.12.) | saapuminen | NUI |
| lehti-swift | Palat/Lehti/*, Kokoonpano/Nakymat/LehdenKytkenta | Kaupunkilehti ja sen avausrivi. (lehden rivejä en löytänyt) (tarkistamatta 19.12.) | kaupungit | NUI |
| matkakirja-swift | Palat/{Merkinta,Matka}, Kokoonpano/Nakymat/Matkakirja, Aineisto/Kokoelmat/Merkinnat | Merkintäkortti ja matkan näkymä. (tarkistamatta 19.12.) | kartta, päävalikko | NUI, LAV |
| matkan-teot-swift | Palat/Liiku, Kokoonpano/{LiikunKytkenta,Nakymat/Liikunakyma,Nakymat/Noppa} | Liiku-nappi, kulkutavat ja noppa. (tarkistamatta 19.12.) | matka | NUI |
| matkan-kupla-ja-jono-swift | Kokoonpano/{Matkajono,Nakymat/MatkakulunKytkenta}, Palat/Matkakulu | Matkan hinnan kupla ja tapahtumajono. (tarkistamatta 19.12.) | matka | PK |
| rahan-pilleri-swift | Palat/Tilanne | Rahan pilleri ruudulla. (tarkistamatta 19.12.) | kaikki pelinäkymät | NUI |
| aloitus-ja-paavalikko-swift | Palat/{Aloitus,Paavalikko,Asetukset}, Kokoonpano/Asetuslohko | Aloitusruutu, päävalikko ja asetukset. (tarkistamatta 19.12.) | koko peli | NUI |
| kierroksen-metrolinja-swift | Palat/Kierros/{Metrolinja,Kierros}, Kokoonpano/Nakymat/Kierrosnakyma | Kierroksen pysähdykset metrolinjana reunassa: tila, napautus, sormiselaus, Edellinen/Seuraava, kuljettu viiva ja pysähdystila. Vanha: OpasValikko, OpasMetrolinja | kaupunkikierros | PK, NUI |
