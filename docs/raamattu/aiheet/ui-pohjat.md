# ui-pohjat · vastuu NUI · tarkistettu 21.12.2026

TAVOITE: Kevyt UI toimii samoin kaikkialla eikä peitä karttaa.

SÄÄNNÖT:
1. Ikkunat, kortit, paneelit ja valikot kootaan kirjaston pohjista, ei omaa tyyliä. Puuttuvan päättää KK; hyväksytty käy vastaaviin kysymättä. [R-4.1] [R-4.2] [R-4.11] [P-261111-5]
2. Kultainen päänappi etenee tai on peruuttamaton, haamunappi sivuvalinta, viivarivi listavalinta. [R-4.8]
3. Kortti on kohteen vieressä ja peittää enintään 45 % ruudusta; pitkä sisältö vierii sisällä. [R-4.4] [R-4.15]
4. Tausta kertoo panoksen: selailussa ei tummennusta, harkinnassa kevyt sumennus, panoksessa reunoilta tumma sumennus. [R-4.9]
5. Selailupinta sulkeutuu ✕:stä ja ohinapautuksesta, harkintapinta napeista ja ohinapautuksesta (valintaa pyytävä vain napeista), panospinta vain omasta toiminnostaan. Nosto ja Pulun chat sulkeutuvat ✕:stä tai asetuksen mukaan kartan napautuksesta. [R-4.10]
6. Nosto pinnataan aina itsestään, Pulun chatissa on pin. Pinnattu (yksi kerrallaan) pienenee kartan liikkuessa palkiksi oikealle ylös: otsikko ja tauko/jatka, napautus palauttaa, ✕ sulkee, puhe jatkuu. Uusi luenta tai linssi päättää pinnauksen. [R-4.12] [P-261109-3]
7. Pinta avautuu heti avaajan suunnasta ja sulkeutuu samaa reittiä; siirtymät alle 250 ms, ei hyppyjä. Pienennetty on sisältönsä kokoinen. [R-4.15] [R-4.14] [R-4.16] [P-261204-23]
8. Puhetta ei tekstitetä, paitsi pelaajan valitsemana linsseissä ja peleissä; matkakirjan sivu on tekstiä, ei tekstitystä. Nimikyltti näkyy saavuttaessa noin 3 s; info- ja nimilaput vain napautuksesta. [R-4.13] [R-2.70] Napautetun paikan lappu ja alakortti: ensin tietojen haku, sitten nimi ja tiedot itsestään; ilman tietoja ilmoitus siitä. [P-261204-38]
9. Näkymän säädöt (aika, vuodenaika, LIVE, nimet, pilvet) ovat vain ⚙:ssä. [R-2.73]
10. ☰ on sama kaikilla laitteilla ja asennoissa: oikeassa yläkulmassa Dynamic Islandin korkeudella, läpikuultava; siinä vain pelin ympärykset. Linssit ja pelit: Linssit-nappi tai laukku. Keskeneräiset ja työhuone vain kehittäjälle. Yläreuna muuten tyhjä: Applen tilarivi pois, raha ja päivä vain muuttuessaan, ei omaa palkkia toistaiseksi. [P-261221-18] [R-4.32] [R-2.62] [R-2.74] [R-13.51]
11. Luennassa näkyy vain kaiutin ja mini-☰. Kaiutin otsikkorivin oikeassa reunassa, VU kaarissa; tauolla himmeä taukomerkin alla, jatkaa samasta; ei luentaa = vino viiva. Mini-☰:ssä kappaleet, kelaus, nopeus, äänet sekä Auto ja Nostojen ohjaus (oletus pois). [R-5.23] [R-5.25] [R-2.194] [R-2.31]
12. Kaupungissa oman maan kartussi on vasemmassa alakulmassa eikä estä vieritystä; napautus avaa maakortin; ei linssissä. [R-2.149] [R-2.148]
13. Saavutettavuusohjeet eivät muuta ulkoasua; vain VoiceOver-nimet ja laajempi osuma-ala. [R-1.14]
EI VIKA:
- ISS-kohdevalikko peittää näkymän.

TEKOTAPA:
- Pohjavahti ennen PR:ää (lähtötaso vain pienenee).
- Malli natiivista; ei web-kuvia eikä -mittoja.
- Värit, fontit, kuvat, liike: tyylikirja. Linssin kehys: museot-ja-linssit.
