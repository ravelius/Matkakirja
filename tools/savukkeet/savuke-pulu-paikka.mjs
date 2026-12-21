/*
 * Savuke: PULUN VASTAUS EI LIIKUTA KARTTAA (omistaja 21.12.2026, P-261221-29: "Ei kamera saa lentää pulun vastauksessa").
 *
 * Molemmilla laudoilla (?lauta=kartta ja ?lauta=pallo):
 *   1. "Missä Sparta on?", vaikka jäljitelty palvelin palauttaisi kentän paikka: näkymä pysyy paikallaan, 0 kamera-ajoa.
 *   2. "Missä Rooma on?" (pelin oma aineisto): sama.
 *   3. Vastaus näkyy tekstinä; ei merkkiä, ei Palaa-nappia, ei "Näytän kartalla" -riviä.
 * Lisäksi palvelin poikki, "Missä Lontoo on?": näkymä pysyy paikallaan.
 *
 * Verkkoon ei mene Pulun pyyntöjä. Pallo vaatii ämpärin; ilman sitä ajetaan vain tasokartta, ja savuke sanoo sen.
 * Aja:  NODE_USE_ENV_PROXY=1 node tools/savukkeet/savuke-pulu-paikka.mjs [kuvakansio]
 */
import http from 'node:http';
import { readFileSync, existsSync, mkdirSync } from 'node:fs';
import { extname, join } from 'node:path';

import { Game } from '../../js/game.js';
import { packById } from '../../js/pack.js';
import { avaaChromium } from '../selain.mjs';

const JUURI = new URL('../..', import.meta.url).pathname;
const KUVAKANSIO = process.argv[2] ?? null;
if (KUVAKANSIO && !existsSync(KUVAKANSIO)) mkdirSync(KUVAKANSIO, { recursive: true });

/** Sparta, en-Wikipedia "Sparta" (37,0736 N / 22,4297 E). */
const SPARTA = { lat: 37.0736, lon: 22.4297 };

