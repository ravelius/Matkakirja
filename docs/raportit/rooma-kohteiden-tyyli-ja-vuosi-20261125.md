# Rooman kohteiden tyyli ja valmistumisvuosi virallisista lähteistä (SK 25.11.2026)

Työlista [100], KK:n päätös 11.58 gqg, P-261124-17; natiivin 324 kohteen tarkistus, kaupunki 3/36 (Pariisi ja Wien tehty). Vain raportti: dataa ei muutettu.

Menetelmä sama kuin Pariisissa ja Wienissä: vain `tools/hae-robots.py` (loki: `rooma/loki.txt`), haut peräkkäin, haettu 25.11.2026, Wikipediaa ja hakukoneita ei käytetty. Lähteenä Roma Capitalen virallinen matkailusivusto turismoroma.it (kohdesivut `/it/luoghi/...`, osoitteet poimittu sivuston omista linkeistä tai arvattu sivuston nimikäytännöstä) sekä Pietarinkirkon virallinen sivusto basilicasanpietro.va. Sivut tallennettu kansioon `rooma/` = `/Users/Shared/Claude/luovutukset/sk-lahteet-20261125/rooma/` (.html ja .txt). Lainaukset ovat italiaa, ≤ 250 merkkiä, tarkistettu `grep -F`:llä tallennetusta .txt-tiedostosta.

Tilan määrittely (KK:N PÄÄTÖS 25.11.2026, B-linjaukset 7): VAHVISTUU = virallinen lähde antaa saman tyylin JA saman valmistumisvuoden; avaus-, vihkimis-, näyttely- ja aloitusvuosi eivät ole valmistumisvuosi (EI VAHVISTU); OSITTAIN = vain toinen kenttä vahvistuu; EROAA = virallinen lähde sanoo toisin kuin json; EI LÄHDETTÄ = virallista lähdettä ei saatu tai se ei sano.

## Yhteenveto

**Vertailupohja:** `docs/kohteet-tyyli/rooma.json` (main 25.11.2026; 14 kohdetta, kaikki tila luonnos).

**Luvut (14 kohdetta):** haettu 9 (kohdesivu tallennettu), ei haettu 5 (Septizodium, Jupiterin temppeli, Vatikaanin palatsi, Norsu ja obeliski, Porto di Ripetta: virallista osoitetta ei löytynyt tai arvattu osoite antoi 404). Tulokset: VAHVISTUU 0, OSITTAIN 0, EROAA JSONISTA 5 (Castel Sant’Angelo, Espanjalaiset portaat, Pantheon, Forum Romanum, Colosseum), EI VAHVISTU 1 (Pietarinkirkko: vuosi on vihkimisvuosi), EI LÄHDETTÄ 8 (Septizodium, Jupiterin temppeli, Trevi, Torre Argentina, Vatikaanin palatsi, Norsu ja obeliski, Meta Sudans, Porto di Ripetta). Summa 14. Yksikään sivu ei nimeä jsonin tyylilajia, joten tyylin osalta VAHVISTUU- ja OSITTAIN-rivejä ei tullut.

