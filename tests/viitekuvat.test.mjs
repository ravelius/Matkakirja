/*
 * VIITEKUVAPUTKEN SÄÄNNÖT KONEELLISESTI (omistajan tilaus 23.8.2026).
 *
 * Kaksi asiaa, joita ei saa vahingossa "optimoida" pois:
 *   1. Lisenssisuodatin on SALLITTUJEN lista. Tuntematon lisenssi
 *      hylätään — ei niin, että se pääsee läpi oletuksena.
 *   2. Generointiportti: alle kaksi viitekuvaa tai epävarma tunnistus
 *      tarkoittaa, ettei kuvaa generoida lainkaan.
 *
 *   3. Kaikki haut kulkevat haku-ovesta (tools/hae-robots.py), ja
 *      palvelimen tauko keskeyttää haun (PT 24.12.2026).
 *
 * Nämä testit eivät koske verkkoa: ne testaavat suodatinta, lukevat
 * ajurin portin ehdot lähdekoodista ja korvaavat python3:n sijaisella.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { chmodSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';
import {
  asetaSiirto, haeViitekuvat, lisenssiKelpaa, OviKiinni, VIITTEITA_ENINTAAN, VAHIMMAISLEVEYS,
} from '../tools/hae-viitekuvat.mjs';

test('lisenssisuodatin päästää läpi vain PD, CC0, CC BY ja CC BY-SA', () => {
  for (const hyva of [
    'cc-by-sa-4.0', 'CC BY-SA 4.0', 'cc-by-3.0', 'CC BY 2.5',
    'cc0', 'CC0', 'pd', 'PD-old-100', 'Public domain', 'pdm',
  ]) {
    assert.ok(lisenssiKelpaa(hyva), `pitäisi kelvata: ${hyva}`);
  }
});

test('lisenssisuodatin hylkää NC:n, ND:n ja tuntemattoman', () => {
  for (const paha of [
    'cc-by-nc-sa-4.0', 'CC BY-NC 3.0', 'cc-by-nd-4.0', 'CC BY-ND 2.0',
    'fair use', 'non-free', 'Copyrighted free use',
    '', null, undefined, 'jokin outo teksti', 'all rights reserved',
  ]) {
    assert.ok(!lisenssiKelpaa(paha), `ei saisi kelvata: ${String(paha)}`);
  }
});

test('viitteiden katto ja vähimmäiskoko pysyvät linjauksen mukaisina', () => {
  // Enintään neljä viitettä (rajapinta sallisi 16), vähintään 1000 px.
  assert.equal(VIITTEITA_ENINTAAN, 4);
  assert.equal(VAHIMMAISLEVEYS, 1000);
});

test('generointiportti on ajurissa: kaksi viitettä ja varma tunnistus', () => {
  const ajuri = readFileSync(new URL('../tools/hero-ajuri.mjs', import.meta.url), 'utf8');
  assert.match(ajuri, /VIITTEITA_VAHINTAAN\s*=\s*2/,
    'portin raja ei saa laskea kahdesta');
  assert.match(ajuri, /EI TARPEEKSI VIITEITA/,
    'ajurin on kirjattava, kun portti pysäyttää kohteen');
  assert.match(ajuri, /TUNNISTUS EPAVARMA/,
    'ajurin on kirjattava myös epävarma tunnistus');
  assert.match(ajuri, /varmuus === 'kategoria'/,
    'tarkka kohde vaatii oman Commons-kategorian');
});

test('worker lähettää viitteet edits-päätepisteeseen image[]-kentässä', () => {
  const worker = readFileSync(new URL('../tools/pollo/worker.js', import.meta.url), 'utf8');
  assert.match(worker, /v1\/images\/edits/);
  assert.match(worker, /append\('image\[\]'/);
  // Viitteetön polku ei saa kadota.
  assert.match(worker, /v1\/images\/generations/);
});

/*
 * Sijainen python3:lle: kirjaa oven saamat argumentit ja vastaa taulusta [osoitteen osa, { virhe } | { json } | { b64 }].
 * Suora fetch kaataa testin, joten oven ohi ei pääse mikään.
 */
