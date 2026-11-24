#!/usr/bin/env node
/*
 * REFERENSSI — referenssitaulu ja rinnakkaiskuva komennolla (RT1, KK 23.11.2026, P-261123-64).
 *
 * Tavoite: oikea valokuva ja pelikuva vierekkäin ilman käsin haettuja tai liitettyjä kuvia.
 * Jatkaa tiedostoa tools/hae-viitekuvat.mjs (lisenssisuodatin, tiedoston arviointi, vaihdettava siirto);
 * tämä tiedosto on sen komentorivi ja taulumuoto, ei toinen hakutyökalu.
 *
 *   node tools/referenssi.mjs ehdota <taso>/<laji> "<hakusanat tai Category:…>" [--n 8]
 *   node tools/referenssi.mjs lisaa <taso>/<laji> "File:…" --rooli <rooli> [--ruutu x,y,w,h]
 *   node tools/referenssi.mjs ruutu <taso>/<laji> k<n> x,y,w,h
 *   node tools/referenssi.mjs taulu <taso>/<laji>
 *   node tools/referenssi.mjs rinnakkain <taso>/<laji> <pelikuva> --peliruutu x,y,w,h [--kuva k<n>] [--ulos polku] [--kohde-valo px --kohde-peli px]
 *   node tools/referenssi.mjs vastaa <taso>/<laji> <tehtäväkansio>
 *   node tools/referenssi.mjs kattavuus <kaupunki> [--kortti <pariisi.json>]
 *
 * Roolit: edestä, sivulta, yksityiskohta, kadulla-10, kadulla-30, yleiskuva.
 * Tekstit (taulu.json, LAHTEET.tsv, TAULU.md) docs/referenssit/<taso>/<laji>/ (gittiin);
 * kuvat /Users/Shared/Claude/referenssit/<taso>/<laji>/ (EI gittiin; pidempi sivu enintään 1600 px).
 * Ympäristö: REFERENSSIT_KUVAT, REFERENSSIT_TEKSTIT (testit ja siirrot).
 *
 * VERKKO (kortti lisenssit-ja-lataukset 5–6): KAIKKI pyynnöt kulkevat yhden oven, tools/hae-robots.py, kautta:
 * robots.txt luetaan ennen jokaista uutta osoitetta, väli samalle palvelimelle ≥ 8 s, peräkkäin, tunniste
 * ilman sähköpostia (oven oma; Wikimedian https-pyynnöissä yhteysosoite, omistaja 20.48). Wikimedian rajapinta /w/api.php kulkee ovesta lipulla --wikimedia-rajapinta.
 * 429 ja 5xx: odotus (30, 60, 120, 240, 480 s) ja uusi yritys. Jokainen vastaus ja jokainen kuva tallennetaan
 * välimuistiin, joten toinen ajo ei tee verkkopyyntöjä; jokainen oikea pyyntö kirjataan tiedostoon
 * <kuvajuuri>/pyynnot.log (toisen ajon jälkeen rivejä ei ole lisää).
 */
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import {
  existsSync, mkdirSync, readFileSync, writeFileSync, appendFileSync, renameSync, rmSync, readdirSync,
} from 'node:fs';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { arvioiTiedosto, asetaSiirto } from './hae-viitekuvat.mjs';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');
const ROBOTS = join(REPO, 'tools', 'hae-robots.py');
const COMMONS = 'https://commons.wikimedia.org/w/api.php';

export const KUVAN_PITKA_SIVU = 1600;
export const ARKIN_LEVEYS = 1000;
export const ROOLIT = ['edestä', 'sivulta', 'yksityiskohta', 'kadulla-10', 'kadulla-30', 'yleiskuva'];
const ROOLI_ALIAS = { edesta: 'edestä' };
export const ODOTUKSET_S = [30, 60, 120, 240, 480];

/* ------------------------------------------------------------------ */
/* Konteksti ja verkko-ovi                                              */
/* ------------------------------------------------------------------ */

/** Oikea ovi: python3 -I tools/hae-robots.py <url> <ulos> [--wikimedia-rajapinta]. Palauttaa { ok, viesti }. */
export function robotsOvi(url, ulos, { wmf = false } = {}) {
  const arg = ['-I', ROBOTS, url, ulos];
  if (wmf) arg.push('--wikimedia-rajapinta');
  const r = spawnSync('python3', arg, { encoding: 'utf8', timeout: 15 * 60 * 1000 });
  const viesti = String(r.stdout || r.stderr || `ei vastausta (${r.error?.message ?? r.status})`).trim().split('\n').pop();
  return { ok: r.status === 0, viesti };
}

export function luoKonteksti(o = {}) {
  return {
    kuvat: o.kuvajuuri ?? process.env.REFERENSSIT_KUVAT ?? '/Users/Shared/Claude/referenssit',
    tekstit: o.tekstijuuri ?? process.env.REFERENSSIT_TEKSTIT ?? join(REPO, 'docs', 'referenssit'),
    ovi: o.ovi ?? robotsOvi,
    odota: o.odota ?? ((ms) => new Promise((r) => { setTimeout(r, ms); })),
    odotukset: o.odotukset ?? (process.env.REFERENSSIT_UUSINNAT === '0' ? [] : ODOTUKSET_S),   // 0 = ei uusintoja (KK 20.44)
    tama: o.tama ?? (() => new Date()),
    log: o.log ?? ((rivi) => console.log(rivi)),
    pyyntoja: 0,
  };
}

const sha1 = (t) => createHash('sha1').update(t).digest('hex');
const sha256 = (b) => createHash('sha256').update(b).digest('hex');

