import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const here = dirname(fileURLToPath(import.meta.url));
const extRoot = resolve(here, '..');
const repoRoot = resolve(extRoot, '..', '..');
const svgPath = join(repoRoot, 'assets', 'icon.svg');
const outDir = join(extRoot, 'extension', 'icons');
const sizes = [16, 32, 48, 128];
const svg = readFileSync(svgPath);

for (const size of sizes) {
  const target = join(outDir, `icon${size}.png`);
  await sharp(svg, { density: 384 }).resize(size, size).png().toFile(target);
  console.log(`extension/icons/icon${size}.png`);
}
