/*
 * Uusien nostokohteiden kokoaja (P-261205-13, KK 5.12.2026 klo 15.06): workerin kohdetiedot-uudet-objektit kaupungin
 * kohdetiedot.json:iin ilman vanhojen rivien muutosta; hakemisto.json:n sha256 ja koko täsmäävät. Kaupunki on keksitty.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  yhdista, normalisoiRivi, kohdetiedotTekstiksi, paivitaHakemisto, kokoa, kokoaKaupunki, lueLahdeKansio, lueR2, jasennaAvain,
  sha256, KENTAT,
} from '../tools/vienti/kokoa-kohdetiedot.mjs';

const KAUPUNKI = 'koekaupunki';
const VANHA = [
  { tunnus: 'koe-kirkko', qid: 'Q1', osm: null, nimi: 'Koekirkko', nimiPaikallinen: 'Église', laji: 'kirkko', lat: 10.5, lon: 20.25,
    korkeusM: null, tarkeys: 1, lyhyt: 'Tarkistettu teksti.', lisatieto: 'Lisää.', lahteet: ['Lähde A'], lahderivi: 'A · haettu 4.12.2026',
    tarkistettu: '2026-12-04', kuva: null },
  { tunnus: 'koe-silta', qid: null, osm: null, nimi: 'Koesilta', nimiPaikallinen: null, laji: 'silta', lat: 10.6, lon: 20.3,
    korkeusM: 12.0, tarkeys: 2, lyhyt: 'Silta.', lisatieto: '', lahteet: ['Lähde B'], lahderivi: null, tarkistettu: '2026-12-04', kuva: null },
];

/** Workerin kirjoittama objekti (worker.js hoidaKohdetietoTallenna) lisäkenttineen. */
const uusi = (tunnus, muuta = {}) => ({
  tunnus, qid: tunnus.startsWith('Q') ? tunnus : null, nimi: `Kohde ${tunnus}`, laji: 'Museo', lat: 10.7, lon: 20.4,
  lyhyt: 'Tekoälyn kokoama johdanto.', lisatieto: '## Osa\nTeksti.', kysymykset: ['Mitä?'], lahteet: ['Wikidata, Wikipedia'],
  lahderivi: 'Wikidata, Wikipedia', tarkistettu: false, tekoaly: true, faktat: { alarivi: null, rivit: [], tyyppi: null },
  kuva: { url: 'https://upload.example/k.jpg', tekija: 'X', lisenssi: 'CC0', kuvaus: null }, kuvat: [], luotu: '2026-12-05T12:00:00Z', lahde: 'pelaaja',
  ...muuta,
});
const tiedosto = (o) => ({ nimi: `${encodeURIComponent(o.tunnus)}.json`, teksti: JSON.stringify(o) });

function kaupunkiKansio({ kohdetiedot = VANHA, hakemisto = true } = {}) {
  const juuri = mkdtempSync(join(tmpdir(), 'kokoaja-'));
  const k = join(juuri, 'kaupungit', KAUPUNKI);
  mkdirSync(k, { recursive: true });
  const tiedostot = [{ nimi: 'muu.json', sha256: sha256('x'), koko: 1 }];
  if (kohdetiedot) {
    const t = JSON.stringify(kohdetiedot, null, 1);
    writeFileSync(join(k, 'kohdetiedot.json'), t);
    tiedostot.unshift({ nimi: 'kohdetiedot.json', sha256: sha256(Buffer.from(t)), koko: Buffer.byteLength(t) });
  }
  if (hakemisto) writeFileSync(join(k, 'hakemisto.json'), `${JSON.stringify({ kaupunki: KAUPUNKI, versio: 3, tiedostot })}\n`);
  return { juuri, k };
}

