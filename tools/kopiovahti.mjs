#!/usr/bin/env node
// OSA: karttaversio-vienti
// TASO: 1
// TILA: vakaa
// VASTUU: KS
// LAUSE: ämpäriin vain muuttuneet laatat, sarjakopio vain omistajan luvalla
// HAKUSANAT: vienti, ämpäri, kopio, karttaversio, delta, maasto, pallo, pyramidi, aws s3 sync, R2
// ANTAA: Kopiovahti: ämpärin sisäinen sarjakopio (s3→s3 sync, cp|mv --recursive) ja yli 50 000 tiedoston sync tai cp --recursive ämpäriin pysähtyvät (rc 1) ilman päätöslokissa olevaa omistajan P-tunnusta; kuoren aws()-funktio ja työnkulkujen BASH_ENV; maastoversio päällyksenä: vain muuttuneet .terrain-laatat + esivanhemmat + layer.json (parentUrl perussarjaan, ketjun syvyys 1)
// KUTSU: kuori: . tools/kopiovahti.sh; työnkulku: env BASH_ENV: ${{ github.workspace }}/tools/kopiovahti.sh; koodi: vaadiKopioLupa(lahde, kohde, maara); komentorivi: node tools/kopiovahti.mjs aws s3 … [--omistajan-lupa P-…]
// ÄLÄ: kopioi muuttumattomia laattoja uuteen karttaversioon (S-34); ohita vahtia xargs/env aws -kutsuilla
// VARTIJA: tests/kopiovahti.test.mjs (luettelotesti: jokainen repon sarjakopio vahdin kautta)
// POLUT: tools/kopiovahti.mjs, tools/kopiovahti.sh, tests/kopiovahti.test.mjs; delta-vienti ilman kopiota: tools/vie-delta.mjs (ketjuDelta, lavasta, kuiva, otos; maastoPaallys, esivanhemmat, maasto-kuiva, maasto-lavasta), tests/vie-delta.test.mjs
// PÄÄTÖKSET: P-261130-17
/**
 * KOPIOVAHTI (KS 30.11.2026; S-34, P-261130-17; KK:N PÄÄTÖS 13.18 karttaversio tapa A).
 *
 * Omistaja 30.11. klo 11.38: uutta karttaversiota ei enää tehdä kopioimalla koko karttaa, ja muutoksen on pysyttävä voimassa
 * aina. Raamattu media-ja-ampari 12: vienti kirjoittaa ämpäriin vain muuttuneet tiedostot; koko sarjan kopio vain omistajan
 * sanalla. Kopiot 12.11.–17.11. (aws s3 sync z0–12 vanhasta maastokansiosta uuteen, 2,26 M kirjoitusta kerralla) tulivat
 * vientiskripteistä, eikä estoa ollut missään.
 *
 * Vahti pysäyttää ennen ajoa:
 *   1. ämpärin sisäisen sarjakopion: aws s3 sync|cp --recursive|mv --recursive s3://… → s3://… (palvelinkopio = kirjoitus
 *      joka laatalle, vaikka mitään ei ladata);
 *   2. levyltä ämpäriin kirjoittavan aws s3 sync / cp|mv --recursive -erän, jossa on yli RAJA tiedostoa (myös sync:
 *      KK:N PÄÄTÖS 30.11. 13.23; määrä --include/--exclude-suodattimin ja symlinkkien läpi kuten aws);
 *   3. epäselvän rekursiivisen kutsun (tuntematon valitsin, paikkoja muu kuin lähde ja kohde): fail closed.
 * Ämpärin sanat (s3://…) lasketaan koko kutsusta valitsimista riippumatta (Tarkastaja ks-71fbf14f8 K1).
 * Kaikki kulkevat vain omistajan päätöksellä: --omistajan-lupa P-<ppkkvv>-<n> (kuoren aws() poistaa sen ennen oikeaa
 * aws:ia) tai KOPIOVAHTI_LUPA, ja tunnuksen on oltava päätöslokissa (docs/raamattu/paatokset/<VVVV-KK>/<PP>.md). --dryrun, yksittäinen
 * tiedosto ja lataus ämpäristä levylle kulkevat aina. Vahdin polkua ei lueta ympäristöstä (tools/kopiovahti.sh, K2).
 *
 * Käyttö:
 *   kuorissa (bash/zsh): . tools/kopiovahti.sh   → aws()-funktio kysyy vahdilta ennen jokaista aws-kutsua
 *   GitHubin työnkulussa: env: BASH_ENV: ${{ github.workspace }}/tools/kopiovahti.sh (jokainen bash-askel)
 *   suoraan:  node tools/kopiovahti.mjs aws s3 sync <lähde> <kohde> [...] [--omistajan-lupa P-…]   → rc 0 sallittu, rc 1 estetty
 *   koodista: import { vaadiKopioLupa } from './kopiovahti.mjs'; vaadiKopioLupa({ lahde, kohde, maara })
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const RAJA = 50000;
export const ESTETTY_RC = 1;
const JUURI = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LUPA_RE = /^P-\d{6}-\d+$/;

/*
 * JÄSENNYS EI LUOTA VALITSINTEN LUETTELOON (Tarkastaja ks-71fbf14f8 K1). Ämpärin sanat (s3://…) lasketaan koko kutsusta
 * valitsimien paikoista riippumatta: kaksi s3://-sanaa = ämpärin sisäinen kopio. Lähde ja kohde jäsennetään valitsimien
 * ohi vain levyltä vietävän määrän laskemiseksi, ja jos jäsennys ei ole yksiselitteinen (tuntematon valitsin, paikkoja
 * muu kuin 2 tai s3://-sana valitsimen arvona), rekursiivinen kutsu estetään (fail closed).
 */
