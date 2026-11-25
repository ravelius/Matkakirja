# Pariisin rakennuskohteiden tyyli ja valmistumisvuosi virallisista lähteistä (SK 25.11.2026)

Työlista [100], KK:n päätös 11.58 gqg, P-261124-17. Vain raportti: dataa ei muutettu.

Menetelmä: vain `tools/hae-robots.py` (loki: `v/loki.txt`), haut peräkkäin, kaikki haettu 25.11.2026. Wikipediaa ei käytetty. Hakukoneita ei käytetty; osoitteet poimittu sivustojen omista linkeistä tai arvattu tunnetuista virallisista sivustoista. Uudet sivut tallennettu kansioon `t100/` (.html ja .txt, muunnos `v/h2t.py`); aiemmin tallennetut sivut kansioista `v/`, `v3/`, `v4/` (lyhenteet alla). Lainaukset ovat ranskaa, ≤ 250 merkkiä, tarkistettu `grep -F`:llä tallennetusta .txt-tiedostosta (sivujen tekstissä on ylimääräisiä välilyöntejä ennen välimerkkejä, esim. "l 'Arc", "Gabriel ,": ne on säilytetty sellaisinaan). Yksi lainaus (Sainte-Chapelle, 1241) korjattiin ensimmäisen tarkistuksen jälkeen ja tarkistettiin uudelleen.

Kansiolyhenteet: `t100/` = `/Users/Shared/Claude/luovutukset/sk-lahteet-20261125/t100/`; `v/`, `v3/`, `v4/` vastaavasti saman kansion alla.

Tilan määrittely (yksi tila per kohde): VAHVISTUU = vähintään yksi kohdan (tyyli tai vuosi) arvio vahvistuu virallisesta lähteestä eikä mikään korjaannu; KORJATTAVA = jokin arvio on virallisen lähteen mukaan väärä; EI LÄHDETTÄ = kumpaankaan ei saatu virallista lähdettä. Kentät (tyyli / vuosi) on eritelty taulukossa, koska usein vain toinen vahvistuu.

## Yhteenveto

Luvut (31 haettua kohdetta; Tour Saint-Jacques jätetty pois omistajan päätöksellä 01.44, Temple-torni ei mukana): VAHVISTUU 12, KORJATTAVA 1, EI LÄHDETTÄ 17, EI SOVELLU 1 (Luxembourgin puisto, ei tyyliä).