| kohde | nykyinen tyyli (json) | nykyinen vuosi (json) | tulos tyyli | tulos vuosi | tila | muutos jsoniin (ehdotus) |
|---|---|---|---|---|---|---|
| Septizodium | null | 203 (vuosi); purettu 1588 | ei haettu | ei haettu | EI LÄHDETTÄ (virallista osoitetta ei löytynyt; turismoroma.it /luoghi/septizonium 404) | ei muutosta |
| Jupiterin temppeli | etruskilainen | loppu −509 (väli); purettu −83 | ei haettu | ei haettu | EI LÄHDETTÄ (ei yritetty: virallista osoitetta ei voitu päätellä) | ei muutosta |
| Pietarinkirkko | renessanssi, tyyli2 barokki | 1506–1626 (vuosi) | ei lähdettä (sivu ei nimeä tyyliä) | 1626 = dedicazione (vihkiminen), ei valmistumisvuosi | EI VAHVISTU (vuosi 1626 on vihkimisvuosi) | ei muutosta (vuoden laji: vihkiminen) |
| Castel Sant’Angelo | null | 123–139 (väli) | ei lähdettä | alku 135, loppu 139 | EROAA JSONISTA (alku 135, jsonissa 123); loppu 139 vahvistuu | alku 123 → 135 (KK päättää) |
| Espanjalaiset portaat | null | 1723–1725 (väli) | ei lähdettä ("gusto scenografico del Settecento" on aikakausi, ei tyylilaji) | rakennettu 1723–1726; vihkiminen 1725 | EROAA JSONISTA (loppu 1726, jsonissa 1725 = vihkimisvuosi) | loppu 1725 → 1726 (KK päättää) |
| Trevin suihkulähde | barokki | 1732–1762 (vuosi) | ei lähdettä | 1732 = kilpailu (aloitus); loppu ilman vuotta ("conclusa da Giuseppe Pannini") | EI LÄHDETTÄ (vuosi 1762 ei lähteessä) | ei muutosta |
| Pantheon | antiikin-rooma | loppu 126 (vuosi) | ei lähdettä | uudelleenrakennettu 118–125 | EROAA JSONISTA (loppu 125, jsonissa 126) | loppu 126 → 125 (KK päättää) |
| Forum Romanum | antiikin-rooma, varhaiskristillinen | loppu 312 (väli) | ei lähdettä | Maxentiuksen rakennukset IV vuosisadan alussa; viimeinen monumentti Foka-pylväs 608 | EROAA JSONISTA (viimeinen monumentti 608, jsonin 312 ei lähteessä) | loppu 312 jää; KK päättää, merkitäänkö 608 |
| Colosseum | null | 72–80 (väli) | ei lähdettä | alku 70, loppu 80 | EROAA JSONISTA (alku 70, jsonissa 72); loppu 80 vahvistuu | alku 72 → 70 (KK päättää) |
| Torre Argentina | null | null | ei lähdettä | löytyi 1926–1929 purkutöissä; temppelit IV–II vuosisadalta eKr. | EI LÄHDETTÄ (kohteen valmistumisvuotta ei ole) | ei muutosta |
| Vatikaanin palatsi | null | 1471–1605 (väli) | ei haettu | ei haettu | EI LÄHDETTÄ (virallista osoitetta ei voitu päätellä; museivaticani.va ohjautui ja vatican.va ei antanut sisältöä) | ei muutosta |
| Norsu ja obeliski | null | loppu 1667 | ei haettu | ei haettu | EI LÄHDETTÄ (arvattu osoite 404) | ei muutosta |
| Meta Sudans | null | 89–96 (väli); purettu 1936 | ei lähdettä | "fine del I secolo d.C." ja "anni Trenta" (ei vuosia) | EI LÄHDETTÄ (vuodet 89–96 ja 1936 eivät ole lähteessä; ajoitus ei ristiriitainen) | ei muutosta |
| Porto di Ripetta | null | 1704 (vuosi) | ei haettu | ei haettu | EI LÄHDETTÄ (arvattu osoite 404) | ei muutosta |


## Kohteittain

### Colosseum (EROAA JSONISTA: alku 70; loppu 80 vahvistuu)

- Lähde: Roma Capitale, turismoroma.it, "Anfiteatro Flavio (Colosseo)". Haettu 25.11.2026.
- URL: https://www.turismoroma.it/it/luoghi/lanfiteatro-flavio-colosseo (`rooma/t-colosseo.txt`)
- Lainaus (vuosi): "La sua costruzione iniziò nel 70 d.C. e terminò nell’80 d.C. sotto l’impero di Tito"
- Huomio: sivu ei nimeä tyylilajia. Jsonin alku 72 eroaa sivusta (70).

### Pantheon (EROAA JSONISTA: loppu 125)

- Lähde: turismoroma.it, "Pantheon". Haettu 25.11.2026.
- URL: https://www.turismoroma.it/it/luoghi/pantheon (`rooma/t-pantheon.txt`)
- Lainaus (vuosi): "La forma attuale si deve però ad Adriano che lo fece riedificare tra il 118 ed il 125 d.C."
- Huomio: sivu ei nimeä tyyliä; jsonin loppu 126 ei ole sivulla.

### Castel Sant’Angelo (EROAA JSONISTA: alku 135; loppu 139 vahvistuu)

- Lähde: turismoroma.it, "Mausoleo di Adriano (Castel Sant'Angelo)". Haettu 25.11.2026.
- URL: https://www.turismoroma.it/it/luoghi/mausoleo-di-adriano-castel-santangelo (`rooma/t-castel2.txt`)
- Lainaus (alku): "La storia di Castel Sant’Angelo inizia nel 135 d.C. per volere dell’imperatore Adriano"
- Lainaus (loppu): "Terminato nel 139, un anno dopo la morte dell’imperatore Adriano, da Antonino Pio"
- Huomio: tyyliä sivu ei nimeä; loppu 139 vahvistuu, alku 135 (jsonissa 123).

### Espanjalaiset portaat (EROAA JSONISTA: loppu 1726)

- Lähde: turismoroma.it, "Scalinata di Trinità dei Monti". Haettu 25.11.2026.
- URL: https://www.turismoroma.it/it/luoghi/scalinata-di-trinita-dei-monti (`rooma/t-scalinata-di-trinita-dei-monti.txt`)
- Lainaus (vuosi): "Venne realizzata, fra il 1723 e il 1726, dall’architetto Francesco De Sanctis"
- Lainaus (vihkiminen): "Venne inaugurata in occasione del Giubileo del 1725 da papa Benedetto XIII"
- Huomio: jsonin loppu 1725 on vihkimisvuosi; valmistuminen 1726. Sivu sanoo "capolavoro del gusto scenografico del Settecento", mikä on aikakausi eikä tyylilaji.

### Trevin suihkulähde (EI LÄHDETTÄ)

