// NAPAUTETTU KOHDE KARTAN TUNNUKSELLA (OMISTAJAN PÄÄTÖS 5.12.2026 klo 23.58, P-261205-19; KK:N PÄÄTÖS 6.12. 00.05 talon tunnus = A;
// tehtävä 20261206-napautus-kohde-kartan-tunnuksella-nui M1–M3). Ei verkkoa: tallennetut Nominatimin lookup-vastaukset
// (fixtures/kohdetunnus/lookup.json, 6.12.2026: Notre-Dame, British Museum, Pantheon, Musée du Louvre, Palais du Louvre).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import worker from '../tools/pollo/worker.js';
import { tyhjennaReunamuisti } from '../tools/pollo/reuna.js';
import { korttiAvain } from '../tools/pollo/tietokortti.js';
import {
  osmTunnus, ehdokasLista, pisteAlueessa, kohdeRivista, valitseKohteet, aariviiva, kohdeTunnuksista, tyhjennaKohdemuisti, KOHDETUNNUS_VERSIO,
  taloReversesta,
} from '../tools/pollo/kohdetunnus.js';

const LOOKUP = JSON.parse(readFileSync(new URL('./fixtures/kohdetunnus/lookup.json', import.meta.url), 'utf8'));
const RIVIT = LOOKUP.map(kohdeRivista);

/** Napautuspisteet talojen sisällä; ehdokkaat kuten natiivi lähettää (poi + building pisteen lähellä, mukana naapurit). */
const TALOT = {
  notredame: { lat: 48.85297, lon: 2.34995, tunnus: 'W201611261', nimi: 'Notre-Damen katedraali', qid: 'Q2981', ehdokkaat: ['W201611261', 'R2191006'] },
  britishmuseum: { lat: 51.51939, lon: -0.127, tunnus: 'R177044', nimi: 'British Museum', qid: 'Q6373', ehdokkaat: ['R177044'] },
  pantheon: { lat: 41.89861, lon: 12.47685, tunnus: 'R3374342', nimi: 'Pantheon', qid: 'Q99309', ehdokkaat: ['R3374342'] },
};
const LOUVRE = { lat: 48.8606, lon: 2.3376, ehdokkaat: ['R7515426', 'R3262297'] };

function ymparisto() {
  tyhjennaReunamuisti();
  tyhjennaKohdemuisti();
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

/** Valeverkko: lookup tallennetuista vastauksista (pyydetyt tunnukset), Wikidata, kaikki muu tyhjänä. */
function verkko({ lookupStatus = 200, reverse = null } = {}) {
  const kutsut = [];
  const fetchi = async (u) => {
    const s = String(u);
    kutsut.push(s);
    if (s.includes('/lookup?')) {
      if (lookupStatus !== 200) return new Response('virhe', { status: lookupStatus });
      const ids = decodeURIComponent(/osm_ids=([^&]+)/.exec(s)[1]).split(',');
      return new Response(JSON.stringify(LOOKUP.filter((d) => ids.includes(`${d.osm_type[0].toUpperCase()}${d.osm_id}`))));
    }
    if (s.includes('/reverse?')) return new Response(JSON.stringify(reverse ?? { error: 'Unable to geocode' }));
    if (s.includes('props=sitelinks&ids=')) {
      return new Response(JSON.stringify({ entities: { Q1075988: { sitelinks: { a: 1, b: 1 } }, Q19675: { sitelinks: { a: 1, b: 1, c: 1 } } } }));
    }
    if (s.includes('wbgetentities') && s.includes('props=claims|labels|sitelinks')) {
      const qid = decodeURIComponent(/ids=([^&]+)/.exec(s)[1]);
      const nimi = Object.values(TALOT).find((t) => t.qid === qid)?.nimi ?? qid;
      return new Response(JSON.stringify({ entities: { [qid]: { id: qid, labels: { fi: { value: nimi } }, claims: {}, sitelinks: {} } } }));
    }
    return new Response(JSON.stringify({ query: { pages: {}, geosearch: [] }, search: [], entities: {} }));
  };
  return { kutsut, fetchi };
}

async function verkossa(v, f) {
  const vanha = globalThis.fetch;
  globalThis.fetch = v.fetchi;
  try { return await f(); } finally { globalThis.fetch = vanha; }
}

function pyynto(env, runko) {
  return worker.fetch(new Request('https://pollo.example/', {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: 'https://matkakirja.app', 'cf-connecting-ip': '10.5.12.9', 'x-pollo-kehittaja': 'k' },
    body: JSON.stringify(runko),
  }), env, {});
}

