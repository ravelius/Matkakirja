/*
 * Yksi aihe = yksi nosto kaupungin liuskassa (KK 23.11.2026 02.58, SK).
 * Vanha historian hetki, jonka aiheesta on uusi jaksollinen nosto (fokuskohde), on kohdekartalla `korvattuNostolla`-merkittynä
 * piilopisteenä: data, lehtisivu, visa, kuvat ja äänet säilyvät, mutta kohde ei ole Pariisin tarinakohteissa (nostoliuskassa).
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { KAUPUNKIKARTAT, kaupunginTarinakohteet, kaupunkikartanKohteet } from '../js/packs/maakartat.js';
import { FOKUSKOHTEET_FRA } from '../js/packs/fokuskohteet-fra.js';
import { HISTORIAN_HETKET } from '../js/packs/historian-hetket.js';

const FOKUS = new Set(FOKUSKOHTEET_FRA.map((f) => f.id));
const kartta = KAUPUNKIKARTAT.pariisi;
const nostot = (k) => [].concat(k.nosto ?? []);
const metreina = (a, b) => Math.hypot((a.lat - b.lat) * 111000, (a.lon - b.lon) * 111000 * Math.cos((a.lat * Math.PI) / 180));
const PARIT = {
  'Curie 1898': 'curie-1898', 'Lavoisier 1780': 'lavoisier-1780', 'Pasteur 1862': 'pasteur-1862',
  'Bastilji 1789': 'bastilji', 'Eiffel-torni 1888': 'eiffel-torni', 'Lumière 1895': 'lumiere-1895',
};

test('Pariisin tarinakohteissa ei ole vanhaa hetkeä, jonka aiheesta on uusi jaksollinen nosto', () => {
  const liuska = kaupunginTarinakohteet(kartta);
  const kaksoset = [];
  for (const t of liuska.filter((x) => nostot(x).some((n) => n.startsWith('hetki-')))) {
    for (const k of kaupunkikartanKohteet(kartta)) {
      if (nostot(k).some((n) => FOKUS.has(n)) && metreina(t, k) < 30) kaksoset.push(`${t.nimi} ~ ${k.nimi}`);
    }
  }
  assert.deepEqual(kaksoset, []);
});

test('korvatut hetket: kuusi paria, korvaaja on kartan nosto, hetken data ja lehtisivu säilyvät', () => {
  const korvatut = (kartta.kohteet ?? []).filter((k) => k.korvattuNostolla);
  assert.deepEqual(Object.fromEntries(korvatut.map((k) => [k.nimi, k.korvattuNostolla])), PARIT);
  for (const k of korvatut) {
    assert.ok(FOKUS.has(k.korvattuNostolla), `${k.nimi}: korvaaja ${k.korvattuNostolla} ei ole fokuskohde`);
    assert.ok(kaupunkikartanKohteet(kartta).some((x) => nostot(x).includes(k.korvattuNostolla)), `${k.nimi}: korvaajaa ei ole kartalla`);
    const hetki = HISTORIAN_HETKET.find((h) => `hetki-${h.id}` === k.nosto);
    assert.ok(hetki, `${k.nimi}: hetki ${k.nosto} puuttuu datasta`);
    assert.ok(hetki.lehti && hetki.lehtiTehtava, `${k.nimi}: lehtisivu tai visa poistunut`);
    assert.ok(!kaupunginTarinakohteet(kartta).includes(k), `${k.nimi}: yhä liuskassa`);
  }
});
