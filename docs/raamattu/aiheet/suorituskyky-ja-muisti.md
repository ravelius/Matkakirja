# suorituskyky-ja-muisti · vastuu NS · tarkistettu 12.11.2026

TAVOITE: Peli liikkuu sulavasti ilman nykäyksiä ja näyttää niin hyvältä kuin laite jaksaa. Levossa se ei kuumenna laitetta eikä kuluta akkua turhaan, eikä se kaadu muistin loppumiseen.

SÄÄNNÖT:
1. Kehystahti pysyy tasaisena; yksittäinenkin pudotus näkyy nykäyksenä. [R-6.10]
2. Täysi ruudunpäivitys vain, kun jokin liikkuu (kosketus, kamera, lento, linssi, animaatio). Puolen sekunnin levosta 30 fps; kun mikään ei muutu, tarkistus 10 kertaa sekunnissa ja kuva 2 s välein. [R-6.14]
3. Kuumailmapallo piirtyy 40 fps:llä myös viileänä; sen lämpöhidastus alkaa jo lämpimänä. [R-6.14]
4. Peli lukee laitteen lämpötilan ja virransäästön. Kuumana tahdin katto 30 fps ja kuvaskaala, reunanpehmennys ja hehku kevenevät, kriittisessä lämmössä 20 fps; virransäästö vastaa kuumaa. Laatutasoa ei vaihdeta kesken näkymän; määrien huomaamaton säätö vaihtosäännöin ei ole laatutason vaihto. [R-6.14] [R-6.15]
5. Grafiikka käyttää kaiken, mitä laite kantaa: M-sarjan laitteilla korkein laatutaso, vanhemmille kevyempi automaattisesti. [R-6.15]
6. Muistibudjetti lasketaan ajon aikana laitteen vapaasta muistista turvamarginaalilla; kiinteää näkymäkohtaista rajaa ei ole. [R-6.15]
7. Kehittäjäkäännöksen muistivahti hälyttää pienen iPadin rajalla myös isolla iPadilla. Muistiajossa yli 4 080 Mt, alle 0,5 Gt vapaata tai muistin loppumiseen kaatuminen pysäyttää junan. [R-9.4] [R-9.13]
8. Järjestys on ulkonäkö, sitten nopeus, sitten muisti. Rakennusvaiheessa muistia ei mitata eikä työtä hylätä muistin vuoksi; muisti mitataan kerran valmiista kokonaisuudesta ja ennen julkaisua. [R-2.207] [R-2.208] [R-2.209]
9. Muistimäärät luetaan pelin omasta muistilokista, koska profilointikuva voi jättää osan pois. Simulaattori ei näe vapaata muistia, joten muistikorjaus todennetaan iPadilla. [P-261107-3] [R-12.18]
10. Nopeutta verrataan laitteella vuorottelevin jaksoin viileästä alkaen; laite hidastuu lämmetessään ennen lämpöarvon muutosta. [P-260930-1]
11. Kevennys, joka voi muuttaa kuvaa, tehdään vain, jos vertailupari ei näytä eroa. Ruudunpäivityksen tai kuvaskaalan muutos kelpaa vasta uuden laitemittauksen jälkeen, eikä liikkeen sulavuus saa heiketä. [R-6.14]
12. Rakennetaan etukäteen: osa valmiina pakettiin aina kun mahdollista (akku, lämpö, odotus). Ämpäristä ladattavan paketin koko ei ole este (ei rajaa); luku omistajalle, asennustiedoston kasvu erikseen. Kävelytarkkuus ei kuulu alkulataukseen. [P-261123-55] [P-261123-54] [P-261123-53]

EI VIKA:
- Kuumailmapallo pyörii 40 fps:llä viileälläkin laitteella.
- Levossa oleva näkymä ei piirrä uusia kuvia.
- Muistiraja ei hylkää keskeneräistä karttaa tai tasoa.

TEKOTAPA:
- Muistimäärät: muisti-tarkka.log, U- ja T-rivit. Simun muistivahti: julkaisija-tyokalut/simu-muistivahti.zsh.
- Lämpö ja akku: 10 min pelijakso laitteella, LampoMittari.
- Muut kortit: kamera, testit, lataus-ja-kaynnistys, mallit-ja-3d, laitteet-ja-simulaattorit.
