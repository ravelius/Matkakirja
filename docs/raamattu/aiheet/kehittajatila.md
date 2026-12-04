# kehittajatila · vastuu NS · tarkistettu 24.11.2026

TAVOITE: Kehittäjä- ja testaajatila testausta varten (siirretty kortista testit 24.11., säännöt ennallaan).

SÄÄNNÖT:
1. Kehittäjäkoodi avaa kehittäjätilan kaikissa käännöksissä, toinen testaajatilan: linssit ja vapaa liike, ei äänisäätimiä tai syvempiä toimintoja. Repoon vain tiiviste. [R-6.17]
2. Kehittäjätilassa: testien suorat aloitukset, kohtaamislista maanosittain, pelin saapumiszoom. Kävijälaskuri ohittaa omistajan laitteen merkillään. [R-9.13] [R-6.17]
3. Kehittäjän kuvasäädöissä on Ilta-kytkin, joka sytyttää ikkunat ja katu-, silta- ja seinälyhdyt (sama kuin QA-komento talot ilta); pelaajalle ei iltaa (kortti aika-ja-ulkoasu 10). [P-261129-25]
4. Matkalaukun (valikon) etusivun alimmaisena noin 4 viimeisintä säädintä ja niiden yläpuolella Säätimet-nappi kaikkiin. Säädintä napauttamalla säätötila: valikot häviävät, arvo vedetään ylös tai alas mistä vain ruudulta, oikeassa yläkulmassa OK ja Peruuta. [P-261204-15]

EI VIKA:
- Kehittäjätila päällä sisäisessä TF:ssä (kortti testit, EI VIKA).

TEKOTAPA:
- Laiteajot käyttävät suoria aloituksia (kortti testit 10).
- Uuden säätimen avain lisätään ylimmäksi tiedostoon Assets/Matkakirja/UI/Resources/uusimmat-saatimet.txt (sääntö 4; NUI e76ea5978). [P-261204-15]
