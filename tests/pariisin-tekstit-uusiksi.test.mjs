/*
 * PARIISIN NOSTOTEKSTIT UUSIKSI, ERÄ 1 (SK 22.11.2026, KK 22.28): Vrain-Lucas, Temple-torni, Petit Palais ja Tour de France 1903
 * kirjoitettu selkeiksi kertomuksiksi Lavoisierin ja Pasteurin mallilla (imperfekti, aikajärjestys, ensimmäinen virke kertoo kuka ja missä).
 * Koneellinen tarkistus: Pariisin kuusi tarkistusta (tools/sisalto/noston-tarkistus.mjs), merkkirajat, versioiden synkka ja kielletyt vanhat lauseet.
 * Lähdeaineisto: docs/raportit/pariisin-tekstit-uusiksi-era1-20261122.md.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { tarkista, luettavatJaksot, merkkeja } from '../tools/sisalto/noston-tarkistus.mjs';
import { NAHTAVYYSJUTUT } from '../js/packs/nahtavyysjutut.js';
import { SKANDAALIT } from '../js/packs/skandaalit.js';
import { EUROOPAN_KADONNEET } from '../js/packs/monumentit-eurooppa.js';
import { MAALEHTINOSTOT_FRA } from '../js/packs/maalehtinostot-fra.js';

const JUURI = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PAKKAUS = path.join(JUURI, 'js', 'packs');

// Vanhat lauseet, joiden paluu pitää kaataa (TEHTÄVÄ E). Erä 2:n lauseet lisätään erän 2 PR:ssä.
const VANHAT_ERA_1 = ['kuuluisa matemaatikko osti', 'Philippe Augusten ajoista', 'Koristeissa on kullattua metallia',
  'seuraavana vuonna kisa oli vaarassa', 'hakkasivat kilpailijoita nuijilla'];

function kaikkiTekstitPackeissa() {
  return fs.readdirSync(PAKKAUS).filter((f) => f.endsWith('.js')).map((f) => [f, fs.readFileSync(path.join(PAKKAUS, f), 'utf8')]);
}

const temple = () => (EUROOPAN_KADONNEET.FRA ?? []).find((n) => n.id === 'hahmotelma-temple-torni');
const tour = () => ({ teksti: MAALEHTINOSTOT_FRA.find((n) => n.id === 'maalehti-tour-de-france-1903').lunastus[0] });

test('Pariisin erän 1 neljä tekstiä läpäisevät Pariisin tarkistukset ja merkkirajat', () => {
  const vrain = NAHTAVYYSJUTUT.pariisi['Vrain-Lucas'];
  const petit = NAHTAVYYSJUTUT.pariisi['Petit Palais'];
  assert.deepEqual(tarkista({ id: 'd:Vrain-Lucas', nimi: 'Vrain-Lucas', teksti: vrain.teksti }), [], 'Vrain-Lucas');
  assert.deepEqual(tarkista({ id: 'c:Petit Palais', nimi: 'Petit Palais', teksti: petit.teksti, vuodet: petit.vuodet, tarkistaRivit: true }), [], 'Petit Palais');
  for (const [nimi, e] of [['Vrain-Lucas', vrain], ['Petit Palais', petit]]) {
    const m = merkkeja(e.teksti);
    assert.ok(m >= 450 && m <= 900, `${nimi}: ${m} merkkiä`);
    assert.ok(e.teksti.split('\n\n').length >= 2 && e.teksti.split('\n\n').length <= 3, `${nimi}: kappaleita 2–3`);
  }
  const j = luettavatJaksot(temple());
  const teksti = j.map((x) => x.teksti).join('\n\n');
  assert.deepEqual(tarkista({ id: 'hahmotelma-temple-torni', nimi: 'Temple-torni', teksti, vuodet: j.flatMap((x) => x.vuodet ?? []), jaksollinen: true, tiukka: true }), [], 'Temple-torni');
  assert.ok(merkkeja(teksti) >= 700 && merkkeja(teksti) <= 1000, `Temple-torni: ${merkkeja(teksti)} merkkiä`);
  assert.ok(j.length >= 4 && j.length <= 5 && j.every((x) => merkkeja(x.teksti) >= 100 && merkkeja(x.teksti) <= 350), 'Temple-torni: jaksot 4–5, 100–350 merkkiä');
  const t = tour().teksti;
  assert.ok(merkkeja(t) >= 440 && merkkeja(t) <= 660, `Tour: ${merkkeja(t)} merkkiä`);
  assert.ok(!t.includes('\n\n'), 'Tour: yksi kappale');
});

test('Vrain-Lucasin nostoteksti ja skandaalikortti ovat sanatarkasti samat', () => {
  // SK 23.11.2026 (KK 16.40): skandaalissa kertomus kerran: kortti = ensimmäinen virke, teksti = loput; yhteen luettuna sanatarkasti sama kuin nostoteksti.
  const x = Object.values(SKANDAALIT).flat().find((s) => s.id === 'vrain-lucas-kirjevaarennokset');
  assert.equal(`${x.kortti} ${x.teksti}`, NAHTAVYYSJUTUT.pariisi['Vrain-Lucas'].teksti);
});

test('Tourin täkyn visan vastaus pysyy tekstissä ja ensimmäinen virke kertoo, kuka ja mitä', () => {
  const t = tour().teksti;
  assert.match(t, /Maurice Garin/);
  assert.match(t, /lähes kolme tuntia/);
  assert.match(t.split('. ')[0], /L'Auto/);
});

test('Erän 1 vanhat virheelliset lauseet eivät ole missään js/packs-tiedostossa', () => {
  for (const [tiedosto, sisalto] of kaikkiTekstitPackeissa()) {
    const normalisoitu = sisalto.replace(/'\s*\n\s*\+\s*'/g, '').replace(/"\s*\n\s*\+\s*"/g, '');
    for (const v of VANHAT_ERA_1) assert.ok(!normalisoitu.includes(v), `${tiedosto}: vanha lause "${v}"`);
  }
});
