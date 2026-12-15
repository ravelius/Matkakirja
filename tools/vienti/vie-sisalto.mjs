#!/usr/bin/env node
/*
 * SISÄLLÖN VIENTI MOOTTORINEUTRAALIKSI JSONIKSI (Siirtoseppä 23.9.2026).
 *
 *   node tools/vienti/vie-sisalto.mjs [--ulos dist/vienti]
 *
 * Tausta: omistaja rakentaa natiivin iOS-pelin nykyisen rinnalle (loki
 * 23.9.2026 klo 09.43). Moottori on vielä valitsematta, joten sisältö
 * viedään muotoon, jonka mikä tahansa moottori osaa lukea: JSON-puita
 * ja mediaviittauksia ämpäriin (https://media.matkakirja.app/).
 *
 * Kolme kerrosta:
 *   moduulit/<polku>.json  RAAKAKERROS: jokaisen sisältömoduulin kaikki
 *                          exportit häviöttömästi (tools/vienti/
 *                          sarjallista.mjs). Totuus; muut kerrokset
 *                          johdetaan tästä.
 *   media.json             jokainen datassa mainittu kuva/ääni/URL,
 *                          missä se esiintyy ja ämpärin osoite, kun sen
 *                          voi laskea pelin omilla säännöillä.
 *   kokoelmat/*.json       KOKOELMAKERROS: tyypitetyt entiteetit (kaupungit,
 *                          reitit, maat...) id-viittauksineen — tuojan
 *                          helppo lähtöpiste (tools/vienti/kokoelmat.mjs).
 *   kokoelmat/asetukset.json  natiivin asetukset (data/asetukset.json, tavallinen objekti,
 *                          EI kokoelmamuotoa; tools/vienti/asetukset.mjs, skeema 1.59).
 *   tiedostot/...          valmiit JSON-aineistot sellaisenaan (lahteet.mjs).
 *   web/<näkymä>.json      web-näkymän (lehti) koodi- ja tiedostoriippuvuudet
 *                          natiivin WKWebView-kuorelle (web-riippuvuudet.mjs).
 *   skeema/*.schema.json   JSON Schema (2020-12) jokaiselle tiedostolajille.
 *   manifest.json          sisällysluettelo: moduulit, exportit, lukumäärät,
 *                          tiivisteet. Tuoja tarkistaa tästä, että sai kaiken.
 *
 * Deterministinen: ei aikaleimoja, moduulit aakkosjärjestyksessä, exportit
 * moduulinimiavaruuden (aakkos)järjestyksessä, datan järjestys lähteen
 * järjestys. Sama lähde → tavulleen sama tulos (tests/vienti.test.mjs).
 *
 * Ei muuta peliä: lukee vain moduuleja. dist/ on .gitignoressa.
 */
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { sarjallista } from './sarjallista.mjs';
import { LISAMODUULIT, LISATIEDOSTOT, NIMETYT_LISATIEDOSTOT, PAKETISTA_POISTETUT } from './lahteet.mjs';
import { SIVUSTON_ASSET_ETULIITE, TARKKUUS, mediaLaji, ratkaiseMedia, sivustonTiiviste } from './media.mjs';
import { kokoaKokoelmat } from './kokoelmat.mjs';
import { kokoaWebNakymat } from './web-riippuvuudet.mjs';
import { logiikkaLista } from './logiikka.mjs';
import { kokoaOffline } from './offline.mjs';
import { lueKuvamitat } from './kuvamitat.mjs';
import { kokoaLisenssit } from './lisenssit.mjs';
import { pikkukuvaOsoite } from './elava-kartta.mjs';
import { ASETUKSET_PAKETISSA, lueAsetukset, validoiAsetukset } from './asetukset.mjs';