test('normalisointi: lukijan kentät järjestyksessä, workerin lisäkentät pois, tarkistettu false, kuvaolio → null', () => {
  const { rivi } = normalisoiRivi(uusi('Q9'));
  assert.deepEqual(Object.keys(rivi), KENTAT);
  assert.equal(rivi.tarkistettu, false);
  assert.equal(rivi.kuva, null);
  assert.equal(rivi.tarkeys, null);
  for (const k of ['kysymykset', 'faktat', 'kuvat', 'tekoaly', 'luotu', 'lahde']) assert.ok(!(k in rivi), k);
  // Väitetty tarkistettu:true ei siirry uudelle riville.
  assert.equal(normalisoiRivi(uusi('Q9', { tarkistettu: '2026-12-05' })).rivi.tarkistettu, false);
});

test('ei ylikirjoitusta: sama tunnus tai sama qid ohitetaan, vanha rivi (tarkistettu) säilyy tavulleen', () => {
  const y = yhdista(VANHA, [tiedosto(uusi('koe-kirkko', { qid: null, lyhyt: 'Korvaava' })), tiedosto(uusi('Q1')), tiedosto(uusi('Q5'))]);
  assert.deepEqual(y.lisatyt, ['Q5']);
  assert.deepEqual(y.ohitetut.map((o) => o.tunnus), ['Q1', 'koe-kirkko']);
  const alku = JSON.stringify(VANHA, null, 1);
  const t = kohdetiedotTekstiksi(alku, y.lisattavat);
  assert.ok(t.startsWith(alku.slice(0, -2)), 'vanhat tavut ennallaan');
  const tulos = JSON.parse(t);
  assert.deepEqual(tulos.slice(0, 2), VANHA);
  assert.equal(tulos[0].tarkistettu, '2026-12-04');
  assert.equal(tulos[0].lyhyt, 'Tarkistettu teksti.');
  assert.equal(t, JSON.stringify(tulos, null, 1), 'sama muotoilu kuin vanha tiedosto');
});

test('duplikaatti uusien kesken ja qid ilman vanhan qid:tä: vain tunnus ratkaisee', () => {
  const y = yhdista(VANHA, [tiedosto(uusi('Q7')), { nimi: 'Q7-kopio.json', teksti: JSON.stringify(uusi('Q7')) }, tiedosto(uusi('koe-uusi', { qid: null }))]);
  assert.deepEqual(y.lisatyt, ['Q7', 'koe-uusi']);
  assert.deepEqual(y.ohitetut, [{ tunnus: 'Q7', syy: 'tunnus on jo' }]);
});

test('rikkinäinen objekti ohitetaan ja raportoidaan', () => {
  const y = yhdista(VANHA, [
    { nimi: 'a.json', teksti: '{ei json' },
    tiedosto(uusi('Q2', { lat: 'x' })),
    tiedosto(uusi('Q3', { nimi: '  ' })),
    { nimi: 'tyhja-tunnus.json', teksti: JSON.stringify(uusi('Q4', { tunnus: '' })) },
    tiedosto(uusi('Q6', { lahteet: [] })),
    tiedosto(uusi('Q8', { lon: 200 })),
    tiedosto(uusi('Q10')),
  ]);
  assert.deepEqual(y.lisatyt, ['Q10']);
  assert.deepEqual(y.rikkinaiset.map((r) => r.syy).sort(),
    ['ei jäsenny', 'lahteet tyhjä', 'lat/lon ei kelpaa', 'lat/lon ei kelpaa', 'nimi puuttuu', 'tunnus puuttuu']);
});