/** aws s3 sync|cp|mv- ja yleiset valitsimet, jotka eivät ota arvoa. */
const LIPUT = new Set([
  '--dryrun', '--quiet', '--recursive', '--delete', '--follow-symlinks', '--no-follow-symlinks', '--no-guess-mime-type',
  '--only-show-errors', '--no-progress', '--progress-multiline', '--size-only', '--exact-timestamps', '--force-glacier-transfer',
  '--ignore-glacier-warnings', '--no-overwrite', '--no-paginate', '--debug', '--no-verify-ssl', '--no-sign-request',
  '--no-cli-pager', '--cli-auto-prompt', '--no-cli-auto-prompt', '--version',
]);
/** Valitsimet, jotka ottavat täsmälleen yhden arvon. */
const ARVOLLISET = new Set([
  '--include', '--exclude', '--acl', '--sse-c', '--sse-c-key', '--sse-kms-key-id', '--sse-c-copy-source',
  '--sse-c-copy-source-key', '--storage-class', '--website-redirect', '--content-type', '--cache-control',
  '--content-disposition', '--content-encoding', '--content-language', '--expires', '--source-region', '--page-size',
  '--checksum-mode', '--checksum-algorithm', '--metadata', '--copy-props', '--metadata-directive', '--expected-size',
  '--case-conflict', '--progress-frequency', '--endpoint-url', '--output', '--query', '--profile', '--region', '--color',
  '--ca-bundle', '--cli-read-timeout', '--cli-connect-timeout', '--cli-binary-format',
]);
/** Valitsimet, joiden arvo on valinnainen: arvoksi kelpaavat vain nämä sanat (muuten valitsin on lippu). */
const VALINNAINEN_ARVO = new Map([
  ['--sse', /^(AES256|aws:kms|aws:kms:dsse)$/],
  ['--request-payer', /^requester$/],
]);
/** --grants ottaa yhden tai useamman arvon muotoa Oikeus=Tyyppi=Tunnus. */
const GRANTS_ARVO = /^(read|readacl|writeacl|full)=/i;
const KOMENNOT = new Set(['sync', 'cp', 'mv']);

const onAmpari = (p) => typeof p === 'string' && /^s3:\/\//i.test(p);

/**
 * Jäsentää aws-kutsun sanat → { s3komento, lahde, kohde, rekursiivinen, kuiva, ampariSanoja, epaselva, suodattimet }
 * tai null, jos kyse ei ole s3 sync|cp|mv:stä.
 */
