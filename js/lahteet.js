/*
 * Pelin tekijänoikeus ja kaikkien aineistojen lähdeluettelo.
 *
 * Omistajan päätös 4.8.2026: lähdemerkinnät pois kartan päältä ja
 * yhteen paikkaan — "matkalaukun alareuna, missä linkki 'Unohdettu
 * aarre', mikä avaa pop up ikkunan missä pelin copyright ja
 * tekijätiedot sekä lista kaikista lähteistä pelissä."
 *
 * TÄMÄ EI OLE KOKO TOTUUS VAAN SEN HAKEMISTO. Jokaisen yksittäisen
 * valokuvan, äänitteen ja väitteen oma lähde on siinä tiedostossa,
 * jossa sisältö on (kentät `lahde`, `aaniLahde`, `credit`, `source`
 * sekä pakettien otsikkokommentit). Tänne on koottu ne kokoelmat ja
 * aineistot, joista sisältö on peräisin — se, mitä lisenssit vaativat
 * näytettäväksi pelaajalle, ja se, mitä pelaaja voi haluta tarkistaa.
 *
 * Ylläpito: kun peliin tulee uusi aineisto, lisää rivi tänne JA
 * README.md:n "Lähteet ja aineistot" -lukuun. Kaksi paikkaa on
 * tarkoituksellista — luettelo kuuluu sekä peliin että repoon — mutta
 * ne on pidettävä samana.
 *
 * `lisenssi: null` tarkoittaa, ettei lisenssiä ole kirjattu repoon.
 * Se EI ole sama kuin "vapaa": rivi näkyy pelissä erikseen merkittynä
 * ("Lisenssi epäselvä"), jotta puute on näkyvä eikä unohdu. Merkintä on
 * uutta aineistoa varten: 27.8.2026 yhdenkään rivin lisenssi ei ole
 * kirjaamatta, ja niin sen kuuluu perustuslain pilarin 2 mukaan pysyä.
 * Uuden rivin lisenssi haetaan aina aineiston omalta julkaisijalta, ja
 * `huom`-kenttään kirjataan tarkistuspäivä ja lähde.
 */

/** Pelin oma tekijänoikeus. Sanamuodot ovat LICENSE-tiedostosta. */
import { LIPPU_TEKIJAT } from './packs/lippu-tekijat.js';
import { KAIKKI_VALOKUVAT, EI_VALOKUVAKYSYMYKSEEN } from './sisaltotaulut.js';
import { PYLVASKUVAT } from './packs/europe-puzzles.js';
import { EUROPE } from './packs/europe.js';
import { AFRICA } from './packs/africa.js';
import { MIDDLE_EAST } from './packs/middleeast.js';
import { ASIA } from './packs/asia.js';
import { NORTHAMERICA } from './packs/northamerica.js';
import { SOUTHAMERICA } from './packs/southamerica.js';
import { OCEANIA } from './packs/oceania.js';

/*
 * VALOKUVAKYSYMYSTEN KUVAT (omistaja 13.11.2026 klo 13.09: "Kuvalähteitä ei koskaan näkyviin
 * tehtävissä"; KK 13.17: nimeämistä vaativien kuvien rivit Tietoja-sivulle ennen junaa).
 * Kysymyksen kuva on kaupungin valokuva (nykykuva, muuten vanha vedos; sama valinta kuin
 * tools/vienti/kokoelmat.mjs kysymyskuvaKokoelmat ja js/ui.js primePhotoPool). CC BY- ja
 * CC BY-SA -kuvista rivi suoraan datasta, jotta uusi kuva tulee luetteloon itsestään.
 * Lähdekentän muoto: "Tekijä, Commons (CC BY-SA 4.0)"; muu muoto näytetään sellaisenaan.
 */
const LISENSSI_LOPUSSA = /\s*\(((?:CC BY(?:-SA)?) [\d.]+(?: [A-Za-z]{2})?)\)\s*$/;
export function kysymyskuvanRivi(id, kuva) {
  const lahde = String(kuva.lahde ?? '');
  const lisenssi = lahde.match(LISENSSI_LOPUSSA)?.[1];
  if (!lisenssi) return null;
  const tekija = lahde.replace(LISENSSI_LOPUSSA, '')
    .replace(/,\s*(?:Wikimedia )?Commons\b.*$/, '')
    .replace(/^Commonsin käyttäjä\s+/, '')
    .trim() || lahde;
  return { nimi: kuva.lyhyt ?? id, tekija, lisenssi, huom: `Wikimedia Commons: ${kuva.tiedosto}` };
}
function kysymyskuvienRivit() {
  const rivit = [];
  for (const [id, valokuva] of Object.entries(KAIKKI_VALOKUVAT)) {
    if (EI_VALOKUVAKYSYMYKSEEN.has(id)) continue;
    const kuva = valokuva?.uusi?.tiedosto ? valokuva.uusi : valokuva;
    if (!kuva?.tiedosto) continue;
    const rivi = kysymyskuvanRivi(id, kuva);
    if (rivi) rivit.push(rivi);
  }
  return rivit;
}

/*
 * PULMIEN JA AARTEIDEN KUVAT (KK 13.50, kortti lisenssit-ja-lataukset 4): valokuvapulman vaihtoehtokuvat
 * (js/packs/europe-puzzles.js PYLVASKUVAT; natiivi ei enää näytä niiden lähderiviä tehtävässä) ja aarteiden
 * kuvat, joilla on kuvaLahde-kenttä (mantereen pakan tokens.types; nimeäminen ei kuulu aarteen faktaan).
 */
export const AARREPAKAT = [EUROPE, AFRICA, MIDDLE_EAST, ASIA, NORTHAMERICA, SOUTHAMERICA, OCEANIA];
export function aarrekuvanRivi(aarre) {
  const k = aarre?.kuvaLahde;
  if (!k?.lisenssi) return null;
  return {
    nimi: `${aarre.name}: ${k.teos}`,
    tekija: k.tekija,
    lisenssi: k.lisenssi,
    huom: [k.muokattu ? `Muokattu (${k.muokattu}); jaetaan samalla lisenssillä.` : '', k.linkki].filter(Boolean).join(' '),
  };
}
function pulmienJaAarteidenRivit() {
  const rivit = [];
  for (const k of PYLVASKUVAT) {
    const rivi = kysymyskuvanRivi(k.tyyli, { tiedosto: k.tiedosto, lyhyt: `Pylväspulma: ${k.nimi}`, lahde: k.lahde });
    if (rivi) rivit.push(rivi);
  }
  const nahty = new Set();
  for (const pakka of AARREPAKAT) {
    for (const aarre of Object.values(pakka?.tokens?.types ?? {})) {
      const rivi = aarrekuvanRivi(aarre);
      if (rivi && !nahty.has(rivi.huom)) { nahty.add(rivi.huom); rivit.push(rivi); }
    }
  }
  return rivit;
}

