// PAIKKANOSTON KUVA JA GALLERIA (OMISTAJAN PÄÄTÖS 5.12.2026 klo 10.28, P-261205-5; KK:N PÄÄTÖS 10.38; tehtävä
// 20261205-paikkanoston-kuva-ja-galleria-nui M1–M3, web-puoli): paikkanoston kortti saa kuvan oman artikkelinsa pageimage-tiedostosta
// Commonsin vapaalla lisenssillä (M1); worker-tehtävä tietokortti-kuvat hakee saman artikkelin muut kuvat (≤ 20 tiedostoa yhdellä
// Commons-kutsulla → ≤ 12 vapaata kuvaa, M2); sama koodipolku joka maassa, kieli kortin lahdeKieli-kentästä (M3).
// Ei verkkoa: tallennetut vastaukset (Pariisi fr, Lontoo en, Amsterdam nl).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import worker from '../tools/pollo/worker.js';
import { tyhjennaReunamuisti } from '../tools/pollo/reuna.js';
import { HAKU_UUSINTA_MS } from '../tools/pollo/opas.js';
import {
  pisteFaktat, artikkelinKuvat, kortinArtikkeli, lisenssiVapaa, vapaaKuva, GALLERIA_VUORO_MS, GALLERIA_ENINTAAN, GALLERIA_TIEDOSTOJA,
  korttiAvain, PISTE_VERSIO, kuvaKuvaus, metaArvo, KUVAUS_ENINTAAN, GALLERIA_VERSIO, FAKTA_VERSIO,
} from '../tools/pollo/tietokortti.js';

GALLERIA_VUORO_MS.vali = 0;
HAKU_UUSINTA_MS.oletus = 0;

/** Tallennetut vastaukset: reverse, geohaku, artikkelin pageimage ja kuvalista (nimiavaruus maan kielellä) kolmessa kaupungissa. */
const KAUPUNGIT = {
  pariisi: {
    lat: 48.8547, lon: 2.3613, kieli: 'fr', nimiavaruus: 'Fichier',
    reverse: { name: 'Église Saint-Paul-Saint-Louis', osm_type: 'way', osm_id: 1,
      address: { road: 'Rue Saint-Antoine', house_number: '99', postcode: '75004', city: 'Pariisi', country: 'Ranska', country_code: 'fr' } },
    geo: [{ title: 'Église Saint-Paul-Saint-Louis', dist: 12.4 }],
    pageimage: 'Eglise_Saint-Paul-Saint-Louis_facade.jpg',
  },
  lontoo: {
    lat: 51.5138, lon: -0.0984, kieli: 'en', nimiavaruus: 'File',
    reverse: { name: "St Paul's Cathedral", osm_type: 'way', osm_id: 2,
      address: { road: "St Paul's Churchyard", postcode: 'EC4M 8AD', city: 'Lontoo', country: 'Yhdistynyt kuningaskunta', country_code: 'gb' } },
    geo: [{ title: "St Paul's Cathedral", dist: 8.1 }],
    pageimage: "St_Paul's_Cathedral_dome.jpg",
  },
  amsterdam: {
    lat: 52.3745, lon: 4.8984, kieli: 'nl', nimiavaruus: 'Bestand',
    reverse: { name: 'Oude Kerk', osm_type: 'way', osm_id: 3,
      address: { road: 'Oudekerksplein', house_number: '23', postcode: '1012 GX', city: 'Amsterdam', country: 'Alankomaat', country_code: 'nl' } },
    geo: [{ title: 'Oude Kerk (Amsterdam)', dist: 5.5 }],
    pageimage: 'Oude_Kerk_toren.jpg',
  },
};

