import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const here = dirname(fileURLToPath(import.meta.url));
const extRoot = resolve(here, '..');
const repoRoot = resolve(extRoot, '..', '..');
const dataFile = join(repoRoot, 'assets', 'js', 'tools-data.js');
const toolsDir = join(repoRoot, 'tools');

const source = readFileSync(dataFile, 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox, { filename: dataFile });
const catalog = sandbox.window.ToolkitSmithData;
if (!catalog || !Array.isArray(catalog.tools) || !Array.isArray(catalog.categories)) {
  throw new Error('assets/js/tools-data.js did not expose window.ToolkitSmithData.{tools,categories}');
}

const categories = catalog.categories.map((c) => ({ id: c.id, name: c.name, icon: c.icon, blurb: c.blurb }));
const categoryNames = new Map(categories.map((c) => [c.id, c.name]));

const tools = catalog.tools.map((t) => ({
  slug: t.slug,
  title: t.title,
  description: t.desc,
  category: t.cat,
  categoryName: categoryNames.get(t.cat) || t.cat,
  engine: t.engine,
  keywords: t.keywords || '',
}));

const problems = [];
const seen = new Set();
for (const t of tools) {
  if (seen.has(t.slug)) problems.push(`duplicate slug in catalog: ${t.slug}`);
  seen.add(t.slug);
  if (!t.title || !t.description || !t.category) problems.push(`incomplete catalog row: ${t.slug}`);
  if (!existsSync(join(toolsDir, t.slug, 'index.html'))) problems.push(`missing tools/${t.slug}/index.html`);
}
const dirs = readdirSync(toolsDir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
for (const d of dirs) {
  if (!seen.has(d)) problems.push(`tools/${d}/ has no catalog entry`);
}
if (tools.length !== dirs.length) problems.push(`catalog count ${tools.length} != tools/ directory count ${dirs.length}`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}

const payload = {
  generatedFrom: 'assets/js/tools-data.js',
  site: 'https://toolkitsmith.com',
  count: tools.length,
  categories,
  tools,
};
const json = `${JSON.stringify(payload, null, 2)}\n`;
writeFileSync(join(extRoot, 'tools.json'), json);
mkdirSync(join(extRoot, 'extension'), { recursive: true });
writeFileSync(join(extRoot, 'extension', 'tools.json'), json);
console.log(`wrote ${tools.length} tools in ${categories.length} categories; ${dirs.length} tools/ dirs match`);
