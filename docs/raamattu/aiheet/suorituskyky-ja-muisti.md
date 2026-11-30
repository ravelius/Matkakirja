# suorituskyky-ja-muisti · vastuu NS · tarkistettu 29.11.2026

TAVOITE: Peli liikkuu ilman nykäyksiä ja näyttää niin hyvältä kuin laite jaksaa. Levossa se ei kuumenna laitetta eikä kuluta akkua turhaan, eikä se kaadu muistin loppumiseen.

SÄÄNNÖT:
1. Kehystahti on tasainen; yksikin pudotus näkyy. [R-6.10]
2. Täysi ruudunpäivitys vain, kun jokin liikkuu (kosketus, kamera, lento, linssi, animaatio). 0,5 s:n levosta 30 fps; kun mikään ei muutu, tarkistus 10 kertaa/s ja kuva 2 s välein. [R-6.14]
3. Kuumailmapallo piirtyy 40 fps:llä myös viileänä; lämpöhidastus jo lämpimänä. [R-6.14]
4. Peli lukee laitteen lämpötilan ja virransäästön. Kuumana katto 30 fps ja kuvaskaala, reunanpehmennys ja hehku kevenevät, kriittisenä 20 fps; virransäästö = kuuma. Laatutasoa ei vaihdeta kesken näkymän; määrien huomaamaton säätö vaihtosäännöin ei ole laatutason vaihto. [R-6.14] [R-6.15]
5. Grafiikka käyttää kaiken, mitä laite kantaa: M-sarjalla korkein laatutaso, vanhemmilla kevyempi automaattisesti. [R-6.15]
6. Muistibudjetti lasketaan ajossa vapaasta muistista turvamarginaalilla; ei kiinteää näkymäkohtaista rajaa. [R-6.15]
7. Kehittäjäkäännöksen muistivahti hälyttää pienen iPadin rajalla myös isolla iPadilla. Muistiajossa yli 4 080 Mt, alle 0,5 Gt vapaata tai muistin loppumiseen kaatuminen pysäyttää junan. [R-9.4] [R-9.13]
8. Järjestys: ulkonäkö, nopeus, muisti. Rakennusvaiheessa muistia ei mitata eikä työtä hylätä sen vuoksi; mittaus kerran valmiista kokonaisuudesta ja ennen julkaisua. [R-2.207] [R-2.208] [R-2.209]
9. Muistimäärät luetaan pelin muistilokista (profilointikuva voi jättää osan pois). Simu ei näe vapaata muistia: muistikorjaus todennetaan iPadilla. [P-261107-3] [R-12.18]
10. Nopeutta verrataan laitteella vuorojaksoin viileästä alkaen; laite hidastuu ennen lämpöarvon muutosta. [P-260930-1]
11. Kuvaa ehkä muuttava kevennys vain, jos vertailupari ei näytä eroa. Ruudunpäivityksen tai kuvaskaalan muutos vasta laitemittauksen jälkeen; sulavuus ei saa heiketä. [R-6.14]
12. Rakennetaan etukäteen: osa valmiina pakettiin aina kun mahdollista (akku, lämpö, odotus). Ämpäristä ladattavan paketin koolla ei rajaa; luku omistajalle, asennustiedoston kasvu erikseen. Kävelytarkkuus ei kuulu alkulataukseen. [P-261123-55] [P-261123-54] [P-261123-53]
13. Muistin siivous ei saa näkyä nykäyksenä: liikkeen aikana siivous lykätään tai tehdään pieninä palasina, ja täysi siivous tehdään vain, kun kuva on peitossa tai paikallaan. Turhaa muistinkäyttöä vähennetään ensin. Jokainen liikkuva näkymä käyttää yhteistä osaa muistin-siivous, ei omaa keruukutsua. [P-261129-5]

EI VIKA:
- Kuumailmapallo pyörii 40 fps:llä viileälläkin laitteella.
- Levossa näkymä ei piirrä uusia kuvia.
- Muistiraja ei hylkää keskeneräistä.

TEKOTAPA:
- Muistimäärät: muisti-tarkka.log, U- ja T-rivit. Simun muistivahti: julkaisija-tyokalut/simu-muistivahti.zsh.
- Lämpö ja akku: 10 min pelijakso laitteella, LampoMittari.
