#!/usr/bin/env node
/*
 * Nähtävyyksien tärkeysjärjestys kaupungeittain saapumisruudun kuville (SK 22.11.2026; omistajan pyyntö 22.11. 01.28,
 * KK 11.43 ja 12.43; NUI:n KYSYMYS-NUI.md kohta 1 (b): "tärkeys dataan").
 *
 * Käyttö:  node tools/sisalto/tarkeys.mjs [--hae] [--raportti <polku.md>]
 *   --hae        hakee Wikidatan tiedot (sivustolinkit ja luokittelu) välimuistiin data/nahtavyyksien-sivustolinkit.json
 *   --luokat     hakee vain luokkien P279-ketjut olemassa olevalle välimuistille (tyyppitarkistus)
 *   --raportti   kirjoittaa kaupunkitaulukon ja tarkistuslistat markdowniksi
 *
 * Menetelmä (kirjattu myös tulostiedoston _selite-kenttään):
 *   1. Ehdokkaat = kaupungin kohdekartan kohteet (js/packs/maakartat.js), poislukien tarinapaikat, kadonneet-tagi
 *      sekä tyypit henkilo, ilmio ja esine (nämä eivät ole nähtävyyksiä vaan teemapisteitä).
 *   2. Tärkeys = kohteen Wikidata-kohteen sivustolinkkien määrä (Wikipedian kielipainokset). Tunniste on
 *      data/kohdekartat-sijainnit.json tai data/kohdetunnisteet.json. TUNNISTEEN TARKISTUS (Tarkastaja 22.11.): tunniste
 *      hylätään (kohde kuin tunnisteeton), jos Wikidatan kohde on ihminen (P31 = Q5 tai syntymäaika P569), asutus tai
 *      muu paikka, jolla on väkiluku (P1082) tai yliopisto/korkeakoulu; hylätyistä lasketaan luku ja ne luetellaan
 *      raportissa (virhe on kohdetunnisteissa, KS korjaa). TYYPPITARKISTUS (KK 22.11.): lisäksi hylätään tunniste, jonka P31-luokan
 *      P279-ylä-ketju ei osu paikka-/rakennelma-/laitosjuuriin (SALLITUT_JUURET; esim. Q171799 dhow = alustyyppi). Kohde, jonka luku on yli 2 × kaupungin seuraavan,
 *      luetellaan raportissa epäiltynä.
 *   3. Yksi kohde per tunniste per kaupunki (kaksoiskohteet, esim. Tivoli ja Tivolin portti): ylempi järjestyksessä jää;
 *      tunnisteettomilla sama nimi normalisoituna. Kartan kaksoiskappaleet raportissa KS:lle.
 *   4. Tasapisteissä ja tunnisteettomilla kartan järjestys ratkaisee; luvuttomat ovat lukuun perustuvien jälkeen.
 *   5. Kaupungit, joilla on kierros (Resources/Kaupunkikierrokset.json), eivät kuulu tähän tiedostoon.
 *   6. Enintään 8 kohdetta kaupunkia kohti (NUI M1); kaupunki, jolla on alle 3, näyttää ne jotka on (KK 12.43).
 *   7. KK:N KÄSIN-OHITUS: data/nahtavyyksien-tarkeys-ohitus.json (kaupunki → nimilista) voittaa lasketun järjestyksen
 *      sellaisenaan; tyhjä oletuksena.
 *   8. Purettu kohde (Wikidata P576) ei saa olla listalla: lähteestä varmistettu purettu saa maakartat.js:ssä
 *      `tagi: 'kadonneet'` ja jää siksi pois; P576-huomautukset ilman varmistusta luetellaan raportissa.
 * Pyynnöt: peräkkäin, User-Agent, maxlag=5 (botti-suositus), 0,3 s tauko, 50 tunnistetta kerrallaan; vain luku.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { KAUPUNKIKARTAT } from '../../js/packs/maakartat.js';

const JUURI = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const VALIMUISTI = path.join(JUURI, 'data', 'nahtavyyksien-sivustolinkit.json');
const OHITUS = path.join(JUURI, 'data', 'nahtavyyksien-tarkeys-ohitus.json');
const TULOS = path.join(JUURI, 'data', 'nahtavyyksien-tarkeys.json');
const UA = 'Matkakirja-sisaltokirjuri/1.0 (https://matkakirja.app; nahtavyyksien tarkeysjarjestys)';
const KIERROS = ['pariisi', 'lontoo', 'amsterdam', 'wien', 'rooma'];
const POIS_TYYPIT = new Set(['henkilo', 'ilmio', 'esine']);
const YLIOPISTOT = new Set(['Q3918', 'Q875538', 'Q902104', 'Q38723']); // yliopisto, julkinen, yksityinen, korkeakoulu
// Sallitut tyyppijuuret (TYYPPITARKISTUS, KK 22.11. 15.xx): kohteen P31-luokan P279-ketjun (alaluokka-ylöspäin) täytyy osua
// johonkin näistä, muuten tunniste hylätään (esim. Q171799 'dhow' = alustyyppi, ei paikka). Lista on tarkoituksella laaja
// (paikka, rakennelma, alue, laitos, luonto), mutta ei sisällä alus-, esine-, ilmiö-, teos-, tapahtuma- tai henkilötyyppejä.
const SALLITUT_JUURET = new Set([
  'Q618123',   // maantieteellinen kohde
  'Q2221906',  // maantieteellinen sijainti
  'Q811979',   // rakennelma (architectural structure)
  'Q41176',    // rakennus
  'Q8205328',  // keinotekoinen fyysinen rakenne
  'Q839954',   // arkeologinen kohde
  'Q570116',   // matkailunähtävyys
  'Q2065736',  // kulttuuriperintökohde
  'Q4989906',  // muistomerkki
  'Q15642541', // ihmisen muokkaama alue
  'Q56061',    // hallinnollinen aluejaotus
  'Q33506',    // museo
  'Q24354',    // teatteri
  'Q22698',    // puisto
  'Q174782',   // aukio
  'Q2977',     // katedraali
  'Q16560',    // palatsi
  'Q16970',    // kirkkorakennus
  'Q32815',    // moskeija
  'Q5393308',  // buddhalainen temppeli
  'Q44539',    // temppeli
  'Q39614',    // hautausmaa
  'Q132510',   // tori (market)
  'Q37654',    // tori (market, toinen kohde)
  'Q7075',     // kirjasto (kansalliskirjasto jne. alaluokkina)
  'Q3918',     // korkeakoulu/yliopisto (oikean tunnisteen yliopisto on paikka; väärän tunnisteen hylkää vaara(): nimi ei ole yliopisto)
  'Q875538',   // julkinen yliopisto
  'Q902104',   // yksityinen yliopisto
  'Q38723',    // korkeakoulu
  'Q62079009', // yliopiston osakorkeakoulu (constituent college; Trinity College, University College)
  'Q3354859',  // collegiate university
  'Q2434238',  // perintökohde (heritage; kohteen nimi on rakennus: Saltan cabildo, Santarémin kirkko ja museo; KK 22.11. 16.27 a)
  'Q483110',   // stadion
]);
const MAX = 8;
const tauko = (ms) => new Promise((r) => setTimeout(r, ms));

const sijainnit = JSON.parse(fs.readFileSync(path.join(JUURI, 'data', 'kohdekartat-sijainnit.json'), 'utf8'));
const tunnisteet = JSON.parse(fs.readFileSync(path.join(JUURI, 'data', 'kohdetunnisteet.json'), 'utf8'));

function qidTaulu() {
  const m = new Map();
  for (const lista of Object.values(sijainnit)) for (const e of lista) if (e.qid) m.set(e.id, e.qid);
  for (const [id, t] of Object.entries(tunnisteet)) if (t.qid && !m.has(id)) m.set(id, t.qid);
  return m;
}

function ehdokkaat(kaup) {
  const kohteet = KAUPUNKIKARTAT[kaup].kohteet || [];
  return kohteet.map((k, i) => ({ k, i })).filter(({ k }) => !k.tarinapaikka && k.tagi !== 'kadonneet' && !POIS_TYYPIT.has(k.tyyppi));
}

function pura(e) {
  const sl = e.sitelinks || {};
  const n = Object.keys(sl).filter((k) => /wiki$/.test(k) && !/^(commons|wikidata|species|meta|mediawiki)wiki$/.test(k)).length;
  const c = e.claims || {};
  const p31 = (c.P31 || []).map((x) => x.mainsnak?.datavalue?.value?.id).filter(Boolean);
  const aika = (c.P576 || [])[0]?.mainsnak?.datavalue?.value?.time;
  const p576 = aika ? aika.replace(/^\+/, '').slice(0, 4) : ((c.P576 || []).length ? '?' : null);
  return { n, p31, p576, asuk: Boolean(c.P1082), synt: Boolean(c.P569) };
}

async function hae(qidit) {
  const out = {};
  for (let i = 0; i < qidit.length; i += 50) {
    const osa = qidit.slice(i, i + 50);
    const url = `https://www.wikidata.org/w/api.php?format=json&maxlag=5&action=wbgetentities&props=sitelinks|claims&ids=${osa.join('|')}`;
    let vastaus;
    for (let yritys = 0; yritys < 8; yritys++) {
      const r = await fetch(url, { headers: { 'User-Agent': UA } });
      const j = r.ok ? await r.json() : null;
      if (j && j.error && j.error.code === 'maxlag') { await tauko(5000); continue; } // palvelin ruuhkainen: odota
      if (j && j.entities) { vastaus = j; break; }
      await tauko(2000 * (yritys + 1));
    }
    if (!vastaus) throw new Error(`haku epäonnistui ${osa[0]}…`);
    for (const [q, e] of Object.entries(vastaus.entities)) out[q] = pura(e);
    await tauko(300);
  }
  return out;
}

/** Hakee luokkien P279-ylä-ketjut (BFS, enintään 12 tasoa); palauttaa {luokka: [esivanhemmat…]}. */
async function haeLuokat(luokat) {
  const vanhemmat = {}; // luokka → suorat P279-vanhemmat
  let jono = [...new Set(luokat)];
  for (let taso = 0; taso < 12 && jono.length; taso++) {
    const seuraava = new Set();
    for (let i = 0; i < jono.length; i += 50) {
      const osa = jono.slice(i, i + 50);
      const url = `https://www.wikidata.org/w/api.php?format=json&maxlag=5&action=wbgetentities&props=claims&ids=${osa.join('|')}`;
      let vastaus;
      for (let yritys = 0; yritys < 8; yritys++) {
        const r = await fetch(url, { headers: { 'User-Agent': UA } });
        const j = r.ok ? await r.json() : null;
        if (j && j.error && j.error.code === 'maxlag') { await tauko(5000); continue; }
        if (j && j.entities) { vastaus = j; break; }
        await tauko(2000 * (yritys + 1));
      }
      if (!vastaus) throw new Error(`luokkahaku epäonnistui ${osa[0]}…`);
      for (const [q, e] of Object.entries(vastaus.entities)) {
        vanhemmat[q] = ((e.claims || {}).P279 || []).map((x) => x.mainsnak?.datavalue?.value?.id).filter(Boolean);
        for (const v of vanhemmat[q]) if (!(v in vanhemmat)) seuraava.add(v);
      }
      await tauko(300);
    }
    jono = [...seuraava].filter((q) => !(q in vanhemmat));
  }
  const ulos = {};
  for (const q of Object.keys(vanhemmat)) {
    const nahty = new Set([q]); const pino = [q];
    while (pino.length) for (const v of vanhemmat[pino.pop()] || []) if (!nahty.has(v)) { nahty.add(v); pino.push(v); }
    ulos[q] = [...nahty];
  }
  return ulos;
}

