// Peilin vienti: ajo vie manifestista vain omat lajinsa (peilaa.yml ja peilaa-macilla.yml, KK 24.12.2026). EI VERKKOA: aws ja curl ovat
// sijaisia, ja ämpäri on kansio.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = fileURLToPath(new URL('..', import.meta.url));
const AWS = `#!/bin/bash
echo "aws $*" >> "$KOE/loki.txt"
[ -n "$KOE_KATKO" ] && { echo "fatal error: \${KOE_VIRHE:-katko}"; exit 1; }
paikallinen () { printf '%s' "\${1/s3:\\/\\/ampari/$KOE/ampari}"; }
a=$(paikallinen "$3"); b=$(paikallinen "$4")
if [ "$2" = sync ]; then mkdir -p "$b"; cp -R "$a/." "$b/"; exit 0; fi
[ -f "$a" ] || { echo 'An error occurred (404): Key does not exist'; exit 1; }
cp "$a" "$b"
`;
const CURL = '#!/bin/bash\nprintf "HTTP/2 206 \\r\\naccess-control-allow-origin: *\\r\\n"\n';

function koe(f) {
  const k = mkdtempSync(join(tmpdir(), 'peili-'));
  try {
    for (const d of ['tools', 'bin', 'ampari', 'media/kuvat']) mkdirSync(join(k, d), { recursive: true });
    for (const t of ['peili-ampari.sh', 'kopiovahti.sh', 'kopiovahti.mjs']) cpSync(join(REPO, 'tools', t), join(k, 'tools', t));
    for (const [n, t] of [['aws', AWS], ['curl', CURL]]) { writeFileSync(join(k, 'bin', n), t); chmodSync(join(k, 'bin', n), 0o755); }
    const json = (p, o) => writeFileSync(join(k, p), JSON.stringify(o));
    const aja = (args, env = {}) => spawnSync('bash', [join(k, 'tools/peili-ampari.sh'), ...args], { encoding: 'utf8', env: { ...process.env, PATH: join(k, 'bin') + delimiter + process.env.PATH, KOE: k, PEILI_TILI: 'tili', PEILI_AMPARI: 'ampari', AWS_ACCESS_KEY_ID: 'x', AWS_SECRET_ACCESS_KEY: 'y', JULKINEN: 'https://example.org', PEILI_TAUKO_S: '0', ...env } });
    f({ k, json, aja, lue: (p) => JSON.parse(readFileSync(join(k, p), 'utf8')) });
  } finally { rmSync(k, { recursive: true, force: true }); }
}
const oma = { luotu: '2026-12-25', kuvat: { A: { tiedosto: 'kuvat/a.jpg', koko: 1 } }, liput: {}, aanet: { vanha: { koko: 1 } }, tekstit: {} };

test('vie: omat lajit omasta, muut tuoreesta manifestista', () => koe(({ k, json, aja, lue }) => {
  json('media/manifesti.json', { ...oma, liput: { X: { koko: 2 } } }); writeFileSync(join(k, 'media/kuvat/a.jpg'), 'kuva');
  json('ampari/manifesti.json', { luotu: '2026-12-24', kuvat: {}, liput: { X: { koko: 1 } }, aanet: { vanha: { koko: 1 }, uusi: { koko: 3 } }, tekstit: {} });
  const r = aja(['vie', 'kuvat', 'liput']); assert.equal(r.status, 0, r.stdout + r.stderr);
  const m = lue('ampari/manifesti.json');
  assert.deepEqual([m.kuvat, m.liput, Object.keys(m.aanet), m.luotu], [oma.kuvat, { X: { koko: 2 } }, ['vanha', 'uusi'], '2026-12-25']);
  assert.ok(existsSync(join(k, 'ampari/kuvat/a.jpg'))); assert.match(r.stdout, /kuvat\/a\.jpg -> 206, CORS 1/);
}));

