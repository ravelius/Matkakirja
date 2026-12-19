# ohjain · vastuu PK · tarkistettu 7.12.2026

TAVOITE: Pelaaja ohjaa kameraa sauvoilla, eleillä ja peliohjaimella samalla tuntumalla kaikkialla: liike alkaa ja hiipuu pehmeästi, ohjaus pysyy tarkkana.

SÄÄNNÖT:
1. Ohjaimen käytös on kamerakirjaston osa (Ohjainkaytos): yksi koti; arvot datassa profiileittain (kartta, nosto, pallo, kävely). [P-261122-17] [P-261112-1]
2. Jokainen akseli kulkee yhden funktion kautta (Ohjainakseli): kuollut alue, käyrä ja jousi. Pehmeä alku ja hiipuminen päästön jälkeen ovat akselin, ei kutsujan. [P-261122-16] [P-261122-17]
3. Kuollut alue sama kaikkialla, ellei profiili perustele muuta. [P-261122-17]
4. UI lukee ja piirtää sormen ja sauvan; se antaa raa'an poikkeaman, ei herkkyyksiä, suuntia eikä suotimia. [P-261122-17]
5. Vaihto ohjaimesta kameran omaan liikkeeseen jatkaa sauvan vauhdista. [P-261122-15]
6. Pelaaja panoroi ja loitontaa vapaasti koko pallolla ja pääsee joka kaupungissa yhtä lähelle; nipistyksen alle 15–20°:n kierto ohitetaan. [R-2.15] [R-6.11] [P-261121-12]
7. Kartan sauvat ovat Ohjain-napin takana ja palaavat sinne 10 s käyttämättöminä. Nappi näkyy, ei syki. Sauvat rauhalliset, eteen-taakse nopea; kulman säätö käänteinen ja hitaampi. [P-261113-19] [P-261122-8] [P-261122-16]
8. Kävelyssä hidas sormiveto kääntää näkymää yksi yhteen: sormi pysyy kohteen päällä; vain nopea veto kiihdyttää. [P-261128-6] [P-261204-20]
9. Kävely: alin noin 4/15 ruudusta on sauva: poikkeama alkupisteestä on suunta ja vauhti (ylös eteen, alas taakse, sivulle sivuttain), ja kävely jatkuu sormen nousuun asti; ei vieritä matkaa. Ylempi osa kääntää katsetta ja napautus kävelee kohtaan. Vedon aikana rajalla hento katkoviiva, vasemmalla teksti katse/kävely. [P-261202-2] [P-261130-12] [P-261130-15] [P-261201-11]
10. iPad: levitys lähimmästä lennosta kävelyyn, nipistys kävelystä lentoon, ilman kytkintä; kävelyssä ei muuta zoomia; Nouse jää. [P-261207-66] [P-261202-5]
11. Kävelyssä pitkä veto kiihdyttää hölkän kovemmaksi tai juoksuksi; napautus vie nopealla juoksulla. [P-261203-9]
12. Lennossa kahden sormen kierron keskipiste pysyy sormien välissä. [P-261203-16]
13. Lennossa kallistus vasemman reunan viivasta (veto ylös/alas); kaksi sormea vain kierto, zoom, siirto. Katse ja veto: hienovarainen pehmennys vain alussa, ei kuminauhaa. [P-261204-8] [P-261204-20] Viiva ei ulotu yläpalkin kuvakkeeseen. [P-261204-37]
14. Kuin Google Earth: kallistus eleeseen, kohde sormen alla, pehmeä liuku; säätimet pois kehitysvalikosta. Alkaa ennen kevennyksiä, suunnitelma ensin. [P-261206-26] Yhden sormen veto liukuu noston jälkeen ja kulkee koko ruudun korkeuden. [P-261207-29]
15. Levitys laskee kadulle vain, kun kamera on eleen alkaessa jo alimmalla lentokorkeudella; ylempänä levitys vain lähentää rajalle (yksi raja koko peliin, myös rulla; testi). [P-261219-17]

EI VIKA:
- Sauvan päästön jälkeen kuva liukuu hetken ja pysähtyy pehmeästi.

TEKOTAPA:
- Data tyylikirja/ohjain.json, koodi KAM/Ohjainkaytos.cs ja vastaavuustesti.
- Testit: OhjainkaytosTestit (joka profiili ja akseli). Kameravahdin luokka ohjainlähteet: lähtötaso vain pienenee.
- Suunnitelma: K/suunnitelmat/20261122-kamera-aina-pehmeasti.md luku 5.


