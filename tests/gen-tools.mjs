// Regenerates tests/tools.json from assets/js/tools-data.js.
// Usage: node tests/gen-tools.mjs
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..');
const src = await readFile(path.join(repoRoot, 'assets/js/tools-data.js'), 'utf8');
const sandbox = { window: undefined };
sandbox.globalThis = sandbox;
vm.runInNewContext(src, sandbox, { filename: 'tools-data.js' });
const data = sandbox.ToolkitSmithData;
if (!data || !Array.isArray(data.tools)) {
  console.error('Could not read ToolkitSmithData.tools from assets/js/tools-data.js');
  process.exit(1);
}
const categoryNames = Object.fromEntries(data.categories.map((c) => [c.id, c.name]));
const tools = data.tools.map((t) => ({
  slug: t.slug,
  name: t.title,
  category: t.cat,
  categoryName: categoryNames[t.cat] || t.cat,
  engine: t.engine,
  params: t.params || {},
  page: `tools/${t.slug}/index.html`,
}));
await writeFile(path.join(here, 'tools.json'), JSON.stringify(tools, null, 2) + '\n');
console.log(`Wrote tests/tools.json with ${tools.length} tools`);
