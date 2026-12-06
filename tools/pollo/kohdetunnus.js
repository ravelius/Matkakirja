/*
 * NAPAUTETTU KOHDE KARTAN TUNNUKSELLA (OMISTAJAN PÄÄTÖS 5.12.2026 klo 23.58, P-261205-19; KK:N PÄÄTÖS 6.12. 00.05: talon tunnus = A).
 *
 * Natiivi tunnistaa napautetun kohteen elävän kartan palasta (OpenFreeMap, sama joka kaupungissa): silta, joki, meri, katu ja puisto
 * omalla OSM-tunnuksellaan (osm), talo ehdokastunnuksin (ehdokkaat: pisteen lähellä olevat poi- ja building-kohteet, joiden tunnus on
 * palassa ehjä). Worker tekee niistä YHDEN Nominatimin lookup-haun (sama vuoro ≤ 1/s, UA ja välimuisti kuin nominatim.js; EI
 * Overpassia, kortti lisenssit-ja-lataukset 5–6) ääriviivoin ja extratageilla, ja valitsee:
 *   - talon: pienin pisteen sisältävä rakennus (building-tagi), muuten pienin pisteen sisältävä alue (≤ 1 km²),
 *   - valinnat (valintaruutu, M4): talon oma merkintä ensin, sitten muut pisteen sisältävät tai talon sisällä olevat kohteet, joilla on
 *     tietosanakirja-artikkeli (wikidata), järjestys kieliversioiden määrällä (Wikidatan sitelinks) ja tunnuksella; ≥ 2 → valintaruutu,
 *     enintään 4,
 *   - ääriviivan korostukseen (M5): talon ulkokehä [[lat, lon], …] ≤ 400 pistettä.
 * Välimuisti (M3): tunnuksella (osm) tai pisteruudulla (5 desimaalia) + ehdokkailla: isolaatin muisti + KV; tyhjä tulos 7 vrk;
 * virhe ja aikakatko (4 s) eivät tallennu, ja kutsuja palaa nykyiseen osoitehakuun (pelaajalle ei virhettä).
 * Data: © OpenStreetMap -tekijät, ODbL (kortin lähderivi kuten pistehaussa).
 */

import { NOMINATIM_OLETUS, UA, vuoro } from './nominatim.js';
import { haeJson } from './opas.js';

export const KOHDETUNNUS_VERSIO = 'k1';
const EHDOKKAITA_ENINTAAN = 12;
const VALINTOJA_ENINTAAN = 4;
const AARIVIIVA_ENINTAAN = 400;
const ALUE_ENINTAAN_M2 = 1_000_000;
const AIKAKATKO_MS = 4000;
const TYHJA_TTL_S = 7 * 24 * 60 * 60;
const muisti = new Map();

const MUISTI_ENINTAAN = 2000;
/** Isolaatin muisti rajattuna (TARKASTUS-0ec98cb6f H2): täynnä → vanhin pois. */
function muistiin(avain, tulos) {
  if (muisti.size >= MUISTI_ENINTAAN && !muisti.has(avain)) muisti.delete(muisti.keys().next().value);
  muisti.set(avain, tulos);
}

/** Testeille: isolaatin muisti tyhjäksi. */
export function tyhjennaKohdemuisti() { muisti.clear(); }

/** OSM-tunnus muotoon N/W/R + numero (esim. W201611261); muu → null. */
export function osmTunnus(s) {
  const m = /^([nwr])(\d{1,12})$/i.exec(String(s ?? '').trim());
  return m ? m[1].toUpperCase() + String(Number(m[2])) : null;
}

/** Natiivin ehdokastunnukset: kelvolliset, ainutkertaiset, enintään 12, järjestys säilyy (sama pala → sama lista). */
export function ehdokasLista(lista) {
  const ulos = [];
  for (const t of Array.isArray(lista) ? lista : []) {
    const o = osmTunnus(t);
    if (o && !ulos.includes(o)) ulos.push(o);
    if (ulos.length >= EHDOKKAITA_ENINTAAN) break;
  }
  return ulos;
}

