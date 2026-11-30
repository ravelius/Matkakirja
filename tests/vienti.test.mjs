/*
 * Sisällön vienti (tools/vienti/vie-sisalto.mjs): mitään ei jää pois.
 *
 * Vienti on siirtoputken perusta natiiviin peliin (loki 23.9.2026 klo
 * 09.43): jos se pudottaa hiljaa yhdenkin kentän, uusi peli menettää
 * sisältöä kenenkään huomaamatta. Siksi testi ei luota viennin omiin
 * laskuihin vaan vertaa tulosta suoraan lähdemoduuleihin:
 *
 *   1. jokainen js/packs/*.js ja jokainen sen export on manifestissa
 *      oikealla lukumäärällä,
 *   2. jokainen export palautuu JSONista alkuperäisen kanssa samaksi
 *      (oma vertailija, ei viennin koodia) — funktiot lähdetekstinä,
 *   3. sama lähde antaa tavulleen saman tuloksen,
 *   4. kokoelmien lukumäärät täsmäävät pakettien lukuihin ja jokainen
 *      id-viittaus osuu olemassa olevaan alkioon,
 *   5. jokainen mediaviitteen esiintymä osoittaa viennissä juuri siihen
 *      merkkijonoon, ja ämpärilajeilla on ämpärin osoite,
 *   6. manifestin tiivisteet vastaavat tiedostoja.
 *
 * Packien ulkopuoliset nimetyt exportit (tools/vienti/lahteet.mjs)
 * tarkistetaan samoin kohdissa 1 ja 2.
 */
import { gunzipSync } from 'node:zlib';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { JUURI, kokoaVienti, peitaSahkopostit } from '../tools/vienti/vie-sisalto.mjs';
import { onSaantoArvo } from '../tools/vienti/kokoelmat.mjs';
import { palauta } from '../tools/vienti/sarjallista.mjs';
import { PEILI_JUURI } from '../js/media.js';
import { LIVIAN_SAAPUMISET } from '../js/fokusvirta.js';
import { NOSTO_MAAT } from '../js/fokusnosto.js';
import { LISAMODUULIT, LISATIEDOSTOT } from '../tools/vienti/lahteet.mjs';

const eka = await kokoaVienti();
const toka = await kokoaVienti();
const { tiedostot, manifest } = eka;
const moduulitiedosto = (polku) => JSON.parse(tiedostot.get(`moduulit/${polku.replace(/\.js$/, '.json')}`));

function samat(a, b, polku, pino = new Set()) {
  const vika = (miksi) => assert.fail(`${polku}: ${miksi}`);
  if (typeof a === 'function') {
    if (b?.$funktio !== a.name || b?.lahde !== String(a)) vika('funktio ei säilynyt');
    return;
  }
  if (a === null || typeof a !== 'object') {
    if (!Object.is(a, b)) vika(`${String(a).slice(0, 60)} ≠ ${String(b).slice(0, 60)}`);
    return;
  }
  if (pino.has(a)) return; // kehä: sama esi-isä, tarkistettu jo
  pino.add(a);
  try {
    if (Array.isArray(a)) {
      if (!Array.isArray(b) || a.length !== b.length) vika('taulukon pituus');
      for (let i = 0; i < a.length; i++) {
        if ((i in a) !== (i in b)) vika(`aukko kohdassa ${i}`);
        samat(a[i], b[i], `${polku}/${i}`, pino);
      }
    } else if (a instanceof Map) {
      if (!(b instanceof Map) || a.size !== b.size) vika('Map');
      const bp = [...b];
      [...a].forEach(([k, v], i) => {
        samat(k, bp[i][0], `${polku}/<avain ${i}>`, pino);
        samat(v, bp[i][1], `${polku}/${String(k)}`, pino);
      });
    } else if (a instanceof Set) {
      if (!(b instanceof Set) || a.size !== b.size) vika('Set');
      const bp = [...b];
      [...a].forEach((v, i) => samat(v, bp[i], `${polku}/<${i}>`, pino));
    } else if (a instanceof Date || a instanceof RegExp) {
      if (String(a) !== String(b)) vika('Date/RegExp');
    } else if (ArrayBuffer.isView(a)) {
      if (Buffer.compare(Buffer.from(a.buffer, a.byteOffset, a.byteLength),
        Buffer.from(b.buffer, b.byteOffset, b.byteLength)) !== 0) vika('typed');
    } else {
      const ka = Object.keys(a);
      assert.deepEqual(Object.keys(b), ka, `${polku}: avaimet`);
      for (const k of ka) samat(a[k], b[k], `${polku}/${k}`, pino);
    }
  } finally {
    pino.delete(a);
  }
}

