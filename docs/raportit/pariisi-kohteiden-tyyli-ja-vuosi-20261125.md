# Pariisin rakennuskohteiden tyyli ja valmistumisvuosi virallisista lähteistä (SK 25.11.2026)

Työlista [100], KK:n päätös 11.58 gqg, P-261124-17. Vain raportti: dataa ei muutettu.

Menetelmä: vain `tools/hae-robots.py` (loki: `v/loki.txt`), haut peräkkäin, kaikki haettu 25.11.2026. Wikipediaa ei käytetty. Hakukoneita ei käytetty; osoitteet poimittu sivustojen omista linkeistä tai arvattu tunnetuista virallisista sivustoista. Uudet sivut tallennettu kansioon `t100/` (.html ja .txt, muunnos `v/h2t.py`); aiemmin tallennetut sivut kansioista `v/`, `v3/`, `v4/` (lyhenteet alla). Lainaukset ovat ranskaa, ≤ 250 merkkiä, tarkistettu `grep -F`:llä tallennetusta .txt-tiedostosta (sivujen tekstissä on ylimääräisiä välilyöntejä ennen välimerkkejä, esim. "l 'Arc", "Gabriel ,": ne on säilytetty sellaisinaan). Yksi lainaus (Sainte-Chapelle, 1241) korjattiin ensimmäisen tarkistuksen jälkeen ja tarkistettiin uudelleen.

Kansiolyhenteet: `t100/` = `/Users/Shared/Claude/luovutukset/sk-lahteet-20261125/t100/`; `v/`, `v3/`, `v4/` vastaavasti saman kansion alla.


## Yhteenveto

**Vertailupohja:** nykyinen data on `docs/kohteet-tyyli/pariisi.json` (main 24.11.2026, PR 7555, 7556, 7558, 7580, 7583; 32 kohdetta; KK 12.22, 12.26, 12.33, 12.47). Aiempi luonnos vertasi apulaisen arvioihin (suunnitelman liite `data/kohteet-luokiteltu.tsv`), mikä oli väärä pohja; sarakkeet on korjattu jsonin arvoihin. Dataan ei koskettu: "muutos jsoniin" on ehdotus, ja kirjaus tehdään omana PR:nä KK:n sanalla.

**Luvut (31 kohdetta, Tour Saint-Jacques jätetty pois omistajan päätöksellä 01.44):** haettu 21, EI YRITETTY 9 (Grand Châtelet, Palais de l'Industrie, Galerie des Machines, Les Hallesin hallit, Bastilji, Grand Café, Lavoisierin, Pasteurin ja Curien kohteet: virallista osoitetta ei voitu päätellä eikä arvata), EI SOVELLU 1 (Luxembourgin puisto, ei haettu). Haetuista 21 (V6-korjauksen jälkeen, ks. Luvut V6): VAHVISTUU 0, OSITTAIN 5 (Notre-Dame, Riemukaari, Sacré-Cœur, Panthéon, Sainte-Chapelle), EI VAHVISTU 6 (avaus-, vihkimis- tai näyttelyvuosi: Trocadéro, Garnier, Grand Palais, Petit Palais, Pompidou; sekä Louvre, jonka lähde koskee vain Lescot-siipeä). Ennen V6:ta VAHVISTUU oli 11 (tyyli ja/tai vuosi). EROAA JSONISTA 1 (Saint-Eustache, vuosi), EI LÄHDETTÄ 9 (haettu, ei löytynyt tai KIELLETTY: Palais d'Orsay, Eiffel-torni, Orsayn museo, Place des Vosges, Invalidit, Tour Montparnasse, Tuileries, Metro 1900, Concorden aukio). KORJATTAVA 0: Sacré-Cœurin tyyli on jsonissa jo romano-bysanttilainen samasta lähteestä, eikä sivu sano valmistumisvuotta (1919 on vihkiminen). Temple-torni (jsonissa, 1240–, purettu 1808) ei ole tässä tarkistuksessa: omistajan päätös 01.44 (Tour Saint-Jacques ja Temple-torni pois).

