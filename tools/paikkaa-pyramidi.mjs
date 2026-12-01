/*
 * POHJAPYRAMIDIN PAIKKAUS — rajatun alueen korjaus ilman koko maailman
 * uudelleenpiirtoa.
 *
 *   node tools/paikkaa-pyramidi.mjs suunnittele --luettelo <polku|-> \
 *        --lahdeversio 2026-08-31c --versio 2026-08-31c-p1 \
 *        --alue 80,27,95,36 [--nostoversio X] [--ulos <tiedosto>]
 *   node tools/paikkaa-pyramidi.mjs vertaa --lahde <kansio> \
 *        --paikattu <kansio> --lista <laatat.json>
 *   node tools/paikkaa-pyramidi.mjs sauma --paikattu <kansio> \
 *        --lista <laatat.json> [--kuva <png>]
 *   node tools/paikkaa-pyramidi.mjs suunnittele … --delta meri|maa   (ks. DELTA)
 *   node tools/paikkaa-pyramidi.mjs arvio --luettelo <pyramidi.json> \
 *        --data <aineistokansio> [--rannikon-harvennus 0.004] [--pallo 0-9]
 *
 * === DELTA (26.9.2026) ==============================================
 *
 * Delta-poltto (generoi-laattapyramidi.mjs --delta meri|maa, luokitus
 * tools/delta-luokitin.mjs) on paikkaus, jonka alue on maski eikä
 * laatikko: piirretään laatat, joissa on vettä (meri) tai maata (maa),
 * ja kopioidaan loput. `suunnittele --delta` perii asetukset lähteestä
 * kuten paikkaus, `vertaa` todistaa kopion samalla tavalla — ja lisäksi
 * delta-listan TARKISTUSOTOKSEN, eli piirretyt kopioitavat laatat, joiden
 * on oltava bitilleen lähteen laattoja — ja `arvio` kertoo tasoittain,
 * montako laattaa kumpikin laji piirtäisi pyramidista (z0–z8) ja pallon
 * sarjasta (Z0–Z9). Sama `vertaa` käy pallon sarjalle (kansiot <Z>/<X>/
 * <Y>.jpg, lista tee-pallolaatat.mjs:n delta.json).
 *
 * === MIKSI TÄMÄ ON OLEMASSA =========================================
 *
 * Koko pyramidi on 23 340 laattaa ja täysajo tunteja (matriisissakin
 * lähes tunti). Virhe on melkein aina paikallinen: yhden järven väri,
 * yhden vuoren nimi, yhden saaren rannikko. Paikkausajo piirtää VAIN
 * korjattavaan laatikkoon osuvat laatat — Kreikan kokoinen laatikko on
 * 55 laattaa kaikilta kahdeksalta tasolta — ja kopioi loput 23 285
 * laattaa lähdeversiosta uuteen versiopolkuun ÄMPÄRIN SISÄLLÄ
 * palvelinkopiona. Mitään ei ladata ajokoneelle.
 *
 * === MIKSI SAUMAA EI SYNNY ==========================================
 *
 * Laatta ei riipu naapuristaan: jokainen lasketaan arkin
 * koordinaateista ja patina on sidottu arkin pikseliin
 * (generoi-laattapyramidi.mjs, REUNUS ja lohkopiirron `arkki`-asetus).
 * Sama laatta samasta aineistosta on siis tavulleen sama riippumatta
 * siitä, piirrettiinkö se maailma-ajossa vai alueajossa — ja
 * `vertaa`-tila todistaa sen jokaisella ajolla mittaamalla, että
 * alueen ULKOPUOLISET laatat ovat bitilleen lähdeversion laattoja.
 *
 * Se, mikä VOI erota, on ajon asetus: laatu, muoto, laattakoko tai
 * patinataso. Siksi `suunnittele` lukee ne lähdeversion luettelosta
 * eikä anna käyttäjän arvata niitä uudestaan.
 *
 * === TURVA ==========================================================
 *
 * Paikkaus EI KOSKAAN kirjoita lähdeversion polkuun: laatat ovat
 * ikuisessa välimuistissa (immutable), joten yksikin ylikirjoitus
 * jättäisi osalle selaimista vanhan ja osalle uuden. Uusi versio on
 * aina uusi polku, ja jos se on jo ämpärissä, ajo kieltäytyy.
 */
import {
  readFileSync, writeFileSync, appendFileSync, readdirSync, statSync, existsSync, mkdirSync,
} from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { avaaChromium } from './selain.mjs';
import { vaadiKopioLupa } from './kopiovahti.mjs';

const argv = process.argv.slice(2);
const tila = argv[0];
const valitsin = (nimi, oletus = null) => {
  const i = argv.indexOf(`--${nimi}`);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : oletus;
};
const lippu = (nimi) => argv.includes(`--${nimi}`);

