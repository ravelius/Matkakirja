# Pariisin katutaso: valokuvissa näkyy, pelistä puuttuu (SK1, 28.11.2026)

Tilaajat: LAV1 (kilvet ja numerot), LAV3 (katuosat). Tarkistus pelistä: natiivikoodi 0875c609e9 (28.11. 19.51), `Kaluste`-luettelo
(`Kartta/OhjelmaKohdeKalusteet.cs`) ja sanahaku `Assets/Matkakirja`: alla olevilla osilla ei ole omaa kalustetta eikä osumaa.
Pelikuvaa ei ole verrattu; julkisivun varjostin voi piirtää jotain samannäköistä, mitä sanahaku ei löydä.

| # | osa | taulu | näkyy valokuvissa | huomio |
|---|-----|-------|-------------------|--------|
| 1 | kaivonkansi ja huoltoluukku | `kaivonkansi` | jalkakäytävä ja ajorata | litteä pinta, ei 3D-osa (LAV 24.11. rivi 11, ei toteutettu) |
| 2 | kaupan ulkomyyntihylly | `ulkomyyntihylly` | hedelmäkauppa markiisin alla | |
| 3 | alakerran ikkunakalteri ja -kaide | `ikkunakalteri` | katutason ja 1. kerroksen ikkunat | `Ristikaide` ja `Kaide` ovat irrallisia kaiteita |
| 4 | julkisivun ja parvekkeen kasvit | `parvekekukat` | kahvilat, ikkunalaudat | maassa seisovat ruukut ovat pelissä (`RuukkuPuulaatikko`, `RuukkuKivi`) |
| 5 | markiisin lamppurivi | `markiisivalot` | kahvilaterassit | |
| 6 | kaupan rullaristikko ja -kaihdin | `rullakaihdin` | suljetut liiketilat | |
| 7 | seinälippu | `seinalippu` | virastot, ravintolat | pelissä vain vapaasti seisova `Lipputanko` |
| 8 | kattoantenni | `kattoantenni` | savupiiput ja katot | piipunhatut ovat jo pelissä |
| 9 | ruokalistakotelo oven pielessä | `ruokalistakotelo` | ravintoloiden sisäänkäynnit | A-teline (`KatuKyltti`) on jo pelissä |
| 10 | ilmajohdot (julkisivujen välissä) | ei taulua (vain 1 kuva: `apteekin-risti` k3) | harvinainen | ei suositella ennen lisäkuvia |

Jo pelissä, ei listalla: A-teline, Mupi, jäteastia, puun kuoppa, talonnumeron levy, liikekyltti, seinälyhty, muistolaatta, Wallace, Morris,
metro, skootteri, aurinkovarjo, terassin lämmitin.

Kilvet: `Kadunnimikyltti` ja `Talonnumero` ovat pelissä tyhjiä levyjä; taulut `katukilpi` ja `talonumero`.

Mitat ovat tauluissa arvioita valokuvasta (merkitty `ARVIO VALOKUVASTA` mittakaavoineen ja virherajoineen), eivät virallisia mittoja.
