// KYSYJÄT (skeema 1.79, LAV 15.12.2026): viennin oma tarkistus kokoelmalle kysyjat (lähde js/game.js ASKERS).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kysyjaKokoelma, YLEISET_KYSYJAT } from '../tools/vienti/kokoelmat.mjs';
import { ASKERS } from '../js/game.js';

test('kysyjät: jokainen ASKERS-rivi alkioksi lähteen järjestyksessä, yleinen = tyyppi null', () => {
  const k = kysyjaKokoelma((p) => { assert.equal(p, 'js/game.js'); return { ASKERS }; });
  const odotus = Object.entries(ASKERS).flatMap(([r, t]) => t.map((teksti, i) => [`${r}:${i}`, r === YLEISET_KYSYJAT ? null : r, teksti]));
  assert.deepEqual(k.alkiot.map((a) => [a.id, a.tyyppi, a.teksti]), odotus);
  assert.equal(k.alkiot.length, 21);
  const maarat = {};
  for (const a of k.alkiot) maarat[a.tyyppi ?? 'yleinen'] = (maarat[a.tyyppi ?? 'yleinen'] ?? 0) + 1;
  assert.deepEqual(maarat, { basaari: 4, aavikko: 3, meri: 3, sademetsa: 3, savanni: 2, ylanko: 2, yleinen: 4 });
  assert.equal(new Set(k.alkiot.map((a) => a.id)).size, k.alkiot.length);
});