const KAYTTO = `Käyttö:
  node tools/paikkaa-pyramidi.mjs suunnittele --luettelo <polku|-> \\
       --lahdeversio <versio> --versio <uusi versio> --alue lon0,lat0,lon1,lat1 \\
       [--nostoversio <versio>] [--salli-eri-luettelo] [--ulos <tiedosto>] [--omistajan-lupa P-…]
       (paikkaus kopioi ämpärin sisällä: vain omistajan luvalla, --omistajan-lupa tai KOPIOVAHTI_LUPA)
  node tools/paikkaa-pyramidi.mjs vertaa --lahde <kansio|s3-listaus.json> \\
       --paikattu <kansio|s3-listaus.json> --lista <laatat.json>
       (listaus = aws s3api list-objects-v2 -tuloste; vertailu tehdään
        ETageilla eikä yhtään laattaa ladata)
  node tools/paikkaa-pyramidi.mjs sauma --paikattu <kansio> --lista <laatat.json> \\
       [--kuva <png>] [--raja 2.5]
  node tools/paikkaa-pyramidi.mjs suunnittele --luettelo <polku|-> \\
       --lahdeversio <versio> --versio <uusi versio> --delta meri|maa [--ulos <tiedosto>]
  node tools/paikkaa-pyramidi.mjs arvio --luettelo <pyramidi.json> --data <aineistokansio> \\
       [--rannikon-harvennus 0.004] [--marginaali 34] [--pallo 0-9]`;

/** Kuolettava virhe: yksi rivi, ei pinoa — tämä ajetaan työnkulussa. */
function kuole(viesti) {
  console.error(`VIRHE: ${viesti}`);
  process.exit(1);
}

/* ------------------------------------------------------- suunnittele */

/**
 * Lukee lähdeversion luettelon ja johtaa siitä paikkausajon asetukset.
 *
 * Luettelo on ainoa paikka, jossa lähdeajon asetukset ovat tallessa;
 * työnkulun syötteet kertovat vain MITÄ korjataan, eivät MILLÄ
 * asetuksilla lähde piirrettiin. Jos paikkaus arvaisi ne väärin, laatat
 * täsmäisivät geometrialtaan mutta erottuisivat silmällä.
 */