export const JUURI = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
export const SKEEMAVERSIO = 'matkakirja-vienti/1';
/*
 * Skeeman major.minor (siirtoputkiraportin osa 5.3). Major on polussa
 * (`matkakirja-vienti/1`, ämpärissä `sisalto/1/`); minor nousee, kun
 * lisätään kenttä tai kokoelma, eikä vanha sovellus välitä siitä.
 * Poisto tai merkityksen muutos nostaa majoria ja vaihtaa osoitinpolun.
 *   1.0  ensimmäinen vienti (PR #2890)
 *   1.1  kaupungit: maa2 (ISO2), tyyppi, lentokentta, aloitus; osoitin
 *   1.2  kaupungit: tarkeys 0–3; manifest: tavuja kokoelmille, medialle
 *        ja lisätiedostoille; kaupunki.data merkitty raakaolioksi
 *   1.3  web/<näkymä>.json: web-näkymän (lehti) JS/CSS/tiedostoriippuvuudet
 *        WKWebView-kuorelle; manifest.webNakymat
 *   1.4  kokoelmat saannot (hinnat ja sääntövakiot) ja saapuminen
 *        (saapumishaut kaupungeittain valmiiksi laskettuina)
 *   1.5  manifest.logiikka (jokainen paketin funktio luokiteltuna,
 *        tools/vienti/logiikka.mjs), kokoelmat esilasketut ja laatat,
 *        media.suurennos; kaupungit.lauta {x, y}, reitit.askelia ja via
 *   1.6  saannot: tokens.js ja ai.js (aarteiden arvovälit, BOT_SKILL),
 *        litteät sääntörakenteet; kokoelma tapahtumat (AFRICA.events)
 *   1.7  kokoelma linssiaineisto (maskit, manifestit, pilvet, astronautin
 *        äänet, avauskynnykset)
 *   1.8  kokoelma aanitaulut (tehosteet ja näytteet, ambienssit, pulu,
 *        siirtymä-, tila- ja paikkaraidat, musiikkiketju kaupungeittain)
 *   1.9  kokoelmat kuvakysymykset, lippumaat, pulmaaineisto, luennat
 *        (aikaleimoineen), livianpuhe ja maat; offline.json (manifest.offline)
 *   1.10 (nippu 4) kokoelmat karttamerkit, karttavalot, maastonimet ja
 *        maarajat; kaupungit.korkeus; muotokuva kohtaamisiin ja tarinakaareen, laattojen ja
 *        paikallisaarteiden kuvat, linssiluennat, saannot KATKOKUVA;
 *        luennat: reaktiot, tekstiSha256, reaktioHetket (vain voimassa
 *        olevista aikaleimoista; vanhentuneet aikaleimat pois paketista).
 *        Vertaa versioita numeroina (1.10 > 1.9), ei merkkijonoina.
 *   1.11 Livian cue-data: livianpuhe.cuet[].ele, alku, loppu ja
 *        eleetTila, aaniTavut, aaniSha256 (tools/vienti/livian-eleet.mjs);
 *        luennat.reaktiot[].ele; kokoelma livianrepliikit (68 äänitettyä
 *        repliikkiä).
 *   1.12 Sivuston assetit ämpärissä: repon assets/-kuvat (karttamerkit,
 *        kätkökuva, liput, kartat, valokuvat…) osoittavat
 *        media.matkakirja.app/assets/…?v=<sha256 12>, Pages varana;
 *        saannot LIVIAN_ASTRONAUTTI_KYPARA. CI vie tiedostot
 *        (tools/vienti/sivustoassetit.mjs).
 *   1.13 media.json leveys ja korkeus (px, tools/vienti/kuvamitat.mjs).
 *   1.14 POISTOJA MINORINA (Fablen poikkeus 23.9.2026; sääntö 5.3 vaatisi
 *        majorin): kokoelma kaksintaistelut, saannot DUEL_PRIZE ja
 *        BOT_SKILL, moduuli js/ai.js, laatat.data.types.robber ja vanhat
 *        mannerlaudat (moduulit/js/packs/<lauta>[-questions].json,
 *        lahteet.mjs PAKETISTA_POISTETUT). Yksikään proto-haara ei lue niitä,
 *        ja kaksintaistelujen lukija sietää puuttuvan tiedoston.
 *   1.15 Lehdet natiiville (omistaja 23.9.2026, tools/vienti/lehdet.mjs):
 *        kaupunkilehdet ja maalehdet: aiheet[] (nostot kappaleineen,
 *        kuvat url/varat/mitat, äänet, musiikki, tehtävä palkkioineen,
 *        lista), sivut; kaupunkilehdet: laji, kansi, menovinkitMaalta,
 *        maaosastoEtusivulla, saa, kulttuurivisa ja "Elämää"-kaupungit
 *        (laji elama); kokoelmat kulttuurivisat ja saatiedot; maat: intro,
 *        maakartta, rajat, radio, vanhaAani, uutislahde, lipputarina,
 *        numeroina; kaupungit: intro, kielinayte; moduulit js/lehti.js,
 *        js/ui-apurit.js, js/ui.js ja js/saa.js (lehden kiinteät tekstit).
 *        Lisäksi kokoelma maakuntarajat (tools/vienti/maakuntarajat.mjs) ja
 *        lisenssit.json (manifest.lisenssit, tools/vienti/lisenssit.mjs).
 *   1.16 Radio hybridinä (omistajan kortti 23.9.2026): kokoelma radiot
 *        (asema, url, tyyppi, yleisradio, sivu, luokka sallittu | epaselva |
 *        kielletty, peruste; sallittu ja epaselva soivat; 17 kielletyn
 *        yleisradion maahan korvaava soiva asema tools/vienti/radiokorvaavat.json,
 *        kiellettyjä ei pakettiin, omistaja 23.9.2026) ja aanitaulut
 *        laji viritys (viritysäänet pelin osoitteella, tekijä ja lisenssi).
 *   1.17 kokoelma kohdekartat (kaupunkien kohdekartat, kohteiden x/y pelin
 *        karttapiste()-funktiolla, kartat ämpärissä assets/kartat/),
 *        kokoelma lehtitehtavat (fokusvirtojen lehtitehtävät) ja moduuli
 *        js/fokustehtavat.js (PULLA_NIMET, PULLA_YLEISNIMI, palkkio).
 *   1.18 nahtavyydet ja miniatyyrit päätasolle (2.0-polun ensimmäinen
 *        tyypitys, docs/raportit/sisaltopaketti-2-0-suunnitelma-20260923.md).
 *   1.19 kysymykset ja pulmat päätasolle (2.0-polku).
 *   1.20 elaintayt ja julisteet päätasolle (2.0-polku).
 *   1.21 fokusvirrat (virta: kuvat ratkaistuina, lehtitehtävien id:t) ja
 *        laatat (tyypit, mannerTyypit, maarat) päätasolle; 2.0-polun
 *        natiivin data-lukijat ovat nyt kaikki tyypitetty.
 *   1.22 kokoelma muutosloki-natiivi (Julkaisijan rivit) ja osoittimeen
 *        kokoelmaLkm ja muutos (automaattinen sisältörivi, julkaise-sisalto.mjs).
 *   1.23 offline.json ryhmat: maailma, maanosat (7) ja kaikki summattuine
 *        tavuineen; maat[].manner (omistaja: lataus maanosittain; arvot kuten kaupungit.manner).
 *   1.24 Natiivi-UI:n datatoiveet (tools/vienti/saapumiset.mjs, karttavalot.mjs):
 *        kokoelmat saapumistekstit (kaupungit ilman fokusvirtaa: pakin kuvaus
 *        ja nosto tai havainto, kuvapino R.kuva-muodossa, äänite), liviansaapumiset
 *        (LIVIAN_SAAPUMISET valintasääntöineen) ja takynostot (NOSTO_MAAT);
 *        karttavalot uusiksi webin pallon nostokerroksesta (maanKohdemerkit:
 *        + syvennykset, täky- ja maalehtinostot, napakohteet, kohdekartalle
 *        siirretyt paakartalla false; nimio, paikka, kategoria, tunnus, ladottu,
 *        taso, lahizoom, kaupunkiAvain, kohdekartta, takynosto, liitetytNostot);
 *        kohdekartat.kohteet[].linkit ja aihe.
 *   1.25 maakuntarajat: juuren kaaret (rajaviivat, jokainen jaettu raja kerran)
 *        ja renkaat rakennettuna samoista kaarista (Natiivisepän pyyntö,
 *        Fable 24.9.2026: rajat vektoriviivoina); tools/vienti/maakuntarajat.mjs
 *        kaariTopologia. Lisäksi julkaisun tarkistus skeemasopimus.mjs.
 *   1.26 2.0-polku jatkuu (Pelikoodarin pakettivartija, v32): tarinakaari,
 *        paikkatiedot, kohtaamiset, kohtaamiskuvat, paikallisaarteet,
 *        saapumispuheet sekä fokusvirtojen kohtaamispiste ja sahketehtava
 *        päätasolle (tools/vienti/tyypitys.mjs).
 *   1.27 työhuoneen moduulit natiivin KOKEET-valikolle (Natiivi-UI):
 *        js/tyohuone-tilanne.js TILANNE, TESTATTAVAA ja TUOREET,
 *        js/tyohuone-pelit.js PELIT (luokka kehittaja; Raamattu-moduuli pois 12.11.2026);
 *        tyohuone-musiikki.js HILJENNYKSEN_SYY ja TUNTEMATTOMAT_LAJIT.
 *        Kehittäjämoduulien sähköpostiosoitteet peitetään (peitaSahkopostit).
 *   1.28 kokoelma tyohuonetilastot (Natiivi-UI): webin laskeTilastot()
 *        valmiina (alkio = manner), juuressa sarakkeet (KAUPUNGIN_OSAT ja
 *        MAAN_OSAT ilman laskufunktioita).
 *   1.29 maarajat: renkaat rajattu webin laudan maamuodon alueelle (Natiiviseppä:
 *        NOR ilman Huippuvuoria kuten webissä), muutRenkaat ja kokoBbox
 *        (tools/vienti/maarajat.mjs rajaaWebinMuotoon).
 *   1.30 Pelikoodarin tilaus: aanitaulut (siirtyma, tila-/paikkaraita, pulu)
 *        kentät päätasolle, reitit.maksu, laattatyyppeihin nimi/symboli/arvo/vari.
 *   1.31 ennen 2.0:aa loput raakakentät päätasolle: skandaalit, historianHetket,
 *        monumentit ja fokusvirrat sellaisenaan; kaupungit wiki, ambienssi,
 *        nimionAnkkuri.
 *   1.32 linssiaineisto sellaisenaan päätasolle (Linssiseppä), tarinakaari kuva,
 *        lauta, saapumisLuenta; kohtaamiskuvat kansio, tiedosto; tapahtumat teksti,
 *        vaikutus. Vartija: jokainen raakakenttä päätasolla tai RAAKA_VASTINEET.
 *   1.33 kokoelma maamerkit (natiivin 3D-maamerkit, Pelikoodari; Raamattu LENNON
 *        KARTTA JA MAAMERKIT): lat, lon, maanKorkeus, suunta, mallinKorkeus,
 *        malli { url, sha256, tavuja }; mallit myös offline.json maat[].media.
 *   1.34 maarajat: 1.29:n rajaus pois (web #3078 piirtää Natural Earth 10m
 *        -rajat): renkaat = kaikki admin-0-renkaat, muutRenkaat = [].
 *   1.35 maat.fokuspohja = webin FOKUS_POHJAT (bbox ja rajaus asteina ja laudalla):
 *        nostotaso ja kameran rajaus kuten webissä (Natiiviseppä).
 *   1.36 kokoelma merinimet (Linssiseppä, build 11): webin nimiötason meret
 *        (nimisto-1873 luokka meri) nimi, lat, lon, kulma, kaari, tasot, lahde,
 *        lisenssi; juuren tyyli = webin piirto (tools/vienti/merinimet.mjs).
 *   1.37 kokoelma aluenimet (Karttaseppä, löydös 38 b): assets/data/aluenimet-natiivi.json
 *        sellaisenaan (meret, maakunnat, nykyalueet väistön jälkeisin ankkurein
 *        tasoittain + valtameret); juuressa tyylit, fontti, aineistoversio.
 *   1.38 kaupungit.asukkaat (Linssiseppä, radiouudistus): Wikidata P1082 (CC0),
 *        asukkaatVuosi, asukkaatAlue (luku koskee saarta/valtiota), asukkaatLahde
 *        (tools/vienti/hae-asukkaat.mjs → kaupunkien-asukkaat.json).
 *   1.39 karttavalot.ankkuri (webin lukittu ankkuri, js/packs/nostoankkurit-<iso>.js) ja
 *        karttavalot.puoli (nimiön poltettu kylki) — Natiivi-UI, löydös 50 C.
 *   1.40 monumentit.nimio (kartan nimiö, kun nimi ei mahdu 18 merkkiin; web: kohteenKarttanimi =
 *        nimio ?? nimi) — Sisältökirjurin nimiöt #3162, löydös b13 iPad 3. Karttavalojen nimio
 *        oli jo kentässä, vain arvot lyhenivät.
 *   1.41 offline.json: rasteripohja sarjaan 2026-09-25 (Z0–Z9), maittain z6–z8 kuten ennen ja
 *        z9 vain kaupunkien ympärillä listana välejä (lahteet.rasteri.kaupunkitaso: säde 60 km,
 *        kaupungit tyyppi 'kaupunki', sama rajaus kuin satelliittipinnalla) — Natiiviseppä, build 13.
 *   1.42 maakuntarajat kaikista webin maakuntamaista (138, oli 8; webin maakuntienMaa) ja juuren maat [{ iso3, nimi }];
 *        nimet webin maakunnanNimi-funktiolla — Fable 25.9.2026, Karttasepän löydökset 105/107.
 *   1.43 maakuntarajat.vari (0–4): webin väri ämpärin <ISO>.json-aineistosta (tools/tee-maakuntavektorit.mjs
 *        varita, naapureilla eri) — Natiiviseppä 25.9.2026, sama sävy kuin webissä.
 *   1.44 karttavalot.laji = webin symLaji (kohteen tyyppi: vuori, saari, jarvi, meri, joki, ruoka,
 *        tekniikka…; eläintäky elain): kuvamerkki ja vektorisymboli lajin mukaan — Pelikoodari, löydös 125.
 *   1.45 Elävä kartta (omistaja 26.9.2026, tools/vienti/elava-kartta.mjs): karttavalot.kokoluokka (+ kokoluokkaLahde),
 *        karttavalot.maakunta (+ maakuntaLahde) ja maakuntarajat.salaisuus. Vain natiivi.
 *   1.46 kokoelma reitit1873: vuoden 1873 laivalinjat ja rautatiet (Karttaseppä #3266, tools/vienti/reitit1873.mjs),
 *        juuressa lahteet. Elävä kartta, vain natiivi.
 *   1.47 kokoelma maakuntasalaisuudet: maakunnan salaisuus-nosto (lyhyt, teksti, nappi, viite, lat/lon) — Pelikoodari
 *        26.9.2026; oma kokoelma, koska build 16/17 piirtäisi karttavalorivit (Natiiviseppä). Elävä kartta.
 *   1.48 manifest.kaupunkilehdetKaupungeittain [{ id, tiedosto, sha256, tavuja }]: kokoelmat/kaupunkilehdet/<id>.json
 *        (sama kokoelmamuoto, yksi alkio) — Pelikoodari, build 19 (16 Mt:n lehtikokoelma kylmänä 1,9 s).
 *   1.49 pikkukuva = ämpäriosoite (https) tai null: maakuntasalaisuudet.pikkukuva (+ pikkukuvaLahde) ja moduulin
 *        js/packs/maakunnat-luonnehdinnat.js alueiden pikkukuva (datan polku/tunnus muunnetaan osoitteeksi,
 *        tools/vienti/elava-kartta.mjs pikkukuvaOsoite) — Fable 26.9.2026, löydökset 115 ja 158. Elävä kartta.
 *   1.50 aanitaulut: laji musiikkiaihe (aloituslento, loppu, ratkaisu, epaonnistuminen, saapuminen-<maanosa>; tunnus, url)
 *        ja musiikkiketju.maanosa — Pelikoodari 26.9.2026, musiikkisuunnitelman vaihe 2 (#3304, #3314).
 *   1.51 offline: natiivin pallon Z10 kaupunkien ympärille (± 1°, 13 856 laattaa Karttasepän poltosta,
 *        tools/vienti/pallo-z10.json) OMASSA avaimessa: lahteet.rasteri.kaupunkiRasteri { tasot [10], laattoja, … },
 *        maan kaupunkiRasteri["10"] = rivijuoksut, laattoja.kaupunkiRasteri ja tavuja.kaupunkiRasteri (ei yht:ssä);
 *        rasteri, maxzoom 9 ja kaupunkitaso ennallaan, jotta vanhat buildit eivät lataa Z10:tä (Natiiviseppä 27.9.)
 *        — Fable 27.9.2026.
 *   1.52 offline: maat.*.mediaKuvat [{ url, pieni? }] (+ tavuja.mediaKuvat, ei yht:ssä) ja lahteet.mediaKuvat — pelin
 *        omat tiedostot, jotka
 *        puuttuivat offline-latauksesta (oma ämpäri mutta kuva-url/aani-url, tai kokoelmavaiheen suora osoite):
 *        karttanostot, miniatyyrit, Livian ja saapumisen puheet, luentojen äänet. Omassa avaimessa, koska vanhat buildit
 *        lataavat media-listan mutta eivät käytä sitä kuville ja puheelle (Natiiviseppä 27.9.). Kuvat pienennettyinä
 *        (pieni/<avain>.jpg, 1280 px, JPEG 80, tools/vienti/mediakuvat.mjs), katto 100 Mt maata kohden, järjestys
 *        karttanostot → miniatyyrit → puheet → luennat → muut (Fable 27.9.) — Euroopan eheystarkistus.
 *   1.53 offline: maat.*.maasto enintään z10 (lahteet.maasto.kokoMaaMax) ja uusi maat.*.kaupunkiMaasto { "11", "12" }
 *        50 km:n säteeltä kaupungeista (lahteet.maasto.kaupunkiMaasto), tavuja.kaupunkiMaasto (siirto; natiivi pakkaa maaston itse levylle) —
 *        Fable 27.9.2026 (B1+C): Euroopan offline-maasto 939 → noin 94 Mt siirtona.
 *   1.54 offline: mediaKuvat on natiivin 1.0.32+ koko offline-media (myös media-listan kuvat pienennettyinä ja äänet)
 *        yhden 100 Mt:n maakaton alla, lahteet.mediaKuvat.korvaaMedian ja tavuja.offline (natiivin latauskoko);
 *        media-lista vain vanhoille buildeille — Fable 27.9.2026, tavoite Eurooppa ≤ ~1,2 Gt.
 *   1.55 POISTO: kokoelma maakuntasalaisuudet ja maakuntarajat.salaisuus (omistaja 27.9.2026: ei salaisuuksia
 *        maakuntiin; Kreikan 14 salaisuutta tavallisina hahmotelmanostoina, web #3475). Vanhat buildit: puuttuva
 *        kokoelma = tyhjä, puuttuva kenttä = false (Natiiviseppä kuittasi).
 *   1.56 offline: kartan muut rasterikerrokset (kerma, reliefi, yövalot) offline-lataukseen: lahteet.kerrokset,
 *        maat.*.kerma (maan oma kermasarja), tavuja.kerrokset maille ja globaalille, globaali.tavuja.offline — Fable
 *        28.9.2026 E2E-offline Tanska + Kroatia ("ladattu alue kuten verkossa"), Eurooppa +122 Mt (9,2 %) ja maailma
 *        +24,7 Mt. Vanhat buildit ohittavat uudet avaimet; tavuja.offline kasvaa kerrosten verran.
 *   1.57 SRB/ALB/MKD/MNE/MDA/BLR saivat ensimmäisen karttanostonsa (Matkakirjan ihme,
 *        js/packs/monumentit-eurooppa.js) ja siten ensimmäiset hahmotelmamoduulinsa
 *        (js/packs/hahmotelma-{srb,alb,mkd,mne,mda,blr}.js) — kuusi uutta moduulia
 *        manifestissa (Fable 28.9.2026, VAIN EUROOPPA -karttatyö).
 *   1.58 radiot.kaupunki, lat ja lon (Linssiseppä 2, radioiden maailmanlaajennus).
 *   1.59 asetukset: kokoelmat/asetukset.json, natiivin Asetus.cs, Pelikoodari 5.10.2026
 *        (tavallinen objekti { skeema, versio, aanet, pelit, tekstit, kamera, osoitteet }, ei { alkiot });
 *        manifest.asetukset { tiedosto, sha256, tavuja }; lähde data/asetukset.json.
 *   1.60 paakaupungit: kokoelmat/paakaupungit.json — pääkaupungit, jotka eivät ole laudan pysäkkejä (kevyt piste,
 *        ei reittejä; js/packs/paakaupungit.js, tools/tee-paakaupungit.mjs) ja maat.*.perustiedot + maat.*.paakaupunki;
 *        Euroopan minivaltiot AND/LIE/MCO/SMR/VAT maihin ja maarajoihin (omistaja PT:n kautta 10.10.2026). Vanhat
 *        buildit ohittavat uuden kokoelman ja kentät; uudet maat näkyvät kuten muut kaupungittomat maat.
 *   1.61 paakaupungit.kuvat ja maat.*.paakaupunki.kuvat: Codex-havainnekuvat ämpärissä paakaupungit/<ISO3>/<pvm>/
 *        ([{ avain, url, motiivi, kuvateksti, havainnekuva, leveys, korkeus, sha256 }], Sisältökirjurin hyväksymät; PT
 *        10.10.2026); maat.*.paakaupunki.asema; kaikki maat -projektin erät 3–6 (Aasia, Afrikka, Amerikat, Oseania).
 *   1.62 kaupungit.lahtokohde (bool, jokaisella kaupungilla): alkulennon valittavat kohteet = js/ui-apurit.js
 *        ETUSIVUN_KOHTEET (omistaja 10.10.2026: vain Ateena, Moskova, Istanbul ja Tukholma; muut maanosat tauolla).
 *        aloitus ennallaan pelisäännöille; Tukholma sai aloitus=true. Natiivi (NUI, juna 181): Lahtokaupungit()
 *        käyttää lahtokohde-kenttää, kun se on paketissa; vanhat buildit näyttävät aloitus-kaupungit kuten ennen.
 *   1.63 maamerkit.aina (bool, valinnainen): maamerkki näkyy kartalla koko ajan (ISS-raketti Andøyassa, kaupunki tromssa;
 *        Linssiseppä 2 / Pelikoodari 11.10.2026). Natiivi Maamerkit.aina (linssiseppa2/iss-raketti); vanhat buildit
 *        ohittavat kentän ja näyttävät raketin vain Tromssan lennoilla.
 *   1.64 fokusvirrat.aarremerkinta POISTETTU (omistaja 11.10.2026: aarremerkinnät pois pelistä, eivät loogisia aarteen
 *        avaamisen jälkeen). Aarteen jälkeen matkakirja näyttää kaupungin tavallisen saapumismerkinnän; natiivin pitää
 *        sietää kentän puuttuminen (kenttä oli valinnainen).
 */
