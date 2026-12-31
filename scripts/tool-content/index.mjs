/* Loads the per-tool editorial content parts in scripts/tool-content/*.mjs.
   Each part default-exports an object keyed by tool slug. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));

export async function loadToolContent() {
  const out = {};
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.mjs') && f !== 'index.mjs').sort();
  for (const file of files) {
    const mod = await import(pathToFileURL(path.join(dir, file)).href);
    Object.assign(out, mod.default || {});
  }
  return out;
}
