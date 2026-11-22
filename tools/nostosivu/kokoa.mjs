#!/usr/bin/env node
/*
 * NOSTOJEN TEKSTISIVU (Äänittäjä 22.11.2026; KK:N PÄÄTÖS 20.38, omistajan pyyntö 20.28: "Tee nettisivu jossa kaikki nostojen tekstit ovat").
 *
 *   node tools/nostosivu/kokoa.mjs --ulos <kansio> [--vienti <dist/vienti>] [--manifesti <url|polku>] [--ei-verkkoa] [--tarkistus <ulos.json>]
 *
 * Kokoaa pelin datasta (vienti-sisalto) staattisen, skriptittömän tekstisivun puhelimella luettavaksi: etusivu (sisällysluettelo
 * kaupungeittain ja maittain, Pariisi ensin, uuden mallin nostot omana ryhmänään) + yksi sivu kaupunkia/maata kohden + tyyli.css.
 * Palat = pelin palajako (tools/aanitysjono/tarkista.mjs: kappaleet(), sama sääntö kuin natiivin LuennanPalatJaTagit: ei nimeä eikä
 * otsikkoa). Ääni = osuma luentojen manifestiin (data/asetukset.json) TAI jakson oma äänite (aanikansio + aanite, HEAD 200, ei "otsikko").
 * Mitään tekstiä ei kirjoiteta käsin; ainoa syöte tunnisteelle "äänityskortin joukko" on luovutukset/aa-nostojen-palataulu-<pvm>/palataulu.json
 * (Pariisin 46 nostoa, ÄÄ:n taulu), jos tiedosto on olemassa.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { avain, kappaleet, manifestiAsetuksista, MANIFESTI, NOPEUS } from '../aanitysjono/tarkista.mjs';

const JUURI = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const A = process.argv.slice(2);
const opt = (n) => (A.includes(n) ? A[A.indexOf(n) + 1] : null);
const ULOS = opt('--ulos');
if (!ULOS) { console.error('käyttö: node tools/nostosivu/kokoa.mjs --ulos <kansio> [--vienti <kansio>] [--manifesti <url>] [--ei-verkkoa]'); process.exit(2); }
const EI_VERKKOA = A.includes('--ei-verkkoa');
const VAIN = opt('--vain');   // esim. pariisi: sivulle vain tämä kaupunki, index.html = sen nostot (omistaja 22.11. klo 20.47: "Tee sivut vain pariisista")
const TAULU_HAKU = '/Users/Shared/Claude/luovutukset';

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const norm = (t) => t.replace(/[”“„]/g, '"').replace(/[’‘]/g, "'");
const tyhja = (x) => x == null || !String(x).trim();
const AANIJUURI = 'https://media.matkakirja.app/aanet/';

// --- data ------------------------------------------------------------------------------------------------------------------
let tmp = null, vienti = opt('--vienti');
if (!vienti) {
  tmp = mkdtempSync(join(tmpdir(), 'nostosivu-'));
  execFileSync(process.execPath, [join(JUURI, 'tools/vienti/vie-sisalto.mjs'), '--ulos', tmp], { cwd: JUURI, stdio: 'ignore' });
  vienti = tmp;
}
const J = (p) => JSON.parse(readFileSync(join(vienti, p), 'utf8'));
const dataTai = (x) => (x.data && typeof x.data === 'object' && !Array.isArray(x.data) ? x.data : x);
const kaupungit = J('kokoelmat/kaupungit.json').alkiot, maat = J('kokoelmat/maat.json').alkiot;
const kaupNimi = new Map(kaupungit.map((k) => [k.id, k.nimi])), maaNimi = new Map(maat.map((m) => [m.id, m.nimi]));
const kaupMaa = new Map(kaupungit.map((k) => [k.id, k.maa]));

// nostojen nimet ja jaksot (pakettien kohteet) sekä otsikot kokoelmista
const nimet = new Map();   // `${paketti}|${kohde}` → { nimi, otsikko, jaksot, kansio }
const packs = join(vienti, 'moduulit/js/packs');
for (const f of readdirSync(packs).filter((f) => /^(hahmotelma|maastokohteet|fokuskohteet)-[a-z]+\.json$/.test(f)).sort()) {
  const pak = f.split('-')[0];
  for (const lst of Object.values(J(`moduulit/js/packs/${f}`).exportit)) {
    if (!Array.isArray(lst)) continue;
    for (const x of lst) if (x && typeof x === 'object' && x.id) {
      const k = `${pak}|${x.id}`;
      nimet.set(k, { nimi: x.nimi ?? x.id, otsikko: x.otsikko ?? null, jaksot: Array.isArray(x.jaksot) && x.jaksot.length ? x.jaksot : null, kansio: x.aanikansio ?? null });
    }
  }
}
const lisaaOtsikot = (pak, alkiot) => { for (const x of alkiot) { const d = dataTai(x); if (x.id) nimet.set(`${pak}|${x.id}`, { nimi: d.otsikko ?? d.nimi ?? x.id, otsikko: null, jaksot: null, kansio: null }); } };
for (const pak of ['skandaalit', 'historianHetket', 'elaintayt', 'takynostot']) lisaaOtsikot(pak, J(`kokoelmat/${pak}.json`).alkiot);
for (const fv of J('kokoelmat/fokusvirrat.json').alkiot) for (const pool of ['takyt', 'takynostot']) for (const t of dataTai(fv)[pool] || []) if (t?.id) {
  nimet.set(`fokusvirta-${pool}|${t.id}`, { nimi: t.otsikko ?? t.id, otsikko: null, jaksot: null, kansio: null });
}

// kaupunki paketin kohteelle ja Pariisin kohdelista kohdekartoista (kohteet[].nosto = paketin kohteen id; juttu = nimi)
const kohdeKaupunki = new Map(); const kohdekarttaNimet = new Map();   // paketin id → kaupunki; kaupunki → Set(id|nimi)
for (const kk of J('kokoelmat/kohdekartat.json').alkiot) {
  const c = kk.kaupunki || kk.id; if (!kohdekarttaNimet.has(c)) kohdekarttaNimet.set(c, new Set());
  for (const o of kk.kohteet || []) {
    for (const id of String(o.nosto || '').split(',').map((x) => x.trim()).filter(Boolean)) {
      if (!kohdeKaupunki.has(id)) kohdeKaupunki.set(id, c);
      kohdekarttaNimet.get(c).add(id); kohdekarttaNimet.get(c).add(id.replace(/^(nosto|hetki|syvennys|skandaali)-/, ''));
    }
    if (o.nimi) kohdekarttaNimet.get(c).add(o.nimi);
  }
}

// manifesti
const asetus = manifestiAsetuksista(vienti);
const manLahde = opt('--manifesti') || asetus || MANIFESTI;
let man = null;
try {
  if (!EI_VERKKOA) {
    const t = /^https?:/.test(manLahde) ? await (await fetch(manLahde)).text() : readFileSync(manLahde, 'utf8');
    const m = JSON.parse(t); const [aani, malli] = Object.entries(m.aanet || {})[0]; man = { aani, malli, palat: m.palat };
  }
} catch (e) { console.error('manifesti ei latautunut:', e.message); }
const osuu = (r) => man && [norm(r.teksti), r.teksti].some((t) => avain(t, man.malli, man.aani, NOPEUS, r.tagi) in man.palat);

// ääniosuma jakson omaan tiedostoon: HEAD (välimuisti)
const headVal = new Map();
async function onTiedosto(url) {
  if (EI_VERKKOA) return false;
  if (!headVal.has(url)) headVal.set(url, fetch(url, { method: 'HEAD' }).then((r) => r.status === 200).catch(() => false));
  return headVal.get(url);
}

// --- nostot --------------------------------------------------------------------------------------------------------------
const rivit = kappaleet(vienti);
const ryhmat = new Map();
for (const r of rivit) {
  const kaup = r.kaupunki && kaupNimi.has(r.kaupunki) ? r.kaupunki : (['hahmotelma', 'fokuskohteet', 'maastokohteet'].includes(r.paketti) ? (kohdeKaupunki.get(r.kohde) ?? r.kaupunki)
    : r.paketti === 'historianHetket' ? (kohdeKaupunki.get(`hetki-${r.kohde}`) ?? r.kaupunki) : r.kaupunki);
  const k = `${r.paketti}|${r.kohde}|${kaup}`;
  if (!ryhmat.has(k)) ryhmat.set(k, { paketti: r.paketti, kohde: r.kohde, kaupunki: kaup, maa: r.maa, palat: [] });
  ryhmat.get(k).palat.push(r);
}
const TYYPPI = { nahtavyysjutut: 'nähtävyysjuttu', historianHetket: 'historian hetki', skandaalit: 'skandaali', elaintayt: 'eläintäky', takynostot: 'täky',
  'fokusvirta-takyt': 'täky', 'fokusvirta-takynostot': 'täky', maastokohteet: 'maastokohde', hahmotelma: 'hahmotelma', fokuskohteet: 'fokuskohde' };
const UUSI_OSA = (j) => j.osa === 'nimi' || j.osa === 'esittely' || j.aani === 'isoisa';

// tuplat: sama maa ja sama koko teksti → yksi nosto (ensimmäinen säilyy)
const nostot = []; const nahty = new Map(); let tuplia = 0;
// kohdekartan "hetki-…"-kohteella on nähtävyysjutun peilikopio (sama koko teksti kuin historian hetkellä; hetki on pelin nosto, M2 22.11.)
const tiivis = (t) => t.replace(/\s+/g, '');
const hetkiTekstit = new Set([...ryhmat.values()].filter((g) => g.paketti === 'historianHetket').map((g) => tiivis(g.palat.map((p) => p.teksti).join(''))));
for (const g of ryhmat.values()) {
  if (g.paketti === 'nahtavyysjutut' && hetkiTekstit.has(tiivis(g.palat.map((p) => p.teksti).join('')))) { tuplia++; continue; }
  const tiedot = nimet.get(`${g.paketti}|${g.kohde}`) ?? { nimi: g.kohde };
  const nimi = g.paketti === 'nahtavyysjutut' ? g.kohde : tiedot.nimi;
  const teksti = g.palat.map((p) => p.teksti).join('\n');
  const tuplaAvain = `${g.maa}|${g.kaupunki}|${teksti}`;
  if (nahty.has(tuplaAvain)) { tuplia++; continue; }
  nahty.set(tuplaAvain, true);
  nostot.push({ ...g, nimi, tiedot, jaksollinen: !!tiedot.jaksot, uusiMalli: !!tiedot.jaksot?.some(UUSI_OSA) });
}

// ääni palalle
for (const n of nostot) {
  const jaksot = n.tiedot.jaksot;
  const luettavat = jaksot ? jaksot.filter((j) => j && !tyhja(j.teksti) && !UUSI_OSA(j)) : null;
  n.palat = await Promise.all(n.palat.map(async (p, i) => {
    let ainaOma = false;
    if (luettavat && luettavat.length === n.palat.length && n.tiedot.kansio && luettavat[i].aanite && !/otsikko/.test(luettavat[i].aanite))
      ainaOma = await onTiedosto(`${AANIJUURI}${n.tiedot.kansio}/${luettavat[i].aanite}.mp3`);
    const mani = !ainaOma && osuu(p);
    return { ...p, aani: ainaOma ? 'oma' : mani ? 'manifesti' : null, jakso: luettavat && luettavat.length === n.palat.length ? luettavat[i] : null };
  }));
  n.puuttuu = n.palat.filter((p) => !p.aani).length;
  // nimi-, esittely- ja isoisäosa kuuluvat pelissä ennen jaksoja (NUI c029c535c, KK 22.11. klo 20.56); ääni = jakson oma äänite palvelimella
  n.osaAani = new Map();
  for (const j of jaksot || []) if (j && !tyhja(j.teksti) && UUSI_OSA(j))
    n.osaAani.set(j, !!(n.tiedot.kansio && j.aanite && !/otsikko/.test(j.aanite) && await onTiedosto(`${AANIJUURI}${n.tiedot.kansio}/${j.aanite}.mp3`)));
}

// äänityskortin joukko (Pariisin 46): ÄÄ:n taulun nimet
let kortinJoukko = new Set();
try {
  const hak = readdirSync(TAULU_HAKU).filter((d) => d.startsWith('aa-nostojen-palataulu-')).sort().reverse();
  for (const d of hak) { const p = join(TAULU_HAKU, d, 'palataulu.json'); if (existsSync(p)) { kortinJoukko = new Set(JSON.parse(readFileSync(p, 'utf8')).rows.map((r) => r.nimi)); break; } }
} catch { /* ei taulua: tunnistetta ei näytetä */ }

