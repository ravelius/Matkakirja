# opas-ja-kuumailmapallo · vastuu KS · tarkistettu 18.11.2026

TAVOITE: Pelaaja liitää kuumailmapallon korissa hyvin mallinnetun kaupungin ylle. Opas kertoo, pallo kiertää kohteet; pelaaja voi kysyä tai lentää itse.

SÄÄNNÖT:
1. Opas ja pallo vain kaupungeissa, joilla hyvä 3D-aineisto. Muita ei tarjota; ei vapaata kohdehakua. [R-2.75]
2. Pelaaja näkee vain kehityskaupunkien pallot, kehittäjä muut harmaina. Lontoo, Praha ja Ateena avataan järjestyksessä PT:n tarkistettua kierroksen kuvat, muut omistajan päätöksellä. [R-2.87] [R-2.78]
3. Kartalla kaupungin kohdalla kiinteä Kuumailmapallo. Lento maksaa £200; napautus avaa sen kaupungin oppaan. [R-2.77] [R-2.78] [R-2.79]
4. Linssivalikon opas avaa täkyluettelon ja maanosa–maa–kaupunki-valinnan; ilman täkyjä suoraan. [R-2.85]
5. Kaupunki alkaa 20 s avauksella. Esittele kaupunki: 8 pysähdyksen kierros lukitusta kohdelistasta, lopuksi kysymys. [R-2.80] [R-2.82]
6. Pysähdyksellä pallo laskeutuu spiraalina katse kohteessa; koko rakennus näkyy korin yllä. Reitti lyhin, vähän kääntöä, väli rakennuksiin selvä; lähtö päivällä. [R-2.96] [R-2.82] [P-261118-38]
7. Pysähdykset metrolinjana reunassa; napautus lentää, kierros jatkuu siitä. Tauko pysäyttää kerronnan ja lennon ja näyttää Edellinen/Seuraava; lopetus kysyy vahvistuksen. Tapit vain vapaassa lennossa; Palaa kierrokselle jatkaa keskeytyksestä. [R-2.84] [R-2.86] [P-261224-44]
8. Alareunan Kysy, Liiku, mikrofoni ja näppäimistö toimivat vain kaupungissa. [R-2.81] [R-2.78]
9. Korin messinkikompassi näyttää pohjoisen ja merkillä seuraavan kohteen. Kori keinuu, kaupunki ei; kuva ei täri eikä rakeile. Väriä vaihtaa vain kori. [R-2.79] [R-2.80] [P-261118-36] [P-261202-40]
10. Esittelyt valmiit, tarkistetut; livenä vain pelaajan kysymykset. Ei Wikipedian tekstejä eikä Googlen paikkatietoja. [R-2.76] [R-2.81]
11. Palloon viitataan oikein termein harvoin, ei kesken kuvauksen. [R-2.97]
12. Kuvat vain ämpärin tarkistetusta listasta; ei hakua ajossa. [R-2.83]
13. Google-versio ja Cesium: kortti pallo-google-versio. [R-2.87] [R-2.88] [R-2.89] [R-2.90] [R-2.86]
14. Pallo leijuu kaupungin yllä lukitussa paikassa, poissa vain lennossa; näkyy zoomatussa kartassa. [P-261117-27] [P-261118-23]
15. Pariisissa napautus kysyy version: Googlen laatat tai pelin oma kartta; kummassakin pallo ja kori virheettä. [P-261118-13] [P-261118-28]
16. Pallon napit ja tekstitys kuten vanhassa pelissä (asettelu, koko, tyyli, käytös; vanha: UI/Linssit/KertojanNapit.cs, KertojanTekstitys.cs haarassa julkaisija/juna-224); poikkeama vain omistajan luvalla. [P-261225-34]

EI VIKA:
- Googlen sumentama kohde ohitetaan ylempää.
- Laattojen reiässä perussävy ilman karttakuvaa.
- Tekstitys peittää kohdetta enintään kuin vanhassa pelissä. [P-261225-34]

TEKOTAPA:
- Sallitut kaupungit: palvelimen sallitut-3d-lista. Kuvaerät: tools/pollo/tee-opas-kuvat.mjs.
- Sanasto: docs/raportit/pallosanasto-kertoja-20261008.md. Reiät: LahtoLaatatTestit.
- Kortit: kamera, kertojaaanet, nahtavyydet.
