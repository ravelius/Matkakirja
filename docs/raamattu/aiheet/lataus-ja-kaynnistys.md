# lataus-ja-kaynnistys · vastuu NS · tarkistettu 13.12.2026

TAVOITE: Pelaaja ei odota verkkoa kohdassa, jonka peli tiesi tulevan: seuraava vaihe on valmiina.

SÄÄNNÖT:
1. Siirtymällä tiedetään, mitä seuraavaksi voi näkyä; se ladataan edellisen, muutenkin kestävän vaiheen aikana (lento, kortti, luenta). [R-6.12]
2. Intron ja aarrekysymyksen aikana esilataus jatkuu; vastaus ei vapauta ladattua kaupunkia. Alkuzoomaus pehmeä: raskas lataus intron taakse. [R-2.219] [P-261204-31]
3. Valinnan ja lennon aikana kaikki saapumiseen tarvittava; kohdekaupunki, kun kohteet näkyvät tai matka alkaa. [R-6.12]
4. Joutilaana ensin kaupungin isot kuvat, lehdet, puheet, näkyvän alueen linssidata, sitten nopalla saavutettavat kaupungit. Linssi avautuu kaari pienenä ja kaksi ensimmäistä pysäkkiä täysinä. [R-6.12]
5. Asennuspaketissa: koodi, fontit, UI-grafiikka, Pulu, lentokone, efektiäänet, logo, avauskuva, pallon pohja Z0–Z5 ja aloitusnäytön tiedot. [R-6.12]
6. Ei esiladata koko maailman Z9–Z11:tä, muiden kaupunkien wikitekstejä eikä taidemuseota. [R-6.12]
7. Lataus, esilataus, päivitys samoin Wi-Fillä, mobiiliverkossa, datansäästössä: ei kokorajoja, lykkäystä, Wi-Fi-asetusta, kysymyksiä eikä verkkotyyppiehdotuksia. [R-6.1]
8. Sisältöpaketin päivitys taustalla pelaamista estämättä, käyttöön seuraavassa käynnistyksessä tai joutilaana. Asetukset paketin dataa; peli ei käytä asennuspaketin testattua vanhempaa pakettia. [R-6.12] [R-10.14] [R-10.7]
9. Näkyvä lataus ohittaa taustalatauksen; epäonnistunut esilataus uusitaan. Virransäästössä, kuumana joutilas ja ennakoiva lataus pysähtyy. [R-6.13] [R-6.14]
10. Offline-kartat maanosittain tai kaikki, ei maittain: Z8 koko maailmasta, Z9 kaupunkien ympäriltä. [R-2.197] [R-6.12]
11. Latauskuva vain 3D-maailmoihin: koko ruutu myös kierron jälkeen, liike vähäeleinen, kuumailmapallo heiluu selvästi. Muualla pieni palkki todellisesta edistymisestä; näkymä aukeaa valmiina. [R-4.27] [R-4.7] [R-2.82]
12. Esirenderöity video kokonaan ennen kohtausta. [R-4.21]
13. Kohdekaupungit lasketaan pitkälle valmiiksi, ensin Pariisi; muita ei. [P-261120-6]
14. Selain: kirjastot laiskasti vendor-polusta; toistuva kaatuminen: raskaat kerrokset tunniksi pois. [R-2.41] [R-10.18]
15. Aloitusnäkymässä ei esittelynappia; esittely omalla sivullaan. [P-261201-4]
16. Aloitusjulisteen tekstit näkyvät kaikilla laitteilla (myös iPhone); otsikon kirjaimet oikean kokoisia, ei päällekkäin. [P-261202-1] [P-261202-23]
17. Alkuruutu (jatka/aloita alusta) näkyy kokonaan ilman napautusta eikä hidastu versiosta toiseen. [P-261203-11]
18. Kaupungit puskuriin heti kun voidaan, tulevat ensin; Pariisi (~250 Mt) verkosta, eteneminen näkyy, odotuksella yläraja. [P-261213-26] [P-261213-27]

EI VIKA:
- Muiden kaupunkien galleriat ja tarkimmat laatat haetaan katsottaessa.

TEKOTAPA: esilataaja docs/raportit/esilataaja-suunnitelma-20260925.md; osuma% ja verkko-odotus: loki, savuke; palkki: tyylikirja; äänet: media-ja-ampari; offline-tasot: offline.json.

