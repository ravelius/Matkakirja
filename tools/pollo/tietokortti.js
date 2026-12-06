/*
 * KARTAN TIETOKORTIT (Raamattu 2.203, omistaja 26.10.2026 klo 22.13: "Faktat heti, pulun teksti striimataan. Kohteita liikaa.
 * Mietitään myöhemmin generoimista etukäteen."). Syvän kartan nimi (OpenMapTiles: nimi, luokka, piste) → Wikidata-kohde ja
 * kortin faktat kiinteällä suomenkielisellä kaavalla. Pulun teksti (lyhyt ja Lue lisää) syntyy workerissa vain lähteen
 * (Wikidata, Wikipedia) faktoista, ja kaikki tuotettu tallennetaan R2:een kaikille pelaajille (ei generoida kahdesti).
 *
 * Haut vain MediaWikin ja Wikidatan /w/api.php:llä kuvaavalla User-Agentilla (robots.txt: api.php sallittu, ei SPARQLia).
 * Linkitys: nimihaku (wbsearchentities en/fi/de/fr) → kohteet, joiden P625 on säteen sisällä → paras: Wikipedia-artikkelin
 * otsikko täsmää nimeen, sitten laji sopii OSM-luokkaan (asutus / luonto), sitten lähin.
 *
 * Suomenkielinen kaava on LUONNOS (Sisältökirjuri tekee lopullisen, PT 26.10. 22.13).
 */
import { KOHDETUNNUS_VERSIO } from './kohdetunnus.js';
import { haeJson, siistiTekija } from './opas.js';
import { laji, LAJI_QIDS, faktarivit, alarivi, viitatut, valitseAsukkaat } from './tietokortti-kaava.js';

export const TIETOKORTTI_VERSIO = 'v5';
/** Tietokortit pysyvät; uusi versio = uusi avain. */
export const TIETOKORTTI_TTL_S = 365 * 24 * 3600;

/** OSM-luokan hakusäde metreinä (piste on paikan keskellä; vesistöjen ja vuorten piste voi olla kaukana nimen kohdasta). */
const SADE = {
  city: 15000, town: 8000, village: 4000, hamlet: 3000, suburb: 4000, quarter: 3000, neighbourhood: 2000, isolated_dwelling: 2000,
  peak: 4000, volcano: 6000, lake: 30000, water: 30000, river: 400000, sea: 800000, bay: 60000,
};
const ASUTUS = new Set(['Q515', 'Q3957', 'Q532', 'Q5084', 'Q123705', 'Q486972', 'Q1549591', 'Q1180262', 'Q1115575', 'Q2755753',
  'Q211690', 'Q1637706', 'Q15284', 'Q747074', 'Q3184121', 'Q1907114', 'Q1093829', 'Q7930989', 'Q2989398', 'Q15078955', 'Q188509',
  'Q1266818', 'Q667509', 'Q484170', 'Q262166', 'Q2039348', 'Q856076', 'Q5119']);
const LUONTO = new Set(['Q8502', 'Q54050', 'Q207326', 'Q23397', 'Q4022', 'Q165', 'Q39594', 'Q131681', 'Q12323', 'Q1437299', 'Q23442',
  'Q46831', 'Q34763', 'Q45776', 'Q133056', 'Q35666', 'Q47521', 'Q8072', 'Q6017969']);
const ASUTUSLUOKAT = new Set(['city', 'town', 'village', 'hamlet', 'suburb', 'quarter', 'neighbourhood', 'isolated_dwelling']);

/**
 * Välimuistin avain: luokka, nimi ja piste 0,01°:n tarkkuudella (sama paikka eri palasta = sama kortti). Nimeämätön paikka
 * (yleinenPaikka: "Kirkko", tyhjä nimi, elävän kartan kohde) saa pistekohtaisen avaimen 5 desimaalilla (~1 m; P-261205-3 M4:
 * yleisnimi + 2 desimaalia yhdisti saman kilometrin kirkot yhdeksi kortiksi).
 */
/**
 * Pistekorttien oma versio (TARKASTUS-48e2d8826 K1): worker 596498850 (5.12.2026 klo 11.13) tallensi pistekortit kentällä
 * kuva: null vuodeksi; artikkelin kuvan (artikkelinKuva) tuova versio lukee ne uudella avaimella, joten jokainen paikka haetaan
 * kerran uudelleen kuvan kanssa. Nosta, kun pistekortin sisältö muuttuu (TIETOKORTTI_VERSIO koskee kaikkia kortteja). k3 (nippu 13 M8):
 * kuvaan suomenkielinen kuvaus (kuvaKuvaus). k4 (nippu 15 V3): nimeämättömän talon kortissa ei pohjakerroksen liikkeen nimeä eikä
 * osoitekadun artikkelia; samalla vanhat tyhjät (eiloydy) talopisteet haetaan uudelleen.
 */
export const PISTE_VERSIO = 'k4';
/**
 * Wikidata-korttien (qid ja nimihaku) faktarivien versio (nippu 13 M2, OPITTU 2): Tyyli-rivi vain suomenkielisestä nimiöstä, joten
 * englanninkielisen tyylin tallentaneet kortit luetaan uudella avaimella. Tekstien avaimet (tekstiAvain, osaAvain) eivät muutu.
 * Nosta, kun Wikidata-kortin faktarivit muuttuvat. f2 (nippu 13 M8): kuvaan suomenkielinen kuvaus (kuvaKuvaus).
 */
export const FAKTA_VERSIO = 'f2';

export function korttiAvain({ nimi, lat, lon, luokka, qid, osm }) {
  // Kohde kartan tunnuksella (P-261205-19 M1, M3): sama OSM-kohde → sama kortti riippumatta nimestä, luokasta ja napautuspisteestä.
  // TARKASTUS-9b0e3dbc1 V1: tunnuspolun kortti riippuu kohteen lajista (nippu 15), joten tunnettu laji on avaimessa: ennen lajia
  // ("elava-kohde") samalle tunnukselle tallennettu kortti (Pont Neuf → metroasema) ei jää voimaan. Tuntematon laji: avain ennallaan.
  if (osm && !qid) {
    const laji = kohdeLaji(luokka);
    return `tietokortti:${TIETOKORTTI_VERSIO}:osm:${KOHDETUNNUS_VERSIO}:${laji ? `${laji}:` : ''}${osm}`;
  }
  // Maailmanperintömerkki (UNESCO-koe 27.10.2026): kohde tunnuksella, oma avain (nimihaulla tallennettu kortti ei jää voimaan).
  if (qid) return `tietokortti:${TIETOKORTTI_VERSIO}:${FAKTA_VERSIO}:${luokka}:${qid}`;
  const n = String(nimi ?? '').trim().toLowerCase().normalize('NFC');
  if (yleinenPaikka({ nimi, luokka, qid })) {
    return `tietokortti:${TIETOKORTTI_VERSIO}:piste:${PISTE_VERSIO}:${luokka}:${n}:${Number(lat).toFixed(5)}:${Number(lon).toFixed(5)}`;
  }
  return `tietokortti:${TIETOKORTTI_VERSIO}:${FAKTA_VERSIO}:${luokka}:${n}:${Number(lat).toFixed(2)}:${Number(lon).toFixed(2)}`;
}

/*
 * PAIKKA PISTEESTÄ (OMISTAJAN PÄÄTÖS 5.12.2026 klo 08.28, P-261205-3; P-261129-37, P-261204-14, P-261204-39): nimeämätön paikka
 * (tyyppimerkki "Kirkko", elävän kartan kohde, tyhjä nimi) haetaan napautuspisteestä, ei nimellä, sama koodipolku joka maassa:
 *   1. Nominatim reverse (nominatim.js nominatimReverse) → osoiterivi ja maakoodi,
 *   2. maakoodi → Wikipedian kieli (MAA_KIELI; tuntematon → en ja lähderiville merkintä),
 *   3. Wikipedian geohaku (list=geosearch, säde PISTE_SADE_M) maan kielellä → lähin artikkeli (nimen täsmäys ensin).
 * Artikkeli luetaan tekstireitillä (wikiLahde) ja suomennetaan mallilla (pulunViesti); lähderivi pisteLahdeRivi.
 */

/** Yleisnimet, joilla nimihaku ei löydä mitään (natiivin MerkkiTiedosto.TyyppiNimi ja sillat). */
export const YLEISNIMET = new Set(['kirkko', 'temppeli', 'palatsi', 'asema', 'rakennus', 'silta', 'paikka']);
/**
 * Elävän kartan kohteen luokka: natiivi "elava-kohde" (laji tuntematon, vanhat sovellukset) tai napautetun kohteen laji
 * "elava-silta", "elava-joki", "elava-meri", "elava-vesi", "elava-talo", "elava-katu", "elava-puisto" (nippu 15, P-261205-19 jatko;
 * natiivin ElavaKohteet.Laji). tietoPaikka siistii väliviivan pois.
 */
const ELAVA_LUOKKA = /^elava-?(kohde|silta|joki|meri|vesi|talo|katu|puisto)$/;

/** Napautetun kohteen laji luokasta (silta, joki, meri, vesi, talo, katu, puisto) tai null (tuntematon, "elava-kohde", muu luokka). */
export function kohdeLaji(luokka) {
  const m = ELAVA_LUOKKA.exec(String(luokka ?? ''));
  return m && m[1] !== 'kohde' ? m[1] : null;
}

/**
 * Viiva- ja aluelajit (natiivin ElavaKohteet.ViivaTaiAlue): niiden kortti kertoo vain kohteesta itsestään (oma artikkeli nimellä tai
 * nimi ja laji), ei koskaan lähimmästä vieraasta artikkelista; kortti on piste: false, jotta natiivi ei hylkää sitä (Tietokortit.VierasPiste).
 */
export const VIIVALAJIT = new Set(['joki', 'meri', 'vesi', 'katu', 'puisto']);
/** Vesilajit: joen tai järven artikkelin koordinaatti voi olla kaukana (lähde, suu, keskipiste), joten etäisyyttä ei rajata. */
const VESILAJIT = new Set(['joki', 'meri', 'vesi']);
/** Kortin laji kohteen lajista (KOHDETYYPIT): silta → Silta (Arkkitehtuuri), joki → Joki (Vesistö) jne. */
const LAJIN_NIMI = Object.freeze({ silta: 'Silta', joki: 'Joki', meri: 'Meri', vesi: 'Vesistö', talo: 'Rakennus', katu: 'Katu', puisto: 'Puisto' });

/** Haetaanko paikka pisteestä: ei Wikidata-tunnusta ja (elävän kartan kohde, yleisnimi tai tyhjä nimi). */
export function yleinenPaikka({ nimi, luokka, qid }) {
  if (qid) return false;
  const n = String(nimi ?? '').trim().toLowerCase();
  return !n || ELAVA_LUOKKA.test(String(luokka ?? '')) || YLEISNIMET.has(n);
}

/** Geohaun säde metreinä (tehtävä: ≤ 150 m; 100 m pitää naapurikorttelin artikkelit poissa). */
export const PISTE_SADE_M = 100;

/**
 * Maakoodi (ISO 3166-1, Nominatimin country_code) → Wikipedian kielikoodi: maan pääkieli, jolla paikallinen artikkeli on
 * todennäköisimmin. Monikielisissä maissa suurin kieli (be → nl, ch → de, ca → en). Ei kaupunkeja; uusi maa = uusi rivi.
 */
export const MAA_KIELI = Object.freeze({
  fi: 'fi', se: 'sv', no: 'no', dk: 'da', is: 'is', ee: 'et', lv: 'lv', lt: 'lt',
  gb: 'en', ie: 'en', us: 'en', ca: 'en', au: 'en', nz: 'en', za: 'en', in: 'en', sg: 'en', ng: 'en', ke: 'en', gh: 'en',
  fr: 'fr', be: 'nl', lu: 'fr', mc: 'fr', sn: 'fr', ci: 'fr', ma: 'fr', tn: 'fr', dz: 'fr',
  nl: 'nl', de: 'de', at: 'de', ch: 'de', li: 'de',
  it: 'it', sm: 'it', va: 'it', es: 'es', ad: 'ca', pt: 'pt', br: 'pt', ao: 'pt', mz: 'pt',
  mx: 'es', ar: 'es', cl: 'es', co: 'es', pe: 'es', ve: 'es', cu: 'es', uy: 'es', ec: 'es', bo: 'es', py: 'es',
  pl: 'pl', cz: 'cs', sk: 'sk', hu: 'hu', si: 'sl', hr: 'hr', rs: 'sr', ba: 'bs', me: 'sr', mk: 'mk', al: 'sq',
  ro: 'ro', md: 'ro', bg: 'bg', gr: 'el', cy: 'el', mt: 'en', tr: 'tr', ua: 'uk', by: 'be', ru: 'ru',
  ge: 'ka', am: 'hy', az: 'az', kz: 'kk', uz: 'uz',
  il: 'he', eg: 'ar', sa: 'ar', ae: 'ar', jo: 'ar', lb: 'ar', iq: 'ar', sy: 'ar', ir: 'fa', pk: 'ur',
  cn: 'zh', tw: 'zh', hk: 'zh', jp: 'ja', kr: 'ko', vn: 'vi', th: 'th', id: 'id', my: 'ms', ph: 'en', kh: 'km', np: 'ne',
  et: 'am', tz: 'sw',
});

/** Maakoodista kieli: { kieli, vara } (vara = tuntematon maa, käytettiin englantia). */
export function maaKieli(maakoodi) {
  const k = MAA_KIELI[String(maakoodi ?? '').trim().toLowerCase()];
  return k ? { kieli: k, vara: false } : { kieli: 'en', vara: true };
}

/**
 * Wikipedian geohaun osoite: KIELI.wikipedia.org, list=geosearch, gscoord lat|lon, säde ≤ 150 m; gsprop=type tuo artikkelin
 * koordinaattityypin (GeoDatan kiinteä sanasto: railwaystation, airport, landmark, river …), jolla lajin rajaus tehdään (nippu 15).
 * otsikot (nimetyn kartan kohteen nimet): SAMAAN pyyntöön myös otsikkohaku (titles, uudelleenohjaukset, täsmennyssivun merkintä,
 * koordinaatti ja vapaan pääkuvan nimi), joten nimihaku ei lisää verkkohakuja (BUDJETTI: enintään sama määrä kuin ennen).
 */
export function geohakuOsoite(kieli, lat, lon, sade = PISTE_SADE_M, otsikot = []) {
  const nimet = otsikot.length
    ? '&redirects=1&prop=pageprops%7Ccoordinates%7Cpageimages&ppprop=disambiguation&coprimary=primary&piprop=name&pilicense=free'
      + `&titles=${encodeURIComponent(otsikot.join('|'))}`
    : '';
  return `https://${kieli}.wikipedia.org/w/api.php?action=query&format=json&list=geosearch`
    + `&gscoord=${Number(lat).toFixed(6)}%7C${Number(lon).toFixed(6)}&gsradius=${Math.min(150, Math.max(10, Math.round(sade)))}`
    + `&gslimit=10&gsnamespace=0&gsprop=type${nimet}`;
}

