# tyolista-ja-karjet · vastuu KK · tarkistettu 29.11.2026

TAVOITE: Pelaaja saa valmiita kokonaisuuksia, koska työ keskittyy harvaan asiaan kerrallaan. Työlistasta näkee, mitä tehdään seuraavaksi, eikä pyyntö katoa.

SÄÄNNÖT:
1. KK omistaa työlistan rivit, kärjet, järjestyksen ja osiin jaon. Lista on koko suunnitelma, ei vain omistajan pyynnöt; roolit ja PT kirjaavat siihen tilan. [P-261110-9]
2. KK:lla ei ole omaa tehtävälistaa: sen tehtävät ovat työlistassa omina riveinään. KK lukee listan nollauksen jälkeen ja ennen tilannekertomusta. [R-7.4]
3. Suunnitelman osat ovat omina riveinään (ei koontirivejä). Rivillä on tekijä, paikka jonossa ja kärki; tekijällä on enintään yksi työn alla oleva rivi, ja omistajaa odottava este alkaa sanalla SINÄ. [P-261110-9]
4. Uusi pyyntö kirjataan riviksi samalla vuorolla, kun se välitetään; iso muutospyyntö odottaa KK:n suunnitelmaa. Omistajan vikahavainto menee kärkensä jonon alkuun. [P-261110-9] [R-7.48]
5. Kärjen ulkopuolinen työ alkaa vain omistajan sanalla ohi jonon, ja kärjet vaihtaa vain omistaja. Kärkeen vain tulkinnan kautta kuuluvaa työtä tai kokeita ei aloiteta; odottavaa riviä ei poisteta. Nyt vain Pariisin 3D:tä, kunnes omistaja sanoo toisin. [R-7.49] [P-261105-7] [P-261125-28]
6. Tauolla olevaan tai peruttuun projektiin ei tehdä uutta erää ilman omistajan sanaa. [R-2.200]
7. Rivi on valmis, kun työ on asennettavissa versiossa, ja versio kirjataan riville. KK tarkistaa rivin, kun rooli raportoi valmiin tai versio ilmestyy. [P-261110-9]
8. Valmiin, estyneen tai ajoa odottavan työn jälkeen rooli jatkaa samassa vuorossa seuraavalla jonorivillään ilman kuittausta. Ajon odotus ei ole lepotila. Tyhjästä jonosta yksi rivi KK:lle samassa vuorossa; roolilla on aina kaksi tehtävää kerralla (työn alla ja seuraava lähetettynä), omistajan viat väliin heti. [R-7.40] [P-261114-12] [P-261129-4]
9. Joka ilta PT laatii työlistasta yösuunnitelman: jokaisen roolin jono täyteen ja raskaat ajot yöhön. Tehdyt suljetaan, päätöstä vaativat KK:lle; aamulla KK kertoo valmistuneet omistajalle. [R-7.46]
10. Työtä, jonka omistaja on ajoittanut myöhemmäksi, ei aikaisteta, vaikka konetta tai kiintiötä vapautuisi. [R-7.46]
11. Asemataulu on jäädytetty: ei päivityksiä ennen omistajan sanaa; tilannekuva KK:lta. [R-7.39]
12. Kuntotarkastus mittaa talon tilan kerran päivässä ja lähettää luvut KK:lle; KK korjaa punaiset samalla vuorolla ja kertoo omistajalle yhden rivin. [P-261112-11]
13. Vahdit ja ajastukset ovat kuntotarkastuksen vahtiluettelossa; lopetettu poistetaan heti ajosta ja luettelosta. [R-7.41]
14. Asennussivun osiot ovat väkäsen takana; Iso kaari Jonossa-otsikon alla. [P-261123-68]

EI VIKA:
- Asemataulu ei päivity.
- Kärjen ulkopuolinen pyyntö odottaa työlistalla.

TEKOTAPA:
- Rivit: tools/asemataulu/tyolista.py (lisaa, jono, valmis, tilanne, seuraava).
- Järjestys: scratchpad/keskustelukanava/jarjestys.md.
- Päivän mittaus: tools/kunto/kuntotarkastus.py; vahtiluettelo tools/kunto/VAHDIT.md.
