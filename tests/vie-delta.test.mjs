// tools/vie-delta.mjs: vain muuttuneet laatat, kartta js/deltasarja.js:n koodauksella.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { keraaLaatat, tiivisteet, vertaa } from '../tools/vie-delta.mjs';
import { laattaMuuttunut } from '../js/deltasarja.js';

globalThis.atob ??= (s) => Buffer.from(s, 'base64').toString('binary');

function sarja(laatat) {
  const juuri = mkdtempSync(join(tmpdir(), 'delta-'));
  for (const [avain, sisalto] of Object.entries(laatat)) {
    const [z, x, y] = avain.split('/');
    mkdirSync(join(juuri, `z${z}`, x), { recursive: true });
    writeFileSync(join(juuri, `z${z}`, x, `${y}.webp`), sisalto);
  }
  return juuri;
}

test('vain eroavat laatat viedään; muuttumattomat ohjautuvat perussarjaan', () => {
  const perus = sarja({ '0/0/0': 'a', '2/0/0': 'b', '2/1/0': 'c', '2/3/3': 'd', '2/2/1': 'e' });
  const uusi = sarja({ '0/0/0': 'A', '2/0/0': 'b', '2/1/0': 'C', '2/3/3': 'd', '2/2/1': 'e', '2/0/3': 'uusi' });
  const t = tiivisteet(keraaLaatat([perus]));
  const { delta, vietavat, tilasto } = vertaa(keraaLaatat([uusi]), t, 'P', (z) => 2 ** z, 0.5);
  assert.equal(delta.perus, 'P');
  assert.equal(delta.muuttuneet[0], null, 'taso 0: 1/1 muuttui → koko taso');
  assert.deepEqual(tilasto[2], { laattoja: 5, muuttuneita: 2 });
  assert.deepEqual(vietavat.map((l) => `${l.taso}/${l.sarake}/${l.rivi}`).sort(), ['0/0/0', '2/0/3', '2/1/0']);
  // Asiakkaan tulkinta samasta kartasta.
  assert.equal(laattaMuuttunut(delta, 2, 1, 0, 4), true);
  assert.equal(laattaMuuttunut(delta, 2, 0, 3, 4), true, 'perussarjasta puuttuva laatta on muuttunut');
  assert.equal(laattaMuuttunut(delta, 2, 0, 0, 4), false);
  assert.equal(laattaMuuttunut(delta, 2, 3, 3, 4), false, 'suurimman indeksin yli = muuttumaton');
  assert.equal(laattaMuuttunut(delta, 0, 0, 0, 1), true);
});

test('sama laatta kahdesta juuresta on virhe (shardien päällekkäisyys)', () => {
  const a = sarja({ '1/0/0': 'x' });
  const b = sarja({ '1/0/0': 'y' });
  assert.throws(() => keraaLaatat([a, b]), /sama laatta kahdesti/);
});

/* ---------------- KETJU SYVYYS 1 ILMAN PALVELINKOPIOTA (KS 30.11.2026, S-34) ---------------- */
import { ketjuDelta, vientisuunnitelma, etagitListauksesta } from '../tools/vie-delta.mjs';
import { createHash } from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import { readdirSync, existsSync } from 'node:fs';
import { maastoPaallys, keraaMaasto } from '../tools/vie-delta.mjs';
import { gzipSync, gunzipSync } from 'node:zlib';
import { dirname } from 'node:path';

const VIE = new URL('../tools/vie-delta.mjs', import.meta.url).pathname;
/** Taso, jonka piirrettävät annetaan indekseinä. */
const taso = (t, sarakkeita, piirretyt, koko = sarakkeita * sarakkeita) => {
  const piirra = new Uint8Array(koko);
  for (const i of piirretyt) piirra[i] = 1;
  return { taso: t, sarakkeita, piirra };
};

