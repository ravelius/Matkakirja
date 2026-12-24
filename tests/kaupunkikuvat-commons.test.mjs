// Kaupunkigallerian Commons-haut kulkevat haku-ovesta, ja oven kieltäydyttyä niitä ei enää yritetä (PT 24.12.2026). EI VERKKOA:
// python3 (= haku-ovi) on sijainen, joka kirjaa kutsunsa.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';

const MODUULI = new URL('../tools/kaupunkikuvat-commons.mjs', import.meta.url).href;
const OVI = `#!${process.execPath}
const fs = require('node:fs');
const [, ovi, osoite, ulos, ...liput] = process.argv.slice(2);
fs.appendFileSync(process.env.KOE_LOKI, JSON.stringify([ovi, osoite, ...liput]) + '\\n');
if (process.env.KOE_VIRHE) { console.log(process.env.KOE_VIRHE); process.exit(1); }
fs.writeFileSync(ulos, JSON.stringify(osoite.includes('categorymembers')
  ? { query: { categorymembers: [{ title: 'File:A.jpg' }] } }
  : { query: { pages: { 1: { title: 'File:A.jpg', imageinfo: [{ width: 2000, height: 1000, extmetadata: { LicenseShortName: { value: 'CC0' }, Artist: { value: '<b>T</b>' } } }] } } } }));
console.log('OK 1 tavua');`;

function aja(virhe = '') {
  const tmp = mkdtempSync(join(tmpdir(), 'kaupunkikuvat-'));
  try {
    const loki = join(tmp, 'loki.txt'); writeFileSync(join(tmp, 'python3'), OVI); chmodSync(join(tmp, 'python3'), 0o755);
    const koodi = `const m = await import(${JSON.stringify(MODUULI)}); const t = [m.commonsKategoria('Oulu'), m.tiedostotiedot(['File:A.jpg']), m.commonsKategoria('Turku')]; console.log(JSON.stringify(t));`;
    const r = spawnSync(process.execPath, ['--input-type=module', '-e', koodi], { encoding: 'utf8', env: { ...process.env, PATH: tmp + delimiter + process.env.PATH, KOE_LOKI: loki, KOE_VIRHE: virhe } });
    assert.equal(r.status, 0, r.stderr);
    const rivit = r.stdout.trim().split('\n');
    return { tulos: JSON.parse(rivit.pop()), sanottu: rivit.join('\n'), kutsut: existsSync(loki) ? readFileSync(loki, 'utf8').trim().split('\n').map((x) => JSON.parse(x)) : [] };
  } finally { rmSync(tmp, { recursive: true, force: true }); }
}

test('kategoria ja tiedot haetaan ovesta rajapintalipulla', () => {
  const { tulos, kutsut } = aja();
  assert.deepEqual(tulos[0], ['File:A.jpg']); assert.deepEqual([tulos[1][0].tiedosto, tulos[1][0].lisenssi, tulos[1][0].tekija], ['A.jpg', 'CC0', 'T']);
  assert.equal(kutsut.length, 3);
  for (const [ovi, osoite, ...liput] of kutsut) { assert.match(ovi, /hae-robots\.py$/); assert.match(osoite, /^https:\/\/commons\.wikimedia\.org\/w\/api\.php\?/); assert.deepEqual(liput, ['--wikimedia-rajapinta']); }
});

test('ovi kieltäytyy: yksi kutsu, syy sanotaan, loppu ohitetaan', () => {
  const { tulos, sanottu, kutsut } = aja('VIRHE yhteysosoite puuttuu; ei haeta (Wikimedia, x)');
  assert.equal(kutsut.length, 1); assert.deepEqual(tulos, [[], [], []]);
  assert.match(sanottu, /^Commons: VIRHE yhteysosoite puuttuu/); assert.match(sanottu, /loput haut ohitetaan/);
});
