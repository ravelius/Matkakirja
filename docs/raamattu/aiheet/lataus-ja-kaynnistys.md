# lataus-ja-kaynnistys · vastuu NS · tarkistettu 2.12.2026

TAVOITE: Pelaaja ei odota verkkoa kohdassa, jonka peli tiesi tulevan: seuraava vaihe on ladattu, kun sinne tullaan.

SÄÄNNÖT:
1. Jokaisella siirtymällä tiedetään, mitä seuraavaksi voi näkyä; se ladataan edellisen, muutenkin kestävän vaiheen aikana (lento, kortti, luenta). [R-6.12]
2. Intron ja aarrekysymyksen aikana esilataus jatkuu; vastaus ei vapauta ladattua kaupunkia. [R-2.219]
3. Valinnan ja lennon aikana ladataan kaikki saapumiseen tarvittava; kohdekaupunki, kun kohteet näkyvät tai matka alkaa. [R-6.12]
4. Joutilaana ensin tämän kaupungin isot kuvat, lehdet, puheet ja näkyvän alueen linssidata, sitten nopalla saavutettavat kaupungit. Linssi avautuu kaari pienenä ja kaksi ensimmäistä pysäkkiä täysinä. [R-6.12]
5. Asennuspaketissa: koodi, fontit, UI-grafiikka, Pulu, lentokone, efektiäänet, logo, avauskuva, pallon pohja Z0–Z5 ja aloitusnäytön tiedot. [R-6.12]
6. Ei esiladata koko maailman Z9–Z11:tä, muiden kaupunkien wikitekstejä (galleriat: EI VIKA) eikä taidemuseota. [R-6.12]
7. Lataus, esilataus ja päivitys samoin Wi-Fillä, mobiiliverkossa ja datansäästössä: ei kokorajoja, lykkäystä, Wi-Fi-asetusta, kysymyksiä eikä verkkotyyppejä erottelevia ehdotuksia. [R-6.1]
8. Sisältöpaketin päivitys haetaan taustalla pelaamista estämättä, käyttöön seuraavassa käynnistyksessä tai joutilaana. Asetukset ovat paketin dataa, eikä peli käytä asennuspaketin testattua vanhempaa pakettia. [R-6.12] [R-10.14] [R-10.7]
9. Näkyvä lataus ohittaa taustalatauksen; epäonnistunut esilataus uusitaan. Virransäästössä ja kuumana joutilas ja ennakoiva lataus pysähtyy. [R-6.13] [R-6.14]
10. Offline-kartat maanosittain tai kaikki, ei maittain: Z8 koko maailmasta, Z9 kaupunkien ympäriltä. [R-2.197] [R-6.12]
11. Latauskuva vain 3D-maailmoihin: täyttää ruudun myös kierron jälkeen, liike vähäeleinen, kuumailmapallo heiluu selvästi. Muualla lataus pienenä palkkina todellisesta edistymisestä; näkymä aukeaa valmiina. [R-4.27] [R-4.7] [R-2.82]
12. Esirenderöity video ladataan kokonaan ennen kohtausta. [R-4.21]
13. Kohdekaupungit lasketaan etukäteen mahdollisimman valmiiksi, ensin Pariisi; muita ei. [P-261120-6]
14. Selain: kirjastot laiskasti vendor-polusta; toistuva kaatuminen: raskaat kerrokset tunniksi pois. [R-2.41] [R-10.18]
15. Aloitusnäkymässä ei pelin esittelynappia; esittely omalla sivullaan. [P-261201-4]
16. Aloitusnäkymän julisteen tekstit näkyvät kaikilla laitteilla (myös iPhone); otsikon kirjaimet oikean kokoisia, ei päällekkäin. [P-261202-1] [P-261202-23]
17. Alkuruutu (jatka / aloita alusta) näkyy kokonaan ilman napautusta eikä hidastu versiosta toiseen. [P-261203-11]

EI VIKA:
- Muiden kaupunkien galleriat ja tarkimmat laatat haetaan katsottaessa.

TEKOTAPA:
- Esilataaja: docs/raportit/esilataaja-suunnitelma-20260925.md.
- Osumaprosentti ja verkko-odotus vaiheittain: loki, savuke.
- Palkki: tyylikirja. Äänet: media-ja-ampari.
- Offline-karttojen tasot: palvelimen offline.json.