export function jasennaAws(sanat) {
  const a = [...sanat];
  if (a[0] === 'aws') a.shift();
  const i3 = a.findIndex((s, i) => s === 's3' && KOMENNOT.has(a[i + 1]));
  if (i3 < 0) return null;
  const komento = a[i3 + 1];
  const ampariSanoja = a.filter(onAmpari).length;
  const rekursiivinen = komento === 'sync' || a.includes('--recursive');
  const paikat = [];
  const tuntemattomat = [];
  const suodattimet = [];
  let kuiva = false;
  let ennenPalvelua = 0;
  const sanoja = [...a.slice(0, i3), ...a.slice(i3 + 2)];
  for (let i = 0; i < sanoja.length; i++) {
    const s = sanoja[i];
    const ennen = i < i3;
    if (s === '-' || !s.startsWith('-')) { if (ennen) ennenPalvelua++; else paikat.push(s); continue; }
    const yhtasuuri = s.indexOf('=');
    const nimi = yhtasuuri > 0 ? s.slice(0, yhtasuuri) : s;
    const arvo = yhtasuuri > 0 ? s.slice(yhtasuuri + 1) : null;
    if (LIPUT.has(nimi) && arvo === null) { if (nimi === '--dryrun') kuiva = true; continue; }
    if (ARVOLLISET.has(nimi)) {
      const v = arvo ?? sanoja[++i];
      if (v === undefined) { tuntemattomat.push(`${nimi} ilman arvoa`); continue; }
      if (nimi === '--include' || nimi === '--exclude') suodattimet.push({ tyyppi: nimi.slice(2), kuvio: v });
      continue;
    }
    if (VALINNAINEN_ARVO.has(nimi)) {
      if (arvo === null && VALINNAINEN_ARVO.get(nimi).test(sanoja[i + 1] ?? '')) i++;
      continue;
    }
    if (nimi === '--grants') {
      if (arvo === null) while (GRANTS_ARVO.test(sanoja[i + 1] ?? '')) i++;
      continue;
    }
    tuntemattomat.push(s);
  }
  let epaselva = null;
  if (tuntemattomat.length) epaselva = `tuntematon valitsin ${tuntemattomat.join(' ')}`;
  else if (ennenPalvelua) epaselva = 'sanoja ennen s3-palvelua';
  else if (paikat.length !== 2) epaselva = `${paikat.length} paikkaa (odotettiin lähde ja kohde)`;
  else if (paikat.filter(onAmpari).length !== ampariSanoja) epaselva = 's3://-sana valitsimen arvona';
  return {
    s3komento: komento, lahde: paikat[0], kohde: paikat[1], rekursiivinen, kuiva, ampariSanoja, epaselva, suodattimet,
  };
}

/** aws:n --include/--exclude-kuvio (fnmatch: * ja ? myös kauttaviivan yli, [..] merkkiluokka) → RegExp. */
function kuvioRe(kuvio) {
  let re = '';
  for (let i = 0; i < kuvio.length; i++) {
    const c = kuvio[i];
    if (c === '*') re += '.*';
    else if (c === '?') re += '.';
    else if (c === '[') {
      const j = kuvio.indexOf(']', i + 2);
      if (j < 0) re += '\\[';
      else { const sisus = kuvio.slice(i + 1, j); re += `[${sisus[0] === '!' ? '^' + sisus.slice(1) : sisus}]`; i = j; }
    } else re += c.replace(/[.+^${}()|\\/]/g, '\\$&');
  }
  return new RegExp(`^${re}$`);
}

/** Viekö aws tiedoston (suhteellinen polku): suodattimet järjestyksessä, viimeinen osuva ratkaisee (aws:n sääntö). */
function mukana(suhteellinen, suodattimet) {
  let ok = true;
  for (const s of suodattimet) if (s.re.test(suhteellinen)) ok = s.tyyppi === 'include';
  return ok;
}

