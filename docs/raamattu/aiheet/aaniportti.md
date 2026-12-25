# aaniportti · vastuu ÄÄ · tarkistettu 25.12.2026

TAVOITE: Pelaaja kuulee tasaista, selvää ja säröttömää ääntä; jokainen paketti läpäisee teknisen portin ennen vientiä; portin puolikas jaettiin kortista aaniluvat-ja-aaniportti. [KK 9.12.2026] Osoitinkortti aaniluvat-ja-aaniportti yhdistettiin tähän 25.12.2026: sen säännöt 1 ja 7–11 ovat tässä, 2–6 ja 12 kortissa aaniluvat. [KK 25.12.2026]

SÄÄNNÖT:
1. Puheajon lupa alle 3 %: kortti aaniluvat 1. [R-5.1] Kertalupa: Pariisin kaupunkikierroksen Place Saint-Michel uudelleen korjatulla tekstillä, sama ääni. [P-261223-25] Pysyvä lupa: kaupunkikierroksen puheiden asiavirheet korjataan kysymättä samalla äänellä, kun korjaus on varmistettu kahdesta lähteestä; ei koske muuta generointia. [P-261223-28] Kertalupa: kierroksen avaus ja Orsayn pysähdys uudelleen varovaisemmilla sanoilla (kohdat, joille ei ollut kahta lähdettä), sama ääni. [P-261223-31] Kertalupa: kahdeksan puuttuvaa ääniluentaa (6 siltaa ja Orsayn 2 jaksoa, n. 2 400 merkkiä), ei muuta. [P-261225-8]
7. Puhepyynnöt kulkevat yhteisen pyyntötien kautta, jotta loki ja kielitieto jäävät; ilman lokia kieltä ei vahvisteta. [P-261111-14]
8. Maksullisen generoinnin raakatuotos tallennetaan ennen käsittelyä versioituna varmuuskopioituihin äänimastereihin (T7); raakaa ei poisteta eikä ylikirjoiteta. [R-5.13]
9. Ääni tilataan ja tasoitetaan PCM:nä ja pakataan kerran masterista; true peak enintään −1 dBTP. Luentapalat tasataan samaan kiinteään keskitasoon, ei huipun mukaan. [R-5.10] [P-261111-15]
10. Jokainen äänipaketti läpäisee teknisen ääniportin ennen vientiä. Poikkeus vain perusteltuna portin listalla. [R-5.11] [P-261115-21]
11. Äänitteitä ei koskaan kuunnella, vaan ne lisätään suoraan peliin teknisen portin (10) ja osoitetarkistuksen jälkeen. Kuuntelu ei ole vaihe eikä ehto, eikä kuuntelun puutetta mainita; Gemini-kuuntelua ei käytetä. Kuuntelua kutsuva ajo pysäytetään, rivi KK:lle. [P-261117-15] [P-261121-23] S-19

EI VIKA:
- Omistaja ei ole kuullut puheäänitystä, eikä kukaan ole kuunnellut sitä.

TEKOTAPA:
- Portti proto-3d/tyokalut/aaniportti.py, pakollinen vaihe: vie-paketti.sh.
- Pyyntötie: pyynto-funktio, tools/elevenlabs_kieli.py. Luvat: aaniluvat.
