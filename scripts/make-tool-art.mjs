/* Generates ToolkitSmith hero artwork for categories and popular tools.
   Usage: node scripts/make-tool-art.mjs
   Output: assets/img/tool-art/*.svg (640x400, self-contained, no external assets)
*/
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'assets', 'img', 'tool-art');
fs.mkdirSync(OUT, { recursive: true });

const SANS = "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";
const MONO = "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace";
const INK = '#0C1410';
const MUTE = '#58655C';

const PAL = {
  pdf:     { a: '#0E9F6E', b: '#0B7A55', c: '#FF5A1F', soft: '#E7F7F0' },
  image:   { a: '#12B886', b: '#0E9F6E', c: '#FF5A1F', soft: '#E6F8F2' },
  text:    { a: '#0E9F6E', b: '#12B886', c: '#FF5A1F', soft: '#E9F8F1' },
  dev:     { a: '#0B7A55', b: '#12B886', c: '#FF5A1F', soft: '#E6F4EE' },
  convert: { a: '#0E9F6E', b: '#0A6B52', c: '#FF5A1F', soft: '#E8F6F0' },
  calc:    { a: '#0E9F6E', b: '#12B886', c: '#FF5A1F', soft: '#E8F7F1' },
  web:     { a: '#0A7A55', b: '#12B886', c: '#FF5A1F', soft: '#E6F5EF' },
  gen:     { a: '#0B7A55', b: '#12B886', c: '#FF5A1F', soft: '#EAF6F0' }
};

const r = (n) => Math.round(n * 10) / 10;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/* ----------------------------- card primitives (112x148 local space) ----------------------------- */

const ln = (x, y, w, h = 5, fill = INK, op = '.3') =>
  `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" rx="${r(Math.min(h / 2, 3))}" fill="${fill}" fill-opacity="${op}"/>`;

const tx = (t, x, y, size, weight = 700, fill = INK, fam = SANS, anchor = 'middle') =>
  `<text x="${r(x)}" y="${r(y)}" text-anchor="${anchor}" font-family="${fam}" font-size="${r(size)}" font-weight="${weight}" fill="${fill}">${esc(t)}</text>`;

const fitSize = (t, mono = false, max = 94, cap = 30) =>
  Math.max(10, Math.min(cap, Math.floor(max / (Math.max(1, t.length) * (mono ? 0.62 : 0.57)))));

const page = (x, y, w = 46, h = 62, o = {}) => {
  const { stroke = '#0E9F6E', fill = '#ffffff', sw = 2, n = 3, dash = false } = o;
  const f = Math.min(9, w * 0.26);
  const d = `M${r(x + 5)} ${r(y)}H${r(x + w - f)}L${r(x + w)} ${r(y + f)}V${r(y + h - 5)}a5 5 0 0 1-5 5H${r(x + 5)}a5 5 0 0 1-5-5V${r(y + 5)}a5 5 0 0 1 5-5Z`;
  let s = `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  s += `<path d="M${r(x + w - f)} ${r(y)}v${r(f)}h${r(f)}" fill="none" stroke="${stroke}" stroke-opacity=".55" stroke-width="${sw}" stroke-linejoin="round"/>`;
  for (let i = 0; i < n; i++) s += ln(x + 8, y + 17 + i * 10, w - 16 - (i === n - 1 ? 10 : 0), 4, stroke, '.45');
  if (dash) s += `<path d="M${r(x + w / 2)} ${r(y + 6)}v${r(h - 12)}" fill="none" stroke="#FF5A1F" stroke-width="2" stroke-dasharray="4 4" stroke-linecap="round"/>`;
  return s;
};

const photo = (x, y, w, h, o = {}) => {
  const { stroke = '#0E9F6E', gray = false, sw = 2, blur = false } = o;
  const hill = gray ? '#C0CAC4' : '#12B886';
  const sun = gray ? '#C0CAC4' : '#FF5A1F';
  let s = `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" rx="8" fill="#ffffff" stroke="${stroke}" stroke-width="${sw}"/>`;
  s += `<circle cx="${r(x + w * 0.74)}" cy="${r(y + h * 0.28)}" r="${r(Math.min(w, h) * 0.1)}" fill="${sun}" fill-opacity="${gray ? '.7' : '.92'}"/>`;
  s += `<path d="M${r(x + 3)} ${r(y + h - 3)}L${r(x + w * 0.34)} ${r(y + h * 0.5)}L${r(x + w * 0.56)} ${r(y + h * 0.74)}L${r(x + w * 0.72)} ${r(y + h * 0.56)}L${r(x + w - 3)} ${r(y + h - 3)}Z" fill="${hill}" fill-opacity=".85"/>`;
  if (blur) {
    s += `<circle cx="${r(x + w * 0.4)}" cy="${r(y + h * 0.55)}" r="${r(Math.min(w, h) * 0.28)}" fill="#ffffff" fill-opacity=".35"/>`;
    s += `<circle cx="${r(x + w * 0.62)}" cy="${r(y + h * 0.68)}" r="${r(Math.min(w, h) * 0.24)}" fill="${hill}" fill-opacity=".25"/>`;
  }
  return s;
};

const linesAt = (x, y, widths, o = {}) => {
  const { gap = 11, h = 5, fill = INK, op = '.32' } = o;
  return widths.map((w, i) => ln(x, y + i * gap, w, h, fill, op)).join('');
};

const chip = (t, x, y, w, h, o = {}) => {
  const { fill = '#0E9F6E', color = '#ffffff', size = 13, mono = false } = o;
  return `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" rx="${r(h / 2)}" fill="${fill}"/>` +
    tx(t, x + w / 2, y + h / 2 + size * 0.36, size, 700, color, mono ? MONO : SANS);
};

const tick = (cx, cy, sc = 1, color = '#0E9F6E') =>
  `<g transform="translate(${r(cx)} ${r(cy)}) scale(${sc})"><circle r="13" fill="${color}"/><path d="m-5.5 1 3.8 3.8 7.4-8.4" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></g>`;

const barsAt = (x, y, vals, o = {}) => {
  const { w = 12, gap = 5, h = 44, fill = '#0E9F6E', op = '.85' } = o;
  return vals.map((v, i) => `<rect x="${r(x + i * (w + gap))}" y="${r(y + h - v * h)}" width="${w}" height="${r(v * h)}" rx="3" fill="${fill}" fill-opacity="${op}"/>`).join('');
};

const lcg = (seed) => {
  let x = seed >>> 0;
  return () => {
    x = (Math.imul(x, 1664525) + 1013904223) >>> 0;
    return x / 4294967296;
  };
};

const qrArt = (x, y, span, color = INK) => {
  const n = 9;
  const cell = span / n;
  const rand = lcg(17);
  let s = '';
  const isFinder = (cx, cy) => (cx < 3 && cy < 3) || (cx > 5 && cy < 3) || (cx < 3 && cy > 5);
  for (let cy = 0; cy < n; cy++) {
    for (let cx = 0; cx < n; cx++) {
      if (isFinder(cx, cy)) continue;
      if (rand() > 0.48) s += `<rect x="${r(x + cx * cell)}" y="${r(y + cy * cell)}" width="${r(cell - 0.6)}" height="${r(cell - 0.6)}" rx="${r(cell * 0.18)}" fill="${color}"/>`;
    }
  }
  const finder = (fx, fy) => {
    s += `<rect x="${r(x + fx * cell)}" y="${r(y + fy * cell)}" width="${r(cell * 3 - 0.6)}" height="${r(cell * 3 - 0.6)}" rx="${r(cell * 0.3)}" fill="${color}"/>`;
    s += `<rect x="${r(x + (fx + 0.75) * cell)}" y="${r(y + (fy + 0.75) * cell)}" width="${r(cell * 1.5)}" height="${r(cell * 1.5)}" rx="${r(cell * 0.2)}" fill="#ffffff"/>`;
    s += `<rect x="${r(x + (fx + 1.15) * cell)}" y="${r(y + (fy + 1.15) * cell)}" width="${r(cell * 0.7)}" height="${r(cell * 0.7)}" rx="${r(cell * 0.12)}" fill="${color}"/>`;
  };
  finder(0, 0); finder(6, 0); finder(0, 6);
  return s;
};

/* ------------------------------------------- cues ------------------------------------------- */

const cueBoth = (b, a, o = {}) => {
  const { mono = false, bSize, aSize, bSub = '', aSub = '', aFill = '#0E9F6E' } = o;
  const fam = mono ? MONO : SANS;
  return {
    b: tx(b, 56, 82, bSize || fitSize(b, mono), 800, INK, fam) + (bSub ? tx(bSub, 56, 102, 11, 600, MUTE) : ''),
    a: tx(a, 56, 82, aSize || fitSize(a, mono), 800, aFill, fam) + (aSub ? tx(aSub, 56, 102, 11, 600, MUTE) : '')
  };
};

