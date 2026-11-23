// Purkaa 61 fokusvirran isoisän ja pulun tekstiparin JSON:ksi (stdout). Vain luku; ei pelikoodia.
import { readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
const hakemisto = resolve(process.argv[2] || 'js/packs');
const tulos = [];
for (const f of readdirSync(hakemisto).filter((f) => /^fokusvirta-.+\.js$/.test(f)).sort()) {
  const m = await import(pathToFileURL(resolve(hakemisto, f)).href);
  const nimi = Object.keys(m).find((k) => k.startsWith('FOKUSVIRTA_'));
  const v = nimi && m[nimi];
  if (!v) { tulos.push({ tiedosto: f, virhe: 'ei FOKUSVIRTA_-vientiä' }); continue; }
  const mk = v.matkakirja || {};
  const po = v.pollo || {};
  tulos.push({
    tiedosto: f,
    id: f.replace(/^fokusvirta-|\.js$/g, ''),
    teksti: typeof mk.teksti === 'string' ? mk.teksti : null,
    isoisaKuva: !!(mk.luentakuva && mk.luentakuva.osoite),
    aanite: !!mk.aanite,
    kommentit: Array.isArray(po.kommentti) ? po.kommentti : [],
    puluKuvia: Array.isArray(po.kuvat) ? po.kuvat.length : 0,
  });
}
console.log(JSON.stringify(tulos));
