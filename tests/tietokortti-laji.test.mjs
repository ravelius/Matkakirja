// KOHDEKORTIN OIKEA ARTIKKELI (KK 6.12.2026 klo 17.14, pienet viat nippu 15; jatko omistajan pyynnölle P-261205-19; tehtävä
// 20261206-pienet-viat-nippu-15-kohdekortin-oikea-artikkeli-nui M1, M2, M4, M5): artikkelin valinta ottaa huomioon napautetun kohteen
// lajin (natiivin luokka "elava-<laji>"): sillalle ja talolle ei liikennepaikkaa (GeoDatan tyyppi railwaystation), vesi ja muu nimetty
// kohde haetaan omalla nimellään samassa pyynnössä, viiva ja alue eivät saa vierasta lähiartikkelia. Ei verkkoa: tallennetut vastaukset
// (fr.wikipedia.org 6.12.2026: geohaku Pont Neufin ja Pont-Neuf-metroaseman kohdalla, otsikkohaku "La Seine" → Seine).
import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../tools/pollo/worker.js';
import { tyhjennaReunamuisti } from '../tools/pollo/reuna.js';
import { tyhjennaKohdemuisti } from '../tools/pollo/kohdetunnus.js';
import {
  kohdeLaji, yleinenPaikka, geohakuOsoite, omaArtikkeli, omatOtsikot, LIIKENNEPAIKAT, VIIVALAJIT, NIMIHAKU_SADE_M,
} from '../tools/pollo/tietokortti.js';

/** Pariisin reverse (jsonv2, accept-language=fi): maa fr → fr.wikipedia.org. */
const reverse = (name, road) => ({ name, osm_type: 'way', osm_id: 9,
  address: { road, postcode: '75001', city: 'Pariisi', country: 'Ranska', country_code: 'fr' } });

/** Tallennettu geohaku 6.12.2026 (fr, säde 100 m, gsprop=type): Pont Neufin pohjoispää ja Pont-Neuf-metroasema. */
const GEO_PONTNEUF = [
  { title: 'Place du Pont-Neuf-Christo-et-Jeanne-Claude', dist: 12.3, type: 'landmark' },
  { title: 'Pont-Neuf (métro de Paris)', dist: 33.3, type: 'railwaystation' },
  { title: 'Rue Henri-Robert', dist: 37.6, type: 'landmark' },
  { title: 'Pont Neuf', dist: 59, type: 'landmark' },
];
const GEO_ASEMA = [
  { title: 'Pont-Neuf (métro de Paris)', dist: 33.3, type: 'railwaystation' },
  { title: 'La Samaritaine', dist: 40, type: null },
  { title: 'Place des Trois-Maries', dist: 56.5, type: 'landmark' },
];
/** Otsikkohaun vastaukset (prop=pageprops|coordinates|pageimages, redirects=1). */
const SIVUT = {
  'Pont Neuf': { title: 'Pont Neuf', coordinates: [{ lat: 48.85722, lon: 2.34111 }], pageimage: 'Pont_Neuf_Paris.jpg' },
  Seine: { title: 'Seine', pageimage: 'Pont_au_Change_and_Palais_de_justice,_Paris_20_April_2021_001.jpg' },
  "Pont d'Arcole": { title: "Pont d'Arcole", coordinates: [{ lat: 48.85583, lon: 2.35056 }], pageimage: 'Pont_d_Arcole.jpg' },
  'Rue Henri-Robert': { title: 'Rue Henri-Robert', coordinates: [{ lat: 48.85682, lon: 2.34138 }] },
  'Rue de Lyon': { title: 'Rue de Lyon', coordinates: [{ lat: 45.76, lon: 4.83 }] },
  Saint: { title: 'Saint', pageprops: { disambiguation: '' } },
};
const UUDELLEENOHJAUS = { 'La Seine': 'Seine' };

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

