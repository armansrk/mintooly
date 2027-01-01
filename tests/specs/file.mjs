// E2E specs for the PDF and Image tool categories (26 tools).
// Every fixture is generated locally at module load: no network, no binary blobs.
import assert from 'node:assert/strict';
import { readFile, writeFile, mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';

/* ----------------------------- fixture builders ----------------------------- */

const DIR = await mkdtemp(path.join(tmpdir(), 'toolkitsmith-file-spec-'));
const FILES = {};
const saveFixture = async (name, buf) => {
  const p = path.join(DIR, name);
  FILES[name] = p;
  await writeFile(p, buf);
};

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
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
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    pngChunk('IHDR', ihdr),
    ...extraChunks,
    pngChunk('IDAT', zlib.deflateSync(raw)),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}
function buildPdf(pageTexts, meta = {}) {
  const objs = [];
  const set = (id, s) => { objs[id] = s; };
  const n = pageTexts.length;
  const fontId = 3, infoId = 4;
  const pageIds = [], contentIds = [];
  let next = 5;
  for (let i = 0; i < n; i++) { pageIds.push(next++); contentIds.push(next++); }
  set(1, '<< /Type /Catalog /Pages 2 0 R >>');
  set(2, `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${n} >>`);
  set(fontId, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  set(infoId, `<< /Title (${meta.title || 'QA Test PDF'}) /Author (${meta.author || 'ToolkitSmith QA'}) >>`);
  for (let i = 0; i < n; i++) {
    const stream = `BT /F1 24 Tf 72 720 Td (${pageTexts[i]}) Tj ET`;
    set(contentIds[i], `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    set(pageIds[i], `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /ProcSet [/PDF /Text] /Font << /F1 ${fontId} 0 R >> >> /Contents ${contentIds[i]} 0 R >>`);
  }
  let out = '%PDF-1.4\n%\xE2\xE3\xCF\xD3\n';
  const offsets = [];
  for (let id = 1; id < objs.length; id++) {
    offsets[id] = Buffer.byteLength(out, 'latin1');
    out += `${id} 0 obj\n${objs[id]}\nendobj\n`;
  }
  const xrefPos = Buffer.byteLength(out, 'latin1');
  out += `xref\n0 ${objs.length}\n0000000000 65535 f \n`;
  for (let id = 1; id < objs.length; id++) out += String(offsets[id]).padStart(10, '0') + ' 00000 n \n';
  out += `trailer\n<< /Size ${objs.length} /Root 1 0 R /Info ${infoId} 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;
  return Buffer.from(out, 'latin1');
}

const red = [255, 0, 0];
const blue = [0, 0, 255];
await saveFixture('red-100x80.png', makePng(100, 80, () => red));
await saveFixture('black-200x100.png', makePng(200, 100, () => [0, 0, 0]));
await saveFixture('split-200x100.png', makePng(200, 100, (x) => (x < 100 ? red : blue)));
await saveFixture('tagged-50x50.png', makePng(50, 50, () => [10, 20, 30], [pngChunk('tEXt', Buffer.from('Comment\0secret location'))]));
await saveFixture('pdf-1.pdf', buildPdf(['Single page document']));
await saveFixture('pdf-2.pdf', buildPdf(['Alpha page one', 'Beta page two'], { title: 'QA Test PDF', author: 'ToolkitSmith QA' }));
await saveFixture('pdf-3.pdf', buildPdf(['First', 'Second', 'Third']));
await saveFixture('pdf-5.pdf', buildPdf(['P1', 'P2', 'P3', 'P4', 'P5']));
await saveFixture('pdf-scanned.pdf', buildPdf(['', '']));
await saveFixture('pdf-empty.pdf', buildPdf(['', '']));

/* ----------------------------- byte validators ----------------------------- */

function assertPdf(buf) {
  assert.equal(buf.subarray(0, 5).toString('latin1'), '%PDF-', 'PDF signature');
  assert.ok(buf.length > 300, 'not a trivial empty PDF');
}
function pngSize(buf) {
  assert.equal(buf.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', 'PNG signature');
  return [buf.readUInt32BE(16), buf.readUInt32BE(20)];
}
function jpegSize(buf) {
  assert.equal(buf.subarray(0, 3).toString('hex'), 'ffd8ff', 'JPEG signature');
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) { i++; continue; }
    const m = buf[i + 1];
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
      return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)]; // [width, height]
    }
    if (m === 0xd8 || m === 0xd9 || (m >= 0xd0 && m <= 0xd7)) { i += 2; continue; }
    i += 2 + buf.readUInt16BE(i + 2);
  }
  throw new Error('no JPEG SOF marker');
}
function assertWebp(buf) {
  assert.equal(buf.subarray(0, 4).toString('ascii'), 'RIFF', 'RIFF signature');
  assert.equal(buf.subarray(8, 12).toString('ascii'), 'WEBP', 'WEBP signature');
}
function readZip(buf) {
  assert.equal(buf.readUInt32LE(0), 0x04034b50, 'ZIP local header');
  let eocd = -1;
  for (let i = buf.length - 22; i >= 0; i--) if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  assert.ok(eocd >= 0, 'ZIP end of central directory');
  const count = buf.readUInt16LE(eocd + 10);
  let off = buf.readUInt32LE(eocd + 16);
  const entries = [];
  for (let i = 0; i < count; i++) {
    assert.equal(buf.readUInt32LE(off), 0x02014b50, 'ZIP central directory entry');
    const method = buf.readUInt16LE(off + 10);
    const csize = buf.readUInt32LE(off + 20);
    const nameLen = buf.readUInt16LE(off + 28);
    const extraLen = buf.readUInt16LE(off + 30);
    const commentLen = buf.readUInt16LE(off + 32);
    const localOff = buf.readUInt32LE(off + 42);
    const name = buf.subarray(off + 46, off + 46 + nameLen).toString('utf8');
    const dataStart = localOff + 30 + buf.readUInt16LE(localOff + 26) + buf.readUInt16LE(localOff + 28);
    const raw = buf.subarray(dataStart, dataStart + csize);
    entries.push({ name, data: method === 0 ? Buffer.from(raw) : zlib.inflateRawSync(raw) });
    off += 46 + nameLen + extraLen + commentLen;
  }
  return entries;
}

