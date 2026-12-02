# opas-ja-kuumailmapallo · vastuu KS · tarkistettu 18.11.2026

TAVOITE: Pelaaja liitää kuumailmapallon korissa hyvin mallinnetun kaupungin ylle. Opas kertoo kohteista, pallo kiertää ne pehmeästi, ja pelaaja voi kysyä tai lentää vapaasti.

SÄÄNNÖT:
1. Opas ja pallo ovat vain kaupungeissa, joissa on hyvä 3D-aineisto. Muita ei tarjota ehdotuksissa, täkyissä, listoissa eikä puheella; ei vapaata kohdehakua. [R-2.75]
2. Pelaaja näkee vain kehityskaupunkien pallot; muut vain kehittäjälle harmaina. Lontoo, Praha ja Ateena avataan järjestyksessä PT:n tarkistettua kierroksen pelikuvista, muut omistajan päätöksellä. [R-2.87] [R-2.78]
3. Kartalla kaupungin kohdalla on kiinnitetty Kuumailmapallo. Lento sinne maksaa £200; napautus avaa vain sen kaupungin oppaan. [R-2.77] [R-2.78] [R-2.79]
4. Linssivalikon opas avautuu täkyluetteloon ja maanosa–maa–kaupunki-valintaan; ilman täkyjä suoraan. [R-2.85]
5. Kaupunki alkaa n. 20 s avauksella. Esittele kaupunki vie n. 8 pysähdyksen kierroksen lukitusta kohdelistasta ja päättyy kysymykseen. [R-2.80] [R-2.82]
6. Pysähdyksellä pallo laskeutuu spiraalina kohteen ympäri katse kohteessa; koko rakennus näkyy korin yläpuolella. Reitti lyhin, kääntöä vähän, väli rakennuksiin aina selvä; lähtö päivänvalossa. [R-2.96] [R-2.82] [P-261118-38]
7. Kierroksella vain tauko (pysäyttää kerronnan ja lennon); lopetus kysyy vahvistuksen. Tapit vain vapaassa lennossa; Palaa kierrokselle jatkaa keskeytyskohdasta. [R-2.84] [R-2.86]
8. Alareunan Kysy, Liiku, mikrofoni ja näppäimistö toimivat vain kaupungissa. [R-2.81] [R-2.78]
9. Korin reunalla messinkikompassi näyttää oikean pohjoisen, merkki seuraavan kohteen. Kori keinuu, kaupunki pysyy vakaana; kuva ei täri eikä ole rakeinen (Suunnittelu karsii efektit lentoradan jälkeen). Vain kori vaihtaa väriä, kohde ei. [R-2.79] [R-2.80] [P-261118-36] [P-261202-40]
10. Esittelyt valmiina ja tarkistettuina; livenä vain pelaajan kysymykset. Wikipedian tekstejä ja Googlen paikkatietoja ei käytetä. [R-2.76] [R-2.81]
11. Palloon viitataan oikein termein harvoin, ei kuvauksen keskellä. [R-2.97]
12. Kuvat vain ämpärin tarkistetusta listasta; ei ajonaikaista hakua. [R-2.83]
13. Google-version ja Cesiumin säännöt: → kortti pallo-google-versio. [R-2.87] [R-2.88] [R-2.89] [R-2.90] [R-2.86]
14. Pallo leijuu kaupungin yllä lukitussa paikassa, poissa vain lennon ajan; näkyy kartan sisällä zoomattuna. [P-261117-27] [P-261118-23]
15. Pariisissa pallon napautus kysyy version: Googlen laatat tai pelin oma kartta (muu ennallaan); kummassakin pallo ja kori ilman kuvavirheitä. [P-261118-13] [P-261118-28]

EI VIKA:
- Googlen sumentama kohde ohitetaan korkeammalta.
- Laattojen reiässä on perussävy ilman karttakuvaa.
- Tekstitys saa peittää kohteen.

TEKOTAPA:
- Sallitut kaupungit: palvelimen sallitut-3d-lista. Kuvaerät: tools/pollo/tee-opas-kuvat.mjs.
- Sanasto: docs/raportit/pallosanasto-kertoja-20261008.md. Reiät: LahtoLaatatTestit.
- Liike: kamera. Äänet: kertojaaanet. Omat mallit: nahtavyydet.
