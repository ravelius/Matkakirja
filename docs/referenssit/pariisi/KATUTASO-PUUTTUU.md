# Pariisin katutaso: valokuvissa näkyy, pelistä puuttuu (SK1, 28.11.2026)

Tilaajat: LAV1 (kilvet ja numerot), LAV3 (katuosat). Tarkistus pelistä: natiivikoodi 0875c609e9 (28.11. 19.51), `Kaluste`-luettelo
(`Kartta/OhjelmaKohdeKalusteet.cs`) ja sanahaku `Assets/Matkakirja`: alla olevilla osilla ei ole omaa kalustetta eikä osumaa.
Pelikuvaa ei ole verrattu; julkisivun varjostin voi piirtää jotain samannäköistä, mitä sanahaku ei löydä.

| # | osa | taulu | näkyy valokuvissa | huomio |
|---|-----|-------|-------------------|--------|
| 1 | kaivonkansi ja huoltoluukku | `kaivonkansi` (3 kuvaa) | jalkakäytävä ja ajorata | litteä pinta, ei 3D-osa (LAV 24.11. rivi 11, ei toteutettu) |
| 2 | kaupan ulkomyyntihylly | `ulkomyyntihylly` (1 kuva) | hedelmäkauppa markiisin alla | |
| 3 | alakerran ikkunakalteri ja -kaide | `ikkunakalteri` (3 kuvaa) | katutason ja 1. kerroksen ikkunat | `Ristikaide` ja `Kaide` ovat irrallisia kaiteita |
| 4 | julkisivun ja parvekkeen kasvit | `parvekekukat` (4 kuvaa) | kahvilat, ikkunalaudat | maassa seisovat ruukut ovat pelissä (`RuukkuPuulaatikko`, `RuukkuKivi`) |
| 5 | markiisin lamppurivi | `markiisivalot` (3 kuvaa) | kahvilaterassit | |
| 6 | kaupan rullaristikko ja -kaihdin | `rullakaihdin` (3 kuvaa) | suljetut liiketilat | |
| 7 | seinälippu | `seinalippu` (3 kuvaa) | virastot, ravintolat | pelissä vain vapaasti seisova `Lipputanko` |
| 8 | kattoantenni | `kattoantenni` (3 kuvaa) | savupiiput ja katot | piipunhatut ovat jo pelissä |
| 9 | ruokalistakotelo oven pielessä | `ruokalistakotelo` (3 kuvaa) | ravintoloiden sisäänkäynnit | A-teline (`KatuKyltti`) on jo pelissä |
| 10 | ilmajohdot (julkisivujen välissä) | ei taulua (vain 1 kuva: `apteekin-risti` k3) | harvinainen | ei suositella ennen lisäkuvia |

Jo pelissä, ei listalla: A-teline, Mupi, jäteastia, puun kuoppa, talonnumeron levy, liikekyltti, seinälyhty, muistolaatta, Wallace, Morris,
metro, skootteri, aurinkovarjo, terassin lämmitin.

Kilvet: `Kadunnimikyltti` ja `Talonnumero` ovat pelissä tyhjiä levyjä; taulut `katukilpi` (4 kuvaa) ja `talonumero` (5 kuvaa).

Kesken: `ulkomyyntihylly` on 1 kuva. `kaivonkansi` (k3) ja `rullakaihdin` (k2, k3) täydennettiin 29.11. paikallisista kuvista 3 kuvaan;
KK hyväksyi ne 29.11. klo 08.10 LAV1:n ja LAV3:n lähteeksi
vain muodolle ja tuntomerkeille; pintakuvion yksityiskohta (kannen kohokuvio, lamellin profiili) ei näistä, lähikuva puuttuu. Lisäkuvien ja kilpien lähikuvien lataus keskeytyi 28.11.
klo 20.30 (HTTP 429) ja uudelleen 29.11. klo 08.01 (HTTP 429 ensimmäisestä pyynnöstä, 0 kuvaa); seis.

