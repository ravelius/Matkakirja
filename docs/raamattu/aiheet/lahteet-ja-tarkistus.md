# lahteet-ja-tarkistus · vastuu SK · tarkistettu 12.11.2026

TAVOITE: Pelaaja voi luottaa kaikkeen, mitä peli kertoo. Jokainen väite on totta ja tarkistettavissa; epävarmaa ei esitetä varmana.

SÄÄNNÖT:
1. Epävarmaa ei väitetä. Jokaisella tekstillä on päivätyt lähderivit, jotka kulkevat tekstin mukana tarkistukseen asti. [R-1.9] [R-2.11] [P-261112-3]
2. Luku, päivämäärä, mitta ja kuka teki mitä kirjoitetaan vasta, kun kaksi itsenäistä lähdettä sopii. Wikipedian kieliversiot tai lähde ja sen kopio eivät ole kaksi lähdettä. [P-261112-3]
3. Jos lähteet eivät sovi, käytetään pyöristystä tai sanaa (vuosikymmen, kuukausi, tuhansia), eikä arvoa valita tai arvata; epävarma yksityiskohta jätetään pois tai sanotaan varovasti. Päivämäärästä erotetaan ajanlasku sekä avaus, valmistuminen ja vihkiminen. [P-261112-3]
4. Tarkka luku kirjoitetaan vain, kun se kantaa tarinaa; koristeluvut jätetään pois. Ajankohtaiseen lukuun liitetään vuosi. [P-261112-3] [R-2.203]
5. Superlatiivi (suurin, ensimmäinen) vain kahdella lähteellä ja omana varovaisena virkkeenään, ei perusteluna. Legenda kerrotaan legendana, ja vieraskielinen lainaus käännetään suomeksi. [P-261112-3]
6. Isoisän oma kokemus saa olla fiktiota, mutta paikkaa ja historiaa koskevan väitteen on pädettävä vuonna 1873. Pulun nykyhetken väite pätee nykyään. [R-3.6]
7. Kertoja lukee pelin tarkistettuja tekstejä, ei Wikipediaa. Kartan tietokortti ja Pulu kertovat vain lähteen faktoja; puuttuva tieto jätetään pois. [R-2.81] [R-2.203] Poikkeus: paikkanoston suomenkielinen verkkoteksti luetaan luentanapilla; lähderivi jää, tekoäly vain krediiteissä. [P-261205-5] [P-261205-14]
8. Faktatehtävässä on aito tarkistettu valokuva; havainnekuva ei käy todisteeksi. [R-4.47]
9. Kuvan ja aineiston lähde ja tunnus tallennetaan metatietoihin. Uusi datalähde otetaan käyttöön vasta, kun sen lisenssi ja ehdot on tarkistettu. [R-2.116] [R-2.121]
10. Tarkistus tehdään käsikirjoituksesta ennen ääntä. Riippumaton tarkistaja vertaa tekstiä lähteisiin, ja KK hyväksyy faktatekstit omistajan puolesta. [R-2.76] [R-2.123] [P-261110-1]
11. Pelistä löytynyt faktavirhe korjataan samalla kaavalla. [P-261112-3]

EI VIKA:
- Päiväntasaajan Guinean pääkaupunki on Ciudad de la Paz; Malabo mainitaan esittelyssä.
- Pyöristetty luku (lähes sata metriä) on päätös.
- Pompidou-kortin tieto avautumisesta 2030 jää; päivitys 2030.

TEKOTAPA:
- Verkkohaku: vain tools/hae-robots.py (robots.txt ensin; kielto pysäyttää haun). Wikimedian yhteysosoite vain User-Agentissa, ei gitiin eikä lokiin [P-261224-17]. Poikkeus [P-261123-33]: Freesound /apiv2/ omistajan tokenilla vain ÄÄ-3:n 19 ääneen; ei selausta, 1 pyyntö ≥ 2 s, 429/403 → seis; CC0 tai CC BY.
- Luettavan tekstin muutos: tools/aanitysjono/tarkista.mjs (jonorivi samaan committiin).
- Raportit: docs/raportit/ (faktat, seulonnat).
- Kieli: tekstit-ja-kieli. Havainnekuvan tyyli ja merkintä: tyylikirja. Luvat: lisenssit-ja-lataukset. Ääni: kertojaaanet.