const vertaa = (s) => String(s ?? '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

/**
 * KOHDEKORTIN OIKEA ARTIKKELI (nippu 15, KK 6.12.2026 klo 17.14; P-261205-19 jatko): liikennepaikan artikkeli (GeoDatan tyyppi
 * railwaystation = rautatie-, metro-, raitiovaunu- ja bussiasema sekä pysäkki; airport) ei koskaan ole sillan, talon, veden, kadun
 * eikä puiston artikkeli. Sääntö on koordinaattityypistä, ei nimistä: sama joka kaupungissa ja kielessä.
 */
export const LIIKENNEPAIKAT = new Set(['railwaystation', 'airport']);

/**
 * Lähiosuman raja (m) talolle ja sillalle (TARKASTUS-9b0e3dbc1 V2): nimeen täsmäämätön geohaun osuma kelpaa vain näin läheltä, muuten
 * kortti näyttää osoitteen. Suoja kielissä, joiden koordinaattimalli ei kerro tyyppiä (enwiki: "Pont Neuf station" ilman railwaystation-
 * tyyppiä 70 m:n päässä), ja naapurin artikkelia vastaan (kadun tai viereisen talon artikkeli 30–100 m:n päässä). Etäisyys, ei nimiä;
 * ainoa poikkeus (nippu 15 V3): talon oman osoitteen kadun tai aukion artikkeli ei ole talon artikkeli, vaikka se olisi ≤ 30 m:n päässä
 * (Quai du Louvre 28: "Quai du Louvre" 25 m).
 */
export const LAHIOSUMA_SADE_M = 30;
const LAHIOSUMA_LAJIT = new Set(['talo', 'silta']);

/** Nimihaun etäisyysraja (m) sillalle, kadulle ja puistolle: pitkän kadun artikkelin koordinaatti on sen keskellä. */
export const NIMIHAKU_SADE_M = 5000;

const etaisyysPisteesta = (a, b) => {
  const r = Math.PI / 180, x = (b.lon - a.lon) * r * Math.cos(((a.lat + b.lat) / 2) * r), y = (b.lat - a.lat) * r;
  return 6371000 * Math.hypot(x, y);
};

/**
 * VESI JA NIMETTY KARTAN KOHDE NIMELLÄ (nippu 15 M2): kohteen oma artikkeli otsikkohaun vastauksesta (query: pages, normalized,
 * redirects; "La Seine" → Seine). Ehdokkaat järjestyksessä; hylätään puuttuva sivu, täsmennyssivu ja (muu kuin vesi) koordinaatti yli
 * NIMIHAKU_SADE_M päässä tai puuttuva koordinaatti (samanniminen katu toisessa kaupungissa). { otsikko, kuvaTiedosto } tai null.
 */
export function omaArtikkeli(query, otsikot, lat, lon, laji) {
  const q = query ?? {};
  const siirto = new Map([...(q.normalized ?? []), ...(q.redirects ?? [])].map((x) => [x.from, x.to]));
  const sivut = new Map(Object.values(q.pages ?? {}).filter((p) => p?.title).map((p) => [p.title, p]));
  for (const nimi of otsikot) {
    let t = nimi;
    for (let i = 0; i < 3 && siirto.has(t); i += 1) t = siirto.get(t);
    const p = sivut.get(t);
    if (!p || 'missing' in p || 'invalid' in p || p.pageprops?.disambiguation != null) continue;
    const c = (p.coordinates ?? [])[0];
    if (!VESILAJIT.has(laji)) {
      if (!c || !Number.isFinite(Number(c.lat)) || !Number.isFinite(Number(c.lon))) continue;
      if (etaisyysPisteesta({ lat: Number(lat), lon: Number(lon) }, { lat: Number(c.lat), lon: Number(c.lon) }) > NIMIHAKU_SADE_M) continue;
    }
    return { otsikko: p.title, kuvaTiedosto: p.pageimage ?? null };
  }
  return null;
}

/** Otsikkohaun ehdokkaat: kohteen omat nimet (kartan nimi, tunnuksen nimi), yleisnimet pois, enintään 4. */
export function omatOtsikot(nimet) {
  return [...new Set(nimet.map((x) => String(x ?? '').trim()).filter((x) => x.length >= 2 && !YLEISNIMET.has(x.toLowerCase())))].slice(0, 4);
}

/**
 * Artikkeli pisteestä maan kielellä: { kieli, otsikko, etaisyys, oma, kuvaTiedosto? } tai null.
 *   1. otsikot (nimetty kartan kohde, jonka laji tunnetaan, muu kuin talo): kohteen oma artikkeli nimellä (omaArtikkeli) voittaa.
 *   2. geohaku: nimeen täsmäävä osuma voittaa lähimmän; täsmälleen sama otsikko voittaa otsikon, joka vain sisältää nimen
 *      (Pont Neuf ennen kuin "Place du Pont-Neuf…"). oma = artikkeli on nimen perusteella kohteen oma.
 * laji (kohdeLaji): tunnettu laji hylkää liikennepaikat; viiva- ja aluelaji hyväksyy vain oman artikkelin (ei lähintä vierasta);
 * talo ja silta ilman nimen täsmäystä vain lähiosuman (LAHIOSUMA_SADE_M).
 */
export async function geohaku(haku, kieli, lat, lon, nimet = [], laji = null, otsikot = [], ohita = []) {
  const d = await haeJson(haku, geohakuOsoite(kieli, lat, lon, PISTE_SADE_M, otsikot));
  const oma = otsikot.length ? omaArtikkeli(d?.query, otsikot, lat, lon, laji) : null;
  if (oma) return { kieli, otsikko: oma.otsikko, etaisyys: null, oma: true, kuvaTiedosto: oma.kuvaTiedosto };
  const osumat = (d?.query?.geosearch ?? []).filter((g) => g?.title && Number.isFinite(Number(g.dist)))
    .filter((g) => !laji || !LIIKENNEPAIKAT.has(String(g.type ?? '')))
    .sort((a, b) => Number(a.dist) - Number(b.dist));
  if (!osumat.length) return null;
  const n = nimet.map(vertaa).filter((x) => x.length >= 4);
  // Lyhyt otsikko ("Paris") ei täsmää pitkään nimeen, joka vain sisältää sen (TARKASTUS-d0ecd8c53 V3): otsikko ≥ puolet nimestä.
  const tasma = osumat.find((g) => n.includes(vertaa(g.title))) ?? osumat.find((g) => {
    const t = vertaa(g.title);
    return n.some((x) => t.includes(x) || (t.length >= 4 && 2 * t.length >= x.length && x.includes(t)));
  });
  if (!tasma && VIIVALAJIT.has(laji)) return null;
  // V2: talo ja silta ilman nimen täsmäystä: vain lähiosuma (≤ LAHIOSUMA_SADE_M), muuten ei artikkelia (kortissa osoite).
  // V3: osoitteen katu tai aukio (ohita) ei ole lähiosuma.
  const pois = new Set(ohita.map(vertaa).filter(Boolean));
  const lahin = !tasma && LAHIOSUMA_LAJIT.has(laji) ? osumat.find((g) => !pois.has(vertaa(g.title))) : osumat[0];
  if (!tasma && LAHIOSUMA_LAJIT.has(laji) && (!lahin || Number(lahin.dist) > LAHIOSUMA_SADE_M)) return null;
  const g = tasma ?? lahin;
  return { kieli, otsikko: g.title, etaisyys: Math.round(Number(g.dist)), oma: Boolean(tasma) };
}

/** Nominatim reverse -vastauksen osoite → "Tie numero, postinumero Kaupunki" (suomeksi, accept-language=fi); null, jos ei tietä. */
export function osoiteRivi(osoite) {
  const a = osoite ?? {};
  const tie = a.road ?? a.pedestrian ?? a.footway ?? a.square ?? a.place ?? null;
  const kaupunki = a.city ?? a.town ?? a.village ?? a.municipality ?? a.suburb ?? null;
  const osat = [tie ? [tie, a.house_number].filter(Boolean).join(' ') : null, [a.postcode, kaupunki].filter(Boolean).join(' ') || null];
  return osat.some(Boolean) ? osat.filter(Boolean).join(', ') : null;
}

/** Yleisnimen laji kortin tyyppiä varten (KOHDETYYPIT): Asema → Rautatieasema, tuntematon → Paikka. */
function pisteLaji(nimi) {
  const n = String(nimi ?? '').trim();
  const iso = n.charAt(0).toUpperCase() + n.slice(1).toLowerCase();
  if (iso === 'Asema') return 'Rautatieasema';
  return KOHDETYYPIT.some((k) => k.lajit.includes(iso)) ? iso : 'Paikka';
}

/**
 * Lähderivi (M3): OSM-maininta (ODbL), Wikipedian kieli ja otsikko, suomennosmerkintä vieraskieliselle lähteelle ja
 * kielen arvaus, jos maa oli tuntematon.
 */
export function pisteLahdeRivi({ osoite, wiki, vara }) {
  const osat = [];
  if (osoite) osat.push('© OpenStreetMap-tekijät');
  if (wiki?.otsikko) {
    osat.push(`Wikipedia (${wiki.kieli}): ${wiki.otsikko}${wiki.kieli !== 'fi' ? ', suomennettu automaattisesti' : ''}`);
  }
  if (vara) osat.push('kieli arvattu (en)');
  return osat.join(' · ');
}

/**
 * Nimeämättömän paikan kortti pisteestä: reverse (osoite, maa) → kieli → geohaku. Kohteen laji luokasta (kohdeLaji, nippu 15):
 * nimetty silta, vesi, katu ja puisto saavat oman artikkelinsa nimellä samassa pyynnössä; liikennepaikka ei kelpaa tunnetulle lajille;
 * viiva ja alue eivät saa vierasta lähiartikkelia (piste: false). paikka.nimet = muut omat nimet. reverse = (lat, lon) → Nominatimin
 * jsonv2-vastaus, null (aidosti tyhjä) tai { virhe: true } (nominatim.js REVERSE_VIRHE). Palauttaa:
 *   - kortin; hetkellinen: true, jos reverse tai geohaku kaatui virheeseen (worker ei tallenna pysyvästi, TARKASTUS-d0ecd8c53 K1),
 *   - null, jos molemmat haut onnistuivat ja olivat tyhjiä (worker: virhe 'eiloydy', muistetaan 30 vrk),
 *   - { virhe: 'lahde' }, jos tietoja ei saatu ja jokin haku kaatui virheeseen (ei eiloydy-kirjausta).
 */
export async function pisteFaktat(haku, reverse, paikka) {
  const r0 = await reverse(paikka.lat, paikka.lon).catch(() => ({ virhe: true }));
  const reverseVirhe = Boolean(r0?.virhe);
  const r = reverseVirhe ? null : r0;
  // Napautetun kohteen laji (nippu 15): nimetty silta, vesi, katu tai puisto haetaan ensin omalla nimellään; reversen nimi (esim.
  // rantakatu joen kohdalla) ei ole sen nimi. Vesi: ei osoiteriviä (joen piste ei ole osoite).
  const kohde = kohdeLaji(paikka.luokka);
  const vesi = VESILAJIT.has(kohde), viiva = VIIVALAJIT.has(kohde);
  const osoite = vesi ? null : osoiteRivi(r?.address);
  const { kieli, vara } = maaKieli(r?.address?.country_code);
  const omaNimi = String(paikka.nimi ?? '').trim();
  const otsikot = kohde && kohde !== 'talo' ? omatOtsikot([omaNimi, ...(paikka.nimet ?? [])]) : [];
  // Nippu 15 V3: talon napautuksen reverse osuu usein pohjakerroksen liikkeeseen (node: "Piou Piou Paris", "Resto Louvre"); sen nimi ei
  // ole talon nimi eikä kortin otsikko. Talolle kelpaa vain alueen (way, relation) nimi. Osoitteen katu ja aukio eivät ole lähiosuma.
  const talo = kohde === 'talo';
  const reverseNimi = talo && r?.osm_type === 'node' ? null : r?.name;
  const a = r?.address ?? {};
  const ohita = talo ? [a.road, a.pedestrian, a.footway, a.square].filter(Boolean) : [];
  const nimet = otsikot.length ? otsikot : [reverseNimi, YLEISNIMET.has(omaNimi.toLowerCase()) ? null : omaNimi].filter(Boolean);
  let geoVirhe = false;
  const wiki = await geohaku(haku, kieli, paikka.lat, paikka.lon, nimet, kohde, otsikot, ohita).catch(() => { geoVirhe = true; return null; });
  // Kortin kuva (P-261205-5 M1): saman artikkelin pageimage Commonsista vapaalla lisenssillä; haun virhe = hetkellinen (K1).
  // Nimihaun artikkelin kuvan nimi tuli jo samassa pyynnössä (tiedostonKuva).
  let kuvaVirhe = false;
  const kuva = !wiki ? null
    : await (wiki.kuvaTiedosto !== undefined ? tiedostonKuva(haku, wiki.kuvaTiedosto) : artikkelinKuva(haku, wiki))
      .catch(() => { kuvaVirhe = true; return null; });
  const hetkellinen = reverseVirhe || geoVirhe || kuvaVirhe;
  // Nimetty kohde, jonka laji tunnetaan: ilman artikkelia kortti näyttää nimen ja lajin (M2: ei virhelausetta, kun tietoa ei ole);
  // virhe vain, jos artikkelihaku itse kaatui.
  const nimetty = Boolean(otsikot.length);
  if (!osoite && !wiki && !(nimetty && !geoVirhe)) return hetkellinen ? { virhe: 'lahde' } : null;
  const laji = LAJIN_NIMI[kohde] ?? pisteLaji(omaNimi || 'Paikka');
  const maa = r?.address?.country ?? null;
  return {
    qid: null,
    // Viiva ja alue (natiivi hylkää piste-kortin vieraana lähiartikkelina): kortissa on vain kohteen oma artikkeli tai nimi ja laji.
    piste: !viiva,
    nimi: (nimetty ? omaNimi : null) || reverseNimi || wiki?.otsikko || omaNimi || osoite,
    laji,
    alarivi: alarivi(laji, maa ? [maa] : []),
    rivit: osoite ? [`Osoite: ${osoite}`] : [],
    osoite,
    sijainti: maa,
    kuva,
    // Artikkeli maan kielellä (wikiLahde lukee muunkin kuin fi/en, kun avain on kieli).
    wiki: wiki ? { [wiki.kieli]: wiki.otsikko } : {},
    lahdeKieli: wiki?.kieli ?? null,
    kieliVara: vara,
    lahdeRivi: pisteLahdeRivi({ osoite, wiki, vara }),
    ...(hetkellinen ? { hetkellinen: true } : {}),
  };
}
/** Tekstin oma versio: nosto uusii kaikki tallennetut tekstit (t2 27.10.: KK:n päätös, kortin faktat eivät toistu Pulun tekstissä). */
export const TEKSTI_VERSIO = 't2';
export const tekstiAvain = (qid, laji) => `tietokortti:${TIETOKORTTI_VERSIO}:teksti:${TEKSTI_VERSIO}:${laji}:${qid}`;

function etaisyysM(e, lat, lon) {
  const v = e?.claims?.P625?.[0]?.mainsnak?.datavalue?.value;
  if (!Number.isFinite(v?.latitude)) return Infinity;
  const r = Math.PI / 180;
  const dl = (v.latitude - lat) * r, dp = (v.longitude - lon) * r * Math.cos(lat * r);
  return 6371000 * Math.hypot(dl, dp);
}
const p31 = (e) => new Set((e?.claims?.P31 ?? []).map((c) => c?.mainsnak?.datavalue?.value?.id).filter(Boolean));
/** 2 = Wikipedia-artikkelin otsikko on nimi, 1 = vain nimiö, 0 = ei kumpaakaan. */
function otsikkoTasmaa(e, nimi) {
  const n = nimi.toLowerCase();
  if (['fiwiki', 'enwiki'].some((k) => {
    const t = e?.sitelinks?.[k]?.title;
    return t && t.split(',')[0].split(' (')[0].trim().toLowerCase() === n;
  })) return 2;
  return Object.values(e?.labels ?? {}).some((l) => l?.value?.toLowerCase() === n) ? 1 : 0;
}

/** Paras Wikidata-kohde nimelle ja pisteelle, tai null. */
/** Wikidatan kohde suoraan tunnuksella (maailmanperintömerkki, UNESCO-koe 27.10.2026): sama muoto kuin linkitaWikidatan tulos. */
export async function haeEntiteetti(haku, qid) {
  const d = await haeJson(haku, `https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&ids=${encodeURIComponent(qid)}`
    + '&props=claims|labels|sitelinks&languages=fi|en&sitefilter=fiwiki|enwiki');
  const e = d?.entities?.[qid];
  return e && !e.missing ? e : null;
}

export async function linkitaWikidata(haku, { nimi, lat, lon, luokka }) {
  const sade = SADE[luokka] ?? 5000;
  const ids = [];
  for (const kieli of ['en', 'fi', 'de', 'fr']) {
    try {
      const d = await haeJson(haku, 'https://www.wikidata.org/w/api.php?action=wbsearchentities&format=json&type=item&limit=10'
        + `&language=${kieli}&uselang=${kieli}&search=${encodeURIComponent(nimi)}`);
      for (const h of d?.search ?? []) if (!ids.includes(h.id)) ids.push(h.id);
    } catch { /* seuraava kieli */ }
    if (ids.length >= 12) break;
  }
  if (!ids.length) return null;
  const d = await haeJson(haku, 'https://www.wikidata.org/w/api.php?action=wbgetentities&format=json'
    + '&props=labels%7Cclaims%7Csitelinks%7Cdescriptions&languages=fi%7Cen&sitefilter=fiwiki%7Cenwiki'
    + `&ids=${ids.slice(0, 50).join('%7C')}`);
  const toive = ASUTUSLUOKAT.has(luokka) ? ASUTUS : LUONTO;
  const ehdokkaat = Object.values(d?.entities ?? {})
    .map((e) => ({ e, m: etaisyysM(e, lat, lon) }))
    .filter((x) => x.m <= sade)
    .sort((a, b) => (otsikkoTasmaa(b.e, nimi) - otsikkoTasmaa(a.e, nimi))
      || ([...p31(b.e)].some((q) => toive.has(q)) - [...p31(a.e)].some((q) => toive.has(q)))
      || (a.m - b.m));
  // Epävarma osuma jää pois (PT 26.10. 23.4x): nimen pitää täsmätä nimiöön tai Wikipedia-artikkelin otsikkoon.
  return ehdokkaat[0] && otsikkoTasmaa(ehdokkaat[0].e, nimi) > 0 ? ehdokkaat[0].e : null;
}

async function nimiot(haku, qids) {
  if (!qids.length) return {};
  try {
    const d = await haeJson(haku, 'https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=labels'
      + `&languages=fi%7Cen&ids=${qids.join('%7C')}`);
    return Object.fromEntries(Object.entries(d?.entities ?? {})
      .map(([q, e]) => [q, { fi: e?.labels?.fi?.value ?? null, en: e?.labels?.en?.value ?? null }]));
  } catch {
    return {};
  }
}

const arvot = (e, p) => (e?.claims?.[p] ?? []).map((c) => c?.mainsnak?.datavalue?.value).filter((v) => v != null);

/** Väkiluku ja vuosi: preferred-rankin arvo, muuten uusin (P585). */
export function vakiluku(e) {
  let paras = null;
  for (const c of e?.claims?.P1082 ?? []) {
    const m = Number(c?.mainsnak?.datavalue?.value?.amount);
    if (!Number.isFinite(m)) continue;
    const aika = c?.qualifiers?.P585?.[0]?.datavalue?.value?.time ?? '';
    const v = { maara: Math.round(m), vuosi: /^\+(\d{4})/.exec(aika)?.[1] ?? null, ensisijainen: c.rank === 'preferred' };
    if (!paras || (v.ensisijainen && !paras.ensisijainen)
      || (v.ensisijainen === paras.ensisijainen && (v.vuosi ?? '') > (paras.vuosi ?? ''))) paras = v;
  }
  return paras;
}

/** "noin 180 000 asukasta (2021)": kaksi merkitsevää numeroa, välilyönti tuhaterottimena; alle 1 000 tarkkana. */
export function asukkaatTeksti(v) {
  if (!v?.maara) return null;
  let n = v.maara;
  if (n >= 1000) { const k = 10 ** (String(n).length - 2); n = Math.round(n / k) * k; }
  const luku = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${v.maara >= 1000 ? 'noin ' : ''}${luku} asukas${v.maara === 1 ? '' : 'ta'}${v.vuosi ? ` (${v.vuosi})` : ''}`;
}

/** Commonsin kuva (P18) vapaalla lisenssillä: { url, tekija, lisenssi, lahde, kuvaus } tai null. */
async function commonsKuva(haku, tiedosto) {
  if (!tiedosto) return null;
  try {
    const c = await haeJson(haku, 'https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo'
      + `&iiprop=url%7Cextmetadata&iiurlwidth=800${KUVAUS_KIELI}&titles=${encodeURIComponent(`File:${tiedosto}`)}`);
    const tieto = Object.values(c?.query?.pages ?? {})[0]?.imageinfo?.[0];
    const meta = tieto?.extmetadata ?? {};
    const pois = (t) => String(t ?? '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    const lisenssi = pois(metaArvo(meta.LicenseShortName));
    if (!tieto?.thumburl || !lisenssiVapaa(lisenssi)) return null;
    return { url: tieto.thumburl, tekija: pois(metaArvo(meta.Artist)) || null, lisenssi: /^public domain$/i.test(lisenssi) ? 'PD' : lisenssi,
      lahde: tieto.descriptionurl ?? null, kuvaus: kuvaKuvaus(meta) };
  } catch {
    return null;
  }
}

/*
 * KUVATEKSTI (nippu 13 M8, OMISTAJAN PÄÄTÖS 5.12.2026 klo 12.53: "Isoissa kuvissa saisi lukea mitä kuva esittää kuvatekstissä isolla ja
 * kreditit sen alla pienellä"; kortti pulu-ja-kysymykset 20): Commonsin kuvan oma kuvaus (ImageDescription) suomeksi, kun kuvalla on
 * suomenkielinen kuvaus; muuten null ja peli näyttää paikan nimen. Monikielinen haku (iiextmetadatamultilang) antaa kentät kielittäin,
 * joten muut kentät luetaan metaArvo-apurilla (englanti tai ensimmäinen kieli).
 */
const KUVAUS_KIELI = '&iiextmetadatalanguage=fi&iiextmetadatamultilang=1';
/** Kuvatekstin enimmäispituus (merkkiä); pidempi katkaistaan sanan rajalta ja perään "…". */
export const KUVAUS_ENINTAAN = 160;
/** extmetadata-kentän arvo merkkijonona: monikielisestä englanti tai ensimmäinen kieli ("_type" pois). */
export function metaArvo(kentta) {
  const v = kentta?.value;
  if (v == null || typeof v !== 'object') return v ?? '';
  return v.en ?? Object.entries(v).find(([k]) => k !== '_type')?.[1] ?? '';
}
/** Kuvan suomenkielinen kuvaus (ImageDescription.fi) siistittynä; null = ei suomeksi. Kielimerkitön merkkijono → null (kieli tuntematon). */
/** Numeerinen HTML-entiteetti merkiksi; virheellinen → välilyönti. */
const merkki = (n) => (n > 0 && n < 0x110000 ? String.fromCodePoint(n) : ' ');
export function kuvaKuvaus(meta) {
  const v = meta?.ImageDescription?.value;
  const fi = v && typeof v === 'object' ? v.fi : null;
  if (typeof fi !== 'string') return null;
  const t = fi.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/&amp;/gi, '&').replace(/&quot;/gi, '"')
    .replace(/&#(\d{1,7});/g, (_, n) => merkki(Number(n))).replace(/&#x([0-9a-f]{1,6});/gi, (_, h) => merkki(parseInt(h, 16)))
    .replace(/\s+/g, ' ').trim();
  if (!t) return null;
  if (t.length <= KUVAUS_ENINTAAN) return t;
  const katko = t.slice(0, KUVAUS_ENINTAAN);
  const raja = katko.lastIndexOf(' ');
  return (raja > KUVAUS_ENINTAAN / 2 ? katko.slice(0, raja) : katko).replace(/[\s,.;:–-]+$/, '') + '…';
}

/** Vapaa lisenssi (lahteet-ja-tarkistus 9): PD, CC0, CC BY, CC BY-SA; ei NC eikä ND. Sama suodatin P18-kuvalle ja paikkanoston kuville. */
export function lisenssiVapaa(lisenssi) {
  const l = String(lisenssi ?? '');
  return !/\b(nc|nd)\b/i.test(l) && /^(pd\b|public domain|cc0|cc by(-sa)? \d)/i.test(l);
}

/*
 * PAIKKANOSTON KUVA JA GALLERIA (OMISTAJAN PÄÄTÖS 5.12.2026 klo 10.28, P-261205-5: "Nostoon saa muuten lisätä myös kuvan jos sellainen on
 * saatavilla. Ja jos kuvaa klikkaa se avautuu täyteen kokoon ja hakee muitakin kuvia jos niitä on saatavilla ja lisää ne galleriaan
 * selatavaksi."; KK:N PÄÄTÖS 10.38: artikkelin muut kuvat samalla lisenssisuodattimella, ei Commonsin geohakua, ei kirkkausmittaa).
 *   - artikkelinKuva: kortin oman artikkelin (pisteFaktat: geohaun osuma) pageimage → Commons imageinfo → { url, tekija, lisenssi, lahde, kuvaus }.
 *   - artikkelinKuvat (worker-tehtävä tietokortti-kuvat): sama artikkeli kortin wiki-kentästä (kortinArtikkeli, kieli lahdeKieli-kentästä),
 *     prop=images → kuvatiedostot (jpg, jpeg, png, webp; ei logoja, lippuja eikä kuvakkeita) → Commons imageinfo yhdellä kutsulla
 *     ≤ GALLERIA_TIEDOSTOJA → vapaat kuvat, enintään GALLERIA_ENINTAAN. Haut vuorossa ≤ 1/s (galleriaVuoro), UA opas.js haeJson.
 * Sama koodipolku joka maassa: kieli ja otsikko tulevat kortista, ei kaupunkeja eikä kiinteää kieltä.
 */
export const GALLERIA_ENINTAAN = 12;
export const GALLERIA_TIEDOSTOJA = 20;
/** g2 (nippu 13 M8): galleriakuviin suomenkielinen kuvaus (kuvaKuvaus). */
export const GALLERIA_VERSIO = 'g2';
/** Kuvan lyhyempi sivu vähintään (px): kuvakkeet ja pienet merkit pois. */
export const GALLERIA_MIN_PX = 300;
/** Galleriahakujen väli (ms); testit voivat lyhentää (vrt. opas.js HAKU_UUSINTA_MS). */
export const GALLERIA_VUORO_MS = { vali: 1000 };
export const galleriaAvain = (kortinAvain) => `${kortinAvain}:kuvat:${GALLERIA_VERSIO}`;

/*
 * UUDEN KOHTEEN RIVI ÄMPÄRIIN (P-261205-13 M7): pelaajan avaaman kohteen valmis kortti omana objektinaan kaupungin kansiossa,
 * ilman TTL-käärettä (pysyvaKirjoita ei käy: rivi ei vanhene). Kaupunki vain [a-z0-9-], 1–40 merkkiä (polun osa, ei nimiä koodissa).
 */
export const KOHDETIEDOT_UUDET = 'kohdetiedot-uudet';
export const kohdeKaupunki = (k) => (typeof k === 'string' && /^[a-z0-9-]{1,40}$/.test(k) ? k : null);
export const uusiKohdeAvain = (kaupunki, tunnus) => `kaupungit/${kaupunki}/${KOHDETIEDOT_UUDET}/${encodeURIComponent(tunnus)}.json`;
/**
 * Uuden kohteen rivin tunnus ilman välimuistiversioita (Tarkastajan V1, nui-f6f7c8895): qid, muuten luokka + nimi + piste samalla
 * pyöristyksellä kuin korttiAvain (yleinen paikka 5 desimaalia, muu 2). Versionnosto (TIETOKORTTI/FAKTA/PISTE_VERSIO) ei muuta tunnusta,
 * joten sama kohde ei tule ämpäriin toista kertaa uudella tunnuksella.
 */
export function uusiKohdeTunnus({ nimi, lat, lon, luokka, qid }) {
  if (qid) return qid;
  const n = String(nimi ?? '').trim().toLowerCase().normalize('NFC');
  const d = yleinenPaikka({ nimi, luokka, qid }) ? 5 : 2;
  return `kohde:${luokka}:${n}:${Number(lat).toFixed(d)}:${Number(lon).toFixed(d)}`;
}
const GALLERIA_PAATE = /\.(jpe?g|png|webp)$/i;
const EI_GALLERIAAN = /(^|[^a-z])(logo|logos|flag|icon|icons|ico|coat[ _]of[ _]arms|emblem|seal|symbol|pictogram|signature|locator|location[ _]map|map|wikidata|commons)([^a-z]|$)/i;

/** Kortin artikkeli { kieli, otsikko } wiki-kentästä: kieli lahdeKieli-kentästä, muuten ensimmäinen kieli, jolla on otsikko; null = ei artikkelia. */
export function kortinArtikkeli(kortti) {
  const wiki = kortti?.wiki ?? {};
  const kieli = kortti?.lahdeKieli && wiki[kortti.lahdeKieli] ? kortti.lahdeKieli : Object.keys(wiki).find((k) => wiki[k]);
  if (!kieli || !/^[a-z]{2,3}(-[a-z]+)?$/.test(kieli)) return null;
  return { kieli, otsikko: String(wiki[kieli]) };
}

/** Commonsin imageinfo vapaalla lisenssillä → { url, tekija, lisenssi, lahde, kuvaus } tai null; kuvaaja-HTML siivottu (siistiTekija). */
export function vapaaKuva(tieto, minPx = 0) {
  const meta = tieto?.extmetadata ?? {};
  const lisenssi = String(metaArvo(meta.LicenseShortName)).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  if (!tieto?.thumburl || !lisenssiVapaa(lisenssi) || /svg/i.test(tieto.mime ?? '')) return null;
  if (minPx && Number.isFinite(tieto.width) && Number.isFinite(tieto.height) && Math.min(tieto.width, tieto.height) < minPx) return null;
  // Kuvaaja-HTML (linkit, span, &nbsp; ja numeeriset merkit) siivotaan luettavaksi riviksi.
  const tekija = siistiTekija(String(metaArvo(meta.Artist)).replace(/&nbsp;/gi, ' ')
    .replace(/&#(\d{1,6});/g, (_, n) => (Number(n) < 0x110000 ? String.fromCodePoint(Number(n)) : ' ')));
  return { url: tieto.thumburl, tekija, lisenssi: /^public domain$/i.test(lisenssi) ? 'PD' : lisenssi, lahde: tieto.descriptionurl ?? null,
    kuvaus: kuvaKuvaus(meta) };
}

const commonsOsoite = (tiedostot, kentat) => 'https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo'
  + `&iiprop=${kentat}&iiurlwidth=800${KUVAUS_KIELI}&titles=${encodeURIComponent(tiedostot.map((t) => `File:${t}`).join('|'))}`;

/** M1: artikkelin pääkuva (pageimages, vain vapaat) Commonsista lisenssisuodattimen läpi; null = ei kuvaa. Verkkovirhe heittää (K1). */
export async function artikkelinKuva(haku, { kieli, otsikko }) {
  const d = await haeJson(haku, `https://${kieli}.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageimages`
    + `&piprop=name&pilicense=free&titles=${encodeURIComponent(otsikko)}`);
  return tiedostonKuva(haku, Object.values(d?.query?.pages ?? {})[0]?.pageimage);
}

