# suorituskyky-ja-muisti · vastuu NS · tarkistettu 9.12.2026

TAVOITE: Peli liikkuu ilman nykäyksiä ja näyttää niin hyvältä kuin laite jaksaa. Levossa se ei kuumenna laitetta eikä kuluta akkua turhaan, eikä kaadu muistin loppumiseen.

SÄÄNNÖT:
1. Kehystahti on tasainen; yksikin pudotus näkyy. [R-6.10]
2. Ruudunpäivityksellä ei ylärajaa. Levossa päivitys nollaan: ensin 15 s, jolloin ihmiset ja autot häivytetään ja vesi pysähtyy. Eivät lepää: aloitusruutu (pallo, kone, viiva) ja oppaan nähtävyyskierto. [P-261209-6][P-261209-7][P-261209-26]
3. Liikkeessä ei tahtikattoja. [P-261209-6]
4. Peli lukee laitteen lämpötilan ja virransäästön. Kuumana katto 30 fps ja kuvaskaala, reunanpehmennys ja hehku kevenevät, kriittisenä 20 fps; virransäästö = kuuma. Laatutaso ei vaihdu kesken näkymän (määrien huomaamaton säätö ei ole vaihto). [R-6.14][R-6.15]
5. Grafiikka käyttää kaiken, mitä laite kantaa: M-sarjalla korkein laatutaso, vanhemmilla kevyempi automaattisesti. Kuvan laatu -valinta on päävalikossa kaikille. Tasojen luvut mitataan omistajan laitteilla (iPhone, iPad Pro, Mac), ei arvioida. [R-6.15][P-261130-39]
6. Muistibudjetti lasketaan ajossa vapaasta muistista turvamarginaalilla; ei kiinteää näkymäkohtaista rajaa. [R-6.15]
7. Kehittäjäkäännöksen muistivahti hälyttää pienen iPadin rajalla. Muistiajossa yli 4 080 Mt, alle 0,5 Gt vapaata tai muistin loppumiseen kaatuminen pysäyttää junan. [R-9.4][R-9.13]
8. Järjestys: ulkonäkö, nopeus, muisti. Rakennusvaiheessa muistia ei mitata eikä työtä hylätä; mittaus valmiista kokonaisuudesta ja ennen julkaisua. [R-2.207][R-2.208][R-2.209]
9. Muistimäärät luetaan pelin muistilokista, ei profilointikuvasta. Simu ei näe vapaata muistia: muistikorjaus todennetaan iPadilla. [P-261107-3][R-12.18]
10. Nopeutta verrataan laitteella vuorojaksoin viileästä alkaen; laite hidastuu ennen lämpöarvon muutosta. [P-260930-1]
11. Kuvaa muuttava kevennys vain, jos vertailupari ei näytä eroa. Ruudunpäivityksen tai kuvaskaalan muutos vasta laitemittauksen jälkeen; sulavuus ei heikkene. [R-6.14] Omistajan sallima kevennys suoraan käyttöön; tulos julkaisusta. [P-261206-38] Jokainen kevennys vaihtuu etäisyyskaistalla liukuen, ei yhdessä ruudussa. [P-261207-32] Liikkeessä talo- ja kohdepinnan hienous pehmenee, palaa ~1,5 s. [P-261209-33]
12. Osat rakennetaan valmiiksi pakettiin aina kun voi. Ämpäristä ladattavan paketin koolla ei rajaa; luku omistajalle, asennustiedoston kasvu erikseen. Kävelytarkkuus ei kuulu alkulataukseen. [P-261123-55][P-261123-54][P-261123-53]
13. Muistin siivous ei näy nykäyksenä: liikkeessä se lykätään tai tehdään pieninä palasina, täysi siivous vain kuvan ollessa peitossa tai paikallaan. Turhaa muistinkäyttöä vähennetään ensin. Yhteinen osa: muistin-siivous. [P-261129-5]

EI VIKA:
- Levossa näkymä ei piirrä uusia kuvia.

TEKOTAPA:
- Muistimäärät: muisti-tarkka.log (U- ja T-rivit); simussa simu-muistivahti.zsh.
- Lämpö ja akku: 10 min pelijakso laitteella, LampoMittari.