const kortinNosto = (n) => kortinJoukko.has(n.nimi) || kohdekarttaNimet.get('pariisi')?.has(n.kohde) || kohdekarttaNimet.get('pariisi')?.has(n.nimi);
// --- osiot --------------------------------------------------------------------------------------------------------------
const osiot = new Map();   // id → { id, nimi, laji: kaupunki|maa, nostot[] }
const osio = (id, nimi, laji) => { if (!osiot.has(id)) osiot.set(id, { id, nimi, laji, nostot: [] }); return osiot.get(id); };
for (const n of nostot) {
  if (n.kaupunki && kaupNimi.has(n.kaupunki)) osio(n.kaupunki, kaupNimi.get(n.kaupunki), 'kaupunki').nostot.push(n);
  else if (n.kaupunki && maaNimi.has(n.kaupunki)) osio(n.kaupunki, maaNimi.get(n.kaupunki), 'maa').nostot.push(n);
  else if (n.maa && maaNimi.has(n.maa)) osio(n.maa, maaNimi.get(n.maa), 'maa').nostot.push(n);
  else osio(n.kaupunki || n.maa || 'muut', n.kaupunki || n.maa || 'Muut', 'maa').nostot.push(n);
}
const jarj = (a, b) => a.nimi.localeCompare(b.nimi, 'fi');
const kaupOsiot = [...osiot.values()].filter((o) => o.laji === 'kaupunki').sort((a, b) => (a.id === 'pariisi' ? -1 : b.id === 'pariisi' ? 1 : jarj(a, b)));
const maaOsiot = [...osiot.values()].filter((o) => o.laji === 'maa').sort(jarj);
const kaikkiOsiot = VAIN ? kaupOsiot.filter((o) => o.id === VAIN) : [...kaupOsiot, ...maaOsiot];
if (VAIN && !kaikkiOsiot.length) { console.error(`osiota ei löydy: ${VAIN}`); process.exit(1); }
for (const o of kaikkiOsiot) o.nostot.sort((a, b) => (b.uusiMalli - a.uusiMalli) || 0);   // uusi malli ensin, muuten datan järjestys
const lukuOsio = (o) => ({ nostoja: o.nostot.length, paloja: o.nostot.reduce((s, n) => s + n.palat.length, 0), puuttuu: o.nostot.reduce((s, n) => s + n.puuttuu, 0) });

