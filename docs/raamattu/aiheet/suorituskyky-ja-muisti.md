# suorituskyky-ja-muisti · vastuu NS · tarkistettu 12.12.2026

TAVOITE: Peli liikkuu ilman nykäyksiä ja näyttää niin hyvältä kuin laite jaksaa. Levossa se ei kuumenna laitetta eikä kuluta akkua turhaan; muisti ei lopu.

SÄÄNNÖT:
1. Kehystahti on tasainen; yksikin pudotus näkyy. [R-6.10]
2. Ruudunpäivityksellä ei ylärajaa. Levossa päivitys nollaan: ensin 15 s: ihmiset ja autot häivyvät, vesi pysähtyy. Eivät lepää: aloitusruutu (pallo, kone, viiva) ja oppaan nähtävyyskierto. Kävellen paikallaan kuva jäätyy: alle 30 m puut ja kankaat heiluvat, kauempana pysähtyvät pehmeästi. [P-261209-6][P-261209-7][P-261209-26][P-261211-27]
3. Liikkeessä ei tahtikattoja. [P-261209-6]
4. Peli lukee lämpötilan ja virransäästön. Kuumana katto 30 fps, kuvaskaala ja hehku kevenevät, kriittisenä 20 fps; virransäästö = kuuma. Laatutaso ei vaihdu kesken näkymän (huomaamaton määräsäätö ei ole vaihto). [R-6.14][R-6.15] Lento 60 fps: kuvan koko laitteelle kerran ja muistiin; liikkeessä koko, reunanpehmennys ja varjot pysyvät; korjaus vain piilossa tai levossa; pieni kuva skaalataan laadukkaasti. [P-261210-2][P-261212-2][P-261212-3]
5. Grafiikka käyttää kaiken, minkä laite kantaa: M-sarjalla korkein taso, vanhemmilla kevyempi automaattisesti. Kuvan laatu -valinta päävalikossa kaikille. Tasot mitataan omistajan laitteilla (iPhone, iPad Pro, Mac). [R-6.15][P-261130-39]
6. Muistibudjetti lasketaan ajossa vapaasta muistista marginaalilla; ei kiinteää näkymärajaa. [R-6.15]
7. Kehityskäännöksen vahti hälyttää pienen iPadin rajalla. Muistiajossa yli 4 080 Mt, alle 0,5 Gt vapaata tai kaatuminen pysäyttää junan. [R-9.4][R-9.13]
8. Järjestys: ulkonäkö, nopeus, muisti. Rakennusvaiheessa muistia ei mitata eikä työtä hylätä; mittaus valmiista ennen julkaisua. [R-2.207][R-2.208][R-2.209]
9. Muistimäärät pelin muistilokista, ei profilointikuvasta. Simu ei näe vapaata muistia: muistikorjaus todennetaan iPadilla. [P-261107-3][R-12.18]
10. Nopeus verrataan laitteella vuorojaksoin viileästä; laite hidastuu ennen lämpöarvon nousua. [P-260930-1]
11. Kuvaa muuttava kevennys vain, jos vertailupari ei näytä eroa. Ruudunpäivitys ja kuvaskaala vasta laitemittauksesta; sulavuus ei heikkene. [R-6.14] Omistajan sallima kevennys heti käyttöön; tulos julkaisusta. [P-261206-38] Kevennys vaihtuu etäisyyskaistalla liukuen. [P-261207-32] Liikkeessä talo- ja kohdepinta pehmenee, palaa ~1,5 s. [P-261209-33][P-261212-1]
12. Osat valmiiksi pakettiin, kun voi. Ämpäripaketin koolla ei rajaa, luku omistajalle, asennuskoko erikseen. Kävelytarkkuus ei ole alkulatauksessa. [P-261123-55][P-261123-54][P-261123-53]
13. Muistin siivous ei näy nykäyksenä: liikkeessä lykätään tai pieninä paloina, täysi vain kuvan ollessa peitossa tai paikallaan. Turha muisti ensin. Osa: muistin-siivous. [P-261129-5]

EI VIKA:
- Levossa ei uusia kuvia.

TEKOTAPA:
- Muistimäärät: muisti-tarkka.log (U- ja T-rivit); simussa simu-muistivahti.zsh.
- Lämpö ja akku: 10 min pelijakso laitteella, LampoMittari.
