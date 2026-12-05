#!/usr/bin/env node
/*
 * UUSIEN NOSTOKOHTEIDEN KOKOAJA JULKAISUUN (P-261205-13, KK 5.12.2026 klo 15.06): pollo-worker kirjoittaa pelaajan avaaman uuden
 * kohteen rivin R2-ämpäriin matkakirja-puhe avaimelle kaupungit/<kaupunki>/kohdetiedot-uudet/<encodeURIComponent(tunnus)>.json
 * (tools/pollo/tietokortti.js uusiKohdeAvain, worker.js hoidaKohdetietoTallenna). Tämä kokoaa ne natiivin pelin
 * StreamingAssets/kaupungit/<kaupunki>/kohdetiedot.json -taulukkoon ja päivittää hakemisto.json:n rivin (sha256, koko, versio).
 *
 * SÄÄNNÖT
 *   - Vain lisäys: rivi lisätään, jos sen tunnusta (tai qid:tä, kun molemmilla on qid) ei vielä ole. Olemassa olevaa riviä ei koskaan
 *     muuteta: vanhat tavut säilyvät sellaisinaan (uudet rivit liitetään loppuun samalla sisennyksellä).
 *   - Uusi rivi tarkistettu:false (ihminen ei ole tarkistanut). HUOM: pelin lukija (Kohdetiedot.cs Rivi) vaatii tarkistettu-kentän
 *     ei-tyhjänä tekstinä, joten se ohittaa nämä rivit, kunnes lukija tuntee epätoden arvon (ja näyttää tekoälymerkinnän).
 *   - Kentät kohdetiedot-muotoon (lukijan tuntemat kentät, olemassa olevan tiedoston järjestyksessä); workerin lisäkentät
 *     (kysymykset, faktat, kuvat, tekoaly, luotu, lahde) karsitaan; kuva on lukijalle teksti, joten workerin kuvaolio → null.
 *   - Rikkinäinen objekti (ei jäsenny, tunnus/nimi/lyhyt tyhjä, lat/lon ei luku, lahteet tyhjä) ohitetaan ja raportoidaan.
 *   - Järjestys deterministinen: uudet tunnuksen mukaan (koodipisteet).
 *   - Hakemisto: peli (KaupunkiTiedosto.Uusi) lukee tiedoston vain, kun koko ja sha256 (pienet heksat) täsmäävät hakemistoon;
 *     muuten se putoaa vanhaan polkuun. Ennen muutosta tarkistetaan, että nykyinen tiedosto täsmää hakemistoon (muuten ei kosketa).
 *     Versio kasvaa yhdellä, kun tiedosto muuttuu (kuten kaupunkipolku.kirjoita).
 *   - Kaupunki ilman kohdetiedot.json:ia: luodaan uusi taulukko ja hakemistorivi vain, jos uusia on ja hakemisto on olemassa.
 *   - Kaupunkien nimiä, OSM-tunnuksia tai koordinaatteja ei ole koodissa: kaupungit luetaan kansioista ja avaimista.
 *
 * Käyttö:
 *   node tools/vienti/kokoa-kohdetiedot.mjs --lahde <kansio> --streamingassets <Assets/StreamingAssets> [--kuiva]
 *     <kansio>/<kaupunki>/kohdetiedot-uudet/*.json (esim. työnkulun kokoa-kohdetiedot.yml artefakti)
 *   node tools/vienti/kokoa-kohdetiedot.mjs --r2 [--peili <kansio>] [--streamingassets <polku>] [--kuiva]
 *     R2:sta Cloudflaren REST-rajapinnalla; avaimet ympäristöstä CLOUDFLARE_ACCOUNT_ID ja CLOUDFLARE_API_TOKEN.
 *     --peili tallentaa haetut objektit kansiorakenteeseen <kansio>/<kaupunki>/kohdetiedot-uudet/<avaimen nimi>.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export const UUDET_KANSIO = 'kohdetiedot-uudet';
export const KOHDETIEDOT = 'kohdetiedot.json';
export const HAKEMISTO = 'hakemisto.json';
export const AMPARI = 'matkakirja-puhe';
const KAUPUNKI_MUOTO = /^[a-z0-9-]{1,40}$/;

/** Pelin lukijan (Kohdetiedot.cs) tuntemat kentät olemassa olevan tiedoston järjestyksessä. */
export const KENTAT = ['tunnus', 'qid', 'osm', 'nimi', 'nimiPaikallinen', 'laji', 'lat', 'lon', 'korkeusM', 'tarkeys',
  'lyhyt', 'lisatieto', 'lahteet', 'lahderivi', 'tarkistettu', 'kuva'];