test('jokainen paketti ja jokainen export on manifestissa oikealla lukumäärällä', async () => {
  const packit = readdirSync(join(JUURI, 'js/packs')).filter((f) => f.endsWith('.js'));
  const manifestissa = new Map(manifest.moduulit.map((m) => [m.moduuli, m]));
  assert.ok(packit.length > 300, `pakettien määrä ${packit.length}`);
  const { PAKETISTA_POISTETUT } = await import('../tools/vienti/lahteet.mjs');
  for (const f of packit) {
    const polku = `js/packs/${f}`;
    const m = manifestissa.get(polku);
    if (PAKETISTA_POISTETUT.has(polku)) { assert.ok(!m, `${polku} on poistettu paketista (skeema 1.14)`); continue; }
    assert.ok(m, `${polku} puuttuu viennistä`);
    const ns = await import(pathToFileURL(join(JUURI, polku)).href);
    assert.deepEqual(m.exportit.map((e) => e.nimi), Object.keys(ns), `${polku}: exportit`);
    for (const e of m.exportit) {
      const v = ns[e.nimi];
      const lkm = Array.isArray(v) ? v.length
        : v instanceof Map || v instanceof Set ? v.size
          : v && typeof v === 'object' ? Object.keys(v).length : null;
      assert.equal(e.lkm, lkm, `${polku}#${e.nimi}: lukumäärä`);
    }
  }
  for (const { moduuli, exportit } of LISAMODUULIT) {
    const m = manifestissa.get(moduuli);
    assert.ok(m, `${moduuli} puuttuu viennistä`);
    assert.deepEqual(m.exportit.map((e) => e.nimi), exportit, `${moduuli}: nimetyt exportit`);
  }
  for (const polku of LISATIEDOSTOT) {
    assert.ok(manifest.lisatiedostot.some((t) => t.lahde === polku), `${polku} puuttuu viennistä`);
  }
  const exportteja = manifest.moduulit.reduce((a, m) => a + m.exportit.length, 0);
  assert.equal(manifest.laskennat.exportteja, exportteja);
  assert.equal(manifest.laskennat.moduuleja, manifest.moduulit.length);
});

test('jokainen export palautuu viennistä alkuperäisen kanssa samaksi', () => {
  for (const m of manifest.moduulit) {
    const ns = eka.nimiavaruudet.get(m.moduuli);
    const vienti = moduulitiedosto(m.moduuli);
    assert.equal(vienti.moduuli, m.moduuli);
    const nimet = m.exportit.map((e) => e.nimi);
    assert.deepEqual(Object.keys(vienti.exportit), nimet, `${m.moduuli}: exportit`);
    for (const nimi of nimet) {
      // Kehittäjämoduuleista henkilöiden sähköpostit on peitetty (skeema 1.27).
      const alkuperainen = m.luokka === 'kehittaja' ? JSON.parse(peitaSahkopostit(JSON.stringify(ns[nimi]))) : ns[nimi];
      samat(alkuperainen, palauta(vienti.exportit[nimi]), `${m.moduuli}#${nimi}`);
    }
  }
});

test('sama lähde antaa tavulleen saman viennin', () => {
  assert.deepEqual([...toka.tiedostot.keys()], [...tiedostot.keys()]);
  for (const [polku, teksti] of tiedostot) {
    assert.equal(toka.tiedostot.get(polku), teksti, `${polku} vaihteli ajojen välillä`);
  }
});

