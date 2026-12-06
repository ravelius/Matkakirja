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
  kohdeLaji, yleinenPaikka, geohakuOsoite, omaArtikkeli, omatOtsikot, LIIKENNEPAIKAT, VIIVALAJIT, NIMIHAKU_SADE_M, LAHIOSUMA_SADE_M, korttiAvain,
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
  { title: 'La Samaritaine', dist: 23, type: null },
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
  const geo = [GEO_ASEMA[0], { ...GEO_ASEMA[1], dist: 40 }];   // asema lähimpänä
  const v = verkko({ rev: reverse(null, 'Quai du Louvre'), geo });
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

// --- TARKASTUS-9b0e3dbc1 V1–V3 (JOHTAJA 6.12. 18.3x) ---------------------------------------------------------------------------

/** Tallennettu geohaku 6.12.2026 (fr, 48.85895 2.3408): nimetön talo Quai du Louvren varrella, Pont-Neuf-metroasema 59 m. */
const GEO_NIMETON_TALO = [
  { title: 'Café Momus', dist: 33.4, type: null },
  { title: 'Quai du Louvre', dist: 38.1, type: 'landmark' },
  { title: "Rue des Prêtres-Saint-Germain-l'Auxerrois", dist: 46.1, type: 'landmark' },
  { title: 'Pont-Neuf (métro de Paris)', dist: 58.8, type: 'railwaystation' },
];
/** Tallennettu geohaku 6.12.2026 (en, 48.8593 2.3417): enwiki ei anna asemalle tyyppiä. */
const GEO_EN_ASEMA = [
  { title: 'Pont Neuf station', dist: 70.6, type: null },
  { title: '1st arrondissement of Paris', dist: 89, type: 'city' },
];

test('V1: tunnuspolun avain kohteen lajin mukaan: silta ja vesi saavat oman avaimen, elava-kohde pitää vanhan avaimen', () => {
  const p = { nimi: 'Pont Neuf', lat: 48.858, lon: 2.342, osm: 'W123' };
  const kohde = korttiAvain({ ...p, luokka: 'elava-kohde' }), silta = korttiAvain({ ...p, luokka: 'elava-silta' });
  assert.notEqual(silta, kohde, 'ennen lajia tallennettu kortti (metroasema) ei jää voimaan sillalle');
  assert.notEqual(korttiAvain({ ...p, luokka: 'elava-joki' }), silta);
  assert.match(silta, /:osm:[^:]+:silta:W123$/);
  assert.match(kohde, /:osm:[^:]+:W123$/);
  assert.ok(!kohde.includes(':kohde:'), 'tuntematon laji: avain ennallaan');
});

test('V3: nimetön talo aseman vieressä saa osoitteen, ei asemaa eikä naapurin artikkelia (lähiosuma ≤ LAHIOSUMA_SADE_M)', async () => {
  const v = verkko({ rev: reverse(null, 'Quai du Louvre'), geo: GEO_NIMETON_TALO });
  const { status, d } = await kortti(v, { nimi: 'Rakennus', lat: 48.85895, lon: 2.3408, luokka: 'elava-talo' });
  assert.equal(status, 200);
  assert.deepEqual(d.wiki, {}, `ei artikkelia: lähin ${GEO_NIMETON_TALO[0].dist} m > ${LAHIOSUMA_SADE_M} m`);
  assert.equal(d.laji, 'Rakennus');
  assert.match(d.rivit[0], /^Osoite: Quai du Louvre/);
  assert.ok(!JSON.stringify(d).includes('métro'), 'ei asemaa');
  // M4: tuntematon laji (vanha natiivi) kuten ennen: lähin osuma.
  const vanha = verkko({ rev: reverse(null, 'Quai du Louvre'), geo: GEO_NIMETON_TALO });
  assert.equal((await kortti(vanha, { nimi: 'Rakennus', lat: 48.85895, lon: 2.3408, luokka: 'elava-kohde' })).d.wiki.fr, 'Café Momus');
});

/**
 * V3 jatko (NUI 6.12.2026, Mac-kuvan valmistelu): Quai du Louvre 28 (48.85902 2.34066). Reverse (jsonv2) osui pohjakerroksen liikkeeseen
 * (node "Piou Piou Paris"); osoitekadun artikkeli fr-artikkelin koordinaateista 29.9 m, Café Momus 36.9 m (Quai de l'École jätetty pois:
 * eri katu, ks. HEIKOIN).
 */
const REV_LIIKE = { name: 'Piou Piou Paris', osm_type: 'node', osm_id: 9731436457, category: 'shop', type: 'gift',
  address: { shop: 'Piou Piou Paris', house_number: '28', road: 'Quai du Louvre', postcode: '75001', city: 'Pariisi', country: 'Ranska', country_code: 'fr' } };
const GEO_QUAI_28 = [
  { title: 'Quai du Louvre', dist: 29.9, type: 'landmark' },
  { title: 'Café Momus', dist: 36.9, type: null },
];

test('V3: nimetön talo: liikkeen nimi (reverse node) ei ole kortin otsikko, eikä osoitekadun artikkeli ole lähiosuma', async () => {
  const v = verkko({ rev: REV_LIIKE, geo: GEO_QUAI_28 });
  const { status, d } = await kortti(v, { nimi: 'Rakennus', lat: 48.85902, lon: 2.34066, luokka: 'elava-talo' });
  assert.equal(status, 200);
  assert.equal(d.nimi, 'Rakennus', 'ei liikkeen nimeä');
  assert.deepEqual(d.wiki, {}, 'osoitekadun artikkeli 29.9 m ei ole talon artikkeli');
  assert.equal(d.rivit[0], 'Osoite: Quai du Louvre 28, 75001 Pariisi');
  // Tuntematon laji (vanha natiivi) kuten ennen: reversen nimi ja lähin osuma.
  const vanha = verkko({ rev: REV_LIIKE, geo: GEO_QUAI_28 });
  const k = (await kortti(vanha, { nimi: 'Rakennus', lat: 48.85902, lon: 2.34066, luokka: 'elava-kohde' })).d;
  assert.equal(k.nimi, 'Piou Piou Paris');
  assert.equal(k.wiki.fr, 'Quai du Louvre');
});

test('V2: kieli ilman koordinaattityyppiä (en): tyypitön asema 70 m:n päässä ei ole talon eikä sillan artikkeli', async () => {
  const rev = { name: null, osm_type: 'way', osm_id: 9, address: { road: 'Quai du Louvre', postcode: '75001', city: 'Pariisi', country: 'Ranska', country_code: 'gb' } };
  for (const luokka of ['elava-talo', 'elava-silta']) {
    const v = verkko({ rev, geo: GEO_EN_ASEMA, sivut: {} });
    const { d } = await kortti(v, { nimi: luokka === 'elava-talo' ? 'Rakennus' : 'Passerelle X', lat: 48.8593, lon: 2.3417, luokka });
    assert.ok(!d.wiki?.en, `${luokka}: ei tyypitöntä asemaa (${JSON.stringify(d.wiki)})`);
  }
  // Talo, jonka oma artikkeli on lähellä (≤ 30 m), saa sen yhä (M1: La Samaritaine 23 m).
  const v = verkko({ rev: reverse(null, 'Rue de la Monnaie'), geo: GEO_ASEMA });
  assert.equal((await kortti(v, { nimi: 'Rakennus', lat: 48.8587, lon: 2.342, luokka: 'elava-talo' })).d.wiki.fr, 'La Samaritaine');
});
