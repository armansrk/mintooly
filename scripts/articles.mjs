/* Article completeness layer for ToolkitSmith guides.
   Adds: heading ids + table of contents, byline data, generated SVG cover and step
   diagrams stored under assets/articles/<slug>/, author figure placeholders
   (<!--art:ID-->), related guides/tools/comparison links and Article + HowTo +
   FAQPage + BreadcrumbList JSON-LD. Everything here is derived from the guide data
   so all 60+ guides get the same complete structure without touching their bodies. */
import fs from 'node:fs';
import path from 'node:path';

let ST = null;
export function setGuideContext(ctx) { ST = ctx; }

const XMAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => XMAP[c]);
const dec = (s) => String(s ?? '')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&mdash;/g, '—').replace(/&ndash;/g, '–')
  .replace(/&rsquo;/g, '’').replace(/&lsquo;/g, '“').replace(/&ldquo;/g, '“').replace(/&rdquo;/g, '”');
const stripTags = (s) => dec(String(s ?? '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const words = (s) => stripTags(s).split(/\s+/).filter(Boolean).length;

export const slugify = (s) => String(s ?? '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'section';

export function fmtDate(iso) {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${months[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}

/* ---------------------------- SVG primitives ---------------------------- */
const FONT = "system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const INK = '#f2f5ff';
const MUTED = '#aab5d8';
const FAINT = '#7c88ad';
const BRAND = '#7c5cff';
const BRAND2 = '#a08cff';
const ACCENT = '#2ee6c4';

const wrap = (text, maxChars, maxLines = 3) => {
  const words_ = String(text ?? '').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  const lines = [];
  let cur = '';
  for (const w of words_) {
    if (!cur) cur = w;
    else if ((cur + ' ' + w).length <= maxChars) cur += ' ' + w;
    else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    kept[maxLines - 1] = kept[maxLines - 1].replace(/\s+\S*$/, '') + '…';
    return kept;
  }
  return lines;
};

const tspanLines = (lines, x, y, lh) =>
  lines.map((l, i) => `<tspan x="${x}" dy="${i === 0 ? 0 : lh}">${esc(l)}</tspan>`).join('');

const svgOpen = (w, h) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="${FONT}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0a0f1f"/><stop offset="1" stop-color="#141c3a"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#g)"/>`;

const brandMark = (x, y) =>
  `<rect x="${x}" y="${y}" width="34" height="34" rx="10" fill="${BRAND}"/><path d="M${x + 11} ${y + 17}h12M${x + 11} ${y + 11}h12" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><text x="${x + 46}" y="${y + 24}" font-size="22" font-weight="700" fill="${INK}">ToolkitSmith</text>`;

/* Cover image: title, description and the tools the guide covers. */
function heroArt(g, catName) {
  const W = 1200, H = 600;
  const titleLines = wrap(g.title, 27, 2);
  const leadLines = wrap(g.description || '', 62, 2);
  const titleY = 196;
  const leadY = titleY + titleLines.length * 64 + 22;
  const toolNames = (g.tools || []).map((s) => (ST.toolBySlug[s] ? ST.toolBySlug[s].title : s)).slice(0, 4);
  let px = 64, py = 452;
  const pills = [];
  for (const name of toolNames) {
    const w = Math.max(120, Math.round(name.length * 10.2) + 44);
    if (px + w > W - 64) { px = 64; py += 54; }
    pills.push(`<rect x="${px}" y="${py}" width="${w}" height="38" rx="19" fill="rgba(124,92,255,.18)" stroke="rgba(160,140,255,.45)"/><text x="${px + 20}" y="${py + 25}" font-size="17" font-weight="600" fill="#d9d3ff">${esc(name)}</text>`);
    px += w + 12;
  }
  const svg = `${svgOpen(W, H)}
<circle cx="1040" cy="120" r="230" fill="${BRAND}" opacity=".20"/>
<circle cx="120" cy="540" r="210" fill="${ACCENT}" opacity=".12"/>
${brandMark(64, 52)}
<text x="1136" y="80" text-anchor="end" font-size="16" font-weight="700" fill="${ACCENT}" letter-spacing="1.6">${esc(String(catName || 'GUIDE').toUpperCase())} GUIDE</text>
<text x="64" y="${titleY}" font-size="52" font-weight="800" fill="${INK}">${tspanLines(titleLines, 64, titleY, 64)}</text>
<text x="64" y="${leadY}" font-size="20" fill="${MUTED}">${tspanLines(leadLines, 64, leadY, 29)}</text>
${pills.join('')}
<text x="64" y="562" font-size="15" fill="${FAINT}">toolkitsmith.com/guides/${esc(g.slug)}</text>
</svg>`;
  return { svg, width: W, height: H, alt: `Cover illustration for the guide “${g.title}” — ${catName || 'ToolkitSmith'} guide on toolkitsmith.com` };
}

/* Numbered step diagram built from the guide's own section headings. */
function stepsArt(g, steps) {
  const W = 1200, H = 288;
  const items = steps.slice(0, 4);
  const padX = 56, gap = 18;
  const cw = Math.floor((W - padX * 2 - gap * (items.length - 1)) / Math.max(items.length, 1));
  const cards = items.map((text, i) => {
    const x = padX + i * (cw + gap);
    const lines = wrap(text, Math.max(16, Math.floor(cw / 10.5)), 3);
    const arrow = i < items.length - 1
      ? `<text x="${x + cw + gap / 2}" y="190" text-anchor="middle" font-size="22" fill="${BRAND2}">→</text>` : '';
    return `<rect x="${x}" y="112" width="${cw}" height="140" rx="18" fill="#141d38" stroke="rgba(160,175,220,.22)"/><circle cx="${x + 34}" cy="146" r="18" fill="${BRAND}"/><text x="${x + 34}" y="153" text-anchor="middle" font-size="19" font-weight="700" fill="#fff">${i + 1}</text><text x="${x + 20}" y="192" font-size="19" font-weight="600" fill="${INK}">${tspanLines(lines, x + 20, 192, 26)}</text>${arrow}`;
  }).join('');
  const more = steps.length > 4
    ? `<text x="${W - 56}" y="80" text-anchor="end" font-size="15" fill="${FAINT}">+ ${steps.length - 4} more in the guide</text>` : '';
  const svg = `${svgOpen(W, H)}
<text x="56" y="74" font-size="15" font-weight="700" fill="${ACCENT}" letter-spacing="1.6">AT A GLANCE · ${steps.length} STEPS</text>
${more}
${cards}
</svg>`;
  return {
    svg, width: W, height: H,
    alt: `Diagram of the steps in this guide: ${steps.slice(0, 4).join('; ')}`
  };
}

/* Two-option comparison table. */
function compareArt({ title, head, rows }) {
  const W = 1100;
  const rowH = 74, top = 128;
  const H = top + (rows.length + 1) * rowH + 36;
  const colLabel = 56, colA = 300, colB = 700;
  const body = rows.map((r, i) => {
    const y = top + (i + 1) * rowH;
    const fill = i % 2 ? 'rgba(255,255,255,.03)' : 'transparent';
    return `<rect x="40" y="${y}" width="${W - 80}" height="${rowH - 8}" rx="12" fill="${fill}"/>` +
      `<text x="${colLabel}" y="${y + 34}" font-size="17" font-weight="700" fill="${INK}">${esc(wrap(r[0], 22, 2)[0])}</text>` +
      `<text x="${colA}" y="${y + 34}" font-size="17" fill="${MUTED}">${tspanLines(wrap(r[1], 30, 2), colA, y + 34, 24)}</text>` +
      `<text x="${colB}" y="${y + 34}" font-size="17" fill="${MUTED}">${tspanLines(wrap(r[2], 30, 2), colB, y + 34, 24)}</text>`;
  }).join('');
  const svg = `${svgOpen(W, H)}
<text x="40" y="62" font-size="26" font-weight="800" fill="${INK}">${esc(title)}</text>
<text x="${colA}" y="${top + 22}" font-size="17" font-weight="700" fill="${BRAND2}">${esc(head[0])}</text>
<text x="${colB}" y="${top + 22}" font-size="17" font-weight="700" fill="${ACCENT}">${esc(head[1])}</text>
<line x1="40" y1="${top + 42}" x2="${W - 40}" y2="${top + 42}" stroke="rgba(160,175,220,.25)"/>
${body}
</svg>`;
  return { svg, width: W, height: H, alt: `${title}: comparison of ${head[0]} and ${head[1]}` };
}

/* Horizontal bar chart (sizes, counts, durations). */
function barsArt({ title, items, unit }) {
  const W = 1100, rowH = 62, top = 118;
  const H = top + items.length * rowH + 40;
  const max = Math.max(...items.map((i) => i.value), 1);
  const bars = items.map((it, i) => {
    const y = top + i * rowH;
    const w = Math.max(6, Math.round((it.value / max) * 520));
    const label = wrap(it.label, 24, 1)[0];
    return `<text x="40" y="${y + 30}" font-size="17" font-weight="600" fill="${INK}">${esc(label)}</text>` +
      `<rect x="300" y="${y + 12}" width="${w}" height="26" rx="8" fill="${i === 0 ? BRAND : 'rgba(124,92,255,.45)'}"/>` +
      `<text x="${300 + w + 14}" y="${y + 31}" font-size="16" font-weight="700" fill="${MUTED}">${esc(it.value + (unit ? ` ${unit}` : ''))}</text>`;
  }).join('');
  const svg = `${svgOpen(W, H)}
<text x="40" y="60" font-size="26" font-weight="800" fill="${INK}">${esc(title)}</text>
${bars}
</svg>`;
  return { svg, width: W, height: H, alt: `${title}: bar chart of ${items.map((i) => `${i.label} ${i.value}${unit ? ' ' + unit : ''}`).join(', ')}` };
}

/* ---------------------------- plan & write art ---------------------------- */
function extractSteps(g) {
  if (Array.isArray(g.steps) && g.steps.length) {
    return g.steps.map((s) => (Array.isArray(s) ? s[0] : typeof s === 'string' ? s : s.name || '')).filter(Boolean);
  }
  const body = g.body || '';
  const ol = body.match(/<ol[^>]*>([\s\S]*?)<\/ol>/);
  if (ol) {
    const items = [...ol[1].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((m) => stripTags(m[1])).filter(Boolean);
    if (items.length >= 3) return items.slice(0, 10);
  }
  const hs = [...body.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => stripTags(m[1])).filter((t) => t.length > 2 && !/^faq|frequently asked/i.test(t));
  return hs.slice(0, 6);
}

function figSvg(g, spec, steps) {
  switch (spec.kind) {
    case 'steps': return stepsArt(g, spec.items || steps);
    case 'compare': return compareArt(spec);
    case 'bars': return barsArt(spec);
    default: return stepsArt(g, steps);
  }
}

/* Writes the SVG files for one guide and returns the paths/dimensions. */
export function writeGuideArt(g) {
  const cat = ST.catById[g.cat];
  const dir = path.join(ST.root, 'assets', 'articles', g.slug);
  fs.mkdirSync(dir, { recursive: true });
  const steps = extractSteps(g);
  const written = {};
  const put = (id, art) => {
    const file = path.join(dir, `${id}.svg`);
    const prev = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
    if (prev !== art.svg) fs.writeFileSync(file, art.svg, 'utf8');
    written[id] = { src: `../../assets/articles/${g.slug}/${id}.svg`, abs: `${ST.site}/assets/articles/${g.slug}/${id}.svg`, ...art };
  };
  put('hero', heroArt(g, cat ? cat.name : 'ToolkitSmith'));
  if (steps.length >= 2) put('steps', stepsArt(g, steps));
  for (const spec of g.figures || []) put(spec.id, figSvg(g, spec, steps));
  return written;
}

/* ---------------------------- body post-processing ---------------------------- */
function addHeadingIds(body) {
  const toc = [];
  const used = new Map();
  const html = body.replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/g, (m, lvl, attrs, inner) => {
    const text = stripTags(inner);
    let id = slugify(text);
    const n = used.get(id) || 0;
    used.set(id, n + 1);
    if (n) id = `${id}-${n + 1}`;
    toc.push({ level: Number(lvl), id, text });
    const clean = attrs.replace(/\sid="[^"]*"/, '');
    return `<h${lvl}${clean} id="${id}">${inner}</h${lvl}>`;
  });
  return { html, toc };
}

const figureHtml = (src, w, h, alt, caption) =>
  `<figure class="tn-figure"><img src="${src}" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy" decoding="async">${caption ? `<figcaption>${esc(caption)}</figcaption>` : ''}</figure>`;

function enhanceImages(html, art) {
  return html.replace(/<img\b([^>]*)>/g, (m, attrs) => {
    let a = attrs;
    if (!/\balt=/.test(a)) a += ' alt=""';
    let w = (a.match(/\bwidth="(\d+)"/) || [])[1];
    let h = (a.match(/\bheight="(\d+)"/) || [])[1];
    if (!w || !h) {
      const src = (a.match(/\bsrc="([^"]+)"/) || [])[1] || '';
      const file = path.join(ST.root, src.replace(/^(\.\.\/)+/, ''));
      if (fs.existsSync(file)) {
        const svg = fs.readFileSync(file, 'utf8');
        const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
        if (vb) { w = w || vb[1]; h = h || vb[2]; }
      }
    }
    if (w && !/\bwidth=/.test(a)) a += ` width="${w}"`;
    if (h && !/\bheight=/.test(a)) a += ` height="${h}"`;
    if (!/\bloading=/.test(a)) a += ' loading="lazy"';
    if (!/\bdecoding=/.test(a)) a += ' decoding="async"';
    return `<img${a}>`;
  });
}

/* ---------------------------- related content ---------------------------- */
const STOP = new Set('the a an and or of to in for on with your you how what why is are it its from by at as be can do does not this that more than into use using step steps guide best'.split(' '));
const terms = (g) => new Set(stripTags(`${g.title} ${g.description}`).toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 3 && !STOP.has(w)));

function relatedGuides(g, n = 4) {
  const mine = terms(g);
  const scored = ST.guides
    .filter((x) => x.slug !== g.slug)
    .map((x) => {
      let s = 0;
      if (x.cat === g.cat) s += 3;
      s += (x.tools || []).filter((t) => (g.tools || []).includes(t)).length * 4;
      for (const w of terms(x)) if (mine.has(w)) s += 1;
      return { x, s };
    })
    .filter((r) => r.s > 0)
    .sort((a, b) => b.s - a.s || a.x.slug.localeCompare(b.x.slug));
  return scored.slice(0, n).map((r) => r.x);
}

function relatedTools(g, n = 6) {
  const out = [];
  for (const slug of g.tools || []) {
    const t = ST.toolBySlug[slug];
    if (t) out.push(t);
  }
  if (out.length < n) {
    for (const t of ST.tools) {
      if (t.cat === g.cat && !out.some((o) => o.slug === t.slug)) out.push(t);
      if (out.length >= n) break;
    }
  }
  return out.slice(0, n);
}

function compareFor(g) {
  const c = ST.comparisons.find((x) => x.cat === g.cat);
  if (c) return { slug: c.slug, title: `ToolkitSmith vs ${c.competitor}` };
  return null;
}

/* ---------------------------- context for one guide ---------------------------- */
export function guideContext(g) {
  const cat = ST.catById[g.cat];
  const art = writeGuideArt(g);
  const steps = extractSteps(g);

  let body = g.body || '';
  const figureUrls = [];
  body = body.replace(/<!--art:([a-z0-9-]+)-->/gi, (m, id) => {
    const spec = (g.figures || []).find((f) => f.id === id);
    const a = art[id];
    if (!spec || !a) return '';
    figureUrls.push(a.abs);
    return `\n${figureHtml(a.src, a.width, a.height, spec.alt || a.alt, spec.caption || '')}\n`;
  });

  const { html, toc } = addHeadingIds(body);
  body = html;

  if (!/<figure\b/.test(body) && art.steps) {
    const cap = `The steps in this guide at a glance: ${steps.slice(0, 4).join(' → ')}.`;
    const fig = figureHtml(art.steps.src, art.steps.width, art.steps.height, art.steps.alt, cap);
    const idx = body.indexOf('</p>');
    body = idx === -1 ? fig + body : body.slice(0, idx + 4) + '\n' + fig + '\n' + body.slice(idx + 4);
    toc.unshift();
  }
  body = enhanceImages(body, art);

  const wordCount = words(body);
  const published = g.date;
  const updated = g.updated || ST.today;

  const url = `${ST.site}/guides/${g.slug}/`;
  const images = [art.hero.abs, ...figureUrls].filter(Boolean);
  const ld = [
    {
      '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.description,
      datePublished: published, dateModified: updated, inLanguage: 'en',
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      author: { '@type': 'Organization', name: 'ToolkitSmith Editorial', url: `${ST.site}/about/` },
      publisher: { '@type': 'Organization', name: 'ToolkitSmith', url: `${ST.site}/`, logo: { '@type': 'ImageObject', url: `${ST.site}/assets/og-image.png` } },
      image: images.length ? images : [`${ST.site}/assets/og-image.png`],
      articleSection: cat ? cat.name : 'Guides', wordCount, timeRequired: `PT${g.mins || Math.max(3, Math.round(wordCount / 220))}M`,
      isAccessibleForFree: true
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: (g.faqs || []).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${ST.site}/` },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: `${ST.site}/guides/` },
        { '@type': 'ListItem', position: 3, name: g.title, item: url }
      ]
    }
  ];
  if (steps.length >= 3) {
    ld.push({
      '@context': 'https://schema.org', '@type': 'HowTo',
      name: g.title,
      description: g.description,
      step: steps.map((text, i) => ({ '@type': 'HowToStep', position: i + 1, text }))
    });
  }

  return {
    cat, art, steps, body, toc, ld, wordCount, published, updated,
    related: relatedGuides(g), tools: relatedTools(g), compare: compareFor(g),
    hero: art.hero, figures: figureUrls
  };
}

/* ---------------------------- page fragments ---------------------------- */
export function tocHtml(toc, hasFaq = true) {
  const items = [...toc, ...(hasFaq ? [{ level: 2, id: 'faq', text: 'Frequently asked questions' }] : [])];
  if (items.length < 3) return '';
  const rows = items.map((h) => `<li class="tn-toc-l${h.level}"><a href="#${h.id}">${esc(h.text)}</a></li>`).join('');
  return `<nav class="tn-toc" aria-label="On this page"><strong>On this page</strong><ol>${rows}</ol></nav>`;
}

export function relatedGuidesHtml(list) {
  if (!list.length) return '';
  return `<section class="tn-panel tn-related">
        <h2>Related guides</h2>
        <div class="tn-grid">${list.map((x) => `<a class="tn-card" href="../../guides/${x.slug}/index.html"><span class="tn-card-body"><strong>${esc(x.title)}</strong><small>${esc(x.description)}</small></span><span class="tn-card-arrow" aria-hidden="true">→</span></a>`).join('')}</div>
      </section>`;
}

export function sourcesHtml(sources) {
  if (!sources || !sources.length) return '';
  return `<section class="tn-panel tn-sources">
        <h2>Sources and further reading</h2>
        <ul>${sources.map(([name, url]) => `<li><a href="${esc(url)}" target="_blank" rel="noopener nofollow">${esc(name)}</a></li>`).join('')}</ul>
      </section>`;
}
