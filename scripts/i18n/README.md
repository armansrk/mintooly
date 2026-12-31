# ToolkitSmith i18n

Localized copy of the site lives under `/<code>/` with the **same English slugs**; English stays at the root URLs.

| Locale | URL | `<html lang>` | `dir` | Native name | `og:locale` |
| --- | --- | --- | --- | --- | --- |
| English | `/` | `en` | `ltr` | English | `en_US` |
| es | `/es/` | `es` | `ltr` | Español | `es_ES` |
| pt-br | `/pt-br/` | `pt-BR` | `ltr` | Português (Brasil) | `pt_BR` |
| de | `/de/` | `de` | `ltr` | Deutsch | `de_DE` |
| fr | `/fr/` | `fr` | `ltr` | Français | `fr_FR` |
| ja | `/ja/` | `ja` | `ltr` | 日本語 | `ja_JP` |
| id | `/id/` | `id` | `ltr` | Bahasa Indonesia | `id_ID` |
| hi | `/hi/` | `hi` | `ltr` | हिन्दी | `hi_IN` |
| ar | `/ar/` | `ar` | `rtl` | العربية | `ar_AR` |
| tr | `/tr/` | `tr` | `ltr` | Türkçe | `tr_TR` |

Localized pages generated per locale (40): `/…/` home, `/…/tools/` all-tools index, the 8 category hubs
`/…/categories/<cat-slug>/`, and the 30 priority tool pages `/…/tools/<tool-slug>/`. Everything else
(guides, about, contact, privacy, terms, the other 150 tools) stays English-only; localized pages link to
the English URL for those.

## Files

```
scripts/i18n/
  locales.mjs        LOCALES + English metadata, CAT_SLUG, PRIORITY_TOOLS, pagePath(), alternates()
  source/en.json     complete English source strings (the ONE file translators work from)
  extract-en.mjs     regenerates source/en.json from the English site data
  locales/<code>/    translator-owned parts, e.g. 00-ui.json, 10-home.json, 20-categories.json …
  load.mjs           deep-merges every *.json part of a locale over en.json
  validate.mjs       CLI validator (completeness, placeholders, untranslated values, meta lengths)
  home.mjs           homepage template (English + localized)
  render.mjs         localized page renderer (home, tools index, categories, tools)
  switcher.mjs       language switcher + hreflang helpers
  shared.mjs         escaping / JSON-LD / SVG icon primitives shared with build.mjs
```

`scripts/build.mjs` imports these modules: it renders the English homepage from `home.mjs` (identical
markup to the old static page plus hreflang, switcher and real counts), generates the 9 × 40 localized
pages from the locale bundles, and writes the sitemap with `xhtml:link` alternates.

## en.json schema

Top-level keys (5): `ui`, `home`, `toolsIndex`, `categories`, `tools` — 1044 strings in total.

- `ui` — shell strings shared by every localized page: skip link, header nav labels (`nav.*`), `allTools`,
  `toggleTheme`, `themeDark`, `themeLight`, `installApp`, `orgDescription`, `trust[]` (4 items), footer
  headings/links (`footerTagline`, `footerPopular`, `footerCategories`, `footerSite`, `footerGuides`,
  `footerAllTools`, `footerAbout`, `footerContact`, `footerPrivacy`, `footerTerms`, `footerBottom`),
  `home`, `breadcrumbAria`, `language`, `guidesHeading`, `otherCategories`, section headings
  (`faqHeading`, `categoryFaqHeading`, `whatIs`, `howToUse`, `exampleHeading`, `tipsHeading`,
  `privacyHeading`, `relatedCategory`, `browseAllCategory`, `readGuide`, `popularTools`),
  `freeToolsPill`, `categoryLead`, `categoryBannerAlt`, `toolTitle`, `categoryTitle`,
  `categoryMetaDesc`, `shareHeading`, `shareText`, `shareOn.{x,whatsapp,telegram,linkedin,facebook}`.
- `home` — homepage meta (`title`, `description`, `ogTitle`, `ogDescription`, `imageAlt`,
  `footerTagline`), hero (`kicker`, `headline[3]` — last line is rendered in `<em>`, `subtitle`,
  `searchPlaceholder`, `searchAria`, `chips.{7}`, `stats[3]` labels, `heroTags[4]`), category section
  (`categoriesPill`, `categoriesHeading[2]`, `categoriesSub`, `categoryTiles.{8}`, `categoryCount`),
  privacy band (`privacyPill`, `privacyHeading[2]`, `privacyBody`, `privacyPoints[3]`, `privacyArtAlt`),
  catalog (`catalogPill`, `catalogHeading`, `catalogCountAll`, `catalogCountMatch`, `catalogNoResults`),
  guides (`guidesPill`, `guidesHeading`, `guidesCta`), closing CTA (`ctaPill`, `ctaHeading`, `ctaBody`,
  `ctaButton`).
- `toolsIndex` — `title`, `description`, `h1`, `lead`, `pill`, `home`, `allTools`.
- `categories.<id>` (8 ids: `pdf image text dev convert calc web gen`) — `name`, `blurb`, `intro`
  (the long category paragraph), `faqs` — 5 `[question, answer]` pairs.