// --- HTML ----------------------------------------------------------------------------------------------------------------
const sivuId = (id) => String(id).toLowerCase().replace(/[^a-z0-9]+/g, '-');
const tunnus = (id) => `${sivuId(id)}.html`;
const KOOTTU = new Date();
const pvm = `${KOOTTU.getDate()}.${KOOTTU.getMonth() + 1}.${KOOTTU.getFullYear()} klo ${String(KOOTTU.getHours()).padStart(2, '0')}.${String(KOOTTU.getMinutes()).padStart(2, '0')}`;
let sha = '?'; try { sha = execFileSync('git', ['rev-parse', '--short=10', 'HEAD'], { cwd: JUURI, encoding: 'utf8' }).trim(); } catch { /* ei gitiä */ }
const alaosa = `<footer>Koottu ${esc(pvm)} · datan sha ${esc(sha)} · manifesti ${esc(man ? manLahde : 'ei käytössä (ääni tuntematon)')} · skripti tools/nostosivu/kokoa.mjs</footer>`;
const sivu = (otsikko, runko) => `<!doctype html>\n<html lang="fi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(otsikko)}</title><link rel="stylesheet" href="tyyli.css"></head><body><main>${runko}${alaosa}</main></body></html>\n`;
const CSS = `:root{color-scheme:light dark;--t:#1d1d1f;--k:#fbfaf7;--h:#6b6b6b;--r:#d8d4ca;--p:#b3261e;--pb:#fde7e4;--v:#1f6f3d;--a:#2858b8}
@media(prefers-color-scheme:dark){:root{--t:#ececec;--k:#17171a;--h:#a0a0a8;--r:#34343a;--p:#ff8a80;--pb:#3a1f1d;--v:#7fd19a;--a:#8ab4ff}}
*{box-sizing:border-box}body{margin:0;background:var(--k);color:var(--t);font:18px/1.55 -apple-system,system-ui,"Helvetica Neue",sans-serif;-webkit-text-size-adjust:100%}
main{max-width:34rem;margin:0 auto;padding:16px 16px 56px}h1{font-size:1.5rem;line-height:1.25;margin:.4em 0}h2{font-size:1.25rem;margin:1.8em 0 .3em;border-top:2px solid var(--r);padding-top:.8em}
h3{font-size:1.05rem;margin:1.1em 0 .2em}a{color:var(--a)}.pieni{font-size:.82rem;color:var(--h)}ul.toc{list-style:none;padding:0;margin:.4em 0}ul.toc li{padding:.45em 0;border-bottom:1px solid var(--r)}
.osa{display:inline-block;margin:1.1em 0 .3em;padding:.12em .6em;font-size:.82rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#fff;background:var(--a);border-radius:6px}\n.osa.ei-pala{background:var(--h)}.osa+.ok,.osa+.ei-aanta{margin-left:.5em}
.pala{margin:.25em 0 .9em;padding:.1em 0 .1em .8em;border-left:4px solid var(--v)}.pala.ei{border-left-color:var(--p);background:var(--pb);padding-right:.5em}
.pala .n{font-size:.78rem;color:var(--h)}.ei-aanta{color:var(--p);font-weight:700;font-size:.78rem}.ok{color:var(--v);font-size:.78rem}.tag{font-size:.7rem;border:1px solid var(--r);border-radius:6px;padding:0 .4em;margin-left:.3em;color:var(--h)}
footer{margin-top:3em;font-size:.75rem;color:var(--h);border-top:1px solid var(--r);padding-top:.8em;word-break:break-word}.puuttuu{color:var(--p);font-weight:700}p{margin:.3em 0}`;

