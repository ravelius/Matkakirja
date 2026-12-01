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
 *      KK:N PÄÄTÖS 30.11. 13.23).
 * Kumpikin kulkee vain omistajan päätöksellä: --omistajan-lupa P-<ppkkvv>-<n> (tai KOPIOVAHTI_LUPA), ja tunnuksen on oltava
 * päätöslokissa (docs/raamattu/paatokset/*.md). --dryrun, yksittäinen tiedosto ja lataus ämpäristä levylle kulkevat aina.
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

/** aws s3 -valitsimet, jotka eivät ota arvoa (muut --valitsimet ottavat seuraavan sanan arvokseen, ellei muoto ole --x=y). */
const LIPUT = new Set([
  '--dryrun', '--quiet', '--recursive', '--delete', '--follow-symlinks', '--no-follow-symlinks', '--no-guess-mime-type',
  '--only-show-errors', '--no-progress', '--size-only', '--exact-timestamps', '--force-glacier-transfer',
  '--ignore-glacier-warnings', '--no-paginate', '--debug', '--no-verify-ssl', '--no-sign-request', '--request-payer',
  '--copy-props-none', '--no-cli-pager', '--cli-auto-prompt', '--no-cli-auto-prompt',
]);

const onAmpari = (p) => typeof p === 'string' && /^s3:\/\//i.test(p);

/** Jäsentää aws-kutsun sanat → { s3komento, lahde, kohde, rekursiivinen, kuiva } tai null, jos kyse ei ole s3 sync|cp|mv:stä. */
export function jasennaAws(sanat) {
  const a = [...sanat];
  if (a[0] === 'aws') a.shift();
  // Yleiset valitsimet ennen palvelua (aws --region x s3 …)
  while (a.length && a[0].startsWith('--')) { const v = a.shift(); if (!v.includes('=') && !LIPUT.has(v)) a.shift(); }
  if (a[0] !== 's3' || !['sync', 'cp', 'mv'].includes(a[1])) return null;
  const komento = a[1];
  const paikat = [];
  let rekursiivinen = komento === 'sync', kuiva = false;
  for (let i = 2; i < a.length; i++) {
    const s = a[i];
    if (s === '--recursive') rekursiivinen = true;
    else if (s === '--dryrun') kuiva = true;
    else if (s.startsWith('--')) { if (!s.includes('=') && !LIPUT.has(s)) i++; }
    else paikat.push(s);
  }
  return { s3komento: komento, lahde: paikat[0], kohde: paikat[1], rekursiivinen, kuiva };
}

/** Tiedostot kansiossa (alikansiot mukaan); lopettaa laskun, kun katto ylittyy. */
export function laskeTiedostot(kansio, katto = RAJA + 1) {
  let n = 0;
  const pino = [kansio];
  while (pino.length && n < katto) {
    const k = pino.pop();
    let rivit;
    try { rivit = fs.readdirSync(k, { withFileTypes: true }); } catch { continue; }
    for (const r of rivit) {
      if (r.isDirectory()) pino.push(path.join(k, r.name));
      else if (++n >= katto) break;
    }
  }
  return n;
}

/** Onko tunnus päätöslokissa ([P-…]-rivi). Palauttaa rivin tai null. */
export function paatosRivi(lupa, juuri = JUURI) {
  const kansio = path.join(juuri, 'docs', 'raamattu', 'paatokset');
  let tiedostot;
  try { tiedostot = fs.readdirSync(kansio).filter((f) => f.endsWith('.md')); } catch { return null; }
  for (const f of tiedostot) {
    const rivi = fs.readFileSync(path.join(kansio, f), 'utf8').split('\n').find((r) => r.includes(`[${lupa}]`));
    if (rivi) return rivi.trim();
  }
  return null;
}

/**
 * Ydin: { lahde, kohde, maara?, rekursiivinen?, kuiva?, lupa?, juuri? } → { ok, syy, lupaRivi? }.
 * maara = kirjoitettavien tiedostojen määrä, jos tiedossa (muuten levyltä vietäessä lasketaan lähdekansiosta).
 */
export function tarkista({ lahde, kohde, maara = null, rekursiivinen = true, kuiva = false, sync = false, lupa = null, juuri = JUURI }) {
  if (kuiva) return { ok: true, syy: 'kuiva-ajo' };
  if (!onAmpari(kohde)) return { ok: true, syy: 'kohde ei ole ämpäri' };
  if (!rekursiivinen) return { ok: true, syy: 'yksittäinen tiedosto' };
  let peruste = null;
  if (onAmpari(lahde)) peruste = `ämpärin sisäinen sarjakopio ${lahde} → ${kohde}`;
  else {
    let n = maara;
    if (n == null && lahde) {   // myös sync levyltä (KK:N PÄÄTÖS 30.11. 13.23)
      try { if (fs.statSync(lahde).isDirectory()) n = laskeTiedostot(lahde); } catch { /* puuttuva lähde: aws kertoo itse */ }
    }
    if (n != null && n > RAJA) peruste = `${maara == null ? `yli ${RAJA}` : n} tiedostoa kerralla ämpäriin (${lahde} → ${kohde}; raja ${RAJA})`;
  }
  if (!peruste) return { ok: true, syy: 'pieni vienti' };
  if (lupa) {
    if (!LUPA_RE.test(lupa)) return { ok: false, syy: `${peruste}: KOPIOVAHTI_LUPA "${lupa}" ei ole muotoa P-ppkkvv-n` };
    const rivi = paatosRivi(lupa, juuri);
    if (!rivi) return { ok: false, syy: `${peruste}: lupaa ${lupa} ei löydy päätöslokista (docs/raamattu/paatokset)` };
    return { ok: true, syy: `${peruste}: omistajan lupa ${lupa}`, lupaRivi: rivi };
  }
  return { ok: false, syy: `${peruste}: koko sarjan kopio vain omistajan sanalla (S-34, P-261130-17). Vie vain muuttuneet tai anna --omistajan-lupa P-… (KOPIOVAHTI_LUPA)` };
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
  return tarkista({ lahde: j.lahde, kohde: j.kohde, rekursiivinen: j.rekursiivinen, kuiva: j.kuiva, sync: j.s3komento === 'sync', lupa, juuri });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const sanat = process.argv.slice(2);
  let lupa = process.env.KOPIOVAHTI_LUPA || null;
  const li = sanat.indexOf('--omistajan-lupa');
  if (li >= 0) { lupa = sanat[li + 1] || ''; sanat.splice(li, 2); }
  if (!sanat.length) {
    console.error('Käyttö: node tools/kopiovahti.mjs aws s3 sync|cp|mv <lähde> <kohde> [...] [--omistajan-lupa P-…]   (rc 0 sallittu, rc 1 estetty)');
    process.exit(2);
  }
  const t = tarkistaAws(sanat, { lupa });
  if (!t.ok) { console.error('KOPIOVAHTI ESTI: ' + t.syy); process.exit(ESTETTY_RC); }
  if (t.lupaRivi) console.error('KOPIOVAHTI: ' + t.syy);
  process.exit(0);
}