/**
 * Tiedostot kansiossa (alikansiot mukaan); lopettaa laskun, kun katto ylittyy. Seuraa symlinkkejä kuten aws oletuksena
 * (--follow-symlinks; kierteet katkaistaan) ja laskee vain --include/--exclude-suodattimien läpäisevät (Tarkastaja V8).
 */
export function laskeTiedostot(kansio, katto = RAJA + 1, { suodattimet = [], seuraaLinkkeja = true } = {}) {
  const s = suodattimet.map((x) => ({ tyyppi: x.tyyppi, re: kuvioRe(x.kuvio.replace(/\\/g, '/')) }));
  let n = 0;
  const nahdyt = new Set();
  const pino = [kansio];
  while (pino.length && n < katto) {
    const k = pino.pop();
    try { const oikea = fs.realpathSync(k); if (nahdyt.has(oikea)) continue; nahdyt.add(oikea); } catch { continue; }
    let rivit;
    try { rivit = fs.readdirSync(k, { withFileTypes: true }); } catch { continue; }
    for (const r of rivit) {
      const p = path.join(k, r.name);
      let kansioko = r.isDirectory();
      if (r.isSymbolicLink()) {
        if (!seuraaLinkkeja) continue;
        try { kansioko = fs.statSync(p).isDirectory(); } catch { continue; }
      }
      if (kansioko) { pino.push(p); continue; }
      if (s.length && !mukana(path.relative(kansio, p).split(path.sep).join('/'), s)) continue;
      if (++n >= katto) break;
    }
  }
  return n;
}

/** Onko tunnus päätöslokissa ([P-…]-rivi). Palauttaa rivin tai null. */
export function paatosRivi(lupa, juuri = JUURI) {
  const kansio = path.join(juuri, 'docs', 'raamattu', 'paatokset');
  let tiedostot;
  try { tiedostot = fs.readdirSync(kansio, { recursive: true }).filter((f) => String(f).endsWith('.md')); } catch { return null; }
  for (const f of tiedostot) {
    const rivi = fs.readFileSync(path.join(kansio, String(f)), 'utf8').split('\n').find((r) => r.includes(`[${lupa}]`));
    if (rivi) return rivi.trim();
  }
  return null;
}

/**
 * Ydin: { lahde, kohde, maara?, rekursiivinen?, kuiva?, ampariSanoja?, epaselva?, suodattimet?, lupa?, juuri? }
 * → { ok, syy, lupaRivi? }. maara = kirjoitettavien tiedostojen määrä, jos tiedossa (muuten levyltä vietäessä lasketaan
 * lähdekansiosta). ampariSanoja = s3://-sanojen määrä koko kutsussa (oletus lähteestä ja kohteesta); epaselva = jäsennyksen
 * epävarmuus (jasennaAws), jolloin rekursiivinen kutsu estetään ilman lupaa.
 */
export function tarkista({
  lahde, kohde, maara = null, rekursiivinen = true, kuiva = false, ampariSanoja = null, epaselva = null, suodattimet = [],
  lupa = null, juuri = JUURI,
}) {
  const ampareja = ampariSanoja ?? [lahde, kohde].filter(onAmpari).length;
  if (!rekursiivinen) return { ok: true, syy: 'yksittäinen tiedosto' };
  if (kuiva && !epaselva) return { ok: true, syy: 'kuiva-ajo' };
  let peruste = null;
  if (ampareja >= 2) peruste = `ämpärin sisäinen sarjakopio ${lahde ?? '?'} → ${kohde ?? '?'}`;
  else if (epaselva) peruste = `epäselvä aws-kutsu (${epaselva}): vahti ei tunnista lähdettä ja kohdetta`;
  else if (!onAmpari(kohde)) return { ok: true, syy: 'kohde ei ole ämpäri' };
  else {
    let n = maara;
    if (n == null && lahde) {   // myös sync levyltä (KK:N PÄÄTÖS 30.11. 13.23)
      try { if (fs.statSync(lahde).isDirectory()) n = laskeTiedostot(lahde, RAJA + 1, { suodattimet }); } catch { /* puuttuva lähde: aws kertoo itse */ }
    }
    if (n != null && n > RAJA) peruste = `${maara == null ? `yli ${RAJA}` : n} tiedostoa kerralla ämpäriin (${lahde} → ${kohde}; raja ${RAJA})`;
  }
  if (!peruste) return { ok: true, syy: 'pieni vienti' };
  if (lupa) {
    if (!LUPA_RE.test(lupa)) return { ok: false, syy: `${peruste}: lupa "${lupa}" ei ole muotoa P-ppkkvv-n` };
    const rivi = paatosRivi(lupa, juuri);
    if (!rivi) return { ok: false, syy: `${peruste}: lupaa ${lupa} ei löydy päätöslokista (docs/raamattu/paatokset)` };
    return { ok: true, syy: `${peruste}: omistajan lupa ${lupa}`, lupaRivi: rivi };
  }
  const ohje = epaselva && ampareja < 2 ? ' Poista valitsin tai lisää se tools/kopiovahti.mjs:n luetteloon (LIPUT, ARVOLLISET).' : '';
  return { ok: false, syy: `${peruste}: koko sarjan kopio vain omistajan sanalla (S-34, P-261130-17). Vie vain muuttuneet tai anna --omistajan-lupa P-… (tai KOPIOVAHTI_LUPA).${ohje}` };
}

