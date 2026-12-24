# Matkakirja ja unohdettu aarre — tilannekatsaus

Päivitetty: 27.9.2026

Tämä sivu kertoo, missä pelin kehitys on nyt. Se on tarkoitettu apurahan arvioijille ja
yhteistyökumppaneille. Luvut (linssien, pelien, kohteiden ja lehtien määrät, kartan tasot
ja uusimmat versiot) päivittyvät sivulle automaattisesti pelin aineistosta; alla olevat
tekstit päivittää päätoimittaja.

## Yleiskuva

Tila: pelattavissa, kehitys jatkuu

Matkakirja ja unohdettu aarre on suomenkielinen seikkailupeli, jossa pelaaja oppii
maailmasta matkustaessaan. Nuori Fogg seuraa isoisänsä vuosien 1873–1875 matkapäiväkirjaa ja
etsii kadonneen luettelon unohdettuja aarteita. Peli on tehty 13 vuotta täyttäneille ja
aikuisille. Kartalla eletään nykyajassa, mutta ulkoasu on vanhan matkakirjan: pergamenttia,
mustetta ja käsin piirretyn kartan tuntua. Peli toimii selaimessa jo nyt, ja iOS-sovellus
on sisäisessä testauksessa. Peli on ilmainen mahdollisimman pitkälle; tulot tulevat
lisätoiminnoista.

Seuraavaksi:
- iOS-sovelluksen julkaisu App Storeen
- ensimmäisten minipelien toteutus
- Euroopan viimeistely: kaikki kaupungit ja maat samalle sisältötasolle ennen muita maanosia

## Kartta ja maailma

Tila: tuotannossa, laajenee

Peli käyttää omaa, itse poltettua karttaa: pergamenttityylinen laattapyramidi kattaa koko
maapallon ja tarkentuu kaupunkitasolle asti. Karttaan on piirretty rajat, joet, järvet ja
meret sekä maaston korkeusvarjostus. iOS-sovelluksen testiversiossa maasto on aidosti
kolmiulotteinen: kameraa voi kallistaa, vuoret nousevat, ja merkittäviä nähtävyyksiä kuvaavat
pelille mallinnetut 3D-pienoismallit. Merellä liikkuu eläimiä ja laivoja, ja valmiiksi pelatun
maan lippu liehuu kartalla. Kaikki kartta-aineisto on avointa tai itse tuotettua; kaupallisia karttapalveluja
ei käytetä.

Seuraavaksi:
- tarkin karttataso myös iOS-sovelluksen pallonäkymään
- lisää erikoismalleja Keski- ja Itä-Euroopan kohteista
- alueiden lataus offline-käyttöön maanosittain

## Sisältö ja oppiminen

Tila: tuotannossa, laajenee

Jokaisesta kaupungista ja jo yli sadasta maasta on oma lehti, joka on kirjoitettu vuosien 1873–1875 matkakirjan
hengessä mutta nykytiedon varassa: historiaa, historian hetkiä, kadonneita aarteita, kulttuuria
ja arkea. Kartalla nostot johdattavat nähtävyyksiin ja tarinoihin, ja jokaisella nostolla on
oma kuvansa. Tekstit voi kuunnella: isoisän ääni lukee lehtiä, ja pelin oma opas, Pulu-kyyhky,
vastaa pelaajan kysymyksiin. Valokuvat ja vanhat kuvat ovat vapaasti käytettäviä (public
domain tai Creative Commons), ja nähtävyyksien kuvat ovat pelille tehtyjä havainnekuvia pelin
omaan tyyliin. Kuvien lisenssit on inventoitu; tekijämerkinnät tulevat näkyviin peliin.

Seuraavaksi:
- nähtävyyskuvien tyylin yhtenäistäminen koko pelissä
- lehtien ja nostojen täydennys Euroopan ohuimpiin kaupunkeihin ja alueisiin
- luennan säätimet (nopeus, jatko samasta kohdasta) molempiin versioihin

## Linssit

Tila: osa pelissä, katalogi kasvaa

Linssit ovat karttakerroksia, jotka näyttävät maailman eri aiheen kautta: keksinnöt
Euroopassa, ihmisen leviäminen maapallolle, astronauttien valokuvat avaruudesta, maailman
radiot suorana, maiden vertailu ja maaston korkeudet. Linssikatalogissa on suunniteltuna
noin 150 linssiä kuudella toteutustavalla, ja jokaisesta on kirjattu, mitä sen avulla oppii
ja miten se liittyy peliin. Katso Linssit-välilehti.

Seuraavaksi:
- yökartta ja uskontojen, tieteen ja löytöretkien aikajanat
- vain iOS-sovelluksessa toimivat 3D-linssit

## Pelit

Tila: suunnitteilla, ensimmäiset 10 valittu

Peliin tulee Euroopan perinteisiä pelejä, joita pelataan tietokonetta tai kaveria vastaan
siinä maassa, josta peli on kotoisin: esimerkiksi mölkky Suomessa, kubb Ruotsissa,
pétanque Ranskassa ja tavli Kreikassa. Pelikatalogissa on 116 peliä kahdeksasta
maantieteellisestä osasta, ja kymmenelle ensimmäiselle on tehty pelisuunnitelma.
Pelit ovat yhtä merkittävä osa kokonaisuutta kuin linssit. Katso Pelit-välilehti.

Seuraavaksi:
- ensimmäisten pelien toteutus
- pelistreak: palkinto peräkkäisinä päivinä pelaamisesta
- lentopeli (vapaa lento vanhalla kaksitasolla) ensi viikon suunnitelmissa

## Natiivi iOS

Tila: sisäisessä testauksessa

iOS-sovellus on rakennettu uudelleen natiivina, jotta kartta liikkuu sulavasti ja maasto
voidaan näyttää kolmiulotteisena. Tavoite on täysi toimintojen vastaavuus selainpelin kanssa:
kaikki pelin toiminnot, lehdet, linssit ja radiot toteutetaan sovellukseen natiivisti.
Uusi testiversio on viime viikkoina julkaistu sisäiseen testaukseen lähes päivittäin, ja jokainen versio
testataan laitteilla ennen jakelua.

Seuraavaksi:
- viimeisimmässä testiversiossa pelin talous, uusi aloitusnäkymä ja uusi lento; seuraavaksi viimeistely
- suorituskyvyn viimeistely iPadille
- App Store -julkaisun valmistelu