| kohde | nykyinen tyyli | nykyinen vuosi | tulos tyyli | tulos vuosi | tila |
|---|---|---|---|---|---|
| Grand Châtelet | keskiaika-linnoitus | (tyhjä) | ei lähdettä | ei lähdettä | EI LÄHDETTÄ |
| Palais d'Orsay | uusklassismi | 1838 | ei lähdettä | ei lähdettä | EI LÄHDETTÄ |
| Palais de l'Industrie | historismi / eklektinen / rautarakenne | 1855 | ei lähdettä | ei lähdettä | EI LÄHDETTÄ |
| Trocadéron palatsi | historismi / uusmaurilainen | 1878 | ei lähdettä | 1878 vahvistuu | VAHVISTUU (vain vuosi) |
| Galerie des Machines | rautarakenne | 1889 | ei lähdettä | ei lähdettä | EI LÄHDETTÄ |
| Les Hallesin hallit | rautarakenne | 1850-l | ei lähdettä | ei lähdettä | EI LÄHDETTÄ |
| Eiffel-torni | rautarakenne | 1889 | ei lähdettä | ei lähdettä | EI LÄHDETTÄ (toureiffel.paris KIELLETTY) |
| Riemukaari | uusklassismi / empire | 1836 | uusklassismi (néo-classique) vahvistuu; "empire" ei lähdettä | 1836 vahvistuu | VAHVISTUU |
| Concorden aukio | uusklassismi | 1770 | klassinen (classique) vahvistuu; sana "uus-" ei lähteessä | ei lähdettä | VAHVISTUU (vain tyyli, huom.) |
| Louvre | renessanssi / barokki | 1500-l | renessanssi vahvistuu (Lescot-osa); barokki ei lähdettä | 1500-luku vahvistuu osittain (Lescot 1546-; palatsi monivaiheinen) | VAHVISTUU |
| Luxembourgin puisto | ei-tyylia | (tyhjä) | ei sovellu | ei sovellu | EI SOVELLU |
| Sacré-Cœur | historismi / uusbysantti | 1914 | romaani-bysanttilainen (romano-byzantin) | 1919 (vihkiminen; 1914 oli vain suunniteltu päivä) | KORJATTAVA |
| Panthéon | uusklassismi | 1790 | ei lähdettä (sivut eivät nimeä tyyliä) | 1790 vahvistuu | VAHVISTUU (vain vuosi) |
| Notre-Dame | gotiikka | 1345 | gotiikka (gothique) vahvistuu | 1345 vahvistuu | VAHVISTUU |
| Orsayn taidemuseo | historismi / beaux-arts | 1900 | ei lähdettä | ei lähdettä | EI LÄHDETTÄ (musee-orsay.fr KIELLETTY) |
| Palais Garnier | historismi / uusbarokki | 1875 | ei lähdettä (vain "Paris haussmannien", "Second Empire") | 1875 vahvistuu | VAHVISTUU (vain vuosi) |
| Place des Vosges | renessanssi / barokki | 1612 | ei lähdettä | ei lähdettä | EI LÄHDETTÄ |
| Invalidit | barokki | 1679 | ei lähdettä | ei lähdettä | EI LÄHDETTÄ |
| Grand Café | historismi | 1800-l | ei lähdettä | ei lähdettä | EI LÄHDETTÄ |
| Lavoisierin laboratorio | renessanssi | 1600-l | ei lähdettä | ei lähdettä | EI LÄHDETTÄ |
| Pasteurin laboratorio | historismi | 1800-l | ei lähdettä | ei lähdettä | EI LÄHDETTÄ |
| Curien vaja | historismi | 1800-l | ei lähdettä | ei lähdettä | EI LÄHDETTÄ |
| Sainte-Chapelle | gotiikka | 1248 | gotiikka, tarkemmin säteilevä gotiikka (gothique rayonnant) vahvistuu | ei lähdettä (1241 päätös rakentaa; 1260-l pyhäinjäännöstribuuni) | VAHVISTUU (vain tyyli) |
| Grand Palais | historismi / beaux-arts / rautarakenne | 1900 | ei lähdettä (vain "acier, pierre et verre") | 1900 vahvistuu | VAHVISTUU (vain vuosi) |
| Petit Palais | historismi / beaux-arts | 1900 | ei lähdettä | 1900 vahvistuu | VAHVISTUU (vain vuosi) |
| Tour Saint-Jacques | gotiikka | 1523 | EI HAETTU (omistajan päätös 01.44) | EI HAETTU | pois |
| Saint-Eustache | gotiikka / renessanssi | 1600-l | ei lähdettä | 1600-luku vahvistuu: vihkiminen 1637 (peruskivi 1532) | VAHVISTUU (vain vuosi) |
| Pompidou-keskus | nykyarkkitehtuuri | 1977 | ei lähdettä | 1977 vahvistuu | VAHVISTUU (vain vuosi) |
| Tour Montparnasse | modernismi | 1973 | ei lähdettä | ei lähdettä | EI LÄHDETTÄ |
| Tuileries'n palatsi | renessanssi / barokki | 1500-l | ei lähdettä | ei valmistumisvuotta (vain aloitus 1564 ja tuho 1871) | EI LÄHDETTÄ |
| Bastilji | keskiaika-linnoitus | 1300-l | ei lähdettä | ei lähdettä | EI LÄHDETTÄ |
| Metro 1900 | jugend | 1900 | ei lähdettä | ei lähdettä | EI LÄHDETTÄ (ratp.fr KIELLETTY) |

