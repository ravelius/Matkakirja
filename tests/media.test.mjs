// Peilin polkusääntö on yhdessä paikassa: pelissä (js/media.js).
// Peilaustyökalu (tools/peilaa-media.mjs) tuo sen sieltä. Ennen sääntö
// oli kahtena kappaleena, ja ne eriytyivät: työkalu kirjoitti tiedoston
// yhdellä nimellä ja peli haki sitä toisella — eikä sitä huomannut
// ennen kuin pelaaja avasi kortin. Nämä testit vartioivat sekä sitä,
// ettei toista kopiota synny takaisin, että sitä, että sääntö vastaa
// peilin manifestia, jos manifesti on koneella.

import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

import { execFileSync } from 'node:child_process';

import {
  PEILI_JUURI, peiliKuvaPolku, peiliAaniPolku, aaniOsoite, aaniUrl, onPeilista,
  asetaKuva, peiliPetti, peiliToimi, peiliKaytossa, peilinKatkoJaljella, nollaaPeili, peilinLaji, AANI_JUURI,
  KUVAN_YRITYKSET, nollaaKuvajono,
  VERSIOIDUT_HORATIO_AANET,
} from '../js/media.js';
import { valokuvaUrl } from '../js/packs/africa-valokuvat.js';

test('peilin juuri on https ja päättyy kauttaviivaan', () => {
  assert.match(PEILI_JUURI, /^https:\/\//);
  assert.ok(PEILI_JUURI.endsWith('/'), 'juuren perään liitetään polku sellaisenaan');
});

test('kuvan polku noudattaa peilaustyökalun nimeämistä', () => {
  assert.equal(
    peiliKuvaPolku('Souvlaki in Athens.JPG', 'kuvat'),
    'kuvat/souvlaki-in-athens.jpg',
  );
  // Aksentit puretaan, heittomerkit ja välilyönnit muuttuvat viivoiksi.
  assert.equal(
    peiliKuvaPolku("Château d'If @ Baie de Marseille 01.jpg", 'kuvat'),
    'kuvat/chateau-d-if-baie-de-marseille-01.jpg',
  );
  // Liput haetaan Commonsista valmiiksi renderöityinä, siis PNG:nä.
  assert.equal(
    peiliKuvaPolku('Flag of Greece.svg', 'liput'),
    'liput/flag-of-greece.png',
  );
});

test('äänen polku tunnistaa Freesoundin ja archive.orgin', () => {
  assert.equal(
    peiliAaniPolku('https://cdn.freesound.org/previews/511/511005_571436-lq.mp3'),
    'aanet/freesound-511005.mp3',
  );
  assert.equal(
    peiliAaniPolku('https://archive.org/download/aporee_21876_25420/marrakesh.mp3'),
    'aanet/aporee-aporee_21876_25420.mp3',
  );
  // Aloituskohta ja voimakkuus kulkevat osoitteen perässä, mutta eivät
  // kuulu tiedoston nimeen.
  assert.equal(
    peiliAaniPolku('https://archive.org/download/aporee_21876_25420/marrakesh.mp3#alku=20&voima=1.5'),
    'aanet/aporee-aporee_21876_25420.mp3',
  );
});

test('äänen nimi tulee osoitteesta eikä listan järjestyksestä', () => {
  // Nimi oli aiemmin positionaalinen: kun osoitteesta ei saatu tunnusta,
  // peilaustyökalu nimesi tiedoston silmukan indeksillä (aporee-50) ja
  // peli tyhjällä merkkijonolla. Peli ei löytänyt tiedostoa koskaan, ja
  // yksi uusi ääni listan alkuun olisi tehnyt kaikista jo peilatuista
  // tiedostoista tavoittamattomia.
  // Nimessä on oltava arkiston oma pysyvä tunnus. Se on ainoa osa, joka
  // ei muutu kun lähdelista järjestyy uudelleen.
  const parit = [
    ['https://archive.org/download/aporee_21876_25420/marrakesh.mp3', 'aporee_21876_25420'],
    ['https://cdn.freesound.org/previews/511/511005_571436-lq.mp3', '511005'],
  ];
  for (const [url, tunnus] of parit) {
    assert.ok(peiliAaniPolku(url).includes(tunnus), `${url} → tunnus ${tunnus} puuttuu nimestä`);
  }

  // Arkiston lähdesivu (kirjaskanni, viritysäänen lisenssisivu) ei ole
  // äänitiedosto. Sitä ei peilata, joten polkua ei ole — eikä sitä
  // arvata. Peilaustyökalu käyttää tätä samaa vastausta päättäessään
  // mitä se lataa, joten kirjoittaja ja lukija eivät voi eriytyä.
  for (const sivu of [
    'https://archive.org/details/Crowded13760khz',
    'https://archive.org/details/radio-angela-heavy-static-edition.-th.-2023-03-24-t-03-18-12-z-5130.0k-hz',
    'https://archive.org/details/narrativeofexped00wran_0',
    'https://archive.org/download/aporee_21876_25420',
  ]) {
    assert.equal(peiliAaniPolku(sivu), null, sivu);
    // Peilaamaton osoite soitetaan sellaisenaan alkuperäisestä lähteestä.
    assert.equal(aaniOsoite(sivu), sivu, sivu);
  }
});

test('aaniOsoite koskee vain peilattuja lähteitä', () => {
  nollaaPeili();
  const freesound = 'https://cdn.freesound.org/previews/511/511005_571436-lq.mp3';
  // Äänet tulevat omasta ämpäristään, eivät kuvien kanssa samasta
  // Pages-sivustosta.
  assert.ok(aaniOsoite(freesound).startsWith(AANI_JUURI));
  assert.ok(onPeilista(aaniOsoite(freesound)));
  // Pelin oma äänite kulkee ämpärin audio/-kansion kautta: repossa ei
  // ole äänitiedostoja (omistajan linjaus 11.9.2026), joten
  // assets/audio-polku on pelkkä tunniste eikä osoite mihinkään.
  assert.equal(aaniOsoite('assets/audio/efekti-klik.mp3'),
    `${AANI_JUURI}audio/efekti-klik.mp3`);
  // Tunniste itse ei ole peilistä — vasta siitä laskettu osoite on.
  assert.equal(onPeilista('assets/audio/efekti-klik.mp3'), false);
  assert.equal(onPeilista(aaniOsoite('assets/audio/efekti-klik.mp3')), true);
});

test('YDINSETILLÄ EI OLE POIKKEUSTA: tehoste ja huudahdus tulevat ämpäristä', () => {
  /*
   * Vanha sääntö (16.8.2026) piti tehosteet ja huudahdukset repon
   * polussa, koska palvelutyöntekijä esilatasi juuri ne. Omistaja
   * kumosi sen 11.9.2026: repossa ei ole äänitiedostoja lainkaan, joten
   * repon polku olisi 404 ja ydinsetin nopeus hoidetaan esilataamalla
   * sw.js:ssä samat osoitteet ämpäristä.
   */
  nollaaPeili();
  for (const polku of [
    'assets/audio/efekti-klik.mp3',
    './assets/audio/huudahdus-star-1.mp3',
    'assets/audio/puhe-fokus-matkakirja-marseille.mp3',
  ]) {
    // v42: voimakkuuskorjattu luenta asuu aanet/luennat/v42/tiedostot/ -polussa.
    assert.ok(aaniUrl(polku).replace('aanet/luennat/v42/tiedostot/', '').startsWith(`${AANI_JUURI}audio/`), polku);
  }
  // Katkaisija ei koske omaan äänitteeseen: sammutettu peili ei voi
  // pudottaa sitä polkuun, jota ei ole olemassa.
  for (let i = 0; i < 5; i += 1) peiliPetti('aanet');
  assert.equal(peiliKaytossa('aanet'), false);
  assert.equal(aaniUrl('assets/audio/efekti-klik.mp3'),
    `${AANI_JUURI}audio/efekti-klik.mp3`);
  nollaaPeili();
});

test('hyväksytyt 45 Horatio-luentaa käyttävät muuttumattomia tuotantoavaimia', () => {
  // Versioimattomat rivit (11.10.2026: bryssel, kosice, ljubljana, luxemburg,
  // valletta) ovat suoraan audio/-juuressa; ne tarkistetaan horatio-runtime-audio.test.mjs:ssä.
  const versioidut = Object.entries(VERSIOIDUT_HORATIO_AANET)
    .filter(([, polku]) => polku.replace('aanet/luennat/v42/tiedostot/', '').startsWith('audio/versions/'));
  assert.equal(versioidut.length, 45);
  assert.equal(Object.keys(VERSIOIDUT_HORATIO_AANET).length, 50);
  for (const [nimi, polku] of versioidut) {
    assert.equal(aaniUrl(`assets/audio/${nimi}`), `${AANI_JUURI}${polku}`, nimi);
    assert.match(polku,
      /^(aanet\/luennat\/v42\/tiedostot\/)?audio\/versions\/horatio\/[0-9a-f]{12}\/horatio-[0-9a-f]{20}\/puhe-fokus-matkakirja-.+\.mp3$/);
    assert.doesNotMatch(aaniUrl(`assets/audio/${nimi}`), /\?v=/);
  }
});

test('VARTIO: repossa ei ole yhtään äänitiedostoa', () => {
  /*
   * Omistajan linjaus 11.9.2026, sanatarkasti: *"repossa ei saa olla
   * äänitiedostoja, kaikki vain ämpärissä"*. Tiedostolista luetaan
   * gitiltä eikä levyltä: paikallinen assets/audio on työkalujen
   * työpöytä (.gitignore) ja saa hyvin olla täynnä mp3:ia — vain
   * versionhallintaan päätynyt äänitiedosto on virhe.
   */
  const juuri = new URL('..', import.meta.url).pathname;
  const tiedostot = execFileSync('git', ['ls-files', 'assets'], {
    cwd: juuri, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024,
  }).split('\n').filter(Boolean);
  const aanet = tiedostot.filter((t) => /\.(mp3|wav|ogg|m4a)$/i.test(t));
  assert.deepEqual(aanet, [],
    `äänitiedostoja repossa: ${aanet.slice(0, 5).join(', ')} (varasto on ämpäri)`);
});

test('katkaisija sammuttaa peilin kolmen virheen jälkeen', () => {
  nollaaPeili();
  assert.equal(peiliKaytossa('aanet'), true);
  peiliPetti('aanet');
  peiliPetti('aanet');
  assert.equal(peiliKaytossa('aanet'), true, 'kaksi virhettä voi olla sattumaa');
  peiliPetti('aanet');
  assert.equal(peiliKaytossa('aanet'), false, 'kolmas virhe sammuttaa peilin istunnoksi');
  // Sammutettuna osoitteet menevät suoraan alkuperäiseen lähteeseen.
  assert.equal(
    aaniOsoite('https://cdn.freesound.org/previews/511/511005_571436-lq.mp3'),
    'https://cdn.freesound.org/previews/511/511005_571436-lq.mp3',
  );
  nollaaPeili();
});

test('äänipeilin kaatuminen ei vie kuvapeiliä mukanaan', () => {
  // Kuvat ja äänet ovat eri palvelimilla, eikä toisen kaatuminen kerro
  // toisesta mitään. Yhteinen laskuri sammutti kuvapeilin kolmen
  // ääniongelman jälkeen — ja sama olisi toistunut heti, jos osa äänistä
  // päätetään jättää peilaamatta.
  nollaaPeili();
  for (let i = 0; i < 5; i += 1) peiliPetti('aanet');
  assert.equal(peiliKaytossa('aanet'), false, 'äänipeilin piti sammua');
  assert.equal(peiliKaytossa('kuvat'), true, 'kuvapeili sammui äänivirheistä');
  assert.ok(
    valokuvaUrl('Souvlaki in Athens.JPG', 640).startsWith(PEILI_JUURI),
    'kuvat eivät enää tulleet peilistä',
  );
  nollaaPeili();
  for (let i = 0; i < 5; i += 1) peiliPetti('kuvat');
  assert.equal(peiliKaytossa('kuvat'), false, 'kuvapeilin piti sammua');
  assert.equal(peiliKaytossa('aanet'), true, 'äänipeili sammui kuvavirheistä');
  nollaaPeili();
});

test('peilin laji tunnistetaan osoitteesta', () => {
  // Katkaisija tarvitsee tiedon siitä, kumman palvelimen virheestä on
  // kyse. Ilman tätä varareitille siirtyvä ääni merkittäisiin
  // kuvavirheeksi.
  const aani = aaniOsoite('https://cdn.freesound.org/previews/511/511005_571436-lq.mp3');
  assert.equal(peilinLaji(aani), 'aanet');
  assert.equal(peilinLaji(`${PEILI_JUURI}kuvat/souvlaki-in-athens.jpg`), 'kuvat');
  assert.equal(peilinLaji(`${PEILI_JUURI}liput/flag-of-greece.png`), 'kuvat');
  assert.equal(peilinLaji('assets/audio/efekti-klik.mp3'), null);
  assert.equal(peilinLaji(null), null);
});

/** Kevyt <img>-jäljitelmä: riittää asetaKuvan ketjun tarkistamiseen. */
function teeKuva() {
  const kuuntelijat = { load: [], error: [] };
  return {
    src: null,
    getAttribute() { return this.src; },
    setAttribute(_, arvo) { this.src = arvo; },
    addEventListener(laji, fn) { kuuntelijat[laji]?.push(fn); },
    removeEventListener(laji, fn) {
      const lista = kuuntelijat[laji];
      if (!lista) return;
      const i = lista.indexOf(fn);
      if (i >= 0) lista.splice(i, 1);
    },
    /** Laukaisee latausvirheen niin kuin selain tekisi. */
    petta() {
      for (const fn of kuuntelijat.error.splice(0, kuuntelijat.error.length)) fn();
    },
  };
}

/**
 * Kaikki yritykset läpi: kuva pettää KUVAN_YRITYKSET kertaa peräkkäin.
 * Uusinta on ajastettu (js/media.js lataaKuvaSitkeasti), joten tässä
 * odotetaan jokaisen ajastimen väliin — testissä setTimeout on
 * nopeutettu nollaan.
 */
async function pettaLoppuun(kuva, odota) {
  for (let i = 0; i < KUVAN_YRITYKSET; i += 1) {
    kuva.petta();
    // eslint-disable-next-line no-await-in-loop
    await odota();
  }
}

test('asetaKuva siirtyy varareitille vasta kaikkien yritysten jälkeen', async () => {
  nollaaPeili();
  nollaaKuvajono();
  const kuva = teeKuva();
  let luovutti = 0;
  // Uusinnat ovat ajastettuja (800 ms → ×2); testissä aika kuluu heti.
  const oikeaSetTimeout = globalThis.setTimeout;
  globalThis.setTimeout = (fn) => oikeaSetTimeout(fn, 0);
  const odota = () => new Promise((r) => { oikeaSetTimeout(r, 4); });
  try {
    asetaKuva(kuva, 'https://peili.test/a.jpg', 'https://alkuperainen.test/a.jpg',
      () => { luovutti += 1; });
    assert.equal(kuva.src, 'https://peili.test/a.jpg');

    /*
     * YKSI VIRHE EI ENÄÄ SIIRRÄ VARAREITILLE (6.9.2026). Ämpärin
     * r2.dev-osoite rajoittaa purskeita ja vastaa 429:llä, eikä kuva
     * kerro statustaan — jokainen virhe uusitaan siis rajallisesti
     * samalla osoitteella ennen kuin varareitti otetaan käyttöön.
     */
    kuva.petta();
    await odota();
    assert.equal(kuva.src, 'https://peili.test/a.jpg', 'uusinta samalle osoitteelle');
    assert.equal(luovutti, 0);

    // Loput peilin yritykset: vasta viimeinen siirtää varareitille.
    for (let i = 2; i < KUVAN_YRITYKSET; i += 1) {
      kuva.petta();
      await odota();
      assert.equal(kuva.src, 'https://peili.test/a.jpg');
    }
    kuva.petta();
    await odota();
    assert.equal(kuva.src, 'https://alkuperainen.test/a.jpg',
      'peili luovutti — nyt varareitille');
    assert.equal(luovutti, 0, 'ei vielä luovuteta');

    // Varareitti saa saman määrän yrityksiä, ja vasta sitten luovutetaan.
    await pettaLoppuun(kuva, odota);
    assert.equal(luovutti, 1, 'kaikki yritykset pettivät — nyt luovutetaan');

    kuva.petta();
    await odota();
    assert.equal(luovutti, 1, 'ketju ei jää silmukkaan');
  } finally {
    globalThis.setTimeout = oikeaSetTimeout;
  }
  nollaaPeili();
  nollaaKuvajono();
});

/*
 * Ilman erillistä varareittiä ei saa luovuttaa ensimmäisestä
 * virheestä. Näin käy AINA kun peilin katkaisija on lauennut: silloin
 * valokuvaUrl palauttaa jo Commonsin osoitteen ja varareitti on sama.
 * Ennen tästä luovutettiin heti, ja koska katkaisu kesti koko
 * välilehden eliniän, kuva jäi rikki myös uudelleenlatauksen jälkeen
 * (omistajan havainto 6.8.2026).
 */
test('asetaKuva uusii myös silloin, kun varareittiä ei ole', async () => {
  nollaaPeili();
  nollaaKuvajono();
  const kuva = teeKuva();
  let luovutti = 0;
  const oikeaSetTimeout = globalThis.setTimeout;
  globalThis.setTimeout = (fn) => oikeaSetTimeout(fn, 0);
  const odota = () => new Promise((r) => { oikeaSetTimeout(r, 4); });
  try {
    asetaKuva(kuva, 'https://vain.test/a.jpg', null, () => { luovutti += 1; });
    kuva.petta();
    await odota();
    assert.equal(luovutti, 0, 'ensimmäinen virhe ajastaa uusinnan');
    assert.equal(kuva.src, 'https://vain.test/a.jpg', 'osoite ei muutu uusinnassa');
    for (let i = 2; i < KUVAN_YRITYKSET; i += 1) {
      kuva.petta();
      await odota();
      assert.equal(luovutti, 0, `yritys ${i} ei vielä luovuta`);
    }
    kuva.petta();
    await odota();
    assert.equal(luovutti, 1, 'vasta viimeinen virhe luovuttaa');
    kuva.petta();
    await odota();
    assert.equal(luovutti, 1, 'ketju ei jää silmukkaan');
  } finally {
    globalThis.setTimeout = oikeaSetTimeout;
  }
  nollaaPeili();
  nollaaKuvajono();
});

/*
 * Katkaisija paranee itsestään. Aiemmin se kesti koko istunnon ja
 * säilyi `sessionStoragessa` myös uudelleenlatauksen yli — yksi
 * purskerajoitus sulki peilin siihen asti kunnes välilehti suljettiin.
 */
test('peilin katkaisija aukeaa itsestään määräajan jälkeen', () => {
  nollaaPeili();
  assert.ok(peiliKaytossa('kuvat'), 'aluksi käytössä');
  for (let i = 0; i < 3; i += 1) peiliPetti('kuvat');
  assert.equal(peiliKaytossa('kuvat'), false, 'kolme virhettä sulkee peilin');

  // Aika eteenpäin: katkaisu on viisi minuuttia.
  const oikeaNow = Date.now;
  Date.now = () => oikeaNow() + 6 * 60 * 1000;
  try {
    assert.ok(peiliKaytossa('kuvat'), 'määräajan jälkeen peili on taas käytössä');
    // Laskuri nollautuu, joten yksi uusi virhe ei sulje peiliä heti.
    peiliPetti('kuvat');
    assert.ok(peiliKaytossa('kuvat'), 'vanhat virheet eivät jää laskuriin');
  } finally {
    Date.now = oikeaNow;
  }
  nollaaPeili();
});

test('vanha kuuntelija ei pudota uutta kuvaa edellisen varareitille', async () => {
  nollaaPeili();
  nollaaKuvajono();
  const kuva = teeKuva();
  const oikeaSetTimeout = globalThis.setTimeout;
  globalThis.setTimeout = (fn) => oikeaSetTimeout(fn, 0);
  const odota = () => new Promise((r) => { oikeaSetTimeout(r, 4); });
  try {
    asetaKuva(kuva, 'https://peili.test/eka.jpg', 'https://alkuperainen.test/eka.jpg');
    // Galleriassa sama <img> saa heti seuraavan kuvan ilman virhettä.
    asetaKuva(kuva, 'https://peili.test/toka.jpg', 'https://alkuperainen.test/toka.jpg');
    // Ensimmäiset virheet uusivat saman osoitteen (r2.dev 429, 6.9.2026)
    // — vasta kaikkien yritysten jälkeen siirrytään varareitille, ja sen
    // pitää olla JUURI SEN kuvan varareitti, joka on nyt ruudulla.
    await pettaLoppuun(kuva, odota);
    assert.equal(kuva.src, 'https://alkuperainen.test/toka.jpg',
      'varareitin pitää olla juuri sen kuvan, joka petti');
  } finally {
    globalThis.setTimeout = oikeaSetTimeout;
  }
  nollaaPeili();
  nollaaKuvajono();
});

/*
 * TIEDOSTONIMI EI SAA KATKETA KAHDELLE RIVILLE.
 *
 * Peilaustyökalu (tools/peilaa-media.mjs kohteet) poimii kuvien nimet
 * pakettien LÄHDETEKSTISTÄ hakukuviolla, koska se ei aja moduuleja. Jos
 * nimi on kirjoitettu kahtena yhdistettynä merkkijonona:
 *
 *     tiedosto: 'Lince ibérico (Lynx pardinus), Almuradiel, '
 *       + 'Ciudad Real, España, 2021-12-19, DD 07.jpg',
 *
 * kuvio näkee vain ensimmäisen palan. Peli itse toimii — JavaScript
 * yhdistää palat — joten mikään ei näytä vialliselta: kuva vain jää
 * peilaamatta, työkalu saa 404:n katkaistulla nimellä, ja pelaajalla
 * kuva rikkoutuu satunnaisesti sen mukaan, jaksaako Commons vastata.
 * Juuri niin kävi Espanjan erässä (kolme kuvaa, omistajan havainto
 * 6.8.2026).
 *
 * Rivinpituussääntö saa siis väistyä tässä yhdessä kentässä.
 */
test('tiedostonimiä ei ole katkaistu kahdelle riville', () => {
  const kansio = join(JUURI, 'js/packs');
  const loydot = [];
  for (const nimi of readdirSync(kansio).filter((f) => f.endsWith('.js'))) {
    const rivit = readFileSync(join(kansio, nimi), 'utf8').split('\n');
    rivit.forEach((rivi, i) => {
      // Avoin tiedosto-kenttä: rivi aloittaa nimen muttei sulje sitä.
      // Hipsulajit tarkistetaan erikseen: kaksoishipsuisen nimen SISÄLLÄ
      // saa olla heittomerkki (d'Andohalo) ja päinvastoin.
      if (!/^\s*tiedosto:\s*['"]/.test(rivi)) return;
      const kokonainen = /^\s*tiedosto:\s*'(?:[^'\\]|\\.)*'\s*,\s*$/.test(rivi)
        || /^\s*tiedosto:\s*"(?:[^"\\]|\\.)*"\s*,\s*$/.test(rivi);
      if (kokonainen) return;
      loydot.push(`${nimi}:${i + 1} ${rivi.trim().slice(0, 70)}`);
    });
  }
  assert.deepEqual(loydot, [],
    'nämä tiedostonimet jatkuvat seuraavalla rivillä — peilaustyökalu poimii '
    + 'vain ensimmäisen palan eikä kuva päädy peiliin. Kirjoita nimi yhdelle '
    + 'riville, vaikka rivi venyisi pitkäksi');
});

