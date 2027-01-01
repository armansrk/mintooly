// E2E specs for the image-pack tools: HEIC, WebP, AVIF, batch conversion, collage, compare and metadata.
import assert from 'node:assert/strict';
import { readFile, writeFile, mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const HEIC_FIXTURE = path.resolve(HERE, '..', 'fixtures', 'sample.heic');

const DIR = await mkdtemp(path.join(tmpdir(), 'toolkitsmith-image-pack-'));
const FILES = {};
const save = async (name, buf) => { const p = path.join(DIR, name); FILES[name] = p; await writeFile(p, buf); return name; };

const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = (buf) => { let c = 0xffffffff; for (const b of buf) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const pngChunk = (type, data) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type, 'ascii'), data]); const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td)); return Buffer.concat([len, td, crc]); };
function makePng(w, h, pixelFn, extraChunks = []) {
  const stride = w * 4 + 1;
  const raw = Buffer.alloc(stride * h);
  for (let y = 0; y < h; y++) {
    raw[y * stride] = 0;
    for (let x = 0; x < w; x++) {
      const [r, g, b, a = 255] = pixelFn(x, y);
      const o = y * stride + 1 + x * 4;
      raw[o] = r; raw[o + 1] = g; raw[o + 2] = b; raw[o + 3] = a;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    pngChunk('IHDR', ihdr),
    ...extraChunks,
    pngChunk('IDAT', zlib.deflateSync(raw)),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

const RED = await save('red.png', makePng(64, 48, (x, y) => [Math.round(255 * x / 64), 40, Math.round(255 * y / 48)]));
const BLUE = await save('blue.png', makePng(40, 40, () => [20, 60, 220]));
const GREEN = await save('green.png', makePng(120, 80, (x, y) => [30, Math.round(255 * y / 80), 90]));
const MID = await save('mid.png', makePng(64, 48, (x, y) => [Math.round(255 * x / 64), 40, 120]));
const TEXTY = await save('texty.png', makePng(16, 16, () => [10, 20, 30], [pngChunk('tEXt', Buffer.from('Comment\0Private note', 'latin1'))]));

/* ------------------------------ assertions ------------------------------ */
const assertPng = (buf, w, h) => {
  assert.equal(buf.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', 'PNG signature');
  if (w !== undefined) assert.equal(buf.readUInt32BE(16), w, 'PNG width');
  if (h !== undefined) assert.equal(buf.readUInt32BE(20), h, 'PNG height');
};
const assertJpeg = (buf, w, h) => {
  assert.equal(buf[0], 0xff); assert.equal(buf[1], 0xd8);
  if (w !== undefined) {
    let off = 2;
    while (off < buf.length) {
      if (buf[off] !== 0xff) break;
      const marker = buf[off + 1];
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        assert.equal(buf.readUInt16BE(off + 7), w, 'JPEG width');
        assert.equal(buf.readUInt16BE(off + 5), h, 'JPEG height');
        return;
      }
      off += 2 + buf.readUInt16BE(off + 2);
    }
    assert.fail('JPEG has no SOF marker');
  }
};
const assertWebp = (buf) => {
  assert.equal(buf.subarray(0, 4).toString(), 'RIFF', 'RIFF header');
  assert.equal(buf.subarray(8, 12).toString(), 'WEBP', 'WEBP fourcc');
  assert.equal(buf.readUInt32LE(4), buf.length - 8, 'RIFF size');
};
const assertAvif = (buf) => {
  assert.equal(buf.subarray(4, 8).toString(), 'ftyp', 'ISOBMFF ftyp box');
  assert.ok(['avif', 'avis', 'mif1'].includes(buf.subarray(8, 12).toString()), 'AVIF brand');
  assert.ok(buf.length > 200, 'AVIF has image payload');
};

/* ------------------------------ helpers ------------------------------ */
const upload = async (page, ...names) => {
  const input = page.locator('#tool-mount input[type=file]').first();
  await input.setInputFiles(names.length === 1 ? FILES[names[0]] : names.map((n) => FILES[n]));
};
const waitCard = async (page, nameSubstr, timeout = 90000) => {
  const card = page.locator('#tool-mount .tn-file-card').filter({ has: page.locator('strong', { hasText: nameSubstr }) }).first();
  await card.waitFor({ timeout });
  return card;
};
const downloadCard = async (page, nameSubstr, timeout = 90000) => {
  const card = await waitCard(page, nameSubstr, timeout);
  const [d] = await Promise.all([page.waitForEvent('download'), card.locator('a').click()]);
  return { name: d.suggestedFilename(), buf: await readFile(await d.path()) };
};
const zipEntries = (buf) => {
  const entries = [];
  let off = 0;
  while (off + 4 <= buf.length && buf.readUInt32LE(off) === 0x04034b50) {
    const method = buf.readUInt16LE(off + 8);
    const csize = buf.readUInt32LE(off + 18);
    const nameLen = buf.readUInt16LE(off + 26);
    const extraLen = buf.readUInt16LE(off + 28);
    const name = buf.subarray(off + 30, off + 30 + nameLen).toString('utf8');
    const start = off + 30 + nameLen + extraLen;
    const raw = buf.subarray(start, start + csize);
    entries.push({ name, data: method === 0 ? Buffer.from(raw) : zlib.inflateRawSync(raw) });
    off = start + csize;
  }
  return entries;
};

export default {
  'heic-to-jpg': async (page) => {
    await page.locator('#tool-mount input[type=file]').first().setInputFiles(HEIC_FIXTURE);
    const { name, buf } = await downloadCard(page, 'sample.jpg', 120000);
    assert.equal(name, 'sample.jpg');
    assertJpeg(buf, 1280, 854);
    const meta = await page.locator('#tool-mount .tn-file-card small').first().textContent();
    assert.ok(/1280 × 854 px/.test(meta), `meta reports pixel size: ${meta}`);

    await page.locator('#tool-mount select').selectOption('image/png');
    const png = await downloadCard(page, 'sample.png');
    assert.equal(png.name, 'sample.png');
    assertPng(png.buf, 1280, 854);
  },

  'webp-converter': async (page) => {
    await upload(page, RED);
    let { name, buf } = await downloadCard(page, 'red.webp');
    assert.equal(name, 'red.webp');
    assertWebp(buf);

    await page.locator('#tool-mount select').selectOption('image/jpeg');
    ({ name, buf } = await downloadCard(page, 'red.jpg'));
    assert.equal(name, 'red.jpg');
    assertJpeg(buf, 64, 48);

    await page.locator('#tool-mount select').selectOption('image/png');
    ({ name, buf } = await downloadCard(page, 'red.png'));
    assert.equal(name, 'red.png');
    assertPng(buf, 64, 48);
  },

  'avif-converter': async (page) => {
    await upload(page, RED);
    const { name, buf } = await downloadCard(page, 'red.avif', 150000);
    assert.equal(name, 'red.avif');
    assertAvif(buf);
    const meta = await page.locator('#tool-mount .tn-file-card small').first().textContent();
    assert.ok(/64 × 48 px/.test(meta), `meta reports pixel size: ${meta}`);

    await page.locator('#tool-mount select').selectOption('image/jpeg');
    const jpg = await downloadCard(page, 'red.jpg');
    assertJpeg(jpg.buf, 64, 48);
  },

  'batch-image-converter': async (page) => {
    await upload(page, RED, BLUE, GREEN);
    await page.locator('#tool-mount button:has-text("Convert images")').click();
    const { name, buf } = await downloadCard(page, 'converted-images.zip', 60000);
    assert.equal(name, 'converted-images.zip');
    const entries = zipEntries(buf);
    assert.deepEqual(entries.map((e) => e.name).sort(), ['blue.jpg', 'green.jpg', 'red.jpg']);
    for (const e of entries) assertJpeg(e.data);

    await page.locator('#tool-mount .tn-file-card strong').filter({ hasText: 'red.jpg' }).waitFor({ timeout: 10000 });
    const rows = await page.locator('#tool-mount .tn-file-card').count();
    assert.ok(rows >= 4, `one row per converted file plus the ZIP card, saw ${rows}`);

    await page.locator('#tool-mount input[type=number]').fill('32');
    await page.locator('#tool-mount button:has-text("Convert images")').click();
    await waitCard(page, 'converted-images.zip', 60000);
    const small = await page.locator('#tool-mount .tn-file-card strong').filter({ hasText: 'red.jpg' }).first().locator('xpath=..').locator('small').textContent();
    assert.ok(small.includes('32 × 24 px'), `max width applied: ${small}`);
  },

  'collage-maker': async (page) => {
    await page.locator('#tool-mount label.tn-field').filter({ has: page.locator('span.tn-field-label', { hasText: /^Cell size \(px\)$/ }) }).locator('input').fill('100');
    await page.locator('#tool-mount label.tn-field').filter({ has: page.locator('span.tn-field-label', { hasText: /^Gap \(px\)$/ }) }).locator('input').fill('0');
    await upload(page, RED, BLUE, GREEN, MID);
    const { name, buf } = await downloadCard(page, 'collage.png', 60000);
    assert.equal(name, 'collage.png');
    assertPng(buf, 200, 200);
    const meta = await page.locator('#tool-mount .tn-file-card small').first().textContent();
    assert.ok(meta.includes('200 × 200 px') && meta.includes('4 images'), `collage meta: ${meta}`);

    await page.locator('#tool-mount label.tn-field').filter({ has: page.locator('span.tn-field-label', { hasText: /^Columns$/ }) }).locator('input').fill('4');
    await page.locator('#tool-mount label.tn-field').filter({ has: page.locator('span.tn-field-label', { hasText: /^Columns$/ }) }).locator('input').dispatchEvent('change');
    await page.waitForFunction(() => {
      const c = document.querySelector('#tool-mount .tn-preview-canvas');
      return c && c.width === 400 && c.height === 100;
    }, null, { timeout: 20000 });
  },

  'compare-images': async (page) => {
    const inputs = page.locator('#tool-mount input[type=file]');
    await inputs.nth(0).setInputFiles(FILES[RED]);
    await inputs.nth(1).setInputFiles(FILES[MID]);
    const dl = page.locator('#tool-mount button:has-text("Download comparison")');
    await page.waitForFunction(() => !document.querySelector('#tool-mount button.tn-btn.primary').disabled, null, { timeout: 15000 });
    assert.equal(await dl.isDisabled(), false, 'download enabled once both images load');

    for (const mode of ['diff', 'side', 'slider']) {
      await page.locator('#tool-mount select').selectOption(mode);
      await page.waitForTimeout(200);
      const size = await page.evaluate(() => { const c = document.querySelector('#tool-mount .tn-preview-canvas'); return [c.width, c.height]; });
      assert.ok(size[0] > 0 && size[1] > 0, `${mode} view renders (${size})`);
    }
    await page.locator('#tool-mount select').selectOption('side');
    await page.waitForTimeout(200);
    const sideWidth = await page.evaluate(() => document.querySelector('#tool-mount .tn-preview-canvas').width);
    assert.ok(sideWidth > 100, `side by side is wider than one image, got ${sideWidth}`);

    const [d] = await Promise.all([page.waitForEvent('download'), dl.click()]);
    assert.equal(d.suggestedFilename(), 'comparison.png');
    assertPng(await readFile(await d.path()));

    await page.locator('#tool-mount input[type=range]').fill('20');
    await page.waitForTimeout(100);
    assert.equal((await page.locator('#tool-mount .tn-range-wrap .tn-badge').first().textContent()), '20%');
  },

  'remove-exif-metadata': async (page) => {
    await upload(page, TEXTY);
    await page.locator('#tool-mount .tn-table').waitFor({ timeout: 15000 });
    const table = await page.locator('#tool-mount .tn-table').textContent();
    assert.ok(/Text metadata/.test(table), `PNG text metadata detected: ${table}`);
    const { name, buf } = await downloadCard(page, 'texty-clean.png');
    assert.equal(name, 'texty-clean.png');
    assertPng(buf, 16, 16);
    assert.equal(buf.includes(Buffer.from('tEXt')), false, 'tEXt chunk removed');
  },
};
