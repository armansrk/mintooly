/* Generates Toolmint inline SVG artwork: category banners + privacy illustration.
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
  pdf: ['#ff5f6d', '#ffc371'], image: ['#8b5cf6', '#22d3ee'], text: ['#22d3ee', '#6366f1'],
  dev: ['#6366f1', '#ec4899'], convert: ['#34d399', '#22d3ee'], calc: ['#f59e0b', '#f43f5e'],
  web: ['#38bdf8', '#a78bfa'], gen: ['#a855f7', '#f472b6']
};

const banner = (id, title, subtitle) => {
  const [a, b] = HUES[id] || HUES.gen;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" aria-label="${title}">
  <defs>
    <radialGradient id="g1-${id}" cx="18%" cy="12%" r="80%"><stop offset="0" stop-color="${a}" stop-opacity=".55"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></radialGradient>
    <radialGradient id="g2-${id}" cx="88%" cy="92%" r="70%"><stop offset="0" stop-color="${b}" stop-opacity=".5"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></radialGradient>
    <linearGradient id="sheen-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <linearGradient id="glyph-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
    <pattern id="dots-${id}" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.2" fill="#ffffff" fill-opacity=".09"/></pattern>
    <filter id="blur-${id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="46"/></filter>
  </defs>
  <rect width="1200" height="420" rx="28" fill="#070a16"/>
  <rect width="1200" height="420" rx="28" fill="url(#dots-${id})"/>
  <g filter="url(#blur-${id})">
    <circle cx="180" cy="60" r="200" fill="${a}" fill-opacity=".38"/>
    <circle cx="1020" cy="380" r="220" fill="${b}" fill-opacity=".34"/>
  </g>
  <rect width="1200" height="420" rx="28" fill="url(#g1-${id})"/>
  <rect width="1200" height="420" rx="28" fill="url(#g2-${id})"/>
  <g opacity=".5">
    <path d="M-40 330 C 240 180 430 420 720 250 S 1080 140 1260 210" fill="none" stroke="url(#glyph-${id})" stroke-width="2"/>
    <path d="M-40 370 C 240 230 460 470 740 300 S 1090 190 1260 260" fill="none" stroke="#ffffff" stroke-opacity=".16" stroke-width="1.5"/>
  </g>
  <circle cx="1030" cy="210" r="150" fill="none" stroke="url(#glyph-${id})" stroke-opacity=".5" stroke-width="1.5"/>
  <circle cx="1030" cy="210" r="196" fill="none" stroke="#ffffff" stroke-opacity=".08" stroke-width="1.5"/>
  <circle cx="1030" cy="210" r="104" fill="#0b1020" fill-opacity=".72" stroke="#ffffff" stroke-opacity=".14"/>
  <g transform="translate(958 138) scale(6)" fill="none" stroke="url(#glyph-${id})" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round">${ICONS[id] || ICONS.gen}</g>
  <text x="64" y="92" fill="url(#glyph-${id})" font-family="Inter, Segoe UI, system-ui, sans-serif" font-size="17" font-weight="700" letter-spacing="4">TOOLMINT</text>
  <text x="64" y="176" fill="#f4f6ff" font-family="Inter, Segoe UI, system-ui, sans-serif" font-size="62" font-weight="800" letter-spacing="-1.5">${title}</text>
  <text x="64" y="228" fill="#a6b0cf" font-family="Inter, Segoe UI, system-ui, sans-serif" font-size="24">${subtitle}</text>
  <rect x="64" y="288" width="330" height="58" rx="29" fill="#ffffff" fill-opacity=".07" stroke="#ffffff" stroke-opacity=".12"/>
  <text x="96" y="324" fill="#e7ebff" font-family="Inter, Segoe UI, system-ui, sans-serif" font-size="21" font-weight="600">Free · No uploads · Offline</text>
  <rect x="0" y="0" width="1200" height="420" rx="28" fill="url(#sheen-${id})"/>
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
    <radialGradient id="pg1" cx="30%" cy="20%" r="80%"><stop offset="0" stop-color="#8b5cf6" stop-opacity=".55"/><stop offset="1" stop-color="#8b5cf6" stop-opacity="0"/></radialGradient>
    <radialGradient id="pg2" cx="80%" cy="85%" r="70%"><stop offset="0" stop-color="#22d3ee" stop-opacity=".5"/><stop offset="1" stop-color="#22d3ee" stop-opacity="0"/></radialGradient>
    <linearGradient id="pshield" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a78bfa"/><stop offset="1" stop-color="#22d3ee"/></linearGradient>
    <linearGradient id="pglass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".22"/><stop offset="1" stop-color="#ffffff" stop-opacity=".03"/></linearGradient>
    <filter id="pblur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="30"/></filter>
  </defs>
  <g filter="url(#pblur)"><circle cx="150" cy="120" r="150" fill="#8b5cf6" fill-opacity=".5"/><circle cx="430" cy="450" r="170" fill="#22d3ee" fill-opacity=".42"/></g>
  <rect width="560" height="560" fill="url(#pg1)"/>
  <rect width="560" height="560" fill="url(#pg2)"/>
  <g fill="none" stroke="#ffffff" stroke-opacity=".14">
    <circle cx="280" cy="280" r="210"/><circle cx="280" cy="280" r="164" stroke-dasharray="6 10"/>
    <ellipse cx="280" cy="280" rx="230" ry="86" transform="rotate(-24 280 280)"/>
    <ellipse cx="280" cy="280" rx="230" ry="86" transform="rotate(34 280 280)" stroke-opacity=".08"/>
  </g>
  <g opacity=".9">
    <circle cx="96" cy="332" r="9" fill="#a78bfa"/><circle cx="470" cy="176" r="7" fill="#22d3ee"/><circle cx="392" cy="452" r="6" fill="#f472b6"/><circle cx="168" cy="150" r="5" fill="#38bdf8"/>
  </g>
  <rect x="146" y="208" width="268" height="176" rx="22" fill="url(#pglass)" stroke="#ffffff" stroke-opacity=".2"/>
  <path d="M170 210 L280 158 L390 210" fill="none" stroke="#ffffff" stroke-opacity=".26" stroke-width="3" stroke-linejoin="round"/>
  <rect x="180" y="238" width="200" height="14" rx="7" fill="#ffffff" fill-opacity=".28"/>
  <rect x="180" y="266" width="150" height="10" rx="5" fill="#ffffff" fill-opacity=".16"/>
  <rect x="180" y="286" width="172" height="10" rx="5" fill="#ffffff" fill-opacity=".12"/>
  <rect x="180" y="322" width="86" height="30" rx="15" fill="url(#pshield)" fill-opacity=".85"/>
  <g transform="translate(258 146)">
    <path d="M62 0 L112 22 V70 C112 110 88 140 62 152 C36 140 12 110 12 70 V22 Z" fill="#0b1020" fill-opacity=".82" stroke="url(#pshield)" stroke-width="3"/>
    <path d="M38 78 L56 96 L90 56" fill="none" stroke="url(#pshield)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <text x="280" y="470" text-anchor="middle" fill="#c9d2f0" font-family="Inter, Segoe UI, system-ui, sans-serif" font-size="19" font-weight="600" letter-spacing="1">0 bytes uploaded</text>
</svg>`;
fs.writeFileSync(path.join(IMG, 'privacy-art.svg'), privacy, 'utf8');
console.log('Wrote 8 category banners + privacy-art.svg to assets/img/');