/** Commonsin imageinfo-tietue (iiprop=url|extmetadata|size|mime). */
const tieto = (nimi, { lisenssi = 'CC BY-SA 4.0', tekija = '<a href="//commons.wikimedia.org/wiki/User:Kuvaaja">Kuvaaja&nbsp;Esimerkki</a>',
  leveys = 4000, korkeus = 3000, mime = 'image/jpeg' } = {}) => ({
  thumburl: `https://upload.wikimedia.org/thumb/${encodeURIComponent(nimi)}/800px.jpg`,
  descriptionurl: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(nimi)}`,
  width: leveys, height: korkeus, mime,
  extmetadata: { LicenseShortName: { value: lisenssi }, Artist: { value: tekija } },
});

/** Valeverkko: { kutsut, otsakkeet, fetchi }. commons: nimi → imageinfo-tietue (puuttuva = tiedosto ei Commonsissa). */
function verkko(k, { geo = k.geo, pageimage = k.pageimage, kuvat = [], commons = {}, commonsTila = 200 } = {}) {
  const kutsut = [], otsakkeet = [];
  const fetchi = async (u, init) => {
    const s = String(u);
    kutsut.push(s);
    otsakkeet.push(init?.headers ?? {});
    if (s.includes('/reverse?')) return new Response(JSON.stringify(k.reverse));
    if (s.includes('list=geosearch')) return new Response(JSON.stringify({ query: { geosearch: geo ?? [] } }));
    if (s.includes('prop=pageimages')) {
      return new Response(JSON.stringify({ query: { pages: { 7: { title: k.geo[0].title, ...(pageimage ? { pageimage } : {}) } } } }));
    }
    if (s.includes('prop=images')) {
      return new Response(JSON.stringify({ query: { pages: { 7: { title: k.geo[0].title, images: kuvat.map((n) => ({ ns: 6, title: `${k.nimiavaruus}:${n}` })) } } } }));
    }
    if (s.startsWith('https://commons.wikimedia.org/') && s.includes('prop=imageinfo')) {
      if (commonsTila !== 200) return new Response('virhe', { status: commonsTila });
      const otsikot = decodeURIComponent(/titles=([^&]*)/.exec(s)[1]).split('|');
      // Commons normalisoi alaviivat välilyönneiksi (normalized-taulu).
      const normalized = [], pages = {};
      otsikot.forEach((o, i) => {
        const to = o.replace(/_/g, ' ');
        if (to !== o) normalized.push({ from: o, to });
        const nimi = o.replace(/^File:/, '');
        pages[commons[nimi] ? 100 + i : -1 - i] = commons[nimi] ? { ns: 6, title: to, imageinfo: [commons[nimi]] } : { ns: 6, title: to, missing: '' };
      });
      return new Response(JSON.stringify({ query: { normalized, pages } }));
    }
    return new Response(JSON.stringify({ query: { pages: {} }, search: [], entities: {} }));
  };
  return { kutsut, otsakkeet, fetchi, haku: fetchi };
}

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

async function verkossa(v, f) {
  const vanha = globalThis.fetch;
  globalThis.fetch = v.fetchi;
  try { return await f(); } finally { globalThis.fetch = vanha; }
}

function pyynto(env, runko) {
  return worker.fetch(new Request('https://pollo.example/', {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: 'https://matkakirja.app', 'cf-connecting-ip': '10.5.12.5', 'x-pollo-kehittaja': 'k' },
    body: JSON.stringify(runko),
  }), env, {});
}

const KIRKKO = (k) => ({ nimi: 'Kirkko', luokka: 'elava-kohde', lat: k.lat, lon: k.lon });
const reverse = (k) => async () => k.reverse;

/** Artikkelin kuvalista: 4 nimisuodatettavaa, pieni kuva, NC-kuva ja 24 vapaata valokuvaa (yhteensä 30). */
function monta(k) {
  const vapaat = Array.from({ length: 24 }, (_, i) => `${k.kieli}_kuva_${String(i).padStart(2, '0')}.jpg`);
  const kuvat = ['Wappen.svg', 'Museum_logo.jpg', 'Flag_of_somewhere.png', 'Icon_church.png', 'Pieni_merkki.jpg', 'Rajattu_NC.jpg', ...vapaat];
  const commons = {
    'Pieni_merkki.jpg': tieto('Pieni_merkki.jpg', { leveys: 120, korkeus: 90 }),
    'Rajattu_NC.jpg': tieto('Rajattu_NC.jpg', { lisenssi: 'CC BY-NC-SA 2.0' }),
    'Museum_logo.jpg': tieto('Museum_logo.jpg'),
    'Flag_of_somewhere.png': tieto('Flag_of_somewhere.png', { mime: 'image/png' }),
    'Icon_church.png': tieto('Icon_church.png', { mime: 'image/png' }),
  };
  for (const n of vapaat) commons[n] = tieto(n, { lisenssi: n.endsWith('01.jpg') ? 'Public domain' : 'CC BY 3.0' });
  return { kuvat, commons, vapaat };
}

/** R2:n galleria-avaimet (reuna.js tallentaa avaimen URI-koodattuna: tila/<avain>.json). */
const galleriaAvaimet = (r2) => [...r2.keys()].map(decodeURIComponent).filter((a) => a.includes(':kuvat:'));

// ---------------------------------------------------------------- M1

test('M1: paikkanoston kuva = artikkelin pageimage Commonsista vapaalla lisenssillä (url, tekijä ilman HTML:ää, lisenssi, lähde)', async () => {
  const k = KAUPUNGIT.pariisi;
  const v = verkko(k, { commons: { [k.pageimage]: tieto(k.pageimage) } });
  const kortti = await pisteFaktat(v.haku, reverse(k), KIRKKO(k));
  assert.deepEqual(kortti.kuva, {
    url: `https://upload.wikimedia.org/thumb/${encodeURIComponent(k.pageimage)}/800px.jpg`,
    tekija: 'Kuvaaja Esimerkki',
    lisenssi: 'CC BY-SA 4.0',
    lahde: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(k.pageimage)}`,
    kuvaus: null,
  });
  assert.equal(kortti.hetkellinen, undefined, 'onnistunut kuvahaku ei tee kortista hetkellistä');
  const pi = v.kutsut.filter((u) => u.includes('prop=pageimages'));
  assert.equal(pi.length, 1, 'yksi pageimage-haku');
  assert.ok(pi[0].startsWith('https://fr.wikipedia.org/') && pi[0].includes(`titles=${encodeURIComponent(k.geo[0].title)}`), 'sama artikkeli kuin tekstin lähde');
  assert.match(pi[0], /pilicense=free/);
  const c = v.kutsut.filter((u) => u.startsWith('https://commons.wikimedia.org/'));
  assert.equal(c.length, 1, 'yksi Commons-kutsu');
  assert.match(c[0], /iiurlwidth=800/);
  for (const o of v.otsakkeet.slice(-2)) assert.match(o['user-agent'] ?? '', /Matkakirja/, 'kuvaava User-Agent');
  // Public domain → PD (sama muoto kuin P18-kuvalla).
  const v2 = verkko(k, { commons: { [k.pageimage]: tieto(k.pageimage, { lisenssi: 'Public domain', tekija: 'Tuntematon' }) } });
  assert.equal((await pisteFaktat(v2.haku, reverse(k), KIRKKO(k))).kuva.lisenssi, 'PD');
});

test('K1 (TARKASTUS-48e2d8826): julkaisuikkunan v5-pistekortti kuva: null R2:ssa → uusi pyyntö hakee kuvan uudella avaimella', async () => {
  const k = KAUPUNGIT.pariisi;
  const v = verkko(k, { commons: { [k.pageimage]: tieto(k.pageimage) } });
  const uusi = korttiAvain({ ...KIRKKO(k), luokka: 'elavakohde' });   // worker siistii luokan (elava-kohde → elavakohde)
  const vanha = uusi.replace(`:piste:${PISTE_VERSIO}:`, ':piste:');
  assert.notEqual(uusi, vanha, 'pistekortilla oma versio avaimessa');
  // 596498850:n tallentama kortti: sama sisältö, kuva null, vanhalla avaimella (reuna.js pysyvaAvain).
  const y0 = ymparisto();
  await verkossa(v, () => pyynto(y0.env, { tehtava: 'tietokortti', ...KIRKKO(k) }));
  const r2Avain = (a) => `tila/${encodeURIComponent(a)}.json`;
  assert.ok(y0.r2.has(r2Avain(uusi)), 'kortti R2:ssa uudella avaimella');
  const tallessa = JSON.parse(y0.r2.get(r2Avain(uusi)));   // { a: kortti-JSON, v: vanhenemishetki }
  const y = ymparisto();
  y.r2.set(r2Avain(vanha), JSON.stringify({ ...tallessa, a: JSON.stringify({ ...JSON.parse(tallessa.a), kuva: null }) }));
  const ennen = v.kutsut.length;
  const d = await verkossa(v, async () => (await pyynto(y.env, { tehtava: 'tietokortti', ...KIRKKO(k) })).json());
  assert.equal(v.kutsut.slice(ennen).filter((u) => u.includes('prop=pageimages')).length, 1, 'kuva haetaan uudelleen');
  assert.equal(d.kuva?.url, `https://upload.wikimedia.org/thumb/${encodeURIComponent(k.pageimage)}/800px.jpg`);
  assert.ok(y.r2.has(r2Avain(uusi)), 'kuvallinen kortti tallessa uudella avaimella');
});

