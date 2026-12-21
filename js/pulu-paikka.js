/*
 * ASTEET LAUDAN KOORDINAATEIKSI (fokuskartan nostotyökalu ja poltettujen ankkurien vartija käyttävät).
 *
 * PULUN VASTAUS EI LIIKUTA KARTTAA (omistaja 21.12.2026, P-261221-29: "Ei kamera saa lentää pulun vastauksessa"). Tässä tiedostossa
 * oli 6.9.–21.12.2026 Pulun paikannäyttö: kamera-ajo, merkki ja Palaa-nappi sijaintikysymyksestä. Se on poistettu kokonaan, koska
 * ilman kameran liikettä merkki jäisi yleensä näkymän ulkopuolelle. Pulu vastaa tekstillä.
 */
import { projisoiLaudalle } from './fokusmitat.js';

/**
 * Kelpaavatko workerin antamat asteet?
 *
 * Malli voi hallusinoida koordinaatin, unohtaa kentän tai kirjoittaa
 * sen väärin päin. Kolme vahtia: luvun pitää olla äärellinen, mahtua
 * asteikolleen, eikä se saa olla täsmälleen nolla-nolla — Guineanlahden
 * "Null Island" on tyhjän kentän tavallisin oletusarvo, ei paikka josta
 * kukaan kysyy.
 */
export function kelpaakoAsteet(lat, lon) {
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return false;
  if (lat < -90 || lat > 90 || lon < -180 || lon > 180) return false;
  return !(lat === 0 && lon === 0);
}

/** Asteet laudan koordinaateiksi; null jos laudalla ei ole projektiota. */
export function asteetLaudalle(lauta, lat, lon) {
  if (!kelpaakoAsteet(lat, lon)) return null;
  return projisoiLaudalle(lauta, lon, lat) ?? null;
}
