/*
 * MATKAKIRJALUENTOJEN AIKALEIMAT — pakotettu kohdistus valmiiseen mp3:een.
 *
 * TÄMÄ TYÖKALU EI GENEROI ÄÄNTÄ. Kaupunkien matkakirjaluennat on jo
 * äänitetty (tools/generoi-luennat.mjs, ajo 17 / 9.9.2026), eikä niitä
 * saa äänittää uusiksi pelkän ajoituksen takia: uusi ajo maksaisi,
 * muuttaisi kertojan ilmaisun ja pakottaisi nostamaan jokaisen
 * äänitteen kyselyversion (js/media.js UUSITUT_AANET). Tässä haetaan
 * VALMIILLE äänitteelle sanakohtaiset ajat ElevenLabsin pakotetulla
 * kohdistuksella (POST /v1/forced-alignment) — sama pääte ja sama
 * laskenta kuin linssiluennoissa (tools/generoi-linssiluennat.mjs).
 *
 * MIHIN AIKALEIMOJA TARVITAAN: pulu reagoi isoisän luennan SISÄLLÄ
 * (Raamattu: PULU REAGOI TEKSTIN SISALLA, docs/pulu-reaktiot.md
 * "Luentareaktiot"). Pakkiin kirjoitetaan `matkakirja.reaktiot[]`,
 * jonka `ankkuri` on katkelma luentatekstistä sanasta sanaan; peli
 * (js/luentareaktiot.js) etsii ankkurin sanajonon tästä tiedostosta ja
 * ampuu reaktion ankkurin viimeisen sanan lopussa. Merkkimääräarvioita
 * ei käytetä: ilman aikaleimatiedostoa reaktioita ei ammuta lainkaan.
 *
 * TIEDOSTO JA SEN OSOITE:
 *   ämpärissä  kuitin versionoidun MP3-avaimen .aikaleimat.json-sisar
 *   repossa    assets/aikaleimat/puhe-fokus-matkakirja-<id>.aikaleimat.json
 *
 * Peli laskee osoitteen äänitteen osoitteesta vaihtamalla päätteen
 * (.mp3 → .aikaleimat.json) ja pitää kyselyversion mukana, joten
 * uusittu äänite ja sen aikaleimat pysyvät parina.
 *
 * REPOKOPIO EI OLE assets/audio-KANSIOSSA TAHALLAAN: se kansio ei ole
 * enää versionhallinnassa lainkaan (omistajan linjaus 11.9.2026: äänet
 * vain ämpärissä), ja äänivienti käyttää sisältötyyppiä
 * `audio/mpeg`, josta JSON menisi läpi äänitteenä. Aikaleimat ovat
 * pelidataa: repokopio asuu assets/aikaleimat-kansiossa ja vienti
 * tehdään tässä työkalussa (oikea sisältötyyppi) tai
 * .github/workflows/generoi-luennat.yml:n `toiminto: kohdista` -ajossa.
 *
 * TIEDOSTOMUOTO ON VERSIO 2 (11.9.2026): AJAT SIDOTAAN ÄÄNITTEESEEN.
 *
 * Versio 1 kertoi vain sanat ja ajat. Se ei kertonut, MIHIN mp3:een ne
 * oli kohdistettu — ja uusiksi äänitetty luenta jätti vanhat ajat
 * paikoilleen, jolloin pulu olisi nauranut viereiselle lauseelle ilman
 * että mikään ilmoittaisi virheestä. Versio 2 kantaa mukanaan tekstin
 * SHA-256:n ja äänitteen nimen, kyselyversion (js/media.js
 * UUSITUT_AANET), tavumäärän ja SHA-256:n. Peli tarkistaa ne ennen
 * kuin ampuu yhtään reaktiota (js/luentareaktiot.js
 * tarkistaAikaleimat) — sama validaattori ajetaan täällä ennen
 * kirjoitusta ja vientiä.
 *
 * Käyttö:
 *   ELEVEN_API_KEY=... node tools/kohdista-luennat.mjs --kuitti <completed.json> --vie
 *   node tools/kohdista-luennat.mjs --kaupungit marseille --kuiva
 *   node tools/kohdista-luennat.mjs --sido --kaupungit marseille [--vie]
 *
 * Kuiva ajo ei tarvitse avainta eikä verkkoa: se kertoo mistä teksti
 * tulee, mitä osoitteita käytettäisiin ja löytyvätkö pakin reaktioiden
 * ankkurit tekstistä sanasta sanaan TÄSMÄLLEEN KERRAN. Avainta ei
 * tulosteta koskaan.
 *
 * POIKKEUS: KUITIN outputFormat EI VAADI TÄSMÄYSTÄ NYKYISEEN
 * VAKIOON (23.9.2026, Fablen päätös, docs/raportit/-ei erillistä
 * tiedostoa, sovittu Sisältökirjurin kanssa). Kaikki 23.9.2026
 * mennessä tuotetut matkakirjaluentojen kuitit kantavat vanhaa
 * bittinopeutta (mp3_44100_128); generoi-luennat.mjs:n OUTPUT_FORMAT
 * nostettiin myöhemmin (mp3_44100_192). Kohdistus ei tuota ääntä,
 * joten kuitin oma tuotantoaikainen formaatti kelpaa sellaisenaan —
 * todellinen vartija on tuotannon mp3:n SHA-256- ja tavumäärävertailu
 * (haeAanite+aanenTunnusluvut alla), joka ajetaan joka tapauksessa
 * ennen kirjoitusta. generoi-luennat.mjs:n oma OUTPUT_FORMAT-tarkistus
 * (uusi äänitys) ei muuttunut: se vaatii yhä nykyisen vakion.
 *
 * SIDONTA (--sido) EI KUTSU ELEVENLABSIA LAINKAAN. Se lukee repossa jo
 * olevan aikaleimatiedoston (versio 1 tai 2), hakee äänitteen ja
 * kirjoittaa version 2 kentät tuoreina — teksti ja sanat säilyvät
 * sellaisinaan. Näin vanha kohdistus saadaan sidottua äänitteeseen
 * ilman uutta maksullista kohdistusajoa. Jos repotiedoston teksti tai
 * sanat eivät vastaa pakkia, sidonta hylätään: silloin tarvitaan uusi
 * kohdistus eikä leimaa vanhan päälle.
 *
 * AVAUSLUENNAT (--avaus, 24.9.2026, Fablen tilaus build 7): etusivun
 * avausteksti (assets/audio/intro-puhe.mp3) ja avauslennon repliikki
 * (assets/audio/puhe-lento-alku.mp3) saavat samat versio 2 -aikaleimat.
 * Pulu ei reagoi niihin, vaan natiivi tahdistaa kirjoituskoneen sanoihin
 * (ilman tiedostoa varana on merkkimäärä). Teksti on RUUDUN teksti
 * samasta lähteestä kuin pelissä: js/ui-tekstit.js INTRO_TEXT ja
 * js/packs/maailma.js texts.flightFirst[0] (luenta lukittu yhteen
 * riviin, tools/generoi-avaus.mjs). Avausluennoilla ei ole Horatio-
 * kuittia: äänite haetaan pelin osoitteesta (aaniUrl, ?v=UUSITUT_AANET)
 * ja tiedosto viedään sen sisarnimeen, jolloin natiivin ja pelin
 * aikaleimojenOsoite (…/audio/intro-puhe.aikaleimat.json?v=2) osuu
 * siihen. Kyselyversio kulkee mukana tiedoston `aani.versio`-kentässä.
 * Tiedoston `kaupunki` on null ja `luenta` kertoo, kumpi avausluenta on
 * (sama tunnus kuin sisältöpaketin kokoelmat/luennat.json -rivillä).
 *   ELEVEN_API_KEY=... node tools/kohdista-luennat.mjs --avaus --vie
 *   node tools/kohdista-luennat.mjs --avaus --kuiva
 *
 * HUOM konttiympäristössä: Noden fetch ei lue ympäristön proxyä ilman
 * lippua — aja NODE_USE_ENV_PROXY=1 (tai anna työkalun käynnistää
 * itsensä uudelleen, kuten alla).
 */

