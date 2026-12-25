/* Isoisän kuvateksti: vuosi 1873 vain lähtövuoden paikoissa (matka 1873–1875,
 * P-261224-19; KK P2). Muiden paikkojen vuodet lisätään, kun kuukaudet lukitaan. */
import assert from 'node:assert/strict';

export const VUODEN_1873_PAIKAT = new Set([
  'Lontoo', 'Pariisi', 'Amsterdam', 'Wien', 'Hallstatt', 'Konstantinopoli', 'Troija',
  'Kairo', 'Giza', 'Siinai', 'Petra', 'Baalbek', 'Aleksandria',
]);

export function tarkistaKuvatekstinVuosi(teksti, viesti = '') {
  const osat = /^(?:Isoisä, |Isoisän ottama kuva, )?(.+?)(, 1873)?$/.exec(teksti);
  assert.ok(osat, `${viesti} kuvateksti: ${teksti}`);
  assert.equal(Boolean(osat[2]), VUODEN_1873_PAIKAT.has(osat[1]),
    `${viesti} vuosi 1873 vain lähtövuoden paikoissa: ${teksti}`);
}
