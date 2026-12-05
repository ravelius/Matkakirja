/*
 * Uuden kohteen rivi pelin ämpäriin (OMISTAJAN PÄÄTÖS 5.12.2026 klo 15.03, P-261205-13 M7; KK:N PÄÄTÖS 15.06 vaihtoehto a):
 * kohdetieto-tallenna kokoaa rivin workerin omista välimuisteista ja kirjoittaa sen kaupunkiin kerran; kohdetieto-uusi lukee sen.
 * Kumpikaan ei kutsu tekoälyä (fetch-vale laskee kutsut). Kaupungin nimi on keksitty (yhteiseen koodiin ei kaupunkien nimiä).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../tools/pollo/worker.js';
import { tyhjennaReunamuisti, pysyvaKirjoita } from '../tools/pollo/reuna.js';
import { korttiAvain, osaAvain, galleriaAvain, uusiKohdeAvain, uusiKohdeTunnus, EI_LAHDETTA, TIETOKORTTI_TTL_S, TIETOKORTTI_VERSIO, FAKTA_VERSIO } from '../tools/pollo/tietokortti.js';

const KAUPUNKI = 'koekaupunki';
const PAIKKA = { nimi: 'Koekirkko', luokka: 'place', lat: 10.5, lon: 20.25, qid: 'Q4242' };
const KORTTI = {
  qid: 'Q4242', nimi: 'Koekirkko', laji: 'Kirkko', alarivi: 'Kirkko · Koemaa', rivit: ['Valmistunut: 1900'], sijainti: 'Koemaa',
  kuva: { url: 'https://upload.example/koe.jpg', tekija: 'Kuvaaja', lisenssi: 'CC BY-SA 4.0', lahde: 'https://commons.example/koe', kuvaus: 'Kirkon julkisivu' },
  wiki: { fi: 'Koekirkko', en: null }, lahdeRivi: 'Wikidata, Wikipedia',
};
const JOHDANTO = 'Koekirkko on kivikirkko. Se valmistui vuonna 1900.';
const LISAA = '## Rakennus\nKirkon torni on korkea.\n\n## Nykyään\nKirkossa pidetään konsertteja.\n\n###KYSYMYKSET###\nKuinka korkea torni on?\nMitä kirkossa tehdään?';
const GALLERIA = { kuvat: [{ url: 'https://upload.example/g1.jpg', tekija: 'A', lisenssi: 'CC0', kuvaus: 'Sisätila' }] };

function ymparisto() {
  tyhjennaReunamuisti();
  const r2 = new Map();
  const kirjoitukset = [];
  return {
    r2, kirjoitukset,
    env: {
      ANTHROPIC_API_KEY: 'a', POLLO_ORIGINIT: 'https://matkakirja.app',
      PUHE_R2: {
        get: async (k) => (r2.has(k) ? { text: async () => r2.get(k) } : null),
        head: async (k) => (r2.has(k) ? { key: k } : null),
        put: async (k, v) => { kirjoitukset.push(k); r2.set(k, v); },
      },
    },
  };
}

/** Välimuistit kuten tietokortti/tietoteksti/tietokortti-kuvat ne jättävät; muisti tyhjäksi, jotta luku kulkee R2:n kautta. */
async function siemen(v, { kortti = KORTTI, paikka = PAIKKA, johdanto = JOHDANTO, lisaa = LISAA, galleria = GALLERIA } = {}) {
  const r2 = v.env.PUHE_R2;
  const tunnus = kortti.qid ?? korttiAvain(paikka);
  await pysyvaKirjoita(r2, korttiAvain(paikka), JSON.stringify({ ...kortti, paikka }), TIETOKORTTI_TTL_S);
  if (johdanto != null) await pysyvaKirjoita(r2, osaAvain(tunnus, 'fi', 'johdanto'), johdanto, TIETOKORTTI_TTL_S);
  if (lisaa != null) await pysyvaKirjoita(r2, osaAvain(tunnus, 'fi', 'lisaa'), lisaa, TIETOKORTTI_TTL_S);
  if (galleria) await pysyvaKirjoita(r2, galleriaAvain(korttiAvain(paikka)), JSON.stringify(galleria), TIETOKORTTI_TTL_S);
  v.kirjoitukset.length = 0;
  tyhjennaReunamuisti();
}

/** Pyyntö ilman kehittäjäkoodia (ei live-lupaa); fetch-vale laskee kaikki ulkoiset kutsut. */
async function pyynto(v, runko) {
  const vanha = globalThis.fetch;
  const kutsut = [];
  globalThis.fetch = async (url) => { kutsut.push(String(url)); return new Response('{}', { status: 500 }); };
  try {
    const r = await worker.fetch(new Request('https://pollo.example/', {
      method: 'POST',
      headers: { 'content-type': 'application/json', origin: 'https://matkakirja.app', 'cf-connecting-ip': '10.5.12.9' },
      body: JSON.stringify(runko),
    }), v.env, {});
    return { status: r.status, data: await r.json(), kutsut, anthropic: kutsut.filter((u) => u.includes('anthropic')).length };
  } finally { globalThis.fetch = vanha; }
}

