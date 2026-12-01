#!/usr/bin/env node
// DELTAVIENTI: VAIN MUUTTUNEET LAATAT ÄMPÄRIIN (Karttaseppä 29.9.2026; asiakaspuoli
// js/deltasarja.js, raportti pyramidi-poltto/r2-siivous/R2-raportti-20260929.md).
//
// Poltto on tavulleen toistettava, joten muuttumattoman laatan tiedosto on sama.
// Perussarjasta (täysi sarja, joka on jo ämpärissä) lasketaan kerran tiivisteet;
// uudesta sarjasta viedään vain laatat, joiden tiiviste eroaa, ja luetteloon
// kirjoitetaan `delta: { perus, muuttuneet: { taso: base64 | null } }`.
// Ketjun syvyys on yksi: delta vertautuu aina perussarjaan, ei edelliseen deltaan.
//
//   node tools/vie-delta.mjs tiivisteet <ulos.json.gz> <juuri> [juuri …]
//   node tools/vie-delta.mjs vertaa --perus <tiivisteet.json.gz> --perus-nimi <kansio/versio>
//        --lavastus <tyhjä kansio> --ulos <delta.json> [--pallo | --luettelo <pyramidi.json>]
//        [--taso-z] [--kynnys 0.5] <juuri> [juuri …]
//
// Juuret ovat kansioita, joiden alla laatat ovat muodossa [z]<taso>/<sarake>/<rivi>.<webp|jpg>
// (pallo: pallo/ulos; pyramidi: pohja/z*, syva/syva-z*, pohja/ranta-*/ranta, pohja/viiva-*/viivat).
// --pallo: sarakkeita 2^taso; --luettelo: sarakkeita luettelon tasoilta. Lavastukseen tulevat
// kovalinkit muuttuneista laatoista samaan polkumuotoon (--taso-z: pyramidin "z<taso>"),
// ja se viedään `aws s3 sync lavastus s3://…/<uusi>/` (tyhjä kohde: yksi LIST).
// Taso, jossa muuttuneita on yli --kynnys-osuus, viedään kokonaan (kartta null).
//
// DELTA-POLTON VIENTI (KS 30.11.2026, S-34): ketjuDelta kokoaa delta-kentän piirretyistä
// (tee-pallolaatat --delta, generoi-laattapyramidi --delta) ilman palvelinkopiota, ja
//   node tools/vie-delta.mjs lavasta --luettelo <l.json | delta-lista.json#laatat> [--pallo] [--taso-z] --lavastus <k> <juuri>…
//   node tools/vie-delta.mjs otos --listaus <list-objects-v2.json> --lista <delta-lista.json> <juuri>…
//   node tools/vie-delta.mjs kuiva   --luettelo <l.json> [--pallo] [--perityt <delta.json>] <juuri>…
// lavastavat vain luettelon muuttuneet / tulostavat "kirjoituksia: muuttuneet n + 1".
//
// MAASTOVERSIO PÄÄLLYKSENÄ (KS 1.12.2026, KK:N PÄÄTÖS 01.27; maastoPaallys): vain muuttuneet .terrain-laatat
// + esivanhemmat + layer.json (parentUrl ../<perussarja>/), ketjun syvyys 1:
//   node tools/vie-delta.mjs maasto-kuiva   --lahde-layer <layer.json> --lahde-nimi <v> --uusi-nimi <v> <juuri>…
//   node tools/vie-delta.mjs maasto-lavasta … --lavastus <k> --perus-juuri <kansio|https> [--lahde-juuri <kansio|https>] <juuri>…
import { createHash } from 'node:crypto';
import { gzipSync, gunzipSync } from 'node:zlib';
import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync, linkSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { laattaMuuttunut } from '../js/deltasarja.js';

const LAATTA = /(?:^|\/)z?(\d+)\/(\d+)\/(\d+)\.(webp|jpg)$/;