test('ensimmäinen delta täydestä lähteestä: perus = lähde, muuttuneet = piirretyt, perittyjä 0', () => {
  const k = ketjuDelta({ tasot: [taso(1, 2, [3]), taso(2, 4, [1, 6])], lahdeNimi: 'P0', uusiNimi: 'V1' });
  assert.equal(k.delta.perus, 'P0');
  assert.deepEqual(k.perityt, []);
  assert.equal(k.muuttuneita, 3);
  assert.equal(laattaMuuttunut(k.delta, 2, 1, 0, 4), true);
  assert.equal(laattaMuuttunut(k.delta, 2, 2, 1, 4), true);
  assert.equal(laattaMuuttunut(k.delta, 2, 0, 0, 4), false);
  assert.equal(laattaMuuttunut(k.delta, 1, 1, 1, 2), true);
});

test('toinen peräkkäinen delta: delta.perus = perussarja (syvyys 1), muuttuneet = piirretyt ∪ lähteen, perityt haetaan', () => {
  const v1 = ketjuDelta({ tasot: [taso(2, 4, [1, 6])], lahdeNimi: 'P0', uusiNimi: 'V1' });
  const v2 = ketjuDelta({ tasot: [taso(2, 4, [6, 9])], lahdeNimi: 'V1', lahdeDelta: v1.delta, uusiNimi: 'V2' });
  assert.equal(v2.delta.perus, 'P0', 'ketju ei syvene: perus on täysi sarja, ei V1');
  assert.deepEqual(v2.perityt, [[2, 1, 0]], 'V1:n muuttunut 1, jota V2 ei piirrä, viedään V2:een');
  assert.equal(v2.muuttuneita, 3);
  for (const [s, r, odotus] of [[1, 0, true], [2, 1, true], [1, 2, true], [0, 0, false], [3, 3, false]]) {
    assert.equal(laattaMuuttunut(v2.delta, 2, s, r, 4), odotus, `2/${s}/${r}`);
  }
  const v3 = ketjuDelta({ tasot: [taso(2, 4, [])], lahdeNimi: 'V2', lahdeDelta: v2.delta, uusiNimi: 'V3' });
  assert.equal(v3.delta.perus, 'P0', 'myös kolmas: perus pysyy');
  assert.equal(v3.perityt.length, 3);
  assert.throws(() => ketjuDelta({ tasot: [], lahdeNimi: 'P0', uusiNimi: 'P0' }), /sama kuin uusi/);
});

test('lähteen koko taso (kartta null) pysyy uudessa kansiossa: perityt = olemassa olevat piirtämättömät', () => {
  const lahdeDelta = { perus: 'P0', muuttuneet: { 1: null } };
  const t = { ...taso(1, 2, [0]), olemassa: [1, 1, 0, 1] };
  const k = ketjuDelta({ tasot: [t], lahdeNimi: 'V1', lahdeDelta });
  assert.equal(k.delta.muuttuneet[1], null);
  assert.deepEqual(k.perityt, [[1, 1, 0], [1, 1, 1]]);
  assert.equal(k.muuttuneita, 3);
});

function pallosarja(laatat) {
  const juuri = mkdtempSync(join(tmpdir(), 'pallo-'));
  for (const [avain, sisalto] of Object.entries(laatat)) {
    const [z, x, y] = avain.split('/');
    mkdirSync(join(juuri, z, x), { recursive: true });
    writeFileSync(join(juuri, z, x, `${y}.jpg`), sisalto);
  }
  return juuri;
}

