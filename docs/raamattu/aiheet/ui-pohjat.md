# ui-pohjat · vastuu NUI · tarkistettu 23.12.2026

TAVOITE: Kevyt UI toimii samoin kaikkialla eikä peitä karttaa.

SÄÄNNÖT:
1. Ikkunat, kortit, paneelit ja valikot kootaan kirjaston pohjista, ei omaa tyyliä. Puuttuvan päättää KK; hyväksytty käy vastaaviin kysymättä. [R-4.1] [R-4.2] [R-4.11] [P-261111-5]
2. Kultainen päänappi etenee tai on peruuttamaton, haamunappi sivuvalinta, viivarivi listavalinta. [R-4.8]
3. Kortti kohteen vieressä, peittää ≤ 45 % ruudusta; pitkä sisältö vierii sisällä. [R-4.4] [R-4.15]
4. Tausta: selailussa ei tummennusta, harkinnassa kevyt, panoksessa reunoilta tumma sumennus. [R-4.9]
5. Sulkeminen: selailupinta ✕ ja ohinapautus, harkintapinta napit ja ohinapautus (valintaa pyytävä vain napit), panospinta vain oma toiminto. Nosto ja Pulun chat: ✕ tai asetuksen mukaan kartan napautus. [R-4.10]
6. Nosto pinnataan aina itsestään, Pulun chatissa on pin. Pinnattu (vain yksi) pienenee kartan liikkuessa palkiksi oikealle ylös: otsikko, tauko/jatka, ✕; napautus palauttaa, puhe jatkuu. Uusi luenta tai linssi päättää pinnauksen. Nostopalkki: pieni väli reunoihin, alla etenemispalkki, ✕ ja toisto myös vuosiluvuissa, vanhan pelin läpikuultava pohja, joka muutos animoituu. [R-4.12] [P-261109-3] [P-261223-48, -50, -51, -59]
7. Pinta avautuu heti avaajan suunnasta, sulkeutuu samaa reittiä, alle 250 ms, ei hyppyjä. Pienennetty sisältönsä kokoinen. [R-4.15] [R-4.14] [R-4.16] [P-261204-23]
8. Puheen tekstitys vain pelaajan valitsemana linsseissä ja peleissä; matkakirjan sivu on tekstiä. Nimikyltti saavuttaessa noin 3 s; info- ja nimilaput vain napautuksesta. [R-4.13] [R-2.70] Napautetun paikan lappu ja alakortti: ensin haku, sitten nimi ja tiedot itsestään tai ilmoitus puuttumisesta. [P-261204-38]
9. Näkymän säädöt (aika, vuodenaika, LIVE, nimet, pilvet) ovat vain ⚙:ssä. [R-2.73]
10. ☰ on sama kaikilla laitteilla ja asennoissa: oikeassa yläkulmassa Dynamic Islandin korkeudella, läpikuultava; siinä vain pelin ympärykset. Linssit ja pelit: Linssit-nappi tai laukku. Keskeneräiset ja työhuone vain kehittäjälle. Yläreuna muuten tyhjä: Applen tilarivi pois, raha ja päivä vain muuttuessaan, ei omaa palkkia toistaiseksi. [P-261221-18] [R-4.32] [R-2.62] [R-2.74] [R-13.51]
11. Luennassa näkyy vain kaiutin ja mini-☰. Kaiutin otsikkorivin oikeassa reunassa, VU kaarissa; tauolla himmeä taukomerkin alla, jatkaa samasta; ei luentaa = vino viiva. Mini-☰:ssä kappaleet, kelaus, nopeus, äänet sekä Auto ja Nostojen ohjaus (oletus pois). [R-5.23] [R-5.25] [R-2.194] [R-2.31]
12. Kaupungissa oman maan kartussi vasemmassa alakulmassa, ei estä vieritystä; napautus avaa maakortin; ei linssissä. [R-2.149] [R-2.148]
13. Saavutettavuus ei muuta ulkoasua: vain VoiceOver-nimet ja laajempi osuma-ala. [R-1.14]
EI VIKA:
- ISS-kohdevalikko peittää näkymän.

TEKOTAPA:
- Pohjavahti ennen PR:ää (lähtötaso vain pienenee).
- Malli natiivista; ei web-kuvia eikä -mittoja.
- Värit, fontit, kuvat, liike: tyylikirja. Linssin kehys: museot-ja-linssit.
