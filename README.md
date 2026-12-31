# ToolkitSmith — 150+ Free Online Tools (Private · Offline-Ready · PWA)

ToolkitSmith is a free, static progressive web app with **150 browser-based tools** across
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
toolkitsmith/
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
cd toolkitsmith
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

The production domain is **https://toolkitsmith.com** (Cloudflare Pages project `toolkitsmith`,
deployed from `main` by `.github/workflows/deploy.yml`). `scripts/build.mjs` defaults to that
domain; override with the `SITE_URL` environment variable if you need a preview build.
`robots.txt`, `sitemap.xml`, canonical/og URLs and the legal pages use the same domain.

Static hosting also works as-is on GitHub Pages, Netlify, Vercel or any shared host — run
`node scripts/build.mjs` after changing the domain.

### Custom domain (Cloudflare Pages)

1. In Cloudflare Pages → project `toolkitsmith` → Custom domains, add `toolkitsmith.com` and
   `www.toolkitsmith.com`.
2. Point the registrar nameservers (mihanwebhost) to the Cloudflare nameservers assigned to
   the zone, then let Cloudflare create the DNS records for Pages.
3. After TLS is active, add `www` → apex redirect (Cloudflare Redirect Rules or Pages rule).

### Search Console & analytics

- Google Search Console: verify the `https://toolkitsmith.com/` URL-prefix property with the
  existing `google3e927c3ee128cf56.html` file, then submit `sitemap.xml`.
- Analytics: add the provider snippet (or Cloudflare Web Analytics token) in
  `assets/js/config.js` → `customScripts.head`, or paste it in `index.html` and generated
  pages; disclose it in `/privacy/`.

## Monetization

See **MONETIZATION.md** for step-by-step Google AdSense setup and how to plug in
app-install / CPA offers (paid per click or install).

### Analytics, consent and IndexNow

- Analytics is optional and consent-gated: set `cloudflareAnalyticsToken` in
  `assets/js/config.js` (Cloudflare dashboard → Web Analytics → JS snippet token). The
  beacon is injected only after the visitor accepts in the cookie banner (`assets/js/consent.js`).
- IndexNow runs automatically after each production deploy (`scripts/indexnow.mjs`); the key
  file `a89768af6358be384bef135c655b5328.txt` is served from the site root.