test('kokoelmat täsmäävät paketteihin ja viittaukset osuvat', () => {
  const P = eka.nimiavaruudet.get('js/packs/maailmankartta.js').MAAILMANKARTTA;
  const ns = (f) => eka.nimiavaruudet.get(f.includes('/') ? f : `js/packs/${f}`);
  const avaimia = (o) => Object.keys(o).length;
  const alkioita = (o) => Object.values(o).flat().length;
  const sisakkain = (o) => Object.values(o).reduce((a, v) => a + Object.keys(v).length, 0);
  const kokoelma = (nimi) => JSON.parse(tiedostot.get(`kokoelmat/${nimi}.json`));
  const odotus = {
    kaupungit: P.cities.length,
    reitit: P.edges.length + P.airRoutes.length,
    kysymykset: Object.values(P.questions).flat().length,
    paikkatiedot: Object.values(P.placeFacts).flat().length,
    laatat: 1,
    pulmat: P.puzzles.length,
    // Skeema 1.15: + "Elämää"-kaupungit (ei omaa lehteä, litteät nostot).
    kaupunkilehdet: avaimia(ns('kulttuuri-kategoriat.js').KULTTUURI_KATEGORIAT)
      + P.cities.filter((c) => !(c.id in ns('kulttuuri-kategoriat.js').KULTTUURI_KATEGORIAT)
        && ns('js/sisaltotaulut.js').KULTTUURIT.maailmankartta[c.id]?.nostot?.length).length,
    kulttuurivisat: P.cities.filter((c) => ns('js/sisaltotaulut.js').KULTTUURIT.maailmankartta[c.id]?.kysymys).length,
    saatiedot: avaimia(ns('saatiedot.js').SAATIEDOT),
    maalehdet: avaimia(ns('maa-kategoriat.js').MAA_KATEGORIAT),
    nahtavyydet: sisakkain(ns('nahtavyysjutut.js').NAHTAVYYSJUTUT),
    miniatyyrit: sisakkain(ns('miniatyyrit.js').MINIATYYRIT),
    kohdekartanPiirrokset: sisakkain(ns('kohdekartan-piirrokset.js').KOHDEKARTAN_PIIRROKSET),
    skandaalit: alkioita(ns('skandaalit.js').SKANDAALIT),
    monumentit: alkioita(ns('monumentit-eurooppa.js').EUROOPAN_KADONNEET),
    historianHetket: ns('historian-hetket.js').HISTORIAN_HETKET.length,
    elaintayt: avaimia(ns('elaintakyt.js').ELAINTAKYT),
    paikallisaarteet: avaimia(ns('paikallisaarteet.js').PAIKALLISAARTEET),
    julisteet: avaimia(ns('julisteet.js').JULISTEET),
    kohtaamiset: avaimia(ns('kohtaamiset.js').KOHTAAMISET),
    kohtaamiskuvat: ns('js/kohtaamiskuvat-data.js').kohtaamiskuvat.length,
    tarinakaari: avaimia(ns('tarinakaari.js').TARINAKAARI),
    saapumispuheet: avaimia(ns('saapumispuheet.js').SAAPUMISPUHEET),
    fokusvirrat: avaimia(ns('fokusvirrat.js').FOKUSVIRRAT),
    saannot: new Set(['js/rules.js', 'js/game.js', 'js/tokens.js'].flatMap((f) => Object.entries(ns(f))
      .filter(([n, v]) => onSaantoArvo(v) && !['DUEL_PRIZE', 'BOT_SKILL'].includes(n)).map(([n]) => n))).size + 2, // + KATKOKUVA, LIVIAN_ASTRONAUTTI_KYPARA
    tapahtumat: ns('africa.js').AFRICA.events.length,
    linssiaineisto: 8,
    kohdekartat: avaimia(ns('maakartat.js').KAUPUNKIKARTAT),
    maamerkit: JSON.parse(readFileSync(join(JUURI, 'tools/vienti/maamerkit.json'), 'utf8')).rivit.length,
    aluenimet: ((a) => a.nimet.length + a.valtameret.length)(JSON.parse(readFileSync(join(JUURI, 'assets/data/aluenimet-natiivi.json'), 'utf8'))),
    reitit1873: JSON.parse(gunzipSync(readFileSync(join(JUURI, 'tools/vienti/reitit1873.json.gz'))).toString('utf8')).reitit.length,
    merinimet: ns('nimisto-1873.js').NIMISTO_1873.filter((n) => n.luokka === 'meri' && (!n.aika || n.aika === 'pysyva')).length,
    tyohuonetilastot: 7, // mantereet (js/tyohuone-tilastot.js MANTEREET)
    'muutosloki-natiivi': JSON.parse(readFileSync(join(JUURI, 'tools/vienti/muutosloki-natiivi.json'), 'utf8')).rivit.length,
    lehtitehtavat: Object.values(ns('fokusvirrat.js').FOKUSVIRRAT).reduce((a, v) => a + (v?.lehtitehtavat?.length ?? 0), 0),
    radiot: avaimia(ns('radiot.js').RADIOT),
    aanitaulut: P.cities.length + 4 + Object.keys(ns('js/musiikkivalitsin.js').TILARAIDAT).length + 2 + ns('viritysaanet.js').VIRITYSAANET.length + new Set([...ns('js/sound.js').AANITEHOSTEET, ...Object.keys(ns('js/sound.js').REAL_SAMPLES)]).size
      + ns('js/sound.js').AMBIENCE_TYPES.length + Object.keys(ns('js/sound.js').PULUN_TEHOSTEET).length
      + Object.keys(ns('js/siirtymamusiikki.js').RAIDAT).length + Object.keys(ns('js/musiikkivalitsin.js').TILARAIDAT).length
      + Object.keys(ns('js/musiikkivalitsin.js').PAIKKARAIDAT).length + 1 + P.cities.length
      // Skeema 1.50: musiikkiaiheet (matkan aiheet + saapumistunnukset maanosittain).
      + Object.keys(ns('js/ui.js').MATKAN_AIHEET).length + Object.keys(ns('js/kaupunkimusiikki.js').SAAPUMISTUNNUKSET).length,
    kuvakysymykset: P.cities.filter((c) => !ns('js/sisaltotaulut.js').EI_VALOKUVAKYSYMYKSEEN.has(c.id)
      && (ns('js/sisaltotaulut.js').KAIKKI_VALOKUVAT[c.id]?.uusi?.tiedosto || ns('js/sisaltotaulut.js').KAIKKI_VALOKUVAT[c.id]?.tiedosto)).length,
    lippumaat: Object.values(P.map.countryShapes).filter((m) => m.lippu && m.nimi).length,
    paakaupungit: ns('paakaupungit.js').PAAKAUPUNKIPISTEET.length, // skeema 1.60
    pulmaaineisto: 7,
    maastonimet: ['vuoret', 'jarvet', 'joet'].reduce((a, l) => a + ns('maailmankartta-nimet.js').MAAILMANKARTAN_NIMET[l].length, 0),
    karttavalot: kokoelma('karttavalot').alkiot.length,
    // Skeema 1.24: kaupungit ilman fokusvirtaa (matkakirja tai havainto), Livian taulu, NOSTO_MAAT.
    saapumistekstit: P.cities.filter((c) => !ns('fokusvirrat.js').FOKUSVIRRAT[c.id]
      && (ns('js/sisaltotaulut.js').SAAPUMISTEKSTIT.maailmankartta[c.id] || P.placeFacts[c.id]?.length)).length,
    liviansaapumiset: avaimia(LIVIAN_SAAPUMISET),
    takynostot: Object.values(NOSTO_MAAT).reduce((a, l) => a + l.length, 0),
    maarajat: Object.keys(JSON.parse(readFileSync(join(JUURI, 'assets/data/maapolygonit.json'), 'utf8')).maat).length,
    maat: Object.keys(P.map.countryShapes).length,
    karttamerkit: readdirSync(join(JUURI, 'assets/nostotyypit')).filter((f) => /^merkki-.+\.png$/.test(f)).length,
    livianpuhe: Object.keys(ns('js/livia-pilotti-cuet.js').LIVIAN_LUENTA_CUET).length,
    // Äänitetyt + liike-esittelyt, joilta ääni vielä puuttuu (P-261129-30).
    livianrepliikit: avaimia(ns('js/liviapuhe.js').LIVIAN_AANITETYT)
      + Object.values(ns('js/livia.js').LIVIAN_LIIKE).flat().length,
    maakuntarajat: JSON.parse(gunzipSync(readFileSync(join(JUURI, 'tools/vienti/maakuntarajat.json.gz'))).toString('utf8')).alueet.length,
    luennat: 2 + Object.values(ns('fokusvirrat.js').FOKUSVIRRAT).filter((v) => v?.matkakirja?.aanite).length,
    saapuminen: P.cities.length,
    esilasketut: ns('historian-hetket.js').HISTORIAN_HETKET.length + avaimia(ns('elaintakyt.js').ELAINTAKYT)
      + new Set(Object.values(P.map.countryShapes).map((m) => m.nimi).filter(Boolean)).size + 2 + 1,
  };
  assert.deepEqual(manifest.kokoelmat.map((k) => k.nimi).sort(), Object.keys(odotus).sort(),
    'uudella kokoelmalla pitää olla lukumäärätarkistus tässä');
  for (const [nimi, lkm] of Object.entries(odotus)) {
    assert.equal(kokoelma(nimi).alkiot.length, lkm, `${nimi}: lukumäärä`);
  }
  const idt = new Map();
  for (const k of manifest.kokoelmat) {
    const alkiot = kokoelma(k.nimi).alkiot;
    const joukko = new Set(alkiot.map((a) => a.id));
    assert.equal(joukko.size, alkiot.length, `${k.nimi}: id:t eivät ole yksikäsitteisiä`);
    idt.set(k.nimi, joukko);
  }
  for (const k of manifest.kokoelmat) {
    const { viittaukset, alkiot } = kokoelma(k.nimi);
    for (const [kentta, kohde] of Object.entries(viittaukset)) {
      for (const a of alkiot) {
        if (a[kentta] == null) continue;
        // Viittaus voi olla myös id-taulukko (saapuminen.historianHetket).
        for (const id of [].concat(a[kentta])) {
          assert.ok(idt.get(kohde).has(id), `${k.nimi}/${a.id}.${kentta} → ${kohde}: ${id} puuttuu`);
        }
      }
    }
  }
  for (const c of kokoelma('kaupungit').alkiot) {
    assert.ok(Number.isFinite(c.lat) && Number.isFinite(c.lon), `${c.id}: sijainti`);
    // Jerusalemilla ei ole maata pelin datassa (tarkoituksella) — vienti
    // ei keksi sitä, vaan kulkee lähteen mukana.
    assert.equal(c.maa, P.map.cityCountry[c.id] ?? null, `${c.id}: maa`);
    if (c.maa !== null) assert.match(c.maa, /^[A-Z]{3}$/, `${c.id}: maa`);
  }
});

