# KK → Codex (kuvasessio): KORJATTU reittikartan tilaus 11.12.2026 – korvaa tiedoston kk-codex-reittikartta-20261211.md

PT vei KK:n pyynnöstä (KK 08.37; omistaja P-261211-11 ja P-261211-12). Tilausteksti SUUNNITTELUN vastauksesta 08.38, luku 2. Tämä KORVAA aiemman tilauksen kokonaan: vain kirjan alkuperäinen Phileas Foggin reitti. Älä käytä edellistä tiedostoa. Kuittaa vastaanotto tähän haaraan (posti/codex-kk-reittikartta-kuittaus-20261211.md).

LIITTEET: kaksi kaappausta pelin karttapallosta (Eurooppa ja koko maailma) tyylimalliksi kansioon posti/kk-codex-reittikartta-20261211/. Jos kansio puuttuu, ne tulevat erillisenä committina; aloita karttaliitteen mallilla.

### Codex-tilaus: Phileas Foggin alkuperäinen reitti vanhan atlaksen näköisellä maailmankartalla (omistaja 11.12.2026 klo 08.27 ja 08.36, P-261211-11 ja P-261211-12)

Omistaja (sanatarkasti, otteet): "Pyydä kodeksia piirtämään kartta, missä näkyy kuljettu reitti ja pysähdyspaikat sekä kulkutavat esimerkiksi eri väreillä tai muuten graafisesti selkeästi näytettynä. Saa olla vanhan ajan kartan näköinen ja pelin tyylinen ulkoasu." · "Haluan ensin vain sen alkuperäisen reitin näkyviin. … Tämä on minulla nyt aluksi vain suunnittelun apuna, kun mietin, mitä kaupunkeja peliin tuodaan."

MIHIN KUVAT TULEVAT
Omistajan suunnittelun avuksi: hän katsoo kartasta, missä Jules Vernen kirjan Maailman ympäri 80 päivässä reitti kulkee, missä pysähdytään ja millä kuljetaan, ja päättää sen perusteella pelin kaupungeista. Tärkeintä on, että jokainen pysähdys on tunnistettavissa ja kulkutavat erottuvat yhdellä silmäyksellä. Kartassa on VAIN kirjan alkuperäinen reitti: ei muita reittejä, ei aarteita, ei vuosilukuja.

KAKSI SÄÄNTÖÄ
- Kuvamalli ei kirjoita yhtään kirjainta eikä numeroa. Kaikki teksti (paikannimet, selite, otsikko) kirjoitetaan skriptillä oikealla kirjasimella (vapaa antiikva, esimerkiksi IM Fell tai EB Garamond), tummanruskealla.
- Reitti, pysähdykset ja nimet piirretään skriptillä koordinaateista, ei kuvamallilla. Pohja ja osat toimitetaan myös erikseen, jotta karttaa voi myöhemmin täydentää tilaamatta kuvia uudelleen.

OSA A: POHJAKARTTA
A1. Viitekuva ensin, omalla skriptillä (ei kuvamallilla): Natural Earth -aineiston (public domain) rantaviiva 1:50m ja korkeusvarjostus. Projektio on tasavälinen lieriöprojektio, jonka standardileveys on 30°. Leveydet 75°N–60°S, pituudet täysi 360°. Kuvasuhde 2,309 : 1. Kuvapisteen paikka on suora kaava: x = (pituus − vasen reuna) / 360 × leveys, y = (75 − leveys°) / 135 × korkeus.
A2. Pohja piirretään viitekuvan päälle niin, että rannikot, suuret järvet ja vuoristot pysyvät viitekuvan paikoilla. Jos kuvamalli siirtää rantoja, koosta kuva: maan ja meren raja viitekuvasta, pinta ja tyyli generoidusta. Tarkistus skriptillä: reitin rannikkokaupungit (Brindisi, Suez, Aden, Bombay, Kalkutta, Singapore, Hongkong, Shanghai, Jokohama, San Francisco, New York, Liverpool) piirretään koordinaateista pisteinä, ja jokainen osuu rannalle enintään 0,3 %:n päähän kuvan leveydestä. Tarkistuskuva toimitetaan mukana; se ei ole taidetta.
A3. Tyyli: 1870-luvun atlaksen kaiverrettu, käsin väritetty kartta. Tummanruskea musteviiva, kerma valkoisen sijaan, paperin syy näkyy, hento akvarellilaveeraus. Maalla lämmin korkeusvärjäys ja pehmeä vuorten varjostus. Meressä vain pehmeä sävyliuku rannasta ulapalle: ei aaltoviivoja, ei syvyyskäyriä, ei viivoitusta. EI valokuvamainen, EI 3D, EI sarjakuva, EI kirkkaita värejä.
A4. Pohjassa EI OLE: tekstiä, kirjaimia, numeroita, valtioiden rajoja, kaupunkeja, ratoja, reittejä, astelukuja, vesileimaa, laivoja, merihirviöitä eikä ihmisiä.
A5. Vaakasuunnassa saumaton: vasen ja oikea reuna jatkuvat toisiinsa (paperin syy ja meren sävy mukaan lukien), jotta kartan voi katkaista mistä pituuspiiristä tahansa ja näyttää Euroopan molemmissa päissä.
A6. Koko: vähintään 8192 × 3547 kuvapistettä, tavoite 12288 × 5321. Saa koostaa paloista, koska viitekuva sitoo paikat. PNG, häviötön.
A7. Projektiotiedosto pohja.json: leveys ja korkeus kuvapisteinä, vasemman reunan pituuspiiri, ylä- ja alareunan leveyspiiri, standardileveys.

