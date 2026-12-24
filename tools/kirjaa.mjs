#!/usr/bin/env node
/*
 * KIRJAA — Raamatun ainoa ovi (omistaja 12.11.2026 klo 09.12: "raamatun ja fiksumman työtavan voi laittaa nyt
 * ykkösprioriteetiksi"; KK:n suunnitelma scratchpad/keskustelukanava/suunnitelmat/20261112-raamattu-uusiksi.md osat 2–5, 9).
 *
 *   node tools/kirjaa.mjs hae "<sanat>"                       aina ensin: kortit, perusta ja loki + aihe-ehdotus
 *   node tools/kirjaa.mjs aiheet                              aiheluettelo (koko/raja, luettu, tarkistettu)
 *   node tools/kirjaa.mjs lue <aihe>                          kortti + lukukerta lukulokiin
 *   node tools/kirjaa.mjs paatos <aihe> --klo HH.MM --kuka KK|PT "<omistajan sanat>" [--pvm P.K.VVVV] [--toimeenpano "…"]
 *        [--pysyva "<nimi>" --roolit kaikki|KK,PT,… [--vartija "<nimi>"] | --toisto S-nn] [--lahde <tallenne>]
 *        --toimeenpano: KK:n/PT:n toteutus omaan kenttäänsä, EI omistajan sanoihin. --pysyva: uusi ydin S-nn omistajan
 *        pysyviin sanoihin; --toisto S-nn: sama asia sanottu uudelleen (kerta ytimeen + toistolaskuri). --lahde: sanojen pitää
 *        löytyä tallenteesta sanatarkasti, muuten HYLÄTTY.
 *   node tools/kirjaa.mjs sanat [--rooli X] [--taysi] [--kaikki S-nn] [--toistot --viikko]   pysyvät sanat: oletus luettelo (≤ 1,5 k, P-261202-18),
 *        --taysi tai --kaikki S-nn sanatarkasti (KK: kaikki)
 *   node tools/kirjaa.mjs pysyva-liita <S-nn | --pysyva "<nimi>" --roolit …> --lahde <P-tunnus|tallenne> [--pvm --klo] "<sanat>"
 *        aiempi kerta ilman uutta P-riviä (siirto); sanat tarkistetaan lähteestä sanatarkasti, muuten HYLÄTTY
 *   node tools/kirjaa.mjs pysyva-pois S-nn --omistajan-sana P-…      ydin pois (vain omistajan sanalla)
 *   node tools/kirjaa.mjs pysyva-korvaa S-nn --omistajan-sana P-…    uusin sana voittaa: P-rivin sanat uusimmaksi, vanhat korvatuiksi
 *   node tools/kirjaa.mjs kortti <aihe|A|B|C|KIRJASTOT|KIRJASTOT-PELI|KIRJASTOT-DATA|KIRJASTOT-TEKNIIKKA|KIRJASTOT-RAKENNUKSET|KIRJASTOT-KAYTTOLIITTYMA|KIRJASTOT-SWIFT|KIRJASTOT-SWIFT-PELI|KIRJASTOT-SWIFT-TEKNIIKKA> <tiedosto> [--ei-commit] [--poisto P-…]   korvaa koko kortin (portti)
 *        KIRJASTOT = kartta, maa, valo ja kaupungin elämä; KIRJASTOT-RAKENNUKSET = rakennukset, mallit ja aineet (KK:N PÄÄTÖS 9.12.2026 klo 22.21: KIRJASTOT.md täynnä),
 *        KIRJASTOT-SWIFT, -SWIFT-PELI, -SWIFT-TEKNIIKKA = uuden pelin (Swift, Sources/) osat: perusta ja maailma, peli ja näkymät, piirto ja suorituskyky (KK:N PÄÄTÖS 19.12.2026 klo 20.50, P-261219-13);
 *        KIRJASTOT-PELI = peli ja sisältö (KK 23.11.2026 klo 19.32); KIRJASTOT-KAYTTOLIITTYMA = käyttöliittymä: tekstit, kyltit, laput ja kortit (KK:N PÄÄTÖS 19.12.2026 klo 02.53: PELI täynnä),
 *        KIRJASTOT-DATA = paisto- ja lähdeosat: raakasyötteet, lähdelukko, offline-työkalut (KK:N PÄÄTÖS 2.12.2026 klo 11.11),
 *        KIRJASTOT-TEKNIIKKA = suorituskyky, lataus, muisti ja elävä kaupunki (KK:N PÄÄTÖS 4.12.2026 klo 10.23: KIRJASTOT-peli.md täynnä). Kirjastorivien
 *        yhteismäärä ei pienene ilman --poisto <poistopäätöksen tunnus>; siirrä rivi ensin uuteen tiedostoon, sitten pois vanhasta.
 *   node tools/kirjaa.mjs pelissa <tiedosto> [--ei-commit]    PELISSA-NYT.md:n osiotiedostot docs/raamattu/pelissa/<osio>.md (hakemisto PELISSA-NYT.md, jako 7.12.2026 P-261207-70): tiedostossa "## <otsikko>" ja
 *        taulukkorivejä; sama Asia korvataan paikallaan, uusi lisätään otsikkonsa alle; mitään ei poisteta (POIS on tila)
 *   node tools/kirjaa.mjs pelissa --osa "<otsikko>"           yhden otsikon rivit (= osiotiedosto pelissa/<osio>.md)
 *   node tools/kirjaa.mjs uusi-aihe <tunnus> "<nimi>" --perustelu "…"          pyyntö KK:lle
 *   node tools/kirjaa.mjs hyvaksy-aihe <tunnus> "<nimi>" <vastuu>               vain KK
 *   node tools/kirjaa.mjs yhdista-aihe <pois> <kohde>                          vain KK: kohdekortti ensin, sitten aihe pois (KK 20.12. 13.10)
 *   Kirjaukset kulkevat työpuun /Users/Shared/Claude/wt/raamattu haarasta kirjaus PR:nä mainiin (PT yhdistää vihreänä).
 *   Sähköpostiosoitteen muotoinen teksti HYLÄTÄÄN kaikissa kirjaavissa komennoissa: tilin lyhyt nimi tilalle (P-261224-25).
 *   node tools/kirjaa.mjs alusta                             kerran: rakenteen rekisteröinti (vain ilman rekisteriä)
 *   node tools/kirjaa.mjs tila [--json]                       mittarit (myös kuntotarkastus, luku 13)
 *
 * Kodit: docs/raamattu/{A-peli.md, B-linjaukset.md, C-talo.md, KIRJASTOT.md, KIRJASTOT-peli.md, KIRJASTOT-data.md, KIRJASTOT-tekniikka.md, KIRJASTOT-rakennukset.md, KIRJASTOT-kayttoliittyma.md, KIRJASTOT-swift{,-peli,-tekniikka}.md, aiheet/<tunnus>.md, AIHEET.md (generoitu),
 * aiheet.json (luettelo), paatokset/<VVVV-KK>/<PP>.md (loki päivätiedostoina, KK 7.12.2026 klo 23.10), pysyvat.json (omistajan pysyvät sanat, vain lisätään), .kirjattu.json
 * (oven tarkiste)}. Lukuloki ei ole gitissä. PYSYVÄT SANAT (KK 17.11.2026, suunnitelma 20261117-muisti-ilman-uudelleenkertomista.md
 * luvut 4 ja 9 pala 1): ydin S-nn = nimi (hakusana, ei sääntö), roolit, vartija, tila (voimassa | pois: P-…) ja kerrat (pvm, klo,
 * lähde, sanat sanatarkasti + tarkiste). Kukaan ei lyhennä eikä muotoile; muokattu sana hylätään sekä kirjoittaessa että tulosteessa.
 * Juuri: --juuri <kansio> tai KIRJAA_JUURI, muuten git-juuri. Lukuloki: KIRJAA_LUKULOKI.
 */
import { createHash } from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { ohjeTiedostot } from './kirjaa-ohjeet.mjs';

const argv = process.argv.slice(2);
const lippu = (n) => { const i = argv.indexOf(n); if (i < 0) return null; const v = argv[i + 1]; argv.splice(i, 2); return v; };
const kytkin = (n) => { const i = argv.indexOf(n); if (i < 0) return false; argv.splice(i, 1); return true; };
// KIRJAUSPUU (KK 09.38: miten Kirjaus-commit kulkee mainiin): oletuksena kaikki kirjaukset tehdään omaan työpuuhun
// /Users/Shared/Claude/wt/raamattu (haara kirjaus), joka seuraa origin/mainia. Kirjoittava komento: fetch, ja jos haaralla ei
// ole avointa PR:ää, puu nollataan origin/mainiin; commit pushataan haaraan kirjaus ja PR avataan (PT yhdistää vihreänä).
// Lukevat komennot lukevat samaa puuta, joten avoimen PR:n kirjaukset näkyvät heti. --juuri/KIRJAA_JUURI = koe, ei pushia.
const PUU = process.env.KIRJAA_PUU || '/Users/Shared/Claude/wt/raamattu';
const KOTI = '/Users/Shared/Claude/Matkakirja-fable';
const JUURI = lippu('--juuri') || process.env.KIRJAA_JUURI || PUU;
const KIRJAUSPUU = JUURI === PUU;
const R = join(JUURI, 'docs/raamattu');
const LUKULOKI = process.env.KIRJAA_LUKULOKI || '/Users/Shared/Claude/Matkakirja-fable/scratchpad/raamattu/lukuloki.tsv';
const MUISTI = process.env.KIRJAA_MUISTI ||
  '/Users/koodaus/.claude/projects/-Users-Shared-Claude-Matkakirja-fable/memory/MEMORY.md';