test('pääkaupunkipisteen lehti ja kohdekartta: kaupunki null, maa pisteestä (PT 11.10.2026)', () => {
  /*
   * Pääkaupunkipiste (js/packs/paakaupungit.js) ei ole laudan kaupunki, joten sen lehden ja kohdekartan
   * kaupunki-viittaus on null (eheysvartija laskisi muun orvoksi) ja maa tulee pisteestä. Natiivi hakee
   * lehden kokoelmat/kaupunkilehdet/<pisteen id> (Natiivi-UI 3447a1d2f).
   */
  const { PAAKAUPUNKIPISTEET } = eka.nimiavaruudet.get('js/packs/paakaupungit.js');
  const lehdet = new Map(JSON.parse(tiedostot.get('kokoelmat/kaupunkilehdet.json')).alkiot.map((a) => [a.id, a]));
  const kartat = new Map(JSON.parse(tiedostot.get('kokoelmat/kohdekartat.json')).alkiot.map((a) => [a.id, a]));
  let lehtia = 0;
  for (const p of PAAKAUPUNKIPISTEET) {
    const lehti = lehdet.get(p.id);
    if (!lehti) continue;
    lehtia += 1;
    assert.equal(lehti.kaupunki, null, `${p.id}: kaupunki`);
    assert.equal(lehti.maa, p.maa, `${p.id}: maa`);
    assert.equal(lehti.laji, 'lehti', `${p.id}: laji`);
    assert.ok(lehti.kansi, `${p.id}: kansi`);
    const kartta = kartat.get(p.id);
    if (kartta) assert.equal(kartta.kaupunki, null, `${p.id}: kartan kaupunki`);
  }
  assert.ok(lehtia >= 14, `pääkaupunkipisteiden lehtiä ${lehtia}`);
});