export const kelpaaKaupunki = (k) => typeof k === 'string' && KAUPUNKI_MUOTO.test(k);
export const sha256 = (data) => createHash('sha256').update(data).digest('hex');
const vertaa = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const teksti = (x) => (typeof x === 'string' && x.trim() ? x : null);
const tekstiTaiNull = (x) => (typeof x === 'string' ? x : null);
const luku = (x) => (typeof x === 'number' && Number.isFinite(x) ? x : null);

/**
 * Workerin objekti kohdetiedot-riviksi: { rivi } tai { virhe }. Lähteet: tekstit sellaisinaan, luvun 4 objektit {nimi, …} säilyvät
 * (lukija tuntee molemmat); tyhjät pois.
 */
export function normalisoiRivi(o) {
  if (!o || typeof o !== 'object' || Array.isArray(o)) return { virhe: 'ei objekti' };
  const tunnus = teksti(o.tunnus), nimi = teksti(o.nimi), lyhyt = teksti(o.lyhyt);
  if (!tunnus) return { virhe: 'tunnus puuttuu' };
  if (!nimi) return { virhe: 'nimi puuttuu' };
  const lat = luku(o.lat), lon = luku(o.lon);
  if (lat == null || lon == null || Math.abs(lat) > 90 || Math.abs(lon) > 180) return { virhe: 'lat/lon ei kelpaa' };
  if (!lyhyt) return { virhe: 'lyhyt puuttuu' };
  const lahteet = (Array.isArray(o.lahteet) ? o.lahteet : []).filter((l) => teksti(l) || (l && typeof l === 'object' && teksti(l.nimi)));
  if (!lahteet.length) return { virhe: 'lahteet tyhjä' };
  const arvot = {
    tunnus,
    qid: teksti(o.qid),
    osm: teksti(o.osm),
    nimi,
    nimiPaikallinen: teksti(o.nimiPaikallinen),
    laji: teksti(o.laji),
    lat,
    lon,
    korkeusM: luku(o.korkeusM),
    tarkeys: luku(o.tarkeys),
    lyhyt,
    lisatieto: tekstiTaiNull(o.lisatieto) ?? '',
    lahteet,
    lahderivi: teksti(o.lahderivi),
    tarkistettu: false,
    kuva: teksti(o.kuva),
  };
  return { rivi: Object.fromEntries(KENTAT.map((k) => [k, arvot[k]])) };
}

/**
 * Puhdas yhdistys. olemassa = nykyinen taulukko (ei muuteta), uudet = [{ nimi, teksti }] tai [{ nimi, data }].
 * Palauttaa { lisattavat, lisatyt, ohitetut: [{ tunnus, syy }], rikkinaiset: [{ nimi, syy }] }.
 */
export function yhdista(olemassa, uudet) {
  const tunnukset = new Set(), qidit = new Set();
  for (const r of olemassa ?? []) {
    if (typeof r?.tunnus === 'string') tunnukset.add(r.tunnus);
    if (typeof r?.qid === 'string' && r.qid) qidit.add(r.qid);
  }
  const rikkinaiset = [], ehdokkaat = [];
  for (const u of uudet ?? []) {
    let data = u.data;
    if (data === undefined) {
      try { data = JSON.parse(u.teksti); } catch { rikkinaiset.push({ nimi: u.nimi, syy: 'ei jäsenny' }); continue; }
    }
    const n = normalisoiRivi(data);
    if (n.virhe) rikkinaiset.push({ nimi: u.nimi, syy: n.virhe });
    else ehdokkaat.push(n.rivi);
  }
  ehdokkaat.sort((a, b) => vertaa(a.tunnus, b.tunnus) || vertaa(JSON.stringify(a), JSON.stringify(b)));
  const lisattavat = [], ohitetut = [];
  for (const r of ehdokkaat) {
    if (tunnukset.has(r.tunnus)) { ohitetut.push({ tunnus: r.tunnus, syy: 'tunnus on jo' }); continue; }
    if (r.qid && qidit.has(r.qid)) { ohitetut.push({ tunnus: r.tunnus, syy: `qid ${r.qid} on jo` }); continue; }
    tunnukset.add(r.tunnus);
    if (r.qid) qidit.add(r.qid);
    lisattavat.push(r);
  }
  rikkinaiset.sort((a, b) => vertaa(String(a.nimi), String(b.nimi)));
  return { lisattavat, lisatyt: lisattavat.map((r) => r.tunnus), ohitetut, rikkinaiset };
}

