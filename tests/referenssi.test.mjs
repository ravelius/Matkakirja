/*
 * REFERENSSI-TYÖKALUN TESTIT (RT1, 23.11.2026). Ei verkkoa: ovi on valekone, joka vastaa samalla rajapinnalla
 * kuin tools/hae-robots.py (ok + viesti) ja kirjoittaa vastauksen annettuun tiedostoon.
 *   M3: NC, ND ja tuntematon lisenssi hylätään; 429 → odotus ja uusi yritys; toinen ajo ei tee verkkopyyntöjä.
 *   M4: pyyntöjen tunniste ilman sähköpostia; kaikki verkko oven kautta.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

// CI ajaa testit ilman npm installia: sharpia vaativat testit ohitetaan, jos sharp puuttuu (sama kuin nostokuva-tyokalu.test.mjs).
// tools/referenssi.mjs tuo sharpin, joten sekin ladataan vasta, kun sharp löytyy.
const sharp = await import('sharp').then((m) => m.default).catch(() => null);
const {
  luoKonteksti, lisaa, ehdota, tauluKomento, rinnakkain, asetaRuutu, lueTaulu, laskeK2K3, deltaE, kattavuus, tauluMd,
  KUVAN_PITKA_SIVU, ARKIN_LEVEYS, ODOTUKSET_S,
} = sharp ? await import('../tools/referenssi.mjs') : {};
const testiSharpilla = (nimi, f) => test(nimi, { skip: sharp ? false : 'sharp puuttuu' }, f);

const TUNNUS = 'pariisi/pollari';

async function jpeg(w, h) {
  return sharp({ create: { width: w, height: h, channels: 3, background: '#7a6a55' } })
    .composite([{ input: await sharp({ create: { width: Math.round(w / 8), height: Math.round(h / 2), channels: 3, background: '#222' } }).png().toBuffer(), left: Math.round(w * 0.4), top: Math.round(h * 0.3) }])
    .jpeg().toBuffer();
}

/** Valekone: API-vastaukset tiedostonimen mukaan, kuvat osoitteen mukaan; kirjaa kaikki kutsut. */
function valeovi(tiedostot, { ensin429 = 0 } = {}) {
  const kutsut = [];
  let virheita = ensin429;
  const ovi = async (url, ulos, { wmf }) => {
    kutsut.push({ url, wmf });
    if (virheita > 0) { virheita -= 1; return { ok: false, viesti: 'VIRHE HTTP 429; ei kierretä' }; }
    if (url.includes('/w/api.php')) {
      const nimi = decodeURIComponent((/titles=([^&]+)/.exec(url) ?? [])[1] ?? '');
      const lista = nimi ? [tiedostot[nimi]].filter(Boolean) : Object.values(tiedostot);
      const pages = Object.fromEntries(lista.map((t, i) => [String(i + 1), {
        title: t.title,
        imageinfo: [{
          width: t.w, height: t.h, url: `https://upload.test/${encodeURIComponent(t.title)}`, thumburl: `https://thumb.test/${encodeURIComponent(t.title)}`,
          descriptionurl: `https://commons.wikimedia.org/wiki/${encodeURIComponent(t.title)}`,
          extmetadata: { License: { value: t.lisenssiTunnus ?? '' }, LicenseShortName: { value: t.lisenssi }, Artist: { value: `<a href="x">${t.tekija}</a>` }, DateTimeOriginal: { value: '2019-05-04' } },
        }],
      }]));
      writeFileSync(ulos, JSON.stringify(nimi && !lista.length ? { query: { pages: { '-1': { title: nimi, missing: '' } } } } : { query: { pages } }));
      return { ok: true, viesti: `OK ${url.length} tavua` };
    }
    writeFileSync(ulos, await jpeg(1280, 960));
    return { ok: true, viesti: 'OK 1000 tavua' };
  };
  return { ovi, kutsut };
}