/** Laatat juurien alta: avain "taso/sarake/rivi" → { polku, taso, sarake, rivi, paate }. */
export function keraaLaatat(juuret) {
  const laatat = new Map();
  const kaya = (kansio, suhteellinen) => {
    for (const nimi of readdirSync(kansio)) {
      const polku = join(kansio, nimi);
      const s = statSync(polku);
      const suht = suhteellinen ? `${suhteellinen}/${nimi}` : nimi;
      if (s.isDirectory()) { kaya(polku, suht); continue; }
      const m = LAATTA.exec(suht);
      if (!m) continue;
      const [taso, sarake, rivi] = [Number(m[1]), Number(m[2]), Number(m[3])];
      const avain = `${taso}/${sarake}/${rivi}`;
      if (laatat.has(avain)) throw new Error(`sama laatta kahdesti: ${avain} (${laatat.get(avain).polku}, ${polku})`);
      laatat.set(avain, { polku, taso, sarake, rivi, paate: m[4] });
    }
  };
  for (const j of juuret) kaya(j, '');
  return laatat;
}

export const tiiviste = (polku) => createHash('sha1').update(readFileSync(polku)).digest('hex').slice(0, 16);

export function tiivisteet(laatat) {
  const ulos = {};
  for (const [avain, l] of laatat) ulos[avain] = tiiviste(l.polku);
  return ulos;
}

/** Bittikartta (base64) annetuista indekseistä; sama koodaus kuin js/deltasarja.js. */
export function kartta(koko, indeksit) {
  const b = new Uint8Array(Math.ceil(koko / 8));
  for (const i of indeksit) b[i >> 3] |= 1 << (i & 7);
  return Buffer.from(b).toString('base64');
}

/**
 * Vertailu: muuttuneet laatat tasoittain. `sarakkeita(taso)` antaa ruudukon leveyden.
 * Palauttaa { delta, vietavat, tilasto }.
 */
export function vertaa(uudet, perusTiivisteet, perusNimi, sarakkeita, kynnys = 0.5) {
  const tasoittain = new Map();
  for (const [avain, l] of uudet) {
    if (!tasoittain.has(l.taso)) tasoittain.set(l.taso, []);
    tasoittain.get(l.taso).push([avain, l]);
  }
  const muuttuneet = {};
  const vietavat = [];
  const tilasto = {};
  for (const [taso, lista] of [...tasoittain].sort((a, b) => a[0] - b[0])) {
    const eri = lista.filter(([avain, l]) => perusTiivisteet[avain] !== tiiviste(l.polku));
    const osuus = eri.length / lista.length;
    tilasto[taso] = { laattoja: lista.length, muuttuneita: eri.length };
    if (osuus > kynnys) {
      muuttuneet[taso] = null;
      for (const [, l] of lista) vietavat.push(l);   // ei levitystä: 260 000 laattaa ylitti pinon (tasankopoltto 28.10.)
      tilasto[taso].koko = true;
    } else {
      // Kartta kattaa suurimman muuttuneen indeksin; puuttuvat tavut = muuttumaton (js/deltasarja.js).
      const s = sarakkeita(taso);
      const indeksit = eri.map(([, l]) => l.rivi * s + l.sarake);
      muuttuneet[taso] = kartta(indeksit.length ? indeksit.reduce((m, i) => (i > m ? i : m), 0) + 1 : 0, indeksit);
      for (const [, l] of eri) vietavat.push(l);
    }
  }
  return { delta: { perus: perusNimi, muuttuneet }, vietavat, tilasto };
}

/** Purettu bittikartta (Uint8Array) tai null (= koko taso uuden sarjan kansiossa). */
function puraKartta(b64) {
  return typeof b64 === 'string' ? new Uint8Array(Buffer.from(b64, 'base64')) : null;
}
const bitti = (b, i) => b !== null && i >> 3 < b.length && ((b[i >> 3] >> (i & 7)) & 1) === 1;

