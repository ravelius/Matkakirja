// PAIKAN TIEDOT PISTEESTÄ (OMISTAJAN PÄÄTÖS 5.12.2026 klo 08.28, P-261205-3; tehtävä 20261205-paikan-tiedot-sijainnista-worker-nui
// M1–M5): nimeämätön paikka ("Kirkko", elävän kartan kohde, tyhjä nimi) haetaan napautuspisteestä joka maassa samalla koodipolulla:
// Nominatim reverse (osoite, maakoodi) → maan kieli → Wikipedian geohaku → teksti suomeksi mallilla, osoite ensin virrassa.
// Ei verkkoa: tallennetut vastaukset (Pariisi fr, Lontoo en, Amsterdam nl).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import worker from '../tools/pollo/worker.js';
import { tyhjennaReunamuisti } from '../tools/pollo/reuna.js';
import {
  korttiAvain, yleinenPaikka, maaKieli, geohakuOsoite, osoiteRivi, pisteLahdeRivi, PISTE_SADE_M, EI_LAHDETTA, KARTAN_TIETOKORTTI_KEHOTE,
  TIETOKORTTI_VERSIO,
} from '../tools/pollo/tietokortti.js';

/** Tallennetut vastaukset: Nominatimin reverse (jsonv2, accept-language=fi) ja Wikipedian geohaku kolmessa kaupungissa. */
const KAUPUNGIT = {
  pariisi: {
    lat: 48.8547, lon: 2.3613, kieli: 'fr',
    reverse: { name: 'Église Saint-Paul-Saint-Louis', osm_type: 'way', osm_id: 1,
      address: { road: 'Rue Saint-Antoine', house_number: '99', postcode: '75004', city: 'Pariisi', country: 'Ranska', country_code: 'fr' } },
    geo: [{ title: 'Église Saint-Paul-Saint-Louis', dist: 12.4 }, { title: 'Lycée Charlemagne', dist: 9.0 }],
  },
  lontoo: {
    lat: 51.5138, lon: -0.0984, kieli: 'en',
    reverse: { name: "St Paul's Cathedral", osm_type: 'way', osm_id: 2,
      address: { road: "St Paul's Churchyard", postcode: 'EC4M 8AD', city: 'Lontoo', country: 'Yhdistynyt kuningaskunta', country_code: 'gb' } },
    geo: [{ title: "St Paul's Cathedral", dist: 8.1 }],
  },
  amsterdam: {
    lat: 52.3745, lon: 4.8984, kieli: 'nl',
    reverse: { name: 'Oude Kerk', osm_type: 'way', osm_id: 3,
      address: { road: 'Oudekerksplein', house_number: '23', postcode: '1012 GX', city: 'Amsterdam', country: 'Alankomaat', country_code: 'nl' } },
    geo: [{ title: 'Oude Kerk (Amsterdam)', dist: 5.5 }],
  },
};
const ARTIKKELI = 'Kirkko rakennettiin vuosina 1627–1641 jesuiittojen kirkoksi. '.repeat(6);

function ymparisto() {
  tyhjennaReunamuisti();
  const kv = new Map(), r2 = new Map();
  return {
    kv, r2,
    env: {
      ANTHROPIC_API_KEY: 'a', POLLO_ORIGINIT: 'https://matkakirja.app', POLLO_KEHITTAJAKOODI: 'k',
      POLLO_KV: { get: async (k) => kv.get(k) ?? null, put: async (k, v) => { kv.set(k, v); }, delete: async (k) => { kv.delete(k); } },
      PUHE_R2: { get: async (k) => (r2.has(k) ? { text: async () => r2.get(k) } : null), put: async (k, v) => { r2.set(k, v); } },
    },
  };
}