const lookupit = (v) => v.kutsut.filter((u) => u.includes('/lookup?')).length;

test('tunnukset: N/W/R + numero, ehdokkaat ainutkertaisina ja enintään 12', () => {
  assert.equal(osmTunnus('w201611261'), 'W201611261');
  assert.equal(osmTunnus('R0177044'), 'R177044');
  for (const huono of ['', 'X12', 'W', 'W12a', 'W1234567890123', null]) assert.equal(osmTunnus(huono), null, String(huono));
  assert.deepEqual(ehdokasLista(['w1', 'W1', 'r2', 'roska', 'N3']), ['W1', 'R2', 'N3']);
  assert.equal(ehdokasLista(Array.from({ length: 30 }, (_, i) => `W${i + 1}`)).length, 12);
  assert.deepEqual(ehdokasLista('W1'), []);
});

test('M3: talo = pisteen sisältävä rakennus omalla tunnuksellaan (Notre-Dame, British Museum, Pantheon); ääriviiva korostukseen', () => {
  for (const [nimi, t] of Object.entries(TALOT)) {
    const { talo, valinnat } = valitseKohteet(RIVIT, t.lat, t.lon);
    assert.equal(talo?.tunnus, t.tunnus, nimi);
    assert.equal(talo.nimi, t.nimi, nimi);
    assert.equal(talo.wikidata, t.qid, nimi);
    assert.deepEqual(valinnat, [], `${nimi}: yksi tärkeä kohde → ei valintaruutua`);
    const viiva = aariviiva(talo.geojson);
    assert.ok(viiva.length >= 4 && viiva.length <= 400, `${nimi}: ${viiva.length} pistettä`);
    assert.ok(Math.abs(viiva[0][0] - t.lat) < 0.01 && Math.abs(viiva[0][1] - t.lon) < 0.01, `${nimi}: [lat, lon]-järjestys`);
  }
  assert.equal(valitseKohteet(RIVIT, 48.8566, 2.3522).talo, null, 'piste talojen ulkopuolella → ei taloa (varatie osoitehakuun)');
});

test('M3/M4: Louvre: palatsi (oma rakennusmerkintä) ensin, museo toisena; järjestys sama joka kerralla ja kieliversioista', () => {
  const kerrat = Array.from({ length: 5 }, () => valitseKohteet(RIVIT, LOUVRE.lat, LOUVRE.lon, { Q19675: 300, Q1075988: 80 }));
  for (const { talo, valinnat } of kerrat) {
    assert.equal(talo.tunnus, 'R3262297');
    assert.deepEqual(valinnat.map((v) => v.tunnus), ['R3262297', 'R7515426']);
  }
  assert.ok(pisteAlueessa(LOUVRE.lat, LOUVRE.lon, RIVIT.find((r) => r.tunnus === 'R7515426').geojson));
  // Muiden kuin talon oman merkinnän järjestys: kieliversiot laskevasti, sitten tunnus.
  const kolmas = { ...RIVIT.find((r) => r.tunnus === 'R7515426'), tunnus: 'R1', wikidata: 'Q1', nimi: 'Kolmas' };
  const { valinnat } = valitseKohteet([...RIVIT, kolmas], LOUVRE.lat, LOUVRE.lon, { Q19675: 10, Q1: 20 });
  assert.deepEqual(valinnat.map((v) => v.tunnus), ['R3262297', 'R1', 'R7515426']);
});

