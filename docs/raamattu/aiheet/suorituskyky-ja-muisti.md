# suorituskyky-ja-muisti · vastuu NS · tarkistettu 10.12.2026

TAVOITE: Peli liikkuu ilman nykäyksiä ja näyttää niin hyvältä kuin laite jaksaa. Levossa se ei kuumenna laitetta eikä kuluta akkua turhaan, eikä kaadu muistin loppumiseen.

SÄÄNNÖT:
1. Kehystahti on tasainen; yksikin pudotus näkyy. [R-6.10]
2. Ruudunpäivityksellä ei ylärajaa. Levossa päivitys nollaan: ensin 15 s: ihmiset ja autot häivyvät, vesi pysähtyy. Eivät lepää: aloitusruutu (pallo, kone, viiva) ja oppaan nähtävyyskierto. [P-261209-6][P-261209-7][P-261209-26]
3. Liikkeessä ei tahtikattoja. [P-261209-6]
4. Peli lukee laitteen lämpötilan ja virransäästön. Kuumana katto 30 fps ja kuvaskaala, reunanpehmennys ja hehku kevenevät, kriittisenä 20 fps; virransäästö = kuuma. Laatutaso ei vaihdu kesken näkymän (huomaamaton määräsäätö ei ole vaihto). [R-6.14][R-6.15] Lennossa tavoite 60 kuvaa/s; kuvan tarkkuus laskee automaattisesti vain, kun 60 ei toteudu, sen jälkeen varjot pois; ei kiinteää pienennystä, ei lukkoa. [P-261210-1][P-261210-2][P-261210-4]
5. Grafiikka käyttää kaiken, minkä laite kantaa: M-sarjalla korkein laatutaso, vanhemmilla kevyempi automaattisesti. Kuvan laatu -valinta päävalikossa kaikille. Tasojen luvut mitataan omistajan laitteilla (iPhone, iPad Pro, Mac), ei arvioida. [R-6.15][P-261130-39]
6. Muistibudjetti lasketaan ajossa vapaasta muistista marginaalilla; ei kiinteää näkymärajaa. [R-6.15]
7. Kehityskäännöksen vahti hälyttää pienen iPadin rajalla. Muistiajossa yli 4 080 Mt, alle 0,5 Gt vapaata tai muistikaatuminen pysäyttää junan. [R-9.4][R-9.13]
8. Järjestys: ulkonäkö, nopeus, muisti. Rakennusvaiheessa muistia ei mitata eikä työtä hylätä; mittaus valmiista ja ennen julkaisua. [R-2.207][R-2.208][R-2.209]
9. Muistimäärät pelin muistilokista, ei profilointikuvasta. Simu ei näe vapaata muistia: muistikorjaus todennetaan iPadilla. [P-261107-3][R-12.18]
10. Nopeus verrataan laitteella vuorojaksoin viileästä; laite hidastuu ennen lämpöarvon muutosta. [P-260930-1]
11. Kuvaa muuttava kevennys vain, jos vertailupari ei näytä eroa. Ruudunpäivitys tai kuvaskaala muuttuu vasta laitemittauksesta; sulavuus ei heikkene. [R-6.14] Omistajan sallima kevennys heti käyttöön; tulos julkaisusta. [P-261206-38] Kevennys vaihtuu etäisyyskaistalla liukuen, ei yhdessä ruudussa. [P-261207-32] Liikkeessä talo- ja kohdepinnan hienous pehmenee, palaa ~1,5 s. [P-261209-33]
12. Osat valmiiksi pakettiin aina kun voi. Ämpäripaketin koolla ei rajaa, luku omistajalle, asennuskoko erikseen. Kävelytarkkuus ei ole alkulatauksessa. [P-261123-55][P-261123-54][P-261123-53]
13. Muistin siivous ei näy nykäyksenä: liikkeessä lykätään tai pieninä palasina, täysi vain kuvan ollessa peitossa tai paikallaan. Turha muisti pois ensin. Yhteinen osa: muistin-siivous. [P-261129-5]

EI VIKA:
- Levossa näkymä ei piirrä uusia kuvia.

TEKOTAPA:
- Muistimäärät: muisti-tarkka.log (U- ja T-rivit); simussa simu-muistivahti.zsh.
- Lämpö ja akku: 10 min pelijakso laitteella, LampoMittari.
