# Pariisin 21 noston lähteet ja puuttuvat kuvat (SK 25.11.2026; päivitetty klo 08.36, KK:N PÄÄTÖS 01.38)

**Tila 25.11.2026 klo 10 (KK:N PÄÄTÖS 08.48): väite ilman lähdettä on poistettu; "yhteisymmärrys" jäi vain, jos tiedostossa on kaksi toisistaan riippumatonta luotettavaa lähdettä (Wikipedia ei kelpaa; en + fr = yksi).** Piaf ja Django poistettu kokonaan (ei lähdettä), joten käsiteltyjä nostoja on 19 (+ Tour Saint-Jacques koskematta = 20). Muutokset PR 7609:ssä (erätiedostot `pariisi-vanhat-nostot-uusiksi-era1…4-20261125.md`, jokaisen alussa KORJAUKSET-osio ja "Lähdekierros"-kappale). Vain docs; dataan ei koskettu. Tour Saint-Jacques jätettiin pois (omistaja 01.44); sen vanhat "lähde Wikipedia, avattava" -rivit ovat edelleen tiedostossa, ja KK päättää poistetaanko ne.

## Mitä tehtiin

1. Wikipedia-vaihe (yöllä): 317 väitettä tarkistettu tallennettuja Wikipedia-sivuja vasten: 259 vahvistui, 13 ristiriita, 34 ei löydy, 11 tarkistamatta (Piaf ja Django). Liite W.
2. Virallisten lähteiden haku (KK 01.38 kohta 1): vain `tools/hae-robots.py`; KIELLETTY/VIRHE lopetti lähteen eikä toista osoitetta kokeiltu; Wikipediaa ei käytetty uuden väitteen lähteenä. Liitteet V12 (erät 1–2), V3 (erä 3), V4 (erä 4).
3. Korjaukset nostoteksteihin (KK kohta 2): virallinen lähde kirjattu, muuten muotoiltu siihen, mistä lähteet ovat yhtä mieltä, tai poistettu. PR 7609.
4. Commons-kuvaehdokkaat (KK kohta 3): liite K.

## Tulokset

Väiterivit erätiedostoissa 25.11.2026 klo 10 (Tila-sarake; Tour Saint-Jacques ei mukana):

| Erä | Nostot | OK, virallinen lähde | OK, kaksi riippumatonta lähdettä | Poistettu (ei kahta lähdettä) | Koukku (fiktio) | Huom |
|---|---|---:|---:|---:|---:|---|
| 1 | Riemukaari, Concorde, Luxembourg, Sacré-Cœur | 22 | 0 | 8 | 4 | Concorde jäi ohueksi (389 merkkiä); Henrik IV 1610 (vain Louvre sanoo murhan) ja obeliskin pystytys (vain CMN) ovat yhden virallisen lähteen rivejä |
| 2 | Panthéon, Notre-Dame, Saint-Eustache | 11 (+ 1 kuvan oma Commons-lähde) | 0 | 4 | 3 | Notre-Dame 421 merkkiä; koukkujen fiktiorivit lisätty (Tarkastajan kierros 4 V5); Notre-Damen otsikko ilman vuosia; Panthéon 4, Notre-Dame 3, Saint-Eustache 4 virallista riviä (Tarkastajan kierros 5 V2) |
| 3 | Pompidou, Place des Vosges, Invalidit, Tour Montparnasse, Pariisin metro | 20 | 0 | 35 | 5 | KK 10.18: Metro ja Vosges pois tästä erästä; Invalidit 6 (14.7.1789 ja otsikon vuosi pois: vain videon otsikko), Montparnasse 3 (vain tornin omat tosiasiat; operaattorin sivu) |
| 4 | Bizet, Kirahvi, Bukinistit, Patonki, Monet, Piiritys, Notre-Dame 2019 | 19 | 0 | 27 | 7 | Lähdehaku 25.11.2026: Kirahvi 5 ja Piiritys 4 palautettu; Bukinistit ja Patonki 0: pois tästä erästä; nimet Bizet ja Monet ilman vuosia; Piaf ja Django poistettu |

Kahta riippumatonta lähdettä ei löytynyt yhdellekään väitteelle; väitteet jäivät, jos yksi virallinen lähde sanoo ne, ja muut "yhteisymmärrys"-väitteet (Wikipedia-pohjaiset) poistettiin tekstistä. Aiempi erittely (haettu virallisesti / muotoiltu yhteisymmärrykseen) on liitteissä V12, V3 ja V4 ja Wikipedia-vaiheen luvut liitteessä W.


Hakuraja "enintään 2 hakua per väite" ylittyi erässä 1–2 (obeliski, Saint-Eustache, Notre-Dame) ja erässä 4 (P4, M1, M2, K14, N6, N11); estoja ei kierretty.

## 13 ristiriitaa: miten ratkaistu

| # | Ristiriita | Ratkaisu |
|---|---|---|
| 1 | Riemukaari: sotilas tuotiin 10./11.11.1920 | Virallinen (paris-arc-de-triomphe.fr): 11.11.1920; teksti ennallaan |
| 2 | Concorde: obeliskin lahjoitus 1829/1830/1831 | Virallista ei saatu; vuosirivi poistettu |
| 3 | Luxembourg: osto 1611/1612 | Virallinen (senat.fr): 1612 |
| 4 | Invalidit: sarkofagin väri punainen/violetti | Värisana poistettu |
| 5 | Metro: "valtaosa suojeltiin 1978" | poistettu (nosto jäi ilman väitteitä; aiempi ratkaisu: "monet on suojeltu"; vuosirivi 1978 poistettu) |
| 6 | Bizet: kriitikko moitti "eleitä" | Lause poistettu |
| 7 | Kirahvi: saapuminen 31.10. / 14.11.1826 | poistettu (nosto jäi ilman väitteitä; aiempi ratkaisu: "syksyllä 1826") |
| 8 | Kirahvi: kävijöitä 600 000 / yli 100 000 | poistettu (nosto jäi ilman väitteitä; aiempi ratkaisu: "yli 100 000") |
| 9 | Bukinistit: kielto sillalla 1649 / 1756 | poistettu (nosto jäi ilman väitteitä; aiempi ratkaisu: Vuosi pois; vuosirivi 1649 poistettu) |
| 10 | Bukinistit: sana sanakirjaan 1752 / 1762 | poistettu (nosto jäi ilman väitteitä; aiempi ratkaisu: Vuosirivi vain jos "1762") |
| 11 | Bukinistit: väri kuin junanvaunuissa | poistettu (nosto jäi ilman väitteitä; aiempi ratkaisu: Väri-väite poistettu kokonaan (ei lähdettä)) |
| 12 | Monet: Salon ei huolinut töitä (puolet) | "hylkäsi usein" |
| 13 | Piiritys: kyyhky 18 / 20 filmiä | poistettu (nosto jäi ilman väitteitä; aiempi ratkaisu: "jopa noin kaksikymmentä") |

## KK:n päätettäväksi

**Piaf ja Django: poistettu** (KK 08.48 "väite ilman lähdettä pois"). Kaikille 11 väitteelle haettiin virallinen lähde 25.11. (BnF data/bnf.fr, Gallica, FranceArchives, Philharmonie, Hot Club de France, paris.fr, culture.gouv.fr): ei löytynyt, haku kielletty tai sivu vain JavaScriptiä; hakulokit `sk-lahteet-20261125/d/loki.txt`. Elvytys vaatii virallisen sivun osoitteen (esim. Archives de Paris syntymäkirjaus).

**Lähdehaku 25.11.2026 (KK:N PÄÄTÖS 09.17, yksi kierros; PR 7609 sha f9ab2bdc76):** haettu hae-robots.py:llä peräkkäin virallisia sivuja seitsemälle nostolle (Musée de l’Armée, tourmontparnasse56.com, museum.larochelle.fr, carnavalet.paris.fr, parisjetaime.com, IDFM, UNESCO-listaus France.fr, Élysée; culture.gouv.fr 404, ei kierretty). Tulos: Invalidit, Montparnasse, Pariisin metro, Kirahvi ja Piiritys saivat ≥ 3 lähteellistä väitettä (virallinen lähde; Montparnasse operaattorin oma sivu, KK päättää riittääkö); Bukinistit ja Patonki jäivät 0:aan ja jätetään pois tästä erästä (vanha teksti pysyy pelissä, ei äänitystä). Place des Vosges jää 1 väitteeseen: pois tästä erästä. KK 10.18: Pariisin metro (nykytieto) pois erästä; Montparnasse vain tornin omat tosiasiat; Invalideilta 14.7.1789 pois. Tour Saint-Jacques koskematta (omistaja 01.44): KK päättää. Ohuet (3 väitettä): Concorde, Notre-Dame (era2), Bizet, Monet. Alla oleva ”vain nimi ja koukku” -kappale kuvaa tilaa ennen tätä hakua.

**Nostot, joista jäi vain nimi ja koukku (tila ennen lähdehakua 25.11.2026 klo 09–11) (kaikki väitteet poistettu, koska lähteet puuttuvat tai ovat vain Wikipediaa):** Kirahvi 1827, Bukinistit 1859, Patonki 1994, Piiritys 1870, Tour Montparnasse, Metro 1900. Ohuet: Concorde, Notre-Dame (2019 ja katedraali), Place des Vosges (1 jakso), Bizet, Monet. KK päättää: pidetäänkö nostot ohuina, haetaanko lähteet (Bukinistit: PCI-sivu culture.gouv.fr; Patonki: UNESCO ja Légifrance olivat estettyjä; tarvitaan sallittu osoite) vai pudotetaanko nostot. Otsikoiden vuodet poistettiin tai täsmennettiin tekstin mukaan.

**Visat:** jokaisella säilyneellä visalla on "Lähde:"-rivi (sama lähde kuin tekstin väitteellä). Uudet tai muuttuneet visaehdotukset (KK hyväksyy tekstien kanssa samassa listassa): Riemukaari (liekki), Concorde (Gabriel), Luxembourg (senaatti), Pompidou (suunnittelijat), Vosges (Place Royale), Panthéon (Mirabeau), Notre-Dame (kesto 1163–1345, virallinen), Saint-Eustache, Bizet (uusi talo samalle tontille), Monet (ryhmän nimi), Notre-Dame 2019 (patsaat). Visa poistettu (ei lähdettä): Invalidit (vastaus oli kvartsiitti), Tour Montparnasse, Metro 1900, Kirahvi, Bukinistit, Patonki, Piiritys. Tour Saint-Jacquesin visa koskematta.

**Isoisän koukut:** lähteettömät historiaväitteet koukuista neutraloitu (Bizet, Kirahvi, Bukinistit, Monet, Piiritys, Pompidou, Vosges, Invalidit, Montparnasse); fiktio itse ei vaadi lähdettä. Notre-Damen (2) koukku ("kaksi tornia") on edelleen ristiriidassa tekstin kanssa: KK päättää.

**Tarkennukset, joita ei sovellettu** (Tarkastajan V-kohdat): Notre-Damen otsikko "1163–1345" (virallinen 1345, ei tekstissä); Notre-Damen uuden visan otsikkovuodet paljastavat vastauksen, jos pelaajalle näytetään otsikon vuodet. Tour Saint-Jacques jätettiin koskematta (omistaja 01.44).

## Kuvat

Puuttuvat kuvat: lista alla ("Puuttuvat kuvat") on ennallaan. Commons-ehdokkaat (liite K): **kaikissa nostoissa enintään 3**, yhteensä 34, vain CC0/PD/CC BY/CC BY-SA, lisenssi luettu rajapinnasta; **pienoiskuvia ei saatu eikä kuvia ole katsottu silmin**: thumb.wikimedia.org:n robots.txt vastasi HTTP 301, työkalu kieltäytyi (KIELLETTY), eikä kiertotietä kokeiltu. Ehdokkaat on arvioitu vain otsikon, tekijän, päiväyksen ja kuvauksen perusteella; ne pitää katsoa silmin (Commons-sivun linkki) ennen käyttöä. Ei ehdokasta: Pompidou j2 ja Piaf ja Django j4 (Leplée). Peliin ei ladattu mitään. Korjausehdotus työkalulle (PT): hae-robots.py:n robots.txt-haun 301-uudelleenohjauksen käsittely thumb.wikimedia.org:lle (muuten pienoiskuvat eivät onnistu).

## Puuttuvat kuvat (jaksot, joissa "ei kuvaa varastossa")

Kaikissa nostoissa myös koukku (jakso 1, isoisä) on ilman kuvaa; sitä ei lasketa.