test('M3: välimuistin avain = tunnus: 2 kutsua → 1 ulkoinen haku; pisteruutu + ehdokkaat samoin', async () => {
  const { env, kv } = ymparisto();
  const v = verkko();
  await verkossa(v, async () => {
    const a = await kohdeTunnuksista(v.fetchi, env, { osm: 'w201611261' });
    const b = await kohdeTunnuksista(v.fetchi, env, { osm: 'W201611261' });
    assert.equal(a.tunnus, 'W201611261');
    assert.deepEqual(b, a);
    assert.equal(lookupit(v), 1, 'toinen kutsu muistista');
    assert.ok(kv.has(`kohdetunnus:${KOHDETUNNUS_VERSIO}:t:W201611261`));
    tyhjennaKohdemuisti();
    await kohdeTunnuksista(v.fetchi, env, { osm: 'W201611261' });
    assert.equal(lookupit(v), 1, 'uusi isolaatti: KV:stä');
    const t = TALOT.pantheon;
    await kohdeTunnuksista(v.fetchi, env, t);
    await kohdeTunnuksista(v.fetchi, env, t);
    assert.equal(lookupit(v), 2, 'pisteruutu: yksi haku');
  });
});

test('M1: sama napautus 10 kertaa samaan taloon → 10/10 sama tunnus ja otsikko; 1 lookup, 0 osoitehakua (Pariisi, Lontoo, Rooma)', async () => {
  for (const [nimi, t] of Object.entries(TALOT)) {
    const { env } = ymparisto();
    const v = verkko();
    const vastaukset = [];
    await verkossa(v, async () => {
      for (let i = 0; i < 10; i++) {
        const r = await pyynto(env, { tehtava: 'tietokortti', nimi: '', luokka: 'elava-kohde', lat: t.lat, lon: t.lon, ehdokkaat: t.ehdokkaat });
        assert.equal(r.status, 200, nimi);
        vastaukset.push(await r.json());
      }
    });
    assert.deepEqual([...new Set(vastaukset.map((d) => d.tunnus))], [t.tunnus], nimi);
    assert.deepEqual([...new Set(vastaukset.map((d) => d.nimi))], [t.nimi], nimi);
    assert.equal(lookupit(v), 1, `${nimi}: yksi lookup`);
    assert.equal(v.kutsut.filter((u) => u.includes('/reverse?')).length, 0, `${nimi}: ei osoitehakua, kun kohteella on tunnus`);
    assert.ok(Array.isArray(vastaukset[0].aariviiva) && vastaukset[0].aariviiva.length >= 4, `${nimi}: ääriviiva vastauksessa`);
  }
});

test('M1: eri kohta samassa talossa → sama kortti (avain tunnuksella)', async () => {
  const { env, r2 } = ymparisto();
  const v = verkko();
  const t = TALOT.notredame;
  const pisteet = [[t.lat, t.lon], [48.85301, 2.34962], [48.85290, 2.35030]];
  const otsikot = [];
  await verkossa(v, async () => {
    for (const [lat, lon] of pisteet) {
      const r = await pyynto(env, { tehtava: 'tietokortti', nimi: '', luokka: 'elava-kohde', lat, lon, ehdokkaat: t.ehdokkaat });
      const d = await r.json();
      otsikot.push(`${d.tunnus} ${d.nimi}`);
    }
  });
  assert.deepEqual([...new Set(otsikot)], [`${t.tunnus} ${t.nimi}`]);
  // R2:n pysyvä avain on tila/<encodeURIComponent(avain)>.json (reuna.js pysyvaAvain).
  assert.ok(r2.has(`tila/${encodeURIComponent(korttiAvain({ osm: t.tunnus }))}.json`), 'kortti R2:ssa tunnuksen avaimella');
  assert.equal(v.kutsut.filter((u) => u.includes('props=claims|labels|sitelinks')).length, 1, 'Wikidata kerran');
});

