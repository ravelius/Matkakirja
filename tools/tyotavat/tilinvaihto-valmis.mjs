#!/usr/bin/env node
/*
 * "TILINVAIHTO VALMIS" -TARKISTUS (Päätoimittaja 14.10.2026, kylmäkäynnistystesti 2; docs/tilinvaihto.md kohta 8).
 *
 *   node tools/tyotavat/tilinvaihto-valmis.mjs
 *
 * Tarkistaa tiedostotasolla (ei list_sessionsia):
 *  1) jokainen osoitekirjan id on elossa: sovelluksen sessiotiedosto
 *     ~/Library/Application Support/Claude/claude-code-sessions/<tili>/<org>/<id>.json on olemassa, ei arkistoitu,
 *     ja tili = ympäristön CLAUDE_CODE_ACCOUNT_UUID (jos asetettu); lisäksi nimi, malli ja effort vs osoitekirjan Malli-sarake,
 *     lupatila ja Remote Control (tiedoksi);
 *  2) peili ajan tasalla (bash tools/tyotavat/peili.sh --tarkista);
 *  3) aloitusviestit olemassa (docs/tilinvaihto.md:n roolitaulukon Aloitusviesti-sarake);
 *  4) vanhoja id:itä (täysi tai lyhyt muoto) ei ole jäänyt id:itä toistaviin tiedostoihin (paivita-idt.mjs:n KOHTEET),
 *     kotikansioiden juuren .md-tiedostoihin eikä ~/.claude/CLAUDE.md:hen;
 *  5) Asemataulu: työkansion kopiot = main ja tarkistin läpi (python3 -I tools/asemataulu/asemataulu.py --tarkista;
 *     docs/moduulit/asemataulu.md luku 2).
 *  5b) Kulutusvahti: python3 -I T/kulutusvahti.py --tila → paluuarvo 0 (P-261216-2).
 *  6) Ajojonon portti: PORTTI-lokissa tämän päivän "PORTTI OK <p.k.vvvv klo>" -rivi (JU:n portti-testi.zsh;
 *     omistaja 16.11.2026 klo 13.25, P-261116-14, kortti laitteet-ja-simulaattorit 12) ja "JUNASANA-PORTTI OK"
 *     (junasana.zsh; omistaja 13.43, P-261116-16, kortti juna-ja-julkaisu 2).
 * Paluuarvo 0 = valmis, 1 = puutteita (tulostetaan).
 */
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { homedir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { kohteet, lueOsoitekirja } from './paivita-idt.mjs';

const REPO = dirname(dirname(dirname(fileURLToPath(import.meta.url))));
const OSOITEKIRJA = '/Users/Shared/Claude/osoitekirja.md';
const SESSIOT = join(homedir(), 'Library/Application Support/Claude/claude-code-sessions');
const puutteet = [];
const huom = (t) => { puutteet.push(t); console.log(`PUUTE: ${t}`); };

function sessiotiedostot() {
  const kartta = new Map();
  if (!existsSync(SESSIOT)) return kartta;
  for (const tili of readdirSync(SESSIOT)) {
    const t = join(SESSIOT, tili);
    let orgit = [];
    try { orgit = readdirSync(t); } catch { continue; }
    for (const org of orgit) {
      let nimet = [];
      try { nimet = readdirSync(join(t, org)); } catch { continue; }
      for (const n of nimet) if (n.startsWith('local_') && n.endsWith('.json')) kartta.set(n.slice(0, -5), { tili, polku: join(t, org, n) });
    }
  }
  return kartta;
}

// 1) id:t elossa
const okTeksti = existsSync(OSOITEKIRJA) ? readFileSync(OSOITEKIRJA, 'utf8') : '';
if (!okTeksti) huom(`osoitekirjaa ei ole: ${OSOITEKIRJA}`);
const rivit = lueOsoitekirja(okTeksti);
const malliSarake = new Map();
for (const r of okTeksti.split('\n')) {
  const s = r.split('|').map((x) => x.trim());
  if (s[2] && s[2].startsWith('local_')) malliSarake.set(s[2], s[4] || '');
}
const tiedostot = sessiotiedostot();
const tili = process.env.CLAUDE_CODE_ACCOUNT_UUID || '';
console.log(`Sessiot (${rivit.length} osoitekirjassa; tili ${tili ? tili.slice(0, 8) : 'ei ympäristössä'}):`);
for (const { rooli, id } of rivit) {
  const t = tiedostot.get(id);
  if (!t) { huom(`${rooli}: sessiotiedostoa ei ole (${id})`); continue; }
  let d = {};
  try { d = JSON.parse(readFileSync(t.polku, 'utf8')); } catch { huom(`${rooli}: sessiotiedosto ei ole JSONia`); continue; }
  if (d.isArchived) huom(`${rooli}: sessio arkistoitu (${id})`);
  if (tili && t.tili !== tili) huom(`${rooli}: sessio on toisella tilillä (${t.tili.slice(0, 8)})`);
  const malli = /sonnet/.test(d.model || '') ? `Sonnet ${((d.model.match(/sonnet-(\d+)-(\d{1,2})(?!\d)/) || []).slice(1).join('.')) || '?'}` : /opus/.test(d.model || '') ? 'Opus' : /fable/.test(d.model || '') ? 'Fable' : (d.model || '?');
  const odotus = malliSarake.get(id) || '';
  if (odotus && (!odotus.includes(malli) || (d.effort && !odotus.includes(d.effort)))) {
    huom(`${rooli}: osoitekirja "${odotus}", sessio ${malli}, ${d.effort}`);
  }
  console.log(`  ${rooli}: "${d.title}" ${malli}, ${d.effort}, lupatila ${d.permissionMode}, RC ${d.remoteControlUserEnabled ? 'päällä' : 'pois'}`);
}

// 2) peili
const peili = spawnSync('bash', [join(REPO, 'tools/tyotavat/peili.sh'), '--tarkista'], { encoding: 'utf8' });
if (peili.status !== 0) huom(`peili ei ajan tasalla:\n${(peili.stdout || '').trim()}`);
else console.log('Peili: ajan tasalla.');

// 3) aloitusviestit
const tv = readFileSync(join(REPO, 'docs/tilinvaihto.md'), 'utf8');
const polut = new Set([...tv.matchAll(/(docs\/(?:aloitusviestit|raportit)\/[\w.-]+\.md)/g)].map((m) => m[1]));
let puuttuu = 0;
for (const p of polut) if (!existsSync(join(REPO, p))) { huom(`aloitusviesti puuttuu: ${p}`); puuttuu++; }
console.log(`Aloitusviestit: ${polut.size - puuttuu}/${polut.size} olemassa.`);

// 4) vanhat id:t: täysi ja lyhyt muoto (local_<8 merkkiä>); KOHTEET + kotikansioiden juuren .md:t + CLAUDE.md:t
// (omistaja 31.10.2026 klo 22.06: NOLLAUS.md:n lyhyt local_febfd152 jäi aiemmin huomaamatta)
const nykyiset = new Set(rivit.map((r) => r.id));
const lyhyet = new Set(rivit.map((r) => r.id.slice(0, 14)));
const tarkistettavat = new Set(kohteet());
for (const k of readdirSync('/Users/Shared/Claude')) {
  if (!k.startsWith('Matkakirja-')) continue;
  const kansio = join('/Users/Shared/Claude', k);
  try { for (const t of readdirSync(kansio)) if (t.endsWith('.md')) tarkistettavat.add(join(kansio, t)); } catch {}
}
tarkistettavat.add(join(homedir(), '.claude/CLAUDE.md'));
for (const polku of tarkistettavat) {
  if (!existsSync(polku) || polku === OSOITEKIRJA) continue;
  // omistajan tilikohtaiset id:t ("local_… tilillä <tili>", ~/.claude/CLAUDE.md 3.11.2026 16.4x) ovat tarkoituksellisia
  const teksti = readFileSync(polku, 'utf8').split('\n').filter((r) => !/local_[0-9a-f-]+ (pää)?tilillä/.test(r)).join('\n');
  const taydet = (teksti.match(/local_[0-9a-f]{8}-[0-9a-f-]{27}/g) || []).filter((i) => !nykyiset.has(i));
  const lyh = (teksti.match(/local_[0-9a-f]{8}(?![0-9a-f-])/g) || []).filter((i) => !lyhyet.has(i));
  const vanhat = [...new Set([...taydet.map((i) => i.slice(0, 14)), ...lyh])];
  if (vanhat.length) huom(`${polku}: id:t, joita osoitekirjassa ei ole: ${vanhat.join(', ')}`);
}

// 5) Asemataulu
const at = spawnSync('python3', ['-I', join(REPO, 'tools/asemataulu/asemataulu.py'), '--tarkista'], { encoding: 'utf8' });
if (at.status !== 0) huom(`Asemataulu ei valmis (python3 -I tools/asemataulu/asemataulu.py):\n${(at.stdout || '').split('\n').filter((r) => /^(PUUTE|VIRHE)/.test(r)).join('\n')}`);
else console.log('Asemataulu: kopiot = main, tarkistin läpi.');

// 5b) Kulutusvahti (OMISTAJAN PÄÄTÖS 16.12.2026 08.28, P-261216-2 / S-55: tarkistus säilyy tilinvaihdon yli; KK 08.35)
{
  const kv = spawnSync('python3', ['-I', '/Users/Shared/Claude/julkaisija-tyokalut/kulutusvahti.py', '--tila'], { encoding: 'utf8' });
  if (kv.status !== 0) huom(`Kulutusvahti ei kunnossa: python3 -I T/kulutusvahti.py --tila → paluuarvo ${kv.status} (odotettu 0)`);
  else console.log('Kulutusvahti: --tila paluuarvo 0.');
}

// 6) Ajojonon ja junasanan portti: vain tieto, EI ehto (omistaja 16.11.2026 klo 15.01, KK 15.02: tarkistukset eivät hidasta; ajetaan yöllä)
const PORTTI_LOKI = process.env.PORTTI_LOKI || '/Users/Shared/Claude/julkaisija-tyokalut/portti-ok.log';
{
  const n = new Date();
  const tanaan = `${n.getDate()}.${n.getMonth() + 1}.${n.getFullYear()}`;
  const rivitP = existsSync(PORTTI_LOKI) ? readFileSync(PORTTI_LOKI, 'utf8').split('\n') : [];
  const ok = rivitP.filter((r) => r.startsWith('PORTTI OK ') && r.slice(10).split(' ')[0] === tanaan);
  if (!ok.length) console.log(`Huom (ei ehto, omistaja 16.11. 15.01): ajojonon portti: ${PORTTI_LOKI} ei sisällä tämän päivän riviä "PORTTI OK ${tanaan} …" (aja JU:n portti-testi.zsh)`);
  else console.log(`Ajojonon portti: ${ok[ok.length - 1]}.`);
  // Junasanan portti (P-261116-16): junasana.zsh:n itsetesti kirjoittaa samaan lokiin
  const js = rivitP.filter((r) => r.startsWith('JUNASANA-PORTTI OK ') && r.slice(19).split(' ')[0] === tanaan);
  if (!js.length) console.log(`Huom (ei ehto, omistaja 16.11. 15.01): junasanan portti: ${PORTTI_LOKI} ei sisällä tämän päivän riviä "JUNASANA-PORTTI OK ${tanaan} …" (JU:n junasana.zsh-itsetesti)`);
  else console.log(`Junasanan portti: ${js[js.length - 1]}.`);
}

// 7) Ajastukset (KK:N PÄÄTÖS 24.11.2026 08.59: tilinvaihto 24.11. jätti kaksi kolmesta luomatta; tilinvaihto.md 0.5).
// Skripti ei näe tilin ajastuksia, joten PT antaa kuittauksen list_scheduled_tasksin tunnuksista:
//   --ajastukset <asennussivun-kunto-id>,<kuntotarkastus-id>,<simu-yosiivous-id>
// Ilman kuittausta tai puuttuvalla ajastuksella paluu 1.
{
  const TARVITAAN = ['matkakirja-asennussivun-kunto', 'matkakirja-kuntotarkastus', 'matkakirja-simu-yosiivous'];
  const AJ = join(homedir(), '.claude/scheduled-tasks');
  const i = process.argv.indexOf('--ajastukset');
  const annetut = i > 0 && process.argv[i + 1] ? process.argv[i + 1].split(',').map((s) => s.trim()).filter(Boolean) : [];
  if (!annetut.length) huom(`ajastukset kuittaamatta: aja list_scheduled_tasks ja anna --ajastukset ${TARVITAAN.map((t) => `<${t}-id>`).join(',')}`);
  else {
    for (const t of TARVITAAN) {
      const id = annetut.find((a) => a === t || a.startsWith(`${t}-`));
      if (!id) huom(`ajastus puuttuu kuittauksesta: ${t} (luo kehotteella tools/kunto/ajastukset/ tai tools/levy/)`);
      else if (!existsSync(join(AJ, id, 'SKILL.md'))) huom(`ajastus ${id}: ${AJ}/${id}/SKILL.md puuttuu`);
      else console.log(`Ajastus: ${id}.`);
    }
  }
}

console.log(puutteet.length ? `\nTILINVAIHTO EI VALMIS: ${puutteet.length} puutetta.` : '\nTilinvaihto valmis.');
process.exit(puutteet.length ? 1 : 0);
