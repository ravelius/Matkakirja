# testit · vastuu NS · tarkistettu 25.11.2026

TAVOITE: Kone tarkistaa muutokset ennen junaa.

SÄÄNNÖT:
1. Junaan vain automaattiset testit ja virheetön käännös. Metal-variantit varjostinmuutoksen jälkeen ja ennen TF:ää; pieni virhe seuraavaan junaan. [R-9.1] [R-9.2]
2. Koneen valvottava sääntö kirjataan testiksi; työkalun alkukommentti = käyttöohje. [R-13.50]
3. Simu vain uudelle tekniikalle (varjostin, valo, ohjaus, kosketus, laite, suorituskyky, muisti, käännösputki), pyydettyihin kuviin ja TF:n laitekierrokseen; muuten testit ja Mac-esikatselu. [R-9.11] [R-9.3]
4. Laitteella ajetaan vain KK:n nimeämä valmis kokonaisuus; kokeita ei mitata. Laitemittaus ja simu-/laitekuvat eivät ole junan ehto. Jono: kehitysajot (KEHITYS + mitä tulos ohjaa) ensin, sitten omistajan pyytämät kuvat; Tarkistusajot (jo julkaistun työn kuva- ja varmistusajot) ajetaan isolla iPadilla jokaisen uuden julkaisun jälkeen asennussivun valmiista käännöksestä, kohteet erän KOHTA-riveistä; Macilla yöllä uusimman julkaisun Mac-kierros ja muut ajot. Vartija: julkaisun iPad-koukku ja ajoportin esto (JU, tekeillä); erä-ajo lämpimässä editorissa. [R-12.26] [R-2.209] [P-261114-6] [P-261114-8] [P-261114-15] [P-261116-14] [P-261116-26] [P-261116-27] [P-261117-83] [P-261118-7] [P-261123-57] [P-261123-58] [P-261123-62] [P-261124-23]
5. Tarkistusajosta ennen linkin versiota päättää KK; ennen TF:ää aina. [P-261111-5] [R-9.11]
6. Vika toistetaan oikealla polulla ennen korjausta; sama ajo menee korjattuna läpi; mittari erottaa ensin toimivan tilan. Ämpäri todennetaan puhtaalla asennuksella tuotannon osoittimella. [R-9.7]
7. Ääni soi, kun toisto etenee kahtena hetkenä. Äänivartion kaatuessa ensin Mac-äänilaite. Äänitaso vain laitteella (peli aani mittaa), Mac-esikatselu mykkä. [R-9.7] [R-12.15] [KK 24.11.]
8. Kuvat 2× suurennettuina, välit pikseleinä, video ruuduittain, välähdykset tools/valahdys-yavg.py:llä; ajoitusehdon mittaa hyväksyjä. [R-9.5]
9. Mittaus kuitataan avatusta raportista; muistiajo todistaa vain, jos loki näyttää korjatun haaran ja kaatumisehdon; kaatunut sarja toistetaan lyhentämättä. [R-9.6] [P-261112-8]
10. Laiteajo alkaa nimetystä aloituksesta (ei intro) ja päättyy riviin OK/VIKA. [R-9.13]
11. ENNEN-kuva-ajoja ei ole; esto ajo- ja tehtäväportissa. [P-261120-20]
12. Mac-ajoja 2 rinnakkain (ma–pe 9–17: 1; 25.11. 2); kehitysajot heti. Koko sarja tyokalut/testivuoro.sh (2 paikkaa, renice 15), 9–17 vain kerran ennen palautusta; suodatinajo nice 15. [P-261120-16] [P-261125-13] [P-261125-17]
13. Ajo tilataan pienimmällä tasolla, joka vastaa kysymykseen (T1 toiminta, T2 liike, T3 ulkoasu, T4 omistajalle); nopeusvartijan rajat ovat estoja, eivät varoituksia. [P-261124-18] [P-261124-19]

EI VIKA:
- Sisäisessä TF:ssä kehittäjätila päällä.

TEKOTAPA:
- Ennen junaa: Matkakirja-proto/tyokalut/{tarkista,ennen-junaa,metal-tarkistus}.sh. Tarkistusajo: tuotantoputken-tarkistukset.md.
- Todistusajo: tyokalut/todistusajo/OHJE.md, skenaariot JU:n SKENAARIO-OHJE.md.
