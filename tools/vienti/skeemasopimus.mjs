#!/usr/bin/env node
/*
 * SKEEMASOPIMUS (Fable 24.9.2026): paketin skeemanumeron pitää vastata sen
 * kenttiä. Tausta: ämpärin v11 (koepaketti 942cc9446, 23.9. klo 18.13)
 * ilmoitti skeemaksi 1.10, mutta 1.10:tä laajennettiin sen jälkeen samalla
 * numerolla (luennat.reaktiot klo 18.22, kaupungit.korkeus klo 19.22).
 * Natiivi luki "1.10" ja odotti kenttiä, joita paketissa ei ollut.
 *
 * Kaksi tarkistusta (julkaise-sisalto.mjs tarkistaPaketti, siis CI ja testit):
 *  1. VAATIMUKSET: jokaisen versioon asti kuuluvan version tunnuskentät
 *     löytyvät paketista (ja 1.14:n poistot puuttuvat).
 *  2. KENTTÄKUVA: kokoelmien päätason kentät, manifestin ja offline.jsonin
 *     avaimet tiivisteenä (skeemakentat.json). Jos kentät muuttuvat, versio
 *     on nostettava; saman version tiivistettä ei voi vaihtaa.
 *
 *   node tools/vienti/skeemasopimus.mjs --paivita [--vienti dist/vienti]
 *
 * kirjoittaa nykyisen version tiivisteen. Se kieltäytyy, jos versiolla on jo
 * eri tiiviste: nosta SKEEMAVERSIO_TARKKA (vie-sisalto.mjs), lisää sille
 * rivi VAATIMUKSIIN ja historiakommenttiin, aja vienti ja --paivita.
 */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync, existsSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const KENTTAKUVA = new URL('./skeemakentat.json', import.meta.url);
const VAKIOAVAIMET = new Set(['$skeema', 'nimi', 'lahde', 'kuvaus', 'viittaukset', 'alkiot']);

/*
 * Tunnuskentät versioittain. Muodot:
 *   'kokoelma:<nimi>'          kokoelma on manifestissa
 *   '<kokoelma>.<kenttä>'       jollakin alkiolla on päätason kenttä
 *   '<kokoelma>#<id>'           alkio tällä id:llä on olemassa
 *   '<kokoelma>/<avain>'        kokoelman juuressa on avain (esim. maakuntarajat/kaaret)
 *   'moduuli:<polku>'          moduuli on manifestissa (esim. moduuli:js/tyohuone-pelit.js)
 *   'manifest.<avain>' | 'offline.<polku.pisteillä>' | 'offline.maat.*.<avain>' | 'media.<avain>'
 *   '!…'                       ei saa olla (poistot). Poisto vanhentaa saman ehdon aiemmilta versioilta, ja
 *                              '!kokoelma:<nimi>' myös kaikki kokoelman kenttäehdot (skeema 1.55).
 */