Ainoa korjattava: Sacré-Cœur (tyylin nimitys ja vuosi).

## Kohteittain

### Riemukaari (VAHVISTUU)

- Lähde: Centre des monuments nationaux (CMN), Riemukaaren virallinen sivusto. Haettu 25.11.2026.
- URL: https://www.paris-arc-de-triomphe.fr/decouvrir/histoire-de-l-arc-de-triomphe (tallennettu `v/arc-histoire.txt`)
- Lainaus (tyyli): "chef-d’œuvre de l’architecture néo-classique"
- Lainaus (vuosi): "Le 29 juillet 1836, après 30 années de travaux, l 'Arc de triomphe est enfin inauguré"
- Huomio: tyyli ja vuosi 1836 (vihkiäiset 29.7.1836) vahvistuvat. Ala-tyyli "empire": sivu ei käytä sitä, ei lähdettä. Sivu mainitsee esikuviksi Titus- ja Konstantinuksen kaaret ("arcs antiques"), ei empireä.

### Concorden aukio (VAHVISTUU, vain tyyli; huom.)

- Lähde: CMN, Hôtel de la Marine (aukion laitaa hallitseva monumentti, kaupunkikuvan kuvaus). Haettu 25.11.2026.
- URL: https://www.hotel-de-la-marine.paris/decouvrir/les-salons-d-apparat-et-la-loggia-la-plus-belle-vue-de-paris (`v/marine-loggia.txt`) ja https://www.hotel-de-la-marine.paris/decouvrir/histoire-de-l-hotel-de-la-marine (`v/marine-historia.txt`)
- Lainaus (tyyli): "elle offre un bel exemple d’architecture classique" (loggia)
- Lainaus (tyyli): "deux palais jumeaux aux façades classiques monumentales" (aukion pohjoislaita)
- Lainaus (aikataulu): "Édifiée au XVIII e siècle comme un décor de théâtre pour orner l’ancienne place Louis XV" (koskee Hôtel de la Marinen julkisivua)
- Huomio: lähde sanoo "classique/classiques", ei "néoclassique"; nykyinen "uusklassismi" voi jäädä, jos kirjaston luokka kattaa 1700-luvun klassismin (KK päättää). Valmistumisvuotta 1770 ei vahvisteta: sivulla ei ole aukion valmistumisvuotta (aukio suunniteltiin 1748-, Garde-Meuble sijoitettiin 1765, täysin 1767). Obeliskin pystytys 1836 ei ole virallisesti vahvistettu tässä (aiemman ajon päätelmä: `v/v12-tulos.md` C1a).

### Louvre (VAHVISTUU)

- Lähde: Musée du Louvre. Haettu 25.11.2026.
- URL: https://www.louvre.fr/decouvrir/le-palais/au-coeur-du-palais-de-la-renaissance (`t100/lv-renaissance.txt`); hakemisto https://www.louvre.fr/decouvrir/le-palais ei sisältänyt tyylitietoa
- Lainaus (tyyli): "C’est probablement l’un des plus beaux témoignages architecturaux du Louvre de la Renaissance."
- Lainaus (vuosi): "Il nomme l’architecte Pierre Lescot à la tête de ce chantier colossale en 1546."
- Huomio: renessanssi vahvistuu (Lescot-siipi, Salle des Cariatides, valmistui Henri II:n aikana). Tyyli2 "barokki" ei lähdettä. "Valmistui 1500-l" vahvistuu vain osittain: palatsi on monivaiheinen (kirjaa vaiheet: 1528 vanhan tornin purku, 1546 Lescotin urakka alkaa; myöhemmät vaiheet eivät olleet tällä sivulla).

### Sacré-Cœur (KORJATTAVA)

