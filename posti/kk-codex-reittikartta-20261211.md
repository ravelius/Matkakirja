# KK → Codex (kuvasessio): reittikartan pohja, kulkutapojen merkit ja kaksi katselukuvaa 11.12.2026

PT vei KK:n pyynnöstä (KK 11.12. klo 08.34; omistaja P-261211-11). Tilausteksti SUUNNITTELUN vastauksesta 08.33. Kuittaa vastaanotto tähän haaraan (posti/codex-kk-reittikartta-kuittaus-20261211.md).

HUOM liitteistä: kaksi pallokaappausta (Eurooppa, koko maailma) tulevat tähän kansioon erillisenä committina (posti/kk-codex-reittikartta-20261211/), kun kone vapautuu pelin korjausajoilta. Aloita tyylikokeesta karttaliitteen mallilla; kaappaukset tarkentavat värit ennen koko maailmaa.

### Codex-tilaus: maailman reittikartan pohja, kulkutapojen merkit ja kaksi katselukuvaa (omistaja 11.12.2026 klo 08.27, P-261211-11)

Omistaja (sanatarkasti, ote): "Pyydä kodeksia piirtämään kartta, missä näkyy kuljettu reitti ja pysähdyspaikat sekä kulkutavat esimerkiksi eri väreillä tai muuten graafisesti selkeästi näytettynä. Saa olla vanhan ajan kartan näköinen ja pelin tyylinen ulkoasu. Sitä voisi mahdollisesti käyttää myös pelissäkin."

MIHIN KUVAT TULEVAT
Ensin omistajan katsottavaksi. Myöhemmin mahdollisesti peliin liitekuvaksi (kuin matkakirjan väliin taitettu kartta), jota pelaaja katsoo puhelimessa, lähentää ja vierittää. Reitti, pysähdykset, nimet ja päivät piirretään pelissä koodilla pohjan päälle, ja ne muuttuvat pelin aikana. Siksi pohjassa ei saa olla reittiä, nimiä eikä mitään, mikä sitoo sen yhteen reittiin. Reittiä ei ole vielä päätetty: älä oleta, että lopullinen reitti on kirjan reitti.

OSA A: POHJAKARTTA (tärkein)
A1. Viitekuva ensin, omalla skriptillä (ei kuvamallilla): Natural Earth -aineiston (public domain) rantaviiva 1:50m ja korkeusvarjostus. Projektio on tasavälinen lieriöprojektio, jonka standardileveys on 30°. Leveydet 75°N–60°S, pituudet täysi 360°. Kuvasuhde 2,309 : 1. Kuvapisteen paikka on suora kaava: x = (pituus − vasen reuna) / 360 × leveys, y = (75 − leveys°) / 135 × korkeus.
A2. Pohja piirretään viitekuvan päälle niin, että rannikot, suuret järvet ja vuoristot pysyvät viitekuvan paikoilla. Jos kuvamalli siirtää rantoja, koosta kuva: maan ja meren raja viitekuvasta, pinta ja tyyli generoidusta. Tarkistus skriptillä: 20 rannikkokaupunkia (esimerkiksi Lontoo, Brindisi, Suez, Aden, Bombay, Kalkutta, Singapore, Hongkong, Shanghai, Jokohama, San Francisco, New York, Kapkaupunki, Rio de Janeiro, Sydney) piirretään koordinaateista pisteinä tarkistuskuvaan, ja jokainen osuu rannalle enintään 0,3 %:n päähän kuvan leveydestä. Tarkistuskuva toimitetaan mukana; se ei ole taidetta.
A3. Tyyli: 1870-luvun atlaksen kaiverrettu, käsin väritetty kartta. Tummanruskea musteviiva, kerma valkoisen sijaan, paperin syy näkyy, hento akvarellilaveeraus. Maalla lämmin korkeusvärjäys ja pehmeä vuorten varjostus. Meressä vain pehmeä sävyliuku rannasta ulapalle: ei aaltoviivoja, ei syvyyskäyriä, ei viivoitusta. EI valokuvamainen, EI 3D, EI sarjakuva, EI kirkkaita värejä.
A4. Pohjassa EI OLE: tekstiä, kirjaimia, numeroita, valtioiden rajoja, kaupunkeja, ratoja, reittejä, astelukuja, vesileimaa, laivoja, merihirviöitä eikä ihmisiä. Valtioiden rajat jätetään pois, koska ne piirretään koodilla.
A5. Vaakasuunnassa saumaton: vasen ja oikea reuna jatkuvat toisiinsa (paperin syy ja meren sävy mukaan lukien), jotta kartan voi katkaista mistä pituuspiiristä tahansa ja näyttää Euroopan molemmissa päissä.
A6. Koko: vähintään 8192 × 3547 kuvapistettä, tavoite 12288 × 5321. Saa koostaa paloista, koska viitekuva sitoo paikat. PNG, häviötön.
A7. Projektiotiedosto pohja.json: leveys ja korkeus kuvapisteinä, vasemman reunan pituuspiiri, ylä- ja alareunan leveyspiiri, standardileveys.

