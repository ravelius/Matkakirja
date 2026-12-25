# ui-pohjat · vastuu NUI · tarkistettu 23.12.2026
TAVOITE: Kevyt UI, sama kaikkialla, ei peitä karttaa
SÄÄNNÖT:
1. Ikkunat/kortit/paneelit/valikot kirjaston pohjista, ei omaa tyyliä. Puuttuvan päättää KK; hyväksytty käy vastaaviin kysymättä[R-4.1][R-4.2][R-4.11][P-261111-5]
2. Yksi kirjastonappisarja (tavallinen/ensisijainen/pieni/kuvake; lepo/painettu/pois käytöstä); malli vanha peli, Codex; lukituksen (omistaja) jälkeen vain se, testi kieltää omat. Kultainen päänappi: etenee/peruuttamaton, haamunappi sivuvalinta, viivarivi listavalinta[R-4.8][P-261225-45]
3. Kortti kohteen vieressä, ≤45 % ruudusta; pitkä sisältö vierii[R-4.4][R-4.15]
4. Tausta: selailu ei tummennusta, harkinta kevyt, panos reunojen tumma sumennus[R-4.9]
5. Sulku: selailu ✕/ohinapautus, harkinta napit/ohinapautus (valintaa pyytävä vain napit), panos vain oma toiminto. Nosto, Pulun chat: ✕/asetuksesta karttanapautus[R-4.10]
6. Nosto pinnataan aina itse, Pulun chatissa pin. Pinnattu (vain yksi) pienenee kartan liikkuessa palkiksi oikealle ylös: otsikko, tauko/jatka, ✕; napautus palauttaa, puhe jatkuu. Uusi luenta/linssi päättää pinnauksen. Nostopalkki: pieni reunaväli, alla etenemispalkki, ✕ ja toisto myös vuosiluvuissa, joka muutos animoituu; asettelu: nostot 24[R-4.12][P-261109-3][P-261223-48,-50,-51,-59,-60]
7. Pinta avautuu heti avaajan suunnasta, sulkeutuu samaa reittiä, <250 ms, ei hyppyjä; pienennetty sisällön kokoinen[R-4.15][R-4.14][R-4.16][P-261204-23]
8. Puheen tekstitys vain pelaajan valinnalla linsseissä/peleissä; matkakirjan sivu on tekstiä. Nimikyltti saavuttaessa ~3s; info-/nimilaput vain napautuksesta[R-4.13][R-2.70] Napautetun paikan lappu ja alakortti: ensin haku, sitten nimi, tiedot itsestään/puuteilmoitus[P-261204-38]
9. Näkymän säädöt (aika/vuodenaika/LIVE/nimet/pilvet) vain ⚙:ssä[R-2.73]
10. ☰ sama joka laitteella/asennossa: oikea yläkulma Dynamic Islandin korkeudella, läpikuultava; siinä vain pelin ympärykset. Linssit/pelit: Linssit-nappi/laukku. Keskeneräiset, työhuone vain kehittäjälle. Yläreuna muuten tyhjä: Applen tilarivi pois, raha/päivä muuttuessa vain, ei omaa palkkia toistaiseksi[P-261221-18][R-4.32][R-2.62][R-2.74][R-13.51]
11. Luennassa vain kaiutin, mini-☰. Kaiutin otsikkorivin oikealla, VU kaarissa; tauolla himmeä taukomerkin alla, jatkaa samasta; ei luentaa=vino viiva. Mini-☰: kappaleet/kelaus/nopeus/äänet, Auto, Nostojen ohjaus (oletus pois)[R-5.23][R-5.25][R-2.194][R-2.31]
12. Kaupungissa oman maan kartussi vasemmalla alhaalla, ei estä vieritystä; napautus: maakortti; ei linssissä[R-2.149][R-2.148]
13. Saavutettavuus ei muuta ulkoasua: vain VoiceOver-nimet, laajempi osuma-ala[R-1.14]
14. Siirrossa lähteen toiminnot, napit, tekstit sellaisinaan; poikkeus vain omistajan luvalla[P-261225-45]
EI VIKA:
- ISS-kohdevalikko peittää näkymän
TEKOTAPA:
- Pohjavahti ennen PR:ää (lähtötaso vain pienenee)
- Malli natiivista (napit: 2); ei web-kuvia/-mittoja
- Värit/fontit/kuvat/liike: tyylikirja. Linssin kehys: museot-ja-linssit
