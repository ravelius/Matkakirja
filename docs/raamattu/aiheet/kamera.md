# kamera · vastuu PK · tarkistettu 22.11.2026

TAVOITE: Kamera liikkuu kuin elokuvassa: pehmeästi, ilman nykäyksiä. Käsiala on sama kaikkialla; vain tahti vaihtuu.

SÄÄNNÖT:
1. Yksi kamerakirjasto; uusi kohtaus käyttää sitä heti, ei omaa liike- tai pehmennyskoodia. [P-261112-1]
2. Kuvan tuottaa aina sama runko (Kameralaite); kohtaus antaa vain tavoitteen. [P-261112-1]
3. Tavoitteen antaa yksi ajuri: ohjaaja, seuraaja tai pelaajan ote. [R-4.24]
4. Paikka, nopeus ja kiihtyvyys ovat aina jatkuvia, myös liikkeen vaihtuessa tai keskeytyessä: liitoksen tekee KameraKirjoittaja, ei kohtaus. Uusi liike jatkaa edellisen vauhdista. Leikkaus vain kirjaston nimetyllä syyllä: täyden peitteen alla, seuraajan U-käännöksessä, kohtauksen alussa peitteen alla tai otoksena vain käsikirjoitetussa esityksessä; ei paikan hypyn peitoksi. [R-4.24] [P-261112-2] [P-261122-15]
5. Kameraan kirjoittaa vain KameraKirjoittaja, myös kuvakulman. [R-4.24]
6. Voimakkuus ja tahti tulevat käsialaprofiilista (data; museo hiljempaa). Kohtauksella ei ole omia lukuja. [P-261111-1] [P-261118-18]
7. Kaikki käyrät ja jouset tulevat Liikepohjasta; ei lineaarisia pätkiä. Liike alkaa ja päättyy aina pehmeästi, ja sen tahti pysyy profiilin kulmanopeuden ja kulmakiihtyvyyden rajoissa, myös noston ja pallon kulmassa. Liikkeellä on enimmäiskesto: pitkässä keskivaihe nopeutuu, alku ja loppu pehmeinä. [R-2.68] [P-261122-15] [P-261122-18]
8. Usea akseli liikkuu yhtä aikaa. Ei pyöritä paikallaan: etenee sivuttain tai vinosti, kääntyy menosuuntaan vain ~15°. [R-2.69]
9. Lentorata on elokuvan, ei droonin: yksi viiva, pitkiä S-mutkia, kaarevuus muuttuu vähitellen. Kamera kallistuu kaarteen puolelle profiilin rajoissa, peruskartalla kaikissa siirtymissä. Radan ja ohjauksen suunnittelee Suunnittelu. [P-261118-18] [P-261117-111] [P-261118-31] [P-261118-34] [P-261118-39]
10. Siirroissa ei mustaa välähdystä eikä häivytystä. [R-2.202]
11. Kohteella kamera kaartaa, nousee ja muuttaa etäisyyttä; kaarre alkaa jarruttaessa, jatkuu kiihdytykseen ja palaa alemmas. [P-261118-18]
12. Seurattava kohde pysyy kuvassa. [R-2.166]
13. Kertoja, tehosteet ja kamera samalla aikajanalla; tauko pysäyttää kertojan ja tekstit. [R-4.23]
14. Lopussa tarvittava ladataan ennen alkua; yli 20 ms:n ruutu liikkeessä tai 1 s sen jälkeen hylkää ajon. [R-4.24]
15. Pelaajan ohjaus on kamerakirjaston osa: kortti ohjain. [P-261122-17]
16. Vanha kohtaus siirtyy kirjastoon työlistan järjestyksessä; valmis, kun vanha poistettu. [P-261112-1]

EI VIKA:
- Kamera ei nyökkää kiihdytyksessä eikä jarrutuksessa.
- Kisko hidastaa mutkissa.
- Kun pelaaja tarttuu karttaan kesken liikkeen, kuva liukuu hetken ennen kuin jää sormen alle.
- Käsikirjoitettu liike asettuu perille pienellä viiveellä.

TEKOTAPA:
- Kirjasto: KIRJASTOT.md rivi kamera. Vahdit (lähtötaso vain pienenee): kameravahti.py, liikevahti.py, pehmeysvahti.py. Testit: KamerasaumaTestit.
- Radan rajat: Kameratarkastus, Linssit-testit, kasialamittarin R- ja K-rivit; käsiala tallenteesta.
