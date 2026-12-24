// Kuvaajan osoite ei päädy kirjastoon, tekijä ja kuvan numero säilyvät (P-261224-25). Osoitteet ovat keksittyjä ja kootaan ajossa.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const osoite = (tunnus, verkko, at = '@') => `${tunnus}${at}${verkko}`;
const aja = (...a) => spawnSync('python3', ['-I', 'tools/tyotavat/tekijat-ilman-osoitetta.py', ...a], { encoding: 'utf8' });
const kansiossa = (f) => {
  const d = mkdtempSync(join(tmpdir(), 'tekijat-'));
  try { f(join(d, 'rivit.tsv'), join(d, 'ulos.tsv')); } finally { rmSync(d, { recursive: true }); }
};

test('osoite lähtee, tunnus, kuvan numero, lisenssi ja sarakkeet jäävät', () => kansiossa((lahde, tulos) => {
  const rivi = (a, b, c) => `ren.kaari.koe\tKaari\t0654a202.jpg (${a}, Panoramax, etalab-2.0); b3c9b93f ${b}\t${c}; kuva@2x.png\ton\r\n`;
  const alku = 'tunnus\tnimi\tlähdekuvat\tmuut\ttila\r\n'
    + rivi(osoite('keksitty.kuvaaja', 'kuvapalvelu.fr'), osoite('toinen-tekija', 'gmail.com'), osoite('Kolmas', 'kuvat.palvelu.net', '%40'));
  writeFileSync(lahde, alku);
  const r = aja(lahde, tulos);
  assert.equal(r.status, 0, r.stderr);
  assert.equal(readFileSync(tulos, 'utf8'), 'tunnus\tnimi\tlähdekuvat\tmuut\ttila\r\n' + rivi('keksitty.kuvaaja (kuvapalvelu)', 'toinen-tekija', 'Kolmas (palvelu)'));
  assert.equal(readFileSync(lahde, 'utf8'), alku);
  assert.equal(aja('--tarkista', tulos).status, 0);
}));

test('--tarkista kertoo rivin eikä tulosta osoitetta', () => kansiossa((lahde) => {
  writeFileSync(lahde, `tunnus\n${osoite('keksitty', 'kuvapalvelu.fr')}\n`);
  const r = aja('--tarkista', lahde);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /rivit 2/);
  assert.ok(!/keksitty/.test(r.stdout + r.stderr));
}));

test('lähdettä ei kirjoiteta yli', () => kansiossa((lahde, tulos) => {
  writeFileSync(lahde, osoite('keksitty', 'kuvapalvelu.fr'));
  assert.equal(aja(lahde, lahde).status, 2);
  assert.equal(readFileSync(lahde, 'utf8'), osoite('keksitty', 'kuvapalvelu.fr'));
  assert.ok(!existsSync(tulos));
}));