test('mediaviitteet osoittavat vientiin ja ämpärilajeilla on ämpärin osoite', () => {
  const { viitteet } = JSON.parse(tiedostot.get('media.json'));
  const valimuisti = new Map();
  const hae = (moduuli, nimi, pointer) => {
    if (!valimuisti.has(moduuli)) valimuisti.set(moduuli, moduulitiedosto(moduuli));
    let v = valimuisti.get(moduuli).exportit[nimi];
    for (const osa of pointer.split('/').slice(1)) v = v[osa.replace(/~1/g, '/').replace(/~0/g, '~')];
    return v;
  };
  let esiintymia = 0;
  for (const m of viitteet) {
    for (const e of m.esiintymat) {
      esiintymia++;
      assert.equal(hae(e.moduuli, e.export, e.polku), m.arvo, `${e.moduuli}#${e.export}${e.polku}`);
    }
    if (['kuva-commons', 'lippu-commons', 'aani-peilattu', 'ampari-avain', 'kohtaamiskuva', 'juliste', 'hetkikuva'].includes(m.laji)) {
      const reitit = [m.url, ...(m.varat ?? [])];
      assert.ok(m.avain && reitit.includes(PEILI_JUURI + m.avain), `${m.laji} ${m.arvo}: ei ämpärin osoitetta`);
    }
  }
  assert.equal(esiintymia, manifest.laskennat.mediaEsiintymia);
  const lajit = JSON.parse(tiedostot.get('skeema/media.schema.json'))
    .properties.viitteet.items.properties.laji.enum;
  for (const laji of Object.keys(manifest.laskennat.mediaLajeittain)) {
    assert.ok(lajit.includes(laji), `media.schema.json ei tunne lajia ${laji}`);
  }
  const exportienViitteet = manifest.moduulit.reduce((a, mm) => a + mm.exportit.reduce((b, e) => b + e.mediaviitteita, 0), 0);
  assert.equal(esiintymia, exportienViitteet);
});