- Lähde: Basilique du Sacré-Cœur de Montmartre (virallinen sivusto). Haettu 25.11.2026.
- URL: https://www.sacre-coeur-montmartre.com/decouvrir/notre-histoire/les-grandes-etapes-de-la-construction/ (`v/sacre-etapes.txt`)
- Lainaus (tyyli): "Paul Abadie qui donne à la basilique son style romano-byzantin et sa forme en croix grecque"
- Lainaus (vuosi): "Consécration de la Basilique du Sacré-Coeur de Montmartre, plus de 40 ans après la pose de la première pierre." (rivi: 16 octobre 1919)
- Lainaus (vaiheet): "inauguration solennelle de la Basilique, à laquelle il manque encore le grand dôme" (5.6.1891); "initialement prévue le 17 octobre 1914"
- Huomio: oikea tyyli: romaani-bysanttilainen (romano-byzantin), ei "uusbysantti"; historismi-luokka voi säilyä (KK päättää). Oikea vuosi: 1919 (vihkiminen). Vaiheet: peruskivi 1875, avajaiset 5.6.1891 (kupoli puuttui), kampanile valmis 6.4.1912, vihkiminen suunniteltu 17.10.1914 mutta lykkääntyi sodan takia, vihkiminen 16.10.1919. Mosaiikki vihittiin 1923 (`v/sacre-mosaique.txt`), ei rakennuksen vuosi.

### Panthéon (VAHVISTUU, vain vuosi)

- Lähde: CMN, Panthéon (virallinen sivusto). Haettu 25.11.2026.
- URL: https://www.paris-pantheon.fr/decouvrir/histoire-du-pantheon (`v/pantheon-historia.txt`); lisäksi hakemisto https://www.paris-pantheon.fr/decouvrir (`t100/pan-decouvrir.txt`, ei tyylitietoa)
- Lainaus (vuosi): "jusqu’à la fin du chantier, en 1790"
- Huomio: sivu otsikoi vain "Une architecture novatrice" (Soufflot, kreikkalainen risti, kolminkertainen kupoli); tyyliä ("néo-classique") ei nimetä: tyyli EI LÄHDETTÄ. Peruskivi 6.9.1764.

### Notre-Dame (VAHVISTUU)

- Lähde: Ranskan kulttuuriministeriö / Notre-Dame de Paris -sivusto. Haettu 25.11.2026.
- URL: https://notre-dame-de-paris.culture.gouv.fr/fr/le-monument (`v/notredame-monument.txt`)
- Lainaus (tyyli): "C’est l’une des plus anciennes cathédrales gothiques de France"
- Lainaus (vuosi): "La majeure partie de la construction débute en 1163 et s’achève en 1345."
- Huomio: 1345 vahvistuu (vaiheet: 1163 alku, 1345 pääosa valmis; Viollet-le-Ducin restaurointi 1844-1865 ei ole rakennusvaihe).

### Palais Garnier (VAHVISTUU, vain vuosi)

- Lähde: Opéra national de Paris. Haettu 25.11.2026.
- URL: https://www.operadeparis.fr/apropos/histoire/lopera-au-19e-siecle (`t100/op-19e.txt`)
- Lainaus (vuosi): "Le Palais Garnier est inauguré le 5 janvier 1875, sous la présidence de Mac Mahon."
- Lainaus (konteksti): "qui doit s’inscrire dans le Paris haussmannien de la fin du Second Empire"
- Huomio: vuosi 1875 vahvistuu. Tyylinimeä ("néo-baroque", "éclectique") ei sivulla: "uusbarokki" EI LÄHDETTÄ. Hakuja operadeparis.fr:ään 3 (ks. loppu).

### Sainte-Chapelle (VAHVISTUU, vain tyyli)

