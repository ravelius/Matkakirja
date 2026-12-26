# ui-pohjat · vastuu NUI · tarkistettu 26.12.2026
TAVOITE: Kevyt UI, sama kaikkialla, ei peitä karttaa
SÄÄNNÖT:
1. Ikkunat/kortit/paneelit/valikot kirjaston pohjista, ei omaa tyyliä; puuttuvan päättää KK, hyväksytty käy vastaaviin kysymättä[R-4.1][R-4.2][R-4.11][P-261111-5]
2. Yksi kirjaston nappisarja (tavallinen/ensisijainen/pieni/kuvake; lepo/painettu/pois), malli vanha peli [P-261226-7]; omistajan lukittua vain se, testi kieltää omat. Kultainen päänappi etenee/peruuttamaton, haamunappi sivu-, viivarivi listavalinta[R-4.8][P-261225-45]
3. Kortti kohteen vieressä, ≤45% ruutua, pitkä sisältö vierii[R-4.4][R-4.15]
4. Tummennus: selailu ei, harkinta kevyt, panos tumma reunasumennus[R-4.9]
5. Sulku: selailu ✕/ohinapautus, harkinta napit/ohinapautus (valinta vain napit), panos vain oma toiminto; nosto/Pulun chat ✕/asetuksella karttanapautus[R-4.10]
6. Nosto pinnautuu aina, Pulun chatissa pin. Pinnattu (yksi) pienenee palkiksi oikealle ylös kartan liikkuessa (otsikko, tauko/jatka, ✕); napautus palauttaa, puhe jatkuu; uusi luenta/linssi päättää. Nostopalkki: pieni reunaväli, alla etenemispalkki, ✕/toisto myös vuosiluvuissa, muutokset animoituvat, asettelu nostot 24[R-4.12][P-261109-3][P-261223-48,-50,-51,-59,-60]
7. Pinta aukeaa avaajan suunnasta, sulkeutuu samaa tietä <250ms, ei hyppyjä; pienennetty sisällön kokoinen[R-4.15][R-4.14][R-4.16][P-261204-23]
8. Puheen tekstitys vain pelaajan valinnasta (linssit/pelit), matkakirjan sivu tekstiä. Nimikyltti saavuttaessa ~3s, info-/nimilaput vain napautuksesta[R-4.13][R-2.70] Napautetun paikan lappu/alakortti: haku → nimi, tiedot itse/puuteilmoitus[P-261204-38]
9. Säädöt (aika/vuodenaika/LIVE/nimet/pilvet) vain ⚙[R-2.73]
10. ☰ sama joka laitteella/asennossa: oikea yläkulma Dynamic Islandin tasolla, läpikuultava, vain pelin ympärykset. Linssit/pelit: Linssit-nappi/laukku. Keskeneräiset/työhuone vain kehittäjälle. Yläreuna muuten tyhjä: ei Applen tilariviä eikä omaa palkkia toistaiseksi, raha/päivä vain muuttuessa[P-261221-18][R-4.32][R-2.62][R-2.74][R-13.51]
11. Luennassa vain kaiutin (otsikkorivin oikealla, VU kaarissa; tauolla himmeä taukomerkin alla, jatkaa samasta; ei luentaa=vino viiva) ja mini-☰ (kappaleet/kelaus/nopeus/äänet, Auto, Nostojen ohjaus oletus pois)[R-5.23][R-5.25][R-2.194][R-2.31]
12. Kaupungissa oman maan kartussi vas. alakulma, ei estä vieritystä, napautus maakortti, ei linssissä[R-2.149][R-2.148]
13. Saavutettavuus: vain VoiceOver-nimet, laajempi osuma-ala, ulkoasu sama[R-1.14]
14. Siirrossa lähteen toiminnot/napit/tekstit sellaisinaan, poikkeus vain omistajan luvalla[P-261225-45]
15. Kohdekortti, striiminostot kuten vanhassa pelissä: asettelu, koko/paikka, kirjasimet, lihavointi, ääni-/sulkunappi, lähderivi, avautuminen; teksti sama[P-261226-3]
EI VIKA:
- ISS-kohdevalikko peittää näkymän
TEKOTAPA:
- Pohjavahti ennen PR:ää, lähtötaso vain pienenee
- Malli natiivista (napit: 2), ei web-kuvia/-mittoja; värit/fontit/kuvat/liike: tyylikirja; linssin kehys: museot-ja-linssit