/** Valeverkko: reverse, lookup, yhdistetty geohaku + otsikkohaku, pääkuva, Commons ja artikkelin teksti. */
function verkko({ rev, geo = [], lookup = [], sivut = SIVUT, artikkeli = 'Joki virtaa Pariisin halki. '.repeat(10) } = {}) {
  const kutsut = [], mallille = [];
  const fetchi = async (u, init) => {
    const s = String(u);
    kutsut.push(s);
    if (s.includes('/reverse?')) return new Response(JSON.stringify(rev ?? { error: 'Unable to geocode' }));
    if (s.includes('/lookup?')) return new Response(JSON.stringify(lookup));
    if (s.includes('list=geosearch')) {
      const query = { geosearch: geo };
      const t = /[?&]titles=([^&]+)/.exec(s);
      if (t) {
        const otsikot = decodeURIComponent(t[1]).split('|');
        query.redirects = otsikot.filter((x) => UUDELLEENOHJAUS[x]).map((x) => ({ from: x, to: UUDELLEENOHJAUS[x] }));
        query.pages = Object.fromEntries(otsikot.map((x, i) => {
          const p = sivut[UUDELLEENOHJAUS[x] ?? x];
          return [p ? String(i + 1) : String(-1 - i), p ?? { title: x, missing: '' }];
        }));
      }
      return new Response(JSON.stringify({ query }));
    }
    if (s.includes('prop=pageimages')) return new Response(JSON.stringify({ query: { pages: { 1: { pageimage: 'Kuva.jpg' } } } }));
    if (s.includes('commons.wikimedia.org')) {
      return new Response(JSON.stringify({ query: { pages: { 1: { imageinfo: [{ url: 'https://upload.wikimedia.org/a.jpg', thumburl: 'https://upload.wikimedia.org/a-800.jpg',
        width: 1600, height: 1200, mime: 'image/jpeg', extmetadata: { LicenseShortName: { value: 'CC BY-SA 4.0' }, Artist: { value: 'Tekijä' } } }] } } } }));
    }
    if (s.includes('prop=extracts')) return new Response(JSON.stringify({ query: { pages: { 1: { extract: artikkeli } } } }));
    if (s.includes('api.anthropic.com')) {
      const runko = JSON.parse(init.body);
      mallille.push(runko);
      if (!runko.stream) return new Response(JSON.stringify({ content: [{ type: 'text', text: 'Seine on joki.' }], stop_reason: 'end_turn' }));
      const d = (x) => `data: ${JSON.stringify(x)}\n\n`;
      return new Response(d({ type: 'content_block_delta', delta: { type: 'text_delta', text: 'Seine virtaa Pariisin halki.' } })
        + d({ type: 'message_delta', delta: { stop_reason: 'end_turn' }, usage: { output_tokens: 6 } }), { headers: { 'content-type': 'text/event-stream' } });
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
    headers: { 'content-type': 'application/json', origin: 'https://matkakirja.app', 'cf-connecting-ip': '10.5.15.1', 'x-pollo-kehittaja': 'k' },
    body: JSON.stringify(runko),
  }), env, {});
}

const kortti = async (v, runko) => {
  const { env } = ymparisto();
  const r = await verkossa(v, () => pyynto(env, { tehtava: 'tietokortti', ...runko }));
  return { status: r.status, d: await r.json() };
};

const PONTNEUF = { nimi: 'Pont Neuf', lat: 48.85855, lon: 2.3419 };

test('laji luokasta: elava-silta … elava-puisto (väliviivalla ja ilman); elava-kohde ja muut luokat = tuntematon; kaikki ovat pistehakuja', () => {
  for (const l of ['silta', 'joki', 'meri', 'vesi', 'talo', 'katu', 'puisto']) {
    assert.equal(kohdeLaji(`elava-${l}`), l);
    assert.equal(kohdeLaji(`elava${l}`), l, 'tietoPaikka siistii väliviivan');
    assert.ok(yleinenPaikka({ nimi: 'Pont Neuf', luokka: `elava${l}` }), 'elävän kartan kohde haetaan pisteestä kuten ennen');
  }
  for (const l of ['elava-kohde', 'elavakohde', 'elava-city', 'kirkko', '', null]) assert.equal(kohdeLaji(l), null);
  assert.deepEqual([...LIIKENNEPAIKAT].sort(), ['airport', 'railwaystation']);
  assert.deepEqual([...VIIVALAJIT].sort(), ['joki', 'katu', 'meri', 'puisto', 'vesi'], 'sama kuin natiivin ElavaKohteet.ViivaTaiAlue');
});