test('hakemisto: sha256 ja koko täsmäävät uuteen tiedostoon, versio + 1, muut rivit ennallaan', () => {
  const { juuri, k } = kaupunkiKansio();
  const r = kokoaKaupunki(k, KAUPUNKI, [tiedosto(uusi('Q5'))]);
  assert.equal(r.tila, 'lisätty');
  const tavut = readFileSync(join(k, 'kohdetiedot.json'));
  const h = JSON.parse(readFileSync(join(k, 'hakemisto.json'), 'utf8'));
  const rivi = h.tiedostot.find((t) => t.nimi === 'kohdetiedot.json');
  assert.equal(rivi.sha256, sha256(tavut));
  assert.equal(rivi.koko, tavut.length);
  assert.equal(h.versio, 4);
  assert.deepEqual(h.tiedostot.find((t) => t.nimi === 'muu.json'), { nimi: 'muu.json', sha256: sha256('x'), koko: 1 });
  assert.ok(readFileSync(join(k, 'hakemisto.json'), 'utf8').endsWith('}\n'));
  // Toinen ajo samalla lähteellä: ei muutosta.
  const ennen = readFileSync(join(k, 'hakemisto.json'), 'utf8');
  assert.equal(kokoaKaupunki(k, KAUPUNKI, [tiedosto(uusi('Q5'))]).tila, 'ei lisättävää');
  assert.equal(readFileSync(join(k, 'hakemisto.json'), 'utf8'), ennen);
  assert.ok(juuri);
});

test('hakemisto ei täsmää ennestään → ei kosketa; kuiva ei kirjoita', () => {
  const { k } = kaupunkiKansio();
  const alku = readFileSync(join(k, 'kohdetiedot.json'), 'utf8');
  const kuiva = kokoaKaupunki(k, KAUPUNKI, [tiedosto(uusi('Q5'))], { kuiva: true });
  assert.deepEqual(kuiva.lisatyt, ['Q5']);
  assert.equal(kuiva.kirjoitettu, false);
  assert.equal(readFileSync(join(k, 'kohdetiedot.json'), 'utf8'), alku);
  writeFileSync(join(k, 'kohdetiedot.json'), `${alku} `);
  const r = kokoaKaupunki(k, KAUPUNKI, [tiedosto(uusi('Q5'))]);
  assert.match(r.tila, /ei täsmää/);
  assert.equal(readFileSync(join(k, 'kohdetiedot.json'), 'utf8'), `${alku} `);
});

test('kaupunki ilman kohdetiedot.json: luodaan vain, jos uusia ja hakemisto on; muuten raportoidaan', () => {
  const a = kaupunkiKansio({ kohdetiedot: null });
  assert.equal(kokoaKaupunki(a.k, KAUPUNKI, []).tila, 'ei kohdetiedostoa eikä uusia');
  assert.ok(!existsSync(join(a.k, 'kohdetiedot.json')));
  assert.equal(kokoaKaupunki(a.k, KAUPUNKI, [tiedosto(uusi('Q5'))]).tila, 'uusi kohdetiedot.json');
  const tavut = readFileSync(join(a.k, 'kohdetiedot.json'));
  const h = JSON.parse(readFileSync(join(a.k, 'hakemisto.json'), 'utf8'));
  assert.deepEqual(h.tiedostot.map((t) => t.nimi), ['kohdetiedot.json', 'muu.json']);
  assert.equal(h.tiedostot[0].sha256, sha256(tavut));
  const b = kaupunkiKansio({ kohdetiedot: null, hakemisto: false });
  assert.match(kokoaKaupunki(b.k, KAUPUNKI, [tiedosto(uusi('Q5'))]).tila, /hakemisto.json puuttuu/);
  assert.ok(!existsSync(join(b.k, 'kohdetiedot.json')));
});

test('determinismi: lähteen järjestys ei vaikuta tulokseen', () => {
  const lahde = [uusi('Q30'), uusi('Q10'), uusi('koe-b', { qid: null }), uusi('Q20')].map(tiedosto);
  const tulokset = [lahde, [...lahde].reverse(), [lahde[2], lahde[0], lahde[3], lahde[1]]].map((l) => {
    const { k } = kaupunkiKansio();
    kokoaKaupunki(k, KAUPUNKI, l);
    return [readFileSync(join(k, 'kohdetiedot.json'), 'utf8'), readFileSync(join(k, 'hakemisto.json'), 'utf8')];
  });
  assert.deepEqual(tulokset[1], tulokset[0]);
  assert.deepEqual(tulokset[2], tulokset[0]);
  assert.deepEqual(JSON.parse(tulokset[0][0]).slice(2).map((r) => r.tunnus), ['Q10', 'Q20', 'Q30', 'koe-b']);
});

