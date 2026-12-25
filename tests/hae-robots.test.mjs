// hae-robots.py: yksi haku-ovi (PT 23.11.2026, KK:N PÄÄTÖS 12.12). Paikallinen palvelin; väli 0 vain 127.0.0.1:ssä (HAE_VALI_S=0).
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { execFileSync, spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const TYO = join(dirname(fileURLToPath(import.meta.url)), '..', 'tools', 'hae-robots.py');
let robots = { status: 200, body: '' };
let kohde = { status: 200, body: '' };
let osumat = [];
let srv; let port; let tmp; let tiloja = 0;   // joka ajolle oma tila: 429 ja 503 jättävät seis-ajan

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
    const p = spawn('python3', ['-I', TYO, ...args], { env: { ...process.env, HAE_VALI_S: '0', HAE_TILA: join(tmp, `tila-${tiloja += 1}.json`) } });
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
  kohde = { status: 200, body: '' };   // tyhjä ohjauksen jälkeen ei ole aidosti tyhjä robots.txt
  r = await aja('--kuiva', U('/julkinen')); assert.equal(r.code, 1); assert.match(r.out, /ei saatu: HTTP 200, 0 tavua 5 ohjauksen/);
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

// Commons-kuvien poikkeus (OMISTAJAN PÄÄTÖS 23.12.2026 klo 08.38, P-261223-10): ei verkkoa, robots.txt (kieltää kaiken) ja haku korvattu.
const KUVA = 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Pont_des_Arts.jpg';
const SIVU = 'https://commons.wikimedia.org/wiki/File:Pont_des_Arts.jpg';
function commons(argv, tyyppi = 'image/jpeg') {
  const koodi = `
import importlib.util, io, sys, json
s = importlib.util.spec_from_file_location('h', ${JSON.stringify(TYO)}); h = importlib.util.module_from_spec(s); s.loader.exec_module(h)
haut = []
class V(io.BytesIO):
    status = 200   # kuten oikea HTTP-vastaus; ovi lukee tilan (202 = EI HAETTU)
    headers = {'Content-Type': ${JSON.stringify(tyyppi)}}
h.TILA = sys.argv[2]
h.hae_robots = lambda o, ulos=None: ('User-agent: *\\nDisallow: /', None)
def pyyda(url, host, viive=8):
    haut.append([url, viive]); return V(b'kuva')
h.pyyda = pyyda
sys.argv = ['h'] + json.loads(sys.argv[1])
k = h.main()
print(json.dumps([k, haut]))`;
  const ulos = execFileSync('python3', ['-I', '-B', '-c', koodi, JSON.stringify(argv), join(tmp, 'commons-tila.json')]).toString().trim().split('\n');
  const [koodiluku, haut] = JSON.parse(ulos.pop());
  return { koodi: koodiluku, haut, teksti: ulos.join('\n') };
}

test('Commons-kuva: poikkeus vain lipulla; lähde, lisenssi ja P-tunnus lokiin, väli ≥ 8 s', () => {
  const f = join(tmp, 'c.jpg'); const l = join(tmp, 'c-loki.txt');
  const ok = ['--commons-kuva', '--lahde', SIVU, '--lisenssi', 'CC BY-SA 4.0', '--loki', l];
  const ilman = commons([KUVA, f, '--loki', l]);
  assert.equal(ilman.koodi, 1); assert.match(ilman.teksti, /KIELLETTY robots/); assert.equal(ilman.haut.length, 0);
  const r = commons([KUVA, f, ...ok]);
  assert.equal(r.koodi, 0); assert.equal(r.haut.length, 1); assert.ok(r.haut[0][1] >= 8); assert.equal(readFileSync(f, 'utf8'), 'kuva');
  const rivi = readFileSync(l, 'utf8').trim().split('\n').pop();
  assert.match(rivi, /P-261223-10/); assert.ok(rivi.includes(SIVU)); assert.match(rivi, /lisenssi CC BY-SA 4\.0/);
  const pieni = 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Pont_des_Arts.jpg/1280px-Pont_des_Arts.jpg';
  assert.equal(commons([pieni, f, ...ok]).koodi, 0);
});

test('Commons-kuva: muu palvelin, polku, tiedostotyyppi, lähde, lisenssi tai puuttuva loki ei avaa mitään', () => {
  const f = join(tmp, 'd.jpg'); const l = join(tmp, 'd-loki.txt');
  const a = (url, lahde, lisenssi, lokilla = true) => commons([url, f, '--commons-kuva', ...(lahde ? ['--lahde', lahde] : []), ...(lisenssi ? ['--lisenssi', lisenssi] : []), ...(lokilla ? ['--loki', l] : [])]);
  const huonot = [
    [KUVA.replace('upload.wikimedia.org', 'commons.wikimedia.org'), SIVU, 'CC0'], [KUVA.replace('upload.wikimedia.org', 'upload.wikimedia.org.example.com'), SIVU, 'CC0'],
    [KUVA.replace('https', 'http'), SIVU, 'CC0'], [KUVA.replace('commons/a', 'en/a'), SIVU, 'CC0'], [KUVA.replace('commons/a', 'commons/archive/a'), SIVU, 'CC0'], [KUVA.replace('.jpg', '.webm'), SIVU.replace('.jpg', '.webm'), 'CC0'],
    [KUVA, null, 'CC0'], [KUVA, SIVU.replace('Pont', 'Muu'), 'CC0'], [KUVA, 'https://example.com/wiki/File:Pont_des_Arts.jpg', 'CC0'],
    [KUVA, SIVU, null], [KUVA, SIVU, 'CC BY-NC 4.0'], [KUVA, SIVU, 'CC BY-ND 4.0'], [KUVA, SIVU, 'CC BY-NC-SA 3.0'], [KUVA, SIVU, 'Fair use'], [KUVA, SIVU, 'CC0', false],
  ];
  for (const h of huonot) { const r = a(...h); assert.equal(r.koodi, 1, h.join(' ')); assert.equal(r.haut.length, 0, h.join(' ')); assert.match(r.teksti, /KIELLETTY/); }
  assert.ok(!existsSync(f));
  for (const v of ['CC0', 'PD-old-100', 'Public domain', 'CC BY 2.0', 'CC-BY-SA-3.0']) assert.equal(a(KUVA, SIVU, v).koodi, 0, v);
});

test('Commons-kuva: vastaus, joka ei ole kuva, ei tallennu', () => {
  const f = join(tmp, 'e.jpg');
  const r = commons([KUVA, f, '--commons-kuva', '--lahde', SIVU, '--lisenssi', 'CC0', '--loki', join(tmp, 'e-loki.txt')], 'text/html');
  assert.equal(r.koodi, 1); assert.match(r.teksti, /ei ole kuva/); assert.ok(!existsSync(f));
});

test('rajapinta-poikkeus lipulla: Commons, Wikipedia ja Wikidata (KK 24.12.2026); muu polku tai palvelin pysyy kiinni', () => {
  const f = join(tmp, 'api.json'); const lippu = '--wikimedia-rajapinta';
  for (const h of ['commons.wikimedia.org', 'fi.wikipedia.org', 'www.wikidata.org']) {
    const url = `https://${h}/w/api.php?action=query`;
    const r = commons([url, f, lippu]);
    assert.equal(r.koodi, 0, r.teksti); assert.equal(r.haut.length, 1); assert.match(r.teksti, /POIKKEUS: Wikimedian rajapinta/);
    for (const argv of [[url, f], [`https://${h}/wiki/Q90`, f, lippu]]) {
      const e = commons(argv); assert.equal(e.koodi, 1, argv.join(' ')); assert.equal(e.haut.length, 0);
    }
  }
  for (const h of ['wikidata.org.example.com', 'eiwikidata.org', 'query.wikidata.com']) {
    assert.equal(commons([`https://${h}/w/api.php?action=query`, f, lippu]).haut.length, 0, h);
  }
});

// Wikimedian yhteinen lukko, väli ja seis-aika (KK 24.12.2026 klo 8.3x). EI VERKKOA: http_proxy vie kaikki pyynnöt paikalliselle
// palvelimelle, ja ajuri estää yhteyden kaikkialle muualle kuin 127.0.0.1:een. Myös https-pyyntö menee sinne selväkielisenä (ei
// CONNECTia eikä TLS:ää): Wikimediasta haetaan vain https:llä, ja palvelin näkee User-Agentin. Yhteysosoite on keksitty (KOE_YHTEYS).
const KOEOSOITE = 'yhteys+koe@posti.example.org';
const KOETUNNISTE = `lisenssitarkistus-tyokalu/1.0 (${KOEOSOITE})`;
const AJURI = `
import importlib.util, sys, json, socket, os, http.client, urllib.request
aito = socket.socket.connect
def vain_paikallinen(self, osoite):
    if osoite[0] != '127.0.0.1': raise AssertionError('VERKKOON EI SAA MENNÄ: ' + str(osoite))
    return aito(self, osoite)
socket.socket.connect = vain_paikallinen
s = importlib.util.spec_from_file_location('h', ${JSON.stringify(TYO)}); h = importlib.util.module_from_spec(s); s.loader.exec_module(h)
h.TILA = sys.argv[1]; h.VALI_S = float(sys.argv[2]); h.SEIS_S = float(sys.argv[3]); h.YHTEYS = os.environ['KOE_YHTEYS']
sys.argv = ['h'] + sys.argv[4:]
class Selvana(urllib.request.HTTPSHandler):
    def https_open(self, req):
        req._tunnel_host = None; req.selector = req.full_url
        return self.do_open(http.client.HTTPConnection, req)
h._AVAA = urllib.request.build_opener(h._EiOhjausta, Selvana)
aito_avaa = h._AVAA.open
def myohassa(req, **k):   # kuormitettu kone: robots.txt-pyyntö lähtee vasta tämän verran vuoronsa jälkeen
    if req.full_url.endswith('/robots.txt'): h.time.sleep(float(os.environ['KOE_LAHTOVIIVE']))
    return aito_avaa(req, **k)
h._AVAA.open = myohassa
sys.exit(h.main())`;
async function wikimedia(vastaa, koe, yhteys = `${KOEOSOITE}\n`) {   // null = osoitetiedostoa ei ole
  const pyynnot = []; let auki = 0; let enintaan = 0;
  const vali = http.createServer((q, s) => {
    const u = new URL(q.url); auki += 1; enintaan = Math.max(enintaan, auki);
    pyynnot.push({ url: q.url, klo: Date.now(), ua: q.headers['user-agent'] });
    const v = vastaa(u, q, s) ?? {}; if (v.ohita) { auki -= 1; return; }   // koe katkaisi yhteyden itse
    setTimeout(() => {
      auki -= 1; s.statusCode = v.status ?? 200;
      for (const [k, x] of Object.entries(v.otsakkeet ?? {})) s.setHeader(k, x);
      s.end(v.runko ?? (u.pathname === '/robots.txt' ? 'User-agent: *\nAllow: /\n' : 'sisalto'));
    }, v.viive ?? 0);
  });
  await new Promise((r) => vali.listen(0, '127.0.0.1', r));
  const osoite = `http://127.0.0.1:${vali.address().port}`;
  const tila = join(tmp, `wm-${tiloja += 1}.json`);
  const tiedosto = join(tmp, `yhteys-${tiloja}.txt`); if (yhteys !== null) writeFileSync(tiedosto, yhteys);
  const env = { ...process.env, KOE_YHTEYS: tiedosto, http_proxy: osoite, https_proxy: osoite, HAE_TILA: join(tmp, 'ei-kayteta.json'), HAE_VALI_S: '0' };
  for (const k of ['no_proxy', 'NO_PROXY', 'HTTP_PROXY', 'HTTPS_PROXY']) delete env[k];
  const hae = (url, { vali: s = 0, seis = 900, lahto = 0, lisa = [], ulos: muu } = {}) => new Promise((res) => {
    const ulos = muu ?? join(tmp, `wm-ulos-${tiloja += 1}`);
    const p = spawn('python3', ['-I', '-B', '-c', AJURI, tila, String(s), String(seis), url, ulos, ...lisa], { env: { ...env, KOE_LAHTOVIIVE: String(lahto) } });
    let out = ''; p.stdout.on('data', (d) => (out += d)); p.stderr.on('data', (d) => (out += d));
    p.on('close', (code) => res({ code, out: out.trim(), ulos }));
  });
  try { await koe({ hae, pyynnot, tila, enintaan: () => enintaan }); } finally { vali.close(); }
}
const luetila = (f) => JSON.parse(readFileSync(f, 'utf8'));

test('Wikimedia: yksi lukko ja yksi väli kaikille palvelimille, myös robots.txt; vastauksen luku lukon alla', async () => {
  // vastaus (1,3 s) on väliä (1 s) hitaampi: ilman lukkoa toinen sessio ehtisi rinnalle. Joka toinen pyyntö lähtee 0,3 s myöhässä.
  // Väli pitää kuormasta riippumatta: ovi odottaa sen edellisen vastauksen jälkeen, ja palvelin kirjaa pyynnön ennen vastausta.
  await wikimedia((u) => (u.pathname === '/hidas' ? { viive: 1300 } : {}), async ({ hae, pyynnot, enintaan }) => {
    const t = await Promise.all(['commons.wikimedia.org', 'fi.wikipedia.org', 'www.wikidata.org', 'www.mediawiki.org'].map((h) => hae(`https://${h}/hidas`, { vali: 1, lahto: 0.3 })));
    for (const r of t) assert.equal(r.code, 0, r.out);
    assert.equal(pyynnot.length, 8); assert.equal(enintaan(), 1, 'enintään yksi pyyntö kerrallaan');
    for (let i = 1; i < 8; i += 1) assert.ok(pyynnot[i].klo - pyynnot[i - 1].klo >= 990, `väli ${i}: ${pyynnot[i].klo - pyynnot[i - 1].klo} ms`);
    for (const p of pyynnot) assert.equal(p.ua, p.url.includes('mediawiki') ? 'lisenssitarkistus-tyokalu/1.0' : KOETUNNISTE, p.url);
  });
});

test('Wikimedia: 429 sulkee kaikki Wikimedian palvelimet kaikilta, kunnes Retry-After on kulunut; muut palvelimet jatkavat', async () => {
  let raja = true;
  await wikimedia((u) => (u.pathname === '/kuva.jpg' && raja ? { status: 429, otsakkeet: { 'Retry-After': '600' }, runko: '<p>liikaa</p>' } : {}), async ({ hae, pyynnot, tila }) => {
    const r = await hae('https://upload.wikimedia.org/kuva.jpg', { seis: 1 }); raja = false;   // vähimmäistauko lyhennetty: Retry-After 600 on pidempi ja voittaa
    assert.equal(r.code, 1); assert.match(r.out, /^VIRHE HTTP 429; Retry-After 600; seis .* asti kaikilta/); assert.match(readFileSync(`${r.ulos}.429.txt`, 'utf8'), /liikaa/);
    const s = luetila(tila)._seis.wikimedia; assert.equal(s.koodi, 429); assert.ok(Math.abs(s.asti - s.klo - 600) < 0.1);
    const n = pyynnot.length;
    for (const h of ['upload.wikimedia.org', 'fi.wikipedia.org', 'www.wikidata.org']) {
      const e = await hae(`https://${h}/x`); assert.equal(e.code, 1); assert.match(e.out, /^KIELLETTY seis-aika .*upload\.wikimedia\.org vastasi 429/); assert.ok(!/HTTP 429/.test(e.out));
    }
    assert.equal(pyynnot.length, n, 'seis-aikana ei yhtään pyyntöä');
    assert.equal((await hae('http://example.org/x')).code, 0, 'muu palvelin ei ole seis');
    const t = luetila(tila); t._seis.wikimedia.asti = Date.now() / 1000 - 1; writeFileSync(tila, JSON.stringify(t));   // aika kuluu tilassa, ei kellossa
    assert.equal((await hae('https://fi.wikipedia.org/x')).code, 0, 'aika kulunut: ovi auki');
  });
});

test('Wikimedia: 503 robots.txt:stä ilman Retry-Afteria = seis 15 min; päivämäärämuoto luetaan', async () => {
  await wikimedia((u) => (u.pathname === '/robots.txt' ? { status: 503 } : {}), async ({ hae, pyynnot, tila }) => {
    const r = await hae('https://www.wikidata.org/x'); assert.equal(r.code, 1); assert.match(r.out, /^KIELLETTY robots.txt antoi HTTP 503; seis/);
    const s = luetila(tila)._seis.wikimedia; assert.ok(Math.abs(s.asti - s.klo - 900) < 1);
    assert.match((await hae('https://commons.wikimedia.org/x')).out, /^KIELLETTY seis-aika/); assert.equal(pyynnot.length, 1);
  });
  const asti = new Date(Date.now() + 1_800_000).toUTCString();
  await wikimedia(() => ({ status: 429, otsakkeet: { 'Retry-After': asti } }), async ({ hae, tila }) => {
    await hae('https://commons.wikimedia.org/x'); assert.ok(Math.abs(luetila(tila)._seis.wikimedia.asti * 1000 - Date.parse(asti)) < 1500);
  });
});

test('429: vähintään 15 min tauko kaikille, vaikka Retry-After on lyhyempi; pidempi voittaa; 503 noudattaa Retry-Afteria (PT 24.12.2026)', async () => {
  for (const [status, ra, kesto] of [[429, '10', 900], [429, '0', 900], [429, '3600', 3600], [503, '10', 10]]) {
    await wikimedia((u) => (u.pathname === '/x' ? { status, otsakkeet: { 'Retry-After': ra } } : {}), async ({ hae, pyynnot, tila }) => {
      await hae('https://upload.wikimedia.org/x'); const s = luetila(tila)._seis.wikimedia;
      assert.ok(Math.abs(s.asti - s.klo - kesto) < 1, `${status} ja Retry-After ${ra}: ${s.asti - s.klo} s`);
      const n = pyynnot.length; assert.match((await hae('https://fi.wikipedia.org/y')).out, /^KIELLETTY seis-aika/); assert.equal(pyynnot.length, n);
    });
  }
});

test('429 odotuksen aikana: jonossa ollut sessio ei tee pyyntöä', async () => {
  await wikimedia((u) => (u.pathname === '/raja' ? { status: 429, viive: 700 } : {}), async ({ hae, pyynnot }) => {
    const eka = hae('https://commons.wikimedia.org/raja', { vali: 0.5 });
    while (pyynnot.length < 2) await new Promise((res) => setTimeout(res, 20));   // toinen tulee, kun ensimmäinen odottaa vastausta
    const toka = await hae('https://fr.wikipedia.org/x', { vali: 0.5 });
    assert.match((await eka).out, /HTTP 429/); assert.match(toka.out, /^KIELLETTY seis-aika/); assert.equal(pyynnot.length, 2);
  });
});

test('tila: kiinteä polku, HAE_TILA ei koske Wikimediaa, rikkinäinen tila = ei haeta; --otsakkeet tallettaa kaikki vastaukset', async () => {
  assert.match(readFileSync(TYO, 'utf8'), /^TILA = "\/Users\/Shared\/Claude\/hakuovi\/tila\.json"/m);
  await wikimedia(() => ({ otsakkeet: { 'X-Koe': 'arvo' } }), async ({ hae, pyynnot, tila }) => {
    const o = join(tmp, 'otsakkeet.txt');
    const r = await hae('https://commons.wikimedia.org/x', { lisa: ['--otsakkeet', o] }); assert.equal(r.code, 0, r.out);
    assert.ok(!existsSync(join(tmp, 'ei-kayteta.json'))); assert.ok(luetila(tila).wikimedia > 0);
    const t = readFileSync(o, 'utf8'); assert.equal(t.match(/^HTTP 200$/gm).length, 2); assert.equal(t.match(/^X-Koe: arvo$/gm).length, 2); assert.match(t, /robots\.txt/);
    writeFileSync(tila, '{rikki');
    const e = await hae('https://commons.wikimedia.org/x'); assert.equal(e.code, 1); assert.match(e.out, /^VIRHE oven yhteinen tila ei aukea/); assert.equal(pyynnot.length, 2);
  });
});

// Wikimedian yhteysosoite (OMISTAJAN PÄÄTÖS 24.12.2026 klo 10.22, P-261224-17): vain Wikimedialle, ei koskaan tulosteisiin.
const PALJAS = 'lisenssitarkistus-tyokalu/1.0';
const vuotaa = (t) => /yhteys\+koe|posti\.example/i.test(t);

test('yhteysosoite: Wikimedia saa sen https:llä, muu palvelin ei', async () => {
  await wikimedia(() => ({}), async ({ hae, pyynnot }) => {
    for (const h of ['commons.wikimedia.org', 'upload.wikimedia.org', 'wikimedia.org', 'fi.wikipedia.org', 'www.wikidata.org', 'COMMONS.Wikimedia.org', 'commons.wikimedia.org:443']) {
      pyynnot.length = 0; const r = await hae(`https://${h}/x`); assert.equal(r.code, 0, r.out);
      assert.deepEqual(pyynnot.map((p) => p.ua), [KOETUNNISTE, KOETUNNISTE], h); assert.ok(!vuotaa(r.out));
    }
    for (const h of ['example.org', 'wikimedia.org.example.com', 'eiwikimedia.org', 'wikipedia.org.example.com', 'www.mediawiki.org']) {
      pyynnot.length = 0; const r = await hae(`https://${h}/x`); assert.equal(r.code, 0, r.out);
      assert.deepEqual(pyynnot.map((p) => p.ua), [PALJAS, PALJAS], h);
    }
    pyynnot.length = 0;
    const r = await hae('http://commons.wikimedia.org/x'); assert.equal(r.code, 1); assert.match(r.out, /^KIELLETTY Wikimediasta haetaan vain https/); assert.equal(pyynnot.length, 0);
  });
});

test('yhteysosoite: robots.txt:n ohjaus toiselle palvelimelle vie tavallisen tunnisteen; http-ohjaus Wikimediaan ei lähde', async () => {
  await wikimedia((u) => (u.hostname === 'commons.wikimedia.org' && u.pathname === '/robots.txt' ? { status: 302, otsakkeet: { Location: 'https://muu.example.com/robots.txt' } } : {}), async ({ hae, pyynnot }) => {
    const r = await hae('https://commons.wikimedia.org/x'); assert.equal(r.code, 0, r.out);
    assert.deepEqual(pyynnot.map((p) => [new URL(p.url).hostname, p.ua]), [['commons.wikimedia.org', KOETUNNISTE], ['muu.example.com', PALJAS], ['commons.wikimedia.org', KOETUNNISTE]]);
  });
  await wikimedia((u) => (u.hostname === 'muu.example.com' ? { status: 302, otsakkeet: { Location: 'http://commons.wikimedia.org/robots.txt' } } : {}), async ({ hae, pyynnot }) => {
    const r = await hae('https://muu.example.com/x'); assert.equal(r.code, 1); assert.match(r.out, /vain https/); assert.deepEqual(pyynnot.map((p) => p.ua), [PALJAS]);
  });
});

test('yhteysosoite puuttuu tai ei kelpaa: Wikimediaan ei yhtään pyyntöä eikä varausta, sisältö ei näy; muut palvelimet jatkavat', async () => {
  for (const yhteys of [null, '', '\n', 'ei osoite', `${KOEOSOITE}\nX-Lisa: 1`, `${KOEOSOITE} toinen@posti.example.org`, 'yhteys+koe@posti.example.örg']) {
    await wikimedia(() => ({}), async ({ hae, pyynnot, tila }) => {
      for (const lisa of [[], ['--wikimedia-rajapinta']]) {
        const r = await hae('https://commons.wikimedia.org/w/api.php?action=query', { lisa });
        assert.equal(r.code, 1); assert.match(r.out, /^VIRHE yhteysosoite puuttuu; ei haeta/); assert.ok(!vuotaa(r.out), 'sisältö ei näy'); assert.ok(!existsSync(r.ulos));
      }
      assert.equal(pyynnot.length, 0); assert.ok(!existsSync(tila), 'ei vuoron varausta');
      assert.equal((await hae('https://example.org/x')).code, 0);
    }, yhteys);
  }
  assert.match(readFileSync(TYO, 'utf8'), /^YHTEYS = "\/Users\/Shared\/Claude\/hakuovi\/wikimedia-yhteys\.txt"/m);
});

test('yhteysosoite: rivinvaihto ja välit tiedoston reunoilla eivät päädy otsakkeeseen', async () => {
  await wikimedia(() => ({}), async ({ hae, pyynnot }) => {
    const r = await hae('https://commons.wikimedia.org/x'); assert.equal(r.code, 0, r.out); assert.deepEqual(pyynnot.map((p) => p.ua), [KOETUNNISTE, KOETUNNISTE]);
  }, `  ${KOEOSOITE} \r\n\n`);
});

test('yhteysosoite: palvelimen toistama tunniste peitetään tulosrivistä, lokista, otsakkeista ja 429- ja 503-rungosta', async () => {
  const kaiku = (ua) => {
    const koodattu = (f) => [...KOEOSOITE].map(f).join('');
    return [ua, ua.toUpperCase(), encodeURIComponent(KOEOSOITE), KOEOSOITE.replace('@', '&#64;'), koodattu((m) => `&#x${m.charCodeAt(0).toString(16)};`),
      koodattu((m) => `\\u00${m.charCodeAt(0).toString(16)}`)].join(' ');
  };
  for (const status of [429, 503]) {
    for (const missa of ['/robots.txt', '/x']) {
      await wikimedia((u, q) => (u.pathname === missa ? { status, otsakkeet: { 'X-Kaiku': `${'a'.repeat(40)} ${q.headers['user-agent']}`, 'Retry-After': '10' }, runko: `<p>Ä liikaa: ${kaiku(q.headers['user-agent'])}</p>` } : {}), async ({ hae, tila }) => {
        const o = join(tmp, `kaiku-${status}-${missa.slice(1)}.txt`); const l = `${o}.loki`;
        const r = await hae('https://upload.wikimedia.org/x', { lisa: ['--otsakkeet', o, '--loki', l] });
        const runko = readFileSync(`${r.ulos}.${status}.txt`, 'utf8');
        assert.equal(r.code, 1); assert.match(runko, /Ä liikaa: lisenssitarkistus-tyokalu\/1\.0 \(\[yhteysosoite\]\)/); assert.equal(runko.match(/\[yhteysosoite\]/g).length, 6);
        assert.match(r.out, /\[yhteysosoite\]/); assert.match(readFileSync(o, 'utf8'), /X-Kaiku: a+ lisenssitarkistus-tyokalu\/1\.0 \(\[yhteysosoite\]\)/);
        for (const t of [r.out, runko, readFileSync(o, 'utf8'), readFileSync(l, 'utf8'), readFileSync(tila, 'utf8')]) assert.ok(!vuotaa(t), t);
      });
    }
  }
});

// Rajapinnan virhe koodilla 200 (PT 24.12.2026).
const API = 'https://commons.wikimedia.org/w/api.php?action=query';
const RAJAPINTA = { lisa: ['--wikimedia-rajapinta'] };
const vastaus = (runko, otsakkeet) => (u) => (u.pathname === '/w/api.php' ? { otsakkeet, runko: typeof runko === 'string' ? runko : JSON.stringify(runko) } : {});

test('rajapinnan ruuhkavirhe koodilla 200: VIRHE, tiedostoa ei synny, seis vähintään 15 min kaikilta Wikimedian palvelimilta', async () => {
  const info = 'Search is currently too busy.  Please try again later.';
  const tapaukset = [
    [{ error: { code: 'cirrussearch-too-busy-error', info } }, {}], [{ errors: [{ code: 'ratelimited', text: info }] }, {}],
    [{ error: { code: 'maxlag', info } }, { 'Retry-After': '5' }], ['<?xml version="1.0"?><api/>', { 'MediaWiki-API-Error': 'ratelimited' }],
  ];
  await Promise.all(tapaukset.map(([runko, otsakkeet]) => wikimedia(vastaus(runko, otsakkeet), async ({ hae, pyynnot, tila }) => {
    const r = await hae(API, RAJAPINTA); const alku = Date.now() / 1000;
    assert.equal(r.code, 1, r.out); assert.match(r.out, /^VIRHE rajapinnan ruuhka, sama kuin HTTP 429: (cirrussearch-too-busy-error|ratelimited|maxlag).*; seis .* asti kaikilta sessioilta; ei kierretä$/);
    assert.ok(!existsSync(r.ulos)); const { asti } = luetila(tila)._seis.wikimedia;
    assert.ok(asti - alku > 880 && asti - alku < 910, `seis ${asti - alku} s`);
    const n = pyynnot.length; const e = await hae('https://upload.wikimedia.org/kuva.jpg');
    assert.equal(e.code, 1); assert.match(e.out, /KIELLETTY seis-aika .*commons\.wikimedia\.org vastasi (cirrus|ratelimited|maxlag)/); assert.equal(pyynnot.length, n);
  })));
});

test('muu rajapintavirhe: VIRHE ilman seis-aikaa; oikea vastaus ja muu polku ennallaan', async () => {
  await Promise.all([
    wikimedia(vastaus({ error: { code: 'badvalue', info: 'Unrecognized value' } }), async ({ hae, tila }) => {
      const r = await hae(API, RAJAPINTA); assert.equal(r.code, 1); assert.equal(r.out, 'VIRHE rajapinta: badvalue: Unrecognized value');
      assert.ok(!existsSync(r.ulos)); assert.equal(luetila(tila)._seis, undefined);
    }),
    // error muualla kuin ylimmällä tasolla ei ole virhe, eikä tiedoston sivua tulkita
    wikimedia(vastaus({ query: { pages: { 1: { title: 'error', error: 'x' } } }, warnings: { main: {} } }), async ({ hae }) => {
      const r = await hae(API, RAJAPINTA); assert.equal(r.code, 0, r.out); assert.match(r.out, /^OK /); assert.ok(existsSync(r.ulos));
    }),
    wikimedia(() => ({}), async ({ hae }) => { const r = await hae(API, RAJAPINTA); assert.equal(r.code, 0, r.out); }),
    wikimedia((u) => (u.pathname === '/wiki/x.json' ? { runko: '{"error":{"code":"ratelimited"}}' } : {}), async ({ hae }) => {
      const r = await hae('https://commons.wikimedia.org/wiki/x.json'); assert.equal(r.code, 0, r.out);
    }),
  ]);
});

// Pysyvä seis 403:sta (PT 24.12.2026): Britannica vastasi 403, ja ovi haki silti 5 sivua lisää.
test('403: pysyvä seis koko sivustolle kaikilta sessioilta, ei vanhene; muut sivustot jatkavat; avaus vaatii luvan ja jää tilaan', async () => {
  await wikimedia((u) => (u.pathname === '/kielletty' ? { status: 403, runko: '<p>Forbidden</p>' } : {}), async ({ hae, pyynnot, tila }) => {
    const r = await hae('https://www.britannica.com/kielletty', { seis: 0 });
    assert.equal(r.code, 1); assert.match(r.out, /^VIRHE HTTP 403.*; pysyvä seis kaikilta sessioilta, vain PT avaa/); assert.ok(!existsSync(r.ulos));
    const t = luetila(tila); t._pysyva['britannica.com'].klo -= 400 * 86400; writeFileSync(tila, JSON.stringify(t));   // yli vuosi sitten: ei vanhene
    const n = pyynnot.length;
    for (const u of ['https://www.britannica.com/toinen', 'https://britannica.com/', 'https://WWW.Britannica.com:443/x', 'http://www.britannica.com/x']) {
      const e = await hae(u, { seis: 0 }); assert.equal(e.code, 1, u); assert.match(e.out, /^KIELLETTY pysyvä seis: www\.britannica\.com vastasi 403 .*vain PT avaa, ei kierretä$/, u);
    }
    assert.equal(pyynnot.length, n, 'suljetulta sivustolta ei pyydetä edes robots.txt:tä');
    for (const u of ['https://eibritannica.com/x', 'https://fi.wikipedia.org/wiki/x']) assert.equal((await hae(u)).code, 0, u);

    const avaa = (...a) => hae('--avaa-pysyva-seis', { ulos: a[0], lisa: a.slice(1) });
    for (const a of [['www.britannica.com'], ['www.britannica.com', '--lupa', ' '], ['https://www.britannica.com/x', '--lupa', 'PT']]) assert.equal((await avaa(...a)).code, 2, a.join(' '));
    assert.equal((await hae('https://www.britannica.com/toinen')).code, 1);
    const ok = await avaa('www.britannica.com', '--lupa', 'PT 24.12. klo 12: koe'); assert.equal(ok.code, 0, ok.out);
    assert.equal((await avaa('www.britannica.com', '--lupa', 'PT')).code, 1);   // ei enää suljettu
    assert.deepEqual(luetila(tila)._avatut.map((x) => [x.host, x.koodi, x.lupa]), [['www.britannica.com', 403, 'PT 24.12. klo 12: koe']]);
    assert.equal((await hae('https://www.britannica.com/toinen')).code, 0);
  });
});

test('403: Wikimedia sulkeutuu yhtenä; robots.txt:n 403, 404 ja Panoramaxin kuvapalvelin eivät sulje sivustoa', async () => {
  const S3 = 'panoramax-storage-public-fast.s3.gra.perf.cloud.ovh.net';
  await Promise.all([
    wikimedia((u) => (u.pathname === '/kuva.jpg' ? { status: 403 } : {}), async ({ hae, pyynnot }) => {
      assert.match((await hae('https://upload.wikimedia.org/kuva.jpg')).out, /pysyvä seis/); const n = pyynnot.length;
      assert.match((await hae('https://fi.wikipedia.org/wiki/x')).out, /^KIELLETTY pysyvä seis: upload\.wikimedia\.org/); assert.equal(pyynnot.length, n);
    }),
    wikimedia((u) => ({ status: u.pathname === '/robots.txt' && u.hostname !== 'puuttuu.example' ? 403 : u.pathname === '/robots.txt' ? 200 : u.pathname === '/x' ? 404 : 403 }), async ({ hae, tila }) => {
      assert.match((await hae('https://robots.example/x')).out, /^KIELLETTY robots\.txt/); assert.match((await hae('https://puuttuu.example/x')).out, /^VIRHE HTTP 404/);
      const e = await hae(`https://${S3}/kuva.jpg`); assert.equal(e.code, 1); assert.match(e.out, /^VIRHE HTTP 403/); assert.doesNotMatch(e.out, /pysyvä/);
      assert.equal(luetila(tila)._pysyva, undefined);
    }),
  ]);
});

// KIELTO, YHTEYSVIRHE JA VIALLINEN OSOITE ERIKSEEN (PT 24.12.2026, KK 19.42). Ei verkkoa: sama ajuri kuin yllä.
const KATKAISU = { RemoteDisconnected: (q) => q.socket.destroy(), IncompleteRead: (q, s) => { s.writeHead(200, { 'Content-Length': '999' }); s.write('User-agent: *\n'); setTimeout(() => q.socket.destroy(), 50); } };

test('robots.txt: yhteysvirhe on VIRHE, sivulta ei haeta mitään; yksi uusi yritys vasta tauon jälkeen, sitten vain PT avaa', async () => {
  for (const [laji, katko] of Object.entries(KATKAISU)) {
    let poikki = true;
    await wikimedia((u, q, s) => { if (poikki && u.pathname === '/robots.txt') { katko(q, s); return { ohita: true }; } return {}; }, async ({ hae, pyynnot, tila }) => {
      const r = await hae('https://katko.example/x', { seis: 900 });
      assert.equal(r.code, 1); assert.match(r.out, new RegExp(`^VIRHE robots\\.txt ei auennut \\(${laji}\\); sivulta ei haettu mitään, yksi uusi yritys`)); assert.ok(!existsSync(r.ulos));
      const e = await hae('https://katko.example/toinen'); assert.equal(e.code, 1); assert.match(e.out, /^VIRHE robots\.txt ei auennut .*yksi uusi yritys/);
      assert.deepEqual(pyynnot.map((p) => p.url), ['https://katko.example/robots.txt'], 'ennen taukoa ei pyyntöä');
      assert.equal((await hae('https://muu.example/x')).code, 1);   // muu palvelin: oma laskuri
      const t = luetila(tila); assert.equal(t._yhteys['katko.example'].n, 1); t._yhteys['katko.example'].asti = 0; writeFileSync(tila, JSON.stringify(t));
      const n = pyynnot.length; const k = await hae('https://katko.example/x'); assert.match(k.out, /^VIRHE .*toinen kerta, ei uutta yritystä/); assert.equal(pyynnot.length, n + 1);
      const l = luetila(tila); l._yhteys['katko.example'].asti = 0; writeFileSync(tila, JSON.stringify(l)); poikki = false;
      const m = await hae('https://katko.example/x'); assert.equal(m.code, 1); assert.match(m.out, /^VIRHE .*kahdella yrityksellä.*vain PT avaa/); assert.equal(pyynnot.length, n + 1);
      const a = await hae('--avaa-pysyva-seis', { ulos: 'katko.example', lisa: ['--lupa', 'PT koe'] }); assert.equal(a.code, 0, a.out);
      assert.equal((await hae('https://katko.example/x')).code, 0); assert.equal(luetila(tila)._yhteys['katko.example'], undefined);
    });
  }
});

test('robots.txt: onnistunut uusi yritys nollaa laskurin; URLError ja aikakatkaisu ovat yhteysvirheitä; kielto ei kirjaudu yhteysvirheeksi', async () => {
  let poikki = true;
  await wikimedia((u, q) => { if (poikki && u.pathname === '/robots.txt') { q.socket.destroy(); return { ohita: true }; } return u.hostname === 'kielto.example' ? { status: 403 } : {}; }, async ({ hae, tila }) => {
    await hae('https://katko.example/x', { seis: 0 }); poikki = false;
    assert.equal((await hae('https://katko.example/x')).code, 0); assert.deepEqual(luetila(tila)._yhteys, {});
    assert.match((await hae('https://kielto.example/x')).out, /^KIELLETTY robots\.txt antoi HTTP 403/); assert.deepEqual(luetila(tila)._yhteys, {});
  });
  const koe = `import importlib.util, sys, urllib.error
s = importlib.util.spec_from_file_location('h', ${JSON.stringify(TYO)}); h = importlib.util.module_from_spec(s); s.loader.exec_module(h)
h.TILA = sys.argv[1]; haut = []
for i, e in enumerate([urllib.error.URLError(ConnectionRefusedError(61, 'x')), TimeoutError('timed out'), ValueError('muu')]):
    def pyyda(url, host, viive=0): haut.append(url); raise e
    h.pyyda = pyyda
    print(h._aja(f'https://${'p{i}'}.example/x', sys.argv[1] + '.ulos', False, False)[1])
h.pyyda = lambda url, host, viive=0: (_ for _ in ()).throw(TimeoutError())
print(h._aja('https://' + h.PANORAMAX_S3 + '/x', sys.argv[1] + '.ulos', False, False)[1]); print(len(haut))`;
  const rivit = execFileSync('python3', ['-I', '-B', '-c', koe, join(tmp, `yv-${tiloja += 1}.json`)], { encoding: 'utf8' }).trim().split('\n');
  assert.match(rivit[0], /^VIRHE robots\.txt ei auennut \(URLError: ConnectionRefusedError\)/); assert.match(rivit[1], /^VIRHE robots\.txt ei auennut \(TimeoutError\)/);
  assert.match(rivit[2], /^KIELLETTY robots\.txt ei auennut \(ValueError\)/); assert.match(rivit[3], /^VIRHE robots\.txt ei auennut/, 'Panoramaxin poikkeus ei koske yhteysvirhettä');
  assert.equal(rivit[4], '3', 'vain robots.txt:n pyynnöt, ei sivua');
});

test('viallinen osoite on käyttövirhe (koodi 2) ennen verkkoa', async () => {
  await wikimedia(() => ({}), async ({ hae, pyynnot, tila }) => {
    for (const u of ['"https://a.example/x"', "'https://a.example/x'", 'https://a.example/x"', '”https://a.example/x”', ' https://a.example/x', 'a.example/x', 'ftp://a.example/x', 'https://', 'https:///x', 'https://a.example:portti/x', 'https://[a.example/x', 'https://a b.example/x', 'https://a.example/x\ny']) {
      const r = await hae(u); assert.equal(r.code, 2, `${u}: ${r.out}`); assert.match(r.out, /^VIRHE käyttö: viallinen osoite/, u); assert.ok(!existsSync(r.ulos));
    }
    assert.equal(pyynnot.length, 0); assert.ok(!existsSync(tila));
    for (const u of ["https://a.example/L'Arc_d'Or'", 'https://a.example/Kahvila "Rotonde" 1.jpg', 'https://ä.example/Hôtel']) assert.equal((await hae(u)).code, 0, u);
  });
});
