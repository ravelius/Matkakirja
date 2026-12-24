// Wikimedia-haut kulkevat vain haku-ovesta tools/hae-robots.py (PT 24.12.2026): yksi pyyntö kerrallaan, 8 s:n väli ja kaikille
// yhteinen tauko 429:n jälkeen. Tämä testi estää UUDET suorat haut tools/-kansiossa ja työnkuluissa. Vanhat on lueteltu VANHAT-listassa: niitä ei
// ajeta ennen siirtoa oveen, ja siirretty työkalu poistetaan listalta (testi kaatuu, kunnes rivi on poissa). Listaan ei lisätä.
// Siirto: robotsOvi tai oviJson tiedostosta tools/hae-viitekuvat.mjs, Pythonissa ja komentorivillä suoraan tools/hae-robots.py.
// Raja: testi näkee tiedoston, jossa on sekä suora verkkokutsu että Wikimedian palvelun nimi. Osoite, joka tulee vain
// argumenttina tai toisesta tiedostosta, jää näkemättä.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { extname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const JUURI = fileURLToPath(new URL('..', import.meta.url));
const SKRIPTIT = new Set(['.mjs', '.js', '.cjs', '.ts', '.py', '.sh', '.zsh', '.bash']);
const WIKIMEDIA = /wikimedia|wikipedia|wikidata|mediawiki|wikisource|wiktionary|wikivoyage|wikibooks|wikiquote|wikinews|wikiversity|wikifunctions/i;
const VERKKO = /\bfetch\b|\bhttps?\.(get|request)\(|\b(axios|undici|httpx|aiohttp|pycurl|urllib3)\b|\burllib\.request\b|\burlopen\b|\burlretrieve\b|\brequests\.(get|post|head|request|Session)\b|\bhttp\.client\b|\bcurl\b|\bwget\b/;

/** Syyt, joiden vuoksi tiedosto ei kuulu sääntöön. */
const POIKKEUKSET = [
  [/^tools\/hae-robots\.py$/, 'haku-ovi itse'],
  [/^tools\/pollo\/worker\.js$/, 'tuotantopalvelin, ei aja tällä koneella'],
  [/^tools\/peilaa-media\.mjs$/, 'curl vain äänille, Wikimedia ovesta: tests/peilaus-tauko.test.mjs ajaa työkalun ja valvoo curlin osoitteet'],
  [/^tools\/vienti\/tarkista-media\.mjs$/, 'kysyy vain ämpäristä ja omista osoitteista: tests/tarkista-media.test.mjs ajaa työkalun ja valvoo osoitteet'],
  [/^tools\/savuk(e-|keet\/)/, 'selaintesti: fetch välittää sivun omat pyynnöt'],
];

const VANHAT = `
tools/aanilahteet.mjs
tools/astronaut/ehdokkaat.mjs
tools/fetch-flags.mjs
tools/fetch-photos.mjs
tools/hae-commons-tekijat.mjs
tools/hae-commons.mjs
tools/hae-kaupunkiaanet.mjs
tools/hae-kielet.mjs
tools/hae-leviaminen.mjs
tools/hae-maatunnukset.mjs
tools/hae-musiikkinaytteet.mjs
tools/hae-muuttoliike.mjs
tools/hae-saa-asemat.mjs
tools/hae-tahdet.mjs
tools/hae-vuorikuvat.mjs
tools/historiakuvat/kuva.py
tools/kirjoita-kuvakortit.mjs
tools/kirjoita-maatiedot.mjs
tools/lisaa-kuvapinoon.mjs
tools/lisaa-tekijat.mjs
tools/oppaan-kuvat-taulu.py
tools/oppaan-kuvat.mjs
tools/pollo/tee-opas-kuvat.mjs
tools/sisalto/kaupunkikeskustat.mjs
tools/sisalto/kohdesijainnit.mjs
tools/sisalto/kohdetunnisteet.mjs
tools/sisalto/tarkeys.mjs
tools/tarkista-historia.mjs
tools/tarkista-kuvaiat.mjs
tools/tarkista-kuvakoot.mjs
tools/tarkista-kuvatiedostot.mjs
tools/tarkista-lainaukset.mjs
tools/tarkista-laudan-pisteet.mjs
tools/tarkista-tekijat.mjs
tools/tarkista-vuorikuvat.mjs
tools/tarkista-wikit.mjs
tools/taydenna-kaupungit.mjs
tools/tee-kuvataulu.py
tools/tee-maakuntavektorit.mjs
tools/vienti/hae-asukkaat.mjs
`.trim().split('\n');

/** Koodi ilman kommentteja ja selainajojen estorivejä (sivu.route(/wikimedia/, … abort())). Merkkijonojen osoitteet säilyvät: kommentti alkaa rivin alusta tai välilyönnin jälkeen. */
const koodi = (nimi, teksti) => (/\.(py|z?sh|bash|ya?ml)$/.test(nimi)
  ? teksti.replace(/^\s*#.*$/gm, '')
  : teksti.replace(/^\s*\/\*[\s\S]*?\*\//gm, '').replace(/(^|\s)\/\/.*$/gm, '$1').replace(/^.*\.route\(.*\babort\(.*$/gm, ''));

function suoraHaku(nimi, teksti) {
  if (POIKKEUKSET.some(([malli]) => malli.test(nimi))) return false;
  const k = koodi(nimi, teksti);
  return WIKIMEDIA.test(k) && VERKKO.test(k);
}

function* skriptit(kansio) {
  for (const e of readdirSync(kansio, { withFileTypes: true })) {
    if (e.name === 'node_modules') continue;
    const polku = join(kansio, e.name);
    if (e.isDirectory()) yield* skriptit(polku);
    else if (SKRIPTIT.has(extname(e.name))) yield polku;
  }
}

test('tools/-kansiossa ei ole uusia suoria Wikimedia-hakuja, ja siirretty työkalu on poissa listalta', () => {
  const suorat = [...skriptit(join(JUURI, 'tools'))]
    .map((polku) => [relative(JUURI, polku).split(sep).join('/'), polku])
    .filter(([nimi, polku]) => suoraHaku(nimi, readFileSync(polku, 'utf8'))).map(([nimi]) => nimi);
  const uudet = suorat.filter((n) => !VANHAT.includes(n));
  assert.deepEqual(uudet, [], `Suora Wikimedia-haku oven ohi: käytä haku-ovea tools/hae-robots.py (ohje tämän testin alussa):\n${uudet.join('\n')}`);
  const siirretyt = VANHAT.filter((n) => !suorat.includes(n));
  assert.deepEqual(siirretyt, [], `Ei enää suoraa hakua: poista rivit VANHAT-listalta:\n${siirretyt.join('\n')}`);
});

/** Työnkulut, joissa osuma ei ole haku. */
const KULKUPOIKKEUKSET = new Set(['generoi-ihmeet.yml']);   // Wikipedia vain kommentissa, fetch menee kuvageneraattoriin

test('työnkuluissa ei ole suoria Wikimedia-hakuja eikä VANHAT-listan työkalujen ajoja', () => {
  const kansio = join(JUURI, '.github/workflows');
  const kulut = readdirSync(kansio).filter((n) => /\.ya?ml$/.test(n)).map((n) => [n, readFileSync(join(kansio, n), 'utf8')]);
  assert.deepEqual(kulut.filter(([n, t]) => !KULKUPOIKKEUKSET.has(n) && suoraHaku(n, t)).map(([n]) => n), []);
  const ajot = kulut.flatMap(([n, t]) => VANHAT.filter((v) => koodi(n, t).includes(v)).map((v) => `${n}: ${v}`));
  assert.deepEqual(ajot, []);
});

test('tunnistin löytää suoran haun ja ohittaa oven, kommentit ja muut palvelimet', () => {
  for (const [nimi, teksti] of [
    ['tools/a.mjs', "const v = await fetch('https://commons.wikimedia.org/w/api.php?action=query');"],
    ['tools/a.mjs', "const hae = globalThis.fetch;\nhae(`https://${kieli}.wikipedia.org/w/api.php`);"],
    ['tools/a.mjs', "execFileSync('curl', ['-s', 'https://www.wikidata.org/w/api.php']);"],
    ['tools/a.mjs', "https.get('https://upload.wikimedia.org/x.jpg');"],
    ['tools/a.py', "API = 'https://commons.wikimedia.org/w/api.php'\nurllib.request.urlopen(API)"],
    ['tools/a.sh', 'curl -s https://fi.wikipedia.org/wiki/Oulu'],
    ['nouda.yml', '      - run: |\n          curl -sSL "https://commons.wikimedia.org/wiki/Special:FilePath/x.jpg"'],
  ]) assert.ok(suoraHaku(nimi, teksti), teksti);
  for (const [nimi, teksti] of [
    ['tools/a.mjs', "import { oviJson } from './hae-viitekuvat.mjs';\noviJson('https://commons.wikimedia.org/w/api.php?action=query');"],
    ['tools/a.mjs', "/*\n * Lähde: Wikipedia\n */\n// commons.wikimedia.org\nawait fetch('https://api.openai.com/v1');"],
    ['tools/a.mjs', "const LAHDE = 'https://fi.wikipedia.org/wiki/Oulu'; // ennen fetch"],
    ['tools/a.py', "# Wikipedia\nurllib.request.urlopen('https://data.geopf.fr/x')"],
    ['tools/a.mjs', "await sivu.route(/wikimedia\\.org/, (r) => r.abort());\nawait fetch('http://localhost:8000/');"],
    ['tools/a.sh', 'python3 -I tools/hae-robots.py https://fi.wikipedia.org/wiki/Oulu ulos.html'],
    ['tools/savukkeet/savuke-a.mjs', "fetch('https://commons.wikimedia.org/x')"],
  ]) assert.ok(!suoraHaku(nimi, teksti), teksti);
});