function lukuSana(l) { return `${l.nostoja} nostoa · ${l.paloja} palaa · <span class="${l.puuttuu ? 'puuttuu' : 'ok'}">ääntä puuttuu ${l.puuttuu}</span>`; }
function osaOtsikko(j, i, jaksoNro) {
  if (j.osa === 'nimi') return 'Nimi (kertoja)';
  if (j.osa === 'esittely') return 'Esittely (kertoja)';
  if (j.aani === 'isoisa') return 'Isoisä';
  const laji = { tapahtuma: 'tapahtuma', kaanne: 'käänne', tanaan: 'tänään', koukku: 'koukku' }[j.osa] ?? j.osa ?? '';
  return `Jakso ${jaksoNro}${laji ? ' · ' + laji : ''}`;
}
function palaHtml(p, nro, nimike) {
  const ei = !p.aani;
  const merkki = ei ? '<span class="ei-aanta">ei ääntä</span>' : `<span class="ok">ääni: ${p.aani === 'oma' ? 'oma tiedosto' : 'valmis luenta'}</span>`;
  const kappaleet = String(p.teksti).split(/\n{2,}/).map((x) => `<p>${esc(x)}</p>`).join('');
  return `<div class="pala${ei ? ' ei' : ''}"><div class="n">${nimike ? esc(nimike) + ' · ' : ''}pala ${nro} · ${merkki}</div>${kappaleet}</div>`;
}
function nostoHtml(n, osioId) {
  const l = n.palat.length;
  const merkit = [TYYPPI[n.paketti] ? (n.jaksollinen ? 'jaksollinen' : TYYPPI[n.paketti]) : n.paketti];
  if (n.uusiMalli) merkit.push('uusi malli');
  if (osioId === 'pariisi' && kortinNosto(n)) merkit.push('äänityskortin joukko');
  let s = `<h2 id="${esc(sivuId(n.paketti + '-' + n.kohde))}">${esc(n.nimi)}</h2><div class="pieni">${merkit.map((m) => `<span class="tag">${esc(m)}</span>`).join('')} · ${l} palaa · <span class="${n.puuttuu ? 'puuttuu' : 'ok'}">ääntä puuttuu ${n.puuttuu}/${l}</span>${n.tiedot.otsikko ? '<br>' + esc(n.tiedot.otsikko) : ''}</div>`;
  const jaksot = n.tiedot.jaksot;
  if (jaksot) {
    // jaksollinen: osat järjestyksessä (nimi, esittely, isoisä, jaksot); pelin palat = jaksot ilman nimi/esittely/isoisä
    let nro = 0, jn = 0, pi = 0;
    for (const j of jaksot) {
      if (!j || tyhja(j.teksti)) continue;
      const pelissa = !UUSI_OSA(j);
      if (pelissa) jn++;
      const osaAani = n.osaAani?.get(j);
      s += `<div class="osa${pelissa ? '' : ' ei-pala'}">${esc(osaOtsikko(j, nro, jn))}${pelissa ? '' : ' · kuuluu pelissä ennen jaksoja'}</div>${pelissa ? '' : ` <span class="${osaAani ? 'ok' : 'ei-aanta'}">${osaAani ? 'ääni: oma tiedosto' : 'ei ääntä'}</span>`}`;
      if (pelissa) { const p = n.palat[pi++]; s += p && n.palat.length === jaksot.filter((x) => x && !tyhja(x.teksti) && !UUSI_OSA(x)).length ? palaHtml(p, pi, null) : `<p>${esc(j.teksti)}</p>`; }
      else s += `<p>${esc(j.teksti)}</p>`;
      nro++;
    }
    if (pi < n.palat.length) for (; pi < n.palat.length; pi++) s += palaHtml(n.palat[pi], pi + 1, null);
  } else n.palat.forEach((p, i) => { s += palaHtml(p, i + 1, null); });
  return s;
}

