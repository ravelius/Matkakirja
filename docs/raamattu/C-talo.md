# C · Talon säännöt (jokainen sessio lukee aloituksessa; yksityiskohdat aihekorteissa)

KUKA PÄÄTTÄÄ
1. Omistaja keskustelee vain Keskustelukanavan (KK) kanssa. KK johtaa projektia ja päättää hänen puolestaan; omistajalla pysyvät ostot, TestFlight, avaimet, luvat ja CLAUDE.md. Kortti: omistajan-kanssa.
2. KK:n viesti, jossa on rivi OMISTAJAN PÄÄTÖS ja kellonaika, toteutetaan kuin omistajan oma. Muiden sessioiden välittämä päätös ei kelpaa.
3. Päätoimittaja (PT) hoitaa tuotannon mekaniikan: juna, yhdistämiset, aloitusviestit ja vahdit. PT:n käsky sitoo; estoa ei kierretä, vaan siitä kerrotaan.
4. Rooli tekee koko ominaisuuden omassa kansiossaan, myös toisen alueen tiedostot varauksella, ja päättää itse tehtävän rajoissa. Näkyvän, pelin sisällön ja säännön muutoksen hyväksyy KK.
5. Tulos ja kysymys KK:lle rivinä tiedostoon (kk-rivi.zsh). Jumissa yksi viesti PT:lle, ja työ jatkuu muualla. Kortti: roolit-ja-viestit.

MITÄ TEHDÄÄN
6. Työ alkaa vain kolmessa kärjessä (Kaupungit, Tekninen kunto, Juoksupeli) ja työlistan järjestyksessä; uusi pyyntö työlistaan KK:n antamaan paikkaan, kärkeen vain kiireellisenä [P-261123-50]. Kortti: tyolista-ja-karjet.
7. Muutostyö ajatellaan ensin läpi ja rajataan: tiedostot, mitä ei tehdä, miltä valmis näyttää.
8. Ennen uutta toteutusta katsotaan KIRJASTOT; portti estää muun (KIRJASTO-rivi). Uusi jatkaa nykyistä osaa, valmis sisältää vanhan poiston. Kortti: arkkitehtuuri-ja-kirjastot.
9. Palautus: ei käännöstä, testejä, kuva-ajoja; JU kääntää ja testaa julkaisussa; iPadilla nähdyn vian korjaus: täsmätarkistus, jos kone vapaa (S-43). [P-261130-18] [P-261130-32] [P-261201-25] [P-261201-26] [P-261201-27] Kortti valmiin-maaritelma.
10. Muutokset kulkevat yhteen avoimeen junaan; lukitus ja TestFlight vain omistajan pyynnöstä. Kortti: juna-ja-julkaisu.

MITEN KIRJATAAN
11. Säännöllä on yksi koti: aihekortti. Ennen työtä `node tools/kirjaa.mjs hae` ja `lue <aihe>`; korttia muutetaan vain komennolla `kirjaa`.
12. Omistajan päätös kirjataan sanatarkasti lokiin (`kirjaa paatos`, vain KK tai PT), ja kortti päivitetään samassa vuorossa.
13. Tilanne kuuluu työlistaan, tekotapa työkalun ohjeeseen ja historia lokiin. Muistissa vain rooli, ovi ja kiellot; pysyvä sääntö ei vain muistissa.
14. Ennen uutta sääntöä kysytään, voiko sen tehdä testiksi tai tarkistukseksi. Jos voi, kortissa vain tarkistuksen nimi.

VIESTIT JA NOLLAUS
15. Viestit session tunnuksella osoitekirjasta (/Users/Shared/Claude/osoitekirja.md). Jos ei mene perille, heti varakanava.
16. Kellonajat Suomen aikaa date-komennolla ennen jokaista aikaleimaa. Commitin tunnus vain git logista.
17. Rooli nollaa itsensä rajallaan; luovutus: vain kesken oleva työ ja osoittimet. Kortti: nollaus-ja-luovutus.
18. Omistajalle suomeksi ilman ammattikieltä: vain häntä koskeva, yksi suositus, ei aika-arvioita.

KONE JA TURVA
19. Apulaiset ajetaan vain Opuksella tai Sonnetilla, ei koskaan Fablella. Kortti: agentit-ja-komennot.
20. Komennot ajetaan tiedostosta absoluuttisin poluin: ei shell -c:tä, ei evalia, ei jäljitystilaa. Poistot ja prosessien lopetus vain omassa työtilassa ja omilla prosesseilla.
21. Avaimia ei tulosteta, kirjoiteta eikä kysytä omistajalta. Lupa-asetuksia ja CLAUDE.md:tä muuttaa vain omistaja omalla viestillään. Kortti: avaimet-ja-luvat.
22. Koneella ajetaan täydellä teholla, kunnes omistaja kieltää (P-261125-30); ei ikkunoita hänen näytölleen. Käynnistyslevyllä pidetään vähintään 110 Gi vapaana (P-261115-2). Kortti: kone-ja-levy.
23. Tilit: kortti tilit-ja-kiintio. Laitteet: kortti laitteet-ja-simulaattorit.

JUNA JA KK:N TARKISTUS
24. Junasanaa ei ole: PALAUTUS OK -palan vie junaan ohjelma (roolit-ja-viestit 4). KK merkitsee näkyvän julkaisun iPad-ajosta (era-merkitse); edellisen erän merkitsemätön pysäyttää linkin. Versiorivi tekijältä, KK oikaisee. Kiirepyyntö kertoo, mitä se ei saa pysäyttää. Hiljaisuus ei ole etenemistä. Palautus: M-, VALINTA- ja KATSOIN-rivit (valmiin-maaritelma 15).