import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  AIKALEIMOJEN_VERSIO, laskeSha256, tarkistaAikaleimat, tekstinSha256,
} from '../js/luentareaktiot.js';
import { AANI_JUURI, UUSITUT_AANET, aaniUrl, tasoitettuOsoite } from '../js/media.js';
import { FOKUSVIRRAT } from '../js/packs/fokusvirrat.js';
import { MAAILMA } from '../js/packs/maailma.js';
import { INTRO_TEXT } from '../js/ui-tekstit.js';
import {
  PAKOTETUN_OSOITE, jaksonJasennys, karsiTagit, normalisoiAlignment, sovitaMerkit,
} from './generoi-linssiluennat.mjs';
import {
  AANI, KUITIN_VERSIO, LOPPUTAUKO, MALLI, STABILITY,
  kohdeTiedosto, sha256, tuotantoEraId,
} from './generoi-luennat.mjs';

const TAMA = fileURLToPath(import.meta.url);
const JUURI = resolve(dirname(TAMA), '..');

/* Sama vartija kuin linssityökalussa: ilman lippua fetch ei näe proxyä. */
if (process.argv[1] === TAMA && !process.env.NODE_USE_ENV_PROXY
  && (process.env.HTTPS_PROXY || process.env.https_proxy)) {
  const ajo = spawnSync(process.execPath, [TAMA, ...process.argv.slice(2)], {
    stdio: 'inherit',
    env: { ...process.env, NODE_USE_ENV_PROXY: '1', NODE_NO_WARNINGS: '1' },
  });
  process.exit(ajo.status ?? 1);
}

/*
 * Aikaleimatiedoston muoto ja sen tarkistus tulevat PELISTÄ
 * (js/luentareaktiot.js): yksi sääntö, jota työkalu ja peli eivät voi
 * tulkita eri tavoin. Työkalu vain kirjoittaa sen mukaisen tiedoston.
 */
export { AIKALEIMOJEN_VERSIO };

/** Repon kansio, johon aikaleimat kirjoitetaan (ei assets/audio, ks. yllä). */
export const AIKALEIMAKANSIO = 'assets/aikaleimat';

/** Ämpärin kansio: sama kuin äänitteillä, jotta osoite on äänen pari. */
export const AMPARIN_KANSIO = 'audio';