async function ovella(vastaukset, koe) {
  const kansio = mkdtempSync(join(tmpdir(), 'viitekuvat-testi-'));
  const loki = join(kansio, 'kutsut.jsonl');
  writeFileSync(join(kansio, 'python3'), `#!${process.execPath}
const fs = require('node:fs'); const arg = process.argv.slice(2); const [, , url, ulos] = arg;
fs.appendFileSync(${JSON.stringify(loki)}, JSON.stringify(arg) + '\\n');
const v = (${JSON.stringify(vastaukset)}.find(([osa]) => url.includes(osa)) ?? [0, { virhe: 'VIRHE HTTP 404; ei kierretä' }])[1];
if (v.virhe) { console.log(v.virhe); process.exit(1); }
fs.writeFileSync(ulos, v.json ? JSON.stringify(v.json) : Buffer.from(v.b64, 'base64')); console.log('OK');
`);
  chmodSync(join(kansio, 'python3'), 0o755);
  const vanha = { PATH: process.env.PATH, fetch: globalThis.fetch, error: console.error };
  process.env.PATH = `${kansio}${delimiter}${vanha.PATH}`;
  globalThis.fetch = () => { throw new Error('suora fetch oven ohi'); };
  const virheet = []; console.error = (...r) => virheet.push(r.join(' '));
  try {
    await koe({ virheet, kutsut: () => (existsSync(loki) ? readFileSync(loki, 'utf8').trim().split('\n').map((r) => JSON.parse(r)) : []) });
  } finally {
    process.env.PATH = vanha.PATH; globalThis.fetch = vanha.fetch; console.error = vanha.error;
    rmSync(kansio, { recursive: true, force: true });
  }
}
const sivu = (n, tekija) => ({
  title: `File:Torni ${n}.jpg`,
  imageinfo: [{
    url: `https://upload.wikimedia.org/${n}.jpg`, thumburl: `https://upload.wikimedia.org/pikku-${n}`, descriptionurl: `https://commons.wikimedia.org/wiki/File:Torni_${n}.jpg`,
    width: 3000, height: 2000, mime: 'image/jpeg', extmetadata: { License: { value: 'cc-by-4.0' }, LicenseShortName: { value: 'CC BY 4.0' }, Artist: { value: tekija } },
  }],
});
const SIVUT = { json: { query: { pages: { 1: sivu('alfa', 'A'), 2: sivu('beeta', 'B') } } } };

test('viitehaku kulkee kokonaan haku-ovesta: rajapinta lipulla, kuvat ilman, tyyppi tiedoston alusta', async () => {
  await ovella([
    ['generator=categorymembers', SIVUT], ['list=categorymembers', { json: { query: { categorymembers: [] } } }],
    ['wikimedia.org/alfa.jpg', { b64: Buffer.from('\x89PNG....', 'latin1').toString('base64') }], ['wikimedia.org/beeta.jpg', { b64: Buffer.from('\xff\xd8\xff.', 'latin1').toString('base64') }],
  ], async ({ kutsut }) => {
    // Alkuperäinen (3000 px) pienennetään viitteen leveyteen; oikea pienennys: tests/pienenna-kuva.test.mjs (sharp).
    const leveydet = []; asetaSiirto({ pienenna: async (tavut, leveys) => { leveydet.push(leveys); return tavut; } });
    const t = await haeViitekuvat('Torni', '', { kategoria: 'Torni' }).finally(() => asetaSiirto(null));
    assert.deepEqual(leveydet, [1024, 1024]);
    assert.equal(t.varmuus, 'kategoria');
    assert.deepEqual(t.kuvat.map((k) => [k.nimi.replace(/^File:/, ''), k.mime]).sort(), [['Torni alfa.jpg', 'image/png'], ['Torni beeta.jpg', 'image/jpeg']]);
    assert.equal(kutsut().length, 4);
    for (const [i, ovi, url, , ...liput] of kutsut()) {
      assert.equal(i, '-I'); assert.match(ovi, /tools[/\\]hae-robots\.py$/);
      assert.deepEqual(liput, url.includes('/w/api.php?') ? ['--wikimedia-rajapinta'] : [], url);
    }
  });
});

test('Wikimedian tauko keskeyttää viitehaun: ei uusintaa, ei tulosta "ei kuvia"', async () => {
  for (const virhe of ['VIRHE HTTP 429; Retry-After 10; seis 24.12. klo 10.00.00 asti kaikilta sessioilta; ei kierretä',
    'KIELLETTY seis-aika 24.12. klo 10.00.00 asti: upload.wikimedia.org vastasi 429', 'VIRHE yhteysosoite puuttuu; ei haeta (Wikimedia, x)']) {
    for (const asetukset of [{ kategoria: 'Torni' }, { wiki: 'Torni' }, {}]) {
      await ovella([['', { virhe }]], async ({ kutsut }) => {
        await assert.rejects(haeViitekuvat('Torni', 'Tampere', asetukset), (e) => e instanceof OviKiinni && e.message === virhe);
        assert.equal(kutsut().length, 1);
      });
    }
  }
});

test('muu oven virhe ei keskeytä: syy tulostuu ja haku jatkuu varareitille', async () => {
  await ovella([['wikidata.org', { virhe: 'KIELLETTY robots.txt estää polun nimelle *: /w/api.php' }], ['generator=search', SIVUT]], async ({ virheet }) => {
    const t = await haeViitekuvat('Torni', '', { wiki: 'Torni', lataa: false });
    assert.equal(t.varmuus, 'tekstihaku'); assert.equal(t.maara, 2); assert.match(virheet[0], /KIELLETTY robots\.txt/);
  });
});

test('viitekuvatyökaluissa ei ole suoraa hakua oven ohi', () => {
  for (const f of ['hae-viitekuvat', 'referenssi', 'varmista-hero-viitteet']) {
    const koodi = readFileSync(new URL(`../tools/${f}.mjs`, import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    assert.doesNotMatch(koodi, /\bfetch\b|https?\.(get|request)\(|\bcurl\b/, f);
  }
});