mkdirSync(ULOS, { recursive: true });
for (const f of readdirSync(ULOS)) if (/\.html$/.test(f)) rmSync(join(ULOS, f));
writeFileSync(join(ULOS, 'tyyli.css'), CSS);
for (const o of kaikkiOsiot) {
  const l = lukuOsio(o);
  const toc = o.nostot.map((n) => `<li><a href="#${esc(sivuId(n.paketti + '-' + n.kohde))}">${esc(n.nimi)}</a> <span class="pieni">· ${n.palat.length} palaa${n.puuttuu ? ` · <span class="puuttuu">ei ääntä ${n.puuttuu}</span>` : ''}</span></li>`).join('');
  const uusiToc = o.nostot.filter((n) => n.uusiMalli);
  const ryhmaToc = VAIN ? `${uusiToc.length ? `<h2>Uuden mallin nostot (${uusiToc.length})</h2><p class="pieni">Nimi → esittely → isoisän lause → jaksot.</p><ul class="toc">${uusiToc.map((n) => `<li><a href="#${esc(sivuId(n.paketti + '-' + n.kohde))}">${esc(n.nimi)}</a> <span class="pieni">· ${n.palat.length} palaa${n.puuttuu ? ` · <span class="puuttuu">ei ääntä ${n.puuttuu}</span>` : ''}</span></li>`).join('')}</ul><h2>Kaikki nostot (${o.nostot.length})</h2>` : ''}` : '';
  const ylos = VAIN ? '' : '<p><a href="index.html">← Sisällysluettelo</a></p>';
  writeFileSync(join(ULOS, VAIN ? 'index.html' : tunnus(o.id)), sivu(VAIN ? `${o.nimi}: nostojen tekstit` : `${o.nimi}: nostot`, `${ylos}<h1>${esc(o.nimi)}${VAIN ? ': nostojen tekstit' : ''}</h1><p class="pieni">${lukuSana(l)}</p>${VAIN ? '<p class="pieni">Kappaleet ovat täsmälleen niin kuin peli lukee ne ääneen. Punainen pala = ääntä ei vielä ole.</p>' : ''}${ryhmaToc}<ul class="toc">${toc}</ul>${o.nostot.map((n) => nostoHtml(n, o.id)).join('')}`));
}
if (VAIN) { console.log(`nostosivu (vain ${VAIN}): ${kaikkiOsiot[0].nostot.length} nostoa, ${lukuOsio(kaikkiOsiot[0]).paloja} palaa, ääntä puuttuu ${lukuOsio(kaikkiOsiot[0]).puuttuu}; uuden mallin nostoja ${kaikkiOsiot[0].nostot.filter((n) => n.uusiMalli).length} → ${ULOS}`); if (tmp) rmSync(tmp, { recursive: true, force: true }); process.exit(0); }
const uudet = nostot.filter((n) => n.uusiMalli);
const kokonais = (osList) => osList.reduce((a, o) => { const l = lukuOsio(o); return { nostoja: a.nostoja + l.nostoja, paloja: a.paloja + l.paloja, puuttuu: a.puuttuu + l.puuttuu }; }, { nostoja: 0, paloja: 0, puuttuu: 0 });
const yht = kokonais(kaikkiOsiot);
const rivi = (o) => `<li><a href="${tunnus(o.id)}">${esc(o.nimi)}</a><br><span class="pieni">${lukuSana(lukuOsio(o))}</span></li>`;
const uusiHtml = uudet.length ? `<h2>Uuden mallin nostot (${uudet.length})</h2><p class="pieni">Nimi → esittely → isoisän lause → jaksot.</p><ul class="toc">${uudet.map((n) => { const o = kaikkiOsiot.find((x) => x.nostot.includes(n)); return `<li><a href="${tunnus(o.id)}#${esc(sivuId(n.paketti + '-' + n.kohde))}">${esc(n.nimi)}</a> <span class="pieni">· ${esc(o.nimi)} · ${n.palat.length} palaa${n.puuttuu ? ` · <span class="puuttuu">ei ääntä ${n.puuttuu}</span>` : ''}</span></li>`; }).join('')}</ul>` : '';
writeFileSync(join(ULOS, 'index.html'), sivu('Nostojen tekstit', `<h1>Nostojen tekstit</h1><p>${lukuSana(yht)}. Kappaleet ovat täsmälleen niin kuin peli lukee ne ääneen. Punainen pala = ääntä ei vielä ole.</p>${uusiHtml}<h2>Kaupungit (${kaupOsiot.length})</h2><ul class="toc">${kaupOsiot.map(rivi).join('')}</ul><h2>Maat (${maaOsiot.length})</h2><ul class="toc">${maaOsiot.map(rivi).join('')}</ul>`));

