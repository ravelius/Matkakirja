# kone-ja-levy · vastuu PT · tarkistettu 27.11.2026

TAVOITE: Kone on aina täydessä käytössä, ellei omistaja erikseen kiellä. Levyllä on väljästi tilaa, eikä siivous hävitä mitään.

SÄÄNNÖT:
1. Ajot, paistot, käännökset täydellä teholla kellosta riippumatta, myös omistajan ollessa koneella. Ei GUI-automaatiota hänen näytölleen; ajot optimoitu. [P-261125-30] [P-261130-5] [P-261125-25] [R-12.13]
2. Ei alennettua prioriteettia. Rinnakkaisten ajojen määrä vain koneen muistista ja mittauksen pätevyydestä (JU); paisto, kun muisti ja käännöslukko vapaina. Kuvattoman ajon saa ajaa pienellä tarkkuudella, jos se tuo kolmannen rinnakkaisen. [P-261125-30] [P-261129-28] [R-12.12]
3. Mittausikkunassa ei pushata eikä ajeta savukkeita; commit odottaa paikallisena. [R-12.13]
4. Toisen prosessia ei pysäytetä jumissakaan; prioriteetin saa laskea, pid sen omistajalle. [R-12.13]
5. Salasanaton sudo kattaa vain neljä huoltokomentoa, ja uuden lisää vain omistaja. Komento ajetaan yksin sallintarivin muodossa. [R-12.11]
6. Vapaata riittää 110 Gi; 150 Gi:tä ei tavoitella. [P-261115-2] Alle 100 Gi: rivi PT:lle; alle 20 Gi: ei aloiteta käännöksiä, Mac-ajoja, paistoja. [R-12.19]
7. Käynnistyslevyllä vain päivän työ; työaineisto, työkalut ja välimuistit T7:n koodaus-kansiossa, ei juuressa; pysyvä arkisto NAS:lla ilman linkkejä. Uusi suoraan sinne. [P-261127-6] [R-12.19]
8. Tarpeeton aineisto poistetaan; NAS:lle siirretään vain se, mitä ei saa takaisin tai jonka hankinta on kallis. Siirrossa alkuperäinen lähtee vasta, kun koko ja tarkistussumma täsmäävät. Poistetusta kansiosta rivi _levy-lokiin (nimi, Gi). Scratchpad 60 min session jälkeen. Työpuun poistaa vain PT: puhdas, ei prosessia, 1 h hiljaa (kärki junassa tai mainissa ja natiivi-backupissa) tai 48 h; koehaaran kärki varmuuskopiossa; `git worktree remove` ilman --forcea, haara jää, rivi _levy/tyopuut-poistettu-*.tsv:hen. [P-261127-5] [P-261109-6] [R-12.19] [P-261115-13] [P-261115-15] [P-261116-1] [P-261118-6] [P-261122-40] [P-261123-71]
9. Kansion siirtää sen omistava rooli; käytössä olevaa käännöstä, jonon kohdetta tai toisen roolin appia ei siirretä. [R-12.19] [R-12.9]
10. Toisen työkalun NAS-kansioon ei kirjoiteta. [R-12.19]
11. Käännöskansiossa kaksi uusinta ja käytössä oleva appi; lokikansioon kuvat, konsoli, raportti, uusin appi. [R-12.19]
12. Natiivikoodi GitHub-peiliin tunneittain, NAS:lle öisin; kuntotarkastus valvoo ikää. Ajastuksia muuttaa vain KK; tiedostoja ei siirretä linkeiksi. [P-261112-14]
13. KK suunnittelee ja yhdistää koneajot (yksi ajo laitetta kohden): tehtävässä KONETYÖ-rivi (laji, paino, arvio), raskaita kerrallaan yksi, kevyttä rinnalla; katsauksessa 'kone tyhjänä n min' ja 'ruuhkia n'. Tarkistusajot yöllä. [P-261125-32] [P-261120-4]

EI VIKA:
- Vapaan tilan nopea pudotus voi olla swap.
- Siirretyn kansion paikalla linkki T7:lle.

TEKOTAPA:
- Siirrot tools/levy/ika_kartoitus.py, siirra_t7.py; yösiivous simu_yosiivous.py.
- Ennen GPU-työtä tools/gpu-vapaa.sh.
