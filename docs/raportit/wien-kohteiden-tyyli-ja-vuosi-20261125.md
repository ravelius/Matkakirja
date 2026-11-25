# Wienin rakennuskohteiden tyyli ja valmistumisvuosi virallisista lähteistä (SK 25.11.2026)

Työlista [100], KK:n päätös 11.58 gqg, P-261124-17; jatko Pariisin jälkeen (natiivin 324 kohteen tarkistus, kaupunki 2/36). Vain raportti: dataa ei muutettu.

Menetelmä sama kuin Pariisissa: vain `tools/hae-robots.py` (loki: `wien/loki.txt`), haut peräkkäin, haettu 25.11.2026. Wikipediaa ei käytetty, hakukoneita ei käytetty; osoitteet poimittu sivustojen omista linkeistä (Stephansdom, Belvedere, Burghauptmannschaft Österreich, Stadt Wien) tai arvattu tunnetuista virallisista sivustoista. Sivut tallennettu kansioon `wien/` = `/Users/Shared/Claude/luovutukset/sk-lahteet-20261125/wien/` (.html ja .txt, muunnos `v/h2t.py`). Lainaukset ovat saksaa, ≤ 250 merkkiä, tarkistettu `grep -F`:llä tallennetusta .txt-tiedostosta (sivujen tekstissä on ylimääräisiä välilyöntejä ennen välimerkkejä, ne on säilytetty).

Tilan määrittely: KK:N PÄÄTÖS 25.11.2026, B-linjaukset 7 (sama kuin Pariisin raportissa): VAHVISTUU = virallinen lähde antaa saman tyylin JA saman valmistumisvuoden tästä kohteesta; avaus-, vihkimis-, näyttely- ja aloitusvuosi eivät ole valmistumisvuosi (EI VAHVISTU); OSITTAIN = vain toinen kenttä vahvistuu; EROAA = virallinen lähde sanoo toisin kuin json; EI LÄHDETTÄ = virallista lähdettä ei saatu tai se ei sano.

## Yhteenveto

**Vertailupohja:** `docs/kohteet-tyyli/wien.json` (main 25.11.2026; 12 kohdetta, kaikki tila luonnos).

**Luvut (12 kohdetta):** haettu 11, ei haettu 1 (Valtionooppera: wiener-staatsoper.at kieltää robots.txt:ssä, ks. alla). Tulokset: VAHVISTUU 2 (Raatihuone, Belvedere), OSITTAIN 5 (Stephansdom tyyli, Schönbrunn tyyli, Ringtheater vuosi, Heinrichshof vuosi, Jättiratas vuosi), EROAA JSONISTA 2 (Kärntnertor-teatteri purkuvuosi, Vanha Burgtheater vuosi), EI LÄHDETTÄ 3 (Altes Kärntnertor, Hofburg, Valtionooppera). Summa 12.

**Lähteet:** Stephansdom (stephansdom.at, Dompfarre), Belvedere (belvedere.at), Schönbrunn (schoenbrunn.at), Hofburg (burghauptmannschaft.at, Burghauptmannschaft Österreich) sekä Stadt Wienin Wien Geschichte Wiki (geschichtewiki.wien.gv.at; Raatihuone, Ringtheater, Kärntnertor-teatteri, Heinrichshof, Altes Kärntnertor, Jättiratas, Burgtheater). Wien Geschichte Wiki on Stadt Wienin ylläpitämä, mutta se on wiki-ohjelmalla tehty hakuteos; Tarkastaja ratkaisee, lasketaanko se "viralliseksi sivuksi" (tulos tässä: VAHVISTUU-rivi Raatihuone nojaa vain siihen).