- Lähde: turismoroma.it, "Fontana di Trevi". Haettu 25.11.2026.
- URL: https://www.turismoroma.it/it/luoghi/fontana-di-trevi (`rooma/t-fontana-di-trevi.txt`)
- Lainaus (aloitus): "La realizzazione dell’attuale fontana di Trevi si deve a papa Clemente XII che, nel 1732, indisse un concorso"
- Lainaus (valmistuminen): "La costruzione venne conclusa da Giuseppe Pannini"
- Huomio: sivu ei nimeä tyyliä eikä päättymisvuotta (jsonin 1762 ei lähteessä). 1732 on kilpailuvuosi.

### Forum Romanum (EROAA JSONISTA: viimeinen monumentti 608)

- Lähde: turismoroma.it, "Foro Romano e Palatino". Haettu 25.11.2026.
- URL: https://www.turismoroma.it/it/luoghi/foro-romano-e-palatino (`rooma/t-foro.txt`)
- Lainaus (IV vuosisata): "L’ultimo grande intervento fu realizzato dall’imperatore Massenzio nei primi anni del IV secolo d.C."
- Lainaus (viimeinen): "L’ultimo monumento realizzato nel Foro fu la Colonna eretta nel 608 d.C."
- Huomio: jsonin loppu 312 ei ole lähteessä; "alku IV vuosisadan" ei ole vuosi. Tyyliä sivu ei nimeä.

### Meta Sudans (EI LÄHDETTÄ: ei vuosia)

- Lähde: turismoroma.it, "Meta Sudans". Haettu 25.11.2026.
- URL: https://www.turismoroma.it/it/luoghi/meta-sudans (`rooma/t-meta-sudans.txt`)
- Lainaus (rakentaminen): "costruita alla fine del I secolo d.C. dagli imperatori Flavi"
- Lainaus (purku): "L’imponente rudere fu poi demolito negli anni Trenta per la creazione di via dei Trionfi"
- Huomio: jsonin 89–96 ja purku 1936 ovat "fine I vuosisata" ja "anni Trenta" -ilmauksen mukaisia, mutta vuosia ei vahvisteta.

### Torre Argentina (EI LÄHDETTÄ)

- Lähde: turismoroma.it, "Largo di Torre Argentina". Haettu 25.11.2026.
- URL: https://www.turismoroma.it/it/luoghi/largo-di-torre-argentina (`rooma/t-largo-di-torre-argentina.txt`)
- Lainaus (löytö): "Tra il 1926 e il 1929, i lavori di demolizione del vecchio quartiere"
- Huomio: kohteella ei ole yhtä valmistumisvuotta (neljä temppeliä eri ajoilta); tyyliä sivu ei nimeä.

### Pietarinkirkko (EI VAHVISTU: 1626 on vihkimisvuosi; tyyli ei lähdettä)

- Lähde: Fabbrica di San Pietro, basilicasanpietro.va. Haettu 25.11.2026.
- URL: https://www.basilicasanpietro.va/it (`rooma/t-bas-pietro.txt`)
- Lainaus (vuosi): "1626-2026. I 400 anni della dedicazione della basilica di San Pietro in Vaticano"
- Huomio: lähde antaa vihkimisen (dedicazione) 1626, ei valmistumista; tuotesivu `/it/products/la-basilica` ei anna rakennusvuosia eikä tyyliä. Jsonin loppu 1626 on siis vihkimisvuosi.

### Septizodium, Jupiterin temppeli, Vatikaanin palatsi, Norsu ja obeliski, Porto di Ripetta (EI LÄHDETTÄ)

- Septizodium (`/luoghi/septizonium`), Norsu ja obeliski (`/luoghi/elefantino-del-bernini`) ja Porto di Ripetta (`/luoghi/porto-di-ripetta`): arvatut osoitteet 404, ei tulosta. Jupiterin temppeli ja Vatikaanin palatsi: virallista osoitetta ei voitu päätellä (museivaticani.va ohjasi toiselle osoitteelle; vatican.va ei antanut rakennustietoja). Roma Capitalen Sovraintendenza (sovraintendenzaroma.it) aukesi, mutta yksittäisten kohteiden sivuja ei löytynyt etusivun linkeistä.

## Mitä ei saatu

- parcocolosseo.it (Parco archeologico del Colosseo): robots.txt antoi HTTP 301; ei kierretty.
- museiitaliani.cultura.gov.it ja comune.roma.it: robots.txt ei auennut / HTTP 302; ei kierretty.
- Hakukoneita ei käytetty, joten osa kohdesivuista jäi löytymättä.

## Ehdotukset jsoniin (vain KK:n sanalla, omana PR:nä)

Ei kirjata nyt. Jos KK sanoo: rooma.json Colosseum alku 70; Pantheon loppu 125; Castel Sant’Angelo alku 135; Espanjalaiset portaat loppu 1726; Forum Romanum loppu KK:n valinta; Pietarinkirkon vuoden laji: vihkiminen.
