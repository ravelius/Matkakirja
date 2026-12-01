# B2: museot, tiede, Wikimedia ja valokuvamittaus (3D-mallilähteet)

"ESTO" = ROBOTS KIELTAA tai KIELTO, kirjattu sellaisenaan. Sketchfab-lisenssi "None" tarkoittaa, että rajapinnan kenttä license on tyhjä; kaikissa tarkistetuissa tileissä tyhjä lisenssi osui yhteen isDownloadable=false:n kanssa (ei ladattavissa).

## A. Museot ja kulttuuriperintö

| Lähde | Mitä siellä on | Lisenssi | Haun tapa | robots / kielto | Arvio | Osoite, josta luin |
|---|---|---|---|---|---|---|
| Smithsonian 3D | 3D-kohteita; rajapinta ei kertonut määrää: molemmat kyselyt (online_media_type "3D Images" ja "3D Package") palauttivat rowCount 0 | EN SAANUT TARKISTETTUA (muistitieto: CC0-osuus on) | api.si.edu/openaccess/api/v1.0/search, DEMO_KEY (julkinen) | 3d.si.edu: ROBOTS KIELTAA (ClaudeBot); api.si.edu robots 404 | EN SAANUT TARKISTETTUA | api.si.edu/openaccess/api/v1.0/search?q=online_media_type:"3D Images"&api_key=DEMO_KEY&rows=1 |
| SMK Open (Tanska) | has_3d_file:true -> found 373 kohdetta (esim. Laokoon-gipsivalos KAS385) | Kohteen kenttä: "public_domain":true, "rights":"https://creativecommons.org/publicdomain/mark/1.0/" (PDM). SMK Open -sivun teksti ei näkynyt (JS), ehtoja ei luettu | api.smk.dk/api/v1/art/search/?keys=*&filters=[has_3d_file:true]; ei avainta | robots 404 (api), 200 (www), ei kieltoa | KÄY (PDM, kenttä kohteittain; tarkista jokaisen mallin kenttä) | api.smk.dk/api/v1/art/search/?keys=*&filters=[has_3d_file:true]&rows=1 |
| Cleveland Museum of Art | has_3d=1 EI suodata (total 68813 = koko kokoelma); 3D-malleja on Sketchfab-tilillä (ks. alla) | Sivulla: "made available under a Creative Commons Zero (CC0) designation" (kuvat ja data) | openaccess-api.clevelandart.org/api/artworks/ ; ei avainta | robots 200, ei kieltoa | KÄY (CC0, mutta 3D-tiedostot tilin kautta) | clevelandart.org/open-access ; rajapinta ks. vasen |
| Scan the World (MyMiniFactory) | ei luettu | EN SAANUT TARKISTETTUA (muistitieto: mallikohtainen) | - | ROBOTS KIELTAA (ClaudeBot) https://www.myminifactory.com/scantheworld/ | EN SAANUT TARKISTETTUA | - |
| Oliver Laric, threedscans.com | Yli 50 skannausta etusivulla: antiikkipatsaat, sfinksit, eläimet (Dépôt des sculptures de la Ville de Paris: Rhinocéros, Panther, Drameaudesert, Deux chiens de meute), Louvre, Carnavalet, Guimet, Wien, Innsbruck ym. | Lisenssilausetta EI löytynyt sivujen tekstistä (info-sivu, etusivu, kohdesivu "Download Scan"). EN SAANUT TARKISTETTUA (muistitieto: "free 3D scan archive", CC0-tyyppinen; ei varmistettu) | Ei rajapintaa; sivu per skannaus; ei avainta | robots 200, ei kieltoa | VAATII OMISTAJAN KORTIN (lisenssi varmistamatta) | threedscans.com/ ; /info/ ; /depot-des-sculptures-de-la-ville-de-paris/rhino/ |
| Europeana | - | EN SAANUT TARKISTETTUA (muistitieto: record API vaatii avaimen; avain on kielletty tässä tehtävässä) | api.europeana.eu/record/v2/search.json, AVAIN TARVITAAN (ei haettu) | pro.europeana.eu/page/search: HTTP 403 -> KIELTO, isäntä lukittu | EN SAANUT TARKISTETTUA | - |
| Paris Musées -kokoelmasivu | - | EN SAANUT TARKISTETTUA | - | ROBOTS KIELTAA (ClaudeBot) https://www.parismuseescollections.paris.fr/fr/les-collections-en-3d | EN SAANUT TARKISTETTUA (tili alla) | - |
| Finna (Suomi) | - | EN SAANUT TARKISTETTUA | api.finna.fi/v1/search | api.finna.fi: ROBOTS KIELTAA (suunnittelu-lukija); www.finna.fi/Content/terms: ROBOTS KIELTAA (ClaudeBot) | EN SAANUT TARKISTETTUA | - |
| Louvre (collections.louvre.fr) | Kokoelmatietokanta; 3D-malleista ei mainintaa luetussa tekstissä | CGU 4.1.2: tekstisisältö "Etalab Open Licence" (kaupallinen käyttö sallittu, lähde mainittava). Kuvien/toistojen käyttö: "granted against payment, at the rates practised by Rmn-GP" | - | robots 200, ei kieltoa | EI (kuvat/toistot maksullisia; vain teksti avointa) | collections.louvre.fr/en/page/cgu |

