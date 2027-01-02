# ToolkitSmith article standard

**What “complete” means for a ToolkitSmith article, and how we score it.**
Researched 2027-01-01 against seven competitor articles before writing this standard.

The standard is enforced by the build (`scripts/articles.mjs` + `scripts/build.mjs`), not by memory:
every guide that ships gets a table of contents, byline with dates, generated SVG figures,
related links, a tool CTA and four JSON-LD blocks automatically. Authors add the parts a
machine cannot generate: the writing, the data figures, the tables and the FAQs.

---

## 1. Competitor research (measured 2027-01-01)

Each page was fetched and measured: visible words, H2/H3 count, images, links, FAQ section.

| Competitor article | Words | H2 | H3 | Images | Links | FAQ | Notes |
|---|---|---|---|---|---|---|---|
| iLovePDF — *Compress a PDF to 200KB/300KB/500KB/1MB* | ~1,595 | 8 | 14 | 0 | 0 | yes | Long, question-shaped headings, one answer per size |
| iLovePDF — *Compress PDF files for free* | ~686 | 4 | 2 | 7 | 69 | yes | Short body, screenshots plus heavy internal linking |
| Smallpdf — *Compress PDF to a chosen size* | ~1,291 | 7 | 15 | 1 | 55 | no | Steps as H3s, heavy internal link menu |
| Smallpdf — *Compress a PDF for emailing* | ~1,475 | 7 | 2 | 0 | 0 | yes | Text-only, FAQ at the end |
| Zapier — *How to open a PDF in Google Docs* | ~1,240 | 4 | 6 | 14 | 42 | no | Screenshot per step, author bio, updated date |
| 11zon — *Compress image to 100KB* | ~890 | 2 | 13 | 4 | 75 | yes | Tool-first page; content under the tool |
| TinyWow — *Compress PDF* | ~572 | 2 | 1 | 7 | 98 | yes | Tool-first, very short copy, big link block |
| How-To Geek — *Compress PDF files on Windows 11* | ~1,191 | 5 | 0 | — | — | no | Author box, published/updated date, platform-specific steps |

**What the leaders have in common**

1. **Length:** 1,200–1,600 words for an intent-driven how-to; the tool-first sites (11zon, TinyWow) go
   below 900 words but compensate with a tool on the page.
2. **Structure:** H2 for the job (“How to …”, “Why …”, “Fixing …”), H3 for the individual step or
   sub-case. Nobody ships a wall of text.
3. **A step list:** every how-to has an ordered list of 4–7 concrete steps.
4. **Internal links:** 40–100 links per article on the big sites — the related tool, sibling tools, the
   category hub, other articles, comparison pages.
5. **FAQ:** a visible FAQ block on 6 of the 8 pages, and FAQPage JSON-LD behind it.
6. **Visuals:** iLovePDF/Zapier use a screenshot per step; Smallpdf often ships no images at all,
   which is a gap we can beat.
7. **Byline and dates:** Zapier and How-To Geek show an author and an updated date; the PDF tools
   show a date only.
8. **Schema:** Article + FAQPage + BreadcrumbList are standard; HowTo is used on the step-based pages.

**Where ToolkitSmith can be better than all of them**

- A figure in almost every section (cover + step diagram + data diagram), all vector SVG, under 20 KB.
- A tool CTA directly under the article, plus 4–6 linked tools and a comparison page.
- A working, clickable table of contents on every guide.
- Article + HowTo + FAQPage + BreadcrumbList JSON-LD on every guide, always valid.
- A **Sources and further reading** block, which none of the seven pages has.
- A full per-article score printed by the build, so a thin article cannot ship unnoticed.

---

## 2. The checklist (100 points)

The build prints this score for every guide (`node scripts/build.mjs` → `article score` line and
`docs/article-scores.md`). Anything below 80 is a draft, not a publishable article.