test('vie: tuoretta manifestia ei saada tai se on rikki → manifestia ei kirjoiteta', () => koe(({ k, json, aja }) => {
  json('media/manifesti.json', oma); writeFileSync(join(k, 'ampari/manifesti.json'), '{rikki');
  assert.notEqual(aja(['vie', 'kuvat']).status, 0); assert.equal(readFileSync(join(k, 'ampari/manifesti.json'), 'utf8'), '{rikki');
  const r = aja(['vie', 'liput'], { KOE_KATKO: '1' }); assert.notEqual(r.status, 0); assert.match(r.stdout, /yritys 3\/3/);
}));

test('nouda: puuttuva manifesti ei ole virhe, katko on; puuttuva salaisuus kerrotaan nimeltä; väärä laji torjutaan', () => koe(({ k, aja }) => {
  assert.equal(aja(['nouda']).status, 0); assert.ok(!existsSync(join(k, 'media/manifesti.json')));
  assert.notEqual(aja(['nouda'], { KOE_KATKO: '1' }).status, 0);
  const r = aja(['nouda'], { PEILI_TILI: '' }); assert.equal(r.status, 1); assert.match(r.stdout, /PEILI_TILI/);
  assert.equal(aja(['vie', 'tekstit']).status, 2); assert.equal(aja(['vie']).status, 2);
}));

test('nouda: vain koodi (404) tai (NoSuchKey) on tyhjä ämpäri, ei 404 muualla virhetekstissä', () => koe(({ aja }) => {
  const nouda = (virhe) => aja(['nouda'], { KOE_KATKO: '1', KOE_VIRHE: virhe }).status;
  assert.equal(nouda('An error occurred (404) when calling the HeadObject operation: Not Found'), 0);
  assert.equal(nouda('An error occurred (NoSuchKey) when calling the GetObject operation'), 0);
  assert.notEqual(nouda('An error occurred (500) when calling the HeadObject operation, request id 7f404a'), 0);
  assert.notEqual(nouda('Could not connect: host does not exist'), 0);
}));

test('vie: karsittu rivi saa lähteä, kadonnut ei', () => koe(({ k, json, aja, lue }) => {
  const rivit = (...n) => Object.fromEntries(n.map((x) => [x, { koko: 1 }]));
  const ampari = () => json('ampari/manifesti.json', { luotu: '2026-12-24', kuvat: rivit('A', 'B', 'C'), liput: {}, aanet: {}, tekstit: {} });
  const vie = (kuvat) => { json('media/manifesti.json', { ...oma, kuvat }); return aja(['vie', 'kuvat']); };
  const ennallaan = (r, syy) => { assert.equal(r.status, 1); assert.match(r.stdout, syy); assert.deepEqual(Object.keys(lue('ampari/manifesti.json').kuvat), ['A', 'B', 'C']); };
  // Alku oli väärin tyhjä: ajo haki yhden kuvan ja pyyhkisi muut.
  ampari(); ennallaan(vie(rivit('A')), /kuvat: 2 julkaistua riviä puuttuu.*esim\. B/);
  // Oikea alku, mutta kaikki rivit katoaisivat.
  assert.equal(aja(['nouda']).status, 0); ennallaan(vie({}), /kaikki 3 riviä katoaisivat/);
  // Oikea alku: karsinta poisti rivin B ja ajo lisäsi rivin D.
  const r = vie(rivit('A', 'C', 'D')); assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.deepEqual(Object.keys(lue('ampari/manifesti.json').kuvat), ['A', 'C', 'D']);
  // Manifesti oli alussa mutta ei enää viennissä.
  assert.equal(aja(['nouda']).status, 0); rmSync(join(k, 'ampari/manifesti.json'));
  const s = vie(rivit('A')); assert.equal(s.status, 1); assert.match(s.stdout, /nyt sitä ei löydy/); assert.ok(!existsSync(join(k, 'ampari/manifesti.json')));
}));