/*
 * KAKSI ERI KUVAA EI SAA PÄÄTYÄ SAMAAN PEILIPOLKUUN.
 *
 * Nimiseula pudottaa kaiken a-z0-9:n ulkopuolisen, joten kokonaan
 * arabialainen, kyrillinen tai kiinalainen tiedostonimi kutistui
 * tyhjäksi ja koko joukko kuvia haki samaa osoitetta `kuvat/.jpg`.
 * Ämpärissä ne kirjoittuivat toistensa päälle, ja pelaaja sai VÄÄRÄN
 * KUVAN — ei rikkinäistä ruutua, joka olisi huomattu, vaan kelvollisen
 * valokuvan väärästä paikasta. Vika oli hiljaa pelissä 21 kuvan
 * kohdalla (mitattu 10.8.2026), eikä sitä nähnyt diffistä eikä
 * kuvakaappauksesta.
 *
 * Testi lukee nimet lähdetekstistä samalla kuviolla kuin peilaustyökalu
 * ja vaatii, että eri nimistä tulee eri polku.
 */
/*
 * TUNNETUT TÖRMÄYKSET, JOITA EI OLE VIELÄ KORJATTU.
 *
 * Nämä kolme luokkaa ovat samaa vikaa kuin yllä, mutta niiden korjaus
 * VAIHTAISI JO PEILATTUJEN tiedostojen nimet, ja jokainen nimenvaihto
 * tarkoittaa 404:ää siihen asti kunnes peili ajetaan uudelleen. Se on
 * Fablen päätös, ei tämän erän — ks. docs/viesti-fable.md.
 *
 *   1. 90 merkin katkaisu: kaksi pitkää nimeä on samanlainen 90
 *      merkkiin asti (sama teos, eri sivu).
 *   2. Latinalainen häntä: kiinalainen ja venäläinen nimi, joiden
 *      ainoa latinalainen osa on "- panoramio".
 *   3. Pelkkä kirjainkoko: "Potemkin stairs" ja "Potemkin Stairs" ovat
 *      Commonsissa kaksi eri tiedostoa.
 *
 * Lista on tahallaan tarkka eikä kuvio: sen kuuluu kutistua, ei kasvaa,
 * ja uusi törmäys kaataa testin vaikka se olisi samaa luokkaa.
 */