test('M1: Pont Neufin silta saa sillan artikkelin nimellä, ei metroasemaa "Pont-Neuf (métro de Paris)"', async () => {
  const v = verkko({ rev: reverse('Pont Neuf', 'Pont Neuf'), geo: GEO_PONTNEUF });
  const { status, d } = await kortti(v, { ...PONTNEUF, luokka: 'elava-silta' });
  assert.equal(status, 200);
  assert.deepEqual(d.wiki, { fr: 'Pont Neuf' });
  assert.equal(d.laji, 'Silta');
  assert.equal(d.tyyppi.id, 'arkkitehtuuri');
  assert.match(d.lahdeRivi, /Wikipedia \(fr\): Pont Neuf,/);
  assert.ok(d.kuva?.url, 'sillan oma kuva (pääkuva samasta pyynnöstä, Commons)');
  assert.ok(!v.kutsut.some((u) => u.includes('prop=pageimages') && !u.includes('list=geosearch')), 'ei erillistä pääkuvahakua');
});

test('M1: sillan nimellä ei artikkelia → geohaku: sama otsikko voittaa lähemmän "Place du Pont-Neuf…"; metroasema ei kelpaa', async () => {
  const v = verkko({ rev: reverse('Pont Neuf', 'Pont Neuf'), geo: GEO_PONTNEUF, sivut: {} });
  assert.deepEqual((await kortti(v, { ...PONTNEUF, luokka: 'elava-silta' })).d.wiki, { fr: 'Pont Neuf' });
  const v2 = verkko({ rev: reverse(null, 'Quai du Louvre'), geo: GEO_ASEMA, sivut: {} });
  const { d } = await kortti(v2, { nimi: 'Pont des Arts', lat: 48.8586, lon: 2.3419, luokka: 'elava-silta' });
  assert.notEqual(d.wiki.fr, 'Pont-Neuf (métro de Paris)');
  assert.equal(d.wiki.fr, 'La Samaritaine', 'lähin muu kuin liikennepaikka');
});

test('M1: tavallinen talo aseman vieressä saa talon tai osoitteen, ei asemaa (myös tunnuksen varatie ilman Wikidataa)', async () => {
  const v = verkko({ rev: reverse(null, 'Rue de la Monnaie'), geo: GEO_ASEMA });
  const { d } = await kortti(v, { nimi: 'Rakennus', lat: 48.8587, lon: 2.342, luokka: 'elava-talo' });
  assert.equal(d.wiki.fr, 'La Samaritaine');
  assert.equal(d.laji, 'Rakennus');
  assert.match(d.rivit[0], /^Osoite: Rue de la Monnaie/);
  // Ei mitään muuta kuin asema lähellä → osoite ilman artikkelia.
  const v2 = verkko({ rev: reverse(null, 'Rue de la Monnaie'), geo: [GEO_ASEMA[0]] });
  const t2 = (await kortti(v2, { nimi: 'Rakennus', lat: 48.8587, lon: 2.342, luokka: 'elava-talo' })).d;
  assert.deepEqual(t2.wiki, {});
  assert.match(t2.rivit[0], /^Osoite: /);
  // Talo tunnuksella (ehdokkaat), lookup ilman Wikidataa → pistehaku talon lajilla.
  const lookup = [{ osm_type: 'way', osm_id: 55, category: 'building', type: 'yes', name: '', lat: '48.8587', lon: '2.342', extratags: { building: 'yes' },
    geojson: { type: 'Polygon', coordinates: [[[2.3419, 48.8586], [2.3421, 48.8586], [2.3421, 48.8588], [2.3419, 48.8588], [2.3419, 48.8586]]] } }];
  const v3 = verkko({ rev: reverse(null, 'Rue de la Monnaie'), geo: GEO_ASEMA, lookup });
  const t3 = (await kortti(v3, { nimi: 'Rakennus', lat: 48.8587, lon: 2.342, luokka: 'elava-talo', ehdokkaat: ['W55'] })).d;
  assert.equal(t3.tunnus, 'W55');
  assert.equal(t3.wiki.fr, 'La Samaritaine');
});