/* -------------------------------- page helpers ------------------------------- */

const upload = async (page, ...names) => {
  const input = page.locator('#tool-mount input[type=file]').first();
  await input.setInputFiles(names.length === 1 ? FILES[names[0]] : names.map((n) => FILES[n]));
};
const waitCard = async (page, nameSubstr) => {
  const card = page.locator('#tool-mount .tn-file-card').filter({ has: page.locator('strong', { hasText: nameSubstr }) }).first();
  await card.waitFor({ timeout: 45000 });
  return card;
};
const downloadCard = async (page, nameSubstr) => {
  const card = await waitCard(page, nameSubstr);
  const [d] = await Promise.all([page.waitForEvent('download'), card.locator('a').click()]);
  return { name: d.suggestedFilename(), buf: await readFile(await d.path()) };
};
const clickProcess = (page) => page.locator('#tool-mount button:has-text("Process file")').click();
const statusHas = (page, text) => page.locator('#tool-mount .tn-status', { hasText: text }).waitFor({ timeout: 45000 });
const outputText = (page) => page.locator('#tool-mount textarea.tn-output').first().inputValue();
const previewPixel = (page, x, y) => page.evaluate(({ x, y }) => {
  const c = document.querySelector('#tool-mount .tn-preview-canvas');
  return Array.from(c.getContext('2d').getImageData(x, y, 1, 1).data);
}, { x, y });
const previewSize = (page) => page.evaluate(() => {
  const c = document.querySelector('#tool-mount .tn-preview-canvas');
  return [c.width, c.height];
});
const pdfInspect = (page, buf) => {
  assertPdf(buf);
  return page.evaluate(async (b64) => {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    if (!window.pdfjsLib) {
      await Nivra.loadScript(Nivra.asset('assets/vendor/pdf.min.js'));
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = Nivra.asset('assets/vendor/pdf.worker.min.js');
    }
    const doc = await window.pdfjsLib.getDocument({ data: bytes }).promise;
    const pages = [];
    for (let i = 1; i <= doc.numPages; i++) {
      const pg = await doc.getPage(i);
      const content = await pg.getTextContent();
      const vp = pg.getViewport({ scale: 1 });
      pages.push({
        text: content.items.map((it) => it.str).join(' ').replace(/\s+/g, ' ').trim(),
        rotation: ((pg.rotate % 360) + 360) % 360,
        width: Math.round(vp.width),
        height: Math.round(vp.height),
      });
    }
    return pages;
  }, buf.toString('base64'));
};

/* --------------------------------- PDF specs -------------------------------- */