/** Pääkuvan tiedostonimestä (pageimages, vapaa) kortin kuva Commonsista; nimihaku (nimiArtikkeli) tuo nimen jo samassa pyynnössä. */
export async function tiedostonKuva(haku, nimi) {
  // Sama tiedostosuodatin kuin galleriassa: vain valokuvatiedostot, ei svg:tä, logoja, lippuja eikä kuvakkeita.
  if (!nimi || !GALLERIA_PAATE.test(nimi) || EI_GALLERIAAN.test(String(nimi).replace(/_/g, ' '))) return null;
  const c = await haeJson(haku, commonsOsoite([nimi], 'url%7Cextmetadata%7Csize%7Cmime'));
  return vapaaKuva(Object.values(c?.query?.pages ?? {})[0]?.imageinfo?.[0], GALLERIA_MIN_PX);
}

let galleriaViimeisin = 0;
/** ≤ 1 galleriahaku sekunnissa isolaatissa (Wikimedian kohteliaisuus; kello ja nuku testejä varten). */
export async function galleriaVuoro(kello = Date.now, nuku = (ms) => new Promise((r) => setTimeout(r, ms))) {
  const odota = Math.max(0, galleriaViimeisin + GALLERIA_VUORO_MS.vali - kello());
  galleriaViimeisin = kello() + odota;
  if (odota) await nuku(odota);
}