- `tools.<slug>` (30 priority slugs) — `title`, `desc`, `intro`, `bullets[]`, `steps[]`, `tips[]`,
  `example` (may be `""`), `privacy[]`, `faqs[]` — `[question, answer]` pairs (4 for tools with rich
  editorial content, 5 for the rest — copy the English array lengths exactly).

### Placeholder conventions

Values are plain text; the renderer escapes HTML. `{token}` placeholders must be kept **identically**
in the translation (same names, same count) — the validator fails when they differ.

| Token | Meaning | Example English template |
| --- | --- | --- |
| `{n}` | a count (tools, categories, tools in a category, guides) | `{n} tools · 0 uploads · free forever` |
| `{c}` | number of categories (8) | `{n} tools in {c} categories` |
| `{shown}` | tools matching the current search | `{shown} of {total} tools match “{q}”` |
| `{total}` | total tools in the catalog | see above |
| `{q}` | the search query the visitor typed | see above |
| `{title}` | a tool / guide title | `What is {title}?` |
| `{category}` | localized category name | `Related {category}` |
| `{name}` | category display name | `{name} — {n} Free Online Tools \| ToolkitSmith` |
| `{nameLower}` | category name lowercased | `{blurb} {n} free, browser-based {nameLower} …` |
| `{blurb}` | category blurb | `{blurb} Every tool runs in your browser …` |

Arrays marked with a length (`headline[3]`, `faqs[5]`, `trust[4]`, …) must be translated with exactly
the same number of items, in the same order.

## Translating a locale

Write JSON files into `scripts/i18n/locales/<code>/` (create the folder; the 9 locale folders are
owned by the translation subagents, the repo ships with only `.gitkeep`). Files are merged in sorted
filename order and **deep-merged**, e.g. `00-ui.json`, `10-home.json`, `20-tools-a.json`,
`30-tools-b.json`. Each file can hold any subset of the tree; arrays are replaced whole (never merged
element by element), so a translated array must be complete.

```jsonc
// scripts/i18n/locales/es/00-ui.json
{ "ui": { "skipToContent": "Saltar al contenido", "nav": { "pdf": "PDF", "image": "Imagen" } } }
```

Anything not yet written falls back to English at build time, so a half-finished locale still builds.
Validate while working:

```bash
node scripts/i18n/validate.mjs --locale es        # errors + warnings for one locale (exit 1 on errors)
node scripts/i18n/validate.mjs --locale es --quiet  # errors only
node scripts/i18n/validate.mjs                    # every locale folder that has JSON parts
```

Checks:

- every key in `en.json` exists with the same shape (objects, array lengths, non-empty strings);
- `{placeholders}` are identical to English;
- no value is still identical to the English source, unless nothing but brand/proper nouns, numbers and
  placeholders remains (allowed: ToolkitSmith, PDF, PNG, JPG, JSON, QR, URL, HTML, CSS, UUID, JWT,
  Base64, WiFi, WhatsApp, `A–Z`, `Image`, … — see `PROPER_NOUNS` in `validate.mjs`);
- warnings: meta title > 65 chars, meta description outside 70–165 chars (rendered with the real
  templates and counts), unknown keys.

## Adding a locale

1. Add an entry to `LOCALES` in `locales.mjs` (`code`, `hreflang`, `htmlLang`, `dir`, `name`, `short`,
   `ogLocale`).
2. Create `scripts/i18n/locales/<code>/` and translate `source/en.json` value by value.
3. Run `node scripts/i18n/validate.mjs --locale <code>` then `node scripts/build.mjs`.
4. Add the code to the locale loop in `.github/workflows/deploy.yml` so `dist/` includes the folder.

Nothing else needs to change: URL paths, hreflang, switcher entries, sitemap entries and RTL/font
handling are all derived from `LOCALES`.

## Keeping English in sync

`source/en.json` is generated from the English site data (`assets/js/tools-data.js`,
`scripts/content.mjs`, `scripts/tool-content/*.mjs`) by `extract-en.mjs`:

```bash
node scripts/i18n/extract-en.mjs   # rewrite source/en.json after English copy changes
```

The build and validator read `source/en.json` as the English source, so run the extractor whenever
English copy changes; unchanged English produces byte-identical output.

## Rendering notes

- Localized pages are root-absolute (`/assets/…`, `/sw.js`, `/<code>/…`); English pages stay relative.
- Localized homepages ship the English + priority-tool catalog statically inside `#catalog`
  (indexable without JS). `assets/js/app.js` skips re-rendering when `#catalog` / `#related-tools`
  already have children, takes the root-absolute base from `<body data-base="/">`, and reads the
  search-count templates from `data-count-all` / `data-count-match`.
- The language switcher is a native `<details>` in the header actions (works without JS). Priority
  pages link to their equivalents; pages without a localized copy send non-English languages to that
  locale's homepage.
- hreflang alternates (en + 9 locales + x-default) appear on the English homepage, `/tools/`, the 8
  English category hubs, the 30 English priority tool pages and every localized page. Non-priority
  English pages have none.
- CSS additions live at the end of `assets/theme-v2.css` (switcher, `[dir="rtl"]` fixes, per-script
  system font stacks — no web fonts, CSP is `'self'`).
- `sw.js` bumps `VERSION`; navigation is network-first with cache fallback and `/offline` as the final
  fallback, so localized pages behave like English ones (cached after first visit, offline otherwise).
