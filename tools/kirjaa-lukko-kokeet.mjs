#!/usr/bin/env node
/*
 * kirjaa.mjs:n kirjauspuun kokeet: rinnakkaiset kirjaukset ja PR:n tilan virheet eivät hukkaa kirjausta (24.12.2026).
 * Oma etävarasto ja tekaistu gh väliaikaisessa kansiossa; ei koske oikeaan Raamattuun:  node tools/kirjaa-lukko-kokeet.mjs
 */
import { execFileSync, spawn } from 'node:child_process';
import { chmodSync, copyFileSync, existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');
const T = mkdtempSync(join(tmpdir(), 'kirjaa-lukko-'));
const ETA = join(T, 'eta.git'), PUU = join(T, 'puu'), BIN = join(T, 'bin'), PR = join(T, 'pr'), RIKKI = join(T, 'gh-rikki');
const g = (...a) => execFileSync('git', ['-C', PUU, ...a], { encoding: 'utf8' }).trim();
execFileSync('git', ['init', '-q', '--bare', ETA]);
execFileSync('git', ['init', '-q', '-b', 'main', PUU]);
g('config', 'user.email', 'koe@example.invalid'); g('config', 'user.name', 'koe'); g('remote', 'add', 'origin', ETA);
mkdirSync(join(PUU, 'docs/raamattu'), { recursive: true });
copyFileSync(join(REPO, 'docs/raamattu/aiheet.json'), join(PUU, 'docs/raamattu/aiheet.json'));
g('add', '.'); g('commit', '-q', '-m', 'alku'); g('push', '-q', 'origin', 'main'); g('switch', '-q', '-c', 'kirjaus');
// gh: "pr list" kertoo avoimen PR:n, "pr create" on hidas kuten oikeasti (juuri siinä välissä kirjaus katosi).
mkdirSync(BIN);
writeFileSync(join(BIN, 'gh'), `#!/bin/sh
[ -e "${RIKKI}" ] && { echo "HTTP 502" >&2; exit 1; }
case "$2" in list) cat "${PR}" 2>/dev/null; exit 0;; create) sleep 1; echo https://pr.invalid/1 | tee "${PR}";; esac
`);
chmodSync(join(BIN, 'gh'), 0o755);
const env = { ...process.env, PATH: `${BIN}:${process.env.PATH}`, KIRJAA_PUU: PUU, KIRJAA_LUKULOKI: join(T, 'lukuloki.tsv'), KIRJAA_MUISTI: join(T, 'MEMORY.md') };
delete env.KIRJAA_JUURI; delete env.KIRJAA_LUKOSSA;
writeFileSync(join(T, 'MEMORY.md'), '- [Koe](koe.md) — tyhjä muisti\n');
const kirjaa = (nimi, lisa = {}) => new Promise((ok) => {
  const p = spawn(process.execPath, [join(REPO, 'tools/kirjaa.mjs'), 'uusi-aihe', nimi, nimi, '--perustelu', 'koe'], { env: { ...env, ...lisa } });
  let ulos = ''; p.stdout.on('data', (d) => { ulos += d; }); p.stderr.on('data', (d) => { ulos += d; });
  p.on('close', (rc) => ok({ rc, ulos }));
});
const etana = () => { try { return g('show', 'origin/kirjaus:docs/raamattu/aihepyynnot.md'); } catch { return ''; } };
let viat = 0;
const koe = (nimi, ehto, lisa = '') => { console.log(`${ehto ? 'OK  ' : 'VIKA'} ${nimi}${ehto ? '' : `\n${lisa}`}`); if (!ehto) viat++; };

const r = await Promise.all(['yksi', 'kaksi', 'kolme'].map((n) => kirjaa(n)));
koe('1. kolme yhtäaikaista kirjausta: kaikki onnistuvat', r.every((x) => x.rc === 0), JSON.stringify(r, null, 1));
koe('2. kaikki kolme ovat etähaarassa', ['yksi', 'kaksi', 'kolme'].every((n) => etana().includes(`"${n}"`)), etana());

writeFileSync(RIKKI, ''); const ennen = g('rev-parse', 'HEAD'); const v = await kirjaa('rikki');
koe('3. gh ei vastaa: hylätään, haara ennallaan', v.rc === 2 && /HYLÄTTY: GitHub/.test(v.ulos) && g('rev-parse', 'HEAD') === ennen && !g('status', '--porcelain'), v.ulos);
rmSync(RIKKI);

rmSync(PR); const n = await kirjaa('nelja');
koe('4. PR puuttuu, haarassa kirjauksia: vanhat säilyvät ja PR avataan', n.rc === 0 && existsSync(PR) && ['yksi', 'kolme', 'nelja'].every((x) => etana().includes(`"${x}"`)), n.ulos + etana());

g('push', '-q', 'origin', 'kirjaus:main'); rmSync(PR); const viisi = await kirjaa('viisi');
koe('5. kirjaukset mainissa: haara alkaa mainista', viisi.rc === 0 && g('rev-list', '--count', 'origin/main..HEAD') === '1', viisi.ulos);

const pito = process.platform === 'darwin' ? ['/usr/bin/lockf', ['-k', `${PUU}.lukko`, 'sleep', '4']] : ['flock', ['-o', `${PUU}.lukko`, 'sleep', '4']];
const pitaja = spawn(pito[0], pito[1]); await new Promise((ok) => setTimeout(ok, 500));
const h = g('rev-parse', 'HEAD'), o = await kirjaa('odotus', { KIRJAA_LUKKO_S: '1' });
koe('6. lukko varattu yli rajan: hylätään, mitään ei kirjata', o.rc === 2 && /toinen kirjaus kesti/.test(o.ulos) && g('rev-parse', 'HEAD') === h, o.ulos);
pitaja.kill();
if (!viat) rmSync(T, { recursive: true, force: true }); else console.log(`kansio jäi: ${T}`);
console.log(viat ? `VIKOJA ${viat}` : 'KAIKKI LÄPI');
process.exit(viat ? 1 : 0);