/*
 *   1.65 tarinakaari.aanet { kohtaaminen, aarre } = { url, kesto } | null: kaaren kohtaamis- ja aarreluennan tallenteet
 *        (js/packs/tarinakaari.js kaariAanite; PT 12.10.2026, juna 184). Natiivi soittaa ne kysymyksen avautuessa ja
 *        paljastuksessa saapumisen tallenteen tavoin; vanhat buildit ohittavat kentän (lukijaääni kuten ennen).
 */
/*
 *   1.66 kokoelma kohdekartanPiirrokset (Karttaseppä 31.10.2026; omistaja 09.31–09.34): kohdekartan tasatut piirrokset
 *        kaupunki + nimi → kuva { arvo, url, varat, leveys, korkeus } kuten miniatyyrit. Natiivin kohdekartta
 *        (KohdekarttaNakyma, NUI juna 216) käyttää niitä; puuttuva kokoelma tai nimi = miniatyyrit-kokoelman kuva.
 *        Striimikartta käyttää aina alkuperäistä. Vanhat buildit ohittavat kokoelman.
 */
/*
 *   1.67 monumentit.korostukset (valinnainen, ['perusmuoto|taivutettu', …]): kadonneet ihmeet Euroopan kaupunkikartoille
 *        (Karttaseppä 31.10.2026; omistaja 12.49, PT hyväksyi tekstit) tuovat monumentteihin omat korostukset kuten
 *        fokuskohteilla. Natiivi korostaa ne tekstissä kuten fokuskohteissa; vanhat buildit ohittavat kentän.
 */