export const VAATIMUKSET = {
  // Pelikoodari 5.10.2026: natiivin asetukset (kokoelmat/asetukset.json, tavallinen objekti, ei kokoelma).
  '1.59': ['manifest.asetukset'],
  // Karttaseppä 10.10.2026: pääkaupunkipisteet ja maiden perustiedot (kaikki maat -projekti).
  '1.60': ['kokoelma:paakaupungit', 'maat.perustiedot', 'maat.paakaupunki'],
  // Karttaseppä 10.10.2026: pääkaupunkien havainnekuvat (PT).
  '1.61': ['paakaupungit.kuvat'],
  // Karttaseppä 10.10.2026: alkulennon valittavat kohteet (omistaja: vain Eurooppa, NUI juna 181).
  '1.62': ['kaupungit.lahtokohde'],
  // Linssiseppä 2 / Pelikoodari 11.10.2026: ISS-raketti Andøyassa, maamerkki näkyy kartalla koko ajan (natiivi Maamerkit.aina).
  '1.63': ['maamerkit.aina'],
  // Sisältökirjuri 11.10.2026: aarremerkinnät pois pelistä (omistaja), fokusvirrat ei enää kanna aarremerkinta-kenttää.
  '1.64': ['!fokusvirrat.aarremerkinta'],
  // Pelikoodari 12.10.2026 (PT, juna 184): kaaren kohtaamis- ja aarreluennan tallenteet natiiville.
  '1.65': ['tarinakaari.aanet'],
  // Karttaseppä 31.10.2026: kohdekartan tasatut piirrokset (omistaja 09.31–09.34; natiivi NUI juna 216).
  '1.66': ['kokoelma:kohdekartanPiirrokset', 'kohdekartanPiirrokset.kuva'],
  // Karttaseppä 31.10.2026: kadonneiden ihmeiden korostukset monumenteissa (omistaja 12.49, PT).
  '1.67': ['monumentit.korostukset'],
  // Karttaseppä 2.11.2026: saapumiszoomauksen keskipisteet ja alueiden rajaukset.
  '1.68': ['kaupungit.keskusta', 'kaupungit.alue', 'karttavalot.viuhka'],
  // Karttaseppä 3.11.2026: saapumisen esittelykuvien paikat (KK:n suunnitelma 20261103-saapumisen-kuvat osa B).
  '1.69': ['kaupungit.esittelypaikat'],
  // Karttaseppä 10.11.2026: historian hetkien Pulu-kysymykset (KK, PT 03.1x; natiivi NUI 2b7f2e7b7).
  '1.70': ['historianHetket.kysymykset'],
  // Karttaseppä 10.11.2026: skandaalien ja syvennysten Pulu-kysymykset (PT; natiivi NUI a970b0d1c).
  '1.71': ['skandaalit.kysymykset'],
  // Pelikoodari 17.11.2026: nostovalikon aihetagit (suunnitelma 20261117-nostovalikko, omistaja 11.46; natiivi NostoMerkit.Tagit).
  '1.72': ['karttavalot.tagi', 'karttavalot.maakuntaNimi'],
  // Pelikoodari 17.11.2026: kohteen muoto (suunnitelma 20261117-maakartan-kohteet; natiivi KameranSaanto).
  '1.73': ['karttavalot.muoto'],
  // Pelikoodari 17.11.2026: noston vuodet (suunnitelma 20261117-noston-vuosiluvut, omistaja P-261117-70–72; natiivi NUI NostoSisalto).
  '1.74': ['nahtavyydet.vuodet', 'takynostot.vuodet', 'historianHetket.vuodet', 'skandaalit.vuodet'],
  // Pelikoodari 17.11.2026: kuvat kaikkiin nostoihin (omistaja 23.24, KK 23.2x; natiivi NUI). Myös fokusvirrat[].takyt[]/takynostot[]/kohteet[].
  '1.75': ['karttavalot.nostokuvat', 'takynostot.nostokuvat', 'skandaalit.nostokuvat', 'historianHetket.nostokuvat',
    'monumentit.nostokuvat', 'nahtavyydet.nostokuvat', 'elaintayt.nostokuvat'],
  // Pelikoodari 17.11.2026: hahmotelman jaksot (SK:n Les Halles, Tuileries'n malli; natiivi NUI NostoJaksot).
  '1.76': ['monumentit.jaksot', 'monumentit.jaksokuvat', 'monumentit.otsikko', 'monumentit.visa'],
  // Pelikoodari 21.11.2026: hahmotelman noston äänet (Les Halles v2; KK 13.51, P-261121-16; natiivi NostoJaksot.Lue).
  '1.77': ['monumentit.aanikansio'],
  // 1.78 (LAV 14.12.2026): kaupungin päiväkulun porras ja pelialue (tools/vienti/pelialue.json).
  '1.78': ['kaupungit.hintataso', 'kaupungit.pelialue'],
  // 1.79 (LAV 15.12.2026): tietovisan kysyjät (js/game.js ASKERS).
  '1.79': ['kokoelma:kysyjat'],
  '1.9': ['kokoelma:kuvakysymykset', 'kokoelma:lippumaat', 'kokoelma:pulmaaineisto', 'kokoelma:luennat',
    'kokoelma:livianpuhe', 'kokoelma:maat', 'manifest.offline'],
  '1.10': ['kokoelma:karttamerkit', 'kokoelma:karttavalot', 'kokoelma:maastonimet', 'kokoelma:maarajat',
    'kaupungit.korkeus', 'luennat.reaktiot', 'luennat.tekstiSha256', 'saannot#KATKOKUVA'],
  '1.11': ['livianpuhe.cuet', 'livianpuhe.eleetTila', 'kokoelma:livianrepliikit'],
  '1.12': ['saannot#LIVIAN_ASTRONAUTTI_KYPARA'],
  '1.13': ['media.leveys'],
  '1.14': ['!kokoelma:kaksintaistelut', '!saannot#DUEL_PRIZE', '!saannot#BOT_SKILL'],
  '1.15': ['kaupunkilehdet.aiheet', 'maalehdet.aiheet', 'kokoelma:kulttuurivisat', 'kokoelma:saatiedot',
    'kokoelma:maakuntarajat', 'manifest.lisenssit'],
  '1.16': ['kokoelma:radiot', 'radiot.luokka'],
  '1.17': ['kokoelma:kohdekartat', 'kokoelma:lehtitehtavat'],
  '1.18': ['nahtavyydet.nimi', 'nahtavyydet.kappaleet', 'miniatyyrit.kuva'],
  '1.19': ['kysymykset.kysymys', 'kysymykset.vaihtoehdot', 'pulmat.generaattori'],
  '1.20': ['elaintayt.elain', 'julisteet.kuva'],
  '1.21': ['fokusvirrat.virta', 'laatat.tyypit', 'laatat.maarat'],
  '1.22': ['kokoelma:muutosloki-natiivi'],
  '1.23': ['offline.ryhmat', 'offline.maat.*.manner'],
  '1.24': ['kokoelma:saapumistekstit', 'kokoelma:takynostot', 'kokoelma:liviansaapumiset'],
  '1.25': ['maakuntarajat/kaaret'],
  '1.26': ['tarinakaari.kohtaaminen', 'paikkatiedot.teksti', 'kohtaamiset.tervehdys', 'kohtaamiskuvat.tila',
    'paikallisaarteet.pieniAarre', 'saapumispuheet.url', 'fokusvirrat.sahketehtava'],
  // 1.27: Raamattu-moduuli poistui 12.11.2026 (vanhan Raamatun js:n poisto; natiivi ei enää lue sitä).
  '1.27': ['moduuli:js/tyohuone-tilanne.js', 'moduuli:js/tyohuone-pelit.js'],
  '1.28': ['kokoelma:tyohuonetilastot', 'tyohuonetilastot/sarakkeet'],
  '1.29': ['maarajat.muutRenkaat', 'maarajat.kokoBbox'],
  '1.30': ['aanitaulut.nousuMs', 'aanitaulut.tunnus', 'reitit.maksu'],
  // Linssiseppä 2, 28.9.2026: radioiden maailmanlaajennus (omistaja: kaikki maailman
  // maat linsseihin, VAIN EUROOPPA koskee vain karttaa). radiot.kaupunki/lat/lon =
  // aseman kotipaikka tai maan pääkaupunki (Wikidata P625); ei enää osajoukko "maat"-
  // kokoelmasta.
  '1.58': ['radiot.kaupunki', 'radiot.lat', 'radiot.lon'],
  // Fable 28.9.2026: SRB/ALB/MKD/MNE/MDA/BLR saivat ensimmäiset karttanostonsa ja hahmotelmamoduulinsa.
  '1.57': ['moduuli:js/packs/hahmotelma-srb.js', 'moduuli:js/packs/hahmotelma-alb.js',
    'moduuli:js/packs/hahmotelma-mkd.js', 'moduuli:js/packs/hahmotelma-mne.js',
    'moduuli:js/packs/hahmotelma-mda.js', 'moduuli:js/packs/hahmotelma-blr.js'],
  // Omistaja 27.9.2026 klo 20.0x: ei salaisuuksia maakuntiin (Kreikan salaisuudet hahmotelmanostoina, web #3475).
  // Fable 28.9.2026: kerma, reliefi ja yövalot offline-lataukseen (E2E-offline Tanska + Kroatia).
  '1.56': ['offline.lahteet.kerrokset', 'offline.globaali.tavuja.kerrokset'],
  '1.55': ['!kokoelma:maakuntasalaisuudet', '!maakuntarajat.salaisuus'],
  '1.54': ['offline.lahteet.mediaKuvat.korvaaMedian'],
  '1.53': ['offline.lahteet.maasto.kaupunkiMaasto'],
  '1.52': ['offline.lahteet.mediaKuvat'],
  '1.51': ['offline.lahteet.rasteri.kaupunkiRasteri'],
  '1.50': ['aanitaulut.maanosa'],
  '1.49': ['maakuntasalaisuudet.pikkukuva', 'maakuntasalaisuudet.pikkukuvaLahde'],
  '1.48': ['manifest.kaupunkilehdetKaupungeittain'],
  '1.47': ['kokoelma:maakuntasalaisuudet'],
  '1.46': ['kokoelma:reitit1873', 'reitit1873/lahteet'],
  '1.45': ['karttavalot.kokoluokka', 'karttavalot.maakunta', 'maakuntarajat.salaisuus'],
  '1.44': ['karttavalot.laji'],
  '1.43': ['maakuntarajat.vari'],
  '1.42': ['maakuntarajat/maat'],
  '1.41': ['offline.lahteet.rasteri.kaupunkitaso'],
  '1.40': ['monumentit.nimio'],
  '1.39': ['karttavalot.ankkuri', 'karttavalot.puoli'],
  '1.38': ['kaupungit.asukkaat', 'kaupungit.asukkaatVuosi', 'kaupungit.asukkaatAlue', 'kaupungit.asukkaatLahde'],
  '1.37': ['kokoelma:aluenimet', 'aluenimet/tyylit', 'aluenimet/fontti', 'aluenimet/aineistoversio'],
  '1.36': ['kokoelma:merinimet', 'merinimet/tyyli'],
  '1.35': ['maat.fokuspohja'],
  '1.34': ['maarajat.renkaat'],
  '1.33': ['kokoelma:maamerkit'],
  '1.32': ['pulmaaineisto.aineisto', 'kohtaamiskuvat.kaupunginNimi', 'linssiaineisto.manifesti', 'linssiaineisto.juoksut', 'tarinakaari.saapumisLuenta', 'tapahtumat.teksti'],
  '1.31': ['skandaalit.teksti', 'historianHetket.lehti', 'monumentit.teksti', 'fokusvirrat.oppitunti', 'kaupungit.nimionAnkkuri'],
};