**Luvut V6 (Tarkastajan kierros 3 V6, KK 25.11.): VAHVISTUU-rivit ENNEN 11 (taulukon rivit; KK:n tehtäväteksti sanoi 12) | NYT 0 (Notre-Dame OSITTAIN: pääosa valmistui 1345, KK 25.11. 13.17); OSITTAIN 5, EI VAHVISTU 6 (summa 11).** Nimetyt kuusi: Garnier EI VAHVISTU (vihkimisvuosi 1875), Grand Palais EI VAHVISTU (avausvuosi 1900), Petit Palais EI VAHVISTU (näyttelyvuosi 1900), Pompidou EI VAHVISTU (avausvuosi 1977), Trocadéro EI VAHVISTU (näyttelyvuosi 1878), Riemukaari OSITTAIN (tyyli néo-classique lähteestä, vuosi 1836 on vihkimisvuosi; ”empire” ei lähdettä). Muut: Notre-Dame OSITTAIN (pääosa valmistui 1345); Louvre EI VAHVISTU (lähde koskee vain Lescot-siipeä); Sacré-Cœur, Sainte-Chapelle OSITTAIN (vain tyyli); Panthéon OSITTAIN (vain valmistumisvuosi). Json-kirjausta ei tehdä (vain KK:n sanalla).

**Tilan määrittely (KK:N PÄÄTÖS 25.11.2026, B-linjaukset 7; korvaa aiemman):** VAHVISTUU = virallinen lähde antaa saman tyylin JA saman valmistumisvuoden tästä kohteesta (ei viereisestä rakennuksesta, ei eri sanalla). Jos lähteen vuosi on avaus-, vihkimis-, näyttely- tai aloitusvuosi, rivi kertoo vuoden lajin eikä ole VAHVISTUU (EI VAHVISTU). OSITTAIN = vain toinen kenttä (tyyli tai valmistumisvuosi) vahvistuu. Voimassa myös: EROAA = virallinen lähde sanoo toisin kuin json; EI LÄHDETTÄ = virallista lähdettä ei saatu tai sana/kohde ei vastaa. Vuosi on valmistumisvuosi vain jos sivu sanoo sen; avaus, vihkiminen ja näyttelyn vuosi on merkitty lajinsa mukaan.