const TYYPIT = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg',
  '.geojson': 'application/json',
};
const palvelin = http.createServer((req, res) => {
  const polku = join(JUURI, req.url.split('?')[0] === '/' ? 'pelaa.html' : req.url.split('?')[0]);
  if (!existsSync(polku)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': TYYPIT[extname(polku)] ?? 'application/octet-stream' });
  res.end(readFileSync(polku));
});
await new Promise((ok) => palvelin.listen(0, ok));
const osoite = `http://localhost:${palvelin.address().port}/`;

let lapi = 0;
let kaikki = 0;
const vaadi = (nimi, ehto, lisa = '') => {
  kaikki += 1;
  if (ehto) { lapi += 1; console.log(`OK    ${nimi}`); } else console.log(`FAIL  ${nimi} — ${lisa}`);
};
const tieto = (nimi, arvo) => console.log(`INFO  ${nimi}: ${arvo}`);

const AMPARI = 'https://media.matkakirja.app/';
const valimuisti = new Map();
async function ampariHaku(url) {
  if (valimuisti.has(url)) return valimuisti.get(url);
  const lupaus = fetch(url).then(async (v) => (v.ok
    ? { status: 200, body: Buffer.from(await v.arrayBuffer()), tyyppi: v.headers.get('content-type') }
    : { status: v.status, body: Buffer.alloc(0), tyyppi: 'text/plain' }))
    .catch(() => null);
  valimuisti.set(url, lupaus);
  return lupaus;
}
const kirjasto = await ampariHaku(`${AMPARI}vendor/globe.gl-2.46.2.min.js`);
const AMPARI_TOIMII = kirjasto?.status === 200;
if (!AMPARI_TOIMII) console.log('HUOM  ämpäri ei vastaa — pallo ei voi latautua; ajetaan vain tasokartan vartiot');

/* Tallenne: Fogg Ateenassa, aarre löydetty. */
const peli = new Game({
  players: [{ name: 'Fogg', color: '#c9a227', start: 'ateena' }],
  pack: packById('maailmankartta'),
  seed: 5,
});
peli.phase = 'action';
peli.tokens.delete('ateena');
const tallenne = JSON.stringify(peli.toJSON());

const selain = await avaaChromium();

/**
 * Uusi sivu. `paikka` = jäljitellyn workerin paikkakenttä, null =
 * palvelin on kokonaan poikki (verkkovirhe, kuten puhelimessa).
 */
async function avaaSivu({ lauta, paikka = null }) {
  const ctx = await selain.newContext({
    viewport: { width: 834, height: 1194 }, deviceScaleFactor: 2, serviceWorkers: 'block',
  });
  await ctx.addInitScript((data) => {
    try {
      localStorage.setItem('matkakirja-save-v1', data);
      localStorage.removeItem('matkakirja-lauta');
      localStorage.setItem('matkakirja-kehittaja', '1');
      localStorage.setItem('matkakirja-aikuinen', '1');   // ikäkysymys (js/ikaraja.js) pysäyttäisi ensimmäisen kysymyksen
    } catch { /* yksityinen tila */ }
  }, tallenne);
  const sivu = await ctx.newPage();
  const virheet = [];
  sivu.on('pageerror', (e) => virheet.push(String(e.message ?? e)));
  /*
   * PÖLLÖPALVELIN JÄLJITELLÄÄN PAIKALLISESTI: verkkoon ei mene yhtään
   * pyyntöä eikä generointikiintiötä kulu. Vastaus on tavallista
   * JSONia, jonka pöllön striimipolku lukee varapolkunaan (js/pollo.js
   * pyydaStriimi) — juuri se polku, jota vanha worker myös käyttää.
   */
  await sivu.route('**samireivinen.workers.dev/**', async (route) => {
    let runko = null;
    try { runko = JSON.parse(route.request().postData() ?? '{}'); } catch { runko = null; }
    if (runko?.tehtava !== 'vastaus' || !paikka) { await route.abort(); return; }
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        vastaus: 'Sparta oli Lakonian tasangolla Eurotas-joen varrella.',
        jatkot: [],
        paikka,
      }),
    });
  });
  await sivu.route(/wikimedia\.org/, (route) => route.abort());
  await sivu.route(/media\.matkakirja\.app|r2\.dev\//, async (route) => {
    const vastaus = await ampariHaku(route.request().url());
    if (!vastaus || vastaus.status !== 200) { route.abort(); return; }
    route.fulfill({
      status: 200,
      contentType: vastaus.tyyppi ?? 'application/octet-stream',
      body: vastaus.body,
      headers: { 'access-control-allow-origin': '*' },
    });
  });
  await sivu.goto(`${osoite}?lauta=${lauta}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await sivu.waitForFunction(() => window.matkakirja?.ui?.svg, null, { timeout: 60000 });
  if (lauta === 'pallo') {
    await sivu.waitForFunction(() => Boolean(window.matkakirja?.ui?.pallolauta), null, { timeout: 45000 })
      .catch(() => null);
  }
  await sivu.waitForTimeout(2500);
  return { ctx, sivu, virheet };
}

/** Näkymän keskipiste ja leveys laudan yksiköissä. */
const lueNakyma = (sivu) => sivu.evaluate(() => {
  // ui.nakyvaAlue on laudasta riippumaton.
  const alue = window.matkakirja.ui.nakyvaAlue?.();
  return alue ? { x: alue.x + alue.w / 2, y: alue.y + alue.h / 2, leveys: alue.w } : null;
});

/**
 * Näkymä paikalleen ennen mittausta.
 *
 * Saapumisen oma kamera-ajo on kesken vielä sekunteja latauksen
 * jälkeen, ja siitä luettu "lähtönäkymä" olisi ohikiitävä välivaihe —
 * jota Palaa ei voi palauttaa, koska se on zoomiportaikon ulkopuolella.
 * Odotetaan, että kaksi peräkkäistä lukemaa ovat samat.
 */
async function asetu(sivu, { kierroksia = 25, vali = 400 } = {}) {
  let edellinen = null;
  for (let i = 0; i < kierroksia; i += 1) {
    // eslint-disable-next-line no-await-in-loop
    const nyt = await lueNakyma(sivu);
    if (edellinen && nyt && Math.abs(nyt.x - edellinen.x) < 0.5
      && Math.abs(nyt.y - edellinen.y) < 0.5
      && Math.abs(nyt.leveys - edellinen.leveys) < 0.5) return nyt;
    edellinen = nyt;
    // eslint-disable-next-line no-await-in-loop
    await sivu.waitForTimeout(vali);
  }
  return edellinen;
}

/** Kysyy pululta; palauttaa kamera-ajojen määrän, vastauksen tekstin ja kartan jäänteet. */
async function kysy(sivu, kysymys) {
  await sivu.evaluate(() => document.querySelector('.pollo-nappi')?.click());
  await sivu.waitForTimeout(700);
  return sivu.evaluate(async (teksti) => {
    const kamera = window.matkakirja.ui.kamera?.();
    const alkuperainen = kamera?.ajaKamera;
    let ajoja = 0;
    if (kamera) kamera.ajaKamera = function laske(...a) { ajoja += 1; return alkuperainen.apply(this, a); };
    void window.matkakirjaPollo?.kysy(teksti);   // lupaus voi odottaa luentaa: ei jäädä odottamaan sitä
    await new Promise((ok) => { setTimeout(ok, 5000); });   // vastaus on paikallinen, entinen ajo kesti 1,5 s
    if (kamera) kamera.ajaKamera = alkuperainen;
    return {
      mitattu: typeof alkuperainen === 'function',
      ajoja,
      teksti: document.querySelector('.pollo-paneeli, .pollo')?.textContent ?? document.body.textContent,
      jaanteita: document.querySelectorAll('[class*="pulu-paikka"], .pulu-palaa').length,
    };
  }, kysymys);
}

/** Yksi kysymys: näkymä ennen ja jälkeen. */
async function koe(sivu, nimi, kysymys, odotettu) {
  const alku = await asetu(sivu);
  const t = await kysy(sivu, kysymys);
  const loppu = await asetu(sivu, { kierroksia: 12 });
  const paikallaan = alku && loppu && ['x', 'y', 'leveys'].every((k) => Math.abs(alku[k] - loppu[k]) / alku.leveys <= 0.001);
  vaadi(`${nimi}: näkymä ei liiku`, Boolean(paikallaan), `${JSON.stringify(alku)} → ${JSON.stringify(loppu)}`);
  vaadi(`${nimi}: 0 kamera-ajoa`, t.mitattu && t.ajoja === 0, `ajoja ${t.ajoja}, mitattu ${t.mitattu}`);
  vaadi(`${nimi}: ei merkkiä, Palaa-nappia eikä riviä`, t.jaanteita === 0 && !t.teksti.includes('Näytän kartalla'), `jäänteitä ${t.jaanteita}`);
  if (odotettu) vaadi(`${nimi}: vastaus näkyy tekstinä`, t.teksti.includes(odotettu), t.teksti.slice(-200));
}

async function ajaLauta(lauta) {
  console.log(`\n=== ${lauta.toUpperCase()} ===`);
  const { ctx, sivu, virheet } = await avaaSivu({
    lauta, paikka: { nimi: 'Sparta', lat: SPARTA.lat, lon: SPARTA.lon, tarkkuus: 'kaupunki' },
  });
  await koe(sivu, `${lauta}, Sparta`, 'Missä Sparta on?', 'Eurotas-joen');
  await koe(sivu, `${lauta}, Rooma`, 'Missä Rooma on?', 'Eurotas-joen');
  if (KUVAKANSIO) await sivu.screenshot({ path: join(KUVAKANSIO, `${lauta}.png`), timeout: 120000 });
  if (virheet.length) tieto(`${lauta} sivun virheet`, virheet.slice(0, 3).join(' | '));
  await ctx.close();
}

await ajaLauta('kartta');
if (AMPARI_TOIMII) await ajaLauta('pallo');
else console.log('SKIP  pallon vartiot (ämpäri ei vastaa)');
{
  const { ctx, sivu } = await avaaSivu({ lauta: 'kartta', paikka: null });
  await koe(sivu, 'palvelin poikki, Lontoo', 'Missä Lontoo on?', null);
  await ctx.close();
}

await selain.close();
palvelin.close();
console.log(`\n${lapi}/${kaikki} läpi.`);
process.exit(lapi === kaikki ? 0 : 1);