export default {
  'merge-pdf': async (page) => {
    await upload(page, 'pdf-2.pdf', 'pdf-3.pdf');
    await clickProcess(page);
    const { name, buf } = await downloadCard(page, 'merged.pdf');
    assert.equal(name, 'merged.pdf');
    const pages = await pdfInspect(page, buf);
    assert.equal(pages.length, 5, 'merged PDF has 2 + 3 pages');
    assert.deepEqual(pages.map((p) => p.text), ['Alpha page one', 'Beta page two', 'First', 'Second', 'Third'], 'pages keep their order and text');
    await statusHas(page, 'Merged 2 files into one PDF.');
  },

  'split-pdf': async (page) => {
    await upload(page, 'pdf-5.pdf');
    await clickProcess(page);
    let { name, buf } = await downloadCard(page, '-split.zip');
    assert.equal(name, 'pdf-5-split.zip');
    let entries = readZip(buf);
    assert.deepEqual(entries.map((e) => e.name), ['part-1.pdf', 'part-2.pdf', 'part-3.pdf', 'part-4.pdf', 'part-5.pdf']);
    for (let i = 0; i < entries.length; i++) {
      const partPages = await pdfInspect(page, entries[i].data);
      assert.equal(partPages.length, 1, `part-${i + 1} has one page`);
      assert.equal(partPages[0].text, `P${i + 1}`, `part-${i + 1} keeps page text P${i + 1}`);
    }
    assert.ok((await page.locator('#tool-mount .tn-status').textContent()).includes('Split into 5 PDF files.'));

    await page.locator('#tool-mount .tn-controls input').first().fill('1-2; 3');
    await clickProcess(page);
    await statusHas(page, 'Split into 2 PDF files.');
    ({ buf } = await downloadCard(page, '-split.zip'));
    entries = readZip(buf);
    assert.deepEqual(entries.map((e) => e.name), ['part-1.pdf', 'part-2.pdf']);
    const part1 = await pdfInspect(page, entries[0].data);
    const part2 = await pdfInspect(page, entries[1].data);
    assert.deepEqual(part1.map((p) => p.text), ['P1', 'P2'], 'part-1 holds pages 1-2');
    assert.deepEqual(part2.map((p) => p.text), ['P3'], 'part-2 holds page 3');
  },

  'extract-pdf-pages': async (page) => {
    await upload(page, 'pdf-5.pdf');
    await page.locator('#tool-mount .tn-controls input').first().fill('1,3-4');
    await clickProcess(page);
    const { name, buf } = await downloadCard(page, '-extracted.pdf');
    assert.equal(name, 'pdf-5-extracted.pdf');
    const pages = await pdfInspect(page, buf);
    assert.deepEqual(pages.map((p) => p.text), ['P1', 'P3', 'P4'], 'extracted pages 1, 3 and 4 in order');
    await statusHas(page, 'Extracted 3 of 5 pages.');
  },

  'delete-pdf-pages': async (page) => {
    await upload(page, 'pdf-5.pdf');
    await page.locator('#tool-mount .tn-controls input').first().fill('2,4-5');
    await clickProcess(page);
    const { name, buf } = await downloadCard(page, '-edited.pdf');
    assert.equal(name, 'pdf-5-edited.pdf');
    const pages = await pdfInspect(page, buf);
    assert.deepEqual(pages.map((p) => p.text), ['P1', 'P3'], 'pages 2, 4 and 5 removed');
    await statusHas(page, 'Kept 2 of 5 pages.');
  },

  'rotate-pdf': async (page) => {
    await upload(page, 'pdf-2.pdf');
    await clickProcess(page);
    let { buf } = await downloadCard(page, '-rotated.pdf');
    let pages = await pdfInspect(page, buf);
    assert.deepEqual(pages.map((p) => p.rotation), [90, 90], 'both pages rotated 90°');
    assert.ok(pages.every((p) => p.width === 792 && p.height === 612), '90° turns Letter portrait into landscape');

    await page.locator('#tool-mount select').selectOption('180');
    await page.locator('#tool-mount .tn-controls input').first().fill('2');
    await clickProcess(page);
    await statusHas(page, 'Rotated 1 page by 180°');
    ({ buf } = await downloadCard(page, '-rotated.pdf'));
    pages = await pdfInspect(page, buf);
    assert.deepEqual(pages.map((p) => p.rotation), [0, 180], 'only page 2 rotated by 180°');
  },

  'images-to-pdf': async (page) => {
    await upload(page, 'red-100x80.png', 'split-200x100.png');
    await clickProcess(page);
    let { name, buf } = await downloadCard(page, 'images.pdf');
    assert.equal(name, 'images.pdf');
    let pages = await pdfInspect(page, buf);
    assert.equal(pages.length, 2, 'one page per image');
    assert.deepEqual(pages.map((p) => [p.width, p.height]), [[140, 120], [240, 140]], 'fit mode adds 20pt margin around each image');

    await page.locator('#tool-mount select').selectOption('a4');
    await page.locator('#tool-mount .tn-controls input').first().fill('0');
    await clickProcess(page);
    const { buf: a4 } = await downloadCard(page, 'images.pdf');
    pages = await pdfInspect(page, a4);
    assert.deepEqual(pages.map((p) => [p.width, p.height]), [[595, 842], [595, 842]], 'A4 pages are 595 x 842 pt');
  },

  'pdf-to-jpg': async (page) => {
    await upload(page, 'pdf-2.pdf');
    await clickProcess(page);
    await statusHas(page, 'Converted 2 pages to PNG images.');
    let { name, buf } = await downloadCard(page, '-images.zip');
    assert.equal(name, 'pdf-2-images.zip');
    let entries = readZip(buf);
    assert.deepEqual(entries.map((e) => e.name), ['page-001.png', 'page-002.png']);
    assert.deepEqual(pngSize(entries[0].data), [612, 792], 'standard scale renders a 612x792 Letter page');
    assert.deepEqual(pngSize(entries[1].data), [612, 792]);

    await page.locator('#tool-mount select').selectOption('2');
    await clickProcess(page);
    await statusHas(page, 'Converted 2 pages to PNG images.');
    ({ buf } = await downloadCard(page, '-images.zip'));
    entries = readZip(buf);
    assert.deepEqual(pngSize(entries[0].data), [1224, 1584], '2x scale doubles the page pixels');
  },

  'pdf-to-text': async (page) => {
    await upload(page, 'pdf-2.pdf');
    await page.locator('#tool-mount textarea.tn-output').waitFor({ timeout: 45000 });
    const text = await outputText(page);
    assert.ok(text.includes('Alpha page one'), 'page 1 text extracted');
    assert.ok(text.includes('Beta page two'), 'page 2 text extracted');
    assert.ok(text.includes('----- Page 1 of 2 -----') && text.includes('----- Page 2 of 2 -----'), 'page markers present');
    await statusHas(page, 'Extracted text from 2 pages.');
    const [d] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('#tool-mount .tn-output-wrap button:has-text("Download")').click(),
    ]);
    assert.equal(d.suggestedFilename(), 'pdf-2.txt');
    assert.equal(await readFile(await d.path(), 'utf8'), text);
  },

  'pdf-to-excel': async (page) => {
    await upload(page, 'pdf-2.pdf');
    await page.locator('#tool-mount button:has-text("Convert to Excel")').click();
    await statusHas(page, 'Converted 2 pages into 2 sheets.');
    const { name, buf } = await downloadCard(page, '.xlsx');
    assert.equal(name, 'pdf-2.xlsx');
    const entries = readZip(buf);
    const names = entries.map((e) => e.name);
    for (const part of ['[Content_Types].xml', '_rels/.rels', 'xl/workbook.xml', 'xl/_rels/workbook.xml.rels', 'xl/worksheets/sheet1.xml', 'xl/worksheets/sheet2.xml']) {
      assert.ok(names.includes(part), `XLSX contains ${part}: ${names.join(', ')}`);
    }
    const byName = Object.fromEntries(entries.map((e) => [e.name, e.data.toString('utf8')]));
    assert.ok(byName['xl/workbook.xml'].includes('name="Page 1"'), 'sheet 1 is named Page 1');
    assert.ok(byName['xl/workbook.xml'].includes('name="Page 2"'), 'sheet 2 is named Page 2');
    assert.ok(byName['xl/worksheets/sheet1.xml'].includes('<t xml:space="preserve">Alpha page one</t>'), 'sheet 1 holds page 1 text');
    assert.ok(byName['xl/worksheets/sheet2.xml'].includes('<t xml:space="preserve">Beta page two</t>'), 'sheet 2 holds page 2 text');
    assert.ok(byName['xl/worksheets/sheet1.xml'].includes('<row r="1">'), 'text lands in row 1');

    await upload(page, 'pdf-empty.pdf');
    await page.locator('#tool-mount button:has-text("Convert to Excel")').click();
    await statusHas(page, 'looks scanned');
    assert.equal(await page.locator('#tool-mount .tn-file-card').count(), 0, 'no empty workbook is offered for a scanned PDF');
  },

  'add-page-numbers-pdf': async (page) => {
    await upload(page, 'pdf-2.pdf');
    await clickProcess(page);
    const { name, buf } = await downloadCard(page, '-numbered.pdf');
    assert.equal(name, 'pdf-2-numbered.pdf');
    const pages = await pdfInspect(page, buf);
    assert.equal(pages.length, 2);
    assert.equal(pages[0].text, 'Alpha page one 1', 'page 1 text plus its number');
    assert.equal(pages[1].text, 'Beta page two 2', 'page 2 text plus its number');
    await statusHas(page, 'Numbered 2 pages.');
  },

  'watermark-pdf': async (page) => {
    await upload(page, 'pdf-2.pdf');
    await page.locator('#tool-mount .tn-controls input[type=text]').fill('QA STAMP');
    await clickProcess(page);
    const { name, buf } = await downloadCard(page, '-watermarked.pdf');
    assert.equal(name, 'pdf-2-watermarked.pdf');
    const pages = await pdfInspect(page, buf);
    assert.equal(pages.length, 2);
    for (let i = 0; i < pages.length; i++) {
      assert.ok(pages[i].text.includes('QA STAMP'), `page ${i + 1} carries the watermark`);
      assert.ok(pages[i].text.includes(i === 0 ? 'Alpha page one' : 'Beta page two'), `page ${i + 1} keeps its content`);
    }
    await statusHas(page, 'Watermarked 2 pages.');
  },

  'pdf-to-word': async (page) => {
    const convert = () => page.locator('#tool-mount button:has-text("Convert to Word")').click();
    await upload(page, 'pdf-2.pdf');
    await convert();
    const { name, buf } = await downloadCard(page, '.docx');
    assert.equal(name, 'pdf-2.docx');
    const entries = readZip(buf);
    assert.deepEqual(entries.map((e) => e.name).sort(),
      ['[Content_Types].xml', '_rels/.rels', 'word/_rels/document.xml.rels', 'word/document.xml'].sort(),
      'docx contains the minimal OOXML parts');
    const docXml = entries.find((e) => e.name === 'word/document.xml').data.toString('utf8');
    assert.ok(docXml.includes('<w:t xml:space="preserve">Alpha page one</w:t>'), 'page 1 text is in document.xml');
    assert.ok(docXml.includes('<w:t xml:space="preserve">Beta page two</w:t>'), 'page 2 text is in document.xml');
    assert.ok(docXml.indexOf('Alpha page one') < docXml.indexOf('Beta page two'), 'text stays in reading order');
    assert.equal((docXml.match(/<w:br w:type="page"\/>/g) || []).length, 1, 'exactly one page break between two pages');
    const contentTypes = entries.find((e) => e.name === '[Content_Types].xml').data.toString('utf8');
    assert.ok(contentTypes.includes('wordprocessingml.document.main+xml'), 'content type declares the Word main part');
    await statusHas(page, 'Converted 2 pages to Word.');
    const meta = await page.locator('#tool-mount .tn-file-card small').first().textContent();
    assert.ok(/\d+(\.\d+)?\s?(B|KB|MB)/.test(meta), `result card reports the file size: ${meta}`);

    await upload(page, 'pdf-scanned.pdf');
    await convert();
    await statusHas(page, 'OCR');
    assert.equal(await page.locator('#tool-mount .tn-file-card').count(), 0, 'no file is offered for a scanned PDF');

    await upload(page, 'split-200x100.png');
    await convert();
    await statusHas(page, 'not a PDF');
    assert.equal(await page.locator('#tool-mount .tn-file-card').count(), 0, 'no file is offered for a non-PDF input');
  },

  'pdf-info': async (page) => {
    await upload(page, 'pdf-2.pdf');
    await page.locator('#tool-mount .tn-table').waitFor({ timeout: 45000 });
    const rows = await page.locator('#tool-mount .tn-table tbody tr').evaluateAll((trs) =>
      Object.fromEntries(trs.map((tr) => [tr.querySelector('th').textContent, tr.querySelector('td').textContent]))
    );
    assert.equal(rows.Pages, '2');
    assert.equal(rows.Title, 'QA Test PDF');
    assert.equal(rows.Author, 'ToolkitSmith QA');
    assert.equal(rows.Subject, '—');
    assert.equal(rows['First page size'], '612 × 792 pt');
    await statusHas(page, 'Read 2 pages from pdf-2.pdf.');
  },

  /* -------------------------------- Image specs ------------------------------- */

  'compress-image': async (page) => {
    await upload(page, 'split-200x100.png');
    let { name, buf } = await downloadCard(page, '-compressed.jpg');
    assert.equal(name, 'split-200x100-compressed.jpg');
    assert.deepEqual(jpegSize(buf), [200, 100], 'JPEG keeps the image dimensions');
    const meta = await page.locator('#tool-mount .tn-file-card small').first().textContent();
    assert.ok(/\d+% smaller/.test(meta) || meta.includes('slightly larger'), `meta shows size change: ${meta}`);

    await page.locator('#tool-mount select').selectOption('image/webp');
    ({ name, buf } = await downloadCard(page, '-compressed.webp'));
    assert.equal(name, 'split-200x100-compressed.webp');
    assertWebp(buf);
  },

  'resize-image': async (page) => {
    await upload(page, 'split-200x100.png');
    const width = page.locator('#tool-mount label.tn-field:has-text("Width (px)") input');
    const height = page.locator('#tool-mount label.tn-field:has-text("Height (px)") input');
    await page.waitForFunction(() => {
      const label = [...document.querySelectorAll('#tool-mount label.tn-field')]
        .find((l) => l.textContent.includes('Width (px)'));
      return Boolean(label && label.querySelector('input')?.value);
    }, null, { timeout: 45000 });
    assert.equal(await width.inputValue(), '200', 'width prefilled from the image');
    assert.equal(await height.inputValue(), '100', 'height prefilled from the image');
    await width.fill('100');
    await page.locator('#tool-mount button:has-text("Resize image")').click();
    let { name, buf } = await downloadCard(page, '-100x50.png');
    assert.equal(name, 'split-200x100-100x50.png');
    assert.deepEqual(pngSize(buf), [100, 50], 'aspect ratio locked keeps 2:1');
    assert.equal((await page.locator('#tool-mount .tn-file-card small').first().textContent()).includes('100 × 50 px'), true);

    await page.locator('#tool-mount input[type=checkbox]').uncheck();
    await width.fill('100');
    await height.fill('100');
    await page.locator('#tool-mount button:has-text("Resize image")').click();
    ({ name, buf } = await downloadCard(page, '-100x100.png'));
    assert.equal(name, 'split-200x100-100x100.png');
    assert.deepEqual(pngSize(buf), [100, 100], 'unlocked width/height applied exactly');
  },

  'convert-image': async (page) => {
    await upload(page, 'split-200x100.png');
    let { name, buf } = await downloadCard(page, 'split-200x100.png');
    assert.equal(name, 'split-200x100.png');
    assert.deepEqual(pngSize(buf), [200, 100]);

    await page.locator('#tool-mount select').selectOption('image/jpeg');
    ({ name, buf } = await downloadCard(page, 'split-200x100.jpg'));
    assert.equal(name, 'split-200x100.jpg');
    assert.deepEqual(jpegSize(buf), [200, 100]);

    await page.locator('#tool-mount select').selectOption('image/webp');
    ({ name, buf } = await downloadCard(page, 'split-200x100.webp'));
    assert.equal(name, 'split-200x100.webp');
    assertWebp(buf);
  },

  'rotate-image': async (page) => {
    await upload(page, 'split-200x100.png');
    let { name, buf } = await downloadCard(page, '-rotated-90.png');
    assert.equal(name, 'split-200x100-rotated-90.png');
    assert.deepEqual(pngSize(buf), [100, 200], '90° swaps width and height');
    assert.deepEqual(await previewSize(page), [100, 200]);
    let [r, , b] = await previewPixel(page, 50, 10);
    assert.ok(r > 200 && b < 50, 'red left half moved to the top after clockwise rotation');
    [, , b] = await previewPixel(page, 50, 190);
    assert.ok(b > 200, 'blue right half moved to the bottom');

    await page.locator('#tool-mount select').selectOption('270');
    ({ name, buf } = await downloadCard(page, '-rotated-270.png'));
    assert.deepEqual(pngSize(buf), [100, 200]);
    const [r2, , b2] = await previewPixel(page, 50, 10);
    assert.ok(b2 > 200 && r2 < 50, '270° puts the blue half on top');
  },

  'flip-image': async (page) => {
    await upload(page, 'split-200x100.png');
    let { name, buf } = await downloadCard(page, '-flipped.png');
    assert.equal(name, 'split-200x100-flipped.png');
    assert.deepEqual(pngSize(buf), [200, 100]);
    let [r, , b] = await previewPixel(page, 10, 50);
    assert.ok(b > 200 && r < 50, 'horizontal flip mirrors red/blue');
    [, , b] = await previewPixel(page, 190, 50);
    assert.ok(b < 50, 'right side is red after mirroring');

    await page.locator('#tool-mount select').selectOption('v');
    await page.waitForFunction(() => {
      const c = document.querySelector('#tool-mount .tn-preview-canvas');
      const d = c.getContext('2d').getImageData(10, 50, 1, 1).data;
      return d[0] > 200 && d[2] < 50;
    }, null, { timeout: 20000 });
  },

  'grayscale-image': async (page) => {
    await upload(page, 'split-200x100.png');
    const { name, buf } = await downloadCard(page, '-grayscale.png');
    assert.equal(name, 'split-200x100-grayscale.png');
    assert.deepEqual(pngSize(buf), [200, 100]);
    const [r, g, b] = await previewPixel(page, 20, 50);
    assert.ok(r === g && g === b, `red side becomes neutral grey, got ${r},${g},${b}`);
    assert.ok(r > 20 && r < 120, `red maps to a dark grey value, got ${r}`);
    const [r2, g2, b2] = await previewPixel(page, 180, 50);
    assert.ok(r2 === g2 && g2 === b2, `blue side becomes neutral grey, got ${r2},${g2},${b2}`);
    assert.ok(r > r2, 'Rec.709 luminance: red is brighter than blue');
  },

  'blur-image': async (page) => {
    await upload(page, 'split-200x100.png');
    const { name, buf } = await downloadCard(page, '-blurred.png');
    assert.equal(name, 'split-200x100-blurred.png');
    assert.deepEqual(pngSize(buf), [200, 100]);
    const [r, , b] = await previewPixel(page, 100, 50);
    assert.ok(r > 20 && b > 20, `the hard red/blue edge is smeared together, got r=${r} b=${b}`);
  },

  'watermark-image': async (page) => {
    await upload(page, 'black-200x100.png');
    const before = await previewPixel(page, 100, 50);
    assert.deepEqual(before.slice(0, 3), [0, 0, 0], 'uploaded image is black');
    await page.locator('#tool-mount label.tn-field:has-text("Watermark text") input').fill('MMMM');
    await page.locator('#tool-mount select').selectOption('c');
    await page.locator('#tool-mount label.tn-field:has-text("Font size") input').fill('80');
    await page.locator('#tool-mount input[type=range]').evaluate((el) => { el.value = '100'; el.dispatchEvent(new Event('input', { bubbles: true })); });
    await page.locator('#tool-mount button:has-text("Apply watermark")').click();
    const { name, buf } = await downloadCard(page, '-watermarked.png');
    assert.equal(name, 'black-200x100-watermarked.png');
    assert.deepEqual(pngSize(buf), [200, 100]);
    const bright = await page.evaluate(() => {
      const c = document.querySelector('#tool-mount .tn-preview-canvas');
      const d = c.getContext('2d').getImageData(0, 30, c.width, 40).data;
      let n = 0;
      for (let i = 0; i < d.length; i += 4) if (d[i] > 150 && d[i + 1] > 150 && d[i + 2] > 150) n++;
      return n;
    });
    assert.ok(bright > 100, `white watermark glyphs drawn over the centre, bright pixels=${bright}`);
  },

  'crop-image': async (page) => {
    await upload(page, 'split-200x100.png');
    const field = (label) => page.locator(`#tool-mount label.tn-field:has-text("${label}") input`);
    await field('Left (%)').fill('25');
    await field('Right (%)').fill('25');
    await page.locator('#tool-mount button:has-text("Crop image")').click();
    let { name, buf } = await downloadCard(page, '-cropped.png');
    assert.equal(name, 'split-200x100-cropped.png');
    assert.deepEqual(pngSize(buf), [100, 100], '25% trimmed from each side leaves 100x100');

    await field('Left (%)').fill('0');
    await field('Right (%)').fill('0');
    await field('Top (%)').fill('10');
    await field('Bottom (%)').fill('10');
    await page.locator('#tool-mount button:has-text("Crop image")').click();
    await page.waitForFunction(() => {
      const c = document.querySelector('#tool-mount .tn-preview-canvas');
      return c.width === 200 && c.height === 80;
    }, null, { timeout: 20000 });
    ({ buf } = await downloadCard(page, '-cropped.png'));
    assert.deepEqual(pngSize(buf), [200, 80], '10% trimmed top/bottom leaves 200x80');
  },

  'favicon-generator': async (page) => {
    await upload(page, 'split-200x100.png');
    const { name, buf } = await downloadCard(page, '-favicons.zip');
    assert.equal(name, 'split-200x100-favicons.zip');
    const entries = readZip(buf);
    assert.deepEqual(entries.map((e) => e.name), [
      'favicon-16x16.png', 'favicon-32x32.png', 'favicon-48x48.png', 'favicon-180x180.png', 'favicon-192x192.png', 'favicon-512x512.png',
    ]);
    for (const e of entries) {
      const size = Number(e.name.match(/(\d+)x/)[1]);
      assert.deepEqual(pngSize(e.data), [size, size], `${e.name} is ${size}x${size}`);
      assert.ok(e.data.length > 100, `${e.name} has real pixel data (${e.data.length} bytes)`);
    }
  },

  'png-to-ico': async (page) => {
    await upload(page, 'split-200x100.png');
    const { name, buf } = await downloadCard(page, 'favicon.ico');
    assert.equal(name, 'favicon.ico');
    const readIco = (b) => {
      assert.equal(b.readUInt16LE(0), 0, 'ICONDIR reserved');
      assert.equal(b.readUInt16LE(2), 1, 'ICONDIR type 1');
      const count = b.readUInt16LE(4);
      const entries = [];
      for (let i = 0; i < count; i++) {
        const p = 6 + i * 16;
        entries.push({
          width: b[p] === 0 ? 256 : b[p],
          height: b[p + 1] === 0 ? 256 : b[p + 1],
          colors: b[p + 2],
          reserved: b[p + 3],
          planes: b.readUInt16LE(p + 4),
          bits: b.readUInt16LE(p + 6),
          bytes: b.readUInt32LE(p + 8),
          offset: b.readUInt32LE(p + 12),
        });
      }
      return { count, entries };
    };
    const checkIco = (b, expected) => {
      const { count, entries } = readIco(b);
      assert.deepEqual(entries.map((e) => e.width), expected, 'ICONDIRENTRY widths');
      let end = 6 + count * 16;
      for (const e of entries) {
        assert.equal(e.width, e.height, 'frames are square');
        assert.equal(e.colors, 0, 'colorCount');
        assert.equal(e.reserved, 0, 'entry reserved');
        assert.equal(e.planes, 1, 'planes');
        assert.equal(e.bits, 32, 'bitCount');
        assert.equal(e.offset, end, 'payload offset follows the directory');
        assert.deepEqual(pngSize(b.subarray(e.offset, e.offset + e.bytes)), [e.width, e.height], 'PNG payload matches the entry');
        end += e.bytes;
      }
      assert.equal(b.length, end, 'file length is header + all payloads');
    };
    checkIco(buf, [16, 32, 48, 256]);
    assert.deepEqual(await page.locator('#tool-mount .tn-ico-frame').allTextContents(), ['16×16', '32×32', '48×48', '256×256'], 'preview frames');

    await page.locator('#tool-mount label.tn-check:has-text("64×64") input').check();
    await page.locator('#tool-mount label.tn-check:has-text("256×256") input').uncheck();
    await page.waitForFunction(() => {
      const labels = [...document.querySelectorAll('#tool-mount .tn-ico-frame')].map((n) => n.textContent.trim());
      return labels.length === 4 && labels.includes('64×64') && !labels.includes('256×256');
    }, null, { timeout: 20000 });
    await page.locator('#tool-mount .tn-file-meta small', { hasText: '4 sizes · 16, 32, 48, 64 px' }).waitFor({ timeout: 20000 });
    const { buf: custom } = await downloadCard(page, 'favicon.ico');
    checkIco(custom, [16, 32, 48, 64]);
  },

  'circle-crop-image': async (page) => {
    await upload(page, 'split-200x100.png');
    const { name, buf } = await downloadCard(page, '-circle.png');
    assert.equal(name, 'split-200x100-circle.png');
    assert.deepEqual(pngSize(buf), [100, 100], 'square crop uses the shorter side');
    const corner = await previewPixel(page, 1, 1);
    assert.equal(corner[3], 0, 'top-left corner outside the circle is transparent');
    const centre = await previewPixel(page, 50, 50);
    assert.equal(centre[3], 255, 'centre of the circle is opaque');
  },

  'color-picker-image': async (page) => {
    await upload(page, 'split-200x100.png');
    await page.locator('#tool-mount .tn-picker-value').waitFor();
    const canvas = page.locator('#tool-mount .tn-preview-canvas');
    const box = await canvas.boundingBox();
    const value = page.locator('#tool-mount .tn-picker-value');
    await page.mouse.click(box.x + box.width * 0.75, box.y + box.height * 0.5);
    assert.equal(await value.textContent(), '#0000ff · rgb(0, 0, 255)');
    await page.mouse.click(box.x + box.width * 0.25, box.y + box.height * 0.5);
    assert.equal(await value.textContent(), '#ff0000 · rgb(255, 0, 0)');
    const swatch = await page.locator('#tool-mount .tn-picker-swatch').evaluate((el) => getComputedStyle(el).backgroundColor);
    assert.equal(swatch, 'rgb(255, 0, 0)');
  },

  'image-to-base64': async (page) => {
    await upload(page, 'split-200x100.png');
    await page.locator('#tool-mount textarea.tn-output').waitFor({ timeout: 20000 });
    const text = await outputText(page);
    assert.ok(text.startsWith('data:image/png;base64,'), 'data URI prefix');
    const decoded = Buffer.from(text.slice('data:image/png;base64,'.length), 'base64');
    assert.deepEqual(decoded, await readFile(FILES['split-200x100.png']), 'round-trips the exact PNG bytes');
    const [d] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('#tool-mount .tn-output-wrap button:has-text("Download")').click(),
    ]);
    assert.equal(d.suggestedFilename(), 'image-base64.txt');
    assert.equal(await readFile(await d.path(), 'utf8'), text);
  },

  'base64-to-image': async (page) => {
    const png = await readFile(FILES['split-200x100.png']);
    const uri = 'data:image/png;base64,' + png.toString('base64');
    await page.locator('#tool-mount textarea').fill(uri);
    await page.locator('#tool-mount button:has-text("Decode image")').click();
    await page.locator('#tool-mount img.tn-preview-img').waitFor({ timeout: 20000 });
    await page.locator('#tool-mount .tn-badge', { hasText: 'Decoded image · 200×100' }).waitFor({ timeout: 20000 });
    const dims = await page.locator('#tool-mount img.tn-preview-img').evaluate((img) => [img.naturalWidth, img.naturalHeight]);
    assert.deepEqual(dims, [200, 100]);
  },

  'svg-optimizer': async (page) => {
    const messy = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Generator: Adobe Illustrator 27.0 -->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" viewBox="0 0 100 100" inkscape:version="1.2">
  <metadata><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"></rdf:RDF></metadata>
  <g></g>
  <g id="layer" inkscape:label="Layer 1">
    <rect x="10" y="10" width="80" height="80" fill="#ff0000"/>
  </g>
</svg>`;
    const input = page.locator('#tool-mount textarea.tn-input:not(.tn-output)');
    await input.fill(messy);
    await page.locator('#tool-mount .tn-badge.ok', { hasText: 'Valid SVG' }).waitFor({ timeout: 20000 });
    let text = await outputText(page);
    assert.ok(text.startsWith('<svg '), 'starts with the root svg element');
    assert.ok(!text.includes('<!--'), 'comments removed');
    assert.ok(!text.includes('metadata') && !text.includes('rdf'), 'metadata removed');
    assert.ok(!text.includes('inkscape'), 'inkscape attributes and namespace removed');
    assert.ok(!text.includes('<?xml'), 'XML declaration removed');
    assert.ok(!text.includes('<g></g>') && !text.includes('<g/>'), 'empty group removed');
    assert.ok(text.includes('viewBox="0 0 100 100"'), 'viewBox preserved');
    assert.ok(text.includes('<rect x="10" y="10" width="80" height="80" fill="#ff0000"/>'), 'shape preserved');
    assert.ok(!text.includes('\n'), 'compact mode is a single line');
    assert.ok((await page.locator('#tool-mount .tn-badge').first().textContent()).includes('smaller'), 'reports bytes saved');

    const reparses = () => page.evaluate((svg) => {
      const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
      const err = doc.getElementsByTagName('parsererror')[0];
      return { ok: !err, rects: doc.getElementsByTagName('rect').length, gs: doc.getElementsByTagName('g').length };
    }, text);
    assert.deepEqual(await reparses(), { ok: true, rects: 1, gs: 1 }, 'optimized compact SVG still parses');

    await page.locator('#tool-mount select').selectOption('pretty');
    await page.locator('#tool-mount .tn-badge.ok').waitFor({ timeout: 20000 });
    text = await outputText(page);
    assert.ok(text.includes('\n  <g id="layer">'), 'pretty mode indents child elements');
    const pretty = await page.evaluate((svg) => {
      const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
      return { ok: !doc.getElementsByTagName('parsererror')[0], rects: doc.getElementsByTagName('rect').length };
    }, text);
    assert.deepEqual(pretty, { ok: true, rects: 1 }, 'optimized pretty SVG still parses');

    const [d] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('#tool-mount .tn-output-wrap button:has-text("Download")').click(),
    ]);
    assert.equal(d.suggestedFilename(), 'optimized.svg');
    assert.equal(await readFile(await d.path(), 'utf8'), text, 'download matches the textarea');

    await input.fill('<svg xmlns="http://www.w3.org/2000/svg"><g></svg>');
    await page.locator('#tool-mount .tn-badge.err', { hasText: 'Invalid SVG' }).waitFor({ timeout: 20000 });
    assert.equal(await outputText(page), '', 'invalid SVG clears the output');
  },

  'image-palette-generator': async (page) => {
    await upload(page, 'red-100x80.png');
    await page.locator('#tool-mount .tn-swatch').first().waitFor({ timeout: 20000 });
    assert.equal(await page.locator('#tool-mount .tn-swatch').count(), 1, 'solid red yields one swatch');
    assert.equal((await page.locator('#tool-mount .tn-swatch strong').first().textContent()).trim(), '#FF0000');
    assert.equal(await outputText(page), ':root {\n  --color-1: #ff0000;\n}\n');
    await statusHas(page, 'Extracted 1 dominant colours from red-100x80.png.');

    await upload(page, 'split-200x100.png');
    await page.locator('#tool-mount .tn-swatch').filter({ hasText: '#0000FF' }).waitFor({ timeout: 20000 });
    const hexes = await page.locator('#tool-mount .tn-swatch strong').evaluateAll((els) => els.map((el) => el.textContent.trim()).sort());
    assert.deepEqual(hexes, ['#0000FF', '#FF0000']);
    assert.equal(await outputText(page), ':root {\n  --color-1: #ff0000;\n  --color-2: #0000ff;\n}\n');
    await statusHas(page, 'Extracted 2 dominant colours from split-200x100.png.');
  },

  /* ----------------------------- EXIF cleaner ----------------------------- */
  'remove-exif-metadata': async (page) => {
    await upload(page, 'tagged-50x50.png');
    const info = page.locator('#tool-mount .tn-table-wrap');
    await info.locator('table').waitFor({ timeout: 20000 });
    const rows = Object.fromEntries(await info.locator('tbody tr').evaluateAll((trs) => trs.map((tr) => [tr.querySelector('th').textContent, tr.querySelector('td').textContent])));
    assert.equal(rows['Text metadata'], 'Present');

    const { name, buf } = await downloadCard(page, 'tagged-50x50-clean.png');
    assert.equal(name, 'tagged-50x50-clean.png');
    assert.deepEqual(pngSize(buf), [50, 50], 'clean PNG keeps its dimensions');
    assert.ok(!buf.includes(Buffer.from('secret location')), 'tEXt metadata is stripped');
    assert.ok(buf.includes(Buffer.from('IEND')), 'PNG structure intact');

    await upload(page, 'red-100x80.png');
    await page.locator('#tool-mount .tn-empty', { hasText: 'No EXIF metadata found in this file.' }).waitFor({ timeout: 20000 });
    const clean = await downloadCard(page, 'red-100x80-clean.png');
    assert.deepEqual(pngSize(clean.buf), [100, 80]);
  },

  /* --------------------------- Resize image to KB --------------------------- */
  'resize-image-to-kb': async (page) => {
    await upload(page, 'split-200x100.png');
    await waitCard(page, '-100kb.jpg');
    await page.locator('#tool-mount input[type=number]').first().fill('5');
    const card = await waitCard(page, '-5kb.jpg');
    const meta = await card.locator('small').textContent();
    const { name, buf } = await downloadCard(page, '-5kb.jpg');
    assert.equal(name, 'split-200x100-5kb.jpg');
    assert.ok(buf.length <= 5 * 1024, `output is ${buf.length} bytes (target 5120)`);
    assert.equal(buf.subarray(0, 3).toString('hex'), 'ffd8ff');
    assert.deepEqual(jpegSize(buf), [200, 100]);
    assert.ok(meta.includes('200×100'), meta);

    await page.locator('#tool-mount select.tn-select').selectOption('image/webp');
    await waitCard(page, '-5kb.webp');
    await page.waitForTimeout(700);
    const webp = await waitCard(page, '-5kb.webp');
    const { buf: wb } = await downloadCard(page, '-5kb.webp');
    assert.equal(wb.subarray(0, 4).toString('ascii'), 'RIFF');
    assert.equal(wb.subarray(8, 12).toString('ascii'), 'WEBP');
    assert.ok(wb.length <= 5 * 1024);
    assert.ok(webp);
  },

  /* --------------------------- Passport photo maker -------------------------- */
  'passport-photo-maker': async (page) => {
    await upload(page, 'red-100x80.png');
    const card = await waitCard(page, '-51x51mm.jpg');
    assert.ok((await card.locator('small').textContent()).includes('602×602 px'));
    const { name, buf } = await downloadCard(page, '-51x51mm.jpg');
    assert.equal(name, 'red-100x80-51x51mm.jpg');
    assert.deepEqual(jpegSize(buf), [602, 602]);
    await page.locator('#tool-mount .tn-file-card').filter({ has: page.locator('strong', { hasText: '-print-sheet-4x6.jpg' }) }).waitFor({ timeout: 20000 });

    await page.locator('#tool-mount select.tn-select').selectOption('eu');
    const eu = await waitCard(page, '-35x45mm.jpg');
    assert.ok((await eu.locator('small').textContent()).includes('413×531 px'));
    assert.ok((await page.locator('#tool-mount p.tn-hint').textContent()).includes('35 × 45 mm at 300 DPI = 413 × 531 px'));
  },

  /* ------------------------------- Compress PDF ------------------------------ */
  'compress-pdf': async (page) => {
    await upload(page, 'pdf-2.pdf');
    const card = await waitCard(page, '-compressed.pdf');
    assert.ok((await card.locator('small').textContent()).includes('→'));
    const { name, buf } = await downloadCard(page, '-compressed.pdf');
    assert.equal(name, 'pdf-2-compressed.pdf');
    assertPdf(buf);
    const pages = await pdfInspect(page, buf);
    assert.equal(pages.length, 2);
    assert.deepEqual([pages[0].width, pages[0].height], [612, 792], 'original page size is kept');
    const status = (await page.locator('#tool-mount .tn-status').textContent()).trim();
    assert.ok(/Done —|already well optimised/.test(status), status);
  },

  /* -------------------------------- Redact PDF ------------------------------- */
  'redact-pdf': async (page) => {
    await upload(page, 'pdf-2.pdf');
    await page.locator('#tool-mount .tn-hint', { hasText: 'Page 1 of 2' }).waitFor({ timeout: 45000 });
    const overlay = page.locator('#tool-mount canvas').nth(1);
    const box = await overlay.boundingBox();
    await page.mouse.move(box.x + box.width * 0.1, box.y + box.height * 0.06);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * 0.6, box.y + box.height * 0.16, { steps: 4 });
    await page.mouse.up();
    await page.locator('#tool-mount .tn-hint', { hasText: '1 box across the document' }).waitFor({ timeout: 5000 });
    await page.locator('#tool-mount button:has-text("Apply redaction")').click();
    const { name, buf } = await downloadCard(page, 'redacted.pdf');
    assert.equal(name, 'redacted.pdf');
    assertPdf(buf);
    const pages = await pdfInspect(page, buf);
    assert.equal(pages.length, 2);
    assert.equal(pages[0].text, '', 'redacted pages are rasterised, so the text is gone');
    assert.equal(
      (await page.locator('#tool-mount .tn-status').textContent()).trim(),
      'Redaction applied: pages were rasterised, so the hidden text and metadata no longer exist in the file.'
    );
  },

  /* --------------------------------- Sign PDF -------------------------------- */
  'sign-pdf': async (page) => {
    const sig = page.locator('#tool-mount canvas').first();
    const box = await sig.boundingBox();
    await page.mouse.move(box.x + 40, box.y + 60);
    await page.mouse.down();
    await page.mouse.move(box.x + 140, box.y + 120, { steps: 5 });
    await page.mouse.up();
    await upload(page, 'pdf-2.pdf');
    await statusHas(page, 'PDF loaded');
    await page.locator('#tool-mount button:has-text("Sign PDF")').click();
    const { name, buf } = await downloadCard(page, '-signed.pdf');
    assert.equal(name, 'pdf-2-signed.pdf');
    assertPdf(buf);
    const pages = await pdfInspect(page, buf);
    assert.equal(pages.length, 2);
    assert.equal(pages[0].text, 'Alpha page one');
    assert.equal(pages[1].text, 'Beta page two');
    assert.equal((await page.locator('#tool-mount .tn-status').textContent()).trim(), 'Signed page 2 of 2.');
  },
};