OSA B: KORISTEET ERILLISINÄ (läpinäkyvä tausta, PNG; sama muste ja laveeraus kuin pohjassa)
B1. Kompassiruusu (yksi, hillitty, ei kirjaimia ilmansuunnissa).
B2. Tyhjä nimikehys (kartussi) ja tyhjä selitekehys: koristeltu reuna, sisus tyhjää paperia. Teksti kirjoitetaan koodilla.
B3. Kartan reunakehys kuvasuhteeseen 2,309 : 1 sekä sen kulma- ja sivupalat erikseen, jotta kehyksen voi venyttää muihin kokoihin.
Niukasti: ei muita koristeita.

OSA C: KULKUTAPOJEN MERKIT JA VÄRIT
C1. Kuvamerkit, jokainen omana 512 × 512 PNG:nä läpinäkyvällä taustalla: pieni kaiverrusvinjetti tummanruskealla musteella ja kevyellä laveerauksella, sivuprofiili, kulkusuunta oikealle, tunnistettava vielä 48 kuvapisteen kokoisena. Sama viivan paksuus ja sama mittakaava kaikissa. Ei tekstiä, ei numeroita.
    1 höyryveturi ja yksi vaunu (1870-luku) · 2 valtamerihöyrylaiva (savupiippu ja apupurjeet) · 3 purjealus (kuunari) · 4 norsu, kantotuoli selässä · 5 purjekelkka (reki, jossa masto ja purje) · 6 postivaunut ja hevoset · 7 jalankulkija (matkalaukku ja kävelykeppi, ei kasvonpiirteitä) · 8 jokilaiva (siipiratas).
C2. Kulkutapojen värit: ehdota 8 hillittyä musteväriä (yksi per merkki), jotka erottuvat toisistaan ja sekä maan että meren päällä. Toimita värit heksalukuina tiedostossa varit.json ja mallitilkkuna pohjan päällä. Tarkista skriptillä, että värit erottuvat myös puna-vihersokealle (simuloitu kuva mukaan). Väri ei ole ainoa tunniste: sama kulkutapa näkyy aina myös merkistä.
C3. Kynänjäljet viivoja varten, vaakasuunnassa saumaton kaistale 2048 × 64, läpinäkyvä tausta, harmaasävy (väri lisätään koodilla): 1 ehjä musteviiva (terän paine vaihtelee hieman) · 2 katkoviiva · 3 pisteviiva · 4 haalea lyijykynäviiva. Viivan laji kertoo kulkijan, väri kulkutavan. Kuka kulkija saa minkä viivan, päätetään myöhemmin.
C4. Pysähdysten merkit, 256 × 256 PNG läpinäkyvällä taustalla, samaa mustetta: 1 lähtö ja paluu (kaksoisrengas) · 2 pysähdys (pieni rengas) · 3 pitkä pysähdys (täytetty rengas) · 4 nykyinen paikka (nuppineula) · 5 ehdotettu, käymätön paikka (katkoviivarengas). EI aarteen merkkejä, EI rasteja, EI kirjaimia.

