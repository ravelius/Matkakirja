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