| kohde | nykyinen tyyli (docs/kohteet-tyyli/pariisi.json) | nykyinen vuosi (loppu, tarkkuus; json) | tulos tyyli | tulos vuosi | tila | muutos jsoniin (ehdotus) |
|---|---|---|---|---|---|---|
| Grand Châtelet | json: null | json: 1684 (väli); purettu 1810 | ei lähdettä | ei lähdettä | EI LÄHDETTÄ | ei muutosta |
| Palais d'Orsay | json: null | json: 1838 (väli); purettu 1898 | ei lähdettä | ei lähdettä | EI LÄHDETTÄ | ei muutosta |
| Palais de l'Industrie | json: eklektinen | json: 1855 (vuosi); purettu 1897 | ei lähdettä | ei lähdettä | EI LÄHDETTÄ | ei muutosta |
| Trocadéron palatsi | json: eklektinen | json: 1878 (väli); purettu 1935 | ei lähdettä | 1878 = näyttelyvuosi, ei valmistumisvuosi | EI VAHVISTU (vuosi 1878 on näyttelyvuosi, ei valmistumisvuosi) | ei muutosta (vuoden laji: näyttely) |
| Galerie des Machines | json: null | json: 1889 (vuosi); purettu 1910 | ei lähdettä | ei lähdettä | EI LÄHDETTÄ | ei muutosta |
| Les Hallesin hallit | json: null | json: 1874 (väli); purettu 1973 | ei lähdettä | ei lähdettä | EI LÄHDETTÄ | ei muutosta |
| Eiffel-torni | json: null | json: 1889 (väli) | ei lähdettä | ei lähdettä | EI LÄHDETTÄ (toureiffel.paris KIELLETTY) | ei muutosta |
| Riemukaari | json: uusklassismi | json: 1836 (väli) | uusklassismi (néo-classique) vahvistuu; "empire" ei lähdettä | 1836 = vihkimisvuosi, ei valmistumisvuosi | OSITTAIN: tyyli vahvistuu (néo-classique); vuosi 1836 on vihkimisvuosi (inauguré 29.7.1836), ei VAHVISTUU | tyyli: ei muutosta (vahvistuu); vuosi: ei muutosta (vuoden laji: vihkiminen) |
| Concorden aukio | json: uusklassismi | json: 1775 (väli) | lähteen sana "classique" (lainaukset koskevat Hôtel de la Marinen loggiaa ja pohjoislaidan palatseja, ei aukiota) | ei lähdettä | EI LÄHDETTÄ (luokan sana eri; KK päättää) | ei muutosta |
| Louvre | json: renessanssi | json: 1857 (väli) | renessanssi vahvistuu vain Lescot-siivelle (ei koko palatsille) | ei lähdettä (vain 1546 arkkitehdin nimitys; palatsin valmistuminen ei vahvistu) | EI VAHVISTU (tyyli vahvistuu vain Lescot-siivelle, ei koko palatsille; määritelmä vaatii "tästä kohteesta"; vuosi ei) | ei muutosta (lähde koskee vain Lescot-siipeä) |
| Luxembourgin puisto | ei jsonissa | ei jsonissa | ei sovellu | ei sovellu | EI SOVELLU | ei muutosta |
| Sacré-Cœur | json: romano-bysanttilainen | json: 1914 (väli) | romano-byzantin vahvistuu (json jo romano-bysanttilainen, tarkistettu) | sivu ei sano valmistumista: kampanile valmis 6.4.1912, vihkiminen (consécration) 16.10.1919, suunniteltu 17.10.1914; jsonin huom (väli 1875–1914, vaihtoehdot 1919 ja 1923) pätee | OSITTAIN: vain tyyli vahvistuu; vuosi ei vahvistu (1919 on vihkimisvuosi) | ei muutosta (tyyli jo tarkistettu; vuosi jää luonnokseksi) |
| Panthéon | json: uusklassismi | json: 1790 (väli) | ei lähdettä (sivut eivät nimeä tyyliä) | 1790 vahvistuu | OSITTAIN: vain valmistumisvuosi vahvistuu; tyyli ei | toinen itsenäinen lähde kentälle: vuosi |
| Notre-Dame | json: gotiikka | json: 1345 (väli) | gotiikka (gothique) vahvistuu | 1345 (vuoden laji: pääosa valmis, "la majeure partie ... s'achève en 1345"; ei sanatarkasti valmistumisvuosi) | OSITTAIN (tyyli gothique vahvistuu; lähde sanoo "pääosa valmistui 1345", ei koko rakennuksen valmistumisvuotta; KK 25.11. 13.17: ei VAHVISTUU) | tyyli: ei muutosta (vahvistuu); vuosi: ei muutosta (vuoden laji: pääosa valmis) |
| Orsayn taidemuseo | json: beaux-arts | json: 1900 (väli) | ei lähdettä | ei lähdettä | EI LÄHDETTÄ (musee-orsay.fr KIELLETTY) | ei muutosta |
| Palais Garnier | json: eklektinen | json: 1875 (väli) | ei lähdettä (vain "Paris haussmannien", "Second Empire") | 1875 = vihkimisvuosi, ei valmistumisvuosi | EI VAHVISTU (vuosi 1875 on vihkimisvuosi, inauguré 5.1.1875) | ei muutosta (vuoden laji: vihkiminen) |
| Place des Vosges | json: null | json: 1612 (väli) | ei lähdettä | ei lähdettä | EI LÄHDETTÄ | ei muutosta |
| Invalidit | json: barokki | json: 1706 (väli) | ei lähdettä | ei lähdettä | EI LÄHDETTÄ | ei muutosta |
| Grand Café | json: null | json: null | ei lähdettä | ei lähdettä | EI LÄHDETTÄ | ei muutosta |
| Lavoisierin laboratorio | json: null | json: 1736 (väli) | ei lähdettä | ei lähdettä | EI LÄHDETTÄ | ei muutosta |
| Pasteurin laboratorio | json: null | json: 1847 (väli) | ei lähdettä | ei lähdettä | EI LÄHDETTÄ | ei muutosta |
| Curien vaja | json: null | json: null | ei lähdettä | ei lähdettä | EI LÄHDETTÄ | ei muutosta |
| Sainte-Chapelle | json: gotiikka | json: 1248 (väli) | gotiikka, tarkemmin säteilevä gotiikka (gothique rayonnant) vahvistuu | ei lähdettä (1241 päätös rakentaa; 1260-l pyhäinjäännöstribuuni) | OSITTAIN: vain tyyli vahvistuu; vuosi ei | toinen itsenäinen lähde kentälle: tyyli |
| Grand Palais | json: beaux-arts | json: 1900 (väli) | ei lähdettä (vain "acier, pierre et verre") | 1900 = avausvuosi, ei valmistumisvuosi | EI VAHVISTU (vuosi 1900 on avausvuosi yleisölle) | ei muutosta (vuoden laji: avaus) |
| Petit Palais | json: beaux-arts | json: 1900 (vuosi) | ei lähdettä | 1900 = näyttelyvuosi, ei valmistumisvuosi | EI VAHVISTU (vuosi 1900 on näyttelyvuosi, rakennettu näyttelyä varten) | ei muutosta (vuoden laji: näyttely) |
| Tour Saint-Jacques | json: gotiikka | json: 1523 (vuosi) | EI HAETTU (omistajan päätös 01.44) | EI HAETTU | pois | ei muutosta |
| Saint-Eustache | json: gotiikka | json: 1633 (vuosi) | ei lähdettä | vihkiminen 26.4.1637, peruskivi 1532 ("la construction a duré plus d'un siècle"); json loppu 1633 EI vahvistu | EROAA JSONISTA (vuosi) | KK päättää: loppu 1633 vai vihkiminen 1637 |
| Pompidou-keskus | json: high-tech | json: 1977 (vuosi) | ei lähdettä | 1977 = avausvuosi, ei valmistumisvuosi | EI VAHVISTU (vuosi 1977 on avausvuosi) | ei muutosta (vuoden laji: avaus) |
| Tour Montparnasse | json: null | json: 1973 (vuosi) | ei lähdettä | ei lähdettä | EI LÄHDETTÄ | ei muutosta |
| Tuileries'n palatsi | json: null | json: alku 1564, loppu null; purettu 1883 | ei lähdettä | ei valmistumisvuotta (vain aloitus 1564 ja tuho 1871) | EI LÄHDETTÄ | ei muutosta |
| Bastilji | json: null | json: 1383 (vuosi); purettu 1789 | ei lähdettä | ei lähdettä | EI LÄHDETTÄ | ei muutosta |
| Metro 1900 | json: jugend | json: 1900 (vuosi) | ei lähdettä | ei lähdettä | EI LÄHDETTÄ (ratp.fr KIELLETTY) | ei muutosta |

