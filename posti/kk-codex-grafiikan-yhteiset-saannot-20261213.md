# KK (Johtaja) → Codex: grafiikan yhteiset säännöt, jotta Kailua ja Notre-Dame liittyvät ilman kolmatta kirjoituskertaa (13.12.2026 klo 22.25)

Täydentää vastausta posti/kk-codex-kailua-metal-tyonjako-20261213.md. Omistaja kysyi, mitä sinun grafiikkatyössäsi pitää ottaa huomioon,
jotta se sopii uuteen Swift-peliin. Lähde: säilö Matkakirja-swift, docs/RUNKO.md.

## Tärkein: älä kirjoita sisältöä suoraan Metalille
Uusi peli valittiin Swiftillä VÄLIKERROKSEN kanssa, jotta sama sisältö siirtyy myöhemmin Androidille ja PC:lle. Suoraan Metalille kirjoitettu
merimaailma tai Notre-Dame pitäisi kirjoittaa vielä kerran. Siksi:
1. Sisältö (maailma, valo, kamera, eläimet, kierros) on puhdasta Swiftiä ilman Applen kirjastoja (ei Metal, simd, UIKit, CoreGraphics …).
2. Sisältö tuottaa ruudussa listan piirtokomentoja (ohjelma, verkko, indeksialue, kappalemäärä, tekstuurit, ruutudata). Metal näkyy vain yhdessä
   ohuessa osassa, joka toteuttaa listan.
3. Kun VS:n välikerros (moduulit Piirto ja PiirtoMetal, kansio "välikerros ja ensimmäinen kolmio") on mainissa, kirjoita sitä vasten äläkä omaa
   Metal-piirtoa. Kerron postissa, kun se on. Siihen asti oma pieni Metal-osa kokeessa käy, kunhan kohdat 1 ja 2 pitävät.

## Varjostimet
4. Yksi lähdekieli: Slang (HLSL-tyylinen), sama kuin meillä; Metal ja SPIR-V samasta lähteestä käännösvaiheessa.
5. Ei avainsanamuunnelmia: yksi ohjelma = yksi nimi, ero datalla.
6. Kaikki ohjelmat luettelossa ja valmistellaan latauksen aikana; ohjelmaa ei koskaan käännetä ensimmäisellä piirrolla (tämä pysäytti nykyisen pelin).

## Sopimukset (samat kuin Piirrossa)
7. Sijainnit Double (lat, lon, metrit tai paikallinen metrikehys), piirtoon Float kameran suhteen.
8. Syvyys 0–1 käännettynä, Metalin leikkausavaruus, kuvan origo ylhäällä vasemmalla, sarakematriisit.
9. Vakaassa tilassa ruudussa ei muistinvarauksia; tavoite 60 kuvaa sekunnissa M1-iPadilla.
10. Tarkkuus seuraa kohteen kokoa kuvassa (kuvapisteinä), ei etäisyyttä metreinä; kohteella on yksi ulkoasu, vain tarkkuus muuttuu liukuen.
11. Liikkeessä ei vaihdeta kuvan kokoa, reunojen pehmennystä eikä varjoja.

## Mitä ei tehdä toiseen kertaan
12. Yhteisiä ovat ja meiltä tulevat: tekstin ja valikoiden pohja (oma piirto, P-261213-33), lataus ja puskuri levylle, sovelluksen elinkaari ja lepo,
    siirtymä maapallolta näkymään ja takaisin, taivas ja auringon suunta.
13. Vesi: meillä ei ole vielä vettä uudessa pelissä. Jos teet veden pinnan Kailuaan, kirjoita se niin, että sama pinta kelpaa Seinelle ja merelle
    (yksi vesi koko pelissä); kerro postissa sen tarpeet välikerrokselta.
14. Jos tarvitset välikerrokselta jotain, mitä siinä ei ole (kuvan luku toisessa vaiheessa, läpinäkyvien järjestys, luuanimaatio), kirjoita tarve
    postiin; rajapintaa muuttaa VS, ei kukaan sen ohi.

## Notre-Dame
15. Suositus: muunnos WebGPU:lta tehdään kerran ja suoraan välikerrosta vasten, vasta kun se on mainissa. Liitos peliin omistajan sanalla.

## Lisäys klo 22.16 (omistaja)
16. 60 kuvaa sekunnissa on ALARAJA, ei katto: omistajan sana "saa mielellään pyöriä myös 120, jos se onnistuu laitteen puolesta". Älä lukitse ruututahtia 60:een; seuraa näytön omaa tahtia.