/**
 * KETJU SYVYYS 1 ILMAN PALVELINKOPIOTA (KS 30.11.2026; S-34, P-261130-17).
 *
 * Delta-poltto piirtää vain muuttuvat laatat. Ennen muuttumattomat
 * kopioitiin palvelimella lähteestä uuteen kansioon (koko sarjan kopio);
 * nyt uusi luettelo osoittaa niihin `delta`-kentällä:
 *   perus      = lähteen `delta.perus`, jos lähde on itse delta, muuten lähde
 *                (ketju ei koskaan syvene: perus on aina täysi sarja),
 *   muuttuneet = piirretyt ∪ lähteen muuttuneet,
 *   perityt    = lähteen muuttuneet, joita ei nyt piirretty: ne asuvat vain
 *                lähteen kansiossa, joten ne haetaan (GET) ja viedään uuteen.
 * Lähteen taso, jonka kartta on null tai puuttuu (koko taso lähteen
 * kansiossa), pysyy kokonaan uudessa kansiossa: muuttuneet null ja
 * perityt = tason olemassa olevat laatat, joita ei piirretty.
 *
 * tasot: [{ taso, sarakkeita, piirra: 0/1-taulukko indeksillä rivi·sarakkeita+sarake,
 *           olemassa?: tosi/epätosi-taulukko (oletus: kaikki; pallon alue: ehdolla) }]
 * Palauttaa { delta: { perus, muuttuneet }, perityt: [[taso, sarake, rivi]], muuttuneita }.
 */
export function ketjuDelta({ tasot, lahdeNimi, lahdeDelta = null, uusiNimi = null }) {
  if (!lahdeNimi) throw new Error('ketjuDelta: lähteen nimi puuttuu');
  const lahdeOnDelta = typeof lahdeDelta?.perus === 'string' && lahdeDelta.perus !== '';
  const perus = lahdeOnDelta ? lahdeDelta.perus : lahdeNimi;
  if (uusiNimi && perus === uusiNimi) throw new Error(`ketjuDelta: perussarja ${perus} on sama kuin uusi sarja`);
  const muuttuneet = {};
  const perityt = [];
  let muuttuneita = 0;
  for (const t of [...tasot].sort((a, b) => a.taso - b.taso)) {
    const N = t.piirra.length;
    const on = (i) => !t.olemassa || Boolean(t.olemassa[i]);
    if (lahdeOnDelta && typeof lahdeDelta.muuttuneet?.[t.taso] !== 'string') {
      muuttuneet[t.taso] = null;
      for (let i = 0; i < N; i += 1) {
        if (!on(i)) continue;
        muuttuneita += 1;
        if (!t.piirra[i]) perityt.push([t.taso, i % t.sarakkeita, Math.floor(i / t.sarakkeita)]);
      }
      continue;
    }
    const lahdeB = lahdeOnDelta ? puraKartta(lahdeDelta.muuttuneet[t.taso]) : new Uint8Array(0);
    const indeksit = [];
    for (let i = 0; i < N; i += 1) {
      if (t.piirra[i]) { indeksit.push(i); continue; }
      if (bitti(lahdeB, i) && on(i)) {
        indeksit.push(i);
        perityt.push([t.taso, i % t.sarakkeita, Math.floor(i / t.sarakkeita)]);
      }
    }
    muuttuneita += indeksit.length;
    muuttuneet[t.taso] = kartta(indeksit.length ? indeksit[indeksit.length - 1] + 1 : 0, indeksit);
  }
  return { delta: { perus, muuttuneet }, perityt, muuttuneita };
}

/**
 * Uuden sarjan kansioon kuuluvat laatat juurien alta luettelon `delta`-kentän
 * mukaan (js/deltasarja.js laattaMuuttunut): vain niille kirjoitus ämpäriin.
 */
export function muuttuneetLaatat(laatat, delta, sarakkeita) {
  return [...laatat.values()].filter((l) => laattaMuuttunut(delta, l.taso, l.sarake, l.rivi, sarakkeita(l.taso)));
}

/**
 * VIENNIN SUUNNITELMA (kuiva-ajo, ei verkkoa): kirjoitukset = muuttuneet
 * laatat (piirretyt levyltä + perityt lähteestä) + 1 luettelo; ämpärin
 * sisäisiä kopioita 0.
 */
