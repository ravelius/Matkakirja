// Raamatun ovi tools/kirjaa.mjs: KK:n kahdeksan hyväksymiskoetta (suunnitelma 20261112-raamattu-uusiksi.md osa 9).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

test('kirjaa.mjs: kahdeksan hyväksymiskoetta väliaikaisessa repossa', () => {
  const r = spawnSync('node', ['tools/kirjaa-kokeet.mjs'], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /KAIKKI 8 KOETTA ODOTETUSTI/);
});

// OHJEET-osio (KK 12.11.2026, 20261112-kirjaa-hae-ohjeet.md): hae löytää elävät ohjeet nimestä tai alusta, nimiosumat ensin.
test('kirjaa hae: OHJEET-osio löytää ohjeet (sanasto, linssit, kuumailmapallokierros)', () => {
  const hae = (s) => spawnSync('node', ['tools/kirjaa.mjs', 'hae', s, '--juuri', process.cwd()],
    { encoding: 'utf8', env: { ...process.env, KIRJAA_LUKULOKI: '/dev/null' } }).stdout;
  const sanasto = hae('sanasto');
  assert.match(sanasto, /^OHJEET \(\d+\)$/m);
  assert.match(sanasto.split('OHJEET')[1].split('\n')[1], /docs\/tuotanto\/sanasto\.md/);
  const linssi = hae('linssi').split('OHJEET')[1];
  assert.match(linssi, /docs\/moduulit\/linssit\.md/);
  assert.match(linssi, /docs\/tuotanto\/reseptit\/linssi-[a-z]+\.md/);
  assert.match(hae('kuumailmapallokierros'), /docs\/tuotanto\/reseptit\/kuumailmapallokierros\.md/);
});

