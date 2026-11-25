// Piirtää valokuviin mitan pikseliviivat (keltainen = mittakaava, syaani = tarkistus, punainen = mitattu osa)
// ja laskee metrit. Aja repon juuresta: node docs/referenssit/pariisi/talo-haussmann/viivat/piirra-viivat.mjs
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const kansio = fileURLToPath(new URL('.', import.meta.url));
const spec = JSON.parse(readFileSync(kansio + 'viivat.json', 'utf8'));
const pit = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const tulos = { kuvat: {} };
const rivit = ['kuva\tkohde1 (mittakaava)\tkohde1_px\tpx_per_m\tkohde2 (tarkistus)\tkohde2_px\tkohde2_m_mitattu\tvertailuarvo_m\tero_%'];
for (const [id, k] of Object.entries(spec.kuvat)) {
  const px = pit(k.ref.p1, k.ref.p2);
  const pxm = px / k.ref.m;
  const tpx = pit(k.tarkistus.p1, k.tarkistus.p2);
  const tm = tpx / pxm;
  const ero = (tm - k.tarkistus.m) / k.tarkistus.m * 100;
  const rajassa = tm >= k.tarkistus.raja[0] && tm <= k.tarkistus.raja[1];
  const mitat = k.mitat.map((m) => {
    const p = pit(m.p1, m.p2) / (m.jakaja || 1);
    const r = { ...m, px: +p.toFixed(1), m: +(p / pxm).toFixed(2) };
    if (k.suhde) r.suhde = +(p / pit(k.suhde.p1, k.suhde.p2)).toFixed(3);
    return r;
  });
  tulos.kuvat[id] = { px_per_m: +pxm.toFixed(1), kohde1_px: +px.toFixed(1), tarkistus_px: +tpx.toFixed(1), tarkistus_m: +tm.toFixed(2), ero_prosenttia: +ero.toFixed(1), tarkistus_rajassa: rajassa, mitat };
  rivit.push([id, k.ref.nimi, px.toFixed(0), pxm.toFixed(1), k.tarkistus.nimi, tpx.toFixed(0), tm.toFixed(2), k.tarkistus.m, ero.toFixed(0)].join('\t'));
  const meta = await sharp(spec.kansio + k.tiedosto).metadata();
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${meta.width}" height="${meta.height}">`;
  const viiva = (a, b, vari, teksti, dy = -6) => {
    svg += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${vari}" stroke-width="2"/>`;
    for (const q of [a, b]) {
      const dx = b[0] - a[0], dyy = b[1] - a[1], l = Math.hypot(dx, dyy) || 1;
      svg += `<line x1="${q[0] - dyy / l * 6}" y1="${q[1] + dx / l * 6}" x2="${q[0] + dyy / l * 6}" y2="${q[1] - dx / l * 6}" stroke="${vari}" stroke-width="2"/>`;
    }
    svg += `<text x="${Math.max(2, Math.min(meta.width - 160, Math.max(a[0], b[0]) + 8))}" y="${Math.min(a[1], b[1]) + 14 + dy + 6}" font-size="14" font-family="Arial" fill="${vari}" stroke="black" stroke-width="0.6" paint-order="stroke">${teksti}</text>`;
  };
  viiva(k.ref.p1, k.ref.p2, '#ffe100', `MITTAKAAVA ${k.ref.m} m = ${px.toFixed(0)} px (${pxm.toFixed(0)} px/m)`);
  viiva(k.tarkistus.p1, k.tarkistus.p2, '#00e5ff', `TARKISTUS ${tm.toFixed(2)} m (ero ${ero.toFixed(0)} %)`);
  if (k.suhde) viiva(k.suhde.p1, k.suhde.p2, '#7CFC00', 'SUHDE-NIMITTÄJÄ: kattoikkunan leveys');
  mitat.forEach((m, i) => viiva(m.p1, m.p2, '#ff2a2a', k.suhde ? `${m.suhde} x ikkunan leveys` : `${m.m} m`, -6 + (i % 4) * 15));
  svg += '</svg>';
  await sharp(spec.kansio + k.tiedosto).composite([{ input: Buffer.from(svg) }]).jpeg({ quality: 85 }).toFile(`${kansio}${id}-viivat.jpg`);
}
writeFileSync(kansio + 'mittataulukko.tsv', rivit.join('\n') + '\n');
writeFileSync(kansio + 'tulos.json', JSON.stringify(tulos, null, 2) + '\n');
console.log(rivit.join('\n'));
for (const [id, t] of Object.entries(tulos.kuvat)) for (const m of t.mitat) console.log(id, m.id, m.px, 'px', m.m, 'm', m.suhde ?? '');
