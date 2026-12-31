import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import pngToIco from 'png-to-ico';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const appDir = path.resolve(scriptDir, '..');
const repoRoot = path.resolve(appDir, '..', '..');
const svg = await readFile(path.join(repoRoot, 'assets', 'icon.svg'));

const render = (size) =>
  sharp(svg, { density: 576 }).resize(size, size, { fit: 'contain' }).png().toBuffer();

const buildDir = path.join(appDir, 'build');
const msixAssetsDir = path.join(appDir, 'msix', 'Assets');
await mkdir(buildDir, { recursive: true });
await mkdir(msixAssetsDir, { recursive: true });

await writeFile(path.join(buildDir, 'icon.png'), await render(512));

const icoSizes = [16, 24, 32, 48, 64, 128, 256];
const icoBuffers = await Promise.all(icoSizes.map(render));
await writeFile(path.join(buildDir, 'icon.ico'), await pngToIco(icoBuffers));

const msixIcons = [
  ['Square44x44Logo.png', 44],
  ['StoreLogo.png', 50],
  ['Square150x150Logo.png', 150],
  ['Square310x310Logo.png', 310],
];

for (const [name, size] of msixIcons) {
  await writeFile(path.join(msixAssetsDir, name), await render(size));
}

const wideIcon = await sharp({
  create: {
    width: 310,
    height: 150,
    channels: 4,
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  },
})
  .composite([{ input: await render(110), left: 100, top: 20 }])
  .png()
  .toBuffer();
await writeFile(path.join(msixAssetsDir, 'Wide310x150Logo.png'), wideIcon);

console.log('Generated Electron and MSIX icons from assets/icon.svg');