export function vientisuunnitelma({ laatat, delta, sarakkeita, perityt = [] }) {
  const levylta = muuttuneetLaatat(laatat, delta, sarakkeita);
  const avaimet = new Set(levylta.map((l) => `${l.taso}/${l.sarake}/${l.rivi}`));
  const lahteesta = perityt.filter(([t, s, r]) => !avaimet.has(`${t}/${s}/${r}`));
  return { levylta, lahteesta, muuttuneita: levylta.length + lahteesta.length, kirjoituksia: levylta.length + lahteesta.length + 1, kopioita: 0 };
}

/**
 * MAASTON PÄÄLLYS (KS 1.12.2026; KK:N PÄÄTÖS 1.12. 01.27, koe KKPAALLYS2): uusi maastoversio on kerros,
 * jossa ovat vain muuttuneet quantized-mesh-laatat ja niiden esivanhemmat; muut laatat Cesium hakee
 * layer.json:n parentUrl-kerroksesta (perussarja). Esivanhemmat ovat pakollisia: cesium-native
 * (QuadtreeRectangleAvailability) pitää pisteen kaikkia alempia tasoja saatavina ylimmässä kerroksessa,
 * joten pelkillä muuttuneilla laatoilla juuret ja esivanhemmat saivat 404 (KKPAALLYS1) ja niiden kanssa 0
 * (KKPAALLYS2). Ketjun syvyys on yksi kuten pallossa: parentUrl osoittaa aina perussarjaan, ja edellisen
 * päällyksen omat laatat (matkakirjaDelta.muuttuneet) peritään uuteen.
 */
const MAASTO = /(?:^|\/)(\d+)\/(\d+)\/(\d+)\.terrain$/;
const avain = (z, x, y) => `${z}/${x}/${y}`;
const osat = (k) => k.split('/').map(Number);

/** Laattojen ("z/x/y") esivanhemmat z0:aan asti (geografisen kaavan juuret 0/0/0 ja 0/1/0 aina), ilman laattoja itseään. */
export function esivanhemmat(laatat) {
  const omat = new Set(laatat);
  const ulos = new Set(['0/0/0', '0/1/0']);
  for (const k of omat) {
    let [z, x, y] = osat(k);
    while (z > 0) { z -= 1; x >>= 1; y >>= 1; ulos.add(avain(z, x, y)); }
  }
  for (const k of omat) ulos.delete(k);
  return [...ulos].sort();
}

/** Laatat (z/x/y) layer.json:n available-muotoon: tasoittain rivien yhtenäiset sarakejaksot. */
export function saatavuus(laatat, tasoja) {
  const av = Array.from({ length: tasoja }, () => []);
  const rivit = new Map();
  for (const k of laatat) {
    const [z, x, y] = osat(k);
    const r = `${z}/${y}`;
    if (!rivit.has(r)) rivit.set(r, []);
    rivit.get(r).push(x);
  }
  for (const [r, xs] of [...rivit].sort()) {
    const [z, y] = osat(r);
    xs.sort((a, b) => a - b);
    let alku = xs[0];
    for (let i = 1; i <= xs.length; i += 1) {
      if (i < xs.length && xs[i] === xs[i - 1] + 1) continue;
      av[z].push({ startX: alku, startY: y, endX: xs[i - 1], endY: y });
      alku = xs[i];
    }
  }
  return av;
}

/**
 * Uuden maastoversion päällys lähteestä (täysi sarja tai edellinen päällys).
 *   lahdeNimi, lahdeLayer: lähteen versio ja layer.json (olio); muuttuneet: ["z/x/y"] levyltä.
 * Palauttaa { layer, perus, levylta, perityt, esivanhemmat, kirjoituksia, kopioita }; kirjoitukset =
 * levyltä + perityt (lähteen päällyksestä) + esivanhemmat (perussarjasta, GET) + 1 layer.json.
 */
