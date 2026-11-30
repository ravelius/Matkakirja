# nollaus-ja-luovutus · vastuu PT · tarkistettu 22.11.2026

TAVOITE: Kevyt konteksti jokaisessa sessiossa; työ jatkuu nollauksen yli katkeamatta, ja seuraaja tietää, mikä on kesken ja missä.

SÄÄNNÖT:
1. Rajat pehmeä–kova: Postivahti 20–30 %, PT 30–40 %, KK 30 %; muut roolit aloituksen lukema +15 / +25 %-yks., kunnes aloitus ≤ 15 %. [R-7.37] [P-261112-15]
2. Pehmeän rajan yli ei aloiteta uutta isoa tehtävää, ja nollaus ensimmäisellä luontevalla tauolla, viimeistään kovalla. Ajon päälle ei nollata; kovan rajan saa ylittää ajon loppuun. [R-7.37]
3. Jokainen nollaa itsensä ilman lupaa samassa vuorossa: luovutus tiedostoksi yhteiseen luovutuskansioon ilman työpuuta, haaraa tai PR:ää; KK:lla ja PT:llä keskustelun tallenne; luovutustiedosto on merkki Postivahdille, ei viestiä; nollaus. KK kertoo omistajalle omana vuoronaan ennen nollauksen aloittamista, että keskustelu nollataan seuraavaksi (CHAT NOLLAUTUU ilman merkkejä). [P-261104-6] [P-261111-5] [P-261112-10] [P-261117-18] [P-261120-28] [P-261128-32]
4. Odotan nollausta ei ole sallittu lopputila. Nollauksen estävä jonoviesti käsitellään ja nollataan heti. [P-261105-6] [R-7.37]
5. Postivahti lähettää aloitusviestin nollausvahdin rivistä alle minuutissa ja kirjaa sen tiedostoon (ei viestiä PT:lle). Nollauksen jälkeen roolille ei lähetetä muuta ennen aloitusviestiä; tauon aikana nollatulle heti taukoviesti. [R-7.37] [R-7.23] [P-261125-3]
6. Etäohjaus pysyy päällä nollauksen yli; Postivahti katsoo sen vain aloitusviestissä ja kytkee pudonneen. Tyhjennys onnistuu, kun rooli lepää eikä jonossa ole viestiä; yli 10 min tyhjentymättä = nollausvahdin rivi PT:lle. Uusi sessio käynnistää omat odottajansa. [R-7.37] [P-261114-10] [P-261122-29] [P-261125-3]
7. Aloituksessa luetaan vain oma luovutus, omat aihekortit ja työlistan oma rivi; Raamattua haulla. Tavoite ≤ 15 %. [P-261112-9] [P-261112-15] [R-7.22]
8. Luovutus ≤ 8 kt: haara, commit, ajot, odottavat päätökset, seuraava askel; ei valmista, peruttua eikä historiaa. [P-261112-9] [R-7.24]
9. MEMORY.md ≤ 3 kt; Postivahti mittaa, ylitys arkistoon samana päivänä (PT). [P-261112-9] [R-7.22]
10. Kontekstivahdin muistutus on käsky. Postivahti käskee kovan rajan ylittäneen nollautumaan; PT:llä 40 % on pakkonollaus, ja 20 min ilman luovutusta asian ottaa KK. [R-7.37]
11. Ei tiivistystä eikä edellisen jatkamista. [R-7.37]
12. Lukukomennon tuloste ≤ 4000 merkkiä (| cut -c 1-300 | head); laaja luku Sonnet-apulaiselle, vastaus ≤ 25 riviä; tekninen katto 8000. Kuvat ≤ 1000 px. PT nollautuu heti raskaan kertatyön jälkeen. [R-7.37] [P-261109-5] [P-261128-31]
13. Puuttuvan roolisession PT luo ja irrottaa omaksi istunnokseen. [R-12.22]

EI VIKA:
- Postivahti ei nollaa muita sessioita.

TEKOTAPA:
- Luovutus /Users/Shared/Claude/luovutukset/<rooli>-<pvm>-<aika>.md; KK:lla keskustelukanava/aloitus.md.
- Tallenne tools/tallenna-keskustelu.py; aloitusviestit Matkakirja-posti/NOLLAUS.md.
- Koot tools/tarkista-tiedostokoot.sh. Tilinvaihto: tilit-ja-kiintio.