test('manifestin tiivisteet vastaavat tiedostoja', () => {
  const sha = (s) => createHash('sha256').update(s).digest('hex');
  for (const m of manifest.moduulit) assert.equal(sha(tiedostot.get(m.tiedosto)), m.sha256, m.tiedosto);
  for (const k of manifest.kokoelmat) assert.equal(sha(tiedostot.get(k.tiedosto)), k.sha256, k.tiedosto);
  for (const t of manifest.lisatiedostot) assert.equal(sha(tiedostot.get(t.tiedosto)), t.sha256, t.tiedosto);
  assert.equal(sha(tiedostot.get('media.json')), manifest.media.sha256);
});

test('muutosloki-natiivi: rivien tarkistus ja järjestys', async () => {
  const { tarkistaMuutosloki, jarjesta, lueMuutosloki } = await import('../tools/vienti/muutosloki-natiivi.mjs');
  assert.deepEqual(tarkistaMuutosloki(lueMuutosloki().rivit), []);
  const hyva = { versio: '1.0.0 (3)', paiva: '2026-09-24', teksti: 'Radiolinssi. Korjauksia.' };
  assert.deepEqual(tarkistaMuutosloki([hyva]), []);
  assert.equal(tarkistaMuutosloki([{ ...hyva, versio: '1.0.0' }]).length, 1);
  assert.equal(tarkistaMuutosloki([{ ...hyva, paiva: '24.9.2026' }]).length, 1);
  assert.equal(tarkistaMuutosloki([{ ...hyva, teksti: 'Yksi. Kaksi. Kolme. Neljä.' }]).length, 1);
  assert.equal(tarkistaMuutosloki([hyva, hyva]).length, 1);
  assert.equal(tarkistaMuutosloki([{ ...hyva, build: 3 }]).length, 1);
  const j = jarjesta([
    { versio: '0.1.0 (1)', paiva: '2026-09-23', teksti: 'a' },
    { versio: '1.0.0 (10)', paiva: '2026-09-24', teksti: 'c' },
    { versio: '1.0.0 (9)', paiva: '2026-09-24', teksti: 'b' },
  ]);
  assert.deepEqual(j.map((r) => r.versio), ['1.0.0 (10)', '1.0.0 (9)', '0.1.0 (1)']);
  // Omistaja 30.9.2026: kiinteä versio 1.1 + ordinaali-build on uudempi kuin saman päivän 1.0.72 (aikaleima).
  assert.deepEqual(tarkistaMuutosloki([{ ...hyva, versio: '1.1 (73)' }]), []);
  const k = jarjesta([
    { versio: '1.0.72 (202609301134)', paiva: '2026-09-30', teksti: 'a' },
    { versio: '1.1 (73)', paiva: '2026-09-30', teksti: 'b' },
    { versio: '1.1 (74)', paiva: '2026-09-30', teksti: 'c' },
  ]);
  assert.deepEqual(k.map((r) => r.versio), ['1.1 (74)', '1.1 (73)', '1.0.72 (202609301134)']);
});

