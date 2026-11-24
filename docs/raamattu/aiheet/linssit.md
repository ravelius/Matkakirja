# linssit · vastuu VS · tarkistettu 12.11.2026

TAVOITE: Linssi on kartalla avautuva animoitu katsaus, jossa vuosiluvut juoksevat minkä tahansa vuosisadan läpi. Pelaaja oppii linssin tavan kerran, ja se pätee kaikissa linsseissä.

SÄÄNNÖT:
1. Linssit ja niiden sisältö kattavat koko maailman; maanosarajaukset koskevat vain karttaa. [R-2.60]
2. Uusi linssi aloitetaan vain omistajan valinnalla linssikatalogista. [R-2.59]
3. Linssi avautuu siellä, missä aihe merkitsee eniten. Aineisto on käsin tarkistettu, ja kerralla näkyy enintään 2–3 kerrosta. [R-2.63] [R-2.59]
4. Linssi on oma näkymä: kartan korostukset, nostot ja muut äänet pysähtyvät, ja kehys palaa liukumalla, ei häivyttäen. Suljettu linssi ei kuluta resursseja. [R-2.71] [R-2.61]
5. Avaus tapahtuu mustan tai aloitusnäkymän takana, ja nimikyltti näkyy noin 3 s. Poistu palauttaa kartalle samaan tilaan; vahvistus vain, jos keskeneräistä menetetään. [R-2.70]
6. Oikeassa yläkulmassa on yksi nappiryhmä: ☰ (linssin rivit, alimpana Poistu) ja tarvittaessa ⚙ (näkymän säädöt, Tekstitys, äänitasot). [R-2.70]
7. Esityksessä näkyvät vain toisto/tauko, kertoja ja tekstitys; tauko pysäyttää kerronnan, kameran ja ajan. Napit himmenevät noin 5 s:ssa mutta toimivat. [R-2.70]
8. Animaatiolinsseillä on yhteinen kello: pelaaja käynnistää, ele keskeyttää. Moottorit ovat aikajana, alue (liukuvat värialueet) ja virta (hiukkasvirrat). [R-2.66] [R-2.111] [R-2.112]
9. Vaikea historia näytetään sellaisena kuin se oli, 13+ sävyllä ja halventamatta; profeettoja ei kuvata tunnistettavina. [R-2.113] [R-2.110]
10. Keskeneräinen linssi näkyy vain kehittäjälle rivillä Linssit › Keskeneräiset. [R-2.74]
11. Keksinnöt: kello pysähtyy keksinnön vuoteen, valo syttyy sen kaupunkiin ja jää palamaan, pysäkki avaa tiedeliitteen. [R-2.109]
12. Virta: siirtomaa saa emämaan värin salamana, laivavirrat kantavat lastia, ja isoisän reitti 1873 kulkee virtojen keskellä. [R-2.112]
13. Ihmisen matka: värivirrat leviävät Afrikasta yhtenä kaarena kertojan lukiessa putkeen; II-versio lisää kohdevalon, sumun ja isommat kuvat. [R-2.114] [R-6.8]
14. Ajattelija: kipsibysti valokeilassa, kasvot vasta nimen kohdalla, lauseet heijastuvat kasvoille. [R-2.106] [R-2.107]
15. Radio (natiivi): hämärä topografiakartta yövaloineen, asemat 3D-mastoina, rahina viritettäessä. [R-2.122]
16. Topografia: koko pallo reliefinä ilman pelin elementtejä ja musiikkia. [R-2.118]
17. Maapallon tila ja datalinssit: vain avointa dataa attribuutioineen (lisenssit-ja-lataukset). [R-2.119] [R-2.120]
18. Astronautin kamera: aseman valokuvat vihreinä pisteinä pallolla (iss-ja-avaruus). [R-2.115]

EI VIKA:
- Linssissä ei ole erillistä rastia.
- Orjat kuulutetaan lastina kuten tee ja sokeri.
- Isoisää ei tunnisteta Keksintöjen 1873-pysäkillä.

TEKOTAPA:
- Linssien luettelo ja tila: docs/linssikatalogi.md.
- Liike: kamera. Nappien ulkoasu: ui-pohjat. Aikajanalinssin oma musiikki: musiikki-ja-tehosteet.
- Datalähteet: TerriaJS-palvelut [P-261124-31]
