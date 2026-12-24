/*
 * Kaupunkigallerian Commons-haut (tools/hae-kaupunkikuvat.mjs) haku-oven
 * tools/hae-robots.py kautta (PT 24.12.2026): väli, robots.txt, tauot ja
 * tunniste ovat oven asia. Kun ovi kieltäytyy tai palvelin torjuu,
 * loppuajo ei kysy Commonsista enää mitään, ja syy sanotaan ääneen:
 * "ei kysytty" ei saa näyttää samalta kuin "ei löytynyt".
 */
import { oviJson } from './hae-viitekuvat.mjs';

/** Syy, miksi Commonsista ei enää kysytä; null = kysytään. */
let kiinni = null;

function ovelta(osoite) {
  if (kiinni) return null;
  try {
    return oviJson(osoite);
  } catch (e) {
    kiinni = e.message;
    console.log(`Commons: ${kiinni}\nCommons: loput haut ohitetaan tässä ajossa`);
    return null;
  }
}

/** Commons-kategorian tiedostot. Kategoria arvataan artikkelin nimestä. */
export function commonsKategoria(nimi) {
  const osoite = 'https://commons.wikimedia.org/w/api.php?action=query'
    + `&list=categorymembers&cmtitle=Category:${encodeURIComponent(nimi)}`
    + '&cmtype=file&cmlimit=500&format=json';
  const data = ovelta(osoite);
  return (data?.query?.categorymembers ?? []).map((x) => x.title);
}

/** Tiedostojen tiedot: kuvaus, tekijä, lisenssi, koko, osoite. */
export function tiedostotiedot(tiedostot) {
  const ulos = [];
  // API ottaa 50 nimeä kerralla.
  for (let i = 0; i < tiedostot.length; i += 50) {
    const pala = tiedostot.slice(i, i + 50);
    const osoite = 'https://commons.wikimedia.org/w/api.php?action=query'
      + '&prop=imageinfo&iiprop=url|size|extmetadata|mime'
      + `&iiurlwidth=1200&titles=${encodeURIComponent(pala.join('|'))}&format=json`;
    const data = ovelta(osoite);
    for (const sivu of Object.values(data?.query?.pages ?? {})) {
      const tieto = sivu.imageinfo?.[0];
      if (!tieto) continue;
      const meta = tieto.extmetadata ?? {};
      const puhdista = (teksti) => (teksti ?? '')
        .replace(/<[^>]*>/g, ' ')
        .replace(/&[a-z]+;/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      ulos.push({
        tiedosto: sivu.title.replace(/^File:/, ''),
        leveys: tieto.width,
        korkeus: tieto.height,
        kuvaus: puhdista(meta.ImageDescription?.value).slice(0, 600),
        tekija: puhdista(meta.Artist?.value).slice(0, 120),
        lisenssi: puhdista(meta.LicenseShortName?.value),
        vuosi: puhdista(meta.DateTimeOriginal?.value).slice(0, 40),
      });
    }
  }
  return ulos;
}