/** Sallitut tarkoitukset (docs/pulu-reaktiot.md "Luentareaktiot"). */
export const REAKTION_TARKOITUKSET = Object.freeze([
  'myotailee', 'epailee', 'torjuu', 'huvittuu', 'hammastyy', 'vakavoituu',
]);

/**
 * Kaupungin matkakirjaluennan kohdistustyö, tai null jos kaupungilla ei
 * ole fokusvirran matkakirjaluentaa.
 *
 * Teksti on sama kuin generoinnissa (`matkakirja.luenta`) TAGIT
 * KARSITTUINA — pakotettu kohdistus saa juuri sen, mitä kertoja puhui,
 * eikä eleven_v3:n ilmaisutageja ([curious]) lueta sanoiksi.
 */
export function kohdistusTyo(id, kuittirivi = null) {
  const merkinta = FOKUSVIRRAT[id]?.matkakirja;
  if (!merkinta?.luenta && !merkinta?.teksti) return null;
  const teksti = karsiTagit(merkinta.luenta ?? merkinta.teksti);
  if (!teksti) return null;
  const nimi = `puhe-fokus-matkakirja-${id}.mp3`;
  return {
    id,
    kaupunki: id,
    luenta: null,
    teksti,
    /* Sama kenttä kuin pelissä; kuiva ajo paljastaa eron heti. */
    kentta: merkinta.aanite ?? null,
    aaniNimi: nimi,
    aaniPolku: `assets/audio/${nimi}`,
    aaniOsoite: kuittirivi ? `${AANI_JUURI}${kuittirivi.objectKeys.final}`
      : aaniUrl(`assets/audio/${nimi}`),
    kohde: `${AIKALEIMAKANSIO}/puhe-fokus-matkakirja-${id}.aikaleimat.json`,
    ampariNimi: kuittirivi
      ? kuittirivi.objectKeys.final.replace(/\.mp3$/, '.aikaleimat.json')
      : `audio/puhe-fokus-matkakirja-${id}.aikaleimat.json`,
    kuittiAani: kuittirivi?.finalAudio ?? null,
    reaktiot: Array.isArray(merkinta.reaktiot) ? merkinta.reaktiot : [],
  };
}

/**
 * AVAUSLUENNAT: tunnus (sama kuin sisältöpaketin luennat-kokoelman
 * rivillä), äänitteen nimi ja ruudun tekstin lähde. Teksti luetaan
 * pelin omasta vakiosta, ei kopiosta: jos avausteksti muuttuu, vanha
 * kohdistus hylätään (tekstiSha256) eikä jää hiljaa väärään kohtaan.
 */
export const AVAUSLUENNAT = Object.freeze([
  { id: 'intro', nimi: 'intro-puhe.mp3', teksti: () => INTRO_TEXT },
  {
    id: 'lento-alku',
    nimi: 'puhe-lento-alku.mp3',
    teksti: () => {
      const rivit = MAAILMA.texts?.flightFirst ?? [];
      // Äänite on tuotettu täsmälleen yhdelle riville (generoi-avaus.mjs
      // LENTO_RUUTU); useampi rivi tarkoittaisi, ettei tiedetä mikä soi.
      if (rivit.length !== 1) {
        throw new Error(`maailma.texts.flightFirst: odotettiin yksi rivi, löytyi ${rivit.length}`);
      }
      return rivit[0];
    },
  },
]);

/** Avausluennan kohdistustyö (--avaus); sama muoto kuin kohdistusTyo. */
export function avausTyo(id) {
  const maara = AVAUSLUENNAT.find((l) => l.id === id);
  if (!maara) return null;
  const teksti = String(maara.teksti() ?? '');
  if (!teksti) return null;
  const aaniPolku = `assets/audio/${maara.nimi}`;
  const json = maara.nimi.replace(/\.mp3$/, '.aikaleimat.json');
  return {
    id,
    kaupunki: null,
    luenta: id,
    teksti,
    kentta: null,
    aaniNimi: maara.nimi,
    aaniPolku,
    aaniOsoite: aaniUrl(aaniPolku),
    kohde: `${AIKALEIMAKANSIO}/${json}`,
    // Sama avain, josta peli lukee (v42:n tasoitetut äänet: js/media.js tasoitettuOsoite).
    ampariNimi: tasoitettuOsoite(`${AANI_JUURI}${AMPARIN_KANSIO}/${maara.nimi}`).slice(AANI_JUURI.length)
      .replace(/\.mp3$/, '.aikaleimat.json'),
    kuittiAani: null,
    reaktiot: [],
  };
}

/**
 * Hyvaksy vain generointityokalun valmis, muuttumaton ja nykyiseen
 * lahdesisaltoon sidottu Horatio-kuitti. Completed-URL on kuljetusportti;
 * tama tarkistus sitoo jokaisen rivin tekstin, reseptin, MP3:n ja R2-avaimen.
 */