const TUNNETUT_TORMAYKSET = new Set([
  'kuvat/the-persian-problem-an-examination-of-the-rival-positions-of-russia-and-great-britain-in-p.jpg',
  'kuvat/klejnoty-miasta-krakowa---dwadziescia-cztery-widokow-w-chromolitografiach-podlug-oryginaln.jpg',
  'kuvat/panoramio.jpg',
  'kuvat/potemkin-stairs-odessa.jpg',
]);

/*
 * KAKSI ERI KUVAA EI SAA PÄÄTYÄ SAMAAN PEILIPOLKUUN.
 *
 * Nimiseula pudottaa kaiken a-z0-9:n ulkopuolisen, joten kokonaan
 * arabialainen, kyrillinen tai kiinalainen tiedostonimi kutistui
 * tyhjäksi ja koko joukko kuvia haki samaa osoitetta `kuvat/.jpg`.
 * Ämpärissä ne kirjoittuivat toistensa päälle, ja pelaaja sai VÄÄRÄN
 * KUVAN — ei rikkinäistä ruutua, joka olisi huomattu, vaan kelvollisen
 * valokuvan väärästä paikasta. Vika oli hiljaa pelissä 21 kuvan
 * kohdalla (mitattu 10.8.2026), eikä sitä nähnyt diffistä eikä
 * kuvakaappauksesta.
 *
 * Testi lukee nimet lähdetekstistä samalla kuviolla kuin peilaustyökalu
 * ja vaatii, että eri nimistä tulee eri polku.
 */
