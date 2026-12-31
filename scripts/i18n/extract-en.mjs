/* Regenerates scripts/i18n/source/en.json from the site's English source data.
   Usage: node scripts/i18n/extract-en.mjs
   Run this whenever English tool/category copy changes; en.json is the English source
   that the build, the translators and the validator all read. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { PRIORITY_TOOLS, CAT_IDS } from './locales.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');

export async function buildEnSource() {
  await import(pathToFileURL(path.join(ROOT, 'assets/js/tools-data.js')).href);
  const { tools, categories } = globalThis.ToolkitSmithData;
  const { toolCopy, categoryFaqs, CAT_COPY } = await import('../content.mjs');
  const { GUIDES } = await import('../guides.mjs');
  const catById = Object.fromEntries(categories.map((c) => [c.id, c]));
  const byId = (id) => tools.find((t) => t.slug === id) || {};
  const toolTitle = (slug) => byId(slug).title || slug;

  const en = {
    ui: {
      skipToContent: 'Skip to content',
      brand: 'ToolkitSmith',
      navAria: 'Categories',
      nav: { pdf: 'PDF', image: 'Image', text: 'Text', dev: 'Developer', calc: 'Calculators', guides: 'Guides' },
      allTools: 'All tools',
      toggleTheme: 'Toggle theme',
      themeDark: 'Switch to dark theme',
      themeLight: 'Switch to light theme',
      installApp: 'Install app',
      orgDescription: 'ToolkitSmith is a free collection of {n} browser-based tools that run entirely in the user’s browser — no uploads, no sign-up, free forever.',
      trust: ['100% free', 'No sign-up', 'Works offline', 'Files never leave your device'],
      footerTagline: '{n}+ free online tools for PDF, images, text and more. Private by design — everything runs in your browser and works offline.',
      footerPopular: 'Popular',
      footerCategories: 'Categories',
      footerSite: 'Site',
      footerGuides: 'Guides',
      footerAllTools: 'All tools A–Z',
      footerAbout: 'About',
      footerContact: 'Contact',
      footerPrivacy: 'Privacy',
      footerTerms: 'Terms',
      footerBottom: 'No uploads · No sign-up · Free forever',
      home: 'Home',
      breadcrumbAria: 'Breadcrumb',
      language: 'Language',
      guidesHeading: 'Guides',
      otherCategories: 'Other categories',
      faqHeading: '{title} — frequently asked questions',
      categoryFaqHeading: '{name} — frequently asked questions',
      whatIs: 'What is {title}?',
      howToUse: 'How to use {title}',
      exampleHeading: '{title}: a real-world example',
      tipsHeading: 'Tips for {title}',
      privacyHeading: '{title}: privacy and security',
      relatedCategory: 'Related {category}',
      browseAllCategory: 'Browse all {category}',
      readGuide: 'Read the guide: {title}',
      popularTools: 'Popular tools',
      freeToolsPill: '{n} free tools',
      categoryLead: '{blurb} Every tool runs in your browser — no uploads, no sign-up, free forever.',
      categoryBannerAlt: '{name} on ToolkitSmith',
      toolTitle: '{title} — Free Online Tool | ToolkitSmith',
      categoryTitle: '{name} — {n} Free Online Tools | ToolkitSmith',
      categoryMetaDesc: '{blurb} {n} free, browser-based {nameLower} that work offline and never upload your files.',
      shareHeading: 'Share this tool',
      shareText: '{title} — free online tool on ToolkitSmith',
      shareOn: {
        x: 'Share on X',
        whatsapp: 'Share on WhatsApp',
        telegram: 'Share on Telegram',
        linkedin: 'Share on LinkedIn',
        facebook: 'Share on Facebook'
      }
    },
    home: {
      title: 'ToolkitSmith — {n} Free Online Tools',
      description: '{n} free online tools for PDF, images, text, developers, converters and calculators. Files never leave your device, no sign-up, and every tool works offline.',
      ogTitle: 'ToolkitSmith — {n} Free Online Tools, Private & Offline-Ready',
      ogDescription: 'Merge PDFs, compress images, convert units, generate QR codes and many more tools. Free forever, private by design, works offline.',
      imageAlt: 'ToolkitSmith — {n} free online tools that run in your browser',
      footerTagline: '{n} free online tools for PDF, images, text and more. Private by design — everything runs in your browser and works offline.',
      kicker: '{n} tools · 0 uploads · free forever',
      headline: ['Every tool you need,', 'forged right in', 'your browser.'],
      subtitle: 'Merge PDFs, compress images, convert units, write cleaner code and plenty more jobs — free, private by design, and ready even without internet.',
      searchPlaceholder: 'Search {n} tools — try “pdf”, “compress”, “json”…',
      searchAria: 'Search tools',
      chips: { pdf: 'PDF', image: 'Image', text: 'Text', dev: 'Developer', convert: 'Converters', calc: 'Calculators', gen: 'Generators' },
      stats: ['tools', 'uploads', 'free'],
      heroTags: ['Merge PDF', 'Compress Image', 'JSON Formatter', 'QR Code'],
      categoriesPill: 'Browse',
      categoriesHeading: ['Eight benches.', 'One workbench.'],
      categoriesSub: 'Every category opens with a guide, a searchable index and tools that finish the job in seconds.',
      categoryTiles: {
        pdf: 'Merge, split, rotate, watermark, convert',
        image: 'Compress, resize, crop, convert, pick colours',
        text: 'Count, transform, clean, compare, extract',
        dev: 'Format, encode, hash, decode, test regex',
        convert: 'Length, weight, temperature, data, speed',
        calc: 'Finance, health, dates, maths, GPA',
        web: 'Meta tags, robots.txt, sitemaps, UTM',
        gen: 'Passwords, QR codes, UUIDs, random data'
      },
      categoryCount: '{n} tools',
      privacyPill: 'Zero uploads',
      privacyHeading: ['Built to run', 'on your device.'],
      privacyBody: 'Your files are processed inside your browser — never on a server. That is why ToolkitSmith is instant, private, and keeps working when the internet does not.',
      privacyPoints: ['uploaded', 'offline tools', 'accounts'],
      privacyArtAlt: 'Your files stay on your device — 0 bytes uploaded',
      catalogPill: 'All tools',
      catalogHeading: 'Find your tool',
      catalogCountAll: '{n} tools in {c} categories',
      catalogCountMatch: '{shown} of {total} tools match “{q}”',
      catalogNoResults: 'No tools match your search. Try another keyword, like “pdf”, “image” or “json”.',
      guidesPill: 'Guides',
      guidesHeading: 'Learn the how and why',
      guidesCta: 'All {n} guides →',
      ctaPill: 'Start now',
      ctaHeading: 'Ready to get things done?',
      ctaBody: '{n} tools. Zero uploads. No account needed. Pick a tool and finish the job in seconds.',
      ctaButton: 'Browse all tools'
    },
    toolsIndex: {
      title: 'All {n} Free Online Tools A–Z | ToolkitSmith',
      description: 'Browse every ToolkitSmith tool in alphabetical order: {n} free browser-based tools for PDF, images, text, developers, converters, calculators and generators.',
      h1: 'All tools A–Z',
      lead: 'Every ToolkitSmith tool in alphabetical order. All free, none upload your files, and all work offline once loaded.',
      pill: '{n} tools',
      home: 'Home',
      allTools: 'All tools'
    },
    categories: {},
    tools: {}
  };

  for (const id of CAT_IDS) {
    const cat = catById[id];
    const count = tools.filter((t) => t.cat === id).length;
    en.categories[id] = {
      name: cat.name,
      blurb: cat.blurb,
      intro: CAT_COPY[id].intro,
      faqs: categoryFaqs(cat, count, tools.length, categories.length)
    };
  }

  for (const slug of PRIORITY_TOOLS) {
    const tool = tools.find((t) => t.slug === slug);
    if (!tool) throw new Error(`Priority tool "${slug}" is not in assets/js/tools-data.js`);
    const copy = toolCopy(tool, catById[tool.cat]);
    en.tools[slug] = {
      title: tool.title,
      desc: tool.desc,
      intro: copy.intro,
      bullets: copy.bullets,
      steps: copy.steps,
      tips: copy.tips,
      example: copy.example || '',
      privacy: copy.privacy || [],
      faqs: copy.faqs
    };
  }

  return { en, toolCount: tools.length, categoryCount: categories.length, guideCount: GUIDES.length, toolTitle };
}

export function countStrings(value) {
  if (typeof value === 'string') return 1;
  if (Array.isArray(value)) return value.reduce((n, v) => n + countStrings(v), 0);
  if (value && typeof value === 'object') return Object.values(value).reduce((n, v) => n + countStrings(v), 0);
  return 0;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const { en } = await buildEnSource();
  const out = path.join(__dirname, 'source', 'en.json');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const text = JSON.stringify(en, null, 2) + '\n';
  fs.writeFileSync(out, text, 'utf8');
  console.log(`Wrote ${path.relative(ROOT, out)} — ${Object.keys(en).length} top-level keys, ${countStrings(en)} strings, ${Buffer.byteLength(text)} bytes`);
}