| # | Requirement | Points | How it is verified |
|---|---|---|---|
| 1 | **1,200+ words** of body copy (not counting FAQ) | 15 | `wordCount` in the build output |
| 2 | **Title** ≤ 60 chars, contains the task and the year/format when relevant | 5 | rendered `<title>` |
| 3 | **Meta description** 120–160 chars, benefit-first | 5 | `fitDescription()` |
| 4 | **Table of contents** with anchor links (H2/H3 + FAQ) | 10 | `tocHtml()` in the built page |
| 5 | **Cover image** (1200×630 SVG, unique per article, alt text) | 8 | `assets/articles/<slug>/hero.svg` |
| 6 | **≥ 3 in-body images** with meaningful alt, width, height, `loading="lazy"` | 12 | `assets/articles/<slug>/*.svg` referenced from the body |
| 7 | **Step list** (an `<ol>` of 4–7 steps) sounding like a procedure | 8 | `extractSteps()` doubles as HowTo schema |
| 8 | **A table or data list** (comparison, sizes, limits) | 6 | `<table>` in the body or a `compare`/`bars` figure |
| 9 | **≥ 8 internal links**: tools + related guides + comparison/category | 10 | link counter in the build |
| 10 | **FAQ** (4–6 specific questions) + FAQPage JSON-LD | 8 | built page |
| 11 | **JSON-LD**: Article + HowTo + FAQPage + BreadcrumbList, all valid | 6 | `scripts/validate-jsonld.mjs` |
| 12 | **Byline + dates** (author, published, updated, word count, read time) | 4 | built page |
| 13 | **Sources and further reading** (2+ real, relevant links) | 3 | `sources` array in the guide data |

**Score bands**

- **90–100 — Complete.** Publishable, beats the benchmark on every axis.
- **80–89 — Good.** Publishable; usually missing a data figure or a second source.
- **60–79 — Thin.** Add a section, an image or links before it goes live.
- **< 60 — Draft.** Not publishable.

---

## 3. What the build does automatically

`scripts/articles.mjs` runs for every guide on every build:

1. **Heading ids + TOC** — every H2/H3 gets a stable id; a `<nav class="tn-toc">` is rendered above the article and includes the FAQ.
2. **Cover art** — a 1200×630 SVG with the guide title, the description and the tools it covers.
3. **Step diagram** — a numbered SVG built from the guide's own step list (`<ol>`) or its H2 headings.
4. **Figures** — each `figures: [{ id, kind, … }]` entry renders an SVG (`steps`, `compare` or `bars`) and replaces the matching `<!--art:id-->` marker in the body with a responsive `<figure>` (width, height, alt, caption, lazy).
5. **Byline** — author, published date, updated date, word count, read time; `dateModified` is today for every guide, which is honest because the page was regenerated.
6. **Related content** — four related guides scored by shared tools, category and keyword overlap; up to six tools; a comparison page when the category has one.
7. **Tool CTA** — the article's first tool becomes a prominent button plus inline links to 2–3 more.
8. **JSON-LD** — Article (with `image` array, `wordCount`, `timeRequired`), FAQPage, BreadcrumbList, and HowTo when a step list exists.
9. **Image hardening** — every `<img>` in the body gets `alt`, `width`, `height` (read from the SVG `viewBox` when missing), `loading="lazy"` and `decoding="async"`.
10. **Score** — each guide is scored against the checklist and written to `docs/article-scores.md`.

## 4. Writing a new article

```js
{
  slug: 'kebab-case-slug',
  title: 'Task-first title (≤60 chars)',
  description: '120–160 characters, benefit first.',
  cat: 'pdf',                              // pdf | image | text | dev | convert | calc | web | gen
  tools: ['tool-slug', 'another-tool'],    // must exist in assets/js/tools-data.js
  date: '2027-01-01', updated: '2027-01-01', mins: 7,
  figures: [
    { id: 'compare', kind: 'compare', title: '…', head: ['A', 'B'], rows: [['Label', 'a', 'b']], caption: '…', alt: '…' },
    { id: 'sizes', kind: 'bars', title: '…', unit: 'KB', items: [{ label: '…', value: 42 }], caption: '…', alt: '…' }
  ],
  sources: [['Name of the source', 'https://…']],
  faqs: [['Question?', 'Answer.']],
  body: `<p>…</p><h2>…</h2>… <!--art:compare--> …`
}
```

Rules for the body:

- Start with a 60–90 word answer to the question in the title.
- 5–8 `<h2>` sections, each answering one question; use `<h3>` only for sub-steps.
- One `<ol>` of concrete steps, and link the tool inside the first step.
- Put a `<!--art:compare-->` figure after the section that compares options, and a `<!--art:bars-->` after the section that quotes numbers.
- Link at least eight internal destinations (tools, guides, compare, category) with root-relative paths such as `/tools/compress-image/`.
- End with an FAQ of 4–6 questions that a real person would ask, answered in 2–3 sentences.
- Cite 2–4 real sources (standards, official documentation, government pages).

## 5. Definition of done for a batch

- `node scripts/build.mjs` succeeds and reports the expected guide count.
- `node scripts/validate-jsonld.mjs` reports **0 invalid** JSON-LD blocks.
- `node scripts/article-score.mjs` shows every guide at 80+ (new articles at 90+).
- Every referenced image exists in the built tree (HTTP 200 after deploy).
- The sitemap contains every new guide URL.