// Numerointi (PT 22.11.2026 #7392; KK 22.11.2026 klo 23.40): päivän suurin + 1, ja jo käytetty numero hylätään.
test('kirjaa paatos: numero = päivän suurin + 1, varattu numero hylätään', async () => {
  const { mkdtempSync, mkdirSync, writeFileSync, copyFileSync, readFileSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const T = mkdtempSync(join(tmpdir(), 'kirjaa-numero-'));
  const g = (...a) => spawnSync('git', ['-C', T, ...a], { encoding: 'utf8' });
  g('init', '-q'); g('config', 'user.email', 'koe@example.invalid'); g('config', 'user.name', 'koe');
  mkdirSync(join(T, 'docs/raamattu/paatokset'), { recursive: true });
  copyFileSync('docs/raamattu/aiheet.json', join(T, 'docs/raamattu/aiheet.json'));
  const loki = join(T, 'docs/raamattu/paatokset/2026-11.md');
  writeFileSync(loki, '# Päätösloki 11/2026\n\n' +
    '- [P-261122-1] 22.11.2026 klo 09.00 · kamera · kirjasi PT: "a"\n' +
    '- [P-261122-3] 22.11.2026 klo 10.00 · kamera · kirjasi PT: "b"\n');
  g('add', '-A'); g('commit', '-qm', 'alku');
  const env = { ...process.env, KIRJAA_JUURI: T, KIRJAA_LUKULOKI: join(T, 'lukuloki.tsv') };
  const paatos = () => spawnSync('node', [join(process.cwd(), 'tools/kirjaa.mjs'), 'paatos', 'kamera', '--klo', '11.00', '--pvm', '22.11.2026',
    '--kuka', 'PT', 'c'], { env, encoding: 'utf8' });
  const r1 = paatos();
  assert.equal(r1.status, 0, r1.stdout + r1.stderr);
  assert.match(r1.stdout, /KIRJATTU P-261122-4 /); // aukko (2) ei toista numeroa 3
  // Muotoa rikkova rivi (ei aihetta) varaa numeron 5, vaikka laskuri ei sitä näe → hylätään eikä lokia muuteta.
  writeFileSync(loki, readFileSync(loki, 'utf8') + '- [P-261122-5] rikkinäinen rivi\n');
  g('add', '-A'); g('commit', '-qm', 'rikki');
  const ennen = readFileSync(loki, 'utf8');
  const r2 = paatos();
  assert.equal(r2.status, 2, r2.stdout + r2.stderr);
  assert.match(r2.stderr, /HYLÄTTY: P-261122-5 on jo tiedostossa paatokset\/2026-11\.md/);
  assert.equal(readFileSync(loki, 'utf8'), ennen);
});

// Pelissä nyt -luettelo (omistaja 29.11.2026, P-261129-24, S-32): uusi rivi otsikon alle, sama Asia korvaa, vika = ei muutosta.
test('kirjaa pelissa: lisää, korvaa ja hylkää', async () => {
  const { mkdtempSync, mkdirSync, writeFileSync, copyFileSync, readFileSync, existsSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const T = mkdtempSync(join(tmpdir(), 'kirjaa-pelissa-'));
  const g = (...a) => spawnSync('git', ['-C', T, ...a], { encoding: 'utf8' });
  g('init', '-q'); g('config', 'user.email', 'koe@example.invalid'); g('config', 'user.name', 'koe');
  mkdirSync(join(T, 'docs/raamattu'), { recursive: true });
  copyFileSync('docs/raamattu/aiheet.json', join(T, 'docs/raamattu/aiheet.json'));
  g('add', '-A'); g('commit', '-qm', 'alku');
  const env = { ...process.env, KIRJAA_JUURI: T, KIRJAA_LUKULOKI: join(T, 'lukuloki.tsv') };
  const f = join(T, 'rivit.txt'), kohde = join(T, 'docs/raamattu/PELISSA-NYT.md');
  const aja = (x) => { writeFileSync(f, x); return spawnSync('node', [join(process.cwd(), 'tools/kirjaa.mjs'), 'pelissa', f], { env, encoding: 'utf8' }); };
  const rivi = (asia, tila) => `| ${asia} | ${tila} | leivottu, X.cs r. 1 | – | 224.1 | VS | – |`;
  let r = aja(`PELISSÄ (Ihmiset): ${rivi('Pehmeä varjo ihmisten alla', 'KYTKIN')}\n`);
  assert.equal(r.status, 0, r.stdout + r.stderr);
  let t = readFileSync(kohde, 'utf8');
  assert.ok(t.indexOf('## Ihmiset') < t.indexOf('Pehmeä varjo') && t.indexOf('Pehmeä varjo') < t.indexOf('## Autot ja liikenne'));
  r = aja(`PELISSÄ: ${rivi('pehmeä varjo ihmisten alla', 'PÄÄLLÄ')}\n`);
  assert.equal(r.status, 0, r.stdout + r.stderr);
  t = readFileSync(kohde, 'utf8');
  assert.equal(t.match(/varjo ihmisten alla/g).length, 1);
  assert.match(t, /varjo ihmisten alla \| PÄÄLLÄ/);
  for (const huono of [`PELISSÄ: ${rivi('Uusi asia', 'PÄÄLLÄ')}`, `PELISSÄ (Ihmiset): ${rivi('A', 'valmis')}`, 'PELISSÄ (Ihmiset): | A | PÄÄLLÄ |',
    `PELISSÄ (Ihmiset): ${rivi('x'.repeat(300), 'PÄÄLLÄ')}`]) {
    r = aja(`PELISSÄ (Ihmiset): ${rivi('Kelpo rivi', 'PÄÄLLÄ')}\n${huono}\n`);
    assert.equal(r.status, 1, huono);
    assert.equal(readFileSync(kohde, 'utf8'), t);
  }
  r = aja(`PELISSÄ: ${rivi('pehmeä varjo ihmisten alla', 'PÄÄLLÄ')}\n`);
  assert.match(r.stdout, /ei muutosta/);
});
