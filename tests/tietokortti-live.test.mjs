// KOHTEEN TEKSTIT JA LIVE-OIKEUS (KK:N PÄÄTÖS 4.12.2026 klo 09.5x; tehtävä 20261204-kohteen-tekstit-heti-merkittyina-ja-kytkin-pk
// M2, M3, M5, M6, M8): yksi lupa uudelle tekoälytekstille (liveLupa: kehittäjäkoodi → vaaditaanko live-oikeus → katot), tallessa
// oleva teksti aina ilman lupaa, "lähdettä ei ole" muistetaan 30 päivää, vastauksessa kenttä tarkistettu ja jaettu turvaprofiili.
import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../tools/pollo/worker.js';
import { tyhjennaReunamuisti } from '../tools/pollo/reuna.js';
import {
  liveLupa, LIVE_KATOT, LIVE_OIKEUS_VAADITAAN, PAIVARAJA_OLETUS, KUUKAUSIRAJA_OLETUS, tarkistaRajat,
  tietotekstiPaivaAvain, tietotekstiKuukausiAvain,
} from '../tools/pollo/rajat.js';
import {
  korttiAvain, osaAvain, EI_LAHDETTA, JOHDANTO_KEHOTE, LISAA_KEHOTE, KARTAN_TIETOKORTTI_KEHOTE, TIETOTEKSTI_TURVAOSIO,
  TIETOTEKSTI_TURVAPROFIILI,
} from '../tools/pollo/tietokortti.js';

const IP = '10.4.12.1';
const PAIKKA = { nimi: 'Testitorni', lat: 48.8606, lon: 2.3376, luokka: 'place' };
const R2_AVAIN = (avain) => `tila/${encodeURIComponent(avain)}.json`;

function ymparisto(lisa = {}, kortti = { qid: 'Q90', nimi: 'Testitorni', rivit: ['Laji: Torni'], kuva: null, wiki: {} }) {
  tyhjennaReunamuisti();
  const kv = new Map(), r2 = new Map();
  const env = {
    ANTHROPIC_API_KEY: 'a', POLLO_ORIGINIT: 'https://matkakirja.app', POLLO_KEHITTAJAKOODI: 'k',
    POLLO_KV: { get: async (k) => kv.get(k) ?? null, put: async (k, v) => { kv.set(k, v); }, delete: async (k) => { kv.delete(k); } },
    PUHE_R2: { get: async (k) => (r2.has(k) ? { text: async () => r2.get(k) } : null), put: async (k, v) => { r2.set(k, v); } },
    ...lisa,
  };
  const talleta = (avain, arvo, ttlS = 3600) => r2.set(R2_AVAIN(avain), JSON.stringify({ a: arvo, v: Date.now() + ttlS * 1000 }));
  talleta(korttiAvain(PAIKKA), JSON.stringify({ ...kortti, paikka: PAIKKA }));
  return { env, kv, r2, talleta, tunnus: kortti.qid ?? korttiAvain(PAIKKA) };
}

/** Verkko: mallikutsut kirjataan ja kaadetaan (500), jolloin pyyntö kertoo vain, päästikö lupa kutsuun asti. */
function verkko() {
  const kutsut = [];
  const fetchi = async (u) => {
    const s = String(u);
    kutsut.push(s);
    if (s.includes('api.anthropic.com')) return new Response('{"error":"testi"}', { status: 500 });
    return new Response(JSON.stringify({ query: { pages: {} }, search: [], claims: {}, entities: {} }));
  };
  return { kutsut, fetchi, malliin: () => kutsut.filter((x) => x.includes('api.anthropic.com')).length };
}

async function pyyda(env, { osa = 'johdanto', kehittaja = false, live } = {}) {
  const runko = { tehtava: 'tietoteksti', ...PAIKKA, osa, ...(live !== undefined ? { live } : {}) };
  return worker.fetch(new Request('https://pollo.example/', {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: 'https://matkakirja.app', 'cf-connecting-ip': IP,
      ...(kehittaja ? { 'x-pollo-kehittaja': 'k' } : {}) },
    body: JSON.stringify(runko),
  }), env, {});
}

const loppu = (sse) => JSON.parse([...sse.matchAll(/event: loppu\ndata: (.*)/g)].pop()[1]);

async function verkossa(f) {
  const v = verkko(), vanha = globalThis.fetch;
  globalThis.fetch = v.fetchi;
  try { return await f(v); } finally { globalThis.fetch = vanha; }
}

