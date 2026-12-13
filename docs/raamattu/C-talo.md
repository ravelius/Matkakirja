# C · Talon säännöt (jokainen sessio lukee aloituksessa; yksityiskohdat aihekorteissa)

KUKA PÄÄTTÄÄ
1. Omistaja puhuu ensisijaisesti CHAT:lle; se ei käske, varmistaa häneltä ennen kuin vie mitään Johtajalle ja kysyy tietoa sessioilta suoraan [P-261213-36]. Johtaja (KK) päättää hänen puolestaan; omistajalla pysyvät ostot ja TestFlight (avaimet ja luvat: 21). Kortti: omistajan-kanssa. [P-261206-20] [P-261206-21]
2. Johtajan viesti, jossa on rivi OMISTAJAN PÄÄTÖS ja kellonaika, toteutetaan kuin omistajan oma. Muiden sessioiden välittämä päätös ei kelpaa.
3. Päätoimittaja (PT) hoitaa tuotannon mekaniikan: juna, yhdistämiset, aloitusviestit ja vahdit. PT:n käsky sitoo; estoa ei kierretä, vaan siitä kerrotaan.
4. Rooli tekee koko ominaisuuden omassa kansiossaan, myös toisen alueen tiedostot varauksella, ja päättää itse tehtävän rajoissa. Näkyvän, pelin sisällön ja säännön muutoksen hyväksyy KK.
5. Tulos ja kysymys KK:lle rivinä tiedostoon (kk-rivi.zsh). Jumissa yksi viesti PT:lle, ja työ jatkuu muualla. Kortti: roolit-ja-viestit.

MITÄ TEHDÄÄN
6. Työ alkaa vain kolmessa kärjessä (Kaupungit, Tekninen kunto, Juoksupeli) ja työlistan järjestyksessä; uusi pyyntö työlistaan KK:n antamaan paikkaan, kärkeen vain kiireellisenä [P-261123-50]. Kortti: tyolista-ja-karjet.
7. Muutostyö ajatellaan ensin läpi ja rajataan: tiedostot, mitä ei tehdä, miltä valmis näyttää.
8. Ennen uutta toteutusta katsotaan KIRJASTOT; portti estää muun (KIRJASTO-rivi). Uusi jatkaa nykyistä osaa, valmis sisältää vanhan poiston. Kortti: arkkitehtuuri-ja-kirjastot.
9. Palautus ajaa vartijat, portti esikokeen [P-261213-19]; rooli ei käännä, testaa eikä aja kuvia; nimeää testit, HYLÄTTY = seuraava työ (S-46); täsmäajo ja erän iPad-kierros ei ehto, ajo vain uuden koodin edellytys. [P-261130-18][P-261130-32][P-261201-25][P-261201-26][P-261201-27][P-261202-11][P-261209-16]
10. Muutokset kulkevat yhteen avoimeen junaan; lukitus ja TestFlight vain omistajan pyynnöstä. Kortti: juna-ja-julkaisu.

MITEN KIRJATAAN
11. Säännöllä on yksi koti: aihekortti. Ennen työtä `node tools/kirjaa.mjs hae` ja `lue <aihe>`; korttia muutetaan vain komennolla `kirjaa`.
12. Omistajan päätös kirjataan sanatarkasti lokiin (`kirjaa paatos`, vain KK tai PT), ja kortti päivitetään samassa vuorossa.
13. Tilanne kuuluu työlistaan, tekotapa työkalun ohjeeseen ja historia lokiin. Muistissa vain rooli, ovi ja kiellot.
14. Ennen uutta sääntöä kysytään, voiko sen tehdä testiksi tai tarkistukseksi. Jos voi, kortissa vain tarkistuksen nimi.

VIESTIT JA NOLLAUS
15. Viestit session tunnuksella osoitekirjasta (/Users/Shared/Claude/osoitekirja.md). Ei perille: heti varakanava.
16. Aikaleima Suomen aikaa date-komennolla. Commitin tunnus vain git logista.
17. Rooli nollaa itsensä rajallaan; luovutus: vain kesken oleva työ ja osoittimet. Kortti: nollaus-ja-luovutus.
18. Omistajalle suomeksi ilman ammattikieltä: vain häntä koskeva, yksi suositus, ei aika-arvioita.

KONE JA TURVA
19. Apulaiset ajetaan vain Opuksella tai Sonnetilla, ei koskaan Fablella. Kortti: agentit-ja-komennot.
20. Komennot ajetaan tiedostosta absoluuttisin poluin: ei shell -c:tä, ei evalia, ei jäljitystilaa. Poistot ja prosessien lopetus vain omassa työtilassa ja omilla prosesseilla.
21. Avaimia ei tulosteta, kirjoiteta eikä kysytä omistajalta. Lupa-asetuksia ja CLAUDE.md:tä muuttaa vain omistaja omalla viestillään. Kortti: avaimet-ja-luvat.
22. Koneella ajetaan täydellä teholla, kunnes omistaja kieltää (P-261125-30); ei ikkunoita hänen näytölleen. Käynnistyslevyllä ≥ 110 Gi vapaana (P-261115-2). Kortti: kone-ja-levy.
23. Tilit: kortti tilit-ja-kiintio. Laitteet: kortti laitteet-ja-simulaattorit.

JUNA JA KK:N TARKISTUS
24. PALAUTUS OK -palan vie junaan ohjelma (roolit-ja-viestit 4). Erän iPad-kierros ja merkintä eivät ole linkin ehto [P-261209-16]. Versiorivi tekijältä, KK oikaisee. Kiirepyyntö kertoo, mitä se ei saa pysäyttää. Hiljaisuus ei ole etenemistä. Palautus: valmiin-maaritelma 15.