/** Yksi oikea verkkohaku oven kautta; 429 ja 5xx → odotus ja uusi yritys; kielto ja muu virhe → poikkeus. */
async function hae(ctx, url, ulos) {
  mkdirSync(dirname(ulos), { recursive: true });
  const osa = `${ulos}.osa`;
  const wmf = /\/w\/api\.php\?/.test(url);
  for (let y = 0; ; y += 1) {
    const r = await ctx.ovi(url, osa, { wmf });
    ctx.pyyntoja += 1;
    mkdirSync(ctx.kuvat, { recursive: true });
    appendFileSync(join(ctx.kuvat, 'pyynnot.log'), `${ctx.tama().toISOString()} ${url} :: ${r.viesti}\n`);
    if (r.ok) { renameSync(osa, ulos); return; }
    rmSync(osa, { force: true });
    const uudelleen = /HTTP (429|5\d\d)/.test(r.viesti);
    if (!uudelleen || y >= ctx.odotukset.length) throw new Error(`haku epäonnistui: ${r.viesti} (${url})`);
    const ra = Number(/Retry-After (\d+)/.exec(r.viesti)?.[1] ?? 0);   // palvelimen oma odotus ensin, jos se on pidempi
    const odotus = Math.max(ctx.odotukset[y], Math.min(ra, 3600));
    ctx.log(`# ${r.viesti}: odotetaan ${odotus} s ja yritetään uudelleen (${y + 1}/${ctx.odotukset.length})`);
    await ctx.odota(odotus * 1000);
  }
}

/** Rajapinnan vastaus välimuistista; vain puuttuva haetaan. */
async function jsonHaku(ctx, url) {
  const p = join(ctx.kuvat, '_valimuisti', `${sha1(url)}.json`);
  if (!existsSync(p)) await hae(ctx, url, p);
  try { return JSON.parse(readFileSync(p, 'utf8')); } catch {
    rmSync(p, { force: true });
    throw new Error(`rajapinta ei antanut JSONia: ${url}`);
  }
}

/** Kuva välimuistista tai verkosta annettuun polkuun. */
async function kuvaHaku(ctx, url, polku) {
  if (!existsSync(polku)) await hae(ctx, url, polku);
  return readFileSync(polku);
}

/** Kytkee hae-viitekuvat.mjs:n oman haun samaan oveen (ei rinnakkaista verkkopolkua). */
export function kytkeSiirto(ctx) {
  asetaSiirto({
    json: (u) => jsonHaku(ctx, u),
    tavut: async (u) => ({
      puskuri: await kuvaHaku(ctx, u, join(ctx.kuvat, '_valimuisti', `${sha1(u)}.bin`)),
      tyyppi: 'image/jpeg',
    }),
  });
}

/* ------------------------------------------------------------------ */
/* Taulun tiedostot                                                     */
/* ------------------------------------------------------------------ */

function tauluTunnus(t) {
  if (!/^[a-z0-9-]+\/[a-z0-9-]+$/.test(t ?? '')) throw new Error(`taulun tunnus muotoa <taso>/<laji>, esim. pariisi/pollari (annettu: ${t})`);
  return t;
}
const tekstiKansio = (ctx, t) => join(ctx.tekstit, tauluTunnus(t));
const kuvaKansio = (ctx, t) => join(ctx.kuvat, tauluTunnus(t));

function uusiTaulu(t) {
  const [taso, laji] = t.split('/');
  return {
    taso, laji, nimi: laji, suoja: '', tuntomerkit: [], mitat: [], varit: [], kuluma: [], sijoitus: [],
    kuvat: [], pelipaikka: null, kortti: null, ei_tiedeta: [], hyvaksytty: null,
  };
}

export function lueTaulu(ctx, t, { luo = false } = {}) {
  const p = join(tekstiKansio(ctx, t), 'taulu.json');
  if (!existsSync(p)) {
    if (luo) return uusiTaulu(t);
    throw new Error(`taulua ei ole: ${p} (aloita: referenssi lisaa ${t} "File:…" --rooli edestä)`);
  }
  return JSON.parse(readFileSync(p, 'utf8'));
}

export function kirjoitaTaulu(ctx, t, taulu) {
  const kansio = tekstiKansio(ctx, t);
  mkdirSync(kansio, { recursive: true });
  writeFileSync(join(kansio, 'taulu.json'), `${JSON.stringify(taulu, null, 2)}\n`);
  const rivit = ['id\ttiedosto\trooli\ttekija\tlisenssi\tlahdesivu\thaettu\tsha256'];
  for (const k of taulu.kuvat) {
    rivit.push([k.id, k.tiedosto, k.rooli, k.tekija, k.lisenssi, k.lahdesivu, k.haettu, k.sha256]
      .map((x) => String(x ?? '').replace(/[\t\n]+/g, ' ')).join('\t'));
  }
  writeFileSync(join(kansio, 'LAHTEET.tsv'), `${rivit.join('\n')}\n`);
}

/* ------------------------------------------------------------------ */
/* Kuvien ja tekstien piirto                                            */
/* ------------------------------------------------------------------ */

const xml = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const lyhenna = (s, n) => (String(s).length > n ? `${String(s).slice(0, n - 1)}…` : String(s));
const FONTTI = 'Helvetica Neue, Helvetica, Arial, sans-serif';