/*
 *   1.68 kaupungit.keskusta { lat, lon } | null ja kaupungit.alue { p, e, l, i } | null (Karttaseppä 2.11.2026; omistaja 21.42,
 *        suunnitelma 20261102-nostot-ja-zoomaus-kaikkiin osa B): saapumiszoomauksen OSM-tarkistettu keskipiste Euroopan
 *        kaupungeille ja alueiden (alpit, lappi, islanti, kreeta, sisilia) rajaus nostojen ja kohteiden ulkorajasta.
 *        Natiivi (PeliOhjain.SaapumisZoomaus, NUI) käyttää niitä; puuttuva = kaupungin piste. Lisäksi karttavalot.viuhka (valinnainen,
 *        true = ei yksilöitävää paikkaa kaupungissa → kaupunkimerkin viuhka, osa D; data/nostopaikat.json siirtää muut keskustaan
 *        kasatut nostot omille paikoilleen). Vanhat buildit ohittavat kentät.
 */
/*
 *   1.69 kaupungit.esittelypaikat { <kuvan tiedostonimi>: { lat, lon, kohde } } | null (Karttaseppä 3.11.2026; omistaja 08.48 ja
 *        09.28, KK:n suunnitelma 20261103-saapumisen-kuvat osa B): saapumisen esittelykuva nousee kartalta kohteensa kohdalta ja jää
 *        sinne pieneksi kuvaksi. Avain = kuvan osoitteen tiedostonimi (trailerin avauskuvat/kansikuvat ja Pariisin C1–C4);
 *        piste ≥ 25 m nostoista ja maalla (tools/sisalto/esittelypaikat.mjs). Puuttuva kuva = keskusta. Vanhat buildit ohittavat kentän.
 */