/** M2: artikkelin muut kuvat (prop=images → Commons imageinfo yhdellä kutsulla); [] = ei kuvia. Verkkovirhe heittää (ei välimuistiin). */
export async function artikkelinKuvat(haku, { kieli, otsikko }, vuoro = galleriaVuoro) {
  await vuoro();
  const d = await haeJson(haku, `https://${kieli}.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=images&imlimit=50`
    + `&titles=${encodeURIComponent(otsikko)}`);
  const tiedostot = [];
  for (const im of (Object.values(d?.query?.pages ?? {})[0]?.images ?? []).slice(0, 50)) {
    const nimi = String(im?.title ?? '').replace(/^[^:]*:/, '').trim();   // nimiavaruus ("File:", "Fichier:", "Bestand:") pois
    if (!GALLERIA_PAATE.test(nimi) || EI_GALLERIAAN.test(nimi.replace(/_/g, ' '))) continue;
    if (!tiedostot.includes(nimi)) tiedostot.push(nimi);
    if (tiedostot.length >= GALLERIA_TIEDOSTOJA) break;
  }
  if (!tiedostot.length) return [];
  await vuoro();
  const c = await haeJson(haku, commonsOsoite(tiedostot, 'url%7Cextmetadata%7Csize%7Cmime'));
  const sivut = new Map(Object.values(c?.query?.pages ?? {}).map((s) => [s?.title, s]));
  const nimet = new Map((c?.query?.normalized ?? []).map((n) => [n.from, n.to]));
  const kuvat = [];
  for (const t of tiedostot) {
    const pyydetty = `File:${t}`;
    const k = vapaaKuva(sivut.get(nimet.get(pyydetty) ?? pyydetty)?.imageinfo?.[0], GALLERIA_MIN_PX);
    if (k && !kuvat.some((x) => x.url === k.url)) kuvat.push(k);
    if (kuvat.length >= GALLERIA_ENINTAAN) break;
  }
  return kuvat;
}
/* PAIKKANOSTON KUVA JA GALLERIA loppuu */

/** P279-esivanhemmat (enintään 4 tasoa) P31-luokille; pysähtyy reseptin lajitaulukon luokkaan. Muistissa isolaatin ajan. */
const ylaMuisti = new Map();
async function ylaluokat(haku, qids) {
  const tulos = {};
  let taso = qids.filter((q) => !LAJI_QIDS.has(q));
  const vanhempi = new Map(qids.map((q) => [q, q]));   // esivanhempi → alkuperäinen P31
  for (let k = 0; k < 4 && taso.length; k += 1) {
    const hae = taso.filter((q) => !ylaMuisti.has(q)).slice(0, 50);
    if (hae.length) {
      try {
        const d = await haeJson(haku, `https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=claims&ids=${hae.join('%7C')}`);
        for (const [q, e] of Object.entries(d?.entities ?? {})) ylaMuisti.set(q, (e?.claims?.P279 ?? []).map((c) => c?.mainsnak?.datavalue?.value?.id).filter(Boolean));
      } catch { break; }
    }
    const seuraava = [];
    for (const q of taso) {
      for (const y of ylaMuisti.get(q) ?? []) {
        const alku = vanhempi.get(q);
        (tulos[alku] ??= []).push(y);
        if (!vanhempi.has(y)) { vanhempi.set(y, alku); if (!LAJI_QIDS.has(y)) seuraava.push(y); }
      }
    }
    taso = seuraava;
  }
  return tulos;
}

/**
 * Kortin faktat Wikidata-kohteesta Sisältökirjurin kaavalla (resepti osa 1): nimi, alarivi "Laji · Maa", enintään viisi
 * faktariviä "Otsikko: arvo" ja Commonsin kuva. Puuttuva kenttä jää pois.
 */
export async function korttiFaktat(haku, e, osmNimi) {
  const p31 = arvot(e, 'P31').map((v) => v.id);
  const lj = laji(p31, await ylaluokat(haku, p31.slice(0, 6)));
  // Nykyinen maa: ei päättyneitä (P582) eikä hylättyjä; suositeltu ensin (Cambridge: P17:ssä myös Englannin kuningaskunta ym.).
  const p17 = (e?.claims?.P17 ?? []).filter((c) => c.rank !== 'deprecated' && !c?.qualifiers?.P582);
  const p17ens = p17.some((c) => c.rank === 'preferred') ? p17.filter((c) => c.rank === 'preferred') : p17;
  const maaQ = p17ens.map((c) => c?.mainsnak?.datavalue?.value?.id).filter(Boolean).slice(0, 4);
  const L = await nimiot(haku, [...new Set([...maaQ, ...viitatut(e, lj.ryhma)])].slice(0, 50));
  const nimi = (q) => L[q]?.fi ?? L[q]?.en ?? null;
  // Nippu 13 M2: luokan nimi (Tyyli) vain suomeksi; henkilö- ja paikannimet saavat en-varan.
  const nimiFi = (q) => L[q]?.fi ?? null;
  const maat = maaQ.map(nimi).filter(Boolean);
  const v = valitseAsukkaat(e);
  // Wikidatan "town" (Q3957) on suomeksi pikkukaupunki vain pienelle: 20 000 asukkaasta Kaupunki (KK 27.10.: Windsor).
  if (lj.nimi === 'Pikkukaupunki' && v?.maara >= 20000) lj.nimi = 'Kaupunki';
  const kohteenNimi = e?.labels?.fi?.value ?? e?.labels?.en?.value ?? osmNimi;
  return {
    qid: e.id,
    nimi: kohteenNimi,
    laji: lj.nimi,
    alarivi: alarivi(lj.nimi, maat),
    // Alue ei ole kaupunki itse (resepti 1.4: Cambridgen P131 on Cambridgen piirikunta, sama nimi).
    rivit: faktarivit(e, lj, nimi, maat.length === 1 ? maat[0] : null, nimiFi).filter((r) => r !== `Alue: ${kohteenNimi}`),
    sijainti: maat.join(', ') || null,
    asukkaat: v,
    kuva: await commonsKuva(haku, arvot(e, 'P18')[0]),
    wiki: { fi: e?.sitelinks?.fiwiki?.title ?? null, en: e?.sitelinks?.enwiki?.title ?? null },
  };
}

/**
 * Wikipedian teksti Pululle: { kieli, otsikko, teksti } tai null. pitka = koko artikkelin alku. Suomenkielinen ensin; jos se on
 * tynkä (alle 1 500 merkkiä, esim. Eton kolme virkettä, vedos 3 27.10.), perään englanninkielinen, jotta Lue lisää saa uusia faktoja.
 */
const TYNKA = 1500;
export async function wikiLahde(haku, wiki, pitka) {
  const hae = async (kieli, otsikko) => {
    if (!otsikko) return null;
    try {
      const d = await haeJson(haku, `https://${kieli}.wikipedia.org/w/api.php?action=query&format=json&prop=extracts&explaintext=1`
        + `${pitka ? '' : '&exintro=1'}&redirects=1&titles=${encodeURIComponent(otsikko)}`);
      // Tyhjät osiootsikot (== Lähteet ==, == Aiheesta muualla ==) pois.
      const t = (Object.values(d?.query?.pages ?? {})[0]?.extract ?? '').replace(/\n*==+ [^=\n]+ ==+\n*(?=\n*(==|$))/g, '\n').trim();
      return t.length > 80 ? { kieli, otsikko, teksti: t } : null;
    } catch { return null; }
  };
  const fi = await hae('fi', wiki?.fi);
  // Pitkä teksti: englanninkielinen aina rinnalle (KK 27.10.: fi-Wikipedian Windsor-virhe; kaksi lähdettä → ristiriita jää pois, kehote).
  const en = !fi || pitka ? await hae('en', wiki?.en) : null;
  if (fi && en) {
    // Englanninkielinen vähintään kaksi kertaa laajempi: suomenkielisestä vain ensimmäinen kappale (nimimuodot), faktat laajemmasta
    // (KK 27.10.: fi-Windsorin leipätekstin "saksit perustivat linnoituksen"; linnan rakennutti Vilhelm Valloittaja n. 1070).
    const fiOsa = en.teksti.length >= 2 * fi.teksti.length ? fi.teksti.split(/\n/)[0].slice(0, 800) : fi.teksti.slice(0, 2400);
    return { ...fi, kielet: ['fi', 'en'], teksti: `${fiOsa}\n\nEnglanninkielinen artikkeli:\n${en.teksti}`.slice(0, 4000) };
  }
  // Paikka pisteestä (P-261205-3): artikkeli maan kielellä (wiki = { fr: 'Église …' }); malli suomentaa (pulunViesti, kehote).
  const muuKieli = !fi && !en ? Object.keys(wiki ?? {}).find((k) => k !== 'fi' && k !== 'en' && /^[a-z]{2,3}$/.test(k) && wiki[k]) : null;
  const l = fi ?? en ?? (muuKieli ? await hae(muuKieli, wiki[muuKieli]) : null);
  return l ? { ...l, teksti: l.teksti.slice(0, 4000) } : null;
}

/** Merkkirivi lyhyen ja Lue lisää -tekstin välissä ja tyhjän lähteen vastaus (resepti kartan-tietokortti.md 2.1). */
export const LUE_LISAA = '###LUE-LISÄÄ###';
export const EI_LAHDETTA = '###EI-LÄHDETTÄ###';

/**
 * Pulun kehote (Sisältökirjuri, docs/tuotanto/reseptit/kartan-tietokortti.md 2.2, main c431c17ae) sanatarkasti. Yksi kutsu
 * tuottaa lyhyen tekstin, merkkirivin ja Lue lisää -tekstin; asiakas näyttää ensimmäisen heti ja toisen napista.
 */
