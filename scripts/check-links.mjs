#!/usr/bin/env node
// Verify every internal href/src in the built static site resolves to a file
// that exists in the repo. External, protocol-relative, mailto:, tel:,
// javascript:, data:, blob:, anchor-only and query-only links are ignored.
// Usage: node scripts/check-links.mjs   (exit code 1 on broken links)
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

async function listDirs(dir) {
  let entries;
  try {
    entries = await readdir(path.join(ROOT, dir), { withFileTypes: true });
  } catch {
    return [];
  }
  return entries.filter((e) => e.isDirectory()).map((e) => e.name).sort();
}

async function collectPages() {
  const pages = new Set();
  const add = (rel) => pages.add(rel.replace(/\\/g, '/'));
  for (const name of await listDirs('tools')) add(`tools/${name}/index.html`);
  for (const name of await listDirs('categories')) add(`categories/${name}/index.html`);
  for (const name of await listDirs('guides')) add(`guides/${name}/index.html`);
  add('index.html');
  for (const name of ['about', 'contact', 'privacy', 'terms']) add(`${name}/index.html`);
  const out = [];
  for (const rel of pages) {
    const s = await stat(path.join(ROOT, rel)).catch(() => null);
    if (s && s.isFile()) out.push(rel);
  }
  return out;
}

const SKIP_SCHEME = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;

function decodeEntities(s) {
  return s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
}

function extractRefs(html) {
  // Code samples (escaped <link href="/favicon-16x16.png">) are article text,
  // not page links.
  const body = html.replace(/<pre\b[\s\S]*?<\/pre>/gi, '').replace(/<code\b[\s\S]*?<\/code>/gi, '');
  const refs = [];
  const re = /\b(?:href|src)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
  let m;
  while ((m = re.exec(body))) {
    refs.push(decodeEntities(m[1] ?? m[2] ?? ''));
  }
  return refs;
}

function isIgnored(raw) {
  const v = raw.trim();
  if (!v) return true;
  if (v.startsWith('#')) return true;
  if (v.startsWith('?')) return true;
  if (/^(mailto:|tel:|javascript:|data:|blob:)/i.test(v)) return true;
  if (SKIP_SCHEME.test(v)) return true;
  return false;
}

const existsCache = new Map();
function exists(target) {
  if (existsCache.has(target)) return existsCache.get(target);
  const p = (async () => {
    const s = await stat(target).catch(() => null);
    if (!s) return false;
    if (s.isFile()) return true;
    if (s.isDirectory()) {
      const idx = await stat(path.join(target, 'index.html')).catch(() => null);
      return !!(idx && idx.isFile());
    }
    return false;
  })();
  existsCache.set(target, p);
  return p;
}

async function main() {
  const pages = await collectPages();
  const broken = [];
  let checked = 0;
  for (const page of pages) {
    const html = await readFile(path.join(ROOT, page), 'utf8');
    const refs = extractRefs(html);
    for (const raw of refs) {
      if (isIgnored(raw)) continue;
      let clean = raw.split('#')[0].split('?')[0];
      if (!clean) continue;
      try { clean = decodeURIComponent(clean); } catch { /* keep raw */ }
      checked++;
      const baseDir = path.dirname(path.join(ROOT, page));
      let resolved;
      if (clean.startsWith('/')) {
        resolved = path.join(ROOT, clean.replace(/^\/+/, ''));
      } else {
        resolved = path.resolve(baseDir, clean);
      }
      const rel = path.relative(ROOT, resolved).replace(/\\/g, '/');
      if (rel.startsWith('..')) {
        broken.push({ page, link: raw, resolved: rel });
        continue;
      }
      if (!(await exists(resolved))) broken.push({ page, link: raw, resolved: rel });
    }
  }

  if (broken.length) {
    console.log(`Broken internal links: ${broken.length} (checked ${checked} across ${pages.length} pages)`);
    for (const b of broken) console.log(`  ${b.page} -> "${b.link}" (resolved: ${b.resolved})`);
    process.exit(1);
  }
  console.log(`OK: ${checked} internal links across ${pages.length} pages resolve.`);
}

main().catch((err) => {
  console.error(err && err.stack ? err.stack : err);
  process.exit(2);
});