## B. Yliopistot ja tutkimus

| Lähde | Mitä siellä on | Lisenssi | Haun tapa | robots / kielto | Arvio | Osoite |
|---|---|---|---|---|---|---|
| Stanford 3D Scanning Repository | Bunny, Buddha, Lucy, Thai statue, Digital Michelangelo ym. | "such models or images are not to be used for commercial purposes, nor should they appear in a product for sale ... without our permission." Lisäksi: "Don't animate or morph them" (Buddha, lohikäärme, Thai, Lucy) | Suora sivu | robots 200, ei kieltoa | EI (kaupallinen kielletty ilman lupaa) | graphics.stanford.edu/data/3Dscanrep/ |
| CNR-ISTI VCG | Etusivu ei kerro 3D-aineistoista | EN SAANUT TARKISTETTUA | - | ei kieltoa | EN SAANUT TARKISTETTUA | vcg.isti.cnr.it/ |
| Archaeology Data Service | Arkeologisia aineistoja, mm. fotogrammetrinen Craw Stone | Lisenssi ei näkynyt etusivulla. EN SAANUT TARKISTETTUA | search-data (selain) | ei kieltoa | EN SAANUT TARKISTETTUA | archaeologydataservice.ac.uk/ |
Ei haettu pyyntöbudjetin takia: Musée Rodin, Digital Life, ffish.asia, cmn-monuments (EN SAANUT TARKISTETTUA).

## C. Avaruus ja tiede

| Lähde | Mitä siellä on | Lisenssi | Haun tapa | robots / kielto | Arvio | Osoite |
|---|---|---|---|---|---|---|
| NASA 3D Resources (GitHub) | Mallit, tekstuurit, kuvat NASA:n sisältä (avaruusalukset, planeetat) | README: "These assets are free and without copyright." Brand center: sisältöä voi käyttää "without needing explicit permission", NASA mainittava lähteenä; ei saa antaa vaikutelmaa NASA:n tuesta; logot ja NASA-henkilöt vaativat erillisen luvan | raw.githubusercontent.com/nasa/NASA-3D-Resources; ei avainta | 404 / 200, ei kieltoa | OSIN (KÄY avaruusaiheisiin; ei logoja, ei Pariisi-sisältöä) | raw.githubusercontent.com/nasa/NASA-3D-Resources/master/README.md ; nasa.gov/nasa-brand-center/images-and-media/ |
| ESA | - | EN SAANUT TARKISTETTUA (annettu osoite palautti 404; muistitieto: CC BY-SA IGO, ei varmistettu) | - | ei kieltoa | EN SAANUT TARKISTETTUA | esa.int/ESA_Multimedia/Copyright_Notice_Images (404) |
| NIH 3D | Bio- ja lääketieteellisiä malleja (molekyylit, anatomia); ei pelin aiheita | Lisenssiä ei löytynyt etusivulta. EN SAANUT TARKISTETTUA | 3d.nih.gov/discover | robots 404 | EI (aihe ei sovi) | 3d.nih.gov/ |

## D. Wikimedia

| Lähde | Mitä siellä on | Lisenssi | Haun tapa | robots / kielto | Arvio | Osoite |
|---|---|---|---|---|---|---|
| Commons 3D-luokat | EI LUETTU | EN SAANUT TARKISTETTUA | commons.wikimedia.org/w/api.php | ROBOTS KIELTAA (suunnittelu-lukija), koko kysely | EN SAANUT TARKISTETTUA | - |
| Wikidata P4896 | EI LUETTU (ei määrää, ei Pariisin kohteita) | EN SAANUT TARKISTETTUA | www.wikidata.org/w/api.php | ROBOTS KIELTAA (suunnittelu-lukija) | EN SAANUT TARKISTETTUA | - |

## E. Valokuvamittaus

| Lähde | Mitä siellä on | Lisenssi | Haun tapa | robots / kielto | Arvio | Osoite |
|---|---|---|---|---|---|---|
| Open Heritage 3D (CyArk ym.) | Kulttuuriperintökohteita (rakennukset, moskeijat); dataset ~25 Gt per kohde, lataus vaatii nimen, organisaation ja sähköpostin (linkit sähköpostilla), ei tiliä | FAQ: "License Type: Must be a Creative Commons license. The specific terms are set by the content owner." Eli mallikohtainen; CC BY vs NC -jakaumaa ei saatu | openheritage3d.org, ei rajapintaa luettu | robots 404 | OSIN (mallikohtainen CC; tiedostot valtavia raakadataa; ei suoraan peliin) | openheritage3d.org/faq |
| MorphoSource | - | EN SAANUT TARKISTETTUA | - | ROBOTS KIELTAA (suunnittelu-lukija) https://www.morphosource.org/ | EN SAANUT TARKISTETTUA | - |
| Polycam Explore | Sivu on JS-sovellus, tekstiä ei tullut (vain otsikko) | EN SAANUT TARKISTETTUA | - | robots 200 | EN SAANUT TARKISTETTUA | poly.cam/explore |