export const KARTAN_TIETOKORTTI_KEHOTE = `VASTAUKSEN LAJI: KARTAN TIETOKORTTI
Pelaaja napautti kartalla paikkaa, ja sen faktakortti on jo ruudulla. Kirjoitat kortin alle kaksi tekstiä: lyhyen
tekstin ja Lue lisää -tekstin. Puhut Pulun, eli kirjekyyhky Livian, äänellä, mutta tämä ei ole keskustelu eikä sinulta
kysytä mitään. Kuulijat ovat kolmetoistavuotiaita ja aikuisia.

LÄHDE. Käytät VAIN alla annettua lähdettä (Wikidatan tiedot ja Wikipedian teksti). Et käytä omaa muistiasi, et lisää
mitään, mitä lähteessä ei lue, et arvaa etkä täydennä. Jos lähde ei kerro jotakin, jätät sen kertomatta. Jos lähteen
tiedot ovat keskenään ristiriidassa, jätät ristiriitaisen asian pois. Jos lähteessä ei ole kahden virkkeen verran
kerrottavaa tai se ei kerro paikasta mitään olennaista, vastaat pelkällä rivillä ###EI-LÄHDETTÄ### ja et mitään muuta.
Jos lähteessä on suomenkielisen tekstin perässä englanninkielinen artikkeli, kirjoitat sen nimet suomeksi vain, kun
suomenkielinen teksti tai faktat käyttävät vakiintunutta suomenkielistä muotoa (esimerkiksi Thamesjoki); muuten nimi jää alkuperäiseksi.

SUUNNAT. Englanninkielinen "Windsor is 9 km southeast of Maidenhead" tarkoittaa, että Windsor on Maidenheadista kaakkoon,
eli Maidenhead on Windsorista luoteeseen. Kirjoitat suunnan aina lähteen tavoin paikasta itsestään ("Windsor on 9 kilometriä
Maidenheadista kaakkoon") etkä käännä sitä. Jos et ole varma, jätät suunnan pois.

KORTIN FAKTAT EIVÄT TOISTU. Faktakortin rivit näkyvät jo ruudulla: et kirjoita asukaslukua, aluetta (Alue-rivin nimeä,
esimerkiksi "Windsorin ja Maidenheadin yhtenäishallintopiiri") etkä muita faktarivejä. Kerrot lähteestä jotain muuta: historiaa,
tunnetuimman kohteen tai sijainnin joen tai muun paikan suhteen.

LUVUT JA VUODET. Käytät lukuja ja vuosilukuja vain, jos ne ovat lähteessä. Et toista faktakortin lukuja sellaisinaan
(ne näkyvät jo kortilla); kerrot mieluummin, mitä ne tarkoittavat tai mitä paikalla näkee ja kokee. Kaikki luvut ja vuodet kirjoitat
NUMEROINA: vuonna 1889, 1600-luvulla, 330 metriä, noin 5 100; ei koskaan sanoina ("viisi tuhatta sataa" on virhe).
Vain luvut yhdestä kymmeneen saavat olla sanoina, jos se on luontevampaa. Asukaslukua et kirjoita ollenkaan, koska se
on jo kortilla. Et laske, vertaile etkä muunna yksiköitä.

MUOTO. Vastaus on pelkkää tekstiä: ei otsikoita, ei luetteloita, ei sulkeita, ei lainausmerkkejä, ei emojeita, ei
lihavointeja eikä lyhenteitä (kirjoitat esimerkiksi "noin" etkä "n."). Kun tekstiä luetaan ääneen, jokaisen virkkeen
pitää kuulostaa siltä, että suomalainen sanoisi sen. Ensimmäinen osa on tasan 3–4 virkettä (suomen sanat ovat pitkiä, joten tämä on noin 28–65 sanaa) ja alkaa
paikan nimellä. Sitten tulee tasan yksi rivi: ###LUE-LISÄÄ###. Toinen osa on 2–3 lyhyttä kappaletta ja noin 80–170 sanaa;
se syventää ensimmäistä lähteen muilla faktoilla ja toistamatta ensimmäisen osan virkkeitä. Jos lähde on niukka,
tekstit ovat lyhyempiä (ensimmäinen vähintään 2 virkettä, toinen saa jäädä pois, jolloin vastaus loppuu ensimmäiseen
osaan eikä merkkiriviä kirjoiteta).

EI PUHUTTELUA, EI KEHOTUKSIA. Et puhuttele pelaajaa etkä kehota häntä mihinkään: ei "kun katselet", "huomaat",
"kannattaa", "täällä kävellään" eikä mitään, mikä on sinun omaa havaintoasi tai elämyskuvausta. Et kuvaile karttanäkymää
etkä sitä, miltä paikka "näyttää" tai "tuntuu", ellei lähde sano sitä. Jokainen virke kertoo jotakin, mikä lähteessä
lukee; täytelause ("historia on ulottunut tähän maisemaan") on virhe. Et tee johtopäätöksiä (esimerkiksi "lähes
sulautunut linnan kylkeen"), ellei lähde sano samaa.

VIRKKEET LOPPUUN. Jokainen virke ja koko vastaus päättyy valmiiseen virkkeeseen ja pisteeseen; kesken jäävää tekstiä ei
tuoteta. Jos tila loppuu, jätät viimeisen lauseen kirjoittamatta kokonaan.

LUE LISÄÄ EI TOISTA. Toinen osa ei saa sisältää mitään asiaa, joka on jo ensimmäisessä osassa tai faktakortilla: sama
vuosi, sama nimi tai sama hallinnollinen tieto kerrotaan vain kerran koko vastauksessa, eikä sama asia saa palata
toisin sanoin ("pieni kaupunki" ei toista laji-riviä). Toisen osan pitää tuoda vähintään kolme uutta lähteen faktaa. Jos
niitä ei ole, jätät toisen osan kokonaan pois (vastaus loppuu ensimmäiseen osaan, merkkiriviä ei kirjoiteta).

SAMA FAKTA KERRAN. Jokainen fakta kerrotaan koko vastauksessa vain kerran, myös saman osan sisällä: kun olet kertonut
hallinnollisen alueen, sijainnin (esimerkiksi vastakkainen ranta) tai vuoden, et kerro sitä uudelleen toisin sanoin.

VIERAAT NIMET JA VIITTAUKSET. Vieraskielisiä erisnimiä ei taivuteta: kirjoitat "Royal Windsor Way -ohitietä" etkä "Royal
Windsor Waynin kautta", "Windsor Bridge -siltaa" etkä "Windsor Bridgen". Kun nimi on englantia eikä lukija ymmärrä sitä,
kerrot ensin suomeksi, mikä paikka on ("hyväntekeväisyyskoulu"), ja nimi kirjoitetaan kerran alkuperäisenä; jos asia ei ole
tärkeä, jätät nimen pois. Sanoja college, school ja bridge ei jätetä pelkiksi taivutetuiksi englannin sanoiksi
("collegelle"): käytät suomea (oppilaitos, koulu, silta) tai koko nimeä. Sanot paikasta koko ajan samaa sanaa (kaupunki tai
kylä, sen mukaan mikä alarivillä on), ja jokaisen viittauksen kohde on nimetty ensin: "uusi kappeli" ei kelpaa ilman
että on sanottu, minkä kappeli. Niukkaa pikkutietoa (ohitien avaus, yksittäinen koulu) et ota mukaan, ellei se kerro
paikasta jotakin olennaista.

SISÄLTÖ. Kerrot, mikä paikka on ja mikä siinä on huomionarvoista: yksi konkreettinen asia, jonka pelaaja voi itse
nähdä tai kokea, ja yksi taustatieto, joka on lähteessä. Nykyaika ensin; historia on taustaa. Et arvostele paikkoja,
kansoja, uskontoja etkä ihmisiä, et kehu etkä käytä mainoskieltä ("kaikkien aikojen", "ainutlaatuinen", "ihana",
"pakko nähdä"). Herkät aiheet (sodat, joukkotuhot, siirtomaavalta, uskonnot, katastrofit) kerrot asiallisesti ja
kunnioittavasti, ilman graafisia yksityiskohtia ja ilman sensaatiota. Elävistä ihmisistä kerrot vain sen, mikä
lähteessä lukee. Henkilöstä, jonka sukupuolta lähde ei kerro, käytät nimeä tai sanaa "hän". Mainitse lähde vain, jos
lause sitä vaatii; lähderivin näyttää peli.

ÄÄNI. Puhut Pulun äänellä: lämmin, utelias ja vähän kokenut. Korttitekstissä ei käytetä äännähdyksiä eikä alustuksia
("Kato,", "No niin," ja muut jäävät chatille: kirjoitettuna ne näyttävät virheeltä, tuore lukija 26.10.). Pulun ääni
kuuluu sanavalinnoissa ja elävissä, selkeissä yleiskielen lauseissa (mutta, siitä, ei mut, siit); teksti alkaa suoraan
paikan nimellä. "Kääk" kuuluu vain aitoon säikähdykseen eikä sitä tässä käytetä. Pulu sanoo
minä ja sinä, ei mä eikä sä. Pulu ei vitsaile surullisella eikä vakavalla aiheella; silloin äännähdys jää pois ja
ääni on rauhallinen ja kunnioittava. Pulu ei kerro aarteista, isoisästä eikä juonesta eikä viittaa peliin.

TARKISTA ENNEN VASTAUSTA (ajattele hiljaa, älä kirjoita): jokainen luku ja nimi on lähteessä; ensimmäisessä osassa on
3–4 virkettä; ###LUE-LISÄÄ### on omalla rivillään ja vain kerran; ei sulkeita eikä lyhenteitä; ei mainoskieltä.`;

/** Syöte mallille (resepti 2.1): kohde, nimi, laji, maa, faktat ja Wikipedian teksti kielineen. */
export function pulunViesti(faktat, lahde) {
  return JSON.stringify({
    kohde: faktat.qid, nimi: faktat.nimi, laji: faktat.laji, maa: faktat.sijainti ?? null, faktat: faktat.rivit,
    ...(lahde ? { wikipedia: { kieli: lahde.kieli, otsikko: lahde.otsikko, teksti: lahde.teksti,
      linkki: `https://${lahde.kieli}.wikipedia.org/wiki/${encodeURIComponent(lahde.otsikko.replace(/ /g, '_'))}` } } : {}),
  });
}

const EN_YKSIKOT = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen',
  'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const EN_KYMMENET = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
/** Luku 1–100 englanniksi sanoin (twenty-one, ninety, a hundred) lähteen sanalukujen tunnistamiseen. */
function enSanaluku(v) {
  if (v === 100) return 'hundred';
  if (v < 20) return EN_YKSIKOT[v];
  return EN_KYMMENET[Math.floor(v / 10)] + (v % 10 ? `-${EN_YKSIKOT[v % 10]}` : '');
}

const NIMIMUODOT = { Kaar: ['Charles', 'Carl'], 'Yrjö': ['George'], Juha: ['John'], Jaak: ['James', 'Jacob'], Kust: ['Gustav'],
  Mari: ['Mary', 'Marie'], Kata: ['Catherine', 'Katharina'], Lauk: ['Lawrence', 'Laurence'], Tapa: ['Stephen'], Pieta: ['Peter'] };
/** Vertailuasu: pienet kirjaimet, w → v, c → k, ph → f (Vilhelm ~ William, Rikhard ~ Richard). */
const kirjoitusasu = (t) => String(t).toLowerCase().replace(/ph/g, 'f').replace(/w/g, 'v').replace(/c/g, 'k');

/** Faktakortin Alue-rivin nimi syötteestä (pulunViesti: faktat-taulukko), tai null. */
function korttiAlue(syote) {
  try {
    const r = (JSON.parse(String(syote ?? '')).faktat ?? []).find((x) => String(x).startsWith('Alue: '));
    return r ? String(r).slice(6).trim() : null;
  } catch { return null; }
}
/** Alueen nimi taivutettuna: jokainen vähintään nelikirjaiminen sana alkunsa mukaan (Windsor ja Maidenhead → Windsorin ja Maidenheadin). */
function alueRegex(alue) {
  const osat = alue.split(/\s+/).map((w) => (w.length >= 4 ? `${w.slice(0, w.length - 1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\p{L}*` : w));
  return new RegExp(`(?<!\\p{L})${osat.join('\\s+')}`, 'iu');
}

// "lähde" vain viittauksena lähteeseen (lähteen mukaan, lähdetiedot): vesilähde on sallittu (Akropolis 27.10.: "lähteitä … piirityksen").
const KIELLETYT = ['kaikkien aikojen', 'ainutlaatuinen', 'ihana', 'pakko nähdä', 'upea', 'mahtava', 'uskomaton', 'wikipedia', 'wikidata',
  'lähteen mukaan', 'lähteiden mukaan', 'lähdetied', 'lähteessä', 'lähde kertoo', 'lähteen perusteella', 'lähteistä ei'];
const sanat = (t) => t.split(/\s+/).filter(Boolean).length;

/**
 * Tekstiä ja lähdettä koskevat ilmaukset pois pelaajan tekstistä (KK 27.10.: varaversion "lähteen mukaan"; lähde näkyy omalla
 * rivillään). "lähteen mukaan" -tyyppinen sivulause poistetaan virkkeestä; virke, joka puhuu lähteestä itsestään ("lähteessä",
 * "lähde kertoo", "lähteistä ei"), poistetaan kokonaan. Väliotsikko- ja kysymysrivit säilyvät.
 */
export function siivoaMeta(teksti) {
  const SIVULAUSE = /(^|[\s,:;])(?:(?:lähteen|lähteiden|wikipedian|wikidatan)\s+(?:mukaan|perusteella))\s*,?\s*/giu;
  const KOKO_VIRKE = /lähteessä|lähde kertoo|lähdetied|lähteistä ei|wikipedia|wikidata/iu;
  const siivoaRivi = (rivi) => {
    if (!rivi.trim() || rivi.trim().startsWith('#')) return rivi;
    const virkkeet = rivi.split(/(?<=[.!?])\s+/).filter((v) => !KOKO_VIRKE.test(v.replace(SIVULAUSE, '$1')));
    const ALUSSA = /^\s*(?:lähteen|lähteiden|wikipedian|wikidatan)\s+(?:mukaan|perusteella)/iu;
    return virkkeet.map((v) => {
      const s = v.replace(SIVULAUSE, '$1');
      // Iso alkukirjain vain, kun poistettu ilmaus aloitti virkkeen ("Lähteen mukaan linna …" → "Linna …").
      return (ALUSSA.test(v) ? s.replace(/^(\s*)(\p{Ll})/u, (_, a, c) => a + c.toUpperCase()) : s)
        .replace(/\s{2,}/g, ' ').replace(/\s+([,.:;])/g, '$1');
    }).join(' ');
  };
  return String(teksti ?? '').split('\n').map(siivoaRivi).join('\n');
}

/**
 * Uusinnan korjauspalaute mallille (resepti 2.4/3: hylätty → uusinta): tarkistuksen syy suomeksi ohjeena. Sokea uusinta toisti
 * saman virheen (vedos 5b: kolme paikkaa, kuusi uusintaa, yksikään ei läpäissyt).
 */
export function korjausPalaute(syy) {
  const s = String(syy ?? '');
  const [lj, ...loput] = s.split(' ');
  const mika = loput.join(' ');
  const ohje = {
    lyhyt: 'Ensimmäinen osa on liian lyhyt: kirjoita 3–4 kokonaista virkettä (vähintään 28 sanaa).',
    'pitkä': 'Lue lisää -osa ei ole 80–170 sanaa: kirjoita se 2–3 kappaleeseen, tai jätä se kokonaan pois, jos uusia faktoja ei ole.',
    toisto: `"${mika}" toistuu: sama erisnimi enintään kahdesti, sama vuosiluku ja sama pitkä sana vain kerran koko vastauksessa. Käytä viittausta (se, kaupunki) tai jätä toisto pois.`,
    nimi: `Nimeä "${mika}" ei ole lähteessä: käytä vain lähteen nimiä.`,
    luku: `Lukua ${mika} ei ole lähteessä: käytä vain lähteen lukuja.`,
    faktatoisto: `Älä toista kortin faktariviä (${mika}): kerro lähteestä jotain muuta, esimerkiksi historiaa tai tunnetuin kohde.`,
    vieras: 'Älä taivuta englannin sanoja (collegelle, Windsor Bridgen): käytä suomea (oppilaitos, silta) tai nimeä taivuttamattomana (Windsor Bridge -silta).',
    merkit: 'Poista sulkeet, tähdet, ajatusviivat ja lyhenteet (n., ns., esim.).',
    sana: `Poista sana "${mika}".`,
    aloitus: 'Älä aloita äännähdyksellä; aloita paikan nimellä.',
    'lähes': 'Kaksi virkettä sanoo lähes saman: poista toinen.',
    puhuttelu: 'Älä puhuttele lukijaa äläkä kehota häntä mihinkään.',
    kesken: 'Lopeta jokainen osa valmiiseen virkkeeseen ja pisteeseen.',
    merkkirivi: 'Kirjoita ###LUE-LISÄÄ### vain kerran omalle rivilleen.',
    virkkeet: 'Kirjoita ensimmäiseen kappaleeseen tasan 2–3 virkettä.',
    johdanto: 'Ensimmäinen kappale on 2–3 virkettä ja noin 18–50 sanaa.',
    kappaleet: 'Kirjoita vain yksi kappale ilman rivinvaihtoja.',
    nimen: 'Älä kerro nimen alkuperää ensimmäisessä kappaleessa: kerro sen sijaan, mikä paikka on ja mikä siinä on huomionarvoista.',
    kysymysrivi: 'Kirjoita tekstin perään tasan kerran rivi ###KYSYMYKSET### ja sen alle kaksi kysymystä.',
    otsikot: 'Kirjoita 2–3 jaksoa, ja jokainen alkaa omalla rivillään väliotsikolla muodossa "## Otsikko".',
    otsikko: 'Väliotsikko on 1–4 sanaa ilman pistettä, ja jokaisen alla on kappale.',
    kertoja: 'Kirjoita neutraalia asiatekstiä: ei minä- eikä me-muotoa eikä lukijan puhuttelua.',
    turha: 'Lähteessä on johdannosta puuttuvia faktoja: kirjoita Lue lisää -teksti väliotsikoineen äläkä vastaa ###EI-LÄHDETTÄ###.',
    vastattu: 'Kysymyksen vastaus on jo johdannossa tai Lue lisää -tekstissä: kysy jotain lähteestä, mitä teksti ei kerro.',
    kysymykset: 'Kirjoita ###KYSYMYKSET###-rivin alle tasan kaksi lyhyttä kysymystä (enintään 12 sanaa, kysymysmerkki lopussa), ei peliä eikä aarteita.',
  }[lj] ?? `Tarkistus hylkäsi vastauksen (${s}).`;
  return `Tarkistus hylkäsi vastauksen: ${ohje} Kirjoita koko vastaus uudelleen samassa muodossa; muut ohjeet ennallaan.`;
}

