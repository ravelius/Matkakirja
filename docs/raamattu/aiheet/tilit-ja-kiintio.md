# tilit-ja-kiintio · vastuu PT · tarkistettu 1.12.2026

TAVOITE: Peli etenee joka päivä, eikä tilin vaihto katkaise työtä. Jokainen rooli käyttää kevyintä riittävää mallia, joten kiintiö riittää pidemmälle.

SÄÄNNÖT:
1. Omistajalla on useita Claude-tilejä vuorotellen; yksi kestää noin kolme päivää, päätilillä omistajan muutakin käyttöä. [P-261110-10] [P-261128-21] [P-261128-25] Joka tilillä sama tapa: 98 %:ssa kaikki sessiot lopettavat ja tili vaihdetaan; tiliä ei tarvitse tietää etukäteen. [P-261130-11] [P-261201-16]
2. Viikkoraja ei hidasta. 5 h -ikkuna: maltillinen tahti: KK:lla yksi apulainen, ei yli 80 %:ssa; roolilla yksi tehtävä alla ja yksi valmiina; ilman mitattua tai näkyvää työtä rooli lepää; yli 85 %:ssa ei uusia tehtäviä ennen nollautumista. Ei tiedoksi-kopioita eikä välitysviestejä. [P-261111-11] [P-261125-12] [P-261201-36]
3. Vaihtoa ei valmistella eikä rooleja luovuteta ennen rajaa. Poikkeus: samireivinen@gmail.com vain 85 %:iin, ellei omistaja toisin sano. [P-261113-15] [P-261118-1] [P-261118-3] [P-261201-19]
4. Omistaja kertoo PT:lle kahdella sanalla, että tili vaihtui; ohje kiinteässä luovutukset/siirtoprompti.md:ssä (kaikki tilit). Ei kirjautumisohjeita eikä -pyyntöä. PT antaa projektin aloitusohjeen. [R-12.23] [P-261128-26] [P-261201-17] [P-261201-18] [P-261201-20] [P-261201-21] [P-261201-24]
5. Uuden tilin käyttöraja kysytään vain tilinvaihdossa, ei nollauksessa eikä tiedon korjauksessa. [R-12.21]
6. Vanhat sessiot jatkavat nollattuina samoilla tunnuksilla; muuten uudet, vanhat arkistoidaan. [R-12.23]
7. Sallinnat ja hookit palautetaan, avaimia ei kysytä omistajalta, ja tilin yli siirtyvät vain Raamattuun kirjatut luvat. Vaihto kirjataan lokiin. [R-12.23] [P-261117-59]
8. Vaihto on valmis vasta, kun tarkistus on puhdas ja ohjeiden koe läpi; silloin KK saa yhden rivin. [R-12.23]
9. Koodaavat Opus-roolit ja Lavastaja highilla; Julkaisija ja PT medium. Postivahti, Sisältökirjuri, Laitetestaaja ja Äänittäjä Sonnetilla. [R-7.9] [R-7.4] [P-261123-67]
10. Max vain uuden kokonaisuuden suunnitteluun ja juurisyyhyn, johon yksi yritys ei riittänyt; toteutus highilla. Julkaisija high vain CI-vian ajan. [R-7.9]
11. KK:n mallin ja tason valitsee omistaja; taso säilyy nollausten yli. [P-261111-12] [P-261116-17]
12. Lisäosat ovat apuna, Raamattu ja koodin tyyli voittavat. Unityn komentorivi vain Natiivisepän kautta; uusia lisäosia ja pilvisessioita vain omistajan päätöksellä. [R-7.13]
13. Voimassa olevan tilauksen käyttö ei ole ostamista. Generointiluvat: omistajan-kanssa ja grafiikan-tuotanto. [R-12.24]
14. Omistajan pyytämien korjausten julkaisuun asti krediittejä saa käyttää: 90 %:n raja ei pysäytä työtä, rooleja eikä vaihda tiliä; julkaisun jälkeen 90 % palaa voimaan. [P-261119-34]

EI VIKA:
- Työtahti viikon lopulla, vaikka viikkokiintiö hupenee.

TEKOTAPA:
- Vaihdon menettely ja roolitaulukko: docs/tilinvaihto.md. Puhtaus: tools/tyotavat/tilinvaihto-valmis.mjs.
- Mallit, tasot ja tunnukset: osoitekirja.

