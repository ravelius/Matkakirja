/**
 * Commonsin alkuperäisestä kuvasta peilin kokoinen kopio (PT 24.12.2026).
 *
 * Commonsin valmiit pienennökset ovat palvelimella, jonka robots.txt ei
 * aukea, joten haku-ovi ei hae niitä. Peilaus hakee siksi alkuperäisen
 * ja pienentää sen itse. Asetukset on mitattu peilin entisistä kuvista
 * (Commonsin pienennöksiä) 24.12.2026:
 *
 * - kuvat 1280 px leveitä, JPEG-laatu 87, 4:2:0. Terävöitys 0,7 antaa
 *   saman tarkkuuden ja koon: koekuva 240 927 tavua, entinen 244 547
 * - liput 330 px leveitä PNG-kuvia. SVG:n piirtää sama librsvg kuin
 *   Commonsissa: kolmen lipun suurin ero 0–5/255
 * - TIFF:stä tulee JPEG vanhalla nimellään (.tif), kuten ennenkin
 *
 * sharp puuttuu tavalliselta koneelta: tools/mac-ajovalmis.sh --sharp.
 */
import sharp from 'sharp';


const JPEG = { quality: 87, chromaSubsampling: '4:2:0' };
// Commons terävöittää vasta, kun kuva kutistuu selvästi.
const TERAVOITYSRAJA = 0.85;

/** Alkuperäisen tavut → peiliin vietävät tavut. Kuva, joka ei ole leveyttä leveämpi, kulkee sellaisenaan. */
export async function pienenna(alku, leveys) {
  // Raja vain tavalliselle kuvalle: Commonsissa on satojen megapikselien karttoja.
  const asetukset = { limitInputPixels: 1e9 };
  const tieto = await sharp(alku, asetukset).metadata();
  const { format, pages = 1 } = tieto;
  if (format === 'svg') {
    const density = Math.min(100000, Math.max(1, (tieto.density ?? 72) * leveys / tieto.width));
    return sharp(alku, { ...asetukset, density }).resize({ width: leveys }).png({ compressionLevel: 9 }).toBuffer();
  }
  if (!['jpeg', 'png', 'gif', 'webp', 'tiff'].includes(format)) throw new Error(`tuntematon kuvamuoto: ${format}`);
  // Kännykkäkuva voi olla kyljellään: leveys ja korkeus siinä asennossa, jossa kuva näytetään.
  const { width: w, height: h } = tieto.autoOrient;
  if (w <= leveys && format !== 'tiff') return alku;

  const width = Math.min(w, leveys);
  const liikkuva = pages > 1 && (format === 'gif' || format === 'webp');
  let kuva = sharp(alku, { ...asetukset, animated: liikkuva }).autoOrient()
    // Korkeus lasketaan itse: sharpin esipienennys pyöristäisi sen pikselin pieleen.
    .resize(liikkuva ? { width } : { width, height: Math.max(1, Math.round(h * width / w)), fit: 'fill' });
  if (format === 'jpeg' && width / w < TERAVOITYSRAJA) kuva = kuva.sharpen({ sigma: 0.7 });
  if (format === 'jpeg') return kuva.jpeg(JPEG).toBuffer();
  if (format === 'tiff') return kuva.flatten({ background: '#fff' }).jpeg(JPEG).toBuffer();
  if (format === 'png') return kuva.png({ compressionLevel: 9 }).toBuffer();
  if (format === 'webp') return kuva.webp({ quality: 87 }).toBuffer();
  return kuva.gif().toBuffer();
}
