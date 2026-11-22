# kamera · vastuu PK · tarkistettu 22.11.2026

TAVOITE: Kamera liikkuu kuin hyvässä elokuvassa: pehmeästi, usealla akselilla yhtä aikaa, ilman nykäyksiä. Käsiala on sama kaikkialla; vain tahti vaihtuu.

SÄÄNNÖT:
1. Yksi kamerakirjasto; uusi kohtaus käyttää sitä heti, ei omaa liike- tai pehmennyskoodia. [P-261112-1]
2. Kuvan tuottaa aina sama runko (Kameralaite); kohtaus antaa vain tavoitteen. [P-261112-1]
3. Tavoitteen antaa yksi ajuri: ohjaaja (käsikirjoitus), seuraaja (liikkuva kohde) tai pelaajan ote. [R-4.24]
4. Paikka, nopeus ja kiihtyvyys ovat aina jatkuvia, myös liikkeen vaihtuessa tai keskeytyessä. Leikkaus vain täyden peitteen alla tai seuraajan U-käännöksessä, ei paikan hypyn peitoksi. [R-4.24] [P-261112-2]
5. Kameraan kirjoittaa vain KameraKirjoittaja [R-4.24]
6. Voimakkuus ja tahti tulevat käsialaprofiilista (data) (museo hiljempaa). Kohtauksella ei ole omia lukuja. [P-261111-1] [P-261118-18]
7. Kaikki käyrät ja jouset tulevat Liikepohjasta; ei lineaarisia pätkiä. Liike alkaa ja päättyy aina pehmeästi (ease in out), myös noston kulmassa. [R-2.68] [P-261122-15]
8. Usea akseli liikkuu yhtä aikaa. Ei pyöritä paikallaan: etenee sivuttain tai vinosti, kääntyy menosuuntaan vain ~15°. [R-2.69]
9. Lentorata on elokuvan, ei droonin: yksi viiva, pitkiä S-mutkia, kaarevuus muuttuu vähitellen. Kamera kallistuu kaarteen puolelle profiilin rajoissa, peruskartalla kaikissa siirtymissä. Radan ja ohjauksen suunnittelee Suunnittelu. [P-261118-18] [P-261117-111] [P-261118-31] [P-261118-34] [P-261118-39]
10. Siirroissa ei mustaa välähdystä eikä häivytystä. [R-2.202]
11. Kohteella kamera kaartaa, nousee ja muuttaa etäisyyttä yhtä aikaa; kaarre alkaa jarruttaessa, jatkuu kiihdytykseen ja palaa alemmas. [P-261118-18]
12. Seurattava kohde pysyy kuvassa [R-2.166]
13. Kertoja, tehosteet ja kamera samalla aikajanalla; tauko pysäyttää kertojan ja tekstityksen. [R-4.23]
14. Lopussa tarvittava ladataan ennen alkua; yli 20 ms:n ruutu liikkeessä tai 1 s sen jälkeen hylkää ajon. [R-4.24]
15. Pelaaja panoroi ja loitontaa vapaasti koko pallolla ja pääsee joka kaupungissa yhtä lähelle; nipistyksen alle 15–20°:n kierto ohitetaan. [R-2.15] [R-6.11] [P-261121-12]
16. Vanha kohtaus siirtyy kirjastoon työlistan järjestyksessä; valmis, kun vanha poistettu. [P-261112-1]
17. Ohjaimen käytös on kamerakirjaston osa. Kartan sauvat ovat Ohjain-napin takana ja palaavat sinne 10 s käyttämättöminä. Nappi näkyy, ei syki. Sauvat rauhalliset, eteen-taakse nopea; kulman säätö käänteinen ja hitaampi, liikkeet alkavat ja hiipuvat hienovaraisen pehmeästi. [P-261113-19] [P-261122-8] [P-261122-16] [P-261122-17]

EI VIKA:
- Kamera ei nyökkää kiihdytyksessä eikä jarrutuksessa.
- Kisko hidastaa mutkissa
- Käsikirjoitettu liike asettuu perille pienellä viiveellä.

TEKOTAPA:
- Kirjasto: KIRJASTOT.md rivi kamera. Vahdit (lähtötaso vain pienenee): kameravahti.py, liikevahti.py.
- Radan rajat: Kameratarkastus, Linssit-testit ja kasialamittarin R- ja K-rivit; käsiala tallenteesta.
