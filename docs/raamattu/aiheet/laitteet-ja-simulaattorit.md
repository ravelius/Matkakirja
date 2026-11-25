# laitteet-ja-simulaattorit · vastuu JU · tarkistettu 22.11.2026

TAVOITE: Peli istuu jokaisen laitteen ruutuun, ja iPhonen asettelu on tehty sen omaa ruutua varten. Laitteita ja simulaattoreita käytetään säästeliäästi ja vuorollaan, eikä yksikään ajo häiritse omistajaa.

SÄÄNNÖT:
1. iPhonen ruskea yläpalkki on matalampi, ilman logoa: raha ja päivä vasemmalla, napit oikealla Dynamic Islandin korkeudella. Pystyssä palkki pysyy; vaakana (iPhone, iPad, Mac) se on piilossa, ja matkalaukku tuo koko palkin ja valikon. [R-4.28] [P-261117-46] [P-261117-53]
2. iPhonella linssin otsikko, valikko ja säätimet ovat Dynamic Islandin kummallakin puolella kaarevat kulmat huomioiden, ja napit ovat linssin teemaväriä. [R-4.30]
3. iPhonella Matkakirja-logo on avatun matkalaukun oikeassa yläkulmassa ja vie tekijätietoihin ja lähteisiin. [R-4.31]
4. Kaikki katsotaan ensin Macilla iPadin ja iPhonen ruutukoossa. Mac-ajo on lyhyt: yksi nimetty kysymys, pieni kuvalista; ei ajoa, jos testi tai loki riittää. [R-12.26] [R-10.5]
5. iPadilla tarkistetaan vain muisti, nopeus, kosketus ja koeversio. Iso iPad: KK:n nimeämä valmis kokonaisuus ja iPad-kierros jokaisen julkaisun jälkeen, Mac-kierros yöllä (testit 4); rooli ei tilaa itse. [R-12.26] [R-9.11] [P-261124-23]
6. Koeversion löydös pysäyttää TestFlightin ulkoisen jaon; ulkoisilla pysyy edellinen käännös. [R-9.11]
7. PT:n kuittaama junan kärki jaetaan asennussivulle. Pieni iPad vain kahteen rinnakkaiseen. [R-2.217] [R-9.11]
8. Omistajan iPhonella ei ajeta, mitata eikä testata mitään; iPhone-kuvat Macilla iPhonen koossa. Iso iPad ajetaan vaakana, ellei kohde vaadi pystyä. [R-12.26] [R-9.11] [P-261117-51]
9. Roolit eivät käännä itse: käännös- ja simuvuoro pyydetään Julkaisijalta, ja työ alkaa vasta NYT-viestistä. Juna menee ensin, kolmatta käännöslinjaa ei avata, ja jaettua käännösinfraa muutetaan vain omistajan luvalla. [R-10.4] [R-10.5] [P-261116-15]
10. Simulaattoreita on neljä yhteistä, vuorolukolla yksi rooli kerrallaan; uusia ei luoda. Rooli sammuttaa ajon jälkeen vain omansa. Isolla iPadilla oma lukko, yksi ajo kerrallaan. [R-12.17] [R-12.16]
11. Ajot ovat äänettömiä eivätkä avaa ikkunoita omistajan näytölle; Macin oletusäänilaitetta ei vaihdeta. Ääntä tuottava oma ajo lopetetaan omalla PID:llä. [R-12.10] [R-12.13] [R-12.15]
12. Ajot kuten testit 14; estävä portti päästää kuva-ajon vain viitteellä (kesken oleva koodi tai omistajan päätös) ja tilauksen vain RIVIllä: työlistan otsikko sanatarkasti tai muu. [P-261122-31] [P-261115-kaistat] [P-261116-14] [P-261117-62] [P-261117-63]

EI VIKA:
- Vain iPadilla näkyvä vika löytyy vasta koeversion tarkistuksessa.
- iPhone-mittausta ei ole (ei avoin asia).

TEKOTAPA:
- Simulaattorit: proto-3d/tyokalut/simusarja.sh. Ennen käännöspyyntöä proto-3d/Matkakirja-proto/tyokalut/tarkista.sh (virheitä 0).
- Ajotilaus jono-mac-tilaus.zsh, Mac-linjat (mac-yleis.zsh), lukot, iPad-jonot ja vahdit: julkaisija-tyokalut.
- Muistiajo: testit, suorituskyky-ja-muisti.