/** Valeverkko: reverse, geohaku, artikkeli ja valemalli (striimi kahtena palana). */
function verkko(k, { reverse = k?.reverse, geo = k?.geo, artikkeli = ARTIKKELI } = {}) {
  const kutsut = [], mallille = [];
  const fetchi = async (u, init) => {
    const s = String(u);
    kutsut.push(s);
    if (s.includes('/reverse?')) return new Response(JSON.stringify(reverse ?? { error: 'Unable to geocode' }));
    if (s.includes('list=geosearch')) return new Response(JSON.stringify({ query: { geosearch: geo ?? [] } }));
    if (s.includes('prop=extracts')) return new Response(JSON.stringify({ query: { pages: { 1: { extract: artikkeli } } } }));
    if (s.includes('api.anthropic.com')) {
      const runko = JSON.parse(init.body);
      mallille.push(runko);
      if (!runko.stream) return new Response(JSON.stringify({ content: [{ type: 'text', text: 'Kirkko on vanha.' }], stop_reason: 'end_turn' }));
      const d = (x) => `data: ${JSON.stringify(x)}\n\n`;
      return new Response(d({ type: 'content_block_delta', delta: { type: 'text_delta', text: 'Kirkko rakennettiin ' } })
        + d({ type: 'content_block_delta', delta: { type: 'text_delta', text: 'vuosina 1627–1641.' } })
        + d({ type: 'message_delta', delta: { stop_reason: 'end_turn' }, usage: { output_tokens: 9 } }), { headers: { 'content-type': 'text/event-stream' } });
    }
    return new Response(JSON.stringify({ query: { pages: {} }, search: [], entities: {} }));
  };
  return { kutsut, mallille, fetchi };
}

async function verkossa(v, f) {
  const vanha = globalThis.fetch;
  globalThis.fetch = v.fetchi;
  try { return await f(); } finally { globalThis.fetch = vanha; }
}

function pyynto(env, runko) {
  return worker.fetch(new Request('https://pollo.example/', {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: 'https://matkakirja.app', 'cf-connecting-ip': '10.5.12.1', 'x-pollo-kehittaja': 'k' },
    body: JSON.stringify(runko),
  }), env, {});
}

const KIRKKO = (k) => ({ nimi: 'Kirkko', luokka: 'elava-kohde', lat: k.lat, lon: k.lon });
const tapahtumat = (sse) => [...sse.matchAll(/event: (\w+)\ndata: (.*)/g)].map((m) => ({ laji: m[1], data: JSON.parse(m[2]) }));

test('M1: yleinen haku = ei qid ja (elava-kohde, yleisnimi tai tyhjä nimi); nimetty ja qid-kohde eivät', () => {
  assert.equal(yleinenPaikka({ nimi: 'Kirkko', luokka: 'place' }), true);
  assert.equal(yleinenPaikka({ nimi: 'Notre-Dame', luokka: 'elava-kohde' }), true);
  assert.equal(yleinenPaikka({ nimi: 'Notre-Dame', luokka: 'elavakohde' }), true, 'tietoPaikka siistii väliviivan pois');
  assert.equal(yleinenPaikka({ nimi: '', luokka: 'place' }), true);
  for (const n of ['Temppeli', 'Palatsi', 'Asema', 'Rakennus', 'Silta', 'Paikka']) assert.equal(yleinenPaikka({ nimi: n, luokka: 'place' }), true, n);
  assert.equal(yleinenPaikka({ nimi: 'Richmond', luokka: 'town' }), false);
  assert.equal(yleinenPaikka({ nimi: 'Kirkko', luokka: 'elava-kohde', qid: 'Q1' }), false);
});

