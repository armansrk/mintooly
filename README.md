# ToolkitGenie — 150+ Free Online Tools (Private · Offline-Ready · PWA)

ToolkitGenie is a free, static progressive web app with **150 browser-based tools** across
8 categories. Every tool runs **entirely on the user's device** — files are never uploaded —
and the whole toolbox works **offline** after the first visit.

Inspired by ilovepdf / iloveimg, but broader: PDF, Image, Text, Developer, Unit Converters,
Calculators, Web/SEO and Generators.

## What's inside

| Category | Count | Examples |
|---|---|---|
| PDF Tools | 11 | Merge, Split, Extract/Delete pages, Rotate, Images→PDF, PDF→JPG, PDF→Text, Page numbers, Watermark, Info |
| Image Tools | 14 | Compress, Resize, Convert (PNG/JPG/WebP), Crop, Rotate, Flip, Grayscale, Blur, Watermark, Favicon pack, Circle crop, Color picker, Image→Base64, Base64→Image |
| Text Tools | 30 | Case converters (camel/snake/kebab/…), Counters, Sort/Dedupe lines, Shuffle, Extract emails/URLs/numbers, Word frequency, Diff, Palindrome |
| Developer Tools | 33 | JSON format/minify/CSV, CSV→JSON, XML format, HTML/CSS/JS minify, Base64/URL/Hex/Binary/ROT13/Caesar/Morse, MD5/SHA-1/SHA-256/SHA-512, Regex tester, JWT decoder, Timestamp, Color & contrast, Markdown preview, File→Base64, URL parser |
| Unit Converters | 23 | Length, Weight, Temperature, Area, Volume, Speed, Time, Data, Pressure, Energy, Power, Angle, Frequency, Fuel, Number bases + quick pair converters (kg↔lbs, cm↔in, km↔mi, °C↔°F) |
| Calculators | 24 | Percentage, Discount, Tip, VAT, Markup/Margin, Interest, Loan EMI, BMI, Calories, Age, Date diff/add, Time duration, Aspect ratio, Average, Std dev, Fraction, Roman numerals, Electricity & fuel cost, Square root |
| Web & SEO | 7 | Slug, Meta tags, Open Graph, robots.txt, XML sitemap, UTM builder, .htaccess redirects |
| Generators | 8 | Password, UUID, QR code, Lorem ipsum, Random number, Coin flip, Dice, Random picker |

## Highlights

- **Cinematic homepage** — living canvas background, GSAP ScrollTrigger pinned hero that zooms
  into the core object, zoom-portal section, pinned horizontal "How it works" story, animated
  category rows, mouse-reactive 3D card stack, final reveal. Lenis smooth scrolling.
- **PWA** — installable, service worker caches the app shell + vendor libs for offline use.
- **Light + dark theme** (auto from system, toggle in header, stored in localStorage).
- **SEO-ready** — 150 statically generated tool pages with titles, descriptions, canonical URLs,
  JSON-LD (`SoftwareApplication` + `FAQPage`), sitemap.xml and internal links.
- **Monetization-ready** — Google AdSense + any custom network/CPI offer slots (see below).

## Project structure

```
toolkitgenie/
├─ index.html                 # cinematic homepage + live catalog
├─ manifest.webmanifest, sw.js
├─ robots.txt, sitemap.xml, ads.txt
├─ about/, privacy/, terms/   # legal pages
├─ tools/<slug>/index.html    # 150 generated tool pages
├─ scripts/build.mjs          # regenerates tool pages + sitemap
└─ assets/
   ├─ styles.css
   ├─ icon.svg
   ├─ js/
   │  ├─ tools-data.js        # the whole catalog (slug, title, desc, engine, params)
   │  ├─ core.js              # DOM helpers, ZIP, CSV, downloads, toasts
   │  ├─ engines-text.js, engines-dev.js, engines-calc.js, engines-file.js, engines-webgen.js
   │  ├─ config.js            # Ads / offers / site config  ← put your IDs here
   │  ├─ app.js               # shell: catalog, search, theme, PWA, ads
   │  └─ home-motion.js       # GSAP + Lenis + living canvas
   └─ vendor/                 # pdf-lib, pdf.js, qrcode, gsap, ScrollTrigger, lenis (local)
```

## Run locally

```bash
cd toolkitgenie
python -m http.server 4180
# open http://127.0.0.1:4180/
```

## Add a tool

1. Append an entry to `assets/js/tools-data.js`:
   `T('slug','Title','category','engine',{params},'Description','keywords')`.
2. Reuse an existing engine (most tool types are covered) or register a new one with
   `Nivra.registerEngine('myEngine', (mount, params) => { ... })`.
3. Rebuild the static pages: `node scripts/build.mjs`.

## Deploy

Static hosting works as-is: GitHub Pages (upload folder, enable Pages), Cloudflare Pages,
Netlify, Vercel, or any shared host. Then update `SITE` in `scripts/build.mjs`,
`robots.txt`, `sitemap.xml` and canonical URLs to your real domain, and re-run the build.

## Monetization

See **MONETIZATION.md** for step-by-step Google AdSense setup and how to plug in
app-install / CPA offers (paid per click or install).
