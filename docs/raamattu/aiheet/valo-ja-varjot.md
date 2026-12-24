# valo-ja-varjot · vastuu VS · tarkistettu 23.12.2026

TAVOITE: Maailma näyttää valokuvalta oikeasta paikasta elokuvan lämmöllä: valo, varjot, sää ja taivas elävät itsestään, ei säätimiä. [KK 9.12.2026]

SÄÄNNÖT:
1. Valolla näkyvä lähde: päivällä aurinko ja taivas, linnassa liekit, kuu, museossa kattovalo. Säteet vain aarteen ilmestyessä hologrammin jälkeen; korostusvalo ennallaan. [R-2.180][R-2.132][P-261117-117][P-261120-9]
3. Omien mallien valo, varjot ja AO leivotaan (malli valaisematta). Museossa ei reaaliaikavarjoja, SSAO:ta, GI:tä; juoksupelissä elävä varjo vain pelaajalla. Kartalla 2D-merkin varjo vain maahan koskevien osien alla. Pariisin 3D: leivotut nurkkavarjot ja luotainverkko. [R-2.93][R-2.133][R-2.177][P-261111-2][R-2.167][P-261202-16]
7. Museon kohdevalon keila tasainen, ei kuumaa kohtaa tai heijastusta teoksesta; seinä terävä pysähdysetäisyydeltä. Kehysten, patsaiden, nurkkien varjot pehmeät. [R-2.132][R-2.133]
8. Sää: oletus selkeä, harvoin lyhyt kuuro pilvien tummuessa, joskus ukkonen, märät kiiltävät kadut, hosteet kevyitä. Vaihtuu tunnelman (nostot), ei oikean sään mukaan. [R-2.99][P-261204-4]
9. Taivas (Pariisin maalattu kaikkialla) ja kaupunki elävät kevyesti: pilvet, usva, liput, savu, välke, linnut. Kaupungissa selvä valosuunta, varjot syvät kuten valokuvissa (varjo/valo näytöllä 0,45–0,55, auringon seinä 210–235) [P-261221-11], pehmeät, latvoilla heikot, kaikille tapa B [P-261208-5][P-261208-30][P-261209-21][P-261209-40], pilvien läikät maassa kiinni; varjoläikät eivät osu nähtävyyksiin eivätkä aukioihinsa, vaan häipyvät pehmeästi alueen reunalla [P-261209-46]; pallokierroksen pysäkillä kohdevalo kuin nostossa. [R-2.100][P-261118-29][P-261118-30][P-261118-35][P-261120-7][P-261202-26]
10. Yö = loppuilta: taivaanrannassa purppuraa, katu-, mainos- ja ikkunavalot; julkisivuvalo pohjapiirroksen mukaan. Kuuron jälkeen ehkä sateenkaari. Pariisin 3D-ilta (kehittäjälle): aurinko laskenut, kajo, taivas valoisa. [R-2.101][P-261129-26][P-261129-27]
11. Nähtävyyksien varjot lasketaan Macilla pintoihin niin, että listojen, pylväiden, kaarien ja syvennysten varjot näkyvät kaikilla; Louvre ensin (ei kaupunki: muisti); lento ja kävely samat. [P-261211-28][P-261224-52]
12. Varjon reuna pehmennetään vain, kun se on kuvassa vähintään noin kuvapisteen; tarkkuus seuraa kokoa kuvassa. [P-261212-2][P-261211-16]
13. Taivaalla näkyy aurinko varjojen suunnassa (toistaiseksi aina sama suunta), kuten vanhan Karttataivas.shader Aurinko; testi vartioi. [P-261219-14]
14. Väri: sävyt ennallaan; tummuus tasojen 2–3 väliin, varjot yli 4; taivaan varjopuoli tummuu horisonttiin; vesivarjossa aallokko näkyy; parikuva ensin [P-261222-15][P-261222-33][P-261222-34]

EI VIKA:
- Notre-Damen kivi kelpaa, sama tapa muihin [P-261223-10].
- Louvren varjoseinä 0,28 (0,45–0,55 ei sido) [P-261223-9].
- Eiffelissä ei omaa kultavaloa tai kimallusta.

TEKOTAPA:
- Sävy pelikuvasta, todetaan laitteelta. Pinnat: materiaalit-ja-pinnat.
