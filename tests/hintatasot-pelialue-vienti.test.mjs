// HINTATASO JA PELIALUE (skeema 1.78, LAV 14.12.2026): viennin oma tarkistus kaupungin tasolle ja pelialueelle.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kaupunginHintataso, onPelialueella, HINTATASON_ARVOT } from '../tools/vienti/kokoelmat.mjs';
import { HINTATASOT } from '../js/packs/hintatasot.js';
import PELIALUE from '../tools/vienti/pelialue.json' with { type: 'json' };

test('hintataso: taulukon porras maan mukaan, puuttuva ja tuntematon maa keski', () => {
  for (const [maa, taso] of Object.entries(HINTATASOT)) assert.equal(kaupunginHintataso(maa), taso);
  assert.ok(Object.values(HINTATASOT).every((t) => HINTATASON_ARVOT.has(t)));
  assert.equal(kaupunginHintataso(null), 'keski');
  assert.equal(kaupunginHintataso('XXX'), 'keski');
});

test('pelialue: mantereet ja saumakaupungit datasta, muu manner ei', () => {
  const m = PELIALUE.mantereet[0];
  assert.equal(onPelialueella('a', m), true);
  for (const s of PELIALUE.saumakaupungit[m] ?? []) assert.equal(onPelialueella(s, 'muu-manner'), true);
  assert.equal(onPelialueella('a', 'muu-manner'), false);
  assert.equal(onPelialueella('a', null), false);
  assert.equal(onPelialueella('a', m, {}), false);   // ei määritelmää: ei rajausta riviltä (uusi peli: koko lauta)
});
