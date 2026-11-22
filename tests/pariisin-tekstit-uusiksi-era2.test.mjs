/*
 * PARIISIN NOSTOTEKSTIT UUSIKSI, ERÄ 2 (SK 23.11.2026): Curie 1898, Eiffel-torni 1888, Bastilji 1789 ja Lumière 1895 (historian hetket)
 * kirjoitettu selkeiksi kertomuksiksi erän 1 mallilla (imperfekti, aikajärjestys, ensimmäinen virke kertoo kuka ja missä).
 * Koneellinen tarkistus: noston-tarkistus.mjs, merkkirajat, kielletyt vanhat lauseet. Lähdeaineisto: docs/raportit/pariisin-tekstit-uusiksi-era2-20261123.md.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { tarkista, merkkeja } from '../tools/sisalto/noston-tarkistus.mjs';
import { HISTORIAN_HETKET } from '../js/packs/historian-hetket.js';

const PAKKAUS = path.join(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), 'js', 'packs');
const IDT = ['marie-curie-hangaari-1898', 'eiffel-torni-1888', 'ranskan-vallankumous-bastilji-1789', 'lumiere-elokuva-1895'];
const hetki = (id) => HISTORIAN_HETKET.find((h) => h.id === id);

// Vanhat lauseet, joiden paluu pitää kaataa (lähdetarkistuksessa väärät, lähteettömät tai ristiriitaiset).
const VANHAT_ERA_2 = ['Marie kantaa koeputkia taskussaan', 'ruumiinavaussali', 'Rue Lhomondin pihan', 'tonnista malmia',
  'Kuva on 46 sekuntia pitkä', 'ensimmäinen elokuvavitsi', 'keksii temppuelokuvan', 'Yhtään reikää ei porata',
  'Eiffel osti heidän patenttinsa', 'Työn aikana kuolee yksi rakentaja', 'kaksi miestä takoo', 'ilman suojakaiteita',
  'Perimätiedon mukaan Lafayette', 'ettei keksinnöllä ole tulevaisuutta', 'Sen ravintoloiden sisäänkäynnillä'];

test('Erän 2 neljä hetkeä läpäisevät tarkistukset, merkkirajat ja kaksi kappaletta', () => {
  for (const id of IDT) {
    const h = hetki(id);
    assert.ok(h, id);
    assert.deepEqual(tarkista({ id, nimi: h.nimio, teksti: h.teksti, vuodet: h.vuodet, tarkistaRivit: false }), [], id);
    const m = merkkeja(h.teksti);
    assert.ok(m >= 500 && m <= 900, `${id}: ${m} merkkiä`);
    assert.equal(h.teksti.split('\n\n').length, 2, `${id}: kaksi kappaletta`);
  }
});

test('Erän 2 hetkien visat ja kysymykset vastaavat tekstiä', () => {
  assert.match(hetki('marie-curie-hangaari-1898').teksti, /kymmenesosagramma radiumkloridia/);
  assert.match(hetki('eiffel-torni-1888').teksti, /neljän miehen ryhmä/);
  assert.match(hetki('eiffel-torni-1888').lehtiTehtava.vaihtoehdot[hetki('eiffel-torni-1888').lehtiTehtava.oikea], /Neljä/);
  const b = hetki('ranskan-vallankumous-bastilji-1789');
  assert.match(b.teksti, /ruutia sillä ei ollut/);
  assert.match(b.teksti, /ei ollut jäljellä mitään/);
  assert.match(hetki('lumiere-elokuva-1895').teksti, /alle minuutin/);
  assert.match(hetki('lumiere-elokuva-1895').teksti, /ei ollut kaupallista tulevaisuutta/);
});

test('Erän 2 vanhat virheelliset lauseet eivät ole missään js/packs-tiedostossa', () => {
  for (const f of fs.readdirSync(PAKKAUS).filter((x) => x.endsWith('.js'))) {
    const s = fs.readFileSync(path.join(PAKKAUS, f), 'utf8').replace(/'\s*\n\s*\+\s*'/g, '').replace(/"\s*\n\s*\+\s*"/g, '');
    for (const v of VANHAT_ERA_2) assert.ok(!s.includes(v), `${f}: vanha lause "${v}"`);
  }
});
