// Ovea käyttävät työkalut hakevat Commonsista alkuperäisen (kenttä url) ja pienentävät sen itse (PT 24.12.2026): valmiit pienennökset
// ovat palvelimella thumb.wikimedia.org, jolta haku-ovi ei hae. EI VERKKOA: ovi on sijainen koepuussa.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = fileURLToPath(new URL('..', import.meta.url));
const pillow = spawnSync('python3', ['-I', '-c', 'import PIL']).status === 0;
// Oven sijainen: kirjaa osoitteen ja liput. Kuva on tiedosto kuva.bin; pienennöksen palvelin torjutaan kuten oikeassa ovessa.
const OVI = `import json, os, sys
url, ulos, liput = sys.argv[1], sys.argv[2], sys.argv[3:]
T = os.path.dirname(os.path.abspath(__file__))
open(os.path.join(T, 'loki.txt'), 'a').write(' '.join([url] + liput) + '\\n')
if 'thumb.wikimedia.org' in url: print('KIELLETTY robots.txt'); sys.exit(1)
if '/w/api.php' in url:
    ii = dict(url='https://upload.wikimedia.org/wikipedia/commons/a/ab/X.jpg?utm_source=x', thumburl='https://thumb.wikimedia.org/x', width=2000, height=1000, mime='image/jpeg', extmetadata={'LicenseShortName': {'value': 'CC0'}, 'Artist': {'value': 'T'}})
    p = dict(title='File:X.jpg', imageinfo=[ii]); lista = 'formatversion=2' in url
    if 'Puuttuva' in url: p.pop('imageinfo')
    json.dump({'query': {'pages': [p] if lista else {'1': p}}}, open(ulos, 'w'))
else: open(ulos, 'wb').write(open(os.path.join(T, 'kuva.bin'), 'rb').read())
print('OK')
`;
let puu;
before(() => {
  puu = mkdtempSync(join(tmpdir(), 'pienennos-')); mkdirSync(join(puu, 'tools/historiakuvat/esikatselu'), { recursive: true });
  for (const f of ['hae-commons.mjs', 'hae-viitekuvat.mjs', 'historiakuvat/kuva.py']) cpSync(join(REPO, 'tools', f), join(puu, 'tools', f));
  writeFileSync(join(puu, 'tools/hae-robots.py'), OVI);
  writeFileSync(join(puu, 'tools/pienenna-kuva.mjs'), 'export const pienenna = async (b, leveys) => Buffer.concat([b, Buffer.from(`|${leveys}`)]);');
});
after(() => rmSync(puu, { recursive: true, force: true }));
function aja(komento, args) {
  const loki = join(puu, 'tools/loki.txt'); rmSync(loki, { force: true });
  const r = spawnSync(komento, args, { encoding: 'utf8', env: { ...process.env, KUVAKANSIO: puu } });
  return { ...r, pyynnot: existsSync(loki) ? readFileSync(loki, 'utf8').trim().split('\n') : [] };
}

test('hae-commons lataa: osoite rajapinnasta, alkuperäinen ovesta, pienennys itse; puuttuva on virhe', () => {
  writeFileSync(join(puu, 'tools/kuva.bin'), 'tavut'); const t = join(puu, 'tools/hae-commons.mjs');
  const r = aja(process.execPath, [t, 'lataa', 'X.jpg', '700']); assert.equal(r.status, 0, r.stderr);
  assert.equal(readFileSync(join(puu, 'kuvat/x.jpg'), 'utf8'), 'tavut|700');
  assert.equal(r.pyynnot.length, 2); assert.match(r.pyynnot[0], /\/w\/api\.php\?.* --wikimedia-rajapinta$/); assert.match(r.pyynnot[1], /^https:\/\/upload\.wikimedia\.org\/\S+$/);
  const p = aja(process.execPath, [t, 'lataa', 'Puuttuva.jpg']); assert.notEqual(p.status, 0); assert.match(p.stderr, /ei löydy Commonsista/); assert.equal(p.pyynnot.length, 1);
  const h = aja(process.execPath, [t, 'haku', 'torni', '5']); assert.equal(h.status, 0, h.stderr); assert.match(h.stdout, /OK CC0 \| File:X\.jpg \| 2000x1000/);
});

test('kuva.py esikatsele: alkuperäinen ovesta, 800 px, näytettävässä asennossa; oven torjunta pysäyttää heti', { skip: pillow ? false : 'Pillow puuttuu' }, () => {
  const py = (koodi) => spawnSync('python3', ['-I', '-c', koodi], { encoding: 'utf8' }); const bin = join(puu, 'tools/kuva.bin');
  assert.equal(py(`from PIL import Image; e = Image.Exif(); e[274] = 6; Image.new('RGB', (2000, 1000), 'red').save(${JSON.stringify(bin)}, 'JPEG', exif=e)`).status, 0);
  const t = join(puu, 'tools/historiakuvat/kuva.py');
  const r = aja('python3', ['-I', t, 'esikatsele', 'File:X.jpg']); assert.equal(r.status, 0, r.stderr);
  assert.equal(py(`from PIL import Image; print(Image.open(${JSON.stringify(r.stdout.trim())}).size)`).stdout.trim(), '(800, 1600)');
  assert.equal(r.pyynnot.length, 2); assert.match(r.pyynnot[0], / --wikimedia-rajapinta$/); assert.match(r.pyynnot[1], /^https:\/\/upload\.wikimedia\.org\/\S+$/);
  writeFileSync(join(puu, 'tools/hae-robots.py'), `${OVI.split('\n').slice(0, 4).join('\n')}\nprint('VIRHE HTTP 429; ei kierretä'); sys.exit(1)\n`);
  const v = aja('python3', ['-I', t, 'haku', 'torni']); writeFileSync(join(puu, 'tools/hae-robots.py'), OVI);
  assert.equal(v.status, 1); assert.match(v.stderr, /Haku-ovi: VIRHE HTTP 429/); assert.equal(v.pyynnot.length, 1);
});

test('ovea käyttävä työkalu ei pyydä valmista pienennöstä', () => {
  const nimet = readdirSync(join(REPO, 'tools'), { recursive: true }).map(String).filter((n) => ['.mjs', '.js', '.py'].includes(extname(n)) && !n.includes('node_modules'));
  const loydot = nimet.filter((n) => {
    const koodi = readFileSync(join(REPO, 'tools', n), 'utf8').replace(/^\s*(\*|\/\/|#).*$/gm, '');
    return n !== 'hae-robots.py' && /\b(ovesta|oviJson|robotsOvi)\b|hae-robots\.py/.test(koodi) && /thumburl|iiurlwidth/.test(koodi);
  });
  assert.deepEqual(loydot, []);
});
