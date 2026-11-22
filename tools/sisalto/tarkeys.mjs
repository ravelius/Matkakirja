#!/usr/bin/env node
/*
 * Nähtävyyksien tärkeysjärjestys kaupungeittain saapumisruudun kuville (SK 22.11.2026; omistajan pyyntö 22.11. 01.28,
 * KK 11.43; NUI:n KYSYMYS-NUI.md kohta 1 (b): "tärkeys dataan").
 *
 * Käyttö:  node tools/sisalto/tarkeys.mjs [--hae] [--raportti <polku.md>]
 *   --hae        hakee Wikidatan sivustolinkkien (kielipainosten) määrät välimuistiin (data ei muutu ilman tätä)
 *   --raportti   kirjoittaa kaupunkitaulukon (top 8 nimineen ja lukuineen) markdowniksi
 *
 * Menetelmä (kirjattu myös tulostiedoston _selite-kenttään):
 *   1. Ehdokkaat = kaupungin kohdekartan kohteet (js/packs/maakartat.js), poislukien tarinapaikat, kadonneet-tagi
 *      sekä tyypit henkilo, ilmio ja esine (nämä eivät ole nähtävyyksiä vaan teemapisteitä).
 *   2. Tärkeys = kohteen Wikidata-kohteen sivustolinkkien määrä (kuinka monella Wikipedian kielellä kohteella on artikkeli);
 *      tunniste data/kohdetunnisteet.json ja data/kohdekartat-sijainnit.json (qid). Sama mitta, jota
 *      tools/sisalto/kohdetunnisteet.mjs käyttää "selvästi tunnetumpi" -ratkaisuun.
 *   3. Tasapisteissä ja kohteilla, joilla ei ole tunnistetta (luku puuttuu), kartan oma järjestys ratkaisee;
 *      kohteet, joiden luku puuttuu, ovat lukuun perustuvien jälkeen.
 *   4. Kaupungit, joilla on kierros (Resources/Kaupunkikierrokset.json: pariisi, lontoo, amsterdam, wien, rooma), eivät
 *      kuulu tähän tiedostoon: niiden järjestys on kierroksen (KK 16.11.2026 10.52).
 *   5. Enintään 8 kohdetta kaupunkia kohti (NUI M1).
 * Pyynnöt: peräkkäin, User-Agent, 0,3 s tauko, 50 tunnistetta kerrallaan; vain luku.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { KAUPUNKIKARTAT } from '../../js/packs/maakartat.js';

const JUURI = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const VALIMUISTI = path.join(JUURI, 'data', 'nahtavyyksien-sivustolinkit.json');
const TULOS = path.join(JUURI, 'data', 'nahtavyyksien-tarkeys.json');
const UA = 'Matkakirja-sisaltokirjuri/1.0 (https://matkakirja.app; nahtavyyksien tarkeysjarjestys)';
const KIERROS = ['pariisi', 'lontoo', 'amsterdam', 'wien', 'rooma'];
const POIS_TYYPIT = new Set(['henkilo', 'ilmio', 'esine']);
const MAX = 8;
const tauko = (ms) => new Promise((r) => setTimeout(r, ms));

const sijainnit = JSON.parse(fs.readFileSync(path.join(JUURI, 'data', 'kohdekartat-sijainnit.json'), 'utf8'));
const tunnisteet = JSON.parse(fs.readFileSync(path.join(JUURI, 'data', 'kohdetunnisteet.json'), 'utf8'));

function qidTaulu() {
  const m = new Map();
  for (const [kaup, lista] of Object.entries(sijainnit)) for (const e of lista) if (e.qid) m.set(e.id, e.qid);
  for (const [id, t] of Object.entries(tunnisteet)) if (t.qid && !m.has(id)) m.set(id, t.qid);
  return m;
}

function ehdokkaat(kaup) {
  const kohteet = KAUPUNKIKARTAT[kaup].kohteet || [];
  return kohteet.map((k, i) => ({ k, i })).filter(({ k }) => !k.tarinapaikka && k.tagi !== 'kadonneet' && !POIS_TYYPIT.has(k.tyyppi));
}

async function hae(qidit) {
  const out = {};
  for (let i = 0; i < qidit.length; i += 50) {
    const osa = qidit.slice(i, i + 50);
    const url = `https://www.wikidata.org/w/api.php?format=json&action=wbgetentities&props=sitelinks|claims&ids=${osa.join('|')}`;
    let vastaus;
    for (let yritys = 0; yritys < 5; yritys++) {
      const r = await fetch(url, { headers: { 'User-Agent': UA } });
      if (r.ok) { vastaus = await r.json(); break; }
      await tauko(2000 * (yritys + 1));
    }
    if (!vastaus || !vastaus.entities) throw new Error(`haku epäonnistui ${osa[0]}…`);
    for (const [q, e] of Object.entries(vastaus.entities)) {
      const sl = e.sitelinks || {};
      const n = Object.keys(sl).filter((k) => /wiki$/.test(k) && !/^(commons|wikidata|species|meta|mediawiki)wiki$/.test(k)).length;
      // P576 = purettu/lakkautettu (epäluotettava suodatin: myös pystyssä olevilla), vain huomautus raporttiin.
      out[q] = (e.claims && e.claims.P576) ? { n, pois: 1 } : n;
    }
    await tauko(300);
  }
  return out;
}

const qid = qidTaulu();
const kaupungit = Object.keys(KAUPUNKIKARTAT).filter((k) => !KIERROS.includes(k)).sort();

if (process.argv.includes('--hae')) {
  const kaikki = new Set();
  for (const kaup of kaupungit) for (const { k } of ehdokkaat(kaup)) { const q = qid.get(`${kaup}:${k.nimi}`); if (q) kaikki.add(q); }
  const luvut = await hae([...kaikki]);
  fs.writeFileSync(VALIMUISTI, JSON.stringify({ _selite: 'Wikidata-kohteen Wikipedian kielipainosten (sitelinks) määrä; haettu tools/sisalto/tarkeys.mjs --hae', pvm: '22.11.2026', luvut }, null, 1) + '\n');
  console.log(`haettu ${Object.keys(luvut).length} tunnistetta`);
}

const luvutRaaka = JSON.parse(fs.readFileSync(VALIMUISTI, 'utf8')).luvut;
const luvut = {};
const poistetut = [];
for (const [q, v] of Object.entries(luvutRaaka)) { if (typeof v === 'object') { luvut[q] = v.n; luvut['_pois_' + q] = 1; } else luvut[q] = v; }
const tulos = {
  _selite: 'NÄHTÄVYYKSIEN TÄRKEYSJÄRJESTYS (SK 22.11.2026; omistajan pyyntö 22.11. 01.28, KK 11.43): kaupunki → enintään 8 kohdetta tärkeimmästä alkaen, '
    + 'nimi = kohdekartan kohteen nimi (maakartat.js, sama avain kuin <kaupunki>:<nimi> Kohdenostot/sijainnit.json:issa). Tärkeys = kohteen Wikidata-kohteen Wikipedian kielipainosten määrä '
    + '(tools/sisalto/tarkeys.mjs, välimuisti data/nahtavyyksien-sivustolinkit.json); tasapisteissä ja tunnisteettomilla kartan järjestys; tarinapaikat, kadonneet ja tyypit henkilö/ilmiö/esine pois. '
    + 'Kierroksen kaupungit (pariisi, lontoo, amsterdam, wien, rooma) eivät ole tässä: niiden järjestys on Resources/Kaupunkikierrokset.json.',
};
const rapo = ['| kaupunki | kohteita | lukuun perustuvia | top 8 (sivustolinkit) |', '|---|---|---|---|'];
for (const kaup of kaupungit) {
  const kaikkiE = ehdokkaat(kaup).map(({ k, i }) => { const q = qid.get(`${kaup}:${k.nimi}`); return { nimi: k.nimi, i, n: luvut[q] ?? undefined, pois: q && ('_pois_' + q) in luvut }; });
  for (const x of kaikkiE) if (x.pois) poistetut.push(`${kaup}:${x.nimi}`);
  const e = kaikkiE; // P576 ei suodata: se esiintyy myös yhä pystyssä olevilla (Hagia Sofia, Registan), vain raporttiin huomautuksena
  e.sort((a, b) => ((b.n ?? -1) - (a.n ?? -1)) || (a.i - b.i));
  const top = e.slice(0, MAX);
  if (!top.length) { rapo.push(`| ${kaup} | 0 | 0 | (ei kohteita kartalla: ei listaa) |`); continue; }
  tulos[kaup] = top.map((x) => x.nimi);
  rapo.push(`| ${kaup} | ${e.length} | ${e.filter((x) => x.n != null).length} | ${top.map((x) => `${x.nimi} (${x.n ?? '–'})`).join(', ')} |`);
}
fs.writeFileSync(TULOS, JSON.stringify(tulos, null, 1) + '\n');
const ri = process.argv.indexOf('--raportti');
if (ri > 0) fs.writeFileSync(process.argv[ri + 1], rapo.join('\n') + `\n\nHUOMIO (Wikidatassa P576 purettu/lakkautettu; ei suodata, tarkista silmin), ${poistetut.length} kohdetta:\n${poistetut.join(', ')}\n`);
console.log(`kirjoitettu ${TULOS} (${kaupungit.length} kaupunkia)`);