| Erä | Nosto | Jakso |
|---|---|---|
| 1 | Luxembourgin puisto | j2 (Maria de' Medici) |
| 1 | Sacré-Cœur | j2 (häviö ja lupaus) |
| 2 | Panthéon | j4 (Mirabeau) |
| 2 | Notre-Dame | j3 (Pariisin vapautumisen Te Deum 1944; de Gaulle poistettu tekstistä) |
| 2 | Saint-Eustache | j3 (kaste / Ludvig XIV) |
| 3 | Pompidou-keskus | j2–5 (kaikki) |
| 3 | Place des Vosges | j2 (Henrik IV) |
| 3 | Tour Montparnasse | j3 ja j5 (j5 ei pakollinen) |
| 4 | Bizet | j4 |
| 4 | Kirahvi | j3 |
| 4 | Patonki | j4 (raati) |
| 4 | Notre-Dame 2019 | j4 |
| 4 | Piaf ja Django | j4 (Leplée) |

Ei puuttuvia kuvia: Riemukaari, Concorde, Invalidit, Tour Saint-Jacques, Metro 1900, Bukinistit, Monet, Piiritys.

---

# LIITE V12: virallisten lähteiden haku, erät 1–2


Menetelmä: vain `tools/hae-robots.py` (loki: `v/loki.txt`). Wikipediaa ei käytetty lähteenä. Sivut tallennettu kansioon `v/` (.html ja .txt; HTML:n muunnos `v/h2t.py`). Lainaukset tarkistettu skriptillä `v/tarkista.py` tallennetuista .txt-tiedostoista (37 taulukkojen lainausta ja 15 lisähuomioiden lainausta, 0 virhettä; lisähuomioiden 15 tarkistettu samalla normalisoinnilla erillisellä ajolla, ei tallennettu skriptiin). Tarkistuksessa välilyönnit normalisoitu: sivujen tekstissä on ylimääräisiä välilyöntejä ennen välimerkkejä ("1744 ,"), ne on poistettu lainauksista; sanat ja numerot sanatarkkoja. Lainaukset ovat ranskaa.

Huom. pyydettyä raporttia `pariisi-nostojen-lahteet-ja-kuvat-20261125.md` ei löytynyt levyltä (ei docs/raportit-kansiossa); väitteet otettu tiedostoista `a1-tulos.md`, `a2-tulos.md`, `era1.md` ja `era2.md` (kansio `luovutukset/sk-lahteet-20261125/`). Tour Saint-Jacques rajattu pois (omistajan päätös 01.44).

Ratkaisuluokat: LÄHDE LÖYTYI / MUOTOILTU YHTEISYMMÄRRYKSEEN / POISTETTAVA. Kaikki haut tehty 25.11.2026. Lyhenne "v/" = `/Users/Shared/Claude/luovutukset/sk-lahteet-20261125/v/`.

#### Yhteenveto

| # | väite | ratkaisu |
|---|---|---|
| R1 | sotilas tuotiin 10./11.11.1920 | LÄHDE LÖYTYI (11.11.1920) |
| R2 | Napoleon ei nähnyt kaarta valmiina | LÄHDE LÖYTYI (epäsuora) |
| C1a | obeliskin lahjoitusvuosi 1830 | POISTETTAVA (vuosirivi) |
| C1b | "tuotiin Niililtä asti" | MUOTOILTU ("Egyptistä") |
| L1 | kartanon osto 1612 | LÄHDE LÖYTYI (1612) |
| L2 | nukketeatteri 1933 | POISTETTAVA (vuosi 1933); nukketeatteri sinänsä LÖYTYI |
| S1a | mosaiikin ala | LÄHDE LÖYTYI (475 m²) |
| S1b | kivi valkenee sateella | LÄHDE LÖYTYI ("kalkkikivi" ei virallisessa) |
| S1c | valmistuminen 1914/1923 | MUOTOILTU (vihkiäiset 1919) |
| S1d | hankkeen hyväksyntä 1873 | LÄHDE LÖYTYI (heinäkuu 1873; päivää 24. ei) |
| N1 | "insinööritaidon huippu" | MUOTOILTU |
| N2 | "kirkon alttarilla" | MUOTOILTU ("tässä kirkossa") |
| N3 | "kiitosjumalanpalvelus" | LÄHDE LÖYTYI (Te Deum); de Gaulle -osa ei virallisessa |
| N4 | kuvateksti "maaliskuussa 2025" | LÄHDE LÖYTYI (kuvan oma lähde, ei virallinen) |
| E1 | Saint-Eustache 1754 | LÄHDE LÖYTYI (peruskivi 22.5.1754) |
| P1 | "sotaretkellä" | MUOTOILTU ("Metzissä sodan aikana") |
| P2 | "salaiset yhteydet hoviin" | LÄHDE LÖYTYI (salainen kirjeenvaihto kuninkaan kanssa) |
| P3 | Mirabeaun siirto 1794 / "kolme vuotta myöhemmin" | MUOTOILTU (vuosi pois) |

Luvut: LÄHDE LÖYTYI 10, MUOTOILTU 6, POISTETTAVA 2 (yhteensä 18 väitettä). Kielletty 3 (aiemmassa ajossa), virhe 4 (2 aiemmassa, 2 tässä).

---

#### Erä 1

### R1. Riemukaari: nimetön sotilas tuotiin 10./11.11.1920

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| Nimetön sotilas "tuotiin 11.11.1920" (en: arkku kappeliin 10.11.; fr: 11.11.) | LÄHDE LÖYTYI | Centre des monuments nationaux, Riemukaaren virallinen sivusto: https://www.paris-arc-de-triomphe.fr/decouvrir/le-soldat-inconnu (haettu 25.11.2026; tallennettu `v/arc-soldat.txt`) | "Depuis le 11 novembre 1920, l'Arc de triomphe abrite la Tombe du Soldat inconnu." ja "n’était pas prête à son arrivée le 11 novembre 1920" ja "jusqu’à son inhumation définitive le 28 janvier 1921" | Ei muutosta. Virallinen päivä on 11.11.1920 (saapuminen kaarelle; hauta ei ollut vielä valmis), lopullinen hautaus 28.1.1921. Vuosirivit 1920 "sotilas tuotiin" ja 1921 "haudattiin" ja jakson 4 teksti pysyvät sellaisinaan. 10.11. ei ole sivulla saapumispäivä: sivun mukaan arkku vietiin yöllä Pariisissa Place Denfert-Rochereaun "chapelle ardente" -kappeliin ("Dans la nuit, le cercueil est déposé dans une chapelle ardente située place Denfert-Rochereau"); älä käytä 10.11. saapumispäivänä. |

Lisäksi samalta sivulta (vahvistaa jakson 3 ja 5 väitteitä): lento 7.8.1919 ("Charles Godefroy décolle à bord de son biplan Nieuport 11"), liekki sytytetty 11.11.1923 ja "chaque soir, à 18h30, la Flamme est ravivée" (`v/arc-soldat.txt`). "Reilua vuotta myöhemmin": 7.8.1919 → 11.11.1920 = noin 15 kk, pitää.

### R2. Riemukaari: "eikä Napoleon nähnyt sitä koskaan valmiina"

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| Napoleon ei nähnyt kaarta valmiina (valmistui 1836, "kolmekymmentä vuotta myöhemmin") | LÄHDE LÖYTYI (epäsuora: sivu ei mainitse Napoleonin kuolinvuotta 1821 eikä sano "ei koskaan nähnyt", mutta kertoo työn pysähtyneen hänen kaatumiseensa ja vihkiäisten olleen 1836) | Centre des monuments nationaux, Riemukaaren virallinen sivusto: https://www.paris-arc-de-triomphe.fr/decouvrir/histoire-de-l-arc-de-triomphe (haettu 25.11.2026; tallennettu `v/arc-histoire.txt`) | "Après la chute de Napoléon et l'arrivée au pouvoir de Louis XVIII, le chantier de l'Arc de triomphe est suspendu." ja "Le 29 juillet 1836, après 30 années de travaux" ja "Le 9 octobre 1823, Louis XVIII institue que l’Arc de triomphe doit être immédiatement terminé" | Säilytä: "Kaari valmistui kolmekymmentä vuotta myöhemmin, eikä Napoleon nähnyt sitä koskaan valmiina." Jos halutaan sanatarkasti lähteen mukainen (221 merkkiä, vanha 207): "Napoleonin kaaduttua työ keskeytyi, ja kaari vihittiin käyttöön vasta kolmenkymmenen vuoden työn jälkeen." (korvaa jakson 2 viimeisen lauseen). |

---

#### Concorden aukio

### C1a. Obeliskin lahjoitusvuosi (vuosirivi 1830)

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| Vuosirivi "1830 · lahjoitettiin" (lähteet: 1829 / marraskuu 1830 / 1831) | POISTETTAVA | Virallista lähdettä ei saatu. Haettu: Hôtel de la Marine (CMN) https://www.hotel-de-la-marine.paris/decouvrir/les-salons-d-apparat-et-la-loggia-la-plus-belle-vue-de-paris ja https://www.hotel-de-la-marine.paris/decouvrir/le-monument-a-remonter-le-temps-une-experience-immersive (25.11.2026); aiemmin samalta sivustolta etusivu ja historiasivu. Obeliskin lahjoituksesta ei vuotta kummallakaan (`v/marine-loggia.txt`, `v/marine-temps.txt`, `v/marine-historia.txt`). Monumentum ja Mérimée/POP: KIELLETTY (ks. loppu). | Vain loggiasivulla maininta pystytyksestä, ei vuotta: "du vol des joyaux de la Couronne à l’érection de l’obélisque en passant par l’exécution de Louis XVI et de Marie-Antoinette" | Poista vuosirivi "1830 · lahjoitettiin". Vuosirivit 1793 ja 1836 jäävät (1836 ei ole virallisesti vahvistettu tässä ajossa; kaikki saatavilla olleet lähteet ovat yhtä mieltä pystytyksestä 1836, ks. lisähuomiot). Jakson 4 teksti ("Egyptin hallitsija lahjoitti Ranskalle…") ei sisällä vuotta, ei muutosta tähän. |

### C1b. "Se tuotiin laivalla Niililtä asti"

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| Obeliski "tuotiin laivalla Niililtä asti" | MUOTOILTU YHTEISYMMÄRRYKSEEN | Virallista lähdettä ei saatu (sama haku kuin C1a). Mikään saatavilla ollut lähde ei mainitse Niiliä; kaikki lähteet ovat yhtä mieltä Egyptistä ja laivakuljetuksesta (lähteenä vain aiemmin tarkistetut Wikipedia-sivut, jotka eivät kelpaa uudelle väitteelle). | – (ei virallista lainausta) | "Egyptin hallitsija lahjoitti Ranskalle kolmetuhatta kolmesataa vuotta vanhan obeliskin. Se tuotiin laivalla Egyptistä ja pystytettiin aukiolle valtavan väkijoukon seuratessa." (174 merkkiä, vanha 178). Jos KK haluaa kaiken virallisesti: poista myös "kolmetuhatta kolmesataa vuotta", "laivalla" ja "valtavan väkijoukon" (ei virallista lähdettä; ks. lisähuomiot). |

---

#### Luxembourgin puisto

### L1. Maria de' Medici osti kartanon 1612 (vs 1611)

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| "Hän kaipasi omaa palatsia ja osti vuonna 1612 Luxembourgin kartanon." | LÄHDE LÖYTYI (1612; ei 1611) | Sénat (Ranskan senaatti), Luxembourgin puiston virallinen sivusto: https://jardin.senat.fr/histoire-patrimoine/histoire.html (haettu 25.11.2026; tallennettu `v/jardin-histoire2.txt`) | "Elle acquiert le Petit Luxembourg en 1612." ja "C’est un simple hôtel de trois ailes qui appartient à François, duc de Piney-Luxembourg" | Ei muutosta vuoteen. Tarkempi sanavalinta vapaaehtoinen: "…ja osti vuonna 1612 pienen Luxembourgin kartanon." (lähde: "Petit Luxembourg", kolmisiipinen hotelli). Vuosirivi "1612 · kartano ostettiin" kelpaa. |

### L2. Nukketeatteri 1933

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| Kuvateksti "Nukketeatteri 1933 (Agence Rol, PD)": teatterin vuosi 1933 | POISTETTAVA (vuosi). Nukketeatterin olemassaolo ja purjeveneet LÄHDE LÖYTYI. | Vuodelle 1933 ei virallista lähdettä (haettu: https://jardin.senat.fr/histoire-patrimoine/histoire.html, https://jardin.senat.fr/histoire-patrimoine.html, https://jardin.senat.fr/histoire-patrimoine/patrimoine.html; ei mainintaa). Olemassaolo: Sénat, https://jardin.senat.fr/en-famille.html (haettu 25.11.2026; tallennettu `v/jardin-enfamille.txt`) | Maksulliset toiminnot: "Les activités payantes Aire de jeux Balançoires Voiliers Manège Poneys Marionnettes" (luettelo, rivit peräkkäin) | Kuvateksti ilman vuotta: "Nukketeatteri Luxembourgin puistossa (Agence Rol, PD)". Jakson 5 teksti ("…puistossa on nukketeatteri, ja … lapset uittavat purjeveneitä") säilyy: "Marionnettes" ja "Voiliers" ovat senaatin sivun toimintojen luettelossa. Kuvan oma päiväys kuuluu kuvan lähteeseen (Agence Rol / BnF Gallica), ei nostoon. |

Lisähuomio (L): samalta sivulta "Il fut décidé en 1865 de limiter au sud le jardin par une rue ouverte dans le prolongement de la rue de l'Abbé-de-l'Épée" ja "Les aménagements d'Haussmann se firent largement aux dépens du parc" (`v/jardin-histoire2.txt`): tukee jakson 4 väitettä (1860-luvun katutyöt veivät osan puistoa); "Napoleon III:n" ei ole sivulla, vain Haussmann ja Second Empire. Suositus: "Haussmannin katutyöt veivät 1860-luvulla osan siitä." (jakso 4). Lisäksi: sivu sanoo vain "Elle décide de construire un palais italien afin de retrouver l’atmosphère de son pays natal"; Palazzo Pitti, Firenze ja Tommaso Francini puiston muotoilijana eivät ole virallisilla sivuilla (Francine mainitaan vain Médicis-lähteen suunnittelijana: "Thomas Francine, Intendant Général des Eaux et Fontaines, en aurait dessiné les plans", `v/jardin-patrimoine.txt`). Visa (Pitti) ja jakso 3 ovat siis edelleen vailla virallista lähdettä.

---

#### Sacré-Cœur

Virallinen lähde kaikissa: Basilique du Sacré-Cœur de Montmartre (kirkon oma virallinen sivusto) https://www.sacre-coeur-montmartre.com/ (haettu 25.11.2026).

### S1a. Mosaiikin ala

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| Mosaiikki "noin 470 neliömetriä", "kattoa koristaa" | LÄHDE LÖYTYI (475 m², kuorin mosaiikki) | https://www.sacre-coeur-montmartre.com/decouvrir/patrimoine-et-art-sacre/la-mosaique-du-choeur/ (`v/sacre-mosaique.txt`) | "Inaugurée en 1923, la mosaïque du chœur d’Olivier Merson, H. M. Magne et R. Martin, avec ses 475 m2, est l’une des plus grandes du monde." | Jakso 5 (181 merkkiä, vanha 173): "Sisällä kuorin mosaiikki on yksi maailman suurimmista, 475 neliömetrin kokoinen. Tornissa riippuu Savoyarde, 19 tonnia painava kello, yksi maailman suurimmista heiluvista kelloista." (Savoyarde, ks. lisähuomio alla.) |

### S1b. Kalkkikiven valkeneminen sateella

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| "Erikoisesta kalkkikivestä, joka valkenee sateella" (visa: "Kalkkikivi valkenee sateella") | LÄHDE LÖYTYI "valkenee sateella" -osalle (virallinen sivu sanoo juuri tämän); sana "kalkkikivi" ei esiinny virallisilla sivuilla (vain "pierres", Château-Landonin louhos) | https://www.sacre-coeur-montmartre.com/decouvrir/patrimoine-et-art-sacre/lentree-et-sa-facade/ (`v/sacre-facade.txt`) | "Ses pierres sont extraites de la carrière de Château-Landon, à 25 km environ au sud de Fontainebleau" ja "ces pierres blanchissent au contact de la pluie" | Jakso 4 (140 merkkiä, vanha 131): "Ulkoseinät on tehty Château-Landonin louhoksen kivestä, joka valkenee sateella. Siksi kirkko pysyy valkoisena, vaikka se on yli satavuotias." Visa: oikea vastaus "Kivi valkenee sateella (oikea)" (ei "kalkkikivi"). Aiempi A1:n ehdotus "sade pitää kiven valkoisena" ei ole tarpeen: virallinen sivu sanoo "blanchissent" (valkenee). |

### S1c. Valmistuminen 1914 / 1923

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| "Kirkko valmistui vasta lähes neljäkymmentä vuotta myöhemmin" (1914), "vihittiin viiden vuoden kuluttua" (1919); vuosirivi "1914 · valmistui" | MUOTOILTU YHTEISYMMÄRRYKSEEN. Virallinen sivu ei sano "valmistui 1914": vihkiäiset oli suunniteltu 17.10.1914, sota lykkäsi ne, vihkiminen 16.10.1919. Mosaiikki "inaugurée en 1923" (ks. S1a). | https://www.sacre-coeur-montmartre.com/decouvrir/notre-histoire/les-grandes-etapes-de-la-construction/ (`v/sacre-etapes.txt`) | "1875 : Pose de la première pierre." ja "1914-1918 : la Première guerre mondiale suspend la consécration de la Basilique, initialement prévue le 17 octobre 1914." ja "16 octobre 1919 : Consécration de la Basilique du Sacré-Coeur de Montmartre, plus de 40 ans après la pose de la première pierre." | Jakso 3 (203 merkkiä, vanha 143): "Rakennustyöt alkoivat kukkulalla. Vihkiäiset oli määrä pitää vuonna 1914, mutta ensimmäinen maailmansota lykkäsi ne, ja kirkko vihittiin käyttöön vasta yli neljäkymmentä vuotta ensimmäisen kiven jälkeen." Vuosirivit: 1875 · työ alkoi (ok); "1914 · valmistui" vaihdetaan: "1914 · vihkiäiset lykättiin" (20 merkkiä); 1919 · vihittiin (ok). Jos halutaan lyhyempi: poista 1914-rivi ja jakso 3 lyhenee ilman 1914-lausetta. "Yli satavuotias" (jakso 4) pitää (1919 → 2026 = 107 v). |

### S1d. Hankkeen hyväksyntä 24.7.1873

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| "Kansalliskokous hyväksyi hankkeen vuonna 1873" (tarkka päivä 24.7.1873 ei ole tekstissä) | LÄHDE LÖYTYI vuodelle ja kuukaudelle (heinäkuu 1873). Päivää 24. ei virallisilla sivuilla; älä käytä päivää. | https://www.sacre-coeur-montmartre.com/decouvrir/notre-histoire/les-grandes-etapes-de-la-construction/ (`v/sacre-etapes.txt`) ja https://www.sacre-coeur-montmartre.com/decouvrir/notre-histoire/le-voeu-national/ (`v/sacre-voeu.txt`) | "1873 : en juillet, l’Assemblée nationale vote d’utilité publique la construction de la basilique du Vœu national" ja "En 1873 : l’Assemblée nationale vote le projet de construction du « Sanctuaire du Vœu national » comme d’utilité publique." | Jakso 2 (261 merkkiä, vanha 286): "Ranska oli hävinnyt sodan Preussille, ja häviön jälkeen annettiin kansallinen lupaus rakentaa Jeesuksen sydämelle omistettu kirkko sovitukseksi. Kansalliskokous julisti hankkeen yleishyödylliseksi vuonna 1873. Arkkitehti Paul Abadie voitti suunnittelukilpailun." Syy: virallinen sana on "vote d'utilité publique", ei "hyväksyi"; ja "lähes kahdeksankymmenen ehdotuksen" -lukua (77/78) ei ole virallisella sivulla, vain "1874 : Le concours d’architectes est remporté par Paul Abadie" (`v/sacre-etapes.txt`). Vuosirivi "1873 · hanke hyväksyttiin" voi jäädä. |

Lisähuomio (S1): Savoyarde. Virallinen: "Elle pèse 19 tonnes!" ja "l’une des plus grosses cloches du monde, du moins parmi celles qui peuvent se balancer" (`v/sacre-facade.txt`). "Ranskan suurin kello" ja "lähes 19 tonnia" eivät ole virallisella sivulla, siksi S1a:n uusi muotoilu "19 tonnia painava kello, yksi maailman suurimmista heiluvista kelloista". Sovitus: virallinen vœu national -sivu sanoo "en signe de pénitence, de confiance, d’espérance et de foi" ja korostaa, että lupaus syntyi Preussin tappion jälkeen 8.12.1870 eikä Kommuunin reaktiona; nostoteksti ei väitä Kommuunia, ei muutosta.

---

#### Erä 2

### Panthéon

#### P1. "sairastui vakavasti sotaretkellä" ja lupauksen järjestys

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| Ludvig XV "sairastui vakavasti sotaretkellä ja lupasi, että jos hän toipuu, … Geneviève saa uuden kirkon" | MUOTOILTU YHTEISYMMÄRRYKSEEN. Virallinen sivu: sairastui Metzissä Itävallan perimyssodan aikana (ei sanaa "sotaretki"); lupaus tuli vasta paranemisen jälkeen. | Centre des monuments nationaux / Panthéon: https://www.paris-pantheon.fr/decouvrir/histoire-du-pantheon (haettu 25.11.2026; tallennettu `v/pantheon-historia.txt`) | "En 1744, au cours de la guerre de Succession d’Autriche, Louis XV tombe gravement malade à Metz et invoque la protection de sainte Geneviève" ja "Miraculeusement rétabli, le roi se rend en pèlerinage à l'abbaye située sur la montagne Sainte-Geneviève." ja "Il promet alors aux religieux la reconstruction de leur très ancienne église" | Jakso 2 (265 merkkiä, vanha 246): "Kuningas Ludvig viidestoista sairastui vakavasti Metzissä sodan aikana ja pyysi apua Pariisin suojeluspyhimys Genevièveltä. Kun hän parani, hän lupasi rakennuttaa tälle uuden kirkon. Arkkitehti Soufflot'n suunnitteleman kirkon peruskiven kuningas laski vuonna 1764." (Viimeinen lause korjaa myös "rakennustyöt alkoivat 1750-luvulla", ks. alla.) |

Lisähuomio (P1): virallinen sivu ei tue lausetta "rakennustyöt alkoivat 1750-luvulla": "Le 6 septembre 1764, près de 20 ans plus tard, la première pierre est posée par le roi en personne." Soufflot'n kuolema ja Rondeletin valmistuminen 1790 ovat virallisia: "Son collaborateur, Maximilien Brébion et son élève, Jean-Baptiste Rondelet prennent le relais jusqu’à la fin du chantier, en 1790" (`v/pantheon-historia.txt`). Vuosi 1791: "Le décret de 1791 transforme l'église en Panthéon" (`v/pantheon-figures.txt`) ja kryptasivu (`v/pantheon-crypte.txt`: "En 1791, c’est l’Assemblée Constituante, à l’origine de la création du Panthéon").

#### P2. Mirabeaun "salaiset yhteydet hoviin"

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| Mirabeau kannettiin ulos, "kun hänen salaiset yhteytensä hoviin paljastuivat" | LÄHDE LÖYTYI (sanamuoto: salainen kirjeenvaihto kuninkaan kanssa) | Centre des monuments nationaux / Panthéon: https://www.paris-pantheon.fr/decouvrir/quelles-sont-les-grandes-figures-du-pantheon (haettu 25.11.2026; tallennettu `v/pantheon-figures.txt`) | "trois personnes seront expulsées, dont Mirabeau, après la découverte de sa correspondance secrète avec le Roi." | "…kun hänen salainen kirjeenvaihtonsa kuninkaan kanssa paljastui." (ks. P3:n kokonainen jakso 4) |

#### P3. Mirabeaun siirto 1794 / "kolme vuotta myöhemmin"

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| "Kolme vuotta myöhemmin hänet kannettiin ulos" (1794) ja vuosirivi "1794 · Mirabeau ulos"; "Ensimmäisenä kryptaan kannettiin" | MUOTOILTU YHTEISYMMÄRRYKSEEN. Virallinen sivu ei anna ulossiirron vuotta eikä sano "ensimmäisenä" (1794 mainitaan vain Rousseaun saapumisena). Hakuja: Panthéon-sivusto (3 sivua) ja Assemblée nationale (arvattu osoite, VIRHE 404). | https://www.paris-pantheon.fr/decouvrir/histoire-du-pantheon (`v/pantheon-historia.txt`) ja https://www.paris-pantheon.fr/decouvrir/quelles-sont-les-grandes-figures-du-pantheon (`v/pantheon-figures.txt`), haettu 25.11.2026 | "suite à la disparition de Mirabeau en 1791, une nécropole nationale réservée au culte des hommes illustres." ja "Le décret de 1791 transforme l'église en Panthéon" | Jakso 4 (196 merkkiä, vanha 146): "Kreivi Mirabeaun kuoleman jälkeen kirkosta tuli kansakunnan hautapaikka, ja hänet haudattiin sinne. Myöhemmin hänet kannettiin ulos, kun hänen salainen kirjeenvaihtonsa kuninkaan kanssa paljastui." Poista vuosirivi "1794 · Mirabeau ulos" (vuosirivi 1791 pysyy). Visa: "Mitä kreivi Mirabeaulle tapahtui hautaamisen jälkeen? · Hänet kannettiin ulos kryptasta (oikea) · …" (poista "kolme vuotta kryptaan viennin jälkeen"; väärät vaihtoehdot ennallaan). |

### Notre-Dame

Virallinen lähde: Ranskan kulttuuriministeriö, Notre-Dame de Paris -sivusto https://notre-dame-de-paris.culture.gouv.fr/fr/le-monument (haettu 25.11.2026; tallennettu `v/notredame-monument.txt`). Sivu `/fr/structures` (`v/notredame-structures.txt`) käsittelee vain palon jälkeistä rakennearviota eikä mainitse tukikaaria.

#### N1. "aikansa insinööritaidon huippu"

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| "Kirkko oli aikansa insinööritaidon huippu" | MUOTOILTU YHTEISYMMÄRRYKSEEN. Virallinen sivu ei kehu insinööritaitoa eikä käytä sanaa "uraauurtava"; se sanoo kirkon olevan yksi Ranskan vanhimmista goottikatedraaleista. | Kulttuuriministeriö, https://notre-dame-de-paris.culture.gouv.fr/fr/le-monument | "C’est l’une des plus anciennes cathédrales gothiques de France (avec Noyon, Senlis, Laon et Sens). La majeure partie de la construction débute en 1163 et s’achève en 1345." | Jakso 2 (222 merkkiä, vanha 201): "Notre-Damen rakentaminen alkoi vuonna 1163, ja työ kesti yli sata vuotta. Kirkko oli yksi Ranskan vanhimmista goottilaisista katedraaleista, ja sen kivikattoa kannattelivat ulkopuoliset tukikaaret eli lentävät tukipilarit." Huom. ehdotus "uraauurtava" ei saa virallista tukea; käytä yllä olevaa. Lentävien tukipilarien osalta virallista lainausta ei löytynyt (ks. lisähuomio). |

#### N2. "kirkon alttarilla"

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| "Napoleon oli kruunannut itsensä keisariksi kirkon alttarilla" | MUOTOILTU YHTEISYMMÄRRYKSEEN. Virallinen sivu: "sacre de Napoléon en 1804" (kruunajaiset), ei alttaria eikä sanaa "itsensä". | Kulttuuriministeriö, https://notre-dame-de-paris.culture.gouv.fr/fr/le-monument | "le sacre de Napoléon en 1804" | Jakso 4 (63 merkkiä, vanha 75): "Jo sitä ennen Napoleon oli kruunattu keisariksi tässä kirkossa." Vuosirivi "1804 · Napoleonin kruunaus" ok. Visan kysymys ("Mitä Napoleon teki Notre-Damen alttarilla?"): "Mitä Napoleonille tapahtui Notre-Damessa vuonna 1804? · Hänet kruunattiin keisariksi (oikea) · …" ja väärät vaihtoehdot ("Antoi kruunun paaville", "Kruunasi veljensä kuninkaaksi") pitää muotoilla uusiksi passiiviin; tämä on KK:n päätös. Jos KK haluaa säilyttää "kruunasi itsensä" (historiallisesti tunnettu, Wikipedia on samaa mieltä), sille tarvitaan erillinen virallinen lähde (ei löytynyt tästä sivusta). |

#### N3. "kiitosjumalanpalvelus"

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| "Pariisin vapautumisen kiitosjumalanpalvelukseen osallistui kenraali de Gaulle" (26.8.1944; Wikipedia: "special Mass") | LÄHDE LÖYTYI sanalle "kiitosjumalanpalvelus": virallinen sivu sanoo Te Deum. De Gaullen osallistumista ei sivulla (hänet mainitaan vain myöhempien messujen yhteydessä). | Kulttuuriministeriö, https://notre-dame-de-paris.culture.gouv.fr/fr/le-monument | "la célébration d’un Te Deum lors de la libération de Paris le 26 août 1944" | Jakso 3 (123 merkkiä, vanha 125): "Katedraalissa nähtiin historian suuria hetkiä. Pariisin vapautumista juhlittiin siellä Te Deum -kiitosjumalanpalveluksella." Vuosirivi: "1944 · vapautumisen Te Deum" (20 merkkiä). De Gaulle pois, koska virallista lähdettä ei saatu; jos KK haluaa säilyttää hänet, tarvitaan oma virallinen lähde. Jakson 3 puuttuvan kuvan tarve (de Gaulle) lakkaa. |

#### N4. Kuvateksti "Notre-Damen länsijulkisivu maaliskuussa 2025"

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| Kuvan ajankohta maaliskuu 2025 | LÄHDE LÖYTYI kuvan omasta lähteestä (ei virallinen lähde; kuvan päiväys on kuvatiedoston ominaisuus, ei väite Notre-Damesta). Kuvaa ei haettu uudelleen tässä ajossa. | Nostokuvien tuotantodokumentti `docs/raportit/pariisi-nostojen-kuvat-era2-k4-20261120.md` (rivi 502): Chabe01, Wikimedia Commons (CC BY-SA 4.0), tiedosto notre-dame-2019-nyt.jpg | "Cath%C3%A9drale_Notre_Dame_-_Paris_IV_(FR75)_-_2025-03-29_-_1.jpg" (Commons-tiedoston nimi, päiväys 2025-03-29) | Ei muutosta, jos Commons-tiedoston päiväys hyväksytään kuvan lähteeksi. Varmempi vaihtoehto ilman kuukautta: "Notre-Damen länsijulkisivu vuonna 2025". Huom.: virallinen sivusto (`v/notredame-etusivu.txt`) on restaurointivaiheen tilanteessa eikä vahvista uudelleenavausta; "taas avoinna yleisölle" (jakso 5) on siis edelleen vailla virallista lähdettä tässä ajossa. |

Lisähuomio (N): lentävät tukipilarit (jakson 2 loppu ja kuvateksti) eivät ole virallisella sivulla; Napoleonin kruunaus 1804 ja Te Deum 1944 ovat. 1163 ja "yli sata vuotta" ovat virallisia (1163 → 1345).

### Saint-Eustache

#### E1. 1754 julkisivutyö (alkoi vai uusittiin)

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| Vuosirivi "1754 · julkisivutyö alkoi" ja jakso 4 "Seuraavalla vuosisadalla länsijulkisivua alettiin rakentaa uudelleen, mutta uusi julkisivu jäi kesken" | LÄHDE LÖYTYI: 1754 on uuden portaalin peruskiven laskuvuosi (alkoi), ja julkisivu jäi kesken | Saint-Eustachen seurakunta / kirkon virallinen sivusto: https://www.saint-eustache.org/histoire-et-patrimoine/histoire-de-leglise/ (haettu 25.11.2026; tallennettu `v/eustache-histoire.txt`) | "Le 22 mai 1754, le duc de Chartres – futur Philippe-Egalité – pose la première pierre du portail actuel." ja "la construction, continuée par Pierre-Louis Moreau, est restée inachevée… jusqu’à aujourd’hui !" ja "En 1655, Colbert, paroissien et premier marguillier de Saint-Eustache, fait aménager deux chapelles sous les tours de la façade, ce qui en compromet gravement la solidité." | Ei muutosta jaksoon 4. Vuosirivi vaihtoehtoisesti tarkemmaksi: "1754 · julkisivun peruskivi" (20 merkkiä); "julkisivutyö alkoi" on myös oikein. |

Lisähuomio (E): samalta viralliselta sivulta vahvistuvat muutkin erän väitteet: kappeli 1213, peruskivi 19.8.1532, vihkiminen 26.4.1637, Richelieu ja Molière kastettiin, Ludvig XIV:n ensimmäinen ehtoollinen 1649, kirkko suljettu 1793 ja "temple de l’Agriculture" (`v/eustache-histoire.txt`, rivit 21–33). Les Hallesin siirto Rungisiin mainitaan, vuotta 1969 ei.

---

#### Lisähuomiot (virallisten sivujen ristiriidat ja aukot muissa väitteissä)

| kohta | havainto |
|---|---|
| Panthéon jakso 2 | "rakennustyöt alkoivat 1750-luvulla": virallinen peruskivi 6.9.1764; korjattu P1:ssä. |
| Panthéon jakso 2 | Lupaus tuli virallisen sivun mukaan paranemisen jälkeen, ei ennen; korjattu P1:ssä. |
| Panthéon jakso 4 | "Ensimmäisenä kryptaan" ja 1794: ei virallista lähdettä; korjattu P3:ssa. |
| Panthéon jakso 5 | Foucaultin heiluri 1851 (67 m) ja Curie: heilurisivua https://www.paris-pantheon.fr/decouvrir/le-pendule-de-foucault ei haettu; Curie 1995 vahvistuu: "En 1995, Marie Curie est la première femme à entrer au Panthéon pour ses mérites propres." (`v/pantheon-crypte.txt`). Voltaire 1791, Rousseau 1794 vahvistuvat (`v/pantheon-crypte.txt`). Victor Hugon hauta: krypta-sivu nimeää hänet, "funérailles de Victor Hugo, en 1885" (`v/pantheon-historia.txt`). |
| Concorden aukio | Obeliskin 3 300 vuoden ikä, pystytys 1836, väkijoukko ja laivakuljetus: ei virallista lähdettä haettu tai löydetty (vain "érection de l’obélisque" CMN:n sivulla). Concorden aukion nimi ja Ludvig XV:n patsas: CMN Hôtel de la Marine -sivu vahvistaa "La place Louis XV, actuelle place de la Concorde, doit sa création à la volonté de la Ville de Paris d’édifier une statue en l'honneur du roi Louis XV en 1748" ja "à partir de 1795" nimi Concorde (`v/marine-historia.txt`); Gabriel: "c’est Ange-Jacques Gabriel, Premier architecte du Roi, qui effectue une synthèse des différents projets" (vuosi 1757 vuosirivissä ei vahvistettu). |
| Luxembourg | Pitti, Firenze, Francini puiston muotoilijana: ei virallista lähdettä (ks. L2:n lisähuomio). |
| Sacré-Cœur | "Ranskan suurin kello", "kalkkikivi", "lähes 80 ehdotusta": ei virallista; korjattu S1:ssä. |
| Notre-Dame | Lentävät tukipilarit, uudelleenavaus 2024 ja "taas avoinna": ei virallista lähdettä tässä ajossa. |

---

#### Haut KIELLETTY / VIRHE ja väitteet joille lähdettä ei saatu

KIELLETTY (3, kaikki aiemmassa ajossa; ei toista osoitetta samalle lähteelle):
- https://monumentum.fr/ (robots.txt antoi HTTP 503)
- https://www.pop.culture.gouv.fr/notice/merimee/PA00088812 (robots.txt antoi HTTP 308)
- https://www.notredamedeparis.fr/ (robots.txt antoi HTTP 403)

VIRHE (4):
- https://wwwarchive2023.senat.fr/histoire/fonds_precieux_numerise/fonds_precieux_palais_luxembourg.html (HTTP 404; aiempi ajo)
- https://notre-dame-de-paris.culture.gouv.fr/ (HTTP 301 uudelleenohjaus; kohde `/fr` haettiin erikseen työkalun ohjeen mukaan ja onnistui; aiempi ajo)
- https://www2.assemblee-nationale.fr/decouvrir-l-assemblee/histoire/grands-moments-d-eloquence/mirabeau-23-juin-1789 (HTTP 404, arvattu osoite; tämä ajo)
- https://www.saint-eustache.org/histoire-de-leglise/ (HTTP 301; kohde `/histoire-et-patrimoine/histoire-de-leglise/` haettu erikseen ja onnistui; tämä ajo)

Väitteet, joille virallista lähdettä ei saatu: C1a (obeliskin lahjoitusvuosi), C1b (Niili; nyt "Egyptistä", ilman virallista lainausta), L2 (nukketeatterin vuosi 1933), S1b:n sana "kalkkikivi", P3 (Mirabeaun ulossiirron vuosi 1794 ja "ensimmäisenä"), N2:n "kruunasi itsensä" ja "alttari", N3:n de Gaullen osallistuminen, N1:n "uraauurtava"/"insinööritaito" sekä lentävät tukipilarit.

Hakumäärä: poikkeamat "enintään 2 hakua per väite" -säännöstä (avoimesti): C1 (Hôtel de la Marine: aiempi ajo etusivu + historiasivu, tämä ajo kaksi lisäsivua = 4 sivua yhdeltä laitokselta, kaikki robots-sallittuja), Saint-Eustache (etusivu navigointiin + uudelleenohjattu osoite + kohdesivu = 3 pyyntöä, joista yksi 301), Notre-Dame (kolme sivua kulttuuriministeriön sivustolta: `/fr`, `/fr/le-monument`, `/fr/structures` neljälle väitteelle). Mitään estoa ei kierretty.

Tallennetut apuskriptit kansiossa `v/`: `h2t.py` (HTML → teksti), `tarkista.py` (lainausten tarkistus), `pituus.py` (merkkimäärät).

# LIITE V3: virallisten lähteiden haku, erä 3


Menetelmä: vain `tools/hae-robots.py` (loki: `v/loki.txt`), haut peräkkäin, kaikki haettu 25.11.2026. Wikipediaa ei käytetty. Sivut tallennettu kansioon `v3/` (.html ja .txt; muunnos `v/h2t.py`). Lainaukset tarkistettu grepillä tallennetuista .txt-tiedostoista (kaikki 7 lainausta löytyvät sanatarkasti). Lainaukset ovat ranskaa. Isoisän koukun fiktio-osia (kapeat kadut, Seinen vasen ranta, Rivolin hevosvaunut) ei haettu (KK:n ohje).

Raja "enintään 2 hakua per väite" pidettiin: Pompidou-väitteet 2 hakua (etusivu + historiasivu), Place des Vosges 2 (Sullyn etusivu + passage-sivu), Invalidit 2 (musee-armee.fr juuri = VIRHE 307, sitten accueil.html), Metro 1 (ratp.fr = KIELLETTY, lähde päättyi; muuta osoitetta tai RATP-ryhmän sivua ei yritetty).

Ratkaisuluokat: LÄHDE LÖYTYI / MUOTOILTU YHTEISYMMÄRRYKSEEN / POISTETTAVA. Lyhenne "v3/" = `/Users/Shared/Claude/luovutukset/sk-lahteet-20261125/v3/`.

#### Yhteenveto

| # | väite | ratkaisu |
|---|---|---|
| PO1 | kilpailun alkuvuosi 1970 (vai 1971); vuosirivi "1970–1971 arkkitehtikilpailu" | MUOTOILTU (virallinen: keskus päätettiin 1969; kilpailua ei vahvisteta) |
| PO2a | Piano ja Rogers suunnittelijoina | LÄHDE LÖYTYI |
| PO2b | Pianon "italialainen" ja Rogersin "britti" | POISTETTAVA |
| PO3 | rakennustyöt alkoivat 1972 (vuosirivi) / "1970-luvun alussa" | POISTETTAVA |
| PO4 | "vain puolet tontista, toinen puoli aukioksi" | POISTETTAVA |
| PO5 | avattiin 1977 (lisätarkistus) | LÄHDE LÖYTYI |
| PO6 | suljettu 2025-, avautuu 2030 (lisätarkistus, osittainen) | LÄHDE LÖYTYI (osittainen) |
| PV1 | aukio "hovin juhlien ja kävelyn paikaksi" | POISTETTAVA |
| PV2 | aiempi nimi Place Royale (lisätarkistus) | LÄHDE LÖYTYI |
| IN1 | sarkofagin kivi Äänisjärveltä, Karjalasta | POISTETTAVA |
| IN2 | sarkofagin väri "punainen" | POISTETTAVA (värisana pois) |
| ME1 | Guimardin sisäänkäynnit suojeltu 1978, "valtaosa" / "kaikki säilyneet" | POISTETTAVA |
| ME2 | "sopivat yhteen kuin rakennussarja", "mihin tahansa kadunkulmaan" | POISTETTAVA |

Luvut: LÄHDE LÖYTYI 4 (näistä 1 osittainen), MUOTOILTU 1, POISTETTAVA 8 (yhteensä 13 väitettä). KIELLETTY 1, VIRHE 1.

---

#### Pompidou-keskus

Virallinen lähde kaikissa: Centre Pompidou (laitoksen oma sivusto).

### PO1. Kilpailun alkuvuosi (1970 vai 1971)

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| Vuosirivi "1970–1971 · arkkitehtikilpailu"; jakso 2 "kansainvälisellä arkkitehtikilpailulla … Kilpailun voittivat…" | MUOTOILTU YHTEISYMMÄRRYKSEEN. Virallinen sivu ei mainitse arkkitehtikilpailua eikä sen vuotta; se sanoo, että presidentti Pompidou päätti keskuksesta 1969. | Centre Pompidou, Histoire du Mnam/Cci: https://www.centrepompidou.fr/fr/collection/histoire-du-musee-national-dart-moderne-centre-de-creation-industrielle (haettu 25.11.2026; `v3/pompidou-histoire.txt`) | "décidé en 1969 par le nouveau président de la République, Georges Pompidou" | Jakso 2 (noin 160 merkkiä, vanha 232): "Pariisiin päätettiin vuonna 1969 perustaa uusi taiteen ja kulttuurin keskus, joka nimettiin Ranskan presidentin Georges Pompidoun mukaan. Sen suunnittelivat Renzo Piano ja Richard Rogers." Vuosirivi "1970–1971 · arkkitehtikilpailu" vaihdetaan: "1969 · keskus päätettiin" (20 merkkiä). Jakson 3 sana "Voittajat" (viittaa kilpailuun) vaihdetaan: "Suunnittelijat veivät rakenteet…". Jos KK haluaa säilyttää kilpailun, sille tarvitaan oma virallinen lähde (ei löytynyt). |

### PO2a / PO2b. Piano ja Rogers; kansalaisuudet

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| Piano ja Rogers suunnittelivat keskuksen (PO2a) | LÄHDE LÖYTYI | Centre Pompidou, sama sivu kuin PO1 (`v3/pompidou-histoire.txt`) | "En 1977, à l’ouverture du Centre, conçu par Renzo Piano et Richard Rogers" | Ks. PO1:n jakso 2. |
| "italialainen Renzo Piano ja britti Richard Rogers" (PO2b) | POISTETTAVA. Virallinen sivu ei mainitse kansalaisuuksia; muuta virallista lähdettä ei saatu 2 haun rajassa. | Haettu: https://www.centrepompidou.fr/fr ja sama historiasivu; kansalaisuuksista ei mainintaa | – | Poista sanat "italialainen" ja "britti" (PO1:n muotoilu ei niitä sisällä). |

### PO3. Rakennustyöt alkoivat 1972 (vai 1971)

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| Vuosirivi "1972 · rakennus alkoi"; jakso 3 "Rakennustyöt alkoivat 1970-luvun alussa" | POISTETTAVA. Virallinen sivu ei kerro työmaan alkamisvuotta (vain päätös 1969 ja avaus 1977). | Haettu: Centre Pompidou -sivut kuten PO1; ei mainintaa | – | Poista vuosirivi "1972 · rakennus alkoi" ja jakson 3 ensimmäinen lause "Rakennustyöt alkoivat 1970-luvun alussa." Lisää tilalle vuosirivi "1977 · avattiin" (jo olemassa). Jakson 3 muut väitteet (rakenteet ulkopuolelle, putkien värit) eivät kuulu tähän ajoon eikä niille saatu virallista lähdettä. |

### PO4. "Rakennus vei vain puolet tontista, ja toinen puoli jäi aukioksi"

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| Rakennus vei puolet tontista; toinen puoli aukioksi (piazza) | POISTETTAVA. Virallisilla sivuilla ei tontin jakoa. | Haettu: Centre Pompidou -sivut kuten PO1; ei mainintaa | – | Jakso 4: "Keskus avattiin vuonna 1977." (jättää pois puolet tontista ja piazzan). Visa (jakso 4, "Mitä Pompidou-keskus jätti tontin toiselle puolelle?") menettää vastauksensa: KK päättää uuden visan (esim. "Minä vuonna Pompidou-keskus avattiin? 1977 (oikea) · …"). |

### PO5. Avattiin 1977 (lisätarkistus)

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| "Keskus avattiin vuonna 1977", vuosirivi 1977 | LÄHDE LÖYTYI | Centre Pompidou, sama sivu kuin PO1 | "En 1977, à l’ouverture du Centre, conçu par Renzo Piano et Richard Rogers" | Ei muutosta. |

### PO6. Peruskorjaus ja uudelleenavaus 2030 (lisätarkistus, osittainen)

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| "Talo on suljettu uuteen peruskorjaukseen … avautuu uudelleen vuonna 2030" | LÄHDE LÖYTYI (osittainen: sivu kertoo ohjelman olevan muualla 2025–2030; "Le Centre se métamorphose" -valikkokohta; ei suoraa lausetta uudelleenavauksesta) | Centre Pompidou, etusivu: https://www.centrepompidou.fr/fr (haettu 25.11.2026; `v3/pompidou-etusivu.txt`) | "De 2025 à 2030, retrouvez-nous ici" | Ei muutosta; vuosi 2030 pysyy "määrä avautua" -muodossa. Jakson 5 ensimmäisen peruskorjauksen "vuosituhannen vaihteessa / 2000" ei kuulunut tähän ajoon eikä sitä vahvistettu. |

---

#### Place des Vosges

### PV1. "Kuningas Henrik neljäs määräsi aukion rakennettavaksi hovin juhlien ja kävelyn paikaksi"

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| Aukion tarkoitus: "hovin juhlien ja kävelyn paikaksi" | POISTETTAVA. Virallinen sivu ei kerro aukion tarkoitusta. Haettu: Hôtel de Sully (Centre des monuments nationaux): https://www.hotel-de-sully.fr/ ja https://www.hotel-de-sully.fr/decouvrir/un-passage-secret-vers-la-place-des-vosges (25.11.2026; `v3/sully-etusivu.txt`, `v3/sully-passage.txt`); ei mainintaa tarkoituksesta, Henrik IV:stä eikä juhlista. | – | – | Jakso 2: "Kuningas Henrik neljäs määräsi aukion rakennettavaksi, mutta hänet murhattiin ennen kuin aukio valmistui." (poistaa vain tarkoituslauseen; murhaväitteet eivät kuuluneet tähän ajoon). Visa (Henrik IV:lle tapahtui ennen valmistumista) ei muutu. |

### PV2. Aiempi nimi Place Royale (lisätarkistus)

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| Jakso 5: aukiota "oli ennen kutsuttu nimellä Place Royale" | LÄHDE LÖYTYI | Centre des monuments nationaux, Hôtel de Sully: https://www.hotel-de-sully.fr/decouvrir/un-passage-secret-vers-la-place-des-vosges (haettu 25.11.2026; `v3/sully-passage.txt`) | "reliant la rue Saint-Antoine à la place des Vosges, anciennement place Royale" | Ei muutosta. Nimen vaihtumisvuotta 1800 sivu ei vahvista. |

---

#### Invalidit

Haettu: Musée de l'Armée (laitoksen oma sivusto). `https://www.musee-armee.fr/` antoi VIRHE 307 (uudelleenohjaus `accueil.html`); kohde haettu erikseen (`v3/armee-accueil.txt`). Etusivulla ei ole mainintaa sarkofagista, kvartsiitista, Karjalasta, Äänisjärvestä tai Napoleonin haudasta (grep: quartzite, tombeau, Carélie, Onega, porphyre, sarcophage, 1840, 1861: ei osumia). Toista hakua ei tehty (2 hakua käytetty).

### IN1. Sarkofagin kivi Äänisjärveltä, Karjalasta

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| "joka louhittiin Äänisjärven rannalta Karjalasta"; visa "Mistä Napoleonin sarkofagin kivi louhittiin?" | POISTETTAVA | Virallista lähdettä ei saatu (musee-armee.fr, ks. yllä). | – | Jakso 4: "Vuonna 1840 Napoleonin jäännökset tuotiin Saint Helenan saarelta, ja kullatun kupolin alle rakennettiin avoin krypta. Sarkofagi veistettiin kvartsiitista. Keisari siirrettiin siihen parikymmentä vuotta myöhemmin." Huom.: sana "kvartsiitti" on vain nykytekstissä ja aiemmin tarkistetuilla (Wikipedia-)sivuilla; tässä ajossa virallisesti vahvistamaton. Visa pitää muotoilla uusiksi (KK:n päätös): kysymys "Mistä kivestä Napoleonin sarkofagi veistettiin?" oikea "Kvartsiitista", väärät esim. "Marmorista", "Graniitista", "Hiekkakivestä"; tai poistaa visa ja korvata esim. vuoden 1840 kysymyksellä. |

### IN2. Sarkofagin väri (punainen / violetti)

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| "punaisesta kvartsiitista" (lähteet: punainen vs. violetti) | POISTETTAVA (värisana). Virallinen lähde ei saatu; ehdotettua "punaruskea/punaviolettia"-muotoa ei voi perustaa virallisen lähteen sanamuotoon. | Haettu kuten IN1; ei mainintaa | – | Poista sana "punaisesta" (ks. IN1:n uusi jakso 4: "veistettiin kvartsiitista"). |

---

#### Metro 1900

### ME1. Guimardin sisäänkäynnit suojeltu 1978 ("valtaosa" / "kaikki säilyneet")

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| Jakso 5 "valtaosa niistä suojeltiin vuonna 1978 historiallisina monumentteina"; vuosirivi "1978 · valtaosa suojeltiin" | POISTETTAVA (vuosi ja osuus). Virallista lähdettä ei saatu: https://www.ratp.fr/ = KIELLETTY (robots.txt HTTP 403); lähde päättyi KK:n säännön mukaan (ei toista osoitetta, ei RATP-ryhmän sivuja). Muuta virallista osoitetta ei yritetty (ei tunnettua suoraa sivua). | – | – | Jakso 5: "Jäljellä on noin 90 sisäänkäyntiä, ja monet niistä on suojeltu historiallisina monumentteina. Ne näkyvät yhä Pariisin kadunkulmissa." (noin 140 merkkiä, vanha 146). Poista vuosirivi "1978 · valtaosa suojeltiin" (jäljelle vuosirivit 1900). "Noin 90" ja "yli 140" eivät kuuluneet tähän ajoon; niille ei virallista lähdettä. Visa (jakso 4: "Monet purettiin") ei muutu. |

### ME2. "Sopivat yhteen kuin rakennussarja" ja "mihin tahansa kadunkulmaan"

| väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| Jakso 3 "valurautaisia vakio-osia, jotka sopivat yhteen kuin rakennussarja"; jakso 4 "Samoista paloista sai kasattua sopivan sisäänkäynnin mihin tahansa kadunkulmaan" | POISTETTAVA (vertaus ja yleistys). Virallista lähdettä ei saatu (ratp.fr KIELLETTY, ks. ME1). | – | – | Jakso 3: "Hän piirsi valurautaisia vakio-osia, joista sisäänkäynnit koottiin." Jakso 4: "Sisäänkäyntejä tehtiin yli 140. Sitten tyyli meni pois muodista ja monet sisäänkäynnit purettiin." (poistaa lauseen "Samoista paloista …"). Huom.: "valurautaisia vakio-osia" ja "yli 140" säilyvät nykytekstistä, ilman virallista lähdettä; jos KK haluaa tiukasti virallisen, poista myös ne ("Hän piirsi sisäänkäynnit valuraudasta" ei sekään ole virallisesti vahvistettu). |

---

#### Haut KIELLETTY / VIRHE ja väitteet joille lähdettä ei saatu

KIELLETTY (1, tämä ajo):
- https://www.ratp.fr/ (robots.txt antoi HTTP 403; lähde päättyi, ei toista osoitetta)

VIRHE (1, tämä ajo):
- https://www.musee-armee.fr/ (HTTP 307 uudelleenohjaus; kohde `https://www.musee-armee.fr/accueil.html` haettu erikseen ja onnistui, mutta siitä ei löytynyt väitteen tietoja)

OK-haut (5): https://www.centrepompidou.fr/fr, https://www.centrepompidou.fr/fr/collection/histoire-du-musee-national-dart-moderne-centre-de-creation-industrielle, https://www.hotel-de-sully.fr/, https://www.hotel-de-sully.fr/decouvrir/un-passage-secret-vers-la-place-des-vosges, https://www.musee-armee.fr/accueil.html.

Aiemmin KIELLETTY (ei käytetty): monumentum.fr, pop.culture.gouv.fr, notredamedeparis.fr.

Väitteet, joille virallista lähdettä ei saatu (8): PO2b (Pianon ja Rogersin kansalaisuudet), PO3 (rakennustyöt 1972), PO4 (puolet tontista, piazza), PV1 (aukion tarkoitus "hovin juhlien ja kävelyn paikaksi"), IN1 (Äänisjärvi/Karjala), IN2 (sarkofagin väri), ME1 (suojelu 1978 ja osuus), ME2 (rakennussarja, mihin tahansa kadunkulmaan). PO1:n kilpailu on muotoiltu pois (vain päätös 1969 on virallinen).

Vaikutus ennen dataa: vuosirivit 1970–1971 ja 1972 (Pompidou) sekä 1978 (Metro) poistuvat, rivi 1969 lisätään; Pompidoun jakson 4 visa ja Invalidien jakson 4 visa on muotoiltava uusiksi (KK:n päätös); nostotekstit lyhenevät, ei merkkirajaongelmaa.

Tallennetut tiedostot kansiossa `v3/`: pompidou-etusivu, pompidou-histoire, sully-etusivu, sully-passage, armee-accueil (.html ja .txt).

# LIITE V4: virallisten lähteiden haku, erä 4


Menetelmä: vain `tools/hae-robots.py` (loki: `v/loki.txt`), haut peräkkäin, kaikki haettu 25.11.2026. Wikipediaa ei käytetty. Sivut tallennettu kansioon `v4/` (.html ja .txt; muunnos `v/h2t.py`). Hakukoneita ei käytetty; osoitteet arvattu tunnetuista virallisista sivustoista tai poimittu sivuston omista linkeistä. Kaikki 10 sanatarkkaa lainausta (ranskaa) tarkistettu grepillä tallennetuista .txt-tiedostoista (kukin löytyi 1 kertaa). Isoisän koukun fiktio-osia ei haettu.

Lyhenne `v4/` = `/Users/Shared/Claude/luovutukset/sk-lahteet-20261125/v4/`.

#### Yhteenveto (33 väitettä)

| ratkaisu | lkm | väitteet |
|---|---:|---|
| LÄHDE LÖYTYI (virallinen) | 3 | N4, N7, N9 (kaikki Notre-Damen virallinen sivusto, Kulttuuriministeriö) |
| MUOTOILTU YHTEISYMMÄRRYKSEEN | 21 | K2, K12, U5, U8, U10, U13, U14, P1, M1, S11, S14 (muotoilu perustuu aiemman ajon kahden sivun yhteisymmärrykseen; S14 lisäksi paris.fr); D1, D3, D4, D5, D6, D7, D8, D9, D10, D11 (EI LÄHDETTÄ tässä ajossa: yleistietoon perustuva ehdotus, KK päättää) |
| POISTETTAVA | 9 | B9, K7, K14, U6, P4, M2, N6, N11, D2 |

Virallisen lähteen sai siis vain 3 väitettä. Muille ei saatu virallista lähdettä (ks. KIELLETTY/VIRHE-lista ja "Raja ylittyi" lopussa).

#### 1. Bizet 1875

| väite-ID + väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| B9: yksi kriitikko moitti pääosan eleitä paheellisiksi | POISTETTAVA. Opéra-Comiquen sivu ei käsittele ensi-illan kritiikkiä; ainoa tuki oli yhden Wikipedia-sivun "tulkinta", ei "eleet" (ei saa käyttää uutena lähteenä). | Opéra-Comique, Histoire et patrimoine: https://www.opera-comique.com/fr/histoire-patrimoine-de-l-opera-comique (haettu 25.11.2026; `v4/oc-histoire.txt`). Etusivu https://www.opera-comique.com/fr haettu linkkien löytämiseksi. | – (sivu vahvistaa vain, että Carmen syntyi talossa: "la maison voit naître plusieurs œuvres qui marquent l’histoire lyrique : ... Carmen de Georges Bizet" ) | Jakso 4: "Alku meni hyvin, mutta yleisö kylmeni näytös näytökseltä. Bizet kuoli 3. kesäkuuta 1875, 36-vuotiaana." (kriitikkolause pois; visa ei riipu siitä) |

#### 2. Kirahvi 1827

Haettu: jardindesplantesdeparis.fr (KIELLETTY) ja mnhn.fr (KIELLETTY). Muuta virallista kirahvilähdettä ei yritetty (raja 2 hakua/väite täynnä; K14:llä myös paris.fr:n etusivu).

| väite-ID + väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| K2: saapui Marseilleen lokakuussa 1826 (en 31.10., fr 14.11.) | MUOTOILTU YHTEISYMMÄRRYKSEEN (molemmat sivut: syksy 1826) | ei virallista (MNHN KIELLETTY) | – | Jakso 2: "...ja eläin saapui laivalla Marseilleen syksyllä 1826." Vuosirivi "1826 · kirahvi Marseilleen" pysyy. |
| K7: vahattu sadetakki vaakunoilla | POISTETTAVA (sivuilla vain keltainen lämmikkeeksi tehty takki; ei yhteisymmärrystä) | ei virallista | – | Jakso 4: "Luonnontieteilijä Étienne Geoffroy Saint-Hilaire käveli kirahvin mukana, ja Lyonissa vastassa oli noin 30 000 ihmistä." (takkilause pois) |
| K12: noin 600 000 katsojaa (fr) vs. yli 100 000 (en) | MUOTOILTU YHTEISYMMÄRRYKSEEN (molemmat: yli 100 000) | ei virallista | – | Jakso 5: "Kesän aikana kirahvia kävi katsomassa yli 100 000 ihmistä." |
| K14: Jardin des Plantesissa on yhä eläintarha | POISTETTAVA (virallinen lähde estetty) | ei virallista (jardindesplantesdeparis.fr ja mnhn.fr KIELLETTY) | – | Jakso 5: lopeta lauseeseen "Eläin kuoli siellä lähes kahdeksantoista vuotta myöhemmin." Kuvateksti "Jardin des Plantesin eläintarha nykyään" -> "Jardin des Plantes nykyään" tai vaihda kuva. |

#### 3. Bukinistit 1859

Haettu: paris.fr etusivu (OK, linkeissä ei bukinisteja; sivuston osoitteet ovat numeroituja, ei arvattavissa) ja culture.gouv.fr PCI-luettelon sivu (VIRHE 308, uudelleenohjaus). Raja 2 täynnä jokaiselle.

| väite-ID + väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| U5: kielto sillalla 1600-luvun puolivälissä / vuosirivi 1649 (fr 1649, en 1756) | MUOTOILTU YHTEISYMMÄRRYKSEEN (molemmat: ennen vallankumousta) | ei virallista | – | Jakso 3: "Ennen vallankumousta sillalla annettiin määräys, joka kielsi kirjojen myynnin." Poista vuosirivi "1649 · kielto sillalla" (jää neljä riviä). |
| U6: ennen vallankumousta myyjiä noin 300 | POISTETTAVA | ei virallista | – | Poista luku: jakso 3 "...ja sana bouquiniste kirjattiin sanakirjaan." (ei lukua myyjistä) |
| U8: vuosirivi "sana sanakirjaan 1752" (sivut: 1762) | MUOTOILTU YHTEISYMMÄRRYKSEEN (molemmat 1762) | ei virallista | – | Jos rivi otetaan: "1762 · sana sanakirjaan" (ei 1752); muuten pidä pois (max 5 riviä). |
| U10: määräys 10.10.1859 | MUOTOILTU YHTEISYMMÄRRYKSEEN (molemmat: vuosi 1859, toimiluvat kiinteille paikoille) | ei virallista | – | Jakso 4: "Vuonna 1859 kaupunki antoi bukinisteille luvat kiinteille paikoille: myyjät saivat jäädä rannoille, mutta laatikot piti silti kantaa pois joka ilta." Vuosirivi "1859 · luvat" (selite ≤ 20 merkkiä). |
| U13: väri vuoden 1900 tienoilla | MUOTOILTU YHTEISYMMÄRRYKSEEN (ajankohta pois) | ei virallista | – | Jakso 5: "Laatikoilla on säädetty tummanvihreä väri." |
| U14: sama väri kuin junanvaunuissa | MUOTOILTU YHTEISYMMÄRRYKSEEN (vain yksi sivu tuki; sana vaunu pidetään nimenä, ei vertauksena) | ei virallista | – | Jakso 5: "Laatikoilla on säädetty tummanvihreä väri, jota kutsutaan nimellä vert wagon, vaunun vihreä." Jos KK haluaa vain yhteisymmärryksen, jätä nimi pois ja käytä U13:n muotoa. |

Johtolanka KK:lle (ei haettu, koska raja täynnä ja VIRHE lopettaa lähteen): virallinen PCI-sivu on uudelleenohjauksen kohde https://www.culture.gouv.fr/Thematiques/Patrimoine-culturel-immateriel/Inventaire-du-PCI-en-France/Les-bouquinistes-de-Paris (olemassaoloa ei vahvistettu).

#### 4. Patonki 1994

| väite-ID + väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| P1: patonki on Pariisin kuuluisin leipä | MUOTOILTU YHTEISYMMÄRRYKSEEN (superlatiivi pois) | ei virallista (UNESCO ICH KIELLETTY; economie.gouv.fr/DGCCRF VIRHE 404) | – | Jakso 2: "Patonki on yksi Ranskan ja erityisesti Pariisin tunnetuimmista symboleista, ja sitä koskevat tiukat säännöt." |
| P4: taikinaa ei saa missään vaiheessa pakastaa | POISTETTAVA | ei virallista (Légifrance KIELLETTY; kolmas osoite, katso loppu) | – | Poista lause "Taikinaa ei saa missään vaiheessa pakastaa." Jakso 3 alkaa: "Kaupunki on järjestänyt jo yli kolmenkymmenen vuoden ajan kilpailun parhaasta perinteisestä patongista." |

#### 5. Monet 1874

| väite-ID + väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| M1: Salon ei huolinut nuorten maalareiden töitä | MUOTOILTU YHTEISYMMÄRRYKSEEN (sivu: noin puolet hylättiin, ei kaikkia) | ei virallista (Musée d'Orsay KIELLETTY; Marmottan ei käsittele Salonia) | – | Jakso 2: "Pariisin virallinen vuosinäyttely Salon hylkäsi usein nuorten maalareiden töitä." |
| M2: ilman Salonia maalari jäi näkymättömäksi | POISTETTAVA (tulkinta) | ei virallista | – | Poista lauseenosa; jakso 2 jatkuu suoraan: "Joulukuussa 1873 Monet, Renoir ja muut nuoret maalarit perustivat oman yhdistyksen esittääkseen työnsä itse." |

Sivuhavainto (ei pyydetty, mutta löytyi): Musée Marmottan Monet, Collection Claude Monet: https://www.marmottan.fr/collections/claude-monet/ (`v4/marmottan-monet.txt`), lainaus: "l’iconique Impression, soleil levant . L’œuvre, qui est entrée dans l’histoire pour avoir donné son nom au groupe" ja "Dès 1940, le musée Marmottan s’ouvre à l’impressionnisme en devenant l’écrin de l’iconique Impression, soleil levant". Tukee M9 (nimi jäi ryhmälle) ja M11 (maalaus Marmottanissa) virallisesti.

#### 6. Piiritys 1870

| väite-ID + väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| S11: yksi kyyhky jaksoi kantaa jopa 18 filmiä (sivut: 20, yksi putki 21) | MUOTOILTU YHTEISYMMÄRRYKSEEN | ei virallista (Musée de La Poste KIELLETTY) | – | Jakso 4: "...ja yksi kyyhky jaksoi kantaa niitä jopa noin kaksikymmentä." |
| S14: Hôtel de Ville näkyy yhä Seinen yli | MUOTOILTU YHTEISYMMÄRRYKSEEN (osittainen virallinen tuki). Varoitus: alkuperäinen Hôtel de Ville paloi Kommuunin aikana 1871 ja rakennettiin uudelleen; "näkyy yhä" voi johtaa harhaan. Tätä ei tässä ajossa tarkistettu virallisesta lähteestä. | Mairie de Paris, paris.fr etusivu: https://www.paris.fr/ (haettu 25.11.2026; `v4/parisfr-etusivu.txt`) | "Rendez-vous à l'Hôtel de Ville pour participer à la soirée « Paris je m'engage » le 3 décembre prochain" | Jakso 5: "Piiritys päättyi tammikuussa 1871, ja Hôtel de Ville on yhä Pariisin kaupungin käytössä." Turvallisin vaihtoehto: poista Hôtel de Ville -lause ja lopeta "Piiritys päättyi tammikuussa 1871." (kuvateksti "Hôtel de Ville Seinen yli nykyään" vaihdetaan tai poistetaan). |

#### 7. Notre-Dame 2019

Virallinen lähde kaikissa: Ministère de la Culture, Notre-Dame de Paris (notre-dame-de-paris.culture.gouv.fr). Luotettavuuden vuoksi ei käytetty notredamedeparis.fr:ää (KIELLETTY).

| väite-ID + väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| N4: kattotuolisto oli pääosin 1200-luvulta | LÄHDE LÖYTYI | Ministère de la Culture, Les charpentes médiévales: https://notre-dame-de-paris.culture.gouv.fr/fr/les-charpentes-medievales (haettu 25.11.2026; `v4/nd-charpentes.txt`) | "Mises en œuvre au cours de la première moitié du XIIIe siècle, les charpentes de la cathédrale Notre-Dame de Paris, remarquables par leur conception" | Jakso 2: "Katon alla paloi tammirungoista tehty kattotuolisto, joka oli peräisin 1200-luvun alkupuoliskolta." |
| N6: ensin kukkoa luultiin tuhoutuneeksi | POISTETTAVA (ei tukea millään virallisella sivulla) | sivut `petite-histoire-de-la-fleche`, `le-chantier-de-restauration-des-statues-de-la-fleche`, `lincendie-du-15-avril-2019`, `le-recit-en-images`, `la-mobilisation` (kaikki luettu; ei mainintaa) | – | Jakso 3: poista "Ensin sitä luultiin tuhoutuneeksi, mutta" ja kirjoita N7:n mukaan. |
| N7: kukko löytyi "seuraavana päivänä" | LÄHDE LÖYTYI | Ministère de la Culture, Petite histoire de la flèche: https://notre-dame-de-paris.culture.gouv.fr/fr/petite-histoire-de-la-fleche (haettu 25.11.2026; `v4/nd-fleche.txt`) | "Il a été retrouvé le lendemain de l’incendie, le 16 avril 2019, par Philippe Villeneuve" | Jakso 3: "Se löytyi seuraavana päivänä, 16. huhtikuuta 2019, katedraalin pohjoispuolelta vääntyneenä." (sivu: "sur le côté nord du chemin de ronde de la nef"; "raunioista" pois) |
| N9: kuusitoista patsasta | LÄHDE LÖYTYI (16 kuparipatsasta; sivu erottaa 12 apostolia, 4 evankelistaa ja kukon erikseen). Päivä: patsaat poistettiin 11.4.2019, 4 päivää ennen paloa. | Ministère de la Culture, Petite histoire de la flèche (sama sivu kuin N7) ja Le chantier de restauration des statues de la flèche: https://notre-dame-de-paris.culture.gouv.fr/fr/le-chantier-de-restauration-des-statues-de-la-fleche (`v4/nd-statues.txt`) | "elle était agrémentée d’un étagement de seize statues en cuivre" ja "Les statues en cuivre, douze apôtres, quatre évangélistes et le coq" | Jakso 4: "Onnea oli muutenkin: kuusitoista kuparipatsasta oli otettu pois katolta korjattavaksi 11. huhtikuuta 2019, vain neljä päivää ennen paloa." |
| N11: ensimmäinen messu kesäkuussa 2019 kypärät päässä | POISTETTAVA (ei tukea millään luetulla virallisella sivulla) | samat viisi sivua kuin N6 | – | Poista lause jaksosta 4 (ks. N9: jakso päättyy patsaisiin). Visa (patsaat) toimii. |

Sivuhavaintoja (ei pyydetty): kukon lommot: sama sivu, "Il est présenté avec les déformations subies alors". Pyhäinjäännökset: sama sivu, "(saint Denis, sainte Geneviève et un élément de la couronne d’épines)". Tornin romahdus: https://notre-dame-de-paris.culture.gouv.fr/fr/le-recit-en-images, "Peu avant 20 heures, la flèche, dévorée par les flammes, s'effondre dans la nef." (tukee "noin 19.50" -> "juuri ennen kahdeksaa"). Sivun termi on flèche (tornihuippu), ei keskitorni.

#### 8. Piaf ja Django

Haettu: FranceArchives, Célébrations nationales (https://francearchives.gouv.fr/fr/commemo): OK 232 tavua, mutta palauttaa vain JavaScript-uudelleenohjauksen, ei sisältöä (`v4/fa-commemo.html`); BnF https://www.bnf.fr/fr/edith-piaf: VIRHE 404; BnF https://www.bnf.fr/fr/django-reinhardt: VIRHE 404. Piaf-väitteillä (D1-D3, D9-D11) ja Django-väitteillä (D4-D8) raja 2 haku täynnä. Yhtään virallista lähdettä ei saatu.

Kaikki alla olevat ehdotukset ovat yleistietoon perustuvia, ei tämän ajon lähteellä tarkistettuja. KK päättää: jos säännöksi tulee "vain lähteellinen", poista koko nosto tai vain vuosiriveihin ja nimiin perustuvat osat (D1 vuosi, D8, D9-D11).

| väite-ID + väite | ratkaisu | virallinen lähde | sanatarkka lainaus | uusi suositeltu muotoilu |
|---|---|---|---|---|
| D1: Piaf syntyi Pariisissa joulukuussa 1915 | MUOTOILTU YHTEISYMMÄRRYKSEEN (EI LÄHDETTÄ) | ei saatu | – | "Édith Piaf syntyi Pariisissa vuonna 1915." (kuukausi pois; vuosirivi 1915 pysyy) |
| D2: tarinan mukaan Bellevillessä kadulla talon portaille | POISTETTAVA (legenda; ei lähdettä) | ei saatu | – | Poista; jakso 2: "...Pariisissa vuonna 1915." |
| D3: teininä hän lauloi kaduilla | MUOTOILTU YHTEISYMMÄRRYKSEEN (EI LÄHDETTÄ) | ei saatu | – | "Nuorena hän lauloi kaduilla." |
| D4: Django kasvoi asuntovaunussa Pariisin porttien luona | MUOTOILTU YHTEISYMMÄRRYKSEEN (EI LÄHDETTÄ) | ei saatu | – | "Samoihin aikoihin Pariisin laitamilla romaniperheen vaunuissa kasvoi Django Reinhardt." |
| D5: vaunun tulipalossa kaksi vasemman käden sormea vaurioitui | MUOTOILTU YHTEISYMMÄRRYKSEEN (EI LÄHDETTÄ) | ei saatu | – | "Vaunun tulipalossa hänen vasemman kätensä kaksi sormea vaurioitui." |
| D6: lääkärit sanoivat, ettei hän soita enää | MUOTOILTU YHTEISYMMÄRRYKSEEN (EI LÄHDETTÄ) | ei saatu | – | "Lääkärit epäilivät, että hän ei voisi enää soittaa." |
| D7: veli toi kitaran; soolot kahdella sormella | MUOTOILTU YHTEISYMMÄRRYKSEEN (EI LÄHDETTÄ); veli-yksityiskohta pois | ei saatu | – | "Hän opetteli soittamaan kitaraa uudelleen ja soitti soolonsa kahdella sormella." |
| D8: vuonna 1934 hän perusti Quintette du Hot Club de Francen | MUOTOILTU YHTEISYMMÄRRYKSEEN (EI LÄHDETTÄ) | ei saatu | – | "Vuonna 1934 hän perusti yhtyeen Quintette du Hot Club de France." (vuosirivi 1934 pysyy) |
| D9: vuonna 1935 Louis Leplée kuuli Piafin laulavan kadulla | MUOTOILTU YHTEISYMMÄRRYKSEEN (EI LÄHDETTÄ) | ei saatu | – | Ei muutosta; "Vuonna 1935 yökerhon omistaja Louis Leplée kuuli Piafin laulavan kadulla." |
| D10: Leplée antoi lempinimen la Môme Piaf | MUOTOILTU YHTEISYMMÄRRYKSEEN (EI LÄHDETTÄ) | ei saatu | – | Ei muutosta: "...ja antoi hänelle lempinimen la Môme Piaf." |
| D11: piaf on pariisilaista puhekieltä ja tarkoittaa varpusta | MUOTOILTU YHTEISYMMÄRRYKSEEN (EI LÄHDETTÄ) | ei saatu | – | Ei muutosta: "Lempinimi jäi hänen nimekseen: piaf on pariisilaista puhekieltä ja tarkoittaa varpusta." |

#### KIELLETTY- ja VIRHE-haut (lähde päättyi, ei toistettu)

| osoite | tulos |
|---|---|
| https://www.jardindesplantesdeparis.fr/fr | KIELLETTY (robots.txt estää ClaudeBotin) |
| https://www.mnhn.fr/fr | KIELLETTY (robots.txt HTTP 403) |
| https://ich.unesco.org/en/RL/artisanal-know-how-and-culture-of-baguette-bread-01883 | KIELLETTY (robots.txt estää ClaudeBotin) |
| https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000367365 | KIELLETTY (robots.txt HTTP 403) |
| https://www.musee-orsay.fr/fr | KIELLETTY (robots.txt estää ClaudeBotin) |
| https://www.museedelaposte.fr/ | KIELLETTY (robots.txt HTTP 301) |
| https://www.economie.gouv.fr/dgccrf/Publications/Vie-pratique/Fiches-pratiques/Le-pain | VIRHE HTTP 404 |
| https://www.culture.gouv.fr/fr/Thematiques/Patrimoine-culturel-immateriel/Inventaire-du-PCI-en-France/Les-bouquinistes-de-Paris | VIRHE HTTP 308 (uudelleenohjaus; kohdetta ei haettu) |
| https://www.bnf.fr/fr/edith-piaf | VIRHE HTTP 404 |
| https://www.bnf.fr/fr/django-reinhardt | VIRHE HTTP 404 |
| https://francearchives.gouv.fr/fr/commemo | OK mutta ei sisältöä (vain JS-uudelleenohjaus, 232 tavua); käsitelty lähteenä, joka päättyi |

Onnistuneet haut (12): opera-comique.com/fr; opera-comique.com/fr/histoire-patrimoine-de-l-opera-comique; paris.fr/; notre-dame-de-paris.culture.gouv.fr (6 sivua: les-charpentes-medievales, lincendie-du-15-avril-2019, le-chantier-de-restauration-des-statues-de-la-fleche, petite-histoire-de-la-fleche, le-recit-en-images, la-mobilisation); marmottan.fr/ ja marmottan.fr/collections/claude-monet/. Yhteensä 22 hakua; kaikki ovat lokissa `v/loki.txt`.

#### Väitteet, joille virallista lähdettä ei saatu (30 / 33)

B9, K2, K7, K12, K14, U5, U6, U8, U10, U13, U14, P1, P4, M1, M2, S11, N6, N11, D1-D11 (S14 vain osittain: paris.fr vahvistaa pelkän nykykäytön).

#### Raja "enintään 2 hakua per väite": ylitykset (rehellinen kirjanpito)

- P4: 3 hakua (UNESCO, DGCCRF, Légifrance; kolmas Légifrance oli arvaus, joka päätyi KIELLETTYYN).
- M1 ja M2: 3 hakua (Orsay KIELLETTY, Marmottan etusivu, Marmottan Monet-sivu; etusivu oli löytöhaku).
- K14: 3 hakua (jardindesplantes KIELLETTY, mnhn KIELLETTY, paris.fr etusivu).
- N6 ja N11: haettiin 6 sivua yhtenä Notre-Dame-eränä (neljä sivua yhdellä kertaa N4/N6/N7/N9:lle, sitten kaksi lisää); mikään niistä ei tukenut väitettä. N4, N7 ja N9 ratkesivat 1 sivulla.
- Muut väitteet 1-2 hakua.

# LIITE K: Commons-kuvaehdokkaat (ei pienoiskuvia, ei katsottu silmin)

**Huom (Tarkastaja K11):** jaksotekstit muuttuivat lähdekorjauksissa ehdokashaun jälkeen: Pompidou j4 on nyt vain "Keskus avattiin vuonna 1977" (piazza ja tontti poistettu), joten piazza-ehdokas ei sovi jaksoon; Panthéon j4 Mirabeau-teksti muotoiltu uusiksi; Notre-Dame j3 on nyt Te Deum 1944 (de Gaulle poistettu). Ehdokkaat arvioidaan uusiksi silmin ennen käyttöä.


Peruste: KK:n päätös 25.11.2026 klo 01.38 (Commons-kuvahaku ehdokaslistaksi; enintään 3 ehdokasta per nosto; vain CC0, PD, CC BY, CC BY-SA; lisenssi luettu rajapinnasta). Peliin ei ladattu mitään.

#### Tärkein huomio: silmin tarkistus EI onnistunut

Kaikkien ehdokkaiden pienoiskuvien haku (osoite thumb.wikimedia.org) palautti KIELLETTY ("robots.txt antoi HTTP 301; ei kierretä"; loki.txt, haku 01.39, kolme yritystä Maria de' Medici -kuville). Sääntöjen mukaan KIELLETTY lopettaa sen lähteen: ei toista osoitetta, peiliä (esim. upload.wikimedia.org) eikä kiertotietä, joten pienoiskuvia ei ole tallennettu eikä yhtään kuvaa ole katsottu Read-työkalulla. Taulukoiden "pienoiskuvan polku" on siksi tyhjä ja "silmin katsottu" tarkoittaa: EI katsottu. Sopivuus on arvioitu Commons-sivun otsikosta, tekijästä, päiväyksestä ja kuvauksesta (rajapinta, extmetadata). Jokainen ehdokas on siis katsottava silmin ennen käyttöä (avaa URL selaimessa tai anna KK:n/omistajan hyväksyttää).

Lisenssi: LicenseShortName rajapinnasta. "Public domain" ilman lisenssiosoitetta tarkoittaa, että Commons-sivun PD-peruste (tekijän kuolinvuosi tai ikä) on tarkistettava sivulta; kaikki PD-ehdokkaat ovat 1600-1900-luvun teoksia tai arkistovalokuvia, paitsi erikseen merkityt. CC0-ehdokkaat ovat museoiden (Paris Musées, MET) tai Préfecture de Policen aineistoa. CC BY / CC BY-SA -ehdokkailla tekijän nimi on kuvatekstissä pakollinen (BY-SA: sama lisenssi jatkossa).

#### Yhteenveto

| nosto | ehdokkaita |
|---|---|
| Luxembourgin puisto (j2) | 3 |
| Sacré-Cœur (j2) | 3 (lupaus kirkosta: ei ehdokasta) |
| Panthéon (j4) | 3 |
| Notre-Dame, de Gaulle (j3) | 3 |
| Saint-Eustache (j3) | 3 |
| Pompidou-keskus (j2-5) | 3 (j3, j4, j5; j2 Piano ja Rogers: ei ehdokasta) |
| Place des Vosges (j2) | 3 |
| Tour Montparnasse (j3, j5) | 3 (kaksi j3, yksi j5) |
| Bizet 1875 (j4) | 3 |
| Kirahvi 1827 (j3) | 3 |
| Patonki 1994 (j4) | 1 |
| Notre-Dame 2019 (j4) | 3 (heikoin viimeinen) |
| Piaf ja Django (j4) | 0 (ei ehdokasta) |

#### Ehdokkaat nostoittain

### Luxembourgin puisto

| jakso | Commons-sivun otsikko + URL | tekijä | teos/kuvaus | lisenssi (rajapinta) + osoite | pienoiskuvan polku | silmin katsottu |
|---|---|---|---|---|---|---|
| j2 Maria de' Medici | Maria de' Medici by Anthony van Dyck.jpg <https://commons.wikimedia.org/wiki/File:Maria_de%27_Medici_by_Anthony_van_Dyck.jpg> | Anthony van Dyck | Van Dyckin muotokuva Maria de' Medicistä (pystykuva 610 x 1024); sopii jaksoon "leski jäi hallitsemaan, osti Luxembourgin kartanon". (aineisto circa 1631; 610 x 1024) | Public domain; ei osoitetta rajapinnassa | ei (kuvat/luxembourg-j2/ehdokas1.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |
| j2 Maria de' Medici | Marie de Médici Rubens.jpg <https://commons.wikimedia.org/wiki/File:Marie_de_M%C3%A9dici_Rubens.jpg> | Peter Paul Rubens | Rubensin muotokuva Marie de Médicistä 1625 (pystykuva 1000 x 1933, kuvaus rajapinnassa "by Rubens (1625)"); sopii jaksoon. (aineisto 9 October 2012, 15:26:48; 1000 x 1933) | Public domain; ei osoitetta rajapinnassa | ei (kuvat/luxembourg-j2/ehdokas2.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |
| j2 Maria de' Medici | Portrait de Marie de Médicis en reine triomphante ou Portrait de Marie de Médicis en Bellone par Rubens.jpg <https://commons.wikimedia.org/wiki/File:Portrait_de_Marie_de_M%C3%A9dicis_en_reine_triomphante_ou_Portrait_de_Marie_de_M%C3%A9dicis_en_Bellone_par_Rubens.jpg> | Peter Paul Rubens | Rubensin muotokuva Marie de Médicis Bellonana ("reine triomphante"); sopii jaksoon, dramaattisempi kuin ensimmäinen. (aineisto between 1621 and 1625; 800 x 1546) | Public domain; ei osoitetta rajapinnassa | ei (kuvat/luxembourg-j2/ehdokas3.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |

### Sacré-Cœur

| jakso | Commons-sivun otsikko + URL | tekijä | teos/kuvaus | lisenssi (rajapinta) + osoite | pienoiskuvan polku | silmin katsottu |
|---|---|---|---|---|---|---|
| j2 häviö (Ranska-Preussi 1870-71) | Napoleon III kapituliert.jpg <https://commons.wikimedia.org/wiki/File:Napoleon_III_kapituliert.jpg> | Unknown authorUnknown author | Öljymaalaus (ca 1870-luku): Napoleon III antautuu Sedanin jälkeen Preussin kuninkaalle; sopii "Ranska hävisi sodan Preussille". (aineisto 1870s; 3342 x 2451) | Public domain; ei osoitetta rajapinnassa | ei (kuvat/sacre-coeur-j2/ehdokas1.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |
| j2 häviö (Ranska-Preussi 1870-71) | Napoleon III and Bismarck in front of the weaver's cottage near Donchery after the battle of Sedan - Anton von Werner.jpg <https://commons.wikimedia.org/wiki/File:Napoleon_III_and_Bismarck_in_front_of_the_weaver%27s_cottage_near_Donchery_after_the_battle_of_Sedan_-_Anton_von_Werner.jpg> | Anton von Werner | Anton von Wernerin maalaus: Napoleon III ja Bismarck Donchéryn kutojan mökin edessä Sedanin jälkeen; sopii samaan kohtaan. Teoksen tekijä kuollut 1915 (PD). (aineisto 1870 (or after); 480 x 353) | Public domain; ei osoitetta rajapinnassa | ei (kuvat/sacre-coeur-j2/ehdokas2.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |
| j2 häviö (Pariisin antautuminen 28.1.1871) | Souvenir du siège et de la capitulation de Paris, 1870-1871, ND5086.jpg <https://commons.wikimedia.org/wiki/File:Souvenir_du_si%C3%A8ge_et_de_la_capitulation_de_Paris,_1870-1871,_ND5086.jpg> | AnonymousUnknown author | Saksalainen muistomitali Pariisin piirityksestä ja antautumisesta 28.1.1871 (kuvaus: numismatiikka, halkaisija 3,9 cm); sopii "häviöön", mutta pieni esine ja saksalaisen voittajan näkökulma. (aineisto En 1871; 4256 x 2832) | CC0; http://creativecommons.org/publicdomain/zero/1.0/deed.en | ei (kuvat/sacre-coeur-j2/ehdokas3.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |

### Panthéon

| jakso | Commons-sivun otsikko + URL | tekijä | teos/kuvaus | lisenssi (rajapinta) + osoite | pienoiskuvan polku | silmin katsottu |
|---|---|---|---|---|---|---|
| j4 Mirabeau | Portrait of Honoré Gabriel Riqueti, comte de Mirabeau 1749-1791.jpg <https://commons.wikimedia.org/wiki/File:Portrait_of_Honor%C3%A9_Gabriel_Riqueti,_comte_de_Mirabeau_1749-1791.jpg> | Joseph Boze | Joseph Bozen muotokuva Mirabeausta (1749-1791); sopii jaksoon "ensimmäisenä kryptaan kannettiin Mirabeau". (aineisto 1789; 1040 x 1260) | Public domain; ei osoitetta rajapinnassa | ei (kuvat/pantheon-j4/ehdokas1.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |
| j4 Mirabeau | Laurent Dabos - Portrait de Mirabeau (1749-1791) dans son cabinet de travail - P108 - Musée Carnavalet.jpg <https://commons.wikimedia.org/wiki/File:Laurent_Dabos_-_Portrait_de_Mirabeau_(1749-1791)_dans_son_cabinet_de_travail_-_P108_-_Mus%C3%A9e_Carnavalet.jpg> | Laurent Dabos | Laurent Dabosin muotokuva Mirabeausta työhuoneessaan (Musée Carnavalet); sopii jaksoon. (aineisto 1791; 3624 x 4383) | Public domain; ei osoitetta rajapinnassa | ei (kuvat/pantheon-j4/ehdokas2.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |
| j4 Mirabeau | Portrait d'Honoré-Gabriel Riqueti, comte de Mirabeau (1749-1791).jpg <https://commons.wikimedia.org/wiki/File:Portrait_d%27Honor%C3%A9-Gabriel_Riqueti,_comte_de_Mirabeau_(1749-1791).jpg> | François-Louis Lonsing | François-Louis Lonsingin muotokuva Mirabeausta; sopii jaksoon. (aineisto second half of 18th century; 820 x 1024) | Public domain; ei osoitetta rajapinnassa | ei (kuvat/pantheon-j4/ehdokas3.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |

### Notre-Dame (de Gaulle)

| jakso | Commons-sivun otsikko + URL | tekijä | teos/kuvaus | lisenssi (rajapinta) + osoite | pienoiskuvan polku | silmin katsottu |
|---|---|---|---|---|---|---|
| j3 de Gaulle | Libération de Paris - 26 août 1944 - La foule attend le général de Gaulle devant la cathédrale Notre-Dame, rue de la Cit, PH11024.jpg <https://commons.wikimedia.org/wiki/File:Lib%C3%A9ration_de_Paris_-_26_ao%C3%BBt_1944_-_La_foule_attend_le_g%C3%A9n%C3%A9ral_de_Gaulle_devant_la_cath%C3%A9drale_Notre-Dame,_rue_de_la_Cit,_PH11024.jpg> | Préfecture de Police (Paris), photographe | Pariisin vapautus 26.8.1944: väkijoukko odottaa kenraali de Gaullea Notre-Damen edessä (Préfecture de Police). Paras osuma jaksoon "kiitosjumalanpalvelukseen osallistui de Gaulle". (aineisto En 1944; 4372 x 5816) | CC0; http://creativecommons.org/publicdomain/zero/1.0/deed.en | ei (kuvat/notre-dame-j3/ehdokas1.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |
| j3 de Gaulle | Libération de Paris - 26 août 1944 - Le général de Gaulle descend de voiture devant l'Hôtel-de-Ville, 4ème arrondissemen, PH11023.jpg <https://commons.wikimedia.org/wiki/File:Lib%C3%A9ration_de_Paris_-_26_ao%C3%BBt_1944_-_Le_g%C3%A9n%C3%A9ral_de_Gaulle_descend_de_voiture_devant_l%27H%C3%B4tel-de-Ville,_4%C3%A8me_arrondissemen,_PH11023.jpg> | Anonyme, photographe | Pariisin vapautus 26.8.1944: de Gaulle nousee autosta Hôtel de Villen edessä (Préfecture de Police); samaan päivään ja kulkueeseen kuuluva, mutta ei itse katedraali. (aineisto En 1944; 4240 x 5542) | CC0; http://creativecommons.org/publicdomain/zero/1.0/deed.en | ei (kuvat/notre-dame-j3/ehdokas2.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |
| j3 de Gaulle | The Liberation of Paris, 25 - 26 August 1944 HU66477.jpg <https://commons.wikimedia.org/wiki/File:The_Liberation_of_Paris,_25_-_26_August_1944_HU66477.jpg> | Unknown authorUnknown author | De Gaulle seurueineen kulkueessa Riemukaarelta Notre-Dameen kiitosjumalanpalvelukseen; kuvan lisenssi "Public domain" (tekijä tuntematon, kuvaustekstin tyyli viittaa brittiläiseen sotakuva-arkistoon): PD-peruste tarkistettava Commons-sivulta ennen käyttöä. (aineisto August 1944; 2480 x 1819) | Public domain; ei osoitetta rajapinnassa | ei (kuvat/notre-dame-j3/ehdokas3.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |

### Saint-Eustache

| jakso | Commons-sivun otsikko + URL | tekijä | teos/kuvaus | lisenssi (rajapinta) + osoite | pienoiskuvan polku | silmin katsottu |
|---|---|---|---|---|---|---|
| j3 kaste/Ludvig XIV | Portrait du Dauphin futur Louis XIV.1642.jpg <https://commons.wikimedia.org/wiki/File:Portrait_du_Dauphin_futur_Louis_XIV.1642.jpg> | Philippe de Champaigne / Claude Deruet | Dauphinin, tulevan Ludvig XIV:n muotokuva 1642 (Philippe de Champaigne / Claude Deruet); lapsi-Ludvig XIV, sopii kohtaan "nuori Ludvig XIV ensimmäisellä ehtoollisella". Muotokuva, ei kirkkokuvaa. (aineisto 17th century; 764 x 1024) | Public domain; ei osoitetta rajapinnassa | ei (kuvat/saint-eustache-j3/ehdokas1.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |
| j3 kaste/Ludvig XIV | Portrait of Louis XIV 1644.jpg <https://commons.wikimedia.org/wiki/File:Portrait_of_Louis_XIV_1644.jpg> | Unidentified painter | Ludvig XIV:n muotokuva lapsena 1644 (öljy kankaalle 62 x 49,5 cm, tuntematon maalari). (aineisto 1644; 4600 x 5830) | Public domain; ei osoitetta rajapinnassa | ei (kuvat/saint-eustache-j3/ehdokas2.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |
| j3 kaste/Ludvig XIV | Workshop of Beaubrun - Louis XIV as a child.png <https://commons.wikimedia.org/wiki/File:Workshop_of_Beaubrun_-_Louis_XIV_as_a_child.png> | French School / Workshop of Henri and Charles Beaubrun | Beaubrunin työpajan muotokuva lapsi-Ludvig XIV:stä (PNG 3408 x 4254). (aineisto 17th century; 3408 x 4254) | Public domain; ei osoitetta rajapinnassa | ei (kuvat/saint-eustache-j3/ehdokas3.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |

### Pompidou-keskus

| jakso | Commons-sivun otsikko + URL | tekijä | teos/kuvaus | lisenssi (rajapinta) + osoite | pienoiskuvan polku | silmin katsottu |
|---|---|---|---|---|---|---|
| j3 putket / rakenteet ulos | Air Vents at the Centre Pompidou 2.jpg <https://commons.wikimedia.org/wiki/File:Air_Vents_at_the_Centre_Pompidou_2.jpg> | DiscoA340 | Ilmastointiputket Pompidou-keskuksessa (kuvaus: "Air Vents at the Centre Pompidou"); sopii jaksoon "putket maalattiin käyttönsä mukaan". Huom: kuvauksesta ei selviä, näkyvätkö värilliset julkisivuputket. (aineisto 2022-07-27 19:39:44; 4000 x 3000) | CC BY-SA 4.0; https://creativecommons.org/licenses/by-sa/4.0 | ei (kuvat/pompidou/ehdokas1.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |
| j4 piazza | La piazza devant le centre Georges Pompidou (Paris) (7195537716).jpg <https://commons.wikimedia.org/wiki/File:La_piazza_devant_le_centre_Georges_Pompidou_(Paris)_(7195537716).jpg> | Jean-Pierre Dalbéra from Paris, France | Piazza Pompidou-keskuksen edessä (Dalbéra 2012); sopii jaksoon "toinen puoli jäi aukioksi, piazzaksi". (aineisto 2012-05-13 15:34; 1365 x 1024) | CC BY 2.0; https://creativecommons.org/licenses/by/2.0 | ei (kuvat/pompidou/ehdokas2.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |
| j5 suljettu peruskorjaukseen | Le Centre Georges-Pompidou en travaux (2026).jpg <https://commons.wikimedia.org/wiki/File:Le_Centre_Georges-Pompidou_en_travaux_(2026).jpg> | JeremyJeanguenin | Pompidou-keskus peruskorjauksessa (kuvaus: täysi sulku 2026, otettu 8.7.2026); sopii jaksoon "nykyään suljettu uuteen peruskorjaukseen". (aineisto 2026-07-08 18:08:13; 3264 x 2448) | CC BY-SA 4.0; https://creativecommons.org/licenses/by-sa/4.0 | ei (kuvat/pompidou/ehdokas3.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |

### Place des Vosges

| jakso | Commons-sivun otsikko + URL | tekijä | teos/kuvaus | lisenssi (rajapinta) + osoite | pienoiskuvan polku | silmin katsottu |
|---|---|---|---|---|---|---|
| j2 Henrik IV | Pourbus, Frans - Official portrait of Henry IV as King of France.jpg <https://commons.wikimedia.org/wiki/File:Pourbus,_Frans_-_Official_portrait_of_Henry_IV_as_King_of_France.jpg> | Frans Pourbus the Younger | Frans Pourbus nuoremman virallinen muotokuva Henrik IV:stä Ranskan kuninkaana (1500 x 1658); sopii jaksoon "Henrik IV määräsi aukion rakennettavaksi". (aineisto 1613; 1500 x 1658) | Public domain; ei osoitetta rajapinnassa | ei (kuvat/place-des-vosges-j2/ehdokas1.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |
| j2 Henrik IV | Portrait d'Henri IV - Frans Pourbus - Musée Condé.jpg <https://commons.wikimedia.org/wiki/File:Portrait_d%27Henri_IV_-_Frans_Pourbus_-_Mus%C3%A9e_Cond%C3%A9.jpg> | Frans Pourbus the Younger | Pourbusin muotokuva Henrik IV:stä (Musée Condé, 474 x 650); sama aihe kuin edellinen, pienempi. (aineisto 1610; 474 x 650) | Public domain; ei osoitetta rajapinnassa | ei (kuvat/place-des-vosges-j2/ehdokas2.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |
| j2 Henrik IV | Portrait of Henri IV MET DP828946.jpg <https://commons.wikimedia.org/wiki/File:Portrait_of_Henri_IV_MET_DP828946.jpg> | Augustin de Saint-Aubin / Frans Pourbus the Younger | Saint-Aubinin kaiverrus Pourbusin muotokuvan mukaan (MET); sama aihe, eri tekniikka. (aineisto 1777; 2474 x 4000) | CC0; http://creativecommons.org/publicdomain/zero/1.0/deed.en | ei (kuvat/place-des-vosges-j2/ehdokas3.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |

### Tour Montparnasse

| jakso | Commons-sivun otsikko + URL | tekijä | teos/kuvaus | lisenssi (rajapinta) + osoite | pienoiskuvan polku | silmin katsottu |
|---|---|---|---|---|---|---|
| j3 onnettomuuden valokuva | Train wreck at Montparnasse 1895.jpg <https://commons.wikimedia.org/wiki/File:Train_wreck_at_Montparnasse_1895.jpg> | Photo credited to the firm Levy &amp; fils by this site. (It is credited to a photographer | Veturi seinän läpi Montparnassen asemalla lokakuussa 1895 (Lévy & fils), Place de Rennesin puolella; kuuluisa kuva. Huom: jakso 2 käyttää jo samaa tapahtumaa varastokuvana (22.10.1895), tarkista ettei sama kuva. (aineisto Taken in October 1895 // The dat; 1750 x 2100) | Public domain; ei osoitetta rajapinnassa | ei (kuvat/tour-montparnasse/ehdokas1.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |
| j3 onnettomuuden valokuva | L'accident de la gare Montparnasse, PH10241.jpg <https://commons.wikimedia.org/wiki/File:L%27accident_de_la_gare_Montparnasse,_PH10241.jpg> | Neurdein Frères, photographe | Neurdein Frères: Montparnassen aseman onnettomuus 1895 (albumiinivedos); toinen otos samasta tapahtumasta. (aineisto En 1895; 3738 x 4606) | CC0; http://creativecommons.org/publicdomain/zero/1.0/deed.en | ei (kuvat/tour-montparnasse/ehdokas2.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |
| j5 näköala tornin huipulta | Eiffel Tower from Montparnasse Tower.jpg <https://commons.wikimedia.org/wiki/File:Eiffel_Tower_from_Montparnasse_Tower.jpg> | Pointois | Eiffel-torni nähtynä Tour Montparnassen huipulta (otettu 17.5.2022); sopii jaksoon "kaunein näköala, koska sieltä ei näe tornia". (aineisto 2022-05-17; 1396 x 1118) | CC BY-SA 4.0; https://creativecommons.org/licenses/by-sa/4.0 | ei (kuvat/tour-montparnasse/ehdokas3.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |

### Bizet 1875

| jakso | Commons-sivun otsikko + URL | tekijä | teos/kuvaus | lisenssi (rajapinta) + osoite | pienoiskuvan polku | silmin katsottu |
|---|---|---|---|---|---|---|
| j4 Bizet kuolee 1875 | Georges bizet.jpg <https://commons.wikimedia.org/wiki/File:Georges_bizet.jpg> | Étienne Carjat | Étienne Carjatin valokuvamuotokuva Georges Bizet'stä 1875; sopii jaksoon "Bizet kuoli 3. kesäkuuta 1875, 36-vuotiaana". (aineisto 1875; 1182 x 1632) | Public domain; ei osoitetta rajapinnassa | ei (kuvat/bizet-1875/ehdokas1.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |
| j4 Carmenin ensi-ilta | Prudent-Louis Leray - Poster for the première of Georges Bizet's Carmen.jpg <https://commons.wikimedia.org/wiki/File:Prudent-Louis_Leray_-_Poster_for_the_premi%C3%A8re_of_Georges_Bizet%27s_Carmen.jpg> | Prudent-Louis Leray (1820-1879); Restored by Adam Cuerden | Prudent-Louis Leray: Carmenin ensi-illan litografiajuliste 1875 (Choudens / Lemercier; kunnostanut Adam Cuerden); sopii jaksoon "alku meni hyvin, yleisö kylmeni". (aineisto 1875; 6536 x 8944) | Public domain; ei osoitetta rajapinnassa | ei (kuvat/bizet-1875/ehdokas2.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |
| j4 Bizet | Portrait de Georges Bizet (1838-1875), compositeur. PH20531.jpg <https://commons.wikimedia.org/wiki/File:Portrait_de_Georges_Bizet_(1838-1875),_compositeur._PH20531.jpg> | Carjat, Etienne (Fareins, 01–04–1828 - Paris, 09–03–1906), photographe | Carjatin Bizet-muotokuva (Paris Musées, valokuvatuloste, 1850-1875); sama aihe kuin ensimmäinen. (aineisto Entre 1850 et 1875; 3522 x 5598) | CC0; http://creativecommons.org/publicdomain/zero/1.0/deed.en | ei (kuvat/bizet-1875/ehdokas3.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |

### Kirahvi 1827

| jakso | Commons-sivun otsikko + URL | tekijä | teos/kuvaus | lisenssi (rajapinta) + osoite | pienoiskuvan polku | silmin katsottu |
|---|---|---|---|---|---|---|
| j3 kirahvi kävelee Pariisiin | Giraffe Crossing (1827) by Jacques Raymond Brascassat.jpg <https://commons.wikimedia.org/wiki/File:Giraffe_Crossing_(1827)_by_Jacques_Raymond_Brascassat.jpg> | Jacques Raymond Brascassat | Brascassatin maalaus "Giraffe Crossing (1827)" (Commonsin otsikossa 1827, päiväyskentässä 1831; kuvaus niukka); mahdollisesti kirahvin matka. Sopivuus varmistettava silmin. (aineisto 1831; 600 x 502) | Public domain; ei osoitetta rajapinnassa | ei (kuvat/kirahvi-1827/ehdokas1.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |
| j3 kirahvi / Geoffroy Saint-Hilaire | Giraffe du Sennaar.png <https://commons.wikimedia.org/wiki/File:Giraffe_du_Sennaar.png> | Drawing: Meunier (?) Lithography : Langlumé | Litografia "Giraffe du Sennaar" 1827 (Meunier, Langlumé) Geoffroy Saint-Hilairen artikkelista kuninkaan kirahvista; sopii jaksoon (hänen mukanaan kävelyllä), mutta tieteellinen kuva, ei kävelykuva. (aineisto 1827; 2383 x 3455) | Public domain; ei osoitetta rajapinnassa | ei (kuvat/kirahvi-1827/ehdokas2.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |
| j3 kirahvi | Girafe agée de 2 ans haute de 12 pieds. Envoyée au Roi de France par le Pacha d'Egypte. 2022.0.1439.jpg <https://commons.wikimedia.org/wiki/File:Girafe_ag%C3%A9e_de_2_ans_haute_de_12_pieds._Envoy%C3%A9e_au_Roi_de_France_par_le_Pacha_d%27Egypte._2022.0.1439.jpg> | Anonyme, dessinateur-lithographe | Värillinen litografia ca 1827 "Kaksivuotias, 12 jalan korkuinen kirahvi, lähetetty Ranskan kuninkaalle Egyptin pashalta" (Paris Musées); kuvaa kirahvin saapumista kuninkaalle. (aineisto Vers 1827; 2325 x 3000) | CC0; http://creativecommons.org/publicdomain/zero/1.0/deed.en | ei (kuvat/kirahvi-1827/ehdokas3.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |

### Patonki 1994

| jakso | Commons-sivun otsikko + URL | tekijä | teos/kuvaus | lisenssi (rajapinta) + osoite | pienoiskuvan polku | silmin katsottu |
|---|---|---|---|---|---|---|
| j4 raati | 040105 Brabyn 4640wc.jpg <https://commons.wikimedia.org/wiki/File:040105_Brabyn_4640wc.jpg> | David Brabyn (davidbrabyn.com) | David Brabyn: raatilainen tarkastelee patonkeja Grand Prix de la Baguette -kilpailussa Pariisissa 5.1.2004 (120 leipuria; voittaja Pierre Thilloux, La Fournée d'Augustine). Osuu suoraan jaksoon "raati arvostelee leivät". (aineisto 2004-01-05 16:01:37; 1500 x 999) | CC BY-SA 4.0; https://creativecommons.org/licenses/by-sa/4.0 | ei (kuvat/patonki-1994/ehdokas1.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |

### Notre-Dame 2019

| jakso | Commons-sivun otsikko + URL | tekijä | teos/kuvaus | lisenssi (rajapinta) + osoite | pienoiskuvan polku | silmin katsottu |
|---|---|---|---|---|---|---|
| j4 patsaat nostettu pois | Flèche et statues en restauration.jpg <https://commons.wikimedia.org/wiki/File:Fl%C3%A8che_et_statues_en_restauration.jpg> | SamuelPrr14 | SamuelPrr14 13.2.2019: "Flèche et statues en restauration", tornin huippu ja patsaat restauroinnissa ennen paloa; sopii jaksoon "kuusitoista patsasta nostettu katolta". (aineisto 2019-02-13 16:33:21; 3456 x 4608) | CC BY-SA 4.0; https://creativecommons.org/licenses/by-sa/4.0 | ei (kuvat/notre-dame-2019/ehdokas1.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |
| j4 patsaat | Paryz, Notre Dame, fot Ivonna Nowicka (141).jpg <https://commons.wikimedia.org/wiki/File:Paryz,_Notre_Dame,_fot_Ivonna_Nowicka_(141).jpg> | Ivonna Nowicka | Ivonna Nowicka 2014: lyödyt kuparipatsaat (apostolit) ja katon/tornin osa, joka tuhoutui 15.4.2019; patsaat vielä paikoillaan. (aineisto 2014-09-06 17:02:00; 3016 x 2010) | CC BY-SA 4.0; https://creativecommons.org/licenses/by-sa/4.0 | ei (kuvat/notre-dame-2019/ehdokas2.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |
| j4 patsaat (heikoin) | Paryz, Notre Dame, fot Ivonna Nowicka (132).jpg <https://commons.wikimedia.org/wiki/File:Paryz,_Notre_Dame,_fot_Ivonna_Nowicka_(132).jpg> | Ivonna Nowicka | Ivonna Nowicka 2014: palossa tuhoutunut katon ja tornin osa sekä patsaat; sama aihe kuin edellinen, laajempi näkymä. (aineisto 2014-09-06 17:00:32; 3217 x 2142) | CC BY-SA 4.0; https://creativecommons.org/licenses/by-sa/4.0 | ei (kuvat/notre-dame-2019/ehdokas3.jpg ei luotu) | EI katsottu (pienoiskuvan haku KIELLETTY); arvio otsikosta ja kuvauksesta |

### Piaf ja Django (j4, Louis Leplée)

Ei ehdokasta. Haut "Louis Leplée Piaf" (tuloksina vain La Vie en rose -ruusuja ja lehden kansi), "Edith Piaf 1936 Gerny's" ja "Edith Piaf young 1930s" (tyhjät), "Edith Piaf 1935" (yksi aiheeseen kuulumaton PDF) ja "Édith Piaf portrait" (Studio Harcourt 1950, Correio da Manhã 1957-59 ja pieni lapsikuva 143 x 269; kaikki väärältä ajalta, 1935-tilanteeseen ei sovi). Louis Leplée -kuvaa tai 1930-luvun Piaf-kuvaa ei löytynyt Commonsista näillä hauilla.

### Pompidou-keskus, j2 (Piano ja Rogers, kilpailu 1971)

Ei ehdokasta. Haut "Renzo Piano Richard Rogers" (tulokset: Veilhanin veistos "Renzo Piano & Richard Rogers" 2013, tekijänoikeudenalainen nykytaideteos, hylätty), "Georges Pompidou president portrait" (ei osumia presidentin muotokuvaan), "Centre Pompidou construction site 1974", "Beaubourg 1976", "Plateau Beaubourg" ja rakennusvaiheen haut (tyhjiä tai Metzin keskus). 1970-luvun rakennusvaiheen kuvaa ei löytynyt; rajoitus 3 ehdokasta yhteensä käytettiin jaksoille j3, j4 ja j5.

### Sacré-Cœur j2, lupaus kirkosta

Abadien suunnitelmaa tai kansalliskokouksen päätöstä esittävää kuvaa ei löytynyt (hakujen "Abadie projet 1874" ja "construction chantier" tulokset: tyhjä ja yksi PDF). Ehdokkaat kuvaavat vain häviötä.

#### Huomioita ehdokkaista

- Kirahvi: yksikään ehdokas ei esitä varmasti kirahvin kävelyä Marseillesta Pariisiin; Brascassatin maalauksen aihe on varmistettava silmin.
- Montparnasse j3: jakso 2 käyttää jo varastokuvaa samasta onnettomuudesta; ehdokas ei saa olla sama kuva.
- Notre-Dame de Gaulle: kolmannen ehdokkaan (HU66477) PD-peruste on epäselvä (kuva näyttää lähtöisin brittiläisestä sotakuva-arkistosta); käytä ensisijaisesti ehdokkaita 1 ja 2 (CC0).
- Notre-Dame 2019: palon jälkeisen ensimmäisen messun (kypärät) kuvaa ei löytynyt; ehdokkaat esittävät patsaita tai tornia ennen paloa.
- Tekijänimi pakollinen (CC BY / CC BY-SA): Pompidou j3-j5 (DiscoA340, Dalbéra, JeremyJeanguenin), Montparnasse j5 (Pointois), Patonki (Brabyn), Notre-Dame 2019 (SamuelPrr14, Nowicka). Kaikki muut ehdokkaat ovat CC0 (museoiden ja Préfecture de Policen aineistoa) tai PD.

#### Haut ja virheet

Rajapintahaut (commons.wikimedia.org/w/api.php) kaikki OK; lokiin: /Users/Shared/Claude/luovutukset/sk-lahteet-20261125/kuvat/loki.txt. KIELLETTY: kolme pienoiskuvahakua (thumb.wikimedia.org, 01.39). VIRHE: ei yhtään. Haettu API-vastaukset: kansio kuvat/haut/ (tämän ajon uudet: notredame2019a-c, piaf-*, patonki2, kirahvi2-3, bizet2-3, sacre-coeur5, pompidou11-13, vosges3).


# LIITE W: Wikipedia-vaihe (yöllä 25.11.2026; apulaisten yksityiskohtaiset taulukot, korvattu virallisilla lähteillä siltä osin kuin V-liitteet kattavat)


## A1: era1.md väitteiden tarkistus lähdesivuja vasten (25.11.2026)

Menetelmä: vain paikalliset Wikipedia-tekstitiedostot kansiossa `/Users/Shared/Claude/luovutukset/sk-lahteet-20261125/a/` (en/fr). Ei verkkoa. Lainaukset ovat sanatarkkoja sivutiedostosta (en = englanninkielinen, fr = ranskankielinen; rivinumero tiedostossa suluissa). Isoisän koukku (Pariisi 1873) on fiktiota eikä sitä tarkisteta, paitsi kohta "kaari kadun päässä".

Tulokset: VAHVISTUU / RISTIRIITA / EI LÖYDY.

## 1. Riemukaari (1806–1836)

| väite | tulos | lainaus + sivu | huomio/korjausehdotus |
|---|---|---|---|
| Napoleon käski rakentaa kaaren Austerlitzin voiton muistoksi (jakso 2, visa) | VAHVISTUU | "It was commissioned in 1806, after the victory at Austerlitz by Emperor Napoleon I at the peak of his successes." (arc_en, r. 222) | Fr-sivu kehystää laajemmin: "ce arc de triomphe consacré à perpétuer le souvenir des victoires des armées françaises" (arc_fr, r. 301). Austerlitz tulee en-sivulta ajallisena syynä, ei sanatarkasti "muistoksi". Turvallisempi muoto: "Napoleon käski rakentaa kaaren Austerlitzin voiton jälkeen". Visan oikea vastaus (Austerlitz) pitää en-sivun mukaan; kuvakulma "muistoksi" vähän vahvempi kuin sivu. |
| Käsky 1806 (vuosirivi) | VAHVISTUU | "Construction started15 August 1806" (arc_en, r. 199); "La première pierre ... est posée le 15 août 1806" (arc_fr, r. 307) | Fr: keisarillinen asetus 18.2.1806. |
| Valmistui 1836, "kolmekymmentä vuotta myöhemmin" (vuosirivi, jakso 2) | VAHVISTUU | "it would not be completed until the reign of Louis Philippe I in 1836" (arc_en, r. 224); "Inaugurated28 July 1836" (arc_en, r. 200) | Fr-infolaatikossa vihkiäispäivä 29.7.1836 (arc_fr); vuosi sama. 1806 + 30 = 1836 täsmää. |
| Napoleon ei nähnyt kaarta koskaan valmiina (jakso 2) | EI LÖYDY | Suoraa väitettä tai Napoleonin kuolinvuotta (1821, Pyhä Helena) ei ole kummallakaan sivulla. Epäsuora tuki: "Sculptural group representing Napoleon I, installed on the Arc de Triomphe in 1840 for the return of his remains to France" (arc_en, r. 228) | Pääteltävissä: valmistuminen 1836, Napoleonin jäännökset tuotiin 1840. Lause on silti tosi, mutta lähde on avattava (esim. Napoleon-sivu). Ehdotus: jättää, mutta merkitä "päätelty / avattava Napoleon-sivu". |
| Kaari on lähes 50 m korkea | VAHVISTUU | "Height49.54 m (162.5 ft)" (arc_en, r. 202); "C'est un tétrapyle haut de 49,54 mètres" (arc_fr, r. 294) | Täsmää (taulukon 49,54 m). |
| Aukko "reilut neljätoista metriä leveä" | VAHVISTUU | "La hauteur de la grande voûte est de 29,19 mètres et sa largeur de 14,62 mètres." (arc_fr, r. 294) | En-sivulla pääholvin leveyttä ei ole; vain fr. Teksti puhuu "aukosta" jossa Godefroy lensi eli pääholvi (14,62 m) oikein. Pieni holvi 8,44 m. |
| Charles Godefroy lensi kaaren läpi 1919 | VAHVISTUU | "On 7 August 1919, ... Charles Godefroy flew his Nieuport biplane under the arch's primary vault" (arc_en, r. 232); "Le 7 août 1919 ... Charles Godefroy, réussit à passer en avion ... sous l'Arc de Triomphe" (arc_fr, r. 416) | Päivä 7.8.1919. Sivu sanoo "under the vault" (holvin alta), teksti "läpi": kunnossa. |
| Kone oli kaksitaso | VAHVISTUU | "flew his Nieuport biplane under the arch's primary vault" (arc_en, r. 232); "biplan Nieuport 17" (arc_fr, r. 416) | OK. |
| "Vain reilua vuotta myöhemmin" sotilas tuotiin kaaren alle (lennosta) | VAHVISTUU | Lento "7 August 1919" (arc_en, r. 232); "The coffin was put in the chapel on the first floor of the Arc on 10 November 1920" (arc_en, r. 258) | 7.8.1919 → 10./11.11.1920 on noin 15 kk, eli "reilua vuotta" pitää. |
| Nimetön sotilas "tuotiin 11.11.1920" (taulukko ja vuosirivi 1920) | RISTIRIITA | en: "The coffin was put in the chapel on the first floor of the Arc on 10 November 1920" (arc_en, r. 258); fr: "La tombe du Soldat inconnu est installée sous l'arche de triomphe de l'Étoile le 11 novembre 1920." (arc_fr, r. 328) | Päivä eroaa: en 10.11. (arkku kappeliin), fr 11.11. (hauta asennettu / seremonia). Lähteenä taulukossa Le Figaro, ei sivuilla. Puhetekstissä päivää ei ole eikä vuosi 1920 ole ristiriidassa. Korjaus taulukkoon: "tuotiin kaaren kappeliin 10.11.1920; seremonia 11.11.1920". Huom. en-sivun johdossa (r. 256) "Interred on Armistice Day 1920" on ristiriidassa saman sivun 28.1.1921 kanssa; valitse 1921. |
| Hänet haudattiin tammikuun lopulla (28.1.1921; vuosirivi 1921) | VAHVISTUU | "put in its final resting place on 28 January 1921" (arc_en, r. 258); "est inhumée sous l'arche le 28 janvier 1921" (arc_fr, r. 347) | Täsmää. |
| Nimetön sotilas oli kaatunut sodassa, nimi jäi tuntemattomaksi | VAHVISTUU | "Beneath the Arc is the Tomb of the Unknown Soldier from World War I." (arc_en, r. 256); "dead who were never identified" (arc_en, r. 256) | Sota = ensimmäinen maailmansota. |
| Haudalla palaa ikuinen liekki | VAHVISTUU | "an eternal flame burns in memory of the dead who were never identified (now in both world wars)." (arc_en, r. 256) | Liekki sytytettiin ensi kerran 11.11.1923 (arc_fr, r. 347). |
| Liekki "sytytetään uudelleen joka ilta" | VAHVISTUU (vain fr) | "elle est ravivée chaque soir à 18 h 30 par des associations d'anciens combattants ou de victimes de guerre." (arc_fr, r. 347) | En-sivulla iltaseremoniaa ei mainita (EI LÖYDY en:stä). Kunnossa fr-sivun nojalla. |
| Kaari seisoo leveän kadun (Champs-Élysées) päässä (koukku) | VAHVISTUU | "It is located at the western end of the Champs-Élysées" (arc_en, r. 215) | Koukku on fiktiota; maantieteellinen väite pitää. |

## 2. Concorden aukio (1757–1772)

| väite | tulos | lainaus + sivu | huomio/korjausehdotus |
|---|---|---|---|
| Gabriel suunnitteli aukion | VAHVISTUU | "The architect Ange-Jacques Gabriel made a plan for the site and the square was finished by 1772." (concorde_en, r. 190) | OK. |
| Suunnittelu 1700-luvulla; otsikon 1757–1772 | VAHVISTUU | "La place est terminée en 1772." (concorde_fr, r. 261); "des lettres patentes des 21 juin 1757 et 30 octobre 1758" (concorde_fr, r. 341) | Gabrielin hanke hyväksyttiin 1755 (concorde_fr, r. 253), patentit 1757; 1757 kelpaa alkuvuodeksi. |
| Aukio Ludvig XV:n kunniaksi | VAHVISTUU | "The square was originally designed to be the site of an equestrian statue of King Louis XV" (concorde_en, r. 189) | Aukio suunniteltu kuninkaan ratsastajapatsaan paikaksi (nimi Place Louis XV). |
| Vallankumouksen aikana aukiolle pystytettiin giljotiini | VAHVISTUU | "In October 1792, the first executions by guillotine in the square took place." (concorde_en, r. 198) | OK. |
| 1793 mestattiin kuningas Ludvig XVI | VAHVISTUU | "On 21 January 1793, King Louis XVI was executed there" (concorde_en, r. 198) | OK (21.1.1793). |
| Samana vuonna kuningatar Marie Antoinette | VAHVISTUU | "followed in the same year on 16 October by Queen Marie Antoinette" (concorde_en, r. 198) | OK (16.10.1793). |
| Kaikkiaan aukiolla teloitettiin yli tuhat ihmistä | VAHVISTUU | "Of the 2,498 persons guillotined in Paris during the Revolution, 1,119 were executed on the Place de la Concorde" (concorde_en, r. 198); "1 119 le sont place de la Révolution" (concorde_fr, r. 270) | 1 119 = "yli tuhat" pitää. Tarkempi: "runsaat 1 100". |
| Obeliski on 3 300 vuotta vanha (visa) | VAHVISTUU | "offered the 3,300-year-old Luxor Obelisk as a diplomatic gift to France in 1829" (concorde_en, r. 227); "L'obélisque égyptien de Louxor, vieux de 3 300 ans (XIII siècle av. J.-C.)" (concorde_fr, r. 348) | luxor_en antaa "c. 1250 BC" (r. 142) ja "over 3,000 years old"; ikä noin 3 270 v 2026 -> "noin 3 300" ok. |
| Egyptin hallitsija lahjoitti obeliskin Ranskalle | VAHVISTUU | "The wali (hereditary governor) of Egypt, Muhammad Ali Pasha, offered the 3,300-year-old Luxor Obelisk as a diplomatic gift to France" (concorde_en, r. 227) | OK (Muhammad Ali). |
| Lahjoitus 1830 (vuosirivi) | RISTIRIITA | concorde_en: "offered ... as a diplomatic gift to France in 1829" (r. 227); luxor_en: "In November 1830, Muhammad Ali Pasha, ruler of Ottoman Egypt, officially gave the Luxor obelisks to France." (r. 161); concorde_fr: "En 1831, le vice-roi d'Égypte, Méhémet Ali, offre à la France les deux obélisques" (r. 283) | Sivut antavat 1829, marraskuu 1830 ja 1831. 1830 tukeutuu luxor_en:iin (virallinen luovutus marraskuu 1830). Korjaus: joko jättää vuosirivi pois, tai muotoilla "1830 · lahjoitettiin" luxor_en:in mukaan ja avata varma lähde (Louvre/CMN) ennen dataa; puhetekstissä ei vuotta, vain vuosirivissä. luxor_en myös: "gifted by Egypt to France in the 1830s" (r. 142). |
| Pystytettiin 1836 (vuosirivi) | VAHVISTUU | "It was hoisted into place, before a huge crowd, on 25 October 1836." (concorde_en, r. 205) | OK (25.10.1836). |
| Obeliski tuotiin laivalla | VAHVISTUU | "It was transported by a ship custom-built for the transport, the Luxor. It arrived in Paris in 1833 and was erected in 1836" (luxor_en, r. 166); "It arrived in Paris on 21 December 1833." (concorde_en, r. 227) | OK; laiva oli nimeltään Louxor. |
| Tuotiin laivalla "Niililtä asti" | EI LÖYDY | Sanaa "Nile/Nil" ei esiinny concorde_en-, concorde_fr- eikä luxor_en-sivuilla. Lähin: "as the obelisk was still between Luxor and Alexandria" (luxor_en, r. 166) | Reitti Luxorista Alexandriaan on pääteltävissä, mutta Niili ei ole sivuilla. Ehdotus: "tuotiin laivalla Egyptistä Luxorin temppelin luota" tai avata lähde. |
| Pystytys tapahtui valtavan väkijoukon seuratessa | VAHVISTUU | "It was hoisted into place, before a huge crowd" (concorde_en, r. 205); "devant plus de 200 000 personnes" (concorde_fr, r. 283) | OK. |
| Obeliskin ympärillä poreilevat suihkulähteet | VAHVISTUU | "Between 1836 and 1840, Hittorff erected two monumental fountains, the Fontaine Maritime to the side of the Seine, and the Fontaine Fluviale" (concorde_en, r. 206); "Les deux fontaines de la place de la Concorde sont situées de part et d'autre de l'obélisque." (concorde_fr, r. 374) | Kaksi suihkulähdettä obeliskin molemmin puolin; "ympärillä" väljä mutta kunnossa. |
| Aukiota reunustavat naispatsaat, jotka esittävät Ranskan suurkaupunkeja | VAHVISTUU | "eight statues representing the major cities of France, which were placed in 1838" (concorde_en, r. 205); "les huit « matrones » vêtues à la grecque et couronnées de tours" (concorde_fr, r. 241) | "Nais-" tulee fr-sivulta (matrones); en-sivu ei kerro sukupuolta. Kahdeksan kaupunkia. |

## 3. Luxembourgin puisto (1612)

| väite | tulos | lainaus + sivu | huomio/korjausehdotus |
|---|---|---|---|
| Henrik IV murhattiin 1610 | VAHVISTUU | "Died14 May 1610(1610-05-14) (aged 56)" ja "Cause of deathAssassination" (henry4_en, r. 254, 256); "After the death of Henry IV in 1610, his widow, Marie de' Medici, became regent to her son, Louis XIII." (luxpal_en, r. 167) | Päivä 14.5.1610. |
| Maria de' Medici jäi hallitsemaan poikansa puolesta | VAHVISTUU | "his widow, Marie de' Medici, became regent to her son, Louis XIII." (luxpal_en, r. 167) | OK. |
| Hän osti Luxembourgin kartanon 1612 | RISTIRIITA | luxpal_en: "She bought the Hôtel de Luxembourg and its fairly extensive domain in 1612" (r. 171); lux_en: "In 1611, Marie de' Medici ... She purchased the Hôtel du Luxembourg (today the Petit Luxembourg)" (r. 166) | Ostovuosi 1611 (lux_en) vs 1612 (luxpal_en). lux_en:n johdossa: "The creation of the garden began in 1612" (r. 162). Korjausehdotus: "vuosina 1611–1612 osti Luxembourgin kartanon" tai säilyttää 1612 (luxpal_en) ja avata virallinen lähde (Sénat). Vuosirivi 1612 voi jäädä, jos selite on "puisto alkoi". |
| Hän kaipasi omaa palatsia | VAHVISTUU | "she decided to erect a new palace for herself, adjacent to an old hôtel particulier" (luxpal_en, r. 167) | OK. |
| Hän rakennutti kartanon viereen palatsin | VAHVISTUU | "adjacent to an old hôtel particulier owned by François de Luxembourg, Duc de Piney, which is now called the Petit Luxembourg" (luxpal_en, r. 167) | OK. |
| Esikuvana Palazzo Pitti (visa) | VAHVISTUU | "The Luxembourg Palace was modeled after the Palazzo Pitti in Florence at the request of Marie de' Medici." (luxpal_en, r. 168) | OK; myös lux_en r. 166. |
| Firenze oli hänen kotikaupunkinsa | VAHVISTUU | "Marie de' Medici desired to make a building similar to her native Florence's Palazzo Pitti" (luxpal_en, r. 169) | OK. |
| Tommaso Francini oli firenzeläinen suihkulähdemestari | VAHVISTUU | "designed by Tommaso Francini, a Florentine fountain maker and hydraulic engineer" (lux_en, r. 218) | OK. |
| Francini oli mukana puiston muotoilussa | VAHVISTUU | "she directed a series of gardeners, most notably Tommaso Francini, to build a park in the style she had known as a child in Florence." (lux_en, r. 166) | OK ("mukana" sopii; hän oli tunnetuin puutarhureista). |
| Napoleon III:n katutyöt veivät 1860-luvulla osan puistoa | VAHVISTUU | "In 1865, during the reconstruction of Paris by Napoleon III, the rue de l'Abbé de l'Épée, (now rue Auguste Comte) was extended into the park, cutting off about seven hectares" (lux_en, r. 171) | Noin 7 ha. Katutyöt 1865 = 1860-luku. Muotoilu "Napoleon III:n katutyöt" sivu sanoo "reconstruction of Paris by Napoleon III". |
| Puistossa on nukketeatteri | VAHVISTUU | "the théâtre des marionnettes (puppet theatre)" (lux_en, r. 182) | OK. |
| Kahdeksankulmainen allas | VAHVISTUU | "centred on a large octagonal basin of water, with a central jet of water" (lux_en, r. 182) | OK (octagonal Grand Bassin, r. 162). |
| Lapset uittavat purjeveneitä | VAHVISTUU | "in it children sail model boats" (lux_en, r. 182); "model sailboats on its octagonal Grand Bassin" (lux_en, r. 162) | Pienoismalliveneitä; "purjeveneitä" ok. |
| Palatsissa kokoontuu senaatti | VAHVISTUU | "The garden today is owned by the French Senate, which meets in the palace." (lux_en, r. 162) | OK. |
| Nukketeatteri 1933 (vain nykytekstissä, ei puheessa) | EI LÖYDY | Vuotta 1933 ei esiinny lux_en- eikä luxpal_en-sivulla. | Ei vaikuta puheeseen eikä vuosiriveihin. Kuvan ajoitus (Agence Rol) kuuluu kuvalähteeseen, ei Wikipediaan. |
| Puisto alkoi 1612 (otsikko) | VAHVISTUU | "The creation of the garden began in 1612 when Marie de' Medici, the widow of King Henry IV, constructed the Luxembourg Palace as her new residence." (lux_en, r. 162) | Otsikon (1612) kunnossa. |

## 4. Sacré-Cœur (1875–1914)

| väite | tulos | lainaus + sivu | huomio/korjausehdotus |
|---|---|---|---|
| Ranska hävisi sodan Preussille (1870–1871) | VAHVISTUU | "following the defeat of France and the capture of Emperor Napoleon III by the Prussians at the Battle of Sedan in the Franco-Prussian War" (sacre_en, r. 218) | Ehdotus 4.9.1870 (Fournier); vuosirivi 1870–1871 ok. |
| Kansallinen lupaus rakentaa kirkko | VAHVISTUU | "La basilique du Sacré-Cœur de Montmartre, dite du Vœu national" (sacre_fr, r. 241); "we promise to contribute to the erection in Paris of a sanctuary dedicated to the Sacred Heart of Jesus." (sacre_en, r. 221) | OK; vœu national = kansallinen lupaus. |
| Kirkko omistettu Jeesuksen sydämelle | VAHVISTUU | "is a Catholic church and minor basilica in Paris dedicated to the Sacred Heart of Jesus." (sacre_en, r. 211) | OK. |
| Sovitukseksi | VAHVISTUU | "it was necessary to efface by this work of expiation the crimes which have crowned our sorrows." (sacre_en, r. 224) | Lupaus korvaus ("honourable amends for our sins", r. 221). Sivun yhteys on paitsi sodan häviöön myös Kommuuniin; puheessa "sovitukseksi" sopii. |
| Kansalliskokous hyväksyi hankkeen 1873 | VAHVISTUU | "In July 1873, the proposal was finally brought forward and approved in the National Assembly" (sacre_en, r. 224); "déclarée d'utilité publique par une loi votée le 24 juillet 1873 par l'Assemblée nationale de 1871" (sacre_fr, r. 242) | Tarkennus: fr sanoo Kansalliskokous julisti rakentamisen yleishyödylliseksi (24.7.1873); en sanoo "approved". "Hyväksyi hankkeen" on en-sivun mukainen; "julisti yleishyödylliseksi" fr:n mukainen. |
| Abadie valittiin suunnittelijaksi | VAHVISTUU | "Architect Paul Abadie was selected, and the cornerstone finally laid on 16 June 1875." (sacre_en, r. 232); "L'architecte Paul Abadie gagne le concours" (sacre_fr, r. 288) | OK. |
| Abadie valittiin "lähes kahdeksankymmentä ehdotuksen joukosta" | VAHVISTUU | "A competition was held for the design of the basilica and attracted seventy-seven proposals." (sacre_en, r. 231); "Le concours recueille 78 réponses provenant de 87 concurrents regroupés en 76 équipes." (sacre_fr, r. 284) | 77 (en) / 78 (fr) -> "lähes 80" pitää. Tarkempi: "seitsemänkymmentäseitsemän ehdotuksen joukosta" (en) tai "78 ehdotuksesta" (fr); en ja fr eroavat yhdellä, joten "lähes kahdeksankymmentä" on turvallinen. |
| Rakennustyöt alkoivat 1875 | VAHVISTUU | "Construction began in 1875 and continued for forty years under five different architects." (sacre_en, r. 214); "the cornerstone finally laid on 16 June 1875" (r. 232) | OK. |
| Kirkko valmistui 1914, "lähes neljäkymmentä vuotta myöhemmin" (39 v) | VAHVISTUU | "The basilica was completed in 1914 and formally dedicated in 1919 after World War I." (sacre_en, r. 237) | Huom. fr: "le bâtiment est officiellement achevé en 1923" (sacre_fr, r. 242), mosaiikki valmis 1922 (r. 339); en: 1914. Laskettu 1875 -> 1914 = 39 v kunnossa. Taulukon "valmistui pääosin 1914" on oikea muotoilu; puhetekstiin "valmistui" riittää, mutta kannattaa kirjata "pääosin". |
| Vihittiin käyttöön viiden vuoden kuluttua (1919) | VAHVISTUU | "The basilica itself was consecrated on 16 October 1919." (sacre_en, r. 335); "Elle a lieu le 16 octobre 1919, célébrée par le cardinal Antonio Vico" (sacre_fr, r. 301) | 1914 -> 1919 = 5 v. Vihkimisen lykkääminen johtui sodasta (sacre_fr, r. 301). |
| Ulkoseinät on tehty kalkkikivestä | VAHVISTUU | "The white stone of Sacré-Cœur is travertine limestone of a type called Chateau-Landon" (sacre_en, r. 266); "un calcaire lacustre ... Château-Landon et de Souppes-sur-Loing" (sacre_fr, r. 320) | Infolaatikossa "Materials Travertine stone" (r. 204). Kalkkikivi kelpaa (travertine limestone / calcaire). |
| Kalkkikivi valkenee sateella (visa) | VAHVISTUU | "exudes calcite on contact with rainwater, making it exceptionally white" (sacre_en, r. 266); "ce calcaire exsudant du calcin, ce qui garde la teinte blanche de la pierre" (sacre_fr, r. 320) | Sivun mukaan kivi "pysyy valkoisena / on poikkeuksellisen valkoinen" kosketuksessa sadeveteen; "valkenee" on vähän vahvempi kuin "pysyy valkoisena". Turvallisempi muoto (myös visan oikea vaihtoehto): "kalkkikivi pysyy valkoisena sateella" tai "sade pitää kiven valkoisena". Fr: ranskankielinen sivu viittaa myös itsepuhdistumiseen veden kanssa. |
| Kirkko on yli satavuotias | VAHVISTUU | "The basilica was completed in 1914 and formally dedicated in 1919" (sacre_en, r. 237) | Laskettu: 2026 − 1914 = 112; 2026 − 1919 = 107. |
| Sisällä on yksi maailman suurimmista mosaiikeista | VAHVISTUU | "making it one of the largest mosaics in the world" (sacre_en, r. 277) | Fr: "mosaïque la plus grande de France" (sacre_fr, r. 339). |
| Mosaiikki noin 470 neliömetriä | VAHVISTUU (pyöristys) | "covers 475 square metres" (sacre_en, r. 277); "elle couvre une superficie de 473,78 m" (sacre_fr, r. 339) | en 475, fr 473,78. "Noin 470" kelpaa (alle 1 % ero) mutta kumpikaan sivu ei sano 470. Ehdotus: "noin 475" (en) tai "noin 474" (fr); kumpikin täsmällisempi kuin 470. |
| Mosaiikki koristaa sisällä kattoa (apsidin holvia) | VAHVISTUU | "The mosaic over the choir, entitled The Triumph of the Sacred Heart of Jesus" (sacre_en, r. 277); "Le cul-de-four de l'abside du chœur est décoré d'une mosaïque" (sacre_fr, r. 339) | "Kattoa" väljä; tarkka muoto: kuorin apsidin holvia. |
| Savoyarde riippuu tornissa | VAHVISTUU | "The campanile, or bell tower, on the north front, houses the nineteen-ton Savoyarde bell" (sacre_en, r. 258) | OK. |
| Savoyarde painaa lähes 19 tonnia | VAHVISTUU | "It weighs 18,835 kg, measures 3,03 m of diameter" (sacre_en, r. 333); "its official weight reaches 19,685 kg" (sacre_en, r. 333); "pèse 18 835 kg" (sacre_fr, r. 326) | Kello 18 835 kg = "lähes 19 t" pitää. Lisävarusteineen 19 685 kg (silloin "lähes 20 t"); sivun toisessa kohdassa "nineteen-ton". |
| Savoyarde on Ranskan suurin kello | VAHVISTUU | "the biggest bell in France" (sacre_en, r. 331); "la plus grosse cloche de France" (sacre_fr, r. 326) | OK. En-sivu lisää: viidenneksi suurin Euroopassa (r. 333). Huom. sivun sisäinen ristiriita valuvuodessa (1891 r. 331 / 1895 r. 258, 326), ei väitteessä. |

## Yhteenveto

Väitteitä yhteensä 66 (Riemukaari 15, Concorden aukio 16, Luxembourgin puisto 16, Sacré-Cœur 19).

| tulos | lkm |
|---|---|
| VAHVISTUU | 60 |
| RISTIRIITA | 3 |
| EI LÖYDY | 3 |

## RISTIRIIDAT ja EI LÖYDY

RISTIRIITA

1. Riemukaari: nimetön sotilas "tuotiin 11.11.1920" (taulukko). arc_en: arkku kappeliin 10.11.1920; arc_fr: hauta asennettu 11.11.1920. Korjaus: taulukkoon "10.11.1920 kappeliin, seremonia 11.11.1920" tai vain "marraskuussa 1920". Puhetekstiin ei vaikutusta.
2. Concorden aukio: obeliskin lahjoitus 1830 (vuosirivi). concorde_en 1829; luxor_en marraskuu 1830; concorde_fr 1831. Korjaus: avata virallinen lähde ennen dataa, tai jättää vuosirivi pois / "1830-luvun alussa".
3. Luxembourg: kartanon osto 1612. luxpal_en 1612; lux_en 1611. Korjaus: "1611–1612" tai säilyttää 1612 luxpal_en:n mukaan ja avata virallinen lähde.

EI LÖYDY

1. Riemukaari: "Napoleon ei nähnyt kaarta koskaan valmiina": Napoleonin kuolinvuotta ei ole sivuilla; vain epäsuora tuki (1836 valmistuminen, jäännökset 1840). Avattava Napoleon-sivu tai merkintä "päätelty".
2. Concorden aukio: obeliski tuotiin "Niililtä asti": Nile ei esiinny sivuilla; ehdotus "Egyptistä / Luxorin temppelin luota".
3. Luxembourg: nukketeatteri 1933 (vain nykytekstissä, ei puheessa eikä vuosirivillä): vuotta 1933 ei sivuilla.

Muut huomiot (väite vahvistuu, mutta muotoilu kannattaa tarkistaa)

- Sacré-Cœur: "kalkkikivi valkenee sateella" on hieman vahvempi kuin sivu ("exudes calcite on contact with rainwater, making it exceptionally white" / pitää kiven valkoisena). Ehdotus: "sade pitää kiven valkoisena".
- Sacré-Cœur: valmistuminen 1914 on en-sivun luku; fr-sivu: "officiellement achevé en 1923". Käytä "pääosin 1914".
- Sacré-Cœur: mosaiikki noin 470 m²; sivut 475 (en) / 473,78 (fr). Ehdotus "noin 475".
- Sacré-Cœur: "Kansalliskokous hyväksyi hankkeen": fr sanoo julisti yleishyödylliseksi (24.7.1873).
- Riemukaari: "Austerlitzin voiton muistoksi" en-sivu: tilattu Austerlitzin voiton jälkeen; fr: kaikkien ranskalaisten voittojen muistoksi.
- Riemukaari: iltainen liekin uudelleensytyttäminen vain fr-sivulla.

## A2: erä 2 väitteiden tarkistus Wikipedia-sivuja vasten (SK 25.11.2026)

Lähde: `era2.md`. Sivut: `a/pantheon_en.txt`, `a/pantheon_fr.txt`, `a/notre_en.txt`, `a/tsj_en.txt`, `a/tsj_fr.txt`, `a/eustache_en.txt` (Saint-Eustachesta ei ole ranskankielistä sivua). Ei verkkoa; vain paikalliset tekstit. Tulos: VAHVISTUU / RISTIRIITA / EI LÖYDY. Lainaukset sanatarkkoja (englanti tai ranska sellaisenaan). Vuosirivit on tarkistettu samoilla riveillä kuin väitteet, joihin ne kuuluvat. Kuvatekstit (tuotantokuvat varastosta) eivät ole sivun väitteitä; vain ne, joissa on tarkistettava fakta, on otettu mukaan.

## 1. Panthéon

| väite | tulos | lainaus + sivu | huomio/korjausehdotus |
|---|---|---|---|
| Ludvig XV sairastui vakavasti sotaretkellä (1744) | VAHVISTUU | "Le roi Louis XV, parti diriger ses armées engagées sur le front de l'Est dans la guerre de Succession d'Autriche (1740-1748), tombe gravement malade le 4 août 1744, à Metz" (pantheon_fr.txt) | EN-sivu sanoo vain "illness", ei sotaretkeä; sotaretki löytyy FR-sivulta. Lähteeksi merkittävä myös fr. |
| Kuningas lupasi: jos toipuu, uusi kirkko Pariisin suojeluspyhimykselle Genevièvelle | VAHVISTUU | "King Louis XV vowed in 1744 that if he recovered from his illness he would replace the dilapidated church of the Abbey of St Genevieve with a grander building" (pantheon_en.txt) | Sivun mukaan korvaa rappeutuneen Sainte-Genevièven luostarikirkon; "uusi kirkko" riittää. |
| Geneviève on Pariisin suojeluspyhimys | VAHVISTUU | "dedicated to Saint Genevieve, Paris's patron saint" (pantheon_en.txt) | |
| Kuningas toipui | VAHVISTUU | "He did recover, but ten years passed before the reconstruction and enlargement of the church was begun." (pantheon_en.txt) | |
| Soufflot suunnitteli kirkon | VAHVISTUU | "built between 1758 and 1790, from designs by Jacques-Germain Soufflot, at the behest of King Louis XV" (pantheon_en.txt) | |
| Rakennustyöt alkoivat 1750-luvulla | VAHVISTUU | "The foundations were laid in 1758, but due to economic problems work proceeded slowly." (pantheon_en.txt); FR: "Le chantier commence en 1757" (pantheon_fr.txt) | Ensimmäisen kiven laski Ludvig XV vasta 6.9.1764 (fr), mutta "1750-luvulla" pitää (perustukset 1757–58). |
| Soufflot kuoli kesken työn | VAHVISTUU | "In 1780, Soufflot died and was replaced by his student Jean-Baptiste Rondelet." (pantheon_en.txt) | Johdanto: "Neither Soufflot nor Louis XV lived to see the church completed." |
| Rondelet (Soufflot'n oppilas) sai kirkon valmiiksi 1790 | VAHVISTUU | "The re-modelled Abbey of St. Genevieve was finally completed in 1790" (pantheon_en.txt) | FR: valmiiksi "Jean-Baptiste Rondelet et Maximilien Brébion" (1790). "Oppilas" EN: "his student"; FR: "assistant". |
| 1791 kansalliskokous määräsi kirkon suurmiesten hautapaikaksi | VAHVISTUU | "the National Constituent Assembly voted in 1791 to transform the Church of Saint Genevieve into a mausoleum for the remains of distinguished French citizens" (pantheon_en.txt) | Päätös 4.4.1791. |
| Mirabeau kannettiin ensimmäisenä kryptaan | VAHVISTUU | "The first panthéonisé was Honoré Gabriel Riqueti, comte de Mirabeau" (pantheon_en.txt); luettelossa: "First person honoured with burial in the Panthéon, 4 April 1791." | Sana "krypta" ei ole juuri tässä lauseessa; luettelo kuuluu osioon "Interment in the crypt". Riittää. |
| Mirabeau kannettiin ulos kolme vuotta myöhemmin (1794) | VAHVISTUU | "Disinterred on 25 November 1794 and buried in an anonymous grave." (pantheon_en.txt) | 4.4.1791 -> 25.11.1794 = 3 v 7 kk; "kolme vuotta" ok. Varoitus: fr-johdanto sanoo "retiré quelques mois plus tard" (muutamaa kuukautta myöhemmin), mutta saman fr-sivun muut kohdat sanovat 1794: "retirer Mirabeau en 1794". En-sivu "a few years later". Teksti noudattaa 1794. |
| Syy: salaiset yhteydet hoviin paljastuivat | VAHVISTUU | "après la découverte de ses relations secrètes avec la royauté" (pantheon_fr.txt) | Vain FR-sivulla. EN sanoo vain "declared enemies of the Revolution". Lähteeksi fr, tai neutraali muotoilu. |
| Foucault ripusti heilurin 1851 | VAHVISTUU | "In 1851, physicist Léon Foucault demonstrated the rotation of the Earth by constructing a 67-metre (220 ft) pendulum beneath the central dome." (pantheon_en.txt) | FR: koe alkoi 31.3.1851. |
| Heiluri 67 m pitkä | VAHVISTUU | "le pendule de Foucault, suspendu au plafond du dôme et long de 67 mètres" (pantheon_fr.txt) | |
| Heiluri kupolista | VAHVISTUU | "suspending a pendulum from the ceiling" (pantheon_en.txt, johdanto); "suspendu au plafond du dôme" (pantheon_fr.txt) | |
| Näytti, että maa kääntyy | VAHVISTUU | "demonstrated the rotation of the Earth" (pantheon_en.txt) | |
| Nykyään holvin alla heiluu kopio | VAHVISTUU | "a copy is now displayed at the Panthéon" (pantheon_en.txt) | |
| Kryptassa lepäävät Voltaire | VAHVISTUU | "Among those buried in its necropolis are Voltaire, Rousseau, Victor Hugo," (pantheon_en.txt) | Osio "Interment in the crypt". |
| Kryptassa lepää Victor Hugo | VAHVISTUU | "Victor Hugo was the first to be placed in the crypt afterwards." (pantheon_en.txt) | |
| Kryptassa lepää Marie Curie | VAHVISTUU | "Marie Skłodowska-Curie was interred in 1995, the first woman interred on merit." (pantheon_en.txt) | Vuotta 1995 ei puheessa; hyvä. |
| Koukku: Latinalaiskorttelissa, kukkulalla (kupolikirkko) | VAHVISTUU | "It stands in the Latin Quarter (Quartier Latin), on the Montagne Sainte-Geneviève" (pantheon_en.txt) | Isoisän 1873 on fiktiota; paikka pitää. |
| Visa: Mirabeau ulos kryptasta kolme vuotta myöhemmin (oikea vastaus) | VAHVISTUU | "removed from the building a few years later" (pantheon_en.txt); "Disinterred on 25 November 1794" | Vastaus kestää. Väärät vaihtoehdot eivät ole sivun väitteitä. |

Vuosirivit 1790, 1791, 1794, 1851: kaikki vahvistuvat yllä.

## 2. Notre-Dame

| väite | tulos | lainaus + sivu | huomio/korjausehdotus |
|---|---|---|---|
| Koukku: Seinen saarella | VAHVISTUU | "on the Île de la Cité (an island in the River Seine)" (notre_en.txt) | |
| Kaksi tornia (koukku ja jakso 5) | VAHVISTUU | "The two towers are 69 metres (226 ft) high." (notre_en.txt) | |
| Rakentaminen alkoi 1163 | VAHVISTUU | "The construction of the cathedral began in 1163 under Bishop Maurice de Sully" (notre_en.txt) | |
| Työ kesti yli sata vuotta | VAHVISTUU | "Years built1163–1345" (notre_en.txt, tietolaatikko) | Johdanto: "largely completed by 1260" (n. 97 v). Tietolaatikon 1163–1345 tukee "yli sata vuotta". Tarkempi: "työ kesti yli sata vuotta" ok; varma muoto "pääosin valmis 1200-luvun lopulla" ei ole tarpeen. |
| Kirkko oli aikansa insinööritaidon huippu | EI LÖYDY | Lähin: "its pioneering use of the rib vault and flying buttress" (notre_en.txt) | Sana "insinööritaito"/huippu ei sivulla; arvio. Ehdotus: "uraauurtava", esim. "Kirkko oli aikansa uraauurtavaa rakennustaitoa". |
| Kivikattoa kannattelivat ulkopuoliset tukikaaret eli lentävät tukipilarit | VAHVISTUU | "With the flying buttress, the weight was carried by the ribs of the vault entirely outside the structure to a series of counter-supports" (notre_en.txt) | |
| De Gaulle osallistui Pariisin vapautumisen kiitosjumalanpalvelukseen | VAHVISTUU | "On 26 August, a special Mass was held in the cathedral to celebrate the liberation of Paris from the Germans; it was attended by General Charles De Gaulle" (notre_en.txt) | Sivu sanoo "special Mass" (juhlamessu), ei kiitosjumalanpalvelus/Te Deum; johdanto mainitsee Magnificat-laulun. Ehdotus: "Pariisin vapautumisen juhlamessuun osallistui kenraali de Gaulle". |
| Vuosi 1944 (vuosirivi) | VAHVISTUU | "1944 – On 26 August, General Charles de Gaulle celebrates the Liberation of Paris with a special Mass at Notre-Dame." (notre_en.txt) | |
| Napoleon kruunasi itsensä keisariksi (1804) | VAHVISTUU | "1804 – On 2 December, Napoleon crowns himself Emperor at Notre-Dame." (notre_en.txt) | |
| ... "kirkon alttarilla" | EI LÖYDY | Sivu: "crowns himself Emperor at Notre-Dame" (notre_en.txt) | Alttaria ei mainita. Ehdotus: "Napoleon oli kruunannut itsensä keisariksi tässä kirkossa". Koskee myös visan kysymystä ("Mitä Napoleon teki Notre-Damen alttarilla?"): "Notre-Damessa". |
| Tulipalosta toipunut katedraali taas avoinna | VAHVISTUU | "The cathedral reopened on 7 December 2024 in a ceremony presided over by Laurent Ulrich" (notre_en.txt) | Tulipalo 15.4.2019 ("On 15 April 2019 the cathedral caught fire"). "Avoinna yleisölle" suoraan ei, mutta avajaiset 7.12.2024 ja "returning visitors". |
| Visa: Napoleon kruunasi itsensä keisariksi (oikea vastaus) | VAHVISTUU | "Napoleon crowns himself Emperor at Notre-Dame." (notre_en.txt) | Kysymyksen "alttarilla" katso yllä. |
| Kuvateksti: Napoleonin kruunajaiset Davidin maalauksessa | VAHVISTUU | "as portrayed in the 1807 painting The Coronation of Napoleon by Jacques-Louis David" (notre_en.txt) | |
| Kuvateksti: länsijulkisivu maaliskuussa 2025 | EI LÖYDY | Sivulla ei kuvaa/tietoa maaliskuusta 2025 (vain viittausten hakupäivät "25 March 2025") | Kuvan ajankohta tarkistettava kuvan omasta lähteestä, ei Wikipedia-sivulta. |

Vuosirivit 1163, 1804, 1944: vahvistuvat yllä.

## 3. Tour Saint-Jacques

| väite | tulos | lainaus + sivu | huomio/korjausehdotus |
|---|---|---|---|
| Koukku: Rue de Rivoli, korkea kivitorni | VAHVISTUU | "This 52-metre (171 ft) Flamboyant Gothic tower at the intersection of the Rue de Rivoli with Rue Nicolas-Flamel" (tsj_en.txt) | Kielenhuolto: koukussa "Rue de Rivolia" on todennäköisesti kirjoitusvirhe ("Rue de Rivolilla"). FR sanoo tornin korkeudeksi 54 m ("Il mesure 54 mètres jusqu'à la balustrade"). |
| Torni rakennettiin 1500-luvun alussa (1509–1523) | VAHVISTUU | "It was built in 1509 to 1523, during the reign of King Francis I." (tsj_en.txt) | |
| Saint-Jacques-de-la-Boucherien kirkon kellotorni | VAHVISTUU | "La tour Saint-Jacques est l'ancien clocher, construit entre 1509 et 1523, de Saint-Jacques-de-la-Boucherie" (tsj_fr.txt) | EN: "landmark tower" (ei sanaa kellotorni). |
| Kirkko oli Grande Boucherien, Pariisin teurastajien kaupunginosan, keskellä | EI LÖYDY | Lähin: "the wholesale butchers of the nearby Les Halles market" (tsj_en.txt) | "Grande Boucherie" ja "keskellä" eivät ole kummallakaan sivulla. Sivun mukaan tornin rahoittivat Les Hallesin lähellä toimineet teurastajat; kirkon nimi tarkoittaa "teurastajien Saint-Jacques". Ehdotus: "Kirkon seurakunta oli Les Hallesin teurastajien aluetta; heidän varallisuutensa rahoitti rikkaasti koristellun tornin" tai poistetaan "Grande Boucherie" ellei lähdettä avata. |
| Vallankumouksen aikana kirkko myytiin louhokseksi, kivet rakennusaineeksi | VAHVISTUU | "The stones of the old church were treated as if it were a quarry." (tsj_en.txt); "bought for the value of its building materials" | Sivun vuosiluvut ristiriitaiset: EN-johdanto "demolished in 1797", EN-historia "demolished in 1793"; FR: myynti 1797. Tekstissä ei vuotta; hyvä. |
| Kellotorni säästyi | VAHVISTUU | "The church, with the exception of the tower, was demolished in 1793" (tsj_en.txt) | |
| Kaupan ehtona kerrotaan olleen, ettei tornia saa purkaa | VAHVISTUU | "preservation of the tower was a condition of the contract by which the church was bought for the value of its building materials." (tsj_en.txt); FR: "mais l'existence de cette condition est contestée." (tsj_fr.txt) | EN esittää faktana; FR sanoo ehdon olemassaolon kiistetyksi. "Kerrotaan" riittää puheessa. Visan oikeaksi merkitty vaihtoehto "kaupan ehtona kerrotaan olleen" on turvallinen vain sanalla "kerrotaan"; harkitse "väitetään". |
| Huipulla seisonut pyhä Jaakob tuhoutui | VAHVISTUU | "La statue de saint Jacques, abattue à la Révolution, est remplacée par une autre" (tsj_fr.txt) | EN-sivu ei mainitse vanhan patsaan tuhoa. "Tuhoutui" -> tarkempi "kaadettiin vallankumouksessa". |
| Nykyinen patsas on tehty 1800-luvulla | VAHVISTUU | "A statue of the saint was installed on the top of the tower during the 19th century." (tsj_en.txt) | FR: tekijä Chenillon; pää tehty 1858 mallina. |
| 1836 Pariisin kaupunki osti tornin | VAHVISTUU | "It was repurchased by the City of Paris in 1836" (tsj_en.txt); FR: "En 1836, après deux incendies, la tour est rachetée par la Ville de Paris." | Sivut sanovat "repurchased/rachetée" (osti takaisin/lunasti). |
| Haussmannin työt avasivat Rue de Rivolin tornin eteen | VAHVISTUU | "En 1852, les travaux engagés à l'occasion du percement de la rue de Rivoli font décider de la restauration" ... "ce qu'Haussmann explique en ces termes" (tsj_fr.txt) | Heikko: EN ei mainitse Haussmannia ("coincided with the construction of the Rue de Rivoli"). Rue de Rivoli -työt ja tornin maapohjan tasaus liittyvät toisiinsa; Haussmannin nimi vain FR:n lainauksessa. Varma muoto: "Rue de Rivolin rakentaminen Haussmannin Pariisissa". |
| Tornin ympärille tehtiin puisto (1850-luvulla) | VAHVISTUU | "designing a small city park around it" (tsj_en.txt); "fut créé en 1856 ... le premier square de Paris" (tsj_fr.txt) | 1850-luku vahvistuu (1856). |
| Torniin perustettiin sääasema 1891 | VAHVISTUU | "Sur la plate-forme a été installée une petite station météorologique, de 1891 jusqu'en 1999." (tsj_fr.txt) | EN: "A meteorological laboratory is also installed at the top" (ei vuotta). FR: 1891 observatorio, kaupungin tukema. |
| Tornin juurella Pascalin patsas | VAHVISTUU | "A statue of Blaise Pascal is located at the base of the tower" (tsj_en.txt) | |
| Pascalin ilmanpainekokeet: kiistanalaista | VAHVISTUU | "though it is debated whether they were performed here or at the church of Saint-Jacques-du-Haut-Pas" (tsj_en.txt) | |
| Visa: torni säästyi, ehto "kerrotaan olleen" (oikea vastaus) | VAHVISTUU | "preservation of the tower was a condition of the contract" (tsj_en.txt) | FR kiistää ehdon; katso yllä. |
| Kuvateksti: Tornin ympäristön purkutyöt, Pernot'n piirros | EI LÖYDY | Pernot ei esiinny kummallakaan sivulla | Kuvan tekijä tarkistettava kuvan omasta lähteestä. |
| Kuvateksti: Torni Théâtre de la Villen ja asuintalon välissä | EI LÖYDY | Théâtre de la Villeä ei sivuilla (vain "Odéon-Théâtre de l'Europe" sivupalkissa) | Kuvan sisältö tarkistettava kuvan omasta lähteestä. |

Vuosirivit 1509–1523, 1836, 1891: vahvistuvat yllä.

## 4. Saint-Eustache

| väite | tulos | lainaus + sivu | huomio/korjausehdotus |
|---|---|---|---|
| Paikalla 1200-luvun alussa vaatimaton kappeli | VAHVISTUU | "A modest chapel was built in 1213, dedicated to Saint Agnes" (eustache_en.txt) | |
| Uutta kirkkoa alettiin rakentaa 1532 | VAHVISTUU | "Construction of the current church began in 1532, during the reign of François I" (eustache_en.txt) | |
| Kirkko vihittiin yli sata vuotta myöhemmin (1637) | VAHVISTUU | "in 1637, it was consecrated by Jean-François de Gondi, Archbishop of Paris." (eustache_en.txt) | 105 v. Sivu antaa muuallakin eri valmistumisvuosia: "built between 1532 and 1633", "continued until 1632", "not entirely finished until 1640". |
| Rakenne goottilaista, koristeet renessanssia | VAHVISTUU | "its structure is Flamboyant Gothic while its interior decoration and other details are Renaissance and classical." (eustache_en.txt) | Sivu lisää "classical". |
| Richelieu kastettiin Saint-Eustachessa | VAHVISTUU | "Cardinal Richelieu, Jeanne-Antoinette Poisson (Madame de Pompadour), and Molière were all baptized there" (eustache_en.txt) | |
| Molière kastettiin Saint-Eustachessa | VAHVISTUU | sama lainaus (eustache_en.txt) | |
| Ludvig XIV:n ensimmäinen ehtoollinen 1649 | VAHVISTUU | "Louis XIV made his First Communion there in 1649." (eustache_en.txt) | |
| Länsijulkisivu rakennettiin uudelleen 1700-luvulla ("seuraavalla vuosisadalla"), uusi julkisivu jäi kesken | VAHVISTUU | "necessitating the demolition of the facade, which was rebuilt in 1754 under the direction of the architect Jean Mansart de Jouy." ja "The classical elements dominate the principal facade, which is unfinished" (eustache_en.txt) | Syy sivulla: kahden kappelin lisäys 1655 heikensi rakennetta. "Seuraavalla vuosisadalla" (1637 -> 1754, 1700-luku) pitää. |
| Vuosirivi 1754: "julkisivutyö alkoi" | EI LÖYDY | Sivu: "which was rebuilt in 1754" (eustache_en.txt) | Sivu ei sano, että työ alkoi 1754 (vain että julkisivu "rebuilt in 1754"). Ehdotus: selite "julkisivu uusittiin" (tai "julkisivutyö 1754"), vuosi pitää. |
| Vallankumouksessa kirkko suljettiin | VAHVISTUU | "It was closed to Catholic worship in 1793" (eustache_en.txt) | |
| Kirkosta tehtiin Maanviljelyksen temppeli | VAHVISTUU | "used for a time as the "Temple of Agriculture", a storage place for food supplies" (eustache_en.txt) | Sivun mukaan ruokavarasto. |
| Kirkko Les Hallesin, Pariisin entisen ruokatorin, vieressä | VAHVISTUU | "Situated in Les Halles, an area of Paris once home to the country's largest food market" (eustache_en.txt) | |
| Tori siirrettiin Rungisiin 1969 | VAHVISTUU | "In 1969, the Halles de Paris market was relocated to Rungis" (eustache_en.txt) | Tarkka päivä 28.2.1969. |
| Koukku: Les Hallesin ruokatorin tuntumassa 1873 (fiktiota) | VAHVISTUU | "the Halles de Paris market was relocated to Rungis" 1969 (eustache_en.txt) | Tori oli paikallaan 1873; paikka pitää. |
| Visa: Maanviljelyksen temppeli (oikea vastaus) | VAHVISTUU | "Temple of Agriculture" (eustache_en.txt) | |
| Kuvateksti: länsijulkisivu, vain yksi torni | VAHVISTUU | "The classical west facade (left), the traditional entrance, with its unfinished tower" (eustache_en.txt) | Yksikkömuoto "tower" tukee. |

Vuosirivit 1532, 1637, 1649, 1969: vahvistuvat yllä. Vuosirivi 1754: katso EI LÖYDY -rivi.

## RISTIRIIDAT ja EI LÖYDY

**RISTIRIIDAT: ei yhtään.** Sivujen sisäiset epäjohdonmukaisuudet, jotka kannattaa tietää:
- Panthéon fr-johdanto: Mirabeau "retiré quelques mois plus tard" vs. saman sivun muut kohdat 1794 (teksti "kolme vuotta" noudattaa 1794).
- Tour Saint-Jacques: kirkon purku EN 1797 (johdanto) / 1793 (historia); FR myynti 1797. Tekstissä ei vuotta.
- Tour Saint-Jacques: kaupan ehto "ei saa purkaa tornia" EN faktana, FR "contestée". Visa merkitsee sen oikeaksi vastaukseksi; harkitse muotoa "väitetään".
- Saint-Eustache: valmistumisvuosi sivulla 1632/1633/1637/1640; teksti käyttää vihkimisvuotta 1637 (oikein).

**EI LÖYDY (7 kpl):**
1. Notre-Dame: "aikansa insinööritaidon huippu" (arvio; sivulla "pioneering use of the rib vault and flying buttress"). Ehdotus: "uraauurtava".
2. Notre-Dame: "kirkon alttarilla" (sivu: "at Notre-Dame"); koskee myös visan kysymystä. Ehdotus: "kirkossa / Notre-Damessa".
3. Notre-Dame: kuvateksti "länsijulkisivu maaliskuussa 2025" (ei sivulla; tarkistettava kuvan lähteestä).
4. Tour Saint-Jacques: "Grande Boucherien, Pariisin teurastajien kaupunginosan, keskellä" (ei sivuilla; sivu: Les Hallesin teurastajat tornin rahoittajina).
5. Tour Saint-Jacques: kuvateksti "Pernot'n piirros" (ei sivuilla).
6. Tour Saint-Jacques: kuvateksti "Théâtre de la Villen ja asuintalon välissä" (ei sivuilla).
7. Saint-Eustache: vuosirivi 1754 "julkisivutyö alkoi" (sivu: "rebuilt in 1754"). Ehdotus: "julkisivu uusittiin".

**Muita pehmeitä kohtia (merkitty VAHVISTUU, mutta kannattaa muotoilla tarkemmin):** Notre-Dame "kiitosjumalanpalvelus" (sivu: "special Mass"); Tour Saint-Jacques "Haussmannin työt" (Haussmann vain FR-lainauksessa) ja "pyhä Jaakob tuhoutui" (vain FR); Panthéon "sotaretkellä" ja "salaiset yhteydet hoviin" (vain FR-sivulla).

## Erä 3: väitteiden tarkistus Wikipedia-sivuja vasten (b-tulos)

Lähde: `era3.md` (5 nostoa). Tarkistettu vain tekstiksi muunnettuja sivuja kansiossa `b-txt/` (muunnos kansiosta `b/`). Ei verkkoa. Lainaukset ovat sanatarkkoja (englanninkieliset ja ranskankieliset sellaisenaan), ≤ 200 merkkiä. Tiedostonimi on lainauksen jälkeen. "EN" ja "FR" tarkoittavat sivun kieltä.

Tulokset: VAHVISTUU = sivulla sama asia. RISTIRIITA = sivu ja teksti eroavat. EI LÖYDY = väitettä ei löydy yhdeltäkään annetulta sivulta (huomiossa lähin tuki, jos on).

Yleishuomio: osa sivuista on itsessään epäjohdonmukaisia (Pompidou: sulku 2.3.2025 vs. syyskuu 2025; Guimard: 141 / 167 / 177 sisäänkäyntiä; Invalidit: kvartsiitti punainen vs. violetti). Ne on merkitty kohdittain.

---

## 1. Pompidou-keskus

Sivut: `pompidou-en.txt` (ainoa Pompidou-sivu).

| väite | tulos | lainaus + sivu | huomio/korjausehdotus |
|---|---|---|---|
| kansainvälinen arkkitehtikilpailu | VAHVISTUU | "It was the first time in France that international architects were allowed to participate." (pompidou-en) | Lisäksi: "The Rogers and Piano design was chosen among 681 competition entries." |
| kilpailu 1970–1971 (vuosirivi) | EI LÖYDY | "The selection was announced in 1971 at a press conference" (pompidou-en) | Vain 1971 (valinnan julkistus) löytyy. Alkuvuotta 1970 ei sivulla. Ehdotus: vuosirivi "1971 · kilpailun voittaja" tai lähde avattava (1970). |
| Piano italialainen, Rogers britti | EI LÖYDY | Kansalaisuutta ei mainita tekstissä. Vain viitteen otsikko: "British Architect Wins 2007 Pritzker Prize" (pompidou-en) | Epäsuora tuki Rogersille (viitteen otsikko). Pianosta ei mitään. Ehdotus: poista kansalaisuudet tai tarkista muusta lähteestä. |
| nimetty presidentti Georges Pompidoun mukaan | VAHVISTUU | "It is named after Georges Pompidou, the President of France from 1969 to 1974 who commissioned the building" (pompidou-en) | |
| kilpailun voittivat Piano ja Rogers työryhmineen | VAHVISTUU | "The Rogers and Piano design was chosen among 681 competition entries." (pompidou-en) | Mukana myös Gianfranco Franchini ja Su Rogers: "by the architectural team of Richard Rogers, Su Rogers and Renzo Piano, along with Gianfranco Franchini". |
| rakennustyöt alkoivat 1970-luvun alussa / 1972 (vuosirivi) | EI LÖYDY | Vain: "The centre was built by GTM and completed in 1977." Tietolaatikossa "Completed1971–1977" (pompidou-en) | Aloitusvuotta 1972 ei löydy. Tietolaatikon "1971–1977" viittaa mieluummin vuoteen 1971. Ehdotus: poista vuosirivi 1972 tai korvaa tarkistetulla lähteellä. "Alkoivat 1970-luvun alussa" on varovaisena muotoiluna kestävä. |
| rakenteet ja kulkureitit ulkopuolelle, jotta sisälle vapaita tasoja | VAHVISTUU | "structural system, mechanical systems, and circulation exposed on the exterior of the building" ja "The daring design increased the efficiency of interior space utilization." (pompidou-en) | Ei sanatarkasti "vapaita tasoja", mutta sisätilan käytön tehostuminen mainitaan. |
| putkien värit: ilma sininen, vesi vihreä, sähkö keltainen, liukuportaat ja hissit punaisia | VAHVISTUU | "green pipes are plumbing, blue ducts are for climate control, electrical wires are encased in yellow, and circulation elements and devices for safety (e.g., fire extinguishers) are red." (pompidou-en) | Sivu sanoo "Initially" (alun perin). Ilma = ilmastointikanavat, vesi = putkisto, punainen = kulkuvälineet ja turvalaitteet (liukuportaita ja hissejä ei nimetä). Ehdotus: "punaisia olivat kulku- ja turvalaitteet". |
| aukio on nimeltään piazza | VAHVISTUU | "the Piazza, the living heart of creation" ja "Height 42 m (Rue Beaubourg side), 45.5 m (Piazza side)" (pompidou-en) | Sivu kutsuu aukiota myös nimellä Place Georges Pompidou: "an open plaza in front of the museum". |
| rakennus vei vain puolet tontista, toinen puoli aukioksi | EI LÖYDY | Lähin: "The Place Georges Pompidou is an open plaza in front of the museum." Tietolaatikko: "Land area 2 hectares (5 acres)" (pompidou-en) | "Puolet tontista" ei mainita. Ehdotus: "Rakennuksen eteen jäi avoin aukio, jota sanotaan piazzaksi" tai lähde avattava (visa nojaa tähän). |
| avattiin vuonna 1977 | VAHVISTUU | "was officially opened on 31 January 1977 by President Valéry Giscard d'Estaing" (pompidou-en) | |
| talossa nykytaiteen museo ja yleinen kirjasto | VAHVISTUU | "It houses the Bibliothèque publique d'information (BPI; Public Information Library), a vast public library, and the Musée National d'Art Moderne" (pompidou-en) | |
| ensimmäinen peruskorjaus päättyi vuosituhannen vaihteessa (2000) | VAHVISTUU | "During the renovation, the centre was closed to the public for 27 months, re-opening on 1 January 2000." (pompidou-en) | Työt lokakuu 1996 – tammikuu 2000. |
| nykyään suljettu uuteen peruskorjaukseen, avautuu uudelleen 2030 | VAHVISTUU | "The Centre Pompidou was closed for renovation in September 2025. It is expected to reopen in 2030 upon the project's completion." (pompidou-en) | Sivu on itsensä kanssa ristiriidassa sulun alusta: toisessa kohdassa "closed from 2 March 2025 until 2030". Teksti ei mainitse alkua, joten kestää. 2030 on "expected", joten "määrä avautua" on oikea muotoilu. |
| koukku: Beaubourgin kaupunginosa | VAHVISTUU | "located in the Beaubourg area of the 4th arrondissement of Paris" (pompidou-en) | |
| koukku: kadut olivat kapeita ja vanhoja (1873, fiktio) | EI LÖYDY | Ei vastaavaa (pompidou-en) | Fiktiivinen isoisän havainto, ei tarkistettava väite. Ei korjattavaa, jos jätetään yleiseksi. |

---

## 2. Place des Vosges

Sivut: `vosges-en.txt`, `vosges-fr.txt`.

| väite | tulos | lainaus + sivu | huomio/korjausehdotus |
|---|---|---|---|
| Henrik IV määräsi aukion rakennettavaksi | VAHVISTUU | "the Place des Vosges was built by Henry IV of France from 1605 to 1612." (vosges-en); "Henri IV et le Grand voyer de France, Sully, décident du lotissement du terrain" (vosges-fr) | |
| aukio hovin juhlien ja kävelyn paikaksi | EI LÖYDY | Lähin: "un lieu de promenade et une place de rencontre" (vosges-fr, Mironin ja Sullyn ehdotus) | Kävelypaikka ja kohtaamispaikka löytyvät, "hovin juhlat" ei. Vihkimisen yhteydessä oli "grand carrousel". Ehdotus: "kävelyn ja tapaamisten paikaksi" tai "ylhäisön asuin- ja kävelypaikaksi". |
| Henrik IV murhattiin ennen kuin aukio valmistui; murhattiin 1610 (vuosirivi) | VAHVISTUU | "les travaux sont achevés en 1612, deux ans après le décès du roi Henri IV assassiné par François Ravaillac" (vosges-fr) | Vuosi 1610 on johdettu ("kaksi vuotta ennen 1612"). Sivulla ei ole lukua 1610 murhan yhteydessä. |
| aukio vihittiin 1612 | VAHVISTUU | "The Place Royale was inaugurated in 1612 with a grand carrousel" (vosges-en) | "Vihittiin" (inaugurated) sopii. |
| Ludvig XIII:n ja Anna Itävaltalaisen kihlajaisten yhteydessä | VAHVISTUU | "to celebrate the engagement of Louis XIII and Anne of Austria" (vosges-en) | |
| 36 taloa | VAHVISTUU | "Les trente-six pavillons (correspondant aux trente-six hôtels particuliers de l'époque" (vosges-fr) | Sivun "pavillons" = talot. Englanninkielinen sivu ei mainitse lukua. |
| punatiilinen julkisivu, jyrkkä katto | VAHVISTUU | "of red brick with strips of stone quoins" ja "The steeply pitched blue slate roofs" (vosges-en) | |
| turnajaiset 1600-luvulla | VAHVISTUU | "sert de terrain aux cavalcades, aux tournois, aux jeux de bagues" (vosges-fr) | Tapahtumat sijoittuvat 1600-luvulle (esim. kaksintaistelu 1627). |
| kuninkaan ja kuningattaren paviljongit etelä- ja pohjoislaidalla, korkeampia | VAHVISTUU | "two pavilions that rise higher than the unified roofline of the square on the north and south faces" (vosges-en); kuningas etelässä, kuningatar pohjoisessa (vosges-fr) | |
| nimi 1800 Vosgesin departementin mukaan | VAHVISTUU | "in 1800, it was formally renamed to Place des Vosges in honor of the département of Vosges" (vosges-en) | Tarkennus: "From 1814 until 1830, and from 1852 until 1870, the name was changed back to the original" ja lopullinen palautus 1870. Teksti "sai nykyisen nimensä 1800" on yksinkertaistus. Ehdotus: "sai nimensä 1800 (nykyinen nimi vakiintui 1870)" tai jättää ennalleen. |
| aiemmin Place Royale | VAHVISTUU | "originally the Place Royale ('Royal Square')" (vosges-en) | |
| Victor Hugo asui aukion laidalla 16 vuotta (muutto 1832) | VAHVISTUU | "Victor Hugo's home from 1832 to 1848" (vosges-en); "que Victor Hugo occupa de 1832 à 1848" (vosges-fr) | 1848 − 1832 = 16. |
| koukku: aukiota ympäröivät punatiiliset talot | VAHVISTUU | "of red brick" (vosges-en) | |

---

## 3. Invalidit

Sivut: `invalides-en.txt`, `invalides-fr.txt`, `invalides-fi.txt`, `napoleon-tomb-en.txt`, `bastille-en.txt`, `shoksha-en.txt`, `soksa-fi.txt`.

| väite | tulos | lainaus + sivu | huomio/korjausehdotus |
|---|---|---|---|
| koti sotilaille | VAHVISTUU | "to create a home and hospital for aged and disabled (invalide) soldiers" (invalides-en) | |
| sodat jättivät haavoittuneita ja vanhoja sotilaita kerjäämään kaduille | VAHVISTUU | "Ces invalides, issus pour la plupart de la guerre de Trente Ans, font mauvaise figure, traînant sur le pont Neuf, souvent mêlés aux rixes de rues" (invalides-fr) | Kerjäämisestä: "devenant mendiants, valets, voleurs". EN-sivu ei mainitse. Kohderyhmä: "militaires âgés, blessés ou inaptes à la guerre" (invalides-fr). |
| kuningas määräsi rakennettavaksi 1670 | VAHVISTUU | "by an order dated 24 November 1670" (invalides-en); "par l'édit royal du 24 février 1670" (invalides-fr) | Vuosi sama. Päivämäärät eroavat sivujen välillä (24.11. / 24.2. / FR myös 12.3.1670). Älä käytä päivämäärää. |
| ensimmäiset asukkaat 1674 ("muutaman vuoden kuluttua") | VAHVISTUU | "Lors de l'inauguration de l'hôtel en octobre 1674 par Louis XIV en personne, les premiers pensionnaires sont accueillis." (invalides-fr) | EN-sivulla vain "completed in 1676" ja 1671 (rakennus alkoi). |
| parhaimmillaan useita tuhansia asukkaita | VAHVISTUU | "entre 1676 et 1690, le bâtiment accueille 6 000 invalides" (invalides-fr) | Sivu: 6 000 kaudella 1676–1690 (kokonaismäärä kauden aikana). "Useita tuhansia" kestää. |
| 14.7.1789 aamulla kansanjoukko tunkeutui Invalideihin | VAHVISTUU | "Le lendemain, 14 juillet 1789, à sept heures du matin" ... "se lance à l'assaut du bâtiment" (invalides-fr); "On 14 July 1789, it was stormed by Parisian rioters" (invalides-en) | Huom: bastille-en sanoo hämmentävästi "On the morning of 13 July, Paris was in a state of alarm" ja että Invaliditit oli "earlier stormed". Invalides-sivut ja FR antavat 14.7., käytä niitä. |
| asevarastosta noin 30 000 kivääriä | VAHVISTUU | "29,000 to 32,000 muskets, but without powder or shot" (bastille-en); "32 000 fusils et 27 canons" (invalides-fr) | "Noin 30 000" mahtuu haarukkaan. FR antaa 32 000. EN-invalides-sivu: "seized the cannons and muskets". |
| ruutia ei juuri löytynyt, sitä haettiin Bastiljista | VAHVISTUU | "without powder or shot" ja "transferring 250 barrels of gunpowder to the Bastille for safer storage" (bastille-en) | Tarkennus: ruuti oli siirretty Bastiljiin jo ennen. Teksti "sitä lähdettiin hakemaan Bastiljista" sopii. |
| Napoleonin jäännökset tuotiin Saint Helenalta 1840 | VAHVISTUU | "following their repatriation to France from Saint Helena in 1840" (napoleon-tomb-en) | |
| kullatun kupolin alle avoin krypta | VAHVISTUU | "Visconti created a circular hollow, or open crypt, beneath the soaring dome of the Invalides." (napoleon-tomb-en) | Kupoli kullattu: "decorated with 12.65 kilograms (27.9 lb) of gold leaf" (invalides-en). Krypta valmistui vasta 1861, ei 1840. Teksti ei väitä sitä. Huom: invalides-en sanoo hautaus "in 1840", mikä on sivun oma virhe. |
| sarkofagi punaisesta kvartsiitista | RISTIRIITA | "actually a purple Shoksha quartzite mined in Russian Karelia" (napoleon-tomb-en); "The sarcophagus made of purple quartzite" (invalides-en, kohta Tomb); "a tomb made of red quartzite" (invalides-en, kohta Tombs); "sarcophage de quartzite rouge" (invalides-fr) | Lähteet ovat keskenään ristiriidassa: punainen (invalides-en toinen kohta, FR) vs. violetti (napoleon-tomb-en, invalides-en). napoleon-tomb-en korjaa nimenomaan "red porphyry" -väitteen. Ehdotus: "karjalaisesta kvartsiitista" tai "punavioletista kvartsiitista". Visan vastaus ei riipu väristä. |
| kivi louhittiin Äänisjärven rannalta Karjalasta | EI LÖYDY | Karjala: "mined in Russian Karelia" (napoleon-tomb-en); "extrait d'une carrière de Carélie" (invalides-fr). Šokšu: "Hallintokeskus Šokšunranta on Äänisen rannan tuntumassa sijaitseva kerrostaloalue." (soksa-fi) | Karjala vahvistuu. Äänisjärveä ei yhdistetä sarkofagiin millään sivulla (shoksha-en käsittelee kansaa, ei kiveä). Epäsuora tuki: napoleon-tomb-en nimeää "Shoksha quartzite" ja soksa-fi sijoittaa Šokšun Äänisen rannan piiriin. Ehdotus: "Karjalasta" tai erillinen lähde Äänisjärvelle (visa ja vastaus). |
| siirto sarkofagiin 1861 ("parikymmentä vuotta myöhemmin") | VAHVISTUU | "On 2 April 1861, Napoleon's remains were finally transferred into the sarcophagus" (napoleon-tomb-en); "completed two decades later" (sama sivu) | 1840 → 1861 = 21 v. |
| nykyään toimiva sairaala ja hoitokoti | VAHVISTUU | "The buildings still comprise the Institution Nationale des Invalides, a national institution for disabled war veterans." (invalides-en); "l'hôpital est encore en activité" (invalides-fr) | Suomi: "sotaveteraaneille tarkoitettu sairaala ja vanhainkoti" (invalides-fi). |
| armeijamuseo | VAHVISTUU | "The buildings house the Musée de l'Armée (the museum of the Army of France)" (invalides-en) | |
| koukku: kullattu kupoli | VAHVISTUU | "decorated with 12.65 kilograms (27.9 lb) of gold leaf" (invalides-en) | |
| koukku: Seinen vasen ranta | EI LÖYDY | Vain "7th arrondissement"; FR: Champs-Élysées "sur la rive droite" (invalides-fr, kuvateksti) | Ei sanatarkkaa mainintaa. Maantieteellisesti oikein, mutta ei tarkistettavissa näiltä sivuilta. |

---

## 4. Tour Montparnasse

Sivut: `montparnasse-en.txt`, `montparnasse-fr.txt`, `gare-montparnasse-en.txt`.

| väite | tulos | lainaus + sivu | huomio/korjausehdotus |
|---|---|---|---|
| tornin paikalla seisoi ennen rautatieasema | VAHVISTUU | "built between 1969 and 1973 on the site of the old Montparnasse station" (montparnasse-en) | |
| lokakuussa 1895 onnettomuus | VAHVISTUU | "the derailment on 22 October 1895 of the Granville–Paris Express" (gare-montparnasse-en) | Kuvateksti "22. lokakuuta 1895" täsmää. |
| juna tuli Granvillestä eikä pysähtynyt ajoissa | VAHVISTUU | "of the Granville–Paris Express, which overran the buffer stop" (gare-montparnasse-en) | |
| veturi seinän läpi kadulle, jäi nokka alaspäin | VAHVISTUU | "crashed through a 60-centimetre (2 ft) thick wall, shot across a terrace and smashed out of the station, plummeting onto the Place de Rennes 10 metres (33 ft) below, where it stood on its nose" (gare-montparnasse-en) | |
| onnettomuudesta kuuluisa valokuva | VAHVISTUU | "an event captured in widely known photographs" (gare-montparnasse-en) | |
| vanha asema purettiin 1960-luvulla | VAHVISTUU | "In 1969, the old station was demolished and the Tour Montparnasse built on its site." (gare-montparnasse-en) | Myös: "from June 1966 to the spring of 1969" (montparnasse-en). |
| uusi asema hieman etelämmäs | VAHVISTUU | "relocated in 1969 to a new station just south of the original location" (gare-montparnasse-en) | montparnasse-en: "a few hundred metres south of the old one". |
| torni 1969–1973; "neljä vuotta kestäneen työn jälkeen" | VAHVISTUU | "Constructed from 1969 to 1973" (montparnasse-en) | Sivu antaa myös 1968 (työ alkoi) ja 1970 (peruskivi). Teksti kestää. |
| noin 210 m | VAHVISTUU | "is a 210-metre (689 ft) office skyscraper" (montparnasse-en) | FR: "Sa hauteur de 209 m" ja toisaalla "210 mètres de haut". "Noin" kattaa. |
| 59 kerrosta | VAHVISTUU | "The building has 59 floors" (montparnasse-en) | |
| pariisilaiset eivät pitäneet tornista | VAHVISTUU | "have been often criticised by Parisians for being out of place in Paris's cityscape" (montparnasse-en) | |
| muutama vuosi valmistumisen jälkeen keskustan korkeutta alettiin rajoittaa | VAHVISTUU | "two years after its completion the construction of buildings over seven storeys tall in the city centre was banned in Paris" (montparnasse-en); "En 1975, trois ans après la fin de la construction" (montparnasse-fr) | EN 2 v, FR 3 v. "Muutama vuosi" kattaa molemmat. Visa: "korkeutta alettiin rajoittaa" sopii (seitsemän kerrosta). |
| usein toistettu sanonta: kaunein näköala, koska tornia ei näe | VAHVISTUU | "It is said as a joke among Parisians that the tower's observation deck enjoys a beautiful view of Paris because it is the only place from which the tower cannot be seen." (montparnasse-en) | Sivu: vitsi ("as a joke"), ei "usein toistettu". Teksti sanoo "kaupungin kaunein". Ehdotus: "Pariisilaisten vitsin mukaan". |
| Ranskan korkein pilvenpiirtäjä vuoteen 2011 | VAHVISTUU | "it was the tallest skyscraper in France until 2011" (montparnasse-en) | |
| koukku: Montparnassen asema oli olemassa 1873 | VAHVISTUU | "The station opened in 1840, was rebuilt in 1852" (gare-montparnasse-en) | Toinen asema 1848–1852. Asema oli olemassa 1873. |

---

## 5. Metro 1900

Sivut: `metro-en.txt`, `guimard-en.txt`.

| väite | tulos | lainaus + sivu | huomio/korjausehdotus |
|---|---|---|---|
| metro avattiin 19.7.1900 | VAHVISTUU | "The first line opened without ceremony on 19 July 1900, during the World's Fair (Exposition Universelle)." (metro-en) | |
| avattiin maailmannäyttelyn aikaan | VAHVISTUU | sama lainaus (metro-en) | |
| ensimmäinen linja idästä länteen, Porte de Vincennes–Porte Maillot | VAHVISTUU | "The first line, Porte Maillot–Porte de Vincennes, was inaugurated on 19 July 1900" ja "Line 1 and Line 4 were conceived as central east–west and north–south lines." (metro-en) | Linjan numeroa ei sanota ensimmäisen linjan kohdalla, mutta linja 1 on itä–länsi. |
| sisäänkäynneistä järjestettiin arkkitehtikilpailu | VAHVISTUU | "They organized a competition for station entrance edicules, or canopies, and balustrades, or railings. This attracted 21 applicants." (guimard-en) | Järjestäjä oli metroyhtiö (CFP). |
| työ annettiin Guimardille, joka ei osallistunut | VAHVISTUU | "Guimard did not apply." ja "He was given the commission on 12 January 1900" (guimard-en) | |
| valurautaiset vakio-osat | VAHVISTUU | "Both were made of cast iron frames" (guimard-en) | Standardointi: "Guimard was a determined advocate of architectural standardization, from mass-producing Métro station edicules and balustrades to (less successfully)" |
| osat sopivat yhteen kuin rakennussarja; sopiva sisäänkäynti mihin tahansa kadunkulmaan | EI LÖYDY | Lähin: "mass-producing Métro station edicules and balustrades" (guimard-en) | Standardointi ja sarjatuotanto löytyvät, mutta ei "rakennussarja" eikä "mihin tahansa kadunkulmaan". Sivulla on kaksi tyyppiä (A ja B) ja yksinkertainen versio ilman kattoa. Ehdotus: "Hän suunnitteli sarjavalmisteisia valurautaosia" ja poistaa "mihin tahansa kadunkulmaan" tai hakea lähde. |
| sisäänkäyntejä tehtiin yli 140 | VAHVISTUU | "in addition to 141 subway entrances for the Paris Métro" (guimard-en) | Sivu antaa kolme lukua: 141 (johdanto), "a total of 167 entrances were installed" (1900–1913) ja "88 of the original 177" (1978). "Yli 140" on tosi kaikilla. Ehdotus: "yli 140" pysyy, tai "noin 140–170". |
| tyyli meni pois muodista, monet sisäänkäynnit purettiin | VAHVISTUU | "in the 1910s Art Nouveau went out of fashion and by the 1960s most of his works had been demolished" (guimard-en); "Bastille métro pavilion entrance (demolished in 1962)" | Lauseessa "most of his works" tarkoittaa Guimardin töitä yleisesti. Sisäänkäyntien purku seuraa luvuista 167/177 → 88. |
| jäljellä noin 90 sisäänkäyntiä | VAHVISTUU | "Eighty-six of his entrances are still in existence." (metro-en); "of which 88 still survive" (guimard-en) | Lisäksi metro-en toisessa kohdassa "There are 83 of them". Haarukka 83–88. Ehdotus: "noin 90" kestää, tarkempi "yli 80". |
| valtaosa suojeltiin 1978 historiallisina monumentteina | RISTIRIITA | "In 1978, all of Guimard's surviving Métro entrances (88 of the original 177 put in place) were declared of historic value." (guimard-en) | Sivu: kaikki säilyneet, ei valtaosa. Lievä ero (valtaosa on aliarvio). Ehdotus: "kaikki säilyneet suojeltiin vuonna 1978". Vuosirivi "valtaosa suojeltiin" → "säilyneet suojeltiin". |
| koukku: Rue de Rivoli oli täynnä hevosvaunuja (1873) | EI LÖYDY | Ei vastaavaa; metro-en mainitsee vain omnibus-linjat ennen 1845 ("the urban transport network consisted primarily of a large number of omnibus lines") | Fiktiivinen isoisän havainto, ei tarkistettava väite. |

---

## Yhteenveto

Väitteitä yhteensä 73: Pompidou 16, Vosges 13, Invalidit 17, Montparnasse 15, Metro 12.

VAHVISTUU 61, RISTIRIITA 2, EI LÖYDY 10.

## RISTIRIIDAT

1. Invalidit: sarkofagi "punaisesta kvartsiitista". napoleon-tomb-en ja invalides-en sanovat "purple" (violetti), invalides-en toisessa kohdassa ja invalides-fr "red/rouge". Ehdotus: "karjalaisesta kvartsiitista" tai "punaviolettia".
2. Metro: "valtaosa suojeltiin 1978". Sivu: "all of Guimard's surviving Métro entrances" (88/177). Ehdotus: "kaikki säilyneet suojeltiin 1978". Lievä.

## EI LÖYDY

1. Pompidou: kilpailu 1970–1971, vuosi 1970 (löytyy vain 1971).
2. Pompidou: Piano italialainen, Rogers britti.
3. Pompidou: rakennustyöt alkoivat 1972 (vuosirivi). Tietolaatikko "1971–1977" viittaa 1971:een.
4. Pompidou: rakennus vei vain puolet tontista, toinen puoli aukioksi.
5. Pompidou: koukku "kadut kapeita ja vanhoja" (fiktio).
6. Vosges: aukio "hovin juhlien ja kävelyn paikaksi" (kävely/kohtaaminen löytyy, juhlat ei).
7. Invalidit: kivi louhittiin "Äänisjärven rannalta" (Karjala löytyy, Äänisjärvi ei suoraan).
8. Invalidit: koukku "Seinen vasen ranta".
9. Metro: osat sopivat yhteen kuin rakennussarja / mihin tahansa kadunkulmaan.
10. Metro: koukku "Rue de Rivoli oli täynnä hevosvaunuja" (fiktio).

Tärkeimmät korjattavat ennen dataa: Pompidoun vuosirivi 1972, "puolet tontista", kansalaisuudet, Äänisjärvi, sarkofagin väri, Guimardin "mihin tahansa kadunkulmaan" ja 1978-suojelun sanamuoto.

## Erä 4: väitteiden tarkistus Wikipedia-sivuja vasten (SK 25.11.2026)

Tarkistettu tiedosto: `era4.md` (8 nostoa). Lähteet: raa'at Wikipedia-sivut `c/` (muunnettu tekstiksi kansioon `c-txt/`) sekä `../a/notre_en.txt` (Notre-Dame). Ei verkkoa. Lainaukset ovat sanatarkkoja otteita sivutekstistä (lainausmerkit: takakenot), sivun tiedostonimi suluissa ilman päätettä (esim. carmen_en = `c-txt/carmen_en.txt`; notre_en = `a/notre_en.txt`).

Tulosluokat: VAHVISTUU / RISTIRIITA (sivu ja teksti eroavat tai sivut keskenään) / EI LÖYDY (sivuilla ei sanatarkkaa tukea) / EI SIVUA (lähdesivua ei kansiossa).

Rajaus: tarkistettu kaikki taulukkorivit ja jaksotekstien konkreettiset faktat (luvut, vuodet, nimet, mitat). Vuosirivit tarkistettu samoilla riveillä kuin vastaava väite. Kuvatekstejä ei tarkistettu (ei tekstilähdettä), paitsi Salle Favartin "rakennettu 1840" (B15). Isoisän koukkujen fiktiivistä sisältöä ei tarkistettu. Visojen oikeat vastaukset ovat samat kuin vastaavat jaksoväitteet.

## Yhteenveto

| Nosto | Väitteitä | VAHVISTUU | RISTIRIITA | EI LÖYDY | EI SIVUA |
|---|---:|---:|---:|---:|---:|
| 1 Bizet 1875 | 15 | 14 | 1 | 0 | 0 |
| 2 Kirahvi 1827 | 14 | 10 | 2 | 2 | 0 |
| 3 Bukinistit 1859 | 16 | 10 | 3 | 3 | 0 |
| 4 Patonki 1994 | 10 | 8 | 0 | 2 | 0 |
| 5 Monet 1874 | 12 | 10 | 1 | 1 | 0 |
| 6 Piiritys 1870 | 15 | 13 | 1 | 1 | 0 |
| 7 Notre-Dame 2019 | 15 | 10 | 0 | 5 | 0 |
| 8 Piaf ja Django | 11 | 0 | 0 | 0 | 11 |
| **Yhteensä** | **108** | **75** | **8** | **14** | **11** |

## 1. Bizet 1875 (carmen_en, salle_favart_en)

| väite | tulos | lainaus + sivu | huomio/korjausehdotus |
|---|---|---|---|
| B1. Bizet aloitti Carmenin vuonna 1873 Opéra-Comiquelle | VAHVISTUU | `With rehearsals due to begin in October 1873, Bizet began composing in or around January of that year` (carmen_en); `Bizet was delighted with the Opéra-Comique commission` (carmen_en) | Sama sivu toteaa myös `There is no clear indication of when work began on Carmen.` (sävellystyön alkamisaika epävarma). Vuosirivi "1873 · säveltäminen alkoi" kestää, mutta varovampi: "työ alkoi noin 1873". |
| B2. Johtaja Adolphe de Leuven vastusti "näin uskaliasta tarinaa"; talo oli perheteatteri | VAHVISTUU | `De Leuven had vociferously opposed the entire notion of presenting so risqué a story in what he considered a family theatre` (carmen_en) | Sivun mukaan de Leuven oli toinen kahdesta yhteisjohtajasta (`the joint directors of the theatre, Camille du Locle and Adolphe de Leuven`). "Sen johtaja" -> "yksi teatterin kahdesta johtajasta". "Perheteatteri" on de Leuvenin oma käsitys (`what he considered`), ei sivun toteama tosiasia. |
| B3. Lupaukset pehmennyksestä eivät riittäneet; hän erosi seuraavana vuonna (1874) | VAHVISTUU | `De Leuven reluctantly agreed, but his continuing hostility towards the project led to his resignation from the theatre early in 1874.` (carmen_en) | Sivun mukaan hän suostui vastahakoisesti pehmennyslupausten jälkeen, mutta vihamielisyys jatkui. Teksti on pääosin linjassa; tarkempi: "lupaukset eivät poistaneet vastustusta". |
| B4. Marie Roze kieltäytyi nimiroolista | VAHVISTUU | `She refused the part when she learned that she would be required to die on stage.` (carmen_en) | Lähde antaa myös syyn (rooliin kuului kuolla lavalla); jaksoon voi lisätä, jos tila sallii. |
| B5. Rooli meni Célestine Galli-Mariélle | VAHVISTUU | `The role was then offered to Célestine Galli-Marié, who agreed to terms with du Locle after several months' negotiation.` (carmen_en) | |
| B6. Ensi-ilta 3. maaliskuuta 1875 | VAHVISTUU | `the first night was fixed for 3 March 1875` (carmen_en) | |
| B7. Salissa istui useita aikakauden säveltäjiä | VAHVISTUU | `attended by many of Paris's leading musical figures, including Massenet, Offenbach, Delibes and Gounod` (carmen_en) | |
| B8. Alku meni hyvin, yleisö kylmeni näytös näytökseltä | VAHVISTUU | `the first act was evidently well received`; `after the toreador's song there was, Halévy noted, "coldness"`; `The final act was "glacial from first to last"` (carmen_en) | Rakenne vastaa Halévyn kirjettä (näytökset 1, 2, 3, 4). Visan oikea vastaus pitää. |
| B9. Yksi kriitikko moitti pääosan eleitä paheellisiksi | RISTIRIITA | `Galli-Marié's interpretation of the role was described by one critic as "the very incarnation of vice".` (carmen_en) | Sivu puhuu tulkinnasta (`interpretation`), ei eleistä; sanaa "gesture" ei esiinny sivulla. Korjaus: "yksi kriitikko kutsui pääosan tulkintaa paheen ruumiillistumaksi". |
| B10. Bizet kuoli 3. kesäkuuta 1875, 36-vuotiaana | VAHVISTUU | `Early on 3 June, the day after the opera's 33rd performance, Bizet died suddenly of heart disease, at the age of 36.` (carmen_en) | |
| B11. Maine alkoi nousta muualla, ensin Wienissä | VAHVISTUU | `The Viennese triumph began the opera's rapid ascent towards worldwide fame.` (carmen_en); Wienin ensiesitys `23 October 1875` (carmen_en) | Wien on sivun ensimmäinen ulkomainen tuotanto (seuraavana Bryssel helmikuussa 1876). |
| B12. Pariisiin ooppera palasi vasta kahdeksan vuotta ensi-illan jälkeen (1883) | VAHVISTUU | `was not revived in Paris until 1883` (carmen_en); `In April 1883 Carvalho finally revived Carmen at the Opéra-Comique` (carmen_en) | 1883 - 1875 = 8 oikein. |
| B13. Ensi-illan sali paloi myöhemmin (1887) | VAHVISTUU | `The second Salle Favart, built to the designs of Théodore Charpentier [fr], opened on 16 May 1840. It was destroyed by fire on 25 May 1887.` (salle_favart_en) | Sivut eivät sano suoraan, että ensi-ilta oli toisessa Salle Favartissa; johtuu vuosista 1840-1887 ja ensi-illasta 1875. |
| B14. Paikalla on nyt kolmas samanniminen teatteri | VAHVISTUU | `The Salle Favart is the third theatre with this name on this site.` (salle_favart_en) | |
| B15. Kuvateksti: Opéra-Comiquen toinen Salle Favart, rakennettu 1840 | VAHVISTUU | `opened on 16 May 1840` (salle_favart_en) | Sivu kertoo avaamisvuoden 1840; "rakennettu" -> "avattu 1840" on tarkempi. Place Boïeldieu vahvistuu: `Place Boïeldieu` (salle_favart_en). |

## 2. Kirahvi 1827 (zarafa_en, zarafa_fr)

| väite | tulos | lainaus + sivu | huomio/korjausehdotus |
|---|---|---|---|
| K1. Egyptin varakuningas lähetti kirahvin lahjaksi Kaarle X:lle | VAHVISTUU | `A gift from Muhammad Ali of Egypt to King Charles X of France` (zarafa_en); `Mehmet Ali Pasha` kutsutaan `Ottoman Viceroy of Egypt` (zarafa_en) | |
| K2. Kirahvi saapui laivalla Marseilleen lokakuussa 1826 | RISTIRIITA | EN: `After a voyage of 32 days, she arrived in Marseille on 31 October 1826.` (zarafa_en); FR: `elle arriva à Marseille le 14 novembre 1826` (zarafa_fr) | Sivut ovat keskenään ristiriidassa: EN 31.10.1826, FR 14.11.1826. Teksti seuraa EN-sivua. Jos halutaan varma muotoilu: "syksyllä 1826". Lähde avattava (Geoffroy Saint-Hilairen 1827 artikkeli). |
| K3. Laivan kanteen oli sahattu reikä, josta kaula mahtui ulos | VAHVISTUU | `a hole was cut through the deck above the cargo hold through which she could poke her neck.` (zarafa_en) | |
| K4. Merimatkaa Espanjan ympäri pidettiin liian vaarallisena, joten kirahvi kävelee Pariisiin | VAHVISTUU | `Fearing the dangers of transporting her by boat to Paris around the Iberian Peninsula and up the Atlantic coast of France to the Seine, it was decided that she should walk the 900 km to Paris.` (zarafa_en) | Sivu sanoo `Iberian Peninsula`, ei Espanja. Tarkempi: "Iberian niemimaan ympäri". |
| K5. Se talvehti Marseillessa | VAHVISTUU | `She over-wintered in Marseille` (zarafa_en) | |
| K6. Matkaan lähdettiin toukokuussa 1827 | VAHVISTUU | `She set out on 20 May 1827` (zarafa_en); `fut conduite à Paris à pied à partir du 20 mai 1827` (zarafa_fr) | |
| K7. Kirahvilla oli yllään vahattu sadetakki, johon oli kirjailtu vaakunat | EI LÖYDY | Lähin: `He ordered a two-part yellow coat to keep her warm, and shoes for her feet.` (zarafa_en) | Sivuilla ei mainita vahattua sadetakkia eikä vaakunoita (haettu: rain, wax, arms, pluie, cire, armoiries). EN: kaksiosainen keltainen takki lämmikkeeksi ja kengät. Korjausehdotus: "Kirahville teetettiin kaksiosainen takki lämmikkeeksi" tai poista kunnes lähde löytyy. |
| K8. Luonnontieteilijä Geoffroy Saint-Hilaire käveli mukana | VAHVISTUU | `She was accompanied by her cows and Saint-Hilaire, then aged 55, who walked with her.` (zarafa_en) | FR: hän oli Jardin des Plantesin johtaja. |
| K9. Lyonissa vastassa oli noin 30 000 ihmistä | VAHVISTUU | `She arrived in Lyon on 6 June, where she was greeted by an enthusiastic crowd of 30,000.` (zarafa_en) | FR-sivu ei mainitse lukua. |
| K10. Matka kesti 41 päivää | VAHVISTUU | `The trip to Paris took 41 days.` (zarafa_en) | FR: `880 km en six semaines` (EN: 900 km). |
| K11. Kirahvi saapui Pariisin Jardin des Plantesiin 30. kesäkuuta | VAHVISTUU | `Arrivée le 30 juin 1827` (zarafa_fr) | EN ei anna päivää (20.5. + 41 pv = 30.6., täsmää). EN: kuninkaan luona Saint-Cloudissa 9.7.1827 (poistettu tekstistä). |
| K12. Kesän aikana kirahvia kävi katsomassa noin 600 000 ihmistä | RISTIRIITA | FR: `(au cours de l'été 1827, elle attira 600 000 curieux)` (zarafa_fr); EN: `Over 100,000 people came to see her` (zarafa_en) | Sivut ovat keskenään ristiriidassa (FR 600 000, EN yli 100 000). Teksti seuraa FR:ää. Varovampi: "satoja tuhansia" tai "yli 100 000", tai avaa alkuperäinen lähde. |
| K13. Eläin kuoli siellä lähes kahdeksantoista vuotta myöhemmin (tammikuu 1845) | VAHVISTUU | `who lived in the Jardin des Plantes in Paris for 18 years` (zarafa_en); `Après sa mort le 12 janvier 1845` (zarafa_fr) | 30.6.1827 - 12.1.1845 = 17 v 6,5 kk, "lähes 18" oikein. |
| K14. Jardin des Plantesissa on yhä eläintarha | EI LÖYDY | – (FR-sivulla vain infolaatikko `Ménagerie du Jardin des plantes` ja 2012 näyttely) | Sivut eivät sano nykytilaa. Lähde: Ménagerie du Jardin des plantes -sivu. |

## 3. Bukinistit 1859 (bouq_en, bouq_fr, pontneuf_en)

| väite | tulos | lainaus + sivu | huomio/korjausehdotus |
|---|---|---|---|
| U1. Kulkukauppiaat myivät kirjoja Pariisin kaduilla jo 1500-luvulta | VAHVISTUU | `La tradition des bouquinistes parisiens débute aux alentours du XVIe siècle avec des petits marchands colporteurs.` (bouq_fr) | Sivun muotoilu on "noin 1500-luvulta" (`aux alentours`). |
| U2. Pont Neuf valmistui 1606 (vuosirivi) | VAHVISTUU | `The bridge was opened to traffic in 1604 and completed in July 1606.` (pontneuf_en) | Samalla sivulla: `It was inaugurated by Henry IV in 1607.` ja infolaatikon loppuvuosi 1607. "Valmistui 1606" kestää, mutta sivu antaa vuoden 1607 vihkiäisille. |
| U3. Pont Neufin valmistuttua he asettuivat sillalle | VAHVISTUU | `Itinerant booksellers had sold books along the Pont Neuf by the early 17th century` (bouq_en) | Aikajärjestys (sillan valmistuttua) seuraa vuosista 1606 ja "1600-luvun alku"; sivu ei sido sitä suoraan valmistumiseen. |
| U4. Bukinisteiksi kutsutaan, sillä ranskan sana bouquin tarkoittaa kirjaa | VAHVISTUU | `Le terme « bouquiniste » apparaît dans le Dictionnaire de l'Académie française dans l'édition de 1762` (bouq_fr); `attesté sous la forme « bouquin » vers la fin du XVIe siècle` (bouq_fr) | FR: bouquin = `vieux livre dont on fait peu de cas` (vanha, vähäarvoinen kirja); EN: `boekijn ("little book")`. Tarkempi: "bouquin tarkoittaa vanhaa kirjaa". |
| U5. 1600-luvun puolivälissä annettiin määräys, joka kielsi kirjojen myynnin sillalla (vuosirivi 1649) | RISTIRIITA | FR: `un règlement de 1649 interdit les boutiques portatives et l’étalage de livres sur le pont Neuf` (bouq_fr); EN: `by 1756 the Council of State forbade the selling of books on the Pont Neuf` (bouq_en) | Sivut ovat keskenään ristiriidassa: FR 1649, EN 1756. Teksti ja vuosirivi seuraavat FR:ää. Jos vuosirivi pidetään, merkitse "lähde avattava" tai käytä muotoa "1600-luvulla annettiin määräys". |
| U6. Ennen vallankumousta myyjiä oli jo noin 300 | EI LÖYDY | – (FR: `Pendant la Révolution, de 1789 à 1795 ... les bouquinistes prospèrent`, ei lukua; luku 300 esiintyy vain kirjamäärässä `300 000 livres`) | Poista luku tai hae lähde. Sivujen luvut: 1892 156 myyjää, 1900 200, 1945 275, 1991 240 (bouq_fr). |
| U7. Sana bouquiniste kirjattiin sanakirjaan | VAHVISTUU | `The term "bouquiniste" appears in the dictionary of the Académie française in 1762.` (bouq_en); sama FR: `édition de 1762` (bouq_fr) | Jaksotekstissä ei vuotta; ks. U8. |
| U8. Vuosirivi "sana sanakirjaan 1752" (taulukko, vuosirivi jätetty pois) | RISTIRIITA | `appears in the dictionary of the Académie française in 1762` (bouq_en); `dans l'édition de 1762` (bouq_fr) | Molemmat sivut: 1762, ei 1752. Korjaa taulukon "1752" -> "1762" (tai pidä rivi poissa). |
| U9. Erityismääräys 1859: myyjät saivat jäädä rannoille | VAHVISTUU | `En 1859, des concessions sont mises en place par la ville de Paris et les bouquinistes peuvent s'établir à des points fixes.` (bouq_fr); EN: `In 1859, concessions were implemented by the city of Paris` (bouq_en) | Sivut puhuvat toimiluvista (concessions) kiinteille paikoille, eivät "erityismääräyksestä". Tarkempi: "vuonna 1859 kaupunki myönsi bukinisteille toimiluvat kiinteille paikoille". |
| U10. Määräys annettiin 10. lokakuuta 1859 | EI LÖYDY | – (sivuilla vain `En 1859`/`In 1859`; ei päivämäärää; haettu: 10 octobre, octobre) | Päivämäärä ei ole näissä sivuissa; käytä "vuonna 1859" tai hae kaupungin asetus. |
| U11. Laatikot piti silti kantaa pois joka ilta | VAHVISTUU | `Les ouvertures se font du lever au coucher du soleil.` (bouq_fr); `Jusque-là, les livres étaient proposés dans de petites caisses en bois, facilement manipulables.` (bouq_fr) | Epäsuora tuki (1891 muutos: yöksi saa jättää). Sivu ei sano sanatarkasti "kantaa pois joka ilta"; looginen johtopäätös. |
| U12. Laatikot sai jättää kaiteeseen vasta yli kolmekymmentä vuotta myöhemmin (1891) | VAHVISTUU | `In 1891, their requests to leave the boxes at night was approved.` (bouq_en); `arrêté municipal autorise les bouquinistes à laisser leurs marchandises la nuit sur le lieu de vente` (bouq_fr) | 1891 - 1859 = 32. Oikein. |
| U13. Laatikoille tuli vuoden 1900 tienoilla nykyinen tummanvihreä väri | EI LÖYDY | – (lähin: `1900 : 200 bouquinistes durant l'Exposition universelle.` (bouq_fr), ei väristä) | Värin ajankohtaa ei ole sivuilla. Poista "vuoden 1900 tienoilla" tai hae lähde. |
| U14. Väri on sama kuin junanvaunuissa | RISTIRIITA | `d'une couleur réglementée appelée « vert wagon » en référence à la signalétique du premier métropolitain` (bouq_fr) | Sivu viittaa "vaunun vihreään" ja ensimmäisen metron kylttien väriin, ei suoraan junanvaunuihin. Korjaus: "ns. vaunun vihreä (vert wagon), sama kuin Pariisin metron vanhoissa kyltteissä". |
| U15. Nyt yli 200 bukinistia myy kirjoja kolmen kilometrin matkalla | VAHVISTUU | `Plus de 200 bouquinistes gèrent près de 900 boîtes sur 3 km de quais de Seine` (bouq_fr) | EN-sivu antaa `the 240 bouquinistes` ja `more than three kilometers`; "yli 200" ja "kolme km" kestävät. |
| U16. Vuonna 2019 perinne lisättiin Ranskan aineettoman kulttuuriperinnön luetteloon | VAHVISTUU | `sont inscrits à l'inventaire du patrimoine culturel immatériel en France depuis 2019` (bouq_fr) | EN-sivu sanoo löyhästi `declared a UNESCO World Heritage site` (virheellinen); FR on oikea: Ranskan kansallinen luettelo 6.2.2019, UNESCO-ehdokkuus vasta mahdollinen. |

## 4. Patonki 1994 (baguette_en, baguette_fr, gpbag_fr)

| väite | tulos | lainaus + sivu | huomio/korjausehdotus |
|---|---|---|---|
| P1. Patonki on Pariisin kuuluisin leipä | EI LÖYDY | Lähin: `la baguette est un des symboles typiques de la France et, plus particulièrement, de Paris` (baguette_fr) | Superlatiivia ei ole. Korjaus: "Patonki on yksi Ranskan ja erityisesti Pariisin tunnetuimmista symboleista". |
| P2. Vuonna 1993 annettu asetus koskee perinteistä patonkia | VAHVISTUU | `Selon le décret 93-1074 du 13 septembre 1993` (baguette_fr); `In 1993, the French Parliament passed Le Décret Pain (The Bread Decree).` (baguette_en) | Asetus koskee "pain de tradition française" muodosta riippumatta (FR: `quelle que soit leur forme`). |
| P3. Saa olla vain vehnäjauhoa, vettä, suolaa sekä hiivaa tai juurta | VAHVISTUU | `ne peuvent être fabriquée qu'avec les ingrédients suivants : farine de blé, eau, levure et/ou levain, sel. Trois adjuvants sont autorisés` (baguette_fr) | "Käytännössä vain" osuu: sallittu pieniä määriä härkäpapu-, soija- ja mallasjauhoa (2 %, 0,5 %, 0,3 %). |
| P4. Taikinaa ei saa missään vaiheessa pakastaa | EI LÖYDY | Lähin: `banning pre-made dough from being used for traditional French baguettes` (baguette_en) | Pakastuskieltoa ei mainita (haettu: congel, surgel, frozen, freez). Lähde avattava (asetus 93-1074 itse). |
| P5. Kaupunki on järjestänyt jo yli kolmenkymmenen vuoden ajan kilpailun (vuodesta 1994) | VAHVISTUU | `est une compétition organisée chaque année depuis 1994 par la ville de Paris` (gpbag_fr); `Since 1994, the city of Paris awards the Grand prix de la baguette de tradition française de la ville de Paris` (baguette_en) | 2026 - 1994 = 32. |
| P6. Leivät arvostellaan sokkona | VAHVISTUU | `Les baguettes sont numérotées pour garantir l'anonymat` (gpbag_fr) | |
| P7. Raadissa on ammattilaisia, toimittajia ja arvottuja tavallisia pariisilaisia | VAHVISTUU | `Le jury est composé de professionnels, de journalistes spécialisés et de six parisiens tirés au sort` (gpbag_fr) | Tarkempi: kuusi arvottua pariisilaista. |
| P8. Voittaja saa 4 000 euron palkinnon | VAHVISTUU | `Le premier d'entre eux reçoit une médaille, un prix de 4 000 euros` (gpbag_fr); `The winner receives €4000` (baguette_en) | Palkinto voi muuttua (kuten Huom-rivi jo sanoo). |
| P9. Voittaja toimittaa presidentinpalatsille leipiä seuraavan vuoden ajan | VAHVISTUU | `devient pendant un an fournisseur de l'Élysée` (gpbag_fr) | Sama sivu varoittaa: `Le système d'attribution des marchés pour l'Élysée ... a été transformé en 2013` ja 2013 voittaja `est, depuis, le seul fournisseur` (gpbag_fr). Sivu on itsessään ristiriitainen nykyisestä käytännöstä; jos halutaan varma: "voittaja saa toimittaa presidentinpalatsille leipiä vuoden ajan (perinne)" ja avaa uusin lähde. |
| P10. Vuonna 2022 UNESCO otti patongin leipomotaidon ja -kulttuurin luetteloonsa | VAHVISTUU | `In 2022, the artisanal know-how and culture of baguette bread was inscribed to the UNESCO Intangible Cultural Heritage Lists.` (baguette_en); FR: `depuis le 30 novembre 2022` (baguette_fr) | |

## 5. Monet 1874 (impression_en, impressionism_en)

| väite | tulos | lainaus + sivu | huomio/korjausehdotus |
|---|---|---|---|
| M1. Salon ei huolinut nuorten maalareiden töitä | RISTIRIITA | `the Salon jury routinely rejected about half of the works submitted by Monet and his friends` (impressionism_en) | Sivun mukaan puolet hylättiin, ei kaikkia. Korjaus: "Salon hylkäsi usein noin puolet nuorten maalareiden töistä". |
| M2. Ilman Salonia maalari jäi näkymättömäksi | EI LÖYDY | Lähin: `artists whose work was displayed in the show won prizes, garnered commissions, and enhanced their prestige` (impressionism_en) | Tulkinta, ei sivun väite. Korjaus: "Salonissa esillä olo toi palkintoja, tilauksia ja mainetta". |
| M3. Joulukuussa 1873 Monet, Renoir ja muut perustivat oman yhdistyksen esittääkseen työnsä itse | VAHVISTUU | `In December 1873, Monet, Renoir, Pissarro, Sisley, Cézanne, Berthe Morisot, Edgar Degas and several other artists founded the Société anonyme` (impressionism_en) | |
| M4. Ensimmäinen näyttely huhtikuussa 1874 | VAHVISTUU | `held in April 1874 at the studio of the photographer Nadar` (impressionism_en); `in Paris in April, 1874` (impression_en) | |
| M5. Näyttely pidettiin valokuvaaja Nadarin ateljeessa | VAHVISTUU | `at the studio of the photographer Nadar` (impressionism_en) | |
| M6. Mukana oli kolmekymmentä taiteilijaa | VAHVISTUU | `In total, thirty artists participated in their first exhibition` (impressionism_en); `Among thirty participants` (impression_en) | |
| M7. Kriitikko Louis Leroy ivasi Monet'n maalausta Impression, soleil levant | VAHVISTUU | `Louis Leroy wrote a scathing review in the newspaper Le Charivari in which, making wordplay with the title of Claude Monet's Impression, Sunrise` (impressionism_en) | |
| M8. Juttu otsikoitiin "Impressionistien näyttely" | VAHVISTUU | `Derisively titling his article "The Exhibition of the Impressionists"` (impressionism_en) | Impression-sivulla variantti `The Impressionist Exhibition`; kumpikin kestää suomennoksena. |
| M9. Pilkkanimi jäi ryhmän nimeksi | VAHVISTUU | `The term Impressionist quickly gained favour with the public. It was also accepted by the artists themselves` (impressionism_en) | |
| M10. Maalaus esittää auringonnousua Le Havren satamassa | VAHVISTUU | `Impression, Sunrise depicts the port of Le Havre at sunrise` (impression_en) | Maalauksen vuosi: 1872 (kuvateksti oikein); sivu antaa maalauspäiväksi 13.11.1872. |
| M11. Maalaus kuuluu Pariisin Musée Marmottan Monet'n kokoelmiin | VAHVISTUU | `Location Musée Marmottan Monet, Paris` (impression_en); `It is usually displayed at the Musée Marmottan Monet.` (impression_en) | |
| M12. Ryhmän viimeinen yhteinen näyttely pidettiin vuonna 1886 | VAHVISTUU | `They exhibited together regardless of shifting membership eight times between 1874 and 1886.` (impressionism_en) | Sama sivu: `the 8th Impressionist exhibition in 1886`. |

## 6. Piiritys 1870 (siege_en, pigeonpost_en, dagron_en)

| väite | tulos | lainaus + sivu | huomio/korjausehdotus |
|---|---|---|---|
| S1. Preussilaiset sulkivat Pariisin syyskuussa 1870 | VAHVISTUU | `By 19 September the encirclement was complete, and the siege officially began.` (siege_en) | |
| S2. Lennätinlangat katkaistiin | VAHVISTUU | `the last overhead telegraph wires were cut on the morning of 19 September` (pigeonpost_en) | |
| S3. Seinen pohjassa kulkenut salakaapeli katkaistiin | VAHVISTUU | `A specially laid telegraph cable on the bed of the Seine had been discovered and cut by the Prussians on 27 September` (siege_en) | |
| S4. Lähes ainoa reitti kaupunkiin päin oli kirjekyyhky | VAHVISTUU | `This was the only means by which communications from the rest of France could reach the besieged city.` (siege_en) | "Lähes" on varovaisuutta; sivu sanoo "ainoa". Voi pitää. |
| S5. Kyyhkyt vietiin ulos ilmapalloilla | VAHVISTUU | `During the course of the siege, pigeons were regularly taken out of Paris by balloon.` (pigeonpost_en) | |
| S6. Dagron oli valokuvaaja ja oli patentoinut mikrovalokuvauksen (1859) | VAHVISTUU | `On 21 June 1859, Dagron was granted the first microfilm patent in history.` (dagron_en) | "Valokuvaaja" sopii (`established a photographic portrait studio in Paris`). |
| S7. Dagron antoi mahdollisuuden viestien kuljettamiseen | VAHVISTUU | `Dagron proposed to the authorities to use his microfilming process to carry the messages by carrier pigeons across German lines.` (dagron_en) | |
| S8. Sopimus hänen kanssaan allekirjoitettiin marraskuun alussa | VAHVISTUU | `a contract was signed on 11 November` (dagron_en) | Päivä on 11.11.; "marraskuun alussa" on löyhä. Tarkempi: "11. marraskuuta". |
| S9. Dagron pienensi viestit mikrofilmeiksi | VAHVISTUU | `Dagron finally achieved a photographic reduction of more than 40 diameters.` (dagron_en) | |
| S10. Yksi filmi painoi noin viisi sadasosagrammaa | VAHVISTUU | `The microfilms so produced weighed approximately 0.05 grams each` (dagron_en) | 0,05 g = 5 sadasosagrammaa, oikein. |
| S11. Yksi kyyhky jaksoi kantaa niitä jopa kahdeksantoista | RISTIRIITA | `a pigeon was able to carry up to 20 at a time` (dagron_en); `one tube sent during January contained 21 microfilms` (pigeonpost_en) | Sivun luku on 20 (ja yhdessä putkessa 21); 18 vastaa vain esimerkkiputkea (16 + 2). Korjaus: "jopa kaksikymmentä". Visa ei riipu luvusta. |
| S12. Perillä filmi asetettiin kahden lasilevyn väliin, heijastettiin taikalyhdyllä seinälle ja viestit kirjoitettiin puhtaaksi | VAHVISTUU | `placed between two thin sheets of glass. The photographs are said to have been projected by magic lantern on to a screen where the enlargement could be easily read and written down` (pigeonpost_en); dagron_en: `projected by magic lantern on the wall` | Sivu hedgaa (`are said to have been`) ja mainitsee varsinaisesti `screen`; dagron_en sanoo `wall`. |
| S13. Piiritys päättyi tammikuussa 1871 | VAHVISTUU | `The Siege of Paris took place from 19 September 1870 to 28 January 1871` (siege_en) | |
| S14. Hôtel de Ville näkyy yhä Seinen yli | EI LÖYDY | – (haettu: Hôtel de Ville; ei osumaa siege_en, dagron_en, pigeonpost_en) | Nykytila-lause ei kuulu näihin sivuihin; lähde: Hôtel de Ville de Paris -sivu. |
| S15. Piirityksen lopetus "pari vuotta aiemmin" isoisän vuoteen 1873 | VAHVISTUU | `to 28 January 1871` (siege_en) | 1871 -> 1873 = 2 vuotta, laskennallinen. |

## 7. Notre-Dame 2019 (notre_en)

| väite | tulos | lainaus + sivu | huomio/korjausehdotus |
|---|---|---|---|
| N1. Ullakko syttyi 15. huhtikuuta 2019 | VAHVISTUU | `On 15 April 2019 the cathedral caught fire`; `The fire broke out in the attic of the cathedral at 18:18, investigators concluded.` (notre_en) | |
| N2. Keskitorni romahti noin kello 19.50 | VAHVISTUU | `The cathedral's flèche collapsed at 19:50, bringing down 750 tonnes of stone and lead.` (notre_en) | Sivun termi on `flèche` (tornihuippu, ylätorni, ei "keskitorni"). Tarkempi: "tornihuippu" tai "keskitornin huippu". |
| N3. Paloi tammirungoista tehty kattotuolisto | VAHVISTUU | `destroying the flèche and the "forest" of oak roof beams supporting the lead roof` (notre_en) | |
| N4. Kattotuolisto oli pääosin 1200-luvulta | EI LÖYDY | – (sivu: alkuperäinen flèche `constructed in the 13th century`, poistettu 1786; kattotuolin ikää ei mainita) | Poista "pääosin 1200-luvulta" tai hae lähde (kattotuolin ajoitus). |
| N5. Kukon sisään oli suljettu pyhäinjäännöksiä, mm. pala orjantappurakruunua | VAHVISTUU | `The cockerel weathervane at the top of the flèche contained three relics: a tiny piece from the Crown of Thorns in the cathedral treasury, and relics of Saint Denis and Saint Genevieve` (notre_en) | |
| N6. Ensin kukkoa luultiin tuhoutuneeksi | EI LÖYDY | – (haettu: believed, thought, destroyed) | Sivu ei mainita alkuperäistä uskomusta tuhoutumisesta. |
| N7. Kukko löytyi seuraavana päivänä | EI LÖYDY | Lähin: `The cockerel was recovered in the rubble shortly after the fire` (notre_en) | Sivu: "pian palon jälkeen", ei "seuraavana päivänä". Korjaus: "pian palon jälkeen". |
| N8. Kukko löytyi raunioista lommoilla | VAHVISTUU | `It was found lightly damaged in the rubble after the 2019 fire.` (notre_en) | `lightly damaged` = lievästi vaurioitunut; "lommoilla" on vapaa tulkinta. Tarkempi: "lievästi vaurioituneena". |
| N9. Kuusitoista patsasta | EI LÖYDY | Lähin: `the flèche was surrounded by copper statues of the Twelve Apostles ... In front of each group is a symbol representing one of the four evangelists` (notre_en) | Lukua 16 ei mainita; 12 apostolia + 4 evankelistasymbolia = 16 on johdettu. Korjaus: "toistakymmentä kuparipatsasta" tai perustele laskulla. |
| N10. Patsaat oli nostettu katolta korjattavaksi vain päiviä ennen paloa | VAHVISTUU | `Just days prior to the fire, the statues were removed for restoration.` (notre_en) | |
| N11. Ensimmäinen messu palon jälkeen pidettiin kesäkuussa 2019 kypärät päässä | EI LÖYDY | – (lähin: `The first cathedral choir performance since the fire took place in December 2020`; haettu: June 2019, helmet, hard hat) | Poista tai hae lähde. Sivun mukaan ensimmäinen kuorokonsertti 12/2020 (ei sama väite). |
| N12. Joulukuussa 2023 tornin huipulle asennettiin uusi kullattu kukko | VAHVISTUU | `The new flèche was put in place on 16 December 2023, and a new gilded cockerel sculpture ... was also installed` (notre_en) | |
| N13. Sisään pantiin samat pyhäinjäännökset | VAHVISTUU | `containing the same relics as old flèche` (notre_en) | |
| N14. Lähes 2 000 jälleenrakentajan nimeä | VAHVISTUU | `as well as the names of two thousand people who had participated in the reconstruction` (notre_en) | Sivu sanoo "kaksituhatta", ei "lähes". Tarkempi: "noin 2 000". |
| N15. Vuotta myöhemmin katedraali avattiin uudelleen (joulukuu 2024) | VAHVISTUU | `The cathedral reopened on 7 December 2024` (notre_en) | |

## 8. Piaf ja Django (EI SIVUA: Piafia tai Djangoa koskevaa sivua ei ole kansioissa c/, c-txt/, a/, b-txt/)

Haku: ei osumia sanoille Piaf, Reinhardt, Leplée missään tekstitiedostossa.

| väite | tulos | lainaus + sivu | huomio/korjausehdotus |
|---|---|---|---|
| D1. Édith Piaf syntyi Pariisissa joulukuussa 1915 | EI SIVUA | – | Tarvitaan Édith Piaf (en, fr). |
| D2. Tarinan mukaan syntyi Bellevillessä kadulla talon portaille | EI SIVUA | – | Édith Piaf (en, fr). |
| D3. Teininä hän lauloi kaduilla | EI SIVUA | – | Édith Piaf (en, fr). |
| D4. Django Reinhardt kasvoi asuntovaunussa Pariisin porttien luona | EI SIVUA | – | Django Reinhardt (en, fr). |
| D5. Vaunun tulipalossa kaksi vasemman käden sormea vaurioitui | EI SIVUA | – | Django Reinhardt. |
| D6. Lääkärit sanoivat, ettei hän soita enää | EI SIVUA | – | Django Reinhardt. |
| D7. Veli toi hänelle kitaran; hän opetteli soolot kahdella sormella | EI SIVUA | – | Django Reinhardt. |
| D8. Vuonna 1934 hän perusti Quintette du Hot Club de Francen | EI SIVUA | – | Django Reinhardt; Quintette du Hot Club de France. |
| D9. Vuonna 1935 yökerhon omistaja Louis Leplée kuuli Piafin laulavan kadulla | EI SIVUA | – | Édith Piaf; Louis Leplée. |
| D10. Leplée antoi hänelle lempinimen la Môme Piaf | EI SIVUA | – | Édith Piaf. |
| D11. Piaf on pariisilaista puhekieltä ja tarkoittaa varpusta | EI SIVUA | – | Édith Piaf (nimen alkuperä). |

## RISTIRIIDAT (8)

1. B9 (Bizet): kriitikko moitti "eleitä" paheellisiksi. Sivu: kyse on Galli-Mariéin **tulkinnasta** (`the very incarnation of vice`). Korjaa "tulkintaa".
2. K2 (Kirahvi): saapuminen Marseilleen "lokakuussa 1826". EN 31.10.1826, FR 14.11.1826. Sivut keskenään ristiriidassa; teksti seuraa EN:ää.
3. K12 (Kirahvi): "noin 600 000" kävijää. FR 600 000, EN "yli 100 000". Teksti seuraa FR:ää.
4. U5 (Bukinistit): kielto sillalla 1649 (vuosirivi) / "1600-luvun puolivälissä". FR 1649, EN 1756.
5. U8 (Bukinistit): taulukon "sana sanakirjaan 1752". Molemmat sivut: **1762**.
6. U14 (Bukinistit): väri "sama kuin junanvaunuissa". Sivu: "vert wagon", viittaa ensimmäisen metron kylttien väriin.
7. M1 (Monet): "Salon ei huolinut". Sivu: Salon-raati hylkäsi noin **puolet** Monet'n ryhmän töistä.
8. S11 (Piiritys): "kyyhky jaksoi kantaa jopa 18". Sivu: **20** (ja yksi putki 21).

## EI LÖYDY (14)

1. K7 vahattu sadetakki vaakunoilla (sivu: keltainen takki lämmikkeeksi)
2. K14 Jardin des Plantesissa on yhä eläintarha
3. U6 noin 300 myyjää ennen vallankumousta
4. U10 määräyksen päivä 10.10.1859
5. U13 väri noin 1900
6. P1 "Pariisin kuuluisin leipä" (superlatiivi)
7. P4 taikinaa ei saa pakastaa
8. M2 ilman Salonia maalari jäi näkymättömäksi (tulkinta)
9. S14 Hôtel de Ville näkyy yhä
10. N4 kattotuolisto pääosin 1200-luvulta
11. N6 kukkoa luultiin ensin tuhoutuneeksi
12. N7 kukko löytyi "seuraavana päivänä" (sivu: pian palon jälkeen)
13. N9 kuusitoista patsasta (luku ei sivulla)
14. N11 ensimmäinen messu kesäkuussa 2019 kypärät päässä

## PUUTTUVAT SIVUT (haettava erikseen)

Pakolliset (koko nosto 8 ilman lähdettä):
- Édith Piaf (en, mieluiten myös fr): syntymäaika/-paikka, nuoruus, Leplée ja nimi "la Môme Piaf", piaf = varpunen
- Django Reinhardt (en, fr): asuntovaunu, tulipalo ja sormet, veli/kitara, syntymäpaikka
- Quintette du Hot Club de France (en): perustamisvuosi 1934
- Louis Leplée (fr/en): Piafin löytäminen 1935

Suositeltavat täydennykset EI LÖYDY / RISTIRIITA -kohtiin:
- Notre-Dame: "Notre-Dame fire" / "Incendie de Notre-Dame de Paris" (en/fr): kattotuolin ikä, kukon löytyminen, 16 patsasta, ensimmäinen messu 2019
- Ménagerie du Jardin des plantes (fr/en): eläintarha nykyään (K14); Giraffe of Charles X -lähteet Marseillen saapumispäivään (K2) ja kävijämäärään (K12)
- Bouquinistes: fr "Bouquinistes de Paris" on jo; täydennys: Pariisin kaupungin asetus 1859 (päivä), maalin väri, myyjämäärä ennen vallankumousta, 1649 vs 1756 (U5, U6, U10, U13)
- Décret pain 1993 / Pain de tradition française (fr): pakastuskielto (P4); Grand prix de la baguette (gpbag_fr on jo; Élysée-hankinta ajan tasalle)
- Salon (Paris) (en/fr): Salonin hylkäysosuus ja asema (M1, M2)
- Carmen (fr): "gestes"/"interprétation" -kritiikki (B9)
- Hôtel de Ville de Paris (en/fr): nykytila (S14)