test('ämpäritarkistus: manifestin polut, puuttuva ja väärä koko', async () => {
  const { manifestinPolut, tarkistaAmpari } = await import('../tools/vienti/amparitarkistus.mjs');
  const polut = manifestinPolut({
    kokoelmat: [{ nimi: 'k', tiedosto: 'kokoelmat/k.json' }], moduulit: [{ tiedosto: 'moduulit/js/a.json' }],
    media: { tiedosto: 'media.json' }, offline: { tiedosto: 'offline.json' }, skeemaversio: '1.25',
  });
  assert.deepEqual(polut, ['kokoelmat/k.json', 'manifest.json', 'media.json', 'moduulit/js/a.json', 'offline.json']);
  const ampari = { 'x/a.json': 10, 'x/b%C3%A4.json': 5 };
  const hae = async (url) => (url in ampari ? { tila: 200, koko: ampari[url] } : { tila: 404, koko: NaN });
  const v = await tarkistaAmpari('x/', [{ polku: 'a.json', koko: 10 }, { polku: 'bä.json', koko: 6 }, { polku: 'c.json' }], { hae });
  assert.deepEqual(v, ['bä.json: koko 5 ≠ 6', 'c.json: 404']);
});

test('nimetyt lisätiedostot: lipputankoankkurit kartta/lippu_lonlat.json (löydös 161)', async () => {
  const { tarkistaMuoto } = await import('../tools/vienti/vie-sisalto.mjs');
  const { NIMETYT_LISATIEDOSTOT } = await import('../tools/vienti/lahteet.mjs');
  tarkistaMuoto('iso3-lonlat', { GRC: [26.3, 41.1] }, 'koe');
  assert.throws(() => tarkistaMuoto('iso3-lonlat', { GRC: [41.1] }, 'koe'), /lon, lat/);
  assert.throws(() => tarkistaMuoto('iso3-lonlat', { GRC: { lon: 26, lat: 41 } }, 'koe'), /lon, lat/);
  assert.throws(() => tarkistaMuoto('iso3-lonlat', { gr: [26, 41] }, 'koe'), /lon, lat/);
  for (const { lahde, tiedosto } of NIMETYT_LISATIEDOSTOT) {
    const rivi = manifest.lisatiedostot.find((t) => t.tiedosto === tiedosto);
    if (!existsSync(join(JUURI, lahde))) { assert.equal(rivi, undefined, tiedosto); continue; }
    assert.equal(rivi?.lahde, lahde, tiedosto);
    assert.equal(tiedostot.get(tiedosto), readFileSync(join(JUURI, lahde), 'utf8'));
  }
});

test('eheysvartija: laattavälit, yhteenveto ja työnkulku ilman puhetta', async () => {
  const { laatat, yhteenveto } = await import('../tools/vienti/eheysvartija.mjs');
  assert.deepEqual(laatat(10, [[1, 2, 2, 2], [5, 3, 5, 3]]), ['10/1/2', '10/2/2', '10/5/3']);
  assert.deepEqual(laatat(9, [0, 0, 1, 0]), ['9/0/0', '9/1/0']);
  assert.deepEqual(yhteenveto({ puuttuvat: [], orvot: [], lehdetPuuttuu: [], ylitykset: [] }), []);
  const v = yhteenveto({ puuttuvat: [{ laji: 'pieni' }, { laji: 'pieni' }], orvot: [{}], lehdetPuuttuu: [], ylitykset: [{ iso: 'FRA' }] });
  assert.equal(v.join('; '), '2 puuttuu (pieni 2); 1 orpoa viittausta; maakatto ylittyy: FRA');
  const { readFileSync } = await import('node:fs');
  const koodi = readFileSync(new URL('../tools/vienti/eheysvartija.mjs', import.meta.url), 'utf8');
  // Fable 27.9.: vartija ei koskaan pyydä puhetta workerilta (maksullinen generointi).
  assert.ok(!/pollo|workers\.dev|\/puhe\b|tehtava/.test(koodi.replace(/^ \*.*$/gm, '')), 'ei puheworkeria');
  const tyonkulku = readFileSync(new URL('../.github/workflows/eheysvartija.yml', import.meta.url), 'utf8');
  assert.match(tyonkulku, /workflows: \['Vie sisältöpaketti ämpäriin'\]/);
  assert.match(tyonkulku, /cron:/);
});

