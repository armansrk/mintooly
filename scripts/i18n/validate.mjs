/* Validates translated locale parts under scripts/i18n/locales/<code>/ against source/en.json.
   Usage: node scripts/i18n/validate.mjs [--locale <code>] [--quiet]
   Exit code 0 = no errors (warnings allowed), 1 = errors.
   Safe to run while a locale is half-written, and safe to run when no locales exist yet. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { LOCALE_CODES, LOCALES, PRIORITY_TOOLS, CAT_IDS } from './locales.mjs';
import { loadEnSource, loadLocaleParts, presentLocales, diffKeys } from './load.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');

const argv = process.argv.slice(2);
const getArg = (name) => {
  const i = argv.indexOf(name);
  return i >= 0 ? argv[i + 1] : null;
};
const quiet = argv.includes('--quiet');
const only = getArg('--locale');

const en = loadEnSource();

await import(pathToFileURL(path.join(ROOT, 'assets/js/tools-data.js')).href);
const TOOL_COUNT = globalThis.ToolkitSmithData.tools.length;

/* ---------- helpers ---------- */
const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const placeholders = (s) => [...String(s).matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
const samePlaceholders = (a, b) => JSON.stringify(placeholders(a)) === JSON.stringify(placeholders(b));

const PROPER_NOUNS = [
  'ToolkitSmith', 'PDF', 'PNG', 'JPG', 'JPEG', 'WebP', 'GIF', 'SVG', 'JSON', 'QR', 'URL', 'HTML', 'CSS', 'XML', 'CSV',
  'API', 'SEO', 'UUID', 'JWT', 'Base64', 'WiFi', 'EXIF', 'GPS', 'UTF-8', 'PWA', 'UTM', 'WhatsApp', 'Telegram',
  'LinkedIn', 'Facebook', 'robots.txt', 'llms.txt', 'Markdown', 'A–Z', 'OK', 'Image', 'Images', 'Menu', 'Data', 'X'
];
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const NOUN_RE = new RegExp(`(?<![\\p{L}\\p{N}])(${PROPER_NOUNS.map(escapeRe).join('|')})(?![\\p{L}\\p{N}])`, 'gu');
/* A translation that equals the English source is allowed only when nothing but brand names,
   placeholders, numbers and punctuation is left after stripping them. */
function identicalIsAllowed(enStr) {
  const rest = String(enStr)
    .replace(/\{\w+\}/g, ' ')
    .replace(NOUN_RE, ' ')
    .replace(/[^\p{L}\p{N}]/gu, '');
  return rest.length === 0;
}

/* ---------- per-locale checks ---------- */
function checkLocale(code) {
  const errors = [];
  const warnings = [];

  let parts;
  try {
    parts = loadLocaleParts(code);
  } catch (err) {
    errors.push(err.message.replace(/^\[i18n\]\s*/, ''));
    return { errors, warnings };
  }
  if (!parts.files.length) {
    errors.push(`no JSON files found in scripts/i18n/locales/${code}/`);
    return { errors, warnings };
  }
  const loc = parts.raw;

  for (const miss of diffKeys(en, loc)) errors.push(`missing or wrong shape: ${miss}`);

  const walk = (enNode, locNode, at) => {
    if (Array.isArray(enNode)) {
      if (!Array.isArray(locNode)) return;
      if (locNode.length !== enNode.length) {
        errors.push(`${at}: array has ${locNode.length} items, English has ${enNode.length}`);
        return;
      }
      enNode.forEach((item, i) => walk(item, locNode[i], `${at}.${i}`));
      return;
    }
    if (isObject(enNode)) {
      if (!isObject(locNode)) return;
      for (const [key, value] of Object.entries(enNode)) {
        if (key in locNode) walk(value, locNode[key], at ? `${at}.${key}` : key);
      }
      for (const key of Object.keys(locNode)) {
        if (!(key in enNode)) warnings.push(`unknown key: ${at ? `${at}.${key}` : key}`);
      }
      return;
    }
    if (typeof enNode !== 'string' || typeof locNode !== 'string') return;
    if (enNode.trim() === '') return; // English allows empty optional fields (e.g. example)
    if (!locNode.trim()) { errors.push(`${at}: empty string`); return; }
    if (!samePlaceholders(enNode, locNode)) {
      errors.push(`${at}: placeholders differ (expected ${placeholders(enNode).map((p) => `{${p}}`).join(' ') || 'none'}, found ${placeholders(locNode).map((p) => `{${p}}`).join(' ') || 'none'})`);
    }
    if (locNode.trim() === enNode.trim() && !identicalIsAllowed(enNode)) {
      errors.push(`${at}: still identical to English`);
    }
  };
  walk(en, loc, '');

  /* ---------- meta length warnings (rendered with real counts) ---------- */
  const s = loc;
  const sGet = (obj, key) => (isObject(obj) && typeof obj[key] === 'string' ? obj[key] : null);
  const pick = (node, pathKeys) => pathKeys.reduce((acc, k) => (acc && typeof acc === 'object' ? acc[k] : undefined), node);
  const fill = (tpl, vars) => String(tpl).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
  const warnTitle = (label, value) => {
    if (typeof value === 'string' && value.length > 65) warnings.push(`meta title > 65 chars (${value.length}): ${label}`);
  };
  const warnDesc = (label, value) => {
    if (typeof value === 'string' && value.trim() && (value.length < 70 || value.length > 165)) {
      warnings.push(`meta description outside 70–165 chars (${value.length}): ${label}`);
    }
  };
  const home = pick(s, ['home']);
  const homeTitle = sGet(home, 'title');
  if (homeTitle) warnTitle('home.title', fill(homeTitle, { n: TOOL_COUNT }));
  const homeDesc = sGet(home, 'description');
  if (homeDesc) warnDesc('home.description', fill(homeDesc, { n: TOOL_COUNT }));
  const ti = pick(s, ['toolsIndex']);
  const tiTitle = sGet(ti, 'title');
  if (tiTitle) warnTitle('toolsIndex.title', fill(tiTitle, { n: TOOL_COUNT }));
  const tiDesc = sGet(ti, 'description');
  if (tiDesc) warnDesc('toolsIndex.description', fill(tiDesc, { n: TOOL_COUNT }));
  const ui = pick(s, ['ui']);
  const toolTitleTpl = sGet(ui, 'toolTitle');
  const catTitleTpl = sGet(ui, 'categoryTitle');
  const catDescTpl = sGet(ui, 'categoryMetaDesc');
  const overLongTitles = [];
  for (const slug of PRIORITY_TOOLS) {
    const t = pick(s, ['tools', slug]);
    const title = sGet(t, 'title');
    const desc = sGet(t, 'desc');
    if (title && toolTitleTpl) {
      const rendered = fill(toolTitleTpl, { title });
      if (rendered.length > 65) overLongTitles.push(`tools.${slug} (${rendered.length})`);
    }
    if (desc) warnDesc(`tools.${slug}.desc`, desc);
  }
  if (overLongTitles.length) {
    warnings.push(`meta title > 65 chars for ${overLongTitles.length} tool(s): ${overLongTitles.slice(0, 5).join(', ')}${overLongTitles.length > 5 ? ', …' : ''}`);
  }
  for (const id of CAT_IDS) {
    const c = pick(s, ['categories', id]);
    const name = sGet(c, 'name');
    const blurb = sGet(c, 'blurb');
    if (name && catTitleTpl) warnTitle(`categories.${id} (title)`, fill(catTitleTpl, { name, n: TOOL_COUNT }));
    if (blurb && catDescTpl) warnDesc(`categories.${id} (description)`, fill(catDescTpl, { blurb, n: TOOL_COUNT, nameLower: name ? name.toLowerCase() : '' }));
  }
  if (sGet(home, 'ogTitle')) warnTitle('home.ogTitle', fill(sGet(home, 'ogTitle'), { n: TOOL_COUNT }));

  return { errors, warnings };
}

/* ---------- run ---------- */
let codes;
if (only) {
  if (!LOCALE_CODES.includes(only)) {
    console.error(`Unknown locale "${only}". Known locales: ${LOCALE_CODES.join(', ')}`);
    process.exit(1);
  }
  codes = [only];
} else {
  codes = presentLocales();
}

if (!codes.length) {
  if (!quiet) console.log(`No locale folders with JSON parts in scripts/i18n/locales/ yet — nothing to validate (en.json is the source).`);
  process.exit(0);
}

if (!quiet) console.log(`Validating ${codes.join(', ')} against source/en.json (${LOCALES.length} declared locales)`);

let failed = 0;
for (const code of codes) {
  const { errors, warnings } = checkLocale(code);
  if (errors.length) failed++;
  const status = errors.length ? '✗' : '✓';
  if (!quiet || errors.length) {
    console.log(`${status} ${code} — ${errors.length} error(s), ${warnings.length} warning(s)`);
  }
  for (const e of errors.slice(0, 30)) console.log(`    error: ${e}`);
  if (errors.length > 30) {
    const bySection = {};
    for (const e of errors) {
      const key = (e.split(/[:s]/).find((w) => /^[a-zA-Z]+$/.test(w)) || 'other');
      bySection[key] = (bySection[key] || 0) + 1;
    }
    const summary = Object.entries(bySection).map(([k, v]) => `${k}:${v}`).join(' ');
    console.log(`    … and ${errors.length - 30} more error(s) — by area: ${summary}`);
  }
  if (!quiet) {
    for (const w of warnings.slice(0, 15)) console.log(`    warn:  ${w}`);
    if (warnings.length > 15) console.log(`    … and ${warnings.length - 15} more warning(s)`);
  }
}

if (failed) {
  console.error(`\nValidation failed for ${failed} of ${codes.length} locale(s).`);
  process.exit(1);
}
if (!quiet) console.log(`\nAll ${codes.length} locale(s) valid.`);