/*
 *   1.70 historianHetket.kysymykset (valinnainen, ['kysymys', …]; Karttaseppä 10.11.2026, KK:n lista, PT 03.1x): hetken kortin
 *        "Kysy pululta" -kysymykset (2 per hetki; Pariisi ja Lontoo ensin). Natiivi NostoSisalto.Hetki lukee ≤ 3 (NUI 2b7f2e7b7);
 *        Pulun valmiit vastaukset avaimella hetki:<id>. Vanhat buildit ohittavat kentän.
 */
/*
 *   1.71 skandaalit.kysymykset ja fokusvirrat.takyt[].kysymykset (valinnainen, ['kysymys', …]; Karttaseppä 10.11.2026, KK:n lista, PT):
 *        skandaali- ja syvennyskortin "Kysy pululta" -kysymykset (2 per kortti; Pariisi ja Lontoo ensin). Natiivi NostoSisalto lukee ≤ 3
 *        (NUI a970b0d1c); Pulun valmiit avaimilla skandaali:<id> ja syvennys:<kaupunki>-<täky>. Vanhat buildit ohittavat kentän.
 */
/*
 *   1.72 karttavalot.tagi, kohdekartat.kohteet[].tagi ja kohteet[].linkit[].tagi (Pelikoodari 17.11.2026; nostovalikon suunnitelma,
 *        omistaja 11.46): nostovalikon aihetagi kadonneet | historia | tiede | kulttuuri | luonto | skandaalit | uskonnot | null.
 *        Datan oma tagi voittaa, muuten johdettu aiheesta tai tarinapaikan merkistä (tools/vienti/tagit.mjs). Natiivi NostoMerkit.Tagit.
 *        karttavalot.maakuntaNimi = maakunnan nimi suomeksi (nostovalikon maatason maakuntaryhmät). Vanhat buildit ohittavat kentät.
 */
/*
 *   1.73 karttavalot.muoto (Pelikoodari 17.11.2026; suunnitelma 20261117-maakartan-kohteet kohdat 3 ja 8, SK:n data/muoto.json):
 *        { tyyppi, maisema } tai null (tools/vienti/muoto.mjs). Natiivi NostoMuoto / KameranSaanto (19503bdaf): maisema = kamera
 *        laskeutuu maisemaan, muuten pysyy maan kartalla. Vanhat buildit ohittavat kentän.
 */
/*
 *   1.74 nahtavyydet.vuodet, takynostot.vuodet, historianHetket.vuodet ja skandaalit.vuodet (Pelikoodari 17.11.2026; suunnitelma
 *        20261117-noston-vuosiluvut, omistaja P-261117-70–72): [{ kohta, vuosi, selite }] tai null (tools/vienti/vuodet.mjs). SK kirjoittaa
 *        rivit käsin; kohta = sanatarkka pätkä luettavasta tekstistä (ajoituksen ankkuri), vuosi näytetään sellaisenaan, ruudulla
 *        "– " + selite + " " + vuosi. Syvennykset (fokusvirrat[].takyt[].vuodet) ja kohde-moduulit sellaisenaan. Natiivi NostoSisalto (NUI).
 *        Säännöt: tests/noston-vuodet.test.mjs. Vanhat buildit ohittavat kentän.
 */
/*
 *   1.75 <kokoelma>.nostokuvat: karttavalot, takynostot, skandaalit, historianHetket, monumentit, nahtavyydet ja elaintayt sekä
 *        fokusvirrat[].takyt[], takynostot[] ja kohteet[] (Pelikoodari 17.11.2026; omistaja 23.24, KK 23.2x): jokaisen noston
 *        kuvalista [{ osoite, lyhyt, laji, lahde, lisenssi, mista }] datassa jo olevista kuvista (tools/vienti/nostokuvat.mjs).
 *        Järjestys: noston omat (jaksokuvat jaksojärjestyksessä, kortin kuvat kuten webissä), kohde (täkynoston kohde,
 *        kohdekartan kohde), juttu (nähtävyysjuttu); osoite = sama vientiosoite kuin muualla, sama osoite kerran, [] = ei kuvia.
 *        Natiivi (NUI) näyttää kuvat kaikissa nostoissa; vanhat buildit ohittavat kentän. Säännöt: tests/noston-kuvat.test.mjs.
 *   1.76 monumentit.jaksot, monumentit.jaksokuvat, monumentit.otsikko ja monumentit.visa (Pelikoodari 17.11.2026; PT:n etusija,
 *        SK:n Les Halles hahmotelma-les-halles): hahmotelman nosto jaksoiksi samassa muodossa kuin fokuskohteen (Tuileries) jaksot,
 *        valinnaiset kentät (aanikansio kun äänet tehty). Natiivi NostoSisalto/NostoJaksot (NUI). Vanhat buildit ohittavat kentät.
 *        Hetken jaksot (historianHetket.jaksot, KK 21.22) tulevat omana nostonaan, kun SK:n ensimmäinen hetki jaksoineen on paketissa.
 *   1.77 monumentit.aanikansio (Pelikoodari 21.11.2026; KK:n päätös 13.51, omistaja P-261121-16 Pariisin kuusi tarinaa): hahmotelman
 *        noston äänikansio ja jaksojen aanite samassa muodossa kuin fokuskohteissa (Bastilji): ämpäri aanet/<aanikansio>/<aanite>.mp3
 *        + .sanat.json. Ensimmäisenä Les Halles (les-halles/v2). Natiivi NostoJaksot.Lue lukee kentän raakadatasta kaikille lajeille
 *        (Peli-testit NostoJaksotTestit.MonumentinAanikansio); vanhat buildit lukevat sen samalla koodilla tai ohittavat sen.
 */