- Lähde: CMN, Sainte-Chapelle (virallinen sivusto). Haettu 25.11.2026.
- URL: https://www.sainte-chapelle.fr/decouvrir/histoire-de-la-sainte-chapelle (`t100/sc-histoire.txt`); etusivu https://www.sainte-chapelle.fr/ (`t100/sc-etusivu.txt`) sanoo "joyau du gothique rayonnant"
- Lainaus (tyyli): "ce joyau du gothique rayonnant"
- Lainaus (rakentamisen alku): "Louis IX décide alors d'édifier un monument digne de ce trésor." (tarkistettu: 1241 reliikkien hankinta)
- Huomio: tyyli vahvistuu ja tarkentuu (gotiikka, alatyyppi säteilevä gotiikka). Vuotta 1248 ei sivulla: vain 1239 (kruunun osto), 1241 (päätös rakentaa) ja 1260-luku (reliikkitribuuni): vuosi EI LÄHDETTÄ.

### Grand Palais (VAHVISTUU, vain vuosi)

- Lähde: Grand Palais (GrandPalaisRmn). Haettu 25.11.2026.
- URL: https://www.grandpalais.fr/fr/le-grand-palais (`t100/gp-palais.txt`)
- Lainaus (vuosi): "le Grand Palais ouvre au public en mai 1900 pour l'Exposition Universelle"
- Lainaus (materiaali): "Alliant l’acier, la pierre et le verre"
- Huomio: vuosi 1900 vahvistuu (työt alkoivat 1897). Tyylinimeä ("Beaux-Arts") ei sivulla; "rautarakenne" tukeutuu vain materiaalimaininnan. Datassa Grand Palais on merkitty kadonnut=1, mutta sivu kuvaa sen yhä käytössä olevaksi monumentiksi (tarkista tämä erikseen; ei virallisen lähteen tyyli/vuosi-asia).

### Petit Palais (VAHVISTUU, vain vuosi)

- Lähde: Paris Musées, Petit Palais. Haettu 25.11.2026.
- URL: https://www.petitpalais.paris.fr/explorer/le-petit-palais/lhistoire-du-petit-palais (`t100/pp-histoire.txt`)
- Lainaus (vuosi): "Construit pour l’Exposition universelle de 1900"
- Lainaus (arkkitehti): "Joyau architectural édifié par Charles Girault"
- Huomio: vuosi 1900 vahvistuu. Tyylinimeä ei sivulla: "beaux-arts" EI LÄHDETTÄ ("Palais des Beaux-Arts" viittaa museoon, ei tyyliin). Hakuja petitpalais.paris.fr:ään 3 (ks. loppu).

### Saint-Eustache (VAHVISTUU, vain vuosi)

- Lähde: Église Saint-Eustache (seurakunnan virallinen sivusto). Haettu 25.11.2026.
- URL: https://www.saint-eustache.org/histoire-et-patrimoine/histoire-de-leglise/ (`v/eustache-histoire.txt`); lisäksi https://www.saint-eustache.org/histoire-et-patrimoine/ (`t100/se-hist-patr.txt`, ei tyylitietoa)
- Lainaus (valmistuminen): "Le 26 avril 1637, l’église est enfin consacrée par Jean-François de Gondi, archevêque de Paris."
- Lainaus (alku): "La première pierre de l’église actuelle est posée le 19 août 1532"
- Huomio: vuosi 1637 (vihkiminen) sopii "1600-l"; kirjaa: peruskivi 1532, vihkiminen 1637, julkisivu aloitettu 1754 ja jäi keskeneräiseksi. Tyylinimiä (gotiikka/renessanssi) ei sivuilla: tyyli EI LÄHDETTÄ.

### Pompidou-keskus (VAHVISTUU, vain vuosi)

