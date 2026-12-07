# tilit-ja-kiintio · vastuu PT · tarkistettu 2.12.2026

TAVOITE: Peli etenee joka päivä, eikä tilin vaihto katkaise työtä. Kevyin riittävä malli venyttää kiintiötä.

SÄÄNNÖT:
1. Omistajan tilit vuorotellen, kukin n. 1,5 vrk. [P-261207-37] [P-261110-10] [P-261128-21] [P-261128-25] Joka tilillä sama tapa: 99 %:ssa kaikki sessiot lopettavat ja tili vaihdetaan; tiliä ei tiedetä etukäteen. [P-261130-11] [P-261201-16] [P-261205-7] Julkaisu vain omistajan sanalla, ei 97 %:n linkkiä. [P-261205-4]
2. Viikkoraja ei hidasta, ellei omistaja pyydä (silloin vain nimetty työ). 5 h:n nollauduttua normaali tahti: roolilla kaksi tehtävää, yksi apulainen kerrallaan; vain vikojen korjausta ja sujuvuutta, ei uutta grafiikkaa eikä ominaisuuksia. Ei tiedoksi-kopioita eikä välitysviestejä. [P-261111-11] [P-261125-12] [P-261201-36] [P-261201-38] [P-261204-36] [P-261207-63]
3. Vaihtoa ei valmistella eikä rooleja luovuteta ennen rajaa. Rajat: samireivinen@gmail.com 85 %, sami.reivinen@vvi.fi 98 %. [P-261113-15] [P-261118-1] [P-261118-3] [P-261201-19] [P-261207-5] [P-261207-63]
4. Omistaja kertoo PT:lle kahdella sanalla tilin vaihtuneen (siirtoprompti.md); ei kirjautumisohjeita. PT antaa aloitusohjeen. [R-12.23] [P-261128-26] [P-261201-17] [P-261201-18] [P-261201-20] [P-261201-21] [P-261201-24]
5. Uuden tilin käyttöraja kysytään vain tilinvaihdossa. [R-12.21]
6. Vanhat sessiot jatkavat nollattuina; muuten uudet, vanhat arkistoon. [R-12.23]
7. Sallinnat ja hookit palautetaan, avaimia ei kysytä, tilin yli siirtyvät vain kirjatut luvat. Vaihto kirjataan lokiin. [R-12.23] [P-261117-59]
8. Vaihto valmis, kun tarkistus puhdas ja ohjeiden koe läpi; silloin rivi KK:lle. [R-12.23]
9. Koodaavat Opus-roolit ja Lavastaja high, NR xhigh [P-261207-10]; NS, JU ja PT medium [P-261207-60]. Postivahti, Sisältökirjuri, Laitetestaaja ja Äänittäjä Sonnetilla. [R-7.9] [R-7.4] [P-261123-67]
10. Max vain uuden kokonaisuuden suunnitteluun ja juurisyyhyn, johon yksi yritys ei riittänyt; toteutus highilla. Julkaisija high vain CI-vian ajan. [R-7.9]
11. KK:n mallin ja tason valitsee omistaja; taso säilyy nollausten yli. [P-261111-12] [P-261116-17]
12. Lisäosat apuna, Raamattu ja koodin tyyli voittavat. Unity-komentorivi vain Natiivisepän kautta; uudet lisäosat ja pilvisessiot vain omistajan päätöksellä. [R-7.13]
13. Voimassa olevan tilauksen käyttö ei ole ostamista. Generointiluvat: omistajan-kanssa ja grafiikan-tuotanto. [R-12.24]
14. Omistajan pyytämien korjausten julkaisuun asti 90 %:n raja ei pysäytä työtä eikä vaihda tiliä; sen jälkeen raja palaa. [P-261119-34]
15. Kulutus on pääosin uudelleenlukua: rajattu tuloste, lyhyet pohjat, haku Sonnetilla; turhat taidot, liittimet pois; tilin taidot eivät siirry sessioihin. Mittari: julkaisija-tyokalut/kulutus/. [P-261202-18] [P-261202-19] [P-261202-20]

EI VIKA:
- Täysi työtahti viikon lopulla.

TEKOTAPA:
- Vaihdon menettely ja roolitaulukko: docs/tilinvaihto.md. Puhtaus: tools/tyotavat/tilinvaihto-valmis.mjs.
- Mallit, tasot ja tunnukset: osoitekirja.