/*
 * Lipun tekijä luettavaksi: Commonsin kenttä kantaa lataushistoriaa
 * ("Original uploader was X at en.wikipedia", johdannaisen lähdetiedostot).
 * Nimet säilyvät, kulissit pois.
 */
function lipunTekija(t) {
  return String(t)
    .replace(/[^\s:]+\.(svg|gif|png|jpe?g):\s*\*?/gi, '')
    .replace(/Original uploader was (.+?) at \S+/gi, '$1')
    .replace(/\s*derivative work:\s*/gi, ', muokannut ')
    .replace(/\s+aka\s+/i, ' / ')
    .replace(/^[\s,]+/, '')
    .trim();
}

export const PELI = {
  nimi: 'Matkakirja ja unohdettu aarre',
  englanniksi: 'The Travel Journal and the Forgotten Treasure (ehdotus, vahvistetaan käännösvaiheessa)',
  copyright: 'Copyright © 2026 Visuaaliviestinnän Instituutti Tampere Oy. '
    + 'Kaikki oikeudet pidätetään.',
  tekija: 'Suunnittelu, tarina, tekstit, kartat ja koodi: Sami Reivinen / '
    + 'Visuaaliviestinnän Instituutti Tampere Oy (VVI).',
  apu: 'Toteutuksessa avustanut Claude (Anthropic).',
  ehdot: 'Peliä saa pelata ja lähdekoodia lukea vapaasti. Julkaisuun, '
    + 'levitykseen, muunnelmiin tai omaan tuotteeseen tarvitaan tekijän '
    + 'kirjallinen lupa.',
  kolmannet: 'Pelin näyttämät valokuvat, äänet ja tiedot eivät ole tekijän '
    + 'omaisuutta. Ne ovat avoimilla lisensseillään, ja jokaisen lähde, '
    + 'tekijä ja lisenssi on merkitty alle sekä pelin sisältötiedostoihin. '
    + 'Kokoaminen peliin ei muuta niiden lisenssejä.',
  johdanto: 'Peli on saanut inspiraationsa Jules Vernen teoksista, mutta se '
    + 'ei jäljittele niitä eikä sillä ole yhteyttä niiden oikeudenhaltijoihin.',
  // Nimetön kävijälaskuri (omistaja 30.9.2026, js/kaynti.js + tools/pollo/kaynnit.js).
  yksityisyys: 'Peli laskee nimettömiä käyntikertoja; IP-osoitteita ei tallenneta.',
};

/*
 * Lähteet ryhmiteltyinä. Rivi on { nimi, tekija, lisenssi, huom }.
 *
 * Järjestys ryhmien sisällä on karkeasti tärkeysjärjestys: se, mistä
 * sisältöä on eniten, ensin.
 */