function tyo(tiedostot, valinnat) {
  const kansio = mkdtempSync(join(tmpdir(), 'referenssi-'));
  const v = valeovi(tiedostot, valinnat);
  const odotukset = [];
  const lokit = [];
  const ctx = luoKonteksti({
    kuvajuuri: join(kansio, 'kuvat'), tekstijuuri: join(kansio, 'tekstit'), ovi: v.ovi,
    odota: async (ms) => { odotukset.push(ms); }, log: (r) => lokit.push(r), tama: () => new Date('2026-11-23T18:40:00Z'),
  });
  return { ctx, kansio, v, odotukset, lokit };
}

const KUVA = { title: 'File:Potelet Paris 1.jpg', w: 3000, h: 2000, lisenssi: 'CC BY-SA 4.0', lisenssiTunnus: 'cc-by-sa-4.0', tekija: 'Maija Meikäläinen' };

testiSharpilla('M3: NC, ND ja tuntematon lisenssi hylätään eikä kuvaa ladata', async () => {
  for (const [lisenssi, tunnus] of [['CC BY-NC 4.0', 'cc-by-nc-4.0'], ['CC BY-ND 2.0', 'cc-by-nd-2.0'], ['Tuntematon outo teksti', '']]) {
    const t = tyo({ 'File:Huono.jpg': { ...KUVA, title: 'File:Huono.jpg', lisenssi, lisenssiTunnus: tunnus } });
    await assert.rejects(() => lisaa(t.ctx, TUNNUS, 'File:Huono.jpg', { rooli: 'edestä' }), /HYLÄTTY.*lisenssi ei kelpaa/);
    assert.equal(t.v.kutsut.filter((k) => !k.url.includes('/w/api.php')).length, 0, `kuvaa ei saa ladata (${lisenssi})`);
    assert.ok(!existsSync(join(t.ctx.tekstit, TUNNUS, 'taulu.json')), 'taulua ei kirjoiteta hylätystä kuvasta');
  }
});

