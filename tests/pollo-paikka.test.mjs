/*
 * PULUN VASTAUS EI LIIKUTA KARTTAA (omistaja 21.12.2026, P-261221-29: "Ei kamera saa lentää pulun vastauksessa").
 *
 * Webin paikannäyttö (kamera-ajo, merkki, Palaa-nappi; 6.9.–21.12.2026) on poistettu. Kysymyksen ajo ilman kameraa:
 * tests/pollo-peruutus.test.mjs; selaimessa: tools/savukkeet/savuke-pulu-paikka.mjs.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { kelpaakoAsteet } from '../js/pulu-paikka.js';
import { poimiPaikka } from '../tools/pollo/worker.js';
import { tyhjaaEiKoodi } from '../tools/lahde-tyhjays.mjs';

const lue = (polku) => readFileSync(new URL(`../${polku}`, import.meta.url), 'utf8');

test('Pulu ei aja kameraa: ei paikannäytön kytkentää, kameraa, merkkiä eikä Palaa-nappia', () => {
  for (const polku of ['js/pollo.js', 'js/pulu-paikka.js']) {
    assert.doesNotMatch(tyhjaaEiKoodi(lue(polku)), /ajaKamera|naytaPaikka|asetaPaikkanaytto|paikkaKentta/, polku);
  }
  assert.doesNotMatch(tyhjaaEiKoodi(lue('js/main.js')), /pulu-paikka|kytkePulunPaikannus/);
  assert.doesNotMatch(lue('css/styles.css'), /\.pulu-(?:paikka|palaa)/);
});

test('mahdottomat koordinaatit hylätään', () => {
  assert.ok(kelpaakoAsteet(37.07, 22.43));
  assert.ok(kelpaakoAsteet(-33.9, 151.2));
  assert.equal(kelpaakoAsteet(0, 0), false, 'Null Island on tyhjän kentän oletus');
  assert.equal(kelpaakoAsteet(95, 10), false);
  assert.equal(kelpaakoAsteet(10, 200), false);
  assert.equal(kelpaakoAsteet(Number.NaN, 10), false);
  assert.equal(kelpaakoAsteet('37', '22'), false);
});

test('workerin paikkarivi jäsentyy vain kelvollisena', () => {
  const hyva = poimiPaikka('Vastaus.\nJATKOT:\nEka?\nToka?\nPAIKKA: Sparta | 37.07 | 22.43 | kaupunki');
  assert.deepEqual(hyva, {
    nimi: 'Sparta', lat: 37.07, lon: 22.43, tarkkuus: 'kaupunki',
  });
  assert.equal(poimiPaikka('Vastaus ilman paikkaa.\nJATKOT:\nEka?\nToka?'), null);
  assert.equal(poimiPaikka('PAIKKA: Sparta | 999 | 22.43 | kaupunki'), null);
  assert.equal(poimiPaikka('PAIKKA: Null | 0 | 0 | kaupunki'), null);
  assert.equal(poimiPaikka('PAIKKA: Sparta'), null);
  // Tuntematon tarkkuus tarkoittaa kaupunkia, ei virhettä.
  assert.equal(poimiPaikka('PAIKKA: Sparta | 37.07 | 22.43 | kylä')?.tarkkuus, 'kaupunki');
});