export async function kuittirivit(data) {
  if (!data || data.schemaVersion !== KUITIN_VERSIO || !Array.isArray(data.cities)
    || !data.cities.length) throw new Error('tuotantokuitti ei ole valmis schemaVersion 1 -kuitti');
  const batchId = data.batch?.id;
  const sourceCommit = data.batch?.sourceCommit;
  if (!/^horatio-[0-9a-f]{20}$/.test(batchId ?? '') || !/^[0-9a-f]{40}$/.test(sourceCommit ?? '')) {
    throw new Error('tuotantokuitin era- tai commit-tunnus ei kelpaa');
  }
  const tulos = new Map();
  const eratyot = [];
  for (const rivi of data.cities) {
    const id = String(rivi?.cityId ?? '');
    const lahde = kohdeTiedosto(id);
    const tyo = kohdistusTyo(id);
    const nimi = `puhe-fokus-matkakirja-${id}.mp3`;
    const final = `audio/versions/horatio/${sourceCommit.slice(0, 12)}/${batchId}/${nimi}`;
    const staging = `audio/staging/horatio/${batchId}/${nimi}`;
    const visible = lahde?.nakyvaTeksti ?? '';
    const tts = (lahde?.luenta ?? '') + LOPPUTAUKO;
    if (!tyo || lahde?.lahde !== 'fokusvirta' || rivi.source !== 'fokusvirta'
      || rivi.outputPath !== `assets/audio/${nimi}`
      || rivi.visibleText?.text !== visible || rivi.visibleText?.sha256 !== sha256(visible)
      || rivi.ttsText?.text !== tts || rivi.ttsText?.sha256 !== sha256(tts)
      || rivi.synthesis?.voiceId !== AANI || rivi.synthesis?.model !== MALLI
      || rivi.synthesis?.settings?.stability !== STABILITY
      /*
       * outputFormat EI VAADI täsmäystä nykyiseen OUTPUT_FORMAT-vakioon
       * (23.9.2026, Fablen päätös): kohdistus ei tuota ääntä, joten
       * kuitin oma tuotantoaikainen bittinopeus (esim. vanha
       * mp3_44100_128 vs. myöhemmin nostettu mp3_44100_192) ei vaikuta
       * kohdistuksen oikeellisuuteen — todellinen vartija on alempana
       * (haeAanite+aanenTunnusluvut): tuotannon mp3:n SHA-256 ja
       * tavumäärä verrataan tähän riviin ennen kirjoitusta. Vain
       * merkkijonon muoto tarkistetaan, ettei rivi ole tyhjä tai roskaa.
       */
      || !/^mp3_\d+_\d+$/.test(rivi.synthesis?.outputFormat ?? '')
      || rivi.synthesis?.postprocess?.kind !== 'none'
      || rivi.generation?.status !== 'success'
      || !/^[0-9a-f]{64}$/.test(rivi.rawAudio?.sha256 ?? '')
      || !Number.isInteger(rivi.rawAudio?.bytes) || rivi.rawAudio.bytes <= 0
      || !(Number(rivi.rawAudio?.actualDurationSeconds) > 0)
      || !/^[0-9a-f]{64}$/.test(rivi.finalAudio?.sha256 ?? '')
      || !Number.isInteger(rivi.finalAudio?.bytes) || rivi.finalAudio.bytes <= 0
      || !(Number(rivi.finalAudio?.actualDurationSeconds) > 0)
      || rivi.rawAudio.sha256 !== rivi.finalAudio.sha256
      || rivi.rawAudio.bytes !== rivi.finalAudio.bytes
      || rivi.objectKeys?.staging !== staging || rivi.objectKeys?.final !== final
      || rivi.objectKeys?.live !== null || tulos.has(id)) {
      throw new Error(`tuotantokuitin rivi ei kelpaa kohdistukseen: ${id || '?'}`);
    }
    eratyot.push({ id, ...lahde });
    tulos.set(id, rivi);
  }
  // Sama peruste kuin rivin outputFormat-tarkistuksessa yllä: eräId
  // lasketaan kuitin OMALLA tuotantoaikaisella formaatilla, ei
  // nykyisellä OUTPUT_FORMAT-vakiolla.
  const kuitinOutputFormat = data.cities[0]?.synthesis?.outputFormat;
  if (tuotantoEraId(eratyot, sourceCommit, kuitinOutputFormat) !== batchId) {
    throw new Error('tuotantokuitin eratunnus ei vastaa sisaltoa ja reseptia');
  }
  return tulos;
}

export async function lueKuitti(lahde) {
  if (!lahde) return new Map();
  let data;
  if (/^https:\/\//.test(lahde)) {
    const vastaus = await fetch(lahde, { signal: AbortSignal.timeout(120000) });
    if (!vastaus.ok) throw new Error(`tuotantokuittia ei saatu (HTTP ${vastaus.status})`);
    data = await vastaus.json();
  } else data = JSON.parse(readFileSync(resolve(lahde), 'utf8'));
  return kuittirivit(data);
}

/** Kaikki fokusvirtakaupungit, joilla on matkakirjaluenta. */
export function kaikkiKaupungit() {
  return Object.keys(FOKUSVIRRAT).filter((id) => kohdistusTyo(id));
}

/**
 * ANKKURIN TARKISTUS ILMAN VERKKOA. Sama normalisointi kuin pelissä
 * (js/luentareaktiot.js): kirjainkoko ja välimerkit eivät saa ratkaista.
 * Puhdas funktio, jotta testi ja työkalu ovat samaa mieltä.
 */