test('M1: ei artikkelia, ei pageimagea tai tiedosto ei Commonsissa → kuva null (kortti ennallaan, ei tyhjää kehystä)', async () => {
  const k = KAUPUNGIT.lontoo;
  // Ei artikkelia: ei pageimage-hakua lainkaan, kortti on osoite.
  const v1 = verkko(k, { geo: [] });
  const k1 = await pisteFaktat(v1.haku, reverse(k), KIRKKO(k));
  assert.equal(k1.kuva, null);
  assert.deepEqual(k1.rivit, ["Osoite: St Paul's Churchyard, EC4M 8AD Lontoo"]);
  assert.equal(v1.kutsut.filter((u) => u.includes('prop=pageimages') || u.includes('commons.wikimedia.org')).length, 0);
  // Artikkeli ilman pageimagea: ei Commons-kutsua.
  const v2 = verkko(k, { pageimage: null });
  const k2 = await pisteFaktat(v2.haku, reverse(k), KIRKKO(k));
  assert.equal(k2.kuva, null);
  assert.equal(k2.hetkellinen, undefined);
  assert.equal(v2.kutsut.filter((u) => u.includes('commons.wikimedia.org')).length, 0);
  // Pageimage on paikallinen tiedosto (ei Commonsissa) → missing → null.
  const v3 = verkko(k, { commons: {} });
  assert.equal((await pisteFaktat(v3.haku, reverse(k), KIRKKO(k))).kuva, null);
  // Svg tai logo pageimagena → null ilman Commons-kutsua.
  for (const p of ['Cathedral_plan.svg', 'Cathedral_logo.png']) {
    const v4 = verkko(k, { pageimage: p, commons: { [p]: tieto(p) } });
    assert.equal((await pisteFaktat(v4.haku, reverse(k), KIRKKO(k))).kuva, null, p);
    assert.equal(v4.kutsut.filter((u) => u.includes('commons.wikimedia.org')).length, 0, p);
  }
});