test('pallon viennin kuiva-ajo ilman verkkoa: kirjoituksia = muuttuneet + 1, ämpärin sisäisiä kopioita 0', () => {
  // Shardi piirsi muuttuneet 2/1/0 ja 2/2/1 sekä tarkistusotoksen 2/0/0; levyltä kopioitu 2/3/3.
  const shardi = pallosarja({ '2/1/0': 'A', '2/2/1': 'B', '2/0/0': 'otos', '2/3/3': 'kopio' });
  const k = ketjuDelta({ tasot: [taso(2, 4, [1, 6])], lahdeNimi: 'V1', uusiNimi: 'V2',
    lahdeDelta: ketjuDelta({ tasot: [taso(2, 4, [9])], lahdeNimi: 'P0' }).delta });
  const kansio = mkdtempSync(join(tmpdir(), 'luettelo-'));
  writeFileSync(join(kansio, 'laatat.json'), JSON.stringify({ delta: { laji: 'meri', ...k.delta } }));
  writeFileSync(join(kansio, 'delta.json'), JSON.stringify({ perus: k.delta.perus, perityt: k.perityt,
    muuttuneita: k.muuttuneita, laatat: [[2, 1, 0], [2, 2, 1]], tarkistus: [[2, 0, 0]] }));
  const s = vientisuunnitelma({ laatat: keraaLaatat([shardi]), delta: k.delta, sarakkeita: (z) => 2 ** z, perityt: k.perityt });
  assert.equal(s.levylta.length, 2);
  assert.equal(s.lahteesta.length, 1, '2/1/2 peritään V1:stä');
  assert.equal(s.kirjoituksia, s.muuttuneita + 1);
  assert.equal(s.kopioita, 0);
  const ulos = execFileSync('node', [VIE, 'kuiva', '--luettelo', join(kansio, 'laatat.json'), '--pallo',
    '--perityt', join(kansio, 'delta.json'), shardi], { encoding: 'utf8' });
  assert.match(ulos, /kirjoituksia: muuttuneet 3 \+ 1/);
  assert.match(ulos, /ämpärin sisäisiä kopioita: 0/);
  const ennen = execFileSync('node', [VIE, 'kuiva', '--luettelo', join(kansio, 'laatat.json'), '--pallo',
    '--perityt', join(kansio, 'delta.json')], { encoding: 'utf8' });
  assert.match(ennen, /kirjoituksia: muuttuneet 3 \+ 1/, 'sama luku ennen piirtoa (polttoskriptin vaihe 1c)');
  // Lavastus: vain muuttuneet, ei tarkistusotosta eikä levyltä kopioitua.
  const lav = join(mkdtempSync(join(tmpdir(), 'lav-')), 'l');
  execFileSync('node', [VIE, 'lavasta', '--luettelo', join(kansio, 'laatat.json'), '--pallo', '--lavastus', lav, shardi]);
  assert.deepEqual(readdirSync(join(lav, '2')).sort(), ['1', '2']);
  assert.equal(existsSync(join(lav, '2', '0', '0.jpg')), false);
});

// Maaston päällys (KK:N PÄÄTÖS 1.12. 01.27): KKPAALLYS2:n koekerros = Pariisin z13–15 (53) + esivanhemmat (15).
function maastoLaatat() {
  const ulos = [];
  const alue = (z, x0, x1, y0, y1) => { for (let x = x0; x <= x1; x += 1) for (let y = y0; y <= y1; y += 1) ulos.push(`${z}/${x}/${y}`); };
  alue(13, 8297, 8299, 6320, 6321); alue(14, 16595, 16598, 12640, 12642); alue(15, 33191, 33197, 25281, 25285);
  return ulos;
}
const PERUS_LAYER = { tilejson: '2.1.0', format: 'quantized-mesh-1.0', scheme: 'tms', tiles: ['{z}/{x}/{y}.terrain?v=2026-11-14-lontoo'],
  minzoom: 0, maxzoom: 15, available: [[{ startX: 0, startY: 0, endX: 1, endY: 0 }]], extensions: ['octvertexnormals'] };