const CUE = {
  merge: () => ({
    b: page(12, 46, 34, 48, { n: 2 }) + page(64, 46, 34, 48, { n: 2 }),
    a: page(32, 30, 48, 84, { n: 4 }) + tick(84, 114)
  }),
  split: () => ({
    b: page(32, 30, 48, 84, { n: 4, dash: true }),
    a: page(12, 44, 36, 58, { n: 2 }) + page(62, 44, 36, 58, { n: 2 })
  }),
  compressDoc: () => ({
    b: page(26, 22, 60, 104, { n: 5 }),
    a: page(34, 42, 44, 62, { n: 3 }) + `<path d="M56 114v16M49 123l7 7 7-7" fill="none" stroke="#0E9F6E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
  }),
  extractPages: () => ({
    b: page(16, 38, 44, 60, { n: 3 }) + page(52, 48, 44, 62, { n: 3, fill: '#E7F7F0' }),
    a: page(32, 30, 48, 84, { n: 4 }) + tick(84, 114)
  }),
  deletePages: () => ({
    b: page(20, 26, 42, 62, { n: 3 }) + page(38, 40, 42, 62, { n: 3 }) + page(56, 54, 42, 62, { n: 3 }),
    a: page(32, 30, 48, 84, { n: 4 }) + tick(84, 114)
  }),
  rotate: () => ({
    b: `<g transform="translate(56 74) rotate(-14)">${page(-26, -40, 52, 80, { n: 3 })}</g>` +
      `<path d="M86 34a34 34 0 1 1-10-10" fill="none" stroke="#FF5A1F" stroke-width="3" stroke-linecap="round"/><path d="m74 36 12-12 5 14Z" fill="#FF5A1F"/>`,
    a: page(30, 30, 52, 86, { n: 4 })
  }),
  watermark: () => ({
    b: page(30, 30, 52, 86, { n: 4 }),
    a: page(30, 30, 52, 86, { n: 4 }) +
      `<g transform="translate(56 78) rotate(-22)"><rect x="-46" y="-12" width="92" height="24" rx="7" fill="#FF5A1F" fill-opacity=".16"/><text x="0" y="5" text-anchor="middle" font-family="${SANS}" font-size="13" font-weight="800" fill="#FF5A1F">DRAFT</text></g>`
  }),
  redact: () => ({
    b: page(30, 30, 52, 86, { n: 4 }),
    a: page(30, 30, 52, 86, { n: 4 }) + `<rect x="38" y="50" width="36" height="9" rx="2" fill="${INK}"/><rect x="38" y="82" width="26" height="9" rx="2" fill="${INK}"/>`
  }),
  sign: () => ({
    b: page(30, 30, 52, 86, { n: 4 }),
    a: page(30, 30, 52, 86, { n: 3 }) + `<path d="M34 102c6-12 10 6 16-4 4-7 8 6 14 1 3-3 7-4 12-3" fill="none" stroke="#0E9F6E" stroke-width="2.6" stroke-linecap="round"/>`
  }),
  pageNumbers: () => ({
    b: page(30, 30, 52, 86, { n: 4 }),
    a: page(30, 30, 52, 86, { n: 4 }) + tx('1', 56, 110, 12, 800, '#FF5A1F', MONO) + `<path d="M40 104h32" stroke="#FF5A1F" stroke-opacity=".35" stroke-width="1.5"/>`
  }),
  pdfInfo: () => ({
    b: page(30, 30, 52, 86, { n: 4 }),
    a: tx('12', 56, 78, 34, 800, '#0E9F6E') + tx('pages', 56, 100, 12, 600, MUTE)
  }),
  photoToFile: () => ({
    b: photo(16, 40, 80, 68),
    a: page(30, 30, 52, 86, { n: 4 })
  }),
  fileToPhoto: () => ({
    b: page(30, 30, 52, 86, { n: 4 }),
    a: photo(16, 40, 80, 68)
  }),
  photosToPage: () => ({
    b: photo(8, 44, 44, 44) + photo(60, 44, 44, 44),
    a: page(30, 24, 52, 98, { n: 3 }) + `<rect x="40" y="42" width="32" height="24" rx="4" fill="#12B886" fill-opacity=".3"/><rect x="40" y="72" width="32" height="24" rx="4" fill="#12B886" fill-opacity=".3"/>`
  }),
  compressPhoto: () => ({
    b: photo(12, 28, 88, 86),
    a: photo(30, 42, 52, 56) + `<path d="M56 116v14M49 123l7 7 7-7" fill="none" stroke="#0E9F6E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
  }),
  convertPhoto: () => ({
    b: photo(16, 40, 80, 68) + chip('PNG', 22, 104, 38, 22, { fill: '#EEF3EF', color: INK, size: 11 }),
    a: photo(16, 30, 80, 64) + chip('WEBP', 32, 102, 48, 24, { fill: '#0E9F6E', size: 11 })
  }),
  resize: () => ({
    b: `<g>${photo(12, 26, 88, 74)}<path d="M10 24h12M10 24v12M102 24H90M102 24v12" stroke="#FF5A1F" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>`,
    a: `${photo(30, 42, 52, 48)}${tx('800×600', 56, 112, 12, 700, '#0E9F6E', MONO)}`
  }),
  photoToCode: () => ({
    b: photo(16, 40, 80, 68),
    a: `<rect x="10" y="34" width="92" height="78" rx="12" fill="#0C1410"/><text x="56" y="62" text-anchor="middle" font-family="${MONO}" font-size="11" font-weight="700" fill="#2EE6A8">iVBORw0K</text><text x="56" y="80" text-anchor="middle" font-family="${MONO}" font-size="11" font-weight="700" fill="#FFFFFF" fill-opacity=".55">GgoAAAAN</text><text x="56" y="98" text-anchor="middle" font-family="${MONO}" font-size="11" font-weight="700" fill="#FF5A1F">SUhEUg…</text>`
  }),
  codeToPhoto: () => ({
    b: `<rect x="10" y="34" width="92" height="78" rx="12" fill="#0C1410"/><text x="56" y="62" text-anchor="middle" font-family="${MONO}" font-size="11" font-weight="700" fill="#2EE6A8">iVBORw0K</text><text x="56" y="80" text-anchor="middle" font-family="${MONO}" font-size="11" font-weight="700" fill="#FFFFFF" fill-opacity=".55">GgoAAAAN</text><text x="56" y="98" text-anchor="middle" font-family="${MONO}" font-size="11" font-weight="700" fill="#FF5A1F">SUhEUg…</text>`,
    a: photo(16, 40, 80, 68)
  }),
  crop: () => ({
    b: `${photo(12, 30, 88, 74)}<path d="M22 20v18h18M90 20H72v18M22 128v-18h18M90 128V110H72" stroke="#FF5A1F" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    a: photo(30, 30, 56, 84)
  }),
  grayscale: () => ({
    b: photo(16, 40, 80, 68),
    a: photo(16, 40, 80, 68, { gray: true })
  }),
  blur: () => ({
    b: photo(16, 40, 80, 68),
    a: photo(16, 40, 80, 68, { blur: true })
  }),
  flip: () => ({
    b: `<g>${photo(16, 40, 80, 68)}<path d="M42 110 54 94l12 16Z" fill="#FF5A1F"/></g>`,
    a: `<g>${photo(16, 40, 80, 68)}<path d="M70 110 58 94 46 110Z" fill="#0E9F6E"/><path d="M56 56v44" stroke="#FF5A1F" stroke-width="2" stroke-dasharray="4 4" stroke-linecap="round"/></g>`
  }),
  circleCrop: () => ({
    b: photo(16, 38, 80, 72),
    a: `<circle cx="56" cy="74" r="36" fill="#12B886"/><circle cx="70" cy="60" r="8" fill="#FF5A1F"/><path d="M26 94 44 70l12 14 8-8 22 22a36 36 0 0 1-60-4Z" fill="#0E9F6E"/><circle cx="56" cy="74" r="36" fill="none" stroke="#0E9F6E" stroke-width="3"/>`
  }),
  favicon: () => ({
    b: `<rect x="28" y="34" width="56" height="56" rx="12" fill="#0E9F6E"/><path d="M42 76 56 48l14 28Z" fill="#ffffff"/>${tx('512', 56, 112, 14, 700, MUTE, MONO)}`,
    a: `<g transform="translate(22 38)">${[0, 1, 2].map((cy) => [0, 1, 2].map((cx) => `<rect x="${cx * 22}" y="${cy * 22}" width="17" height="17" rx="4" fill="${cx === 0 && cy === 0 ? '#0E9F6E' : '#E5EEE8'}"/>`).join('')).join('')}</g>${tx('16×16', 56, 116, 12, 700, '#0E9F6E', MONO)}`
  }),
  colorPick: () => ({
    b: `${photo(12, 34, 88, 74)}<circle cx="68" cy="62" r="8" fill="none" stroke="#FF5A1F" stroke-width="3"/><path d="M68 70v10" stroke="#FF5A1F" stroke-width="3" stroke-linecap="round"/>`,
    a: `<rect x="26" y="34" width="60" height="46" rx="12" fill="#0E9F6E"/>${tx('#0E9F6E', 56, 104, 15, 800, '#0E9F6E', MONO)}`
  }),
  exif: () => ({
    b: `${photo(14, 28, 84, 68)}<circle cx="36" cy="106" r="5" fill="#FF5A1F"/><circle cx="52" cy="106" r="5" fill="#FF5A1F"/><circle cx="68" cy="106" r="5" fill="#FF5A1F"/>`,
    a: `${photo(14, 32, 84, 76)}${tick(84, 112, 0.9)}`
  }),
  passport: () => ({
    b: photo(14, 42, 84, 62),
    a: `<rect x="30" y="24" width="52" height="68" rx="8" fill="#ffffff" stroke="#0E9F6E" stroke-width="2"/><circle cx="56" cy="48" r="10" fill="#12B886"/><path d="M40 78c2-10 8-14 16-14s14 4 16 14Z" fill="#12B886"/><rect x="38" y="98" width="36" height="12" rx="6" fill="#E7F7F0"/>${tx('35×45', 56, 127, 11, 700, '#0E9F6E', MONO)}`
  }),
  palette: () => ({
    b: photo(16, 34, 80, 70),
    a: `<g>${['#0E9F6E', '#12B886', '#2EE6A8', '#FF5A1F'].map((c, i) => `<rect x="${14 + i * 22}" y="48" width="18" height="48" rx="7" fill="${c}"/>`).join('')}</g>${tx('4 colors', 56, 116, 12, 600, MUTE)}`
  }),
  countWords: () => ({
    b: linesAt(16, 34, [78, 64, 80, 50, 70, 40], { gap: 12 }),
    a: tx('128', 56, 78, 34, 800, '#0E9F6E') + tx('words', 56, 100, 12, 600, MUTE)
  }),
  countChars: () => ({
    b: linesAt(16, 34, [78, 62, 80, 54, 68, 44], { gap: 12 }),
    a: tx('512', 56, 78, 34, 800, '#0E9F6E') + tx('characters', 56, 100, 11, 600, MUTE)
  }),
  dedupe: () => ({
    b: [0, 1, 2].map((i) => ln(16, 38 + i * 16, 80, 6, INK, '.34')).join('') + [0, 1].map((i) => ln(16, 86 + i * 16, 80, 6, '#FF5A1F', '.5')).join(''),
    a: [0, 1, 2].map((i) => ln(16, 48 + i * 20, 80, 7, '#0E9F6E', '.65')).join('') + tx('3 unique', 56, 126, 12, 700, '#0E9F6E')
  }),
  sortLines: () => ({
    b: `<g>${[64, 34, 78, 46, 58].map((w, i) => ln(18, 38 + i * 14, w, 7, INK, '.36')).join('')}</g>`,
    a: `<g>${[34, 46, 58, 64, 78].map((w, i) => ln(18, 38 + i * 14, w, 7, '#0E9F6E', '.75')).join('')}</g>`
  }),
  reverse: () => cueBoth('abc', 'cba', { mono: true, aSize: 26 }),
  spaces: () => cueBoth('a  b', 'a b', { mono: true }),
  emptyLines: () => ({
    b: linesAt(16, 32, [70, 0, 60, 0, 74, 0, 52], { gap: 12 }),
    a: linesAt(16, 42, [70, 60, 74, 52], { gap: 14, fill: '#0E9F6E', op: '.7' })
  }),
  lineNumbers: () => ({
    b: linesAt(16, 38, [70, 56, 74, 48], { gap: 14 }),
    a: [1, 2, 3, 4].map((n) => tx(n + '.', 24, 44 + (n - 1) * 14, 11, 700, '#0E9F6E', MONO) + ln(38, 38 + (n - 1) * 14, [54, 44, 56, 38][n - 1], 5, INK, '.35')).join('')
  }),
  shuffle: () => ({
    b: `<g>${[38, 46, 54, 62, 70].map((w, i) => ln(18, 38 + i * 14, w, 7, INK, '.36')).join('')}</g>`,
    a: `<g>${[54, 38, 70, 46, 62].map((w, i) => ln(18, 38 + i * 14, w, 7, '#0E9F6E', '.75')).join('')}</g>`
  }),
  diff: () => ({
    b: `<rect x="10" y="34" width="40" height="78" rx="10" fill="#fff" stroke="#0C1410" stroke-opacity=".1"/>${linesAt(16, 44, [24, 20, 26, 18], { gap: 14 })}<rect x="62" y="34" width="40" height="78" rx="10" fill="#fff" stroke="#0C1410" stroke-opacity=".1"/>${linesAt(68, 44, [24, 26, 16, 22], { gap: 14 })}`,
    a: `${ln(14, 42, 84, 6, '#0E9F6E', '.75')}${ln(14, 60, 60, 6, '#FF5A1F', '.7')}${ln(34, 78, 64, 6, '#0E9F6E', '.75')}${ln(14, 96, 48, 6, '#FF5A1F', '.7')}`
  }),
  replace: () => cueBoth('cat', 'dog', { aSub: 'find & replace' }),
  extractEmails: () => ({
    b: linesAt(12, 36, [84, 70, 86, 60], { gap: 16 }),
    a: `${chip('you@site.com', 8, 52, 96, 28, { fill: '#E7F7F0', color: '#0E9F6E', size: 11, mono: true })}${chip('hi@tool.io', 16, 88, 84, 26, { fill: '#0E9F6E', size: 11, mono: true })}`
  }),
  extractUrls: () => ({
    b: linesAt(12, 36, [84, 70, 86, 60], { gap: 16 }),
    a: `${chip('https://a.co', 8, 50, 92, 28, { fill: '#E7F7F0', color: '#0E9F6E', size: 11, mono: true })}${chip('http://b.dev', 12, 88, 88, 26, { fill: '#0E9F6E', size: 11, mono: true })}`
  }),
  extractNumbers: () => ({
    b: linesAt(12, 36, [84, 70, 86, 60], { gap: 16 }),
    a: tx('42', 56, 66, 26, 800, '#0E9F6E', MONO) + tx('7.5', 56, 94, 26, 800, '#FF5A1F', MONO) + tx('128', 56, 122, 22, 800, '#0E9F6E', MONO)
  }),
  frequency: () => ({
    b: linesAt(12, 36, [84, 66, 78, 58], { gap: 16 }),
    a: barsAt(18, 42, [0.45, 0.85, 0.6, 0.95, 0.35], { w: 11, gap: 5, h: 62 })
  }),
  reading: () => ({
    b: linesAt(12, 34, [84, 74, 86, 68, 80], { gap: 13 }),
    a: `<circle cx="56" cy="60" r="24" fill="none" stroke="#0E9F6E" stroke-width="4"/><path d="M56 46v14l9 6" fill="none" stroke="#0E9F6E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${tx('3 min', 56, 112, 15, 800, '#0E9F6E')}`
  }),
  numWords: () => cueBoth('42', 'forty…', { aSize: 16, bSub: 'number', aSub: 'words' }),
  palindrome: () => ({
    b: cueBoth('level', '').b + tx('level', 56, 108, 12, 600, MUTE),
    a: tx('level', 56, 66, 20, 800, '#0E9F6E', MONO) + tick(56, 100, 1.1)
  }),
  emoji: () => ({
    b: linesAt(14, 44, [64, 72, 54], { gap: 18, h: 8 }) + `<circle cx="88" cy="48" r="8" fill="#FF5A1F"/><circle cx="90" cy="82" r="7" fill="#FFC24A"/>`,
    a: linesAt(14, 44, [64, 72, 54], { gap: 18, h: 8, fill: '#0E9F6E', op: '.7' })
  }),
  jsonPretty: () => ({
    b: `<rect x="8" y="46" width="96" height="42" rx="12" fill="#0C1410"/>${tx('{"a":1,"b":2}', 56, 73, 11, 700, '#2EE6A8', MONO)}`,
    a: `<rect x="10" y="26" width="92" height="92" rx="12" fill="#0C1410"/><text x="20" y="48" font-family="${MONO}" font-size="11" font-weight="700" fill="#2EE6A8">{</text><text x="28" y="66" font-family="${MONO}" font-size="11" font-weight="700" fill="#ffffff">"a": 1,</text><text x="28" y="84" font-family="${MONO}" font-size="11" font-weight="700" fill="#ffffff">"b": 2</text><text x="20" y="102" font-family="${MONO}" font-size="11" font-weight="700" fill="#2EE6A8">}</text>`
  }),
  jsonMini: () => ({
    b: `<rect x="10" y="26" width="92" height="92" rx="12" fill="#0C1410"/><text x="20" y="48" font-family="${MONO}" font-size="11" font-weight="700" fill="#2EE6A8">{</text><text x="28" y="66" font-family="${MONO}" font-size="11" font-weight="700" fill="#ffffff">"a": 1,</text><text x="28" y="84" font-family="${MONO}" font-size="11" font-weight="700" fill="#ffffff">"b": 2</text><text x="20" y="102" font-family="${MONO}" font-size="11" font-weight="700" fill="#2EE6A8">}</text>`,
    a: `<rect x="8" y="46" width="96" height="42" rx="12" fill="#0C1410"/>${tx('{"a":1,"b":2}', 56, 73, 11, 700, '#2EE6A8', MONO)}`
  }),
  jsonCsv: () => ({
    b: `<rect x="8" y="46" width="96" height="42" rx="12" fill="#0C1410"/>${tx('{"a":1}', 56, 73, 12, 700, '#2EE6A8', MONO)}`,
    a: `<rect x="10" y="36" width="92" height="66" rx="10" fill="#fff" stroke="#0E9F6E" stroke-width="2"/><rect x="10" y="36" width="92" height="20" rx="10" fill="#0E9F6E"/><rect x="10" y="46" width="92" height="10" fill="#0E9F6E"/>${ln(22, 44, 20, 5, '#ffffff', '.9')}${ln(56, 44, 20, 5, '#ffffff', '.9')}${ln(22, 68, 24, 5, INK, '.4')}${ln(56, 68, 20, 5, INK, '.4')}${ln(22, 84, 20, 5, INK, '.4')}${ln(56, 84, 24, 5, INK, '.4')}`
  }),
  csvJson: () => ({
    b: `<rect x="10" y="36" width="92" height="66" rx="10" fill="#fff" stroke="#0E9F6E" stroke-width="2"/><rect x="10" y="36" width="92" height="20" rx="10" fill="#0E9F6E"/><rect x="10" y="46" width="92" height="10" fill="#0E9F6E"/>${ln(22, 44, 20, 5, '#ffffff', '.9')}${ln(56, 44, 20, 5, '#ffffff', '.9')}${ln(22, 68, 24, 5, INK, '.4')}${ln(56, 68, 20, 5, INK, '.4')}${ln(22, 84, 20, 5, INK, '.4')}${ln(56, 84, 24, 5, INK, '.4')}`,
    a: `<rect x="8" y="46" width="96" height="42" rx="12" fill="#0C1410"/>${tx('{"a":1}', 56, 73, 12, 700, '#2EE6A8', MONO)}`
  }),
  jsonYaml: () => ({
    b: `<rect x="8" y="46" width="96" height="42" rx="12" fill="#0C1410"/>${tx('{"a":1}', 56, 73, 12, 700, '#2EE6A8', MONO)}`,
    a: `<rect x="10" y="30" width="92" height="86" rx="12" fill="#0C1410"/><text x="20" y="54" font-family="${MONO}" font-size="11" font-weight="700" fill="#2EE6A8">a: 1</text><text x="20" y="76" font-family="${MONO}" font-size="11" font-weight="700" fill="#ffffff" fill-opacity=".75">b:</text><text x="30" y="96" font-family="${MONO}" font-size="11" font-weight="700" fill="#FF5A1F">- two</text>`
  }),
  yamlJson: () => ({
    b: `<rect x="10" y="30" width="92" height="86" rx="12" fill="#0C1410"/><text x="20" y="54" font-family="${MONO}" font-size="11" font-weight="700" fill="#2EE6A8">a: 1</text><text x="20" y="76" font-family="${MONO}" font-size="11" font-weight="700" fill="#ffffff" fill-opacity=".75">b:</text><text x="30" y="96" font-family="${MONO}" font-size="11" font-weight="700" fill="#FF5A1F">- two</text>`,
    a: `<rect x="8" y="46" width="96" height="42" rx="12" fill="#0C1410"/>${tx('{"a":1}', 56, 73, 12, 700, '#2EE6A8', MONO)}`
  }),
  base64Enc: () => cueBoth('Hi', 'SGk=', { mono: true, aSize: 26 }),
  base64Dec: () => cueBoth('SGk=', 'Hi', { mono: true, bSize: 26 }),
  urlEnc: () => cueBoth('a b', 'a%20b', { mono: true }),
  urlDec: () => cueBoth('a%20b', 'a b', { mono: true }),
  hash: () => ({
    b: cueBoth('abc', '').b + tx('abc', 56, 108, 12, 600, MUTE, MONO),
    a: `<text x="24" y="54" font-family="${MONO}" font-size="11" font-weight="700" fill="#0E9F6E">8f14e45f</text><text x="24" y="72" font-family="${MONO}" font-size="11" font-weight="700" fill="#0E9F6E" fill-opacity=".8">cee701f8</text><text x="24" y="90" font-family="${MONO}" font-size="11" font-weight="700" fill="#0E9F6E" fill-opacity=".6">691a3b7c</text><text x="24" y="108" font-family="${MONO}" font-size="11" font-weight="700" fill="#FF5A1F">d2c8…</text>`
  }),
  regex: () => ({
    b: tx('/^\\d+$/', 56, 76, 14, 800, INK, MONO) + tx('pattern', 56, 100, 11, 600, MUTE),
    a: `${chip('123', 14, 48, 40, 28, { fill: '#0E9F6E', size: 13, mono: true })}${chip('45', 60, 48, 34, 28, { fill: '#E7F7F0', color: '#0E9F6E', size: 13, mono: true })}${tick(56, 104, 1)}`
  }),
  jwt: () => ({
    b: `<rect x="6" y="54" width="100" height="36" rx="12" fill="#0C1410"/>${tx('eyJhbGci…', 56, 77, 10, 700, '#2EE6A8', MONO)}`,
    a: `${chip('header', 14, 34, 84, 26, { fill: '#0E9F6E', size: 11 })}${chip('payload', 14, 66, 84, 26, { fill: '#12B886', size: 11 })}${chip('signature', 14, 98, 84, 26, { fill: '#FF5A1F', size: 11 })}`
  }),
  timestamp: () => cueBoth('1700000000', '2023-11-14', { mono: true }),
  colorConv: () => ({
    b: `<rect x="26" y="30" width="60" height="60" rx="14" fill="#0E9F6E"/>${tx('rgb(14,159,110)', 56, 110, 9, 700, MUTE, MONO)}`,
    a: `${tx('#0E9F6E', 56, 66, 17, 800, '#0E9F6E', MONO)}${tx('hsl(160 84% 35%)', 56, 92, 9, 700, MUTE, MONO)}`
  }),
  contrast: () => ({
    b: `<circle cx="42" cy="68" r="26" fill="#0C1410"/><circle cx="70" cy="68" r="26" fill="#ffffff" stroke="#0C1410" stroke-opacity=".2"/>`,
    a: `${chip('AA', 28, 44, 56, 36, { fill: '#0E9F6E', size: 18 })}${tx('4.8 : 1', 56, 108, 14, 800, '#0E9F6E', MONO)}`
  }),
  markdown: () => ({
    b: tx('# Title', 56, 70, 17, 800, INK, MONO) + linesAt(26, 88, [60, 40], { gap: 12 }),
    a: `<rect x="14" y="40" width="84" height="16" rx="6" fill="#0E9F6E"/>${linesAt(18, 72, [76, 62, 70], { gap: 14, fill: INK, op: '.35' })}`
  }),
  escapeHtml: () => cueBoth('<b>', '&lt;b&gt;', { mono: true, aSize: 15 }),
  urlParse: () => ({
    b: `<rect x="8" y="50" width="96" height="32" rx="10" fill="#fff" stroke="#0E9F6E" stroke-width="2"/>${tx('a.co/p?id=1', 56, 71, 10, 700, INK, MONO)}`,
    a: `${chip('host', 12, 32, 88, 24, { fill: '#0E9F6E', size: 11 })}${chip('/p', 12, 62, 88, 24, { fill: '#12B886', size: 11, mono: true })}${chip('id=1', 12, 92, 88, 24, { fill: '#FF5A1F', size: 11, mono: true })}`
  }),
  uuid: () => ({
    b: `<g>${[0, 1, 2, 3].map((i) => `<circle cx="${26 + i * 20}" cy="72" r="7" fill="#0E9F6E" fill-opacity="${0.3 + i * 0.18}"/>`).join('')}</g>`,
    a: `<text x="56" y="58" text-anchor="middle" font-family="${MONO}" font-size="11" font-weight="700" fill="#0E9F6E">550e8400-e29b</text><text x="56" y="78" text-anchor="middle" font-family="${MONO}" font-size="11" font-weight="700" fill="#0E9F6E">-41d4-a716-</text><text x="56" y="98" text-anchor="middle" font-family="${MONO}" font-size="11" font-weight="700" fill="#FF5A1F">446655440000</text>`
  }),
  totp: () => ({
    b: `<rect x="38" y="24" width="36" height="76" rx="10" fill="#fff" stroke="#0E9F6E" stroke-width="2.4"/><rect x="44" y="36" width="24" height="42" rx="5" fill="#E7F7F0"/>${ln(48, 86, 16, 4, '#0E9F6E', '.6')}`,
    a: `${tx('482 913', 56, 72, 22, 800, '#0E9F6E', MONO)}<circle cx="56" cy="102" r="13" fill="none" stroke="#FF5A1F" stroke-width="3" stroke-dasharray="66 16"/>`
  }),
  cron: () => ({
    b: `<circle cx="56" cy="72" r="32" fill="none" stroke="#0E9F6E" stroke-width="3.4"/><path d="M56 52v20l13 8" fill="none" stroke="#0E9F6E" stroke-width="3.4" stroke-linecap="round"/><path d="M92 36v10M88 41h8" stroke="#FF5A1F" stroke-width="3" stroke-linecap="round"/>`,
    a: `${tx('*/5 * * * *', 56, 58, 11, 700, '#0E9F6E', MONO)}${linesAt(22, 76, [68, 52], { gap: 14 })}`
  }),
  unit: (b, a) => cueBoth(b, a, { aSize: 20 }),
  percent: () => ({
    b: tx('200', 56, 66, 28, 800, INK) + tx('of 25%', 56, 92, 12, 600, MUTE),
    a: tx('50', 56, 78, 34, 800, '#0E9F6E') + tx('result', 56, 102, 12, 600, MUTE)
  }),
  age: () => ({
    b: `<rect x="16" y="30" width="80" height="82" rx="14" fill="#fff" stroke="#0E9F6E" stroke-width="2.4"/><rect x="16" y="30" width="80" height="24" rx="14" fill="#0E9F6E"/><rect x="16" y="44" width="80" height="10" fill="#0E9F6E"/>${tx('today', 56, 47, 10, 700, '#ffffff')}${[0, 1, 2, 3, 4, 5].map((i) => tx(String(i * 5 + 3), 28 + (i % 3) * 24, 74 + Math.floor(i / 3) * 20, 10, 600, INK)).join('')}`,
    a: tx('27', 56, 76, 38, 800, '#0E9F6E') + tx('years old', 56, 102, 12, 600, MUTE)
  }),
  bmi: () => ({
    b: `<path d="M22 108a34 34 0 0 1 68 0" fill="none" stroke="#0C1410" stroke-opacity=".18" stroke-width="10" stroke-linecap="round"/><path d="M22 108a34 34 0 0 1 68 0" fill="none" stroke="#0E9F6E" stroke-width="10" stroke-linecap="round" stroke-dasharray="72 120"/><path d="M56 108 80 84" stroke="#FF5A1F" stroke-width="4" stroke-linecap="round"/><circle cx="56" cy="108" r="5" fill="#FF5A1F"/>`,
    a: tx('22.4', 56, 76, 32, 800, '#0E9F6E') + chip('Normal', 26, 92, 60, 24, { fill: '#0E9F6E', size: 11 })
  }),
  loan: () => ({
    b: tx('$100k', 56, 72, 24, 800, INK) + tx('10 yrs · 5%', 56, 96, 11, 600, MUTE),
    a: tx('$1,060', 56, 68, 21, 800, '#0E9F6E') + tx('per month', 56, 96, 12, 600, MUTE)
  }),
  dateDiff: () => ({
    b: `<g transform="translate(6 38)"><rect x="0" y="0" width="46" height="62" rx="10" fill="#fff" stroke="#0E9F6E" stroke-width="2.2"/><rect x="0" y="0" width="46" height="16" rx="10" fill="#0E9F6E"/><rect x="0" y="9" width="46" height="7" fill="#0E9F6E"/>${tx('12', 23, 44, 15, 800, INK)}</g><g transform="translate(60 38)"><rect x="0" y="0" width="46" height="62" rx="10" fill="#fff" stroke="#0E9F6E" stroke-width="2.2"/><rect x="0" y="0" width="46" height="16" rx="10" fill="#0E9F6E"/><rect x="0" y="9" width="46" height="7" fill="#0E9F6E"/>${tx('26', 23, 44, 15, 800, INK)}</g>`,
    a: tx('14', 56, 76, 38, 800, '#0E9F6E') + tx('days', 56, 102, 12, 600, MUTE)
  }),
  discount: () => ({
    b: tx('$80', 56, 74, 28, 800, INK) + `<path d="M30 92h52" stroke="#FF5A1F" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 5"/>`,
    a: tx('$60', 56, 72, 30, 800, '#0E9F6E') + chip('-25%', 30, 84, 52, 24, { fill: '#FF5A1F', size: 12 })
  }),
  tip: () => ({
    b: tx('$40', 56, 74, 28, 800, INK) + tx('bill', 56, 98, 12, 600, MUTE),
    a: tx('$48', 56, 72, 30, 800, '#0E9F6E') + tx('+ $8 tip', 56, 98, 12, 600, MUTE)
  }),
  compound: () => ({
    b: tx('$1,000', 56, 72, 19, 800, INK) + tx('5% · 10 yrs', 56, 96, 11, 600, MUTE),
    a: tx('$1,629', 56, 72, 21, 800, '#0E9F6E') + tx('future value', 56, 96, 11, 600, MUTE)
  }),
  gpa: () => ({
    b: tx('A  B+  A', 56, 74, 15, 800, INK, MONO) + tx('grades', 56, 98, 11, 600, MUTE),
    a: tx('3.6', 56, 76, 34, 800, '#0E9F6E') + tx('GPA', 56, 102, 12, 600, MUTE)
  }),
  aspect: () => ({
    b: `<rect x="22" y="34" width="68" height="52" rx="8" fill="none" stroke="#0E9F6E" stroke-width="2.6" stroke-dasharray="6 4"/>${tx('1920×1080', 56, 108, 11, 700, MUTE, MONO)}`,
    a: `<rect x="14" y="42" width="84" height="47" rx="8" fill="#12B886" fill-opacity=".28" stroke="#0E9F6E" stroke-width="2.6"/>${tx('16 : 9', 56, 71, 16, 800, '#0E9F6E', MONO)}`
  }),
  jalali: () => ({
    b: tx('2026-12-31', 56, 74, 12, 700, INK, MONO) + tx('Gregorian', 56, 98, 11, 600, MUTE),
    a: tx('1405/10/10', 56, 74, 12, 700, '#0E9F6E', MONO) + tx('Jalali', 56, 98, 11, 600, MUTE)
  }),
  roman: () => cueBoth('42', 'XLII', { bSize: 26, aSize: 20 }),
  sqrt: () => cueBoth('√144', '12', { mono: true, bSize: 20, aSize: 28 }),
  meta: () => ({
    b: `<rect x="8" y="46" width="96" height="30" rx="9" fill="#fff" stroke="#0E9F6E" stroke-width="2"/>${tx('<title>', 56, 66, 11, 700, INK, MONO)}`,
    a: `${chip('<title>', 10, 34, 92, 24, { fill: '#0E9F6E', size: 11, mono: true })}${chip('<meta>', 10, 64, 92, 24, { fill: '#12B886', size: 11, mono: true })}${chip('<link>', 10, 94, 92, 24, { fill: '#FF5A1F', size: 11, mono: true })}`
  }),
  robots: () => ({
    b: `<rect x="34" y="34" width="44" height="34" rx="9" fill="#0E9F6E"/><circle cx="47" cy="50" r="4" fill="#fff"/><circle cx="65" cy="50" r="4" fill="#fff"/><path d="M56 34V22M50 22h12" stroke="#0E9F6E" stroke-width="3" stroke-linecap="round"/>${ln(38, 78, 36, 7, '#0E9F6E', '.35')}<rect x="28" y="92" width="56" height="16" rx="8" fill="#E7F7F0"/>`,
    a: `<rect x="10" y="26" width="92" height="92" rx="12" fill="#0C1410"/><text x="20" y="48" font-family="${MONO}" font-size="10" font-weight="700" fill="#2EE6A8">User-agent: *</text><text x="20" y="68" font-family="${MONO}" font-size="10" font-weight="700" fill="#ffffff">Allow: /</text><text x="20" y="88" font-family="${MONO}" font-size="10" font-weight="700" fill="#FF5A1F">Disallow: /admin</text>`
  }),
  sitemap: () => ({
    b: `<rect x="40" y="26" width="32" height="28" rx="7" fill="#0E9F6E"/><path d="M42 42 36 62h40l-6-20" fill="none" stroke="#0E9F6E" stroke-width="2"/>`,
    a: `<path d="M56 48v18M28 66v14M56 66v14M84 66v14M28 66h56" fill="none" stroke="#0E9F6E" stroke-width="2.4" stroke-linecap="round"/><rect x="42" y="24" width="28" height="24" rx="6" fill="#0E9F6E"/><rect x="16" y="80" width="24" height="22" rx="6" fill="#12B886"/><rect x="44" y="80" width="24" height="22" rx="6" fill="#FF5A1F"/><rect x="72" y="80" width="24" height="22" rx="6" fill="#12B886"/>`
  }),
  og: () => ({
    b: `<rect x="8" y="46" width="96" height="30" rx="9" fill="#fff" stroke="#0E9F6E" stroke-width="2"/>${tx('yoursite.com', 56, 66, 11, 700, INK, MONO)}`,
    a: `<rect x="8" y="26" width="96" height="70" rx="12" fill="#fff" stroke="#0E9F6E" stroke-width="2"/>${photo(16, 34, 80, 36)}${ln(16, 78, 56, 6, INK, '.45')}${ln(16, 88, 38, 5, INK, '.28')}`
  }),
  utm: () => ({
    b: `<rect x="8" y="50" width="96" height="32" rx="10" fill="#fff" stroke="#0E9F6E" stroke-width="2"/>${tx('a.co', 56, 71, 12, 700, INK, MONO)}`,
    a: `<text x="56" y="42" text-anchor="middle" font-family="${MONO}" font-size="9" font-weight="700" fill="#0E9F6E">a.co/?</text><text x="56" y="60" text-anchor="middle" font-family="${MONO}" font-size="9" font-weight="700" fill="#0E9F6E">utm_source=</text><text x="56" y="78" text-anchor="middle" font-family="${MONO}" font-size="9" font-weight="700" fill="#FF5A1F">newsletter</text><text x="56" y="96" text-anchor="middle" font-family="${MONO}" font-size="9" font-weight="700" fill="#0E9F6E">&amp;utm_medium=</text><text x="56" y="114" text-anchor="middle" font-family="${MONO}" font-size="9" font-weight="700" fill="#0E9F6E">email</text>`
  }),
  redirect: () => ({
    b: `<rect x="8" y="46" width="96" height="32" rx="10" fill="#fff" stroke="#0E9F6E" stroke-width="2"/>${tx('/old-page', 56, 67, 11, 700, INK, MONO)}`,
    a: `<path d="M30 46h40M62 38l8 8-8 8" fill="none" stroke="#FF5A1F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="8" y="70" width="96" height="32" rx="10" fill="#0E9F6E"/>${tx('/new-page', 56, 91, 11, 700, '#fff', MONO)}`
  }),
  invoice: () => ({
    b: page(32, 30, 48, 84, { n: 3 }),
    a: page(26, 24, 48, 84, { n: 3 }) + chip('$420', 64, 86, 44, 26, { fill: '#FF5A1F', size: 12 }) + tick(74, 40, 0.9)
  }),
  dmarc: () => ({
    b: `<path d="M56 22 30 32v26c0 18 12 32 26 38 14-6 26-20 26-38V32L56 22Z" fill="#fff" stroke="#0E9F6E" stroke-width="2.6"/><path d="m46 68 7 7 13-15" fill="none" stroke="#0E9F6E" stroke-width="3" stroke-dasharray="3 4" stroke-linecap="round"/>`,
    a: `<path d="M56 22 30 32v26c0 18 12 32 26 38 14-6 26-20 26-38V32L56 22Z" fill="#E7F7F0" stroke="#0E9F6E" stroke-width="2.6"/><path d="m45 66 8 8 14-16" fill="none" stroke="#0E9F6E" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>${tx('v=DMARC1', 56, 124, 10, 700, '#0E9F6E', MONO)}`
  }),
  spf: () => ({
    b: `<circle cx="56" cy="56" r="24" fill="none" stroke="#0E9F6E" stroke-width="3" stroke-dasharray="4 5"/>${tx('DNS', 56, 61, 12, 800, '#0E9F6E', MONO)}`,
    a: `${tick(56, 50, 1.3)}<text x="56" y="98" text-anchor="middle" font-family="${MONO}" font-size="11" font-weight="700" fill="#0E9F6E">v=spf1 ~all</text>`
  }),
  design: () => ({
    b: `<g>${['#0E9F6E', '#12B886', '#FF5A1F'].map((c, i) => `<rect x="${16 + i * 28}" y="36" width="22" height="22" rx="6" fill="${c}"/>`).join('')}</g>${tx('Aa', 40, 98, 30, 800, INK)}${linesAt(68, 84, [28, 22], { gap: 12 })}`,
    a: `<g>${['#0E9F6E', '#12B886', '#2EE6A8', '#FF5A1F'].map((c, i) => `<rect x="${14 + i * 22}" y="36" width="18" height="22" rx="6" fill="${c}"/>`).join('')}</g>${tx('Aa', 38, 100, 30, 800, '#0E9F6E')}${linesAt(68, 86, [30, 22], { gap: 12, fill: '#0E9F6E', op: '.55' })}${tx('tokens', 56, 124, 11, 600, MUTE)}`
  }),
  checklist: () => ({
    b: `<g>${[0, 1, 2].map((i) => `<rect x="16" y="${38 + i * 24}" width="16" height="16" rx="5" fill="none" stroke="${INK}" stroke-opacity=".35" stroke-width="2"/>${ln(40, 44 + i * 24, [52, 42, 58][i], 6)}`).join('')}</g>`,
    a: `<g>${[0, 1, 2].map((i) => `<rect x="16" y="${38 + i * 24}" width="16" height="16" rx="5" fill="#0E9F6E"/><path d="m19 ${46 + i * 24} 3.5 3.5 6-7" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>${ln(40, 44 + i * 24, [52, 42, 58][i], 6, '#0E9F6E', '.6')}`).join('')}</g>`
  }),
  password: () => ({
    b: `<rect x="32" y="54" width="48" height="38" rx="10" fill="#0E9F6E"/><path d="M40 54V42a16 16 0 0 1 32 0v12" fill="none" stroke="#0E9F6E" stroke-width="6" stroke-linecap="round"/><circle cx="56" cy="72" r="6" fill="#fff"/><rect x="54" y="74" width="4" height="10" rx="2" fill="#fff"/>`,
    a: `${tx('xK9#p2', 56, 66, 22, 800, '#0E9F6E', MONO)}<g>${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${22 + i * 14}" cy="94" r="4.5" fill="${i < 4 ? '#0E9F6E' : '#FF5A1F'}"/>`).join('')}</g>`
  }),
  qr: () => ({
    b: `<rect x="8" y="48" width="96" height="32" rx="10" fill="#fff" stroke="#0E9F6E" stroke-width="2"/>${tx('a.co/link', 56, 69, 11, 700, INK, MONO)}`,
    a: qrArt(28, 26, 56)
  }),
  lorem: () => ({
    b: tx('Lorem', 56, 72, 22, 800, INK) + tx('ipsum', 56, 96, 14, 600, MUTE),
    a: linesAt(14, 34, [84, 72, 84, 64, 80, 52], { gap: 12, fill: '#0E9F6E', op: '.5' })
  }),
  randomNum: () => ({
    b: `<rect x="26" y="36" width="60" height="60" rx="14" fill="#fff" stroke="#0E9F6E" stroke-width="2.6"/><g>${[0, 1, 2, 3].map((i) => `<circle cx="${42 + (i % 2) * 28}" cy="${52 + Math.floor(i / 2) * 28}" r="5" fill="#0E9F6E"/>`).join('')}</g>`,
    a: tx('7', 56, 100, 62, 800, '#0E9F6E') + tx('1 – 10', 56, 124, 11, 600, MUTE)
  }),
  coin: () => ({
    b: `<circle cx="56" cy="70" r="30" fill="#FFC24A" stroke="#E39E10" stroke-width="3"/><circle cx="56" cy="70" r="22" fill="none" stroke="#E39E10" stroke-width="2" stroke-opacity=".55"/>${tx('$', 56, 81, 28, 800, '#8A5A00')}`,
    a: `<g transform="translate(56 70)"><ellipse cx="0" cy="0" rx="12" ry="32" fill="#FFC24A" stroke="#E39E10" stroke-width="3"/><ellipse cx="0" cy="0" rx="5" ry="20" fill="none" stroke="#E39E10" stroke-width="2" stroke-opacity=".55"/></g>${tx('Heads', 56, 124, 12, 700, '#0E9F6E')}`
  }),
  dice: () => ({
    b: `<rect x="30" y="34" width="56" height="56" rx="14" fill="#fff" stroke="#0E9F6E" stroke-width="2.6"/><g>${[[44, 48], [56, 61], [68, 76]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#0E9F6E"/>`).join('')}</g>`,
    a: `<rect x="26" y="30" width="60" height="60" rx="14" fill="#0E9F6E"/><g>${[[42, 46], [70, 46], [56, 60], [42, 74], [70, 74]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`).join('')}</g>${tx('rolled 5', 56, 116, 12, 700, '#0E9F6E')}`
  }),
  picker: () => ({
    b: `<g>${[0, 1, 2, 3].map((i) => ln(16, 38 + i * 18, [70, 54, 76, 62][i], 8, INK, '.3')).join('')}</g>`,
    a: `<g>${[0, 1, 2, 3].map((i) => ln(16, 38 + i * 18, [70, 54, 76, 62][i], 8, i === 2 ? '#0E9F6E' : INK, i === 2 ? '.95' : '.25')).join('')}</g>${tick(82, 108, 0.9)}`
  }),
  strength: () => ({
    b: `<rect x="32" y="44" width="48" height="38" rx="10" fill="#0E9F6E"/><path d="M40 44V32a16 16 0 0 1 32 0v12" fill="none" stroke="#0E9F6E" stroke-width="6" stroke-linecap="round"/><circle cx="56" cy="62" r="6" fill="#fff"/>`,
    a: `<g>${[0, 1, 2, 3].map((i) => `<rect x="${14 + i * 22}" y="46" width="16" height="32" rx="6" fill="${i < 3 ? '#0E9F6E' : '#DCE7E0'}"/>`).join('')}</g>${tx('Strong', 56, 108, 15, 800, '#0E9F6E')}`
  }),
  team: () => ({
    b: `<g>${[[34, 48], [78, 48], [34, 86], [78, 86]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="#0E9F6E" fill-opacity=".35"/>`).join('')}</g>`,
    a: `<circle cx="40" cy="62" r="24" fill="#E7F7F0" stroke="#0E9F6E" stroke-width="2"/><circle cx="40" cy="54" r="7" fill="#0E9F6E"/><path d="M28 74c2-8 6-11 12-11s10 3 12 11Z" fill="#0E9F6E"/><circle cx="76" cy="84" r="24" fill="#FFF1EA" stroke="#FF5A1F" stroke-width="2"/><circle cx="76" cy="76" r="7" fill="#FF5A1F"/><path d="M64 96c2-8 6-11 12-11s10 3 12 11Z" fill="#FF5A1F"/>`
  }),
  lineBreak: () => ({
    b: linesAt(14, 36, [80, 72, 84, 62, 76], { gap: 13 }),
    a: `<rect x="12" y="46" width="88" height="30" rx="10" fill="#E7F7F0"/>${ln(20, 58, 72, 6, '#0E9F6E', '.6')}${ln(20, 92, 54, 6, '#0E9F6E', '.4')}`
  }),
  punctuation: () => ({
    b: tx('Hi, there!', 56, 62, 15, 800, INK) + tx('“quoted”…', 56, 90, 15, 800, INK),
    a: tx('Hi there', 56, 62, 16, 800, '#0E9F6E') + tx('quoted', 56, 90, 16, 800, '#0E9F6E')
  }),
  wordFreq: () => ({
    b: linesAt(16, 36, [78, 64, 80, 52], { gap: 15 }),
    a: `${tx('the', 26, 54, 11, 700, '#0E9F6E', MONO)}${ln(46, 46, 52, 8, '#0E9F6E', '.8')}${tx('and', 26, 78, 11, 700, '#0E9F6E', MONO)}${ln(46, 70, 38, 8, '#12B886', '.8')}${tx('for', 26, 102, 11, 700, '#FF5A1F', MONO)}${ln(46, 94, 24, 8, '#FF5A1F', '.8')}`
  }),
  swapArrows: () => ({
    b: `<rect x="10" y="34" width="92" height="28" rx="10" fill="#fff" stroke="#0E9F6E" stroke-width="2"/>${tx('1 km', 56, 53, 13, 800, INK, MONO)}${ln(30, 88, 52, 8, '#0E9F6E', '.35')}`,
    a: `<rect x="10" y="40" width="92" height="28" rx="10" fill="#0E9F6E"/>${tx('0.62 mi', 56, 59, 13, 800, '#fff', MONO)}<path d="M56 78v14M48 85l8 8 8-8" fill="none" stroke="#FF5A1F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
  })
};

/* ------------------------------------------- icon library (24 grid) ------------------------------------------- */

const ICONS = {
  merge: '<path d="M8 4h6l4 4v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="M14 4v4h4"/><path d="M12 11v6M9 14h6"/>',
  split: '<circle cx="6" cy="7" r="2.5"/><circle cx="6" cy="17" r="2.5"/><path d="M8 8.5 20 17M8 15.5 20 7"/>',
  compress: '<path d="M4 9V5a1 1 0 0 1 1-1h4M20 9V5a1 1 0 0 0-1-1h-4M4 15v4a1 1 0 0 0 1 1h4M20 15v4a1 1 0 0 1-1 1h-4"/><path d="M9 12h2.5M13 12h2.5M10 10l-2 2 2 2M14 14l2-2-2-2"/>',
  page: '<path d="M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M14 3v4h4"/><path d="M9 12h6M9 16h4"/>',
  photo: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.6"/><path d="m21 15-4.5-4.5L9 18"/>',
  text: '<path d="M4 6h16M4 11h12M4 16h14M4 21h9"/>',
  braces: '<path d="M9 4c-2 0-3 1-3 3v2c0 1.6-.7 2.4-2 3 1.3.6 2 1.4 2 3v2c0 2 1 3 3 3M15 4c2 0 3 1 3 3v2c0 1.6.7 2.4 2 3-1.3.6-2 1.4-2 3v2c0 2-1 3-3 3"/>',
  hash: '<path d="M5 9h14M5 15h14M10 4 8 20M16 4l-2 16"/>',
  lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15" r="1.2"/>',
  qr: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.6 0l3-3a4 4 0 0 0-5.6-5.6l-1.5 1.5"/><path d="M14 10a4 4 0 0 0-5.6 0l-3 3a4 4 0 0 0 5.6 5.6l1.5-1.5"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/><path d="M8 14h2M14 14h2M8 17h2"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.4 2.6 3.7 5.6 3.7 9s-1.3 6.4-3.7 9c-2.4-2.6-3.7-5.6-3.7-9S9.6 5.6 12 3Z"/>',
  ruler: '<path d="m4 15 11-11 5 5L9 20H4v-5Z"/><path d="m8 11 2 2M11 8l2 2M14 5l2 2"/>',
  thermo: '<path d="M10 14V6a2 2 0 1 1 4 0v8a4 4 0 1 1-4 0Z"/><path d="M12 10v6"/>',
  dollar: '<circle cx="12" cy="12" r="9"/><path d="M14.5 9.2c-.6-1-1.5-1.5-2.6-1.5-1.7 0-2.8.9-2.8 2.2 0 1.4 1.2 1.9 2.9 2.3 1.8.4 2.8 1 2.8 2.4 0 1.5-1.3 2.4-3 2.4-1.3 0-2.3-.5-2.9-1.5M12 5.5v13"/>',
  percent: '<path d="m6 18 12-12"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/>',
  shield: '<path d="M12 3 5 6v6c0 4.2 2.9 7.6 7 9 4.1-1.4 7-4.8 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  tag: '<path d="M4 11V5a1 1 0 0 1 1-1h6l9 9-7 7-9-9Z"/><circle cx="8" cy="8" r="1.3"/>',
  wand: '<path d="M5 19 16 8M14 4l1 2.2L17.5 7 15 8l-1 2.2L13 8l-2.5-1L13 6.2 14 4ZM19 12l.6 1.4L21 14l-1.4.6L19 16l-.6-1.4L17 14l1.4-.6L19 12Z"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v4h-4"/>',
  crop: '<path d="M6 3v13a1 1 0 0 0 1 1h14M3 6h13a1 1 0 0 1 1 1v14"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="2.8"/>',
  type: '<path d="M5 6h14M12 6v13M9 19h6"/>',
  grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2"/><circle cx="15" cy="15" r="1.2"/><circle cx="15" cy="9" r="1.2"/><circle cx="9" cy="15" r="1.2"/>',
  sliders: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/>',
  sparkle: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3ZM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/>',
  swap: '<path d="M4 8h14l-3-3M20 16H6l3 3"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  molecule: '<circle cx="12" cy="12" r="2.4"/><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><circle cx="5" cy="18" r="2"/><path d="m10.3 10.2-3.6-2.9M13.7 10.2l3.6-2.9M13.7 13.8l3.6 2.9M10.3 13.8l-3.6 2.9"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/>',
  bolt: '<path d="M13 2 5 13h5l-1 9 8-11h-5l1-9Z"/>'
};

/* ------------------------------------------- tool list ------------------------------------------- */

const cue = (name, ...args) => CUE[name](...args);

const TOOLS = [
  /* PDF */
  ['merge-pdf', 'pdf', 'merge', 'Merge PDF', 'merge'],
  ['split-pdf', 'pdf', 'split', 'Split PDF', 'split'],
  ['compress-pdf', 'pdf', 'compress', 'Compress PDF', 'compressDoc'],
  ['pdf-to-jpg', 'pdf', 'photo', 'PDF to JPG', 'fileToPhoto'],
  ['pdf-to-text', 'pdf', 'type', 'PDF to Text', 'fileToPhoto'],
  ['images-to-pdf', 'pdf', 'merge', 'Images to PDF', 'photosToPage'],
  ['rotate-pdf', 'pdf', 'refresh', 'Rotate PDF', 'rotate'],
  ['watermark-pdf', 'pdf', 'tag', 'Watermark PDF', 'watermark'],
  ['redact-pdf', 'pdf', 'shield', 'Redact PDF', 'redact'],
  ['sign-pdf', 'pdf', 'type', 'Sign PDF', 'sign'],
  ['pdf-info', 'pdf', 'search', 'PDF Info', 'pdfInfo'],
  ['delete-pdf-pages', 'pdf', 'page', 'Delete PDF Pages', 'deletePages'],
  ['extract-pdf-pages', 'pdf', 'split', 'Extract PDF Pages', 'extractPages'],
  ['add-page-numbers-pdf', 'pdf', 'list', 'Add Page Numbers to PDF', 'pageNumbers'],

  /* IMAGE */
  ['compress-image', 'image', 'compress', 'Compress Image', 'compressPhoto'],
  ['convert-image', 'image', 'swap', 'Image Converter', 'convertPhoto'],
  ['resize-image', 'image', 'crop', 'Resize Image', 'resize'],
  ['image-to-base64', 'image', 'photo', 'Image to Base64', 'photoToCode'],
  ['base64-to-image', 'image', 'code', 'Base64 to Image', 'codeToPhoto'],
  ['crop-image', 'image', 'crop', 'Crop Image', 'crop'],
  ['grayscale-image', 'image', 'photo', 'Grayscale Image', 'grayscale'],
  ['blur-image', 'image', 'photo', 'Blur Image', 'blur'],
  ['rotate-image', 'image', 'refresh', 'Rotate Image', 'rotate'],
  ['flip-image', 'image', 'swap', 'Flip Image', 'flip'],
  ['watermark-image', 'image', 'tag', 'Watermark Image', 'watermark'],
  ['circle-crop-image', 'image', 'crop', 'Circle Crop Image', 'circleCrop'],
  ['favicon-generator', 'image', 'grid', 'Favicon Generator', 'favicon'],
  ['color-picker-image', 'image', 'eye', 'Image Color Picker', 'colorPick'],
  ['remove-exif-metadata', 'image', 'shield', 'EXIF Viewer & Metadata Remover', 'exif'],
  ['resize-image-to-kb', 'image', 'compress', 'Resize Image to KB', 'compressPhoto'],
  ['passport-photo-maker', 'image', 'user', 'Passport Photo Maker', 'passport'],
  ['image-palette-generator', 'image', 'sliders', 'Image Palette Extractor', 'palette'],

  /* TEXT */
  ['word-counter', 'text', 'text', 'Word Counter', 'countWords'],
  ['character-counter', 'text', 'text', 'Character Counter', 'countChars'],
  ['uppercase-converter', 'text', 'type', 'Uppercase Converter', ['txt', 'hello', 'HELLO']],
  ['lowercase-converter', 'text', 'type', 'Lowercase Converter', ['txt', 'HELLO', 'hello']],
  ['title-case-converter', 'text', 'type', 'Title Case Converter', ['txt', 'hello world', 'Hello World', { aSize: 15 }]],
  ['remove-duplicate-lines', 'text', 'list', 'Remove Duplicate Lines', 'dedupe'],
  ['sort-lines', 'text', 'list', 'Sort Lines', 'sortLines'],
  ['reverse-text', 'text', 'swap', 'Reverse Text', 'reverse'],
  ['remove-extra-spaces', 'text', 'text', 'Remove Extra Spaces', 'spaces'],
  ['remove-empty-lines', 'text', 'list', 'Remove Empty Lines', 'emptyLines'],
  ['add-line-numbers', 'text', 'list', 'Add Line Numbers', 'lineNumbers'],
  ['shuffle-lines', 'text', 'list', 'Shuffle Lines', 'shuffle'],
  ['text-diff', 'text', 'codes', 'Text Diff Checker', 'diff'],
  ['find-and-replace', 'text', 'search', 'Find and Replace Text', 'replace'],
  ['extract-emails', 'text', 'mail', 'Extract Emails', 'extractEmails'],
  ['extract-urls', 'text', 'link', 'Extract URLs', 'extractUrls'],
  ['extract-numbers', 'text', 'hash', 'Extract Numbers', 'extractNumbers'],
  ['word-frequency', 'text', 'list', 'Word Frequency Counter', 'wordFreq'],
  ['reading-time-calculator', 'text', 'clock', 'Reading Time Calculator', 'reading'],
  ['numbers-to-words', 'text', 'type', 'Numbers to Words Converter', 'numWords'],
  ['palindrome-checker', 'text', 'check', 'Palindrome Checker', 'palindrome'],
  ['emoji-remover', 'text', 'text', 'Emoji Remover', 'emoji'],
  ['remove-line-breaks', 'text', 'list', 'Remove Line Breaks', 'lineBreak'],
  ['remove-punctuation', 'text', 'text', 'Remove Punctuation', 'punctuation'],

  /* DEV */
  ['json-formatter', 'dev', 'braces', 'JSON Formatter', 'jsonPretty'],
  ['json-minifier', 'dev', 'braces', 'JSON Minifier', 'jsonMini'],
  ['json-to-csv', 'dev', 'grid', 'JSON to CSV', 'jsonCsv'],
  ['csv-to-json', 'dev', 'braces', 'CSV to JSON', 'csvJson'],
  ['json-to-yaml', 'dev', 'braces', 'JSON to YAML', 'jsonYaml'],
  ['yaml-to-json', 'dev', 'braces', 'YAML to JSON', 'yamlJson'],
  ['base64-encoder', 'dev', 'braces', 'Base64 Encoder', 'base64Enc'],
  ['base64-decoder', 'dev', 'braces', 'Base64 Decoder', 'base64Dec'],
  ['url-encoder', 'dev', 'link', 'URL Encoder', 'urlEnc'],
  ['url-decoder', 'dev', 'link', 'URL Decoder', 'urlDec'],
  ['md5-generator', 'dev', 'hash', 'MD5 Hash Generator', 'hash'],
  ['sha256-generator', 'dev', 'hash', 'SHA-256 Hash Generator', 'hash'],
  ['regex-tester', 'dev', 'search', 'Regex Tester', 'regex'],
  ['jwt-decoder', 'dev', 'shield', 'JWT Decoder', 'jwt'],
  ['unix-timestamp-converter', 'dev', 'clock', 'Unix Timestamp Converter', 'timestamp'],
  ['color-converter', 'dev', 'sliders', 'Color Converter', 'colorConv'],
  ['contrast-checker', 'dev', 'eye', 'Contrast Checker', 'contrast'],
  ['markdown-preview', 'dev', 'type', 'Markdown Preview', 'markdown'],
  ['html-escape', 'dev', 'codes', 'HTML Escape', 'escapeHtml'],
  ['url-parser', 'dev', 'link', 'URL Parser', 'urlParse'],
  ['totp-generator', 'dev', 'lock', 'TOTP Generator (2FA Code)', 'totp'],
  ['cron-expression-explainer', 'dev', 'clock', 'Cron Expression Explainer', 'cron'],

  /* CONVERT */
  ['length-converter', 'convert', 'ruler', 'Length Converter', ['unit', '1 km', '0.62 mi']],
  ['weight-converter', 'convert', 'molecule', 'Weight Converter', ['unit', '1 kg', '2.2 lb']],
  ['temperature-converter', 'convert', 'thermo', 'Temperature Converter', ['unit', '20 °C', '68 °F']],
  ['area-converter', 'convert', 'grid', 'Area Converter', ['unit', '1 m²', '10.8 ft²']],
  ['volume-converter', 'convert', 'molecule', 'Volume Converter', ['unit', '1 L', '0.26 gal']],
  ['speed-converter', 'convert', 'bolt', 'Speed Converter', ['unit', '60 km/h', '37 mph']],
  ['data-storage-converter', 'convert', 'grid', 'Data Storage Converter', ['unit', '1 GB', '1024 MB']],
  ['number-base-converter', 'convert', 'hash', 'Number Base Converter', ['txt', '255', 'FF', { mono: true, aSize: 28 }]],
  ['kg-to-lbs', 'convert', 'molecule', 'kg to lbs', ['unit', '1 kg', '2.2 lb']],
  ['cm-to-inches', 'convert', 'ruler', 'cm to inches', ['unit', '10 cm', '3.9 in']],
  ['km-to-miles', 'convert', 'ruler', 'km to miles', ['unit', '5 km', '3.1 mi']],
  ['celsius-to-fahrenheit', 'convert', 'thermo', 'Celsius to Fahrenheit', ['unit', '20 °C', '68 °F']],

  /* CALC */
  ['percentage-calculator', 'calc', 'percent', 'Percentage Calculator', 'percent'],
  ['age-calculator', 'calc', 'calendar', 'Age Calculator', 'age'],
  ['bmi-calculator', 'calc', 'user', 'BMI Calculator', 'bmi'],
  ['loan-emi-calculator', 'calc', 'dollar', 'Loan EMI Calculator', 'loan'],
  ['date-difference-calculator', 'calc', 'calendar', 'Date Difference Calculator', 'dateDiff'],
  ['discount-calculator', 'calc', 'tag', 'Discount Calculator', 'discount'],
  ['tip-calculator', 'calc', 'dollar', 'Tip Calculator', 'tip'],
  ['compound-interest-calculator', 'calc', 'dollar', 'Compound Interest Calculator', 'compound'],
  ['gpa-calculator', 'calc', 'type', 'GPA Calculator', 'gpa'],
  ['aspect-ratio-calculator', 'calc', 'crop', 'Aspect Ratio Calculator', 'aspect'],
  ['jalali-date-converter', 'calc', 'calendar', 'Persian (Jalali) Date Converter', 'jalali'],
  ['roman-numeral-converter', 'calc', 'type', 'Roman Numeral Converter', 'roman'],
  ['square-root-calculator', 'calc', 'calc', 'Square Root Calculator', 'sqrt'],

  /* WEB */
  ['meta-tag-generator', 'web', 'tag', 'Meta Tag Generator', 'meta'],
  ['robots-txt-generator', 'web', 'page', 'Robots.txt Generator', 'robots'],
  ['sitemap-generator', 'web', 'globe', 'XML Sitemap Generator', 'sitemap'],
  ['slug-generator', 'web', 'link', 'Slug Generator', ['txt', 'Hello World!', 'hello-world', { aSize: 14 }]],
  ['open-graph-generator', 'web', 'tag', 'Open Graph Generator', 'og'],
  ['utm-builder', 'web', 'link', 'UTM Builder', 'utm'],
  ['htaccess-redirect-generator', 'web', 'swap', 'Htaccess Redirect Generator', 'redirect'],
  ['invoice-generator', 'web', 'page', 'Invoice Generator', 'invoice'],
  ['dmarc-record-generator', 'web', 'shield', 'DMARC Record Generator', 'dmarc'],
  ['spf-validator', 'web', 'check', 'SPF Record Validator', 'spf'],
  ['design-system-generator', 'web', 'sliders', 'Design System Generator', 'design'],
  ['web-design-checklist', 'web', 'list', 'Web Design Checklist', 'checklist'],

  /* GEN */
  ['password-generator', 'gen', 'lock', 'Password Generator', 'password'],
  ['qr-code-generator', 'gen', 'qr', 'QR Code Generator', 'qr'],
  ['lorem-ipsum-generator', 'gen', 'wand', 'Lorem Ipsum Generator', 'lorem'],
  ['random-number-generator', 'gen', 'dice', 'Random Number Generator', 'randomNum'],
  ['uuid-generator', 'gen', 'hash', 'UUID Generator', 'uuid'],
  ['coin-flip', 'gen', 'refresh', 'Coin Flip', 'coin'],
  ['dice-roller', 'gen', 'dice', 'Dice Roller', 'dice'],
  ['random-picker', 'gen', 'list', 'Random Picker', 'picker'],
  ['password-strength-checker', 'gen', 'shield', 'Password Strength Checker', 'strength'],
  ['random-team-generator', 'gen', 'molecule', 'Random Team Generator', 'team']
];

/* extra cues */
CUE.txt = (b, a, o) => cueBoth(b, a, o);

/* `code` icon is referenced by base64-to-image */
ICONS.codes = '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>';
ICONS.code = ICONS.codes;

/* ------------------------------------------- shell renderer ------------------------------------------- */

const arrowSvg = (p) =>
  `<path d="M374 200h60" fill="none" stroke="${p.a}" stroke-width="4" stroke-linecap="round"/>` +
  `<path d="m425 190 10 10-10 10" fill="none" stroke="${p.a}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;

const toolSvg = (slug, cat, iconKey, label, cueName, cueArgs) => {
  const p = PAL[cat];
  const id = (n) => `ta-${slug}-${n}`;
  const inner = ICONS[iconKey] || ICONS.sparkle;
  const res = typeof cueName === 'string' ? cue(cueName, ...(cueArgs || [])) : cue(cueName[0], ...cueName.slice(1));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" width="640" height="400" role="img" aria-label="${esc(label)}">
<defs>
<linearGradient id="${id('g1')}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.a}" stop-opacity=".3"/><stop offset="1" stop-color="${p.b}" stop-opacity="0"/></linearGradient>
<radialGradient id="${id('g2')}" cx="86%" cy="16%" r="72%"><stop offset="0" stop-color="${p.c}" stop-opacity=".22"/><stop offset="1" stop-color="${p.c}" stop-opacity="0"/></radialGradient>
<linearGradient id="${id('tile')}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.a}"/><stop offset="1" stop-color="${p.b}"/></linearGradient>
<pattern id="${id('dots')}" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1.4" cy="1.4" r="1" fill="${INK}" fill-opacity=".08"/></pattern>
</defs>
<rect width="640" height="400" rx="32" fill="#F7F8F4"/>
<rect width="640" height="400" rx="32" fill="url(#${id('dots')})"/>
<rect width="640" height="400" rx="32" fill="url(#${id('g1')})"/>
<rect width="640" height="400" rx="32" fill="url(#${id('g2')})"/>
<rect x="1.5" y="1.5" width="637" height="397" rx="30.5" fill="none" stroke="${INK}" stroke-opacity=".1"/>
<rect x="58" y="58" width="524" height="284" rx="34" fill="#ffffff" fill-opacity=".72" stroke="${INK}" stroke-opacity=".07"/>
<circle cx="150" cy="206" r="70" fill="${INK}" fill-opacity=".07"/>
<circle cx="150" cy="200" r="70" fill="url(#${id('tile')})"/>
<circle cx="150" cy="200" r="70" fill="none" stroke="#ffffff" stroke-opacity=".35" stroke-width="1.5"/>
<g transform="translate(116 166) scale(2.833)" fill="none" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${inner}</g>
<rect x="248" y="126" width="112" height="148" rx="22" fill="#F4F7F4" stroke="${INK}" stroke-opacity=".08"/>
<g transform="translate(248 126)">${res.b}</g>
${arrowSvg(p)}
<rect x="444" y="126" width="112" height="148" rx="22" fill="${p.soft}" stroke="${p.a}" stroke-opacity=".38" stroke-width="1.5"/>
<g transform="translate(444 126)">${res.a}</g>
</svg>
`;
};

/* ------------------------------------------- category art ------------------------------------------- */

const catShell = (cat, label, body) => {
  const p = PAL[cat];
  const id = (n) => `ta-cat-${cat}-${n}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" width="640" height="400" role="img" aria-label="${esc(label)}">
<defs>
<linearGradient id="${id('g1')}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.a}" stop-opacity=".32"/><stop offset="1" stop-color="${p.b}" stop-opacity="0"/></linearGradient>
<radialGradient id="${id('g2')}" cx="88%" cy="14%" r="70%"><stop offset="0" stop-color="${p.c}" stop-opacity=".24"/><stop offset="1" stop-color="${p.c}" stop-opacity="0"/></radialGradient>
<linearGradient id="${id('tile')}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.a}"/><stop offset="1" stop-color="${p.b}"/></linearGradient>
<pattern id="${id('dots')}" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.05" fill="${INK}" fill-opacity=".08"/></pattern>
</defs>
<rect width="640" height="400" rx="34" fill="#F7F8F4"/>
<rect width="640" height="400" rx="34" fill="url(#${id('dots')})"/>
<rect width="640" height="400" rx="34" fill="url(#${id('g1')})"/>
<rect width="640" height="400" rx="34" fill="url(#${id('g2')})"/>
<rect x="1.5" y="1.5" width="637" height="397" rx="32.5" fill="none" stroke="${INK}" stroke-opacity=".1"/>
${body}
</svg>
`;
};

const sheet = (cx, cy, rot, o = {}) => {
  const { w = 96, h = 128, fill = '#ffffff', stroke = '#0E9F6E', op = '.45', n = 3 } = o;
  const x = -w / 2, y = -h / 2, f = 16;
  const d = `M${x + 10} ${y}H${x + w - f}L${x + w} ${y + f}V${y + h - 10}a10 10 0 0 1-10 10H${x + 10}a10 10 0 0 1-10-10V${y + 10}a10 10 0 0 1 10-10Z`;
  let s = `<g transform="translate(${cx} ${cy}) rotate(${rot})"><path d="${d}" fill="${fill}" stroke="${stroke}" stroke-opacity="${op}" stroke-width="2.2"/>`;
  s += `<path d="M${x + w - f} ${y}v${f}h${f}" fill="none" stroke="${stroke}" stroke-opacity="${op}" stroke-width="2"/>`;
  for (let i = 0; i < n; i++) s += ln(x + 16, y + 32 + i * 18, w - 32 - (i === n - 1 ? 18 : 0), 7, stroke, '.35');
  return s + '</g>';
};

const categories = {
  pdf: (p) => {
    const p1 = sheet(158, 200, -12, { stroke: p.a, op: '.55' });
    const p2 = sheet(196, 196, -2, { stroke: p.a, op: '.7' });
    const p3 = sheet(230, 196, 10, { stroke: p.a, op: '.45' });
    const merged = `<g transform="translate(462 200)"><path d="M-54-66H32l22 22V56a10 10 0 0 1-10 10H-54a10 10 0 0 1-10-10V-56a10 10 0 0 1 10-10Z" fill="#ffffff" stroke="${p.a}" stroke-width="2.6"/><path d="M32-66v22h22" fill="none" stroke="${p.a}" stroke-opacity=".6" stroke-width="2.4"/><rect x="-52" y="-58" width="72" height="20" rx="6" fill="${p.a}"/>${[0, 1, 2, 3].map((i) => ln(-44, -26 + i * 20, [66, 46, 62, 40][i], 8, p.a, '.42')).join('')}</g><circle cx="486" cy="252" r="24" fill="${p.a}"/><path d="m476 252 7 7 14-16" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
    return catShell('pdf', 'PDF Tools artwork', `${p1}${p2}${p3}<path d="M292 200h56" stroke="${p.a}" stroke-width="5" stroke-linecap="round"/><path d="m338 188 12 12-12 12" fill="none" stroke="${p.a}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>${merged}<circle cx="118" cy="112" r="30" fill="${p.a}" fill-opacity=".12"/><circle cx="118" cy="112" r="18" fill="${p.a}" fill-opacity=".2"/>`);
  },
  image: (p) => {
    const frame = `<g transform="translate(112 76)"><rect x="0" y="0" width="248" height="180" rx="20" fill="#ffffff" stroke="${p.a}" stroke-width="2.6"/><rect x="12" y="12" width="224" height="156" rx="13" fill="#EAF7F2"/><circle cx="182" cy="52" r="20" fill="${p.c}"/><path d="M14 164 84 78l46 50 24-24 68 60Z" fill="${p.b}" fill-opacity=".85"/><path d="M14 164 84 78l24 26-28 60Z" fill="${p.a}"/></g>`;
    const slider = `<g><rect x="386" y="142" width="188" height="166" rx="24" fill="#ffffff" stroke="${INK}" stroke-opacity=".08"/><rect x="406" y="166" width="72" height="14" rx="7" fill="${INK}" fill-opacity=".2"/>${tx('82%', 550, 182, 26, 800, p.a, MONO)}<path d="M406 226h148" stroke="${INK}" stroke-opacity=".12" stroke-width="10" stroke-linecap="round"/><path d="M406 226h98" stroke="${p.a}" stroke-width="10" stroke-linecap="round"/><circle cx="504" cy="226" r="13" fill="${p.c}" stroke="#ffffff" stroke-width="4"/><rect x="406" y="268" width="118" height="10" rx="5" fill="${INK}" fill-opacity=".18"/><rect x="406" y="286" width="76" height="10" rx="5" fill="${INK}" fill-opacity=".12"/></g>`;
    return catShell('image', 'Image Tools artwork', `${frame}${slider}<circle cx="560" cy="88" r="26" fill="${p.a}" fill-opacity=".14"/><circle cx="560" cy="88" r="10" fill="${p.a}" fill-opacity=".4"/>`);
  },
  text: (p) => {
    const wds = [300, 210, 350, 250, 180];
    const lines = wds.map((w, i) => ln(120, 124 + i * 34, w, 16, i === 2 ? p.a : INK, i === 2 ? '.85' : '.18')).join('');
    return catShell('text', 'Text Tools artwork', `<rect x="78" y="84" width="484" height="232" rx="26" fill="#ffffff" fill-opacity=".78" stroke="${INK}" stroke-opacity=".07"/>${lines}<rect x="432" y="156" width="5" height="30" rx="2.5" fill="${p.c}"/><circle cx="500" cy="270" r="46" fill="${p.a}" fill-opacity=".14"/><rect x="410" y="248" width="146" height="44" rx="22" fill="${p.a}"/>${tx('128 words', 483, 276, 17, 800, '#ffffff')}<circle cx="118" cy="104" r="6" fill="${p.c}"/><circle cx="136" cy="104" r="6" fill="${p.a}" fill-opacity=".5"/><circle cx="154" cy="104" r="6" fill="${INK}" fill-opacity=".2"/>`);
  },
  dev: (p) => {
    const bars = `<g><rect x="236" y="108" width="118" height="12" rx="6" fill="${p.c}"/><rect x="256" y="142" width="150" height="12" rx="6" fill="${p.a}" fill-opacity=".7"/><rect x="256" y="176" width="96" height="12" rx="6" fill="${INK}" fill-opacity=".22"/><rect x="268" y="210" width="130" height="12" rx="6" fill="${p.a}" fill-opacity=".55"/><rect x="236" y="244" width="72" height="12" rx="6" fill="${p.c}" fill-opacity=".75"/><rect x="236" y="278" width="150" height="12" rx="6" fill="${INK}" fill-opacity=".16"/></g>`;
    return catShell('dev', 'Developer Tools artwork', `<rect x="176" y="70" width="288" height="260" rx="26" fill="#ffffff" fill-opacity=".8" stroke="${INK}" stroke-opacity=".07"/><circle cx="206" cy="98" r="6" fill="${p.c}"/><circle cx="226" cy="98" r="6" fill="${p.a}" fill-opacity=".5"/><circle cx="246" cy="98" r="6" fill="${INK}" fill-opacity=".2"/>${bars}<text x="120" y="292" text-anchor="middle" font-family="${MONO}" font-size="210" font-weight="800" fill="url(#ta-cat-dev-tile)">{</text><text x="520" y="292" text-anchor="middle" font-family="${MONO}" font-size="210" font-weight="800" fill="url(#ta-cat-dev-tile)">}</text>`);
  },
  convert: (p) => {
    const left = `<g><rect x="82" y="118" width="176" height="72" rx="36" fill="#ffffff" stroke="${p.a}" stroke-width="2.6"/>${tx('1 km', 170, 164, 26, 800, INK, MONO)}</g>`;
    const right = `<g><rect x="382" y="190" width="176" height="72" rx="36" fill="url(#ta-cat-convert-tile)"/>${tx('0.62 mi', 470, 236, 24, 800, '#ffffff', MONO)}</g>`;
    const arrows = `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M294 142h64" stroke="${p.a}" stroke-width="5"/><path d="m348 130 12 12-12 12" stroke="${p.a}" stroke-width="5"/><path d="M358 230h-64" stroke="${p.c}" stroke-width="5"/><path d="m304 218-12 12 12 12" stroke="${p.c}" stroke-width="5"/></g>`;
    const ruler = `<g><rect x="150" y="318" width="340" height="14" rx="7" fill="${INK}" fill-opacity=".12"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<rect x="${160 + i * 40}" y="318" width="4" height="${i % 2 ? 14 : 22}" rx="2" fill="${p.a}"/>`).join('')}</g>`;
    return catShell('convert', 'Unit Converters artwork', `<circle cx="170" cy="152" r="96" fill="${p.a}" fill-opacity=".08"/><circle cx="470" cy="226" r="104" fill="${p.c}" fill-opacity=".08"/>${left}${right}${arrows}${ruler}`);
  },
  calc: (p) => {
    const keys = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
      const x = 236 + (i % 3) * 62;
      const y = 196 + Math.floor(i / 3) * 46;
      return `<rect x="${x}" y="${y}" width="50" height="36" rx="11" fill="#EEF4F0"/>`;
    }).join('');
    const body = `<rect x="206" y="30" width="228" height="340" rx="30" fill="#ffffff" stroke="${INK}" stroke-opacity=".1" stroke-width="2"/><rect x="228" y="54" width="184" height="76" rx="18" fill="${INK}"/>${tx('128', 392, 108, 40, 800, '#2EE6A8', MONO, 'end')}${keys}<rect x="360" y="288" width="50" height="36" rx="11" fill="${p.c}"/>${tx('=', 385, 313, 22, 800, '#ffffff', MONO)}`;
    return catShell('calc', 'Calculators artwork', `<circle cx="140" cy="290" r="60" fill="${p.a}" fill-opacity=".12"/><circle cx="500" cy="110" r="54" fill="${p.c}" fill-opacity=".12"/>${body}<rect x="96" y="140" width="86" height="14" rx="7" fill="${p.a}" fill-opacity=".45"/><rect x="96" y="168" width="58" height="14" rx="7" fill="${p.a}" fill-opacity=".3"/><rect x="474" y="236" width="82" height="14" rx="7" fill="${p.c}" fill-opacity=".45"/><rect x="498" y="264" width="58" height="14" rx="7" fill="${p.c}" fill-opacity=".3"/>`);
  },
  web: (p) => {
    const globe = `<g><circle cx="212" cy="200" r="94" fill="#ffffff" stroke="${p.a}" stroke-width="2.8"/><ellipse cx="212" cy="200" rx="40" ry="94" fill="none" stroke="${p.a}" stroke-opacity=".55" stroke-width="2.2"/><path d="M118 200h188M132 154h160M132 246h160" fill="none" stroke="${p.a}" stroke-opacity=".55" stroke-width="2.2"/><circle cx="252" cy="156" r="10" fill="${p.c}"/><circle cx="252" cy="156" r="20" fill="${p.c}" fill-opacity=".2"/></g>`;
    const cards = `<g><rect x="360" y="88" width="212" height="72" rx="22" fill="#ffffff" stroke="${p.a}" stroke-width="2.4"/><circle cx="392" cy="124" r="14" fill="${p.a}"/><rect x="416" y="112" width="112" height="10" rx="5" fill="${INK}" fill-opacity=".25"/><rect x="416" y="130" width="72" height="10" rx="5" fill="${INK}" fill-opacity=".14"/><rect x="374" y="182" width="184" height="64" rx="20" fill="url(#ta-cat-web-tile)"/><rect x="394" y="200" width="104" height="10" rx="5" fill="#ffffff" fill-opacity=".9"/><rect x="394" y="218" width="68" height="10" rx="5" fill="#ffffff" fill-opacity=".55"/><path d="M510 214h28" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/><path d="m528 204 10 10-10 10" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    return catShell('web', 'Web & SEO Tools artwork', `<circle cx="212" cy="200" r="118" fill="${p.a}" fill-opacity=".07"/>${globe}${cards}<circle cx="500" cy="300" r="34" fill="${p.c}" fill-opacity=".12"/><path d="M486 300h28M500 286v28" stroke="${p.c}" stroke-width="4" stroke-linecap="round"/>`);
  },
  gen: (p) => {
    const qrCard = `<g><rect x="356" y="88" width="204" height="204" rx="28" fill="#ffffff" stroke="${p.a}" stroke-width="2.6"/>${qrArt(382, 114, 152, INK)}</g>`;
    const wand = `<g transform="translate(112 70) rotate(28)"><rect x="0" y="0" width="20" height="150" rx="10" fill="url(#ta-cat-gen-tile)"/><rect x="-4" y="-30" width="28" height="40" rx="10" fill="${p.c}"/></g><path d="M88 128l8 20 20 8-20 8-8 20-8-20-20-8 20-8Z" fill="${p.c}"/><path d="M180 226l5 12 12 5-12 5-5 12-5-12-12-5 12-5Z" fill="${p.a}"/><path d="M68 236l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" fill="${p.a}" fill-opacity=".6"/>`;
    return catShell('gen', 'Generators artwork', `<circle cx="160" cy="210" r="110" fill="${p.a}" fill-opacity=".08"/><circle cx="470" cy="200" r="128" fill="${p.c}" fill-opacity=".06"/>${wand}${qrCard}<circle cx="534" cy="322" r="11" fill="${p.c}"/><circle cx="502" cy="336" r="6" fill="${p.a}"/>`);
  }
};

/* ------------------------------------------- write files ------------------------------------------- */

const manifest = [];
let skipped = 0;

for (const cat of Object.keys(PAL)) {
  const slug = `cat-${cat}`;
  const label = {
    pdf: 'PDF Tools', image: 'Image Tools', text: 'Text Tools', dev: 'Developer Tools',
    convert: 'Unit Converters', calc: 'Calculators', web: 'Web & SEO Tools', gen: 'Generators'
  }[cat];
  const svg = categories[cat](PAL[cat]);
  fs.writeFileSync(path.join(OUT, `${slug}.svg`), svg);
  manifest.push(slug);
}

for (const [slug, cat, icon, label, cueName, cueArgs] of TOOLS) {
  if (!PAL[cat] || !ICONS[icon] && icon !== 'code') { skipped++; continue; }
  let svg;
  try {
    svg = toolSvg(slug, cat, icon, label, cueName, cueArgs);
  } catch (e) {
    console.error(`skip ${slug}: ${e.message}`);
    skipped++;
    continue;
  }
  fs.writeFileSync(path.join(OUT, `${slug}.svg`), svg);
  manifest.push(slug);
}

console.log(`Generated ${manifest.length} SVG files in assets/img/tool-art (${skipped} skipped).`);
