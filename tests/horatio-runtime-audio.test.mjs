import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import {
  AANI_JUURI, HORATIO_TUOTANTO, VERSIOIDUT_HORATIO_AANET,
  aaniUrl, horatioAanenKesto,
} from '../js/media.js';
import { FOKUSVIRRAT } from '../js/packs/fokusvirrat.js';

/*
 * Completed-tuotantokuittien exact finalObjectKey + finalAudio-kesto.
 *
 * 14.9.2026: 40 kaupunkia neljästä Horatio–Livia-Eurooppa-erästä
 * (horatio-9c5b6e4dd75608cdbe8e, -91c7e2c997078439dee1,
 * -623e51c1cd57ec159a43, -1c804d7ab293dc259dae). Viisi kaupunkia —
 * sisilia, islanti, alpit, lappi, tromssa — jäi ElevenLabsin kiintiön
 * takia äänittämättä, joten niiden rivit ovat yhä 13.9.2026 kuiteista;
 * myös niiden teksti on pidetty 13.9. asussa (ks. js/media.js).
 */
const ODOTETUT = [
  ['alpit', '787070b96f4c', 'horatio-1d5aa6a08222250d94c8', 24.346],
  ['amsterdam', '439bf050af65', 'horatio-623e51c1cd57ec159a43', 23.876],
  ['ateena', '6e3a07e879bb', 'horatio-9c5b6e4dd75608cdbe8e', 30.929],
  ['barcelona', '439bf050af65', 'horatio-623e51c1cd57ec159a43', 22.047],
  ['bergen', '439bf050af65', 'horatio-91c7e2c997078439dee1', 23.406],
  ['berliini', '6e3a07e879bb', 'horatio-9c5b6e4dd75608cdbe8e', 20.02],
  ['budapest', '439bf050af65', 'horatio-91c7e2c997078439dee1', 22.674],
  ['bukarest', '6e3a07e879bb', 'horatio-9c5b6e4dd75608cdbe8e', 23.719],
  ['dublin', '439bf050af65', 'horatio-623e51c1cd57ec159a43', 22.82],
  ['dubrovnik', '439bf050af65', 'horatio-91c7e2c997078439dee1', 25.14],
  ['edinburgh', '439bf050af65', 'horatio-623e51c1cd57ec159a43', 22.361],
  ['firenze', '439bf050af65', 'horatio-623e51c1cd57ec159a43', 23.327],
  ['granada', '439bf050af65', 'horatio-1c804d7ab293dc259dae', 22.282],
  ['helsinki', '439bf050af65', 'horatio-91c7e2c997078439dee1', 23.876],
  ['islanti', '787070b96f4c', 'horatio-1d5aa6a08222250d94c8', 18.051],
  ['istanbul', '6e3a07e879bb', 'horatio-9c5b6e4dd75608cdbe8e', 21.14],
  ['kiova', '439bf050af65', 'horatio-1c804d7ab293dc259dae', 19.226],
  ['kobenhavn', '439bf050af65', 'horatio-91c7e2c997078439dee1', 24.921],
  ['krakova', '439bf050af65', 'horatio-1c804d7ab293dc259dae', 21.002],
  ['kreeta', '439bf050af65', 'horatio-1c804d7ab293dc259dae', 17.868],
  ['lappi', '4ac41585d691', 'horatio-8270eb898650a10b5b52', 22.753],
  ['lissabon', '439bf050af65', 'horatio-623e51c1cd57ec159a43', 22.34],
  ['lontoo', '439bf050af65', 'horatio-91c7e2c997078439dee1', 31.948],
  ['madrid', '6e3a07e879bb', 'horatio-9c5b6e4dd75608cdbe8e', 24.921],
  ['marseille', '439bf050af65', 'horatio-623e51c1cd57ec159a43', 22.58],
  ['moskova', '439bf050af65', 'horatio-1c804d7ab293dc259dae', 25.469],
  ['odessa', '439bf050af65', 'horatio-1c804d7ab293dc259dae', 17.868],
  ['oslo', '439bf050af65', 'horatio-623e51c1cd57ec159a43', 20.036],
  ['pariisi', '6e3a07e879bb', 'horatio-9c5b6e4dd75608cdbe8e', 30.354],
  ['pietari', '439bf050af65', 'horatio-1c804d7ab293dc259dae', 18.129],
  ['praha', '439bf050af65', 'horatio-91c7e2c997078439dee1', 22.988],
  ['riika', '439bf050af65', 'horatio-623e51c1cd57ec159a43', 23.719],
  ['rooma', '6e3a07e879bb', 'horatio-9c5b6e4dd75608cdbe8e', 20.846],
  ['sarajevo', '6e3a07e879bb', 'horatio-9c5b6e4dd75608cdbe8e', 20.036],
  ['sevilla', '439bf050af65', 'horatio-91c7e2c997078439dee1', 24.529],
  ['sisilia', '787070b96f4c', 'horatio-1d5aa6a08222250d94c8', 25.234],
  ['sofia', '6e3a07e879bb', 'horatio-9c5b6e4dd75608cdbe8e', 18.599],
  ['tallinna', '439bf050af65', 'horatio-91c7e2c997078439dee1', 20.036],
  ['tampere', '439bf050af65', 'horatio-1c804d7ab293dc259dae', 24.451],
  ['tromssa', '4ac41585d691', 'horatio-8270eb898650a10b5b52', 22.439],
  ['tukholma', '439bf050af65', 'horatio-91c7e2c997078439dee1', 19.487],
  ['varsova', '439bf050af65', 'horatio-1c804d7ab293dc259dae', 31.62],
  ['venetsia', '439bf050af65', 'horatio-623e51c1cd57ec159a43', 23.327],
  ['vilna', '439bf050af65', 'horatio-1c804d7ab293dc259dae', 22.34],
  ['wien', '6e3a07e879bb', 'horatio-9c5b6e4dd75608cdbe8e', 24.58],
];