/** Tekstirivit SVG:ksi: [{ x, y, teksti, koko, lihava, vari }] → kuva w×h. */
function tekstiKerros(w, h, rivit) {
  const sisus = rivit.map((r) => `<text x="${r.x}" y="${r.y}" font-family="${FONTTI}" font-size="${r.koko ?? 14}"`
    + ` font-weight="${r.lihava ? 700 : 400}" fill="${r.vari ?? '#222'}">${xml(r.teksti)}</text>`).join('');
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${sisus}</svg>`);
}

async function sovita(puskuri, w, h) {
  return sharp(puskuri).resize(w, h, { fit: 'contain', background: '#e6e3dc' }).flatten({ background: '#e6e3dc' }).jpeg({ quality: 88 }).toBuffer();
}

/** Laatoitettu arkki: kuvat 3 sarakkeeseen, alla kaksi tekstiriviä. Palauttaa PNG-puskurin (leveys ≤ 1000). */
async function arkki(otsikko, laatat, sarakkeita = 3, laatanLeveys = 320, kuvanKorkeus = 240) {
  const tekstia = 62;
  const rivejä = Math.ceil(laatat.length / sarakkeita);
  const ylä = 40;
  const W = sarakkeita * laatanLeveys;
  const H = ylä + rivejä * (kuvanKorkeus + tekstia);
  const osat = [];
  const tekstit = [{ x: 10, y: 27, teksti: otsikko, koko: 18, lihava: true }];
  for (let i = 0; i < laatat.length; i += 1) {
    const x = (i % sarakkeita) * laatanLeveys;
    const y = ylä + Math.floor(i / sarakkeita) * (kuvanKorkeus + tekstia);
    osat.push({ input: await sovita(laatat[i].kuva, laatanLeveys - 4, kuvanKorkeus), left: x + 2, top: y });
    laatat[i].rivit.forEach((teksti, j) => tekstit.push({ x: x + 8, y: y + kuvanKorkeus + 18 + j * 17, teksti: lyhenna(teksti, 48), koko: j === 0 ? 14 : 12, lihava: j === 0 }));
  }
  osat.push({ input: tekstiKerros(W, H, tekstit), left: 0, top: 0 });
  return sharp({ create: { width: W, height: H, channels: 3, background: '#fbfaf7' } }).composite(osat).png().toBuffer();
}

/* ------------------------------------------------------------------ */
/* Komento: ehdota                                                      */
/* ------------------------------------------------------------------ */

const kuvaTiedot = (leveys) => `&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=${leveys}&iiurlheight=${leveys}`;

function hakuUrl(haku, raja, leveys) {
  if (/^Category:/i.test(haku)) {
    return `${COMMONS}?action=query&format=json&generator=categorymembers&gcmtitle=${encodeURIComponent(haku)}&gcmtype=file&gcmlimit=${raja}${kuvaTiedot(leveys)}`;
  }
  return `${COMMONS}?action=query&format=json&generator=search&gsrsearch=${encodeURIComponent(haku)}&gsrnamespace=6&gsrlimit=${raja}${kuvaTiedot(leveys)}`;
}

/** Valinnan järjestys: nykykuva ensin, eri tekijät ennen samojen toistoa, sitten tarkkuus. */
function jarjesta(ehdokkaat, n) {
  const pisteet = (k) => [k.vuosi === null ? 1 : (k.vuosi >= 2000 ? 2 : 0), k.leveys * k.korkeus];
  const lajiteltu = [...ehdokkaat].sort((a, b) => {
    const [pa, pb] = [pisteet(a), pisteet(b)];
    return pb[0] - pa[0] || pb[1] - pa[1];
  });
  const nahdyt = new Set();
  const valitut = [];
  for (const k of lajiteltu) {
    const t = k.tekija.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 24);
    if (nahdyt.has(t)) continue;
    nahdyt.add(t); valitut.push(k);
  }
  for (const k of lajiteltu) if (!valitut.includes(k)) valitut.push(k);
  return valitut.slice(0, n);
}

export async function ehdota(ctx, taulu, haku, { n = 8, vainLista = false } = {}) {
  const d = await jsonHaku(ctx, hakuUrl(haku, 50, 330));
  const sivut = Object.values(d?.query?.pages ?? {});
  const kelvolliset = [];
  const hylatyt = new Map();
  for (const s of sivut) {
    const { tietue, syy } = arvioiTiedosto(s);
    if (tietue) kelvolliset.push(tietue);
    else hylatyt.set(syy.replace(/\(.*\)/, '').trim(), (hylatyt.get(syy.replace(/\(.*\)/, '').trim()) ?? 0) + 1);
  }
  const valitut = jarjesta(kelvolliset, n);
  ctx.log(`# ehdokkaita: ${sivut.length}; kelvollisia: ${kelvolliset.length}; hylätty: ${[...hylatyt].map(([s, m]) => `${s} ×${m}`).join(', ') || '0'}`);
  const laatat = [];
  valitut.forEach((k, i) => {
    ctx.log(`${i + 1}. ${k.nimi} | ${k.leveys}x${k.korkeus} | ${k.vuosi ?? 'vuosi ?'} | ${k.lisenssi} | ${k.tekija}`);
  });
  if (vainLista) return { kelvollisia: kelvolliset.length, valitut, polku: null };   // ei kuvien latausta
  for (let i = 0; i < valitut.length; i += 1) {
    const k = valitut[i];
    const kuva = await kuvaHaku(ctx, k.alkuperainen ?? k.lataus, join(ctx.kuvat, '_ehdokkaat', `${sha1(k.nimi)}.jpg`));
    laatat.push({ kuva, rivit: [`${i + 1}. ${k.nimi.replace(/^File:/, '')}`, `${k.tekija} · ${k.lisenssi}`, `${k.leveys}x${k.korkeus} · ${k.vuosi ?? '?'}`] });
  }
  let polku = null;
  if (laatat.length) {
    polku = join(kuvaKansio(ctx, taulu), 'ehdokkaat.png');
    mkdirSync(dirname(polku), { recursive: true });
    writeFileSync(polku, await arkki(`Ehdokkaat: ${taulu} — ${haku}`, laatat, 4, 250, 190));
    ctx.log(`# valinta-arkki: ${polku}`);
  }
  return { kelvollisia: kelvolliset.length, valitut, polku };
}