test('M1: lisenssi NC, ND tai ei vapaa → kuva null; sama suodatin P18-kuvalle (lisenssiVapaa)', async () => {
  const k = KAUPUNGIT.amsterdam;
  for (const lisenssi of ['CC BY-NC-SA 2.0', 'CC BY-ND 4.0', 'CC BY-NC 3.0', 'Fair use', 'All rights reserved', '']) {
    const v = verkko(k, { commons: { [k.pageimage]: tieto(k.pageimage, { lisenssi }) } });
    const kortti = await pisteFaktat(v.haku, reverse(k), KIRKKO(k));
    assert.equal(kortti.kuva, null, lisenssi);
    assert.ok(kortti.rivit.length > 0, 'kortti muuten ennallaan');
  }
  for (const l of ['PD', 'Public domain', 'CC0', 'CC BY 2.0', 'CC BY-SA 4.0']) assert.equal(lisenssiVapaa(l), true, l);
  for (const l of ['CC BY-NC 2.0', 'CC BY-ND 2.0', 'GFDL', null]) assert.equal(lisenssiVapaa(l), false, String(l));
  const tietokortti = readFileSync(new URL('../tools/pollo/tietokortti.js', import.meta.url), 'utf8');
  const p18 = tietokortti.slice(tietokortti.indexOf('async function commonsKuva('), tietokortti.indexOf('export function lisenssiVapaa'));
  assert.match(p18, /lisenssiVapaa\(lisenssi\)/, 'P18-kuva käyttää samaa suodatinta');
  // Kuvan haku kaatui → kuva null ja kortti hetkellinen (ei pysyvää kirjausta, TARKASTUS-d0ecd8c53 K1).
  const kaatuu = verkko(k);
  const haku = async (u, o) => (String(u).includes('prop=pageimages') ? new Response('x', { status: 503 }) : kaatuu.fetchi(u, o));
  const kh = await pisteFaktat(haku, reverse(k), KIRKKO(k));
  assert.equal(kh.kuva, null);
  assert.equal(kh.hetkellinen, true);
});

