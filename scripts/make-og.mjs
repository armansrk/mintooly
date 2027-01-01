/* ToolkitSmith brand asset generator
   Usage: node scripts/make-og.mjs
   Writes: assets/og/home.png, assets/og/<category>.png (8), assets/og/preview-logo.png,
           assets/apple-touch-icon.png, assets/icon-192.png, assets/icon-512.png,
           assets/icons/icon-192.png, assets/icons/icon-512.png
   Requires the playwright devDependency (npm ci) with Chromium installed.
*/
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const ASSETS = path.join(ROOT, 'assets');
const OG_DIR = path.join(ASSETS, 'og');
fs.mkdirSync(OG_DIR, { recursive: true });
fs.mkdirSync(path.join(ASSETS, 'icons'), { recursive: true });

await import(pathToFileURL(path.join(ROOT, 'assets/js/tools-data.js')).href);
const { tools, categories } = globalThis.ToolkitSmithData;

const CAT_SLUG = {
  pdf: 'pdf-tools', image: 'image-tools', text: 'text-tools', dev: 'developer-tools',
  convert: 'unit-converters', calc: 'calculators', web: 'web-seo-tools', gen: 'generators'
};
const CAT_TITLE = { web: 'Web & SEO' };
const countByCat = Object.fromEntries(categories.map((c) => [c.id, 0]));
for (const t of tools) countByCat[t.cat] = (countByCat[t.cat] || 0) + 1;

const CAT_GLYPHS = {
  pdf: '<path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 16-5-5-9 9"/>',
  text: '<path d="M4 6h16M4 11h10M4 16h13M4 21h7"/>',
  dev: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
  convert: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 7h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>',
  web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9S14.5 18.3 12 21M12 3c-2.5 2.7-3.8 5.7-3.8 9S9.5 18.3 12 21"/>',
  gen: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/><circle cx="12" cy="12" r="3.5"/>'
};

const FONT = `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`;
const MONO = `ui-monospace, "Cascadia Mono", "Segoe UI Mono", Consolas, monospace`;
const D = { bg: '#0D0F12', surface: '#15181D', elevated: '#1C2027', ink: '#ECEEF2', muted: '#9AA3B2', border: 'rgba(255,255,255,.09)', accent: '#FF7A4D' };
const L = { bg: '#FBFBF9', surface: '#FFFFFF', ink: '#14161A', muted: '#5B616E', border: 'rgba(20,22,26,.10)', accent: '#E4572E' };

