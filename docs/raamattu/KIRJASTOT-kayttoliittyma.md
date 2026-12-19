# KIRJASTOT · käyttöliittymä: tekstit, kyltit, laput ja kortit (yksi rivi per kirjasto; ovi: node tools/kirjaa.mjs kortti KIRJASTOT-KAYTTOLIITTYMA <tiedosto>; peli ja sisältö: KIRJASTOT-peli.md; kartta ja kaupunki: KIRJASTOT.md; suorituskyky ja lataus: KIRJASTOT-tekniikka.md)

Uusi toteutus nimeää rivin, jota se jatkaa; valmis sisältää vanhan toteutuksen poiston. Polut ilman Assets/Matkakirja/-alkua ja .cs-päätettä; tyyliperheet/ = Kartta/Resources/tyyliperheet/. Rivi poistetaan vain poistopäätöksellä (kirjaa kortti --poisto P-…; KK 23.11.2026 klo 19.32).

| Nimi | Polku | Mitä tekee | Missä käytössä | Vastuu |
|---|---|---|---|---|
| janaselain | UI/Janaselain + Peli/JanaSaannot | Kosketettava jana: luennan kelaus nostopalkin viivasta | – | NUI |
| nakyvyys | Kartta/Horisonttiusva, NakyvyysLoki, PalloKierto | Nimien ja merkkien yksi näkyvyyssääntö usvassa (`ui nakyvyys`) | – | NUI |
| tarinarivi | UI/TarinariviSaanto, TarinariviLista, NostoSisalto | Noston tarinarivi nimen alle ja merkistä avatun kortin otsikko (`ui tarinarivit`) | – | NUI |
| kirjasimet | UI/Kirjasimet, Peli/KirjasinEsilammitys | Pelin fontit järjestelmästä, merkit valmiiksi ennen näkyviin tuloa (esilämmitys levossa) ja aloitusjulisteen oma fontti (`Kirjasimet.Aseta`) | aloitusnäyttö, kaikki UI-teksti | NUI |
| kohtausaani | Peli/KohtausAani, UI/PinnausKohtausAani | Noston kohtauksen äänet luennan mukaan | – | NUI |
| noston-pieni-kuva-ui | UI/PinnausKohtausKuva + Linssit/Ydin/Kuva/KohtausKuvanMitat; kutsujat UI/PinnausJaksot, PinnausKuvaSuuri, PinnausKohtaus | Kohtauksen jaksokuva pienenä oikealla ylhäällä: kasvaa palkista, kutistuu palkkiin, napautus suurentaa; myös ilman 3D-kohdetta (`ui pinnaus kohtauskuva`) | noston kohtaus | NUI |
| nosto-vierella | Linssit/Ydin/NostoVierella + UI/Napautuslappu (VierellaAvaa, NaytaTiivis) + Nostokortti.Vierella | Hakulappu ja muste; leveällä kortti vasemmalle, kohde linssisiirrolla oikealle; kapealla tiivis lappu (P-261206-10) | paikan napautus | NUI |
| kohdetiedot | Linssit/Ydin/NapautusTiedot + UI/Napautuslappu + UI/Tietokortit (Tila, Ilmoitus) | Paikan lapun tila: haetaan, avaa tai ilmoitus; vain kortille piirtyvä sisältö avaa kortin | paikan napautus | NUI |
| tekstin-varjo-swift | swift Valikot/Teksti/Asettelu (Tekstityyli.varjo, varjonKerroin, varjoKerroksia) + Varjostimet/Teksti.slang + Valikot/Teksti/Tekstikontrasti (vartija) + Valikot/Teksti/Vertailupiirto; ohje swift-repon PINNAT.md kohta 12 | Tumma pehmeä varjo mille tahansa tekstille samasta merkkikuvasta ilman uutta varjostinta; vartija mittaa jokaisen piirtolistan tekstin kontrastin taustaansa (varjo mukana) merkki kerrallaan, raja 4,5 tai iso teksti 3 | latausruutu, aloitusruutu; vartija kaikille näkymille | NUI |
| kyltit-swift | swift Kokoonpano/Nakymat/Nahtavyydet (Nakolinja.nakyvissa) + Tests/PeliTestit/NakolinjaTestit | Nähtävyyksien nimikyltit: kyltti pois, kun säde silmästä kohteen huippuun kulkee toisen nähtävyyden lieriön tai tavallisen talon katon alta (KS:n kattokysely koko kaupungissa; ei tietoa = ei estä) | nimikyltit kaikissa kaupungeissa | NUI |