/** GeoJSONin monikulmiot listana [ [ulkokehä, reikä…], … ], kehät [[lon, lat], …]. */
function monikulmiot(g) {
  if (g?.type === 'Polygon' && Array.isArray(g.coordinates)) return [g.coordinates];
  if (g?.type === 'MultiPolygon' && Array.isArray(g.coordinates)) return g.coordinates;
  return [];
}

function kehanSisalla(lat, lon, keha) {
  let sisalla = false;
  for (let i = 0, j = keha.length - 1; i < keha.length; j = i++) {
    const [xi, yi] = keha[i], [xj, yj] = keha[j];
    if ((yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) sisalla = !sisalla;
  }
  return sisalla;
}

/** Onko piste (lat, lon) monikulmion sisällä (reiät huomioiden)? */
export function pisteAlueessa(lat, lon, g) {
  return monikulmiot(g).some(([ulko, ...reiat]) => Array.isArray(ulko) && kehanSisalla(lat, lon, ulko)
    && !reiat.some((r) => kehanSisalla(lat, lon, r)));
}

function kehanAla(keha) {
  if (!Array.isArray(keha) || keha.length < 3) return 0;
  const lat0 = keha[0][1] * Math.PI / 180, mx = 111_320 * Math.cos(lat0), my = 110_540;
  let s = 0;
  for (let i = 0, j = keha.length - 1; i < keha.length; j = i++) s += (keha[j][0] * mx) * (keha[i][1] * my) - (keha[i][0] * mx) * (keha[j][1] * my);
  return Math.abs(s / 2);
}

/** Pinta-ala neliömetreinä (paikallinen tasoprojektio; riittää järjestykseen ja ylärajaan). */
export function alueenAla(g) {
  return monikulmiot(g).reduce((s, [ulko, ...reiat]) => s + kehanAla(ulko) - reiat.reduce((r, k) => r + kehanAla(k), 0), 0);
}

/** Suurimman monikulmion ulkokehä [[lat, lon], …] (6 desimaalia), harvennettu tasavälein enintään 400 pisteeseen. */
export function aariviiva(g, enintaan = AARIVIIVA_ENINTAAN) {
  let paras = null, ala = -1;
  for (const [ulko] of monikulmiot(g)) { const a = kehanAla(ulko); if (a > ala) { ala = a; paras = ulko; } }
  if (!paras || paras.length < 3) return null;
  const askel = Math.max(1, Math.ceil(paras.length / enintaan));
  const ulos = [];
  for (let i = 0; i < paras.length; i += askel) ulos.push([Number(paras[i][1].toFixed(6)), Number(paras[i][0].toFixed(6))]);
  return ulos;
}

/** Nominatimin lookup-rivi → kohde. */
export function kohdeRivista(d) {
  const tunnus = osmTunnus(`${String(d?.osm_type ?? '').charAt(0)}${d?.osm_id ?? ''}`);
  if (!tunnus) return null;
  const x = d.extratags ?? {};
  return {
    tunnus,
    nimi: String(d.name ?? '').trim() || null,
    wikidata: /^Q\d{1,12}$/.test(String(x.wikidata ?? '')) ? x.wikidata : null,
    wikipedia: x.wikipedia ? String(x.wikipedia) : null,
    rakennus: Boolean(x.building) || d.category === 'building',
    geojson: d.geojson ?? null,
    lat: Number(d.lat), lon: Number(d.lon),
  };
}

/**
 * Talo ja valinnat pisteelle (M3, M4). rivit = kohdeRivista-kohteet; kieliversiot = { Qid: sitelinkkien määrä } (puuttuva = 0).
 * Palauttaa { talo, valinnat } (talo null, jos mikään alue ei sisällä pistettä).
 */
export function valitseKohteet(rivit, lat, lon, kieliversiot = {}) {
  const alueet = rivit.filter((r) => monikulmiot(r.geojson).length && pisteAlueessa(lat, lon, r.geojson))
    .map((r) => ({ ...r, ala: alueenAla(r.geojson) })).filter((r) => r.ala > 0 && r.ala <= ALUE_ENINTAAN_M2);
  const pienin = (l) => l.slice().sort((a, b) => a.ala - b.ala || a.tunnus.localeCompare(b.tunnus))[0] ?? null;
  const talo = pienin(alueet.filter((r) => r.rakennus)) ?? pienin(alueet);
  if (!talo) return { talo: null, valinnat: [] };
  const sisalla = rivit.filter((r) => r.geojson?.type === 'Point' && Number.isFinite(r.lat) && pisteAlueessa(r.lat, r.lon, talo.geojson));
  const nahty = new Set(), muut = [];
  for (const r of [...alueet, ...sisalla]) {
    if (r.tunnus === talo.tunnus || !r.wikidata || r.wikidata === talo.wikidata || nahty.has(r.wikidata)) continue;
    nahty.add(r.wikidata);
    muut.push(r);
  }
  muut.sort((a, b) => (kieliversiot[b.wikidata] ?? 0) - (kieliversiot[a.wikidata] ?? 0) || a.tunnus.localeCompare(b.tunnus));
  const valinnat = [...(talo.wikidata ? [talo] : []), ...muut].slice(0, VALINTOJA_ENINTAAN)
    .map((r) => ({ tunnus: r.tunnus, nimi: r.nimi, wikidata: r.wikidata }));
  return { talo, valinnat: valinnat.length >= 2 ? valinnat : [] };
}

/** Kieliversioiden määrä Wikidatasta (sitelinks), vain kun valintoja on ≥ 2; virhe → {} (järjestys tunnuksella). */
async function kieliversioMaarat(haku, qidit) {
  if (qidit.length < 2) return {};
  try {
    const d = await haeJson(haku, `https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=sitelinks&ids=${qidit.join('%7C')}`);
    const ulos = {};
    for (const q of qidit) ulos[q] = Object.keys(d?.entities?.[q]?.sitelinks ?? {}).length;
    return ulos;
  } catch {
    return {};
  }
}

const EI_RAKENNUS = new Set(['highway', 'place', 'railway', 'waterway', 'boundary', 'landuse', 'natural']);

/**
 * TALO VARATIEN REVERSESTÄ (KK:N PÄÄTÖS 6.12. 01.21, P-261205-19 C): nominatimReverse-tulos kelpaa tunnukseksi vain, kun se on
 * rakennuksen ALUE (way tai relaatio, Polygon/MultiPolygon, ≤ ALUE_ENINTAAN_M2), joka sisältää napautuspisteen; ei piste, osoitenumero
 * eikä katu. Palauttaa { tunnus, nimi, wikidata, wikipedia, rakennus, aariviiva, valinnat: [] } tai null (nykyinen osoitehaku).
 */
export function taloReversesta(r, lat, lon) {
  if (!r || r.virhe || !r.geojson) return null;
  const t = String(r.osm_type ?? '').toLowerCase();
  if (t !== 'way' && t !== 'relation') return null;
  const rakennus = r.category === 'building' || r.addresstype === 'building' || Boolean(r.extratags?.building);
  if (!rakennus || EI_RAKENNUS.has(r.category)) return null;
  if (!pisteAlueessa(Number(lat), Number(lon), r.geojson)) return null;
  const ala = alueenAla(r.geojson);
  if (!(ala > 0 && ala <= ALUE_ENINTAAN_M2)) return null;
  const tunnus = osmTunnus(`${t[0]}${r.osm_id}`);
  if (!tunnus) return null;
  const wd = /^Q\d{1,12}$/.test(String(r.extratags?.wikidata ?? '')) ? String(r.extratags.wikidata) : null;
  return { tunnus, nimi: r.name || null, wikidata: wd, wikipedia: r.extratags?.wikipedia ?? null, rakennus: true,
    aariviiva: aariviiva(r.geojson), valinnat: [] };
}

/** Välimuistin avain: tunnus tai pisteruutu (5 desimaalia ≈ 1 m) + ehdokkaat. */
export function kohdeAvain({ lat, lon, osm, ehdokkaat }) {
  if (osm) return `kohdetunnus:${KOHDETUNNUS_VERSIO}:t:${osm}`;
  return `kohdetunnus:${KOHDETUNNUS_VERSIO}:p:${Number(lat).toFixed(5)},${Number(lon).toFixed(5)}:${ehdokkaat.join(',')}`;
}

/**
 * Kohde tunnuksesta tai talo ehdokkaista. paikka = { lat, lon, osm?, ehdokkaat? }. Palauttaa
 *   { tunnus, nimi, wikidata, wikipedia, rakennus, aariviiva, valinnat } | null (ei löytynyt) | { virhe: true } (ei välimuistiin).
 */
export async function kohdeTunnuksista(haku, env, paikka) {
  const osm = osmTunnus(paikka?.osm);
  const ehdokkaat = osm ? [] : ehdokasLista(paikka?.ehdokkaat);
  if (!osm && !ehdokkaat.length) return null;
  if (!osm && (!Number.isFinite(Number(paikka?.lat)) || !Number.isFinite(Number(paikka?.lon)))) return null;
  const avain = kohdeAvain({ lat: paikka.lat, lon: paikka.lon, osm, ehdokkaat });
  if (muisti.has(avain)) return muisti.get(avain);
  const kv = env?.POLLO_KV ?? null;
  if (kv) {
    const t = await kv.get(avain).catch(() => null);
    if (t) {
      const k = JSON.parse(t);
      const tulos = k.tyhja ? null : k;
      muistiin(avain, tulos);
      return tulos;
    }
  }
  await vuoro(kv);
  const juuri = String(env?.NOMINATIM_OSOITE || NOMINATIM_OLETUS).replace(/\/+$/, '');
  const url = `${juuri}/lookup?format=jsonv2&accept-language=fi&extratags=1&polygon_geojson=1&polygon_threshold=0.00002`
    + `&osm_ids=${encodeURIComponent((osm ? [osm] : ehdokkaat).join(','))}`;
  let rivit;
  try {
    const v = await haku(url, { headers: { 'user-agent': UA, accept: 'application/json' }, signal: AbortSignal.timeout?.(AIKAKATKO_MS) });
    if (!v.ok) return { virhe: true };
    const d = await v.json();
    rivit = (Array.isArray(d) ? d : []).map(kohdeRivista).filter(Boolean);
  } catch {
    return { virhe: true };
  }
  let tulos = null;
  if (osm) {
    const r = rivit.find((x) => x.tunnus === osm);
    if (r) {
      const alue = monikulmiot(r.geojson).length ? alueenAla(r.geojson) : 0;
      tulos = { tunnus: r.tunnus, nimi: r.nimi, wikidata: r.wikidata, wikipedia: r.wikipedia, rakennus: r.rakennus,
        aariviiva: alue > 0 && alue <= ALUE_ENINTAAN_M2 ? aariviiva(r.geojson) : null, valinnat: [] };
    }
  } else {
    let { talo, valinnat } = valitseKohteet(rivit, Number(paikka.lat), Number(paikka.lon));
    if (valinnat.length >= 2) {
      const maarat = await kieliversioMaarat(haku, valinnat.map((v) => v.wikidata));
      ({ talo, valinnat } = valitseKohteet(rivit, Number(paikka.lat), Number(paikka.lon), maarat));
    }
    if (talo) {
      tulos = { tunnus: talo.tunnus, nimi: talo.nimi, wikidata: talo.wikidata, wikipedia: talo.wikipedia, rakennus: talo.rakennus,
        aariviiva: aariviiva(talo.geojson), valinnat };
    }
  }
  muistiin(avain, tulos);
  if (kv) await kv.put(avain, JSON.stringify(tulos ?? { tyhja: true }), tulos ? {} : { expirationTtl: TYHJA_TTL_S }).catch(() => {});
  return tulos;
}
