# nollaus-ja-luovutus · vastuu PT · tarkistettu 22.11.2026

TAVOITE: Kevyt konteksti jokaisessa sessiossa; työ jatkuu nollauksen yli katkeamatta, ja seuraaja tietää, mikä on kesken ja missä.

SÄÄNNÖT:
1. Rajat pehmeä–kova tokeneina: Postivahti 130–200 k, PT 200–270 k, KK 180 (ennakko)–200 k, CHAT 330–350 k, NR kokeena 250–300 k, muut 220–250 k; apulainen 170 k. [P-261207-14] [P-261207-11] [R-7.37] [P-261112-15] [P-261202-15] [P-261206-23]
2. Pehmeän rajan yli ei uutta isoa tehtävää; nollaus ensimmäisellä tauolla, viimeistään kovalla. Ajon päälle ei nollata; kovan rajan saa ylittää ajon loppuun. [R-7.37]
3. Jokainen nollaa itsensä ilman lupaa samassa vuorossa: luovutus tiedostoksi luovutuskansioon (ei työpuuta, haaraa eikä PR:ää); KK:lla ja PT:llä keskustelun tallenne; luovutustiedosto on merkki Postivahdille, ei viestiä; nollaus. KK kertoo omistajalle ennen nollausta (CHAT nollautuu ilman merkkejä). [P-261104-6] [P-261111-5] [P-261112-10] [P-261117-18] [P-261120-28] [P-261128-32]
4. Odotan nollausta ei ole sallittu lopputila. Estävä jonoviesti käsitellään ja nollataan heti. [P-261105-6] [R-7.37]
5. Postivahti lähettää aloitusviestin nollausvahdin rivistä alle minuutissa ja kirjaa sen (ei viestiä PT:lle). Nollauksen jälkeen roolille ei lähetetä muuta ennen aloitusviestiä; tauon aikana nollatulle heti taukoviesti. [R-7.37] [R-7.23] [P-261125-3]
6. Etäohjaus pysyy päällä nollauksen yli; Postivahti kytkee pudonneen aloitusviestissä. Tyhjennys, kun rooli lepää, jono tyhjä; yli 10 min = nollausvahdin rivi PT:lle. Uusi sessio käynnistää omat odottajansa. [R-7.37] [P-261114-10] [P-261122-29] [P-261125-3]
7. Aloituksessa luetaan vain oma luovutus, omat aihekortit ja työlistan oma rivi, ei oman edellisen session jsonl-lokia; Raamattua haulla. Tavoite ≤ 150 k. [P-261207-9] [P-261112-9] [P-261112-15] [R-7.22]
8. Luovutus ≤ 8 kt: haara, commit, ajot, odottavat päätökset, seuraava askel; ei valmista, peruttua eikä historiaa. [P-261112-9] [R-7.24]
9. MEMORY.md ≤ 3 kt; Postivahti mittaa, ylitys arkistoon samana päivänä (PT). [P-261112-9] [R-7.22]
10. Vahdin muistutus on käsky; Postivahti käskee kovan rajan ylittäjän nollautumaan. PT:n 270 k on pakkonollaus; 20 min ilman luovutusta → KK. [R-7.37]
11. Ei tiivistystä eikä edellisen jatkamista. [R-7.37]
12. Tuloste ≤ 4000 merkkiä; koodi sed -n kapeasti tai grep -n, ei samaa kohtaa uudelleen; testi- ja käännöstulosteesta vain virheet ja yhteenveto. Laaja luku Sonnet-apulaiselle, vastaus ≤ 25 riviä; katto 8000. Kuvat ≤ 1000 px. PT nollautuu raskaan kertatyön jälkeen. [P-261207-9] [R-7.37] [P-261109-5] [P-261128-31]
13. Puuttuvan roolisession PT luo ja irrottaa. [R-12.22]

EI VIKA:
- Postivahti ei nollaa muita sessioita.

TEKOTAPA:
- Luovutus /Users/Shared/Claude/luovutukset/<rooli>-<pvm>-<aika>.md; KK:lla keskustelukanava/aloitus.md.
- Tallenne tools/tallenna-keskustelu.py; aloitusviestit Matkakirja-posti/NOLLAUS.md.
- Koot tarkista-tiedostokoot.sh; tilinvaihto: tilit-ja-kiintio.

