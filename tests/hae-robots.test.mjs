// hae-robots.py: yksi haku-ovi (PT 23.11.2026, KK:N PÄÄTÖS 12.12). Paikallinen palvelin; väli 0 vain 127.0.0.1:ssä (HAE_VALI_S=0).
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { execFileSync, spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const TYO = join(dirname(fileURLToPath(import.meta.url)), '..', 'tools', 'hae-robots.py');
let robots = { status: 200, body: '' };
let kohde = { status: 200, body: '' };
let osumat = [];
let srv; let port; let tmp;

before(async () => {
  tmp = mkdtempSync(join(tmpdir(), 'hae-robots-'));
  srv = http.createServer((q, s) => {
    osumat.push(q.url);
    if (q.url === '/robots.txt') { s.statusCode = robots.status; if (robots.location) s.setHeader('Location', robots.location); return s.end(robots.body); }
    const m = q.url.match(/^\/ohjaus(\d+)$/);
    if (m) { const n = +m[1]; s.statusCode = 301; s.setHeader('Location', n > 1 ? `/ohjaus${n - 1}` : '/oikea-robots.txt'); return s.end(); }
    if (q.url === '/oikea-robots.txt') { s.statusCode = kohde.status; return s.end(kohde.body); }
    if (q.url === '/siirto') { s.statusCode = 302; s.setHeader('Location', 'http://127.0.0.1:1/x'); return s.end(); }
    if (q.url === '/raja') { s.statusCode = 429; s.setHeader('Retry-After', '10'); return s.end('<html><style>b{}</style><p>Too many requests: syy</p></html>'); }
    s.statusCode = 200; s.end('sisalto:' + q.url);
  });
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  port = srv.address().port;
});
after(() => { srv.close(); rmSync(tmp, { recursive: true, force: true }); });

function aja(...args) {
  osumat = [];
  return new Promise((res) => {
    const p = spawn('python3', ['-I', TYO, ...args], { env: { ...process.env, HAE_VALI_S: '0', HAE_TILA: join(tmp, 'tila.json') } });
    let out = ''; p.stdout.on('data', (d) => (out += d)); p.stderr.on('data', (d) => (out += d));
    p.on('close', (code) => res({ code, out: out.trim() }));
  });
}
const U = (polku) => `http://127.0.0.1:${port}${polku}`;

test('kielletty polku: ei pyyntöä sivulle, tiedostoa ei synny, koodi 1', async () => {
  robots = { status: 200, body: 'User-agent: *\nDisallow: /yksityinen/\n' };
  const ulos = join(tmp, 'a.html');
  const r = await aja(U('/yksityinen/x'), ulos);
  assert.equal(r.code, 1); assert.match(r.out, /^KIELLETTY/);
  assert.ok(!existsSync(ulos)); assert.deepEqual(osumat, ['/robots.txt']);
});

test('sallittu polku: robots.txt luetaan ensin, sivu haetaan ja tallennetaan', async () => {
  robots = { status: 200, body: 'User-agent: *\nDisallow: /yksityinen/\n' };
  const ulos = join(tmp, 'b.html');
  const r = await aja(U('/julkinen'), ulos);
  assert.equal(r.code, 0); assert.match(r.out, /^OK \d+ tavua/);
  assert.equal(readFileSync(ulos, 'utf8'), 'sisalto:/julkinen'); assert.deepEqual(osumat, ['/robots.txt', '/julkinen']);
});

test('ClaudeBotin oma kielto riittää, vaikka * sallii', async () => {
  robots = { status: 200, body: 'User-agent: ClaudeBot\nDisallow: /\n\nUser-agent: *\nAllow: /\n' };
  const r = await aja(U('/mika-tahansa'), join(tmp, 'c.html'));
  assert.equal(r.code, 1); assert.match(r.out, /ClaudeBot/); assert.deepEqual(osumat, ['/robots.txt']);
});

test('Allow voittaa pidemmällä kuviolla; $ ja * toimivat', async () => {
  robots = { status: 200, body: 'User-agent: *\nDisallow: /w/\nAllow: /w/load.php?\nDisallow: /*.pdf$\n' };
  assert.equal((await aja('--kuiva', U('/w/load.php?x=1'))).code, 0);
  assert.equal((await aja('--kuiva', U('/w/index.php'))).code, 1);
  assert.equal((await aja('--kuiva', U('/a/b.pdf'))).code, 1);
  assert.equal((await aja('--kuiva', U('/a/b.pdf?x'))).code, 0);
});

test('robots.txt 404 = ei rajoituksia; 403 ja 500 = kieltäydytään', async () => {
  robots = { status: 404, body: '' };
  assert.equal((await aja('--kuiva', U('/x'))).code, 0);
  robots = { status: 403, body: 'forbidden' };
  const r = await aja('--kuiva', U('/x')); assert.equal(r.code, 1); assert.match(r.out, /HTTP 403/);
  robots = { status: 500, body: '' };
  assert.equal((await aja('--kuiva', U('/x'))).code, 1);
});

test('uudelleenohjausta ei seurata (kohde kulkee oman robots-tarkistuksensa kautta)', async () => {
  robots = { status: 200, body: 'User-agent: *\nAllow: /\n' };
  const r = await aja(U('/siirto'), join(tmp, 'd.html'));
  assert.equal(r.code, 1); assert.match(r.out, /uudelleenohjaus/);
});

test('--kuiva ei hae sivua; --loki kirjaa rivin; käyttövirhe antaa koodin 2', async () => {
  robots = { status: 200, body: 'User-agent: *\nAllow: /\n' };
  const loki = join(tmp, 'loki.txt');
  const r = await aja('--kuiva', U('/sivu'), '--loki', loki);
  assert.equal(r.code, 0); assert.deepEqual(osumat, ['/robots.txt']);
  assert.match(readFileSync(loki, 'utf8'), /\/sivu :: OK kuiva/);
  assert.equal((await aja()).code, 2);
});

test('Wikimedian rajapinta-poikkeus vaatii lipun ja koskee vain Wikimedian palvelimia (ei paikallista)', async () => {
  robots = { status: 200, body: 'User-agent: *\nDisallow: /w/\n' };
  const r = await aja('--kuiva', U('/w/api.php?action=query'), '--wikimedia-rajapinta');
  assert.equal(r.code, 1); assert.match(r.out, /^KIELLETTY/);
});

test('robots.txt:n 3xx-ohjaus seurataan; kelpaa vain 200 + robots-muotoinen (KK 27.11. 13.35)', async () => {
  robots = { status: 301, body: '', location: '/ohjaus2' };
  kohde = { status: 200, body: 'User-agent: *\nDisallow: /yksityinen/\n' };
  let r = await aja('--kuiva', U('/julkinen'));
  assert.equal(r.code, 0, r.out); assert.deepEqual(osumat, ['/robots.txt', '/ohjaus2', '/ohjaus1', '/oikea-robots.txt']);
  r = await aja('--kuiva', U('/yksityinen/x')); assert.equal(r.code, 1); assert.match(r.out, /^KIELLETTY robots.txt estää/);
  kohde = { status: 200, body: '<html><body>Tervetuloa</body></html>' };
  r = await aja('--kuiva', U('/julkinen')); assert.equal(r.code, 1); assert.match(r.out, /ei ole robots-muotoinen/);
  for (const st of [404, 500, 503]) {
    kohde = { status: st, body: '' };
    r = await aja('--kuiva', U('/julkinen')); assert.equal(r.code, 1, `HTTP ${st}`); assert.match(r.out, new RegExp(`HTTP ${st} 3 ohjauksen`));
  }
  robots = { status: 302, body: '', location: '/ohjaus9' };
  kohde = { status: 200, body: 'User-agent: *\nAllow: /\n' };
  r = await aja('--kuiva', U('/julkinen')); assert.equal(r.code, 1); assert.match(r.out, /yli 5 uudelleenohjausta/);
  robots = { status: 302, body: '', location: '/ohjaus4' };
  r = await aja('--kuiva', U('/julkinen')); assert.equal(r.code, 0, r.out);
  robots = { status: 200, body: '' }; kohde = { status: 200, body: '' };
});

test('429: rungon syy näkyy tuloksessa ja runko talletetaan, kohdetiedostoa ei synny', async () => {
  robots = { status: 404, body: '' };
  const ulos = join(tmp, 'raja.jpg');
  const r = await aja(U('/raja'), ulos);
  assert.equal(r.code, 1);
  assert.match(r.out, /HTTP 429; Retry-After 10/);
  assert.match(r.out, /; runko .*raja\.jpg\.429\.txt: Too many requests: syy$/);
  assert.match(readFileSync(ulos + '.429.txt', 'utf8'), /Too many requests/);
  assert.equal(existsSync(ulos), false);
});