test('M2: Seine haetaan nimellä ("La Seine" → Seine) ja tekstireitti lukee joen artikkelin; kortti ei ole vieras lähiartikkeli', async () => {
  const v = verkko({ rev: reverse('Quai du Louvre', 'Quai du Louvre'), geo: [{ title: 'Pont Neuf', dist: 40, type: 'landmark' }] });
  const runko = { nimi: 'La Seine', lat: 48.858, lon: 2.344, luokka: 'elava-joki' };
  const { status, d } = await kortti(v, runko);
  assert.equal(status, 200);
  assert.deepEqual(d.wiki, { fr: 'Seine' });
  assert.equal(d.nimi, 'La Seine', 'kartan nimi, ei rantakadun nimeä');
  assert.equal(d.laji, 'Joki');
  assert.equal(d.piste, false, 'natiivi (Tietokortit.VierasPiste) hylkää viivan piste-kortin');
  assert.deepEqual(d.rivit, [], 'joen pisteellä ei osoiteriviä');
  const { env } = ymparisto();
  await verkossa(v, async () => (await pyynto(env, { tehtava: 'tietoteksti', ...runko })).text());
  const virta = v.mallille.find((m) => m.stream);
  assert.ok(virta, 'tekstin mallikutsu tehtiin');
  assert.equal(JSON.parse(virta.messages[0].content).wikipedia.otsikko, 'Seine');
  assert.ok(v.kutsut.some((u) => u.startsWith('https://fr.wikipedia.org/') && u.includes('prop=extracts') && u.includes('Seine')), 'joen artikkeli');
});

test('M2: Seine tunnuksella (lookup ilman Wikidataa, suomenkielinen nimi "Seine") → joen artikkeli; tunnus vastauksessa', async () => {
  const lookup = [{ osm_type: 'relation', osm_id: 2191006, category: 'natural', type: 'water', name: 'Seine', lat: '48.858', lon: '2.344', extratags: { water: 'river' } }];
  const v = verkko({ rev: reverse('Quai du Louvre', 'Quai du Louvre'), lookup });
  const { d } = await kortti(v, { nimi: 'La Seine', lat: 48.858, lon: 2.344, luokka: 'elava-joki', osm: 'R2191006' });
  assert.equal(d.tunnus, 'R2191006');
  assert.deepEqual(d.wiki, { fr: 'Seine' });
  assert.equal(d.piste, false);
});

test('M2: vedellä ei oikeasti tietoa → kortti näyttää nimen ja lajin (200, ei virhelausetta), ei vierasta lähiartikkelia', async () => {
  const v = verkko({ rev: reverse('Quai du Louvre', 'Quai du Louvre'), geo: [{ title: 'Pont Neuf', dist: 40, type: 'landmark' }], sivut: {} });
  const { status, d } = await kortti(v, { nimi: 'Bras de la Monnaie', lat: 48.858, lon: 2.344, luokka: 'elava-joki' });
  assert.equal(status, 200);
  assert.equal(d.virhe, undefined);
  assert.equal(d.nimi, 'Bras de la Monnaie');
  assert.equal(d.laji, 'Joki');
  assert.equal(d.tyyppi.id, 'vesisto');
  assert.deepEqual(d.wiki, {});
  assert.equal(d.piste, false);
});

test('M4: Pont d\'Arcole ja katu antavat saman artikkelin kuin ennen (nimen täsmäys geohaussa = nimihaku)', async () => {
  const arcole = { nimi: "Pont d'Arcole", lat: 48.8559, lon: 2.3506 };
  const geo = [{ title: 'Hôtel de Ville de Paris', dist: 30, type: 'landmark' }, { title: "Pont d'Arcole", dist: 45, type: 'landmark' }];
  const ennen = (await kortti(verkko({ rev: reverse("Pont d'Arcole", "Pont d'Arcole"), geo }), { ...arcole, luokka: 'elava-kohde' })).d;
  const nyt = (await kortti(verkko({ rev: reverse("Pont d'Arcole", "Pont d'Arcole"), geo }), { ...arcole, luokka: 'elava-silta' })).d;
  assert.deepEqual(ennen.wiki, { fr: "Pont d'Arcole" });
  assert.deepEqual(nyt.wiki, ennen.wiki);
  const katu = { nimi: 'Rue Henri-Robert', lat: 48.8569, lon: 2.3414 };
  const kGeo = [{ title: 'Place Dauphine', dist: 20, type: 'landmark' }, { title: 'Rue Henri-Robert', dist: 30, type: 'landmark' }];
  const kEnnen = (await kortti(verkko({ rev: reverse(null, 'Rue Henri-Robert'), geo: kGeo }), { ...katu, luokka: 'elava-kohde' })).d;
  const kNyt = (await kortti(verkko({ rev: reverse(null, 'Rue Henri-Robert'), geo: kGeo }), { ...katu, luokka: 'elava-katu' })).d;
  assert.deepEqual(kNyt.wiki, kEnnen.wiki);
  assert.equal(kNyt.piste, false, 'katu on viiva: oma artikkeli ei ole vieras');
});