test('offline: maasto samasta sarjasta kuin natiivin kohtaus, koot-tiedosto tiivis (Siirtoseppä 28.9.2026)', async () => {
  const { OFFLINE_LAHTEET, lueKoot, kootTekstina } = await import('../tools/vienti/offline.mjs');
  const koot = lueKoot();
  // Natiivi lataa laatat kohtauksen maastosarjasta offline.jsonin väleillä: välit on laskettava samasta sarjasta.
  assert.equal(koot.maasto.poltto, OFFLINE_LAHTEET.maasto.layer.split('/').at(-2));
  assert.ok(OFFLINE_LAHTEET.maasto.url.includes(`/${koot.maasto.poltto}/`));
  const teksti = kootTekstina(koot);
  assert.deepEqual(JSON.parse(teksti), koot);
  assert.equal(teksti, readFileSync(new URL('../tools/vienti/offline-koot.json', import.meta.url), 'utf8'));
  assert.ok(teksti.split('\n').length < 400, 'available yksi taso ja kerrokset yksi maa per rivi');
});

test('offline 1.56: kerma, reliefi ja yövalot sekä levykoko (Fable 28.9.2026, E2E-offline Tanska + Kroatia)', async () => {
  const { OFFLINE_KERROKSET, kerrosOsoitteet, kermanValit, lueKoot, lohkoina, LOHKO } = await import('../tools/vienti/offline.mjs');
  // Globaali: kerma _maailma z3–z5, reliefi kahdesta sarjasta z0–z5, yövalot z0–z5 (koko pallo).
  const g = kerrosOsoitteet(null);
  const koko = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => 4 ** (a + i)).reduce((s, n) => s + n, 0);
  assert.equal(g.kerma.length, koko(3, 5));
  assert.equal(g.reliefi.length, 2 * koko(0, 5));
  assert.equal(g.yovalot.length, koko(0, 5));
  assert.ok(g.kerma.every((u) => u.includes('/_maailma/') && u.endsWith('.webp')));
  // Maa: oma kermasarja maat.*.kerma-väleillä, muut rasterin väleillä z6–z8 (yövalot z6).
  const m = { rasteri: { 6: [34, 19, 34, 19], 7: [68, 38, 69, 39], 8: [136, 77, 137, 78], 9: [[272, 154, 272, 154]] },
    kerma: kermanValit([5.2, 52, 15.6, 60.1]) };
  const o = kerrosOsoitteet(m, 'DNK');
  assert.equal(o.yovalot.length, 1);
  assert.equal(o.reliefi.length, 2 * (1 + 4 + 4));
  assert.ok(o.kerma.some((u) => u.includes('/DNK/3/')) && o.kerma.some((u) => u.includes('/_maailma/8/')));
  assert.ok(!o.kerma.some((u) => u.includes('/9/')), 'kaupunkitaso z9 ei kerroksiin');
  assert.deepEqual(Object.keys(m.kerma).map(Number), [3, 4, 5, 6, 7, 8]);
  assert.equal(OFFLINE_KERROKSET.kerma.maittainTasot[1], 8);
  // Koot: kaikille mitatuille maille kerrokset ja levy; lohkot 4 kt.
  const k = lueKoot().kerrokset;
  assert.ok(k && Object.keys(k.maat).length > 100 && k.globaali.levy > 0);
  assert.ok(Object.values(k.maat).every((v) => v.levy >= v.kerma + v.reliefi + v.yovalot));
  assert.equal(lohkoina(1), LOHKO); assert.equal(lohkoina(LOHKO + 1), 2 * LOHKO); assert.equal(lohkoina(0), 0);
});
