// Commons-apuri: haku, lisenssi/tekijä, esikatselukuvan lataus.
//
//   node commons.mjs haku "saffron iran" 20
//   node commons.mjs tiedot "File:Foo.jpg" "File:Bar.jpg"
//   node commons.mjs lataa "Foo.jpg" 900        -> kuvat/foo.jpg
//
// Haut kulkevat haku-ovesta (hae-robots.py): väli, robots.txt ja tauot ovat oven asia. Lataus hakee alkuperäisen ja pienentää
// sen itse (sharp: tools/mac-ajovalmis.sh --sharp), koska valmiit pienennökset ovat palvelimella, jolta ovi ei hae (24.12.2026).
//
// Tulostaa aina sen, mitä tarkistettiin (kpl-määrät), ei vain tulosta.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { oviJson as json, ovesta } from './hae-viitekuvat.mjs';

const KUVAT = join(process.env.KUVAKANSIO ?? import.meta.dirname, 'kuvat');
const API = 'https://commons.wikimedia.org/w/api.php';

const SALLITUT = /^(cc0|cc-by-sa-[0-9.]+|cc-by-[0-9.]+|pd|public domain)/i;

function haku(kysely, raja = 20) {
  const url = `${API}?action=query&format=json&generator=search`
    + `&gsrsearch=${encodeURIComponent(kysely)}&gsrnamespace=6&gsrlimit=${raja}`
    + '&prop=imageinfo&iiprop=extmetadata|url|size';
  const d = json(url);
  const sivut = Object.values(d.query?.pages || {});
  console.log(`# haku "${kysely}": ${sivut.length} osumaa`);
  for (const s of sivut) {
    const ii = s.imageinfo?.[0]; if (!ii) continue;
    const em = ii.extmetadata || {};
    const lis = (em.LicenseShortName?.value || '?').replace(/<[^>]+>/g, '');
    const tek = (em.Artist?.value || '?').replace(/<[^>]+>/g, '').trim().replace(/\s+/g, ' ').slice(0, 60);
    console.log(`${SALLITUT.test(lis.replace(/\s/g, '-')) ? 'OK ' : '?? '}${lis} | ${s.title} | ${ii.width}x${ii.height} | ${tek}`);
  }
}

function tiedot(...titles) {
  const url = `${API}?action=query&format=json&titles=${encodeURIComponent(titles.join('|'))}`
    + '&prop=imageinfo&iiprop=extmetadata|url|size';
  const d = json(url);
  const sivut = Object.values(d.query?.pages || {});
  console.log(`# tiedot: pyydetty ${titles.length}, saatu ${sivut.length}`);
  for (const s of sivut) {
    const ii = s.imageinfo?.[0];
    if (!ii) { console.log(`PUUTTUU ${s.title}`); continue; }
    const em = ii.extmetadata || {};
    const pura = (k) => (em[k]?.value || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    console.log('---');
    console.log('title:', s.title);
    console.log('koko :', ii.width + 'x' + ii.height);
    console.log('lisen:', pura('LicenseShortName'), '|', pura('UsageTerms'));
    console.log('tekij:', pura('Artist').slice(0, 120));
    console.log('kuvaus:', pura('ImageDescription').slice(0, 300));
    console.log('paikka:', pura('Categories').slice(0, 200));
  }
}

async function lataa(nimi, leveys = 900) {
  const { pienenna } = await import('./pienenna-kuva.mjs');   // ennen hakua: ilman sharpia kuvaa ei voisi käyttää
  mkdirSync(KUVAT, { recursive: true });
  const d = json(`${API}?action=query&format=json&redirects=1&prop=imageinfo&iiprop=url&titles=${encodeURIComponent(`File:${nimi.replace(/^File:/i, '')}`)}`);
  const url = Object.values(d.query?.pages ?? {})[0]?.imageinfo?.[0]?.url;
  if (!url) throw new Error(`ei löydy Commonsista: ${nimi}`);
  const buf = await pienenna(ovesta(url), Number(leveys));
  const tied = nimi.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
  const pol = join(KUVAT, tied.endsWith('-jpg') || tied.endsWith('-png') ? tied.replace(/-(jpg|png)$/, '.$1') : tied + '.jpg');
  writeFileSync(pol, buf);
  console.log(`ladattu ${buf.length} tavua -> ${pol}`);
}

function luokka(nimi, raja = 40) {
  const url = `${API}?action=query&format=json&generator=categorymembers`
    + `&gcmtitle=${encodeURIComponent('Category:' + nimi)}&gcmtype=file&gcmlimit=${raja}`
    + '&prop=imageinfo&iiprop=extmetadata|size';
  const d = json(url);
  if (d.error) { console.log('VIRHE:', d.error.info); return; }
  const sivut = Object.values(d.query?.pages || {});
  console.log(`# luokka "${nimi}": ${sivut.length} tiedostoa`);
  for (const s of sivut) {
    const ii = s.imageinfo?.[0]; if (!ii) continue;
    const em = ii.extmetadata || {};
    const lis = (em.LicenseShortName?.value || '?').replace(/<[^>]+>/g, '');
    const tek = (em.Artist?.value || '?').replace(/<[^>]+>/g, '').trim().replace(/\s+/g, ' ').slice(0, 40);
    console.log(`${SALLITUT.test(lis.replace(/\s/g, '-')) ? 'OK ' : '?? '}${lis} | ${s.title} | ${ii.width}x${ii.height} | ${tek}`);
  }
}

function alaluokat(nimi, raja = 50) {
  const url = `${API}?action=query&format=json&list=categorymembers`
    + `&cmtitle=${encodeURIComponent('Category:' + nimi)}&cmtype=subcat&cmlimit=${raja}`;
  const d = json(url);
  const l = d.query?.categorymembers || [];
  console.log(`# alaluokat "${nimi}": ${l.length}`);
  for (const c of l) console.log(c.title);
}

const [komento, ...loput] = process.argv.slice(2);
if (komento === 'luokka') luokka(loput[0], loput[1]);
else if (komento === 'alaluokat') alaluokat(loput[0], loput[1]);
else if (komento === 'haku') haku(loput[0], loput[1]);
else if (komento === 'tiedot') tiedot(...loput);
else if (komento === 'lataa') await lataa(loput[0], loput[1]);
else console.log('komennot: haku | tiedot | lataa');