/* ------------------------------------------------------------------ */
/* Komento: lisaa                                                       */
/* ------------------------------------------------------------------ */

const slug = (s) => String(s).replace(/^File:/, '').replace(/\.[a-z0-9]+$/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48);

function jasennaRuutu(teksti) {
  const a = String(teksti).split(',').map(Number);
  if (a.length !== 4 || a.some((x) => !Number.isFinite(x)) || a[2] <= 0 || a[3] <= 0) throw new Error(`ruutu muotoa x,y,w,h (annettu: ${teksti})`);
  return { x: a[0], y: a[1], w: a[2], h: a[3] };
}

export async function lisaa(ctx, tunnus, otsikko, { rooli, ruutu } = {}) {
  const r = ROOLI_ALIAS[rooli] ?? rooli;
  if (!ROOLIT.includes(r)) throw new Error(`rooli puuttuu tai outo: ${rooli} (${ROOLIT.join(', ')})`);
  const nimi = /^File:/i.test(otsikko) ? otsikko.replace(/^file:/i, 'File:') : `File:${otsikko}`;
  const taulu = lueTaulu(ctx, tunnus, { luo: true });
  const vanha = taulu.kuvat.find((k) => k.tiedosto_commons === nimi);
  if (vanha) { ctx.log(`# ${vanha.id} on jo taulussa (${nimi}); ei verkkoa`); return vanha; }
  // Lisenssi ja tekijä rajapinnasta ENNEN kuvan latausta: hylätty kuva ei koskaan lataudu.
  const url = `${COMMONS}?action=query&format=json&titles=${encodeURIComponent(nimi)}${kuvaTiedot(KUVAN_PITKA_SIVU)}`;
  const d = await jsonHaku(ctx, url);
  const sivu = Object.values(d?.query?.pages ?? {})[0];
  if (!sivu || sivu.missing !== undefined) throw new Error(`HYLÄTTY: tiedostoa ei löydy Commonsista: ${nimi}`);
  const { tietue, syy } = arvioiTiedosto(sivu);
  if (!tietue) throw new Error(`HYLÄTTY: ${nimi}: ${syy}`);
  const id = `k${taulu.kuvat.length + 1}`;
  const tiedosto = `${id}-${slug(nimi)}.jpg`;
  const polku = join(kuvaKansio(ctx, tunnus), tiedosto);
  const raaka = await kuvaHaku(ctx, tietue.alkuperainen ?? tietue.lataus, join(ctx.kuvat, '_valimuisti', `${sha1(tietue.alkuperainen ?? tietue.lataus)}.bin`));
  const kuva = await sharp(raaka).rotate().resize({ width: KUVAN_PITKA_SIVU, height: KUVAN_PITKA_SIVU, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 90 }).toBuffer();
  mkdirSync(dirname(polku), { recursive: true });
  writeFileSync(polku, kuva);
  const meta = await sharp(kuva).metadata();
  const kirjaus = {
    id, tiedosto, rooli: r, tiedosto_commons: nimi, lahdesivu: tietue.sivu, tekija: tietue.tekija, lisenssi: tietue.lisenssi,
    haettu: ctx.tama().toISOString().slice(0, 10), sha256: sha256(kuva), kuvausetaisyys_m: null,
    kohteen_ruutu: ruutu ? jasennaRuutu(ruutu) : null, paikka: null, suunta: null, leveys: meta.width, korkeus: meta.height,
  };
  taulu.kuvat.push(kirjaus);
  kirjoitaTaulu(ctx, tunnus, taulu);
  ctx.log(`# lisätty ${id}: ${tiedosto} (${meta.width}x${meta.height}) | ${tietue.lisenssi} | ${tietue.tekija}`);
  return kirjaus;
}

export function asetaRuutu(ctx, tunnus, kuvaId, ruutu) {
  const taulu = lueTaulu(ctx, tunnus);
  const k = taulu.kuvat.find((x) => x.id === kuvaId);
  if (!k) throw new Error(`kuvaa ${kuvaId} ei ole taulussa ${tunnus}`);
  k.kohteen_ruutu = jasennaRuutu(ruutu);
  kirjoitaTaulu(ctx, tunnus, taulu);
  return k;
}

/* ------------------------------------------------------------------ */
/* Komento: taulu                                                       */
/* ------------------------------------------------------------------ */

export const KYSYMYKSET = [
  'K1 Näkyykö jokainen taulun tuntomerkki pelikuvassa sille merkityltä etäisyydeltä? (KYLLÄ tai EI merkeittäin)',
  'K2 Ovatko kortin päämitat taulun mitoissa ±5 % ja korkeuden ja leveyden suhde ±10 %? (työkalu laskee: referenssi vastaa)',
  'K3 Onko kortin väri taulun värissä (enintään 10 ΔE) ja näyttävätkö sävyt rinnakkain samoilta? (työkalu laskee: referenssi vastaa)',
  'K4 Näyttääkö pinta 3 m:stä oikealta aineelta, ja onko osassa aukkoja ja syvyyttä siellä, missä valokuvassa on?',
  'K5 Näkyykö vähintään yksi taulun kulumapiirre, ja eikö mikään kuvio toistu silmin nähden?',
  'K6 Seisooko osa maassa (varjo koskettaa, ei rakoa), oikein päin ja taulun säännön mukaisella paikalla ±0,3 m?',
  'K7 Tunnistaako osan siluetista 30 m:stä?',
  'K8 (paikkataulu) Kuinka monta valokuvassa näkyvää lajia näkyy pelikuvassa? (x / n, tavoite vähintään 80 %; puuttuvat nimetään)',
  'K9 Mitkä ovat kolme suurinta eroa valokuvaan? (vapaa teksti tekijälle)',
];

