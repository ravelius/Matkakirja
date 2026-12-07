# nollaus-ja-luovutus · vastuu PT · tarkistettu 22.11.2026

TAVOITE: Kevyt konteksti joka sessiossa; työ jatkuu nollauksen yli; seuraaja tietää, mikä on kesken ja missä.

SÄÄNNÖT:
1. Rajat pehmeä–kova (tokenit): Postivahti 130–200 k, PT 200–270 k, KK 180 (ennakko)–200 k, CHAT 330–350 k, NR kokeena 250–300 k, muut 220–250 k; apulainen 170 k. [P-261207-14] [P-261207-11] [R-7.37] [P-261112-15] [P-261202-15] [P-261206-23]
2. Pehmeän rajan yli ei uutta isoa tehtävää; nollaus ensi tauolla, viimeistään kovalla; ajo viedään loppuun (kova raja saa ylittyä). [R-7.37]
3. Jokainen nollaa itsensä luvatta samassa vuorossa: luovutustiedosto luovutuskansioon (ei haaraa, ei PR:ää; se on Postivahdin merkki, ei viestiä); KK:lla ja PT:llä myös tallenne; nollaus. KK kertoo omistajalle ennen nollausta (CHAT nollautuu merkeittä). [P-261104-6] [P-261111-5] [P-261112-10] [P-261117-18] [P-261120-28] [P-261128-32]
4. 'Odotan nollausta' ei ole lopputila; estävä jonoviesti käsitellään ja nollataan heti. [P-261105-6] [R-7.37]
5. Postivahti lähettää aloitusviestin nollausvahdin rivistä alle minuutissa ja kirjaa sen (ei viestiä PT:lle); ennen sitä nollatulle ei muuta, tauolla heti taukoviesti. [R-7.37] [R-7.23] [P-261125-3]
6. Etäohjaus pysyy päällä nollauksen yli; Postivahti kytkee pudonneen aloitusviestissä. Tyhjennys, kun rooli lepää, jono tyhjä; yli 10 min → nollausvahdin rivi PT:lle. Uusi sessio käynnistää odottajansa. [R-7.37] [P-261114-10] [P-261122-29] [P-261125-3]
7. Aloituksessa vain oma luovutus, omat aihekortit ja työlistan oma rivi (ei edellisen jsonl-lokia); Raamattu haulla. Tavoite ≤ 150 k. [P-261207-9] [P-261112-9] [P-261112-15] [R-7.22]
8. Luovutus ≤ 8 kt: haara, commit, ajot, odottavat ja purkamattomat päätökset (KK ja PT), seuraava askel; ei valmista, peruttua, historiaa. [P-261112-9] [R-7.24] [P-261207-50]
9. MEMORY.md ≤ 3 kt; Postivahti mittaa, ylitys arkistoon samana päivänä (PT). keskustelukanava/tila-nyt.md: 2 vrk (vanhemmat arkisto/), rivi ≤ 400 merkkiä, loput tiedostoon; pienet-viat.md: tehdyt arkistoon; päätöslokista vain hae tai grep -n P-tunnus. [P-261112-9] [R-7.22] [P-261207-70]
10. Vahdin muistutus on käsky; Postivahti käskee kovan rajan ylittäjän nollaukseen. PT:n 270 k on pakkonollaus; 20 min ilman luovutusta → KK. [R-7.37]
11. Ei tiivistystä, ei edellisen jatkamista. [R-7.37]
12. Tuloste ≤ 4000 merkkiä; koodi kapeasti (sed -n, grep -n), sama kohta kerran; testeistä ja käännöksistä vain virheet ja yhteenveto. Laaja luku Sonnet-apulaiselle, vastaus ≤ 25 riviä, katto 8000. Kuvat ≤ 1000 px. PT nollautuu raskaan kertatyön perään. [P-261207-9] [R-7.37] [P-261109-5] [P-261128-31]
13. PT luo ja irrottaa puuttuvan roolisession. [R-12.22]

EI VIKA:
- Postivahti ei nollaa muita sessioita.

TEKOTAPA:
- Luovutus /Users/Shared/Claude/luovutukset/<rooli>-<pvm>-<aika>.md; KK:lla keskustelukanava/aloitus.md.
- Tallenne tools/tallenna-keskustelu.py; aloitusviestit Matkakirja-posti/NOLLAUS.md.
- Koot tarkista-tiedostokoot.sh.