// KIRJASTOT-raja 9216 per tiedosto; paisto- ja lähdeosat KIRJASTOT-data.md:ssä (KK:N PÄÄTÖS 2.12. 11.11).
const PERUSTA = { A: ['A-peli.md', 2048], B: ['B-linjaukset.md', 4096], C: ['C-talo.md', 4096], KIRJASTOT: ['KIRJASTOT.md', 9216],
  'KIRJASTOT-PELI': ['KIRJASTOT-peli.md', 9216], 'KIRJASTOT-DATA': ['KIRJASTOT-data.md', 9216],
  'KIRJASTOT-TEKNIIKKA': ['KIRJASTOT-tekniikka.md', 9216], 'KIRJASTOT-RAKENNUKSET': ['KIRJASTOT-rakennukset.md', 9216],   // KK:N PÄÄTÖS 9.12. 22.21
  'KIRJASTOT-KAYTTOLIITTYMA': ['KIRJASTOT-kayttoliittyma.md', 9216],   // KK:N PÄÄTÖS 19.12. 02.53 (PELI täynnä)
  'KIRJASTOT-SWIFT': ['KIRJASTOT-swift.md', 9216], 'KIRJASTOT-SWIFT-PELI': ['KIRJASTOT-swift-peli.md', 9216],
  'KIRJASTOT-SWIFT-TEKNIIKKA': ['KIRJASTOT-swift-tekniikka.md', 9216],   // uusi peli, KK:N PÄÄTÖS 19.12. 20.50 (P-261219-13)
  'PELISSA-NYT': ['PELISSA-NYT.md', 256 * 1024] };   // PT 7.12.: 128 kt täyttyi (130,8 kt), luetaan osittain (--osa)
// PELISSÄ NYT: hakemisto PELISSA-NYT.md + yksi tiedosto per "## "-otsikko kansiossa docs/raamattu/pelissa/ (KK 7.12.2026 klo 22.46, P-261207-70).
const OSIO_RAJA = 64 * 1024;
const osioNimi = (o) => o.toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/å/g, 'a').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const osioPolku = (o) => join(R, 'pelissa', `${osioNimi(o)}.md`);
// PELISSÄ NYT (omistaja 29.11.2026 klo 16.41, S-32, P-261129-24): mitä pelaaja näkee ja miten se on tehty; muoto KK 16.42.
const PELI_OTSIKOT = ['Valo ja varjot', 'Taivas, utu ja kuva', 'Maa ja kadun pinta', 'Talot ja julkisivut', 'Nähtävyydet', 'Sillat, rannat ja vesi',
  'Kalusteet, kilvet ja liikkeet', 'Ihmiset', 'Autot ja liikenne', 'Puut ja kasvit', 'Kävely ja kamera', 'Lento ja saapuminen',
  'Kartta', 'Pelit', 'Käyttöliittymä', 'Äänet'];
const PELI_SARAKKEET = '| Asia | Tila | Miten tehty | Kytkin ja oletus | Versio | Tekijä | Kirjasto |', PELI_RIVI = 300;
const PELI_TILA = /^(PÄÄLLÄ|KYTKIN|TYÖN ALLA|TEKEMÄTTÄ|POIS|TARKISTAMATTA)(?![A-ZÄÖÅa-zäöå])/;
const PELI_ALKU = '# PELISSÄ NYT · mitä pelaaja näkee ja millä tavalla se on tehty (yksi rivi per asia, uusi tila korvaa vanhan; ovi: node tools/kirjaa.mjs pelissa <tiedosto>) [P-261129-24]\n';
const asiaAvain = (s) => s.toLowerCase().replace(/\s+/g, ' ').trim();
/** Markdown → {viat, osat: Map(otsikko → [{avain, rivi}])}; taulukon otsikko- ja viivariviä ei tarvita. */
function jasennaPelissa(teksti) {
  const viat = [], osat = new Map(), nahty = new Map();
  let o = null;
  teksti.split('\n').forEach((raaka, i) => {
    const l = raaka.trim(), n = i + 1;
    if (l.startsWith('## ')) {
      o = l.slice(3).trim();
      if (!PELI_OTSIKOT.includes(o)) { viat.push(`OTSIKKO rivi ${n}: "${o}" ei ole luettelossa (${PELI_OTSIKOT.join(' · ')})`); }
      return;
    }
    if (!l.startsWith('|') || l === PELI_SARAKKEET || /^\|[\s:|-]+\|$/.test(l)) return;
    const s = l.replace(/^\||\|$/g, '').replace(/\\\|/g, '\u0001').split(/(?<=\s)\|(?=\s)/).map((x) => x.replace(/\u0001/g, '|').trim()), vika = (v) => viat.push(`${v} rivi ${n}: ${l.slice(0, 70)}`);
    if (s.length !== 7) return vika(`SARAKKEITA ${s.length}, pitää olla 7`);
    const rivi = `| ${s.map((x) => x.replace(/\|/g, '\\|')).join(' | ')} |`; // solun oma | (esim. 0|1) talteen muodossa \|
    if (!o) vika('OTSIKKO PUUTTUU (## ennen riviä)');
    if (s.some((x) => !x)) vika('TYHJÄ SARAKE (käytä –)');
    if (!PELI_TILA.test(s[1])) vika(`TILA "${s[1].slice(0, 20)}" ei ole PÄÄLLÄ | KYTKIN | TYÖN ALLA | TEKEMÄTTÄ | POIS | TARKISTAMATTA`);
    if ([...s.join(' | ')].length + 4 > PELI_RIVI) vika(`PITUUS ${[...s.join(' | ')].length + 4} > ${PELI_RIVI} merkkiä`);
    const a = asiaAvain(s[0]);
    if (nahty.has(a)) vika(`KAHDESTI (myös rivi ${nahty.get(a)})`);
    nahty.set(a, n);
    if (!osat.has(o)) osat.set(o, []);
    osat.get(o).push({ avain: a, rivi });
  });
  return { viat, osat };
}
const osioTeksti = (o, rivit) => `## ${o}\n\n${PELI_SARAKKEET}\n|---|---|---|---|---|---|---|\n${rivit.map((x) => x.rivi).join('\n')}\n`;
const hakemisto = (osat) => PELI_ALKU + '\nOsiot (yksi tiedosto per otsikko; lue: node tools/kirjaa.mjs pelissa --osa "<otsikko>"):\n\n' +
  PELI_OTSIKOT.filter((o) => osat.get(o)?.length).map((o) => `- [${o}](pelissa/${osioNimi(o)}.md) · ${osat.get(o).length} riviä`).join('\n') + '\n';
/** Kaikki osiotiedostot yhdeksi tekstiksi jäsennettäväksi (jokainen alkaa "## "-otsikolla). */
const lueOsiot = () => PELI_OTSIKOT.map((o) => lue(osioPolku(o))).filter(Boolean).join('\n');
const KORTTI_RAJA = 3072, AIHEITA_RAJA = 72, KOKO_RAJA = 180 * 1024, SAMA = 0.8, PAIVAA = 30; // AIHEITA_RAJA 60 → 64: KK:N PÄÄTÖS 7.12.2026 klo 10.02; 64 → 72: KK:N PÄÄTÖS 9.12.2026 klo 21.21 (neljän täyden kortin jako, 7 uutta aihetta)
const POHJA = ['TAVOITE:', 'SÄÄNNÖT:', 'EI VIKA:', 'TEKOTAPA:'];
const TUNNUS = /\[(P-\d{6}-[a-zäö0-9]+|R-\d+\.\d+)\]/g;  // P-VVKKPP-<sana> = paikanpitäjä, kunnes kirjaa paatos antaa numeron