/*
 *   1.78 kaupungit.hintataso ja kaupungit.pelialue (LAV 14.12.2026; KK:n päätös 14.12. klo 21.06, kansio
 *        20261214-hintatasot-ja-pelialue-pelin-kokoelmiin-lav): hintataso = edullinen | keski | kallis maan mukaan
 *        (js/packs/hintatasot.js; maa ilman riviä = keski), pelialue = true | false (tools/vienti/pelialue.json: mantereet ja
 *        saumakaupungit, nyt europe + istanbul). Uusi peli (swift Lautadata) lukee kentät; vanhat buildit ohittavat ne (luku nimellä).
 */
/*
 *   1.79 kokoelma kysyjat (LAV 15.12.2026, kansio 20261215-kyselyn-aineisto-paketista-pelin-tilaan-lav): tietovisan kysyjät
 *        js/game.js ASKERS lähteen järjestyksessä (id, tyyppi = kaupungit.tyyppi tai null = yleinen, teksti). Uusi peli (swift)
 *        lukee kokoelman; vanhat buildit eivät pyydä sitä (kokoelma haetaan nimellä).
 */
export const SKEEMAVERSIO_TARKKA = '1.79';

/*
 * Moduulit, joiden pikkukuva-kentät viedään ämpäriosoitteina (skeema 1.49). Muu moduulisisältö on sellaisenaan;
 * tämä on ainoa poikkeus, jotta natiivi saa maakunnan pikkukuvan ilman omaa polkusääntöä.
 */
const PIKKUKUVAMODUULIT = new Set(['js/packs/maakunnat-luonnehdinnat.js']);
function osoitteiksiPikkukuvat(puu, missa) {
  if (Array.isArray(puu)) { puu.forEach((x, i) => osoitteiksiPikkukuvat(x, `${missa}/${i}`)); return; }
  if (!puu || typeof puu !== 'object') return;
  for (const [k, v] of Object.entries(puu)) {
    if (k === 'pikkukuva' && v && typeof v === 'object') v.osoite = pikkukuvaOsoite(v.osoite, `${missa}/${k}/osoite`);
    else if (k === 'pikkukuva') puu[k] = pikkukuvaOsoite(v, `${missa}/${k}`);
    else osoitteiksiPikkukuvat(v, `${missa}/${k}`);
  }
}

const sha = (s) => createHash('sha256').update(s).digest('hex');

/** Nimetyn lisätiedoston muoto (tools/vienti/lahteet.mjs NIMETYT_LISATIEDOSTOT): virhe kaataa viennin. */
export function tarkistaMuoto(muoto, data, lahde) {
  if (muoto === 'merikohdat') return tarkistaMerikohdat(data, lahde);
  if (muoto !== 'iso3-lonlat') throw new Error(`${lahde}: tuntematon muoto ${muoto}`);
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error(`${lahde}: odotettiin oliota { ISO3: [lon, lat] }`);
  for (const [iso, p] of Object.entries(data)) {
    const ok = /^[A-Z]{3}$/.test(iso) && Array.isArray(p) && p.length === 2
      && Number.isFinite(p[0]) && Number.isFinite(p[1]) && Math.abs(p[0]) <= 180 && Math.abs(p[1]) <= 90;
    if (!ok) throw new Error(`${lahde}: ${iso}: odotettiin [lon, lat] asteina`);
  }
}

/** Merikohdat (tools/tee-merikohdat.mjs): { meret: { id: nimi }, maat: { ISO3: { meret: [id], kohdat: [{ meri, lon, lat, suunta, rannastaKm }] } } }. */
function tarkistaMerikohdat(data, lahde) {
  const meret = data?.meret; const maat = data?.maat;
  if (!meret || typeof meret !== 'object' || !maat || typeof maat !== 'object') throw new Error(`${lahde}: odotettiin { meret, maat }`);
  for (const [iso, m] of Object.entries(maat)) {
    if (!/^[A-Z]{3}$/.test(iso) || !Array.isArray(m?.meret) || !Array.isArray(m?.kohdat) || !m.kohdat.length) throw new Error(`${lahde}: ${iso}: odotettiin { meret: [], kohdat: [] }`);
    for (const k of m.kohdat) {
      const ok = k && k.meri in meret && m.meret.includes(k.meri) && Number.isFinite(k.lon) && Number.isFinite(k.lat)
        && Math.abs(k.lon) <= 180 && Math.abs(k.lat) <= 90 && Number.isInteger(k.suunta) && k.suunta >= 0 && k.suunta < 360
        && Number.isFinite(k.rannastaKm);
      if (!ok) throw new Error(`${lahde}: ${iso}: kohta ${JSON.stringify(k)}: odotettiin { meri, lon, lat, suunta 0–359, rannastaKm }`);
    }
  }
}

/*
 * Kehittäjämoduulit (työhuone) ovat julkisia webissäkin, mutta paketti
 * jaetaan sovelluksen mukana: henkilöiden sähköpostit peitetään.
 * Pelin omat osoitteet (@matkakirja.app) jäävät.
 */