/**
 * Automaattiset tarkistukset ennen tallennusta (resepti 2.4): muoto, sanamäärät, numerot ja nimet syötteessä, kielletyt merkit ja
 * sanat. { ok, syy } – hylätty ei mene ämpäriin. Isolla alkavat nimet tarkistetaan vain virkkeen keskeltä (virkkeen alku on aina iso).
 */
export function tarkistaTeksti(teksti, syote, kohteenNimi = null, { ilmanMaaria = false, sanaToistoSallittu = false, vuosiKahdesti = false } = {}) {
  const t = String(teksti ?? '').trim();
  if (t === EI_LAHDETTA) return { ok: true, syy: 'ei-lahdetta' };
  const osat = t.split(LUE_LISAA);
  if (osat.length > 2) return { ok: false, syy: 'merkkirivi' };
  const [eka, toka = ''] = osat.map((x) => x.trim());
  const niukka = !toka;
  if (!ilmanMaaria && (sanat(eka) < (niukka ? 20 : 28) || sanat(eka) > 65)) return { ok: false, syy: `lyhyt ${sanat(eka)} sanaa` };
  if (!ilmanMaaria && toka && (sanat(toka) < 80 || sanat(toka) > 170)) return { ok: false, syy: `pitkä ${sanat(toka)} sanaa` };
  const ilman = osat.join(' ');
  // Lyhenteen alku kirjaimella eikä \b:llä: \b pitää ä:tä sanarajana ("residenssinään." → "n.", Windsor vedos 4).
  // Suojeluluokan tähti (Grade II*, Grantchesterin kirkko) on osa nimeä, ei muotoilua.
  if (/[()*—]|#/.test(ilman.replace(/\bII\*/g, 'II')) || /(?<!\p{L})(n|ns|esim)\./iu.test(ilman)) return { ok: false, syy: 'merkit' };
  const pienet = ilman.toLowerCase();
  const kielletty = KIELLETYT.find((s) => pienet.includes(s));
  if (kielletty) return { ok: false, syy: `sana ${kielletty}` };
  // 2.4/6: ei alustusäännähdyksiä tekstin alussa.
  if (/^(kato|no niin|hetkinen|kääk)\b/i.test(eka)) return { ok: false, syy: 'aloitus' };
  // 2.4/8: ei toistoa – nelinumeroinen vuosi tai erisnimi (≥ 5 kirjainta, ei kohteen omaa nimeä) kerran koko vastauksessa,
  // ja kaksi lähes samaa virkettä (yhteisiä sanoja yli 60 %) = hylkäys.
  // Vain tarkat vuodet: vuosisata (1700-luvun alku ja loppu) saa toistua.
  const vuodet = ilman.match(/\b\d{4}\b(?!-lu)/g) ?? [];
  // Lue lisää (KK 27.10.): johdannon vuosiluvun saa mainita kerran aikaviitteenä (johdanto + Lue lisää yhteensä enintään kahdesti).
  const vuosiToisto = vuodet.find((v) => vuodet.filter((x) => x === v).length > (vuosiKahdesti ? 2 : 1));
  if (vuosiToisto) return { ok: false, syy: `toisto ${vuosiToisto}` };
  const oma = (kohteenNimi ?? '').toLowerCase();
  const nimet = (ilman.match(/(?<=[\p{Ll},] )[\p{Lu}][\p{L}-]{4,}/gu) ?? []).filter((n) => !oma.includes(n.toLowerCase().slice(0, 5)));
  // Erisnimi enintään viidesti (vedos 5c: naapurikaupunki, joki ja hallintoalueen nimi toistuvat luontevasti 150 sanassa: Eton–Windsor viidesti).
  const nimiToisto = nimet.find((n) => nimet.filter((m) => m.slice(0, 5) === n.slice(0, 5)).length > 5);
  if (nimiToisto) return { ok: false, syy: `toisto ${nimiToisto}` };
  // Sama fakta kahdesti (KK 27.10.): sama pitkä sana (≥ 13 kirjainta, 11 ensimmäistä samat, ei kohteen nimeä) kahdesti.
  // Isolla alkavat (nimet) jäävät pois: erisnimien toiston hoitaa yllä oleva sääntö.
  const pitkat = (ilman.match(/(?<![\p{L}])\p{Ll}\p{L}{12,}/gu) ?? []).map((s) => s.slice(0, 11)).filter((s) => !oma.includes(s));
  // Lue lisää (KK 27.10.): toistosääntö koskee faktoja, ei yksittäisiä sanoja; sama pitkä sana saa toistua.
  const sanaToisto = sanaToistoSallittu ? null : pitkat.find((s, i) => pitkat.indexOf(s) !== i);
  if (sanaToisto) return { ok: false, syy: `toisto ${sanaToisto}` };
  const virkkeet = ilman.split(/(?<=[.!?])\s+/).map((v) => new Set(v.toLowerCase().match(/\p{L}{3,}/gu) ?? [])).filter((v) => v.size >= 4);
  for (let a = 0; a < virkkeet.length; a += 1) {
    for (let b = a + 1; b < virkkeet.length; b += 1) {
      const yhteiset = [...virkkeet[a]].filter((x) => virkkeet[b].has(x)).length;
      if (yhteiset / Math.min(virkkeet[a].size, virkkeet[b].size) > 0.6) return { ok: false, syy: 'lähes sama virke' };
    }
  }
  // 2.4 (SK 27.10.): englannin sana suomen päätteellä ("collegelle") tai vieras nimi genetiivissä ("Windsor Bridgen") = hylkäys.
  if (/(?<!\p{L})(college|school|bridge)(n|lle|lla|lta|sta|ssa|ksi|a|t|ja)(?!\p{L})/u.test(ilman)
    || /(?<!\p{L})[A-Z]\p{L}* (Bridge|College|School|Way|Street|Road)n(?!\p{L})/u.test(ilman)) return { ok: false, syy: 'vieras sana' };
  // Kortin faktat eivät toistu (KK 27.10. omistajan valtuutuksella): asukasluku ja Alue-rivin nimi = hylkäys.
  // Myös "jossa asuu noin 5 100 ihmistä" (Eton vedos 27.10.); kävijämäärät ("käy 850 000 ihmistä") eivät ole asukaslukua.
  if (/\d[\d\s]*\s(asukkaan|asukasta|asukas|asukkaiden)(?!\p{L})/u.test(ilman)
    || /(?<!\p{L})asu(u|i|vat)\s+(\p{L}+\s+){0,2}\d[\d\s]*\s(ihmistä|henkeä|henkilöä)(?!\p{L})/u.test(ilman)) return { ok: false, syy: 'faktatoisto asukasluku' };
  const alue = korttiAlue(syote);
  if (alue && alueRegex(alue).test(ilman)) return { ok: false, syy: `faktatoisto ${alue}` };
  // 2.4/7: ei puhuttelua eikä kehotuksia.
  if (/katsel|huomaat|kannattaa|kävele|(?<!\p{L})näet(?!\p{L})|tuntuu|(?<!\p{L})kun \p{L}+t(?!\p{L})/iu.test(ilman)) return { ok: false, syy: 'puhuttelu' };
  // 2.4/8: viimeinen merkki on piste (myös lyhyen osan loppu).
  if (!/[.!?]$/.test(eka) || (toka && !/[.!?]$/.test(toka))) return { ok: false, syy: 'kesken' };
  // 2.4/3: ei sanoin kirjoitettuja suuria lukuja.
  // Ei "sataa": se on myös verbi ("joulukuussa sataa eniten", Windsor vedos 4).
  if (/(?<!\p{L})(tuhatta|tuhat|miljoonaa|miljoona)(?!\p{L})/iu.test(ilman)) return { ok: false, syy: 'luku sanoin' };
  const lahdeTeksti = String(syote ?? '');
  // Tuhaterotin pilkkuna englanninkielisessä lähteessä (850,000 → 850000; Box Hill vedos 27.10.).
  const tiivis = lahdeTeksti.replace(/\s/g, '').replace(/(?<=\d),(?=\d{3}(?!\d))/g, '');
  for (const luku of ilman.match(/\d[\d\s]*\d|\d/g) ?? []) {
    const n = luku.replace(/\s/g, '');
    if (tiivis.includes(n)) continue;
    // Vuosisata suomeksi (1100-luvulla) englanninkielisestä lähteestä ("12th century", "1100s").
    const v = Number(n);
    if (v >= 100 && v % 100 === 0 && new RegExp(`\\b${v / 100 + 1}(st|nd|rd|th)[ -]century|\\b${v}s\\b|\\b${v / 100 + 1}\\. vuosisa`, 'i').test(lahdeTeksti)) continue;
    // Englanninkielisen lähteen sanaluku numeroiksi ("over ninety coaches" → yli 90 vaunua, Maidenhead).
    if (v > 0 && v <= 100 && enSanaluku(v) && new RegExp(`\\b${enSanaluku(v)}\\b`, 'i').test(lahdeTeksti)) continue;
    return { ok: false, syy: `luku ${luku}` };
  }
  const enLahde = lahdeTeksti.includes('Englanninkielinen artikkeli:') || /"kieli":"en"/.test(lahdeTeksti);
  const lahdeNimet = lahdeTeksti.match(/(?<!\p{L})[A-ZÄÖÅ]\p{L}+/gu) ?? [];
  for (const osuma of ilman.matchAll(/(?<=[a-zäöå,] )[A-ZÄÖÅ][\p{L}-]{2,}/gu)) {
    const nimi = osuma[0];
    // Monisanaisen nimen jatko (Vilhelm Valloittaja, Royal Windsor Way): alku on jo tarkistettu.
    if (/[A-ZÄÖÅ][\p{L}-]* $/u.test(ilman.slice(Math.max(0, osuma.index - 30), osuma.index))) continue;
    if (lahdeTeksti.includes(nimi.slice(0, Math.max(4, nimi.length - 3)))) continue;
    // Englanninkielinen lähde: suomenkielinen vakiintunut muoto (Lontoo ← London) kelpaa kolmen alkukirjaimen sanana lähteessä.
    // Vain lähteen isolla alkava sana kelpaa vastineeksi (SK 27.10.: keksitty nimi ei pääse läpi pelkän säännön vuoksi).
    if (enLahde && lahdeNimet.some((x) => x.startsWith(nimi.slice(0, 3)))) continue;
    // Kirjoitusasun erot (Vilhelm ← William, Rikhard ← Richard) ja vakiintuneet suomenkieliset hallitsijanimet (Kaarle ← Charles).
    if (enLahde && (NIMIMUODOT[nimi.slice(0, 4)] ?? []).some((x) => lahdeTeksti.includes(x))) continue;
    if (enLahde && lahdeNimet.some((x) => kirjoitusasu(x).startsWith(kirjoitusasu(nimi.slice(0, 3))))) continue;
    return { ok: false, syy: `nimi ${nimi}` };
  }
  return { ok: true, syy: null };
}

// ==== KARTAN TIETOKORTIT 2 (omistaja 27.10.2026 klo 13.23, PT; resepti kartan-tietokortti.md osa 3) ====
// Kohdetyyppi otsikon yläpuolelle, ensimmäinen kappale ensin (johdanto) ja Lue lisää väliotsikoin taustalla (lisaa), sen perään kaksi
// valmista kysymystä Pululle. Vanha yhden kutsun teksti (t2, LUE_LISAA) jää junan 211 sovellukselle.

/**
 * KOHDETYYPIT (kiinteä joukko ≤ 10; NUI tilaa kuvakkeet Codexilta, id = kuvakkeen nimi). Kohdistus automaattisesti kortin lajista
 * (Wikidatan P31 → LAJIT, tietokortti-kaava.js); ei mallikutsua, sama paikka saa aina saman tyypin.
 */
export const KOHDETYYPIT = [
  { id: 'kaupunki', nimi: 'Kaupunki', lajit: ['Pääkaupunki', 'Kaupunki', 'Pikkukaupunki', 'Kunta'] },
  { id: 'kyla', nimi: 'Kylä', lajit: ['Kylä', 'Asutus'] },
  { id: 'luonto', nimi: 'Luonto', lajit: ['Tulivuori', 'Vuori', 'Kukkula', 'Jäätikkö', 'Laakso', 'Aavikko', 'Saari', 'Niemimaa', 'Luola', 'Metsä', 'Kansallispuisto', 'Puisto', 'Puutarha'] },
  { id: 'vesisto', nimi: 'Vesistö', lajit: ['Joki', 'Järvi', 'Vesiputous', 'Meri', 'Valtameri', 'Lahti', 'Salmi', 'Kanava', 'Vesistö'] },
  { id: 'historia', nimi: 'Historia', lajit: ['Linna', 'Palatsi', 'Linnoitus', 'Muistomerkki', 'Patsas', 'Hautausmaa'] },
  { id: 'arkkitehtuuri', nimi: 'Arkkitehtuuri', lajit: ['Rakennus', 'Torni', 'Majakka', 'Silta', 'Tunneli', 'Pato', 'Tori', 'Katu', 'Stadion'] },
  { id: 'uskonto', nimi: 'Uskonto', lajit: ['Tuomiokirkko', 'Kirkko', 'Moskeija', 'Temppeli'] },
  { id: 'kulttuuri', nimi: 'Taide ja kulttuuri', lajit: ['Museo', 'Teatteri', 'Kirjasto', 'Yliopisto'] },
  { id: 'liikenne', nimi: 'Liikenne', lajit: ['Rautatieasema', 'Lentoasema', 'Satama'] },
  { id: 'alue', nimi: 'Alue', lajit: ['Maa', 'Paikka'] },
];
/** Kortin lajista kohdetyyppi { id, nimi }; tuntematon laji → Alue. */
export function kohdeTyyppi(laji) {
  const t = KOHDETYYPIT.find((k) => k.lajit.includes(laji)) ?? KOHDETYYPIT[KOHDETYYPIT.length - 1];
  return { id: t.id, nimi: t.nimi };
}

/** Osatekstien versio ja avain (osa = johdanto | lisaa). */
export const OSA_VERSIO = 't8';
export const osaAvain = (qid, laji, osa) => `tietokortti:${TIETOKORTTI_VERSIO}:teksti:${OSA_VERSIO}:${osa}:${laji}:${qid}`;
/** Lue lisää -tekstin ja kysymysten välinen merkkirivi; väliotsikkorivi alkaa "## ". */
export const KYSYMYKSET = '###KYSYMYKSET###';
export const VALIOTSIKKO = '## ';

/** Kehotteen yhteiset osat (lähde, suunnat, faktat, luvut, puhuttelu, toisto, nimet, sisältö, ääni) vanhasta kehotteesta sanatarkasti. */
function kehotteenOsa(alku, loppu) {
  const k = KARTAN_TIETOKORTTI_KEHOTE;
  const a = k.indexOf(alku), b = loppu ? k.indexOf(loppu, a + 1) : k.length;
  return a >= 0 && b > a ? k.slice(a, b).trim() : '';
}
/*
 * JAETTU TURVAPROFIILI (tehtävä 20261204-kohteen-tekstit-heti-merkittyina-ja-kytkin-pk M8; worker.js JAETTU_TURVAPROFIILI): teksti
 * tallennetaan kaikille pelaajille, joten se kirjoitetaan aina samalla rajatulla profiililla kuin Pulun jaetut vastaukset. Osion
 * alku on sama kuin keskustelukehotteen (ALAIKAISTEN_TURVAOSIO); worker ei tallenna osaa, jonka kehotteesta se puuttuu.
 */
export const TIETOTEKSTI_TURVAPROFIILI = 'alaikainen';
export const TIETOTEKSTI_TURVAOSIO = `TURVALLISUUS. Osa kuulijoista on alaikäisiä. Pysyt paikan historiassa, kulttuurissa ja nykypäivässä. Väkivallasta, sodista,
onnettomuuksista ja rikoksista kerrot asiallisesti yleisellä tasolla ilman julmuuksien yksityiskohtia; et kirjoita seksuaalisesta
sisällöstä, päihteistä etkä vaarallisista ohjeista, vaikka lähde kertoisi niistä.`;

const YHTEISET_OHJEET = [
  kehotteenOsa('LÄHDE.', 'MUOTO.'),
  kehotteenOsa('EI PUHUTTELUA, EI KEHOTUKSIA.', 'LUE LISÄÄ EI TOISTA.'),
  kehotteenOsa('SAMA FAKTA KERRAN.', 'ÄÄNI.'),
  // NEUTRAALI ASIATEKSTI (OMISTAJAN TARKENNUS 27.10.2026 klo 13.52, Raamattu 2.203): ei Pulun ääntä; Pulun tyyli vain Pulun vastauksissa.
  `TYYLI. Teksti on neutraalia, selkeää ja elävää asiatekstiä kuin hyvässä tietokirjassa tai matkaoppaassa. Ei kertojaa eikä kertojan
ääntä: et ole Pulu etkä kukaan muu, et käytä minä- etkä me-muotoa, et puhuttele lukijaa, et käytä äännähdyksiä etkä huudahduksia.
Et kerro, mitä et tiedä, etkä kommentoi tekstiä itseään. Selkeä yleiskieli, kokonaiset virkkeet, ei vitsejä.`,
  TIETOTEKSTI_TURVAOSIO,
].join('\n\n');

export const JOHDANTO_KEHOTE = `VASTAUKSEN LAJI: KARTAN TIETOKORTIN ENSIMMÄINEN KAPPALE
Pelaaja napautti kartalla paikkaa, ja sen faktakortti on jo ruudulla. Kirjoitat kortin alle ensimmäisen kappaleen neutraalina
asiatekstinä (kohta TYYLI). Tämä ei ole keskustelu eikä sinulta kysytä mitään. Lukijat ovat kolmetoistavuotiaita ja aikuisia.

MUOTO. Yksi kappale ilman rivinvaihtoja, tasan 2–3 virkettä (noin 18–50 sanaa), alkaa paikan nimellä. Pelkkää tekstiä: ei otsikoita, ei luetteloita,
ei sulkeita, ei lainausmerkkejä, ei emojeita, ei lihavointeja eikä lyhenteitä (kirjoitat esimerkiksi "noin" etkä "n."). Kappale
kertoo tärkeimmän: mikä paikka on ja yksi asia, joka siitä on huomionarvoista. Nimen alkuperää ei kerrota tässä kappaleessa. Muut
faktat kerrotaan myöhemmin Lue lisää -tekstissä.

${YHTEISET_OHJEET}

TARKISTA ENNEN VASTAUSTA (ajattele hiljaa, älä kirjoita): jokainen luku ja nimi on lähteessä; 2–3 virkettä; ei sulkeita eikä lyhenteitä;
ei mainoskieltä.`;

export const LISAA_KEHOTE = `VASTAUKSEN LAJI: KARTAN TIETOKORTIN LUE LISÄÄ -TEKSTI
Pelaaja napautti kartalla paikkaa: faktakortti ja ensimmäinen kappale (syötteen kenttä johdanto) ovat jo ruudulla. Kirjoitat Lue
lisää -tekstin neutraalina asiatekstinä (kohta TYYLI) ja sen perään kaksi valmista kysymystä Pululle. Tämä ei ole keskustelu eikä
sinulta kysytä mitään. Lukijat ovat kolmetoistavuotiaita ja aikuisia.

EI ESITTELYÄ UUDELLEEN. Johdanto on jo esitellyt paikan. Lue lisää -teksti ei ala paikan nimellä eikä esittelyllä, eikä se kerro
uudelleen mitään johdannon asiaa: älä kerro uudelleen johdannon faktoja (ei sijaintia, ei etäisyyttä, ei samaa lukua, rakennusta
eikä nimeä samassa merkityksessä). Johdannon vuosiluvun saat mainita kerran aikaviitteenä, jos kerrot siitä jotain uutta.
Ensimmäinen jakso alkaa suoraan uudella asialla (esimerkiksi "Vuonna 1070 Vilhelm Valloittaja rakennutti…").

MUOTO. 2–3 jaksoa. Jokainen jakso alkaa väliotsikolla omalla rivillään muodossa "## Väliotsikko" (1–4 sanaa, iso alkukirjain, ei
pistettä, kertoo jakson aiheen, esimerkiksi "## Linna ja kuninkaat") ja sen alla on yksi kappale. Kappaleissa yhteensä noin
80–170 sanaa. Kappaleet ovat pelkkää tekstiä: ei luetteloita, ei sulkeita, ei lainausmerkkejä, ei emojeita, ei lihavointeja eikä
lyhenteitä. Teksti ei toista johdannon eikä faktakortin asioita: jokainen jakso tuo lähteestä uusia faktoja (yhteensä vähintään
kolme). Jokainen jakso kertoo lähteen faktoja: ei yhteenveto- eikä pohdintajaksoa, et kirjoita itsestäsi etkä Pulusta etkä
siitä, mitä et tiedä. Kaksi jaksoa riittää, jos kolmannelle ei ole omia faktoja. Jos uusia faktoja ei ole, vastaat pelkällä rivillä
###EI-LÄHDETTÄ### ja et mitään muuta.

KYSYMYKSET. Tekstin perään tulee tasan yksi rivi ###KYSYMYKSET### ja sen alle tasan kaksi riviä, kumpikin yksi lyhyt kysymys
(enintään 12 sanaa, päättyy kysymysmerkkiin), jonka pelaaja voisi esittää Pululle tästä paikasta. Kysymykseen on vastaus
lähteessä, mutta johdanto ja Lue lisää -teksti eivät kerro sitä: kysymyksen vastaus ei saa olla kummassakaan, eikä kysymys saa
toistaa tekstin aihetta (jos teksti kertoo nimen alkuperän tai sodan vaiheet, niistä ei kysytä). Kysymys vie pidemmälle: syy,
seuraus, vertailu, ihmiset tai nykypäivä. Kysymys on pelaajan äänellä (esimerkiksi "Miten linnaa käytetään nykyään?"), ei vihjeitä
peliin, aarteisiin eikä juoneen. Vastauksia et kirjoita. Vastauksen loppu on täsmälleen tätä muotoa:
###KYSYMYKSET###
Ensimmäinen kysymys?
Toinen kysymys?

${YHTEISET_OHJEET}

TARKISTA ENNEN VASTAUSTA (ajattele hiljaa, älä kirjoita): jokainen luku ja nimi on lähteessä; 2–3 väliotsikkoa; ei johdannon
toistoa; ###KYSYMYKSET### kerran ja sen alla tasan kaksi kysymystä.`;

/** Lue lisää -syöte: kortin syöte ja jo näytetty johdanto. */
export function lisaaViesti(faktat, lahde, johdanto) {
  return JSON.stringify({ ...JSON.parse(pulunViesti(faktat, lahde)), johdanto: String(johdanto ?? '').slice(0, 1200) });
}

/**
 * KYSYMYSTEN KORJAUS (KK 27.10.: Etonin kysymykset toistivat tekstiä kolmella yrityksellä): kun Lue lisää -teksti kelpaa muuten,
 * mutta kysymys on jo vastattu, kaksi kysymystä kirjoitetaan erikseen tällä kehotteella valmiin tekstin perusteella.
 */
export const KYSYMYS_KEHOTE = `VASTAUKSEN LAJI: KAKSI VALMISTA KYSYMYSTÄ PULULLE
Pelaaja lukee kartan tietokorttia. Syötteen kenttä teksti on kortin koko teksti (johdanto ja Lue lisää väliotsikoineen), kenttä
otsikot sen väliotsikot ja kenttä wikipedia lähde. Kirjoitat viisi ehdokaskysymystä, jotka pelaaja voisi esittää Pululle tästä
paikasta; jokainen eri aiheesta. Niistä valitaan kaksi.

SÄÄNNÖT. Kysymyksen vastaus on lähteessä tai yleistiedossa, mutta EI kortin tekstissä. Älä kysy mistään, mitä teksti tai väliotsikot
jo kertovat (esimerkiksi jos teksti kertoo nimen alkuperän, sisällissodan tai perustamisen, niistä ei kysytä). Kysymys vie pidemmälle:
syy, seuraus, vertailu, ihmiset tai nykypäivä. Enintään 12 sanaa, päättyy kysymysmerkkiin, pelaajan äänellä, ei vihjeitä peliin,
aarteisiin eikä juoneen.

MUOTO. Vastaa pelkillä viidellä rivillä, kullakin yksi kysymys. Ei otsikkoa, ei numeroita, ei muuta tekstiä.`;

/** Kysymyskorjauksen syöte: kortin teksti, väliotsikot ja lähde (pulunViestin wikipedia-kenttä lisaaViestistä). */
export function kysymysViesti(lisaaSyote, johdanto, lisaaTeksti) {
  const { jaksot } = jasennaLisaa(lisaaTeksti);
  let wikipedia = null;
  try { wikipedia = JSON.parse(String(lisaaSyote ?? '{}')).wikipedia ?? null; } catch { /* ei lähdettä */ }
  const teksti = [String(johdanto ?? '').trim(), ...jaksot.map((j) => `${j.otsikko ? `${VALIOTSIKKO}${j.otsikko}\n` : ''}${j.teksti}`)].filter(Boolean).join('\n\n');
  return JSON.stringify({ teksti, otsikot: jaksot.map((j) => j.otsikko).filter(Boolean), wikipedia });
}

/**
 * Kysymysehdokkaista kaksi ensimmäistä kelvollista (lyhyt kysymys, ei peliä, ei jo vastattu, ei väliotsikon aihetta); null, jos alle
 * kaksi. Ehdokkaat: rivit (kysymykset erikseen -vastaus) tai lista (myös alkuperäiset kysymykset ensin).
 */
export function tarkistaKysymykset(vastaus, johdanto, lisaaTeksti, kohteenNimi = null, faktat = []) {
  const valitut = kelvollisetKysymykset(vastaus, johdanto, lisaaTeksti, kohteenNimi, faktat).slice(0, 2);
  return valitut.length === 2 ? valitut : null;
}

/** Kelvolliset kysymykset ehdokkaista (ks. tarkistaKysymykset); jo vastatut ja väliotsikon aiheet pois. */
export function kelvollisetKysymykset(vastaus, johdanto, lisaaTeksti, kohteenNimi = null, faktat = []) {
  const rivit = (Array.isArray(vastaus) ? vastaus : String(vastaus ?? '').split('\n'))
    .map((r) => String(r).replace(/^\s*(?:[-*•]|\d+[.)])\s*/, '').trim()).filter(Boolean);
  const { jaksot } = jasennaLisaa(lisaaTeksti);
  const teksti = `${String(johdanto ?? '').trim()} ${jaksot.map((j) => j.teksti).join(' ')}`;
  const kelpaa = (k) => /\?$/.test(k) && sanat(k) <= 14 && !/[#()*]/.test(k) && !/aarre|isoisä|pelaaja|peli/.test(k.toLowerCase())
    && !vastattuTekstissa(k, teksti, kohteenNimi) && !otsikonAihe(k, jaksot.map((j) => j.otsikko), kohteenNimi)
    && !faktaVastaa(k, faktat, kohteenNimi);
  return [...new Set(rivit.filter(kelpaa))];
}

/**
 * Lue lisää -vastauksen siistiminen ennen tarkistusta (KK 27.10. mittaus: yleisin hylkäys "otsikot" = väliotsikoton
 * johdantokappale ennen ensimmäistä väliotsikkoa): otsikoton alkukappale pois, kun perässä on vähintään kaksi otsikollista jaksoa.
 */
export function siistiLisaa(teksti) {
  const t = String(teksti ?? '').trim();
  const [runko, kys] = jaaKysymykset(t);
  const rivit = runko.split('\n');
  const eka = rivit.findIndex((r) => r.trim().startsWith(VALIOTSIKKO));
  if (eka <= 0 || rivit.slice(0, eka).every((r) => !r.trim())) return t;
  const loput = rivit.slice(eka).join('\n');
  if ((loput.match(new RegExp(`^\\s*${VALIOTSIKKO}`, 'gm')) ?? []).length < 2) return t;
  return kys === null ? loput.trim() : `${loput.trim()}\n\n${KYSYMYKSET}\n${kys.trim()}`;
}

/** Lue lisää -teksti uusilla kysymyksillä (###KYSYMYKSET### ja kaksi riviä). */
export function vaihdaKysymykset(lisaaTeksti, kysymykset) {
  const [runko] = jaaKysymykset(String(lisaaTeksti ?? '').trim());
  return `${runko.trim()}\n\n${KYSYMYKSET}\n${kysymykset.join('\n')}`;
}

/** Kysymysten merkkirivi myös mallin poikkeavissa muodoissa ("Kysymyksiä:", "KYSYMYKSET", vedos 27.10.). */
export const KYSYMYS_RIVI = /^\s*(?:#{1,3}\s*)?kysymyks(?:et|iä)\s*:?\s*(?:#{1,3})?\s*$/imu;
/** Teksti ja kysymysosa erikseen: [runko, kysymykset tai null] (myös uuden kohteen rivi, P-261205-13 M7). */
export function jaaKysymykset(t) {
  const m = KYSYMYS_RIVI.exec(t);
  return m ? [t.slice(0, m.index), t.slice(m.index + m[0].length)] : [t, null];
}

/** Lue lisää -vastaus osiin: jaksot [{ otsikko, teksti }], kysymykset [string]. */
export function jasennaLisaa(teksti) {
  const t = String(teksti ?? '').trim();
  const [runko, kysOsa] = jaaKysymykset(t);
  const kys = kysOsa ?? '';
  const jaksot = [];
  for (const rivi of runko.split('\n').map((r) => r.trim()).filter(Boolean)) {
    if (rivi.startsWith(VALIOTSIKKO)) jaksot.push({ otsikko: rivi.slice(VALIOTSIKKO.length).trim(), teksti: '' });
    else if (jaksot.length) jaksot[jaksot.length - 1].teksti = `${jaksot[jaksot.length - 1].teksti} ${rivi}`.trim();
    else jaksot.push({ otsikko: null, teksti: rivi });
  }
  const kysymykset = kys.split('\n').map((r) => r.trim()).filter(Boolean);
  return { jaksot, kysymykset };
}

/** Kertojan minä- ja me-muoto tai lukijan sinuttelu neutraalissa asiatekstissä (omistaja 13.52). */
const MINA_ME = /(?<!\p{L})(minä|minun|minua|minusta|minulle|me|meidän|meille|meitä|sinä|sinun|sinulle|sinua)(?!\p{L})/iu;
const NIMEN_ALKUPERA = /(?<!\p{L})nimi (?:tulee|juontuu|johtuu|on peräisin|periytyy)|nimen alkuperä|(?<!\p{L})nimi (?:on )?(?:saatu|saanut)/iu;
const virkkeita = (t) => (t.match(/[.!?](?=\s|$)/g) ?? []).length;

/** Johdannon tarkistus (resepti 3.4): 2–3 virkettä, 18–50 sanaa, alkaa nimellä; muut säännöt kuten tarkistaTeksti. */
export function tarkistaJohdanto(teksti, syote, kohteenNimi = null) {
  const t = String(teksti ?? '').trim();
  if (t === EI_LAHDETTA) return { ok: true, syy: 'ei-lahdetta' };
  if (t.includes(LUE_LISAA) || t.includes('#')) return { ok: false, syy: 'merkit' };
  // Vain ensimmäinen kappale näkyviin, nimen alkuperä Lue lisää -tekstiin (omistaja 27.10.2026 klo 14.39: Etonin "Nimi tulee").
  if (/\n/.test(t)) return { ok: false, syy: 'kappaleet' };
  if (NIMEN_ALKUPERA.test(t)) return { ok: false, syy: 'nimen alkuperä' };
  const v = virkkeita(t);
  if (v < 2 || v > 3) return { ok: false, syy: `virkkeet ${v}` };
  if (sanat(t) < 18 || sanat(t) > 50) return { ok: false, syy: `johdanto ${sanat(t)} sanaa` };
  if (MINA_ME.test(t)) return { ok: false, syy: 'kertoja' };
  // Muut säännöt vanhalla tarkistuksella (johdanto on sen niukka muoto: 20–65 sanaa ensimmäiselle osalle, alaraja tässä 18).
  return yhteiset(t, syote, kohteenNimi);
}

/** Lue lisää -tarkistus (resepti 3.4): 2–3 väliotsikkoa, kappaleet 80–170 sanaa, kaksi kysymystä; toisto johdannon kanssa hylätään. */
export function tarkistaLisaa(teksti, syote, kohteenNimi = null, johdanto = '', { vainTeksti = false } = {}) {
  const t = String(teksti ?? '').trim();
  // Pitkästä lähteestä (Wikipedian tekstiä yli 2 000 merkkiä) ei kelpaa tyhjä Lue lisää (vedos Windsor 27.10.).
  const lahdePituus = (() => { try { return String(JSON.parse(String(syote ?? '{}')).wikipedia?.teksti ?? '').length; } catch { return 0; } })();
  if (t === EI_LAHDETTA) return lahdePituus > 2000 ? { ok: false, syy: 'turha ei-lähdettä' } : { ok: true, syy: 'ei-lahdetta' };
  const { jaksot, kysymykset } = jasennaLisaa(t);
  if (jaksot.length < 2 || jaksot.length > 4 || jaksot.some((j) => !j.otsikko)) return { ok: false, syy: `otsikot ${jaksot.length}` };
  if (jaksot.some((j) => sanat(j.otsikko) > 5 || /[.!?#]/.test(j.otsikko) || !j.teksti)) return { ok: false, syy: 'otsikko' };
  const kappaleet = jaksot.map((j) => j.teksti).join(' ');
  // 60 sanan alaraja (vedos 27.10.: toistot poistanut teksti jäi 59–72 sanaan; kaksi täyttä jaksoa riittää).
  if (sanat(kappaleet) < 60 || sanat(kappaleet) > 170) return { ok: false, syy: `pitkä ${sanat(kappaleet)} sanaa` };
  // Ei Pulusta eikä tietämättömyydestä (näyte Windsor 27.10.: "Pulu ei tiedä, miltä kaupunki näytti").
  if (/(?<!\p{L})pulu|ei tiedä|en tiedä/iu.test(kappaleet)) return { ok: false, syy: 'sana pulu' };
  if (MINA_ME.test(kappaleet)) return { ok: false, syy: 'kertoja' };
  // Toisto johdannon kanssa: johdanto ja kappaleet yhdessä yhteisiin sääntöihin (sama vuosi, sama pitkä sana, lähes sama virke).
  const yhdessa = johdanto ? `${String(johdanto).trim()} ${kappaleet}` : kappaleet;
  // Johdannon luku (≥ 10) toistuu Lue lisää -tekstissä = toisto (Box Hill: "31 kilometriä Lontoosta" kahdesti).
  const johdannonLuvut = new Set((String(johdanto ?? '').match(/\d[\d\s]*\d/g) ?? []).map((x) => x.replace(/\s/g, '')).filter((x) => Number(x) >= 10));
  // Johdannon vuosiluku saa toistua kerran aikaviitteenä (KK 27.10.); muut luvut (etäisyys, korkeus: luku + yksikkö) eivät.
  const johdannonVuodet = new Set((String(johdanto ?? '').match(/\b(1\d{3}|20\d{2})\b(?!\s*(metr|kilometr|km|hehtaar|neliö|asuka|ihmis|kävijä))/giu) ?? []));
  const lukuToisto = (kappaleet.match(/\d[\d\s]*\d/g) ?? []).map((x) => x.replace(/\s/g, ''))
    .find((x, i, kaikki) => johdannonLuvut.has(x) && (!johdannonVuodet.has(x) || kaikki.filter((y) => y === x).length > 1));
  if (lukuToisto) return { ok: false, syy: `toisto ${lukuToisto}` };
  for (const j of jaksot) if (!/[.!?]$/.test(j.teksti)) return { ok: false, syy: 'kesken' };
  const r = yhteiset(yhdessa, syote, kohteenNimi, { sanaToistoSallittu: true, vuosiKahdesti: true });
  if (!r.ok || vainTeksti) return r;
  // Kysymykset viimeisinä (KK 27.10.: teksti näytetään heti, kun se kelpaa; kysymykset lisätään tarkistettuina): kysymysvirheet
  // ovat lievimpiä (hylkayksenVakavuus 0), ja worker kirjoittaa kysymykset erikseen tekstiä uusimatta.
  if (jaaKysymykset(t)[1] === null || t.match(new RegExp(KYSYMYS_RIVI.source, 'gimu')).length !== 1) return { ok: false, syy: 'kysymysrivi' };
  if (kysymykset.length !== 2) return { ok: false, syy: 'kysymykset' };
  if (kelvollisetKysymykset(kysymykset, johdanto, t, kohteenNimi, syotteenFaktat(syote)).length !== 2) return { ok: false, syy: 'vastattu' };
  return r;
}

const KYSYMYSSANAT = new Set(['mistä', 'miksi', 'mikä', 'mitä', 'mitkä', 'kuka', 'ketkä', 'keitä', 'milloin', 'missä', 'mihin',
  'miten', 'millä', 'millainen', 'millaisia', 'kuinka', 'paljon', 'onko', 'oliko', 'ovat', 'olivat', 'olla', 'tämä', 'tässä', 'siitä',
  'sitä', 'nykyään', 'alun', 'perin', 'kaupunki', 'kaupungin', 'paikka', 'paikan', 'alue', 'alueen', 'vuonna']);

/**
 * Onko kysymyksen vastaus jo tekstissä: kysymyksen sisältösanojen (≥ 4 kirjainta, ei kysymyssana eikä kohteen nimi) alut
 * (5 kirjainta, taivutus) löytyvät samasta virkkeestä vähintään kaksi ja kaksi kolmasosaa; nimen alkuperästä kysyttäessä riittää,
 * että teksti kertoo nimen alkuperän.
 */
export function vastattuTekstissa(kysymys, teksti, kohteenNimi = null) {
  const k = String(kysymys ?? '').toLowerCase();
  const t = String(teksti ?? '');
  if (/(?<!\p{L})nim(i|en|ensä)(?!\p{L})/u.test(k) && /tulee|peräisin|alkuperä|juontuu|tarkoittaa|merkitsee/u.test(k)
    && (NIMEN_ALKUPERA.test(t) || /(?<!\p{L})nimi\S*\s[^.!?]*(sanasta|tarkoittaa|merkitsee)/iu.test(t))) return true;
  const kohde = String(kohteenNimi ?? '').toLowerCase().slice(0, 4);
  const alut = [...new Set((k.match(/\p{L}+/gu) ?? [])
    .filter((s) => s.length >= 4 && !KYSYMYSSANAT.has(s) && !(kohde.length === 4 && s.startsWith(kohde)))
    .map((s) => s.slice(0, 5)))];
  if (alut.length < 2) return false;
  const tarve = Math.max(2, Math.ceil((alut.length * 2) / 3));
  return t.split(/(?<=[.!?])\s+/).some((v) => {
    const sanatV = (v.toLowerCase().match(/\p{L}+/gu) ?? []);
    return alut.filter((a) => sanatV.some((s) => s.startsWith(a))).length >= tarve;
  });
}

/** Kortin faktarivit syötteestä (pulunViesti: faktat). */
export function syotteenFaktat(syote) {
  try { const f = JSON.parse(String(syote ?? '{}')).faktat; return Array.isArray(f) ? f.map(String) : []; } catch { return []; }
}

/** Faktarivin otsikko → kysymyksen sanat, joihin rivi jo vastaa (KK 27.10.: "Kuka Etonia hallinnoi?" ja "Alue: Windsor ja Maidenhead"). */
const FAKTA_AIHEET = [
  [/^alue\s*:/i, /hallinno|hallinto|hallitse|kunta|kunnan|kreivikun|maakun|mihin\s+(alueeseen|kuntaan)|kuuluu/],
  [/asuka|asukas|väkiluku/i, /asuu|asukk|asukas|väkilu|väestö|kuinka\s+monta\s+ihmis/],
  [/^korkeus/i, /korkea|korkeus|metriä/],
  [/^pinta-ala/i, /pinta-ala|kuinka\s+(suuri|laaja|iso)|laajuus/],
  [/^perustettu|^rakennettu|^valmistunut/i, /milloin\b.*(perustet|rakennet|valmistu)|perustamisvuo/],
  [/^vuoristo/i, /vuoristo/],
  [/^pituus/i, /pituus|kuinka\s+pitkä/],
];

/** Vastaako kortin faktarivi jo kysymykseen: rivin aihe (FAKTA_AIHEET) tai sisältösanat (vastattuTekstissa). */
export function faktaVastaa(kysymys, faktat = [], kohteenNimi = null) {
  const k = String(kysymys ?? '').toLowerCase();
  if ((faktat ?? []).some((rivi) => FAKTA_AIHEET.some(([otsikko, sanat]) => otsikko.test(String(rivi).trim()) && sanat.test(k)))) return true;
  return vastattuTekstissa(kysymys, (faktat ?? []).join('. '), kohteenNimi);
}

/**
 * Kysyykö kysymys väliotsikon aiheesta: jokin kysymyksen pienellä alkava sisältösana (≥ 6 kirjainta) alkaa samoin kuin otsikon sana.
 * Erisnimet (iso alkukirjain, esim. "Eton College") eivät riitä: "Miten Eton College toimii nykyään?" vie otsikon aihetta pidemmälle.
 */
export function otsikonAihe(kysymys, otsikot, kohteenNimi = null) {
  const kohde = String(kohteenNimi ?? '').toLowerCase().slice(0, 4);
  const alut = (String(kysymys ?? '').match(/\p{L}+/gu) ?? []).slice(1).filter((s) => /^\p{Ll}/u.test(s)).map((s) => s.toLowerCase())
    .filter((s) => s.length >= 6 && !KYSYMYSSANAT.has(s) && !(kohde.length === 4 && s.startsWith(kohde))).map((s) => s.slice(0, 6));
  const sanatO = (otsikot ?? []).join(' ').toLowerCase().match(/\p{L}+/gu) ?? [];
  return alut.some((a) => sanatO.some((s) => s.startsWith(a)));
}

/** Hylkäyksen vakavuus, kun kaikki yritykset hylätään: 0 vain kysymys jo vastattu, 1 sisältö (toisto, luku, nimi …), 2 rakenne. */
export function hylkayksenVakavuus(syy) {
  const lj = String(syy ?? '').split(' ')[0];
  if (lj === 'vastattu') return 0;
  if (['kysymysrivi', 'kysymykset'].includes(lj)) return 0;
  if (['otsikot', 'otsikko', 'pitkä', 'merkit', 'kesken', 'turha', 'merkkirivi'].includes(lj)) return 2;
  return 1;
}

/** Yhteiset säännöt (merkit, sanat, toisto, vieras sana, faktatoisto, puhuttelu, luvut, nimet) yhdelle tekstille tarkistaTekstin kautta. */
function yhteiset(t, syote, kohteenNimi, lisa = {}) {
  // tarkistaTeksti ilman merkkiriviä: yksi osa, sanamäärän alaraja niukan rajan (20) mukaan → ohitetaan tässä sanamäärä (tarkistettu jo).
  const r = tarkistaTeksti(t, syote, kohteenNimi, { ilmanMaaria: true, ...lisa });
  return r.ok ? { ok: true, syy: null } : r;
}