/** Sisennys olemassa olevasta tekstistä (ensimmäisen rivin alun välilyönnit); oletus 1 kuten nykyiset tiedostot. */
function sisennys(t) {
  const m = /^\[\s*\n([ \t]+)\S/.exec(t);
  return m ? m[1] : ' ';
}

/**
 * Uusi tiedostoteksti: vanhat tavut sellaisinaan, uudet rivit liitetään ennen loppusulkua samalla sisennyksellä.
 * alkuperainen null = uusi tiedosto. Tarkistaa lopuksi, että vanhat rivit jäsentyvät ennallaan.
 */
export function kohdetiedotTekstiksi(alkuperainen, lisattavat) {
  const s = alkuperainen == null ? ' ' : sisennys(alkuperainen);
  const vanhat = alkuperainen == null ? [] : JSON.parse(alkuperainen);
  if (!Array.isArray(vanhat)) throw new Error('kohdetiedot.json ei ole taulukko');
  if (!lisattavat.length) return alkuperainen;
  let tulos;
  if (!vanhat.length) {
    tulos = JSON.stringify(lisattavat, null, s);
  } else {
    const loppu = alkuperainen.trimEnd();
    const perassa = alkuperainen.slice(loppu.length);
    if (!loppu.endsWith(']')) throw new Error('kohdetiedot.json ei pääty ]-merkkiin');
    const runko = loppu.slice(0, -1).trimEnd();
    const sisus = JSON.stringify(lisattavat, null, s).slice(1, -1).replace(/^\n/, '').trimEnd();
    tulos = `${runko},\n${sisus}\n]${perassa}`;
  }
  const tarkistus = JSON.parse(tulos);
  const vanhatEnnallaan = vanhat.every((r, i) => JSON.stringify(r) === JSON.stringify(tarkistus[i]));
  if (!vanhatEnnallaan || tarkistus.length !== vanhat.length + lisattavat.length) throw new Error('liitos muutti vanhoja rivejä');
  return tulos;
}

/** Hakemiston uusi teksti: tiedoston rivin sha256 ja koko (rivi lisätään, jos puuttuu), versio + 1; muoto (rivinvaihto lopussa) säilyy. */
export function paivitaHakemisto(hakemistoTeksti, nimi, sha, koko) {
  const h = JSON.parse(hakemistoTeksti);
  if (!h || !Array.isArray(h.tiedostot)) throw new Error('hakemistossa ei ole tiedostot-taulukkoa');
  const rivi = h.tiedostot.find((t) => t?.nimi === nimi);
  if (rivi) { rivi.sha256 = sha; rivi.koko = koko; } else {
    h.tiedostot.push({ nimi, sha256: sha, koko });
    h.tiedostot.sort((a, b) => vertaa(String(a?.nimi), String(b?.nimi)));
  }
  if (Number.isInteger(h.versio)) h.versio += 1;
  return JSON.stringify(h) + (hakemistoTeksti.endsWith('\n') ? '\n' : '');
}

/**
 * Yhden kaupungin kokoaminen kansioon. uudet = [{ nimi, teksti }]. Palauttaa raporttirivin
 * { kaupunki, lisatyt, ohitetut, rikkinaiset, tila, kirjoitettu }.
 */
export function kokoaKaupunki(kansio, kaupunki, uudet, { kuiva = false } = {}) {
  const raportti = { kaupunki, lisatyt: [], ohitetut: [], rikkinaiset: [], tila: 'ok', kirjoitettu: false };
  const kPolku = join(kansio, KOHDETIEDOT), hPolku = join(kansio, HAKEMISTO);
  const onK = existsSync(kPolku), onH = existsSync(hPolku);
  if (!onK && !uudet.length) { raportti.tila = 'ei kohdetiedostoa eikä uusia'; return raportti; }
  const alkuperainen = onK ? readFileSync(kPolku, 'utf8') : null;
  let olemassa;
  try { olemassa = alkuperainen == null ? [] : JSON.parse(alkuperainen); } catch { raportti.tila = 'VIRHE: kohdetiedot.json ei jäsenny'; return raportti; }
  if (!Array.isArray(olemassa)) { raportti.tila = 'VIRHE: kohdetiedot.json ei ole taulukko'; return raportti; }
  const y = yhdista(olemassa, uudet);
  Object.assign(raportti, { lisatyt: y.lisatyt, ohitetut: y.ohitetut, rikkinaiset: y.rikkinaiset });
  if (!y.lisattavat.length) { raportti.tila = 'ei lisättävää'; return raportti; }
  if (!onH) { raportti.tila = 'VIRHE: hakemisto.json puuttuu (peli ei lukisi tiedostoa), ei kirjoitettu'; return raportti; }
  const hakemistoTeksti = readFileSync(hPolku, 'utf8');
  let hakemisto;
  try { hakemisto = JSON.parse(hakemistoTeksti); } catch { raportti.tila = 'VIRHE: hakemisto.json ei jäsenny'; return raportti; }
  const hRivi = (hakemisto?.tiedostot ?? []).find((t) => t?.nimi === KOHDETIEDOT);
  if (onK) {
    const tavut = readFileSync(kPolku);
    if (!hRivi) { raportti.tila = 'VIRHE: hakemistossa ei ole kohdetiedot.json-riviä, ei kirjoitettu'; return raportti; }
    if (hRivi.sha256 !== sha256(tavut) || hRivi.koko !== tavut.length) {
      raportti.tila = 'VIRHE: nykyinen kohdetiedot.json ei täsmää hakemistoon, ei kirjoitettu'; return raportti;
    }
  }
  const uusiTeksti = kohdetiedotTekstiksi(alkuperainen, y.lisattavat);
  const tavut = Buffer.from(uusiTeksti, 'utf8');
  const uusiHakemisto = paivitaHakemisto(hakemistoTeksti, KOHDETIEDOT, sha256(tavut), tavut.length);
  raportti.tila = onK ? 'lisätty' : 'uusi kohdetiedot.json';
  if (!kuiva) {
    writeFileSync(kPolku, tavut);
    writeFileSync(hPolku, uusiHakemisto);
    raportti.kirjoitettu = true;
  }
  return raportti;
}

/** Paikallinen peili: <kansio>/<kaupunki>/kohdetiedot-uudet/*.json → Map(kaupunki → [{ nimi, teksti }]). */
export function lueLahdeKansio(kansio) {
  const ulos = new Map();
  for (const k of readdirSync(kansio).sort()) {
    const u = join(kansio, k, UUDET_KANSIO);
    if (!kelpaaKaupunki(k) || !existsSync(u) || !statSync(u).isDirectory()) continue;
    const tiedostot = readdirSync(u).filter((f) => f.endsWith('.json')).sort();
    ulos.set(k, tiedostot.map((f) => ({ nimi: f, teksti: readFileSync(join(u, f), 'utf8') })));
  }
  return ulos;
}

/** R2-avaimen kaupunki ja tiedostonimi: kaupungit/<k>/kohdetiedot-uudet/<nimi>.json; muuten null. */
export function jasennaAvain(avain) {
  const m = /^kaupungit\/([^/]+)\/kohdetiedot-uudet\/([^/]+\.json)$/.exec(avain);
  return m && kelpaaKaupunki(m[1]) ? { kaupunki: m[1], nimi: m[2] } : null;
}

/** R2 Cloudflaren REST-rajapinnalla (lista + haku). Palauttaa Map(kaupunki → [{ nimi, teksti }]). */
export async function lueR2({ tili, tunnus, hae = fetch, ampari = AMPARI } = {}) {
  if (!tili || !tunnus) throw new Error('CLOUDFLARE_ACCOUNT_ID ja CLOUDFLARE_API_TOKEN tarvitaan (--r2)');
  const juuri = `https://api.cloudflare.com/client/v4/accounts/${tili}/r2/buckets/${ampari}/objects`;
  const otsakkeet = { authorization: `Bearer ${tunnus}` };
  const avaimet = [];
  let kursori = null;
  do {
    const q = new URLSearchParams({ prefix: 'kaupungit/', per_page: '1000' });
    if (kursori) q.set('cursor', kursori);
    const v = await hae(`${juuri}?${q}`, { headers: otsakkeet });
    if (!v.ok) throw new Error(`R2-listaus: ${v.status}`);
    const j = await v.json();
    for (const o of j.result ?? []) if (jasennaAvain(o.key)) avaimet.push(o.key);
    kursori = j.result_info?.is_truncated ? j.result_info.cursor : null;
  } while (kursori);
  avaimet.sort();
  const ulos = new Map();
  for (const avain of avaimet) {
    const { kaupunki, nimi } = jasennaAvain(avain);
    const v = await hae(`${juuri}/${avain.split('/').map(encodeURIComponent).join('/')}`, { headers: otsakkeet });
    if (!v.ok) throw new Error(`R2-haku ${avain}: ${v.status}`);
    if (!ulos.has(kaupunki)) ulos.set(kaupunki, []);
    ulos.get(kaupunki).push({ nimi, teksti: await v.text() });
  }
  return ulos;
}

/** Lähde peiliin: <kansio>/<kaupunki>/kohdetiedot-uudet/<nimi> (työnkulun artefakti). */
export function kirjoitaPeili(kansio, lahde) {
  for (const [k, uudet] of lahde) {
    const u = join(kansio, k, UUDET_KANSIO);
    mkdirSync(u, { recursive: true });
    for (const { nimi, teksti: t } of uudet) writeFileSync(join(u, nimi), t);
  }
}

/**
 * Kokoaa kaikki kaupungit: kaupungit luetaan <streamingassets>/kaupungit/-kansioista ja lähteestä. Kaupunki, jolla on uusia mutta
 * ei kansiota, raportoidaan. Ilman streamingassetsia vain lähteen tarkistus (rikkinäiset ja kelvolliset).
 */
export function kokoa({ streamingassets = null, lahde, kuiva = false }) {
  const juuri = streamingassets ? join(streamingassets, 'kaupungit') : null;
  const kansiot = juuri && existsSync(juuri)
    ? readdirSync(juuri).filter((k) => kelpaaKaupunki(k) && statSync(join(juuri, k)).isDirectory()) : [];
  const kaupungit = [...new Set([...kansiot, ...lahde.keys()])].sort();
  const raportit = [];
  for (const k of kaupungit) {
    const uudet = lahde.get(k) ?? [];
    if (!juuri) {
      const y = yhdista([], uudet);
      raportit.push({ kaupunki: k, lisatyt: y.lisatyt, ohitetut: y.ohitetut, rikkinaiset: y.rikkinaiset, tila: 'vain lähde (ei --streamingassets)', kirjoitettu: false });
    } else if (!kansiot.includes(k)) {
      raportit.push({ kaupunki: k, lisatyt: [], ohitetut: [], rikkinaiset: [], tila: `VIRHE: ${uudet.length} uutta, mutta kaupungilla ei ole kansiota`, kirjoitettu: false });
    } else {
      raportit.push(kokoaKaupunki(join(juuri, k), k, uudet, { kuiva }));
    }
  }
  return raportit;
}

export function yhteenveto(raportit, { kuiva = false } = {}) {
  const rivit = [`kokoa-kohdetiedot${kuiva ? ' (kuiva: ei kirjoitettu)' : ''}`];
  for (const r of raportit) {
    rivit.push(`${r.kaupunki}: lisätyt ${r.lisatyt.length}, ohitetut ${r.ohitetut.length}, rikkinäiset ${r.rikkinaiset.length} — ${r.tila}`);
    if (r.lisatyt.length) rivit.push(`  + ${r.lisatyt.join(', ')}`);
    for (const o of r.ohitetut) rivit.push(`  = ${o.tunnus}: ${o.syy}`);
    for (const x of r.rikkinaiset) rivit.push(`  ! ${x.nimi}: ${x.syy}`);
  }
  return rivit.join('\n');
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const a = process.argv.slice(2);
  const arvo = (n) => { const i = a.indexOf(`--${n}`); return i >= 0 ? a[i + 1] : undefined; };
  const kuiva = a.includes('--kuiva'), r2 = a.includes('--r2');
  const lahdeKansio = arvo('lahde'), streamingassets = arvo('streamingassets') ?? null, peili = arvo('peili');
  if (r2 === Boolean(lahdeKansio)) {
    console.error('Anna joko --lahde <kansio> tai --r2 (ks. tiedoston alku).');
    process.exit(2);
  }
  if (!streamingassets && !peili && !kuiva) {
    console.error('--streamingassets <polku> puuttuu (tai --kuiva / --peili pelkkään lähteen tarkistukseen).');
    process.exit(2);
  }
  const lahde = r2
    ? await lueR2({ tili: process.env.CLOUDFLARE_ACCOUNT_ID, tunnus: process.env.CLOUDFLARE_API_TOKEN })
    : lueLahdeKansio(lahdeKansio);
  if (peili) kirjoitaPeili(peili, lahde);
  const raportit = kokoa({ streamingassets, lahde, kuiva });
  console.log(yhteenveto(raportit, { kuiva }));
  if (raportit.some((r) => r.tila.startsWith('VIRHE'))) process.exitCode = 1;
}
