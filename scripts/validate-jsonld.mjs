/* Validates every JSON-LD block in the built site.
   Usage: node scripts/validate-jsonld.mjs
   Walks the generated HTML files, parses each <script type="application/ld+json"> block,
   and checks the required fields for the schema types we emit. Exits 1 on any problem. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SKIP_DIRS = new Set(['.git', 'node_modules', 'scripts', 'tests', 'docs', 'apps', 'api', '.github']);

const files = [];
const walk = (dir, depth = 0) => {
  if (depth > 4) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, depth + 1);
    else if (entry.name.endsWith('.html')) files.push(full);
  }
};
walk(ROOT);

const REQUIRED = {
  Article: ['headline', 'datePublished', 'dateModified', 'author', 'image'],
  FAQPage: ['mainEntity'],
  HowTo: ['name', 'step'],
  BreadcrumbList: ['itemListElement'],
  SoftwareApplication: ['name', 'offers'],
  CollectionPage: ['name']
};

let blocks = 0;
const problems = [];
const seenTypes = new Map();

for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  const re = /<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g;
  let m;
  while ((m = re.exec(html))) {
    blocks++;
    let data;
    try {
      data = JSON.parse(m[1]);
    } catch (err) {
      problems.push(`${rel}: invalid JSON (${err.message})`);
      continue;
    }
    const nodes = [];
    const push = (n) => {
      if (!n || typeof n !== 'object') return;
      if (Array.isArray(n['@graph'])) n['@graph'].forEach(push);
      else nodes.push(n);
    };
    push(data);
    for (const node of nodes) {
      const type = node['@type'];
      if (!type) { problems.push(`${rel}: node without @type`); continue; }
      const types = Array.isArray(type) ? type : [type];
      for (const t of types) {
        seenTypes.set(t, (seenTypes.get(t) || 0) + 1);
        for (const field of REQUIRED[t] || []) {
          if (node[field] === undefined || node[field] === null || node[field] === '') {
            problems.push(`${rel}: ${t} is missing "${field}"`);
          }
        }
      }
      if (typeof node['@context'] === 'undefined' && !data['@context']) {
        problems.push(`${rel}: ${type} has no @context`);
      }
    }
  }
}

const summary = [...seenTypes.entries()].sort((a, b) => b[1] - a[1]).map(([t, n]) => `${t}:${n}`).join(' ');
console.log(`json-ld: ${blocks} blocks in ${files.length} html files | ${summary}`);
console.log(`json-ld: ${problems.length} problems`);
for (const p of problems.slice(0, 30)) console.log('  ' + p);
process.exitCode = problems.length ? 1 : 0;
