# Pariisin katutaso: valokuvissa näkyy, pelistä puuttuu (SK1, 28.11.2026)

Tilaajat: LAV1 (kilvet ja numerot), LAV3 (katuosat). Tarkistus pelistä: natiivikoodi 0875c609e9 (28.11. 19.51), `Kaluste`-luettelo
(`Kartta/OhjelmaKohdeKalusteet.cs`) ja sanahaku `Assets/Matkakirja`: alla olevilla osilla ei ole omaa kalustetta eikä osumaa.
Pelikuvaa ei ole verrattu; julkisivun varjostin voi piirtää jotain samannäköistä, mitä sanahaku ei löydä.

| # | osa | taulu | näkyy valokuvissa | huomio |
|---|-----|-------|-------------------|--------|
| 1 | kaivonkansi ja huoltoluukku | `kaivonkansi` (2 kuvaa) | jalkakäytävä ja ajorata | litteä pinta, ei 3D-osa (LAV 24.11. rivi 11, ei toteutettu) |
| 2 | kaupan ulkomyyntihylly | `ulkomyyntihylly` (1 kuva) | hedelmäkauppa markiisin alla | |
| 3 | alakerran ikkunakalteri ja -kaide | `ikkunakalteri` (3 kuvaa) | katutason ja 1. kerroksen ikkunat | `Ristikaide` ja `Kaide` ovat irrallisia kaiteita |
| 4 | julkisivun ja parvekkeen kasvit | `parvekekukat` (4 kuvaa) | kahvilat, ikkunalaudat | maassa seisovat ruukut ovat pelissä (`RuukkuPuulaatikko`, `RuukkuKivi`) |
| 5 | markiisin lamppurivi | `markiisivalot` (3 kuvaa) | kahvilaterassit | |
| 6 | kaupan rullaristikko ja -kaihdin | `rullakaihdin` (1 kuva) | suljetut liiketilat | |
| 7 | seinälippu | `seinalippu` (3 kuvaa) | virastot, ravintolat | pelissä vain vapaasti seisova `Lipputanko` |
| 8 | kattoantenni | `kattoantenni` (3 kuvaa) | savupiiput ja katot | piipunhatut ovat jo pelissä |
| 9 | ruokalistakotelo oven pielessä | `ruokalistakotelo` (3 kuvaa) | ravintoloiden sisäänkäynnit | A-teline (`KatuKyltti`) on jo pelissä |
| 10 | ilmajohdot (julkisivujen välissä) | ei taulua (vain 1 kuva: `apteekin-risti` k3) | harvinainen | ei suositella ennen lisäkuvia |

Jo pelissä, ei listalla: A-teline, Mupi, jäteastia, puun kuoppa, talonnumeron levy, liikekyltti, seinälyhty, muistolaatta, Wallace, Morris,
metro, skootteri, aurinkovarjo, terassin lämmitin.

Kilvet: `Kadunnimikyltti` ja `Talonnumero` ovat pelissä tyhjiä levyjä; taulut `katukilpi` (4 kuvaa) ja `talonumero` (5 kuvaa).

Kesken: `kaivonkansi`, `ulkomyyntihylly` ja `rullakaihdin` ovat alle 3 kuvaa. Lisäkuvien ja kilpien lähikuvien lataus keskeytyi 28.11.
klo 20.30 (HTTP 429); jatko aikaisintaan 29.11. klo 08.

## Hyväksyntä (KK 28.11.2026 klo 20.40)

Vähintään 3 kuvan taulut on hyväksytty LAV1:n ja LAV3:n lähteiksi. `kaivonkansi`, `ulkomyyntihylly`, `rullakaihdin` ja ilmajohdot eivät mene
tehtäviin ennen kuin jokaisessa on vähintään 3 kuvaa.

## Kilpien kirjasin (hyväksytty: KK 28.11.2026 klo 20.34; ei vielä ladattu)

Lisenssi SIL OFL 1.1 (pysyvä latauslupa, kortti lisenssit-ja-lataukset 1). Lähde github.com/google/fonts, kansiot `ofl/barlowcondensed` ja
`ofl/librebodoni`, lisenssiteksti luettu 28.11.2026. Valinta on silmämääräinen: se verrataan piirrettynä katukilven lähikuvaan, kun
kuvalataus onnistuu (aikaisintaan 29.11. klo 08), ja KK:lle ILMOITUS, jos kirjainmuoto ei vastaa.

| käyttö | kirjasin | lisenssi (luettu google/fonts OFL.txt 28.11.) | vastaavuus |
|---|---|---|---|
| kadunnimi, nykymalli (kapeat groteskit versaalit) | Barlow Condensed SemiBold | SIL OFL 1.1, Copyright 2017 The Barlow Project Authors | silmämääräinen arvio, ei vertailtu piirrettynä |
| talonumero ja vanha kilpi (antiikva, suuri paksu–ohut-vaihtelu) | Libre Bodoni Bold | SIL OFL 1.1, Copyright 2012 The Libre Bodoni Project Authors | sama varaus |

Mitat ovat tauluissa arvioita valokuvasta (merkitty `ARVIO VALOKUVASTA` mittakaavoineen ja virherajoineen), eivät virallisia mittoja.