**Mitä jsonille ehdotetaan (vain KK:n sanalla, omana PR:nä):** toinen itsenäinen lähde (virallinen sivu Wikipedian rinnalle) vain kentille, jotka vahvistuvat: Riemukaari tyyli (néo-classique); Notre-Dame tyyli gotiikka (vuoteen 1345 ei muutosta: virallinen "la majeure partie de la construction ... s'achève en 1345" on pääosan valmistuminen, ei koko rakennuksen valmistumisvuosi); Sainte-Chapelle tyyli (gothique rayonnant). Vuosiin ei ehdoteta muutosta, koska lähteen vuosi on muu kuin valmistumisvuosi: Riemukaari 1836 (vihkiäiset 29.7.1836), Palais Garnier 1875 (vihkiäiset), Grand Palais 1900 (avaus yleisölle toukokuussa 1900), Petit Palais 1900 (sivu: "construit pour l'Exposition universelle de 1900", rakennuksen tarkoitus, ei valmistumisvuosi), Pompidou-keskus 1977 (avaus, "à l'ouverture"), Trocadéro 1878 (näyttelyvuosi). Louvren tyylille ei ehdoteta muutosta (lähde koskee vain Lescot-siipeä). Sacré-Cœurin tyyli ja Panthéonin vuosi ovat jsonissa jo tarkistettuja. Ero jsoniin: Saint-Eustache (loppu 1633 vs virallinen vihkiminen 26.4.1637; kumpikaan ei sano "valmistui"). Grand Palais "kadonnut=1" oli apulaisen tsv:n kenttä; jsonin huom selittää jo kadonneen edeltäjän (Palais de l'Industrie).

## Kohteittain

### Riemukaari (OSITTAIN: tyyli vahvistuu; 1836 on vihkimisvuosi)

- Lähde: Centre des monuments nationaux (CMN), Riemukaaren virallinen sivusto. Haettu 25.11.2026.
- URL: https://www.paris-arc-de-triomphe.fr/decouvrir/histoire-de-l-arc-de-triomphe (tallennettu `v/arc-histoire.txt`)
- Lainaus (tyyli): "chef-d’œuvre de l’architecture néo-classique"
- Lainaus (vuosi): "Le 29 juillet 1836, après 30 années de travaux, l 'Arc de triomphe est enfin inauguré"
- Huomio: tyyli vahvistuu; vuosi 1836 = vihkiäiset 29.7.1836, ei valmistumisvuosi. Ala-tyyli "empire": sivu ei käytä sitä, ei lähdettä. Sivu mainitsee esikuviksi Titus- ja Konstantinuksen kaaret ("arcs antiques"), ei empireä.

### Concorden aukio (EI LÄHDETTÄ: sana "classique", lainaukset koskevat viereisiä palatseja)

- Lähde: CMN, Hôtel de la Marine (aukion laitaa hallitseva monumentti, kaupunkikuvan kuvaus). Haettu 25.11.2026.
- URL: https://www.hotel-de-la-marine.paris/decouvrir/les-salons-d-apparat-et-la-loggia-la-plus-belle-vue-de-paris (`v/marine-loggia.txt`) ja https://www.hotel-de-la-marine.paris/decouvrir/histoire-de-l-hotel-de-la-marine (`v/marine-historia.txt`)
- Lainaus (tyyli): "elle offre un bel exemple d’architecture classique" (loggia)
- Lainaus (tyyli): "deux palais jumeaux aux façades classiques monumentales" (aukion pohjoislaita)
- Lainaus (aikataulu): "Édifiée au XVIII e siècle comme un décor de théâtre pour orner l’ancienne place Louis XV" (koskee Hôtel de la Marinen julkisivua)
- Huomio: lainaukset koskevat Hôtel de la Marinen loggiaa ja pohjoislaidan palatseja, eivät aukiota itseään; lähde sanoo "classique/classiques", ei "néoclassique" (json: uusklassismi). Tila EI LÄHDETTÄ; KK päättää, kelpaako sana. Valmistumisvuotta 1770 ei vahvisteta: sivulla ei ole aukion valmistumisvuotta (aukio suunniteltiin 1748-, Garde-Meuble sijoitettiin 1765, täysin 1767). Obeliskin pystytys 1836 ei ole virallisesti vahvistettu tässä (aiemman ajon päätelmä: `v/v12-tulos.md` C1a).

### Louvre (EI VAHVISTU: lähde koskee vain Lescot-siipeä)

- Lähde: Musée du Louvre. Haettu 25.11.2026.
- URL: https://www.louvre.fr/decouvrir/le-palais/au-coeur-du-palais-de-la-renaissance (`t100/lv-renaissance.txt`); hakemisto https://www.louvre.fr/decouvrir/le-palais ei sisältänyt tyylitietoa
- Lainaus (tyyli): "C’est probablement l’un des plus beaux témoignages architecturaux du Louvre de la Renaissance."
- Lainaus (vuosi): "Il nomme l’architecte Pierre Lescot à la tête de ce chantier colossale en 1546."
- Huomio: renessanssi vahvistuu (Lescot-siipi, Salle des Cariatides, valmistui Henri II:n aikana). Tyyli2 "barokki" ei lähdettä. "Valmistui 1500-l" vahvistuu vain osittain: palatsi on monivaiheinen (kirjaa vaiheet: 1528 vanhan tornin purku, 1546 Lescotin urakka alkaa; myöhemmät vaiheet eivät olleet tällä sivulla).

### Sacré-Cœur (OSITTAIN: vain tyyli; json jo oikein)

- Lähde: Basilique du Sacré-Cœur de Montmartre (virallinen sivusto). Haettu 25.11.2026.
- URL: https://www.sacre-coeur-montmartre.com/decouvrir/notre-histoire/les-grandes-etapes-de-la-construction/ (`v/sacre-etapes.txt`)
- Lainaus (tyyli): "Paul Abadie qui donne à la basilique son style romano-byzantin et sa forme en croix grecque"
- Lainaus (vuosi): "Consécration de la Basilique du Sacré-Coeur de Montmartre, plus de 40 ans après la pose de la première pierre." (rivi: 16 octobre 1919)
- Lainaus (vaiheet): "inauguration solennelle de la Basilique, à laquelle il manque encore le grand dôme" (5.6.1891); "initialement prévue le 17 octobre 1914"
- Huomio: tyyli romaani-bysanttilainen (romano-byzantin) on jsonissa jo (tarkistettu); sivu ei sano valmistumisvuotta, joten "oikeaa vuotta" ei ole: 1919 on vihkiminen (consécration), ei valmistuminen, ja jsonin huom (väli 1875–1914, vaihtoehdot 1919 ja 1923) pätee. Vaiheet: peruskivi 1875, avajaiset 5.6.1891 (kupoli puuttui), kampanile valmis 6.4.1912, vihkiminen suunniteltu 17.10.1914 mutta lykkääntyi sodan takia, vihkiminen 16.10.1919. Mosaiikki vihittiin 1923 (`v/sacre-mosaique.txt`), ei rakennuksen vuosi.

### Panthéon (OSITTAIN: vain valmistumisvuosi)

- Lähde: CMN, Panthéon (virallinen sivusto). Haettu 25.11.2026.
- URL: https://www.paris-pantheon.fr/decouvrir/histoire-du-pantheon (`v/pantheon-historia.txt`); lisäksi hakemisto https://www.paris-pantheon.fr/decouvrir (`t100/pan-decouvrir.txt`, ei tyylitietoa)
- Lainaus (vuosi): "jusqu’à la fin du chantier, en 1790"
- Huomio: sivu otsikoi vain "Une architecture novatrice" (Soufflot, kreikkalainen risti, kolminkertainen kupoli); tyyliä ("néo-classique") ei nimetä: tyyli EI LÄHDETTÄ. Peruskivi 6.9.1764.

### Notre-Dame (OSITTAIN: tyyli vahvistuu; 1345 = pääosa valmis)

- Lähde: Ranskan kulttuuriministeriö / Notre-Dame de Paris -sivusto. Haettu 25.11.2026.
- URL: https://notre-dame-de-paris.culture.gouv.fr/fr/le-monument (`v/notredame-monument.txt`)
- Lainaus (tyyli): "C’est l’une des plus anciennes cathédrales gothiques de France"
- Lainaus (vuosi): "La majeure partie de la construction débute en 1163 et s’achève en 1345."
- Huomio: 1345 = pääosan valmistumisvuosi ("la majeure partie ... s'achève en 1345"), ei sanatarkasti koko rakennuksen valmistumisvuosi; KK 25.11. 13.17: ei VAHVISTUU, rivi on OSITTAIN (vaiheet: 1163 alku, 1345 pääosa valmis; Viollet-le-Ducin restaurointi 1844-1865 ei ole rakennusvaihe).

### Palais Garnier (EI VAHVISTU: 1875 on vihkimisvuosi)

- Lähde: Opéra national de Paris. Haettu 25.11.2026.
- URL: https://www.operadeparis.fr/apropos/histoire/lopera-au-19e-siecle (`t100/op-19e.txt`)
- Lainaus (vuosi): "Le Palais Garnier est inauguré le 5 janvier 1875, sous la présidence de Mac Mahon."
- Lainaus (konteksti): "qui doit s’inscrire dans le Paris haussmannien de la fin du Second Empire"
- Huomio: vuosi 1875 = vihkimisvuosi, ei valmistumisvuosi. Tyylinimeä ("néo-baroque", "éclectique") ei sivulla: "uusbarokki" EI LÄHDETTÄ. Hakuja operadeparis.fr:ään 3 (ks. loppu).

### Sainte-Chapelle (OSITTAIN: vain tyyli)

- Lähde: CMN, Sainte-Chapelle (virallinen sivusto). Haettu 25.11.2026.
- URL: https://www.sainte-chapelle.fr/decouvrir/histoire-de-la-sainte-chapelle (`t100/sc-histoire.txt`); etusivu https://www.sainte-chapelle.fr/ (`t100/sc-etusivu.txt`) sanoo "joyau du gothique rayonnant"
- Lainaus (tyyli): "ce joyau du gothique rayonnant"
- Lainaus (rakentamisen alku): "Louis IX décide alors d'édifier un monument digne de ce trésor." (tarkistettu: 1241 reliikkien hankinta)
- Huomio: tyyli vahvistuu ja tarkentuu (gotiikka, alatyyppi säteilevä gotiikka). Vuotta 1248 ei sivulla: vain 1239 (kruunun osto), 1241 (päätös rakentaa) ja 1260-luku (reliikkitribuuni): vuosi EI LÄHDETTÄ.

### Grand Palais (EI VAHVISTU: 1900 on avausvuosi)

- Lähde: Grand Palais (GrandPalaisRmn). Haettu 25.11.2026.
- URL: https://www.grandpalais.fr/fr/le-grand-palais (`t100/gp-palais.txt`)
- Lainaus (vuosi): "le Grand Palais ouvre au public en mai 1900 pour l'Exposition Universelle"
- Lainaus (materiaali): "Alliant l’acier, la pierre et le verre"
- Huomio: 1900 = avaus yleisölle toukokuussa 1900 (näyttely), ei sanallinen valmistumisvuosi (työt alkoivat 1897). Tyylinimeä ("Beaux-Arts") ei sivulla; "rautarakenne" tukeutuu vain materiaalimaininnan. Datassa Grand Palais on merkitty kadonnut=1, mutta sivu kuvaa sen yhä käytössä olevaksi monumentiksi (tarkista tämä erikseen; ei virallisen lähteen tyyli/vuosi-asia).

### Petit Palais (EI VAHVISTU: 1900 on näyttelyvuosi)

- Lähde: Paris Musées, Petit Palais. Haettu 25.11.2026.
- URL: https://www.petitpalais.paris.fr/explorer/le-petit-palais/lhistoire-du-petit-palais (`t100/pp-histoire.txt`)
- Lainaus (vuosi): "Construit pour l’Exposition universelle de 1900"
- Lainaus (arkkitehti): "Joyau architectural édifié par Charles Girault"
- Huomio: 1900 = näyttelyn vuosi ja rakennuksen tarkoitus ("construit pour l'Exposition universelle de 1900"), ei sanallinen valmistumisvuosi. Tyylinimeä ei sivulla: "beaux-arts" EI LÄHDETTÄ ("Palais des Beaux-Arts" viittaa museoon, ei tyyliin). Hakuja petitpalais.paris.fr:ään 3 (ks. loppu).

### Saint-Eustache (EROAA JSONISTA: vihkiminen 1637, json 1633)

- Lähde: Église Saint-Eustache (seurakunnan virallinen sivusto). Haettu 25.11.2026.
- URL: https://www.saint-eustache.org/histoire-et-patrimoine/histoire-de-leglise/ (`v/eustache-histoire.txt`); lisäksi https://www.saint-eustache.org/histoire-et-patrimoine/ (`t100/se-hist-patr.txt`, ei tyylitietoa)
- Lainaus (valmistuminen): "Le 26 avril 1637, l’église est enfin consacrée par Jean-François de Gondi, archevêque de Paris."
- Lainaus (alku): "La première pierre de l’église actuelle est posée le 19 août 1532"
- Huomio: vuosi 1637 on vihkiminen, ei valmistuminen; json loppu 1633 (tarkkuus vuosi) EI vahvistu: sivu sanoo vain "la construction a duré plus d'un siècle" (ero jäi aiemmin kertomatta). Kirjaa: peruskivi 1532, vihkiminen 1637, julkisivu aloitettu 1754 ja jäi keskeneräiseksi. Tyylinimiä (gotiikka/renessanssi) ei sivuilla: tyyli EI LÄHDETTÄ.

### Pompidou-keskus (EI VAHVISTU: 1977 on avausvuosi)

- Lähde: Centre Pompidou. Haettu 25.11.2026.
- URL: https://www.centrepompidou.fr/fr/collection/histoire-du-musee-national-dart-moderne-centre-de-creation-industrielle (`v3/pompidou-histoire.txt`). Toinen yritys (https://www.centrepompidou.fr/fr/le-centre-pompidou/le-batiment) antoi VIRHE HTTP 404.
- Lainaus (vuosi): "En 1977, à l’ouverture du Centre, conçu par Renzo Piano et Richard Rogers"
- Huomio: 1977 = avausvuosi ("à l'ouverture"), ei valmistumisvuosi. Tyylinimeä ("high-tech", "contemporain") ei sivulla: tyyli EI LÄHDETTÄ.

### Trocadéron palatsi (EI VAHVISTU: 1878 on näyttelyvuosi)

- Lähde: Cité de l’architecture et du patrimoine (kulttuuriministeriön alainen julkinen laitos). Haettu 25.11.2026.
- URL: https://www.citedelarchitecture.fr/fr/article/le-palais-de-chaillot (`t100/cia-chaillot.txt`)
- Lainaus (vuosi): "retracent l'histoire des palais du Trocadéro (1878) et de Chaillot (1937)"
- Huomio: 1878 = näyttelyvuosi, ei valmistumisvuosi (näyttelykuvaus, "Esprit(s) des lieux"). Tyyliä ei sivulla: "uusmaurilainen" EI LÄHDETTÄ. Sivun tyylimaininta ("style Art déco") koskee vuoden 1937 Chaillot'n palatsia, ei Trocadéroa; älä sekoita.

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

Kohteet ilman virallista lähdettä (tyyli ja vuosi): Grand Châtelet, Palais d'Orsay, Palais de l'Industrie, Galerie des Machines, Les Hallesin hallit, Eiffel-torni, Orsayn taidemuseo, Place des Vosges, Invalidit, Grand Café, Lavoisierin laboratorio, Pasteurin laboratorio, Curien vaja, Tour Montparnasse, Tuileries'n palatsi, Bastilji, Metro 1900, Concorden aukio (18; heistä 9 EI YRITETTY: Grand Châtelet, Palais de l'Industrie, Galerie des Machines, Les Hallesin hallit, Grand Café, Lavoisier, Pasteur, Curie, Bastilji).

Kentät ilman virallista lähdettä kohteissa, joiden toinen kenttä vahvistui: Concorde (tyyli, sana eri; vuosi), Panthéon, Palais Garnier, Grand Palais, Petit Palais, Pompidou, Trocadéro (kaikki tyyli), Sainte-Chapelle (vuosi), Riemukaari (ala-tyyli empire), Louvre (palatsin valmistuminen, tyyli2 barokki), Sacré-Cœur (valmistumisvuosi: sivu sanoo vain vihkimisen 1919), Saint-Eustache (tyyli; valmistumisvuosi, sivu sanoo vain vihkimisen 1637).

Tiedostot: sivut ja tekstit `t100/` (sc-, gp-, pp-, tm-, lv-, op-, se-, ma-, sully-, pan-, cia-); loki `v/loki.txt`.