const logoInline = fs.readFileSync(path.join(ASSETS, 'logo.svg'), 'utf8').replace(/<svg([^>]*?)>/, (m) => m.replace(/viewBox="[^"]*"/, 'viewBox="0 0 232 48"'));
const logoMark = fs.readFileSync(path.join(ASSETS, 'logo-mark.svg'), 'utf8');
const faviconSvg = fs.readFileSync(path.join(ASSETS, 'favicon.svg'), 'utf8');

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function ruler(x, y, w, color) {
  let ticks = '';
  for (let i = 0; i <= w / 20; i++) {
    const h = i % 5 === 0 ? 12 : 5;
    ticks += `<line x1="${i * 20}" y1="0" x2="${i * 20}" y2="${-h}"/>`;
  }
  return `<g transform="translate(${x} ${y})" stroke="${color}" stroke-width="1"><line x1="0" y1="0" x2="${w}" y2="0" stroke-opacity=".45"/>${ticks}</g>`;
}

function frame() {
  return `
    <div class="frame"></div>
    <svg class="marks" width="1200" height="630" viewBox="0 0 1200 630" fill="none">
      <path d="M32 56V32h24M1144 32h24v24M32 574v24h24M1168 598v-24h-24" stroke="${D.muted}" stroke-opacity=".45" stroke-width="1.5"/>
    </svg>`;
}

const BASE_CSS = `
  *{box-sizing:border-box;margin:0}
  html,body{width:1200px;height:630px;overflow:hidden}
  body{font-family:${FONT};-webkit-font-smoothing:antialiased;text-rendering:geometricPrecision}
  .og{position:relative;width:1200px;height:630px;background:${D.bg};color:${D.ink};overflow:hidden}
  .frame{position:absolute;inset:0;background-image:linear-gradient(${D.border} 1px,transparent 1px),linear-gradient(90deg,${D.border} 1px,transparent 1px);background-size:64px 64px;opacity:.35;mask-image:linear-gradient(180deg,transparent,#000 30%,#000 70%,transparent)}
  .marks{position:absolute;inset:0}
  .brand{position:absolute;left:64px;top:56px;display:flex;align-items:center;gap:14px;color:${D.ink}}
  .brand svg{height:34px;width:auto;display:block}
  .brand .dot{width:8px;height:8px;border-radius:50%;background:${D.accent};margin-left:4px}
  .top-right{position:absolute;right:64px;top:56px;font:500 20px/1 ${MONO};color:${D.muted};letter-spacing:.06em}
  .kicker{position:absolute;left:64px;top:186px;width:56px;height:4px;border-radius:2px;background:${D.accent}}
  h1{position:absolute;left:64px;top:212px;width:820px;font-size:96px;line-height:1.02;font-weight:650;letter-spacing:-.035em;color:${D.ink}}
  h1.long{font-size:80px}
  .blurb{position:absolute;left:64px;top:346px;width:720px;font-size:28px;line-height:1.4;color:${D.muted};letter-spacing:-.005em}
  .tile{position:absolute;right:72px;top:214px;width:232px;height:232px;border-radius:28px;background:${D.surface};border:1px solid ${D.border};display:flex;align-items:center;justify-content:center;box-shadow:0 24px 48px -24px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.05)}
  .tile svg{width:124px;height:124px;color:${D.accent}}
  .count{position:absolute;left:64px;bottom:70px;display:flex;align-items:baseline;gap:12px}
  .count b{font-size:72px;font-weight:650;letter-spacing:-.04em;color:${D.accent};font-variant-numeric:tabular-nums;line-height:1}
  .count span{font-size:26px;color:${D.muted}}
  .count span em{font-style:normal;color:${D.muted}}
  .site{position:absolute;right:64px;bottom:76px;font:500 20px/1 ${MONO};color:${D.muted};letter-spacing:.02em}
  .rule{position:absolute;left:64px;right:64px;bottom:150px;height:1px;background:${D.border}}
`;

function categoryHtml(cat, index) {
  const title = CAT_TITLE[cat.id] || cat.name;
  const n = countByCat[cat.id] || 0;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${BASE_CSS}</style></head><body>
  <div class="og">
    ${frame()}
    <div class="brand">${logoInline}</div>
    <div class="top-right">${String(index + 1).padStart(2, '0')} / 08</div>
    <div class="kicker"></div>
    <h1 class="${title.length > 12 ? 'long' : ''}">${esc(title)}</h1>
    <p class="blurb">${esc(cat.blurb)}</p>
    <div class="tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${CAT_GLYPHS[cat.id] || CAT_GLYPHS.gen}</svg></div>
    <div class="rule"></div>
    <div class="count"><b>${n}</b><span>free browser-based tools<em> — no uploads, no sign-up</em></span></div>
    <div class="site">toolkitsmith.com/${CAT_SLUG[cat.id]}</div>
    ${ruler(64, 604, 1072, D.muted)}
  </div></body></html>`;
}

function homeHtml() {
  const n = tools.length;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${BASE_CSS}
    .home-title{position:absolute;left:64px;top:166px;width:900px;font-size:78px;line-height:1.04;font-weight:650;letter-spacing:-.035em;color:${D.ink};white-space:nowrap}
    .home-title .ember{color:${D.accent}}
    .home-sub{position:absolute;left:64px;top:352px;width:660px;font-size:27px;line-height:1.42;color:${D.muted}}
    .stats{position:absolute;left:64px;bottom:70px;display:flex;gap:44px}
    .stat b{display:block;font-size:44px;font-weight:650;letter-spacing:-.03em;color:${D.ink};font-variant-numeric:tabular-nums;line-height:1}
    .stat span{display:block;margin-top:8px;font-size:19px;color:${D.muted}}
    .stat.hot b{color:${D.accent}}
    .tile.sm{top:190px;width:250px;height:250px;right:64px}
    .tile.sm svg{width:132px;height:132px;color:${D.ink}}
  </style></head><body>
  <div class="og">
    ${frame()}
    <div class="brand">${logoInline}</div>
    <div class="top-right">toolkitsmith.com</div>
    <h1 class="home-title">Every tool you need,<br><span class="ember">right in your browser.</span></h1>
    <p class="home-sub">PDF, images, text, developer tools, converters and calculators. Free, private, and fast — nothing ever leaves your device.</p>
    <div class="tile sm"><svg viewBox="0 0 64 64" fill="currentColor"><rect x="14" y="20" width="38" height="6.5" rx="3.25"/><path d="M14 20L4.5 26.5H14Z"/><path d="M25 26.5H41L37.5 40H28.5Z"/><rect x="16" y="40" width="32" height="6.5" rx="3.25"/><circle cx="51.5" cy="15.5" r="5" fill="${D.accent}"/></svg></div>
    <div class="stats">
      <div class="stat hot"><b>${n}</b><span>free tools</span></div>
      <div class="stat"><b>8</b><span>categories</span></div>
      <div class="stat"><b>0</b><span>files uploaded</span></div>
      <div class="stat"><b>21</b><span>how-to guides</span></div>
    </div>
    ${ruler(64, 604, 1072, D.muted)}
  </div></body></html>`;
}

function previewHtml() {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    *{box-sizing:border-box;margin:0}
    html,body{width:1200px;height:720px;overflow:hidden}
    body{font-family:${FONT};-webkit-font-smoothing:antialiased}
    .wrap{display:grid;grid-template-columns:1fr 1fr;height:430px}
    .panel{display:flex;flex-direction:column;justify-content:center;gap:28px;padding:0 64px}
    .light{background:${L.bg};color:${L.ink}}
    .dark{background:${D.bg};color:${D.ink}}
    .label{font:600 13px/1 ${MONO};letter-spacing:.1em;text-transform:uppercase;opacity:.55}
    .row{display:flex;align-items:center;gap:28px;flex-wrap:wrap}
    .logo-lg svg{height:48px;width:auto;display:block}
    .logo-sm svg{height:28px;width:auto;display:block}
    .mark svg{width:56px;height:56px;display:block}
    .foot{background:${D.surface};height:290px;display:flex;align-items:center;justify-content:space-between;padding:0 64px;color:${D.ink}}
    .foot h2{font-size:22px;font-weight:600;letter-spacing:-.02em}
    .foot p{font-size:16px;color:${D.muted};margin-top:6px;max-width:460px;line-height:1.45}
    .sizes{display:flex;align-items:flex-end;gap:28px}
    .size{display:flex;flex-direction:column;align-items:center;gap:10px;font:500 13px/1 ${MONO};color:${D.muted}}
    .size svg{display:block}
    .fav16{width:16px;height:16px}.fav32{width:32px;height:32px}.fav48{width:48px;height:48px}.fav96{width:96px;height:96px}
  </style></head><body>
  <div class="wrap">
    <div class="panel light"><div class="label">Light — #FBFBF9</div><div class="row"><div class="logo-lg">${logoInline}</div><div class="mark">${logoMark}</div></div><div class="row"><div class="logo-sm">${logoInline}</div></div></div>
    <div class="panel dark"><div class="label">Dark — #0D0F12</div><div class="row"><div class="logo-lg">${logoInline}</div><div class="mark">${logoMark}</div></div><div class="row"><div class="logo-sm">${logoInline}</div></div></div>
  </div>
  <div class="foot">
    <div><h2>Favicon &amp; app icons</h2><p>Dark rounded plate, light anvil mark and a single Ember spark. Drawn for 16 px first.</p></div>
    <div class="sizes">
      <div class="size"><div class="fav96">${faviconSvg.replace('<svg', '<svg class="fav96"')}</div>96</div>
      <div class="size"><div class="fav48">${faviconSvg.replace('<svg', '<svg class="fav48"')}</div>48</div>
      <div class="size"><div class="fav32">${faviconSvg.replace('<svg', '<svg class="fav32"')}</div>32</div>
      <div class="size"><div class="fav16">${faviconSvg.replace('<svg', '<svg class="fav16"')}</div>16</div>
    </div>
  </div></body></html>`;
}

function iconHtml(size) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    *{box-sizing:border-box;margin:0}
    html,body{width:${size}px;height:${size}px;background:transparent;overflow:hidden}
    svg{width:${size}px;height:${size}px;display:block}
  </style></head><body>${faviconSvg.replace(/var\(--accent, #E4572E\)/g, '#FF7A4D')}</body></html>`;
}

async function launchBrowser() {
  const attempts = [
    process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : null,
    {},
    { channel: 'chrome' },
    { channel: 'msedge' }
  ].filter(Boolean);
  for (const opts of attempts) {
    try { return await chromium.launch({ headless: true, ...opts }); } catch {}
  }
  throw new Error('Could not launch a browser. Run "npx playwright install chromium" or set CHROME_PATH.');
}

const browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });

async function shot(html, out, { width = 1200, height = 630, transparent = false } = {}) {
  await page.setViewportSize({ width, height });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts && document.fonts.ready);
  await page.screenshot({ path: out, omitBackground: transparent, fullPage: false });
  console.log('wrote', path.relative(ROOT, out));
}

await shot(homeHtml(), path.join(OG_DIR, 'home.png'));
for (let i = 0; i < categories.length; i++) {
  const cat = categories[i];
  await shot(categoryHtml(cat, i), path.join(OG_DIR, `${CAT_SLUG[cat.id]}.png`));
}
await shot(previewHtml(), path.join(OG_DIR, 'preview-logo.png'), { height: 720 });

await shot(iconHtml(180), path.join(ASSETS, 'apple-touch-icon.png'), { width: 180, height: 180, transparent: true });
await shot(iconHtml(192), path.join(ASSETS, 'icon-192.png'), { width: 192, height: 192, transparent: true });
await shot(iconHtml(512), path.join(ASSETS, 'icon-512.png'), { width: 512, height: 512, transparent: true });
fs.copyFileSync(path.join(ASSETS, 'icon-192.png'), path.join(ASSETS, 'icons', 'icon-192.png'));
fs.copyFileSync(path.join(ASSETS, 'icon-512.png'), path.join(ASSETS, 'icons', 'icon-512.png'));
fs.copyFileSync(path.join(ASSETS, 'favicon.svg'), path.join(ASSETS, 'icon.svg'));
console.log('wrote assets/icon.svg (synced from favicon.svg)');

await browser.close();