test('M3: tallessa oleva teksti palautetaan aina (katto täynnä, live-oikeus vaaditaan, peli ilman oikeutta)', () => verkossa(async (v) => {
  const { env, kv, talleta, tunnus } = ymparisto({ [LIVE_OIKEUS_VAADITAAN]: '1' });
  talleta(osaAvain(tunnus, 'fi', 'johdanto'), 'Testitorni on torni.');
  kv.set(await tietotekstiPaivaAvain(IP, new Date(), ''), '999');
  const r = await pyyda(env, { live: false });
  assert.equal(r.status, 200);
  const d = loppu(await r.text());
  assert.equal(d.vastaus, 'Testitorni on torni.');
  assert.equal(d.valmiina, true);
  assert.equal(d.tarkistettu, false, 'M2: palvelin palauttaa kentän tarkistettu (nyt aina epätosi)');
  assert.equal(v.malliin(), 0);
}));

test('M3: järjestys kehittäjäkoodi → vaaditaanko live-oikeus → katot; kielto syy-kentällä kuten Pulun rajat', () => verkossa(async (v) => {
  // Vaaditaan, ei kehittäjää: kielto ennen mallikutsua.
  let y = ymparisto({ [LIVE_OIKEUS_VAADITAAN]: '1' });
  let r = await pyyda(y.env);
  assert.equal(r.status, 403);
  let d = await r.json();
  assert.equal(d.syy, 'live-oikeus');
  assert.equal(d.virhe, 'live-oikeus');
  assert.ok(d.viesti);
  assert.equal(v.malliin(), 0);
  // Kehittäjäkoodi ohittaa vaatimuksen ja täyden katon: pyyntö pääsee mallikutsuun asti (testiverkon malli kaatuu → 502).
  y = ymparisto({ [LIVE_OIKEUS_VAADITAAN]: '1' });
  y.kv.set(await tietotekstiPaivaAvain(IP, new Date(), ''), '999');
  r = await pyyda(y.env, { kehittaja: true });
  assert.equal(r.status, 502);
  assert.equal(v.malliin(), 1);
  // Oletus: ei vaatimusta; päiväkatto täynnä → paivaraja, kuukausikatto täynnä → kuukausiraja (kuukausi ensin kuten Pululla).
  y = ymparisto();
  y.kv.set(await tietotekstiPaivaAvain(IP, new Date(), ''), String(LIVE_KATOT.tietoteksti.paiva));
  r = await pyyda(y.env);
  assert.equal(r.status, 429);
  assert.equal((await r.json()).syy, 'paivaraja');
  y.kv.set(tietotekstiKuukausiAvain(new Date()), String(LIVE_KATOT.tietoteksti.kuukausi));
  r = await pyyda(y.env);
  assert.equal((await r.json()).syy, 'kuukausiraja');
  // Peli ilman live-oikeutta (live: false) eikä tekstiä tallessa: kielto ilman mallikutsua.
  y = ymparisto();
  r = await pyyda(y.env, { live: false });
  assert.equal(r.status, 403);
  assert.equal((await r.json()).syy, 'live-oikeus');
  assert.equal(v.malliin(), 1);
}));

test('M5: katot 20 päivässä ja 2 000 kuukaudessa yhdessä paikassa; Pulun 30 ja 1 500 ennallaan', () => verkossa(async (v) => {
  assert.equal(LIVE_KATOT.tietoteksti.paiva, 20);
  assert.equal(LIVE_KATOT.tietoteksti.kuukausi, 2000);
  assert.equal(LIVE_KATOT.pulu.paiva, PAIVARAJA_OLETUS);
  assert.equal(LIVE_KATOT.pulu.kuukausi, KUUKAUSIRAJA_OLETUS);
  assert.equal(PAIVARAJA_OLETUS, 30);
  assert.equal(KUUKAUSIRAJA_OLETUS, 1500);
  // Uusi johdanto kasvattaa tietotekstin laskureita (ei Pulun), ja asetus ylikirjoittaa katon.
  const y = ymparisto({ TIETOTEKSTI_PAIVARAJA: '1' });
  let r = await pyyda(y.env);
  assert.equal(r.status, 502, 'testiverkon malli kaatuu, laskuri kasvoi ennen kutsua');
  assert.equal(y.kv.get(await tietotekstiPaivaAvain(IP, new Date(), '')), '1');
  assert.ok(![...y.kv.keys()].some((k) => k.startsWith('pollo:p:')), 'Pulun laskuri ei kasva');
  r = await pyyda(y.env);
  assert.equal(r.status, 429);
  assert.equal((await r.json()).syy, 'paivaraja');
  assert.equal(v.malliin(), 1);
}));