testiSharpilla('hyväksytty kuva: tekijä ja lisenssi kirjataan, pidempi sivu ≤ 1600 px, sha256 täsmää', async () => {
  const t = tyo({ [KUVA.title]: KUVA });
  const k = await lisaa(t.ctx, TUNNUS, KUVA.title, { rooli: 'edesta' });
  assert.equal(k.rooli, 'edestä');
  assert.equal(k.tekija, 'Maija Meikäläinen');
  assert.equal(k.lisenssi, 'CC BY-SA 4.0');
  assert.ok(Math.max(k.leveys, k.korkeus) <= KUVAN_PITKA_SIVU);
  const tsv = readFileSync(join(t.ctx.tekstit, TUNNUS, 'LAHTEET.tsv'), 'utf8');
  assert.match(tsv, /Maija Meikäläinen\tCC BY-SA 4\.0\thttps:\/\/commons\.wikimedia\.org\/wiki\//);
  const { createHash } = await import('node:crypto');
  const tallessa = readFileSync(join(t.ctx.kuvat, TUNNUS, k.tiedosto));
  assert.equal(createHash('sha256').update(tallessa).digest('hex'), k.sha256);
  assert.ok(t.v.kutsut.find((c) => c.wmf), 'rajapintakutsu kulkee lipulla --wikimedia-rajapinta');
});

testiSharpilla('M3: 429 → odotus (30 s) ja uusi yritys', async () => {
  const t = tyo({ [KUVA.title]: KUVA }, { ensin429: 2 });
  const k = await lisaa(t.ctx, TUNNUS, KUVA.title, { rooli: 'sivulta' });
  assert.equal(k.id, 'k1');
  assert.deepEqual(t.odotukset, [ODOTUKSET_S[0] * 1000, ODOTUKSET_S[1] * 1000]);
  assert.match(t.lokit.join('\n'), /HTTP 429.*odotetaan 30 s/);
});

testiSharpilla('M3: kielto (robots) ei johda uusintaan', async () => {
  const t = tyo({});
  t.ctx.ovi = async () => ({ ok: false, viesti: 'KIELLETTY robots.txt estää polun' });
  await assert.rejects(() => lisaa(t.ctx, TUNNUS, 'File:X.jpg', { rooli: 'edestä' }), /KIELLETTY/);
  assert.deepEqual(t.odotukset, []);
});

testiSharpilla('M3: toinen ajo ei tee verkkopyyntöjä (välimuisti ja pyyntöloki)', async () => {
  const t = tyo({ [KUVA.title]: KUVA, 'File:Toinen.jpg': { ...KUVA, title: 'File:Toinen.jpg', tekija: 'Pekka P' } });
  await ehdota(t.ctx, TUNNUS, 'Category:Traffic bollards in Paris', { n: 2 });
  await lisaa(t.ctx, TUNNUS, KUVA.title, { rooli: 'edestä' });
  const loki = join(t.ctx.kuvat, 'pyynnot.log');
  const rivit1 = readFileSync(loki, 'utf8').trim().split('\n').length;
  assert.ok(rivit1 >= 3);
  // Uusi konteksti, sama välimuisti: sama ehdota ja sama lisaa; lisaa vastaa "jo taulussa".
  const t2 = luoKonteksti({ kuvajuuri: t.ctx.kuvat, tekstijuuri: t.ctx.tekstit, ovi: async () => { throw new Error('VERKKOON EI SAA MENNÄ'); }, log: () => {} });
  await ehdota(t2, TUNNUS, 'Category:Traffic bollards in Paris', { n: 2 });
  await lisaa(t2, TUNNUS, KUVA.title, { rooli: 'edestä' });
  assert.equal(t2.pyyntoja, 0);
  assert.equal(readFileSync(loki, 'utf8').trim().split('\n').length, rivit1, 'pyyntölokiin ei tule rivejä');
  // Myös poistettu taulu-merkintä: kuva ja rajapinnan vastaus ovat välimuistissa.
  const ctx3 = luoKonteksti({ kuvajuuri: t.ctx.kuvat, tekstijuuri: join(t.kansio, 'tekstit2'), ovi: async () => { throw new Error('VERKKOON EI SAA MENNÄ'); }, log: () => {} });
  await lisaa(ctx3, TUNNUS, KUVA.title, { rooli: 'edestä' });
  assert.equal(ctx3.pyyntoja, 0);
});

testiSharpilla('M4: yleinen tunniste ilman sähköpostia ja kaikki verkko oven kautta', () => {
  const robots = readFileSync(new URL('../tools/hae-robots.py', import.meta.url), 'utf8');
  const ua = robots.split('\n').find((r) => r.startsWith('UA ='));
  const lahde = readFileSync(new URL('../tools/referenssi.mjs', import.meta.url), 'utf8');
  const sposti = /[\w.+-]+@[\w-]+\.[\w.]+/;
  assert.ok(ua && !sposti.test(ua), 'oven tunniste ilman sähköpostia');
  assert.ok(!sposti.test(lahde), 'työkalussa ei sähköpostia');
  assert.ok(!/\bfetch\(/.test(lahde), 'referenssi ei hae verkosta suoraan, vain oven kautta');
  assert.match(lahde, /hae-robots\.py/);
  assert.match(lahde, /--wikimedia-rajapinta/);
});

testiSharpilla('M1: taulu tuottaa arkin (≥3 valokuvaa, tekijä ja lisenssi alla) ja TAULU.md:n', async () => {
  const kuvat = {};
  for (let i = 1; i <= 3; i += 1) kuvat[`File:P${i}.jpg`] = { ...KUVA, title: `File:P${i}.jpg`, tekija: `Kuvaaja ${i}`, lisenssi: i === 2 ? 'CC0' : 'CC BY 4.0', lisenssiTunnus: i === 2 ? 'cc0' : 'cc-by-4.0' };
  const t = tyo(kuvat);
  for (const [i, n] of Object.keys(kuvat).entries()) await lisaa(t.ctx, TUNNUS, n, { rooli: ['edestä', 'sivulta', 'kadulla-10'][i] });
  const r = await tauluKomento(t.ctx, TUNNUS);
  assert.equal(r.kuvia, 3);
  const meta = await sharp(r.arkki).metadata();
  assert.ok(meta.width <= ARKIN_LEVEYS, `arkin leveys ${meta.width}`);
  const md = readFileSync(r.md, 'utf8');
  for (const i of [1, 2, 3]) assert.match(md, new RegExp(`Kuvaaja ${i} · `));
  assert.match(t.lokit.join('\n'), /K1 Näkyykö/);
});

testiSharpilla('M2: rinnakkaiskuvan osa on molemmissa puoliskoissa samankorkuinen ±10 %', async () => {
  const t = tyo({ [KUVA.title]: KUVA });
  await lisaa(t.ctx, TUNNUS, KUVA.title, { rooli: 'edestä', ruutu: '500,280,160,480' });
  const peli = join(t.kansio, 'peli.png');
  writeFileSync(peli, await sharp({ create: { width: 2752, height: 2064, channels: 3, background: '#99aa88' } }).png().toBuffer());
  const ilman = await rinnakkain(t.ctx, TUNNUS, peli, { peliruutu: '1200,900,60,300' });
  assert.equal(ilman.eroProsenttia, null, 'ilman kohteen korkeutta eroa ei väitetä mitatuksi');
  const r = await rinnakkain(t.ctx, TUNNUS, peli, { peliruutu: '1200,900,60,300', kohdeValo: 470, kohdePeli: 295 });
  assert.ok(r.eroProsenttia <= 10, `ero ${r.eroProsenttia}`);
  const yli = await rinnakkain(t.ctx, TUNNUS, peli, { peliruutu: '1200,900,60,300', kohdeValo: 470, kohdePeli: 200 });
  assert.ok(yli.eroProsenttia > 10, `ero ${yli.eroProsenttia}`);
  assert.ok(Math.abs(r.valo - r.peli) / r.valo <= 0.1);
  const meta = await sharp(r.polku).metadata();
  assert.equal(meta.width, 2 * 640 + 8);
  assert.ok((await sharp(r.katselu).metadata()).width <= ARKIN_LEVEYS);
  await assert.rejects(() => rinnakkain(t.ctx, TUNNUS, peli, {}), /--peliruutu/);
  // kohteen_ruutu puuttuu → selvä virhe
  const t2 = tyo({ [KUVA.title]: KUVA });
  await lisaa(t2.ctx, TUNNUS, KUVA.title, { rooli: 'edestä' });
  await assert.rejects(() => rinnakkain(t2.ctx, TUNNUS, peli, { peliruutu: '1,1,10,10' }), /kohteen_ruutu/);
  asetaRuutu(t2.ctx, TUNNUS, 'k1', '10,10,100,200');
  assert.deepEqual(lueTaulu(t2.ctx, TUNNUS).kuvat[0].kohteen_ruutu, { x: 10, y: 10, w: 100, h: 200 });
});

testiSharpilla('K2 ja K3 lasketaan kortista ja taulusta', () => {
  const taulu = {
    mitat: [{ nimi: 'korkeus', arvo: 1000, yksikko: 'mm', kortti_avain: 'korkeus' }, { nimi: 'halkaisija', arvo: 114, yksikko: 'mm', kortti_avain: 'leveys' }],
    varit: [{ nimi: 'runko', srgb: '#4a3a2c' }], kortti: { laji: 'potelet', yksikko: 'm', vari: { runko: '#4a3a2e' } },
  };
  const hyva = laskeK2K3(taulu, { mitat: { korkeus: 1.02, leveys: 0.116 } });
  assert.match(hyva.k2, /^KYLLÄ/);
  assert.match(hyva.k3, /^KYLLÄ/);
  assert.match(laskeK2K3(taulu, { mitat: { korkeus: 1.3, leveys: 0.116 } }).k2, /^EI/);
  assert.match(laskeK2K3({ mitat: [], varit: [] }, null).k2, /EI VOITU LASKEA/);
  assert.ok(deltaE([0, 0, 0], [255, 255, 255]) > 90);
  assert.equal(Math.round(deltaE([10, 20, 30], [10, 20, 30])), 0);
});

testiSharpilla('TAULU.md näyttää hyväksynnän sekä merkkijonona (palautus.zsh) että oliona', () => {
  const pohja = { taso: 'pariisi', laji: 'x', nimi: 'x', tuntomerkit: [], mitat: [], varit: [], kuluma: [], sijoitus: [], kuvat: [], ei_tiedeta: [] };
  assert.match(tauluMd({ ...pohja, hyvaksytty: 'KK 24.11.2026' }), /hyväksytty: KK 24\.11\.2026\n/);
  assert.match(tauluMd({ ...pohja, hyvaksytty: { kuka: 'KK', paiva: '24.11.2026' } }), /hyväksytty: KK 24\.11\.2026\n/);
  assert.match(tauluMd({ ...pohja, hyvaksytty: null }), /hyväksytty: EI VIELÄ/);
});

testiSharpilla('kattavuus laskee hyväksytyt taulut kortin lajeja vasten', () => {
  const kansio = mkdtempSync(join(tmpdir(), 'referenssi-kat-'));
  const kortti = join(kansio, 'pariisi.json');
  writeFileSync(kortti, JSON.stringify({ kalusteet: { rivit: [{ laji: 'potelet' }, { laji: 'penkki' }, { laji: 'potelet' }] } }));
  mkdirSync(join(kansio, 'tekstit', 'pariisi', 'pollari'), { recursive: true });
  writeFileSync(join(kansio, 'tekstit', 'pariisi', 'pollari', 'taulu.json'), JSON.stringify({ hyvaksytty: { kuka: 'KK' }, kortti: { laji: 'potelet' } }));
  const ctx = luoKonteksti({ kuvajuuri: join(kansio, 'k'), tekstijuuri: join(kansio, 'tekstit'), log: () => {} });
  assert.deepEqual(kattavuus(ctx, 'pariisi', { kortti }), { kaikki: 2, katettu: 1, puuttuu: ['penkki'] });
});

// OMISTAJAN PÄÄTÖS 24.12.2026 (P-261224-17): yhteysosoite lähtee vain Wikimedian palvelimille ja vain https:llä. Osoite on tässä keksitty.
test('M4: yhteysosoite vain Wikimedialle, ei muille palvelimille', () => {
  const kansio = mkdtempSync(join(tmpdir(), 'referenssi-yhteys-'));
  const yhteys = join(kansio, 'yhteys.txt'); writeFileSync(yhteys, 'koe@example.org\n');
  const koodi = `
import sys
src = open(sys.argv[1]).read().split('def main')[0].replace('sys.exit(main())', '')
ns = {'__name__': 'x'}
exec(compile(src, 'h', 'exec'), ns)
ns['YHTEYS'] = sys.argv[2]
for u in sys.argv[3:]:
    try: tulos = 'osoite' if '@' in ns['ua_hostille'](u) else 'paljas'
    except ns['OvenEste']: tulos = 'este'
    print(u, tulos)
`;
  const osoitteet = {
    'https://upload.wikimedia.org/a.jpg': 'osoite',
    'https://commons.wikimedia.org/w/api.php?x=1': 'osoite',
    'https://wikimedia.org/robots.txt': 'osoite',
    'https://fi.wikipedia.org/': 'osoite',
    'http://upload.wikimedia.org/a.jpg': 'este',
    'https://upload.wikimedia.org:80@evil.example/': 'paljas',
    'https://upload.wikimedia.org@evil.example/': 'paljas',
    'https://evilwikimedia.org/': 'paljas',
    'https://wikimedia.org.evil.example/': 'paljas',
    'http://127.0.0.1:8080/x': 'paljas',
  };
  const ulos = execFileSync('python3', ['-I', '-c', koodi, new URL('../tools/hae-robots.py', import.meta.url).pathname, yhteys, ...Object.keys(osoitteet)], { encoding: 'utf8' });
  assert.deepEqual(Object.fromEntries(ulos.trim().split('\n').map((r) => r.split(' '))), osoitteet);
});