export function maastoPaallys({ lahdeNimi, lahdeLayer, muuttuneet, uusiNimi }) {
  if (!lahdeNimi || !lahdeLayer) throw new Error('maastoPaallys: lähde puuttuu');
  const d = lahdeLayer.matkakirjaDelta;
  const perus = typeof d?.perus === 'string' && d.perus ? d.perus : lahdeNimi;
  if (perus === uusiNimi) throw new Error(`maastoPaallys: perussarja ${perus} on sama kuin uusi sarja`);
  const levylta = [...new Set(muuttuneet)].sort();
  const uudet = new Set(levylta);
  const perityt = (d?.muuttuneet ?? []).filter((k) => !uudet.has(k)).sort();
  const omat = [...levylta, ...perityt];
  const esiv = esivanhemmat(omat);
  const kaikki = [...omat, ...esiv];
  const maxzoom = Math.max(Number(lahdeLayer.maxzoom ?? 0), ...kaikki.map((k) => osat(k)[0]));
  const layer = {
    ...lahdeLayer,
    tiles: [`{z}/{x}/{y}.terrain?v=${uusiNimi}`],
    minzoom: 0,
    maxzoom,
    available: saatavuus(kaikki, maxzoom + 1),
    parentUrl: `../${perus}/`,
    matkakirjaDelta: { perus, muuttuneet: omat.slice().sort() },
  };
  return { layer, perus, levylta, perityt, esivanhemmat: esiv, kirjoituksia: kaikki.length + 1, kopioita: 0 };
}

/** Kansion maastolaatat "z/x/y" → polku (myös offline-muoto z/x/y.terrain__v-…). */
export function keraaMaasto(juuret) {
  const ulos = new Map();
  const kay = (juuri, k) => {
    for (const n of readdirSync(k)) {
      const p = join(k, n);
      if (statSync(p).isDirectory()) { kay(juuri, p); continue; }
      const m = MAASTO.exec(p.slice(juuri.length).replace(/\.terrain__v-[^/]*$/, '.terrain'));
      if (!m) continue;
      const a = avain(Number(m[1]), Number(m[2]), Number(m[3]));
      if (ulos.has(a)) throw new Error(`sama maastolaatta kahdesti: ${a}`);
      ulos.set(a, p);
    }
  };
  for (const j of juuret) kay(j, j);
  return ulos;
}

/** Laatta lähteestä: kansio (z/x/y.terrain) tai https-osoite (…/<versio>/); tulos gzip-tavuina kuten ämpärissä. */
async function haeMaasto(lahde, versio, k) {
  let b;
  if (/^https?:\/\//.test(lahde)) {
    const url = `${lahde.replace(/\/?$/, '/')}${k}.terrain?v=${versio}&extensions=octvertexnormals`;
    const r = await fetch(url);
    if (!r.ok) throw new Error(`${url}: ${r.status}`);
    b = Buffer.from(await r.arrayBuffer());
  } else {
    b = readFileSync(join(lahde, `${k}.terrain`));
  }
  return b[0] === 0x1f && b[1] === 0x8b ? b : gzipSync(b);
}