test('M3/M5: Pulun päätös samalla funktiolla, Pulun rajat ennallaan', () => {
  for (const [paiva, kuukausi] of [[0, 0], [30, 0], [0, 1500], [29, 1499]]) {
    assert.deepEqual(liveLupa({ laji: 'pulu', paiva, kuukausi }), tarkistaRajat({ paiva, kuukausi }), `${paiva}/${kuukausi}`);
  }
  assert.equal(liveLupa({ laji: 'pulu', vaaditaan: true }).syy, 'live-oikeus');
  assert.equal(liveLupa({ laji: 'pulu', vaaditaan: true, kehittaja: true, paiva: 99 }).ok, true);
  assert.equal(liveLupa({ laji: 'tietoteksti', paiva: 19 }).ok, true);
  assert.equal(liveLupa({ laji: 'tietoteksti', paiva: 20 }).syy, 'paivaraja');
  assert.equal(liveLupa({ laji: 'tietoteksti', paiva: 20, kuukausi: 2000 }).syy, 'kuukausiraja');
});

test('M3: Pulun vapaa vastaus kysyy saman luvan (vaaditaan → 403 live-oikeus ennen mallikutsua)', () => verkossa(async (v) => {
  const { env } = ymparisto({ [LIVE_OIKEUS_VAADITAAN]: '1' });
  const r = await worker.fetch(new Request('https://pollo.example/', {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: 'https://matkakirja.app', 'cf-connecting-ip': IP },
    body: JSON.stringify({ tehtava: 'vastaus', kysymys: 'Milloin torni rakennettiin?' }),
  }), env, {});
  assert.equal(r.status, 403);
  assert.equal((await r.json()).syy, 'live-oikeus');
  assert.equal(v.malliin(), 0);
}));

test('M6: lähdettä ei ole → ei mallikutsua eikä kattoa, tieto muistetaan 30 päivää', () => verkossa(async (v) => {
  const y = ymparisto({}, { qid: null, nimi: 'Testitorni', rivit: [], kuva: null, wiki: {} });
  const r = await pyyda(y.env);
  assert.equal(r.status, 200);
  const d = loppu(await r.text());
  assert.equal(d.vastaus, EI_LAHDETTA);
  assert.equal(d.tarkistettu, false);
  assert.equal(v.malliin(), 0);
  assert.equal(y.kv.get(await tietotekstiPaivaAvain(IP, new Date(), '')), undefined, 'ei kuluta kattoa');
  const muisti = JSON.parse(y.r2.get(R2_AVAIN(osaAvain(y.tunnus, 'fi', 'johdanto'))));
  assert.equal(muisti.a, EI_LAHDETTA);
  const paivia = (muisti.v - Date.now()) / 86400000;
  assert.ok(paivia > 29.9 && paivia <= 30, `muisti ${paivia} päivää`);
  // Toinen avaus: tieto tallesta, ei lähdehakua eikä mallikutsua.
  tyhjennaReunamuisti();
  const ennen = v.kutsut.length;
  const d2 = loppu(await (await pyyda(y.env)).text());
  assert.equal(d2.vastaus, EI_LAHDETTA);
  assert.equal(d2.valmiina, true);
  assert.equal(v.kutsut.length, ennen);
}));

test('M8: tietoteksti kirjoitetaan jaetulla turvaprofiililla (sama kuin Pulun jaetuissa vastauksissa)', async () => {
  assert.equal(TIETOTEKSTI_TURVAPROFIILI, 'alaikainen');
  // Osion alku on täsmälleen workerin ALAIKAISTEN_TURVAOSIO (worker tallentaa vain, kun kehotteessa on se).
  assert.ok(TIETOTEKSTI_TURVAOSIO.startsWith('TURVALLISUUS. Osa kuulijoista on alaikäisiä.'));
  for (const k of [JOHDANTO_KEHOTE, LISAA_KEHOTE]) assert.ok(k.includes(TIETOTEKSTI_TURVAOSIO));
  // Vanhan sovelluksen reitin kehote ei muutu.
  assert.ok(!KARTAN_TIETOKORTTI_KEHOTE.includes('TURVALLISUUS.'));
  const lahde = await import('node:fs').then((fs) => fs.readFileSync(new URL('../tools/pollo/worker.js', import.meta.url), 'utf8'));
  assert.ok(lahde.includes("const JAETTU_TURVAPROFIILI = 'alaikainen';"));
  assert.ok(lahde.includes("const ALAIKAISTEN_TURVAOSIO = 'TURVALLISUUS. Osa kuulijoista on alaikäisiä.';"));
  // Osan mallikutsu on jaettu (jaettujen välimuistien tuotantomalli, kulut.js) ja tallennus vaatii turvaosion.
  const osa = lahde.slice(lahde.indexOf('async function hoidaTietotekstiOsa'), lahde.indexOf('export default {'));
  assert.ok(osa.includes('jaettu: true'));
  assert.ok(osa.includes('!tietotekstiTurvallinen(kehote)'));
});