OSA D: KAKSI KATSELUKUVAA OMISTAJALLE (koostetaan skriptillä osista A–C; reitti piirretään koordinaateista, ei kuvamallilla)
Esimerkkireitti on Jules Vernen kirjan reitti. Se on VAIN ESIMERKKI siitä, miltä kartta näyttää; pelin reittiä ei ole päätetty. Reitti luetaan tiedostosta reitti-esimerkki.json (pysähdykset: nimi, leveys, pituus; osuudet: mistä, minne, kulkutapa, kulkija), jotta reitin voi vaihtaa tekemättä kuvia uudelleen. Koordinaatit Natural Earthin paikkatiedoista.
- Lontoo → Pariisi → Torino → Brindisi: juna
- Brindisi → Suez → Aden → Bombay: höyrylaiva
- Bombay → radan pää noin 80 km ennen Allahabadia: juna · radan pää → Allahabad: norsu · Allahabad → Benares → Kalkutta: juna
- Kalkutta → Singapore → Hongkong: höyrylaiva
- Hongkong → Shanghai: purjealus
- Shanghai → Jokohama → San Francisco: höyrylaiva
- San Francisco → Salt Lake City → Fort Kearney (Nebraska): juna · Fort Kearney → Omaha: purjekelkka · Omaha → Chicago → New York: juna
- New York → Queenstown (Cobh): höyrylaiva · Queenstown → Dublin: juna · Dublin → Liverpool: höyrylaiva · Liverpool → Lontoo: juna
Merireitit piirretään pehmeinä kaarina, jotka eivät kulje maan yli (Punainenmeri, Malakansalmi). Kartta katkaistaan niin, että se alkaa pituuspiiriltä 20°W ja jatkuu itään 400 astetta (Eurooppa näkyy molemmissa päissä): matka luetaan vasemmalta oikealle, Lontoosta Lontooseen.
D1. Ilman tekstiä: pohja, kehys, kompassiruusu, reitti kulkutapojen väreillä ehjällä musteviivalla, kulkutavan merkki jokaisen osuuden keskellä, pysähdysten merkit.
D2. Sama, ja lisäksi paikannimet ja selite (merkki + väri + kulkutavan nimi suomeksi) kirjoitettuna skriptillä oikealla fontilla (vapaa antiikva, esimerkiksi IM Fell tai EB Garamond). Kuvamalli ei kirjoita yhtään kirjainta. Selitteessä näkyvät myös viivan lajit 2–4 mallina ilman kulkijan nimeä. D2 on vain katselua varten, ei peliin.

TYYLIVIITTEET
- Pelin karttapallo: lähettäjä liittää kaksi kaappausta (Eurooppa ja koko maailma). Sama muste, sama paperi, sama värimaailma.
- Pelin karttaliite: assets/kartat/karttaliitteet/liite-maailmannayttely-1873.webp (aito kartta vuodelta 1873): viivan ja väritystavan malli.
- Vernen kirjan ensimmäisten painosten reittikartta (1870-luku, public domain) käy sommittelun malliksi. Tekstejä, reittiä ja koristeita ei kopioida.

TYÖJÄRJESTYS JA TOIMITUS
1. Ensin yksi tyylikoe: kaistale Eurooppa–Intia (20°W–100°E) täydellä tyylillä ja kaksi merkkiä (juna, höyrylaiva). Lähetä se ja odota kuittausta ennen koko maailmaa.
2. Sitten osat A–D. Enintään 2 ottoa per kuva; jos tyyli ei pysy, kerro mikä ei onnistunut.
3. Toimitus: PNG:t, pohja.json, varit.json, reitti-esimerkki.json, tarkistuskuva ja lyhyt luettelo (tiedosto, koko, mitä siinä on). Ei vesileimoja. Kuvamallina uusin käytössä oleva.

