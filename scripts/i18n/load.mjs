/* Loads localized string bundles from scripts/i18n/locales/<code>/*.json.
   Every JSON part in a locale folder is deep-merged in sorted filename order (00-ui.json,
   10-categories.json, 20-tools-a.json, ...) on top of the English source in source/en.json.
   Arrays are replaced whole (never merged element-wise), so a translated array must always
   have the same length as its English counterpart — validate.mjs enforces that. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LOCALE_CODES, LOCALES } from './locales.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const LOCALES_DIR = path.join(__dirname, 'locales');
export const EN_SOURCE_PATH = path.join(__dirname, 'source', 'en.json');

export function loadEnSource() {
  return JSON.parse(fs.readFileSync(EN_SOURCE_PATH, 'utf8'));
}

const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

function deepMerge(base, extra) {
  if (!isObject(base) || !isObject(extra)) return extra === undefined ? base : extra;
  const out = { ...base };
  for (const [key, value] of Object.entries(extra)) {
    out[key] = isObject(out[key]) && isObject(value) ? deepMerge(out[key], value) : value;
  }
  return out;
}

function listJsonFiles(dir, prefix = '') {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) out.push(...listJsonFiles(path.join(dir, entry.name), rel));
    else if (entry.isFile() && entry.name.endsWith('.json')) out.push(rel);
  }
  return out;
}

/* Raw (unmerged) strings written for one locale, deep-merged across its part files. */
export function loadLocaleParts(code) {
  const dir = path.join(LOCALES_DIR, code);
  const files = listJsonFiles(dir);
  let raw = {};
  for (const rel of files) {
    const file = path.join(dir, rel);
    let parsed;
    try {
      parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch (err) {
      throw new Error(`[i18n] Locale "${code}": ${rel} is not valid JSON — ${err.message}`);
    }
    if (!isObject(parsed)) throw new Error(`[i18n] Locale "${code}": ${rel} must contain a JSON object`);
    raw = deepMerge(raw, parsed);
  }
  return { raw, files };
}

/* Lists dotted key paths that en.json has but the locale does not (missing or wrong container type). */
export function diffKeys(en, loc, prefix = '') {
  const missing = [];
  const describe = (v) => (Array.isArray(v) ? 'array' : v === null ? 'null' : typeof v);
  for (const [key, enValue] of Object.entries(en)) {
    const at = prefix ? `${prefix}.${key}` : key;
    const locValue = isObject(loc) ? loc[key] : undefined;
    if (locValue === undefined) { missing.push(at); continue; }
    if (Array.isArray(enValue)) {
      if (!Array.isArray(locValue)) { missing.push(`${at} (expected array, found ${describe(locValue)})`); continue; }
      if (locValue.length !== enValue.length) { missing.push(`${at}[${locValue.length} of ${enValue.length} items]`); continue; }
      enValue.forEach((item, i) => {
        if (isObject(item)) missing.push(...diffKeys(item, locValue[i], `${at}.${String(i)}`));
      });
    } else if (isObject(enValue)) {
      if (!isObject(locValue)) { missing.push(`${at} (expected object, found ${describe(locValue)})`); continue; }
      missing.push(...diffKeys(enValue, locValue, at));
    }
  }
  return missing;
}

/* Full bundle for a locale: `strings` is every locale value merged over English, so a
   partially translated locale renders English for whatever it has not filled in yet. */
export function loadLocale(code, en = loadEnSource()) {
  if (code !== 'en' && !LOCALE_CODES.includes(code)) {
    throw new Error(`[i18n] Unknown locale "${code}". Known locales: ${LOCALE_CODES.join(', ')}`);
  }
  const parts = code === 'en' ? { raw: en, files: [] } : loadLocaleParts(code);
  const missing = code === 'en' ? [] : diffKeys(en, parts.raw);
  const strings = code === 'en' ? en : deepMerge(en, parts.raw);
  return { code, raw: parts.raw, files: parts.files, strings, missing };
}

/* Same as loadLocale but aborts with a clear message listing locale + missing key paths. */
export function loadLocaleStrict(code, en = loadEnSource()) {
  const bundle = loadLocale(code, en);
  if (bundle.missing.length) {
    const preview = bundle.missing.slice(0, 40).join('\n  ');
    const more = bundle.missing.length > 40 ? `\n  … and ${bundle.missing.length - 40} more` : '';
    throw new Error(`[i18n] Locale "${code}" is missing ${bundle.missing.length} key(s) from source/en.json:\n  ${preview}${more}`);
  }
  return bundle;
}

/* Locale codes that currently have a folder with at least one JSON part. */
export function presentLocales() {
  return LOCALE_CODES.filter((code) => loadLocaleParts(code).files.length > 0);
}

/* Loads every declared locale. Missing folders are fine — they simply fall back to English. */
export function loadAllLocales(en = loadEnSource()) {
  return LOCALES.map((locale) => ({ locale, ...loadLocale(locale.code, en) }));
}
