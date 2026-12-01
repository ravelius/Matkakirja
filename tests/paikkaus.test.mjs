/*
 * PAIKKAUS — pohjapyramidin rajatun alueen korjaus
 * (tools/paikkaa-pyramidi.mjs).
 *
 * Mitä tämä vartioi:
 *
 *   1. TURVA. Paikkaus ei saa koskaan kirjoittaa lähdeversion polkuun
 *      (laatat ovat ikuisessa välimuistissa), eikä se saa periä
 *      asetuksia väärän version luettelosta.
 *   2. ASETUKSET LÄHTEESTÄ. Laatu, muoto, laattakoko, patinataso ja
 *      nostoversio luetaan lähdeversion luettelosta eikä työnkulun
 *      syötteistä — juuri niistä syntyisi näkyvä raja paikatun ja
 *      kopioidun laatan väliin.
 *   3. VERTAILU KAATUU KUN PITÄÄ. `vertaa` on koko paikkauksen
 *      todistusaineisto: jos se hyväksyisi ajon, jossa alueen
 *      ulkopuolinen laatta muuttui tai jäi kopioimatta, koko malli
 *      olisi tarkistamaton.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import {
  mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync, existsSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const JUURI = join(dirname(fileURLToPath(import.meta.url)), '..');
const TYOKALU = join(JUURI, 'tools', 'paikkaa-pyramidi.mjs');

/*
 * Paikkaus kopioi ämpärin sisällä, joten suunnittele vaatii omistajan luvan (kopiovahti, S-34; Tarkastaja ks-71fbf14f8 K3).
 * Testit ajavat päätöslokissa olevalla tunnuksella; luvaton ajo omassa testissään alla.
 */
const LUPA_ENV = { ...process.env, KOPIOVAHTI_LUPA: 'P-261130-17' };

/** Ajaa työkalun; palauttaa { koodi, tuloste }. Ei heitä. */
function aja(...args) {
  return ajaYmparistossa(LUPA_ENV, ...args);
}
function ajaYmparistossa(env, ...args) {
  try {
    const tuloste = execFileSync('node', [TYOKALU, ...args], { encoding: 'utf8', env });
    return { koodi: 0, tuloste };
  } catch (e) {
    return { koodi: e.status ?? 1, tuloste: `${e.stdout ?? ''}${e.stderr ?? ''}` };
  }
}

const pesa = () => mkdtempSync(join(tmpdir(), 'paikkaus-'));

const LUETTELO = {
  versio: '2026-08-31c',
  laatta: 512,
  muoto: 'webp',
  laatu: 0.85,
  patina: 'keskitaso',
  nostotaso: { versio: '2026-08-31c-nostot', tasot: [5, 6, 7] },
  tasot: [{ z: 0 }, { z: 1 }, { z: 2 }, { z: 3 }, { z: 4 }, { z: 5 }, { z: 6 }, { z: 7 }],
};

function kirjoitaLuettelo(kansio, muutos = {}) {
  const polku = join(kansio, 'pyramidi.json');
  writeFileSync(polku, JSON.stringify({ ...LUETTELO, ...muutos }));
  return polku;
}

/* ------------------------------------------------------- suunnittele */

test('suunnittele perii asetukset lähdeversion luettelosta', () => {
  const k = pesa();
  const luettelo = kirjoitaLuettelo(k);
  const ulos = join(k, 'ulos.env');
  const { koodi, tuloste } = aja('suunnittele', '--luettelo', luettelo,
    '--lahdeversio', '2026-08-31c', '--versio', '2026-08-31c-p1',
    '--alue', '80,27,95,36', '--ulos', ulos);
  assert.equal(koodi, 0, tuloste);
  const arvot = Object.fromEntries(readFileSync(ulos, 'utf8').trim().split('\n')
    .map((r) => r.split('=')));
  assert.equal(arvot.LAHDEVERSIO, '2026-08-31c');
  assert.equal(arvot.VERSIO, '2026-08-31c-p1');
  assert.equal(arvot.TASOT, '0-7');
  assert.equal(arvot.LAATU, '0.85');
  assert.equal(arvot.MUOTO, 'webp');
  assert.equal(arvot.LAATTA, '512');
  assert.equal(arvot.PATINA, 'keskitaso');
  // Nostotaso jää lähteen omaan versioon: nostolaattoja ei kopioida
  // eikä piirretä, ne ovat jo oman versionsa polussa.
  assert.equal(arvot.NOSTOVERSIO, '2026-08-31c-nostot');
  rmSync(k, { recursive: true, force: true });
});