test('maaston päällys täydestä sarjasta: muuttuneet + esivanhemmat (KKPAALLYS2: 53 + 15), parentUrl perussarjaan', () => {
  const m = maastoLaatat();
  assert.equal(m.length, 53);
  const p = maastoPaallys({ lahdeNimi: '2026-11-14-lontoo', lahdeLayer: PERUS_LAYER, muuttuneet: m, uusiNimi: 'V1' });
  assert.equal(p.perus, '2026-11-14-lontoo');
  assert.equal(p.esivanhemmat.length, 15);
  for (const k of ['0/0/0', '0/1/0', '11/2074/1580', '12/4148/3160', '12/4149/3160']) assert.ok(p.esivanhemmat.includes(k), k);
  assert.equal(p.kirjoituksia, 53 + 15 + 1);
  assert.equal(p.kopioita, 0);
  assert.equal(p.layer.parentUrl, '../2026-11-14-lontoo/');
  assert.deepEqual(p.layer.tiles, ['{z}/{x}/{y}.terrain?v=V1']);
  assert.deepEqual(p.layer.available[0], [{ startX: 0, startY: 0, endX: 1, endY: 0 }]);
  assert.deepEqual(p.layer.available[13], [{ startX: 8297, startY: 6320, endX: 8299, endY: 6320 }, { startX: 8297, startY: 6321, endX: 8299, endY: 6321 }]);
  const kaikki = p.layer.available.flat().reduce((s, r) => s + (r.endX - r.startX + 1) * (r.endY - r.startY + 1), 0);
  assert.equal(kaikki, 68, 'available = päällyksen laatat, ei muuta');
});

test('toinen peräkkäinen maastopäällys: parentUrl = perussarja (syvyys 1), edellisen päällyksen laatat peritään', () => {
  const v1 = maastoPaallys({ lahdeNimi: '2026-11-14-lontoo', lahdeLayer: PERUS_LAYER, muuttuneet: maastoLaatat(), uusiNimi: 'V1' });
  const v2 = maastoPaallys({ lahdeNimi: 'V1', lahdeLayer: v1.layer, muuttuneet: ['13/8297/6320', '15/40000/20000'], uusiNimi: 'V2' });
  assert.equal(v2.perus, '2026-11-14-lontoo');
  assert.equal(v2.layer.parentUrl, '../2026-11-14-lontoo/');
  assert.equal(v2.levylta.length, 2);
  assert.equal(v2.perityt.length, 52, 'V1:n 53 omaa, joista 13/8297/6320 piirrettiin uudelleen');
  assert.equal(v2.layer.matkakirjaDelta.muuttuneet.length, 54);
  assert.equal(v2.kirjoituksia, 54 + v2.esivanhemmat.length + 1);
  assert.throws(() => maastoPaallys({ lahdeNimi: 'V1', lahdeLayer: v1.layer, muuttuneet: [], uusiNimi: '2026-11-14-lontoo' }), /sama kuin uusi/);
});

test('maaston kuiva-ajo ja lavastus ilman verkkoa: kirjoituksia = muuttuneet + esivanhemmat + 1, kopioita 0', () => {
  const juuri = mkdtempSync(join(tmpdir(), 'maasto-'));
  const perus = mkdtempSync(join(tmpdir(), 'maasto-perus-'));
  const m = maastoLaatat();
  for (const k of m) { mkdirSync(join(juuri, dirname(k)), { recursive: true }); writeFileSync(join(juuri, `${k}.terrain`), gzipSync(Buffer.from(k))); }
  const p = maastoPaallys({ lahdeNimi: 'P', lahdeLayer: PERUS_LAYER, muuttuneet: m, uusiNimi: 'V1' });
  for (const k of p.esivanhemmat) { mkdirSync(join(perus, dirname(k)), { recursive: true }); writeFileSync(join(perus, `${k}.terrain`), Buffer.from(`perus ${k}`)); }
  const lj = join(mkdtempSync(join(tmpdir(), 'maasto-l-')), 'layer.json');
  writeFileSync(lj, JSON.stringify(PERUS_LAYER));
  const ulos = execFileSync('node', [VIE, 'maasto-kuiva', '--lahde-layer', lj, '--lahde-nimi', 'P', '--uusi-nimi', 'V1', juuri], { encoding: 'utf8' });
  assert.match(ulos, /kirjoituksia: muuttuneet 53 \+ esivanhemmat 15 \+ 1/);
  assert.match(ulos, /ämpärin sisäisiä kopioita: 0/);
  const lav = join(mkdtempSync(join(tmpdir(), 'maasto-lav-')), 'l');
  execFileSync('node', [VIE, 'maasto-lavasta', '--lahde-layer', lj, '--lahde-nimi', 'P', '--uusi-nimi', 'V1',
    '--lavastus', lav, '--perus-juuri', perus, juuri]);
  assert.equal(keraaMaasto([lav]).size, 68);
  assert.equal(gunzipSync(readFileSync(join(lav, '0/1/0.terrain'))).toString(), 'perus 0/1/0', 'esivanhempi perussarjasta gzip-muodossa');
  assert.equal(JSON.parse(readFileSync(join(lav, 'layer.json'), 'utf8')).parentUrl, '../P/');
});