## Hyväksyntä (KK 28.11.2026 klo 20.40)

Vähintään 3 kuvan taulut on hyväksytty LAV1:n ja LAV3:n lähteiksi. `kaivonkansi`, `ulkomyyntihylly`, `rullakaihdin` ja ilmajohdot eivät mene
tehtäviin ennen kuin jokaisessa on vähintään 3 kuvaa.

KK 29.11.2026 klo 08.10: `kaivonkansi` k3 ja `rullakaihdin` k2–k3 kelpaavat LAV1:n ja LAV3:n lähteeksi muodolle ja tuntomerkeille.
Rajaukset ovat pieniä (133–300 px), joten pintakuvion yksityiskohta ei näistä; lähikuvat ovat 30.11. latausjonossa hyllyn jälkeen.
`ulkomyyntihylly` on yhä alle 3 kuvaa.

## Kilpien kirjasin (hyväksytty: KK 28.11.2026 klo 20.34; ladattu ja vertailtu 29.11.)

Lisenssi SIL OFL 1.1 (pysyvä latauslupa, kortti lisenssit-ja-lataukset 1). Lähde github.com/google/fonts, kansiot `ofl/barlowcondensed` ja
`ofl/librebodoni`, lisenssiteksti luettu 28.11.2026. Tiedostot (`BarlowCondensed-SemiBold.ttf`, `LibreBodoni[wght].ttf`, paino 700) haettu
29.11.2026 koneelle `/Users/Shared/Claude/luovutukset/sk-lahteet-20261128/fontti/` (ei repossa).

| käyttö | kirjasin | lisenssi (luettu google/fonts OFL.txt 28.11.) | vastaavuus |
|---|---|---|---|
| kadunnimi, nykymalli (kapeat groteskit versaalit) | Barlow Condensed SemiBold | SIL OFL 1.1, Copyright 2017 The Barlow Project Authors | vertailtu 29.11.: vastaa (k2, k4) |
| talonumero ja vanha kilpi (antiikva, suuri paksu–ohut-vaihtelu) | Libre Bodoni Bold | SIL OFL 1.1, Copyright 2012 The Libre Bodoni Project Authors vertailtu 29.11. (k1): tyyli vastaa, paino ja leveys eivät sellaisinaan |

### Vertailu piirrettynä (29.11.2026)

Taulun `katukilpi` rajaukset k1, k2 ja k4 oikaistuina, sama teksti kirjasimella vierellä:
`/Users/Shared/Claude/referenssit/pariisi/katukilpi/kirjasinvertailu.png`. Uusia lähikuvia ei saatu, joten versaalikorkeus on vain
noin 11–13 px (k2, k4) ja 29 px (k1): yksittäisten kirjainten yksityiskohtia ei voi arvioida.

- **Barlow Condensed SemiBold:** kapea groteski vastaa. Tekstin leveys / versaalikorkeus on oikean kokoisena k2 noin 8,1 ja k4 noin 7,7,
  kirjasimella 7,9 (valokuvassa 4,6 ja 3,9; vinon katselukulman kavennus 0,57 ja 0,51 arvioitu kulmaruusukkeen soikeudesta, noin ±10 %).
- **Libre Bodoni Bold:** pystyakselinen antiikva ja tasapäätteet vastaavat, mutta kilven viiva on selvästi lihavampi (valkoisen osuus
  tekstialueesta 0,54–0,55, kirjasimella 0,38) ja teksti noin 9–10 % kapeampi (8,0 vs 8,8). Vastaa likimain, kun ääriviivaa levennetään
  3,3 % versaalikorkeudesta joka suuntaan ja leveys kerrotaan 0,965:llä. Valokuvan sumeus voi lihottaa viivaa, joten levennys on yläraja.

Mitat ovat tauluissa arvioita valokuvasta (merkitty `ARVIO VALOKUVASTA` mittakaavoineen ja virherajoineen), eivät virallisia mittoja.