const AVAIN = uusiKohdeAvain(KAUPUNKI, 'Q4242');

test('kohdetieto-tallenna: kirjoittaa rivin kaupungin kansioon välimuisteista, ei tekoälyä', async () => {
  const v = ymparisto();
  await siemen(v);
  const r = await pyynto(v, { tehtava: 'kohdetieto-tallenna', ...PAIKKA, kaupunki: KAUPUNKI });
  assert.equal(r.status, 200);
  assert.deepEqual(r.data, { tallennettu: true, syy: 'uusi', tunnus: 'Q4242' });
  assert.equal(AVAIN, 'kaupungit/koekaupunki/kohdetiedot-uudet/Q4242.json');
  assert.deepEqual(v.kirjoitukset, [AVAIN]);
  assert.equal(r.kutsut.length, 0);
  const rivi = JSON.parse(v.r2.get(AVAIN));
  assert.equal(rivi.tunnus, 'Q4242');
  assert.equal(rivi.qid, 'Q4242');
  assert.equal(rivi.nimi, 'Koekirkko');
  assert.equal(rivi.lat, 10.5);
  assert.equal(rivi.lon, 20.25);
  assert.equal(rivi.lyhyt, JOHDANTO);
  assert.equal(rivi.lisatieto, '## Rakennus\nKirkon torni on korkea.\n\n## Nykyään\nKirkossa pidetään konsertteja.');
  assert.ok(!rivi.lisatieto.includes('KYSYMYKSET'));
  assert.deepEqual(rivi.kysymykset, ['Kuinka korkea torni on?', 'Mitä kirkossa tehdään?']);
  assert.deepEqual(rivi.lahteet, ['Wikidata, Wikipedia']);
  assert.equal(rivi.lahderivi, 'Wikidata, Wikipedia');
  assert.equal(rivi.tarkistettu, false);
  assert.equal(rivi.tekoaly, true);
  assert.equal(rivi.faktat.alarivi, 'Kirkko · Koemaa');
  assert.deepEqual(rivi.faktat.rivit, ['Valmistunut: 1900']);
  assert.ok(rivi.faktat.tyyppi?.id);
  assert.deepEqual(rivi.kuva, { url: 'https://upload.example/koe.jpg', tekija: 'Kuvaaja', lisenssi: 'CC BY-SA 4.0', kuvaus: 'Kirkon julkisivu' });
  assert.deepEqual(rivi.kuvat, GALLERIA.kuvat);
  assert.ok(!Number.isNaN(Date.parse(rivi.luotu)));
  assert.equal(rivi.lahde, 'pelaaja');
});

test('kohdetieto-tallenna: toinen kutsu ei ylikirjoita', async () => {
  const v = ymparisto();
  await siemen(v);
  await pyynto(v, { tehtava: 'kohdetieto-tallenna', ...PAIKKA, kaupunki: KAUPUNKI });
  const ensin = v.r2.get(AVAIN);
  tyhjennaReunamuisti();
  const r = await pyynto(v, { tehtava: 'kohdetieto-tallenna', ...PAIKKA, kaupunki: KAUPUNKI });
  assert.equal(r.status, 200);
  assert.deepEqual(r.data, { tallennettu: false, syy: 'olemassa' });
  assert.deepEqual(v.kirjoitukset, [AVAIN]);
  assert.equal(v.r2.get(AVAIN), ensin);
});

test('kohdetieto-uusi: palauttaa rivin ilman tekoälykutsua (qid suoraan ja välimuistin kortin qid:llä); puuttuva 404', async () => {
  const v = ymparisto();
  await siemen(v);
  // Sama kohde nimihaulla (ei qid:tä pyynnössä): kortti välimuistissa qid:n kanssa → sama objekti.
  const nimella = { nimi: 'Koekirkko', luokka: 'place', lat: 10.5, lon: 20.25 };
  await pysyvaKirjoita(v.env.PUHE_R2, korttiAvain(nimella), JSON.stringify({ ...KORTTI, paikka: nimella }), TIETOKORTTI_TTL_S);
  await pyynto(v, { tehtava: 'kohdetieto-tallenna', ...PAIKKA, kaupunki: KAUPUNKI });
  tyhjennaReunamuisti();
  const r = await pyynto(v, { tehtava: 'kohdetieto-uusi', ...PAIKKA, kaupunki: KAUPUNKI });
  assert.equal(r.status, 200);
  assert.equal(r.anthropic, 0);
  assert.equal(r.kutsut.length, 0);
  assert.deepEqual(r.data.rivi, JSON.parse(v.r2.get(AVAIN)));
  const n = await pyynto(v, { tehtava: 'kohdetieto-uusi', ...nimella, kaupunki: KAUPUNKI });
  assert.equal(n.status, 200);
  assert.equal(n.data.rivi.tunnus, 'Q4242');
  assert.equal(n.anthropic, 0);
  const muu = await pyynto(v, { tehtava: 'kohdetieto-uusi', ...PAIKKA, kaupunki: 'toinen-kaupunki' });
  assert.equal(muu.status, 404);
  assert.deepEqual(muu.data, { rivi: null });
  const tuntematon = await pyynto(v, { tehtava: 'kohdetieto-uusi', ...PAIKKA, qid: 'Q1', kaupunki: KAUPUNKI });
  assert.equal(tuntematon.status, 404);
  assert.equal(tuntematon.kutsut.length, 0);
});