test('pyramidin shardi lavastaa vain delta-listan piirretyt (#laatat)', () => {
  const shardi = sarja({ '3/1/1': 'p', '3/2/2': 'otos' });
  const lista = join(mkdtempSync(join(tmpdir(), 'lista-')), 'laatat.json');
  writeFileSync(lista, JSON.stringify({ laatat: [[3, 1, 1]], tarkistus: [[3, 2, 2]],
    delta: { perus: 'P0', perityt: [[3, 0, 0]], muuttuneita: 2 } }));
  const lav = join(mkdtempSync(join(tmpdir(), 'lav-')), 'l');
  execFileSync('node', [VIE, 'lavasta', '--luettelo', `${lista}#laatat`, '--taso-z', '--lavastus', lav, shardi]);
  assert.deepEqual(readdirSync(join(lav, 'z3')), ['1']);
  const ulos = execFileSync('node', [VIE, 'kuiva', '--luettelo', lista, '--perityt', lista], { encoding: 'utf8' });
  assert.match(ulos, /kirjoituksia: muuttuneet 2 \+ 1/);
});

test('tarkistusotos: levyn MD5 = lähteen ETag, muuten rc 1 eikä vientiä', () => {
  const shardi = pallosarja({ '2/0/0': 'otos' });
  const md5 = createHash('md5').update('otos').digest('hex');
  const lista = join(mkdtempSync(join(tmpdir(), 'otos-')), 'delta.json');
  writeFileSync(lista, JSON.stringify({ tarkistus: [[2, 0, 0]] }));
  const listaus = (etag) => {
    const p = join(mkdtempSync(join(tmpdir(), 'ls-')), 'l.json');
    writeFileSync(p, JSON.stringify({ Contents: [{ Key: 'julisteet/pallo/laatat/V1/2/0/0.jpg', ETag: `"${etag}"` }] }));
    return p;
  };
  assert.equal(etagitListauksesta(readFileSync(listaus(md5), 'utf8')).get('2/0/0'), md5);
  assert.equal(spawnSync('node', [VIE, 'otos', '--listaus', listaus(md5), '--lista', lista, shardi]).status, 0);
  assert.equal(spawnSync('node', [VIE, 'otos', '--listaus', listaus('0'.repeat(32)), '--lista', lista, shardi]).status, 1);
});

test('polttoskriptissä ei ole ämpärin sisäistä kopiota (s3:// → s3://) eikä delta-kopiovaihetta', () => {
  const skripti = readFileSync(new URL('../tools/polta-paikallisesti.sh', import.meta.url), 'utf8');
  const rivit = skripti.split('\n').filter((r) => !r.trim().startsWith('#'));
  const s3s3 = rivit.filter((r) => /aws s3 (cp|sync|mv)\s+["']?s3:\/\/[^\s]*\s+["']?s3:\/\//.test(r) || /metadata-directive COPY/.test(r));
  assert.deepEqual(s3s3, []);
  assert.equal(/kopioi_delta_(pallo|pohja)/.test(rivit.join('\n')), false);
});
