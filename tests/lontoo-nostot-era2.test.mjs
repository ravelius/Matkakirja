/*
 * LONTOON NOSTOT PARIISIN MALLILLA, ERÄ 2 (SK 22.11.2026): viisi kohdetta jaksoina (Crystal Palace, Vanha London Bridge,
 * Old Tolbooth, Newgate, Whitehall). Jokainen kulkee Pariisin kuuden tarkistuksen läpi (tools/sisalto/noston-tarkistus.mjs:
 * alku, isoisa, jarjestys, pituus, rivit); ei nimi-, esittely- eikä isoisäjaksoa (KK 22.11.2026 21.00), jaksot ovat kertojan leipätekstiä.
 * Lähdeaineisto: docs/raportit/lontoo-era2-nostot-teksti-20261122.md.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tarkista, luettavatJaksot, merkkeja } from '../tools/sisalto/noston-tarkistus.mjs';
import { FOKUSKOHTEET_GBR } from '../js/packs/fokuskohteet-gbr.js';
import { EUROOPAN_KADONNEET } from '../js/packs/monumentit-eurooppa.js';

const ERA_2 = ['crystal-palace', 'vanha-london-bridge', 'hahmotelma-old-tolbooth', 'hahmotelma-newgate', 'hahmotelma-whitehall'];
const KOHTEET = [...FOKUSKOHTEET_GBR, ...(EUROOPAN_KADONNEET.GBR ?? [])].filter((n) => ERA_2.includes(n.id));

test('Lontoon erän 2 viisi nostoa löytyvät jaksollisina', () => {
  assert.deepEqual(KOHTEET.map((n) => n.id).sort(), [...ERA_2].sort());
  for (const n of KOHTEET) {
    assert.ok(Array.isArray(n.jaksot) && n.jaksot.length >= 3 && n.jaksot.length <= 5, `${n.id}: jaksoja`);
    assert.equal(n.jaksot.at(-1).osa, 'tanaan', `${n.id}: viimeinen jakso tänään`);
    assert.ok(!n.jaksot.some((j) => j.osa === 'nimi' || j.osa === 'esittely' || j.aani), `${n.id}: ei nimi-, esittely- eikä isoisäjaksoa`);
    assert.equal(n.kysymykset.length, 3, `${n.id}: Pulun kysymyksiä kolme`);
  }
});

test('Lontoon erän 2 tekstit läpäisevät kaikki kuusi tarkistusta (nimi ensimmäisessä virkkeessä, vuodet nousevasti, ≤ 1 000 merkkiä, vuosirivit)', () => {
  for (const n of KOHTEET) {
    const j = luettavatJaksot(n);
    const teksti = j.map((x) => x.teksti).join('\n\n');
    assert.ok(merkkeja(teksti) <= 1000, `${n.id}: ${merkkeja(teksti)} merkkiä`);
    assert.deepEqual(tarkista({ id: n.id, nimi: n.nimi, teksti, vuodet: j.flatMap((x) => x.vuodet ?? []), jaksollinen: true, tiukka: true }), [], n.id);
  }
});

test('Lontoon erän 2 luetussa tekstissä ei ole sanaa isoisä eikä aiemmin korjattuja virheitä', () => {
  const kielletyt = [/isoisä/i, /1 500 huonetta/, /märkä/i, /39 viikossa/, /rautaovi/, /toinen klassisin/i, /yhdeksän hehtaaria/];
  for (const n of KOHTEET) {
    const kaikki = JSON.stringify([n.teksti, n.jaksot, n.nappi, n.otsikko, n.kysymykset, n.visa, n.ihme?.selite, n.ihme?.lyhyt]);
    for (const k of kielletyt) assert.ok(!k.test(kaikki), `${n.id}: ${k}`);
  }
});
