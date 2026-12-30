/* Generates ToolkitGenie inline SVG artwork: category banners + privacy illustration.
   Usage: node scripts/make-art.mjs
*/
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const IMG = path.join(ROOT, 'assets', 'img');
fs.mkdirSync(IMG, { recursive: true });

const ICONS = {
  pdf: '<path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 16-5-5-9 9"/>',
  text: '<path d="M4 6h16M4 11h10M4 16h13M4 21h7"/>',
  dev: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
  convert: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 7h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>',
  web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9S14.5 18.3 12 21M12 3c-2.5 2.7-3.8 5.7-3.8 9S9.5 18.3 12 21"/>',
  gen: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/><circle cx="12" cy="12" r="3.5"/>'
};
const HUES = {
  pdf: ['#0E9F6E', '#0B3B2E'], image: ['#12B886', '#0E9F6E'], text: ['#0E9F6E', '#2EE6A8'],
  dev: ['#0B7A55', '#0E9F6E'], convert: ['#0E9F6E', '#0A6B52'], calc: ['#0E9F6E', '#FF5A1F'],
  web: ['#0A7A55', '#12B886'], gen: ['#0B7A55', '#FF5A1F']
};

const banner = (id, title, subtitle) => {
  const [a, b] = HUES[id] || HUES.gen;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" aria-label="${title}">
  <defs>
    <radialGradient id="g1-${id}" cx="16%" cy="8%" r="80%"><stop offset="0" stop-color="${a}" stop-opacity=".34"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></radialGradient>
    <radialGradient id="g2-${id}" cx="90%" cy="96%" r="74%"><stop offset="0" stop-color="${b}" stop-opacity=".26"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></radialGradient>
    <linearGradient id="glyph-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
    <pattern id="dots-${id}" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.15" fill="#0C1410" fill-opacity=".1"/></pattern>
    <filter id="blur-${id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="52"/></filter>
  </defs>
  <rect width="1200" height="420" rx="26" fill="#F7F8F4"/>
  <rect width="1200" height="420" rx="26" fill="url(#dots-${id})"/>
  <g filter="url(#blur-${id})">
    <circle cx="170" cy="40" r="200" fill="${a}" fill-opacity=".3"/>
    <circle cx="1040" cy="400" r="210" fill="${b}" fill-opacity=".22"/>
  </g>
  <rect width="1200" height="420" rx="26" fill="url(#g1-${id})"/>
  <rect width="1200" height="420" rx="26" fill="url(#g2-${id})"/>
  <rect x="1" y="1" width="1198" height="418" rx="25" fill="none" stroke="#0C1410" stroke-opacity=".12"/>
  <g opacity=".55">
    <path d="M-40 330 C 240 180 430 420 720 250 S 1080 140 1260 210" fill="none" stroke="url(#glyph-${id})" stroke-width="2"/>
  </g>
  <circle cx="1032" cy="210" r="146" fill="none" stroke="#0C1410" stroke-opacity=".14" stroke-width="1.5"/>
  <circle cx="1032" cy="210" r="192" fill="none" stroke="#0C1410" stroke-opacity=".1" stroke-width="1.5" stroke-dasharray="5 9"/>
  <circle cx="1032" cy="210" r="104" fill="#ffffff" stroke="#0C1410" stroke-opacity=".18"/>
  <g transform="translate(960 138) scale(6)" fill="none" stroke="url(#glyph-${id})" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round">${ICONS[id] || ICONS.gen}</g>
  <text x="64" y="92" fill="#0C1410" fill-opacity=".55" font-family="ui-monospace, Menlo, monospace" font-size="15" font-weight="600" letter-spacing="4">TOOLKITGENIE</text>
  <text x="64" y="176" fill="#0C1410" font-family="Inter, Segoe UI, system-ui, sans-serif" font-size="60" font-weight="800" letter-spacing="-1.6">${title}</text>
  <text x="64" y="228" fill="#58655C" font-family="Inter, Segoe UI, system-ui, sans-serif" font-size="23">${subtitle}</text>
  <rect x="64" y="290" width="318" height="52" rx="26" fill="#0C1410"/>
  <text x="94" y="323" fill="#ECEFE8" font-family="Inter, Segoe UI, system-ui, sans-serif" font-size="19" font-weight="600">Free · No uploads · Offline</text>
</svg>`;
};

const cats = [
  ['pdf', 'PDF Tools', 'Merge, split, rotate, convert and unlock PDFs in your browser'],
  ['image', 'Image Tools', 'Compress, resize, convert, crop and color-pick images'],
  ['text', 'Text Tools', 'Count, transform, clean and analyze any text'],
  ['dev', 'Developer Tools', 'Format, encode, hash and debug without leaving the page'],
  ['convert', 'Unit Converters', 'Length, weight, temperature, data, speed and more'],
  ['calc', 'Calculators', 'Loans, health, dates, percentages and everyday math'],
  ['web', 'Web & SEO Tools', 'Meta tags, robots.txt, slugs, UTM links and more'],
  ['gen', 'Generators', 'Passwords, QR codes, UUIDs and random data']
];
for (const [id, title, sub] of cats) {
  fs.writeFileSync(path.join(IMG, `cat-${id}.svg`), banner(id, title, sub), 'utf8');
}

/* Privacy illustration used on the homepage zoom scene */
const privacy = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 560" width="560" height="560" role="img" aria-label="Processing happens on your device">
  <defs>
    <radialGradient id="pg1" cx="28%" cy="18%" r="80%"><stop offset="0" stop-color="#2ee6a8" stop-opacity=".5"/><stop offset="1" stop-color="#2ee6a8" stop-opacity="0"/></radialGradient>
    <radialGradient id="pg2" cx="82%" cy="88%" r="72%"><stop offset="0" stop-color="#0e9f6e" stop-opacity=".32"/><stop offset="1" stop-color="#0e9f6e" stop-opacity="0"/></radialGradient>
    <linearGradient id="pshield" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2ee6a8"/><stop offset="1" stop-color="#0e9f6e"/></linearGradient>
    <linearGradient id="pcard" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#F4F7F2"/></linearGradient>
    <filter id="pblur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="34"/></filter>
  </defs>
  <g filter="url(#pblur)"><circle cx="150" cy="120" r="150" fill="#2ee6a8" fill-opacity=".38"/><circle cx="430" cy="450" r="170" fill="#0e9f6e" fill-opacity=".26"/></g>
  <g fill="none" stroke="#0C1410" stroke-opacity=".16">
    <circle cx="280" cy="280" r="212"/><circle cx="280" cy="280" r="164" stroke-dasharray="5 9"/>
    <ellipse cx="280" cy="280" rx="232" ry="86" transform="rotate(-24 280 280)"/>
    <ellipse cx="280" cy="280" rx="232" ry="86" transform="rotate(34 280 280)" stroke-opacity=".08"/>
  </g>
  <g>
    <circle cx="96" cy="332" r="9" fill="#2ee6a8"/><circle cx="470" cy="176" r="7" fill="#0e9f6e"/><circle cx="392" cy="452" r="6" fill="#FF5A1F"/><circle cx="168" cy="150" r="5" fill="#0C1410" fill-opacity=".5"/>
  </g>
  <rect x="140" y="212" width="280" height="176" rx="22" fill="url(#pcard)" stroke="#0C1410" stroke-opacity=".22"/>
  <path d="M166 214 L280 160 L394 214" fill="none" stroke="#0C1410" stroke-opacity=".22" stroke-width="3" stroke-linejoin="round"/>
  <rect x="174" y="242" width="200" height="13" rx="6.5" fill="#0C1410" fill-opacity=".18"/>
  <rect x="174" y="268" width="146" height="10" rx="5" fill="#0C1410" fill-opacity=".1"/>
  <rect x="174" y="288" width="170" height="10" rx="5" fill="#0C1410" fill-opacity=".08"/>
  <rect x="174" y="322" width="86" height="30" rx="15" fill="url(#pshield)"/>
  <g transform="translate(252 132)">
    <path d="M66 0 L118 24 V72 C118 114 92 144 66 156 C40 144 14 114 14 72 V24 Z" fill="#0C1410" stroke="url(#pshield)" stroke-width="3"/>
    <path d="M42 80 L60 98 L94 58" fill="none" stroke="url(#pshield)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <text x="280" y="470" text-anchor="middle" fill="#0C1410" fill-opacity=".62" font-family="Inter, Segoe UI, system-ui, sans-serif" font-size="19" font-weight="600" letter-spacing="1">0 bytes uploaded</text>
</svg>`;
fs.writeFileSync(path.join(IMG, 'privacy-art.svg'), privacy, 'utf8');
console.log('Wrote 8 category banners + privacy-art.svg to assets/img/');