export function normalisoiSana(sana) {
  return String(sana ?? '')
    .toLocaleLowerCase('fi-FI')
    .replace(/[^\p{L}\p{N}'’-]/gu, '');
}

/** Tekstin sanat normalisoituina (ankkurin etsintää varten). */
export function sanoiksi(teksti) {
  return String(teksti ?? '').split(/\s+/).map(normalisoiSana).filter(Boolean);
}

/**
 * Löytyykö ankkurin sanajono tekstistä sanasta sanaan? Palauttaa
 * ensimmäisen osuman alkuindeksin sanalistassa tai -1.
 */
export function etsiAnkkuri(sanat, ankkuri) {
  const haku = sanoiksi(ankkuri);
  if (!haku.length) return -1;
  for (let i = 0; i + haku.length <= sanat.length; i += 1) {
    let osuu = true;
    for (let j = 0; j < haku.length; j += 1) {
      if (sanat[i + j] !== haku[j]) { osuu = false; break; }
    }
    if (osuu) return i;
  }
  return -1;
}

/**
 * MONTAKO KERTAA ankkuri osuu sanalistaan?
 *
 * Peli (js/luentareaktiot.js ratkaiseAnkkurit) hylkää ankkurin, joka
 * osuu useammin kuin kerran: kumpi osuma olisi se oikea? Sama
 * tarkistus tehdään täällä, jotta sisällön virhe näkyy jo kuivassa
 * ajossa eikä vasta pelin hiljaisuutena.
 */
export function laskeAnkkurinOsumat(sanat, ankkuri) {
  const haku = sanoiksi(ankkuri);
  if (!haku.length) return 0;
  let osumia = 0;
  for (let i = 0; i + haku.length <= sanat.length; i += 1) {
    let osuu = true;
    for (let j = 0; j < haku.length; j += 1) {
      if (sanat[i + j] !== haku[j]) { osuu = false; break; }
    }
    if (osuu) osumia += 1;
  }
  return osumia;
}

/**
 * ÄÄNITTEEN TUNNUSLUVUT aikaleimatiedoston `aani`-kenttään: nimi,
 * kyselyversio (js/media.js UUSITUT_AANET; 0 = ei uusittu), tavumäärä
 * ja SHA-256. Peli laskee samat luvut soivasta tiedostosta ja vertaa.
 */
export async function aanenTunnusluvut(tyo, aanidata) {
  return {
    nimi: tyo.aaniNimi,
    versio: UUSITUT_AANET[tyo.aaniNimi] ?? 0,
    tavut: aanidata.length,
    sha256: await laskeSha256(aanidata),
  };
}

/**
 * AIKALEIMAT KOHDISTUKSEN VASTAUKSESTA. Puhdas funktio: syötteenä
 * puhdistettu teksti ja kummankin päätteen vastausrunko, ulos
 * tiedoston sisältö.
 *
 * Sanat ja lauseet lasketaan OMASTA tekstistä (jaksonJasennys) eikä
 * vastauksen `words`-listasta: näin tiedoston sanat vastaavat tarkasti
 * pakin tekstiä, jota vasten ankkurit kirjoitetaan.
 */
export async function aikaleimoiksi(teksti, vastaus, { kaupunki, luenta = null, aani }) {
  const kohdistus = normalisoiAlignment(vastaus);
  const merkit = kohdistus?.characters ?? [];
  const alut = kohdistus?.character_start_times_seconds ?? [];
  const loput = kohdistus?.character_end_times_seconds ?? [];
  if (!merkit.length || merkit.length !== alut.length || merkit.length !== loput.length) {
    throw new Error('alignment puuttuu tai on eri mittainen kuin merkkilista');
  }
  const paikat = sovitaMerkit(teksti, merkit);
  const ms = (sekunnit) => Math.round(Number(sekunnit) * 1000);
  const alkuMs = (i) => (paikat[i] == null ? null : ms(alut[paikat[i]]));
  const loppuMs = (i) => (paikat[i] == null ? null : ms(loput[paikat[i]]));

  const jasennys = jaksonJasennys(teksti, { alku: 0, loppu: teksti.length });
  const sanat = [];
  for (const { sana, merkki } of jasennys.sanat) {
    const alku = alkuMs(merkki);
    const loppu = loppuMs(merkki + sana.length - 1);
    if (alku == null || loppu == null) continue;
    sanat.push({ sana, alku, loppu });
  }
  if (!sanat.length) throw new Error('yhdellekään sanalle ei löytynyt aikaleimaa');
  const lauseet = jasennys.lauseet.map(alkuMs).filter((v) => v != null);
  /*
   * KESTO ON VIIMEISEN ÄÄNTEEN LOPPU, ei tiedoston pituus: ffprobea ei
   * tarvita eikä äänitteen hännän hiljaisuus kuulu ajoitukseen.
   */
  const kesto = Math.max(...loput.map(ms).filter(Number.isFinite));
  return {
    versio: AIKALEIMOJEN_VERSIO,
    kaupunki,
    // Vain avausluennoilla (kaupunki null): kumpi luenta.
    ...(luenta ? { luenta } : {}),
    teksti,
    tekstiSha256: await tekstinSha256(teksti),
    aani,
    kesto,
    sanat,
    lauseet,
    luotu: new Date().toISOString(),
  };
}

/**
 * SIDONTA ILMAN UUTTA KOHDISTUSTA (--sido).
 *
 * Repossa oleva aikaleimatiedosto (versio 1 tai 2) säilyttää tekstinsä
 * ja sanansa; kaikki muu kirjoitetaan tuoreena versio 2:n mukaiseksi.
 * Teksti ja sanat tarkistetaan pakkia vasten ENNEN sidontaa: jos ne
 * ovat eriytyneet, ajat on kohdistettu johonkin muuhun kuin siihen,
 * mitä peli nyt näyttää, eikä leimaa lyödä vanhan päälle.
 */
export async function sidoAikaleimat(tyo, aani) {
  const polku = join(JUURI, tyo.kohde);
  let vanha;
  try {
    vanha = JSON.parse(readFileSync(polku, 'utf8'));
  } catch (virhe) {
    throw new Error(`repotiedostoa ei voi lukea (${tyo.kohde}): ${virhe.message}`);
  }
  if (vanha?.teksti !== tyo.teksti) {
    throw new Error('repotiedoston teksti ei vastaa pakin tekstiä — tarvitaan uusi kohdistus');
  }
  const sanat = Array.isArray(vanha.sanat) ? vanha.sanat : [];
  const omat = sanat.map((s) => normalisoiSana(s?.sana));
  const odotetut = sanoiksi(tyo.teksti);
  if (omat.length !== odotetut.length || odotetut.some((w, i) => w !== omat[i])) {
    throw new Error('repotiedoston sanat eivät vastaa tekstiä — tarvitaan uusi kohdistus');
  }
  return {
    versio: AIKALEIMOJEN_VERSIO,
    kaupunki: tyo.kaupunki ?? null,
    ...(tyo.luenta ? { luenta: tyo.luenta } : {}),
    teksti: vanha.teksti,
    tekstiSha256: await tekstinSha256(vanha.teksti),
    aani,
    kesto: vanha.kesto,
    sanat,
    lauseet: Array.isArray(vanha.lauseet) ? vanha.lauseet : [],
    luotu: new Date().toISOString(),
  };
}

/** Pakotettu kohdistus: valmis mp3 ja sama teksti sisään, ajat ulos. */
async function haeKohdistus(aanidata, teksti, avain) {
  const lomake = new FormData();
  lomake.append('file', new Blob([aanidata], { type: 'audio/mpeg' }), 'luenta.mp3');
  lomake.append('text', teksti);
  const vastaus = await fetch(PAKOTETUN_OSOITE, {
    method: 'POST',
    headers: { 'xi-api-key': avain },
    body: lomake,
    signal: AbortSignal.timeout(300000),
  });
  if (!vastaus.ok) {
    // Virherunko näkyviin (avain ei ole siinä).
    throw new Error(`HTTP ${vastaus.status}: ${(await vastaus.text()).slice(0, 400)}`);
  }
  return vastaus.json();
}

/**
 * Äänite ämpäristä. VARAREITTIÄ EI OLE: äänitiedostot eivät ole enää
 * repossa (omistajan linjaus 11.9.2026, äänet vain ämpärissä), joten
 * repon kopiota ei voi kokeilla. Sama tilanne kuin pelissä (js/media.js
 * aaniUrl) — ämpäri on ainoa lähde, ja sen pettäessä ajo kaatuu tähän
 * eikä kirjoita puolivalmista aikaleimatiedostoa.
 */
async function haeAanite(tyo) {
  const vastaus = await fetch(tyo.aaniOsoite, { signal: AbortSignal.timeout(120000) })
    .catch(() => null);
  if (vastaus?.ok) return Buffer.from(await vastaus.arrayBuffer());
  throw new Error(`äänitettä ei saatu ämpäristä: ${tyo.aaniOsoite} `
    + `(HTTP ${vastaus?.status ?? '—'})`);
}

/** Vie tiedosto ämpäriin (sama komento kuin muissa työkaluissa). */
function vieAmpariin(polku, nimi) {
  const tili = process.env.R2_ACCOUNT_ID;
  const ampari = process.env.R2_BUCKET;
  const avain = process.env.AWS_ACCESS_KEY_ID ?? process.env.R2_ACCESS_KEY_ID;
  const salaisuus = process.env.AWS_SECRET_ACCESS_KEY ?? process.env.R2_SECRET_ACCESS_KEY;
  const puuttuu = [
    !tili && 'R2_ACCOUNT_ID', !ampari && 'R2_BUCKET',
    !avain && 'R2_ACCESS_KEY_ID', !salaisuus && 'R2_SECRET_ACCESS_KEY',
  ].filter(Boolean);
  if (puuttuu.length) throw new Error(`vienti ei onnistu, puuttuu: ${puuttuu.join(', ')}`);
  const ajo = spawnSync('aws', [
    's3', 'cp', polku, `s3://${ampari}/${nimi}`,
    '--endpoint-url', `https://${tili}.r2.cloudflarestorage.com`,
    '--no-progress',
    '--content-type', 'application/json',
    '--cache-control', 'public, max-age=2592000',
  ], { encoding: 'utf8', stdio: 'inherit' });
  if (ajo.status !== 0) throw new Error(`aws s3 cp epäonnistui (${nimi})`);
}

/* ── komentorivi ──────────────────────────────────────────────────── */

/** Lippujen luku; kaupunkilista sietää pilkun ja välilyönnin. */
export function lueLiput(argv) {
  const liput = {
    kaupungit: [], kaikki: false, kuiva: false, vienti: false, sidonta: false, kuitti: null,
    avaus: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const pala = argv[i];
    if (pala === '--kaikki') liput.kaikki = true;
    else if (pala === '--kuiva') liput.kuiva = true;
    else if (pala === '--vie') liput.vienti = true;
    else if (pala === '--sido') liput.sidonta = true;
    else if (pala === '--avaus') liput.avaus = true;
    else if (pala === '--kuitti') {
      const arvo = argv[++i];
      if (!arvo || String(arvo).startsWith('--')) throw new Error('--kuitti ilman polkua tai URLia');
      liput.kuitti = String(arvo);
    }
    else if (pala === '--kaupungit') {
      i += 1;
      liput.kaupungit.push(...String(argv[i] ?? '').split(/[,\s]+/).filter(Boolean));
    } else if (pala.startsWith('--')) {
      throw new Error(`tuntematon lippu: ${pala}`);
    } else {
      liput.kaupungit.push(...pala.split(',').filter(Boolean));
    }
  }
  return liput;
}

async function main() {
  let liput;
  try {
    liput = lueLiput(process.argv.slice(2));
  } catch (virhe) {
    console.error(virhe.message);
    process.exit(1);
  }
  let kuitit;
  try { kuitit = await lueKuitti(liput.kuitti); } catch (virhe) {
    console.error(virhe.message);
    process.exit(1);
  }
  // Kaupunkiluentojen kohdistus vaatii kuitin; avausluennat (--avaus)
  // eivät, koska niillä ei ole Horatio-erää (äänite = pelin osoite).
  const kaupunkeja = liput.kaupungit.length > 0 || liput.kaikki || kuitit.size > 0;
  if (!liput.kuiva && !liput.sidonta && !liput.kuitti && (kaupunkeja || !liput.avaus)) {
    console.error('Varsinainen kohdistus vaatii --kuitti-polun tai URLin versionoituun tuotantoeraan.');
    console.error('Avausluennat ilman kuittia: --avaus (ilman kaupunkeja).');
    process.exit(1);
  }
  const pyydetyt = liput.kaupungit.length ? liput.kaupungit
    : liput.kaikki ? kaikkiKaupungit() : [...kuitit.keys()];
  if (!pyydetyt.length && !liput.avaus) {
    console.error('Anna kaupungit: node tools/kohdista-luennat.mjs --kaupungit marseille');
    console.error('Kaikki 45: --kaikki. Kuiva ajo ilman avainta ja verkkoa: --kuiva.');
    console.error('Pelkkä äänisidonta ilman kohdistusta: --sido (ei tarvitse avainta).');
    console.error('Avausluennat (intro, lento-alku): --avaus.');
    process.exit(1);
  }

  const tyot = [];
  let puuttuvia = 0;
  if (liput.avaus) {
    for (const { id } of AVAUSLUENNAT) {
      try {
        const tyo = avausTyo(id);
        if (tyo) tyot.push(tyo);
        else {
          console.error(`${id}: avausluennan tekstiä ei löydy — ohitetaan.`);
          puuttuvia += 1;
        }
      } catch (virhe) {
        console.error(`${id}: ${virhe.message}`);
        puuttuvia += 1;
      }
    }
  }
  for (const id of pyydetyt) {
    const tyo = kohdistusTyo(id, kuitit.get(id));
    if (!tyo) {
      console.error(`${id}: fokusvirran matkakirjaluentaa ei löydy — ohitetaan.`);
      puuttuvia += 1;
      continue;
    }
    if (liput.kuitti && !kuitit.has(id)) {
      console.error(`${id}: ei ole annetussa tuotantokuitissa — ohitetaan.`);
      puuttuvia += 1;
      continue;
    }
    tyot.push(tyo);
  }

  if (liput.kuiva) {
    console.log('KUIVA AJO (--kuiva) — APIa ei kutsuta, tiedostoja ei kirjoiteta.');
    console.log(`Tiedostomuoto: versio ${AIKALEIMOJEN_VERSIO} (teksti ja äänite sidottu SHA-256:een).`);
    console.log('Pelkän sidonnan saa ilman kohdistusta: --sido (lukee repotiedoston, hakee äänitteen).');
    for (const tyo of tyot) {
      const sanat = sanoiksi(tyo.teksti);
      console.log(`${tyo.id}: ${tyo.teksti.length} merkkiä, ${sanat.length} sanaa`);
      console.log(`  ääni  ${tyo.aaniOsoite}`);
      console.log(`  ulos  ${tyo.kohde}  →  ${tyo.ampariNimi}`);
      if (tyo.kentta && tyo.kentta !== tyo.aaniPolku) {
        console.error(`  RISTIRIITA: pakan aanite on ${tyo.kentta}, työkalu kohdistaisi ${tyo.aaniPolku}.`);
        puuttuvia += 1;
      }
      for (const reaktio of tyo.reaktiot) {
        const paikka = etsiAnkkuri(sanat, reaktio.ankkuri);
        const osumia = laskeAnkkurinOsumat(sanat, reaktio.ankkuri);
        const tarkoitusOk = REAKTION_TARKOITUKSET.includes(reaktio.tarkoitus);
        if (paikka < 0 || osumia !== 1 || !tarkoitusOk) {
          const syy = paikka < 0 ? `ankkuria "${reaktio.ankkuri}" ei löydy tekstistä`
            : osumia !== 1 ? `ankkuri "${reaktio.ankkuri}" osuu ${osumia} kertaa — peli hylkää sen`
              : `tuntematon tarkoitus ${reaktio.tarkoitus}`;
          console.error(`  ${reaktio.id}: ${syy}`);
          puuttuvia += 1;
        } else {
          console.log(`  ${reaktio.id}: ankkuri sanoissa ${paikka + 1}–${paikka + sanoiksi(reaktio.ankkuri).length} (${reaktio.tarkoitus})`);
        }
      }
      if (tyo.luenta) console.log('  (avausluenta: natiivin kirjoituskone tahdistetaan sanoihin)');
      else if (!tyo.reaktiot.length) console.log('  (ei reaktioita pakissa — aikaleimat silti hyödyllisiä)');
    }
    console.log(puuttuvia
      ? `Kuiva ajo valmis — ${puuttuvia} huomautusta.`
      : `Kuiva ajo valmis — ${tyot.length} luentaa kunnossa.`);
    process.exit(puuttuvia ? 1 : 0);
  }

  if (puuttuvia) {
    console.error(`Tunnistamattomia luentoja: ${puuttuvia} — ei kohdisteta mitään.`);
    process.exit(1);
  }

  const avain = process.env.ELEVEN_API_KEY ?? process.env.ELEVENLABS_API_KEY;
  // Sidonta ei kutsu APIa lainkaan: se vain lukee, laskee ja kirjoittaa.
  if (!avain && !liput.sidonta) {
    console.error('ELEVEN_API_KEY puuttuu ympäristöstä — kohdistusta ei voi tehdä.');
    console.error('Kuivan ajon saa ilman avainta: node tools/kohdista-luennat.mjs --kaupungit … --kuiva');
    process.exit(1);
  }

  mkdirSync(join(JUURI, AIKALEIMAKANSIO), { recursive: true });
  let virheita = 0;
  for (const tyo of tyot) {
    try {
      const aanidata = await haeAanite(tyo);
      const aani = await aanenTunnusluvut(tyo, aanidata);
      if (tyo.kuittiAani && (aani.tavut !== tyo.kuittiAani.bytes || aani.sha256 !== tyo.kuittiAani.sha256)) {
        throw new Error('versionoidun mp3:n tavumaara tai SHA-256 ei vastaa tuotantokuittia');
      }
      const data = liput.sidonta
        ? await sidoAikaleimat(tyo, aani)
        : await aikaleimoiksi(tyo.teksti, await haeKohdistus(aanidata, tyo.teksti, avain),
          { kaupunki: tyo.kaupunki, luenta: tyo.luenta, aani });
      /*
       * VALIDAATTORI ENNEN KIRJOITUSTA. Sama funktio kuin pelissä: jos
       * tiedosto ei kelpaisi pelille, se ei saa päätyä reposta ämpäriin
       * vaan ajo kaatuu tähän.
       */
      const tulos = await tarkistaAikaleimat(data, { teksti: tyo.teksti, aani });
      if (!tulos.ok) throw new Error(`aikaleimat eivät kelpaa: ${tulos.syy}`);
      const polku = join(JUURI, tyo.kohde);
      writeFileSync(polku, `${JSON.stringify(data, null, 2)}\n`);
      console.log(`${tyo.id}: ${liput.sidonta ? 'sidottu, ' : ''}${data.sanat.length} sanaa, `
        + `${data.lauseet.length} lausetta, kesto ${(data.kesto / 1000).toFixed(1)} s → ${tyo.kohde}`);
      console.log(`  ääni  ${aani.nimi} v${aani.versio}, ${aani.tavut} tavua, sha256 ${aani.sha256}`);
      // Ankkurit tarkistetaan myös oikeassa ajossa: löytymätön tai
      // kahdesti osuva ankkuri olisi muuten hiljainen reaktio pelissä.
      const sanat = data.sanat.map((s) => normalisoiSana(s.sana));
      for (const reaktio of tyo.reaktiot) {
        const osumia = laskeAnkkurinOsumat(sanat, reaktio.ankkuri);
        if (osumia !== 1) {
          console.error(`  ${reaktio.id}: ankkuri "${reaktio.ankkuri}" osuu aikaleimoihin ${osumia} kertaa.`);
          virheita += 1;
        }
      }
      if (liput.vienti) {
        vieAmpariin(polku, tyo.ampariNimi);
        console.log(`  viety: ${tyo.ampariNimi}`);
      }
    } catch (virhe) {
      console.error(`${tyo.id}: ${virhe.message}`);
      virheita += 1;
    }
  }
  console.log(virheita
    ? `Valmis, mutta ${virheita} virhettä.`
    : `Valmis, ${tyot.length} ${liput.sidonta ? 'sidottua ' : ''}aikaleimatiedostoa`
      + `${liput.vienti ? ' ja vienti' : ''}.`);
  process.exit(virheita ? 1 : 0);
}

if (process.argv[1] === TAMA) await main();
