/* Comparison pages data — ToolkitSmith vs other online tools.
   Every competitor fact below was checked on 31 December 2026 against the
   vendors' own public pages; source URLs are listed on each page.
   Cells marked unverified in the research sheet are shown as "Not stated by …". */
export const COMPARE_DATE = '31 December 2026';

export const COMPARISONS = [
  {
    slug: 'toolkitsmith-vs-ilovepdf',
    name: 'iLovePDF',
    icon: 'pdf',
    card: 'Broad cloud PDF suite with OCR, e-signing and AI tools, compared with 180 browser-based tools.',
    title: 'ToolkitSmith vs iLovePDF — Honest Comparison',
    description: 'How ToolkitSmith differs from iLovePDF on uploads, privacy, free limits and price, checked against both vendors.',
    pill: 'PDF suite comparison',
    caption: 'ToolkitSmith vs iLovePDF at a glance — vendor pages checked 31 December 2026',
    lead: 'iLovePDF is an established PDF suite with OCR, e-signing, AI summaries and desktop and mobile apps, and it deletes uploaded files within two hours. ToolkitSmith takes a different approach: 180 tools across eight categories that run in your browser, so files are never uploaded at all.',
    rows: [
      ['Processing location', 'In your browser — files are never uploaded', "On iLovePDF's cloud servers (EU/EEA by default)"],
      ['Account needed', 'None', 'Not for free tools; optional account for Premium and cloud features'],
      ['Free-tier limits', 'No artificial daily limits', 'Limited tools and processing; e.g. merge 25 files / 100 MB, Office to PDF 1 file / 15 MB. No daily cap published'],
      ['Cheapest paid plan', 'None — free with no paid tier', 'Premium: $9/month billed monthly, or $5/month billed annually'],
      ['Works offline', 'Yes — installable PWA', 'Web app: no. Offline only in the Desktop app, a Premium feature'],
      ['Tool count', '180 tools in 8 categories', 'About 30 PDF tools (no official count published)'],
      ['Scope', 'Broad toolbox: PDF, image, text, developer, converters, calculators, web/SEO, generators', 'PDF only — image tools live on the separate iLoveIMG site'],
      ['File retention', 'Nothing to retain — files stay on your device', 'Uploaded files deleted automatically within 2 hours']
    ],
    chooseThem: 'you want a dedicated PDF suite with OCR, AI summaries, e-signing and apps on desktop and mobile, and you are comfortable uploading files to their servers.',
    chooseUs: 'you would rather not upload documents, want PDF tools alongside image, text and developer tools, and need offline use without a paid plan.',
    faqs: [
      ['Does iLovePDF upload my files?', 'Yes. iLovePDF processes its web tools on its own servers (EU/EEA by default) and says uploaded files are deleted within two hours. The optional Desktop app processes files locally, but it is a Premium feature.'],
      ['Is ToolkitSmith a full replacement for iLovePDF?', 'Not for everyone. ToolkitSmith covers everyday PDF tasks in the browser, but iLovePDF adds OCR, AI summaries, e-signing, forms and PDF/A, which ToolkitSmith does not offer.'],
      ['Which is cheaper?', 'ToolkitSmith is free with no paid tier. iLovePDF has a free Basic plan; its Premium plan costs $9/month billed monthly or $5/month billed annually.'],
      ['Can I use ToolkitSmith offline?', 'Yes. ToolkitSmith is an installable PWA, so after the first visit the tools keep working without an internet connection. iLovePDF offers offline processing only in its Premium Desktop app.']
    ],
    sources: [
      { label: 'iLovePDF homepage', url: 'https://www.ilovepdf.com/' },
      { label: 'iLovePDF pricing', url: 'https://www.ilovepdf.com/pricing' },
      { label: 'iLovePDF security page', url: 'https://www.ilovepdf.com/help/security' },
      { label: 'iLovePDF privacy help page', url: 'https://www.ilovepdf.com/help/privacy' },
      { label: 'iLovePDF Desktop', url: 'https://www.ilovepdf.com/desktop' }
    ]
  },
  {
    slug: 'toolkitsmith-vs-smallpdf',
    name: 'Smallpdf',
    icon: 'pdf',
    card: 'Polished cloud PDF suite with e-signing and AI tools, compared with local, uncapped browser tools.',
    title: 'ToolkitSmith vs Smallpdf — Honest Comparison',
    description: "How ToolkitSmith compares with Smallpdf on uploads, free limits, pricing and offline use, based on each vendor's own pages.",
    pill: 'PDF suite comparison',
    caption: 'ToolkitSmith vs Smallpdf at a glance — vendor pages checked 31 December 2026',
    lead: 'Smallpdf is a polished PDF suite with e-signing and AI PDF tools, plus desktop and mobile apps. Its web tools upload files to Smallpdf\'s servers, and its free plan is capped at two conversions a day. ToolkitSmith runs 180 tools in your browser instead, with no upload, no account and no daily cap.',
    rows: [
      ['Processing location', 'In your browser — files are never uploaded', "On Smallpdf's cloud servers"],
      ['Account needed', 'None', 'Not for free use; an account is needed for Pro and cloud storage'],
      ['Free-tier limits', 'No artificial daily limits', '21 basic tools, up to 2 conversions per day, limited downloads and file sizes'],
      ['Cheapest paid plan', 'None — free with no paid tier', 'Pro: $15/month billed monthly, or $10/month per user billed annually'],
      ['Works offline', 'Yes — installable PWA', 'Web app: no. Offline only in the Pro Desktop app'],
      ['Tool count', '180 tools in 8 categories', '30+ tools (their blog says 40+)'],
      ['Scope', 'Broad toolbox across 8 categories', 'PDF toolkit plus e-sign and AI PDF tools'],
      ['File retention', 'Nothing to retain — files stay on your device', 'Logged-in files deleted within an hour; others "within a reasonable period"']
    ],
    chooseThem: 'you need PDF editing with e-signing and AI PDF tools, and a paid plan with dedicated desktop and mobile apps fits your workflow.',
    chooseUs: 'you want free tools that run locally in the browser — for PDFs, images, text and more — with no daily conversion cap and no upload.',
    faqs: [
      ['Does Smallpdf upload my files?', 'Yes. Smallpdf processes uploads on its cloud servers. Its privacy notice says files from logged-in users are deleted within an hour, and files from non-logged-in users within a reasonable period after they were last opened.'],
      ['Why is the Smallpdf free plan limited?', 'Smallpdf\'s own support and pricing pages say free users get limited access to 21 basic tools and can process up to 2 conversions per day.'],
      ['Is ToolkitSmith free?', 'Yes. ToolkitSmith is free with no account, no subscription and no artificial daily limits, including for PDF tools.'],
      ['What does Smallpdf have that ToolkitSmith does not?', 'Smallpdf offers e-signing, AI PDF tools and dedicated desktop and mobile apps. ToolkitSmith does not offer those; it focuses on browser-based utility tools.']
    ],
    sources: [
      { label: 'Smallpdf homepage', url: 'https://smallpdf.com/' },
      { label: 'Smallpdf pricing', url: 'https://smallpdf.com/pricing' },
      { label: 'Smallpdf support', url: 'https://smallpdf.com/support' },
      { label: 'Smallpdf privacy notice', url: 'https://smallpdf.com/privacy' }
    ]
  },
  {
    slug: 'toolkitsmith-vs-tinypng',
    name: 'TinyPNG',
    icon: 'image',
    card: 'Image-only cloud compressor with modern formats, compared with a 180-tool browser toolbox.',
    title: 'ToolkitSmith vs TinyPNG — Honest Comparison',
    description: 'TinyPNG is an image-only compressor; ToolkitSmith is a 180-tool browser toolbox. Compare uploads, free limits and pricing.',
    pill: 'Image tool comparison',
    caption: 'ToolkitSmith vs TinyPNG at a glance — vendor pages checked 31 December 2026',
    lead: 'TinyPNG (by Tinify) is well known for high-quality image compression and supports modern formats such as AVIF, JPEG XL, WebP and HEIC, plus an API and a WordPress plugin. It is image-only and uploads each image to Tinify\'s cloud, where files are deleted within 48 hours. ToolkitSmith runs its image tools in your browser and also covers PDFs, text, developers and calculators.',
    rows: [
      ['Processing location', 'In your browser — files are never uploaded', "On Tinify's cloud servers"],
      ['Account needed', 'None', 'None — the free web tier needs no sign-up'],
      ['Free-tier limits', 'No artificial daily limits', '20 images per session, 5 MB each, 3 conversions'],
      ['Cheapest paid plan', 'None — free with no paid tier', 'Web Pro: $39/year ($3.25/month)'],
      ['Works offline', 'Yes — installable PWA', 'Not stated by TinyPNG'],
      ['Tool count', '180 tools in 8 categories', 'No tool count published — image compression and conversion only'],
      ['Scope', 'Broad toolbox: PDF, image, text, developer, converters, calculators, web/SEO, generators', 'Images only: AVIF, JPEG XL, WebP, PNG, JPG, SVG, APNG (HEIC converted to JPG)'],
      ['File retention', 'Nothing to retain — files stay on your device', 'Uploaded images stored temporarily and deleted within 48 hours']
    ],
    chooseThem: 'your main job is squeezing the smallest possible images across AVIF, JXL, WebP and HEIC, or you need their API or WordPress plugin.',
    chooseUs: 'you want image compression without uploading files, need image tools alongside PDF, text and developer tools, or want the same tools to work offline.',
    faqs: [
      ['Does TinyPNG upload my images?', 'Yes. TinyPNG (Tinify) processes images on its cloud servers and says uploaded images are deleted within 48 hours.'],
      ['Is TinyPNG free?', 'Yes, with limits: the free web tier handles 20 images per session, up to 5 MB each, with 3 conversions. Web Pro is $39 per year.'],
      ['Does ToolkitSmith work offline for images?', 'Yes. ToolkitSmith\'s image tools run in your browser and the site is an installable PWA, so they keep working offline after the first visit.'],
      ['Which one handles more image formats?', 'TinyPNG supports more modern formats, including AVIF, JPEG XL and HEIC input. ToolkitSmith is a broader toolbox but does not claim TinyPNG\'s format range.']
    ],
    sources: [
      { label: 'TinyPNG homepage', url: 'https://tinypng.com/' },
      { label: 'TinyPNG terms', url: 'https://tinypng.com/terms' },
      { label: 'TinyPNG compressor', url: 'https://tinypng.com/compress' },
      { label: 'Tinify Web Pro checkout', url: 'https://tinypng.com/checkout/web?tier=pro' }
    ]
  },
  {
    slug: 'toolkitsmith-vs-10015-io',
    name: '10015.io',
    icon: 'gen',
    card: '1,270+ mostly free tools on mixed infrastructure, compared with 180 offline-ready browser tools.',
    title: 'ToolkitSmith vs 10015.io — Honest Comparison',
    description: "Both are free multi-tool sites. Compare 10015.io's 1,270+ tools with ToolkitSmith's 180 offline-ready browser tools.",
    pill: 'All-in-one toolbox comparison',
    caption: 'ToolkitSmith vs 10015.io at a glance — vendor pages checked 31 December 2026',
    lead: '10015.io is a huge free toolbox with more than 1,270 tools in 21 categories, and many of its tools — including its PDF splitter — run entirely in the browser. What it does not state is consistency across the catalogue. ToolkitSmith is smaller (180 tools in 8 categories), but every tool is built to run in your browser, with no upload and an installable offline app.',
    rows: [
      ['Processing location', 'In your browser for every tool — files are never uploaded', 'Mixed: many tools run in the browser; at least one (PDF Compressor) mentions server-side deletion'],
      ['Account needed', 'None', 'None (optional sign-in)'],
      ['Free-tier limits', 'No artificial daily limits', 'Free, with no daily allowance stated for its client-side PDF tools'],
      ['Cheapest paid plan', 'None — free with no paid tier', 'None found'],
      ['Works offline', 'Yes — installable PWA', 'Some tools keep working after the page loads; no installable PWA found'],
      ['Tool count', '180 tools in 8 categories', '1,270+ tools in 21 categories'],
      ['Scope', 'Broad utility toolbox', 'Broad toolbox, including many novelty and social-media generators'],
      ['Privacy policy detail', 'Files never leave your device, so there is nothing to store', 'Generic privacy template that does not detail how uploaded files are handled']
    ],
    chooseThem: 'you want the largest possible catalogue of free tools — including novelty generators — and do not need an installable offline app.',
    chooseUs: 'you want a smaller catalogue where every tool runs in the browser, the site installs as an offline app, and the privacy promise is the same for every tool.',
    faqs: [
      ['Is 10015.io really client-side?', 'Mixed. Its PDF Splitter page says everything runs in your browser and files never touch a server, while other tool pages mention files being deleted after processing, which implies server-side processing for some tools.'],
      ['Is 10015.io free?', 'Yes. No paid plan or pricing page was found on the site, and it describes itself as a free all-in-one toolbox.'],
      ['Does ToolkitSmith work offline?', 'Yes. ToolkitSmith is an installable PWA — after the first visit the service worker caches the app shell and the tools keep working without a connection. No installable offline app was found for 10015.io.'],
      ['Which one has more tools?', '10015.io has a much larger catalogue (1,270+ tools in 21 categories) than ToolkitSmith (180 tools in 8 categories). ToolkitSmith focuses on utilities rather than novelty generators.']
    ],
    sources: [
      { label: '10015.io homepage', url: 'https://10015.io/' },
      { label: '10015.io about page', url: 'https://10015.io/about' },
      { label: '10015.io PDF Splitter', url: 'https://10015.io/tools/pdf-splitter' },
      { label: '10015.io privacy', url: 'https://10015.io/privacy' },
      { label: '10015.io terms', url: 'https://10015.io/terms' }
    ]
  }
];
