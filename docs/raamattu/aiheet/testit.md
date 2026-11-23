# testit · vastuu NS · tarkistettu 18.11.2026

TAVOITE: Kone tarkistaa jokaisen muutoksen ennen junaa, ja laitteella ajetaan vasta valmis kokonaisuus.

SÄÄNNÖT:
1. Junaan vain automaattiset testit ja virheetön käännös. Metal-variantit käännetään varjostinmuutoksen jälkeen ja ennen TestFlightia. Pieni virhe korjataan seuraavaan junaan. [R-9.1] [R-9.2]
2. Koneen valvottava sääntö kirjataan testiksi; työkalun alkukommentti on sen käyttöohje. [R-13.50]
3. Simulaattori vain uudelle tekniikalle (varjostin, valo, ohjaus, kosketus, laitteen toiminnot, suorituskyky, muisti, käännösputki), pyydettyihin kuviin ja TestFlightin laitekierrokseen; muuten testit ja Macin esikatselu. [R-9.11] [R-9.3]
4. Laitteella ajetaan vain KK:n nimeämä valmis kokonaisuus; kokeita ei mitata. Laitemittaus ei ole junan ehto. Kehitystä edistävä mittaus myös päivällä; tarkistusajot vain yöajossa junan kärjestä, roolit eivät tilaa omia, jonossa muuta työtä. [R-12.26] [R-2.209] [P-261114-6] [P-261114-8] [P-261114-15] [P-261116-14] [P-261116-26] [P-261116-27] [P-261117-83] [P-261118-7]
5. Tarkistusajosta ennen linkin versiota päättää KK; ennen TestFlightia aina. [P-261111-5] [R-9.11]
6. Vika toistetaan oikealla polulla ennen korjausta; sama ajo menee korjattuna läpi; mittari erottaa ensin toimivan tilan. Ämpärin sisältö todennetaan puhtaalla asennuksella tuotannon osoittimella. [R-9.7]
7. Ääni soi, kun toisto etenee kahtena hetkenä. Äänivartion kaatuessa ensin Macin äänilaite. [R-9.7] [R-12.15]
8. Kuvat kahdesti suurennettuina, välit pikseleinä, video ruutu ruudulta, välähdykset skriptillä. Ajoitusehdon mittaa hyväksyjä itse. [R-9.5]
9. Mittaus kuitataan avatusta raportista. Muistiajo todistaa vain, jos loki näyttää korjatun haaran ja kaatumisen ehdon; kaatunut sarja toistetaan lyhentämättä. [R-9.6] [P-261112-8]
10. Laiteajo alkaa nimetystä aloituksesta (ei introa) ja päättyy riviin OK tai VIKA. [R-9.13]
11. Kehittäjäkoodi avaa kehittäjätilan kaikissa käännöksissä, toinen testaajatilan: linssit ja vapaa liike, ei äänisäätimiä eikä syvempiä toimintoja. Koodeista repoon vain tiiviste. [R-6.17]
12. Kehittäjätilassa: testien suorat aloitukset, kohtaamislista maanosittain, pelin saapumiszoom. Kävijälaskuri ohittaa omistajan laitteen vain omalla merkillä. [R-9.13] [R-6.17]
13. ENNEN-kuva-ajoja ei ole; esto ajo- ja tehtäväportissa. [P-261120-20]
14. Mac-ajoja 2 rinnakkain (ma–pe 9–17: 1; nopeusvartija, JU). Koko sarja: tyokalut/testivuoro.sh (2 paikkaa, renice 15); suodatinajo nice 15; päivällä 9–17 koko sarja vain kerran ennen palautusta. [P-261120-16]

EI VIKA:
- Juna lähtee ilman simulaattori- tai laitekuvia.
- Sisäisessä TestFlightissa kehittäjätila oletuksena päällä.

TEKOTAPA:
- Ennen junaa: Matkakirja-proto/tyokalut/tarkista.sh, ennen-junaa.sh, metal-tarkistus.sh. Tarkistusajo: tuotantoputken-tarkistukset.md.
- Todistusajo: Matkakirja-proto/tyokalut/todistusajo/OHJE.md; skenaariot: JU:n SKENAARIO-OHJE.md. Välähdykset: tools/valahdys-yavg.py.