test('jokainen kuvatiedosto saa oman peilipolkunsa', () => {
  const kansio = join(JUURI, 'js/packs');
  const polut = new Map();
  const tormaykset = [];
  for (const nimi of readdirSync(kansio).filter((f) => f.endsWith('.js'))) {
    const teksti = readFileSync(join(kansio, nimi), 'utf8');
    for (const osuma of teksti.matchAll(/^\s*tiedosto:\s*'((?:[^'\\]|\\.)*)'/gm)) {
      const tiedosto = osuma[1].replace(/\\'/g, "'");
      const polku = peiliKuvaPolku(tiedosto, 'kuvat');
      const aiempi = polut.get(polku);
      if (aiempi && aiempi !== tiedosto && !TUNNETUT_TORMAYKSET.has(polku)) {
        tormaykset.push(`${polku} ← ${aiempi} JA ${tiedosto}`);
      }
      polut.set(polku, tiedosto);
    }
  }
  assert.deepEqual(tormaykset, [],
    'nämä kuvat hakevat peilistä samaa tiedostoa — ämpärissä ne menevät '
    + 'toistensa päälle ja pelaaja näkee väärän kuvan');
});

test('tunnettujen törmäysten lista ei kasva eikä vanhene', () => {
  const kansio = join(JUURI, 'js/packs');
  const polut = new Map();
  const yha = new Set();
  for (const nimi of readdirSync(kansio).filter((f) => f.endsWith('.js'))) {
    const teksti = readFileSync(join(kansio, nimi), 'utf8');
    for (const osuma of teksti.matchAll(/^\s*tiedosto:\s*'((?:[^'\\]|\\.)*)'/gm)) {
      const tiedosto = osuma[1].replace(/\\'/g, "'");
      const polku = peiliKuvaPolku(tiedosto, 'kuvat');
      const aiempi = polut.get(polku);
      if (aiempi && aiempi !== tiedosto) yha.add(polku);
      polut.set(polku, tiedosto);
    }
  }
  // Korjattu törmäys pitää poistaa listalta, tai lista alkaa suojella
  // vikoja, joita ei enää ole.
  const turhat = [...TUNNETUT_TORMAYKSET].filter((p) => !yha.has(p));
  assert.deepEqual(turhat, [],
    'nämä törmäykset on korjattu — poista ne TUNNETUT_TORMAYKSET-listalta');
});

