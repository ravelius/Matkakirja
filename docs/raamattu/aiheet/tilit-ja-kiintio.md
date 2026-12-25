# tilit-ja-kiintio · vastuu PT · tarkistettu 25.12.2026

TAVOITE: Peli etenee joka päivä, myös tilinvaihdossa. Kevyin riittävä malli.

SÄÄNNÖT:
1. Omistajan tilit vuorotellen, kukin ~1,5 vrk. [P-261207-37][P-261110-10][P-261128-21][P-261128-25] Rajalla siirtoprompti, käsky lopettaa ja tallentaa; kaikki seisovat: tieto omistajalle, hän vaihtaa. [P-261224-26] Julkaisu vain omistajan sanalla, ei 97 %:n linkkiä. [P-261205-4]
2. Hillitty heti [P-261225-21]; päätili ~4 %/h la 12 asti; >4,5 kahdesti: KK [P-261225-36]. Muuten viikkoraja ei hidasta, ellei omistaja pyydä. [P-261224-16] Roolilla kaksi tehtävää, yksi apulainen; vain vikoja ja sujuvuutta, ei uutta grafiikkaa, ominaisuuksia. Ei tiedoksi-kopioita, välitysviestejä. [P-261111-11][P-261125-12][P-261201-36][P-261201-38][P-261204-36][P-261207-63]
3. Ennen rajaa prompti valmiiksi, ei luovutuksia. Raja: päätili 90 % [P-261225-36], me 98 % [P-261225-28], muut 96 % [P-261225-17][P-261224-32][P-261224-56]. [P-261113-15][P-261118-1][P-261118-3][P-261201-19][P-261207-5] Omistajan nimeämä vaihto heti. [P-261209-27][P-261219-5][P-261221-1][P-261221-5]
4. Omistaja kertoo vaihdon PT:lle (siirtoprompti.md); PT antaa aloitusohjeen. [R-12.23][P-261128-26][P-261201-17][P-261201-18][P-261201-20][P-261201-21][P-261201-24]
5. Käyttöraja kysytään vain tilinvaihdossa. [R-12.21]
6. Vanhat sessiot jatkavat nollattuina, muuten arkistoon ja uudet. [R-12.23]
7. Sallinnat ja hookit palautetaan, avaimia ei kysytä; tililtä toiselle vain kirjatut luvat. Lokiin. [R-12.23][P-261117-59]
8. Lopuksi tarkistus, ohjeiden koe; rivi KK:lle. [R-12.23]
9. Opus enintään high [P-261225-19][P-261207-10][P-261222-9]; NS, JU, PT medium [P-261207-60], LAV medium kokeena [P-261221-26]. Lisäsessiot lepoon [P-261225-27]. Postivahti, Sisältökirjuri, Laitetestaaja, Äänittäjä Sonnetilla. [R-7.9][R-7.4][P-261123-67]
10. Max vain uuden suunnitteluun ja vaikeaan juurisyyhyn. JU high vain CI-vikaan. [R-7.9]
11. KK:n mallin ja tason valitsee omistaja; taso pysyy nollauksissa. [P-261111-12][P-261116-17]
12. Unity-komentorivi vain NS:n kautta; uudet lisäosat, pilvisessiot vain omistajan luvalla. [R-7.13]
13. Tilauksen käyttö ei ole ostamista. Generointiluvat: omistajan-kanssa, grafiikan-tuotanto. [R-12.24]
14. Omistajan pyytämien korjausten julkaisuun asti 90 % ei pysäytä eikä vaihda tiliä. [P-261119-34]
15. Säästö: rajattu tuloste, haku Sonnetilla, turhat taidot pois. [P-261202-18][P-261202-19][P-261202-20] Herätys yksitellen [P-261208-3]. Kulutusvahti (4/vrk) vie hukat KK:lle; SUUNNITTELU vain uuteen ja vaikeaan, rutiini Sonnetilla. [P-261216-2][P-261214-4][P-261208-38]
16. Vaihto: tilinvaihto.md 0.6 [P-261224-37][P-261224-34][P-261224-35]; katto 3 26.12. [P-261224-26][P-261224-30][P-261218-8][P-261219-1]
17. Asennussivulla tilit: viikko-%, nollaus ja aikaa siihen (tilit-kaytto.json). [P-261225-33]

EI VIKA:
- Täysi tahti viikon lopulla.

TEKOTAPA:
- Menettely, roolit: docs/tilinvaihto.md. Puhtaus: tools/tyotavat/tilinvaihto-valmis.mjs.
- Mallit ja tunnukset: osoitekirja.