test('M1: geohaku maan kielellä reversen maakoodista: Pariisi fr., Lontoo en., Amsterdam nl. (sama koodipolku)', async () => {
  for (const [nimi, k] of Object.entries(KAUPUNGIT)) {
    const v = verkko(k);
    const { env } = ymparisto();
    const r = await verkossa(v, () => pyynto(env, { tehtava: 'tietokortti', ...KIRKKO(k) }));
    assert.equal(r.status, 200, nimi);
    const geo = v.kutsut.filter((u) => u.includes('list=geosearch'));
    assert.equal(geo.length, 1, `${nimi}: yksi geohaku`);
    assert.ok(geo[0].startsWith(`https://${k.kieli}.wikipedia.org/w/api.php?`), `${nimi}: ${geo[0]}`);
    assert.match(geo[0], new RegExp(`gscoord=${k.lat.toFixed(6)}%7C${k.lon.toFixed(6)}`));
    const sade = Number(/gsradius=(\d+)/.exec(geo[0])[1]);
    assert.ok(sade > 0 && sade <= 150, `säde ${sade}`);
    assert.equal(v.kutsut.filter((u) => u.includes('/reverse?')).length, 1, `${nimi}: yksi reverse`);
    assert.equal(v.kutsut.filter((u) => u.includes('wbsearchentities')).length, 0, `${nimi}: ei nimihakua`);
    const d = await r.json();
    assert.equal(d.nimi, k.reverse.name, `${nimi}: kortin nimi paikasta, ei "Kirkko"`);
    assert.equal(d.tyyppi.id, 'uskonto');
  }
  assert.ok(geohakuOsoite('fr', 1, 2, 999).includes('gsradius=150'), 'säde ≤ 150 m');
  assert.ok(PISTE_SADE_M <= 150);
});

test('M2: ei kaupunkisidontaa: kielivalinnassa ei kiinteää kieltä tai kaupunkia; tuntematon maa → en ja merkintä', async () => {
  const lahde = readFileSync(new URL('../tools/pollo/tietokortti.js', import.meta.url), 'utf8');
  const alku = lahde.indexOf(' * PAIKKA PISTEESTÄ'), loppu = lahde.indexOf('export async function pisteFaktat');
  assert.ok(alku > 0 && loppu > alku, 'uusi haara löytyy');
  const haara = lahde.slice(alku, lahde.indexOf('\n}\n', loppu));
  const workerLahde = readFileSync(new URL('../tools/pollo/worker.js', import.meta.url), 'utf8');
  const wAlku = workerLahde.indexOf('if (yleinenPaikka(paikka)) {');
  assert.ok(wAlku > 0);
  const wHaara = workerLahde.slice(wAlku, workerLahde.indexOf('\n    }\n', wAlku));
  // Vain koodirivit (taulun rivit ja kommentit pois): ehdoissa ei 'fr'-vertailua eikä kaupunkien nimiä.
  const koodi = `${haara}\n${wHaara}`.split('\n').filter((r) => !/^\s*(\*|\/\/|\/\*)/.test(r) && !/^\s+[a-z]{2}: '[a-z]{2,3}'/.test(r));
  assert.ok(koodi.length > 20, `luettu ${koodi.length} riviä`);
  for (const r of koodi) {
    assert.doesNotMatch(r, /[=!]==?\s*'fr'|'fr'\s*[=!]==?|includes\('fr'\)/, r);
    assert.doesNotMatch(r, /pariisi|paris|lontoo|london|amsterdam/i, r);
  }
  assert.deepEqual(maaKieli('FR'), { kieli: 'fr', vara: false });
  assert.deepEqual(maaKieli('zz'), { kieli: 'en', vara: true });
  // Tuntematon maakoodi: en-geohaku ja lähderivillä merkintä.
  const k = { ...KAUPUNGIT.lontoo, reverse: { ...KAUPUNGIT.lontoo.reverse, address: { ...KAUPUNGIT.lontoo.reverse.address, country_code: 'zz' } } };
  const v = verkko(k);
  const { env } = ymparisto();
  const r = await verkossa(v, async () => (await pyynto(env, { tehtava: 'tietoteksti', osa: 'johdanto', ...KIRKKO(k) })).text());
  assert.ok(v.kutsut.find((u) => u.includes('list=geosearch')).startsWith('https://en.wikipedia.org/'));
  assert.match(tapahtumat(r).find((t) => t.laji === 'loppu').data.lahde, /kieli arvattu \(en\)/);
});