OSA B: KORISTEET, NIUKASTI (erillisinä, läpinäkyvä tausta, PNG; sama muste ja laveeraus kuin pohjassa)
B1. Kompassiruusu (yksi, hillitty, ei kirjaimia ilmansuunnissa).
B2. Tyhjä nimikehys (kartussi) ja tyhjä selitekehys: koristeltu reuna, sisus tyhjää paperia. Teksti kirjoitetaan skriptillä.
B3. Ohut reunakehys kuvasuhteeseen 2,309 : 1.
Ei muita koristeita.

OSA C: KULKUTAPOJEN MERKIT, VÄRIT JA PYSÄHDYSTEN MERKIT
C1. Viisi kuvamerkkiä, jokainen omana 512 × 512 PNG:nä läpinäkyvällä taustalla: pieni kaiverrusvinjetti tummanruskealla musteella ja kevyellä laveerauksella, sivuprofiili, kulkusuunta oikealle, tunnistettava vielä 48 kuvapisteen kokoisena. Sama viivan paksuus ja sama mittakaava kaikissa. Ei tekstiä, ei numeroita.
    1 höyryveturi ja yksi vaunu (1870-luku) · 2 valtamerihöyrylaiva (savupiippu ja apupurjeet) · 3 purjealus (pieni kuunari) · 4 norsu, kantotuoli selässä · 5 purjekelkka (reki, jossa masto ja purje).
C2. Viisi väriä, yksi per kulkutapa: hillittyjä musteen sävyjä, jotka erottuvat selvästi toisistaan ja sekä maan että meren päällä. Värit heksalukuina tiedostoon varit.json. Tarkista skriptillä, että ne erottuvat myös puna-vihersokealle (simuloitu kuva mukaan). Väri ei ole ainoa tunniste: kulkutavan merkki on jokaisen osuuden vieressä.
C3. Reittiviiva: yksi ehjä musteviiva (terän paine vaihtelee hieman), vaakasuunnassa saumaton kaistale 2048 × 64, läpinäkyvä tausta, harmaasävy (väri lisätään skriptillä).
C4. Kolme pysähdysmerkkiä, 256 × 256 PNG läpinäkyvällä taustalla, samaa mustetta: 1 lähtö ja paluu (kaksoisrengas) · 2 pysähdys (täytetty rengas) · 3 läpikulku tai vaihtopaikka ilman pysähdystä (pieni ontto rengas). Ei rasteja, ei kirjaimia.

