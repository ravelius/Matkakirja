# laitteet-ja-simulaattorit · vastuu JU · tarkistettu 22.11.2026

TAVOITE: Laitteita ja simulaattoreita käytetään säästeliäästi ja vuorollaan, eikä yksikään ajo häiritse omistajaa.

SÄÄNNÖT:
- Säännöt 1–3 (iPhonen yläpalkki, linssin otsikko, logo): kortti iphonen-asettelu.
4. Kaikki katsotaan ensin Macilla iPadin ja iPhonen ruutukoossa. Mac-ajo on lyhyt: yksi nimetty kysymys, pieni kuvalista; ei ajoa, jos testi tai loki riittää. [R-12.26] [R-10.5]
5. iPadilla tarkistetaan vain muisti, nopeus, kosketus ja koeversio. Iso iPad: KK:n nimeämä valmis kokonaisuus ja iPad-kierros jokaisen julkaisun jälkeen, Mac-kierros (testit 4); rooli ei tilaa. [R-12.26] [R-9.11] [P-261124-23]
6. Koeversion löydös pysäyttää TestFlightin ulkoisen jaon; ulkoisilla pysyy edellinen käännös. [R-9.11]
7. PT:n kuittaama junan kärki jaetaan asennussivulle. Pieni iPad (M5) vain omistajan sanalla [P-261214-9]. [R-2.217] [R-9.11]
8. Omistajan iPhonella ei ajeta, mitata eikä testata mitään; iPhone-kuvat Macilla iPhonen koossa. Iso iPad ajetaan vaakana, ellei kohde vaadi pystyä. [R-12.26] [R-9.11] [P-261117-51]
9. Roolit eivät käännä itse: käännös- ja simuvuoro pyydetään Julkaisijalta, ja työ alkaa vasta NYT-viestistä. Juna menee ensin, kolmatta käännöslinjaa ei avata; jaettua käännösinfraa muutetaan vain omistajan luvalla. [R-10.4] [R-10.5] [P-261116-15] [P-261207-21] [P-261207-23] [P-261207-24]
10. Simulaattoreita on neljä yhteistä, vuorolukolla yksi rooli kerrallaan; uusia ei luoda. Rooli sammuttaa ajon jälkeen vain omansa. Isolla iPadilla oma lukko, yksi ajo kerrallaan. [R-12.17] [R-12.16]
11. Ajot ovat äänettömiä eivätkä avaa ikkunoita omistajan näytölle; Macin oletusäänilaitetta ei vaihdeta. Ääntä tuottava oma ajo lopetetaan omalla PID:llä. [R-12.10] [R-12.13] [R-12.15] [P-261216-4]
12. Ajot kuten testit 14; estävä portti päästää kuva-ajon vain viitteellä (kesken oleva koodi tai omistajan päätös) ja tilauksen vain RIVIllä: työlistan otsikko sanatarkasti tai muu. [P-261122-31] [P-261115-kaistat] [P-261116-14] [P-261117-62] [P-261117-63]
13. iPad-ajoa ei tilata työstä, jota vielä muutetaan; vertailut yhtenä ajona julkaisun jälkeen. [P-261208-23] Ajo sulkee pelin lopuksi. [P-261217-3]
14. Kaikki iPad-ajot ja -kuvat M1-iPadilla (iso iPad Pro 12,9 tuumaa, nimi iPad Pro 13, 00008103-001819421413401E); pieni iPad Pro 11 (M5, 00008142-0019686E02F3801C) ei ole käytössä ilman omistajan sanaa, eikä ohjelma valitse sitä itse. [P-261214-9]

EI VIKA:
- Vain iPadilla näkyvä vika löytyy vasta koeversion tarkistuksessa.
- iPhone-mittausta ei ole (ei avoin asia).

TEKOTAPA:
- Simulaattorit: proto-3d/tyokalut/simusarja.sh. Ennen käännöspyyntöä proto-3d/Matkakirja-proto/tyokalut/tarkista.sh (virheitä 0).
- Ajotilaus jono-mac-tilaus.zsh, Mac-linjat (mac-yleis.zsh), lukot, iPad-jonot ja vahdit: julkaisija-tyokalut.
- Muistiajo: testit, suorituskyky-ja-muisti.