const SAHKOPOSTI = /[A-Za-z0-9._%+-]+@(?!matkakirja\.app\b)[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
export const peitaSahkopostit = (teksti) => teksti.replace(SAHKOPOSTI, '[sähköposti]');
const tavuja = (s) => Buffer.byteLength(s);

/**
 * Kaikki vietävät moduulit aakkosjärjestyksessä: js/packs/*.js kokonaan
 * (exportit: null = kaikki, luokka 'pack') + lahteet.mjs:n nimetyt exportit.
 */
export function vietavatModuulit(juuri = JUURI) {
  const packit = readdirSync(join(juuri, 'js/packs'))
    .filter((f) => f.endsWith('.js'))
    .map((f) => ({ moduuli: `js/packs/${f}`, exportit: null, luokka: 'pack' }));
  return [...packit, ...LISAMODUULIT].sort((a, b) => (a.moduuli < b.moduuli ? -1 : 1));
}

function laji(v) {
  if (v === null) return 'null';
  if (typeof v === 'function') return 'funktio';
  if (Array.isArray(v)) return 'taulukko';
  if (v instanceof Map) return 'map';
  if (v instanceof Set) return 'set';
  return { object: 'olio', string: 'merkkijono', number: 'luku', boolean: 'totuusarvo' }[typeof v] ?? typeof v;
}

function lukumaara(v) {
  if (Array.isArray(v)) return v.length;
  if (v instanceof Map || v instanceof Set) return v.size;
  if (v && typeof v === 'object') return Object.keys(v).length;
  return null;
}

/**
 * Kokoaa koko viennin muistiin. Palauttaa { tiedostot: Map<polku, teksti>,
 * manifest }. Kirjoittaminen levylle on erillään, jotta testi voi ajaa
 * tämän ilman sivuvaikutuksia.
 */
export async function kokoaVienti({ juuri = JUURI } = {}) {
  const tiedostot = new Map();
  const mediat = new Map(); // arvo -> { laji, esiintymat[] }
  const nimiavaruudet = new Map();
  const manifestModuulit = [];

  for (const { moduuli: polku, exportit: valitut, luokka } of vietavatModuulit(juuri)) {
    const lahde = readFileSync(join(juuri, polku), 'utf8');
    const ns = await import(pathToFileURL(join(juuri, polku)).href);
    nimiavaruudet.set(polku, ns);
    if (PAKETISTA_POISTETUT.has(polku)) continue;
    const exportit = {};
    const kuvaus = [];
    for (const nimi of valitut ?? Object.keys(ns)) {
      if (!(nimi in ns)) throw new Error(`${polku}: exporttia ${nimi} ei ole (tools/vienti/lahteet.mjs)`);
      let viitteita = 0;
      let funktioita = 0;
      const puu = sarjallista(ns[nimi], {
        kaynti(teksti, kohta) {
          const ml = mediaLaji(teksti, kohta, polku);
          if (!ml) return;
          viitteita++;
          if (!mediat.has(teksti)) mediat.set(teksti, { laji: ml, esiintymat: [] });
          else if (TARKKUUS(ml) < TARKKUUS(mediat.get(teksti).laji)) mediat.get(teksti).laji = ml;
          mediat.get(teksti).esiintymat.push({ moduuli: polku, export: nimi, polku: kohta });
        },
      });
      if (PIKKUKUVAMODUULIT.has(polku)) osoitteiksiPikkukuvat(puu, `${polku}#${nimi}`);
      const teksti = JSON.stringify(puu);
      funktioita = (teksti.match(/\{"\$funktio":/g) || []).length;
      exportit[nimi] = puu;
      kuvaus.push({
        nimi,
        laji: laji(ns[nimi]),
        lkm: lukumaara(ns[nimi]),
        funktioita,
        mediaviitteita: viitteita,
      });
    }
    const tiedosto = `moduulit/${polku.replace(/\.js$/, '.json')}`;
    const raaka = JSON.stringify({ $skeema: `${SKEEMAVERSIO}/moduuli`, moduuli: polku, exportit });
    const sisalto = luokka === 'kehittaja' ? peitaSahkopostit(raaka) : raaka;
    tiedostot.set(tiedosto, sisalto + '\n');
    manifestModuulit.push({
      moduuli: polku,
      luokka,
      kaikkiExportit: valitut === null,
      tiedosto,
      lahdeSha256: sha(lahde),
      sha256: sha(sisalto + '\n'),
      tavuja: Buffer.byteLength(sisalto) + 1,
      exportit: kuvaus,
    });
  }

  // Skeema 1.13: leveys ja korkeus px ensisijaisesta tiedostosta
  // (tools/vienti/kuvamitat.mjs), jos mitattu.
  const kuvamitat = lueKuvamitat();
  const mediaLista = [...mediat.keys()].sort().map((arvo) => ({
    arvo,
    laji: mediat.get(arvo).laji,
    ...ratkaiseMedia(arvo, mediat.get(arvo).laji),
    ...(kuvamitat[arvo] ? { leveys: kuvamitat[arvo][0], korkeus: kuvamitat[arvo][1] } : {}),
    esiintymat: mediat.get(arvo).esiintymat,
  }));
  const mediaTeksti = JSON.stringify({ $skeema: `${SKEEMAVERSIO}/media`, viitteet: mediaLista }) + '\n';
  tiedostot.set('media.json', mediaTeksti);

  const kokoelmat = kokoaKokoelmat(nimiavaruudet, { media: mediaLista });
  const kokoelmaKuvaus = [];
  for (const [nimi, k] of Object.entries(kokoelmat)) {
    const teksti = JSON.stringify({ $skeema: `${SKEEMAVERSIO}/kokoelma`, nimi, ...k }) + '\n';
    const tiedosto = `kokoelmat/${nimi}.json`;
    tiedostot.set(tiedosto, teksti);
    kokoelmaKuvaus.push({ nimi, tiedosto, lahde: k.lahde, lkm: k.alkiot.length, sha256: sha(teksti), tavuja: tavuja(teksti) });
  }
  /*
   * Skeema 1.48 (Pelikoodari, build 19): kaupunkilehdet myös kaupungeittain (16 Mt kokonaisena, noin 1,9 s kylmänä).
   * kokoelmat/kaupunkilehdet/<id>.json = sama kokoelmamuoto yhdellä alkiolla, jotta natiivi lataa vain valitun
   * kaupungin lehden (ESILATAUSPOLITIIKKA kohta 3). Kokonainen kokoelma jää vanhoille buildeille.
   */
  const lehdetKaupungeittain = [];
  for (const a of kokoelmat.kaupunkilehdet?.alkiot ?? []) {
    const k = kokoelmat.kaupunkilehdet;
    const teksti = JSON.stringify({ $skeema: `${SKEEMAVERSIO}/kokoelma`, nimi: 'kaupunkilehdet', ...k, alkiot: [a] }) + '\n';
    const tiedosto = `kokoelmat/kaupunkilehdet/${a.id}.json`;
    tiedostot.set(tiedosto, teksti);
    lehdetKaupungeittain.push({ id: a.id, tiedosto, sha256: sha(teksti), tavuja: tavuja(teksti) });
  }

  const lisatiedostot = LISATIEDOSTOT.map((polku) => {
    const teksti = readFileSync(join(juuri, polku), 'utf8');
    JSON.parse(teksti); // vain kelvollinen JSON kelpaa sellaisenaan
    tiedostot.set(`tiedostot/${polku}`, teksti);
    return { lahde: polku, tiedosto: `tiedostot/${polku}`, sha256: sha(teksti), tavuja: tavuja(teksti) };
  });
  for (const { lahde, tiedosto, muoto } of NIMETYT_LISATIEDOSTOT) {
    if (!existsSync(join(juuri, lahde))) continue;
    const teksti = readFileSync(join(juuri, lahde), 'utf8');
    tarkistaMuoto(muoto, JSON.parse(teksti), lahde);
    tiedostot.set(tiedosto, teksti);
    lisatiedostot.push({ lahde, tiedosto, sha256: sha(teksti), tavuja: tavuja(teksti) });
  }

  const webNakymat = kokoaWebNakymat(juuri).map(({ nimi, tiedosto, sisalto }) => {
    const teksti = JSON.stringify(sisalto) + '\n';
    tiedostot.set(tiedosto, teksti);
    return { nimi, tiedosto, sha256: sha(teksti), tavuja: tavuja(teksti) };
  });

  // Offline-manifesti (skeema 1.9): maittain ladattavat laatat, maasto ja
  // media arvioituine tavuineen (tools/vienti/offline.mjs).
  const offline = kokoaOffline({
    tiedostot,
    manifest: { media: { tiedosto: 'media.json' }, kokoelmat: kokoelmaKuvaus },
    countryShapes: nimiavaruudet.get('js/packs/maailmankartta.js').MAAILMANKARTTA.map.countryShapes,
    // Skeema 1.23: maanosaryhmät (offline.json ryhmat).
    kartta: (({ cities, map }) => ({ countryShapes: map.countryShapes, cities, cityCountry: map.cityCountry,
      cityManner: map.cityManner }))(nimiavaruudet.get('js/packs/maailmankartta.js').MAAILMANKARTTA),
    mannerNimet: nimiavaruudet.get('js/game.js').MANNER_NIMET,
  });
  const offlineTeksti = JSON.stringify(offline) + '\n';
  tiedostot.set('offline.json', offlineTeksti);
  const lisenssiTeksti = JSON.stringify(kokoaLisenssit(), null, 1) + '\n';
  tiedostot.set('lisenssit.json', lisenssiTeksti);

  // Skeema 1.59: natiivin asetukset (data/asetukset.json). Virhe kaataa viennin, varoitus tulostetaan.
  let asetukset = null;
  const asetusLahde = lueAsetukset(juuri);
  if (asetusLahde !== null) {
    let obj;
    try { obj = JSON.parse(asetusLahde); } catch (e) { throw new Error(`data/asetukset.json: ${e.message}`); }
    const { virheet, varoitukset } = validoiAsetukset(obj);
    for (const v of varoitukset) console.warn(v);
    if (virheet.length) throw new Error(`data/asetukset.json:\n  ${virheet.join('\n  ')}`);
    const asetusTeksti = JSON.stringify(obj) + '\n';
    tiedostot.set(ASETUKSET_PAKETISSA, asetusTeksti);
    asetukset = { tiedosto: ASETUKSET_PAKETISSA, sha256: sha(asetusTeksti), tavuja: tavuja(asetusTeksti) };
  }

  const skeemat = readdirSync(join(JUURI, 'tools/vienti/skeema')).filter((f) => f.endsWith('.json')).sort();
  for (const f of skeemat) tiedostot.set(`skeema/${f}`, readFileSync(join(JUURI, 'tools/vienti/skeema', f), 'utf8'));

  const mediaLaskenta = {};
  for (const m of mediaLista) mediaLaskenta[m.laji] = (mediaLaskenta[m.laji] || 0) + 1;

  const manifest = {
    $skeema: `${SKEEMAVERSIO}/manifest`,
    skeemaversio: SKEEMAVERSIO_TARKKA,
    kuvaus: 'Matkakirjan sisältö moottorineutraalissa muodossa. Ks. docs/raportit/sisallon-siirtoputki-20260923.md.',
    mediaJuuri: 'https://media.matkakirja.app/',
    laskennat: {
      moduuleja: manifestModuulit.length,
      exportteja: manifestModuulit.reduce((a, m) => a + m.exportit.length, 0),
      funktioita: manifestModuulit.reduce((a, m) => a + m.exportit.reduce((b, e) => b + e.funktioita, 0), 0),
      mediaviitteita: mediaLista.length,
      mediaEsiintymia: mediaLista.reduce((a, m) => a + m.esiintymat.length, 0),
      mediaLajeittain: mediaLaskenta,
      kokoelmia: kokoelmaKuvaus.length,
    },
    lisatiedostot,
    skeemat: skeemat.map((f) => `skeema/${f}`),
    media: { tiedosto: 'media.json', sha256: sha(mediaTeksti), tavuja: tavuja(mediaTeksti) },
    kokoelmat: kokoelmaKuvaus,
    kaupunkilehdetKaupungeittain: lehdetKaupungeittain,
    webNakymat,
    offline: { tiedosto: 'offline.json', sha256: sha(offlineTeksti), tavuja: tavuja(offlineTeksti) },
    lisenssit: { tiedosto: 'lisenssit.json', sha256: sha(lisenssiTeksti), tavuja: tavuja(lisenssiTeksti) },
    ...(asetukset ? { asetukset } : {}),
    logiikka: logiikkaLista(),
    moduulit: manifestModuulit,
  };
  tiedostot.set('manifest.json', JSON.stringify(manifest, null, 1) + '\n');
  return { tiedostot, manifest, nimiavaruudet, mediaKuvaEhdokkaat: offline.mediaKuvaEhdokkaat };
}

/** Paketin viittaamat ämpärin assets/-tiedostot: { polku: sha256 }. */
export function sivustonAssetit(tiedostot) {
  const polut = new Set();
  const malli = new RegExp(`${SIVUSTON_ASSET_ETULIITE.replaceAll('.', '[.]')}([^"?\\s]+)[?]v=`, 'g');
  for (const teksti of tiedostot.values()) {
    for (const [, polku] of teksti.matchAll(malli)) polut.add(`assets/${polku}`);
  }
  return Object.fromEntries([...polut].sort().map((p) => [p, sivustonTiiviste(p)]));
}

export function kirjoita(tiedostot, ulos) {
  rmSync(ulos, { recursive: true, force: true });
  for (const [polku, teksti] of tiedostot) {
    const kohde = join(ulos, polku);
    mkdirSync(dirname(kohde), { recursive: true });
    writeFileSync(kohde, teksti);
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const i = process.argv.indexOf('--ulos');
  const ulos = resolve(i > 0 ? process.argv[i + 1] : join(JUURI, 'dist/vienti'));
  const { tiedostot, manifest, mediaKuvaEhdokkaat } = await kokoaVienti();
  kirjoita(tiedostot, ulos);
  // Skeema 1.52: mediaKuvat-ehdokkaat paketin ulkopuolelle (tools/vienti/mediakuvat.mjs --paivita, CI:n syöte).
  writeFileSync(join(dirname(ulos), 'mediakuvat-ehdokkaat.json'), `${JSON.stringify(mediaKuvaEhdokkaat)}\n`);
  // Ämpäriin vietävät sivuston assetit paketin ulkopuolelle (CI:n syöte).
  const assetit = sivustonAssetit(tiedostot);
  writeFileSync(join(dirname(ulos), 'sivusto-assetit.json'), `${JSON.stringify(assetit, null, 1)}\n`);
  const l = manifest.laskennat;
  const tavut = [...tiedostot.values()].reduce((a, t) => a + Buffer.byteLength(t), 0);
  console.log(`vienti → ${relative(process.cwd(), ulos) || '.'}: ${tiedostot.size} tiedostoa, ${(tavut / 1e6).toFixed(1)} Mt`);
  console.log(`  ${l.moduuleja} moduulia, ${l.exportteja} exporttia, ${l.funktioita} funktiota (logiikkaa, ei dataa)`);
  console.log(`  ${l.mediaviitteita} mediaviitettä (${l.mediaEsiintymia} esiintymää): ${JSON.stringify(l.mediaLajeittain)}`);
  console.log(`  kokoelmat: ${manifest.kokoelmat.map((k) => `${k.nimi} ${k.lkm}`).join(', ')}`);
}