function suunnittele() {
  const luettelopolku = valitsin('luettelo');
  const lahdeversio = valitsin('lahdeversio');
  const versio = valitsin('versio');
  const alue = valitsin('alue');
  /*
   * DELTA ON TOINEN TAPA SANOA ALUE: maski (meri | maa) laatikon sijaan.
   * Täsmälleen toinen on annettava — molemmat yhdessä olisi epäselvä
   * ajo, eikä kumpikaan olisi hiljainen koko maailman uusintapoltto.
   */
  const delta = valitsin('delta');
  if (!luettelopolku || !lahdeversio || !versio || (!alue === !delta)) kuole(KAYTTO);
  if (delta && !['meri', 'maa'].includes(delta)) kuole(`--delta ${delta}: laji on meri tai maa`);

  if (lahdeversio === versio) {
    kuole(`lähdeversio ja uusi versio ovat sama (${versio}). `
      + 'Paikkaus ei saa koskaan kirjoittaa lähteen polkuun.');
  }
  let lon0; let lat0; let lon1; let lat1;
  if (alue) {
    const osat = alue.split(',').map(Number);
    if (osat.length !== 4 || osat.some((v) => !Number.isFinite(v))) {
      kuole(`alue ei ole lon0,lat0,lon1,lat1: ${alue}`);
    }
    [lon0, lat0, lon1, lat1] = osat;
    for (const v of [lat0, lat1]) if (v < -90 || v > 90) kuole(`leveysaste ${v} ei ole −90..90`);
    for (const v of [lon0, lon1]) if (v < -360 || v > 360) kuole(`pituusaste ${v} ei ole −360..360`);
    if (lat0 === lat1 || lon0 === lon1) kuole('alue on nollan levyinen laatikko');
  }

  const teksti = luettelopolku === '-'
    ? readFileSync(0, 'utf8')
    : readFileSync(luettelopolku, 'utf8');
  let luettelo;
  try {
    luettelo = JSON.parse(teksti);
  } catch (e) {
    kuole(`lähdeluettelo ei ole JSONia: ${e.message}`);
  }

  /*
   * LUETTELON ON KUVATTAVA JUURI SITÄ VERSIOTA, JOSTA KOPIOIDAAN.
   * Ämpärin `pyramidi.json` osoittaa uusimpaan julkaistuun versioon;
   * jos se ei ole paikattava lähde, joko lähdeversio on kirjoitettu
   * väärin tai joku on julkaissut välissä. Kummassakin tapauksessa
   * asetukset (laatu, patina, nostoversio) tulisivat väärästä ajosta.
   */
  if (luettelo.versio !== lahdeversio && !lippu('salli-eri-luettelo')) {
    kuole(`lähdeluettelo kuvaa version ${luettelo.versio}, ei versiota ${lahdeversio}. `
      + 'Tarkista lähdeversio tai anna --salli-eri-luettelo, jos asetukset tulevat tarkoituksella muualta.');
  }

  const zt = (luettelo.tasot ?? []).map((t) => t.z).filter((z) => Number.isFinite(z));
  if (!zt.length) kuole('lähdeluettelossa ei ole yhtään tasoa');
  const tasot = `${Math.min(...zt)}-${Math.max(...zt)}`;

  /*
   * NOSTOTASO EI OSALLISTU PAIKKAUKSEEN. Nostolaatat asuvat OMAN
   * versionsa polussa (<nostoversio>/nostot/z…), ja se polku on
   * ikuisessa välimuistissaan olemassa myös paikkauksen jälkeen —
   * niitä ei siis kopioida eikä piirretä, vaan luettelo osoittaa
   * edelleen samaan nostoversioon. Tämä pätee myös silloin, kun
   * nostoversio sattuu olemaan sama merkkijono kuin pohjan lähdeversio
   * (yhteisajo): silloinkin `nostot/`-alipuu jää lähdeversion polkuun,
   * eikä uuden version alle tarvita siitä kopiota.
   */
  const nostoversio = valitsin('nostoversio') || luettelo.nostotaso?.versio || '';

  /*
   * PATINAA EI KOSKAAN ARVATA. Ajot 2026-08-31c ja vanhemmat lähtivät
   * ennen kuin luettelo kantoi patina-kenttää, ja niistä ainakin
   * 31b/31c ajettiin tasolla "hillitty" — hiljainen "taysi"-oletus
   * olisi piirtänyt paikatun alueen eri reseptillä ja tehnyt juuri
   * sen sauman, jota tämä työkalu on rakennettu välttämään. Vanhalle
   * lähteelle taso annetaan kädestä (työnkulun lahdepatina-syöte /
   * --patina), ja sen käyttö kirjataan varoituksena ajon lokiin.
   */
  const patinaKadesta = valitsin('patina') || '';
  const patina = luettelo.patina ?? (patinaKadesta || null);
  const varoitukset = [];
  if (!patina) {
    kuole('lähdeluettelossa ei ole patina-kenttää (lähde on ajettu ennen '
      + 'paikkaustukea) eikä tasoa annettu kädestä. Anna työnkulun '
      + 'lahdepatina-syötteessä TÄSMÄLLEEN lähdeajon taso — '
      + '2026-08-31b ja 2026-08-31c ajettiin tasolla "hillitty".');
  }
  if (!luettelo.patina) {
    varoitukset.push(`patinataso "${patina}" annettiin kädestä (lähdeluettelo ei kanna kenttää) — `
      + 'varmista lähdeajon lokista että taso täsmää');
  }
  if (!nostoversio) {
    varoitukset.push('lähdeluettelossa ei ole nostotasoa; paikattu versio jää ilman nostokerrosta');
  }

  const arvot = {
    LAHDEVERSIO: lahdeversio,
    VERSIO: versio,
    ALUE: alue ?? '',
    ...(delta ? { DELTA: delta } : {}),
    TASOT: tasot,
    LAATU: String(luettelo.laatu ?? 0.9),
    MUOTO: luettelo.muoto ?? 'webp',
    LAATTA: String(luettelo.laatta ?? 512),
    PATINA: patina,
    NOSTOVERSIO: nostoversio,
  };

  /*
   * KOPIOVAHTI (S-34, P-261130-17; Tarkastaja ks-71fbf14f8 K3). Paikkaus (--alue) kopioi lähdeversion muuttumattomat
   * laatat uuteen versiopolkuun ämpärin sisällä, joten suunnitelma pysähtyy tähän ilman omistajan lupaa
   * (--omistajan-lupa P-… tai KOPIOVAHTI_LUPA, päätöslokista). Delta (--delta) ei kopioi: luettelon delta.perus osoittaa
   * muuttumattomat perussarjaan (generoi-laattapyramidi --delta-lahde-luettelo, tools/vie-delta.mjs ketjuDelta).
   */
  const lupa = valitsin('omistajan-lupa') ?? (process.env.KOPIOVAHTI_LUPA || null);
  if (alue) {
    try {
      vaadiKopioLupa({
        lahde: `s3://<ampari>/julisteet/pyramidi/${lahdeversio}/`,
        kohde: `s3://<ampari>/julisteet/pyramidi/${versio}/`,
        lupa,
      });
    } catch (e) {
      kuole(e.message);
    }
  }

  console.log('PAIKKAUSSUUNNITELMA');
  console.log(`  lähdeversio     ${lahdeversio}  `
    + (alue ? `(kopioidaan ämpärin sisällä, omistajan lupa ${lupa})` : '(perussarja: muuttumattomat luetaan sieltä, ei kopiota)'));
  console.log(`  uusi versio     ${versio}`);
  if (alue) console.log(`  alue            lon ${lon0}..${lon1} lat ${lat0}..${lat1}`);
  else console.log(`  delta           ${delta}: piirretään laatat, joissa on ${delta === 'meri' ? 'vettä' : 'maata'} (tools/delta-luokitin.mjs)`);
  console.log(`  tasot           z${tasot}`);
  console.log(`  asetukset       ${arvot.MUOTO} q${arvot.LAATU}, laatta ${arvot.LAATTA}, patina ${patina}`);
  console.log(`  nostotaso       ${nostoversio || '(ei nostotasoa)'} — ei kopioida eikä piirretä`);
  for (const v of varoitukset) console.log(`  VAROITUS        ${v}`);

  const ulos = valitsin('ulos') ?? process.env.GITHUB_OUTPUT ?? null;
  const rivit = `${Object.entries(arvot).map(([k, v]) => `${k}=${v}`).join('\n')}\n`;
  if (ulos) appendFileSync(ulos, rivit);
  else console.log(`\n${rivit.trim()}`);
}