// ---------------------------------------------------------------- M2

test('M2: monta kuvaa → ≤ 20 tiedostoa yhdellä Commons-kutsulla → ≤ 12 vapaata kuvaa kenttineen; tulos R2:een, toinen avaus valmiina', async () => {
  const k = KAUPUNGIT.pariisi;
  const { kuvat, commons, vapaat } = monta(k);
  const v = verkko(k, { kuvat, commons: { ...commons, [k.pageimage]: tieto(k.pageimage) } });
  const { env, r2 } = ymparisto();
  await verkossa(v, () => pyynto(env, { tehtava: 'tietokortti', ...KIRKKO(k) }));
  const ennen = v.kutsut.length;
  const r = await verkossa(v, () => pyynto(env, { tehtava: 'tietokortti-kuvat', ...KIRKKO(k) }));
  assert.equal(r.status, 200);
  const d = await r.json();
  const uudet = v.kutsut.slice(ennen);
  assert.equal(uudet.filter((u) => u.includes('list=geosearch') || u.includes('/reverse?')).length, 0, 'ei uutta geohakua: artikkeli kortista');
  const im = uudet.filter((u) => u.includes('prop=images'));
  assert.equal(im.length, 1);
  assert.ok(im[0].startsWith('https://fr.wikipedia.org/') && im[0].includes(`titles=${encodeURIComponent(k.geo[0].title)}`));
  const c = uudet.filter((u) => u.startsWith('https://commons.wikimedia.org/'));
  assert.equal(c.length, 1, 'yksi Commons-kutsu');
  const pyydetyt = decodeURIComponent(/titles=([^&]*)/.exec(c[0])[1]).split('|');
  assert.equal(pyydetyt.length, GALLERIA_TIEDOSTOJA, '≤ 20 tiedostoa');
  for (const p of pyydetyt) assert.doesNotMatch(p, /\.svg$|logo|flag|icon/i, p);
  assert.equal(d.kuvat.length, GALLERIA_ENINTAAN, '≤ 12 kuvaa');
  assert.equal(GALLERIA_ENINTAAN, 12);
  assert.equal(new Set(d.kuvat.map((x) => x.url)).size, d.kuvat.length, 'ei päällekkäisiä');
  for (const x of d.kuvat) {
    assert.deepEqual(Object.keys(x).sort(), ['kuvaus', 'lahde', 'lisenssi', 'tekija', 'url']);
    assert.ok(x.url && x.lahde && x.lisenssi, JSON.stringify(x));
    assert.ok(lisenssiVapaa(x.lisenssi), x.lisenssi);
    assert.equal(x.tekija, 'Kuvaaja Esimerkki', 'kuvaaja-HTML siivottu');
  }
  assert.ok(!d.kuvat.some((x) => /Pieni_merkki|Rajattu_NC/.test(x.url)), 'pieni ja NC pois');
  assert.equal(d.kuvat[0].url, tieto(vapaat[0]).thumburl, 'artikkelin järjestys säilyy');
  assert.equal(d.kuvat[1].lisenssi, 'PD');
  assert.equal(d.valmiina, false);
  assert.equal(galleriaAvaimet(r2).length, 1, 'tulos R2:een');
  // Toinen avaus: R2:sta ilman verkkoa.
  const n = v.kutsut.length;
  const d2 = await verkossa(v, async () => (await pyynto(env, { tehtava: 'tietokortti-kuvat', ...KIRKKO(k) })).json());
  assert.equal(d2.valmiina, true);
  assert.deepEqual(d2.kuvat, d.kuvat);
  assert.equal(v.kutsut.length, n, 'ei verkkokutsuja välimuistista');
});

