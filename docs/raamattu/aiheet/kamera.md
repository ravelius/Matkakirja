# kamera · vastuu PK · tarkistettu 22.11.2026

TAVOITE: Kamera liikkuu kuin elokuvassa, pehmeästi ilman nykäyksiä. Käsiala sama kaikkialla, vain tahti vaihtuu.

SÄÄNNÖT:
1. Yksi kamerakirjasto; uusi kohtaus käyttää sitä heti, ei omaa liike- tai pehmennyskoodia. [P-261112-1]
2. Kuvan tuottaa aina Kameralaite; kohtaus antaa vain tavoitteen. [P-261112-1]
3. Tavoitteen antaa yksi ajuri: ohjaaja, seuraaja tai pelaajan ote. [R-4.24]
4. Paikka, nopeus ja kiihtyvyys aina jatkuvia, myös vaihdossa ja keskeytyksessä: liitoksen tekee KameraKirjoittaja, ei kohtaus. Uusi liike jatkaa edellisen vauhdilla. Leikkaus vain kirjaston nimetyllä syyllä: täyden peitteen alla, seuraajan U-käännöksessä, kohtauksen alussa peitteen alla tai käsikirjoitetun esityksen otoksena; ei hypyn peitoksi. [R-4.24] [P-261112-2] [P-261122-15]
5. Kameraan kirjoittaa vain KameraKirjoittaja, myös kuvakulman. [R-4.24]
6. Voimakkuus ja tahti käsialaprofiilista (data; museo hiljempaa); kohtauksella ei omia lukuja. [P-261111-1] [P-261118-18]
7. Käyrät ja jouset tulevat Liikepohjasta. Yleinen siirtymä Kolmivaihe: pehmeä kiihdytys, tasainen keskiosa, pehmeä jarrutus, enimmäiskesto, ehdoton nopeuskatto, myös noston ja pallon kulmassa; suoristus enintään 35 °/s. Poikkeus: paluulento 14 s ja elokuvalliset saapumiset. [R-2.68] [P-261122-15] [P-261122-18] [P-261122-21]
8. Akselit liikkuvat yhtä aikaa; ei pyöritystä paikallaan: etenee sivuttain tai vinosti, kääntyy menosuuntaan vain ~15°. [R-2.69]
9. Lentorata elokuvan, ei droonin: yksi viiva, pitkät S-mutkat, kaarevuus muuttuu vähitellen. Kallistus kaarteen puolelle profiilin rajoissa, peruskartalla kaikissa siirtymissä. Radan ja ohjauksen suunnittelee Suunnittelu. [P-261118-18] [P-261117-111] [P-261118-31] [P-261118-34] [P-261118-39]
10. Siirroissa ei mustaa välähdystä eikä häivytystä. [R-2.202]
11. Kohteella kamera kaartaa, nousee ja vaihtaa etäisyyttä; kaarre alkaa jarrutuksessa, jatkuu kiihdytykseen ja palaa alemmas. [P-261118-18]
12. Seurattava pysyy kuvassa. [R-2.166]
13. Kertoja, tehosteet ja kamera samalla aikajanalla; tauko pysäyttää kertojan ja tekstit. [R-4.23]
14. Lopun tarpeet ladataan ennen alkua; yli 20 ms:n ruutu liikkeessä tai 1 s sen jälkeen hylkää ajon. [R-4.24]
15. Pelaajan ohjaus kamerakirjastossa: kortti ohjain. [P-261122-17]
16. Vanha kohtaus kirjastoon työlistan järjestyksessä; valmis, kun vanha poistettu. [P-261112-1]
17. Pulun silmin -näkymä (laajakulma, linnun lento) kävelyssä; palat PS1–PS5 kävelyn ja ihmisten jälkeen. [P-261123-16]

EI VIKA:
- Kamera ei nyökkää kiihdyttäessä eikä jarruttaessa.
- Kisko hidastaa mutkissa.
- Kesken liikkeen karttaan tartuttaessa kuva liukuu hetken ennen kuin jää sormen alle.
- Käsikirjoitettu liike asettuu perille pienellä viiveellä.

TEKOTAPA:
- KIRJASTOT.md rivi kamera. Vahdit (lähtötaso vain pienenee): kameravahti.py, liikevahti.py, pehmeysvahti.py. Testit: KamerasaumaTestit.
- Radan rajat: Kameratarkastus, Linssit-testit, kasialamittarin R- ja K-rivit; käsiala tallenteesta.
