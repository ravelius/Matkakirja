// Peilauksen Wikimedia-haut (KK 24.12.2026): yksi kytkin WIKIMEDIA_AUKI, ja avattuna haut kulkevat haku-ovesta. EI VERKKOA: työkalu ajetaan
// pienessä koepuussa, ja curl, python3 (= haku-ovi) ja sleep ovat sijaisia, jotka kirjaavat kutsunsa. Kytkin asetetaan koepuun kopioon,
// joten testit pätevät kummassakin asennossa: kytkimen kääntäjä ei muuta testejä.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');
const LAHDE = readFileSync(join(REPO, 'tools/peilaa-media.mjs'), 'utf8');
const KYTKIN = /^const WIKIMEDIA_AUKI = (true|false);$/gm;
const AIKARAJA = /^const WIKIMEDIA_AIKA_MS = .*;$/gm;
const AANI = 'https://cdn.freesound.org/previews/511/511005_571436-lq.mp3';
let tmp;

// Haku-oven sijainen: python3 -I hae-robots.py <url> <ulos> [--wikimedia-rajapinta]
const OVI = `#!${process.execPath}
const fs = require('node:fs');
const [, ovi, osoite, ulos, ...liput] = process.argv.slice(2);
if (!ovi.endsWith('hae-robots.py')) process.exit(3);
fs.appendFileSync(process.env.KOE_LOKI, ['ovi', osoite, ...liput].join(' ') + '\\n');
const u = new URL(osoite);
if (process.env.KOE_YHTEYS === 'puuttuu') { console.log('VIRHE yhteysosoite puuttuu; ei haeta (Wikimedia, x)'); process.exit(1); }
if (process.env.KOE_TORJU && osoite.includes(process.env.KOE_TORJU)) {
  fs.writeFileSync(ulos + '.429.txt', 'Too many requests');
  console.log('VIRHE HTTP 429; Retry-After 10; seis 24.12. klo 12.00.00 asti kaikilta sessioilta; ei kierretä'); process.exit(1);
}
const nimet = (u.searchParams.get('titles') ?? '').split('|');
const tulos = { query: { pages: {} } };
if (u.hostname === 'upload.wikimedia.org') {
  fs.writeFileSync(ulos, Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47]), Buffer.alloc(200, 1)]));
} else if (u.hostname === 'commons.wikimedia.org') {
  tulos.query.normalized = nimet.filter((n) => n.includes('_')).map((n) => ({ from: n, to: n.replaceAll('_', ' ') }));
  tulos.query.redirects = [{ from: 'File:Vanha nimi.jpg', to: 'File:Uusi nimi.jpg' }];
  nimet.map((n) => n.replaceAll('_', ' ').replace('Vanha nimi', 'Uusi nimi')).forEach((n, i) => {
    tulos.query.pages[i] = n.includes('Puuttuva') ? { title: n, missing: '' } : { title: n, imageinfo: [{
      url: 'https://upload.wikimedia.org/taysi/' + encodeURIComponent(n), thumburl: 'https://thumb.wikimedia.org/' + encodeURIComponent(n),
      extmetadata: { LicenseShortName: { value: 'CC BY 4.0' }, Artist: { value: '<b>Tekijä</b>' } } }] };
  });
  fs.writeFileSync(ulos, JSON.stringify(tulos));
} else {
  tulos.query.pages[1] = { title: nimet[0], extract: 'Teksti ' + u.hostname };
  fs.writeFileSync(ulos, JSON.stringify(tulos));
}
console.log('OK');`;
const CURL = `#!${process.execPath}
const fs = require('node:fs');
const a = process.argv.slice(2);
fs.appendFileSync(process.env.KOE_LOKI, 'curl ' + a.find((x) => x.startsWith('http')) + '\\n');
const mp3 = Buffer.concat([Buffer.from('ID3'), Buffer.alloc(300)]);
if (a.includes('-o')) { fs.writeFileSync(a[a.indexOf('-o') + 1], mp3); console.log('200 ' + mp3.length + ' 0'); }
else console.log('HTTP/1.1 200 OK\\r\\ncontent-length: ' + mp3.length + '\\r\\n');`;

