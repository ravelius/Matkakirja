// Raamatun ovi tools/kirjaa.mjs: KK:n kahdeksan hyväksymiskoetta (suunnitelma 20261112-raamattu-uusiksi.md osa 9).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

test('kirjaa.mjs: hyväksymiskokeet (14) väliaikaisessa repossa', () => {
  const r = spawnSync('node', ['tools/kirjaa-kokeet.mjs'], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /KAIKKI 14 KOETTA ODOTETUSTI/);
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
  const loki = join(T, 'docs/raamattu/paatokset/2026-11/22.md');
  mkdirSync(join(T, 'docs/raamattu/paatokset/2026-11'), { recursive: true });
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
  assert.match(r2.stderr, /HYLÄTTY: P-261122-5 on jo tiedostossa paatokset\/2026-11\/22\.md/);
  assert.equal(readFileSync(loki, 'utf8'), ennen);
});

// Viiteportti (PT 17.12.2026, S-17): kortti, joka viittaa puuttuvaan docs/-tiedostoon, hylätään ovella eikä vasta mainin testeissä.
test('kirjaa kortti: kuollut docs/-viite hylätään, olemassa oleva menee läpi', async () => {
  const { mkdtempSync, mkdirSync, writeFileSync, copyFileSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const T = mkdtempSync(join(tmpdir(), 'kirjaa-viite-'));
  const g = (...a) => spawnSync('git', ['-C', T, ...a], { encoding: 'utf8' });
  g('init', '-q'); g('config', 'user.email', 'koe@example.invalid'); g('config', 'user.name', 'koe');
  mkdirSync(join(T, 'docs/raamattu'), { recursive: true });
  copyFileSync('docs/raamattu/aiheet.json', join(T, 'docs/raamattu/aiheet.json'));
  writeFileSync(join(T, 'docs/ON.md'), 'on\n');
  g('add', '-A'); g('commit', '-qm', 'alku');
  const kortti = (teksti) => {
    const f = join(T, 'uusi.txt'); writeFileSync(f, teksti);
    return spawnSync('node', [join(process.cwd(), 'tools/kirjaa.mjs'), 'kortti', 'KIRJASTOT-PELI', f, '--ei-commit'],
      { env: { ...process.env, KIRJAA_JUURI: T, KIRJAA_LUKULOKI: join(T, 'lukuloki.tsv') }, encoding: 'utf8' });
  };
  const huono = kortti('| osa | ohje docs/PUUTTUU.md 12 |\n');
  assert.equal(huono.status, 1, huono.stdout + huono.stderr);
  assert.match(huono.stdout, /VIITE: docs\/PUUTTUU\.md ei ole tässä repossa/);
  const hyva = kortti('| osa | ohje docs/ON.md 12 |\n');
  assert.equal(hyva.status, 0, hyva.stdout + hyva.stderr);
});

// Osoitevahti (omistajan päätös 24.12.2026 klo 11.02, P-261224-25): sähköpostiosoitetta ei kirjata varastoon.
test('kirjaa: sähköpostiosoitteen muotoinen teksti hylätään, tilin lyhyt nimi ja kuva@2x.png kelpaavat', async () => {
  const { mkdtempSync, mkdirSync, writeFileSync, copyFileSync, readFileSync, existsSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const T = mkdtempSync(join(tmpdir(), 'kirjaa-osoite-'));
  const g = (...a) => spawnSync('git', ['-C', T, ...a], { encoding: 'utf8' });
  g('init', '-q'); g('config', 'user.email', 'koe@example.invalid'); g('config', 'user.name', 'koe');
  mkdirSync(join(T, 'docs/raamattu'), { recursive: true });
  copyFileSync('docs/raamattu/aiheet.json', join(T, 'docs/raamattu/aiheet.json'));
  g('add', '-A'); g('commit', '-qm', 'alku');
  const env = { ...process.env, KIRJAA_JUURI: T, KIRJAA_LUKULOKI: join(T, 'lukuloki.tsv') };
  const kirjaa = (...a) => spawnSync('node', [join(process.cwd(), 'tools/kirjaa.mjs'), ...a], { env, encoding: 'utf8' });
  const paatos = (sanat, ...muut) => kirjaa('paatos', 'kamera', '--klo', '11.00', '--pvm', '22.11.2026', '--kuka', 'PT', sanat, ...muut);
  const loki = join(T, 'docs/raamattu/paatokset/2026-11/22.md');
  const hylatty = (r, salaisuus) => {
    assert.equal(r.status, 2, r.stdout + r.stderr);
    assert.match(r.stderr, /HYLÄTTY: .*sähköpostiosoite/);
    assert.ok(!(r.stdout + r.stderr).includes(salaisuus), 'osoitetta ei tulosteta');
  };
  hylatty(paatos('vaihda tilille keksitty.nimi@example.com nyt'), 'keksitty.nimi');
  hylatty(paatos('vaihda tili', '--toimeenpano', 'tili keksitty%40example.com'), 'keksitty');
  hylatty(paatos('vaihda tilille päivi.äijälä@esimerkki.fi.'), 'päivi');
  hylatty(kirjaa('uusi-aihe', 'koe', 'Koe', '--perustelu', 'kysy: Keksitty@Example.COM'), 'Keksitty');
  const kortti = join(T, 'kortti.md');
  writeFileSync(kortti, '# kamera · vastuu PK · tarkistettu 12.11.2026\nTAVOITE: kysy keksitty@example.com\n');
  const k = kirjaa('kortti', 'kamera', kortti);
  hylatty(k, 'keksitty'); assert.match(k.stderr, /rivi 2/);
  hylatty(kirjaa('pelissa', kortti), 'keksitty');
  assert.ok(!existsSync(loki), 'mitään ei kirjattu');
  const ok = paatos('vaihda tilille vvi-tili, kuva@2x.png ja klo 11 @ Pariisi');
  assert.equal(ok.status, 0, ok.stdout + ok.stderr);
  assert.match(readFileSync(loki, 'utf8'), /vvi-tili, kuva@2x\.png/);
  assert.notEqual(kirjaa('hae', 'keksitty@example.com').status, 2);   // lukeva haku ei hylkää
});

test('peilin suodin: tilin osoite lyhyeksi nimeksi, tuntematon osoite pysäyttää', async () => {
  const { mkdtempSync, writeFileSync, readFileSync, existsSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const T = mkdtempSync(join(tmpdir(), 'peili-osoite-'));
  const kirja = join(T, 'kirja.md'), lahde = join(T, 'lahde.md');
  writeFileSync(kirja, '## Tilien lyhyet nimet\n\n| Lyhyt nimi | Osoite | Org |\n|---|---|---|\n| koetili | keksitty@koe.fi | abc |\n');
  const aja = (teksti, tulos, OSOITEKIRJA = kirja) => { writeFileSync(lahde, teksti);
    return spawnSync('python3', ['-I', 'tools/tyotavat/osoitteet-nimiksi.py', lahde, join(T, tulos)], { env: { ...process.env, OSOITEKIRJA }, encoding: 'utf8' }); };
  assert.equal(aja('tili Keksitty@koe.fi. ja keksitty%40koe.fi; keksitty@koe.fi-tilille; noreply@anthropic.com, a@2x.png\n', 'a').status, 0);
  assert.equal(readFileSync(join(T, 'a'), 'utf8'), 'tili koetili. ja koetili; koetilille; noreply@anthropic.com, a@2x.png\n');
  for (const [teksti, tulos, kirjaPolku] of [['yksi\nmuu.keksitty@koe.fi\n', 'b', kirja], ['yksi\nkeksitty@koe.fi\n', 'c', join(T, 'ei-ole.md')]]) {
    const r = aja(teksti, tulos, kirjaPolku);
    assert.equal(r.status, 1); assert.match(r.stderr, /OSOITE-EPÄILY, ei kopioitu: .* rivit 2/);
    assert.ok(!r.stderr.includes('keksitty@')); assert.ok(!existsSync(join(T, tulos)));
  }
});