export function skenaariorivi(taulu) {
  const p = taulu.pelipaikka;
  if (!p) return 'pelipaikka puuttuu (taulu.json: pelipaikka {lat, lon, suunta, nousu, silma})';
  return `komento maassa ${p.lat} ${p.lon} ${p.suunta} ${p.nousu ?? 0} ${p.silma ?? 1.6}`;
}

export function tauluMd(taulu) {
  const l = [`# TAULU: ${taulu.taso}/${taulu.laji} — ${taulu.nimi}`, '',
    `Suoja: ${taulu.suoja || '(ei merkitty)'} · hyväksytty: ${taulu.hyvaksytty ? (typeof taulu.hyvaksytty === 'string' ? taulu.hyvaksytty : `${taulu.hyvaksytty.kuka ?? 'KK'} ${taulu.hyvaksytty.paiva ?? ''}`.trim()) : 'EI VIELÄ'}`, ''];
  l.push('## Tuntomerkit');
  for (const t of taulu.tuntomerkit) l.push(`- ${t.teksti} (${t.etaisyys_m ?? '?'} m${t.pakollinen ? ', pakollinen' : ''}${t.kuva ? `, kuva ${t.kuva}` : ''})`);
  l.push('', '## Mitat');
  for (const m of taulu.mitat) l.push(`- ${m.nimi}: ${m.arvo} ${m.yksikko ?? ''} — ${m.lahde ?? 'LÄHDE PUUTTUU'}`);
  l.push('', '## Värit');
  for (const v of taulu.varit) l.push(`- ${v.nimi}: ${v.srgb ?? v.ral ?? '?'} — ${v.lahde ?? 'LÄHDE PUUTTUU'}`);
  l.push('', '## Kuluma');
  for (const k of taulu.kuluma) l.push(`- ${k}`);
  l.push('', '## Sijoitus');
  for (const s of taulu.sijoitus) l.push(`- ${typeof s === 'string' ? s : `${s.saanto} — ${s.lahde ?? 'LÄHDE PUUTTUU'}`}`);
  l.push('', '## Valokuvat');
  for (const k of taulu.kuvat) l.push(`- ${k.id} (${k.rooli}): ${k.tekija} · ${k.lisenssi} · ${k.lahdesivu}`);
  l.push('', '## Ei tiedetä');
  for (const e of taulu.ei_tiedeta) l.push(`- ${e}`);
  l.push('', '## Pelipaikka', skenaariorivi(taulu), '', '## Kysymykset (Tekijä ja Tarkastaja vastaavat toisistaan riippumatta)');
  for (const q of KYSYMYKSET) l.push(`- ${q}`);
  return `${l.join('\n')}\n`;
}

export async function tauluKomento(ctx, tunnus) {
  const taulu = lueTaulu(ctx, tunnus);
  if (!taulu.kuvat.length) throw new Error(`taulussa ${tunnus} ei ole valokuvia (referenssi lisaa …)`);
  const laatat = [];
  for (const k of taulu.kuvat) {
    laatat.push({
      kuva: readFileSync(join(kuvaKansio(ctx, tunnus), k.tiedosto)),
      rivit: [`${k.id} · ${k.rooli}`, `Tekijä: ${k.tekija}`, `Lisenssi: ${k.lisenssi}`],
    });
  }
  const polku = join(kuvaKansio(ctx, tunnus), 'arkki.png');
  writeFileSync(polku, await arkki(`${taulu.nimi} (${tunnus}): ${taulu.kuvat.length} valokuvaa`, laatat));
  const md = join(tekstiKansio(ctx, tunnus), 'TAULU.md');
  writeFileSync(md, tauluMd(taulu));
  ctx.log(`# arkki: ${polku}`);
  ctx.log(`# TAULU.md: ${md}`);
  ctx.log(`# skenaario: ${skenaariorivi(taulu)}`);
  KYSYMYKSET.forEach((q) => ctx.log(q));
  return { arkki: polku, md, kuvia: taulu.kuvat.length };
}

/* ------------------------------------------------------------------ */
/* Komento: rinnakkain                                                  */
/* ------------------------------------------------------------------ */

const PANEELI_L = 640;
const PANEELI_K = 800;
const OSAN_OSUUS = 0.62;