| kohde | nykyinen tyyli (json) | nykyinen vuosi (json) | tulos tyyli | tulos vuosi | tila | muutos jsoniin (ehdotus) |
|---|---|---|---|---|---|---|
| Ringtheater | null | 1872–1874 (vuosi); purettu 1881 | ei lähdettä (sivu ei nimeä tyyliä) | 1873–1874 rakennettu, avaus 17.1.1874; palo 8.12.1881 | OSITTAIN: vuosi 1874 vahvistuu; alku 1873 eroaa jsonin 1872:sta | alku 1872 → 1873 (KK päättää); purettu 1881 = palovuosi, ei purku (lähde: ei jälleenrakennettu) |
| Kärntnertor-teatteri | null | 1709–1763 (väli); purettu 1870 | ei lähdettä | 1709 valmistui (ensimmäinen teatteri); 1763 uuden teatterin avaus; purettu 1873/1874 | EROAA JSONISTA (purettu 1870 → 1873/1874; viimeinen esitys 8.2.1870); vuosi 1763 on avausvuosi, EI VAHVISTU | purettu: 1873/1874 (viimeinen esitys 1870); loppu 1763 jää luonnokseksi (avausvuosi) |
| Vanha Burgtheater | null | 1741 (vuosi) | ei lähdettä | 1748 avaus; viimeinen esitys 12.10.1888 | EROAA JSONISTA (avausvuosi 1748, jsonissa 1741); kumpikaan ei ole valmistumisvuosi | KK päättää: 1741 vai 1748; purettu 1888 (lähteen mukaan) |
| Heinrichshof | null | null; purettu 1954 | ei lähdettä (arkkitehti Hansen, tyyliä ei nimetä) | rakennettu 1861/1862, avaus 1863; pommitus 12.3.1945, purkumääräys 12.8.1949 | OSITTAIN: vuosi 1862 (rakentaminen 1861/1862) tulee lähteestä, jsonissa null; purettu 1954 ei vahvistu | alku 1861, loppu 1862 (vuosi); purettu: 1954 jää, lähteessä vain vauriot 1945 ja purkumääräys 1949 |
| Altes Kärntnertor | null | null | ei lähdettä | rakennettu "um 1200" (ei valmistumisvuotta), purettu 13.10.1858–30.5.1859 | EI LÄHDETTÄ (tyyli, valmistumisvuosi); purkuvuosi saatu | purettu 1858–1859 |
| Raatihuone | uusgotiikka | 1872–1883 (vuosi) | uusgotiikka vahvistuu (neugotisch, historistische Bauformen) | 1872–1883 rakennettu | VAHVISTUU (lähde: Wien Geschichte Wiki, ks. yllä) | toinen itsenäinen lähde kentille tyyli ja vuosi, jos wikiä pidetään virallisena |
| Hofburg | uusbarokki | loppu 1913 (väli) | ei lähdettä (sivu ei nimeä uusbarokkia) | 1913 ei lähteessä; lähde: Corps de Logis vollendet 1907, sisustus jatkui 1926 asti | EI LÄHDETTÄ (tyyli); vuosi 1913 EI VAHVISTU | ei muutosta (kompleksi; KK:n sääntö 13.48 loppu = viimeinen siipi) |
| Valtionooppera | uusrenessanssi | 1861–1869 (vuosi) | ei haettu | ei haettu | EI LÄHDETTÄ (KIELLETTY: wiener-staatsoper.at robots.txt estää polun ClaudeBotille; wiki-sivu "IN ARBEIT" ilman rakennustietoja) | ei muutosta |
| Stephansdom | romaaninen, tyyli2 gotiikka | 1137–1578 (väli) | romaaninen (spätromanisch) ja gotiikka (gotisch) vahvistuvat | 1578 = Pohjoistornin renessanssihuippu, ei kirkon valmistuminen; Etelätorni valmis 1433 | OSITTAIN: tyyli vahvistuu; vuosi 1578 EI VAHVISTU | ei muutosta (tyyli vahvistuu) |
| Belvedere | barokki | 1712–1723 (väli) | barokki vahvistuu ("Barockbauten") | alku 1712 (Ala-Belvedere), loppu 1723 (Ylä-Belvedere valmis) | VAHVISTUU (kompleksi: kaksi palatsia; Ala-Belvedere valmis 1717) | toinen itsenäinen lähde kentille tyyli ja vuosi |
| Jättiratas | null | 1897 (vuosi) | ei lähdettä | Bauabschluss 21.6.1897; avaus 3.7.1897 | OSITTAIN: vuosi 1897 vahvistuu (lähde sanoo Bauabschluss); tyyli ei | toinen itsenäinen lähde kentälle: vuosi |
| Schönbrunn | barokki, tyyli2 uusklassismi | alku 1740, loppu null | barokki vahvistuu epäsuorasti ("barocken Schlossanlage"); uusklassismi ei lähdettä | ei valmistumisvuotta | OSITTAIN: tyyli (barokki) vahvistuu; vuosi ei | ei muutosta |