test('M2: ei kuvia (vain svg ja logot tai ei kuvia lainkaan) → kuvat [] ilman Commons-kutsua', async () => {
  const k = KAUPUNGIT.lontoo;
  for (const kuvat of [[], ['Coat_of_arms.svg', 'Cathedral_logo.png', 'Flag_of_England.svg', 'Commons-logo.svg']]) {
    const v = verkko(k, { kuvat, pageimage: null });
    const { env } = ymparisto();
    await verkossa(v, () => pyynto(env, { tehtava: 'tietokortti', ...KIRKKO(k) }));
    const ennen = v.kutsut.length;
    const r = await verkossa(v, () => pyynto(env, { tehtava: 'tietokortti-kuvat', ...KIRKKO(k) }));
    assert.equal(r.status, 200);
    assert.deepEqual((await r.json()).kuvat, []);
    assert.equal(v.kutsut.slice(ennen).filter((u) => u.includes('commons.wikimedia.org')).length, 0, String(kuvat));
  }
  // Kortilla ei artikkelia → ei kuvahakua lainkaan.
  assert.equal(kortinArtikkeli({ wiki: {}, lahdeKieli: null }), null);
  const v = verkko(k, { geo: [] });
  const { env } = ymparisto();
  await verkossa(v, () => pyynto(env, { tehtava: 'tietokortti', ...KIRKKO(k) }));
  const ennen = v.kutsut.length;
  const d = await verkossa(v, async () => (await pyynto(env, { tehtava: 'tietokortti-kuvat', ...KIRKKO(k) })).json());
  assert.deepEqual(d.kuvat, []);
  assert.equal(v.kutsut.length, ennen, 'ei artikkelia → 0 kutsua');
});

test('M2: kaatunut haku → 502 ilman R2-kirjausta (TARKASTUS-d0ecd8c53 K1); seuraava avaus hakee uudelleen', async () => {
  const k = KAUPUNGIT.amsterdam;
  const { kuvat, commons } = monta(k);
  const { env, r2 } = ymparisto();
  const kaatuu = verkko(k, { kuvat, commons, commonsTila: 503 });
  await verkossa(kaatuu, () => pyynto(env, { tehtava: 'tietokortti', ...KIRKKO(k) }));
  const r = await verkossa(kaatuu, () => pyynto(env, { tehtava: 'tietokortti-kuvat', ...KIRKKO(k) }));
  assert.equal(r.status, 502);
  assert.equal((await r.json()).virhe, 'lahde');
  assert.equal(galleriaAvaimet(r2).length, 0, 'ei pysyvää kirjausta');
  // Wikipedian kuvalista kaatuu (verkkovirhe) → sama.
  const kaatuu2 = verkko(k, { kuvat, commons });
  const f2 = async (u, o) => { if (String(u).includes('prop=images')) throw new Error('verkko'); return kaatuu2.fetchi(u, o); };
  const r2v = await verkossa({ fetchi: f2 }, () => pyynto(env, { tehtava: 'tietokortti-kuvat', ...KIRKKO(k) }));
  assert.equal(r2v.status, 502);
  assert.equal(galleriaAvaimet(r2).length, 0);
  // Verkko palaa → kuvat haetaan (ei jäänyt tyhjää tulosta välimuistiin).
  const ok = verkko(k, { kuvat, commons });
  const d = await verkossa(ok, async () => (await pyynto(env, { tehtava: 'tietokortti-kuvat', ...KIRKKO(k) })).json());
  assert.equal(d.valmiina, false);
  assert.equal(d.kuvat.length, GALLERIA_ENINTAAN);
  assert.equal(galleriaAvaimet(r2).length, 1);
  // Suoraan funktiolle: virhe heittää (ei tyhjää listaa, jota kutsuja voisi tallentaa).
  const v = verkko(k, { kuvat, commons, commonsTila: 500 });
  await assert.rejects(artikkelinKuvat(v.haku, { kieli: 'nl', otsikko: k.geo[0].title }, async () => {}));
});

// ---------------------------------------------------------------- M3