export function vertaa(a, b) {
  const [aM, am] = String(a).split('.').map(Number);
  const [bM, bm] = String(b).split('.').map(Number);
  return aM !== bM ? aM - bM : am - bm;
}

function lukija(tiedostot) {
  const valimuisti = new Map();
  const lue = (p) => {
    if (!valimuisti.has(p)) valimuisti.set(p, tiedostot.has(p) ? JSON.parse(tiedostot.get(p)) : null);
    return valimuisti.get(p);
  };
  const manifest = lue('manifest.json');
  const kokoelma = (nimi) => {
    const k = manifest.kokoelmat.find((x) => x.nimi === nimi);
    return k ? lue(k.tiedosto) : null;
  };
  return { lue, manifest, kokoelma };
}

function tayttyy(ehto, { lue, manifest, kokoelma }) {
  if (ehto.startsWith('kokoelma:')) return Boolean(kokoelma(ehto.slice(9)));
  if (ehto.startsWith('moduuli:')) return manifest.moduulit.some((m) => m.moduuli === ehto.slice(8));
  if (ehto.startsWith('manifest.')) return manifest[ehto.slice(9)] !== undefined;
  if (ehto.startsWith('offline.')) {
    const o = manifest.offline ? lue(manifest.offline.tiedosto) : null;
    if (!o) return false;
    const m = /^offline\.maat\.\*\.(.+)$/.exec(ehto);
    if (m) { const maat = Object.values(o.maat ?? {}); return maat.length > 0 && maat.every((x) => x[m[1]] !== undefined); }
    // Pistepolku (skeema 1.40): offline.lahteet.rasteri.kaupunkitaso.
    return ehto.slice(8).split('.').reduce((x, k) => (x == null ? undefined : x[k]), o) !== undefined;
  }
  if (ehto.startsWith('media.')) {
    const md = lue(manifest.media.tiedosto);
    return (md?.viitteet ?? []).some((v) => v[ehto.slice(6)] !== undefined);
  }
  const juuri = /^([^#./]+)\/(.+)$/.exec(ehto);
  if (juuri) return kokoelma(juuri[1])?.[juuri[2]] !== undefined;
  const id = /^([^#.]+)#(.+)$/.exec(ehto);
  if (id) return (kokoelma(id[1])?.alkiot ?? []).some((a) => a.id === id[2]);
  const [k, kentta] = ehto.split('.');
  return (kokoelma(k)?.alkiot ?? []).some((a) => a[kentta] !== undefined);
}

/** Paketin kenttäkuva: { kokoelmat: { nimi: [kentät] }, manifest: [...], offline: [...] }. */
export function kenttakuva(tiedostot) {
  const { lue, manifest, kokoelma } = lukija(tiedostot);
  const kokoelmat = {};
  for (const { nimi } of [...manifest.kokoelmat].sort((a, b) => a.nimi.localeCompare(b.nimi))) {
    const kentat = new Set();
    const k = kokoelma(nimi);
    for (const a of k?.alkiot ?? []) for (const x of Object.keys(a)) kentat.add(x);
    // Kokoelman juuren lisäavaimet (vakioavainten lisäksi) merkitään '/avain'.
    for (const x of Object.keys(k ?? {})) if (!VAKIOAVAIMET.has(x)) kentat.add(`/${x}`);
    kokoelmat[nimi] = [...kentat].sort();
  }
  const o = manifest.offline ? lue(manifest.offline.tiedosto) : null;
  return { kokoelmat, manifest: Object.keys(manifest).sort(), offline: o ? Object.keys(o).sort() : [] };
}

export function kuvanTiiviste(kuva) {
  return createHash('sha256').update(JSON.stringify(kuva)).digest('hex').slice(0, 16);
}

function lueKuvat(tiedosto = KENTTAKUVA) {
  return existsSync(tiedosto) ? JSON.parse(readFileSync(tiedosto, 'utf8')) : { tiivisteet: {} };
}

/** Palauttaa virhelistan; tyhjä = paketti vastaa skeemaversiotaan. */
export function tarkistaSopimus(tiedostot, skeemaversio, { kuvat = lueKuvat() } = {}) {
  const virheet = [];
  const l = lukija(tiedostot);
  if (!VAATIMUKSET[skeemaversio]) virheet.push(`skeemasopimus: versiolla ${skeemaversio} ei ole riviä VAATIMUKSISSA (tools/vienti/skeemasopimus.mjs)`);
  // Voimassa olevat poistot: ne vanhentavat saman ehdon (ja poistetun kokoelman kenttäehdot) aiemmista versioista.
  const poistot = new Set(Object.entries(VAATIMUKSET).filter(([v]) => vertaa(v, skeemaversio) <= 0)
    .flatMap(([, ehdot]) => ehdot.filter((e) => e.startsWith('!')).map((e) => e.slice(1))));
  const vanhentunut = (e) => poistot.has(e) || poistot.has(`kokoelma:${e.split(/[.#/]/)[0]}`);
  for (const [v, ehdot] of Object.entries(VAATIMUKSET)) {
    if (vertaa(v, skeemaversio) > 0) continue;
    for (const e of ehdot) {
      if (!e.startsWith('!') && vanhentunut(e)) continue;
      const kielto = e.startsWith('!');
      if (tayttyy(kielto ? e.slice(1) : e, l) === kielto) {
        virheet.push(`skeemasopimus: ${skeemaversio} vaatii ${v}:n ${kielto ? 'poiston' : 'kentän'} ${e}`);
      }
    }
  }
  const t = kuvanTiiviste(kenttakuva(tiedostot));
  const odotettu = kuvat.tiivisteet?.[skeemaversio];
  if (!odotettu) virheet.push(`skeemasopimus: versiolle ${skeemaversio} ei ole kenttäkuvaa; aja node tools/vienti/skeemasopimus.mjs --paivita`);
  else if (odotettu !== t) {
    virheet.push(`skeemasopimus: kentät muuttuivat, mutta skeemaversio on yhä ${skeemaversio} (${odotettu} → ${t}). `
      + 'Nosta SKEEMAVERSIO_TARKKA ja aja --paivita (ks. tools/vienti/skeemasopimus.mjs).');
  }
  return virheet;
}

function lueKansio(kansio) {
  const ulos = new Map();
  const kay = (d) => {
    for (const f of readdirSync(d)) {
      const p = join(d, f);
      if (statSync(p).isDirectory()) kay(p);
      else if (f.endsWith('.json')) ulos.set(relative(kansio, p).split('\\').join('/'), readFileSync(p, 'utf8'));
    }
  };
  kay(kansio);
  return ulos;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { SKEEMAVERSIO_TARKKA, JUURI } = await import('./vie-sisalto.mjs');
  const i = process.argv.indexOf('--vienti');
  const tiedostot = lueKansio(resolve(i > 0 ? process.argv[i + 1] : join(JUURI, 'dist/vienti')));
  const kuva = kenttakuva(tiedostot);
  const t = kuvanTiiviste(kuva);
  const kuvat = lueKuvat();
  if (process.argv.includes('--paivita')) {
    const vanha = kuvat.tiivisteet?.[SKEEMAVERSIO_TARKKA];
    if (vanha && vanha !== t) {
      console.error(`Versiolla ${SKEEMAVERSIO_TARKKA} on jo eri kenttäkuva (${vanha}); nosta skeemaversio.`);
      process.exit(1);
    }
    const tiivisteet = { ...kuvat.tiivisteet, [SKEEMAVERSIO_TARKKA]: t };
    writeFileSync(KENTTAKUVA, `${JSON.stringify({
      kuvaus: 'Skeemasopimuksen kenttäkuvat: tiiviste per skeemaversio (tools/vienti/skeemasopimus.mjs). '
        + 'Saman version tiivistettä ei muuteta; uudet kentät = uusi versio.',
      tiivisteet: Object.fromEntries(Object.entries(tiivisteet).sort(([a], [b]) => vertaa(a, b))),
      uusin: { skeemaversio: SKEEMAVERSIO_TARKKA, ...kuva },
    }, null, 1)}\n`);
    console.log(`skeemasopimus: ${SKEEMAVERSIO_TARKKA} = ${t}`);
  } else {
    const v = tarkistaSopimus(tiedostot, SKEEMAVERSIO_TARKKA, { kuvat });
    console.log(v.length ? v.join('\n') : `skeemasopimus: ${SKEEMAVERSIO_TARKKA} ok (${t})`);
    process.exit(v.length ? 1 : 0);
  }
}