## Kohteittain

### Raatihuone (VAHVISTUU)

- Lähde: Stadt Wien, Wien Geschichte Wiki, "Rathaus" (Neues Rathaus). Haettu 25.11.2026.
- URL: https://www.geschichtewiki.wien.gv.at/Rathaus (`wien/gw-rathaus.txt`)
- Lainaus (vuosi ja tyyli): "wurde 1872-1883 in historistischen Bauformen nach Plänen und unter Leitung des k. k. Oberbaurats Friedrich Schmidt erbaut"
- Lainaus (tyyli): "monumentales freistehendes neugotisches Gebäude mit einzelnen Renaissanceelementen"
- Huomio: sama sivu antaa tyylin ja valmistumisvuoden (rakennettu 1872–1883). Lähde on wiki; ks. yhteenvedon varaus.

### Belvedere (VAHVISTUU; kompleksi)

- Lähde: Österreichische Galerie Belvedere, virallinen sivusto. Haettu 25.11.2026.
- URL: https://www.belvedere.at/das-belvedere/geschichte-und-architektur (`wien/belvedere-gesch.txt`)
- Lainaus (tyyli): "zählt zu den schönsten Barockbauten der Welt"
- Lainaus (vuosi): "Fertigstellung des Oberen Belvedere."
- Lainaus (Ala-Belvedere): "Fertigstellung des Unteren und Baubeginn des Oberen Belvedere."
- Huomio: sivun kronologia: 1712 Baubeginn Unteres Belvedere, 1717 Ala-Belvedere valmis ja Ylä-Belvederen aloitus, 1723 Ylä-Belvedere valmis. Jsonin kohde kattaa koko kompleksin, joten loppu 1723 = viimeisen palatsin valmistuminen. Jos kohde luetaan yhdeksi palatsiksi, vuosi riippuu valinnasta (Tarkastaja).

### Stephansdom (OSITTAIN: tyyli vahvistuu; 1578 ei ole valmistumisvuosi)

- Lähde: Dompfarre St. Stephan, virallinen sivusto. Haettu 25.11.2026.
- URL: https://stephansdom.at/geschichte/ (`wien/stephan-gesch.txt`), https://stephansdom.at/geschichte/architektur/ (`wien/stephan-arch.txt`)
- Lainaus (romaaninen): "wurde der zweite, spätromanische Bau von St. Stephan im Jahr 1263 wiederum feierlich geweiht"
- Lainaus (gotiikka): "wurde der gotische Neubau von St. Stephan mit der Errichtung einer weiten, lichten, dreischiffigen Chorhalle begonnen"
- Lainaus (1578): "(1556-1578) sollte der gotische Torso"
- Lainaus (Etelätorni): "1433 von Hans von Prachatitz vollendet werden konnte"
- Huomio: 1556–1578 on Pohjoistornin renessanssihuuva ("Renaissance-Abschluß"); torni jäi keskeneräiseksi. Lähde ei sano kirkon valmistumisvuotta. Json loppu 1578 (Wikipedia infobox) ei vahvistu.

### Schönbrunn (OSITTAIN: tyyli epäsuorasti; vuosi ei)