// --- vertailu peilaustyökaluun ja manifestiin --------------------------------

const JUURI = new URL('..', import.meta.url).pathname;

test('nimeämissäännöstä on vain yksi kopio', () => {
  // Ennen sääntö oli kahtena kappaleena ja tämä testi vertasi kopioita
  // toisiinsa. Vertailu ei riittänyt: turvanimi pysyi samana, mutta
  // ääniosoitteen tunnus eriytyi silti (työkalulla varana silmukan
  // indeksi, pelillä tyhjä merkkijono) eikä testi nähnyt sitä. Nyt
  // kopioita ei ole yhtään: työkalu tuo säännön pelistä. Tämä testi
  // vartioi, ettei toista kopiota synny takaisin.
  const tyokalu = readFileSync(join(JUURI, 'tools/peilaa-media.mjs'), 'utf8');
  assert.match(tyokalu, /import \{[^}]*peiliAaniPolku[^}]*\} from '\.\.\/js\/media\.js'/,
    'peilaustyökalun pitää tuoda nimeämissääntö js/media.js:stä');
  assert.doesNotMatch(tyokalu, /function turvanimi\s*\(/,
    'peilaustyökaluun on ilmestynyt oma kopio turvanimestä');
  for (const etuliite of ['freesound-', 'aporee-']) {
    assert.doesNotMatch(tyokalu, new RegExp(`\`${etuliite}\\$\\{`),
      `peilaustyökalu rakentaa taas itse nimen ${etuliite}… — sääntö on eriytymässä`);
  }
});