/** Paneeli, jossa osa on aina korkeudeltaan OSAN_OSUUS × paneelin korkeus ja keskellä. */
async function paneeli(kuvaPuskuri, ruutu, kohdeH = null) {
  const meta = await sharp(kuvaPuskuri).metadata();
  const s = (OSAN_OSUUS * PANEELI_K) / ruutu.h;
  if (s > 6) throw new Error(`osa on liian pieni kuvassa (${ruutu.h} px): suurennus ${s.toFixed(1)}×`);
  const cx = (ruutu.x + ruutu.w / 2) * s;
  const cy = (ruutu.y + ruutu.h / 2) * s;
  const vasen = Math.round(cx - PANEELI_L / 2);
  const ylos = Math.round(cy - PANEELI_K / 2);
  const sl = Math.max(0, vasen);
  const st = Math.max(0, ylos);
  const sr = Math.min(Math.round(meta.width * s), vasen + PANEELI_L);
  const sb = Math.min(Math.round(meta.height * s), ylos + PANEELI_K);
  const lahde = {
    left: Math.max(0, Math.floor(sl / s)), top: Math.max(0, Math.floor(st / s)),
  };
  lahde.width = Math.min(meta.width - lahde.left, Math.max(1, Math.ceil((sr - sl) / s)));
  lahde.height = Math.min(meta.height - lahde.top, Math.max(1, Math.ceil((sb - st) / s)));
  const leike = await sharp(kuvaPuskuri).extract(lahde).resize(sr - sl, sb - st, { fit: 'fill' }).toBuffer();
  const kuva = await sharp({ create: { width: PANEELI_L, height: PANEELI_K, channels: 3, background: '#e6e3dc' } })
    .composite([{ input: leike, left: sl - vasen, top: st - ylos }]).png().toBuffer();
  return { kuva, osanKorkeus: kohdeH === null ? null : kohdeH * s, suurennus: s };
}

export async function rinnakkain(ctx, tunnus, pelikuva, { peliruutu, kuvaId, ulos, kohdeValo, kohdePeli } = {}) {
  const taulu = lueTaulu(ctx, tunnus);
  const k = kuvaId ? taulu.kuvat.find((x) => x.id === kuvaId) : taulu.kuvat.find((x) => x.kohteen_ruutu);
  if (!k) throw new Error(kuvaId ? `kuvaa ${kuvaId} ei ole taulussa` : 'taulussa ei ole kuvaa, jonka kohteen_ruutu on asetettu (referenssi ruutu <taulu> k<n> x,y,w,h)');
  if (!k.kohteen_ruutu) throw new Error(`kuvalla ${k.id} ei ole kohteen_ruutua (referenssi ruutu ${tunnus} ${k.id} x,y,w,h)`);
  if (!peliruutu) throw new Error('--peliruutu x,y,w,h puuttuu: osan rajaus pelikuvassa (pikseleinä alkuperäisessä kuvassa)');
  const pr = jasennaRuutu(peliruutu);
  const kv = kohdeValo === undefined ? null : Number(kohdeValo);
  const kp = kohdePeli === undefined ? null : Number(kohdePeli);
  const valo = await paneeli(readFileSync(join(kuvaKansio(ctx, tunnus), k.tiedosto)), k.kohteen_ruutu, kv);
  const peli = await paneeli(readFileSync(pelikuva), pr, kp);
  // Ruudut skaalataan samaan paneelin korkeuteen, joten ruudun korkeus ei mittaa kohdetta. Ero lasketaan vain, kun kohteen oma korkeus (px alkuperäisessä kuvassa) on annettu.
  const ero = valo.osanKorkeus !== null && peli.osanKorkeus !== null ? Math.abs(valo.osanKorkeus - peli.osanKorkeus) / valo.osanKorkeus * 100 : null;
  const ala = 150;
  const vali = 8;
  const W = 2 * PANEELI_L + vali;
  const H = PANEELI_K + ala;
  const tekstit = [
    { x: 8, y: PANEELI_K + 24, teksti: `Valokuva ${k.id} (${k.rooli}): ${lyhenna(k.tekija, 50)} · ${k.lisenssi}`, koko: 14, lihava: true },
    { x: 8, y: PANEELI_K + 42, teksti: lyhenna(k.lahdesivu, 80), koko: 11, vari: '#555' },
    { x: PANEELI_L + vali + 8, y: PANEELI_K + 24, teksti: `Peli: ${basename(pelikuva)}`, koko: 14, lihava: true },
    { x: PANEELI_L + vali + 8, y: PANEELI_K + 42, teksti: `osa ${pr.w}×${pr.h} px, suurennus ${peli.suurennus.toFixed(2)}×`, koko: 11, vari: '#555' },
  ];
  const tiedot = [
    ...taulu.mitat.map((m) => `Mitta: ${m.nimi} ${m.arvo} ${m.yksikko ?? ''}`),
    ...taulu.tuntomerkit.map((t) => `Tuntomerkki (${t.etaisyys_m ?? '?'} m): ${t.teksti}`),
  ].slice(0, 6);
  tiedot.forEach((rivi, i) => tekstit.push({ x: 8, y: PANEELI_K + 68 + i * 14, teksti: lyhenna(rivi, 150), koko: 11 }));
  const taysi = await sharp({ create: { width: W, height: H, channels: 3, background: '#fbfaf7' } })
    .composite([{ input: valo.kuva, left: 0, top: 0 }, { input: peli.kuva, left: PANEELI_L + vali, top: 0 },
      { input: tekstiKerros(W, H, tekstit), left: 0, top: 0 }]).png().toBuffer();
  const polku = ulos ?? join(kuvaKansio(ctx, tunnus), `${taulu.laji}-rinnakkain.png`);
  mkdirSync(dirname(polku), { recursive: true });
  writeFileSync(polku, taysi);
  const katselu = polku.replace(/\.png$/, '-1000.png');
  writeFileSync(katselu, await sharp(taysi).resize({ width: ARKIN_LEVEYS }).png().toBuffer());
  ctx.log(`# rinnakkaiskuva: ${polku} (${W}x${H}); katselukopio ${katselu}`);
  ctx.log(ero === null
    ? '# osan korkeus: EI MITATTU (anna --kohde-valo <px> ja --kohde-peli <px>: kohteen korkeus alkuperäisissä kuvissa; ruutu rajattava tiukasti kohteen ympärille)'
    : `# osan korkeus paneelissa: valokuva ${valo.osanKorkeus.toFixed(0)} px, peli ${peli.osanKorkeus.toFixed(0)} px, ero ${ero.toFixed(1)} % (raja 10 %)${ero > 10 ? ' YLI RAJAN' : ''}`);
  return { polku, katselu, valo: valo.osanKorkeus, peli: peli.osanKorkeus, eroProsenttia: ero };
}