/** Väärä tunniste: Wikidatan kohde on ihminen, asutus (väkiluku) tai yliopisto (paitsi kun kohde itse on yliopisto). */
function vaara(t, nimi) {
  if (!t) return null;
  if (LUOKAT && t.p31.length && !t.p31.some((c) => (LUOKAT[c] || [c]).some((a) => SALLITUT_JUURET.has(a)))) {
    return `väärä tyyppi (${t.p31.join(',')}: ei paikka eikä rakennelma)`;
  }
  if (t.p31.includes('Q5') || t.synt) return 'henkilö';
  if (t.asuk) return 'asutus tai alue (väkiluku)';
  if (t.p31.some((x) => YLIOPISTOT.has(x)) && !/yliopisto|korkeakoulu/i.test(nimi)) return 'yliopisto (kohde ei ole yliopisto nimeltään)';
  return null;
}

const qid = qidTaulu();
const kaupungit = Object.keys(KAUPUNKIKARTAT).filter((k) => !KIERROS.includes(k)).sort();

let LUOKAT = null; // luokka → P279-esivanhemmat (välimuistissa)
if (process.argv.includes('--hae') || process.argv.includes('--luokat')) {
  let tiedot0;
  if (process.argv.includes('--hae')) {
    const kaikki = new Set();
    for (const kaup of kaupungit) for (const { k } of ehdokkaat(kaup)) { const q = qid.get(`${kaup}:${k.nimi}`); if (q) kaikki.add(q); }
    tiedot0 = await hae([...kaikki]);
    console.log(`haettu ${Object.keys(tiedot0).length} tunnistetta`);
  } else tiedot0 = JSON.parse(fs.readFileSync(VALIMUISTI, 'utf8')).tiedot;
  const p31t = [...new Set(Object.values(tiedot0).flatMap((t) => t.p31))];
  const kaikkiLuokat = await haeLuokat(p31t);
  const luokat = Object.fromEntries(p31t.map((c) => [c, kaikkiLuokat[c]])); // vain kohteiden omat P31-luokat
  console.log(`haettu ${p31t.length} luokan yläketjut`);
  const rivi = (o) => '{\n' + Object.entries(o).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n') + '\n}';
  fs.writeFileSync(VALIMUISTI, JSON.stringify({ _selite: 'Wikidata-kohteen tiedot: n = Wikipedian kielipainosten (sitelinks) määrä, p31 = luokat, p576 = purettu/lakkautettu (vuosi), asuk = väkiluku (P1082), synt = syntymäaika (P569); luokat = P31-luokan P279-esivanhemmat (tyyppitarkistus); haettu tools/sisalto/tarkeys.mjs --hae | --luokat', pvm: '22.11.2026', tiedot: tiedot0, luokat: '@@L@@' }, null, 1).replace('"@@L@@"', rivi(luokat)) + '\n');
}