test('lähdekansio ja kokoa: kaupungit kansioista, kaupunki ilman kansiota raportoidaan', () => {
  const { juuri } = kaupunkiKansio();
  const lahdeKansio = mkdtempSync(join(tmpdir(), 'kokoaja-lahde-'));
  for (const [k, o] of [[KAUPUNKI, uusi('Q5')], ['toinenkoe', uusi('Q6')]]) {
    mkdirSync(join(lahdeKansio, k, 'kohdetiedot-uudet'), { recursive: true });
    const t = tiedosto(o);
    writeFileSync(join(lahdeKansio, k, 'kohdetiedot-uudet', t.nimi), t.teksti);
  }
  const raportit = kokoa({ streamingassets: juuri, lahde: lueLahdeKansio(lahdeKansio) });
  assert.deepEqual(raportit.map((r) => [r.kaupunki, r.lisatyt]), [[KAUPUNKI, ['Q5']], ['toinenkoe', []]]);
  assert.match(raportit[1].tila, /ei ole kansiota/);
});

test('R2: listaus sivuittain, vain kohdetiedot-uudet-avaimet, avain koodataan polussa', async () => {
  assert.deepEqual(jasennaAvain('kaupungit/koe/kohdetiedot-uudet/Q1.json'), { kaupunki: 'koe', nimi: 'Q1.json' });
  assert.equal(jasennaAvain('kaupungit/koe/muuta/Q1.json'), null);
  const objektit = { 'kaupungit/koe/kohdetiedot-uudet/Q1.json': JSON.stringify(uusi('Q1')), 'kaupungit/koe/kohdetiedot-uudet/a%3Ab.json': JSON.stringify(uusi('a:b')) };
  const haetut = [];
  const hae = async (url) => {
    haetut.push(url);
    const u = new URL(url);
    if (u.pathname.endsWith('/objects')) {
      const sivu2 = u.searchParams.get('cursor') === 'k2';
      return Response.json(sivu2
        ? { result: [{ key: 'kaupungit/koe/kohdetiedot-uudet/a%3Ab.json' }], result_info: { is_truncated: false } }
        : { result: [{ key: 'kaupungit/koe/kohdetiedot-uudet/Q1.json' }, { key: 'kaupungit/koe/muuta.json' }], result_info: { is_truncated: true, cursor: 'k2' } });
    }
    const avain = decodeURIComponent(u.pathname.split('/objects/')[1]);
    return new Response(objektit[avain] ?? '', { status: objektit[avain] ? 200 : 404 });
  };
  const m = await lueR2({ tili: 't', tunnus: 's', hae });
  assert.deepEqual(m.get('koe').map((x) => x.nimi), ['Q1.json', 'a%3Ab.json']);
  assert.ok(haetut.some((u) => u.endsWith('/kohdetiedot-uudet/a%253Ab.json')));
  await assert.rejects(lueR2({ hae }), /CLOUDFLARE/);
});

test('paivitaHakemisto lisää puuttuvan rivin järjestykseen', () => {
  const t = paivitaHakemisto('{"kaupunki":"x","versio":1,"tiedostot":[{"nimi":"z.json","sha256":"a","koko":1}]}', 'kohdetiedot.json', 'b', 2);
  assert.equal(t, '{"kaupunki":"x","versio":2,"tiedostot":[{"nimi":"kohdetiedot.json","sha256":"b","koko":2},{"nimi":"z.json","sha256":"a","koko":1}]}');
});