## Sketchfab-tilit (api.sketchfab.com/v3/models?user=<tili>&count=24; ei avainta)

modelCount saatiin vain Paris Musées -tilille (27), muille kirjattu vain 24 ensimmäistä ("seuraava sivu" = yli 24). "dl" = isDownloadable. Muoto: tili | näyttönimi | mallimäärä | lisenssijakauma | arvio.

| Tili | Näyttönimi | Mallit | 24 ensimmäisen lisenssit | Arvio |
|---|---|---|---|---|
| parismusees | Paris Musées | 27 | 20x CC Attribution, 4x ei lisenssiä (dl 20/24) | KÄY (CC BY; mm. Victor Hugo, Petit Palais -esineitä, Cybèle, Cosette; ei-lisensoidut hylättävä) |
| museesaintraymond | Musée Saint-Raymond (Toulouse) | 24+ | 21x CC0, 3x CC BY (dl 24/24) | KÄY (CC0; antiikin rooma: rintakuvat, Jupiter, Mercure; ei Pariisia) |
| clevelandart | Cleveland Museum of Art | 24+ | 17x CC0, 1x CC BY, 6x ei lisenssiä (dl 18/24) | KÄY (CC0; patsaita ja astioita, ei eurooppalaisia nähtävyyksiä) |
| artsmia | Minneapolis Institute of Art | 24+ | 15x CC BY-SA, 4x "Free Standard", 2x CC BY-NC-SA, 1x CC0, 2x ei lisenssiä | OSIN (valtaosa SA = ei kelpaa; "Free Standard" = oma lisenssi: VAATII OMISTAJAN KORTIN) |
| britishmuseum | The British Museum | 24+ | 13x CC BY-NC-SA, 11x ei lisenssiä | EI (NC-SA tai ei lisenssiä) |
| GlobalDigitalHeritage | Global Digital Heritage and GDH-Afrika | 24+ | 18x CC BY-NC, 3x CC BY, 3x ei lisenssiä | EI (pääosin NC) |
| geoffreymarchal | Geoffrey Marchal | 24+ | 19x "Standard", 4x CC BY-NC-SA, 1x "Editorial" | EI (Standard = Sketchfabin vakiolisenssi, ei kaupallista uudelleenkäyttöä) |
| rigsters | Rigsters | 24+ | 9x CC BY, 15x ei lisenssiä | OSIN (vain 9 CC BY; sekalaista taidetta) |
| francecollections | Rmn-Grand Palais | 24+ | 24x ei lisenssiä (dl 0/24) | EI (ei ladattavissa, ei lisenssiä) |
| nebulousflynn | Thomas Flynn | 24+ | 24x ei lisenssiä (dl 0) | EI |
| smk | smk | 2 | 2x CC BY (Wood_AXE, Stone_sword) | OSIN (vain 2 esinettä; tili voi olla eri kuin SMK:n museotili) |
| inrap | INRAP | 1 | 1x ei lisenssiä | EI |
| rmngp, nationalmuseumsweden, museovirasto, hes, virtualmuseums, noe-3d, thomasflynn | - | tuloksia 0 | tyhjä lista (tiliä ei ole tällä nimellä tai ei julkisia malleja) | ei tietoa |

## Tärkeimmät havainnot

1. CC0-patsaita ja -esineitä löytyy museoiden Sketchfab-tileiltä: Cleveland (17/24 CC0), Musée Saint-Raymond (21/24 CC0). Molemmat ladattavissa, mutta aiheena antiikki ja museoesineet, ei Pariisin nähtävyyksiä.
2. Pariisiin sopivin: Paris Musées -tili (20/24 CC BY, ladattavissa; Hugo, Cybèle, Cosette, Juliette Récamier) sekä threedscans.com (Dépôt des sculptures de la Ville de Paris: sarvikuono, pantteri, koirat; Louvre, Carnavalet), mutta threedscansin lisenssiä ei löytynyt sivuilta (VAATII OMISTAJAN KORTIN).
3. SMK Open: 373 kohdetta, kenttä public_domain:true + PDM, avoin rajapinta ilman avainta; avoin kokonaisuus, mutta tanskalaista sisältöä (Laokoon-valos).
4. NC/SA/oma lisenssi: British Museum (NC-SA), GDH (NC), Mia (pääosin SA), Marchal ("Standard"); Rmn-Grand Palais ja Flynn ilman lisenssiä; Stanford kieltää kaupallisen käytön; Louvren kuvat maksullisia.
5. Tyhjä lisenssikenttä Sketchfabissa = ei ladattavissa (kaikissa tileissä). Latausreitti (tili/avain) ratkaistava erikseen.
6. Estot: 3d.si.edu, Scan the World, Commons, Wikidata, MorphoSource, Finna (rajapinta ja ehdot), Paris Musées -kokoelmasivu, Europeana-sivu (403). Smithsonianin rajapinta: 0 3D-kohdetta.