test('jokainen soitettava ääni on peilattavissa', () => {
  // Peilaustyökalu peilaa vain ne osoitteet, joille sääntö antaa nimen.
  // Jos peliin lisätään ääni jonkin uuden muotoisen osoitteen takaa, se
  // jäisi hiljaa peilin ulkopuolelle ja haettaisiin joka kerta suoraan
  // lähteestä — juuri niin kävi viritysäänille. Soitettavat kentät
  // erotetaan lähdeviitteistä (linkki, lahde): viite osoittaa arkiston
  // sivulle, jota ei soiteta eikä peilata.
  const SOITETTAVAT = ['url', 'musiikkiNayte', 'oletus', 'aani'];
  const lahteet = [
    ...readdirSync(join(JUURI, 'js/packs')).map((f) => join(JUURI, 'js/packs', f)),
    join(JUURI, 'js/aani-ehdokkaat.js'),
  ];
  const teksti = lahteet.map((p) => readFileSync(p, 'utf8')).join('\n');
  const kuvio = new RegExp(
    `(?:${SOITETTAVAT.join('|')}): '(https?://(?:cdn\\.freesound\\.org|archive\\.org)[^']*)'`, 'g',
  );
  const urlit = [...new Set([...teksti.matchAll(kuvio)].map((m) => m[1]))];
  assert.ok(urlit.length > 100, `soitettavia ääniä pitäisi olla runsaasti, nyt ${urlit.length}`);
  const nimettomat = urlit.filter((u) => !peiliAaniPolku(u));
  assert.deepEqual(nimettomat, [],
    'näille soitettaville äänille ei synny peilin nimeä — peilaustyökalu ohittaa ne');
});

// Manifesti on ämpärissä eikä pelin mukana. Jos se on koneella,
// tarkistetaan koko aineisto; muuten testi ohitetaan.
//
// Ensisijainen paikka on media/ repon sisällä: sinne peilaustyökalu
// kirjoittaa, ja sinne peilausajo (.github/workflows/peilaa.yml) noutaa
// ämpärin sisällön ennen kuin ajaa nämä testit. Niin tämä tarkistus
// oikeasti ajetaan jokaisella peilauksella eikä vain sattumalta.
//
// Perässä ovat vanhat sijainnit media-repon ajalta, jottei testi ohitu
// keneltäkään jolla se on yhä levyllä. Linuxissa polku on kirjainkoolle
// herkkä, ja ilman isoa alkukirjainta testi ohittui hiljaisesti juuri
// siellä, missä repo oli.
const MANIFESTIT = [
  join(JUURI, 'media/manifesti.json'),
  join(JUURI, '../matkakirja-media-repo/manifesti.json'),
  join(JUURI, '../matkakirja-media/manifesti.json'),
  join(JUURI, '../Matkakirja-media/manifesti.json'),
];
const manifestiPolku = MANIFESTIT.find((p) => existsSync(p));

test('peilin polut täsmäävät manifestiin', { skip: !manifestiPolku && 'manifestia ei ole koneella' }, () => {
  const m = JSON.parse(readFileSync(manifestiPolku, 'utf8'));
  for (const kansio of ['kuvat', 'liput']) {
    for (const [nimi, tieto] of Object.entries(m[kansio])) {
      assert.equal(peiliKuvaPolku(nimi, kansio), tieto.tiedosto, `${kansio}: ${nimi}`);
    }
  }
  for (const [url, tieto] of Object.entries(m.aanet)) {
    assert.equal(peiliAaniPolku(url), tieto.tiedosto, `aanet: ${url}`);
  }
  const yhteensa = Object.keys(m.kuvat).length + Object.keys(m.liput).length
    + Object.keys(m.aanet).length;
  assert.ok(yhteensa > 250, `peilissä pitäisi olla koko aineisto, nyt ${yhteensa}`);
});