export const LAHTEET = [
  {
    otsikko: 'Kartta- ja korkeusaineistot',
    johdanto: 'Rannikot, rajat, joet, vuoret ja meren syvyys.',
    rivit: [
      {
        nimi: 'Natural Earth — rannikot, maarajat, joet, järvet ja meri '
          + '(1:10m, 1:50m ja 1:110m)',
        tekija: 'Natural Earth, naturalearthdata.com',
        lisenssi: 'Public domain',
      },
      {
        nimi: 'GSHHG — rantaviivat ja järvet pääkartan laatoissa, rantaviivat pallon vektoreissa (versio 2.3.7)',
        tekija: 'Wessel & Smith, A Global Self-consistent, Hierarchical, '
          + 'High-resolution Geography Database',
        lisenssi: 'LGPL 3+',
      },
      {
        nimi: 'GEOGLOWS v2 (TDX-Hydro) — jokiverkko natiivin elävään karttaan',
        tekija: 'GEOGLOWS ECMWF Streamflow Service (BYU, ECMWF); jokiviivat NGA TDX-Hydro',
        lisenssi: 'CC BY-SA 4.0',
        huom: 'Contains information from the GEOGLOWS ECMWF Streamflow Service (CC BY 4.0), derived from NGA TDX-Hydro (CC BY-SA 4.0). Johdetut jokiviivat julkaistaan samalla lisenssillä. Tarkistettu 26.9.2026 s3://geoglows-v2/licenses.md.',
      },
      {
        nimi: 'OpenHistoricalMap — vuoden 1873 rautatiet elävään karttaan',
        tekija: 'OpenHistoricalMap-yhteisö, openhistoricalmap.org',
        lisenssi: 'CC0 1.0',
        huom: 'Radat, joiden start_date ≤ 1873 (tools/tee-reitit1873.mjs). Lisenssi tarkistettu 26.9.2026 wiki.openstreetmap.org/wiki/OpenHistoricalMap/License.',
      },
      {
        nimi: 'ETOPO1 Global Relief Model, Ice Surface (1 kaariminuutti) — '
          + 'pääkartan varjostus ja meren syvyys sekä maaston korkeustiedot',
        tekija: 'Amante & Eakins 2009, NOAA NGDC / NCEI '
          + '(doi:10.7289/V5C8276M); haettu NOAA CoastWatch ERDDAPista',
        lisenssi: 'Public domain (Yhdysvaltain liittovaltion virasto)',
      },
      {
        nimi: 'ETOPO 2022 15 Arc-Second Global Relief Model, surface — '
          + 'topografia- ja vesistölinssin reliefi sekä astronautin kamera',
        tekija: 'NOAA National Centers for Environmental Information 2022 '
          + '(doi:10.25921/fd45-gt74)',
        lisenssi: 'Public domain (Yhdysvaltain liittovaltion virasto)',
      },
      {
        nimi: 'Copernicus DEM GLO-30 ja GLO-90 — natiivipelin maaston korkeusmalli '
          + 'ja kaupunkien korkeudet',
        tekija: 'Produced using Copernicus WorldDEM-30 and WorldDEM-90 © DLR e.V. 2010-2014 '
          + 'and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS '
          + 'by the European Union and ESA; all rights reserved',
        lisenssi: 'Copernicus DEM -lisenssi (vapaa käyttö lähdemaininnalla)',
      },
      {
        nimi: 'Earth at Night (Black Marble) 2016 — yökartan valot',
        tekija: 'NASA Earth Observatory / Visible Earth; NASA Goddard Space '
          + 'Flight Center, tutkija Miguel Román, kuvankäsittely Joshua Stevens (SSAI)',
        lisenssi: 'Public domain (NASA), lähteen maininta ehtona',
      },
      {
        nimi: 'IGN LiDAR HD — Pariisin maanpinta ja pintamalli natiivipelissä',
        tekija: '© IGN (Institut national de l’information géographique et forestière)',
        lisenssi: 'Licence Ouverte / Open Licence Etalab 2.0',
        huom: 'Kirjattu 14.10.2026 korkeustiedostojen krediiteistä (kartta/korkeus/v1/maa-pariisi.json, korkeus-pariisi.json).',
      },
      {
        nimi: 'Lantmäteriet Markhöjdmodell — Tukholman maanpinta natiivipelissä',
        tekija: '© Lantmäteriet',
        lisenssi: 'CC BY 4.0',
        huom: 'Kirjattu 14.10.2026 (kartta/korkeus/v1/maa-tukholma-v3.json).',
      },
      {
        nimi: 'Danmarks Højdemodel (Terræn ja Overflade) — Kööpenhaminan maanpinta ja pintamalli natiivipelissä',
        tekija: '© Klimadatastyrelsen',
        lisenssi: 'CC BY 4.0',
        huom: 'Kirjattu 14.10.2026 (maa-koopenhamina.json Mapterhornin kautta, korkeus-koopenhamina-v3.json Dataforsyningenin WCS:stä).',
      },
      {
        nimi: 'Environment Agency LIDAR Composite DTM ja First Return DSM 1 m — Lontoon maanpinta ja pintamalli natiivipelissä',
        tekija: '© Environment Agency copyright and/or database right 2022. All rights reserved.',
        lisenssi: 'Open Government Licence v3.0',
        huom: 'Kirjattu 14.10.2026 (maa-lontoo.json Mapterhornin kautta, korkeus-lontoo-v2.json EA:n WCS:stä).',
      },
      {
        nimi: 'ČÚZK DMR 4G ja DMP 1G — Prahan maanpinta ja pintamalli natiivipelissä',
        tekija: '© ČÚZK (Český úřad zeměměřický a katastrální)',
        lisenssi: 'CC BY 4.0',
        huom: 'Kirjattu 14.10.2026 (maa-praha.json Mapterhornin kautta, korkeus-praha-v2.json ČÚZK:n ImageServeristä). ČÚZK:n avoimet tiedot 1.7.2023 alkaen.',
      },
      {
        nimi: 'Mapterhorn — muiden kaupunkien maanpinta (DTM) natiivipelissä',
        tekija: 'mapterhorn.com; lähteinä kansalliset korkeusmallit, kaupunkikohtainen tekijä tiedostossa kartta/korkeus/v1/maa-<kaupunki>.json',
        lisenssi: 'Lähdekohtainen avoin lisenssi (esim. CC BY 4.0, OGL v3.0, CC0), kirjattu kunkin kaupungin tiedostoon',
      },
      {
        nimi: 'ESA WorldCover 2021 — kaupunkien vesialueet natiivipelissä',
        tekija: '© ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium',
        lisenssi: 'CC BY 4.0',
      },
    ],
  },
  {
    otsikko: 'Tietoaineistot',
    johdanto: 'Taikalasien eli linssien numerot ja rajat sekä maiden tunnusluvut.',
    rivit: [
      {
        nimi: 'Köppen–Geiger-ilmastoluokitus, nykyilmasto 1980–2016',
        tekija: 'Beck, Zimmermann, McVicar, Vergopolan, Berg & Wood 2018, '
          + 'Scientific Data 5:180214 (doi:10.1038/sdata.2018.214)',
        lisenssi: 'CC BY 4.0',
      },
      {
        nimi: 'Glottolog 5.2 — kielikuntien sukupuu ja kielten sijainnit',
        tekija: 'Hammarström, Forkel, Haspelmath & Bank 2025, Max Planck '
          + 'Institute for Evolutionary Anthropology',
        lisenssi: 'CC BY 4.0',
      },
      {
        nimi: 'World Development Indicators — bkt, elinikä, väkiluku, '
          + 'lukutaito ja kaupungistuminen',
        tekija: 'Maailmanpankki (World Bank Open Data)',
        lisenssi: 'CC BY 4.0',
      },
      {
        nimi: 'World Happiness Report 2026, Cantrilin tikapuu',
        tekija: 'Helliwell, Layard, Sachs, De Neve, Aknin & Wang (toim.), '
          + 'University of Oxford; koneluettavana koosteena Our World in Data',
        lisenssi: 'Vapaa käyttö; Our World in Datan oma käsittely CC BY 4.0',
      },
      {
        nimi: 'Liberaalin demokratian indeksi',
        tekija: 'V-Dem-instituutti, jaeltuna Our World in Datan kautta',
        lisenssi: 'CC BY-SA 4.0 (V-Dem); Our World in Datan oma käsittely CC BY 4.0',
        huom: 'Tarkistettu 27.8.2026: V-Dem sanoo itse aineistosivullaan '
          + '(v-dem.net/data/the-v-dem-dataset) lisenssiksi CC BY-SA 4.0. Our World '
          + 'in Datan metatiedoissa (api.ourworldindata.org, muuttuja 1209797) sama '
          + 'aineisto on merkitty CC BY 4.0:ksi. Ristiriita on lähteissä; tässä '
          + 'noudatetaan julkaisijan omaa eli tiukempaa merkintää.',
      },
      {
        nimi: 'International Migrant Stock 2024 — muuttajakannat maittain',
        tekija: 'United Nations, Department of Economic and Social Affairs, '
          + 'Population Division (POP/DB/MIG/Stock/Rev.2024), © 2024 United Nations',
        lisenssi: 'CC BY 3.0 IGO',
      },
      {
        nimi: 'ICOADS 2° enhanced — laivahavaintojen tuulet 1971–2000',
        tekija: 'Freeman ym. 2017, International Journal of Climatology '
          + '37:2211–2232; tuote NOAA PSL',
        lisenssi: 'Vapaasti käytettävä (NOAA); ei tarkoitettu oikeudelliseen käyttöön',
      },
      {
        nimi: 'OSCAR Sea Surface Velocity — pintavirtaukset',
        tekija: 'Bonjean & Lagerloef 2002, Journal of Physical Oceanography '
          + '32:2938–2954; Earth & Space Research, NASAn rahoituksella',
        lisenssi: 'Vapaasti jaeltava tutkimusaineisto',
      },
      {
        nimi: 'Global Atmospheric Circulations — tuulivyöhykkeiden nimet ja '
          + 'kolmen kierron malli',
        tekija: 'NOAA / National Weather Service, JetStream',
        lisenssi: 'Public domain (Yhdysvaltain liittovaltion virasto)',
      },
      {
        nimi: 'Yale Bright Star Catalogue, 5. uudistettu laitos — 1656 tähteä',
        tekija: 'Hoffleit & Warren 1991, NASA Astronomical Data Center; '
          + 'jakelu CDS / VizieR (V/50, doi:10.26093/cds/vizier)',
        lisenssi: 'Public domain (NASAn Astronomical Data Center); maininta '
          + 'VizieRistä ja tekijöistä ehtona',
        huom: 'Tarkistettu 27.8.2026: VizieR ei kirjaa luettelolle V/50 omaa '
          + 'lisenssiä eikä sen ReadMe sisällä tekijänoikeusmerkintää, joten CDS:n '
          + 'käyttösäännöt (cds.unistra.fr/vizier-org/licences_vizier.html) ohjaavat '
          + 'aineiston julkaisijaan. Julkaisija on NASAn Astronomical Data Center '
          + '(NSSDC), jonka aineisto ei ole Yhdysvalloissa tekijänoikeuden alaista '
          + 'ja jonka ainoa ehto on lähteen mainitseminen. Maininta VizieRistä ja '
          + 'luettelon tekijöistä on tehty tässä.',
      },
      {
        nimi: 'ConstellationLines — 88 tähdistön tikkukuviot',
        tekija: 'Marc van der Sluys 2005–2023 (doi:10.5281/zenodo.10397192)',
        lisenssi: 'CC BY 4.0',
        huom: 'Aineistotiedoston otsikkorivi sanoo CC BY-SA 4.0. Ristiriita on '
          + 'lähteessä; tässä noudatetaan repon virallista lisenssiä.',
      },
      {
        nimi: 'IAU Catalog of Star Names — tähtien viralliset erisnimet',
        tekija: 'International Astronomical Union, Working Group on Star Names 2022',
        lisenssi: 'CC BY',
      },
      {
        nimi: 'Wikidata — koordinaatit, ISO-koodit, maannimet ja puhujamäärät',
        tekija: 'Wikidata-yhteisö',
        lisenssi: 'CC0 1.0',
      },
      {
        nimi: 'Ihmisen leviämisen ajoitukset',
        tekija: 'Julkaistut tutkimusartikkelit: Hublin ym. 2017 ja 2020, Richter '
          + 'ym. 2017, Vidal ym. 2022, Hershkovitz ym. 2018, Groucutt ym. 2018, '
          + 'Clarkson ym. 2017, Fu ym. 2014, Bennett ym. 2021, Dillehay ym. 2008, '
          + 'Wilmshurst ym. 2011, Iasi ym. 2024',
        lisenssi: 'Lainauksia julkaistuista tutkimuksista; viite jokaisella rivillä',
      },
      {
        nimi: 'Silkkitien kauppakaupungit, reitit ja valtakuntien rajat',
        tekija: 'UNESCO Silk Roads Programme; International Dunhuang Programme '
          + '(British Library); Silk Road Seattle (University of Washington); '
          + 'Encyclopaedia Britannica; Wikipedia',
        lisenssi: 'Koordinaatit ja vuosiluvut ovat tosiasioita; selitetekstit '
          + 'kirjoitettu itse. Rajaviivat ovat tulkintoja, eivät mittauksia.',
      },
      {
        nimi: 'AERONET Version 3, Level 2.0 — kaupunkien ilman utu (aerosoli) natiivipelissä',
        tekija: 'NASA Goddard Space Flight Center, AERONET-verkosto; asemien vastuututkijat kirjattu kaupungin ilmakeha.json-tiedostoon',
        lisenssi: 'Vapaa käyttö lähteen ja aseman vastuututkijan maininnalla (AERONET data use policy)',
        huom: 'Kirjattu 14.10.2026 vientipakettien LAHTEET.md-tiedostoista (ilmakeha/aerosoli-v1).',
      },
      {
        nimi: 'METAR-havainnot, IEM ASOS -arkisto — kaupunkien pilvi-ilmasto natiivipelissä',
        tekija: 'Iowa Environmental Mesonet, Iowa State University',
        lisenssi: 'Vapaasti käytettävissä lähteen maininnalla; tilastot laskettu havainnoista',
      },
      {
        nimi: 'SYNOP-havainnot, NOAA Integrated Surface Database (ISD) — kaupunkien pilvi-ilmasto natiivipelissä (pilvet-v4)',
        tekija: 'NOAA National Centers for Environmental Information; AWS Open Data -kopio noaa-global-hourly-pds',
        lisenssi: 'NOAA:n avoin data (vapaa käyttö lähteen maininnalla); tilastot laskettu havainnoista',
      },
      {
        nimi: 'Copernicus Sentinel-2 L2A (Earth Search, AWS Open Data) — kaupunkien veden väri natiivipelissä',
        tekija: 'Contains modified Copernicus Sentinel data 2019–2025 (ESA); Element 84 Earth Search -STAC',
        lisenssi: 'Copernicus-avoin data (vapaa käyttö lähdemaininnalla)',
      },
    ],
  },
  {
    otsikko: 'Valokuvat ja kuvitus',
    johdanto: 'Kuvakortit, kaupunkigalleriat, kulttuurinostot ja maastotekstien kuvat.',
    rivit: [
      {
        nimi: 'Ajattelijat-linssin kaikukuvat — Marcuksen pylvään sadeihme (Marcus Aurelius, sadeihmeen kaiku)',
        tekija: 'Nico Kokkonen, Wikimedia Commons (Column_of_Marcus_Aurelius_-_detail2.jpg)',
        lisenssi: 'CC BY 3.0',
        huom: 'Rajattu ja tasokäyrällä valoksi muokattu (Linnanrakentaja 2.10.2026, LAHTEET.md); v14:ssä '
          + 'kaiku ajattelijat/marcus/v4/kaiut-paikka/kaiku-sade.png.',
      },
      {
        nimi: 'Ajattelijat-linssin kaikukuvat — Carstens 1788 (Sokrates pelastaa Alkibiadeen), '
          + 'Marcus Aureliuksen uhrireliefi 176–180 (valokuva Angeli 1908) ja Delacroix 1844',
        tekija: 'Wikimedia Commons; Delacroix: Musée des Beaux-Arts de Lyon',
        lisenssi: 'Public domain',
      },
      {
        nimi: 'Ajattelijoiden kipsibystit — Sokrates (KAS635) ja Marcus Aurelius (KAS979), 3D-skannaukset',
        tekija: 'SMK – Statens Museum for Kunst; skannaus Scan the World / SMK',
        lisenssi: 'Public Domain Mark 1.0',
      },
      {
        nimi: 'Ajattelijat-linssin kreikkalaiset kirjasimet: Gentium Plus, GFS Didot ja GFS Solomos (Sokrateen taustavirta); '
          + 'punnan merkin varakirjasin "Matkakirja Punta" on Gentium Plussan osajoukko (vain £)',
        tekija: 'SIL International (Gentium Plus); Greek Font Society (GFS Didot, GFS Solomos)',
        lisenssi: 'SIL Open Font License 1.1',
      },
      {
        nimi: 'Kipsin pintakuvio grey_plaster_02 (ajattelijoiden bystit)',
        tekija: 'Rob Tuytel, Poly Haven',
        lisenssi: 'CC0',
      },
      {
        nimi: 'Wikimedia Commons — pelin valokuvien pääasiallinen lähde',
        tekija: 'Kuvaajat kuvakohtaisesti: tekijä, lähde ja lisenssi näkyvät, kun '
          + 'kuvan avaa isoksi. Jos Commons ei tunne tekijää (vanhat public domain '
          + '-kuvat), rivillä lukee "tekijä tuntematon".',
        lisenssi: 'Public domain, CC0, CC BY ja CC BY-SA. ND- ja NC-ehtoiset '
          + 'kuvat on rajattu pois.',
      },
      {
        nimi: 'Library of Congress — vanhat vedokset ja lasilevyt',
        tekija: 'mm. Matson Photo Service -kokoelma, Sergei Prokudin-Gorskin '
          + 'kokoelma ja Photochrom-kokoelma 1890–1910',
        lisenssi: 'Public domain',
      },
      {
        nimi: 'Rijksmuseum — vanhat piirrokset ja vedokset',
        tekija: 'Rijksmuseum, Amsterdam',
        lisenssi: 'Public domain',
      },
      {
        nimi: 'Internet Archive Book Images — kirjojen kuvitukset',
        tekija: 'Internet Archive',
        lisenssi: 'Public domain',
      },
      {
        nimi: 'Lippukuvat',
        // Nimeämistä vaativat liput tulevat suoraan datasta (js/packs/lippu-tekijat.js),
        // jotta luettelo ei vanhene uuden lipun tullessa.
        tekija: 'Wikimedia Commons; valtaosa valtiontunnuksia. Nimeämistä vaativat: '
          + `${LIPPU_TEKIJAT.map((l) => lipunTekija(l.tekija)).join('; ')}.`,
        lisenssi: `Public domain sekä ${[...new Set(LIPPU_TEKIJAT.map((l) => l.lisenssi))].sort().join(', ')}`,
      },
      {
        nimi: 'NASA — astronauttien Maa-kuvat ja satelliittikuvat',
        tekija: 'NASA (images.nasa.gov, Earth Observatory)',
        lisenssi: 'Public domain (Yhdysvaltain liittovaltion virasto)',
      },
      {
        nimi: 'Kaupunkien keskustakartat sekä elävän kaupungin pisteet (äänet: kirkot, suihkulähteet, laiturit, kahvilat, aukiot; katu- ja ikkunavalot)',
        tekija: '© OpenStreetMap-tekijät (© OpenStreetMap contributors)',
        lisenssi: 'ODbL (Open Database License)',
      },
      {
        nimi: 'Kaupunkien vesipinnat, reitit, kohteet ja rakennukset (veden pinta, kadut, raiteet, satamat, lautat, suihkulähteet, talojen pohjat)',
        tekija: '© OpenStreetMap-tekijät (© OpenStreetMap contributors); aluepaketit Geofabrik GmbH (download.geofabrik.de), merialueet osmdata.openstreetmap.de',
        lisenssi: 'ODbL (Open Database License); johdetut tiedostot ja tekotapa: docs/odbl/README.md pelin julkisessa reposessa',
      },
      {
        nimi: 'Paikallisaarteiden valokuvat — kymmenen pääkaupunkimaata (Albania, Andorra, Valko-Venäjä, Liechtenstein, Monaco, Moldova, Pohjois-Makedonia, Montenegro, San Marino, Serbia)',
        tekija: 'Wikimedia Commons ja Metropolitan Museum of Art (Open Access): Antidiskriminator (byrek, PD), Metropolitan Museum of Art (Vrapin aarre, CC0), Kronologiko (trinxat, CC BY-SA 4.0), Zinneke (Casa de la Vall, CC BY-SA 3.0), Tess Mattew (draniki, CC BY-SA 4.0), Jauhienij (Slutskin vyö, PD), Schofför (Ribel, CC BY-SA 3.0), JoachimKohler-HB (Gutenbergin linna, CC BY-SA 4.0), Lemone (barbagiuai, CC BY-SA 4.0), Tangopaso (Sainte-Dévoten reliikki, PD), Endangered Snowdrop (mărțișor, CC BY-SA 4.0), Petru I Mușatin grosi (PD, kolikot), Наташа Величковска (tavče gravče, CC BY-SA 4.0), Dumbarton Oaks (Mikael VIII:n hyperpyron, PD) ja Enrico Dandolon grosso (PD), VitisArchivum (vranac, CC BY-SA 4.0), BuhaM (Doclea, CC BY-SA 4.0), Mooonswimmer (Torta Tre Monti, CC BY 4.0), San Marinon Statuta 1600 (PD), Verica 1966 (ajvar, CC BY-SA 4.0), Miroslavin evankeliumi (PD)',
        lisenssi: 'Public domain, CC0, CC BY 4.0, CC BY-SA 3.0/4.0 (tekijä nimetään; BY-SA: sama lisenssi jatkossa)',
      },
      {
        nimi: 'Havainnekuvat — tekoälyllä tuotettu kuvitus',
        tekija: 'Pelin oma tuotanto (Gemini-kuvamallit, jokainen kuva katsottu ennen '
          + 'käyttöä): nähtävyyksien loistoaikakuvat, kohdekarttojen pienoispiirrokset, '
          + 'aarrekuvat, kohtaamisten kasvokuvat, eläinten ja historian hetkien kuvat '
          + 'sekä Viisaan Pöllön muotokuva. Sheban kuningattaren suitsukerasian, '
          + 'Montezuman turkoosinaamion, Kongon kuninkaan kruunun, Mantan smaragdin ja '
          + 'Raiatean kuninkaiden höyhenvyön aarrekuvat on tuotettu ChatGPT/Codexin '
          + 'kuvageneroinnilla (19.10.2026) ja katsottu täysikokoisina ennen käyttöä. '
          + 'Kuvan tiedoissa tai kuvatekstissä lukee "havainnekuva".',
        lisenssi: 'Copyright © 2026 Visuaaliviestinnän Instituutti Tampere Oy',
      },
      {
        nimi: 'Kartan grafiikka, laattojen kuvakkeet, pulmien piirrokset, '
          + 'lehtien minitehtävien aikakausjulisteet ja sovelluskuvakkeet',
        tekija: 'Pelin omaa aineistoa (Sami Reivinen / VVI)',
        lisenssi: 'Copyright © 2026 Visuaaliviestinnän Instituutti Tampere Oy',
      },
      {
        nimi: 'Olavinlinna — fotogrammetriamalli (Poikkileikkaus-linssin ulkokuori)',
        tekija: 'Senaatti-kiinteistöt – Senate Properties (mittaus Tietoa Finland 2021), Sketchfab',
        lisenssi: 'CC BY 4.0',
        huom: 'Muokattu: vesi poistettu, restauroinnin työmaaromu siivottu, laatutasot harvennettu ja halkeamat '
          + 'umpeutettu, iltahämärä ja lämpimät ikkunat leivottu tekstuuriin (Linnanrakentaja 29.9.2026).',
      },
      {
        nimi: 'Poly Haven — dioraaman pintatekstuurit (kivi, puu, kangas, metalli) leivottuina valoatlaksiin',
        tekija: 'Poly Haven -yhteisö (polyhaven.com)',
        lisenssi: 'CC0 1.0',
      },
    ],
  },
  {
    otsikko: 'Valokuvakysymysten kuvat',
    johdanto: 'Tietovisan kuvakysymysten valokuvat, jotka vaativat tekijän nimeämisen '
      + '(CC BY ja CC BY-SA). Public domain- ja CC0-kuvia ei luetella.',
    rivit: kysymyskuvienRivit(),
  },
  {
    otsikko: 'Pulmien ja aarteiden kuvat',
    johdanto: 'Valokuvapulmien vaihtoehtokuvat ja aarteiden kuvat, jotka vaativat tekijän nimeämisen '
      + '(CC BY ja CC BY-SA).',
    rivit: pulmienJaAarteidenRivit(),
  },
  {
    otsikko: 'Äänet',
    johdanto: 'Kaupunkien äänimaisemat, kielinäytteet, radio ja tehosteet.',
    rivit: [
      {
        nimi: 'Olavinlinnan lyhty — kaiut (tilan impulssivasteet)',
        tekija: 'Kaiut: Aalto Acoustics Lab, OK5 (de las Heras, Meyer-Kahlen, Lokki, Arend), doi 10.5281/zenodo.18622201',
        lisenssi: 'CC BY 4.0',
        huom: 'Tarkistettu 12.10.2026 Zenodosta: OK5: Spatial Room Impulse Responses from 25 Spaces in our Work Environment, CC BY 4.0.',
      },
      {
        nimi: 'Ajattelijat-linssi: Also sprach Zarathustra (feat. Richard Strauss) — Sokrates',
        tekija: 'Sascha Ende, filmmusic.io',
        lisenssi: 'CC BY 4.0',
      },
      {
        nimi: 'Ajattelijat-linssi: oma musiikki Sokrateelle ja Marcus Aureliukselle (sävelletty pelille, v14)',
        tekija: 'Matkakirja (Linssiseppä); soitinnäytteet Versilian Studios VS Chamber Orchestra 2 Community Edition; '
          + 'salin kaiku Liverpool Philharmonic Hall -impulssivaste (johnnyguitar01, Freesound 423866)',
        lisenssi: 'Oma teos; näytteet ja impulssivaste CC0',
        huom: 'Partituuri ja lähteet: proto-3d/_lahteet/sokrates/musiikki-oma/LAHTEET.md ja marcus-aurelius/musiikki-oma/LAHTEET.md.',
      },
      {
        nimi: 'Ajattelijat-linssi: prologin kytkimen napsahdus (Impact Sounds, kaksi iskua kerroksina, oma kaiku)',
        tekija: 'Kenney (kenney.nl)',
        lisenssi: 'CC0',
      },
      {
        nimi: 'Ajattelijat-linssi: Beethoven, Sinfonia nro 3 "Eroica", II Marcia funebre — Marcus Aurelius',
        tekija: 'Czech National Symphony Orchestra / Musopen 2012, Wikimedia Commons',
        lisenssi: 'CC0',
      },
      {
        nimi: 'radio aporee ::: maps — kenttä-äänitykset kaupungeista '
          + '(äänimaisemat ja "Kuuntele kieltä")',
        tekija: 'Äänittäjät kohteittain; jakelu archive.orgin kautta. Nimi ja '
          + 'lisenssi näkyvät äänen selitteessä pelissä.',
        lisenssi: 'Public domain, CC BY ja CC BY-SA kohteittain',
      },
      {
        nimi: 'Freesound — äänimaisemat ja tehosteet (mm. nopan heitto, '
          + 'kirjoituskone, potkurikone, sivun kääntö)',
        tekija: 'Äänittäjät kohteittain, mm. LoafDV, brktkrgll, Hoscalegeek, AardsReal',
        lisenssi: 'CC0 ja CC BY kohteittain',
      },
      /*
       * Kaksi hakuajoa, jotka valitsevat äänensä koneellisesti ja
       * kirjaavat tekijän manifestiin äänen viereen ämpäriin: pulun
       * ääniefektit (tools/hae-freesound.mjs --pulu) ja Ihmisen matka
       * -linssin äänimaisemat (--maisemat). KOKOELMA ja LISENSSIRAJAUS
       * ovat pysyviä; yksittäiset CC BY -nimet ovat manifestissa ja ajon
       * lokissa. Fable 25.9.2026: attribuutio kulkee aina aineiston
       * mukana (Raamattu, lisenssit), joten peliin tulevan listan CC BY
       * -nimet kirjataan tänne samassa muutoksessa kuin äänet — ei vasta
       * omistajan kuuntelun jälkeen. Vaihdettu ääni vaihtaa rivin nimen.
       */
      {
        nimi: 'Freesound — Livian ääniefektit',
        tekija: 'Äänittäjät kohteittain; tekijä, lisenssi ja Freesoundin id '
          + 'kulkevat äänen mukana manifestissa (aanet/tehosteet/pulu/)',
        lisenssi: 'CC0 ja CC BY kohteittain (haku rajaa vain näihin kahteen)',
        huom: 'Haku tools/hae-freesound.mjs, ajo .github/workflows/aanihaku.yml',
      },
      {
        nimi: 'Freesound — Ihmisen matka II -linssin äänimaisemat (15: '
          + 'savanni, jokilaakso, meren ranta, vuoristotuuli, ruohikko '
          + 'ja järvi, sademetsä, rannikkomeri, luola, arktinen tuuli, '
          + 'tundratuuli, metsäsade, kylmä tuuli, avomeri, rantalinnut, '
          + 'hiljainen tuuli)',
        tekija: 'CC BY 4.0: "Hluhluwe13_unknown_bird.WAV" — reinsamba '
          + '(freesound.org/s/58233); "Small Creek & Birds" — KasperAugustTopp '
          + '(freesound.org/s/328140); "Calm Waves" — nsmusic '
          + '(freesound.org/s/397358); "Doi bo ambi 02 wind up mountain.wav" — '
          + 'fundamental_harmonics (freesound.org/s/437514); "Sailing Ambience - '
          + 'Focus On Cutting Through the Waves" — iainmccurdy '
          + '(freesound.org/s/645968); "waves and oystercatcher 01 xy90 '
          + '160717_0917.wav" — klankbeeld (freesound.org/s/355344). '
          + 'CC0: monotraum, gladkiy, emainta, Sclolex, cobratronik, '
          + 'dhallcomposer, felix.blume, DBlover, BenHarmSound.',
        lisenssi: 'CC BY 4.0 (6 äänitystä) ja CC0 (9)',
        huom: 'Muokattu: lyhennetty, voimakkuus tasattu −30 LUFS:iin ja pakattu '
          + 'mp3:ksi (luola +11,8 dB). Lisenssit Freesoundista 25.9.2026 '
          + '(aanihaku-ajo, #3231); tekijä, id ja sivu myös manifestissa '
          + 'aanet/tehosteet/ihmisen-matka/manifesti.json.',
      },
      {
        nimi: 'Lyhytaaltoäänitteet — maailmanradion viritysäänet',
        tekija: 'archive.orgin arkistot, mm. samnewton94',
        lisenssi: 'Public Domain Mark 1.0 ja CC0',
      },
      {
        nimi: '"Pocket camera start and shut down" — kartan zoomausääni',
        tekija: 'stephan, pdsounds.org Wikimedia Commonsin kautta',
        lisenssi: 'Public domain',
      },
      {
        nimi: 'Musiikkinäytteet kulttuurinostoissa',
        tekija: 'Wikimedia Commons sekä archive.org (vain kohteet, joilla on '
          + 'merkitty lisenssiosoite)',
        lisenssi: 'Kohteittain; ilman lisenssimerkintää olevat on jätetty pois',
      },
      {
        nimi: 'Suorat radiolähetykset — maailmanradio',
        tekija: 'Asemaluettelo koottu Radio Browserista (radio-browser.info); '
          + 'lähetysvirrat ovat asemien omia',
        lisenssi: 'Asemaluettelo vapaasti käytettävä (Radio Browser); '
          + 'lähetykset asemien omilla ehdoilla',
        huom: 'Tarkistettu 27.8.2026: Radio Browserin oma ehto '
          + '(docs.radio-browser.info) on "this webservice can be used freely"; '
          + 'erillistä lisenssitekstiä ei ole. Lähetyksillä ei ole yhteistä '
          + 'lisenssiä eikä peli välitä niitä edelleen: selain avaa aseman oman '
          + 'julkisen virran suoraan, kuten aseman oma nettisoitin, eikä sitä '
          + 'tallenneta.',
      },
      {
        nimi: 'Peliäänet ja avaustekstin lukuääni (efekti-*.mp3, intro-puhe.mp3)',
        tekija: 'Tuotettu ElevenLabsilla',
        lisenssi: 'Copyright © 2026 Visuaaliviestinnän Instituutti Tampere Oy',
        huom: 'Tarkistettu 27.8.2026: ElevenLabsin käyttöehdot (ETA-versio, '
          + 'päivitetty 31.3.2026, elevenlabs.io/terms-of-use-eu) kohta 4(c): '
          + '"you retain all rights in and to your Output" — tuotettu ääni jää '
          + 'siis tekijälle. Kaupallinen käyttö edellyttää maksullista tilausta '
          + '(kohta 1(c)).',
      },
      {
        nimi: 'Syntetisoidut tehosteet ja ambienssi (Web Audio)',
        tekija: 'Pelin omaa aineistoa (js/sound.js)',
        lisenssi: 'Copyright © 2026 Visuaaliviestinnän Instituutti Tampere Oy',
      },
      {
        nimi: 'Tuna 1.1.3 — Web Audio -efektiketjut (megafoni, radio, puhelin, '
          + 'luola, ulkoilma; js/tehosteketju.js)',
        tekija: 'DinahMoe AB & Oskar Eriksson, github.com/Theodeus/tuna',
        lisenssi: 'MIT — lisenssiteksti kirjaston rinnalla (vendor/tuna-1.1.3.LICENSE.txt)',
      },
    ],
  },
  {
    otsikko: 'Ohjelmakirjastot',
    johdanto: 'Valmiit kirjastot, jotka peli lataa ämpärin vendor/-polusta '
      + 'tarvittaessa (Raamattu 5.9.2026: VALMIIT KIRJASTOT). Lisenssiteksti '
      + 'kulkee kirjaston rinnalla samassa kansiossa.',
    rivit: [
      {
        nimi: 'StPageFlip 2.0.7 (page-flip) — lehden sivunkääntö',
        tekija: 'Nodlik (Oleg Litovski), github.com/Nodlik/StPageFlip',
        lisenssi: 'MIT',
        huom: 'Tarkistettu 5.9.2026 paketin LICENSE-tiedostosta (npm page-flip 2.0.7). '
          + 'Ämpärissä vendor/page-flip-2.0.7.browser.js ja .LICENSE.txt.',
      },
      {
        nimi: 'Globe.gl 2.46.2 (three.js mukana) — karttapallo ja pallolauta',
        tekija: 'Vasco Asturiano (vasturiano), github.com/vasturiano/globe.gl',
        lisenssi: 'MIT',
        huom: 'Tarkistettu 5.9.2026 (npm globe.gl 2.46.2, LICENSE). Ämpärissä '
          + 'vendor/globe.gl-2.46.2.min.js.',
      },
      {
        nimi: 'three.js r185 ja GLTFLoader — Ajattelijat-linssin 3D-näkymä',
        tekija: 'three.js authors, github.com/mrdoob/three.js',
        lisenssi: 'MIT',
        huom: 'npm three 0.185.0, koottu tools/vie-three-vendor.mjs:llä. Ämpärissä '
          + 'vendor/three-gltf-r185.min.js ja vendor/three-LICENSE.txt.',
      },
      {
        nimi: 'MinimalChess (MinimalChessEngine) — shakin säännöt ja vastustajan tekoäly (natiivi)',
        tekija: 'Thomas Jahn (lithander), github.com/lithander/MinimalChessEngine',
        lisenssi: 'MIT',
        huom: 'Tarkistettu 12.10.2026 repositorion LICENSE-tiedostosta (commit 0f31837). Natiivin '
          + 'Peli/Pelit/MinimalChess/ ja LICENSE.txt kirjaston rinnalla; muutokset README.md:ssä.',
      },
    ],
  },
  {
    otsikko: 'Tekstit',
    johdanto: 'Tietovisat, tiivistelmät, artikkelit ja aikalaislainaukset.',
    rivit: [
      {
        nimi: 'Wikipedia (suomi ja englanti) — "Lue lisää" -tiivistelmät ja '
          + 'artikkelit sekä kysymysten ja väittämien tarkistuslähteet',
        tekija: 'Wikipedian kirjoittajat',
        lisenssi: 'CC BY-SA — maininta ja linkki artikkeliin näkyvät pelissä',
      },
      {
        nimi: 'Project Gutenberg — aikalaislainaukset matkakertomuksista ja '
          + 'tutkimusmatkakirjallisuudesta',
        tekija: 'Alkuperäisteosten kirjoittajat; digitointi Project Gutenberg',
        lisenssi: 'Public domain (teokset)',
      },
      {
        nimi: 'Internet Archive ja Wikisource — lainaukset, joita Gutenbergissa '
          + 'ei ole',
        tekija: 'Alkuperäisteosten kirjoittajat',
        lisenssi: 'Public domain (teokset)',
      },
      {
        nimi: 'Pelin omat tekstit: tarina, päiväkirjamerkinnät, kysymykset, '
          + 'väittämät, tapahtumakortit, pulmat ja tiivistelmät',
        tekija: 'Sami Reivinen / VVI',
        lisenssi: 'Copyright © 2026 Visuaaliviestinnän Instituutti Tampere Oy',
      },
    ],
  },
  /*
   * VALMIIT KIRJASTOT (Raamattu, VALMIIT KIRJASTOT: STPAGEFLIP ENSIN,
   * sääntö 3: lisenssiteksti ämpäriin kirjaston rinnalle ja maininta
   * lähdesivulle — pilari 5). Kirjastot ladataan pelin ämpärin
   * vendor/-polusta, ja MIT-lisenssin teksti on siellä tiedostossa
   * <kirjasto>.LICENSE.txt. Yksi rivi per kirjasto, jotta rinnakkaiset
   * lisäykset yhdistyvät riveittäin.
   */
  {
    otsikko: 'Avoimen lähdekoodin kirjastot',
    johdanto: 'Pelin ämpärin vendor/-polusta ladattavat kirjastot ja niiden lisenssit.',
    rivit: [
      {
        nimi: 'Vivus 0.4.6 — musteviiva piirtyy (SVG-polkujen piirtoanimaatio)',
        tekija: 'maxwellito',
        lisenssi: 'MIT',
        huom: 'Tarkistettu 5.9.2026 (vendor/vivus-0.4.6.min.LICENSE.txt).',
      },
      {
        nimi: 'Rough.js 4.6.6 — käsin piirretyn näköiset kehykset ja viivat',
        tekija: 'Preet Shihn',
        lisenssi: 'MIT',
        huom: 'Tarkistettu 5.9.2026 (vendor/rough-4.6.6.LICENSE.txt).',
      },
      {
        nimi: 'rough-notation 0.5.1 — kynän alleviivaus ja ympyröinti tekstiin',
        tekija: 'Preet Shihn',
        lisenssi: 'MIT',
        huom: 'Tarkistettu 5.9.2026 (vendor/rough-notation-0.5.1.iife.LICENSE.txt).',
      },
      {
        nimi: 'd3-geo 3.1.1 ja d3-geo-projection 4.0.0 — karttaprojektiot: '
          + 'maailmanaineisto pelin laudalle, isokaaret ja etäisyydet (js/geo.js)',
        tekija: 'Mike Bostock',
        lisenssi: 'ISC',
      },
      {
        nimi: 'topojson-client 3.1.0 — TopoJSON-aineiston purku kartalle',
        tekija: 'Mike Bostock',
        lisenssi: 'ISC',
      },
    ],
  },
];

/** Rivien yhteismäärä — otsikkoon, jottei sitä tarvitse laskea käsin. */
export const LAHTEITA = LAHTEET.reduce((n, ryhma) => n + ryhma.rivit.length, 0);
