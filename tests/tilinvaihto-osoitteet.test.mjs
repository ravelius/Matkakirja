// Tilinvaihdon työkalut hylkäävät sähköpostiosoitteen (omistajan päätös 24.12.2026 klo 11.02, P-261224-25).
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

test('paivita-idt.mjs hylkää osoitteen eikä tulosta sitä', () => {
  for (const arvo of ['keksitty@example.com=local_1', 'PÄÄTOIMITTAJA=Keksitty%40example.com']) {
    const r = spawnSync('node', ['tools/tyotavat/paivita-idt.mjs', arvo], { encoding: 'utf8' });
    assert.equal(r.status, 2, r.stdout + r.stderr);
    assert.match(r.stderr, /HYLÄTTY: tekstissä on sähköpostiosoite/);
    assert.ok(!/keksitty/i.test(r.stdout + r.stderr));
  }
});

test('peili.sh kopioi vain suodatetun tiedoston', () => {
  const t = readFileSync('tools/tyotavat/peili.sh', 'utf8');
  assert.match(t, /python3 -I "\$SUODIN" "\$lahde"/);
  assert.doesNotMatch(t, /cp "\$lahde"/);
});