- Lähde: Schloss Schönbrunn Kultur- und Betriebsges.m.b.H., virallinen sivusto. Haettu 25.11.2026.
- URL: https://www.schoenbrunn.at/ (`wien/schoenbrunn-etu.txt`), https://www.schoenbrunn.at/bautaetigkeit (`wien/schoenbrunn-bau.txt`)
- Lainaus (tyyli): "den adäquaten Abschluss der barocken Schlossanlage bilden sollte"
- Huomio: lause koskee Fischer von Erlachin suunnitelmaa, joten barokki on nimetty linnakompleksille vain epäsuorasti. Sivu ei sano uusklassismia (jsonin tyyli2) eikä valmistumisvuotta: Bautätigkeit-sivun "Fertigstellung" tarkoittaa nykyisiä korjaustöitä.

### Hofburg (EI LÄHDETTÄ: tyyli; vuosi 1913 EI VAHVISTU)

- Lähde: Burghauptmannschaft Österreich, virallinen sivusto (Hofburgin historia). Haettu 25.11.2026. Hofburgin oma sivusto (hofburg-wien.at) ei auennut: robots.txt antoi HTTP 301, ei kierretty.
- URL: https://www.burghauptmannschaft.at/Themen/Hofburg-Wien/Geschichte-der-Hofburg-Wien.html (`wien/hofburg-gesch.txt`)
- Lainaus (vuosi): "1907 wurde das Corps de Logis , das einen Abschluss der Neuen Burg bildet, vollendet"
- Lainaus (sisustus): "Die Innenausgestaltung des Festsaaltrakts und der Neuen Burg wurden trotz des Endes der Monarchie bis 1926 fortgesetzt"
- Huomio: sivu ei nimeä uusbarokkia; vuosi 1913 ei esiinny. Sivun "Barocke Neugestaltung" koskee 1700-lukua.

### Valtionooppera (EI LÄHDETTÄ: KIELLETTY)

- wiener-staatsoper.at: robots.txt estää polun nimelle ClaudeBot (`wien/loki.txt`); ei kierretty. Wien Geschichte Wiki -sivu `Staatsoper` on merkitty "IN ARBEIT" eikä anna rakennustietoja (`wien/gw-staatsoper.txt`).

### Ringtheater (OSITTAIN: vuosi 1874 vahvistuu; alku eroaa)

- Lähde: Stadt Wien, Wien Geschichte Wiki. Haettu 25.11.2026.
- URL: https://www.geschichtewiki.wien.gv.at/Ringtheater (`wien/gw-ringtheater.txt`)
- Lainaus (vuosi): "von 1873-1874 erbaut und im Jänner 1874"
- Lainaus (tuho): "am 8. Dezember 1881 unter dramatischen Umständen abbrannte"
- Huomio: json alku 1872, lähde 1873 (Baubeginn Februar 1873). Tyyliä sivu ei nimeä. Lähde sanoo "nach Plänen von Emil von Förster"; jsonin huomautuksessa nimi on Heinrich von Förster (en-Wikipedia): arkkitehdin nimi eroaa. Purettu 1881 jsonissa on palovuosi: sivu sanoo, ettei jälleenrakennettu, ja jäännökset poistettiin.

### Kärntnertor-teatteri (EROAA JSONISTA: purkuvuosi; vuosi 1763 EI VAHVISTU)

- Lähde: Stadt Wien, Wien Geschichte Wiki. Haettu 25.11.2026.
- URL: https://www.geschichtewiki.wien.gv.at/K%C3%A4rntnertortheater (`wien/gw-kaertnertor-th.txt`)
- Lainaus (1709): "wurde 1709 fertiggestellt"
- Lainaus (1763): "wurde am 9. Juli 1763 mit einer Farce"
- Lainaus (purku): "wurde 1873/1874 demoliert"
- Huomio: json purettu 1870 on viimeisen esityksen vuosi (8.2.1870), lähteen mukaan purku 1873/1874. Loppu 1763 on uuden (Pacassin) teatterin avausvuosi, ei valmistumisvuosi. Tyyliä sivu ei nimeä.

### Vanha Burgtheater (EROAA JSONISTA: avausvuosi)