OSA D: VALMIIT KARTAT OMISTAJALLE (koostetaan skriptillä osista A–C)
REITTI: kirjan alkuperäinen reitti. TARKISTA SE KIRJAN TEKSTISTÄ (Jules Verne, Le Tour du monde en quatre-vingts jours, 1873; public domain, esimerkiksi Project Gutenberg) ennen piirtämistä: jokainen pysähdys, sen laji (pysähdys vai läpikulku) ja osuuden kulkutapa, luvun numero lähteeksi. Alla oleva luettelo on lähtökohta, ei tarkistettu lähde; jos kirja sanoo toisin, kirja voittaa, ja ero kerrotaan toimituksessa. Vain Foggin oma reitti (ei Passepartout'n erillistä matkaa Hongkongista Jokohamaan).
- Lontoo → Dover: juna · Dover → Calais: höyrylaiva · Calais → Pariisi → Torino → Brindisi: juna
- Brindisi → Suez → Aden → Bombay: höyrylaiva
- Bombay → radan pää (kirjan Kholby, keksitty kylä noin 80 km ennen Allahabadia): juna · radan pää → Allahabad: norsu · Allahabad → Benares → Kalkutta: juna
- Kalkutta → Singapore → Hongkong: höyrylaiva
- Hongkong → Shanghai: purjealus
- Shanghai → Nagasaki → Jokohama → San Francisco: höyrylaiva
- San Francisco → Sacramento → Ogden (Salt Lake City) → Fort Kearney (Nebraska): juna · Fort Kearney → Omaha: purjekelkka · Omaha → Chicago → New York: juna
- New York → Queenstown (nykyinen Cobh): höyrylaiva · Queenstown → Dublin: juna · Dublin → Liverpool: höyrylaiva · Liverpool → Lontoo: juna
Tiedot tiedostoon reitti.json (pysähdykset: järjestysnumero, kirjan nimi, nykyinen nimi, maa nyt, leveys, pituus, laji; osuudet: mistä, minne, kulkutapa, kirjan luku). Koordinaatit Natural Earthin paikkatiedoista.
PIIRTO: kartta katkaistaan niin, että se alkaa pituuspiiriltä 20°W ja jatkuu itään 400 astetta (Eurooppa näkyy molemmissa päissä): matka luetaan vasemmalta oikealle, Lontoosta Lontooseen. Jokainen osuus piirretään kulkutapansa värillä ehjällä musteviivalla, ja kulkutavan merkki on osuuden keskellä viivan vieressä. Merireitit ovat pehmeitä kaaria, jotka eivät kulje maan yli (Punainenmeri, Malakansalmi). Rautatieosuudet kulkevat nimettyjen paikkojen kautta, eivät suorana viivana meren yli.
D1. MAAILMA NIMINEEN (päätuote): pohja, kehys, kompassiruusu, reitti, pysähdysten merkit ja JOKAISEN pysähdyksen nimi merkin vieressä (suomenkielinen nimi kirjan ajan muodossa: Lontoo, Pariisi, Torino, Bombay, Kalkutta, Jokohama …). Nimet eivät peitä toisiaan eivätkä reittiä; ahtaassa kohdassa nimi siirretään sivuun ja yhdistetään merkkiin ohuella viivalla. Selitekehyksessä viisi riviä: merkki, värinäyte ja kulkutavan nimi (juna, höyrylaiva, purjealus, norsu, purjekelkka) sekä kolme pysähdysmerkkiä selityksineen (lähtö ja paluu, pysähdys, läpikulku). Nimikehyksessä otsikko: Maailman ympäri 80 päivässä – Phileas Foggin reitti. Ei vuosilukuja eikä päivämääriä.
D2. EUROOPAN SUURENNOS samalla tyylillä ja samoilla merkeillä: alue 12°W–20°E, 39°N–56°N (Queenstown, Dublin, Liverpool, Lontoo, Dover, Calais, Pariisi, Torino, Brindisi), nimet luettavina. Menomatka ja paluumatka samassa kuvassa.
D3. PYSÄHDYSLUETTELO tiedostona pysahdykset.md (taulukko järjestyksessä): numero, kirjan nimi, nykyinen nimi, maa nyt, pysähdys vai läpikulku, kulkutapa seuraavaan paikkaan, kirjan luku. Ei päivämääriä.
D4. Sama kuin D1 ilman tekstiä (ei nimiä, ei selitettä, ei otsikkoa), varalle myöhempää käyttöä varten.

TYYLIVIITTEET
- Pelin karttapallo: lähettäjä liittää kaksi kaappausta (Eurooppa ja koko maailma). Sama muste, sama paperi, sama värimaailma.
- Pelin karttaliite: assets/kartat/karttaliitteet/liite-maailmannayttely-1873.webp (aito kartta vuodelta 1873): viivan ja väritystavan malli.
- Vernen kirjan ensimmäisten painosten reittikartta (1870-luku, public domain) käy sommittelun malliksi. Sen tekstejä ja koristeita ei kopioida.

TYÖJÄRJESTYS JA TOIMITUS
1. Ensin yksi tyylikoe: D2:n alue (Eurooppa) täydellä tyylillä, reitti, nimet ja kaksi merkkiä (juna, höyrylaiva). Lähetä se ja odota kuittausta ennen koko maailmaa.
2. Sitten osat A–D. Enintään 2 ottoa per kuvamallin kuva; jos tyyli ei pysy, kerro mikä ei onnistunut.
3. Toimitus: D1, D2 ja D4 PNG:nä (D1 ja D2 myös JPG katselua varten), osat A–C PNG:nä, pohja.json, varit.json, reitti.json, pysahdykset.md, tarkistuskuva ja lyhyt luettelo (tiedosto, koko, mitä siinä on). Ei vesileimoja. Kuvamallina uusin käytössä oleva.

