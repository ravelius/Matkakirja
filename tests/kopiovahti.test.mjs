/*
 * KOPIOVAHTI (KS 30.11.2026; S-34, P-261130-17): uutta karttaversiota ei tehdä kopioimalla koko karttaa.
 *
 *   1. Vahti: ämpärin sisäinen sarjakopio ja yli 50 000 tiedoston cp --recursive ämpäriin pysähtyvät ilman lupaa (rc 1),
 *      päätöslokin luvalla kulkevat; kuiva-ajo, yksittäinen tiedosto, lataus levylle ja sync levyltä kulkevat aina.
 *   2. Kuori: tools/kopiovahti.sh:n aws() ei aja aws:ia, kun vahti estää (kokeillaan väärennetyllä aws:lla PATHissa).
 *   3. LUETTELO: jokainen repon aws s3 sync / cp|mv --recursive kulkee vahdin kautta: työnkulussa BASH_ENV, kuoriskriptissä
 *      . kopiovahti.sh, .mjs-työkalussa vaadiKopioLupa. Uusi vientiskripti ilman vahtia kaatuu tähän testiin.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { tarkistaAws, jasennaAws, vaadiKopioLupa, RAJA, ESTETTY_RC } from '../tools/kopiovahti.mjs';

const JUURI = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MJS = path.join(JUURI, 'tools', 'kopiovahti.mjs');
const SH = path.join(JUURI, 'tools', 'kopiovahti.sh');
const LUPA = 'P-261130-17';   // päätöslokissa oleva tunnus (S-34)

test('jäsennys: lähde ja kohde valitsimien ohi', () => {
  const j = jasennaAws(['aws', 's3', 'cp', '--recursive', 's3://a/x/', 's3://a/y/', '--endpoint-url', 'https://e', '--exclude', '*',
    '--include', 'z[0-9]*', '--metadata-directive', 'COPY', '--no-progress']);
  assert.deepEqual([j.lahde, j.kohde, j.rekursiivinen, j.kuiva], ['s3://a/x/', 's3://a/y/', true, false]);
  assert.equal(jasennaAws(['s3', 'ls', 's3://a/']), null);
  assert.equal(jasennaAws(['s3api', 'head-object']), null);
  assert.equal(jasennaAws(['--region', 'auto', 's3', 'sync', 'a', 's3://b']).kohde, 's3://b');
});

test('ämpärin sisäinen sarjakopio pysähtyy ilman lupaa, kulkee päätöslokin luvalla', () => {
  for (const sanat of [
    ['s3', 'sync', 's3://m/julisteet/maasto/2026-11-14-lontoo/', 's3://m/julisteet/maasto/2026-11-17-awr/'],
    ['s3', 'cp', '--recursive', 's3://m/a/', 's3://m/b/', '--metadata-directive', 'COPY'],
    ['s3', 'mv', 's3://m/a/', 's3://m/b/', '--recursive'],
  ]) {
    const ei = tarkistaAws(sanat, { lupa: null });
    assert.equal(ei.ok, false, sanat.join(' '));
    assert.match(ei.syy, /sarjakopio/);
    assert.equal(tarkistaAws(sanat, { lupa: LUPA }).ok, true);
    assert.equal(tarkistaAws(sanat, { lupa: 'P-991231-999' }).ok, false, 'keksitty tunnus ei kelpaa');
    assert.equal(tarkistaAws(sanat, { lupa: 'kyllä' }).ok, false, 'muoto P-ppkkvv-n');
  }
});

test('kulkevat aina: kuiva-ajo, yksittäinen tiedosto, lataus levylle, pieni sync levyltä', () => {
  assert.equal(tarkistaAws(['s3', 'cp', '--recursive', '--dryrun', 's3://m/a/', 's3://m/b/'], { lupa: null }).ok, true);
  assert.equal(tarkistaAws(['s3', 'cp', 's3://m/a.json', 's3://m/b.json'], { lupa: null }).ok, true);
  assert.equal(tarkistaAws(['s3', 'sync', 's3://m/a/', 'paikallinen/'], { lupa: null }).ok, true);
  assert.equal(tarkistaAws(['s3', 'sync', '/ei/ole/kansio', 's3://m/b/'], { lupa: null }).ok, true);
});

test('yli 50 000 tiedoston cp --recursive levyltä ämpäriin pysähtyy; pieni kulkee', () => {
  const k = fs.mkdtempSync(path.join(os.tmpdir(), 'kopiovahti-'));
  try {
    for (let i = 0; i < 3; i++) fs.writeFileSync(path.join(k, `${i}.terrain`), 'x');
    assert.equal(tarkistaAws(['s3', 'cp', '--recursive', k, 's3://m/b/'], { lupa: null }).ok, true);
    assert.throws(() => vaadiKopioLupa({ lahde: k, kohde: 's3://m/b/', maara: RAJA + 1, lupa: null }), /KOPIOVAHTI ESTI/);
    assert.throws(() => vaadiKopioLupa('s3://m/a/', 's3://m/b/', 10, null), /sarjakopio/, 'paikkamuoto (lahde, kohde, maara)');
    assert.equal(vaadiKopioLupa({ lahde: k, kohde: 's3://m/b/', maara: RAJA + 1, lupa: LUPA }).ok, true);
    assert.equal(vaadiKopioLupa({ lahde: k, kohde: 's3://m/b/', maara: 4000, lupa: null }).ok, true);
  } finally { fs.rmSync(k, { recursive: true, force: true }); }
});

test('komentorivi: rc 1 estetty, rc 0 sallittu', () => {
  const env = { ...process.env }; delete env.KOPIOVAHTI_LUPA;
  const r = spawnSync(process.execPath, [MJS, 'aws', 's3', 'sync', 's3://m/a/', 's3://m/b/'], { env, encoding: 'utf8' });
  assert.equal(r.status, ESTETTY_RC);
  assert.match(r.stderr, /KOPIOVAHTI ESTI/);
  const ok = spawnSync(process.execPath, [MJS, 'aws', 's3', 'sync', 's3://m/a/', 's3://m/b/'], { env: { ...env, KOPIOVAHTI_LUPA: LUPA }, encoding: 'utf8' });
  assert.equal(ok.status, 0);
  const lippu = spawnSync(process.execPath, [MJS, 'aws', 's3', 'cp', '--recursive', 's3://m/a/', 's3://m/b/', '--omistajan-lupa', LUPA], { env, encoding: 'utf8' });
  assert.equal(lippu.status, 0, lippu.stderr);
  const keksitty = spawnSync(process.execPath, [MJS, 'aws', 's3', 'cp', '--recursive', 's3://m/a/', 's3://m/b/', '--omistajan-lupa', 'P-991231-999'], { env, encoding: 'utf8' });
  assert.equal(keksitty.status, 1, 'olematon P-tunnus rc 1');
  const k = fs.mkdtempSync(path.join(os.tmpdir(), 'kopiovahti-raja-'));
  try {
    // 50 001 tiedostoa levyltä ämpäriin ilman lupaa → rc 1 (laskenta lopettaa rajan ylityksen jälkeen)
    for (let i = 0; i <= RAJA; i++) fs.writeFileSync(path.join(k, `${i}`), '');
    const raja = spawnSync(process.execPath, [MJS, 'aws', 's3', 'cp', '--recursive', k, 's3://m/b/'], { env, encoding: 'utf8' });
    assert.equal(raja.status, 1);
    const rajaSync = spawnSync(process.execPath, [MJS, 'aws', 's3', 'sync', k, 's3://m/b/'], { env, encoding: 'utf8' });
    assert.equal(rajaSync.status, 1, 'sync levyltä yli 50 000 (KK:N PÄÄTÖS 13.23)');
    assert.match(raja.stderr, /yli 50000 tiedostoa/);
  } finally { fs.rmSync(k, { recursive: true, force: true }); }
});

test('kuori: aws() ei aja aws:ia, kun vahti estää (bash ja zsh)', () => {
  const k = fs.mkdtempSync(path.join(os.tmpdir(), 'kopiovahti-aws-'));
  try {
    const merkki = path.join(k, 'ajettu.txt');
    fs.writeFileSync(path.join(k, 'aws'), `#!/bin/sh\necho "$@" >> "${merkki}"\n`, { mode: 0o755 });
    const env = { ...process.env, PATH: `${k}:${process.env.PATH}` }; delete env.KOPIOVAHTI_LUPA; delete env.KOPIOVAHTI_MJS;
    for (const kuori of ['bash', 'zsh']) {
      if (spawnSync('which', [kuori]).status !== 0) continue;
      fs.rmSync(merkki, { force: true });
      const r = spawnSync(kuori, ['-c', `. "${SH}"; aws s3 sync s3://m/a/ s3://m/b/; echo rc=$?; aws s3 cp x.json s3://m/x.json; echo rc=$?`], { env, encoding: 'utf8' });
      assert.match(r.stdout, new RegExp(`rc=${ESTETTY_RC}\\nrc=0`), `${kuori}: ${r.stdout} ${r.stderr}`);
      assert.equal(fs.readFileSync(merkki, 'utf8').trim(), 's3 cp x.json s3://m/x.json', `${kuori}: vain sallittu kutsu ajettiin`);
    }
  } finally { fs.rmSync(k, { recursive: true, force: true }); }
});

/** Repon tiedostot, joissa on aws s3 sync tai cp|mv --recursive (jatkorivit yhdistettyinä; kommentit pois). */
function sarjakopioTiedostot() {
  const tiedostot = execFileSync('git', ['ls-files', '.github/workflows', 'tools'], { cwd: JUURI, encoding: 'utf8' })
    .split('\n').filter((f) => /\.(ya?ml|sh|zsh|mjs|js)$/.test(f) && !f.startsWith('tools/kopiovahti.'));
  const osumat = [];
  for (const f of tiedostot) {
    const teksti = fs.readFileSync(path.join(JUURI, f), 'utf8');
    const lauseet = teksti.replace(/\\\n/g, ' ').split('\n').filter((r) => !/^\s*(#|\/\/|\*)/.test(r));
    const sh = !/\.m?js$/.test(f) && lauseet.some((r) => /\baws\s+s3\s+sync\b/.test(r) || (/\baws\s+s3\s+(cp|mv)\b/.test(r) && /--recursive\b/.test(r)));
    const js = /\.m?js$/.test(f) && /['"]s3['"]\s*,\s*['"](sync|cp|mv)['"]/.test(teksti) && /['"](sync|--recursive)['"]/.test(teksti);
    if (sh || js) osumat.push(f);
  }
  return osumat;
}

test('LUETTELO: jokainen repon sarjakopio kulkee vahdin kautta', () => {
  const osumat = sarjakopioTiedostot();
  assert.ok(osumat.includes('tools/polta-paikallisesti.sh'), 'luettelo löytää tunnetun vientiskriptin');
  const puuttuu = osumat.filter((f) => {
    const t = fs.readFileSync(path.join(JUURI, f), 'utf8');
    if (/\.ya?ml$/.test(f)) return !/^\s*BASH_ENV:\s*\$\{\{\s*github\.workspace\s*\}\}\/tools\/kopiovahti\.sh\s*$/m.test(t);
    if (/\.(sh|zsh)$/.test(f)) return !/^\s*(\.|source)\s+["']?[^\n]*kopiovahti\.sh/m.test(t);
    return !/vaadiKopioLupa/.test(t);
  });
  assert.deepEqual(puuttuu, [], 'lisää vahti: työnkulkuun env BASH_ENV: ${{ github.workspace }}/tools/kopiovahti.sh, '
    + 'kuoriskriptiin . "$(dirname "$0")/kopiovahti.sh", .mjs:ään vaadiKopioLupa');
});
