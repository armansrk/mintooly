import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const here = dirname(fileURLToPath(import.meta.url));
const extRoot = resolve(here, '..');
const extension = join(extRoot, 'extension');

let failures = 0;
const check = (ok, label) => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${label}`);
  if (!ok) failures += 1;
};

const jsonFiles = ['manifest.json', 'tools.json'].map((f) => join(extension, f)).concat([join(extRoot, 'tools.json'), join(extRoot, 'package.json')]);
for (const file of jsonFiles) {
  try {
    JSON.parse(readFileSync(file, 'utf8'));
    check(true, `JSON parses: ${file}`);
  } catch (err) {
    check(false, `JSON parses: ${file} (${err.message})`);
  }
}

const manifest = JSON.parse(readFileSync(join(extension, 'manifest.json'), 'utf8'));
const referenced = new Set();
for (const src of Object.values(manifest.icons || {})) referenced.add(src);
for (const src of Object.values(manifest.action?.default_icon || {})) referenced.add(src);
if (manifest.action?.default_popup) referenced.add(manifest.action.default_popup);

for (const rel of referenced) {
  check(existsSync(join(extension, rel)), `manifest reference exists: ${rel}`);
}
check(referenced.size === 5, `manifest references checked: ${referenced.size}`);

const html = readFileSync(join(extension, 'popup.html'), 'utf8');
for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  if (/^(https?:)?\/\//.test(match[1])) {
    check(false, `popup.html uses a remote resource: ${match[1]}`);
  } else {
    check(existsSync(join(extension, match[1])), `popup.html reference exists: ${match[1]}`);
  }
}
check(!/<script(?![^>]*\bsrc=)[^>]*>/i.test(html), 'popup.html has no inline <script>');
check(!/\son[a-z]+\s*=/i.test(html), 'popup.html has no inline event handlers');

const desc = manifest.description || '';
check(desc.length <= 132, `manifest description length ${desc.length} <= 132`);
check(manifest.manifest_version === 3, 'manifest_version is 3');
check(!manifest.host_permissions || manifest.host_permissions.length === 0, 'no host_permissions');
check(JSON.stringify(manifest.permissions || []) === JSON.stringify(['storage']), 'permissions is exactly ["storage"]');

const data = JSON.parse(readFileSync(join(extension, 'tools.json'), 'utf8'));
const catalogFile = join(resolve(extRoot, '..', '..'), 'assets', 'js', 'tools-data.js');
const sandbox = { window: {} };
vm.runInNewContext(readFileSync(catalogFile, 'utf8'), sandbox, { filename: catalogFile });
const catalogCount = sandbox.window.ToolkitSmithData.tools.length;
check(data.tools.length === data.count && data.count === catalogCount, `tools.json carries ${data.tools.length} tools (count ${data.count}, site catalog ${catalogCount})`);
const badSlug = data.tools.filter((t) => !/^[a-z0-9-]+$/.test(t.slug)).map((t) => t.slug);
check(badSlug.length === 0, `every slug is URL-safe (${badSlug.length} bad)`);

const pngs = readdirSync(join(extension, 'icons')).filter((f) => f.endsWith('.png')).sort();
check(pngs.length === 4, `icon files: ${pngs.join(', ')}`);
for (const name of pngs) {
  const buf = readFileSync(join(extension, 'icons', name));
  const signature = buf.subarray(0, 8).toString('hex') === '89504e470d0a1a0a';
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  const expected = Number(name.match(/icon(\d+)\.png/)[1]);
  check(signature && width === expected && height === expected, `${name} is a ${width}x${height} PNG (${buf.length} bytes)`);
}

console.log(failures === 0 ? '\nALL CHECKS PASSED' : `\n${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
