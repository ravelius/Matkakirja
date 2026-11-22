// Nähtävyyksien tärkeysjärjestys saapumisruudun kuville (SK 22.11.2026): data/nahtavyyksien-tarkeys.json
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { KAUPUNKIKARTAT } from '../js/packs/maakartat.js';

const T = JSON.parse(fs.readFileSync(new URL('../data/nahtavyyksien-tarkeys.json', import.meta.url), 'utf8'));
const KIERROS = ['pariisi', 'lontoo', 'amsterdam', 'wien', 'rooma'];

test('tärkeyslista: jokainen nimi on kaupungin kohdekartan kohde, enintään 8, ei kaksoiskappaleita', () => {
  for (const [kaup, nimet] of Object.entries(T)) {
    if (kaup.startsWith('_')) continue;
    assert.ok(KAUPUNKIKARTAT[kaup], `${kaup}: ei kohdekarttaa`);
    assert.ok(nimet.length >= 1 && nimet.length <= 8, `${kaup}: ${nimet.length} kohdetta`);
    assert.equal(new Set(nimet).size, nimet.length, `${kaup}: kaksoiskappale`);
    const kartalla = new Set(KAUPUNKIKARTAT[kaup].kohteet.map((k) => k.nimi));
    for (const n of nimet) assert.ok(kartalla.has(n), `${kaup}: "${n}" ei ole kohdekartalla`);
  }
});

test('tärkeyslista: ei tarinapaikkoja eikä kadonneita, ei kierroksen kaupunkeja', () => {
  for (const [kaup, nimet] of Object.entries(T)) {
    if (kaup.startsWith('_')) continue;
    assert.ok(!KIERROS.includes(kaup), `${kaup}: kierroksen kaupungin järjestys on Kaupunkikierrokset.json`);
    for (const n of nimet) {
      const k = KAUPUNKIKARTAT[kaup].kohteet.find((x) => x.nimi === n);
      assert.ok(!k.tarinapaikka, `${kaup}:${n} on tarinapaikka`);
      assert.notEqual(k.tagi, 'kadonneet', `${kaup}:${n} on kadonnut`);
    }
  }
});

test('tärkeyslista: kaikilla kohdekartan kaupungeilla (paitsi kierros ja ne, joilla ei ole kohteita) on lista', () => {
  const puuttuu = Object.keys(KAUPUNKIKARTAT).filter((k) => !KIERROS.includes(k) && !T[k] && KAUPUNKIKARTAT[k].kohteet.length > 0);
  assert.deepEqual(puuttuu, []);
});

test('tärkeyslista: yksi kohde per Wikidata-tunniste (ei kaksoiskohteita) ja väärät tunnisteet eivät johda', () => {
  const sij = JSON.parse(fs.readFileSync(new URL('../data/kohdekartat-sijainnit.json', import.meta.url), 'utf8'));
  const tun = JSON.parse(fs.readFileSync(new URL('../data/kohdetunnisteet.json', import.meta.url), 'utf8'));
  const valimuisti = JSON.parse(fs.readFileSync(new URL('../data/nahtavyyksien-sivustolinkit.json', import.meta.url), 'utf8'));
  const tiedot = valimuisti.tiedot;
  const luokat = valimuisti.luokat;
  // paikkaa tai rakennusta tarkoittavat juuriluokat (sama lista kuin tarkeys.mjs:n SALLITUT_JUURET)
  const src = fs.readFileSync(new URL('../tools/sisalto/tarkeys.mjs', import.meta.url), 'utf8');
  const sallitut = new Set([...src.match(/SALLITUT_JUURET = new Set\(\[([\s\S]*?)\]\)/)[1].matchAll(/'(Q\d+)'/g)].map((m) => m[1]));
  const qid = (kaup, nimi) => (sij[kaup] || []).find((e) => e.id === `${kaup}:${nimi}`)?.qid || tun[`${kaup}:${nimi}`]?.qid;
  for (const [kaup, nimet] of Object.entries(T)) {
    if (kaup.startsWith('_')) continue;
    const qs = nimet.map((n) => qid(kaup, n)).filter(Boolean);
    assert.equal(new Set(qs).size, qs.length, `${kaup}: sama tunniste kahdesti listalla`);
    // väärän tunnisteen kohde (ihminen/asutus) ei saa edetä lukunsa perusteella: se on kaikkien luvullisten jälkeen
    const vaara = (n) => {
      const t = tiedot[qid(kaup, n)];
      if (!t) return false;
      const vaaraTyyppi = t.p31.length > 0 && !t.p31.some((c) => (luokat[c] || [c]).some((a) => sallitut.has(a)));
      return (t.p31.includes('Q5') || t.synt || t.asuk || vaaraTyyppi) && !/yliopisto/i.test(n);
    };
    const viimeinenLuvullinen = nimet.map((n, i) => (qid(kaup, n) && !vaara(n) ? i : -1)).reduce((m, i) => Math.max(m, i), -1);
    nimet.forEach((n, i) => { if (vaara(n)) assert.ok(i > viimeinenLuvullinen, `${kaup}:${n}: väärä tunniste nostaa kohteen luvullisten edelle`); });
  }
});

test('KK:n käsin-ohitus: jokainen ohituslista koostuu kaupungin kohdekartan kohteista (enintään 8)', () => {
  const O = JSON.parse(fs.readFileSync(new URL('../data/nahtavyyksien-tarkeys-ohitus.json', import.meta.url), 'utf8'));
  for (const [kaup, nimet] of Object.entries(O)) {
    if (kaup.startsWith('_')) continue;
    assert.ok(KAUPUNKIKARTAT[kaup], `${kaup}: ei kohdekarttaa`);
    assert.ok(nimet.length <= 8, `${kaup}: yli 8`);
    const kartalla = new Set(KAUPUNKIKARTAT[kaup].kohteet.map((k) => k.nimi));
    for (const n of nimet) assert.ok(kartalla.has(n), `${kaup}: "${n}" ei kohdekartalla`);
    assert.deepEqual(T[kaup], nimet, `${kaup}: ohitus ei näy tuloksessa (aja tools/sisalto/tarkeys.mjs)`);
  }
});

test('tärkeyslista: Dhow-satamalla ei ole alustyypin tunnistetta (Q171799 = dhow) ja Al Fahidin linnoitus on Dubain ykkönen', () => {
  const sij = JSON.parse(fs.readFileSync(new URL('../data/kohdekartat-sijainnit.json', import.meta.url), 'utf8'));
  assert.notEqual(sij.dubai.find((e) => e.id === 'dubai:Dhow-satama').qid, 'Q171799');
  assert.equal(T.dubai[0], 'Al Fahidin linnoitus');
});

test('tärkeyslista: oikean tunnisteen yliopistot eivät putoa listan loppuun (tyyppitarkistus ei hylkää korkeakouluja)', () => {
  assert.equal(T.dublin[0], 'Trinity College');
  assert.equal(T.vilna[0], 'Vilnan yliopisto');
  assert.equal(T.nairobi[0], 'Nairobin yliopisto');
  assert.equal(T.bogota[0], 'Andesin yliopisto');
});

test('tärkeyslista: rakennuksen tunniste luokalla "perintökohde" ei hylkää kohdetta (Saltan cabildo, Santarémin kirkko ja museo)', () => {
  assert.equal(T.salta[1], 'Saltan cabildo');
  assert.deepEqual(T.santarem.slice(0, 2), ['Nossa Senhora da Conceição -katedraali', 'Museu Dica Frazão']);
});
