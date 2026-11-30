# kone-ja-levy · vastuu PT · tarkistettu 30.11.2026

TAVOITE: Kone täydessä käytössä, ellei omistaja kiellä. Levyllä väljästi tilaa, siivous ei hävitä mitään.

SÄÄNNÖT:
1. Ajot, paistot, käännökset täydellä teholla kellon ympäri, myös omistajan ollessa koneella. Ei GUI-automaatiota hänen näytölleen; ajot optimoitu. Kun omistaja tarvitsee koneen, ajot väistävät (nice 20, konekatto) ja Macin nopeusmittaukset odottavat vapautusta. [P-261125-30] [P-261130-5] [P-261130-6] [P-261125-25] [R-12.13]
2. Muuten ei alennettua prioriteettia. Rinnakkaisajojen määrä vain muistista ja mittauksen pätevyydestä (JU); paisto, kun muisti ja käännöslukko vapaina. Kuvattoman ajon tarkkuus saa olla pieni, jos se tuo kolmannen rinnakkaisen. [P-261125-30] [P-261129-28] [R-12.12]
3. Mittausikkunassa ei pushata eikä ajeta savukkeita; commit jää paikalliseksi. [R-12.13]
4. Toisen prosessia ei pysäytetä jumissakaan; prioriteetin saa laskea, pid omistajalle. [R-12.13]
5. Salasanaton sudo: vain neljä huoltokomentoa, uuden lisää vain omistaja; komento yksin sallintarivin muodossa. [R-12.11]
6. Vapaata riittää 110 Gi, ei 150:tä. [P-261115-2] Alle 100 Gi: rivi PT:lle; alle 20 Gi: ei käännöksiä, Mac-ajoja, paistoja. [R-12.19]
7. Käynnistyslevyllä vain päivän työ; aineisto, työkalut, välimuistit T7:n koodaus-kansiossa, ei juuressa; pysyvä arkisto NAS:lla ilman linkkejä. Uusi suoraan sinne. [P-261127-6] [R-12.19]
8. Tarpeeton poistetaan; NAS:lle vain korvaamaton tai kallis. Alkuperäinen lähtee vasta koon ja tarkistussumman täsmättyä. Poistosta rivi _levy-lokiin (nimi, Gi). Scratchpad 60 min session jälkeen. Työpuun poistaa vain PT: puhdas, ei prosessia, 1 h hiljaa (kärki junassa tai mainissa ja backupissa) tai 48 h; koehaaran kärki varmuuskopiossa; alle 110 Gi heti roolin luvalla, jos kärki nyt backupissa eikä odottava ajo tai yötilaus osoita puuhun; git worktree remove ilman --forcea, haara jää, rivi _levy/tyopuut-poistettu-*.tsv:hen. [P-261127-5] [P-261109-6] [R-12.19] [P-261115-13] [P-261115-15] [P-261116-1] [P-261118-6] [P-261122-40] [P-261123-71] [P-261130-14]
9. Kansion siirtää sen rooli; käytössä olevaa käännöstä, jonon kohdetta tai toisen roolin appia ei siirretä. [R-12.19] [R-12.9]
10. Toisen työkalun NAS-kansioon ei kirjoiteta. [R-12.19]
11. Käännöskansiossa kaksi uusinta ja käytössä oleva appi; lokikansioon kuvat, konsoli, raportti, uusin appi. [R-12.19]
12. Natiivikoodi GitHub-peiliin tunneittain, NAS:lle öisin; kuntotarkastus valvoo ikää. Ajastuksia muuttaa vain KK; tiedostoja ei siirretä linkeiksi. [P-261112-14]
13. KK yhdistää koneajot (yksi/laite): KONETYÖ-rivi (laji, paino, arvio), raskaita yksi kerrallaan, kevyttä rinnalla; katsauksessa 'kone tyhjänä n min', 'ruuhkia n'. Tarkistusajot yöllä. [P-261125-32] [P-261120-4]

EI VIKA:
- Tilan nopea pudotus voi olla swap.
- Siirretyn kansion paikalla T7-linkki.

TEKOTAPA:
- Siirrot tools/levy/ika_kartoitus.py, siirra_t7.py; yöllä simu_yosiivous.py.
- Ennen GPU-työtä tools/gpu-vapaa.sh.