- Lähde: Stadt Wien, Wien Geschichte Wiki. Haettu 25.11.2026.
- URL: https://www.geschichtewiki.wien.gv.at/Burgtheater (`wien/gw-burgtheater.txt`)
- Lainaus (avaus): "Das Burgtheater wurde 1748 als"
- Lainaus (loppu): "Die letzte Vorstellung im alten Haus fand am 12. Oktober 1888 statt"
- Huomio: json 1741 (en-Wikipedia: avaus 14.3.1741); lähde sanoo avauksen 1748. Kumpikaan ei ole valmistumisvuosi, joten KK päättää, kumpi vuosi jää avausmerkintänä. Tyyliä sivu ei nimeä.

### Heinrichshof (OSITTAIN: vuosi tulee lähteestä)

- Lähde: Stadt Wien, Wien Geschichte Wiki. Haettu 25.11.2026.
- URL: https://www.geschichtewiki.wien.gv.at/Heinrichhof (`wien/gw-heinrichhof.txt`)
- Lainaus (rakentaminen): "ließ er 1861/1862 nach Plänen von Theophil von Hansen drei Miethäuser mit durchgehender Architektur erbauen"
- Lainaus (pommitus): "wurde der Heinrichshof von drei Bomben getroffen und brannte zum größeren Teil aus"
- Huomio: json purettu 1954 ei löydy sivulta; sivulla vauriot 12.3.1945 ja purkumääräys 12.8.1949. Tyyliä sivu ei nimeä.

### Altes Kärntnertor (EI LÄHDETTÄ: tyyli ja valmistumisvuosi; purkuvuosi saatu)

- Lähde: Stadt Wien, Wien Geschichte Wiki. Haettu 25.11.2026.
- URL: https://www.geschichtewiki.wien.gv.at/K%C3%A4rntnertor (`wien/gw-kaertnertor.txt`)
- Lainaus (rakentaminen): "wurde im Zuge der Errichtung der Ringmauer um 1200 erbaut"
- Lainaus (purku): "wurde im Zuge der Stadterweiterung zwischen 13. Oktober 1858 und 30. Mai 1859 abgebrochen"
- Huomio: "um 1200" on arvio, ei valmistumisvuosi. Tyyliä sivu ei nimeä.

### Jättiratas (OSITTAIN: vuosi vahvistuu)

- Lähde: Stadt Wien, Wien Geschichte Wiki. Haettu 25.11.2026.
- URL: https://www.geschichtewiki.wien.gv.at/Riesenrad (`wien/gw-riesenrad.txt`)
- Lainaus (vuosi): "Der Bauabschluss erfolgte am 21. Juni 1897 nach acht Monaten Bauzeit"
- Huomio: sivu sanoo Bauabschluss (rakentamisen päättyminen) 21.6.1897; avaus 3.7.1897 on eri laji. Tyyliä sivu ei nimeä. Riesenradin oma sivusto (wienerriesenrad.com) ei auennut: robots.txt antoi HTTP 301, ei kierretty.

## Mitä ei saatu

- Valtionooppera: wiener-staatsoper.at kielletty (robots.txt).
- Hofburgin oma sivusto, Riesenradin oma sivusto, Stephansdomin www-osoite: robots.txt antoi HTTP 301; ei kierretty. Stephansdomin sivu avautui osoitteella ilman `www.`.
- Staatsoper ja Raatihuone: yritetyt arvatut osoitteet (404) eivät ole tulosta.
- Britannicaa ei yritetty (403 Pariisin sivuilla samana päivänä).

## Ehdotukset jsoniin (vain KK:n sanalla, omana PR:nä)

Ei kirjata nyt. Jos KK sanoo: wien.json: Kärntnertor-teatteri purettu 1873/1874; Altes Kärntnertor purettu 1858–1859; Heinrichshof valmistui alku 1861, loppu 1862; Ringtheater alku 1873; Vanha Burgtheater vuosi KK:n valinnan mukaan; toinen itsenäinen lähde Raatihuone, Belvedere, Stephansdom (tyyli), Jättiratas (vuosi).