before(() => {
  tmp = mkdtempSync(join(tmpdir(), 'peilaus-tauko-'));
  mkdirSync(join(tmp, 'bin'));
  for (const [nimi, koodi] of [['python3', OVI], ['curl', CURL], ['sleep', '#!/bin/sh\nexit 0']]) {
    writeFileSync(join(tmp, 'bin', nimi), koodi); chmodSync(join(tmp, 'bin', nimi), 0o755);
  }
});
after(() => rmSync(tmp, { recursive: true, force: true }));

/** Työkalu koepuuhun: oikeat apumoduulit linkkeinä, omat pienet paketit ja kytkin haluttuun asentoon. */
function peilaa(nimi, { auki, aikaraja, vain, torju = '', yhteys = '', kuvat = ['Yksi_kuva.jpg'], manifesti = {} }) {
  const puu = join(tmp, nimi); const media = join(puu, 'media');
  for (const k of ['tools', 'js/packs', 'js/linssit', 'media']) mkdirSync(join(puu, k), { recursive: true });
  const linkki = (f) => symlinkSync(join(REPO, f), join(puu, f));
  ['tools/leikkaa-mp3.mjs', 'tools/hae-viitekuvat.mjs', 'js/media.js'].forEach(linkki);
  // Pienennyksen sijainen (oikea: tests/pienenna-kuva.test.mjs): testien kone ei asenna sharpia.
  writeFileSync(join(puu, 'tools/pienenna-kuva.mjs'), `import { appendFileSync } from 'node:fs';
export async function pienenna(alku, leveys) { appendFileSync(process.env.KOE_LOKI, 'pienenna ' + leveys + '\\n'); return Buffer.concat([alku, Buffer.alloc(1)]); }`);
  writeFileSync(join(puu, 'js/packs/valokuvat-flickr.js'), 'export const VALOKUVAT_FLICKR = new Map();');
  writeFileSync(join(puu, 'js/packs/historian-hetket.js'), 'export const HISTORIAN_HETKET = [];');
  for (const f of ['aani-ehdokkaat', 'ui', 'sisaltotaulut', 'fokusnosto', 'packs/africa-artikkelit', 'packs/europe-artikkelit']) writeFileSync(join(puu, `js/${f}.js`), '');
  writeFileSync(join(puu, 'js/packs/koe.js'), `export default [\n${kuvat.map((k) => `  { tiedosto: '${k}' },\n`).join('')}  { lippu: 'Flag of X.svg', aani: '${AANI}', wiki: 'Oulu' },\n];\n`);
  let koodi = LAHDE.replace(KYTKIN, `const WIKIMEDIA_AUKI = ${auki};`);
  if (aikaraja !== undefined) koodi = koodi.replace(AIKARAJA, `const WIKIMEDIA_AIKA_MS = ${aikaraja};`);
  writeFileSync(join(puu, 'tools/peilaa-media.mjs'), koodi);
  writeFileSync(join(media, 'manifesti.json'), JSON.stringify(manifesti));
  const loki = join(puu, 'loki.txt'); writeFileSync(loki, '');
  const env = { ...process.env, PATH: join(tmp, 'bin') + delimiter + process.env.PATH, KOE_LOKI: loki, KOE_TORJU: torju, KOE_YHTEYS: yhteys };
  delete env.GITHUB_ACTIONS;
  const r = spawnSync(process.execPath, [join(puu, 'tools/peilaa-media.mjs'), ...(vain ? ['--vain', vain] : [])], { env, encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  const kutsut = readFileSync(loki, 'utf8').trim().split('\n').filter(Boolean);
  // Kummassakin asennossa: curl hakee vain ääniä, Wikimedia kulkee ovesta.
  assert.deepEqual(kutsut.filter((k) => k.startsWith('curl') && !k.includes(AANI)), []);
  return {
    media, kutsut, ulos: r.stdout, ovi: kutsut.filter((k) => k.startsWith('ovi')).map((k) => k.slice(4)), curl: kutsut.filter((k) => k.startsWith('curl')),
    manifesti: JSON.parse(readFileSync(join(media, 'manifesti.json'), 'utf8')),
  };
}
const kuvatiedostot = (r) => (existsSync(join(r.media, 'kuvat')) ? readdirSync(join(r.media, 'kuvat')) : []);

test('kytkimiä on yksi ja aikaraja löytyy', () => {
  assert.equal(LAHDE.match(KYTKIN)?.length, 1);
  assert.equal(LAHDE.match(AIKARAJA)?.length, 1);
});

test('tauko: Wikimediaan ei lähde pyyntöä, äänet peilataan, ajo onnistuu eikä vanha tieto katoa', () => {
  const valmis = { tiedosto: 'kuvat/valmis.jpg', koko: 999, lisenssi: 'CC0', tekija: 'A' };
  const r = peilaa('tauko', {
    auki: false, kuvat: ['Yksi_kuva.jpg', 'Valmis.jpg'],
    manifesti: { kuvat: { 'Valmis.jpg': valmis, 'Yksi_kuva.jpg': { tiedosto: 'vanha-polku', lisenssi: 'PD', tekija: 'B' } }, tekstit: { Oulu: { tiedosto: 'lahteet/oulu.json', alkuperainen: 'x' } } },
  });
  assert.deepEqual(r.ovi, []);
  assert.ok(r.curl.length > 0); assert.ok(r.manifesti.aanet[AANI].koko > 0);
  assert.deepEqual(r.manifesti.kuvat['Valmis.jpg'], valmis);
  const { koko, tiedosto, lisenssi, tekija } = r.manifesti.kuvat['Yksi_kuva.jpg'];
  assert.deepEqual([koko, lisenssi, tekija], [undefined, 'PD', 'B']); assert.match(tiedosto, /^kuvat\//);   // polku säännöstä: media.test.mjs vahtii
  assert.equal(r.manifesti.tekstit.Oulu.alkuperainen, 'x');
  assert.deepEqual(readdirSync(join(r.media, 'lahteet')), []);   // tyhjä tekstitiedosto näyttäisi valmiilta
  assert.deepEqual(kuvatiedostot(r), []);
  assert.match(r.ulos, /Virheitä: 0/); assert.match(r.ulos, /Wikimedia-haut tauolla \(kytkin WIKIMEDIA_AUKI on false\): 3 odottaa/);
});

test('auki: kuvat, liput ja tekstit ovesta; siistitty ja siirretty nimi löytyvät, puuttuva on virhe', () => {
  const r = peilaa('auki', { auki: true, kuvat: ['Yksi_kuva.jpg', 'Vanha nimi.jpg', 'Puuttuva.jpg'] });
  for (const n of ['Yksi_kuva.jpg', 'Vanha nimi.jpg']) {
    const { tiedosto, alkuperainen, ...muut } = r.manifesti.kuvat[n];
    assert.deepEqual(muut, { lisenssi: 'CC BY 4.0', tekija: 'Tekijä', koko: 205 });
    assert.ok(existsSync(join(r.media, tiedosto))); assert.match(alkuperainen, /Special:FilePath/);
  }
  assert.equal(r.manifesti.liput['Flag of X.svg'].koko, 205); assert.equal(r.manifesti.kuvat['Puuttuva.jpg'].koko, undefined);
  assert.match(r.ulos, /Virheitä: 1\n.*Puuttuva\.jpg → ei löydy Commonsista/); assert.doesNotMatch(r.ulos, /tauolla/);
  const kuvat = r.ovi.filter((o) => o.includes('upload.wikimedia.org'));
  // Alkuperäiset haetaan ja pienennetään itse; valmiin pienennöksen palvelimelle ei mennä.
  assert.equal(kuvat.filter((o) => o.includes('/taysi/')).length, 3); assert.ok(!r.ovi.some((o) => /thumb|iiurlwidth/.test(o)));
  assert.deepEqual(r.kutsut.filter((x) => x.startsWith('pienenna')), ['pienenna 1280', 'pienenna 1280', 'pienenna 330']);
  for (const o of r.ovi) assert.equal(o.endsWith(' --wikimedia-rajapinta'), o.includes('/w/api.php?'), o);
  const teksti = JSON.parse(readFileSync(join(r.media, 'lahteet/oulu.json'), 'utf8'));
  assert.equal(teksti.fi.artikkeli, 'Teksti fi.wikipedia.org'); assert.equal(teksti.en.tiivistelma, 'Teksti en.wikipedia.org');
});

test('auki, palvelin torjuu kesken: loput odottavat, uutta pyyntöä ei tehdä, oven virhetiedosto ei päädy peiliin', () => {
  const r = peilaa('torjuu', { auki: true, kuvat: ['A.jpg', 'B.jpg', 'C.jpg'], torju: '/taysi/File%3AB.jpg' });
  assert.deepEqual(r.ovi.map((o) => o.replace(/\?.*/, '')), ['https://commons.wikimedia.org/w/api.php', 'https://upload.wikimedia.org/taysi/File%3AA.jpg', 'https://upload.wikimedia.org/taysi/File%3AB.jpg']);
  assert.deepEqual(kuvatiedostot(r), ['a.jpg']); assert.ok(r.manifesti.aanet[AANI].koko > 0);
  assert.match(r.ulos, /Virheitä: 0/); assert.match(r.ulos, /tauolla \(VIRHE HTTP 429;.*\): 4 odottaa/);
});

test('auki, yhteysosoite puuttuu (GitHubin kone): yksi kutsu ovelle, loput odottavat, ei virheitä', () => {
  const r = peilaa('yhteys', { auki: true, kuvat: ['A.jpg', 'B.jpg'], yhteys: 'puuttuu' });
  assert.equal(r.ovi.length, 1); assert.ok(r.manifesti.aanet[AANI].koko > 0);
  assert.match(r.ulos, /Virheitä: 0/); assert.match(r.ulos, /tauolla \(VIRHE yhteysosoite puuttuu;.*\): 4 odottaa/);
});

test('auki, aikaraja täynnä: loput odottavat seuraavaa ajoa', () => {
  const r = peilaa('aikaraja', { auki: true, aikaraja: 0, vain: 'kuvat' });
  assert.deepEqual(r.ovi, []); assert.match(r.ulos, /aikaraja täyttyi\): 1 odottaa/);
});

test('Wikimedia peilataan vain Macilla: GitHubin kone hakee äänet, Mac kuvat ja liput (KK 24.12.2026)', () => {
  const kulku = (n) => readFileSync(join(REPO, '.github/workflows', n), 'utf8').split('\n').filter((r) => !/^\s*#/.test(r)).join('\n');
  const lajit = (t) => [...t.matchAll(/peilaa-media\.mjs --ulos media --vain (\S+)/g)].map((m) => m[1]);
  const github = kulku('peilaa.yml'); const mac = kulku('peilaa-macilla.yml');
  assert.match(github, /runs-on: ubuntu-latest/); assert.deepEqual(lajit(github), ['aanet']); assert.match(github, /peili-ampari\.sh vie aanet$/m);
  assert.match(mac, /runs-on: \[self-hosted, macOS\]/); assert.deepEqual(lajit(mac), ['kuvat', 'liput']); assert.match(mac, /mac-ajovalmis\.sh --sharp$/m); assert.match(mac, /peili-ampari\.sh vie kuvat liput$/m);
  // julkinen repo: self-hosted-kone ei saa laueta pushista eikä PR:stä, ja kesken olevaa ajoa ei katkaista
  assert.doesNotMatch(mac, /^\s*(push|pull_request\w*):/m); assert.match(mac, /github\.actor == github\.repository_owner/); assert.match(mac, /cancel-in-progress: false/);
  assert.doesNotMatch(github + mac, /yhteysosoite|wikimedia-yhteys/i);   // osoite vain Macin tiedostosta, ovi lukee sen itse
});