test('katkaisija erottaa kuvat ja äänet polusta, ei palvelimesta', () => {
  // Koko peili on nyt samassa ämpärissä, joten juuret osoittavat samaan
  // paikkaan. Lähdekohtainen katkaisija ei silti saa sekoittaa lajeja:
  // jos äänet putoavat, kuvien pitää yhä tulla peilistä.
  assert.match(AANI_JUURI, /^https:\/\//);
  assert.ok(AANI_JUURI.endsWith('/'), 'juuren perään liitetään polku sellaisenaan');
  assert.equal(peilinLaji(`${AANI_JUURI}aanet/freesound-511005.mp3`), 'aanet');
  assert.equal(peilinLaji(`${PEILI_JUURI}kuvat/souvlaki-in-athens.jpg`), 'kuvat');
  assert.equal(peilinLaji(`${PEILI_JUURI}liput/flag-of-greece.png`), 'kuvat');
  // Aineisto ei ole enää GitHub Pagesissa: sen suositusraja (1 Gt) tuli
  // vastaan, ja juuri siksi kaikki siirrettiin ämpäriin.
  assert.doesNotMatch(PEILI_JUURI, /github\.io/,
    'peili palasi Pagesiin, jonka kokoraja tuli vastaan');
  assert.doesNotMatch(AANI_JUURI, /github\.io/);
});

/*
 * Ei-latinalainen tiedostonimi peilissä.
 *
 * Seula pudottaa kaiken a-z0-9:n ulkopuolisen, ja kokonaan kyrillinen
 * nimi kutistui tyhjäksi: peili haki kaikkia sellaisia osoitteesta
 * `kuvat/.jpg`. Vuorikuvissa niitä on useita, joten yksi olisi
 * korvannut ämpärissä kaikki muut.
 */
test('kokonaan ei-latinalainen tiedostonimi saa oman peilinimensä', () => {
  const a = peiliKuvaPolku('Утро в горах Кавказа.jpg', 'kuvat');
  const b = peiliKuvaPolku('Селение Ний.jpg', 'kuvat');
  assert.notEqual(a, b, 'kaksi eri kyrillistä nimeä osui samaan peilipolkuun');
  for (const polku of [a, b]) {
    assert.match(polku, /^kuvat\/[a-z0-9._-]+\.jpg$/, `kelvoton peilipolku: ${polku}`);
    assert.doesNotMatch(polku, /^kuvat\/\./, `tyhjä nimi: ${polku}`);
  }
  // Sama nimi antaa aina saman polun, tai jo peilattu tiedosto katoaisi.
  assert.equal(peiliKuvaPolku('Утро в горах Кавказа.jpg', 'kuvat'), a);
});

test('latinalaiset peilinimet eivät muutu tiivistekorjauksesta', () => {
  assert.equal(peiliKuvaPolku('View of Stepantsminda.jpg', 'kuvat'),
    'kuvat/view-of-stepantsminda.jpg');
});

/*
 * FLICKR-KUVAT KULKEVAT ERI REITTIÄ KUIN COMMONS-KUVAT.
 *
 * Pelin kuvamalli laskee sekä peilipolun että alkuperäisen osoitteen
 * `tiedosto:`-nimestä olettaen, että nimi on Commonsin. Flickr-kuvaa ei
 * ole Commonsissa eikä peilissä, joten molemmat osoitteet olisivat
 * 404. Sen portaat ovat repon oma kopio (assets/valokuvat) ja Flickrin
 * kokoversio — ja juuri siksi jokaisella lehteen päätyvällä
 * Flickr-kuvalla ON OLTAVA repokopio: ilman sitä kuva jäisi yhden
 * ulkopuolisen palvelimen varaan, mitä peli ei salli millekään
 * aineistolle.
 */
test('jokaisella Flickr-kuvalla on repokopio ja lähdetiedot', async () => {
  const { VALOKUVAT_FLICKR } = await import('../js/packs/valokuvat-flickr.js');
  const { VALOKUVAT_PAIKALLISET } = await import('../js/packs/valokuvat-paikalliset.js');
  const kansio = join(JUURI, 'js/packs');
  const kaytossa = new Set();
  for (const nimi of readdirSync(kansio).filter((f) => f.endsWith('.js'))) {
    const teksti = readFileSync(join(kansio, nimi), 'utf8');
    for (const osuma of teksti.matchAll(/^\s*tiedosto:\s*'(flickr-[^']*)'/gm)) {
      kaytossa.add(osuma[1]);
    }
  }
  assert.ok(kaytossa.size > 0, 'Flickr-kuvia pitäisi olla käytössä');
  for (const tiedosto of kaytossa) {
    const tieto = VALOKUVAT_FLICKR.get(tiedosto);
    assert.ok(tieto, `${tiedosto} puuttuu VALOKUVAT_FLICKR-taulusta`);
    assert.match(tieto.osoite, /^https:\/\/live\.staticflickr\.com\//, tiedosto);
    assert.match(tieto.sivu, /^https:\/\/www\.flickr\.com\/photos\//, tiedosto);
    assert.ok(tieto.tekija, `${tiedosto}: tekijä puuttuu`);
    assert.match(tieto.lisenssi, /^(CC BY 2\.0|CC BY-SA 2\.0|CC0|PDM)$/, tiedosto);
    const paikallinen = VALOKUVAT_PAIKALLISET.get(tiedosto);
    assert.ok(paikallinen, `${tiedosto} puuttuu paikallisten kopioiden kartasta`);
    assert.ok(existsSync(join(JUURI, 'assets/valokuvat', paikallinen)),
      `${tiedosto}: repokopio puuttuu kansiosta assets/valokuvat`);
  }
});

test('Flickr-kuva haetaan repokopiosta, Flickr jää varareitiksi', async () => {
  const { valokuvaUrl, valokuvaVara, valokuvaSuurennos } = await import('../js/packs/africa-valokuvat.js');
  const { VALOKUVAT_FLICKR } = await import('../js/packs/valokuvat-flickr.js');
  const [tiedosto] = [...VALOKUVAT_FLICKR.keys()];
  const vanhaLocation = globalThis.location;
  globalThis.location = { protocol: 'https:' };
  try {
    assert.equal(valokuvaUrl(tiedosto, 1200), `assets/valokuvat/${tiedosto}`,
      'selaimessa Flickr-kuva tulee repon omasta kansiosta');
  } finally {
    if (vanhaLocation === undefined) delete globalThis.location;
    else globalThis.location = vanhaLocation;
  }
  // Varareitti ja suurennos menevät Flickriin — eivät Commonsiin, jossa
  // tiedostoa ei ole. Alkuperäiskokoa (_o, jopa 6000 px) ei pyydetä.
  for (const osoite of [valokuvaVara(tiedosto, 640), valokuvaSuurennos(tiedosto, 1600)]) {
    assert.match(osoite, /^https:\/\/live\.staticflickr\.com\/.*_[bh]\.jpg$/, osoite);
  }
  // Commons-kuva ei saa eksyä Flickr-reitille.
  assert.match(valokuvaVara('Souvlaki in Athens.JPG', 640), /commons\.wikimedia\.org/);
});

test('peilaus- ja hakutyökalu ohittavat Flickr-nimet', () => {
  const tyokalu = readFileSync(join(JUURI, 'tools/peilaa-media.mjs'), 'utf8');
  assert.match(tyokalu, /VALOKUVAT_FLICKR/,
    'peilaustyökalun pitää suodattaa Flickr-nimet pois — muuten joka ajo '
    + 'hakee niitä Commonsista ja saa 404:n');
  const haku = readFileSync(join(JUURI, 'tools/fetch-photos.mjs'), 'utf8');
  assert.match(haku, /VALOKUVAT_FLICKR/,
    'kuvahakutyökalun pitää ohittaa Flickr-nimet');
});

test('laattojen katkaisija: oma laji, kolme virhettä sulkee 20 sekunniksi, jäljellä oleva aika luettavissa', async () => {
  const { peilinKatkoJaljella } = await import('../js/media.js');
  nollaaPeili();
  assert.equal(peiliKaytossa('laatat'), true);
  peiliPetti('laatat'); peiliPetti('laatat');
  assert.equal(peiliKaytossa('laatat'), true, 'kaksi virhettä ei vielä katkaise');
  assert.equal(peilinKatkoJaljella('laatat'), 0);
  peiliPetti('laatat');
  assert.equal(peiliKaytossa('laatat'), false);
  const jaljella = peilinKatkoJaljella('laatat');
  assert.ok(jaljella > 15000 && jaljella <= 20000, `laattojen katko on 20 s, ei 5 min: ${jaljella}`);
  // Kuvien laji ei kärsi laattojen katkosta.
  assert.equal(peiliKaytossa('kuvat'), true);
  nollaaPeili();
  assert.equal(peiliKaytossa('laatat'), true);
});

/* ── Katkaisija laskee PERÄKKÄISET virheet (28.9.2026, laattojen katkot) ── */

test('onnistunut haku nollaa laskurin: hajanaiset virheet eivät laukaise katkaisijaa', () => {
  nollaaPeili();
  for (let i = 0; i < 10; i += 1) {
    peiliPetti('laatat');
    peiliPetti('laatat');
    peiliToimi('laatat');
  }
  assert.equal(peiliKaytossa('laatat'), true);
  assert.equal(peilinKatkoJaljella('laatat'), 0);
  // Äskettäin vastannut peili ei katkea kolmesta peräkkäisestäkään.
  peiliPetti('laatat');
  peiliPetti('laatat');
  peiliPetti('laatat');
  assert.equal(peiliKaytossa('laatat'), true);
  // Kolme peräkkäistä ilman onnistumista 5 s:iin laukaisee yhä (peilin oikea vika).
  const nyt = Date.now;
  Date.now = () => nyt() + 6000;
  try {
    peiliPetti('laatat');
    assert.equal(peiliKaytossa('laatat'), false);
  } finally { Date.now = nyt; }
  // Katkon aikana onnistuminen ei avaa peiliä etuajassa.
  peiliToimi('laatat');
  assert.equal(peiliKaytossa('laatat'), false);
  nollaaPeili();
});

test('piilossa (Safarin taustakatko) tulleita virheitä ei lasketa', () => {
  nollaaPeili();
  const vanha = globalThis.document;
  globalThis.document = { hidden: true };
  try {
    for (let i = 0; i < 6; i += 1) peiliPetti('laatat');
    assert.equal(peiliKaytossa('laatat'), true);
  } finally {
    globalThis.document = vanha;
    nollaaPeili();
  }
});

test('paluu näkyviin purkaa laattojen katkon (kuuntelija moduulissa)', () => {
  const lahde = readFileSync(new URL('../js/media.js', import.meta.url), 'utf8');
  assert.match(lahde, /addEventListener\?\.\('visibilitychange', \(\) => \{\s*if \(piilossa\(\) \|\| !poisAsti\.laatat\) return;\s*poisAsti\.laatat = 0;/);
  const laatat = readFileSync(new URL('../js/pallolaatat.js', import.meta.url), 'utf8');
  assert.match(laatat, /if \(!vastaus\.ok\) return null;\s*\/\/[^\n]*\n\s*peiliToimi\('laatat'\);/);
  assert.match(laatat, /kuva\.onload = \(\) => \{\s*peiliToimi\('laatat'\);/);
});
