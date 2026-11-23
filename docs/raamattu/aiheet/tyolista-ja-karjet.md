# tyolista-ja-karjet · vastuu KK · tarkistettu 22.11.2026

TAVOITE: Pelaaja saa valmiita kokonaisuuksia, kun työ keskittyy harvaan asiaan kerrallaan; työlistasta näkee seuraavan.

SÄÄNNÖT:
1. KK omistaa työlistan rivit, kärjet, järjestyksen ja osiin jaon. Lista on koko suunnitelma, ei vain omistajan pyynnöt; roolit ja PT kirjaavat tilan. [P-261110-9]
2. KK:n tehtävät työlistassa omina riveinään. KK lukee listan nollauksen jälkeen ja ennen tilannekertomusta omistajalle. [R-7.4]
3. Suunnitelman osat omina riveinään, ei koontirivejä; rivillä tekijä, paikka jonossa ja kärki; tekijällä ≤ 1 rivi työn alla, ja omistajaa odottava este alkaa sanalla SINÄ. [P-261110-9]
4. Uusi pyyntö riviksi samalla vuorolla, kun se välitetään; iso muutospyyntö odottaa KK:n suunnitelmaa. Omistajan vikahavainto kärkensä jonon alkuun, hänen kärkeen nimeämä lisäys listan kärkeen. [P-261110-9] [R-7.48] [P-261120-2] [P-261120-3]
5. Kärjen ulkopuolinen työ alkaa vain omistajan sanalla ohi jonon; kärjet vaihtaa vain omistaja. Kärkeen vain tulkinnan kautta kuuluvaa työtä tai kokeita ei aloiteta; odottavaa riviä ei poisteta. [R-7.49] [P-261105-7] [P-261120-29]
6. Tauolla olevaan tai peruttuun projektiin ei uutta erää ilman omistajan sanaa. [R-2.200]
7. Rivi on valmis, kun työ on asennettavissa versiossa; versio riville. KK tarkistaa rivin roolin raportista tai uudesta versiosta; julkaisu ajaa ESI-ISÄTARKISTUKSEN (sivu-tila.py esi-isat). [P-261110-9]
8. Rooli ottaa seuraavan itse: `tyolista.py tehty|este` tulostaa SEURAAVA <rooli>: <otsikko>; rooli aloittaa samassa vuorossa; ajon odotus ei ole lepo. Tekijä yksi lyhenne. Alle 2 aloitettavaa: rivi JONO VAJAA <rooli> n/2, KK:n päätösasia. [R-7.40] [P-261121-41]
9. Iltaisin PT laatii yösuunnitelman: roolien jonot täyteen, raskaat ajot yöhön. Tehdyt kiinni, päätöstä vaativat KK:lle; aamulla KK kertoo omistajalle valmistuneet. [R-7.46]
10. Omistajan myöhemmäksi ajoittamaa työtä ei aikaisteta, vaikka kone tai kiintiö vapautuisi. [R-7.46]
11. Asemataulu jäädytetty omistajan sanaan asti; työlista ja junatiedot säilyvät, tilannekuvan antaa KK. [R-7.39]
12. Kone mittaa talon kunnon ja lähettää luvut KK:lle; KK tarkistaa kokonaisuuden 3 h välein (pullonkaulat, roolien työt, turha työ, pitkät ajot; väli korjattavien mukaan) ja korjaa punaiset samalla vuorolla. [P-261112-11] [P-261122-12] [P-261122-13]
13. Vahdit ja ajastukset vahtiluettelossa; lopetettu pois heti ajosta ja luettelosta. [R-7.41]
14. Seuraava painopiste katutaso: maan yksityiskohdat, pienet 3D-esineet (penkit, merkit, roskakorit, kyltit), katumerkinnät, ihmiset; SUUNNITTELU suunnittelee, KK jakaa. [P-261123-20]

EI VIKA:
- Asemataulu ei päivity.
- Kärjen ulkopuolinen pyyntö odottaa listalla aloittamatta.

TEKOTAPA:
- Rivit: tools/asemataulu/tyolista.py. Asennussivu: Tarkistettu alimpana, kirjaston edistyminen paloittain. [P-261122-19]
- Järjestys: scratchpad/keskustelukanava/jarjestys.md.
- Mittaus tools/kunto/kuntotarkastus.py; vahdit tools/kunto/VAHDIT.md.