test('M2/M3: tunnuksella (natiivin silta, vesi, valittu talo) avain on tunnus luokasta ja nimestä riippumatta', () => {
  const a = korttiAvain({ nimi: 'Pont Neuf', luokka: 'silta', lat: 48.857, lon: 2.341, osm: 'W123' });
  const b = korttiAvain({ nimi: '', luokka: 'elavakohde', lat: 48.8571, lon: 2.3412, osm: 'W123' });
  assert.equal(a, b);
  assert.notEqual(a, korttiAvain({ nimi: 'Pont Neuf', luokka: 'silta', lat: 48.857, lon: 2.341 }));
  assert.equal(korttiAvain({ nimi: 'X', luokka: 'place', lat: 1, lon: 1, qid: 'Q1', osm: 'W1' }), korttiAvain({ nimi: 'X', luokka: 'place', lat: 1, lon: 1, qid: 'Q1' }));
});

test('M4: Louvren napautus → valinnat vastauksessa (palatsi, museo); valinta tunnuksella avaa museon kortin', async () => {
  const { env } = ymparisto();
  const v = verkko();
  await verkossa(v, async () => {
    const d = await (await pyynto(env, { tehtava: 'tietokortti', nimi: '', luokka: 'elava-kohde', ...LOUVRE })).json();
    assert.equal(d.tunnus, 'R3262297');
    assert.deepEqual(d.valinnat.map((x) => x.tunnus), ['R3262297', 'R7515426']);
    assert.equal(v.kutsut.filter((u) => u.includes('props=sitelinks&ids=')).length, 1, 'kieliversiot kerran');
    const m = await (await pyynto(env, { tehtava: 'tietokortti', nimi: 'Musée du Louvre', luokka: 'elava-kohde', lat: LOUVRE.lat, lon: LOUVRE.lon, osm: 'R7515426' })).json();
    assert.equal(m.tunnus, 'R7515426');
  });
});

test('varatie: lookup kaatuu → nykyinen pistehaku, ei virhettä pelaajalle eikä tallennettua tyhjää', async () => {
  const { env, kv } = ymparisto();
  const v = verkko({ lookupStatus: 503 });
  const t = TALOT.pantheon;
  const r = await verkossa(v, () => pyynto(env, { tehtava: 'tietokortti', nimi: '', luokka: 'elava-kohde', lat: t.lat, lon: t.lon, ehdokkaat: t.ehdokkaat }));
  assert.equal(r.status, 200);
  assert.equal(v.kutsut.filter((u) => u.includes('/reverse?')).length, 1, 'osoitehaku varatienä');
  assert.equal([...kv.keys()].filter((k) => k.startsWith('kohdetunnus:')).length, 0, 'virhe ei välimuistiin');
});

test('varatie osm-tunnuksella (TARKASTUS-0ec98cb6f K1): lookup 503 → toipuminen → tunnus ja nimi tulevat samalla avaimella', async () => {
  const { env, r2 } = ymparisto();
  const tunnusAvain = `tila/${encodeURIComponent(korttiAvain({ osm: 'R7515426' }))}.json`;
  const runko = { tehtava: 'tietokortti', nimi: 'Musée du Louvre', luokka: 'elava-kohde', lat: LOUVRE.lat, lon: LOUVRE.lon, osm: 'R7515426' };
  const kaatuu = verkko({ lookupStatus: 503 });
  await verkossa(kaatuu, () => pyynto(env, runko));
  assert.equal(r2.has(tunnusAvain), false, 'varatien kortti ei tallennu vahvistamattoman tunnuksen avaimella');
  const toimii = verkko();
  const d = await (await verkossa(toimii, () => pyynto(env, runko))).json();
  assert.equal(d.tunnus, 'R7515426', 'toipumisen jälkeen kortti tunnuksella');
  assert.ok(d.nimi && !d.eiloydy, 'kortti, ei eiloydy-tulosta');
  assert.ok(r2.has(tunnusAvain), 'kortti R2:ssa tunnuksen avaimella');
});

