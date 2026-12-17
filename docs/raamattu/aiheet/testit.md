# testit · vastuu NS · tarkistettu 17.12.2026

TAVOITE: Kone tarkistaa muutokset ennen junaa.

SÄÄNNÖT:
1. Rooli ajaa työn aikana vain oman osansa testit; koko sarja portissa, ja sen virhe pysäyttää. HYLÄTTY = seuraava työ (S-46). [P-261217-5] [P-261202-11] [P-261201-26] Metal-variantit varjostinmuutoksen jälkeen ja ennen TF:ää; pieni virhe seuraavaan junaan. [R-9.1] [R-9.2]
2. Koneen valvottava sääntö kirjataan testiksi; työkalun alkukommentti = käyttöohje. [R-13.50]
3. Simu vain uudelle tekniikalle (varjostin, valo, ohjaus, kosketus, laite, suorituskyky, muisti, käännösputki), pyydettyihin kuviin ja TF:n laitekierrokseen; muuten testit ja Mac-esikatselu. [R-9.11] [R-9.3]
4. Laitteella vain KK:n nimeämä valmis kokonaisuus; laitemittaus ja -kuvat eivät ole junan ehto. Jono: kehitysajot ensin, sitten omistajan kuvat; tarkistusajot isolla iPadilla jokaisen julkaisun jälkeen (kohteet erän KOHTA-riveistä), Mac-kierros uusimmasta, muut heti kun kone vapaa. Vartija: iPad-koukku ja ajoportin esto (JU). [R-12.26] [R-2.209] [P-261114-6] [P-261114-8] [P-261114-15] [P-261116-14] [P-261116-26] [P-261116-27] [P-261117-83] [P-261118-7] [P-261123-57] [P-261123-58] [P-261123-62] [P-261124-23] [P-261201-35]
5. Tarkistusajosta ennen linkin versiota päättää KK; ennen TF:ää aina. [P-261111-5] [R-9.11]
6. Vika toistetaan oikealla polulla ennen korjausta; sama ajo menee korjattuna läpi; mittari erottaa ensin toimivan tilan. Ämpäri todennetaan puhtaalla asennuksella tuotannon osoittimella. [R-9.7]
7. Ääni soi, kun toisto etenee kahtena hetkenä. Äänivartion kaatuessa ensin Mac-äänilaite. Äänitaso vain laitteella (peli aani mittaa), Mac-esikatselu mykkä. [R-9.7] [R-12.15] [KK 24.11.]
8. Kuvat 2× suurennettuina, välit pikseleinä, video ruuduittain, välähdykset tools/valahdys-yavg.py; ajoitusehdon mittaa hyväksyjä. [R-9.5]
9. Mittaus kuitataan raportista; muistiajo todistaa vain, jos loki näyttää korjatun haaran ja kaatumisehdon; kaatunut sarja toistetaan lyhentämättä. [R-9.6] [P-261112-8]
10. Laiteajo alkaa nimetystä aloituksesta (ei intro) ja päättyy riviin OK/VIKA. [R-9.13]
11. ENNEN-kuva-ajoja ei ole; esto ajo- ja tehtäväportissa. [P-261120-20]
12. Testiajo yksi kerrallaan koko koneella, portti edellä; työpuissa koko sarja estetty. [P-261208-23] [P-261125-30] [P-261130-32]
13. Ajo tilataan pienimmällä tasolla, joka vastaa kysymykseen (T1 toiminta, T2 liike, T3 ulkoasu, T4 omistajalle); aikarajat varoittavat kuormassa; nopeus mitataan kerran vuorokaudessa rauhassa, hidastuminen korjataan ennen seuraavaa versiota. Kaatumisesta kirjataan luokka: peli, testi, kuorma. [P-261217-5] [P-261124-18]
14. Kaatuvaa testiä tai porttia ei löysätä ilman omistajaa; tiedetty kaatuva tools/kunto/KAATUVAT.md:hen, korjaus tekee vihreäksi. [P-261202-32]
EI VIKA:
- Sisäisessä TF:ssä kehittäjätila päällä.

TEKOTAPA:
- Uusi peli: Tyokalut/tarkista --oma. Tarkistusajo: tuotantoputken-tarkistukset.md.
- Todistusajo: tyokalut/todistusajo/OHJE.md, skenaariot JU:n SKENAARIO-OHJE.md.