test('suunnittele pysähtyy kopiovahtiin ilman omistajan lupaa (paikkaus = ämpärin sisäinen kopio)', () => {
  const k = pesa();
  const luettelo = kirjoitaLuettelo(k);
  const ulos = join(k, 'ulos.env');
  const env = { ...process.env };
  delete env.KOPIOVAHTI_LUPA;
  const yhteiset = ['suunnittele', '--luettelo', luettelo, '--lahdeversio', '2026-08-31c', '--versio', '2026-08-31c-p1',
    '--alue', '80,27,95,36', '--ulos', ulos];
  const ei = ajaYmparistossa(env, ...yhteiset);
  assert.equal(ei.koodi, 1);
  assert.match(ei.tuloste, /KOPIOVAHTI ESTI: ämpärin sisäinen sarjakopio/);
  assert.equal(existsSync(ulos), false, 'suunnitelmaa ei kirjoiteta ilman lupaa');
  assert.equal(ajaYmparistossa(env, ...yhteiset, '--omistajan-lupa', 'P-991231-999').koodi, 1, 'keksitty tunnus ei kelpaa');
  const ok = ajaYmparistossa(env, ...yhteiset, '--omistajan-lupa', 'P-261130-17');
  assert.equal(ok.koodi, 0, ok.tuloste);
  assert.match(ok.tuloste, /kopioidaan ämpärin sisällä, omistajan lupa P-261130-17/);
  rmSync(k, { recursive: true, force: true });
});

test('suunnittele kieltäytyy kirjoittamasta lähdeversion polkuun', () => {
  const k = pesa();
  const luettelo = kirjoitaLuettelo(k);
  const { koodi, tuloste } = aja('suunnittele', '--luettelo', luettelo,
    '--lahdeversio', '2026-08-31c', '--versio', '2026-08-31c',
    '--alue', '80,27,95,36', '--ulos', join(k, 'ulos.env'));
  assert.equal(koodi, 1);
  assert.match(tuloste, /sama/);
  rmSync(k, { recursive: true, force: true });
});

test('suunnittele kieltäytyy, jos luettelo kuvaa toista versiota', () => {
  const k = pesa();
  const luettelo = kirjoitaLuettelo(k, { versio: '2026-09-01' });
  const yhteiset = ['--luettelo', luettelo, '--lahdeversio', '2026-08-31c',
    '--versio', '2026-08-31c-p1', '--alue', '80,27,95,36', '--ulos', join(k, 'ulos.env')];
  assert.equal(aja('suunnittele', ...yhteiset).koodi, 1);
  // Tietoinen ohitus on mahdollinen, muttei vahingossa.
  assert.equal(aja('suunnittele', ...yhteiset, '--salli-eri-luettelo').koodi, 0);
  rmSync(k, { recursive: true, force: true });
});

test('suunnittele hylkää kelvottoman alueen', () => {
  const k = pesa();
  const luettelo = kirjoitaLuettelo(k);
  const kutsu = (alue) => aja('suunnittele', '--luettelo', luettelo,
    '--lahdeversio', '2026-08-31c', '--versio', '2026-08-31c-p1',
    '--alue', alue, '--ulos', join(k, 'ulos.env')).koodi;
  assert.equal(kutsu('80,27,95'), 1);
  assert.equal(kutsu('80,127,95,136'), 1);
  assert.equal(kutsu('80,27,80,36'), 1);
  rmSync(k, { recursive: true, force: true });
});

/* ------------------------------------------------------------ vertaa */

/** Pieni laattapuu: z-taso, sarake, rivi -> sisältö. */
function teeLaatat(juuri, laatat) {
  for (const [avain, sisalto] of Object.entries(laatat)) {
    const [z, sarake, rivi] = avain.split(':');
    const kansio = join(juuri, `z${z}`, sarake);
    mkdirSync(kansio, { recursive: true });
    writeFileSync(join(kansio, `${rivi}.webp`), sisalto);
  }
}

const SETTI = {
  '5:0:0': 'a', '5:1:0': 'b', '5:2:0': 'c', '5:0:1': 'd', '5:1:1': 'e', '5:2:1': 'f',
};
const LISTA = { muoto: 'webp', laatat: [[5, 1, 0], [5, 1, 1]] };

function pesat(paikatut) {
  const k = pesa();
  const lahde = join(k, 'lahde');
  const paikattu = join(k, 'paikattu');
  teeLaatat(lahde, SETTI);
  teeLaatat(paikattu, { ...SETTI, ...paikatut });
  const lista = join(k, 'laatat.json');
  writeFileSync(lista, JSON.stringify(LISTA));
  return {
    k, lahde, paikattu, lista,
  };
}

