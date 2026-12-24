// Ämpärin viikkotarkistus ei kysy Wikimediasta mitään (PT 24.12.2026). EI VERKKOA: työkalu ajetaan koepuussa, ja fetch on sijainen,
// joka kirjaa osoitteet. Sijainen vastaa 200 vain osoitteille, joissa on "ok".
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const TYOKALU = fileURLToPath(new URL('../tools/vienti/tarkista-media.mjs', import.meta.url));
const FETCH = `import { appendFileSync } from 'node:fs';
globalThis.fetch = async (url) => { appendFileSync(process.env.KOE_LOKI, url + '\\n'); return { status: String(url).includes('ok') ? 200 : 404 }; };`;

function tarkista(viitteet) {
  const puu = mkdtempSync(join(tmpdir(), 'tarkista-media-'));
  try {
    mkdirSync(join(puu, 'tools/vienti'), { recursive: true }); mkdirSync(join(puu, 'vienti'));
    cpSync(TYOKALU, join(puu, 'tools/vienti/tarkista-media.mjs'));
    writeFileSync(join(puu, 'tools/vienti/vie-sisalto.mjs'), `export const JUURI = ${JSON.stringify(puu)};`);
    writeFileSync(join(puu, 'fetch.mjs'), FETCH); writeFileSync(join(puu, 'vienti/media.json'), JSON.stringify({ viitteet }));
    const loki = join(puu, 'loki.txt');
    const r = spawnSync(process.execPath, ['--import', join(puu, 'fetch.mjs'), join(puu, 'tools/vienti/tarkista-media.mjs'), '--vienti', join(puu, 'vienti'), '--kaikki'], { encoding: 'utf8', env: { ...process.env, KOE_LOKI: loki } });
    assert.equal(r.status, 0, r.stderr);
    return { tulos: JSON.parse(readFileSync(join(puu, 'vienti/media-tarkistus.json'), 'utf8')), kysytyt: existsSync(loki) ? readFileSync(loki, 'utf8').trim().split('\n').sort() : [] };
  } finally { rmSync(puu, { recursive: true, force: true }); }
}
const COMMONS = 'https://commons.wikimedia.org/wiki/Special:FilePath/ok.jpg';

test('Commons-varaa ei kysytä: aukko on "kysymatta"; muut varat kysytään kuten ennen', () => {
  const laji = 'kuva-commons';
  const { tulos, kysytyt } = tarkista([
    { laji, arvo: 'a', url: 'https://ampari.example/ok-a.jpg', varat: [COMMONS] },
    { laji, arvo: 'b', url: 'https://ampari.example/b.jpg', varat: [COMMONS] },
    { laji, arvo: 'c', url: 'https://flickr.example/c.jpg', varat: ['https://ampari.example/ok-c.jpg', COMMONS] },
    { laji, arvo: 'd', url: 'https://ampari.example/d.jpg', varat: ['https://upload.wikimedia.org/ok.jpg', 'https://FI.wikipedia.org/ok'] },
    { laji, arvo: 'e', url: 'https://ampari.example/e.jpg', varat: [] },
    { laji, arvo: 'f', url: 'https://ampari.example/f.jpg', varat: ['https://wikimedia.org.example/ok-f.jpg'] },
  ]);
  assert.deepEqual(kysytyt.filter((u) => /(wikimedia|wikipedia)\.org\//i.test(u)), []); assert.equal(kysytyt.length, 8);
  assert.deepEqual(tulos.lajit[laji], { tarkistettu: 6, ok: 1, varalla: 2, puuttuu: 1, kysymatta: 2 });
  assert.deepEqual(tulos.puuttuvat.map((p) => [p.arvo, p.tila]), [['b', 'kysymatta'], ['c', 'vara'], ['d', 'kysymatta'], ['e', 'puuttuu'], ['f', 'vara']]);
});