test('M4: vanha luokka elava-kohde toimii kuten ennen (lajia ei tunneta: lähin osuma, myös liikennepaikka)', async () => {
  const v = verkko({ rev: reverse(null, 'Quai du Louvre'), geo: GEO_ASEMA });
  const { d } = await kortti(v, { nimi: 'Rakennus', lat: 48.8586, lon: 2.3419, luokka: 'elava-kohde' });
  assert.equal(d.wiki.fr, 'Pont-Neuf (métro de Paris)');
  assert.equal(d.piste, true);
  assert.ok(!v.kutsut.some((u) => u.includes('list=geosearch') && u.includes('titles=')), 'ei otsikkohakua tuntemattomalle lajille');
});

test('M5: yksi sääntö: otsikkohaku vain omista nimistä (yleisnimet pois), samanniminen katu toisessa kaupungissa ja täsmennyssivu hylätään', () => {
  assert.deepEqual(omatOtsikot(['Pont Neuf', 'silta', '', 'Pont Neuf', 'La Seine']), ['Pont Neuf', 'La Seine']);
  assert.equal(omaArtikkeli({ pages: { 1: SIVUT['Rue de Lyon'] } }, ['Rue de Lyon'], 48.85, 2.35, 'katu'), null, `yli ${NIMIHAKU_SADE_M} m`);
  assert.equal(omaArtikkeli({ pages: { 1: SIVUT.Saint } }, ['Saint'], 48.85, 2.35, 'joki'), null, 'täsmennyssivu');
  assert.equal(omaArtikkeli({ pages: { 1: { title: 'Rue X' } } }, ['Rue X'], 48.85, 2.35, 'katu'), null, 'katu ilman koordinaattia');
  assert.deepEqual(omaArtikkeli({ redirects: [{ from: 'La Seine', to: 'Seine' }], pages: { 1: SIVUT.Seine } }, ['La Seine'], 48.85, 2.35, 'joki'),
    { otsikko: 'Seine', kuvaTiedosto: SIVUT.Seine.pageimage }, 'vesi: koordinaattia ei vaadita');
  const u = geohakuOsoite('fr', 48.85, 2.35, 100, ['La Seine']);
  assert.ok(u.includes('list=geosearch') && u.includes('gsprop=type') && u.includes('titles=La%20Seine') && u.includes('redirects=1'), 'yksi pyyntö');
  assert.ok(!geohakuOsoite('fr', 48.85, 2.35).includes('titles='), 'nimetön: ei otsikkohakua');
});

test('BUDJETTI: nimetty silta ja vesi eivät tee enempää verkkohakuja kuin vanha pistehaku (reverse + geohaku + pääkuva + Commons)', async () => {
  const vanha = verkko({ rev: reverse('Pont Neuf', 'Pont Neuf'), geo: GEO_PONTNEUF });
  await kortti(vanha, { ...PONTNEUF, luokka: 'elava-kohde' });
  for (const runko of [{ ...PONTNEUF, luokka: 'elava-silta' }, { nimi: 'La Seine', lat: 48.858, lon: 2.344, luokka: 'elava-joki' }]) {
    const v = verkko({ rev: reverse('Pont Neuf', 'Pont Neuf'), geo: GEO_PONTNEUF });
    await kortti(v, runko);
    assert.ok(v.kutsut.length <= vanha.kutsut.length, `${runko.luokka}: ${v.kutsut.length} ≤ ${vanha.kutsut.length}`);
  }
  const ilmanNimea = verkko({ rev: reverse('Pont Neuf', 'Pont Neuf'), geo: GEO_PONTNEUF, sivut: {} });
  await kortti(ilmanNimea, { ...PONTNEUF, luokka: 'elava-silta' });
  assert.ok(ilmanNimea.kutsut.length <= vanha.kutsut.length, 'nimihaku ei osu: sama määrä kuin ennen');
});