test('M3: Pariisi (fr), Lontoo (en), Amsterdam (nl) samalla koodipolulla; kieli kortin lahdeKieli-kentästä', async () => {
  for (const [nimi, k] of Object.entries(KAUPUNGIT)) {
    const { kuvat, commons } = monta(k);
    const v = verkko(k, { kuvat, commons: { ...commons, [k.pageimage]: tieto(k.pageimage) } });
    const { env } = ymparisto();
    const kortti = await verkossa(v, async () => (await pyynto(env, { tehtava: 'tietokortti', ...KIRKKO(k) })).json());
    assert.equal(kortti.lahdeKieli, k.kieli, nimi);
    assert.equal(kortti.kuva?.lisenssi, 'CC BY-SA 4.0', `${nimi}: kortin kuva`);
    const ennen = v.kutsut.length;
    const d = await verkossa(v, async () => (await pyynto(env, { tehtava: 'tietokortti-kuvat', ...KIRKKO(k) })).json());
    const im = v.kutsut.slice(ennen).filter((u) => u.includes('prop=images'));
    assert.equal(im.length, 1, nimi);
    assert.ok(im[0].startsWith(`https://${k.kieli}.wikipedia.org/`), `${nimi}: ${im[0]}`);
    assert.equal(d.kuvat.length, GALLERIA_ENINTAAN, `${nimi}: nimiavaruus ${k.nimiavaruus}: pois`);
    assert.ok(d.kuvat.every((x) => x.url.includes(encodeURIComponent(`${k.kieli}_kuva_`))), nimi);
  }
  // lahdeKieli valitsee artikkelin, kun kortilla on monta kieltä; ilman sitä ensimmäinen kieli, jolla on otsikko.
  assert.deepEqual(kortinArtikkeli({ wiki: { fi: 'Pyhän Paavalin katedraali', en: "St Paul's Cathedral" }, lahdeKieli: 'en' }),
    { kieli: 'en', otsikko: "St Paul's Cathedral" });
  assert.deepEqual(kortinArtikkeli({ wiki: { fi: null, en: 'Oude Kerk' } }), { kieli: 'en', otsikko: 'Oude Kerk' });
  assert.equal(kortinArtikkeli({ wiki: { 'x.evil/': 'A' }, lahdeKieli: 'x.evil/' }), null, 'kieli vain kielikoodina (osoitteen osa)');
});

test('M3: uusissa funktioissa ei kaupungin nimiä eikä kiinteää kieltä (\'fr\'); silmukoilla katot', () => {
  const lahde = readFileSync(new URL('../tools/pollo/tietokortti.js', import.meta.url), 'utf8');
  const alku = lahde.indexOf('export function lisenssiVapaa'), loppu = lahde.indexOf('/* PAIKKANOSTON KUVA JA GALLERIA loppuu */');
  assert.ok(alku > 0 && loppu > alku, 'uusi haara löytyy');
  const piste = lahde.slice(lahde.indexOf('export async function pisteFaktat'), lahde.indexOf('\n}\n', lahde.indexOf('export async function pisteFaktat')));
  const workerLahde = readFileSync(new URL('../tools/pollo/worker.js', import.meta.url), 'utf8');
  const wAlku = workerLahde.indexOf('async function hoidaTietokorttiKuvat(');
  assert.ok(wAlku > 0);
  const wHaara = workerLahde.slice(wAlku, workerLahde.indexOf('\n}\n', wAlku));
  const haara = lahde.slice(alku, loppu);
  const rivit = `${haara}\n${piste}\n${wHaara}`.split('\n');
  assert.ok(rivit.length > 80, `luettu ${rivit.length} riviä`);
  for (const r of rivit) {
    assert.doesNotMatch(r, /'fr'|"fr"|`fr`|fr\.wikipedia/, r);
    assert.doesNotMatch(r, /pariisi|paris|lontoo|london|amsterdam|ateena|athens|rooma|rome\b|berliini|berlin|helsinki|madrid|wien|praha/i, r);
    assert.doesNotMatch(r, /kieli\s*[=!]==?\s*'[a-z]{2}'/, r);
  }
  // Silmukat päättyvät: kuvalista leikataan, tiedostoja ≤ 20 ja kuvia ≤ 12.
  assert.match(haara, /\.slice\(0, 50\)/);
  assert.match(haara, /tiedostot\.length >= GALLERIA_TIEDOSTOJA\) break/);
  assert.match(haara, /kuvat\.length >= GALLERIA_ENINTAAN\) break/);
  assert.equal(GALLERIA_TIEDOSTOJA, 20);
  // Kuvaaja-HTML siivotaan.
  const k = vapaaKuva(tieto('A.jpg', { tekija: '<span class="x"><a href="/u">Anna&nbsp;M&#228;ki</a></span> (<a href="/w">website</a>)' }));
  assert.equal(k.tekija, 'Anna Mäki');
  assert.equal(vapaaKuva(tieto('A.svg', { mime: 'image/svg+xml' })), null, 'svg pois');
});

