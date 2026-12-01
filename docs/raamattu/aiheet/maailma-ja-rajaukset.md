# maailma-ja-rajaukset · vastuu KK · tarkistettu 24.11.2026

TAVOITE: Pelaaja aloittaa Euroopasta ja näkee koko maapallon, mutta pelattava sisältö kasvaa maanosa kerrallaan omistajan tahdissa. Peli ei vie sota-uutisiin eikä pilkkaa ketään.

SÄÄNNÖT:
1. Muiden maanosien uutta sisältöä (nostot, lehdet, kuvat, mallit, karttatyö, kohde- ja aloituskaupungit) ei tehdä ennen omistajan aloituspäätöstä. Olemassa oleva maailmanlaajuinen sisältö pysyy, ja sen viat korjataan. [R-1.11]
2. Euroopan ulkopuolelle tehdään vain omistajan erikseen päättämät kohteet; kukin tehdään sen päätöksen rajoissa eikä laajenneta. [R-1.12] [R-1.13]
3. Aloituskaupungit ovat Ateena, Pariisi ja Tukholma. Lontoo on tarinan lähtöpaikka eikä valittava; muiden maanosien aloituskaupungit piilotetaan palautettavasti. [R-2.155] [R-2.3]
4. Aloituslista on yksi: laudan aloitusmerkinnät, ja natiivi lukee saman listan. Ensimmäinen valittu kaupunki ratkaisee, minkä mantereen pääaarretta etsitään ensin. [R-2.3]
5. Nykysodista ei tehdä sisältöä: Venäjä, Ukraina ja Syyria ovat mukana kulttuurikohteina, ja Venäjän kaupungeilta ja Kabulilta puuttuu uutisosio. Historialliset taistelut saa näyttää. [R-1.16] Poikkeus: Kiovan ja Odessan saapumistekstissä on yksi tai kaksi rauhallista lausetta siitä, että kaupunki elää sodan keskellä ja ilmahälytykset ovat arkea; ei uutisia, ei taistelujen kuvausta, ei muuta sotasisältöä, ja omistaja näkee lauseet ennen kuin ne menevät peliin. [P-261121-37]
6. Mekka ja Medina tehdään vain omistajan erillisellä päätöksellä ja kunnioittavasti. Paikallisia ei ivata, ei myöskään kohtaamishahmojen suulla. [R-1.16]
7. Sovelluksen nimi on pelaajalle kaikkialla pelkkä Matkakirja, ilman 3D:tä: kotinäyttö, kauppa, TestFlight, Macin ikkuna ja valikot. [R-1.7]
8. Peking pysyy poissa kartalta, kunnes omistaja päättää toisin; Puyin nosto ja Kielletyn kaupungin juoksupeli eivät avaa sitä. [R-2.200]
9. Fokusmoodi on pelin oletus: tietoa, kysymyksiä ja valintoja tulee niukasti kerrallaan, ja kartta nostaa esiin yhden kohteen. [R-2.9]
10. Jokaisen maan pääkaupunki on oma kokoelma, ei pysäkki eikä reitti; napautus avaa maakortin. Maa ilman pelikaupunkia näyttää pääkaupunkinsa aina. [R-1.13]
11. Minivaltiot: lippu, perustiedot, lyhyt esittely, ei maalehteä. Pääkaupunkien kuvat Commonsista. [R-1.13]
12. Jerusalemilla ei pääkaupunkipistettä; Israelin kortti mainitsee hallinnon paikan kuten Ramallahin Palestiinalle, ilman kannanottoa. [R-1.13]
13. Vuodenaika aluksi kaupungittain se, joka näyttää parhaalta: Pariisi kevät; Euroopassa yleensä kevät tai kesä, joissain syksy tai talvi. [P-261201-2]

EI VIKA:
- Linsseissä ja pääkaupunkipisteissä näkyy koko maailma.
- Aloitusvalinnassa ei ole Lontoota eikä muiden maanosien kaupunkeja.

TEKOTAPA:
- Poikkeuskohteiden lista ja tila: työlista.
- Nimen tarkistus kaupassa: tools/testflight/sovellusnimi.py.
- Pääkaupungit: kokoelmat/paakaupungit.json. Linssit: linssit. Tauot: tyolista-ja-karjet.
