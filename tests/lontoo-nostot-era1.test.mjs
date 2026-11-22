/*
 * LONTOON NOSTOT PARIISIN MALLILLA, ERÄ 1 (KK 19.49, P-261122-33): sana "isoisä" pois luetuista nostotekstistä.
 * Kymmenen tekstiä (hahmotelma-newgate + 9 nähtävyysjuttua) kulkevat Pariisin kuuden tarkistuksen läpi
 * (tools/sisalto/noston-tarkistus.mjs: alku, isoisa, jarjestys, pituus); mikään Lontoon luettu teksti ei saa sisältää sanaa isoisä.
 * Juttu ja täkynoston oma teksti (fokusvirta-lontoo.js) pysyvät samoina tests/nostot-kartalla.test.mjs:ssä.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tarkista, luettavatJaksot } from '../tools/sisalto/noston-tarkistus.mjs';
import { FOKUSKOHTEET_GBR } from '../js/packs/fokuskohteet-gbr.js';
import { EUROOPAN_KADONNEET } from '../js/packs/monumentit-eurooppa.js';
import { NAHTAVYYSJUTUT } from '../js/packs/nahtavyysjutut.js';
import { HISTORIAN_HETKET } from '../js/packs/historian-hetket.js';

const ERA_1 = ['hahmotelma-newgate', 'j:Cheapsiden kätkö', 'j:Millennium Bridgen portaat', 'j:Savusumu 1952', 'j:Händel ja Hendrix',
  'j:Johnson 1755', 'j:Punch 1662', 'j:Baird 1926', 'j:Sähkötin 1837', 'j:Crystal Palace 1851'];

function lontoonNostot() {
  const tulos = [];
  for (const n of [...FOKUSKOHTEET_GBR, ...(EUROOPAN_KADONNEET.GBR ?? [])]) {
    if (Array.isArray(n.jaksot)) {
      const j = luettavatJaksot(n);
      tulos.push({ id: n.id, nimi: n.nimi, teksti: j.map((x) => x.teksti).join('\n\n'), vuodet: j.flatMap((x) => x.vuodet ?? []), jaksollinen: true, tiukka: true });
    } else tulos.push({ id: n.id, nimi: n.nimi, teksti: n.teksti ?? '' });
  }
  for (const [nimi, e] of Object.entries(NAHTAVYYSJUTUT.lontoo)) tulos.push({ id: `j:${nimi}`, nimi, teksti: e.teksti });
  for (const h of HISTORIAN_HETKET) if (/lontoo|london/i.test(JSON.stringify(h).slice(0, 400))) tulos.push({ id: `h:${h.otsikko}`, nimi: h.otsikko, teksti: h.teksti });
  return tulos;
}

test('Lontoon luetussa nostotekstissä ei ole sanaa isoisä', () => {
  const nostot = lontoonNostot();
  assert.ok(nostot.length >= 57, `Lontoon nostoja ${nostot.length}`);
  assert.deepEqual(nostot.filter((n) => tarkista(n).includes('isoisa')).map((n) => n.id), []);
});

test('Lontoon erän 1 kymmenen tekstiä läpäisevät kaikki tarkistukset', () => {
  const nostot = lontoonNostot();
  for (const id of ERA_1) {
    const n = nostot.find((x) => x.id === id);
    assert.ok(n, `puuttuu: ${id}`);
    assert.deepEqual(tarkista(n), [], id);
  }
});