// --- Nippu 13 M8 (OMISTAJAN PÄÄTÖS 5.12.2026 klo 12.53): kuvan oma kuvaus suomeksi kuvatekstiksi -----------------------------------

test('nippu 13 M8: Commonsin suomenkielinen kuvaus kuvatekstiksi, muuten null; monikieliset kentät luetaan', async () => {
  const monikielinen = (fi, en = 'The Panthéon from the east') => ({ value: { ...(fi != null ? { fi } : {}), en, _type: 'lang' } });
  const t = (kuvaus) => ({ ...tieto('Pantheon.jpg'), extmetadata: {
    LicenseShortName: { value: { en: 'CC BY-SA 4.0', _type: 'lang' } }, Artist: { value: 'Anna Mäki' }, ImageDescription: kuvaus } });
  // Suomenkielinen kuvaus siistittynä (HTML ja entiteetit pois).
  const k = vapaaKuva(t(monikielinen('<p>Panthéon&nbsp;idästä &amp; <a href="x">Soufflot’n</a> kupoli</p>')));
  assert.equal(k.kuvaus, 'Panthéon idästä & Soufflot’n kupoli');
  assert.equal(k.lisenssi, 'CC BY-SA 4.0', 'monikielinen lisenssi luetaan (metaArvo)');
  assert.equal(k.tekija, 'Anna Mäki');
  // Ei suomeksi (vain englanti tai yksikielinen merkkijono) → null: peli näyttää paikan nimen.
  assert.equal(vapaaKuva(t(monikielinen(null))).kuvaus, null);
  assert.equal(vapaaKuva(t({ value: 'Only English' })).kuvaus, null);
  assert.equal(vapaaKuva(t(undefined)).kuvaus, null);
  assert.equal(kuvaKuvaus({ ImageDescription: monikielinen('   ') }), null, 'tyhjä');
  // Numeeriset entiteetit (desimaali ja heksa) puretaan kuten kuvaajalle (TARKASTUS-60169b8d1 V2).
  assert.equal(kuvaKuvaus({ ImageDescription: monikielinen('Tuomiokirkko kes&#228;ll&#xE4; &#39;12') }), "Tuomiokirkko kesällä '12");
  // Pitkä kuvaus katkaistaan sanan rajalta.
  const pitka = kuvaKuvaus({ ImageDescription: monikielinen('sana '.repeat(60)) });
  assert.ok(pitka.length <= KUVAUS_ENINTAAN + 1 && pitka.endsWith('…') && !pitka.includes('  '), pitka);
  assert.equal(metaArvo({ value: 'PD' }), 'PD');
  assert.equal(metaArvo(undefined), '');
  // Commons-kutsut pyytävät monikielisen metadatan (kortin kuva ja galleria), ja vanhat välimuistit luetaan uudella avaimella.
  const lahde = readFileSync(new URL('../tools/pollo/tietokortti.js', import.meta.url), 'utf8');
  assert.match(lahde, /const KUVAUS_KIELI = '&iiextmetadatalanguage=fi&iiextmetadatamultilang=1';/);
  assert.equal((lahde.match(/iiurlwidth=800\$\{KUVAUS_KIELI\}/g) ?? []).length, 2, 'P18-kuva ja commonsOsoite');
  assert.equal(GALLERIA_VERSIO, 'g2');
  assert.equal(FAKTA_VERSIO, 'f2');
  assert.equal(PISTE_VERSIO, 'k3');
});