/* ------------------------------------------------------------ vertaa */

/**
 * Kaikki laatat: "z:sarake:rivi" -> tiiviste.
 *
 * KAKSI LÄHDETTÄ, SAMA VERTAILU. Kuivaharjoituksessa laatat ovat
 * levyllä, ja tiiviste on tiedoston sha256. Oikeassa ajossa ne ovat
 * ämpärissä, eikä 23 340 laattaa ladata mihinkään vertailua varten —
 * silloin syöte on `aws s3api list-objects-v2` -tuloste ja tiiviste on
 * objektin ETag. R2 antaa yksiosaiselle objektille ETagiksi sisällön
 * MD5:n, joten listaus riittää todistamaan, että kopioitu laatta on
 * bitilleen lähteen laatta. Kaksi listausta on sekunteja; latauksia
 * olisi gigatavu.
 */
function keraaLaatat(polku) {
  if (polku.endsWith('.json')) return { laji: 'etag', laatat: keraaListauksesta(polku) };
  const laatat = new Map();
  for (const [avain, tiedosto] of keraaKansiosta(polku)) laatat.set(avain, tiiviste(tiedosto));
  return { laji: 'sha256', laatat };
}

/**
 * `aws s3api list-objects-v2` -tuloste (myös useampi sivu peräkkäin
 * samassa tiedostossa ei haittaa: luetaan `Contents` kaikista
 * JSON-olioista). Avain poimitaan polun lopusta, joten versio-osa ja
 * ämpärin etuliite eivät vaikuta.
 */