/** `aws s3api list-objects-v2` -tuloste (myös sivut peräkkäin): "taso/sarake/rivi" → ETag. */
export function etagitListauksesta(teksti) {
  const oliot = [];
  try { oliot.push(JSON.parse(teksti)); } catch {
    for (const pala of teksti.split(/(?<=\})\s*(?=\{)/)) oliot.push(JSON.parse(pala));
  }
  const ulos = new Map();
  for (const o of oliot) {
    for (const r of o.Contents ?? []) {
      const m = LAATTA.exec(r.Key ?? '');
      if (m) ulos.set(`${Number(m[1])}/${Number(m[2])}/${Number(m[3])}`, String(r.ETag ?? '').replace(/"/g, ''));
    }
  }
  return ulos;
}

function lavasta(vietavat, lavastus, tasoZ) {
  for (const l of vietavat) {
    const kohde = join(lavastus, `${tasoZ ? 'z' : ''}${l.taso}`, String(l.sarake), `${l.rivi}.${l.paate}`);
    mkdirSync(dirname(kohde), { recursive: true });
    if (!existsSync(kohde)) linkSync(l.polku, kohde);
  }
}

if (process.argv[1] && import.meta.url === `file://${process.argv[1]}`) {
  const [komento, ...a] = process.argv.slice(2);
  const valinta = (n) => { const i = a.indexOf(`--${n}`); if (i < 0) return null; const v = a[i + 1]; a.splice(i, 2); return v; };
  const lippu = (n) => { const i = a.indexOf(`--${n}`); if (i < 0) return false; a.splice(i, 1); return true; };
  if (komento === 'tiivisteet') {
    const [ulos, ...juuret] = a;
    const t = tiivisteet(keraaLaatat(juuret));
    writeFileSync(ulos, gzipSync(JSON.stringify(t)));
    console.log(`${Object.keys(t).length} tiivistettä → ${ulos}`);
  } else if (komento === 'vertaa') {
    const perus = valinta('perus'); const perusNimi = valinta('perus-nimi'); const lavastus = valinta('lavastus');
    const ulos = valinta('ulos'); const luettelo = valinta('luettelo'); const kynnys = Number(valinta('kynnys') ?? 0.5);
    const pallo = lippu('pallo'); const tasoZ = lippu('taso-z');
    if (!perus || !perusNimi || !lavastus || !ulos || (!pallo && !luettelo) || !a.length) {
      console.error('Käyttö: vertaa --perus <t.json.gz> --perus-nimi <n> --lavastus <k> --ulos <d.json> (--pallo | --luettelo <p.json>) [--taso-z] <juuri>…');
      process.exit(1);
    }
    const sarakkeet = pallo ? (t) => 2 ** t : (() => {
      const L = JSON.parse(readFileSync(luettelo, 'utf8'));
      const m = new Map(L.tasot.map((t) => [t.z, t.sarakkeita]));
      return (t) => { const s = m.get(t); if (!s) throw new Error(`taso ${t} puuttuu luettelosta`); return s; };
    })();
    const perusT = JSON.parse(gunzipSync(readFileSync(perus)));
    const { delta, vietavat, tilasto } = vertaa(keraaLaatat(a), perusT, perusNimi, sarakkeet, kynnys);
    if (existsSync(lavastus) && readdirSync(lavastus).length) throw new Error(`lavastus ei ole tyhjä: ${lavastus}`);
    lavasta(vietavat, lavastus, tasoZ);
    writeFileSync(ulos, JSON.stringify(delta));
    let kaikki = 0;
    for (const [t, s] of Object.entries(tilasto)) {
      kaikki += s.laattoja;
      console.log(`  z${t}: ${s.muuttuneita}/${s.laattoja} muuttunut${s.koko ? ' → koko taso' : ''}`);
    }
    console.log(`vietäviä ${vietavat.length}/${kaikki} (${(100 * vietavat.length / kaikki).toFixed(1)} %) → ${lavastus}; delta → ${ulos}`);
  } else if (komento === 'lavasta' || komento === 'kuiva') {
    // Luettelon delta-kentästä: lavasta = muuttuneet kovalinkkeinä vientikansioon,
    // kuiva = kirjoitusten määrä ilman verkkoa (perityt delta-listan `perityt`-kentästä).
    const luettelo = valinta('luettelo'); const lavastus = valinta('lavastus'); const lista = valinta('perityt');
    const pallo = lippu('pallo'); const tasoZ = lippu('taso-z');
    if (komento === 'kuiva' && !a.length && lista) {
      // Ennen piirtoa (polttoskriptin vaihe 1c): suunnitelman luku delta-listasta.
      // Pallon delta.json: kentät ylätasolla; pyramidin delta-lista: perus/perityt delta-kentässä.
      const raaka = JSON.parse(readFileSync(lista, 'utf8'));
      const d = { ...raaka, ...(raaka.delta?.perus ? raaka.delta : {}) };
      if (!d.perus || d.muuttuneita === undefined) {
        throw new Error(`${lista}: perus tai muuttuneita puuttuu (delta-lahde-luettelo antamatta?)`);
      }
      console.log(`perus ${d.perus}: piirrettäviä ${d.laatat?.length ?? 0}, lähteestä perittyjä ${d.perityt?.length ?? 0}`);
      console.log(`kirjoituksia: muuttuneet ${d.muuttuneita} + 1`);
      console.log('ämpärin sisäisiä kopioita: 0');
      process.exit(0);
    }
    if (!luettelo || (komento === 'lavasta' && !lavastus) || !a.length) {
      console.error(`Käyttö: ${komento} --luettelo <laatat.json|pyramidi.json> [--pallo] [--taso-z] `
        + `${komento === 'lavasta' ? '--lavastus <k>' : '[--perityt <delta.json>]'} <juuri>…`);
      process.exit(1);
    }
    if (komento === 'lavasta' && luettelo.endsWith('#laatat')) {
      // Pyramidin shardi (luettelo kootaan vasta shardien jälkeen): delta-listan `laatat`
      // = piirretyt muuttuneet; tarkistusotos on perussarjan laattoja eikä lähde.
      const L = JSON.parse(readFileSync(luettelo.slice(0, -'#laatat'.length), 'utf8'));
      const piirretyt = new Set((L.laatat ?? []).map(([z, x, y]) => `${z}/${x}/${y}`));
      const vietavat = [...keraaLaatat(a).entries()].filter(([k]) => piirretyt.has(k)).map(([, l]) => l);
      if (existsSync(lavastus) && readdirSync(lavastus).length) throw new Error(`lavastus ei ole tyhjä: ${lavastus}`);
      lavasta(vietavat, lavastus, tasoZ);
      console.log(`lavastettu ${vietavat.length} piirrettyä laattaa → ${lavastus}`);
      process.exit(0);
    }
    const L = JSON.parse(readFileSync(luettelo, 'utf8'));
    if (!L.delta?.perus) throw new Error(`${luettelo}: delta.perus puuttuu — luettelo ei ole deltasarja`);
    const sarakkeet = pallo ? (t) => 2 ** t : (() => {
      const m = new Map(L.tasot.map((t) => [t.z, t.sarakkeita]));
      return (t) => { const s = m.get(t); if (!s) throw new Error(`taso ${t} puuttuu luettelosta`); return s; };
    })();
    const perityt = lista ? (JSON.parse(readFileSync(lista, 'utf8')).perityt ?? []) : [];
    const s = vientisuunnitelma({ laatat: keraaLaatat(a), delta: L.delta, sarakkeita: sarakkeet, perityt });
    if (komento === 'lavasta') {
      if (existsSync(lavastus) && readdirSync(lavastus).length) throw new Error(`lavastus ei ole tyhjä: ${lavastus}`);
      lavasta(s.levylta, lavastus, tasoZ);
      console.log(`lavastettu ${s.levylta.length} muuttunutta laattaa → ${lavastus} (perus ${L.delta.perus})`);
    } else {
      console.log(`perus ${L.delta.perus}: levyltä ${s.levylta.length}, lähteestä perittyjä ${s.lahteesta.length}`);
      console.log(`kirjoituksia: muuttuneet ${s.muuttuneita} + 1`);
      console.log(`ämpärin sisäisiä kopioita: ${s.kopioita}`);
    }
  } else if (komento === 'otos') {
    // Tarkistusotos (piirretty, mutta perussarjan laatta): levyn MD5 = lähteen listauksen ETag.
    const listaus = valinta('listaus'); const lista = valinta('lista');
    if (!listaus || !lista || !a.length) {
      console.error('Käyttö: otos --listaus <list-objects-v2.json> --lista <delta.json> <juuri>…');
      process.exit(1);
    }
    const etagit = etagitListauksesta(readFileSync(listaus, 'utf8'));
    const laatat = keraaLaatat(a);
    const otos = (JSON.parse(readFileSync(lista, 'utf8')).tarkistus ?? []).map(([z, x, y]) => `${z}/${x}/${y}`).filter((k) => laatat.has(k));
    const erot = otos.filter((k) => etagit.get(k) !== createHash('md5').update(readFileSync(laatat.get(k).polku)).digest('hex'));
    if (erot.length) {
      console.error(`delta-otos: ${erot.length}/${otos.length} tarkistuslaattaa eroaa lähteestä (${erot.slice(0, 5).join(' ')}) — `
        + 'muuttumattomat eivät ole perussarjan laattoja; ei vientiä');
      process.exit(1);
    }
    console.log(`delta-otos: ${otos.length} tarkistuslaattaa = lähteen laatat`);
  } else if (komento === 'maasto-kuiva' || komento === 'maasto-lavasta') {
    // Maastoversion päällys: kuiva = kirjoitusten määrä ilman verkkoa; lavasta = muuttuneet kovalinkkeinä,
    // perityt lähteen päällyksestä ja esivanhemmat perussarjasta (kansio tai https, GET) + layer.json.
    const lahdeLayer = valinta('lahde-layer'); const lahdeNimi = valinta('lahde-nimi'); const uusiNimi = valinta('uusi-nimi');
    const lavastus = valinta('lavastus'); const lahdeJuuri = valinta('lahde-juuri'); const perusJuuri = valinta('perus-juuri');
    const lav = komento === 'maasto-lavasta';
    if (!lahdeLayer || !lahdeNimi || !uusiNimi || !a.length || (lav && (!lavastus || !perusJuuri))) {
      console.error(`Käyttö: ${komento} --lahde-layer <layer.json> --lahde-nimi <v> --uusi-nimi <v> `
        + `${lav ? '--lavastus <k> --perus-juuri <kansio|https> [--lahde-juuri <kansio|https>] ' : ''}<juuri>…`);
      process.exit(1);
    }
    const laatat = keraaMaasto(a);
    const p = maastoPaallys({ lahdeNimi, lahdeLayer: JSON.parse(readFileSync(lahdeLayer, 'utf8')), muuttuneet: [...laatat.keys()], uusiNimi });
    if (!lav) {
      console.log(`perus ${p.perus}: levyltä ${p.levylta.length}, lähteestä perittyjä ${p.perityt.length}, esivanhempia ${p.esivanhemmat.length}`);
      console.log(`kirjoituksia: muuttuneet ${p.levylta.length + p.perityt.length} + esivanhemmat ${p.esivanhemmat.length} + 1`);
      console.log(`ämpärin sisäisiä kopioita: ${p.kopioita}`);
      process.exit(0);
    }
    if (p.perityt.length && !lahdeJuuri) throw new Error(`perittyjä ${p.perityt.length}: --lahde-juuri puuttuu`);
    if (existsSync(lavastus) && readdirSync(lavastus).length) throw new Error(`lavastus ei ole tyhjä: ${lavastus}`);
    for (const k of p.levylta) {
      const kohde = join(lavastus, `${k}.terrain`);
      mkdirSync(dirname(kohde), { recursive: true });
      linkSync(laatat.get(k), kohde);
    }
    const hae = async (lahde, versio, lista) => {
      for (const k of lista) {
        const kohde = join(lavastus, `${k}.terrain`);
        mkdirSync(dirname(kohde), { recursive: true });
        writeFileSync(kohde, await haeMaasto(lahde, versio, k));
      }
    };
    await hae(lahdeJuuri, lahdeNimi, p.perityt);
    await hae(perusJuuri, p.perus, p.esivanhemmat);
    writeFileSync(join(lavastus, 'layer.json'), JSON.stringify(p.layer));
    console.log(`lavastettu ${p.kirjoituksia - 1} laattaa + layer.json → ${lavastus} (parentUrl ${p.layer.parentUrl})`);
  } else {
    console.error('Komento: tiivisteet | vertaa | lavasta | kuiva | otos | maasto-kuiva | maasto-lavasta');
    process.exit(1);
  }
}
