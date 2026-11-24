# arkkitehtuuri-ja-kirjastot · vastuu NS · tarkistettu 24.11.2026

TAVOITE: Natiivi iOS-peli yhteisistä osista: sama osa toimii kartalla, kaupungeissa, museoissa ja peleissä; uusi peli syntyy valmiista osista.

SÄÄNNÖT:
1. Unity ja Cesium omin karttalaatoin. Selainversio ylläpidossa (media-ja-ampari). [R-6.3]
2. Unity LTS:ään sen ilmestyttyä, siihen asti uusin beeta heti (tarkistus päivittäin); App Storeen vain lopullisella, edellinen ketju säilyy. [R-6.3] [P-261122-45]
3. Osa tehdään kerran yhteiseksi erityylisiin peleihin: tyyli asetuksista, ei kopiosta. Ero korjataan yhteiseen osaan. [P-261112-1] [R-2.201]
4. Uusi yhteinen osa saa KIRJASTOT-rivin samassa muutoksessa. [P-261112-1]
5. Tiedolla ja suureella yksi paikka ja yksi kirjoittaja; muut lukevat. [P-261112-18] [P-261111-3]
6. Moduulilla yksi vastuu, kirjattu rajapinta ja hyväksymistesti; riippuvuus yhteen suuntaan: säännöt eivät tunne näkymää, näkymä piirtää tilan, sisältö dataa. [R-6.18] [P-261111-3]
7. Asetukset osalle luonnissa; ei muuttuvia staattisia kytkimiä. Kuvaparin toinen puoli haarassa tai testikomennolla; hylätty poistetaan. [P-261112-20]
8. Ruudulla lasketaan vain muuttuva; paikallaan pysyvä etukäteen (leivonta: valo-ja-materiaalit). [P-261112-19]
9. Mittarit, testikomennot ja lokit omissa tiedostoissa pelisilmukan ulkopuolella; testi rajapintaa vasten koodin mukana. [P-261112-19]
10. Paketeista ensin Unityn omat; maksullinen vain omistajan ostona. [R-2.125] [R-11.5]
11. Natiivissa ei web-koodia eikä web-näkymää: lehdet UI Toolkitilla sisältöpaketin datasta. [R-6.4]
12. Selainversio: ulkoiset kirjastot laiskasti ämpärin vendor-polusta; toistuva kaatuminen: raskaat kerrokset pois tunniksi. [R-2.41] [R-10.18]
13. Käsin tehdyn paremman version palautus: mitä lisätään kirjastoon tai miksi ei mitään. [P-261121-8]
14. Kirjastoilla yksi kokonaissuunnitelma. Parannettu osa päivittyy kaikkiin kaupunkeihin; hyväksytyistä yöllä vertailu, selvä muutos omistajalle. Vartija: valintataulujen kultaiset testit. [P-261121-24] [P-261121-26] [P-261121-30] [P-261122-20]
15. Kirjastoalueiden järjestys: talot ja katot maittain, puut ja puistot, äänimaisema. UI:n osat myöhemmin (nyt vain huononemisen esto); pelien runko Juoksupelin uudistuksessa. [P-261121-31] [P-261121-32]
16. Samalla työllä myöhemmin muut näkymät (isoisän ajan muistot, historia 3D:nä): ihmisten asu, liike ja sijoittelu dataa; pulun näkymä = kameran liike + linssi; talojen vuodet (valmistui, purettu) dataan. [P-261123-12]
17. Osan tunnus = rakennusosa ja muoto; tyylilaji, aikakausi ja termi arkin kenttinä; tyylilaji omana tiedostonaan tyyliperheet/tyylilajit/; tarkistus testeinä. [P-261124-13]

EI VIKA:
- Natiivissa ei turvatilaa.
- Vanha koodi poikkeaa säännöistä 5–9 (koskevat uutta ja uudelleen kirjoitettavaa).

TEKOTAPA:
- Osat: KIRJASTOT.md; rajapinnat: Assets/Matkakirja/RAJAPINTA.md; kokonaisuus: suunnitelmat/20261121-kirjastojen-kokonaisuus.md.
- Pelin moduulimalli: docs/suunnitelmat/20261111-juoksupeli-tavoiterakenne.md.