test('M3: osoite reversestä ensimmäiseksi riviksi; lähderivi OSM (ODbL) + Wikipedia (kieli): otsikko', async () => {
  assert.equal(osoiteRivi(KAUPUNGIT.pariisi.reverse.address), 'Rue Saint-Antoine 99, 75004 Pariisi');
  assert.equal(osoiteRivi({}), null);
  const k = KAUPUNGIT.pariisi;
  const v = verkko(k);
  const { env } = ymparisto();
  const d = await verkossa(v, async () => (await pyynto(env, { tehtava: 'tietokortti', ...KIRKKO(k) })).json());
  assert.equal(d.rivit[0], 'Osoite: Rue Saint-Antoine 99, 75004 Pariisi');
  assert.match(v.kutsut.find((u) => u.includes('/reverse?')), /\/reverse\?format=jsonv2&zoom=18&addressdetails=1&accept-language=fi&lat=/);
  assert.match(d.lahdeRivi, /© OpenStreetMap-tekijät/);
  assert.match(d.lahdeRivi, /Wikipedia \(fr\): Église Saint-Paul-Saint-Louis/, 'nimen täsmäävä osuma voittaa lähemmän');
  assert.equal(pisteLahdeRivi({ osoite: 'x', wiki: null }), '© OpenStreetMap-tekijät');
});

test('M3: Wikipedia ei löydä → kortti on osoite + lähderivi; reversekin tyhjä → eiloydy (200, ei faktoja)', async () => {
  const k = KAUPUNGIT.amsterdam;
  let v = verkko(k, { geo: [] });
  let y = ymparisto();
  const d = await verkossa(v, async () => (await pyynto(y.env, { tehtava: 'tietokortti', ...KIRKKO(k) })).json());
  assert.deepEqual(d.rivit, ['Osoite: Oudekerksplein 23, 1012 GX Amsterdam']);
  const t = await verkossa(v, async () => (await pyynto(y.env, { tehtava: 'tietoteksti', osa: 'johdanto', ...KIRKKO(k) })).text());
  const l = tapahtumat(t).find((x) => x.laji === 'loppu').data;
  assert.equal(l.vastaus, EI_LAHDETTA, 'ei mallitekstiä ilman artikkelia');
  assert.equal(l.lahde, '© OpenStreetMap-tekijät');
  assert.equal(v.mallille.length, 0);
  // Ei osoitetta eikä artikkelia: virhe eiloydy onnistuneena vastauksena → natiivi "Tästä paikasta ei vielä ole tietoja."
  v = verkko(null, { reverse: null, geo: [] });
  y = ymparisto();
  const r = await verkossa(v, () => pyynto(y.env, { tehtava: 'tietokortti', ...KIRKKO({ lat: 10.5, lon: 20.5 }) }));
  assert.equal(r.status, 200);
  const e = await r.json();
  assert.equal(e.virhe, 'eiloydy');
  assert.deepEqual(e.rivit, []);
  const t2 = await verkossa(v, async () => (await pyynto(y.env, { tehtava: 'tietoteksti', osa: 'johdanto', ...KIRKKO({ lat: 10.5, lon: 20.5 }) })).text());
  assert.equal(tapahtumat(t2).find((x) => x.laji === 'loppu').data.vastaus, EI_LAHDETTA);
  assert.equal(v.kutsut.filter((u) => u.includes('/reverse?')).length, 1, 'eiloydy muistetaan (ei uutta hakua)');
});