// KK:N PÄÄTÖS 6.12. 01.21 (P-261205-19 C): varatien reverse kelpaa tunnukseksi vain pisteen sisältävänä rakennuksen alueena.
const KORTTELITALO = { lat: 48.86400, lon: 2.33700 };
const TALON_ALUE = { type: 'Polygon', coordinates: [[[2.33690, 48.86390], [2.33712, 48.86390], [2.33712, 48.86410], [2.33690, 48.86410], [2.33690, 48.86390]]] };
const REVERSE_TALO = {
  osm_type: 'way', osm_id: 123456789, category: 'building', type: 'yes', addresstype: 'building', name: '',
  address: { house_number: '12', road: 'Rue Montesquieu', city: 'Paris', country: 'Ranska', country_code: 'fr' },
  extratags: {}, geojson: TALON_ALUE,
};

test('C: taloReversesta hyväksyy vain pisteen sisältävän rakennuksen alueen', () => {
  const { lat, lon } = KORTTELITALO;
  const r = { ...REVERSE_TALO };
  const t = taloReversesta(r, lat, lon);
  assert.equal(t?.tunnus, 'W123456789');
  assert.ok(Array.isArray(t.aariviiva) && t.aariviiva.length >= 4, 'ääriviiva samasta vastauksesta');
  assert.equal(taloReversesta(r, 48.86420, 2.33700), null, 'piste alueen ulkopuolella');
  assert.equal(taloReversesta({ ...r, osm_type: 'node', geojson: null }, lat, lon), null, 'piste (node) ei kelpaa');
  assert.equal(taloReversesta({ ...r, category: 'place', type: 'house', addresstype: 'place', geojson: null, osm_type: 'node' }, lat, lon), null, 'osoitenumero ei kelpaa');
  assert.equal(taloReversesta({ ...r, category: 'highway', type: 'residential', addresstype: 'road' }, lat, lon), null, 'katu ei kelpaa');
  assert.equal(taloReversesta({ ...r, category: 'amenity', type: 'school', addresstype: 'amenity', extratags: {} }, lat, lon), null, 'alue ilman rakennusta ei kelpaa');
  assert.equal(taloReversesta({ ...r, category: 'tourism', type: 'museum', addresstype: 'tourism', extratags: { building: 'yes', wikidata: 'Q1' } }, lat, lon)?.wikidata, 'Q1', 'nähtävyys rakennuksessa kelpaa');
  assert.equal(taloReversesta({ virhe: true }, lat, lon), null);
});

test('C: korttelin talo ilman ehdokkaita → tunnus ja ääriviiva reversestä, yksi reverse, kortti tunnuksen avaimella', async () => {
  const { env, r2 } = ymparisto();
  const v = verkko({ reverse: REVERSE_TALO });
  const d = await (await verkossa(v, () => pyynto(env, { tehtava: 'tietokortti', nimi: '', luokka: 'elava-kohde', ...KORTTELITALO }))).json();
  assert.equal(d.tunnus, 'W123456789');
  assert.ok(Array.isArray(d.aariviiva) && d.aariviiva.length >= 4, 'ääriviiva korostukseen');
  assert.equal(v.kutsut.filter((u) => u.includes('/reverse?')).length, 1, 'yksi reverse');
  assert.equal(v.kutsut.filter((u) => u.includes('/lookup?')).length, 0, 'ei lookupia');
  assert.ok(r2.has(`tila/${encodeURIComponent(korttiAvain({ osm: 'W123456789' }))}.json`), 'kortti tunnuksen avaimella');
});

test('C: reverse antaa kadun tai osoitepisteen → nykyinen osoitehaku ilman tunnusta', async () => {
  const { env } = ymparisto();
  const v = verkko({ reverse: { ...REVERSE_TALO, osm_type: 'node', category: 'place', type: 'house', addresstype: 'place', geojson: null } });
  const d = await (await verkossa(v, () => pyynto(env, { tehtava: 'tietokortti', nimi: '', luokka: 'elava-kohde', ...KORTTELITALO }))).json();
  assert.equal(d.tunnus ?? null, null);
  assert.equal(v.kutsut.filter((u) => u.includes('/reverse?')).length, 1, 'yksi reverse (sama tulos osoitehaulle)');
});
