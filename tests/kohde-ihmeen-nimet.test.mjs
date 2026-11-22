// Kaupunkikartan nimi → fokuskohteen nimi -aliaksen kohteen pitää löytyä (SK 22.11.2026, KK 12.39):
// jos kohde nimetään uudelleen, alias ei saa jäädä osoittamaan vanhaan nimeen ja pudottaa ihmekuvaa.
import test from 'node:test';
import assert from 'node:assert/strict';
import { KOHDE_IHMEEN_NIMET, matkakirjanIhme } from '../js/fokuskohteet.js';

test('jokaisen ihme-aliaksen kohteella on ihmekuva', () => {
  for (const [kaupunkikartta, fokus] of Object.entries(KOHDE_IHMEEN_NIMET)) {
    assert.ok(matkakirjanIhme(fokus), `alias "${kaupunkikartta}" → "${fokus}": kohdetta tai sen ihmekuvaa ei löydy`);
  }
});

test('Pyhän Paavalin katedraalin ihmekuva löytyy suoraan nimellä', () => {
  const ihme = matkakirjanIhme('Pyhän Paavalin katedraali');
  assert.ok(ihme, 'vanhan St Paulin ihmekuva puuttuu');
});
