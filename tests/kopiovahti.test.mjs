/*
 * KOPIOVAHTI (KS 30.11.2026; S-34, P-261130-17): uutta karttaversiota ei tehdä kopioimalla koko karttaa.
 *
 *   1. Vahti: ämpärin sisäinen sarjakopio ja yli 50 000 tiedoston cp --recursive ämpäriin pysähtyvät ilman lupaa (rc 1),
 *      päätöslokin luvalla kulkevat; kuiva-ajo, yksittäinen tiedosto, lataus levylle ja sync levyltä kulkevat aina.
 *   2. Kuori: tools/kopiovahti.sh:n aws() ei aja aws:ia, kun vahti estää (kokeillaan väärennetyllä aws:lla PATHissa).
 *   3. LUETTELO: jokainen repon aws s3 sync / cp|mv --recursive kulkee vahdin kautta: työnkulussa BASH_ENV, kuoriskriptissä
 *      . kopiovahti.sh, .mjs-työkalussa vaadiKopioLupa. Uusi vientiskripti ilman vahtia kaatuu tähän testiin.
 *   4. OHITUKSET (Tarkastaja ks-71fbf14f8): valitsimet eivät piilota lähdettä tai kohdetta (s3://-sanat koko kutsusta,
 *      tuntematon valitsin estää), ympäristömuuttuja ei vaihda vahdin polkua, ja --omistajan-lupa kulkee kuoren kääreen läpi.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { tarkistaAws, jasennaAws, vaadiKopioLupa, laskeTiedostot, erotaLupa, RAJA, ESTETTY_RC } from '../tools/kopiovahti.mjs';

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
    ['s3', 'sync', 's3://m/julisteet/maasto/2026-01-01-perus/', 's3://m/julisteet/maasto/2026-01-02-uusi/'],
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

test('K1: valitsimet eivät piilota ämpärin sisäistä kopiota (s3://-sanat koko kutsusta)', () => {
  for (const sanat of [
    ['s3', 'sync', '--progress-multiline', 's3://m/a/', 's3://m/b/'],
    ['s3', 'cp', '--sse', '--recursive', 's3://m/a/', 's3://m/b/'],
    ['s3', 'cp', '--request-payer', 'requester', '--recursive', 's3://m/a/', 's3://m/b/'],
    ['s3', 'cp', '--request-payer', '--recursive', 's3://m/a/', 's3://m/b/'],
    ['s3', 'cp', '--sse', 'aws:kms', '--recursive', 's3://m/a/', 's3://m/b/'],
    ['s3', 'sync', '--grants', 'read=uri=http://acs.amazonaws.com/groups/global/AllUsers', 's3://m/a/', 's3://m/b/'],
    ['s3', 'sync', '--uusi-valitsin', 's3://m/a/', 's3://m/b/'],
    ['s3', 'sync', '--exclude', '--dryrun', 's3://m/a/', 's3://m/b/'],
    ['s3', 'sync', '--exclude=*.tmp', 's3://m/a/', 's3://m/b/', '--no-progress'],
    ['--region', 'auto', 's3', 'sync', 's3://m/a/', 's3://m/b/'],
    ['--tuntematon-yleinen', 's3', 'sync', 's3://m/a/', 's3://m/b/'],
    ['s3', 'mv', '--recursive', '--metadata', 'a=b', 's3://m/a/', 's3://m/b/'],
    ['s3', 'cp', '--recursive', '--endpoint-url', 'https://e', '--content-type', 'image/webp', 's3://m/a/', 'S3://m/b/'],
  ]) {
    const t = tarkistaAws(sanat, { lupa: null });
    assert.equal(t.ok, false, sanat.join(' '));
    assert.match(t.syy, /sarjakopio/, sanat.join(' '));
    assert.equal(tarkistaAws(sanat, { lupa: LUPA }).ok, true, `luvalla: ${sanat.join(' ')}`);
  }
  // Komentorivi (Tarkastajan kolme koetta): rc 1.
  const env = { ...process.env }; delete env.KOPIOVAHTI_LUPA;
  for (const sanat of [
    ['sync', '--progress-multiline', 's3://m/a/', 's3://m/b/'],
    ['cp', '--sse', '--recursive', 's3://m/a/', 's3://m/b/'],
    ['cp', '--request-payer', 'requester', '--recursive', 's3://m/a/', 's3://m/b/'],
  ]) {
    const r = spawnSync(process.execPath, [MJS, 'aws', 's3', ...sanat], { env, encoding: 'utf8' });
    assert.equal(r.status, ESTETTY_RC, `aws s3 ${sanat.join(' ')}: ${r.stderr}`);
  }
});

test('K1: epäselvä rekursiivinen kutsu estetään (fail closed); tunnetut valitsimet kulkevat', () => {
  const k = fs.mkdtempSync(path.join(os.tmpdir(), 'kopiovahti-epa-'));
  try {
    fs.writeFileSync(path.join(k, 'a.json'), '{}');
    for (const sanat of [
      ['s3', 'cp', '--recursive', '--uusi-valitsin', 's3://m/a/', 'paikallinen/'],
      ['s3', 'sync', k, '--uusi-valitsin', 's3://m/b/'],
      ['s3', 'sync', k, 's3://m/b/', 'ylimaarainen'],
      ['s3', 'cp', '--recursive', k],
      ['s3', 'sync', '-r', k, 's3://m/b/'],
    ]) {
      const t = tarkistaAws(sanat, { lupa: null });
      assert.equal(t.ok, false, sanat.join(' '));
      assert.match(t.syy, /epäselvä aws-kutsu/, sanat.join(' '));
    }
    // Repon todelliset muodot kulkevat (pieni vienti, lataus levylle, yksittäinen tiedosto).
    for (const sanat of [
      ['s3', 'sync', k, 's3://m/b/', '--endpoint-url', 'https://e', '--no-progress', '--only-show-errors', '--delete'],
      ['s3', 'cp', '--recursive', k, 's3://m/b/', '--content-type', 'image/webp', '--cache-control', 'public, max-age=31536000, immutable'],
      ['s3', 'sync', 's3://m/a/', k, '--endpoint-url', 'https://e', '--cli-connect-timeout', '30', '--exclude', '*', '--include', 'z1*'],
      ['s3', 'cp', '--uusi-valitsin', 'x.json', 's3://m/x.json'],
      ['s3', 'cp', '-', 's3://m/x.json'],
    ]) assert.equal(tarkistaAws(sanat, { lupa: null }).ok, true, sanat.join(' '));
    assert.equal(tarkistaAws(['s3', 'sync', '--dryrun', 's3://m/a/', 's3://m/b/'], { lupa: null }).ok, true, 'oikea kuiva-ajo kulkee');
  } finally { fs.rmSync(k, { recursive: true, force: true }); }
});

test('V8: määrä lasketaan --include/--exclude-suodattimin ja symlinkkien läpi', () => {
  const k = fs.mkdtempSync(path.join(os.tmpdir(), 'kopiovahti-suod-'));
  try {
    const a = path.join(k, 'lahde');
    fs.mkdirSync(path.join(a, 'iso'), { recursive: true });
    fs.mkdirSync(path.join(a, 'pieni'));
    for (let i = 0; i < 30; i++) fs.writeFileSync(path.join(a, 'iso', `${i}.jpg`), '');
    for (let i = 0; i < 3; i++) fs.writeFileSync(path.join(a, 'pieni', `${i}.json`), '');
    const ulkona = path.join(k, 'ulkona');
    fs.mkdirSync(ulkona);
    for (let i = 0; i < 5; i++) fs.writeFileSync(path.join(ulkona, `${i}.jpg`), '');
    fs.symlinkSync(ulkona, path.join(a, 'linkki'));
    assert.equal(laskeTiedostot(a), 38, 'symlinkattu kansio lasketaan sisältöineen');
    assert.equal(laskeTiedostot(a, 100, { seuraaLinkkeja: false }), 33);
    assert.equal(laskeTiedostot(a, 100, { suodattimet: [{ tyyppi: 'exclude', kuvio: 'iso/*' }] }), 8);
    assert.equal(laskeTiedostot(a, 100, { suodattimet: [{ tyyppi: 'exclude', kuvio: '*' }, { tyyppi: 'include', kuvio: '*.json' }] }), 3);
    assert.equal(laskeTiedostot(a, 100, { suodattimet: [{ tyyppi: 'exclude', kuvio: '*' }, { tyyppi: 'include', kuvio: 'pieni/[0-1].json' }] }), 2);
    const j = jasennaAws(['s3', 'sync', a, 's3://m/b/', '--exclude', '*', '--include=pieni/*']);
    assert.deepEqual(j.suodattimet, [{ tyyppi: 'exclude', kuvio: '*' }, { tyyppi: 'include', kuvio: 'pieni/*' }]);
  } finally { fs.rmSync(k, { recursive: true, force: true }); }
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

test('K2: ympäristömuuttuja ei ohita kuoren vahtia; --omistajan-lupa kulkee kääreen läpi eikä päädy aws:lle', () => {
  const k = fs.mkdtempSync(path.join(os.tmpdir(), 'kopiovahti-k2-'));
  try {
    const merkki = path.join(k, 'ajettu.txt');
    fs.writeFileSync(path.join(k, 'aws'), `#!/bin/sh\necho "$@" >> "${merkki}"\n`, { mode: 0o755 });
    // Väärennetty vahti, joka sallisi kaiken: ympäristön polku ei saa johtaa siihen.
    fs.writeFileSync(path.join(k, 'kopiovahti.mjs'), 'process.exit(0);\n');
    const perus = { ...process.env, PATH: `${k}:${process.env.PATH}` }; delete perus.KOPIOVAHTI_LUPA;
    const ohitukset = [
      { KOPIOVAHTI_MJS: '/dev/null' },
      { KOPIOVAHTI_MJS: path.join(k, 'kopiovahti.mjs') },
      { __kopiovahti_mjs: path.join(k, 'kopiovahti.mjs') },
      { BASH_SOURCE: path.join(k, 'kopiovahti.sh') },
      { 'BASH_FUNC_node%%': '() { return 0; }' },
    ];
    for (const kuori of ['bash', 'zsh']) {
      if (spawnSync('which', [kuori]).status !== 0) continue;
      for (const lisa of ohitukset) {
        fs.rmSync(merkki, { force: true });
        const r = spawnSync(kuori, ['-c', `. "${SH}"; aws s3 sync s3://m/a/ s3://m/b/; echo rc=$?`], { env: { ...perus, ...lisa }, encoding: 'utf8' });
        assert.match(r.stdout, new RegExp(`rc=${ESTETTY_RC}`), `${kuori} ${JSON.stringify(lisa)}: ${r.stdout} ${r.stderr}`);
        assert.equal(fs.existsSync(merkki), false, `${kuori} ${JSON.stringify(lisa)}: aws ajettiin`);
      }
      // Lupa sanoissa: vahti näkee sen, oikea aws ei (aws ei tunne valitsinta).
      fs.rmSync(merkki, { force: true });
      const r = spawnSync(kuori, ['-c', `set -eu; . "${SH}"; aws s3 sync s3://m/a/ s3://m/b/ --omistajan-lupa ${LUPA}; aws s3 cp --omistajan-lupa=${LUPA} --recursive s3://m/a/ s3://m/c/; echo rc=$?`],
        { env: perus, encoding: 'utf8' });
      assert.match(r.stdout, /rc=0/, `${kuori}: ${r.stderr}`);
      assert.equal(fs.readFileSync(merkki, 'utf8'), 's3 sync s3://m/a/ s3://m/b/\ns3 cp --recursive s3://m/a/ s3://m/c/\n', kuori);
      // Keksitty lupa ei kelpaa kääreen läpikään.
      fs.rmSync(merkki, { force: true });
      const v = spawnSync(kuori, ['-c', `. "${SH}"; aws s3 sync s3://m/a/ s3://m/b/ --omistajan-lupa P-991231-999; echo rc=$?`], { env: perus, encoding: 'utf8' });
      assert.match(v.stdout, new RegExp(`rc=${ESTETTY_RC}`));
      assert.equal(fs.existsSync(merkki), false);
    }
    // sh:lla polkua ei tunneta → estetään (fail closed), mutta muut aws-kutsut kulkevat.
    if (spawnSync('which', ['sh']).status === 0) {
      fs.rmSync(merkki, { force: true });
      const r = spawnSync('sh', ['-c', `. "${SH}"; aws s3 cp x.json s3://m/x.json; echo rc=$?; aws s3 ls s3://m/; echo rc=$?`], { env: perus, encoding: 'utf8' });
      assert.match(r.stdout, /rc=(0|1)\nrc=0/, r.stderr);
    }
  } finally { fs.rmSync(k, { recursive: true, force: true }); }
  assert.deepEqual(erotaLupa(['s3', 'sync', '--omistajan-lupa', LUPA, 'a', 'b']), { sanat: ['s3', 'sync', 'a', 'b'], lupa: LUPA });
});

/** Kuoren sarjakopiorivi: aws s3 sync tai aws s3 cp|mv … --recursive. */
const SH_KOPIO = (r) => /\baws\s+(\S+\s+)*?s3\s+sync\b/.test(r) || (/\baws\s+(\S+\s+)*?s3\s+(cp|mv)\b/.test(r) && /--recursive\b/.test(r));
/** Koodin sarjakopio: taulukkomuoto 's3', 'sync' tai exec/spawn/run-kutsun merkkijono "aws s3 sync …" (JS ja Python). */
const KOODI_KOPIO = (teksti) => (/['"]s3['"]\s*,\s*['"](sync|cp|mv)['"]/.test(teksti) && /['"](sync|--recursive)['"]/.test(teksti))
  || /\b(exec\w*|spawn\w*|run|call|check_call|check_output|system|Popen)\s*\(\s*f?[`'"]aws\s+s3\s+(sync\b|(cp|mv)\b[^`'"\n]*--recursive)/.test(teksti);

/**
 * Repon tiedostot (koko repo paitsi docs/ ja tests/), joissa on aws s3 sync tai cp|mv --recursive: kuoriskriptit ja
 * työnkulut (jatkorivit yhdistettyinä, kommentit pois) sekä .mjs/.js/.py-koodi (Tarkastaja ks-71fbf14f8 V7).
 */
function sarjakopioTiedostot() {
  const tiedostot = execFileSync('git', ['ls-files'], { cwd: JUURI, encoding: 'utf8' }).split('\n')
    .filter((f) => /\.(ya?ml|sh|zsh|bash|mjs|cjs|js|py)$/.test(f) && !/^(docs|tests)\//.test(f) && !/(^|\/)node_modules\//.test(f)
      && !f.startsWith('tools/kopiovahti.'));
  const osumat = [];
  for (const f of tiedostot) {
    const teksti = fs.readFileSync(path.join(JUURI, f), 'utf8');
    if (/\.(m|c)?js$|\.py$/.test(f)) { if (KOODI_KOPIO(teksti)) osumat.push(f); continue; }
    const lauseet = teksti.replace(/\\\n/g, ' ').split('\n').filter((r) => !/^\s*#/.test(r));
    if (lauseet.some(SH_KOPIO)) osumat.push(f);
  }
  return osumat;
}

test('LUETTELO: jokainen repon sarjakopio kulkee vahdin kautta', () => {
  const osumat = sarjakopioTiedostot();
  assert.ok(osumat.includes('tools/polta-paikallisesti.sh'), 'luettelo löytää tunnetun vientiskriptin');
  assert.ok(osumat.length >= 10, `luettelo ei ole tyhjä (${osumat.length} tiedostoa)`);
  const puuttuu = osumat.filter((f) => {
    const t = fs.readFileSync(path.join(JUURI, f), 'utf8');
    if (/\.ya?ml$/.test(f)) {
      // BASH_ENV koskee vain bash-askelia: muu shell: (sh, pwsh, python) ohittaisi vahdin. Ei-interaktiivinen bash lukee
      // BASH_ENV:n myös --noprofile --norc -valitsimin (esim. shell: nice -n 15 bash --noprofile --norc -eo pipefail {0}).
      return !/^\s*BASH_ENV:\s*\$\{\{\s*github\.workspace\s*\}\}\/tools\/kopiovahti\.sh\s*$/m.test(t)
        || /^\s*shell:(?!.*\bbash\b).*\S/m.test(t);
    }
    if (/\.(sh|zsh|bash)$/.test(f)) {
      // Lähdekäsky ennen ensimmäistä sarjakopiota (muuten alku ajaa vahditta).
      const rivit = t.replace(/\\\n/g, ' ').split('\n');
      const lahde = rivit.findIndex((r) => /^\s*(\.|source)\s+["']?[^\n]*kopiovahti\.sh/.test(r));
      const kopio = rivit.findIndex((r) => !/^\s*#/.test(r) && SH_KOPIO(r));
      return lahde < 0 || lahde > kopio;
    }
    if (/\.py$/.test(f)) return !/kopiovahti\.mjs/.test(t);
    return !/vaadiKopioLupa/.test(t);
  });
  assert.deepEqual(puuttuu, [], 'lisää vahti: työnkulkuun env BASH_ENV: ${{ github.workspace }}/tools/kopiovahti.sh (vain bash-askelia), '
    + 'kuoriskriptiin . "$(dirname "$0")/kopiovahti.sh" ennen ensimmäistä kopiota, .mjs:ään vaadiKopioLupa, .py:hyn node tools/kopiovahti.mjs');
  // Tunnistimen oma koe: muodot, jotka V7 mainitsi, löytyvät.
  assert.ok(KOODI_KOPIO('execSync(`aws s3 sync ${a} s3://m/b/`)'));
  assert.ok(KOODI_KOPIO("subprocess.run(['aws', 's3', 'sync', a, b])"));
  assert.ok(KOODI_KOPIO('subprocess.check_call(f"aws s3 cp --recursive {a} s3://m/b/", shell=True)'));
  assert.ok(!KOODI_KOPIO("console.error('Synkronoi ne ämpäristä (aws s3 sync) tai aja ilman lippua.')"));
  assert.ok(SH_KOPIO('aws --region auto s3 sync a s3://m/b/'));
});
