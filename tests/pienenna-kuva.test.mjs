// Peilin kuvien pienennys (tools/pienenna-kuva.mjs, PT 24.12.2026): koko, muoto ja laatu samat kuin Commonsin entisissä pienennöksissä.
// EI VERKKOA: kuvat tehdään itse. CI ajaa testit ilman npm installia: ilman sharpia nämä ohitetaan, ja peilaa-macilla.yml ajaa ne Macilla.
import { test } from 'node:test';
import assert from 'node:assert/strict';

const sharp = await import('sharp').then((m) => m.default).catch(() => null);
const { pienenna } = sharp ? await import('../tools/pienenna-kuva.mjs') : {};
const koe = (nimi, f) => test(nimi, { skip: sharp ? false : 'sharp puuttuu' }, f);

/** Kohinakuva: tasainen väri ei paljastaisi terävöitystä eikä laatua. */
const kuva = (width, height, channels = 3) => sharp({ create: { width, height, channels, background: '#875', noise: { type: 'gaussian', mean: 128, sigma: 40 } } });
const tiedot = async (b) => { const m = await sharp(b).metadata(); return [m.format, m.width, m.height]; };
/** Kirkkauden ensimmäinen kvantisointitaulu: sama taulu = sama JPEG-laatu. */
const taulu = (b) => { const i = b.indexOf(Buffer.from([0xff, 0xdb])); return [...b.subarray(i + 5, i + 69)]; };
const summa = (t) => t.reduce((a, x) => a + x, 0);

koe('kuva: 1280 px, JPEG-laatu 87 ja 4:2:0, kuten peilin entiset kuvat', async () => {
  const u = await pienenna(await kuva(4776, 2413).jpeg().toBuffer(), 1280);
  assert.deepEqual(await tiedot(u), ['jpeg', 1280, 647]);
  assert.deepEqual([taulu(u).slice(0, 4), summa(taulu(u))], [[4, 3, 3, 4], 961]);   // mitattu 24.12.2026 kaikista näytteen JPEG-kuvista
  assert.equal((await sharp(u).metadata()).chromaSubsampling, '4:2:0');
});

koe('pieni kuva kulkee tavulleen sellaisenaan, TIFF muuttuu aina JPEG:ksi', async () => {
  for (const b of [await kuva(1280, 700).jpeg().toBuffer(), await kuva(300, 200).png().toBuffer(), await kuva(40, 30).gif().toBuffer()]) assert.equal(await pienenna(b, 1280), b);
  assert.deepEqual(await tiedot(await pienenna(await kuva(500, 400).tiff().toBuffer(), 1280)), ['jpeg', 500, 400]);
  assert.deepEqual(await tiedot(await pienenna(await kuva(2560, 1000).tiff().toBuffer(), 1280)), ['jpeg', 1280, 500]);
});

koe('muoto säilyy: PNG läpikuultavana, WebP ja liikkuva GIF', async () => {
  const png = await pienenna(await sharp({ create: { width: 2000, height: 1000, channels: 4, background: { r: 200, g: 0, b: 0, alpha: 0.5 } } }).png().toBuffer(), 1280);
  assert.deepEqual(await tiedot(png), ['png', 1280, 640]); assert.ok(!(await sharp(png).stats()).isOpaque);
  assert.deepEqual(await tiedot(await pienenna(await kuva(2000, 1000).webp().toBuffer(), 1280)), ['webp', 1280, 640]);
  const ruudut = await Promise.all(['#f00', '#0f0', '#00f'].map((background) => sharp({ create: { width: 1600, height: 800, channels: 3, background } }).png().toBuffer()));
  const gif = await pienenna(await sharp(ruudut, { join: { animated: true } }).gif().toBuffer(), 1280);
  assert.deepEqual([...await tiedot(gif), (await sharp(gif).metadata()).pages], ['gif', 1280, 640, 3]);
});

koe('kyljellään tallennettu kuva kääntyy: leveys mitataan näytettävästä asennosta', async () => {
  const u = await pienenna(await kuva(3000, 2000).withMetadata({ orientation: 6 }).jpeg().toBuffer(), 1280);
  assert.deepEqual(await tiedot(u), ['jpeg', 1280, 1920]); assert.equal((await sharp(u).metadata()).orientation, undefined);
});

koe('lippu: SVG piirretään 330 px leveäksi PNG:ksi terävänä, ei suurennettuna', async () => {
  const svg = (koko) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" ${koko} viewBox="0 0 30 20"><path fill="#d00" d="M0 0h30v20H0z"/><path fill="#fff" d="M10 0h10v20H10z"/></svg>`);
  for (const koko of ['width="30" height="20"', 'width="900" height="600"', '']) {
    const u = await pienenna(svg(koko), 330); assert.deepEqual(await tiedot(u), ['png', 330, 220], koko);
    const { data, info } = await sharp(u).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const p = (x) => [...data.subarray((110 * info.width + x) * info.channels, (110 * info.width + x) * info.channels + 3)];
    assert.deepEqual([p(50), p(108), p(112), p(165), p(222)], [[221, 0, 0], [221, 0, 0], [255, 255, 255], [255, 255, 255], [221, 0, 0]], koko);
  }
});

koe('muu kuin kuva on virhe', async () => {
  await assert.rejects(pienenna(Buffer.from('<!DOCTYPE html><html><body>Too many requests</body></html>'), 1280));
});