function keraaListauksesta(polku) {
  const teksti = readFileSync(polku, 'utf8');
  const oliot = [];
  try {
    oliot.push(JSON.parse(teksti));
  } catch {
    /* Useampi peräkkäinen JSON-olio (sivutettu listaus). */
    for (const pala of teksti.split(/(?<=\})\s*(?=\{)/)) oliot.push(JSON.parse(pala));
  }
  const ulos = new Map();
  for (const olio of oliot) {
    for (const rivi of olio.Contents ?? []) {
      /*
       * NOSTOLAATAT EIVÄT OLE POHJALAATTOJA. Ne asuvat oman versionsa
       * polun alla `nostot/z…` ja jäävät sinne — paikkaus ei kopioi
       * niitä. Jos ne laskettaisiin mukaan, lähdeversion nostot
       * näyttäisivät paikatusta versiosta kadonneilta ja vertailu
       * kaatuisi asiaan, joka on tarkoituksella näin.
       */
      if ((rivi.Key ?? '').includes('/nostot/')) continue;
      /*
       * Pyramidin avain on …/z<taso>/<sarake>/<rivi>.webp, pallon sarjan
       * …/<Z>/<X>/<Y>.jpg (delta-sarja, ks. DELTA): z-etuliite on valinnainen.
       */
      const m = /(?:^|\/)z?(\d+)\/(\d+)\/(\d+)\.[a-z0-9]+$/.exec(rivi.Key ?? '');
      if (!m) continue;
      ulos.set(`${m[1]}:${m[2]}:${m[3]}`, String(rivi.ETag ?? '').replace(/"/g, ''));
    }
  }
  if (!ulos.size) kuole(`listauksesta ${polku} ei löytynyt yhtään laattaa`);
  return ulos;
}

/** Laattapuu levyllä. */
function keraaKansiosta(juuri) {
  const ulos = new Map();
  if (!existsSync(juuri)) kuole(`kansiota ei ole: ${juuri}`);
  for (const taso of readdirSync(juuri)) {
    // Pyramidi z<taso>/, pallon sarja <Z>/ (ks. keraaListauksesta).
    const m = /^z?(\d+)$/.exec(taso);
    if (!m) continue;
    const tasopolku = join(juuri, taso);
    if (!statSync(tasopolku).isDirectory()) continue;
    for (const sarake of readdirSync(tasopolku)) {
      const sarakepolku = join(tasopolku, sarake);
      if (!statSync(sarakepolku).isDirectory()) continue;
      for (const tiedosto of readdirSync(sarakepolku)) {
        const r = /^(\d+)\.[a-z0-9]+$/.exec(tiedosto);
        if (!r) continue;
        ulos.set(`${m[1]}:${sarake}:${r[1]}`, join(sarakepolku, tiedosto));
      }
    }
  }
  return ulos;
}

const tiiviste = (polku) => createHash('sha256').update(readFileSync(polku)).digest('hex');

/**
 * TODISTUS SIITÄ, ETTÄ PAIKKAUS PYSYI LAATIKOSSAAN.
 *
 * Kolme väitettä, jotka kaikki mitataan eikä uskota:
 *   1. jokainen listan laatta on paikatussa setissä,
 *   2. jokainen listan ULKOPUOLINEN laatta on bitilleen lähteen laatta
 *      (tämä on se, joka kaatuu jos kopio jäi kesken tai piirto vuoti
 *      alueen yli),
 *   3. paikatussa setissä ei ole laattoja, joita ei ole lähteessä eikä
 *      listassa.
 *
 * Lisäksi raportoidaan alueen REUNA erikseen: listan laattojen
 * naapurit, jotka eivät ole listassa. Ne ovat ne laatat, joihin sauma
 * syntyisi — jos jokin niistä on muuttunut, patina ei ollutkaan
 * sidottu arkin pikseliin.
 */
function vertaa() {
  const lahde = valitsin('lahde');
  const paikattu = valitsin('paikattu');
  const listapolku = valitsin('lista');
  if (!lahde || !paikattu || !listapolku) kuole(KAYTTO);

  const lista = JSON.parse(readFileSync(listapolku, 'utf8'));
  const listatut = new Set(lista.laatat.map(([z, s, r]) => `${z}:${s}:${r}`));
  /*
   * DELTAN TARKISTUSOTOS: piirrettyjä KOPIOITAVIA laattoja. Ne eivät ole
   * `laatat`-listassa, joten alla oleva ulkopuolisten vertailu vaatii ne
   * jo bitilleen lähteen laatoiksi; tässä ne vain nimetään, jotta
   * epäonnistuminen kertoo oikean syyn.
   */
  const tarkistettavat = new Set((lista.tarkistus ?? []).map(([z, s, r]) => `${z}:${s}:${r}`));
  const lahteet = keraaLaatat(lahde);
  const paikatut = keraaLaatat(paikattu);
  /*
   * Levyn sha256 ja ämpärin ETag eivät ole vertailukelpoisia. Sekaannus
   * näyttäisi siltä, että JOKAINEN laatta muuttui — eli kaatuisi
   * oikeaan suuntaan, mutta väärästä syystä ja väärällä selityksellä.
   */
  if (lahteet.laji !== paikatut.laji) {
    kuole('lähde ja paikattu ovat eri lajia (kansio vs. ämpärilistaus) — '
      + 'tiivisteet eivät ole vertailukelpoisia');
  }
  const a = lahteet.laatat;
  const b = paikatut.laatat;

  const puuttuu = [];
  const muuttuneet = [];
  const samat = [];
  const vuotaneet = [];
  const ylimaaraiset = [];

  for (const avain of listatut) {
    if (!b.has(avain)) puuttuu.push(avain);
  }
  for (const [avain, tiivisteB] of b) {
    if (!a.has(avain)) {
      if (!listatut.has(avain)) ylimaaraiset.push(avain);
      continue;
    }
    const sama = a.get(avain) === tiivisteB;
    if (listatut.has(avain)) (sama ? samat : muuttuneet).push(avain);
    else if (!sama) vuotaneet.push(avain);
  }
  const kadonneet = [...a.keys()].filter((k) => !b.has(k));

  /* Alueen reuna: listan laattojen naapurit, jotka eivät ole listassa. */
  const reuna = new Set();
  for (const avain of listatut) {
    const [z, s, r] = avain.split(':').map(Number);
    for (const [ds, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const n = `${z}:${s + ds}:${r + dr}`;
      if (!listatut.has(n) && b.has(n)) reuna.add(n);
    }
  }
  const reunaMuuttui = [...reuna].filter((k) => a.has(k) && a.get(k) !== b.get(k));
  const tarkistusMuuttui = [...tarkistettavat].filter((k) => !b.has(k) || !a.has(k) || a.get(k) !== b.get(k));

  console.log('PAIKKAUKSEN VERTAILU');
  console.log(`  lähde           ${a.size} laattaa`);
  console.log(`  paikattu        ${b.size} laattaa`);
  console.log(`  alueen laatat   ${listatut.size} (lista)`);
  console.log(`    muuttui       ${muuttuneet.length}`);
  console.log(`    ennallaan     ${samat.length}`);
  console.log(`  alueen ulkop.   ${b.size - listatut.size} laattaa, `
    + `joista muuttui ${vuotaneet.length}`);
  console.log(`  reunalaatat     ${reuna.size} (alueen ulkopuolinen naapurirengas), `
    + `joista muuttui ${reunaMuuttui.length}`);
  const deltaTieto = lista.delta ?? (lista.laji ? lista : null);
  if (deltaTieto) console.log(`  delta           ${deltaTieto.laji} lähteestä ${deltaTieto.lahde}`);
  if (tarkistettavat.size) {
    console.log(`  tarkistusotos   ${tarkistettavat.size} piirrettyä kopioitavaa laattaa, `
      + `joista erosi lähteestä ${tarkistusMuuttui.length}`);
  }

  const virheet = [];
  if (puuttuu.length) virheet.push(`${puuttuu.length} alueen laattaa puuttuu paikatusta setistä (${puuttuu.slice(0, 5).join(' ')})`);
  if (vuotaneet.length) virheet.push(`${vuotaneet.length} alueen ULKOPUOLISTA laattaa muuttui (${vuotaneet.slice(0, 5).join(' ')})`);
  if (kadonneet.length) virheet.push(`${kadonneet.length} lähteen laattaa puuttuu paikatusta setistä (${kadonneet.slice(0, 5).join(' ')})`);
  if (ylimaaraiset.length) virheet.push(`${ylimaaraiset.length} laattaa on paikatussa setissä ilman vastinetta lähteessä eikä listassa (${ylimaaraiset.slice(0, 5).join(' ')})`);
  if (reunaMuuttui.length) virheet.push(`${reunaMuuttui.length} reunalaattaa muuttui — patina ei ole sidottu arkin pikseliin`);
  if (tarkistusMuuttui.length) {
    virheet.push(`${tarkistusMuuttui.length} tarkistuslaattaa erosi lähteestä (${tarkistusMuuttui.slice(0, 5).join(' ')}) — `
      + 'muutos ei ole puhdas delta-muutos tai marginaali ei riitä; kopioita ei saa julkaista');
  }

  if (virheet.length) {
    for (const v of virheet) console.log(`  FAIL            ${v}`);
    process.exit(1);
  }
  console.log('  OK              vain alueen laatat muuttuivat, reunat bitilleen ennallaan');
}

/* ------------------------------------------------------------- sauma */

/**
 * SAUMAN MITTAUS JA KUVA.
 *
 * Vertailu (`vertaa`) todistaa, että kopioidut laatat ovat ennallaan.
 * Se ei vielä todista, että paikattu ja kopioitu laatta SOPIVAT
 * yhteen — periaatteessa piirto voisi olla toistettava mutta silti eri
 * kuin lähdeajossa. Mittari on yksinkertainen: kahden vierekkäisen
 * laatan rajapinnalla pikselien ero saa olla samaa suuruusluokkaa kuin
 * saman laatan sisällä vierekkäisten pikselisarakkeiden ero. Jos raja
 * loistaa, suhdeluku hyppää.
 *
 * Kuva kirjoitetaan silmällä katsomista varten: paikattu laatta ja sen
 * kopioitu naapuri vierekkäin, sauma keskellä.
 */
async function sauma() {
  const paikattu = valitsin('paikattu');
  const listapolku = valitsin('lista');
  if (!paikattu || !listapolku) kuole(KAYTTO);
  const raja = Number(valitsin('raja', '2.5'));
  const kuva = valitsin('kuva');

  const lista = JSON.parse(readFileSync(listapolku, 'utf8'));
  const listatut = new Set(lista.laatat.map(([z, s, r]) => `${z}:${s}:${r}`));
  /* Sauma luetaan kuvina, joten tässä tarvitaan polut eikä tiivisteitä. */
  const b = keraaKansiosta(paikattu);

  /*
   * Valitaan syvin taso, jolta löytyy paikattu laatta ja sen oikea
   * naapuri kopioitujen puolelta: syvimmällä tasolla laatta on
   * pienimmällä maa-alalla eli sauma kulkee maastossa eikä ulapalla.
   */
  let pari = null;
  for (const avain of [...listatut].sort((x, y) => Number(y.split(':')[0]) - Number(x.split(':')[0]))) {
    const [z, s, r] = avain.split(':').map(Number);
    const oikea = `${z}:${s + 1}:${r}`;
    if (!listatut.has(oikea) && b.has(oikea) && b.has(avain)) {
      pari = { z, vasen: avain, oikea };
      break;
    }
  }
  if (!pari) kuole('paikatun alueen oikealta reunalta ei löytynyt kopioitua naapuria');

  const selain = await avaaChromium({
    args: ['--no-sandbox'],
  });
  const sivu = await selain.newPage();
  const tyyppi = `image/${lista.muoto ?? 'webp'}`;
  const data = (avain) => `data:${tyyppi};base64,${readFileSync(b.get(avain)).toString('base64')}`;

  const tulos = await sivu.evaluate(async ([vasenUrl, oikeaUrl]) => {
    const lataa = async (url) => {
      const bittikartta = await createImageBitmap(await (await fetch(url)).blob());
      const c = new OffscreenCanvas(bittikartta.width, bittikartta.height);
      const g = c.getContext('2d');
      g.drawImage(bittikartta, 0, 0);
      return { data: g.getImageData(0, 0, c.width, c.height), w: c.width, h: c.height };
    };
    const A = await lataa(vasenUrl);
    const B = await lataa(oikeaUrl);
    const korkeus = Math.min(A.h, B.h);
    /* Kahden pikselisarakkeen keskimääräinen kanavaero. */
    const ero = (kuvaA, xa, kuvaB, xb) => {
      let summa = 0;
      for (let y = 0; y < korkeus; y += 1) {
        const ia = (y * kuvaA.w + xa) * 4;
        const ib = (y * kuvaB.w + xb) * 4;
        for (let k = 0; k < 3; k += 1) summa += Math.abs(kuvaA.data.data[ia + k] - kuvaB.data.data[ib + k]);
      }
      return summa / (korkeus * 3);
    };
    /* Sauma: A:n viimeinen sarake vs. B:n ensimmäinen. */
    const saumaEro = ero(A, A.w - 1, B, 0);
    /* Perustaso: sisäiset naapurisarakkeet kummastakin laatasta. */
    let sisa = 0;
    let n = 0;
    for (const kuva2 of [A, B]) {
      for (let x = 1; x < kuva2.w; x += 1) {
        sisa += ero(kuva2, x - 1, kuva2, x);
        n += 1;
      }
    }
    /* Kuva: laatat vierekkäin, sauma keskellä. */
    const c = new OffscreenCanvas(A.w + B.w, korkeus);
    const g = c.getContext('2d');
    g.putImageData(A.data, 0, 0);
    g.putImageData(B.data, A.w, 0);
    const blob = await c.convertToBlob({ type: 'image/png' });
    const puskuri = new Uint8Array(await blob.arrayBuffer());
    let merkkijono = '';
    for (const tavu of puskuri) merkkijono += String.fromCharCode(tavu);
    return {
      saumaEro, sisaEro: sisa / n, leveys: c.width, korkeus, png: btoa(merkkijono),
    };
  }, [data(pari.vasen), data(pari.oikea)]);

  await selain.close();

  const suhde = tulos.saumaEro / tulos.sisaEro;
  console.log('SAUMAN MITTAUS');
  console.log(`  pari            z${pari.z}  paikattu ${pari.vasen} | kopioitu ${pari.oikea}`);
  console.log(`  sauman ero      ${tulos.saumaEro.toFixed(3)} kanavayksikköä / pikseli`);
  console.log(`  sisäinen ero    ${tulos.sisaEro.toFixed(3)} (saman laatan naapurisarakkeet)`);
  console.log(`  suhde           ${suhde.toFixed(2)} × (raja ${raja})`);
  if (kuva) {
    mkdirSync(dirname(kuva), { recursive: true });
    writeFileSync(kuva, Buffer.from(tulos.png, 'base64'));
    console.log(`  kuva            ${kuva} (${tulos.leveys} x ${tulos.korkeus})`);
  }
  if (!(suhde <= raja)) {
    console.log('  FAIL            sauma erottuu: rajapinnan ero on moninkertainen sisäiseen nähden');
    process.exit(1);
  }
  console.log('  OK              sauma on kohinan tasolla');
}

/* ------------------------------------------------------------- arvio */

/**
 * DELTA-ARVIO: montako laattaa kumpikin delta-laji piirtäisi ja kopioisi
 * tasoittain — pyramidista (luettelon tasot, tyypillisesti z0–z8) ja
 * pallon sarjasta (Z0–Z9, johdettuna pyramidin piirrettävistä kuten
 * tee-pallolaatat.mjs --delta tekee). Ei selainta eikä korkeusaineistoa:
 * vain meren ja järvien renkaat ja luettelon geometria.
 *
 * PALLON TÄYTE (julisteen ulkopuoli napojen suunnassa) riippuu vain
 * merisävyistä: meri-deltassa ne muuttuvat aina, maa-deltassa arvio
 * olettaa niiden pysyvän (mittauspisteet ovat avomerellä; ajo mittaa sen
 * — ks. tee-pallolaatat.mjs DELTA-SARJA). Rivi "jos merisävy muuttuu"
 * kertoo maa-deltan varovaisen ylärajan.
 */
async function arvio() {
  const luettelopolku = valitsin('luettelo');
  const data = valitsin('data');
  if (!luettelopolku || !data) kuole(KAYTTO);
  const luettelo = JSON.parse(readFileSync(luettelopolku, 'utf8'));
  const harvennus = Number(valitsin('rannikon-harvennus', luettelo.delta?.rannikonHarvennus ?? '0.004'));
  const {
    lataaLuokitin, pyramidinDeltaSuunnitelma, tasonLuvut, DELTA_LISAMARGINAALI_PX,
  } = await import('./delta-luokitin.mjs');
  // REUNUS 32 (generoi-laattapyramidi.mjs reunusTasolle) + lisämarginaali.
  const marginaaliPx = Number(valitsin('marginaali', String(32 + DELTA_LISAMARGINAALI_PX)));
  const [pmin, pmax] = String(valitsin('pallo', '0-9')).split('-').map(Number);
  const pallo = await import('./tee-pallolaatat.mjs');
  const luokitin = await lataaLuokitin(data, { harvennus });
  const sd = (laji) => pyramidinDeltaSuunnitelma({
    luokitin, geometria: luettelo, tasot: luettelo.tasot, laji, marginaaliPx, tarkistus: 0,
  });
  const meri = sd('meri');
  const maa = sd('maa');
  const pros = (a, b) => `${((100 * a) / b).toFixed(1).padStart(5)} %`;
  console.log(`DELTA-ARVIO  marginaali ${marginaaliPx} px, rannikon harvennus ${harvennus}°, `
    + `${luokitin.janoja} rantajanaa (${data})`);
  console.log('\nPYRAMIDI      laattoja     vesi      maa    ranta    kehys'
    + '   | meri: piirr. (osuus)  kopio | maa: piirr. (osuus)  kopio');
  const summa = {
    kaikki: 0, meri: 0, maa: 0,
  };
  for (let k = 0; k < meri.tasot.length; k += 1) {
    const a = tasonLuvut(meri.tasot[k]);
    const b = tasonLuvut(maa.tasot[k]);
    summa.kaikki += a.kaikki; summa.meri += a.piirretaan; summa.maa += b.piirretaan;
    console.log(`  z${meri.tasot[k].z}  ${String(a.kaikki).padStart(12)} ${String(a.vesi).padStart(8)} `
      + `${String(a.maa).padStart(8)} ${String(a.molemmat).padStart(8)} ${String(a.ulkona).padStart(8)}   | `
      + `${String(a.piirretaan).padStart(11)} (${pros(a.piirretaan, a.kaikki)}) ${String(a.kopioidaan).padStart(6)} | `
      + `${String(b.piirretaan).padStart(10)} (${pros(b.piirretaan, b.kaikki)}) ${String(b.kopioidaan).padStart(6)}`);
  }
  console.log(`  yht ${String(summa.kaikki).padStart(12)}${' '.repeat(38)}| `
    + `${String(summa.meri).padStart(11)} (${pros(summa.meri, summa.kaikki)}) ${String(summa.kaikki - summa.meri).padStart(6)} | `
    + `${String(summa.maa).padStart(10)} (${pros(summa.maa, summa.kaikki)}) ${String(summa.kaikki - summa.maa).padStart(6)}`);

  const piirto = (s2) => new Map(s2.tasot.map((t) => [t.z, t.piirra]));
  const pm = pallo.pallonDeltaSuunnitelma({
    luettelo, pyramidinPiirto: piirto(meri), min: pmin, max: pmax, meretMuuttuu: true, tarkistus: 0,
  });
  const pa = pallo.pallonDeltaSuunnitelma({
    luettelo, pyramidinPiirto: piirto(maa), min: pmin, max: pmax, meretMuuttuu: false, tarkistus: 0,
  });
  const pv = pallo.pallonDeltaSuunnitelma({
    luettelo, pyramidinPiirto: piirto(maa), min: pmin, max: pmax, meretMuuttuu: true, tarkistus: 0,
  });
  console.log('\nPALLO         laattoja    täyte   | meri: piirr. (osuus)  kopio | maa: piirr. (osuus)  kopio'
    + ' | maa, jos merisävy muuttuu');
  const ps = {
    kaikki: 0, meri: 0, maa: 0, maaV: 0,
  };
  const laske = (t) => t.piirra.reduce((x, v) => x + v, 0);
  for (let k = 0; k < pm.tasot.length; k += 1) {
    const kaikki = pm.tasot[k].n ** 2;
    const a = laske(pm.tasot[k]); const b = laske(pa.tasot[k]); const c = laske(pv.tasot[k]);
    ps.kaikki += kaikki; ps.meri += a; ps.maa += b; ps.maaV += c;
    console.log(`  Z${pm.tasot[k].Z}  ${String(kaikki).padStart(12)} ${String(pm.tasot[k].tayte).padStart(8)}   | `
      + `${String(a).padStart(11)} (${pros(a, kaikki)}) ${String(kaikki - a).padStart(6)} | `
      + `${String(b).padStart(10)} (${pros(b, kaikki)}) ${String(kaikki - b).padStart(6)} | `
      + `${String(c).padStart(8)} (${pros(c, kaikki)})`);
  }
  console.log(`  yht ${String(ps.kaikki).padStart(12)}${' '.repeat(12)}| `
    + `${String(ps.meri).padStart(11)} (${pros(ps.meri, ps.kaikki)}) ${String(ps.kaikki - ps.meri).padStart(6)} | `
    + `${String(ps.maa).padStart(10)} (${pros(ps.maa, ps.kaikki)}) ${String(ps.kaikki - ps.maa).padStart(6)} | `
    + `${String(ps.maaV).padStart(8)} (${pros(ps.maaV, ps.kaikki)})`);
}

/* --------------------------------------------------------------- ajo */

if (tila === 'suunnittele') suunnittele();
else if (tila === 'vertaa') vertaa();
else if (tila === 'sauma') await sauma();
else if (tila === 'arvio') await arvio();
else {
  console.error(KAYTTO);
  process.exit(1);
}