/*
 * 11.10.2026: Äänittäjän viisi suoraan ämpärin juureen viemää luentaa
 * (ei versions-alikansiota eikä tuotantokuittia). Kesto = äänitteen todellinen kesto
 * (afinfo, kuten kuitillisilla; PT 11.10.), aikaleimojen kesto ≤ 0,05 s lyhyempi.
 */
const VERSIOIMATTOMAT = [
  // 15.10.2026: eleven_v3-uusinta (Äänittäjä), ämpärissä -v3-nimellä; kesto sis. 0,7 s hännän.
  ['bryssel', 39.549],
  ['kosice', 43.050],
  ['ljubljana', 38.426],
  ['luxemburg', 41.691],
  ['valletta', 36.571],
];

// v42 (25.12.2026): voimakkuuskorjatut luennat uudessa polussa; nämä 3 jäivät ennalleen.
const ENNALLAAN = new Set(['riika', 'sarajevo', 'sevilla']);

test('Horatio-runtime on exact 45/45 completed-kuittien final-avaimissa ja kestoissa', () => {
  assert.equal(ODOTETUT.length, 45);
  assert.equal(new Set(ODOTETUT.map(([id]) => id)).size, 45);
  assert.equal(Object.keys(HORATIO_TUOTANTO).length, 45 + VERSIOIMATTOMAT.length);
  assert.equal(Object.keys(VERSIOIDUT_HORATIO_AANET).length, 45 + VERSIOIMATTOMAT.length);

  for (const [id, commit, batch, kesto] of ODOTETUT) {
    const nimi = `puhe-fokus-matkakirja-${id}.mp3`;
    const polku = `${ENNALLAAN.has(id) ? '' : 'aanet/luennat/v42/tiedostot/'}audio/versions/horatio/${commit}/${batch}/${nimi}`;
    assert.deepEqual(HORATIO_TUOTANTO[nimi], { polku, kesto }, id);
    assert.equal(VERSIOIDUT_HORATIO_AANET[nimi], polku, id);
    assert.equal(aaniUrl(`assets/audio/${nimi}`), `${AANI_JUURI}${polku}`, id);
    assert.equal(horatioAanenKesto(`assets/audio/${nimi}`), kesto, id);
    assert.equal(horatioAanenKesto(`${AANI_JUURI}${polku}`), kesto, id);
    // Pariisin (11.11.2026), Lontoon (15.11.2026), Wienin, Rooman ja Amsterdamin (16.11.2026) isoisä: uusi ääni (kaupunki-intro-v3) täytenä ämpäri-URL:na; vanha Horatio-rivi jää taulukkoon.
    const odotettuAanite = (id === 'pariisi' || id === 'lontoo' || id === 'wien' || id === 'rooma' || id === 'amsterdam')
      ? `${AANI_JUURI}aanet/kaupunki-intro-v3/isoisa-${id}.mp3` : `assets/audio/${nimi}`;
    assert.equal(FOKUSVIRRAT[id]?.matkakirja?.aanite, odotettuAanite, id);
  }
});

test('versioimattomat luennat: tavallinen audio/-polku (-v3), kesto aikaleimoista ja pakissa aanite', () => {
  for (const [id, kesto] of VERSIOIMATTOMAT) {
    const nimi = `puhe-fokus-matkakirja-${id}.mp3`;
    const polku = `audio/puhe-fokus-matkakirja-${id}-v3.mp3`;
    assert.deepEqual(HORATIO_TUOTANTO[nimi], { polku, kesto }, id);
    assert.equal(aaniUrl(`assets/audio/${nimi}`), `${AANI_JUURI}${polku}`, id);
    assert.equal(horatioAanenKesto(`assets/audio/${nimi}`), kesto, id);
    assert.equal(FOKUSVIRRAT[id]?.matkakirja?.aanite, `assets/audio/${nimi}`, id);
    const aikaleimat = JSON.parse(readFileSync(
      new URL(`../assets/aikaleimat/puhe-fokus-matkakirja-${id}.aikaleimat.json`, import.meta.url), 'utf8'));
    assert.equal(aikaleimat.aani.nimi, `puhe-fokus-matkakirja-${id}-v3.mp3`, id);
    assert.ok(kesto - aikaleimat.kesto / 1000 >= 0 && kesto - aikaleimat.kesto / 1000 < 0.05, id);
    assert.equal(aikaleimat.teksti, FOKUSVIRRAT[id].matkakirja.teksti, id);
  }
});

test('Horatio-kestohaku ei arvaa muun aanen kestoa', () => {
  assert.equal(horatioAanenKesto('assets/audio/efekti-klik.mp3'), null);
  assert.equal(horatioAanenKesto(null), null);
});