test('M4: vieraskielinen lähde tekstireitin läpi (pulunViesti + KARTAN_TIETOKORTTI_KEHOTE); suomennettu automaattisesti', async () => {
  const k = KAUPUNGIT.pariisi;
  const v = verkko(k);
  const { env } = ymparisto();
  const sse = await verkossa(v, async () => (await pyynto(env, { tehtava: 'tietoteksti', ...KIRKKO(k) })).text());
  const virta = v.mallille.find((m) => m.stream);
  assert.ok(virta, 'mallikutsu tehtiin');
  assert.ok(virta.system.map((b) => b.text).join('\n').includes(KARTAN_TIETOKORTTI_KEHOTE), 'KARTAN_TIETOKORTTI_KEHOTE');
  const syote = JSON.parse(virta.messages[0].content);
  assert.equal(syote.wikipedia.kieli, 'fr');
  assert.equal(syote.wikipedia.otsikko, 'Église Saint-Paul-Saint-Louis');
  assert.ok(syote.wikipedia.linkki.startsWith('https://fr.wikipedia.org/wiki/'));
  assert.ok(v.kutsut.some((u) => u.startsWith('https://fr.wikipedia.org/') && u.includes('prop=extracts')), 'artikkeli maan kielellä');
  assert.match(tapahtumat(sse).find((x) => x.laji === 'loppu').data.lahde, /Wikipedia \(fr\): .*suomennettu automaattisesti/);
});

test('M4: nimeämättömällä paikalla pistekohtainen avain; nimetyn ja qid-kohteen avain ennallaan', () => {
  const a = korttiAvain({ nimi: 'Kirkko', luokka: 'elavakohde', lat: 48.85300, lon: 2.36900 });
  const b = korttiAvain({ nimi: 'Kirkko', luokka: 'elavakohde', lat: 48.85390, lon: 2.36900 });   // ~100 m pohjoiseen
  assert.notEqual(a, b, 'kaksi kirkkoa 100 m:n päässä eri avaimella');
  assert.match(a, /:48\.85300:2\.36900$/);
  assert.equal(korttiAvain({ nimi: 'Richmond', luokka: 'town', lat: 51.4613, lon: -0.3037 }),
    `tietokortti:${TIETOKORTTI_VERSIO}:town:richmond:51.46:-0.30`);
  assert.equal(korttiAvain({ nimi: 'Akropolis', luokka: 'perinto', lat: 1, lon: 2, qid: 'Q131013' }), `tietokortti:${TIETOKORTTI_VERSIO}:perinto:Q131013`);
});

test('M5: paloina: osoite-tapahtuma ennen mallin ensimmäistä palaa, sitten palat, sitten loppu (johdanto ja vanha reitti)', async () => {
  for (const runko of [{ tehtava: 'tietoteksti', osa: 'johdanto' }, { tehtava: 'tietoteksti' }]) {
    const k = KAUPUNGIT.lontoo;
    const v = verkko(k);
    const { env } = ymparisto();
    const sse = await verkossa(v, async () => (await pyynto(env, { ...runko, ...KIRKKO(k) })).text());
    const lajit = tapahtumat(sse).map((t) => t.laji).filter((l) => l !== 'virhe');
    assert.equal(lajit[0], 'osoite', lajit.join(','));
    assert.ok(lajit.indexOf('pala') > 0 && lajit.indexOf('loppu') > lajit.lastIndexOf('pala'), lajit.join(','));
    assert.equal(lajit.filter((l) => l === 'pala').length, 2, 'mallin kaksi palaa sellaisenaan');
    assert.equal(tapahtumat(sse)[0].data.osoite, "St Paul's Churchyard, EC4M 8AD Lontoo");
  }
});

test('vartija: nimetty kohde ilman qid:tä kulkee nimihakuun kuten ennen (ei reverseä eikä geohakua)', async () => {
  const v = verkko(KAUPUNGIT.pariisi);
  const { env } = ymparisto();
  const r = await verkossa(v, () => pyynto(env, { tehtava: 'tietokortti', nimi: 'Richmond', luokka: 'town', lat: 51.4613, lon: -0.3037 }));
  assert.equal(r.status, 200);
  assert.ok(v.kutsut.some((u) => u.includes('wbsearchentities')));
  assert.equal(v.kutsut.filter((u) => u.includes('/reverse?') || u.includes('list=geosearch')).length, 0);
});