/* ------------------------------------------------------------------ */
/* Komento: vastaa (K2 ja K3 lasketaan; K1, K4–K9 pohjana)             */
/* ------------------------------------------------------------------ */

const METREINA = { mm: 0.001, cm: 0.01, m: 1 };
const hex = (h) => { const m = /^#?([0-9a-f]{6})$/i.exec(String(h ?? '')); return m ? [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16)) : null; };

function lab([r, g, b]) {
  const f = (c) => { const x = c / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; };
  const [R, G, B] = [f(r), f(g), f(b)];
  const X = (0.4124 * R + 0.3576 * G + 0.1805 * B) / 0.95047;
  const Y = 0.2126 * R + 0.7152 * G + 0.0722 * B;
  const Z = (0.0193 * R + 0.1192 * G + 0.9505 * B) / 1.08883;
  const g2 = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  return [116 * g2(Y) - 16, 500 * (g2(X) - g2(Y)), 200 * (g2(Y) - g2(Z))];
}
export const deltaE = (a, b) => Math.hypot(...lab(a).map((v, i) => v - lab(b)[i]));

export function laskeK2K3(taulu, korttiRivi) {
  const k = taulu.kortti ?? {};
  const mitat = korttiRivi?.mitat ?? {};
  const tulokset = {};
  let k2 = 'EI VOITU LASKEA: taulun mitoilla ei ole kortti_avainta tai kortin riviä';
  const vertailut = [];
  for (const m of taulu.mitat) {
    if (!m.kortti_avain || mitat[m.kortti_avain] === undefined || !Number.isFinite(Number(m.arvo))) continue;
    const t = Number(m.arvo) * (METREINA[m.yksikko] ?? 1);
    const c = Number(mitat[m.kortti_avain]) * (METREINA[k.yksikko ?? 'm'] ?? 1);
    vertailut.push({ nimi: m.nimi, avain: m.kortti_avain, taulu: t, kortti: c, eroPros: Math.abs(c - t) / t * 100 });
  }
  if (vertailut.length) {
    const korkeus = vertailut.find((v) => v.avain === 'korkeus' || /korkeus/.test(v.nimi));
    const leveys = vertailut.find((v) => v.avain === 'leveys' || /leveys|halkaisija/.test(v.nimi));
    const suhdeOk = korkeus && leveys && korkeus !== leveys
      ? Math.abs((korkeus.kortti / leveys.kortti) / (korkeus.taulu / leveys.taulu) - 1) * 100 <= 10 : null;
    const kaikkiOk = vertailut.every((v) => v.eroPros <= 5) && suhdeOk !== false;
    k2 = `${kaikkiOk ? 'KYLLÄ' : 'EI'} — ${vertailut.map((v) => `${v.nimi}: taulu ${v.taulu} m, kortti ${v.kortti} m, ero ${v.eroPros.toFixed(1)} %`).join('; ')}${suhdeOk === null ? '; suhde: ei molempia mittoja' : `; suhde ${suhdeOk ? 'OK' : 'yli ±10 %'}`}`;
  }
  tulokset.k2 = k2;
  let k3 = 'EI VOITU LASKEA: taulun väreillä ei ole srgb-arvoa tai kortin väriä (taulu.kortti.vari)';
  const ero = [];
  for (const v of taulu.varit) {
    const a = hex(v.srgb); const b = hex(k.vari?.[v.nimi]);
    if (a && b) ero.push({ nimi: v.nimi, de: deltaE(a, b) });
  }
  if (ero.length) k3 = `${ero.every((e) => e.de <= 10) ? 'KYLLÄ' : 'EI'} — ${ero.map((e) => `${e.nimi}: ΔE ${e.de.toFixed(1)}`).join('; ')} (raja 10)`;
  tulokset.k3 = k3;
  return tulokset;
}

export function haeKorttiRivi(korttiPolku, laji) {
  if (!korttiPolku || !existsSync(korttiPolku)) return null;
  const d = JSON.parse(readFileSync(korttiPolku, 'utf8'));
  return (d.kalusteet?.rivit ?? []).find((r) => r.laji === laji) ?? null;
}

function oletusKortti() {
  const ehdokkaat = [process.env.REFERENSSIT_KORTTI,
    ...['Matkakirja-proto', 'Matkakirja-proto-esikatselu'].map((n) => `/Users/Shared/Claude/proto-3d/${n}/Assets/Matkakirja/Kartta/Resources/tyyliperheet/kalusteet/pariisi.json`)];
  return ehdokkaat.find((p) => p && existsSync(p)) ?? null;
}

export function vastaa(ctx, tunnus, kansio, { kortti } = {}) {
  const taulu = lueTaulu(ctx, tunnus);
  const rivi = haeKorttiRivi(kortti ?? oletusKortti(), taulu.kortti?.laji);
  const t = laskeK2K3(taulu, rivi);
  const polku = join(kansio, `REFERENSSI-${taulu.laji}-vastaukset.md`);
  const tekstit = [`# Vastaukset: ${tunnus} (${taulu.nimi})`, '',
    `Täytä tekijänä ja tarkastajana erikseen. Rinnakkaiskuva: ${taulu.laji}-rinnakkain.png (täysikokoisena). Yksikin EI kohdissa K1–K6 = korjattava.`, '',
    'K1: KYLLÄ | EI — merkeittäin: ' + taulu.tuntomerkit.map((m, i) => `${i + 1} …`).join(', '),
    `K2: ${t.k2}`, `K3: ${t.k3}`,
    'K4: KYLLÄ | EI — ', 'K5: KYLLÄ | EI — ', 'K6: KYLLÄ | EI — ', 'K7: KYLLÄ | EI — ',
    'K8: x / n — (vain paikkataulu)', 'K9: kolme suurinta eroa — '];
  mkdirSync(kansio, { recursive: true });
  writeFileSync(polku, `${tekstit.join('\n')}\n`);
  ctx.log(`# vastauspohja: ${polku}`);
  ctx.log(`K2: ${t.k2}`); ctx.log(`K3: ${t.k3}`);
  return { polku, ...t };
}

/* ------------------------------------------------------------------ */
/* Komento: kattavuus                                                   */
/* ------------------------------------------------------------------ */

export function kattavuus(ctx, kaupunki, { kortti } = {}) {
  const polku = kortti ?? oletusKortti();
  if (!polku || !existsSync(polku)) throw new Error('kaupunkikorttia ei löydy (--kortti <pariisi.json> tai REFERENSSIT_KORTTI)');
  const d = JSON.parse(readFileSync(polku, 'utf8'));
  const lajit = [...new Set((d.kalusteet?.rivit ?? []).map((r) => r.laji))];
  const hyvaksytyt = new Set();
  const kansio = join(ctx.tekstit, kaupunki);
  for (const t of [kaupunki, 'ranska']) {
    const juuri = join(ctx.tekstit, t);
    if (!existsSync(juuri)) continue;
    for (const laji of readdirSafe(juuri)) {
      const p = join(juuri, laji, 'taulu.json');
      if (!existsSync(p)) continue;
      const taulu = JSON.parse(readFileSync(p, 'utf8'));
      if (taulu.hyvaksytty && taulu.kortti?.laji) hyvaksytyt.add(taulu.kortti.laji);
    }
  }
  const puuttuu = lajit.filter((l) => !hyvaksytyt.has(l));
  ctx.log(`# kattavuus ${kaupunki}: ${lajit.length - puuttuu.length} / ${lajit.length} kortin lajilla on hyväksytty taulu (${kansio})`);
  if (puuttuu.length) ctx.log(`# ilman taulua: ${puuttuu.join(', ')}`);
  return { kaikki: lajit.length, katettu: lajit.length - puuttuu.length, puuttuu };
}

function readdirSafe(p) {
  try { return readdirSync(p); } catch { return []; }
}

/* ------------------------------------------------------------------ */
/* Komentorivi                                                          */
/* ------------------------------------------------------------------ */

function jasennaArgv(argv) {
  const lipuilla = {};
  const vapaat = [];
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i].startsWith('--')) { lipuilla[argv[i].slice(2)] = argv[i + 1]; i += 1; } else vapaat.push(argv[i]);
  }
  return { vapaat, lipuilla };
}