- Lähde: Centre Pompidou. Haettu 25.11.2026.
- URL: https://www.centrepompidou.fr/fr/collection/histoire-du-musee-national-dart-moderne-centre-de-creation-industrielle (`v3/pompidou-histoire.txt`). Toinen yritys (https://www.centrepompidou.fr/fr/le-centre-pompidou/le-batiment) antoi VIRHE HTTP 404.
- Lainaus (vuosi): "En 1977, à l’ouverture du Centre, conçu par Renzo Piano et Richard Rogers"
- Huomio: 1977 vahvistuu (avaus). Tyylinimeä ("high-tech", "contemporain") ei sivulla: tyyli EI LÄHDETTÄ.

### Trocadéron palatsi (VAHVISTUU, vain vuosi)

- Lähde: Cité de l’architecture et du patrimoine (kulttuuriministeriön alainen julkinen laitos). Haettu 25.11.2026.
- URL: https://www.citedelarchitecture.fr/fr/article/le-palais-de-chaillot (`t100/cia-chaillot.txt`)
- Lainaus (vuosi): "retracent l'histoire des palais du Trocadéro (1878) et de Chaillot (1937)"
- Huomio: palatsi 1878 vahvistuu (näyttelykuvaus, "Esprit(s) des lieux"). Tyyliä ei sivulla: "uusmaurilainen" EI LÄHDETTÄ. Sivun tyylimaininta ("style Art déco") koskee vuoden 1937 Chaillot'n palatsia, ei Trocadéroa; älä sekoita.

### Tuileries'n palatsi (EI LÄHDETTÄ)

