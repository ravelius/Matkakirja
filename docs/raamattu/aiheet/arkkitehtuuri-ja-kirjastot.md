# arkkitehtuuri-ja-kirjastot · vastuu NS · tarkistettu 6.12.2026

TAVOITE: Natiivi iOS-peli yhteisistä osista: sama osa kartalla, kaupungeissa, museoissa, peleissä; uusi peli niistä.

SÄÄNNÖT:
1. Unity ja Cesium omin laatoin. Selain ylläpidossa (media-ja-ampari). [R-6.3]
2. Unity LTS:ään ilmestyessä, sitä ennen uusin beeta heti; App Storeen vain lopullisella, edellinen ketju säilyy. [R-6.3] [P-261122-45]
3. Osa kerran yhteiseksi erityylisiin peleihin: tyyli asetuksista, ei kopiosta. Ero yhteiseen osaan. [P-261112-1] [R-2.201]
4. Kaikki kirjaston kautta. Otsakkeet 7 tasoa; osa yhdellä haulla; ensin KIRJASTOT-rivi; portti kirjasto-portti.py. Sisältö: pelissa/<osio>.md. [P-261129-24] [P-261207-70] [P-261112-1] [P-261129-8] [P-261129-9] [P-261129-11] [P-261129-13] [P-261129-14]
5. Tiedolla ja suureella yksi paikka ja yksi kirjoittaja; muut lukevat. [P-261112-18] [P-261111-3]
6. Moduulilla yksi vastuu, kirjattu rajapinta ja hyväksymistesti; riippuvuus yhteen suuntaan (säännöt → tila → näkymä; sisältö dataa). [R-6.18] [P-261111-3]
7. Asetukset osalle luonnissa; ei muuttuvia staattisia kytkimiä. Kuvaparin toinen haarassa tai testikomennolla; hylätty pois. [P-261112-20]
8. Ruudulla lasketaan vain muuttuva; paikallaan pysyvä etukäteen. [P-261112-19]
9. Mittarit, testikomennot, lokit omiin tiedostoihin; rajapintatesti koodin mukana. [P-261112-19]
10. Paketit: Unityn omat ensin; maksullinen vain omistajan ostona. [R-2.125] [R-11.5]
11. Natiivissa ei web-koodia: lehdet UI Toolkitilla sisältöpaketista. [R-6.4]
12. → lataus-ja-kaynnistys 14 [R-2.41]
13. Käsityön palautus: mitä kirjastoon, miksi ei. [P-261121-8]
14. Yksi kokonaissuunnitelma. Parannettu osa kaikkiin kaupunkeihin; selvä muutos omistajalle vertailuna. Vartija: valintataulujen kultaiset testit. [P-261121-24] [P-261121-26] [P-261121-30] [P-261122-20]
15. Järjestys: talot ja katot maittain, puut ja puistot, äänimaisema. UI:n osat myöhemmin (nyt huononemisen esto); pelien runko Juoksupelissä. [P-261121-31] [P-261121-32]
16. → aika-ja-ulkoasu 9 [P-261123-12]
17. Osan tunnus = rakennusosa ja muoto; tyylilaji (muotokielen alla), aikakausi, termi arkin kentät; tiedosto tyyliperheet/tyylilajit/. Monistus S|L|J (johdettu_osasta, yksi porras)|U; ensin yksi malli, lisää vain tunnusosaan. Uudelleenkäytön koe: seuraavan kohteen valmiin ehto. [P-261124-13] [P-261124-14] [P-261124-17]
18. Ennen lajin/kaupungin korjausta: onko yleinen? Yleinen kerralla yhteiseksi; vanhat yksittäiskorjaukset inventoidaan ja yleistetään ennen toista kaupunkia. [P-261129-7] [P-261203-23]
19. Ensin keveys: kuvan tahti, lento, saapuminen; toteutus vasta suunnitelmasta. [P-261205-15] [P-261205-18] [P-261206-8] [P-261207-27]
20. Peli alusta: Swift ja välikerros; vanhaan vain 322:n korjaukset. [P-261213-31]
21. Vanhan pelin kirjasto (66 osaa: kamera, taidehistorian palat ym.) tuodaan uuteen: taulukko K/suunnitelmat/20261219-vanhan-kirjaston-tuonti.md, järjestys KK; kärkitöiden rinnalla. Taulukon jälkeen puuttuva osa tuodaan ennen uutta omaa toteutusta, ja jokaisen uuden kansion KIRJASTO- ja VANHA-rivi tarkistetaan taulukkoa vasten. [P-261219-11] [P-261219-12]
22. Kaikki kulkee kirjaston kautta, ettei samaa tehdä usealla tavalla: uuden pelin jokaisella yhteisellä osalla kirjastorivi (KIRJASTOT-kortit); portti hylkää tehtävän ja palautuksen, jonka uusi osa ei ole kirjastossa tai joka tekee kirjastossa olevan toisin; "tehty toisin" -osille yksi tapa (KK päättää). [P-261219-13]

EI VIKA:
- Natiivissa ei turvatilaa.
- Säännöt 5–9: uusi ja uudelleen kirjoitettava.

TEKOTAPA:
- Osat: KIRJASTOT*.md; rajapinnat RAJAPINTA.md; suunnitelma 20261121-kirjastojen-kokonaisuus; malli 20261111-juoksupeli-tavoiterakenne.