/** Koodin kutsu: heittää virheen, jos kopio ei ole sallittu. */
export function vaadiKopioLupa(a, kohdeArg, maaraArg, lupaArg) {
  const o = typeof a === 'object' && a !== null ? a : { lahde: a, kohde: kohdeArg, maara: maaraArg, lupa: lupaArg };
  const { lahde, kohde, maara = null, juuri = JUURI } = o;
  const lupa = o.lupa !== undefined ? o.lupa : (process.env.KOPIOVAHTI_LUPA || null);
  const t = tarkista({ lahde, kohde, maara, lupa, juuri });
  if (!t.ok) throw new Error('KOPIOVAHTI ESTI: ' + t.syy);
  if (t.lupaRivi) console.error('KOPIOVAHTI: ' + t.syy);
  return t;
}

/** aws-kutsun tarkistus (kuoren aws()-funktio): sanat ilman "aws"-sanaa tai sen kanssa. */
export function tarkistaAws(sanat, { lupa = process.env.KOPIOVAHTI_LUPA || null, juuri = JUURI } = {}) {
  const j = jasennaAws(sanat);
  if (!j) return { ok: true, syy: 'ei s3-kopio' };
  return tarkista({
    lahde: j.lahde, kohde: j.kohde, rekursiivinen: j.rekursiivinen, kuiva: j.kuiva, ampariSanoja: j.ampariSanoja,
    epaselva: j.epaselva, suodattimet: j.suodattimet, lupa, juuri,
  });
}

/** Poistaa sanoista --omistajan-lupa P-… (myös muodossa --omistajan-lupa=P-…); palauttaa { sanat, lupa }. */
export function erotaLupa(sanat) {
  const ulos = [];
  let lupa = null;
  for (let i = 0; i < sanat.length; i++) {
    if (sanat[i] === '--omistajan-lupa') { lupa = sanat[i + 1] ?? ''; i++; }
    else if (sanat[i].startsWith('--omistajan-lupa=')) lupa = sanat[i].slice('--omistajan-lupa='.length);
    else ulos.push(sanat[i]);
  }
  return { sanat: ulos, lupa };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { sanat, lupa: lippuLupa } = erotaLupa(process.argv.slice(2));
  const lupa = lippuLupa ?? (process.env.KOPIOVAHTI_LUPA || null);
  if (!sanat.length) {
    console.error('Käyttö: node tools/kopiovahti.mjs aws s3 sync|cp|mv <lähde> <kohde> [...] [--omistajan-lupa P-…]   (rc 0 sallittu, rc 1 estetty)');
    process.exit(2);
  }
  const t = tarkistaAws(sanat, { lupa });
  if (!t.ok) { console.error('KOPIOVAHTI ESTI: ' + t.syy); process.exit(ESTETTY_RC); }
  if (t.lupaRivi) console.error('KOPIOVAHTI: ' + t.syy);
  process.exit(0);
}
