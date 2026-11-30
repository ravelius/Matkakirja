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
  } else {
    console.error('Komento: tiivisteet | vertaa | lavasta | kuiva | otos');
    process.exit(1);
  }
}