const KAYTTO = `käyttö:
  referenssi ehdota <taso>/<laji> "<hakusanat tai Category:…>" [--n 8] [--lista kyllä (vain luettelo, ei kuvien latausta)]
  referenssi lisaa <taso>/<laji> "File:…" --rooli <${ROOLIT.join('|')}> [--ruutu x,y,w,h]
  referenssi ruutu <taso>/<laji> k<n> x,y,w,h
  referenssi taulu <taso>/<laji>
  referenssi rinnakkain <taso>/<laji> <pelikuva> --peliruutu x,y,w,h [--kuva k<n>] [--ulos polku] [--kohde-valo px --kohde-peli px]
  referenssi vastaa <taso>/<laji> <tehtäväkansio> [--kortti pariisi.json]
  referenssi kattavuus <kaupunki> [--kortti pariisi.json]`;

export async function suorita(argv, ctx = luoKonteksti()) {
  const { vapaat: [kmd, ...a], lipuilla: l } = jasennaArgv(argv);
  kytkeSiirto(ctx);
  switch (kmd) {
    case 'ehdota': return ehdota(ctx, a[0], a[1], { n: Number(l.n ?? 8), vainLista: l.lista === 'kyllä' });
    case 'lisaa': return lisaa(ctx, a[0], a[1], { rooli: l.rooli, ruutu: l.ruutu });
    case 'ruutu': return asetaRuutu(ctx, a[0], a[1], a[2]);
    case 'taulu': return tauluKomento(ctx, a[0]);
    case 'rinnakkain': return rinnakkain(ctx, a[0], a[1], { peliruutu: l.peliruutu, kuvaId: l.kuva, ulos: l.ulos, kohdeValo: l['kohde-valo'], kohdePeli: l['kohde-peli'] });
    case 'vastaa': return vastaa(ctx, a[0], a[1], { kortti: l.kortti });
    case 'kattavuus': return kattavuus(ctx, a[0], { kortti: l.kortti });
    default: throw Object.assign(new Error(KAYTTO), { kaytto: true });
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  suorita(process.argv.slice(2)).catch((e) => {
    console.error(e.kaytto ? e.message : `VIRHE: ${e.message}`);
    process.exit(e.kaytto ? 2 : 1);
  });
}