test('kohdetieto-tallenna: ei kirjoitusta ilman lisätietoa, EI_LAHDETTA:lla, hetkelliselle kortille tai virheellisellä kaupungilla', async () => {
  const tapaukset = [
    [{ lisaa: null }, 'lisatieto-puuttuu'],
    [{ johdanto: null }, 'johdanto-puuttuu'],
    [{ lisaa: EI_LAHDETTA }, 'ei-lahdetta'],
    [{ johdanto: EI_LAHDETTA }, 'ei-lahdetta'],
    [{ kortti: { ...KORTTI, hetkellinen: true } }, 'hetkellinen'],
    [{ kortti: { ...KORTTI, lahdeRivi: undefined } }, 'lahderivi-puuttuu'],
  ];
  for (const [muutos, syy] of tapaukset) {
    const v = ymparisto();
    await siemen(v, muutos);
    const r = await pyynto(v, { tehtava: 'kohdetieto-tallenna', ...PAIKKA, kaupunki: KAUPUNKI });
    assert.equal(r.status, 200, syy);
    assert.deepEqual(r.data, { tallennettu: false, syy }, syy);
    assert.deepEqual(v.kirjoitukset, [], syy);
    assert.equal(r.kutsut.length, 0, syy);
  }
  // Kortti puuttuu välimuistista: ei uutta hakua, ei kirjoitusta.
  const tyhja = ymparisto();
  const k = await pyynto(tyhja, { tehtava: 'kohdetieto-tallenna', ...PAIKKA, kaupunki: KAUPUNKI });
  assert.deepEqual(k.data, { tallennettu: false, syy: 'kortti-puuttuu' });
  assert.equal(k.kutsut.length, 0);
  assert.deepEqual(tyhja.kirjoitukset, []);
  for (const kaupunki of [undefined, '', 'Iso Kaupunki', '../koe', 'koe/alikansio', 'a'.repeat(41), 'kÖe', 42]) {
    const v = ymparisto();
    await siemen(v);
    const r = await pyynto(v, { tehtava: 'kohdetieto-tallenna', ...PAIKKA, kaupunki });
    assert.equal(r.status, 400, String(kaupunki));
    assert.equal(r.data.tallennettu, false);
    assert.deepEqual(v.kirjoitukset, [], String(kaupunki));
    const u = await pyynto(v, { tehtava: 'kohdetieto-uusi', ...PAIKKA, kaupunki });
    assert.equal(u.status, 400, String(kaupunki));
    assert.equal(u.data.rivi, null);
  }
});

test('kohdetieto-tallenna ja -uusi ilman qid:tä: tunnus ilman välimuistiversioita (Tarkastajan V1)', async () => {
  const paikka = { nimi: 'Koekirkko', luokka: 'place', lat: 10.5, lon: 20.25 };
  const kortti = { ...KORTTI, qid: undefined };
  const tunnus = uusiKohdeTunnus(paikka);
  assert.ok(tunnus.startsWith('kohde:place:koekirkko:'), tunnus);
  assert.ok(!tunnus.includes(TIETOKORTTI_VERSIO) && !tunnus.includes(FAKTA_VERSIO) && !tunnus.includes('tietokortti'), tunnus);
  assert.equal(uusiKohdeTunnus({ ...paikka, qid: 'Q7' }), 'Q7');
  const v = ymparisto();
  await siemen(v, { kortti, paikka });
  const r = await pyynto(v, { tehtava: 'kohdetieto-tallenna', ...paikka, kaupunki: KAUPUNKI });
  assert.deepEqual(r.data, { tallennettu: true, syy: 'uusi', tunnus });
  const avain = uusiKohdeAvain(KAUPUNKI, tunnus);
  assert.deepEqual(v.kirjoitukset, [avain]);
  assert.equal(JSON.parse(v.r2.get(avain)).tunnus, tunnus);
  tyhjennaReunamuisti();
  const u = await pyynto(v, { tehtava: 'kohdetieto-uusi', ...paikka, kaupunki: KAUPUNKI });
  assert.equal(u.status, 200);
  assert.equal(u.data.rivi.tunnus, tunnus);
  assert.equal(u.kutsut.length, 0);
});