const valimuisti = JSON.parse(fs.readFileSync(VALIMUISTI, 'utf8'));
const tiedot = valimuisti.tiedot;
LUOKAT = valimuisti.luokat || null;
const ohitus = fs.existsSync(OHITUS) ? JSON.parse(fs.readFileSync(OHITUS, 'utf8')) : {};
const norm = (s) => String(s).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
const tulos = {
  _selite: 'NÄHTÄVYYKSIEN TÄRKEYSJÄRJESTYS (SK 22.11.2026; omistajan pyyntö 22.11. 01.28, KK 11.43 ja 12.43): kaupunki → enintään 8 kohdetta tärkeimmästä alkaen, '
    + 'nimi = kohdekartan kohteen nimi (maakartat.js, sama avain kuin <kaupunki>:<nimi> Kohdenostot/sijainnit.json:issa). Tärkeys = kohteen Wikidata-kohteen Wikipedian kielipainosten määrä '
    + '(tools/sisalto/tarkeys.mjs, välimuisti data/nahtavyyksien-sivustolinkit.json); väärät tunnisteet (ihminen, asutus, yliopisto) hylätään; yksi kohde per tunniste; tasapisteissä ja tunnisteettomilla kartan järjestys; '
    + 'tarinapaikat, kadonneet ja tyypit henkilö/ilmiö/esine pois. KK:n käsin-ohitus (data/nahtavyyksien-tarkeys-ohitus.json) voittaa lasketun. '
    + 'Kierroksen kaupungit (pariisi, lontoo, amsterdam, wien, rooma) eivät ole tässä: niiden järjestys on Resources/Kaupunkikierrokset.json.',
};
const rapo = ['| kaupunki | kohteita | lukuun perustuvia | top 8 (sivustolinkit) |', '|---|---|---|---|'];
const hylatyt = []; const epailtyt = []; const kaksoiset = []; const p576 = []; const ohitetut = [];
for (const kaup of kaupungit) {
  const kaikkiE = ehdokkaat(kaup).map(({ k, i }) => {
    const q = qid.get(`${kaup}:${k.nimi}`); const t = q ? tiedot[q] : undefined; const v = vaara(t, k.nimi);
    if (v) hylatyt.push(`${kaup}:${k.nimi} (${q} = ${v}, luku ${t.n})`);
    return { nimi: k.nimi, i, q, n: v || !t ? undefined : t.n, p576: !v && t ? t.p576 : null };
  });
  // yksi kohde per tunniste (ja per normalisoitu nimi tunnisteettomilla)
  const nahty = new Set(); const e = [];
  const jarj = [...kaikkiE].sort((a, b) => ((b.n ?? -1) - (a.n ?? -1)) || (a.i - b.i));
  for (const x of jarj) {
    const avain = x.n != null ? x.q : norm(x.nimi);
    if (nahty.has(avain)) { kaksoiset.push(`${kaup}: ${x.nimi} (sama kuin jo listalla, ${avain})`); continue; }
    nahty.add(avain); e.push(x);
  }
  if (e.length > 1 && e[0].n != null && e[1].n != null && e[0].n > 2 * e[1].n) epailtyt.push(`${kaup}: ${e[0].nimi} (${e[0].n}) yli 2 × seuraava ${e[1].nimi} (${e[1].n})`);
  const top = e.slice(0, MAX);
  for (const x of top) if (x.p576) p576.push(`${kaup}: ${x.nimi} (${x.q}, purettu/lakkautettu ${x.p576})`);
  if (!top.length) { rapo.push(`| ${kaup} | 0 | 0 | (ei kohteita kartalla: ei listaa) |`); continue; }
  const kartalla = new Set(KAUPUNKIKARTAT[kaup].kohteet.map((k) => k.nimi));
  if (ohitus[kaup] && ohitus[kaup].length) {
    const huono = ohitus[kaup].filter((n) => !kartalla.has(n));
    if (huono.length) throw new Error(`ohitus ${kaup}: ei kohdekartalla: ${huono.join(', ')}`);
    tulos[kaup] = ohitus[kaup].slice(0, MAX); ohitetut.push(kaup);
    rapo.push(`| ${kaup} | ${e.length} | – | KK:N OHITUS: ${tulos[kaup].join(', ')} |`);
    continue;
  }
  tulos[kaup] = top.map((x) => x.nimi);
  rapo.push(`| ${kaup} | ${e.length} | ${e.filter((x) => x.n != null).length} | ${top.map((x) => `${x.nimi} (${x.n ?? '–'})`).join(', ')} |`);
}
fs.writeFileSync(TULOS, JSON.stringify(tulos, null, 1) + '\n');
const ri = process.argv.indexOf('--raportti');
if (ri > 0) {
  const lista = (otsikko, a) => `\n\n## ${otsikko} (${a.length})\n${a.length ? a.map((x) => `- ${x}`).join('\n') : '(ei yhtään)'}`;
  fs.writeFileSync(process.argv[ri + 1], rapo.join('\n') + lista('Hylätyt tunnisteet (ihminen, asutus tai yliopisto; kohde kuin tunnisteeton; KS korjaa kohdetunnisteet)', hylatyt)
    + lista('Epäillyt ykköset (luku yli 2 × seuraava; tarkista silmin)', epailtyt) + lista('Kaksoiskohteet pois (sama tunniste tai nimi kahdesti kartalla; KS:lle)', kaksoiset)
    + lista('P576 (purettu/lakkautettu) listalla: ei varmistettu kadonneeksi', p576) + lista('KK:n käsin ohittamat kaupungit', ohitetut) + '\n');
}
console.log(`kirjoitettu ${TULOS} (${kaupungit.length} kaupunkia; hylätty ${hylatyt.length}, kaksoiskohteita ${kaksoiset.length}, P576 ${p576.length}, ohitettu ${ohitetut.length})`);