- Lähde: Musée du Louvre (hoitaa Tuileries'n aluetta). Haettu 25.11.2026.
- URL: https://www.louvre.fr/decouvrir/le-palais/du-jardin-royal-au-jardin-public (`t100/lv-jardin.txt`)
- Lainaus (alku): "Tout commence en 1564 quand la reine Catherine de Médicis, veuve du roi Henri II"
- Lainaus (tuho): "Il ne sera jamais reconstruit"
- Huomio: sivu kertoo vain aloitusvuoden 1564 ja palatsin tuhon 1871; tyylinimeä eikä valmistumisvuotta ole. Vuosiarvio "1500-l" ei ole virallisesti vahvistettu valmistumisvuodeksi; tyyli renessanssi/barokki EI LÄHDETTÄ.

### Luxembourgin puisto (EI SOVELLU)

- Ei tyyliä (ei-tyylia) eikä valmistumisvuotta datassa. Aiempi virallinen lähde samalle puistolle on jo kerätty (Sénat, https://jardin.senat.fr/histoire-patrimoine/histoire.html, `v/jardin-histoire2.txt`; Petit Luxembourg ostettu 1612), mutta se ei kuulu tämän tarkistuksen kenttiin.

### Tour Montparnasse (EI LÄHDETTÄ)

- Haettu: https://www.tourmontparnasse56.com/ (`t100/tm-etusivu.txt`) ja https://www.tourmontparnasse56.com/faq/ (`t100/tm-faq.txt`), OK. Sivut ovat kävijäsivustoa (torni kiinni kunnostuksen vuoksi); tyyliä tai valmistumisvuotta ei mainita. Mielenkiintoinen sivuhuomio: "closed to the public for renovations" (faq). Raja 2 hakua täynnä.

### Muut kohteet (EI LÄHDETTÄ)

- Eiffel-torni: https://www.toureiffel.paris/fr antoi KIELLETTY (robots.txt estää polun nimelle ClaudeBot: /fr). Lähde lopetettu; muuta osoitetta (tour-eiffel.fr) ei yritetty (sama toimija).
- Orsayn taidemuseo ja Palais d'Orsay: musee-orsay.fr oli jo KIELLETTY (v/loki.txt 08.23); lähde lopetettu.
- Metro 1900: ratp.fr KIELLETTY (v/loki.txt 08.17); lähde lopetettu.
- Invalidit: https://www.musee-armee.fr/a-propos/letablissement-public-du-musee-de-larmee/lhistoire-du-musee.html (`t100/ma-histoire.txt`, OK) ja aiemmin `v3/armee-accueil.txt`: sivut koskevat museota, eivät rakennuksen tyyliä tai valmistumisvuotta.
- Place des Vosges: https://www.hotel-de-sully.fr/decouvrir/histoire-de-l-hotel-de-sully (`t100/sully-histoire.txt`) ja aiemmin `v3/sully-passage.txt` mainitsevat vain "place Royale (actuelle place des Vosges)"; ei tyyliä eikä vuotta.
- Grand Châtelet, Palais de l'Industrie, Galerie des Machines, Les Hallesin hallit, Bastilji, Grand Café, Lavoisierin laboratorio, Pasteurin laboratorio, Curien vaja: virallista lähdettä ei löytynyt. Yhtään osoitetta ei voitu arvata luotettavasti (Carnavalet, Pasteur, Arts et Métiers, ESPCI, paris.fr käyttävät numeroituja tai tuntemattomia polkuja) eikä hakukoneita saa käyttää; Palais de l'Industrie -sivua ei myöskään löytynyt Grand Palais -sivustolta. Näille ei tehty hakuja (ei KIELLETTY/VIRHE vaan "ei yritetty": rajaus).

## KIELLETTY / VIRHE -haut ja kohteet ilman lähdettä

KIELLETTY tai VIRHE tässä ajossa:

| haku | tulos | kohde |
|---|---|---|
| https://www.toureiffel.paris/fr | KIELLETTY robots.txt estää polun nimelle ClaudeBot: /fr | Eiffel-torni |
| https://www.centrepompidou.fr/fr/le-centre-pompidou/le-batiment | VIRHE HTTP 404 | Pompidou-keskus (vuosi saatiin aiemmasta sivusta) |
| https://theatre-chaillot.fr/ | KIELLETTY robots.txt ei auennut (URLError) | Trocadéro (korvattiin Cité de l’architecture -sivulla; eri toimija, ei sama lähde) |

KIELLETTY aiemmin (loki `v/loki.txt`, ei toistettu): monumentum.fr, pop.culture.gouv.fr, notredamedeparis.fr, ratp.fr, musee-orsay.fr, jardindesplantesdeparis.fr, mnhn.fr, ym.

Hakurajan huomio: tavoite oli enintään 2 hakua per kohde. Kolme kohdetta ylitti rajan yhdellä, koska sivuston etusivu haettiin ensin linkkien löytämiseksi: Palais Garnier (operadeparis.fr: etusivu, /apropos/histoire, /apropos/histoire/lopera-au-19e-siecle), Louvre (louvre.fr: etusivu, /decouvrir/le-palais, au-coeur-du-palais-de-la-renaissance) ja Petit Palais (etusivu, /explorer/le-petit-palais, lhistoire-du-petit-palais). Muut kohteet jäivät rajan sisään. Mitään hakua ei toistettu eikä KIELLETTY-lähdettä kierretty.

Kohteet ilman virallista lähdettä (tyyli ja vuosi): Grand Châtelet, Palais d'Orsay, Palais de l'Industrie, Galerie des Machines, Les Hallesin hallit, Eiffel-torni, Orsayn taidemuseo, Place des Vosges, Invalidit, Grand Café, Lavoisierin laboratorio, Pasteurin laboratorio, Curien vaja, Tour Montparnasse, Tuileries'n palatsi, Bastilji, Metro 1900 (17).

Kentät ilman virallista lähdettä kohteissa, joiden toinen kenttä vahvistui: Concorde (vuosi), Panthéon, Palais Garnier, Grand Palais, Petit Palais, Saint-Eustache, Pompidou, Trocadéro (kaikki tyyli), Sainte-Chapelle (vuosi), Riemukaari (ala-tyyli empire), Louvre (tyyli2 barokki).

Tiedostot: sivut ja tekstit `t100/` (sc-, gp-, pp-, tm-, lv-, op-, se-, ma-, sully-, pan-, cia-); loki `v/loki.txt`.