test('vertaa hyväksyy ajon, jossa vain alueen laatat muuttuivat', () => {
  const {
    k, lahde, paikattu, lista,
  } = pesat({ '5:1:0': 'B', '5:1:1': 'E' });
  const { koodi, tuloste } = aja('vertaa', '--lahde', lahde, '--paikattu', paikattu, '--lista', lista);
  assert.equal(koodi, 0, tuloste);
  assert.match(tuloste, /muuttui\s+2/);
  // Reunarengas: 1:0:n ja 1:1:n naapurit, jotka eivät ole listassa.
  assert.match(tuloste, /reunalaatat\s+4/);
  rmSync(k, { recursive: true, force: true });
});

test('vertaa kaatuu, jos alueen ULKOPUOLINEN laatta muuttui', () => {
  const {
    k, lahde, paikattu, lista,
  } = pesat({ '5:1:0': 'B', '5:2:0': 'C' });
  const { koodi, tuloste } = aja('vertaa', '--lahde', lahde, '--paikattu', paikattu, '--lista', lista);
  assert.equal(koodi, 1);
  assert.match(tuloste, /ULKOPUOLISTA laattaa muuttui/);
  rmSync(k, { recursive: true, force: true });
});

test('vertaa kaatuu, jos kopio jäi kesken', () => {
  const {
    k, lahde, paikattu, lista,
  } = pesat({});
  rmSync(join(paikattu, 'z5', '2', '0.webp'));
  const { koodi, tuloste } = aja('vertaa', '--lahde', lahde, '--paikattu', paikattu, '--lista', lista);
  assert.equal(koodi, 1);
  assert.match(tuloste, /puuttuu paikatusta setistä/);
  rmSync(k, { recursive: true, force: true });
});

/*
 * ÄMPÄRIVERTAILU. Oikean ajon jälkeen laatat ovat R2:ssa eikä 23 340
 * laattaa ladata mihinkään todistelua varten: vertailu tehdään
 * `aws s3api list-objects-v2` -listausten ETageilla. Nostolaatat
 * (<versio>/nostot/z…) EIVÄT ole pohjalaattoja — paikkaus ei kopioi
 * niitä, joten vertailun on jätettävä ne huomiotta tai se kaatuisi
 * asiaan, joka on tarkoituksella näin.
 */
function listaus(polku, versio, laatat, nostot = []) {
  const Contents = [
    ...Object.entries(laatat).map(([avain, etag]) => {
      const [z, s, r] = avain.split(':');
      return { Key: `julisteet/pyramidi/${versio}/z${z}/${s}/${r}.webp`, ETag: `"${etag}"` };
    }),
    ...nostot.map((avain) => {
      const [z, s, r] = avain.split(':');
      return { Key: `julisteet/pyramidi/${versio}/nostot/z${z}/${s}/${r}.webp`, ETag: '"n"' };
    }),
  ];
  writeFileSync(polku, JSON.stringify({ Contents }));
  return polku;
}

test('vertaa lukee ämpärilistaukset ja ohittaa nostolaatat', () => {
  const k = pesa();
  const lista = join(k, 'laatat.json');
  writeFileSync(lista, JSON.stringify(LISTA));
  const a = listaus(join(k, 'a.json'), 'v', SETTI, ['6:3:3']);
  const b = listaus(join(k, 'b.json'), 'v-p1', { ...SETTI, '5:1:0': 'B' });
  const { koodi, tuloste } = aja('vertaa', '--lahde', a, '--paikattu', b, '--lista', lista);
  assert.equal(koodi, 0, tuloste);
  assert.match(tuloste, /lähde\s+6 laattaa/);
  assert.match(tuloste, /muuttui\s+1/);
  rmSync(k, { recursive: true, force: true });
});

test('vertaa kieltäytyy vertaamasta kansiota ja listausta keskenään', () => {
  const {
    k, lahde, lista,
  } = pesat({});
  const b = listaus(join(k, 'b.json'), 'v-p1', SETTI);
  const { koodi, tuloste } = aja('vertaa', '--lahde', lahde, '--paikattu', b, '--lista', lista);
  assert.equal(koodi, 1);
  assert.match(tuloste, /eri lajia/);
  rmSync(k, { recursive: true, force: true });
});

test('vertaa kaatuu, jos alueen laatta jäi piirtämättä', () => {
  const {
    k, lahde, paikattu, lista,
  } = pesat({});
  rmSync(join(paikattu, 'z5', '1', '0.webp'));
  const { koodi, tuloste } = aja('vertaa', '--lahde', lahde, '--paikattu', paikattu, '--lista', lista);
  assert.equal(koodi, 1);
  assert.match(tuloste, /puuttuu/);
  rmSync(k, { recursive: true, force: true });
});