// tarkistusluvut
const raportti = { koottu: pvm, sha, manifesti: man ? manLahde : null, nostoja: nostot.length, tuplia, paloja: yht.paloja, puuttuu: yht.puuttuu, uusiMalli: uudet.map((n) => `${n.maa || n.kaupunki}:${n.nimi}`),
  osiot: kaikkiOsiot.map((o) => ({ id: o.id, nimi: o.nimi, laji: o.laji, ...lukuOsio(o) })),
  pariisinKortinJoukko: nostot.filter((n) => (n.kaupunki === 'pariisi') && kortinNosto(n)).map((n) => ({ nimi: n.nimi, paloja: n.palat.length, puuttuu: n.puuttuu })) };
if (opt('--tarkistus')) writeFileSync(opt('--tarkistus'), JSON.stringify(raportti, null, 1));
console.log(`nostosivu: ${nostot.length} nostoa (tuplia pois ${tuplia}), ${yht.paloja} palaa, ääntä puuttuu ${yht.puuttuu}; osioita ${kaikkiOsiot.length} (kaupunkeja ${kaupOsiot.length}, maita ${maaOsiot.length}); uuden mallin nostoja ${uudet.length} → ${ULOS}`);
if (tmp) rmSync(tmp, { recursive: true, force: true });