const lue = (p) => (existsSync(p) ? readFileSync(p, 'utf8') : '');
const sha = (s) => createHash('sha256').update(s).digest('hex').slice(0, 16);
const git = (...a) => execFileSync('git', ['-C', JUURI, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
const nyt = new Date();
const pvm = (d) => `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}`;
const kuolema = (viesti) => { console.error(viesti); process.exit(2); };
// Työkalut ajetaan mainin versiosta (KK:N PÄÄTÖS 22.11. 23.50): kotikansio kelataan origin/mainiin (enintään 5 min välein,
// ei koskaan kaada kirjaa-komentoa; este → PT:n ketjulokiin "PT-nippu MAIN-FF virhe").
const KELAUS = join(KOTI, 'tools/main-ajan-tasalle.sh');
if (existsSync(KELAUS)) try { execFileSync('zsh', [KELAUS, '--hiljaa', '--vali', '5'], { stdio: ['ignore', 'ignore', 'inherit'], timeout: 20000 }); } catch {}

function luettelo() {
  const j = JSON.parse(lue(join(R, 'aiheet.json')) || '{"aiheet":[]}');
  return j;
}
const aiheet = () => luettelo().aiheet.map(([tunnus, nimi, vastuu]) => ({ tunnus, nimi, vastuu }));
const korttiPolku = (a) => (PERUSTA[a] ? join(R, PERUSTA[a][0]) : join(R, 'aiheet', `${a}.md`));
const korttiRaja = (a) => (PERUSTA[a] ? PERUSTA[a][1] : KORTTI_RAJA);

function rekisteri() { return JSON.parse(lue(join(R, '.kirjattu.json')) || '{}'); }
function kirjaaRekisteriin(polut) {
  const r = rekisteri();
  for (const p of polut) if (existsSync(p)) r[relative(R, p)] = { sha: sha(readFileSync(p, 'utf8')), aika: nyt.toISOString() };
  writeFileSync(join(R, '.kirjattu.json'), JSON.stringify(r, null, 1) + '\n');
}
function valvotut() {
  const out = [];
  for (const [, [n]] of Object.entries(PERUSTA)) if (existsSync(join(R, n))) out.push(join(R, n));
  for (const o of PELI_OTSIKOT) if (existsSync(osioPolku(o))) out.push(osioPolku(o));
  const ak = join(R, 'aiheet');
  if (existsSync(ak)) for (const f of readdirSync(ak)) if (f.endsWith('.md')) out.push(join(ak, f));
  out.push(...paatosTiedostot());
  for (const f of ['aiheet.json', 'aihepyynnot.md', 'pysyvat.json']) if (existsSync(join(R, f))) out.push(join(R, f));
  return out;
}

// --- samankaltaisuus (Ratcliff–Obershelp, sama kuin Pythonin difflib.ratio) ---
function lcs(a, b) {
  let best = 0, ai = 0, bi = 0; const prev = new Array(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i++) {
    let diag = 0;
    for (let j = 1; j <= b.length; j++) {
      const tmp = prev[j];
      prev[j] = a[i - 1] === b[j - 1] ? diag + 1 : 0;
      if (prev[j] > best) { best = prev[j]; ai = i - best; bi = j - best; }
      diag = tmp;
    }
  }
  return [best, ai, bi];
}
function osumat(a, b) {
  if (!a.length || !b.length) return 0;
  const [n, i, j] = lcs(a, b);
  if (!n) return 0;
  return n + osumat(a.slice(0, i), b.slice(0, j)) + osumat(a.slice(i + n), b.slice(j + n));
}
function suhde(a, b) {
  const sa = new Set(a.split(/\s+/)), sb = new Set(b.split(/\s+/));
  const yht = [...sa].filter((w) => sb.has(w)).length;
  if (yht / Math.max(sa.size, sb.size) < 0.4) return 0;  // esisuodatin: nopea, ei vaikuta ≥ 0,8 -tuloksiin käytännössä
  return (2 * osumat(a, b)) / (a.length + b.length);
}
function virkkeet(teksti) {
  return teksti.split('\n').filter((r) => !r.startsWith('#')).join('\n')
    .replace(TUNNUS, '').replace(/^\s*(\d+\.|-)\s+/gm, '').replace(/^(TAVOITE|SÄÄNNÖT|EI VIKA|TEKOTAPA):/gm, '')
    .split(/(?<=[.!?])\s+|\n/).map((s) => s.trim().toLowerCase()).filter((s) => s.length >= 30);
}
function korttienVirkkeet(ohita) {
  const out = [];
  for (const a of aiheet()) {
    if (a.tunnus === ohita) continue;
    for (const v of virkkeet(lue(korttiPolku(a.tunnus)))) out.push([a.tunnus, v]);
  }
  return out;
}

// --- portti ---
// Kuollut docs/-viite kaatoi mainin testit yli vuorokaudeksi (tests/dokumentit.test.mjs; PT 17.12.2026, S-17): sama ehto jo ovella.
const kuolleetViitteet = (teksti) => [...new Set([...teksti.matchAll(/docs\/[\w./-]+\.md/g)].map((m) => m[0]))]
  .filter((q) => !existsSync(join(JUURI, q)))
  .map((q) => `VIITE: ${q} ei ole tässä repossa (swift-repon ohje: kirjoita "swift-repon <TIEDOSTO>.md" ilman docs/-polkua)`);

function tarkistaKortti(aihe, teksti) {
  const viat = kuolleetViitteet(teksti);
  const tavut = Buffer.byteLength(teksti);
  if (tavut > korttiRaja(aihe)) viat.push(`KOKO ${(tavut / 1024).toFixed(1)} kt > raja ${korttiRaja(aihe) / 1024} kt`);
  if (aihe === 'PELISSA-NYT') { viat.push('OVI: käytä komentoa kirjaa pelissa <tiedosto> (rivit korvataan, mitään ei katoa)'); return viat; }
  if (PERUSTA[aihe]) return viat;
  const rivit = teksti.split('\n');
  const m = rivit[0].match(/^# (\S+) · vastuu (\S+) · tarkistettu (\d{1,2}\.\d{1,2}\.\d{4})\s*$/);
  if (!m) viat.push('POHJA: ensimmäinen rivi ei ole "# <aihe> · vastuu <rooli> · tarkistettu <p.k.vvvv>"');
  else if (m[1] !== aihe) viat.push(`POHJA: otsikon aihe ${m[1]} ≠ ${aihe}`);
  let edel = -1;
  for (const o of POHJA) {
    const i = rivit.findIndex((r) => r.startsWith(o));
    if (i < 0) viat.push(`POHJA: osa ${o} puuttuu`);
    else if (i < edel) viat.push(`POHJA: osa ${o} väärässä järjestyksessä`);
    else edel = i;
  }
  const runko = rivit.slice(1).join('\n').replace(TUNNUS, '');
  const klo = runko.match(/\bklo\b|\b(?:[01]?\d|2[0-3])[.:][0-5]\d\b(?![.:]?\d)/i);
  if (klo) viat.push(`KELLONAIKA: "${klo[0]}" (päätökset kellonaikoineen kuuluvat lokiin: kirjaa paatos)`);
  const sit = runko.match(/["“”„«»][^"“”„«»\n]*\s[^"“”„«»\n]*["“”„«»]/);
  if (sit) viat.push(`SITAATTI: ${sit[0].slice(0, 60)} (sanatarkat sanat lokiin, korttiin sääntö omin sanoin)`);
  const s = rivit.findIndex((r) => r.startsWith('SÄÄNNÖT:')), e = rivit.findIndex((r) => r.startsWith('EI VIKA:'));
  if (s >= 0 && e > s) {
    const saannot = rivit.slice(s + 1, e).filter((r) => /^\s*\d+\.\s/.test(r));
    if (!saannot.length) viat.push('SÄÄNNÖT: ei yhtään numeroitua sääntöä');
    for (const r of saannot) if (!r.match(TUNNUS)) viat.push(`TUNNUS PUUTTUU: "${r.trim().slice(0, 70)}" (lisää [P-…] tai siirrossa [R-<kohta>])`);
  }
  const muut = korttienVirkkeet(aihe);
  for (const v of virkkeet(teksti)) {
    for (const [toinen, w] of muut) {
      const r = suhde(v, w);
      if (r >= SAMA) { viat.push(`PÄÄLLEKKÄIN kortin ${toinen} kanssa (${r.toFixed(2)}): "${v.slice(0, 60)}" → yhdistä tai osoita`); break; }
    }
  }
  return viat;
}

function generoiAiheet() {
  const rivit = ['# AIHEET (generoitu: node tools/kirjaa.mjs; älä muokkaa käsin)', '',
    `Aiheita ${aiheet().length} / ${AIHEITA_RAJA}. Kortti ≤ ${KORTTI_RAJA / 1024} kt. Ovi: node tools/kirjaa.mjs hae "<sanat>".`, '',
    '| Tunnus | Nimi | Vastuu | Koko | Tarkistettu |', '|---|---|---|---|---|'];
  for (const a of aiheet()) {
    const t = lue(korttiPolku(a.tunnus));
    const tark = (t.split('\n')[0].match(/tarkistettu (\S+)/) || [])[1] || '–';
    rivit.push(`| ${a.tunnus} | ${a.nimi} | ${a.vastuu} | ${t ? (Buffer.byteLength(t) / 1024).toFixed(1) + ' kt' : '–'} | ${tark} |`);
  }
  writeFileSync(join(R, 'AIHEET.md'), rivit.join('\n') + '\n');
}

function luoPuu() {
  if (!KIRJAUSPUU || existsSync(join(PUU, '.git'))) return;
  execFileSync('git', ['-C', KOTI, 'fetch', '-q', 'origin', 'main'], { stdio: 'ignore' });
  execFileSync('git', ['-C', KOTI, 'worktree', 'add', '-q', '-B', 'kirjaus', PUU, 'origin/main'], { stdio: 'ignore' });
}
// Yksi kirjoittava komento kerrallaan (24.12.2026: toinen prosessi nollasi haaran ennen kuin ensimmäinen oli avannut PR:n, ja
// kirjaus katosi). Komento käynnistää itsensä uudelleen ytimen lukon alla: lukko vapautuu aina prosessin päättyessä, myös kaatuessa.
function lukonAlle() {
  if (process.env.KIRJAA_LUKOSSA === PUU) return;
  const lukko = `${PUU}.lukko`, odotus = process.env.KIRJAA_LUKKO_S || '180';
  const [ohjelma, alku] = process.platform === 'darwin'
    ? ['/usr/bin/lockf', ['-k', '-t', odotus, lukko]]
    : ['flock', ['-o', '-E', '75', '-w', odotus, lukko]];
  const r = spawnSync(ohjelma, [...alku, process.execPath, ...process.argv.slice(1)],
    { stdio: 'inherit', env: { ...process.env, KIRJAA_LUKOSSA: PUU } });
  if (r.error) kuolema(`HYLÄTTY: kirjauslukkoa ei saatu (${r.error.message}); mitään ei kirjattu`);
  if (r.status === 75) kuolema(`HYLÄTTY: toinen kirjaus kesti yli ${odotus} s (${lukko}); mitään ei kirjattu, aja uudelleen`);
  process.exit(r.status ?? 1);
}
function valmistelePuu() {
  if (!KIRJAUSPUU) return;
  lukonAlle();
  luoPuu();
  git('fetch', '-q', 'origin', 'main');
  if (git('status', '--porcelain').trim()) kuolema(`HYLÄTTY: kirjauspuussa ${PUU} on commitoimattomia muutoksia (ohi oven?); PT selvittää`);
  let pr;
  try { pr = avoinPr(); } catch (e) { kuolema(`HYLÄTTY: GitHub ei kertonut, onko kirjaus-PR auki (${ghVirhe(e)}); mitään ei kirjattu, aja uudelleen`); }
  if (pr) return;
  if (git('rev-list', '--count', 'origin/main..HEAD').trim() === '0') { git('reset', '-q', '--hard', 'origin/main'); return; } // kaikki on mainissa
  // PR puuttuu, mutta haarassa on kirjauksia, joita mainissa ei ole: ne säilyvät, ja commit() avaa niille PR:n.
  try { git('rebase', '-q', 'origin/main'); } catch {
    try { git('rebase', '--abort'); } catch { /* ei kesken */ }
    kuolema(`HYLÄTTY: kirjauspuussa ${PUU} on kirjauksia, jotka eivät ole mainissa eivätkä yhdisty siihen; PT selvittää, mitään ei poistettu`);
  }
  console.error('HUOM: haarassa kirjaus oli kirjauksia ilman PR:ää; ne säilyivät ja menevät samaan PR:ään.');
}
const ghVirhe = (e) => String(e.stderr || e.message).trim().split('\n')[0].slice(0, 160);
// Virhe heitetään: "gh ei vastannut" ei saa näyttää samalta kuin "PR:ää ei ole".
function avoinPr() {
  return execFileSync('gh', ['pr', 'list', '--head', 'kirjaus', '--state', 'open', '--json', 'url', '-q', '.[0].url'],
    { cwd: JUURI, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}
function commit(viesti, polut) {
  git('add', '--', ...polut.map((p) => relative(JUURI, p)));
  git('commit', '-q', '-m', viesti);
  const h = git('log', '-1', '--format=%h').trim();
  if (!KIRJAUSPUU) return h;
  git('push', '-q', '--force-with-lease', 'origin', 'HEAD:refs/heads/kirjaus'); // täysi viite: toimii myös, kun etähaara on poistettu yhdistämisen jälkeen (KK 22.2x)
  let pr;
  try {
    pr = avoinPr() || execFileSync('gh', ['pr', 'create', '--head', 'kirjaus', '--base', 'main', '--title', 'Kirjaus: Raamattu (kirjaa.mjs)',
      '--body', 'Raamatun kirjaukset komennolla tools/kirjaa.mjs. PT yhdistää, kun checks ovat vihreät.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)'],
    { cwd: JUURI, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  } catch (e) { kuolema(`KIRJATTU ${h} ja työnnetty haaraan kirjaus, mutta PR jäi avaamatta (${ghVirhe(e)}); seuraava kirjaus avaa sen, älä kirjaa samaa uudelleen`); }
  return `${h} → ${pr}`;
}

function lukuloki() {
  const out = {};
  for (const r of lue(LUKULOKI).split('\n')) {
    const [aika, aihe] = r.split('\t');
    if (aihe && (!out[aihe] || aika > out[aihe])) out[aihe] = aika;
  }
  return out;
}

// Päätösloki on päivätiedostoina paatokset/<VVVV-KK>/<PP>.md (muut.md = rivit, joiden päivää ei voi päätellä); luku rekursiivinen.
function paatosTiedostot() {
  const k = join(R, 'paatokset'), out = [];
  if (!existsSync(k)) return out;
  const kay = (d) => {
    for (const e of readdirSync(d, { withFileTypes: true }).sort((x, y) => (x.name < y.name ? -1 : 1))) {
      if (e.isDirectory()) kay(join(d, e.name));
      else if (e.name.endsWith('.md')) out.push(join(d, e.name));
    }
  };
  kay(k);
  return out;
}
function paatokset() {
  const out = [];
  for (const f of paatosTiedostot()) {
    for (const r of readFileSync(f, 'utf8').split('\n')) {
      const m = r.match(/^- \[(P-\d{6}-\d+)\] .*?· (\S+) ·/);
      if (m) out.push({ tunnus: m[1], aihe: m[2], rivi: r });
    }
  }
  return out;
}

// --- omistajan pysyvät sanat (pala 1) ---
// Omistajan sanat ja toimeenpano erotetaan: uusi rivi '… kirjasi KK: "<sanat>" · toimeenpano: "<…>"'; vanhoissa riveissä raja on
// ensimmäinen " [" (KK:n hakasulje) tai " → SÄÄNTÖ". Sanatarkkuus = sama merkkijono lähteessä (vain välilyönnit yhtenäistetään).
const PYSYVAT = join(R, 'pysyvat.json');
const norm = (t) => t.replace(/\s+/g, ' ').trim();
const pysyvat = () => JSON.parse(lue(PYSYVAT) || '{"ytimet":[]}');
const tallennaPysyvat = (j) => writeFileSync(PYSYVAT, JSON.stringify(j, null, 1) + '\n');
const ydin = (j, s) => j.ytimet.find((y) => y.tunnus === s) || kuolema(`HYLÄTTY: ydintä ${s} ei ole (kirjaa sanat)`);
const omistajanOsa = (rivi) => {
  let t = rivi.replace(/^.*?kirjasi \S+?(?: · PYSYVÄ S-\d+)?: /, '');
  const i = t.indexOf(' · toimeenpano: ');
  if (i >= 0) return t.slice(0, i);
  for (const raja of [' [', ' → SÄÄNTÖ']) { const j = t.indexOf(raja); if (j >= 0) t = t.slice(0, j); }
  return t;
};
const paatosRivi = (tunnus) => paatokset().find((x) => x.tunnus === tunnus);
function tarkistaSanat(sanat, lahde) {  // palauttaa vian tekstin tai null
  if (!sanat || !norm(sanat)) return 'sanat puuttuvat';
  if (/\[(KK|PT)\b|→ SÄÄNTÖ|toimeenpano/i.test(sanat)) return 'omistajan sanoissa on toimeenpanoa (käytä --toimeenpano)';
  if (!lahde) return null;  // uusi kerta ilman tallennetta: rivi itse on lähde
  if (/^P-\d{6}-\d+$/.test(lahde)) {
    const r = paatosRivi(lahde);
    if (!r) return `lähdettä ${lahde} ei ole päätöslokissa`;
    if (!norm(omistajanOsa(r.rivi)).includes(norm(sanat))) return `sanat eivät ole sanatarkasti rivin ${lahde} omistajan osassa`;
    return null;
  }
  const p = lahde.startsWith('/') ? lahde : join(JUURI, lahde);
  if (!existsSync(p)) return `lähdetiedostoa ${lahde} ei ole`;
  if (!norm(readFileSync(p, 'utf8')).includes(norm(sanat))) return `sanat eivät ole sanatarkasti tiedostossa ${lahde}`;
  return null;
}
const vaadiSanat = (sanat, lahde) => { const v = tarkistaSanat(sanat, lahde); if (v) kuolema(`HYLÄTTY (ei sanatarkka): ${v}`); };
// Tulostusvaiheen tarkistus: tarkiste (muokkaus ohi oven) ja P-lähde aina; tallenne vain jos tiedosto on tällä koneella.
function kertaVika(k) {
  if (k.sha !== sha(k.sanat)) return 'MUOKATTU ohi oven (tarkiste ei täsmää)';
  if (/^P-/.test(k.lahde) || existsSync(k.lahde.startsWith('/') ? k.lahde : join(JUURI, k.lahde))) return tarkistaSanat(k.sanat, k.lahde);
  return null;
}
const aikaLuku = (k) => { const [p, kk, v] = k.pvm.split('.'); return +`${v}${kk.padStart(2, '0')}${p.padStart(2, '0')}${k.klo.replace('x', '0').replace('.', '').padStart(4, '0')}`; };
const lahdeNimi = (l) => (/^P-/.test(l) ? l : `tallenne ${l.split('/').pop()}`);
function uusiKerta(y, { pvm: p, klo, lahde, sanat, toisto = false }) {
  if (y.kerrat.some((k) => k.lahde === lahde && norm(k.sanat) === norm(sanat))) kuolema(`HYLÄTTY: sama kerta on jo ytimessä ${y.tunnus}`);
  y.kerrat.push({ pvm: p, klo, lahde, sanat, sha: sha(sanat), toisto, korvattu: null, kirjattu: nyt.toISOString() });
}
function uusiYdin(j, nimi, roolit, vartija) {
  if (!nimi || nimi.split(/\s+/).length > 6) kuolema('--pysyva "<nimi>": 1–6 sanaa (hakusana, ei sääntö)');
  if (!roolit) kuolema('--roolit kaikki|KK,PT,… puuttuu');
  const n = j.ytimet.reduce((m, y) => Math.max(m, +y.tunnus.slice(2)), 0) + 1;
  const y = { tunnus: `S-${String(n).padStart(2, '0')}`, nimi, roolit: roolit.split(',').map((r) => r.trim()).filter(Boolean),
    vartija: vartija || 'ei vartijaa', tila: 'voimassa', kerrat: [], muutokset: [] };
  j.ytimet.push(y);
  return y;
}
const vaadiOmistajanSana = (p) => {
  if (!p || !/^P-\d{6}-\d+$/.test(p)) kuolema('--omistajan-sana P-VVKKPP-n puuttuu (poisto ja korvaus vain omistajan sanalla)');
  return paatosRivi(p) || kuolema(`HYLÄTTY: ${p} ei ole päätöslokissa (kirjaa ensin paatos)`);
};

// Osoitevahti (omistajan päätös 24.12.2026 klo 11.02, P-261224-25): sähköpostiosoitteen muotoista tekstiä ei kirjata varastoon.
// Tilistä käytetään lyhyttä nimeä (osoitekirja). Osoitetta ei tulosteta virheeseen. Sallitut: tiedostonimi (kuva@2x.png) ja ssh-osoite.
const OSOITE = /[\p{L}\d._%+-]+(?:@|%40)(?:[\p{L}\d](?:[\p{L}\d-]*[\p{L}\d])?\.)+\p{L}{2,}/gu;
const EI_OSOITE = /^git@github\.com$|\.(?:png|jpe?g|webp|gif|tiff?|svg|fbx|glb|json|mjs|js|css|md)$/i;
const osoiteRivit = (t) => t.split('\n').flatMap((r, i) => ((r.match(OSOITE) || []).some((o) => !EI_OSOITE.test(o)) ? [i + 1] : []));
function osoitevahti(osat) {
  const lukevat = [undefined, 'hae', 'aiheet', 'lue', 'sanat', 'tila'];
  if (lukevat.includes(osat[0])) return;
  const ohje = 'käytä tilin lyhyttä nimeä (/Users/Shared/Claude/osoitekirja.md, Tilien lyhyet nimet; P-261224-25)';
  if (osat.some((o) => osoiteRivit(o).length)) kuolema(`HYLÄTTY: tekstissä on sähköpostiosoite; ${ohje}`);
  if (!['kortti', 'pelissa'].includes(osat[0])) return;   // vain näiden sisältö menee varastoon (--lahde-tallenne ei mene)
  for (const f of osat.slice(1).filter((o) => existsSync(o) && statSync(o).isFile())) {
    const r = osoiteRivit(readFileSync(f, 'utf8'));
    if (r.length) kuolema(`HYLÄTTY: tiedostossa on sähköpostiosoite (rivi ${r.slice(0, 5).join(', ')}); ${ohje}`);
  }
}

// --- komennot ---
osoitevahti(argv);
luoPuu();
const [komento, ...loput] = argv;
const vaadiAihe = (a) => {
  if (!a) kuolema('aihe puuttuu');
  if (!PERUSTA[a] && !aiheet().some((x) => x.tunnus === a)) kuolema(`HYLÄTTY: aihetta "${a}" ei ole luettelossa (kirjaa aiheet; uusi: kirjaa uusi-aihe)`);
};

if (komento === 'hae') {
  const sanat = loput.join(' ').toLowerCase().split(/\s+/).filter(Boolean);
  if (!sanat.length) kuolema('anna hakusanat');
  const pisteet = {};
  const tulosta = (otsikko, polut) => {
    const rivit = [];
    for (const p of polut) {
      lue(p).split('\n').forEach((r, i) => {
        const l = r.toLowerCase();
        if (sanat.every((s) => l.includes(s))) rivit.push(`  ${relative(JUURI, p)}:${i + 1}  ${r.trim().slice(0, 180)}`);
      });
    }
    console.log(`${otsikko} (${rivit.length})`);
    rivit.slice(0, 15).forEach((r) => console.log(r));
    if (rivit.length > 15) console.log(`  … ${rivit.length - 15} lisää`);
  };
  const kortit = [...Object.keys(PERUSTA).map(korttiPolku), ...PELI_OTSIKOT.map(osioPolku), ...aiheet().map((a) => korttiPolku(a.tunnus))].filter(existsSync);
  tulosta('KORTIT JA PERUSTA', kortit);
  tulosta('PÄÄTÖSLOKI', paatosTiedostot());
  // OHJEET (KK 12.11.2026, 20261112-kirjaa-hae-ohjeet.md): ovi löytää elävät ohjeet itse, ei käsin pidettyä ohjekarttaa.
  // Osuma = kaikki hakusanat tiedoston nimessä tai 10 ensimmäisellä rivillä; nimiosumat ensin, enintään 10; ei koko tekstin hakua.
  // Luettelo: tools/kirjaa-ohjeet.mjs (docs/*.md, docs/tuotanto, docs/moduulit, AGENTS.md; vanhan ohjekartan korvaaja).
  const ohjeet = ohjeTiedostot(JUURI);
  const osumat = [];
  for (const q of ohjeet) {
    const nimi = relative(JUURI, q).toLowerCase(), alku = lue(q).split('\n').slice(0, 10);
    const nimessa = sanat.every((s) => nimi.includes(s));
    if (!nimessa && !sanat.every((s) => `${nimi}\n${alku.join('\n').toLowerCase()}`.includes(s))) continue;
    const otsikko = (alku.find((r) => r.startsWith('#')) || alku.find((r) => r.trim()) || '').trim().slice(0, 120);
    osumat.push({ nimessa, rivi: `  ${relative(JUURI, q)}  ${otsikko}` });
  }
  osumat.sort((x, y) => (y.nimessa - x.nimessa) || x.rivi.localeCompare(y.rivi));
  console.log(`OHJEET (${osumat.length})`);
  osumat.slice(0, 10).forEach((o) => console.log(o.rivi));
  if (osumat.length > 10) console.log(`  … ${osumat.length - 10} lisää`);
  for (const a of aiheet()) {
    const t = `${a.tunnus} ${a.nimi} ${lue(korttiPolku(a.tunnus))}`.toLowerCase();
    pisteet[a.tunnus] = sanat.reduce((n, s) => n + t.split(s).length - 1 + (a.tunnus.includes(s) ? 10 : 0), 0);
  }
  const par = Object.entries(pisteet).filter(([, n]) => n > 0).sort((x, y) => y[1] - x[1]).slice(0, 3);
  console.log(par.length ? `AIHE: ${par.map(([a, n]) => `${a} (${n})`).join(', ')} → kirjaa lue ${par[0][0]}` : 'AIHE: ei osumaa → kirjaa aiheet');
} else if (komento === 'aiheet') {
  const luettu = lukuloki();
  for (const a of aiheet()) {
    const t = lue(korttiPolku(a.tunnus));
    const tark = (t.split('\n')[0].match(/tarkistettu (\S+)/) || [])[1] || '–';
    console.log(`${a.tunnus.padEnd(28)} ${a.nimi.padEnd(28)} ${a.vastuu.padEnd(4)} ${t ? (Buffer.byteLength(t) / 1024).toFixed(1) : '–'}/3 kt  luettu ${(luettu[a.tunnus] || '–').slice(0, 10)}  tarkistettu ${tark}`);
  }
  console.log(`aiheita ${aiheet().length}/${AIHEITA_RAJA}`);
} else if (komento === 'lue') {
  const [a] = loput; vaadiAihe(a);
  const t = lue(korttiPolku(a));
  console.log(t || `(kortti ${a} on vielä kirjoittamatta)`);
  mkdirSync(join(LUKULOKI, '..'), { recursive: true });
  appendFileSync(LUKULOKI, `${nyt.toISOString()}\t${a}\t${process.env.KIRJAA_KUKA || '-'}\n`);
} else if (komento === 'paatos') {
  valmistelePuu();
  const klo = lippu('--klo'), kuka = lippu('--kuka'), p = lippu('--pvm'), toimeenpano = lippu('--toimeenpano');
  const nimi = lippu('--pysyva'), roolit = lippu('--roolit'), vartija = lippu('--vartija'), toisto = lippu('--toisto'), lahde = lippu('--lahde');
  const [a, ...sanat] = argv.slice(1); vaadiAihe(a);
  if (PERUSTA[a] && a !== 'B') kuolema('päätös kirjataan aiheelle tai B:lle');
  if (!klo || !/^\d{1,2}\.\d{2}x?$/.test(klo)) kuolema('--klo HH.MM puuttuu');
  // Kelloesto (KK:N PÄÄTÖS 3.12.2026 klo 08.33, C 14): tämän päivän --klo ei saa olla yli 1 min koneen kellon edellä.
  if (!p || p.split('.').map(Number).join('.') === `${nyt.getDate()}.${nyt.getMonth() + 1}.${nyt.getFullYear()}`) {
    const [hh, mm] = klo.replace('x', '').split('.').map(Number);
    if (hh * 60 + mm > nyt.getHours() * 60 + nyt.getMinutes() + 1)
      kuolema(`HYLÄTTY: --klo ${klo} on tulevaisuudessa (kone ${String(nyt.getHours()).padStart(2, '0')}.${String(nyt.getMinutes()).padStart(2, '0')}): aja date ensin`);
  }
  if (!['KK', 'PT'].includes(kuka)) kuolema('omistajan päätökset kirjaa vain KK tai PT (--kuka KK|PT)');
  if (!sanat.length) kuolema('omistajan sanat puuttuvat');
  const d = p ? new Date(p.split('.').reverse().join('-')) : nyt;
  const vvkkpp = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const n = Math.max(0, ...paatokset().filter((x) => x.tunnus.startsWith(`P-${vvkkpp}-`)).map((x) => +x.tunnus.split('-')[2] || 0)) + 1; // suurin + 1: poistettu tupla ei toista numeroa (PT 22.11.)
  const tunnus = `P-${vvkkpp}-${n}`;
  // Tuplaesto (KK 22.11.2026 klo 23.40): numero ei saa olla missään lokitiedostossa, ei edes muotoa rikkovalla rivillä.
  const varattu = paatosTiedostot().find((x) => readFileSync(x, 'utf8').includes(`[${tunnus}]`));
  if (varattu) kuolema(`HYLÄTTY: ${tunnus} on jo tiedostossa ${relative(R, varattu)}; PT selvittää ennen uutta kirjausta`);
  const teksti = sanat.join(' ');
  let j = null, y = null;
  if (nimi && toisto) kuolema('anna joko --pysyva (uusi ydin) tai --toisto S-nn, ei molempia');
  if (nimi || toisto) {
    vaadiSanat(teksti, lahde);
    j = pysyvat();
    y = toisto ? ydin(j, toisto) : uusiYdin(j, nimi, roolit, vartija);
    if (y.tila !== 'voimassa') kuolema(`HYLÄTTY: ${y.tunnus} on ${y.tila}`);
    uusiKerta(y, { pvm: pvm(d), klo, lahde: tunnus, sanat: teksti, toisto: !!toisto });
  }
  const kk = String(d.getMonth() + 1).padStart(2, '0'), pp = String(d.getDate()).padStart(2, '0');
  mkdirSync(join(R, 'paatokset', `${d.getFullYear()}-${kk}`), { recursive: true });
  const f = join(R, 'paatokset', `${d.getFullYear()}-${kk}`, `${pp}.md`);
  if (!existsSync(f)) writeFileSync(f, `# Päätösloki ${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()} (vain lisätään: node tools/kirjaa.mjs paatos)\n\n`);
  appendFileSync(f, `- [${tunnus}] ${pvm(d)} klo ${klo} · ${a} · kirjasi ${kuka}${y ? ` · PYSYVÄ ${y.tunnus}` : ''}: "${teksti}"` +
    `${toimeenpano ? ` · toimeenpano: "${toimeenpano}"` : ''}\n`);
  const polut = [f, join(R, '.kirjattu.json')];
  if (j) { tallennaPysyvat(j); polut.push(PYSYVAT); }
  kirjaaRekisteriin(polut.filter((x) => x !== join(R, '.kirjattu.json')));
  if (y) console.log(`${toisto ? 'TOISTO' : 'UUSI YDIN'} ${y.tunnus} ${y.nimi}: kertoja ${y.kerrat.length}, toistoja ${y.kerrat.filter((k) => k.toisto).length}`);
  console.log(`KIRJATTU ${tunnus} → ${relative(JUURI, f)}; commit ${commit(`Kirjaus: päätös ${tunnus} (${a})${y ? ` ${y.tunnus}` : ''}`, polut)}`);
  console.log(`PÄIVITÄ KORTTI ${a} SAMASSA VUOROSSA (sääntöön [${tunnus}]); muuten kirjaa tila näyttää punaista.\n`);
  console.log(lue(korttiPolku(a)) || `(kortti ${a} on vielä kirjoittamatta)`);
} else if (komento === 'sanat') {
  const rooli = lippu('--rooli'), yksi = lippu('--kaikki'), toistot = kytkin('--toistot'), viikko = kytkin('--viikko'), taysi = kytkin('--taysi') || !!yksi;
  const j = pysyvat(), viat = [];
  if (toistot) {
    const raja = +pvm(new Date(nyt.getTime() - (viikko ? 7 : 3650) * 864e5)).split('.').reverse().map((x) => x.padStart(2, '0')).join('') * 1e4;
    let yht = 0;
    for (const y of j.ytimet) {
      const t = y.kerrat.filter((k) => k.toisto && aikaLuku(k) >= raja);
      yht += t.length;
      if (t.length) console.log(`${y.tunnus} ${y.nimi}: ${t.length} (${t.map((k) => `${k.pvm} ${k.klo} [${lahdeNimi(k.lahde)}]`).join(' · ')})`);
    }
    console.log(`TOISTOT ${viikko ? '7 vrk' : 'kaikki'}: ${yht}`);
    process.exit(0);
  }
  const nakyy = (y) => (yksi ? y.tunnus === yksi : y.tila === 'voimassa' && (!rooli || rooli === 'KK' || y.roolit.includes('kaikki') || y.roolit.includes(rooli)));
  const valitut = j.ytimet.filter(nakyy);
  if (yksi && !valitut.length) kuolema(`ydintä ${yksi} ei ole`);
  if (!taysi) {   // PT 2.12. (KK:N PÄÄTÖS 12.2x, P-261202-18): oletus vain luettelo; sanat sanatarkasti --taysi tai --kaikki S-nn (ei lyhennetä)
    const r = valitut.map((y) => { const u = y.kerrat.filter((k) => !k.korvattu).sort((a, b) => aikaLuku(b) - aikaLuku(a))[0];
      y.kerrat.forEach((k) => { const v = kertaVika(k); if (v) viat.push(`${y.tunnus} ${k.pvm} klo ${k.klo}: ${v}`); });
      return `${y.tunnus} ${y.nimi.toUpperCase()} ${y.kerrat.length}×${u ? ' ' + u.pvm.replace(/\d{4}$/, '') : ''}`; });
    console.log(`PYSYVÄT SANAT${rooli ? ' ' + rooli : ''}: ${valitut.length} (sanatarkasti: sanat --kaikki S-nn tai --taysi)`);
    console.log(r.join(' · '));
    if (viat.length) { console.error(`HYLÄTTY: ${viat.length} sanaa ei ole sanatarkka: ${viat.join('; ')}`); process.exit(1); }
    process.exit(0);
  }
  console.log(`OMISTAJAN PYSYVÄT SANAT${rooli ? ` (rooli ${rooli}${rooli === 'KK' ? ': kaikki ytimet' : ''})` : ''}: ${valitut.length} ydintä; sanatarkasti, uusin ensin; ei lyhennetä`);
  for (const y of valitut) {
    const kerrat = y.kerrat.filter((k) => yksi || !k.korvattu).sort((a, b) => aikaLuku(b) - aikaLuku(a));
    const [u] = kerrat;
    console.log(`${y.tunnus} ${y.nimi.toUpperCase()} · sanottu ${y.kerrat.length} ${y.kerrat.length === 1 ? 'kerran' : 'kertaa'}` +
      `${u ? `, viimeksi ${u.pvm} klo ${u.klo} [${lahdeNimi(u.lahde)}]` : ''} · roolit: ${y.roolit.join(', ')} · vartija: ${y.vartija}` +
      `${y.tila !== 'voimassa' ? ` · ${y.tila.toUpperCase()}` : ''}`);
    kerrat.forEach((k, i) => {
      const v = kertaVika(k);
      if (v) { viat.push(`${y.tunnus} ${k.pvm} klo ${k.klo} [${lahdeNimi(k.lahde)}]: ${v}`); console.log(`  🔴 HYLÄTTY ${k.pvm} klo ${k.klo} [${lahdeNimi(k.lahde)}]: ${v}`); return; }
      const ots = i === 0 ? '' : `aiemmin ${k.pvm} klo ${k.klo} [${lahdeNimi(k.lahde)}]${k.korvattu ? ` KORVATTU ${k.korvattu}` : ''}: `;
      console.log(`  ${ots}"${k.sanat}"`);
    });
  }
  if (viat.length) { console.error(`HYLÄTTY: ${viat.length} sanaa ei ole sanatarkka (korjaa vain omistajan sanalla: pysyva-korvaa)`); process.exit(1); }
} else if (komento === 'pysyva-liita') {
  valmistelePuu();
  const nimi = lippu('--pysyva'), roolit = lippu('--roolit'), vartija = lippu('--vartija'), lahde = lippu('--lahde');
  let p = lippu('--pvm'), klo = lippu('--klo');
  const loppu = argv.slice(1), s = nimi ? null : loppu.shift(), teksti = loppu.join(' ');
  if (!lahde) kuolema('--lahde P-…|<tallenne> puuttuu');
  vaadiSanat(teksti, lahde);
  if (/^P-/.test(lahde)) { const m = paatosRivi(lahde).rivi.match(/\] (\S+) klo (\S+) ·/); p ||= m[1]; klo ||= m[2]; }
  if (!p || !klo) kuolema('--pvm P.K.VVVV ja --klo HH.MM puuttuvat (tallenteen kerta)');
  const j = pysyvat(), y = nimi ? uusiYdin(j, nimi, roolit, vartija) : ydin(j, s);
  uusiKerta(y, { pvm: p, klo, lahde, sanat: teksti });
  tallennaPysyvat(j); kirjaaRekisteriin([PYSYVAT]);
  console.log(`LIITETTY ${y.tunnus} ${y.nimi}: ${p} klo ${klo} [${lahdeNimi(lahde)}] (kertoja ${y.kerrat.length})`);
  console.log(`commit ${commit(`Kirjaus: pysyvä sana ${y.tunnus}`, [PYSYVAT, join(R, '.kirjattu.json')])}`);
} else if (komento === 'pysyva-pois' || komento === 'pysyva-korvaa') {
  valmistelePuu();
  const os = lippu('--omistajan-sana'), [s] = argv.slice(1);
  const r = vaadiOmistajanSana(os), j = pysyvat(), y = ydin(j, s);
  if (y.tila !== 'voimassa') kuolema(`HYLÄTTY: ${s} on jo ${y.tila}`);
  if (komento === 'pysyva-pois') y.tila = `pois: ${os}`;
  else {
    const teksti = omistajanOsa(r.rivi).replace(/^"|"$/g, '');
    const m = r.rivi.match(/\] (\S+) klo (\S+) ·/);
    for (const k of y.kerrat) k.korvattu ||= os;
    uusiKerta(y, { pvm: m[1], klo: m[2], lahde: os, sanat: teksti });
  }
  y.muutokset.push({ aika: nyt.toISOString(), mita: komento, omistajan_sana: os });
  tallennaPysyvat(j); kirjaaRekisteriin([PYSYVAT]);
  console.log(`${komento === 'pysyva-pois' ? 'POIS' : 'KORVATTU'} ${s} (${os})`);
  console.log(`commit ${commit(`Kirjaus: ${komento} ${s} (${os})`, [PYSYVAT, join(R, '.kirjattu.json')])}`);
} else if (komento === 'kortti') {
  valmistelePuu();
  const eiCommit = kytkin('--ei-commit');
  const poisto = lippu('--poisto');
  const [a, tiedosto] = argv.slice(1); vaadiAihe(a);
  if (!tiedosto || !existsSync(tiedosto)) kuolema('anna kortin tiedosto');
  const teksti = readFileSync(tiedosto, 'utf8');
  const viat = tarkistaKortti(a, teksti);
  // Rivivahti (KK:N PÄÄTÖS 23.11.2026 klo 19.32): karsittu kirjastorivi = rooli rakentaa saman osan uudelleen (C-talo 8).
  let poistoviesti = '';
  if (a.startsWith('KIRJASTOT')) {
    // Nimet, ei määrä (PT 2.12. 11.2x): rivin siirto toiseen KIRJASTOT-tiedostoon ei ole poisto (KIRJASTOT-data.md, KK:N PÄÄTÖS 11.11).
    const nimet = (t) => (t || '').split('\n').filter((l) => l.startsWith('| ') && !l.startsWith('| Nimi |'))
      .map((l) => l.split('|')[1].trim().toLowerCase());
    const avaimet = Object.keys(PERUSTA).filter((x) => x.startsWith('KIRJASTOT'));
    const muut = new Set(avaimet.filter((x) => x !== a).flatMap((x) => nimet(lue(korttiPolku(x)))));
    const kaikki = new Set([...muut, ...nimet(lue(korttiPolku(a)))]);
    const uudet = new Set([...muut, ...nimet(teksti)]);
    const kadonneet = [...kaikki].filter((n) => !uudet.has(n));   // nimi, joka katoaa kaikista KIRJASTOT-tiedostoista
    const ennen = kaikki.size, jalkeen = ennen - kadonneet.length;
    if (jalkeen < ennen) {
      if (!poisto || !/^[PR]-\d{6}-\d+$/.test(poisto)) viat.push(`RIVIVAHTI: kirjastorivejä ${ennen} → ${jalkeen}; poisto vaatii --poisto <P-…|R-…> (poistopäätöksen tunnus). Siirrossa lisää rivi ensin toiseen tiedostoon.`);
      else poistoviesti = ` (rivejä ${ennen} → ${jalkeen}, poisto ${poisto})`;
    }
  }
  if (viat.length) { console.log(`HYLÄTTY ${a}:`); viat.forEach((v) => console.log(`  - ${v}`)); process.exit(1); }
  const p = korttiPolku(a);
  mkdirSync(join(p, '..'), { recursive: true });
  writeFileSync(p, teksti.endsWith('\n') ? teksti : teksti + '\n');
  generoiAiheet();
  const polut = [p, join(R, 'AIHEET.md'), join(R, '.kirjattu.json'), ...paatosTiedostot()];
  kirjaaRekisteriin([p, join(R, 'AIHEET.md')]);
  console.log(`HYVÄKSYTTY ${a} (${(Buffer.byteLength(teksti) / 1024).toFixed(1)} / ${korttiRaja(a) / 1024} kt)`);
  if (!eiCommit) console.log(`commit ${commit(`Kirjaus: ${a}${poistoviesti}`, polut)}`);
} else if (komento === 'pelissa') {
  const osa = lippu('--osa'), eiCommit = kytkin('--ei-commit');
  if (osa) {
    if (!PELI_OTSIKOT.includes(osa)) kuolema(`otsikot: ${PELI_OTSIKOT.join(' · ')}`);
    const r = jasennaPelissa(lueOsiot()).osat.get(osa) || [];
    console.log(`## ${osa} (${r.length})\n${PELI_SARAKKEET}\n${r.map((x) => x.rivi).join('\n')}`);
  } else {
    valmistelePuu();
    const tiedosto = argv[1];
    if (!tiedosto || !existsSync(tiedosto)) kuolema('anna rivien tiedosto (## otsikko ja taulukkorivejä) tai --osa "<otsikko>"');
    const uudet = jasennaPelissa(readFileSync(tiedosto, 'utf8')), p = korttiPolku('PELISSA-NYT'), vanhat = jasennaPelissa(lueOsiot());
    if (![...uudet.osat.values()].flat().length) uudet.viat.push('EI RIVEJÄ');
    if (vanhat.viat.length) uudet.viat.push(`LUETTELO RIKKI: ${vanhat.viat[0]}`);
    uudet.viat.push(...kuolleetViitteet(readFileSync(argv[1], 'utf8')));
    if (uudet.viat.length) { console.log('HYLÄTTY PELISSA-NYT:'); uudet.viat.forEach((v) => console.log(`  - ${v}`)); process.exit(1); }
    let lisatty = 0, korvattu = 0;
    for (const [o, rivit] of uudet.osat) for (const u of rivit) {
      const koti = [...vanhat.osat.values()].find((l) => l.some((x) => x.avain === u.avain));
      if (koti) { koti[koti.findIndex((x) => x.avain === u.avain)] = u; korvattu++; } else {
        if (!vanhat.osat.has(o)) vanhat.osat.set(o, []);
        vanhat.osat.get(o).push(u); lisatty++;
      }
    }
    const osiot = PELI_OTSIKOT.filter((o) => vanhat.osat.get(o)?.length).map((o) => [osioPolku(o), osioTeksti(o, vanhat.osat.get(o))]);
    for (const [q, s] of osiot) if (Buffer.byteLength(s) > OSIO_RAJA) kuolema(`HYLÄTTY: ${relative(R, q)} yli ${OSIO_RAJA / 1024} kt`);
    const idx = hakemisto(vanhat.osat), muuttuneet = osiot.filter(([q, s]) => s !== lue(q));
    if (idx !== lue(p)) muuttuneet.push([p, idx]);
    if (!muuttuneet.length) { console.log(`EI MUUTOSTA PELISSA-NYT (${korvattu} riviä samoin)`); } else {
      mkdirSync(join(R, 'pelissa'), { recursive: true });
      for (const [q, s] of muuttuneet) writeFileSync(q, s);
      kirjaaRekisteriin([...osiot.map(([q]) => q), p]);
      console.log(`HYVÄKSYTTY PELISSA-NYT: lisätty ${lisatty}, korvattu ${korvattu}, yhteensä ${[...vanhat.osat.values()].flat().length} riviä`);
      if (!eiCommit) console.log(`commit ${commit(`Kirjaus: PELISSA-NYT (+${lisatty}, korvattu ${korvattu})`, [...muuttuneet.map(([q]) => q), join(R, '.kirjattu.json')])}`);
    }
  }
} else if (komento === 'uusi-aihe') {
  valmistelePuu();
  const perustelu = lippu('--perustelu');
  const [tunnus, nimi] = argv.slice(1);
  if (!tunnus || !nimi || !perustelu) kuolema('kirjaa uusi-aihe <tunnus> "<nimi>" --perustelu "…"');
  const f = join(R, 'aihepyynnot.md');
  if (!existsSync(f)) writeFileSync(f, '# Aihepyynnöt (KK hyväksyy: kirjaa hyvaksy-aihe)\n\n');
  appendFileSync(f, `- ${pvm(nyt)} ${tunnus} "${nimi}": ${perustelu}\n`);
  kirjaaRekisteriin([f]);
  console.log(`commit ${commit(`Kirjaus: aihepyyntö ${tunnus}`, [f, join(R, '.kirjattu.json')])}`);
  console.log(`PYYNTÖ kirjattu (${relative(JUURI, f)}); aiheluettelo on suljettu, KK hyväksyy tai hylkää. Kirjaa siihen asti lähimpään aiheeseen.`);
} else if (komento === 'hyvaksy-aihe') {
  valmistelePuu();
  const [tunnus, nimi, vastuu] = loput;
  if (process.env.KIRJAA_KUKA !== 'KK') kuolema('vain KK (KIRJAA_KUKA=KK)');
  const j = luettelo();
  if (j.aiheet.length >= AIHEITA_RAJA) kuolema(`HYLÄTTY: aiheita jo ${AIHEITA_RAJA}; yhdistä ensin`);
  j.aiheet.push([tunnus, nimi, vastuu]);
  writeFileSync(join(R, 'aiheet.json'), JSON.stringify(j, null, 2) + '\n');
  generoiAiheet(); kirjaaRekisteriin([join(R, 'aiheet.json'), join(R, 'AIHEET.md')]);
  console.log(`LISÄTTY ${tunnus}; commit ${commit(`Kirjaus: aihe ${tunnus}`, [join(R, 'aiheet.json'), join(R, 'AIHEET.md'), join(R, '.kirjattu.json')])}`);
} else if (komento === 'yhdista-aihe') {
  // KK:N PÄÄTÖS 20.12.2026 klo 13.10: aiheraja 72 pysyy; aihe yhdistetään toiseen. Kohdekortti kirjataan ensin (kirjaa kortti <kohde>),
  // sitten tämä poistaa yhdistetyn aiheen luettelosta, sen korttitiedoston ja rekisteririvin.
  valmistelePuu();
  const [pois, kohde] = loput;
  if (process.env.KIRJAA_KUKA !== 'KK') kuolema('vain KK (KIRJAA_KUKA=KK)');
  if (!pois || !kohde || pois === kohde) kuolema('kirjaa yhdista-aihe <pois> <kohde>');
  vaadiAihe(pois); vaadiAihe(kohde);
  if (PERUSTA[pois] || PERUSTA[kohde]) kuolema('HYLÄTTY: perustaa (A, B, C, KIRJASTOT…) ei yhdistetä');
  const j = luettelo();
  j.aiheet = j.aiheet.filter(([t]) => t !== pois);
  writeFileSync(join(R, 'aiheet.json'), JSON.stringify(j, null, 2) + '\n');
  const p = korttiPolku(pois);
  if (existsSync(p)) git('rm', '-q', '--', relative(JUURI, p));
  const r = rekisteri(); delete r[relative(R, p)];
  writeFileSync(join(R, '.kirjattu.json'), JSON.stringify(r, null, 1) + '\n');
  generoiAiheet(); kirjaaRekisteriin([join(R, 'aiheet.json'), join(R, 'AIHEET.md')]);
  console.log(`YHDISTETTY ${pois} → ${kohde}; commit ${commit(`Kirjaus: aihe ${pois} yhdistetty aiheeseen ${kohde}`, [join(R, 'aiheet.json'), join(R, 'AIHEET.md'), join(R, '.kirjattu.json')])}`);
} else if (komento === 'alusta') {
  // kertaluonteinen: rakenteen ensimmäinen rekisteröinti (vain kun .kirjattu.json puuttuu; muuten ovi on jo käytössä)
  if (existsSync(join(R, '.kirjattu.json'))) kuolema('HYLÄTTY: rekisteri on jo olemassa; muutokset vain komennoilla');
  mkdirSync(join(R, 'aiheet'), { recursive: true });
  generoiAiheet();
  kirjaaRekisteriin([...valvotut(), join(R, 'AIHEET.md')]);
  console.log(`ALUSTETTU: ${Object.keys(rekisteri()).length} tiedostoa rekisterissä`);
} else if (komento === 'tila') {
  const json = kytkin('--json');
  const L = [];
  const rivi = (nimi, arvo, raja, pun, lisa = '') => L.push({ nimi, arvo, raja, punainen: !!pun, lisa });
  const yli = [];
  for (const a of [...Object.keys(PERUSTA), ...aiheet().map((x) => x.tunnus)]) {
    const t = lue(korttiPolku(a));
    if (t && Buffer.byteLength(t) > korttiRaja(a)) yli.push(`${a} ${(Buffer.byteLength(t) / 1024).toFixed(1)} kt`);
  }
  rivi('kortit yli rajan', yli.length, 0, yli.length, yli.join(', '));
  let koko = 0;
  for (const p of valvotut()) if (!p.includes('/paatokset/') && !p.endsWith('/PELISSA-NYT.md') && !p.includes('/pelissa/')) koko += statSync(p).size;
  const isoin = paatosTiedostot().map((q) => [statSync(q).size, relative(join(R, 'paatokset'), q)]).sort((x, y) => y[0] - x[0])[0] || [0, '-'];
  rivi('suurin päätöspäivä kt', +(isoin[0] / 1024).toFixed(1), KOKO_RAJA / 1024, isoin[0] > KOKO_RAJA, isoin[1]);
  rivi('Raamattu kt (ilman lokia)', +(koko / 1024).toFixed(1), KOKO_RAJA / 1024, koko > KOKO_RAJA);
  let muutokset = 0;
  try { muutokset = git('log', '--since=24.hours', '--format=%h', '--', 'docs/raamattu').split('\n').filter(Boolean).length; } catch { /* ei gitiä */ }
  rivi('muutoksia 24 h', muutokset, null, false);
  const kaikki = korttienVirkkeet(null), parit = [];
  for (let i = 0; i < kaikki.length; i++) for (let j = i + 1; j < kaikki.length; j++)
    if (kaikki[i][0] !== kaikki[j][0] && suhde(kaikki[i][1], kaikki[j][1]) >= SAMA) parit.push(`${kaikki[i][0]}≈${kaikki[j][0]}`);
  rivi('lähes samat virkkeet korttien välillä', parit.length, 0, parit.length, parit.slice(0, 3).join(', '));
  const muisti = lue(MUISTI).split('\n').filter((r) => r.startsWith('- ')).map((r) => r.replace(/\(.*?\.md\)/, '').toLowerCase());
  const mp = [];
  for (const m of muisti) for (const [a, v] of kaikki) if (suhde(m, v) >= SAMA) { mp.push(a); break; }
  rivi('muistissa sama kuin kortissa', mp.length, 0, mp.length, mp.slice(0, 3).join(', '));
  const reg = rekisteri(), ohi = [];
  for (const p of valvotut()) {
    const k = relative(R, p);
    if (!reg[k] || reg[k].sha !== sha(readFileSync(p, 'utf8'))) ohi.push(k);
  }
  rivi('kirjauksia ohi oven', ohi.length, 0, ohi.length, ohi.slice(0, 4).join(', '));
  const luettu = lukuloki(), raja = nyt.getTime() - PAIVAA * 864e5, lukematta = [], vanhat = [];
  for (const a of aiheet()) {
    const p = korttiPolku(a.tunnus);
    if (!existsSync(p)) continue;
    const kirjattu = reg[relative(R, p)] ? Date.parse(reg[relative(R, p)].aika) : nyt.getTime();
    if (kirjattu < raja && !(luettu[a.tunnus] && Date.parse(luettu[a.tunnus]) >= raja)) lukematta.push(a.tunnus);
    const m = lue(p).split('\n')[0].match(/tarkistettu (\d+)\.(\d+)\.(\d{4})/);
    if (m && new Date(+m[3], m[2] - 1, +m[1]).getTime() < raja) vanhat.push(a.tunnus);
  }
  rivi(`kortit lukematta ${PAIVAA} vrk`, lukematta.length, 0, lukematta.length, lukematta.slice(0, 4).join(', '));
  rivi(`kortit tarkistamatta ${PAIVAA} vrk`, vanhat.length, 0, vanhat.length, vanhat.slice(0, 4).join(', '));
  rivi('aiheita', aiheet().length, AIHEITA_RAJA, aiheet().length > AIHEITA_RAJA);
  const ilman = paatokset().filter((x) => !lue(korttiPolku(x.aihe)).includes(`[${x.tunnus}]`)).map((x) => `${x.tunnus} ${x.aihe}`);
  rivi('päätöksiä ilman korttipäivitystä', ilman.length, 0, ilman.length, ilman.slice(0, 3).join(', '));
  const paikka = new Set();
  for (const a of aiheet()) for (const m of lue(korttiPolku(a.tunnus)).matchAll(/\[(P-\d{6}-[a-zäö][a-zäö0-9]*)\]/g)) paikka.add(`${a.tunnus} ${m[1]}`);
  rivi('paikanpitäjätunnuksia (odottaa kirjaa paatos)', paikka.size, null, false, [...paikka].slice(0, 3).join(', '));
  const pyynnot = lue(join(R, 'aihepyynnot.md')).split('\n').filter((r) => r.startsWith('- ')).length;
  rivi('aihepyyntöjä', pyynnot, null, false);
  rivi('rinnakkaiset toteutukset kirjastoluettelon ohi', 'ei v1:ssä', null, false, 'mittari tulee KIRJASTOT.md:n rivien mukana');
  if (json) console.log(JSON.stringify({ punaisia: L.filter((x) => x.punainen).length, rivit: L }));
  else {
    console.log(`KIRJAA TILA: ${L.filter((x) => x.punainen).length} punaista`);
    for (const x of L.sort((a, b) => b.punainen - a.punainen))
      console.log(`${x.punainen ? '🔴' : '·'} ${x.nimi}: ${x.arvo}${x.raja != null ? ` [raja ${x.raja}]` : ''}${x.lisa ? ` – ${x.lisa}` : ''}`);
  }
} else {
  const ohje = readFileSync(new URL(import.meta.url), 'utf8').split('\n');
  console.log(ohje.slice(1, ohje.indexOf(' */') + 1).join('\n'));
  process.exit(komento ? 2 : 0);
}
