/* Long-form guides for ToolkitSmith (each becomes /guides/<slug>/ with Article + FAQ schema). */

import { GUIDE_WAVE_1 } from './guides-wave1.mjs';
import { GUIDES_COMPLETE_A } from './guides-complete-a.mjs';
import { GUIDES_COMPLETE_B } from './guides-complete-b.mjs';
import { GUIDES_COMPLETE_C } from './guides-complete-c.mjs';

export const GUIDES = [
  {
    slug: 'compress-images-without-losing-quality',
    title: 'How to Compress Images Without Losing Quality (2026 Guide)',
    description: 'A practical guide to shrinking PNG, JPG and WebP images for the web: what quality actually means, which format to pick, and how to check the result.',
    cat: 'image',
    tools: ['compress-image', 'resize-image', 'convert-image', 'image-to-base64'],
    date: '2026-12-01',
    mins: 6,
    body: `
<p>Large images are the single most common reason a page feels slow. A hero photo exported straight from a camera or design tool can weigh 3–6 MB — more than every script and stylesheet on the page combined. The good news: most of those bytes are invisible. This guide explains what to cut, what to keep, and how to verify that the compressed file still looks right.</p>
<h2>What “quality” means in image compression</h2>
<p>JPEG and WebP are lossy formats. The encoder divides the image into blocks and throws away detail the eye is unlikely to notice — small colour variations in flat areas, high-frequency noise, subtle gradients. The quality setting controls how aggressively it does that. At 80–85%, most photos are visually identical to the original; going from 85% to 100% often doubles the file size for a difference you cannot see at 100% zoom.</p>
<p>PNG is lossless: the only way to shrink it is to reduce the number of colours (quantisation) or the dimensions. Logos, screenshots with text and transparent graphics are still best kept as PNG — or converted to WebP, which supports transparency and is usually 25–40% smaller.</p>
<h2>Pick the right format first</h2>
<ul>
<li><strong>Photographs</strong> → WebP or JPEG. WebP is the better default in 2026; every current browser supports it.</li>
<li><strong>Logos, icons, flat illustrations</strong> → SVG where possible; PNG or WebP otherwise.</li>
<li><strong>Screenshots with text</strong> → PNG or lossless WebP; JPEG will smear the letters.</li>
<li><strong>Animated images</strong> → WebP or a short MP4; GIF is almost always the largest and ugliest option.</li>
</ul>
<h2>Resize before you compress</h2>
<p>Compression only removes detail; it cannot invent pixels you do not need. If an image will be displayed at 800&nbsp;px wide, exporting it at 4000&nbsp;px wastes bandwidth on the server and on every phone that loads it. Resize to roughly 2× the largest display size (for high-density screens) and then compress. That order alone typically cuts a page’s image weight by 70–90%.</p>
<h2>Step by step in your browser</h2>
<ol>
<li>Open the <a href="/tools/compress-image/">Compress Image</a> tool and drop your file in.</li>
<li>Move the quality slider down until the preview still looks clean at 100% zoom. Most photos land between 70 and 85.</li>
<li>Check the “before / after” sizes; aim for under 150&nbsp;KB for content images and under 300&nbsp;KB for hero images.</li>
<li>If the dimensions are too big, run it through <a href="/tools/resize-image/">Resize Image</a> first, then compress again.</li>
<li>Need a different format? <a href="/tools/convert-image/">Convert Image</a> switches between PNG, JPG and WebP locally.</li>
</ol>
<h2>How to check that nothing important was lost</h2>
<p>Open the compressed file at 100% and look at three areas: text edges, faces and gradients (sky, walls, shadows). Banding in gradients is the first sign you went too far; if you see it, raise the quality by 10 points. For product photos, compare a small crop from the original and the compressed version side by side.</p>
<h2>Privacy: why local compression matters</h2>
<p>Uploading private photos — ID documents, medical scans, unreleased product designs — to an online compressor means trusting a third party with the original. ToolkitSmith processes images with the browser’s Canvas API, so the pixels never leave your device. You can even disconnect from the internet after the page loads and it will keep working.</p>
<h2>Quick checklist</h2>
<ul>
<li>Resize to 2× the display size.</li>
<li>Choose WebP for photos, PNG/SVG for graphics with text.</li>
<li>Compress to a target file size, not a fixed quality value.</li>
<li>Inspect gradients and text at 100% zoom.</li>
<li>Keep the original in your archive; only publish the compressed copy.</li>
</ul>`,
    faqs: [
      ['Does compressing an image reduce its dimensions?', 'Not by itself. Compression reduces file size by discarding detail or colours; dimensions stay the same. Resize first if you need smaller pixel dimensions.'],
      ['Is it safe to compress private photos online?', 'Only if the tool runs locally. ToolkitSmith compresses images in your browser — nothing is uploaded, so private photos stay on your device.'],
      ['What quality setting should I use?', 'Start at 80 for photos and compare at 100% zoom. Lower it in steps of 5 while the image still looks clean, and stop when you notice banding or blur.'],
      ['Why is my PNG still large after compression?', 'PNG is lossless, so it cannot discard detail the way JPEG does. Convert to WebP or reduce the colour count for flat graphics.']
    ]
  },
  {
    slug: 'merge-pdf-files-free',
    title: 'How to Merge PDF Files for Free — Without Uploading Them',
    description: 'Combine PDFs into one document in seconds, keep page order intact, and understand the pitfalls (bookmarks, page sizes, scanned pages).',
    cat: 'pdf',
    tools: ['merge-pdf', 'split-pdf', 'rotate-pdf', 'compress-image'],
    date: '2026-12-02',
    mins: 5,
    body: `
<p>Merging PDFs sounds trivial until you have twelve invoices, a cover letter and a signed contract to submit as a single file. The upload-based websites that dominate search results all work — but they ask you to send confidential documents to a server that is not yours. There is a better way: merge them in the browser.</p>
<h2>When you need to merge PDFs</h2>
<ul>
<li>Submitting one combined document for a visa, university or job application.</li>
<li>Joining scanned receipts or invoices into a monthly expense report.</li>
<li>Combining chapters, appendices or exported slides into a single deliverable.</li>
<li>Adding a cover page or signature page to an existing PDF.</li>
</ul>
<h2>How to merge PDFs on ToolkitSmith</h2>
<ol>
<li>Open <a href="/tools/merge-pdf/">Merge PDF</a>.</li>
<li>Select two or more files. They are listed in the order you chose them.</li>
<li>Reorder the list if needed, then press <strong>Process file</strong>.</li>
<li>Download the merged document.</li>
</ol>
<p>The whole operation happens with <code>pdf-lib</code> running in your tab. A 20 MB set of PDFs doesn’t travel over the network at all — which also makes it faster than uploading and waiting for a server round-trip.</p>
<h2>Things that surprise people</h2>
<p><strong>Page sizes can differ.</strong> If you join an A4 document and a Letter document, both keep their original dimensions. The merged file is valid, but printing may scale pages. Many tools have an option to normalise pages to the first document’s size.</p>
<p><strong>Bookmarks and form fields.</strong> Merging copies pages, not the interactive layer. Some bookmarks and filled form values do not survive the merge. If you rely on them, flatten the PDF first or use a desktop editor.</p>
<p><strong>Password-protected files.</strong> An encrypted PDF cannot be merged until it is unlocked. Remove the password in your reader first, then merge.</p>
<p><strong>Scanned pages are images.</strong> Merging them is fine, but the output will be as large as the scans. If you also want a smaller file, run the result through a PDF compressor afterwards.</p>
<h2>After you merge: a quick quality pass</h2>
<ul>
<li>Check page order at the top and bottom of the new document.</li>
<li>Confirm the total page count is the sum of the inputs.</li>
<li>Skim for rotated pages and fix them with <a href="/tools/rotate-pdf/">Rotate PDF</a>.</li>
<li>If the file needs to be smaller, split out pages you don’t need with <a href="/tools/split-pdf/">Split PDF</a>.</li>
</ul>
<h2>Why local beats upload</h2>
<p>Contracts, IDs and medical records are the documents people merge most often — and the ones you should trust to a server least. A browser-based merger removes that risk entirely: your files stay on your disk, the page works offline, and there is no upload progress bar because there is no upload.</p>
<h2>Frequently asked questions</h2>
<p>See the FAQ below for file size limits, page order and whether the merged PDF keeps its text layer.</p>`,
    faqs: [
      ['Is there a limit on how many PDFs I can merge?', 'No fixed limit. The practical ceiling is your device’s memory — phones handle a few dozen ordinary PDFs comfortably, desktops handle far more.'],
      ['Does merging PDFs reduce quality?', 'No. Pages are copied as they are; the text and images are not re-encoded.'],
      ['Will the merged PDF still be searchable?', 'Yes, as long as the original PDFs had a text layer. Merging does not rasterise pages.'],
      ['Can I merge password-protected PDFs?', 'Not directly — remove the password in your PDF reader first, then merge the unlocked file.']
    ]
  },
  {
    slug: 'word-count-and-readability-guide',
    title: 'Word Count, Character Count and Readability: A Practical Guide',
    description: 'How word counts are calculated, which count matters for which platform, and how to hit limits for essays, X posts, meta descriptions and more.',
    cat: 'text',
    tools: ['word-counter', 'character-counter', 'lowercase-converter', 'uppercase-converter', 'remove-extra-spaces'],
    date: '2026-12-03',
    mins: 6,
    body: `
<p>Word and character counts look simple, but every platform draws the line differently. A 280-character post on X, a 155-character meta description, a 500-word essay, a 60-character title tag — the same paragraph can pass one limit and fail another. This guide explains what gets counted and how to hit the right number without cutting substance.</p>
<h2>Words vs characters vs bytes</h2>
<p>A <strong>word</strong> is any sequence of characters between whitespace. That means “don’t”, “e-mail” and “C++” count as one word each, while a bare hyphen between spaces counts as nothing. <strong>Characters</strong> count every symbol including spaces; “characters without spaces” removes them. <strong>Bytes</strong> matter when a field is limited by storage rather than length: emoji and non-Latin scripts can be 2–4 bytes each in UTF-8.</p>
<h2>Which count matters where</h2>
<ul>
<li><strong>Search titles</strong> — about 60 characters before Google truncates with an ellipsis.</li>
<li><strong>Meta descriptions</strong> — 150–160 characters.</li>
<li><strong>X / Twitter</strong> — 280 characters (links are counted as 23).</li>
<li><strong>Meta ad headlines</strong> — 40 characters; descriptions 125.</li>
<li><strong>Blog posts</strong> — 800–1,500 words is a practical range for ranking on competitive queries.</li>
<li><strong>Essays</strong> — always confirm whether the limit includes spaces and whether footnotes count.</li>
</ul>
<h2>How to hit a limit without losing meaning</h2>
<ol>
<li>Write past the limit first — editing down is easier than padding up.</li>
<li>Cut adverbs and “very”, “really”, “just”. They rarely change meaning.</li>
<li>Replace phrases with the word they stand for: “in order to” → “to”, “due to the fact that” → “because”.</li>
<li>Remove double spaces and leftover line breaks with <a href="/tools/remove-extra-spaces/">Remove Extra Spaces</a>.</li>
<li>Re-count with the <a href="/tools/word-counter/">Word Counter</a> after every edit.</li>
</ol>
<h2>Readability is more than length</h2>
<p>Short sentences and short words are easier to read. As a rough rule, a sentence over 25 words is probably two sentences, and a paragraph over five sentences belongs in two paragraphs. Headings give scanners a map, and bullet lists turn dense prose into something someone can actually use.</p>
<p>A quick self-test: read your paragraph out loud. Where you take a breath, there is a comma or a full stop missing. Where you stumble, the sentence is too complex.</p>
<h2>Working with non-English text</h2>
<p>Counting works the same way for any script. Right-to-left languages such as Persian and Arabic are handled as UTF-8; just remember that a “word” may include diacritics and combining marks. For character counts, emoji usually count as two UTF-16 code units in JavaScript, so a platform that counts code points may show a different number than a naive length check.</p>
<h2>Keep the tool handy</h2>
<p>Bookmark the <a href="/tools/word-counter/">Word Counter</a> and <a href="/tools/character-counter/">Character Counter</a> — they run entirely in your browser, so you can paste private drafts without sending them anywhere.</p>`,
    faqs: [
      ['Does the word counter count numbers like “2026” as a word?', 'Yes, any sequence of non-space characters is treated as one word, including numbers and hyphenated terms.'],
      ['Why does Twitter count a link as 23 characters?', 'The platform normalises URLs to a fixed-length t.co wrapper, so the real URL length does not matter to the cut-off.'],
      ['Are my texts uploaded when I count them?', 'No. The counters run in your browser and nothing is sent to a server.']
    ]
  },
  {
    slug: 'json-formatting-guide',
    title: 'JSON Formatting, Validation and Minification: A Practical Guide',
    description: 'Learn how JSON parsers actually work, why whitespace matters, how to read an error message, and when to minify.',
    cat: 'dev',
    tools: ['json-formatter', 'json-minifier', 'json-to-csv', 'jwt-decoder'],
    date: '2026-12-04',
    mins: 6,
    body: `
<p>JSON is the default language of APIs, configuration files and logs — and one stray comma will bring everything to a halt. Formatting it is not just about looks: indentation makes diffs readable, and validation catches errors before your code does.</p>
<h2>What a JSON parser checks</h2>
<ul>
<li><strong>Double quotes</strong> around keys and string values. Single quotes and unquoted keys are invalid.</li>
<li><strong>No trailing commas.</strong> <code>{"a": 1,}</code> is an error in JSON, even though it is fine in JavaScript.</li>
<li><strong>No comments.</strong> JSON has no comment syntax; use a <code>"_comment"</code> key instead.</li>
<li><strong>Values.</strong> Only strings, numbers, booleans, <code>null</code>, arrays and objects.</li>
<li><strong>Balanced brackets and braces</strong>, matched in the correct order.</li>
</ul>
<h2>Pretty-printing vs minifying</h2>
<p>Pretty-printing adds indentation and line breaks. Use it for <code>package.json</code>, API examples and anything a human will read or diff. Minifying removes every unnecessary byte — useful when JSON is embedded in a response or a URL payload. It does not change the data; it only removes whitespace.</p>
<h2>How to format and validate on ToolkitSmith</h2>
<ol>
<li>Open <a href="/tools/json-formatter/">JSON Formatter</a>.</li>
<li>Paste your JSON. If it is valid, it is indented instantly; if not, an error message points to the position.</li>
<li>Copy the result or download it as <code>.json</code>.</li>
<li>Need the opposite? <a href="/tools/json-minifier/">JSON Minifier</a> strips it back down.</li>
<li>Working with spreadsheets? <a href="/tools/json-to-csv/">JSON to CSV</a> flattens arrays of objects.</li>
</ol>
<h2>Reading JSON error messages</h2>
<p>Most parsers report the position where things went wrong — usually the character after the actual mistake. If you see “Unexpected token” near the end of an object, look at the comma just before the closing brace: it is almost certainly a trailing comma. If the error is at the very start, check for a BOM or invisible characters copied from a word processor.</p>
<h2>JSON in the real world</h2>
<p>A few places JSON facts catch developers out:</p>
<ul>
<li>Numbers have no date type — dates are strings by convention, usually ISO 8601.</li>
<li>Large integers lose precision in JavaScript beyond 2<sup>53</sup>−1.</li>
<li>Key order is not guaranteed by the spec, even though most parsers preserve it.</li>
<li>JWTs are not JSON, but their header and payload are base64url-encoded JSON — decode them with <a href="/tools/jwt-decoder/">JWT Decoder</a>.</li>
</ul>
<h2>Privacy note</h2>
<p>API responses often contain tokens, personal data or internal URLs. ToolkitSmith parses JSON inside your browser, so nothing is posted to a server — and it keeps working when you unplug from the internet.</p>`,
    faqs: [
      ['Is JSON the same as JavaScript object syntax?', 'Almost, but not quite. JSON requires double-quoted keys, forbids trailing commas, comments and undefined, and has no functions.'],
      ['Can I format JSON with a 4-space indent?', 'Yes. The formatter lets you choose between 2 spaces, 4 spaces or a tab.'],
      ['Does minifying JSON affect its meaning?', 'No. Whitespace outside strings is irrelevant to JSON; the parsed data is identical.']
    ]
  },
  {
    slug: 'unit-conversion-guide',
    title: 'Unit Conversion Guide: Length, Weight, Temperature and Data',
    description: 'Exact conversion factors, the traps in temperature and US vs imperial units, and how to check any conversion by hand.',
    cat: 'convert',
    tools: ['length-converter', 'weight-converter', 'temperature-converter', 'data-storage-converter'],
    date: '2026-12-05',
    mins: 5,
    body: `
<p>Unit conversions look like a solved problem until a recipe uses cups, a furniture listing is in inches, and a download is quoted in mebibits. Knowing the exact factor — and when a conversion is not a simple multiplication — saves real mistakes.</p>
<h2>Length</h2>
<ul>
<li>1 inch = 2.54 cm exactly</li>
<li>1 foot = 30.48 cm · 1 yard = 0.9144 m · 1 mile = 1.609344 km</li>
<li>1 nautical mile = 1.852 km</li>
</ul>
<h2>Weight and mass</h2>
<ul>
<li>1 kilogram = 2.20462262 pounds</li>
<li>1 pound = 16 ounces = 453.59237 g exactly</li>
<li>1 stone = 14 pounds</li>
<li>1 metric tonne = 1,000 kg · 1 US ton = 907.18474 kg</li>
</ul>
<h2>Temperature is different</h2>
<p>Degrees Celsius and Fahrenheit do not share a zero point, so you cannot simply multiply. The formula is <code>°F = °C × 9/5 + 32</code>, and the reverse is <code>°C = (°F − 32) × 5/9</code>. Kelvin adds 273.15 to Celsius and has no negative values. This matters in engineering: doubling 20 °C does not give 40 °C in Fahrenheit terms.</p>
<h2>Digital storage: decimal vs binary</h2>
<p>Drive makers use decimal prefixes (1&nbsp;GB = 1,000,000,000 bytes) while operating systems often use binary (1&nbsp;GiB = 1,073,741,824 bytes). That is why a “1&nbsp;TB” drive shows as 931&nbsp;GB in Windows. When in doubt, convert to bytes first and compare.</p>
<h2>US vs imperial</h2>
<p>A US fluid ounce is 29.57&nbsp;ml; an imperial fluid ounce is 28.41&nbsp;ml. A US gallon is 3.785&nbsp;L; an imperial gallon is 4.546&nbsp;L — 20% larger. If a recipe or a fuel-economy figure looks wrong by about a fifth, this is why.</p>
<h2>Convert and verify</h2>
<ol>
<li>Open the relevant converter, for example <a href="/tools/length-converter/">Length Converter</a>.</li>
<li>Type the value and choose both units.</li>
<li>The tool shows the result and the exact factor used, so you can sanity-check it.</li>
</ol>
<h2>Rounding advice</h2>
<p>Round only at the end. If you round 2.54 to 2.5 before multiplying by 100, an inch-to-centimetre table drifts by 4&nbsp;cm. For money, round to the smallest currency unit; for engineering, keep significant figures that match the precision of your input.</p>`,
    faqs: [
      ['How many centimetres are in an inch?', 'Exactly 2.54 cm. The inch has been defined that way internationally since 1959.'],
      ['Is a GB the same as a GiB?', 'No. 1 GB is 1,000,000,000 bytes while 1 GiB is 1,073,741,824 bytes — about 7% larger.'],
      ['Why is Fahrenheit conversion not just multiplication?', 'Because the scales have different zero points, so the conversion needs an offset as well as a factor.']
    ]
  },
  {
    slug: 'loan-emi-and-interest-explained',
    title: 'Loan EMI, Interest and Percentages Explained with Examples',
    description: 'How EMI is really calculated, why the early years are mostly interest, and how to compare offers without being fooled by the monthly payment.',
    cat: 'calc',
    tools: ['loan-emi-calculator', 'percentage-calculator', 'compound-interest-calculator', 'discount-calculator'],
    date: '2026-12-06',
    mins: 6,
    body: `
<p>A loan offer is three numbers: the amount, the annual rate and the term. The monthly payment (EMI) compresses all three into one figure that is easy to compare — but the number alone hides how much you actually pay for the money.</p>
<h2>The EMI formula</h2>
<p>For a loan of principal <code>P</code>, monthly rate <code>r</code> (annual rate ÷ 12 ÷ 100) and <code>n</code> monthly payments:</p>
<p><code>EMI = P × r × (1 + r)<sup>n</sup> ÷ ((1 + r)<sup>n</sup> − 1)</code></p>
<p>Example: 200,000 at 9% per year for 5 years. <code>r</code> = 0.0075, <code>n</code> = 60. EMI ≈ 4,151 per month, and total repayment ≈ 249,000 — about 49,000 in interest.</p>
<h2>Why the early payments are mostly interest</h2>
<p>Interest is charged on the balance that is still owed. In month one the balance is the full principal, so most of the payment covers interest; as the balance falls, the interest share shrinks and the principal share grows. That is why paying even a small extra amount early shortens the loan more than the same amount paid later.</p>
<h2>Comparing offers properly</h2>
<ul>
<li>Compare the <strong>APR</strong>, not the monthly payment — it includes fees.</li>
<li>Check the term: a longer term lowers the EMI and raises the total interest.</li>
<li>Look for early-repayment penalties before choosing a long term.</li>
<li>Use the total interest figure, not the payment, to judge cost.</li>
</ul>
<h2>Percentages that trip people up</h2>
<p>A 20% discount followed by another 20% is not 40% off — it is 36% off. A price rising 25% needs only a 20% fall to return to where it started. And “percentage points” are not percentages: going from 5% to 6% is a one-point rise, or a 20% increase.</p>
<h2>Do the maths in the browser</h2>
<ol>
<li>Open <a href="/tools/loan-emi-calculator/">Loan EMI Calculator</a> and enter the amount, rate and term.</li>
<li>Read the monthly payment, total interest and total repayment.</li>
<li>Try a shorter term to see how much interest you save.</li>
<li>Use <a href="/tools/compound-interest-calculator/">Compound Interest Calculator</a> for savings and <a href="/tools/discount-calculator/">Discount Calculator</a> for retail prices.</li>
</ol>
<h2>One more caution</h2>
<p>None of these calculators understands your contract’s fine print. Fees, insurance and variable rates can change the real cost; always check the lender’s amortisation schedule against the numbers you compute.</p>`,
    faqs: [
      ['What does EMI stand for?', 'Equated Monthly Instalment — the fixed monthly payment that covers both interest and principal over the loan term.'],
      ['Is a lower EMI always better?', 'No. A lower EMI usually means a longer term and more total interest. Compare the total repayment, not the monthly figure.'],
      ['How do I calculate a percentage increase?', 'Subtract the old value from the new one, divide by the old value, then multiply by 100.']
    ]
  },
  {
    slug: 'seo-meta-tags-checklist',
    title: 'Meta Tags, Open Graph and robots.txt: A Practical SEO Checklist',
    description: 'Everything a page needs in its head to look right in Google, social cards and AI answers — with copy-paste snippets.',
    cat: 'web',
    tools: ['meta-tag-generator', 'open-graph-generator', 'robots-txt-generator', 'sitemap-generator'],
    date: '2026-12-07',
    mins: 6,
    body: `
<p>Most ranking factors live in the content and the links pointing at it, but the technical basics still decide whether your page gets clicked and whether it gets indexed at all. This checklist covers the tags worth writing on every page.</p>
<h2>The five tags every page needs</h2>
<ul>
<li><strong>&lt;title&gt;</strong> — the clickable headline in search results. Aim for 50–60 characters, front-load the keyword.</li>
<li><strong>&lt;meta name="description"&gt;</strong> — the snippet under the title. 150–160 characters, written to earn the click.</li>
<li><strong>&lt;link rel="canonical"&gt;</strong> — the single URL that should rank when duplicates exist.</li>
<li><strong>&lt;meta name="viewport"&gt;</strong> — required for mobile-first indexing.</li>
<li><strong>&lt;html lang="…"&gt;</strong> — tells search engines and screen readers the language.</li>
</ul>
<h2>Open Graph and Twitter cards</h2>
<p>When someone shares your link, the platform reads <code>og:title</code>, <code>og:description</code>, <code>og:image</code> and <code>og:url</code>. Twitter/X falls back to these unless you add <code>twitter:card</code>. The image should be 1200×630 and under 1&nbsp;MB, with the important element in the middle so it survives cropping.</p>
<p>Generate the whole block with <a href="/tools/open-graph-generator/">Open Graph Generator</a> and <a href="/tools/meta-tag-generator/">Meta Tag Generator</a>.</p>
<h2>Structured data</h2>
<p>Schema.org JSON-LD does not directly boost rankings, but it makes your page eligible for rich results (FAQ, breadcrumbs, ratings). Keep it in sync with what the page visibly shows — mismatched markup is a manual-action risk.</p>
<h2>robots.txt that will not hurt you</h2>
<ul>
<li>Allow everything by default and only block paths you genuinely want hidden from crawling.</li>
<li>Do not block CSS or JavaScript — search engines need them to render the page.</li>
<li>Point to your sitemap with an absolute URL.</li>
<li>Use <code>noindex</code> instead of robots.txt when you want a page to stay out of the index but still pass links.</li>
</ul>
<p>Build one with <a href="/tools/robots-txt-generator/">robots.txt Generator</a> and generate the URL list with <a href="/tools/sitemap-generator/">Sitemap Generator</a>.</p>
<h2>URLs and canonicals</h2>
<p>Short, hyphenated, lowercase paths rank as well as any and do not look like a payload. Every page with parameters or alternate versions needs a canonical pointing at the preferred URL. Never rely on <code>noindex</code> and a canonical at the same time — they send opposite signals.</p>
<h2>After publishing</h2>
<ol>
<li>Submit your sitemap in Search Console.</li>
<li>Request indexing for new pages.</li>
<li>Check a live URL for mobile usability and Core Web Vitals every few weeks.</li>
</ol>`,
    faqs: [
      ['Does the meta description affect ranking?', 'Not directly — Google says rankings do not use it — but a good description improves click-through rate, which matters.'],
      ['What is the ideal OG image size?', '1200×630 pixels is the widely supported default for Facebook, LinkedIn and X cards.'],
      ['Should I use www or non-www?', 'Pick one and redirect the other with a 301. Consistency matters more than which one you pick.']
    ]
  },
  {
    slug: 'strong-passwords-and-qr-codes',
    title: 'Strong Passwords and QR Codes: How to Generate Them Safely',
    description: 'What makes a password actually strong in 2026, how browser-based password generators work, and how QR codes can leak your data.',
    cat: 'gen',
    tools: ['password-generator', 'qr-code-generator', 'uuid-generator', 'random-number-generator'],
    date: '2026-12-08',
    mins: 5,
    body: `
<p>Passwords are still the front door for most accounts, and QR codes are now the fastest way to move a link from screen to phone. Both are easy to generate — and both are easy to do badly.</p>
<h2>What makes a password strong</h2>
<p>Strength comes from unpredictability and length, not from replacing “a” with “@”. A 20-character passphrase made of random words has far more entropy than an 8-character mix of symbols. Current NIST guidance recommends at least 12–16 characters and checking against breached-password lists rather than forcing composition rules.</p>
<ul>
<li><strong>Use a different password for every account.</strong> Reuse turns one breach into ten.</li>
<li><strong>Length first.</strong> Every extra character multiplies the search space.</li>
<li><strong>Random, not memorable.</strong> That is what a password manager is for.</li>
<li><strong>Turn on two-factor authentication.</strong> A leaked password should not be enough.</li>
</ul>
<h2>How a good generator works</h2>
<p>A secure generator uses a cryptographically secure random source — in a browser that is <code>crypto.getRandomValues</code>. ToolkitSmith's <a href="/tools/password-generator/">Password Generator</a> runs entirely in your tab, so the generated password never travels over the network and is not logged anywhere. You can disconnect from the internet and still generate one.</p>
<h2>UUIDs and random numbers</h2>
<p>A UUID v4 is 122 random bits — fine as a database key or a correlation id, not as a secret token. For tokens, generate at least 128 bits of randomness and store only a hash. <a href="/tools/uuid-generator/">UUID Generator</a> and <a href="/tools/random-number-generator/">Random Number Generator</a> cover the day-to-day cases.</p>
<h2>QR codes: convenience with an attack surface</h2>
<p>A QR code is just a picture of a string. That makes it fast to scan and easy to abuse — anyone can print a sticker over the one on a parking meter.</p>
<ul>
<li>Check the URL preview on your phone before opening it.</li>
<li>Never scan a code that asks you to log in or pay without checking the domain letter by letter.</li>
<li>For marketing, use a short URL you control so you can change the destination later.</li>
<li>Keep the code’s quiet zone (the white border) intact, and test-scan at the smallest printed size.</li>
</ul>
<p>Make one with <a href="/tools/qr-code-generator/">QR Code Generator</a> — the image is rendered in your browser and downloaded directly, with no intermediate server storing your data.</p>
<h2>Checklist</h2>
<ol>
<li>Password length 16+ for anything important.</li>
<li>Unique password per account, stored in a manager.</li>
<li>Two-factor authentication enabled.</li>
<li>QR codes: verify the destination before you trust the scan.</li>
</ol>`,
    faqs: [
      ['Are passwords generated in a browser really random?', 'Yes — modern browsers expose a cryptographically secure random generator (crypto.getRandomValues) that is suitable for password creation.'],
      ['Should I use a passphrase or random characters?', 'Either works if it is long. A random passphrase of four to six words is easier to type on a phone and still very strong.'],
      ['Can a QR code be dangerous?', 'A QR code can point anywhere, including phishing pages. Always preview the URL before opening it.']
    ]
  },
  {
    slug: 'convert-images-to-webp',
    title: 'How to Convert Images to WebP (and When Not To)',
    description: 'WebP cuts image weight by 25–40% with no visible loss — here is how to convert your images and the cases where PNG or JPEG still wins.',
    cat: 'image',
    tools: ['convert-image', 'compress-image', 'resize-image'],
    date: '2026-12-09',
    mins: 4,
    body: `
<p>WebP is supported by every current browser and typically weighs 25–40% less than a JPEG at the same visual quality. That is a free speed boost for almost any site — but WebP is not the right answer for every file.</p>
<h2>When WebP wins</h2>
<ul>
<li><strong>Photos and hero banners</strong> — WebP beats JPEG at equal quality.</li>
<li><strong>Images with transparency</strong> — WebP supports alpha and is far smaller than PNG.</li>
<li><strong>Animated images</strong> — WebP animations are a fraction of the size of GIF.</li>
</ul>
<h2>When to keep the old format</h2>
<ul>
<li>You need to print the image or send it to a client who will edit it in Photoshop — keep a JPEG/PNG master.</li>
<li>An older desktop app or a strict CMS rejects WebP uploads.</li>
<li>The image is a tiny icon: the difference in bytes is negligible, and PNG/SVG is simpler to maintain.</li>
</ul>
<h2>Convert in your browser</h2>
<ol>
<li>Open <a href="/tools/convert-image/">Convert Image</a>.</li>
<li>Drop your PNG or JPG and choose WebP as the output format.</li>
<li>Set the quality (80–85 is a good default) and download.</li>
<li>For an even smaller file, run the result through <a href="/tools/compress-image/">Compress Image</a>.</li>
</ol>
<h2>Always keep a master</h2>
<p>Lossy conversion is one-way. Keep the original PNG or JPEG in your archive and only publish the WebP. If you later need a bigger size, you will be re-encoding from the original rather than from a compressed copy.</p>
<h2>Check it still looks right</h2>
<p>Open the WebP at 100% zoom and look at sharp edges — text, logos, straight lines. If you see softness, raise the quality by 10 points and reconvert. Everything runs locally in your browser, so nothing is uploaded.</p>`,
    faqs: [
      ['Is WebP smaller than JPEG?', 'Usually yes — typically 25–40% smaller at the same visual quality, and even more when the image has transparency.'],
      ['Does every browser support WebP?', 'Yes. Chrome, Firefox, Safari and Edge have all supported WebP for years.'],
      ['Will converting to WebP reduce quality?', 'It is lossy like JPEG, so there is some loss. At quality 80–85 it is normally invisible at 100% zoom.']
    ]
  },
  {
    slug: 'resize-image-without-blurring',
    title: 'How to Resize an Image Without Blurring It',
    description: 'Why resized images look soft, the difference between shrinking and enlarging, and the settings that keep edges sharp.',
    cat: 'image',
    tools: ['resize-image', 'crop-image', 'compress-image'],
    date: '2026-12-10',
    mins: 4,
    body: `
<p>Resizing is the most common image operation and the one most often done wrong. Shrinking an image is safe; enlarging it is not. Here is what to do in each case.</p>
<h2>Shrinking: the safe direction</h2>
<p>Reducing dimensions discards pixels, which the eye barely notices. A 4000&nbsp;px photo resized to 1200&nbsp;px looks identical on any screen. Use a good resampling algorithm (bicubic or Lanczos, which browsers do by default when drawing to a canvas) and never sharpen afterwards — sharpening halos look worse than softness.</p>
<h2>Enlarging: the limit of information</h2>
<p>When you enlarge, the software has to invent pixels. A 400&nbsp;px image stretched to 1600&nbsp;px will look soft or blocky no matter what. If you must enlarge: do it in one step to the final size (not repeatedly), and avoid sharpening beyond a light pass. For product photos, re-export from the original at a larger size instead.</p>
<h2>Keep the aspect ratio</h2>
<p>Changing width without height squeezes faces and text. Lock the ratio unless you are deliberately creating a crop. If you need a specific shape — say a 16:9 banner — crop first with <a href="/tools/crop-image/">Crop Image</a>, then resize.</p>
<h2>Step by step</h2>
<ol>
<li>Open <a href="/tools/resize-image/">Resize Image</a>.</li>
<li>Enter the target width (height follows if the ratio is locked).</li>
<li>Download the resized image and inspect at 100%.</li>
<li>Compress it afterwards with <a href="/tools/compress-image/">Compress Image</a> to save more bytes.</li>
</ol>
<h2>What size do you actually need?</h2>
<ul>
<li>Content images: 800–1200&nbsp;px wide is plenty.</li>
<li>Hero images: 1600–1920&nbsp;px wide, compressed.</li>
<li>Thumbnails: 300–400&nbsp;px wide.</li>
<li>Retina screens: resize to 2× the CSS display size at most.</li>
</ul>
<p>All processing happens locally, so your images are never uploaded.</p>`,
    faqs: [
      ['Why does my resized image look blurry?', 'Most often because the original was too small and you enlarged it. Shrinking with a good algorithm rarely causes visible blur.'],
      ['Should I resize before compressing?', 'Yes — resize first, then compress. Resizing removes the detail you would otherwise spend bytes compressing.'],
      ['Does resizing preserve EXIF data?', 'Browser-based resizing re-encodes the canvas, so EXIF metadata such as GPS location is removed — which is usually what you want for the web.']
    ]
  },
  {
    slug: 'split-pdf-into-pages',
    title: 'How to Split a PDF into Separate Pages (Free, No Upload)',
    description: 'Extract one page, a range of pages or every page from a PDF in seconds — and put them back together when needed.',
    cat: 'pdf',
    tools: ['split-pdf', 'extract-pdf-pages', 'delete-pdf-pages', 'merge-pdf'],
    date: '2026-12-11',
    mins: 4,
    body: `
<p>A 60-page report rarely needs to be sent as one file. Splitting it into chapters or single pages makes it easier to email, sign and review. The 3 ways to do it — and when to use each.</p>
<h2>Three ways to “split” a PDF</h2>
<ul>
<li><strong>Extract a range</strong> — keep pages 5–12 as a new file. Best for chapters, sections and single invoices.</li>
<li><strong>Split into every page</strong> — one file per page. Best for scanning, bulk signing or attaching pages individually.</li>
<li><strong>Delete pages</strong> — keep the rest. Best when removing blank pages, ads or already-signed covers.</li>
</ul>
<h2>How to split PDF pages on ToolkitSmith</h2>
<ol>
<li>Open <a href="/tools/split-pdf/">Split PDF</a>.</li>
<li>Choose the file and select the page ranges (e.g. <code>1-3, 5, 7-10</code>).</li>
<li>Press <strong>Process file</strong> and download the result.</li>
<li>Need just a few pages instead? <a href="/tools/extract-pdf-pages/">Extract PDF Pages</a> does the same job with a faster interface.</li>
</ol>
<h2>Things to check after splitting</h2>
<ul>
<li>Page numbers: a split section keeps its original printed page numbers.</li>
<li>Links and bookmarks: some internal links break when pages are removed.</li>
<li>File size: splitting reduces the size of each part, which helps when emailing.</li>
<li>Signatures: digital signature fields may not validate on an edited copy.</li>
</ul>
<h2>Merging them back</h2>
<p>If you edit or sign a part and need the whole thing again, drop all the parts into <a href="/tools/merge-pdf/">Merge PDF</a> in the right order.</p>
<h2>Privacy</h2>
<p>Contracts, medical records and ID documents are exactly the files you do not want to upload. Everything here runs in your browser, so the PDF never leaves your computer.</p>`,
    faqs: [
      ['Can I split a PDF for free?', 'Yes. Split PDF is free, has no page limit and requires no account.'],
      ['Are my PDFs uploaded to a server?', 'No. The files are processed locally in your browser and never leave your device.'],
      ['Does splitting a PDF reduce quality?', 'No — pages are copied as they are, with their original text and image quality.']
    ]
  },
  {
    slug: 'add-watermark-to-pdf-free',
    title: 'How to Add a Watermark to a PDF for Free',
    description: 'Protect drafts and prevent reuse by stamping text watermarks on the pages of any PDF — without uploading the file.',
    cat: 'pdf',
    tools: ['watermark-pdf', 'add-page-numbers-pdf', 'rotate-pdf'],
    date: '2026-12-12',
    mins: 4,
    body: `
<p>A watermark is a simple way to mark a document as a draft, confidential or a sample — and it works on colleagues and clients, not on determined thieves. Here is how to add one in seconds, for free.</p>
<h2>When a watermark makes sense</h2>
<ul>
<li>Sending a sample or portfolio to a client before payment.</li>
<li>Draft contracts or proposals that should not be reused.</li>
<li>Reports or research that should carry a "Confidential" label.</li>
<li>Invoice copies marked "Paid" or "Copy".</li>
</ul>
<h2>How to stamp your PDF</h2>
<ol>
<li>Open <a href="/tools/watermark-pdf/">Watermark PDF</a>.</li>
<li>Type the watermark text (like <code>DRAFT</code> or your company name).</li>
<li>Choose the position and opacity, then run the tool.</li>
<li>Download the watermarked copy — keep the clean original separately.</li>
</ol>
<h2>Design tips that look professional</h2>
<ul>
<li>Keep the opacity low (10–25%) so the content stays readable.</li>
<li>Use a short word — long sentences look messy.</li>
<li>Put the stamp diagonally across the page so it cannot simply be cropped out.</li>
<li>Add page numbers with <a href="/tools/add-page-numbers-pdf/">Add Page Numbers</a> at the same time to make the document look finished.</li>
</ul>
<h2>What a watermark does not do</h2>
<p>It is a visual deterrent, not encryption. Anyone with a PDF editor can remove a simple watermark. For sensitive documents use password protection in your PDF reader, and do not share the original file at all.</p>
<h2>Privacy first</h2>
<p>All processing is done locally — your PDF never leaves your device. It also works offline, so you can watermark a document on a machine with no internet.</p>`,
    faqs: [
      ['Is watermarking a PDF free?', 'Yes. The tool is free with no watermark added by us and no sign-up required.'],
      ['Can the watermark be removed?', 'A text watermark is a visual marking, not encryption. It deters casual reuse but a determined editor can remove it.'],
      ['Does adding a watermark change the text layer?', 'No. The watermark is drawn on top of each page; the original text remains selectable and searchable.']
    ]
  },
  {
    slug: 'character-limits-social-media',
    title: 'Character Limits for Every Platform in 2026 (Cheat Sheet)',
    description: 'Exact limits for X, Instagram, TikTok, YouTube, meta ads and Google titles — plus how to count them correctly.',
    cat: 'text',
    tools: ['character-counter', 'word-counter', 'remove-extra-spaces'],
    date: '2026-12-13',
    mins: 4,
    body: `
<p>Every platform counts differently. This cheat sheet collects the limits that matter in 2026 so you can write once and check the count before publishing.</p>
<h2>Social platforms</h2>
<ul>
<li><strong>X / Twitter post</strong> — 280 characters (URLs count as 23).</li>
<li><strong>Instagram caption</strong> — 2,200; display is cut at ~125 characters before “more”.</li>
<li><strong>Instagram bio</strong> — 150 characters.</li>
<li><strong>TikTok caption</strong> — 2,200 characters.</li>
<li><strong>YouTube title</strong> — 100; description 5,000.</li>
<li><strong>LinkedIn post</strong> — 3,000; display is cut around 210 characters.</li>
<li><strong>Facebook post</strong> — 63,206; only the first ~80 show before “See more”.</li>
</ul>
<h2>Ads</h2>
<ul>
<li><strong>Meta ad headline</strong> — 40 characters; primary text 125.</li>
<li><strong>Google search ad headline</strong> — 30 characters per headline (up to 3); description 90 each.</li>
<li><strong>Google display ad</strong> — short headline 30, long 90.</li>
</ul>
<h2>Search and web</h2>
<ul>
<li><strong>Page title</strong> — aim for 50–60 characters; Google truncates around 600&nbsp;px.</li>
<li><strong>Meta description</strong> — 150–160 characters.</li>
<li><strong>OG / social share title</strong> — 60 characters; description 200.</li>
<li><strong>URL slug</strong> — 3–5 words, 60 characters max.</li>
</ul>
<h2>How to count correctly</h2>
<p>Paste your text into the <a href="/tools/character-counter/">Character Counter</a> for the exact number with and without spaces, and use <a href="/tools/word-counter/">Word Counter</a> when you are measuring length in words. Emoji count as two code units in some editors, so always check the final count in the platform’s own composer before publishing.</p>
<h2>Writing to fit</h2>
<ul>
<li>Put the most important words first — platforms truncate from the end.</li>
<li>Remove filler (“really”, “just”, “very”) with <a href="/tools/remove-extra-spaces/">Remove Extra Spaces</a> and a quick edit.</li>
<li>Keep important hashtags at the start of a caption rather than the end.</li>
</ul>
<p>The counters run entirely in your browser, so drafts and campaign copy stay private.</p>`,
    faqs: [
      ['Do spaces count toward character limits?', 'On almost every platform, yes. Both the character counter and the platform composers count spaces.'],
      ['Why does X count every link as 23 characters?', 'The platform wraps links in a fixed-length t.co URL, so the length of the original link does not matter.'],
      ['Are emoji one character each?', 'Not always. Many emoji use two UTF-16 code units, so some editors count them as two.']
    ]
  },
  {
    slug: 'remove-duplicate-lines-from-list',
    title: 'How to Remove Duplicate Lines from a List (Fast, No Upload)',
    description: 'Dedupe and clean any list — emails, keywords, URLs, lines of code — in one pass. Keep order, trim spaces and drop empties.',
    cat: 'text',
    tools: ['remove-duplicate-lines', 'remove-empty-lines', 'sort-lines', 'remove-extra-spaces'],
    date: '2026-12-14',
    mins: 4,
    body: `
<p>Cleaning a list is a classic 5-minute chore that turns into an hour when you do it by hand. Whether it is a list of URLs, keyword ideas, email addresses or log lines, deduplicating it is a one-click job.</p>
<h2>What “duplicate” usually means</h2>
<ul>
<li>Exactly the same line twice.</li>
<li>Same content with different whitespace or upper/lower case.</li>
<li>Lines that differ only after a dash, a domain, or a trailing slash.</li>
</ul>
<p>The basic deduplicator removes exact duplicates and keeps the first occurrence. For the other cases do a quick cleanup pass before deduping.</p>
<h2>Recommended order of operations</h2>
<ol>
<li><a href="/tools/remove-extra-spaces/">Remove extra spaces</a> — trims leading/trailing whitespace and collapses double spaces.</li>
<li><a href="/tools/remove-empty-lines/">Remove empty lines</a> — blanks often sneak in from spreadsheet copy/paste.</li>
<li><a href="/tools/remove-duplicate-lines/">Remove duplicate lines</a> — case-sensitive or insensitive (use the option for emails and URLs).</li>
<li>Optionally <a href="/tools/sort-lines/">Sort lines</a> alphabetically to put the list in a predictable order.</li>
</ol>
<h2>Use cases</h2>
<ul>
<li><strong>SEO</strong> — dedupe keyword lists before pasting into a rank tracker.</li>
<li><strong>Email</strong> — clean a recipient list before importing into a newsletter.</li>
<li><strong>Development</strong> — remove duplicate imports, lines or log entries.</li>
<li><strong>Data</strong> — dedupe product SKUs or order IDs before a pivot table.</li>
</ul>
<h2>Watch out for context</h2>
<p>Deduplicating a list can collapse lines that were intentionally repeated (like blank separators or repeated headers in a CSV). Check the count before and after — the tool shows it — and keep the original in a note until you are happy.</p>
<h2>Privacy</h2>
<p>Everything runs in your browser. Whether it is a client list or a set of API keys, nothing is uploaded.</p>`,
    faqs: [
      ['Is there a limit on how many lines I can dedupe?', 'No fixed limit. The browser can handle hundreds of thousands of lines depending on your device memory.'],
      ['Does it keep the original order?', 'Yes — the first occurrence of each line stays in place, and later duplicates are removed.'],
      ['Can I remove duplicates case-insensitively?', 'Yes — use the case-insensitive option for emails, URLs or tags.']
    ]
  },
  {
    slug: 'base64-encoding-explained',
    title: 'Base64 Encoding Explained (and When Not to Use It)',
    description: 'What Base64 actually does, why it is not encryption, and the everyday cases where it is useful — with a browser-based converter.',
    cat: 'dev',
    tools: ['base64-encoder', 'base64-decoder', 'file-to-base64', 'image-to-base64'],
    date: '2026-12-15',
    mins: 5,
    body: `
<p>Base64 turns binary data into text so it can travel through systems that only accept characters. That is its whole job — it does not compress and it does not encrypt.</p>
<h2>What Base64 is</h2>
<p>Every 3 bytes are turned into 4 ASCII characters from a 64-character alphabet (A–Z, a–z, 0–9, + and /), with <code>=</code> padding when needed. The result is about 33% larger than the original — the price of being text-safe.</p>
<h2>Why it exists</h2>
<ul>
<li>Email attachments and MIME parts.</li>
<li>Embedding images directly inside HTML or CSS (<code>data:image/png;base64,...</code>).</li>
<li>JSON Web Tokens carry their header and payload as base64url.</li>
<li>Basic authentication headers.</li>
<li>APIs that only accept string fields.</li>
</ul>
<h2>When NOT to use Base64</h2>
<ul>
<li><strong>Never for secrets.</strong> It is trivially reversible — anyone can decode it. Use encryption or hashing instead.</li>
<li><strong>Not for large images in HTML.</strong> Base64 inflates the size by 33% and blocks caching; use a normal file URL instead.</li>
<li><strong>Not for reducing payload size.</strong> It is not compression.</li>
</ul>
<h2>Encode and decode locally</h2>
<ol>
<li>Open <a href="/tools/base64-encoder/">Base64 Encoder</a> and paste text — it converts instantly.</li>
<li>Use <a href="/tools/base64-decoder/">Base64 Decoder</a> for the reverse direction.</li>
<li>Need to turn a whole file into a data URL? <a href="/tools/file-to-base64/">File to Base64</a>.</li>
</ol>
<h2>URL-safe variant</h2>
<p>In JWTs and URLs, <code>+</code> and <code>/</code> are replaced with <code>-</code> and <code>_</code>, and padding is removed. If a decoder complains, switch to URL-safe base64. To check a token's contents, use <a href="/tools/jwt-decoder/">JWT Decoder</a>.</p>
<h2>Privacy</h2>
<p>Encoding happens in the tab, so private payloads never leave your machine.</p>`,
    faqs: [
      ['Is Base64 secure?', 'No. It is an encoding, not encryption — anyone can decode it instantly. Use encryption for anything secret.'],
      ['Why does Base64 make data bigger?', 'It maps 3 bytes to 4 characters, adding roughly 33% overhead.'],
      ['What is base64url?', 'A URL-safe variant that replaces + and / with - and _ and drops padding — used by JWTs and some APIs.']
    ]
  },
  {
    slug: 'how-to-decode-jwt',
    title: 'How to Decode a JWT Safely (and What to Check)',
    description: 'Read the header and payload of any JSON Web Token in your browser, spot expiry and clock issues, and never paste a token into an unknown site.',
    cat: 'dev',
    tools: ['jwt-decoder', 'json-formatter', 'base64-decoder'],
    date: '2026-12-16',
    mins: 5,
    body: `
<p>A JSON Web Token is three base64url strings separated by dots: header, payload, signature. Decoding the first two takes a second and is the fastest way to debug an auth problem.</p>
<h2>Anatomy of a JWT</h2>
<ul>
<li><strong>Header</strong> — the algorithm and token type, e.g. <code>{"alg":"HS256","typ":"JWT"}</code>.</li>
<li><strong>Payload</strong> — claims: <code>sub</code> (subject), <code>exp</code> (expiry), <code>iat</code> (issued at), <code>iss</code> (issuer), plus roles or scopes.</li>
<li><strong>Signature</strong> — a cryptographic signature over the first two parts.</li>
</ul>
<h2>How to decode</h2>
<ol>
<li>Open <a href="/tools/jwt-decoder/">JWT Decoder</a>.</li>
<li>Paste the token (just the header and payload are decoded; the signature is verified by a server, not in the browser).</li>
<li>Read the claims. The tool converts <code>exp</code> and <code>iat</code> to readable dates for you.</li>
<li>For a closer look, paste the payload into <a href="/tools/json-formatter/">JSON Formatter</a>.</li>
</ol>
<h2>What to check when debugging</h2>
<ul>
<li><strong>exp</strong> — if it is in the past, the token is expired. Compare with the server clock; a small skew is normal.</li>
<li><strong>aud</strong> (audience) and <strong>iss</strong> (issuer) — must match what the API expects.</li>
<li><strong>nbf</strong> — “not before”; a token with a future <code>nbf</code> is rejected.</li>
<li><strong>alg</strong> — the algorithm should match what your server supports; never accept <code>none</code>.</li>
</ul>
<h2>Security note</h2>
<p>Decoding is not verifying. A decoded payload can be edited freely; only the signature proves authenticity, and that must be checked on the server with the correct secret or public key. Never paste production tokens into random online sites — use a local tool like this one, or decode offline. Since ToolkitSmith runs in your browser, the token is never sent anywhere.</p>
<h2>Common mistakes</h2>
<ul>
<li>Confusing base64url with base64 standard encoding.</li>
<li>Assuming the payload is encrypted — it is only encoded.</li>
<li>Storing tokens in localStorage when an httpOnly cookie would be safer.</li>
</ul>`,
    faqs: [
      ['Can I decode a JWT without the secret?', 'Yes. The header and payload are just base64url text. The signature cannot be verified without the key.'],
      ['Is a JWT encrypted?', 'No, it is signed. Anyone holding the token can read the payload.'],
      ['Is it safe to decode tokens in the browser?', 'Yes when the tool runs locally — ToolkitSmith processes the token in your tab and never sends it to a server.']
    ]
  },
  {
    slug: 'common-unit-conversions-guide',
    title: 'Common Unit Conversions: kg to lbs, cm to inches and More',
    description: 'The exact factors for the conversions people look up most — plus how to convert any value by hand when you have no calculator.',
    cat: 'convert',
    tools: ['kg-to-lbs', 'lbs-to-kg', 'length-converter', 'temperature-converter'],
    date: '2026-12-17',
    mins: 4,
    body: `
<p>These are the conversions that come up in recipes, travel, fitness and DIY projects. Bookmark the page — the factors are exact.</p>
<h2>Weight</h2>
<ul>
<li>1 kg = 2.20462 lbs</li>
<li>1 lb = 0.453592 kg</li>
<li>1 stone = 6.35029 kg</li>
<li>1 oz = 28.3495 g</li>
</ul>
<p>Quick mental version: multiply kilograms by 2.2 and add 10% — close enough for a rough idea. Use <a href="/tools/kg-to-lbs/">kg to lbs</a> for the exact figure.</p>
<h2>Length</h2>
<ul>
<li>1 cm = 0.393701 inches</li>
<li>1 inch = 2.54 cm</li>
<li>1 foot = 30.48 cm · 1 metre = 3.28084 ft</li>
<li>1 mile = 1.60934 km</li>
</ul>
<p>Use <a href="/tools/length-converter/">Length Converter</a> for anything from millimetres to nautical miles.</p>
<h2>Temperature</h2>
<p><code>°F = °C × 9/5 + 32</code> and <code>°C = (°F − 32) × 5/9</code>. Handy anchors: 0 °C = 32 °F, 20 °C = 68 °F, 37 °C = 98.6 °F, 100 °C = 212 °F.</p>
<h2>Data storage</h2>
<ul>
<li>1 KB = 1,000 bytes · 1 MB = 1,000,000 bytes · 1 GB = 1,000,000,000 bytes (decimal).</li>
<li>1 KiB = 1,024 bytes · 1 MiB = 1,048,576 bytes · 1 GiB = 1,073,741,824 bytes (binary).</li>
</ul>
<p>That is why a 1 TB drive shows as 931 GB in your operating system — the manufacturer counts in decimal, the OS in binary.</p>
<h2>Volume</h2>
<ul>
<li>1 US cup = 236.6 ml · 1 US fl oz = 29.57 ml</li>
<li>1 imperial pint = 568 ml, a US pint is 473 ml</li>
</ul>
<h2>Convert anything without maths</h2>
<p>Drop a number into the matching converter — each one shows the exact factor it used so you can check it. Everything works offline too.</p>`,
    faqs: [
      ['How many pounds is 1 kg?', 'Exactly 2.20462262 lbs.'],
      ['How do I convert km to miles quickly?', 'Multiply by 0.621371, or multiply by 1.6 and divide by 2.6 for a rough estimate.'],
      ['Why is 1 GB different from 1 GiB?', 'GB is decimal (10^9 bytes), GiB is binary (2^30 bytes) — about 7% larger.']
    ]
  },
  {
    slug: 'percentage-increase-discount-guide',
    title: 'How to Calculate Percentage Increase, Discounts and Tips',
    description: 'The percentage formulas you actually need — increase, decrease, discounts, V.A.T. and tips — with worked examples.',
    cat: 'calc',
    tools: ['percentage-calculator', 'percent-change-calculator', 'discount-calculator', 'tip-calculator'],
    date: '2026-12-18',
    mins: 4,
    body: `
<p>Percentages are simple until they are not — especially when the direction matters. Here is the short version, with examples.</p>
<h2>Percent of a number</h2>
<p><code>25% of 480 = 480 × 25 ÷ 100 = 120</code>. For a 15% tip on a 60 bill: <code>60 × 0.15 = 9</code>, so total 69.</p>
<h2>Percentage increase</h2>
<p>Formula: <code>(new − old) ÷ old × 100</code>. Example: a price goes from 80 to 100 → <code>20 ÷ 80 × 100 = 25% increase</code>.</p>
<h2>Percentage decrease</h2>
<p>From 100 to 80 → <code>(80 − 100) ÷ 100 × 100 = −20%</code>, i.e. a 20% decrease. Note that a 25% increase followed by a 20% decrease gets you back to the start, but a 20% decrease is not the reverse of a 25% increase.</p>
<h2>Discounts</h2>
<p>A 30% discount on 120 is <code>120 × 0.3 = 36</code> off, final price 84. Two successive discounts of 20% and 10% give <code>120 × 0.8 × 0.9 = 86.40</code> — not 30% off (84), which is a common misconception.</p>
<h2>V.A.T. / tax</h2>
<ul>
<li>Adding 10% tax: <code>price × 1.10</code>.</li>
<li>Removing tax from a gross price: <code>gross ÷ 1.10</code>.</li>
</ul>
<h2>Use the calculators</h2>
<p>Type your numbers into <a href="/tools/percentage-calculator/">Percentage Calculator</a> or <a href="/tools/percent-change-calculator/">Percent Change Calculator</a>; both show the formula so you can check the answer. For shops, <a href="/tools/discount-calculator/">Discount Calculator</a> handles stacked discounts, and <a href="/tools/tip-calculator/">Tip Calculator</a> splits the bill between people.</p>
<h2>Rounding rule</h2>
<p>Round only the final money amount. Keeping the unrounded intermediate value prevents drifting by a few cents when stacking discounts or taxes.</p>`,
    faqs: [
      ['How do I calculate a percentage increase?', 'Subtract the old value from the new one, divide by the old value, then multiply by 100.'],
      ['Is a 50% increase the same as a 50% decrease?', 'No — they cancel out to 75% of the original, not 100%.'],
      ['How do I add tax to a price?', 'Multiply by 1 plus the tax rate. For 10%: price × 1.10.']
    ]
  },
  {
    slug: 'how-to-calculate-bmi',
    title: 'How to Calculate BMI (Formula, Limits and What It Misses)',
    description: 'The BMI formula in metric and imperial units, a quick reference table, and why athletes and children need different measures.',
    cat: 'calc',
    tools: ['bmi-calculator', 'calorie-calculator'],
    date: '2026-12-19',
    mins: 4,
    body: `
<p>BMI is a quick screening number that compares your weight to your height. It is not a body-fat measurement, and it was never designed to be one — but it is still the standard first check used by clinicians.</p>
<h2>The formula</h2>
<ul>
<li><strong>Metric:</strong> BMI = kg ÷ (height in m)²</li>
<li><strong>Imperial:</strong> BMI = (lbs ÷ inches²) × 703</li>
</ul>
<p>Example: 70 kg at 1.75 m → <code>70 ÷ 1.75² = 22.9</code>, which is in the normal range.</p>
<h2>Standard categories (adults)</h2>
<ul>
<li>Under 18.5 — underweight</li>
<li>18.5–24.9 — healthy weight</li>
<li>25–29.9 — overweight</li>
<li>30 and above — obese</li>
</ul>
<h2>What BMI misses</h2>
<ul>
<li><strong>Muscle vs fat</strong> — a muscular athlete can score “overweight” while being healthy.</li>
<li><strong>Fat distribution</strong> — waist circumference and waist-to-height ratio capture the risk that matters more.</li>
<li><strong>Children and teens</strong> — use age- and sex-specific percentile charts, not adult thresholds.</li>
<li><strong>Ethnicity</strong> — several health bodies use lower cut-offs for people of South Asian descent.</li>
</ul>
<h2>Calculate it in one click</h2>
<p>Open <a href="/tools/bmi-calculator/">BMI Calculator</a>, enter your height and weight, and get both the number and the category. It runs in your browser — nothing about your body is uploaded anywhere.</p>
<h2>Next steps</h2>
<p>If you want to know how much energy your body needs, <a href="/tools/calorie-calculator/">Calorie Calculator</a> estimates your daily requirement from height, weight, age and activity level — useful as a starting point, not a prescription.</p>
<h2>A note on health decisions</h2>
<p>BMI is a screening tool, not a diagnosis. If you are making changes to diet or training, talk to a doctor or dietitian who can look at the full picture.</p>`,
    faqs: [
      ['What is a healthy BMI?', 'For most adults, 18.5 to 24.9 is considered a healthy weight range.'],
      ['Does BMI work for athletes?', 'Not well — muscle is dense, so athletes often score in the overweight range despite low body fat.'],
      ['Is BMI different for children?', 'Yes. Children and teenagers are assessed with age- and sex-specific percentile charts.']
    ]
  },
  {
    slug: 'open-graph-cards-that-get-clicks',
    title: 'Open Graph Cards That Get Clicked: Sizes, Tags and Common Mistakes',
    description: 'How to build a link preview that looks good on every platform — the tags, the image sizes and the caching traps.',
    cat: 'web',
    tools: ['open-graph-generator', 'meta-tag-generator', 'slug-generator'],
    date: '2026-12-20',
    mins: 4,
    body: `
<p>When someone shares your link, the preview card decides whether it looks professional or broken. It takes five minutes to set up and it is entirely in your head tag.</p>
<h2>Minimum tags</h2>
<ul>
<li><code>&lt;meta property="og:title" content="…"&gt;</code> — the bold line.</li>
<li><code>&lt;meta property="og:description" content="…"&gt;</code> — one or two lines under it.</li>
<li><code>&lt;meta property="og:image" content="https://…"&gt;</code> — an absolute URL.</li>
<li><code>&lt;meta property="og:url" content="https://…"&gt;</code> — the canonical address.</li>
<li><code>&lt;meta name="twitter:card" content="summary_large_image"&gt;</code> — enables the large X card.</li>
</ul>
<p>Generate all of it at once with <a href="/tools/open-graph-generator/">Open Graph Generator</a>.</p>
<h2>Image rules</h2>
<ul>
<li><strong>1200×630</strong> is supported everywhere and scales well.</li>
<li>Keep the file under 1&nbsp;MB — some platforms skip heavy images.</li>
<li>Put text in the centre; edges get cropped on different surfaces.</li>
<li>Use a dedicated image per article, not your site logo on every page.</li>
</ul>
<h2>Common mistakes</h2>
<ul>
<li><strong>Relative image URLs</strong> — some scrapers cannot resolve them. Always use the full <code>https://</code> path.</li>
<li><strong>Stale cache</strong> — platforms cache previews for days. After changing the tags, re-scrape with the platform’s debugger.</li>
<li><strong>Duplicate tags</strong> — a second <code>og:title</code> from a plugin can override the correct one.</li>
<li><strong>Title too long</strong> — keep it under 60 characters to avoid truncation.</li>
</ul>
<h2>Check it yourself</h2>
<p>Paste your link into your messaging app of choice (or X) to see the card exactly as users will. If the wrong image appears, the cache is the first suspect, not your markup.</p>
<h2>Doing the whole head at once</h2>
<p><a href="/tools/meta-tag-generator/">Meta Tag Generator</a> produces the title, description, canonical, viewport and Open Graph tags for a page — then clean the URL with <a href="/tools/slug-generator/">Slug Generator</a>.</p>`,
    faqs: [
      ['What size should an Open Graph image be?', '1200×630 pixels is the safest size for Facebook, LinkedIn, X and messaging apps.'],
      ['Why is my link preview blank?', 'Usually the og:image is a relative URL or the page is behind a login. Check with a platform debugger.'],
      ['Does Open Graph affect SEO?', 'It does not directly affect rankings, but it affects click-through rate when the link is shared.']
    ]
  },
  {
    slug: 'qr-codes-that-get-scanned',
    title: 'How to Make QR Codes People Actually Scan',
    description: 'QR code design rules that keep them scannable — size, contrast, error correction, quiet zone — plus the mistakes that break them.',
    cat: 'gen',
    tools: ['qr-code-generator', 'url-encoder', 'uuid-generator'],
    date: '2026-12-21',
    mins: 4,
    body: `
<p>A QR code is only useful if it scans on the first try. Most broken codes are not damaged — they are badly designed or printed too small.</p>
<h2>The rules that matter</h2>
<ul>
<li><strong>Contrast</strong> — dark code on a light background. Inverting the colours often fails.</li>
<li><strong>Quiet zone</strong> — keep the white border around the code; removing it breaks the scan.</li>
<li><strong>Size</strong> — minimum 2&nbsp;cm × 2&nbsp;cm in print. As a rule of thumb, the code should be at least 1/10 of the distance from which it will be scanned.</li>
<li><strong>Error correction</strong> — higher levels survive damage but make the code denser. Use a medium level for print.</li>
<li><strong>Short URLs</strong> — the shorter the content, the simpler the grid and the easier the scan.</li>
</ul>
<h2>Generate a QR code in seconds</h2>
<ol>
<li>Open <a href="/tools/qr-code-generator/">QR Code Generator</a>.</li>
<li>Paste your link or text — use a short URL where possible.</li>
<li>Adjust the size, then download the PNG.</li>
<li>Test-scan the final image from another phone before printing.</li>
</ol>
<h2>Where to use them</h2>
<ul>
<li>Menus and event flyers — link to a page you can update.</li>
<li>Business cards — link to LinkedIn, a portfolio or a contact form.</li>
<li>Product packaging — link to instructions or a warranty registration.</li>
<li>Posters — link to a discount code, but make the target text obvious.</li>
</ul>
<h2>Security note</h2>
<p>A QR code can point anywhere. When scanning an unknown code, preview the URL in your camera app before opening it — especially if it asks for a login or payment. When creating one, a short URL you control makes the destination changeable later.</p>
<h2>Privacy</h2>
<p>The QR code is rendered in your browser — the data you type is never sent to a server, so you can safely encode a Wi-Fi password or a private note.</p>`,
    faqs: [
      ['What size should a printed QR code be?', 'At least 2 cm × 2 cm, and roughly 1/10 of the scanning distance — for a 2 m distance, a 20 cm code is comfortable.'],
      ['Do QR codes expire?', 'No. A static QR code keeps working forever. A short link inside it can be changed if you control the redirect.'],
      ['Can I create a QR code for free?', 'Yes — QR Code Generator is free, has no watermark and works offline.'],
      ['Are QR codes safe?', 'The code itself is just text. The risk is the destination it points to, so always preview URLs from unknown codes.']
    ]
  },
  {
    slug: 'blur-sensitive-information-images',
    title: 'How to Blur Sensitive Information in Screenshots and Photos',
    description: 'Learn how to blur part of an image — or crop it away — before you share a screenshot. Redact IDs, card numbers and plates safely in your browser.',
    cat: 'image',
    tools: ['blur-image', 'crop-image', 'watermark-image', 'compress-image'],
    date: '2026-12-31',
    mins: 6,
    body: `
  <p>A screenshot of a bank transfer, a delivery label or an ID card takes two seconds to share, and in that moment a home address, an account number or a licence plate can go public with it. You do not need a design app or an upload site to redact it. The short answer to how to blur part of an image is: crop away anything you can, blur what is left, stamp the result, and check it at 100% zoom before you post. Here is how that works on ToolkitSmith, and where the limits of blurring are.</p>
  <h2>What needs redacting in a screenshot or photo</h2>
  <ul>
  <li><strong>Identifiers:</strong> ID and passport numbers, dates of birth, customer or order numbers.</li>
  <li><strong>Money:</strong> card numbers (including the last four), IBAN and account lines, balances.</li>
  <li><strong>Places:</strong> home and work addresses, postcodes, house numbers, licence plates.</li>
  <li><strong>People:</strong> faces, children, names in a chat list or a “Sent by” line.</li>
  <li><strong>Secrets:</strong> session tokens in a browser address bar (<code>?token=…</code>), email addresses, phone numbers.</li>
  </ul>
  <p>Write this list before you open a tool. It is far easier to tick items off at the end than to notice, after posting, that the address also appeared in the footer.</p>
  <h2>Crop or blur: pick the stronger tool</h2>
  <p>Cropping deletes pixels. Blurring mixes them together. When the sensitive part is not needed to make your point, crop it out — the data cannot be recovered because it is no longer in the file. Blur is for the parts that have to stay in view.</p>
  <ul>
  <li><strong>Crop wins</strong> when the secret sits in a strip at an edge: a status bar, a header line, a footer, a totals row.</li>
  <li><strong>Blur wins</strong> when the secret is surrounded by content you need — a photo of a car you are reviewing, or a face in a group shot.</li>
  <li><strong>Neither is enough</strong> when the hidden value follows a predictable format. A light blur leaves outlines, and structured numbers can be guessed. More on that below.</li>
  </ul>
  <h2>Step by step: blur part of an image in your browser</h2>
  <ol>
  <li>Open <a href="/tools/crop-image/">Crop Image</a> and load the screenshot. The four boxes trim percentages from the top, bottom, left and right edges.</li>
  <li>Worked example: a 1170 × 2532 phone screenshot has a status bar and account header in the top 8% and an email footer in the bottom 5%. Enter 8 in Top and 5 in Bottom. The tool removes about 203 px at the top and 127 px at the bottom, leaving 1170 × 2202 px — both bands are gone from the pixels, not covered.</li>
  <li>Open <a href="/tools/blur-image/">Blur Image</a> and load the file you want to obscure. It has one control — a blur radius from 1 to 30 px, default 8 — and it applies that radius to the whole frame.</li>
  <li>Choose the radius (the next section covers how much), check the preview, and download the PNG.</li>
  <li>Open <a href="/tools/watermark-image/">Watermark Image</a> and add a short mark such as “REDACTED” or your own name with a copyright symbol. Position it bottom right or top left, pick 40–60 px and 60–80% opacity so it does not cover what you are trying to show.</li>
  <li>Finish with <a href="/tools/compress-image/">Compress Image</a>: export WebP or JPG at quality 75–85. A redacted PNG from a phone screenshot can be several megabytes, and the compressed copy is usually a fraction of the size. It runs on the already-blurred pixels, so nothing comes back.</li>
  </ol>
  <h2>How much blur is enough</h2>
  <p>Blur radius is measured in pixels, and it has to be larger than the strokes it is meant to destroy. For the 14–16 px interface text that fills most screenshots:</p>
  <ul>
  <li><strong>1–3 px:</strong> outlines and letter shapes survive. Treat it as decoration, not redaction.</li>
  <li><strong>6 px:</strong> the practical minimum — characters stop being identifiable.</li>
  <li><strong>8–10 px:</strong> comfortable for interface text; 8 is the default for a reason.</li>
  <li><strong>16–30 px:</strong> whole-frame previews and background effects where nothing should be recognisable.</li>
  </ul>
  <p>Text that follows a known pattern is the hard case. Blur six digits of a 16-digit card number and ten digits stay visible, including the first six that identify the bank. The Luhn checksum used by card numbers removes one more unknown, leaving about 100,000 candidates — a computer can test that in seconds. For card numbers, remove the line entirely.</p>
  <h3>One honest limitation: the blur covers the whole frame</h3>
  <p>Blur Image has no brush and no region selector. It blurs the full image at one radius, which makes it the right tool for a whole screenshot or photo that should be unreadable, and the wrong tool for hiding a single line in an otherwise readable image. When the secret is in the middle of a screenshot you still want to share, the safe route is to crop that line out — the top, bottom, left or right percentages usually reach it — or to take the screenshot again with the balance or notification hidden.</p>
  <h2>Check the export before you post</h2>
  <ul>
  <li>Open the downloaded file, not the preview, and zoom to 100%.</li>
  <li>Look along the edges of the blurred area for half-visible characters and shadows.</li>
  <li>Re-read your redaction list against the final image.</li>
  <li>Check the corners for a second copy of the same data: the same address in a header and a footer, a browser tab title, a “recently viewed” row.</li>
  </ul>
  <p>The exported file is re-encoded through the browser canvas, so EXIF data from a phone photo — including GPS coordinates — is dropped. Screenshots rarely carry it, but phone photos usually do.</p>
  <h2>Privacy: why the tool runs locally</h2>
  <p>Redaction is the one job where uploading the file to a server defeats the purpose. Every step above runs in the browser tab with the Canvas API: your image never leaves the device, and the page keeps working if you disconnect after it loads. If you also need to shrink the result without hurting its sharpness, the same advice as in <a href="/guides/compress-images-without-losing-quality/">How to Compress Images Without Losing Quality (2026 Guide)</a> applies; and if you are redacting a PDF rather than an image, <a href="/guides/add-watermark-to-pdf-free/">How to Add a Watermark to a PDF for Free</a> covers the document workflow.</p>
  <h2>Quick checklist</h2>
  <ul>
  <li>Crop out what you do not need before touching blur.</li>
  <li>Use a radius of 6 px or more for interface text.</li>
  <li>Treat card and ID numbers as remove-only.</li>
  <li>Add a watermark so the redacted copy is traceable.</li>
  <li>Compress last to keep the file small.</li>
  <li>Open the final file at 100% zoom and re-read your list.</li>
  </ul>`,
    faqs: [
      ['Can blurred text in a screenshot be reversed?', 'Not reliably at a radius of 8–10 px on normal text, but a light blur of 2–4 px can sometimes be reversed, and values that follow a known format — card numbers, dates, account numbers — can be brute-forced. Crop the line out when you can.'],
      ['Does Blur Image blur only the part I select?', 'No. Blur Image applies one radius across the entire frame, with no brush or rectangle. Crop to the region first, or crop the sensitive line out entirely if the rest of the image is still readable.'],
      ['Does blurring remove EXIF location data?', 'Yes. The output is saved through the browser canvas, which produces a fresh PNG with no camera, date or GPS metadata from the original file.'],
      ['Is it safe to blur a credit card number instead of removing it?', 'Removing it is safer. A partially blurred number leaves the bank prefix and the last digits visible, and the Luhn checksum leaves about 100,000 candidates. Crop the row out instead.'],
      ['Are my images uploaded when I use these tools?', 'No. Cropping, blurring, watermarking and compressing all run locally in the browser tab, so the original never leaves your device.']
    ]
  },
  {
    slug: 'circle-crop-image-guide',
    title: 'Crop a Photo Into a Perfect Circle (and Keep It Sharp)',
    description: 'Turn any photo into a sharp circular avatar: square the source, centre the crop, export a transparent PNG at the right size and compress it for upload.',
    cat: 'image',
    tools: ['circle-crop-image', 'crop-image', 'resize-image', 'compress-image'],
    date: '2026-12-31',
    mins: 5,
    body: `
  <p>A square photo with a circular crop looks like a decision, not an accident: it frames a face, hides an awkward background and fits every avatar slot on the web. The catch is that a circle crop is only as good as the square it is cut from. This guide walks through a circle crop image that stays sharp at every size — from choosing the right source photo to the final compressed file you upload.</p>
  <h2>Why circles win for avatars and thumbnails</h2>
  <ul>
  <li>Profile pictures are shown small — often 32 to 64&nbsp;px in comments — and a circle keeps the face centred where the eye expects it.</li>
  <li>The shape is consistent across platforms, so one file works for a team chat, a code host, a CMS author box and a testimonial row.</li>
  <li>For product thumbnails, a circular cut-out reads as a badge or sticker and separates the item from whatever background it lands on.</li>
  </ul>
  <h2>Start from a square: what Circle Crop Image actually does</h2>
  <p><a href="/tools/circle-crop-image/">Circle Crop Image</a> takes the largest centred square it can from your photo — the side length is the shorter of the width and the height — then clips a perfect circle inside that square. Everything outside the circle becomes transparent, and the result is saved as PNG. A 3000&nbsp;×&nbsp;2000 photo produces a 2000&nbsp;×&nbsp;2000 PNG, so 500&nbsp;px are discarded from the left and 500&nbsp;px from the right.</p>
  <p>That is deliberate: it guarantees a true circle with no stretching. It also means the tool always takes the <em>middle</em> of the image, so if your subject is off-centre you crop before you circle-crop, not after.</p>
  <h2>Step by step: from photo to avatar</h2>
  <ol>
  <li><strong>Choose a source with enough pixels.</strong> The circle’s diameter equals the shorter side of the frame, so a 1200&nbsp;×&nbsp;800 photo can only give an 800&nbsp;px circle. That is plenty for any avatar; a 200&nbsp;px passport thumbnail is not.</li>
  <li><strong>Decide where the circle should sit.</strong> If the face is not in the middle, open <a href="/tools/crop-image/">Crop Image</a> and trim from each side as a percentage. Load a 3000&nbsp;×&nbsp;2000 photo and enter Top 0, Bottom 30, Left 20, Right 20: the new size is 1800&nbsp;×&nbsp;1400 (width keeps 60%, height keeps 70%).</li>
  <li><strong>Cut the circle.</strong> Open <a href="/tools/circle-crop-image/">Circle Crop Image</a> and select the cropped file. The circle appears immediately and downloads as <code>name-circle.png</code> with a transparent background. In the example above it is 1400&nbsp;×&nbsp;1400, because the shorter side of 1800&nbsp;×&nbsp;1400 is 1400.</li>
  <li><strong>Scale it to your target.</strong> Open <a href="/tools/resize-image/">Resize Image</a>, enter 512&nbsp;px wide with <strong>Keep aspect ratio</strong> ticked, and download. The height follows automatically because the input is square.</li>
  <li><strong>Compress before upload.</strong> Open <a href="/tools/compress-image/">Compress Image</a>, choose WebP for the smallest file with transparency intact, or PNG for a lossless copy, then compare the before/after preview.</li>
  </ol>
  <p>Every step runs in the browser tab. The photo is drawn to a canvas on your device and is never uploaded, which matters when the source is a private portrait or an unreleased product shot.</p>
  <h2>Transparent PNG or a solid background?</h2>
  <p>Circle Crop Image always exports transparency, and that is usually what you want: the avatar adopts the page background, so it sits cleanly on a light theme and a dark one alike. Two cases call for a solid fill instead:</p>
  <ul>
  <li><strong>Platforms that reject PNG or alpha.</strong> Compress Image with the output format set to JPG paints the transparent corners white, giving a normal white square around the circle.</li>
  <li><strong>Print and email signatures.</strong> Where the backdrop is unknown, a white square is safer than transparency that may render black in an old viewer.</li>
  </ul>
  <h2>Recommended export sizes</h2>
  <p>Upload larger than the slot and let the platform shrink it — upscaling a tiny avatar is what makes it fuzzy. Commonly recommended square sizes:</p>
  <ul>
  <li><strong>X and LinkedIn:</strong> 400&nbsp;×&nbsp;400&nbsp;px.</li>
  <li><strong>Facebook:</strong> 170&nbsp;×&nbsp;170&nbsp;px.</li>
  <li><strong>YouTube:</strong> 800&nbsp;×&nbsp;800&nbsp;px.</li>
  <li><strong>GitHub:</strong> 500&nbsp;×&nbsp;500&nbsp;px, kept under 1&nbsp;MB.</li>
  <li><strong>Discord:</strong> 128&nbsp;×&nbsp;128&nbsp;px.</li>
  <li><strong>Your own site or app:</strong> 512&nbsp;×&nbsp;512&nbsp;px as the master, with a 128&nbsp;px copy for comments.</li>
  </ul>
  <h2>Keeping the circle sharp</h2>
  <p>Sharpness comes down to one rule: shrink, never stretch. A 1400&nbsp;px circle resized down to 512&nbsp;px loses detail the eye never notices; a 180&nbsp;px circle forced up to 512&nbsp;px turns soft and blocky. The same logic applies inside the circle — crop first, resize second, compress last, so each step only throws pixels away once. For a deeper look, see <a href="/guides/resize-image-without-blurring/">How to Resize an Image Without Blurring It</a> and <a href="/guides/compress-images-without-losing-quality/">How to Compress Images Without Losing Quality</a>.</p>
  <h2>Common mistakes</h2>
  <ul>
  <li><strong>Feeding a wide banner.</strong> A 4000&nbsp;×&nbsp;1200 hero image becomes a 1200&nbsp;px circle taken from the dead centre, which often chops through heads. Crop to a near-square first.</li>
  <li><strong>Leaving no breathing room.</strong> Some platforms put a ring or badge over the avatar edge. Nudge the crop so the face sits with a small margin inside the circle.</li>
  <li><strong>Exporting to JPG by habit.</strong> Transparent corners turn white; if a transparent avatar is the goal, keep PNG or WebP.</li>
  <li><strong>Compressing the same file repeatedly.</strong> Each lossy pass costs quality. Keep the 1400&nbsp;px master and run exports from it.</li>
  </ul>
  <h2>Quick checklist</h2>
  <ul>
  <li>The source is at least as wide and tall as the final circle.</li>
  <li>The subject is centred with Crop Image before the circle cut.</li>
  <li>The circular PNG has transparent corners.</li>
  <li>Resized to the platform’s size — 512&nbsp;×&nbsp;512 for a master.</li>
  <li>Compressed to WebP or PNG and checked at 100% zoom.</li>
  </ul>
  <p>See the FAQ below for transparency, off-centre results and converting the circle to JPG.</p>`,
    faqs: [
      ['What size should a circular profile picture be?', 'A 512 × 512 px PNG is a safe master for any platform, with smaller copies such as 128 px for favicons and comment avatars. Upload larger than the display slot and let the site shrink it.'],
      ['Does Circle Crop Image keep the background transparent?', 'Yes. Pixels outside the circle are transparent and the file is saved as PNG, so the avatar takes on whatever background sits behind it.'],
      ['Why is my subject off-centre after a circle crop?', 'The tool always uses the centred square of the image. Pre-crop with Crop Image to move the subject into the middle, then run the circular crop.'],
      ['Can I turn a circular crop into a JPG?', 'Yes, but JPG has no transparency, so the corners become white. Compress Image set to JPG does this flattening for you.'],
      ['Does the circular crop reduce the image quality?', 'No. The circle is cut from the original pixels at full resolution of the shorter side; quality only drops if you later resize it to a smaller size or compress it.'],
      ['Is my photo uploaded to create the circle?', 'No. Circle Crop Image runs entirely in your browser, so the photo stays on your device.']
    ]
  },
  {
    slug: 'csv-to-json-and-back',
    title: 'How to Convert CSV to JSON (and JSON Back to CSV)',
    description: 'Convert CSV to JSON and JSON back to CSV in your browser: how types are detected, how quotes and commas are handled, and how to format or minify.',
    cat: 'dev',
    tools: ['csv-to-json', 'json-to-csv', 'json-formatter', 'json-minifier'],
    date: '2026-12-31',
    mins: 6,
    body: `
  <p>A spreadsheet export, a bank’s transaction report or a database dump arrives as CSV, and the API you are feeding it into wants JSON. The conversion itself takes seconds. What people trip over is what each cell turns into — a number or a string, a boolean or the word “true” — and what happens to a comma inside a city name. This guide covers CSV to JSON, JSON back to CSV, and the round trip in between, all inside your browser.</p>
  <h2>Why APIs expect JSON</h2>
  <p>CSV is a flat grid: one header row, then rows of text separated by commas. It has no way to say “this column holds numbers” or “this order has three line items”, so anything nested has to be flattened into extra columns by hand. JSON describes its own structure — every value carries a type, and an object can hold an array inside it — which is why every REST endpoint, webhook and import template speaks it.</p>
  <ul>
  <li><strong>Types survive.</strong> <code>14</code> is a number and <code>"14"</code> is a string; the receiving code can tell them apart.</li>
  <li><strong>Nesting fits.</strong> An order can hold a <code>lineItems</code> array without inventing ten extra columns.</li>
  <li><strong>Every parser reads it the same way</strong> — Node, Python, PHP, Go and the browser all agree on the format.</li>
  <li><strong>Missing values have a spelling</strong>: <code>null</code> exists, whereas CSV has only an empty cell.</li>
  </ul>
  <p>Going the other way, reporting tools, Excel and Google Sheets all want flat rows, which is why JSON to CSV is mostly about flattening objects back into columns.</p>
  <h2>What changes when CSV becomes JSON</h2>
  <p>CSV has no types, so a converter has to guess. The rules below are the ones <a href="/tools/csv-to-json/">CSV to JSON</a> applies, and they are worth knowing before your endpoint rejects a field:</p>
  <ul>
  <li><strong>Numbers.</strong> A cell that is a plain integer or decimal — <code>14</code>, <code>0.5</code>, <code>-3</code> — becomes a JSON number. A leading zero is lost in the process: <code>02134</code> becomes <code>2134</code>.</li>
  <li><strong>Booleans.</strong> Lowercase <code>true</code> and <code>false</code> become real booleans. <code>TRUE</code>, <code>True</code> and <code>yes</code> stay strings.</li>
  <li><strong>Empty cells.</strong> A blank cell becomes an empty string <code>""</code>, not <code>null</code>. If the endpoint treats those differently, fix the field in the output.</li>
  <li><strong>Everything else is a string</strong>, including dates such as <code>2026-12-31</code> — which is exactly how JSON represents a date anyway.</li>
  </ul>
  <h2>The four CSV gotchas</h2>
  <ul>
  <li><strong>Quoted fields.</strong> A correct CSV writer wraps any field containing a comma, a quote or a line break in double quotes and doubles the quote inside: <code>"said ""hello"""</code> is the single value <code>said "hello"</code>. A naive converter that splits on commas shreds rows like this.</li>
  <li><strong>Commas inside cells.</strong> <code>Manchester, UK</code> only stays in one field because of those quotes. If your export leaves them off, the columns are already shifted — open the file in a spreadsheet and re-export with proper quoting before converting.</li>
  <li><strong>Type guessing.</strong> Customer numbers, ZIP codes and product SKUs that happen to be digits will be turned into numbers. Adding quotes around them in the CSV does not prevent this, because the quotes are stripped before the type check.</li>
  <li><strong>The byte order mark.</strong> Excel saves UTF-8 CSV with an invisible BOM at the very start. The converter trims leading whitespace, BOM included, so the first column name comes out clean.</li>
  </ul>
  <h2>Step by step: CSV to JSON</h2>
  <ol>
  <li>Open <a href="/tools/csv-to-json/">CSV to JSON</a>.</li>
  <li>Paste the CSV text, header row included. Leave <strong>First row contains column names</strong> ticked; untick it and the keys become <code>col1</code>, <code>col2</code> and so on.</li>
  <li>The JSON appears as you type, indented with two spaces. Copy it or download <code>data.json</code>.</li>
  <li>Paste the result into <a href="/tools/json-formatter/">JSON Formatter</a> to validate it and switch between 2-space, 4-space, tab and compact indentation before you send it.</li>
  </ol>
  <h2>Worked example: a small orders export</h2>
  <p>Take this six-column CSV with three rows:</p>
  <p><code>id,name,city,orders,refund,active<br>1,Ada Lovelace,London,14,0.5,true<br>2,Alan Turing,"Manchester, UK",7,,false<br>3,Grace Hopper,Norfolk,02134,1.25,true</code></p>
  <p>After conversion, the second record reads <code>"city": "Manchester, UK"</code> (the quoted comma stayed inside the field), <code>"orders": 7</code> (a number) and <code>"refund": ""</code> (the empty cell), while <code>"active": false</code> is a proper boolean. The third record shows the trap: <code>"orders": 2134</code>, because <code>02134</code> looks like a number. Keep that column out of number shape — a prefix such as <code>C-02134</code> works — or edit the value back to a string after converting.</p>
  <h2>Minify when the JSON goes into a request</h2>
  <p>Pretty JSON is for people and for diffs. When you paste a payload into an API client, an import template or a query string, the whitespace is dead weight. Those three records occupy 396 bytes with two-space indentation and 269 bytes once minified — 32% smaller. <a href="/tools/json-minifier/">JSON Minifier</a> strips the whitespace and shows the before-and-after byte count; minifying never changes the data, only the layout.</p>
  <h2>Converting JSON back to CSV</h2>
  <p>Going the other direction follows the same rules in reverse. For the worked example, a round trip gives back the same six columns and three rows, with the numbers unquoted and <code>Manchester, UK</code> quoted again.</p>
  <ol>
  <li>Open <a href="/tools/json-to-csv/">JSON to CSV</a>.</li>
  <li>Paste a JSON array of objects — a single object is wrapped in an array for you.</li>
  <li>Copy or download <code>data.csv</code>, then open it in a spreadsheet to check the columns landed where you expect.</li>
  </ol>
  <p>Four behaviours are worth remembering:</p>
  <ul>
  <li><strong>Columns are the union of every key</strong> across all rows, in order of first appearance. If the last row has a <code>note</code> field the others lack, the column still appears and the earlier rows get empty cells.</li>
  <li><strong>Nested values are written as JSON text</strong> in the cell, so <code>["a","b"]</code> becomes <code>"[""a"",""b""]"</code>. Flatten the arrays first if the spreadsheet needs one value per column.</li>
  <li><strong>Nulls become empty cells</strong> and booleans are written as <code>true</code> and <code>false</code>.</li>
  <li><strong>Anything with a comma, quote or line break is quoted</strong>, and inner quotes are doubled — the same convention Excel uses.</li>
  </ul>
  <p>If a round trip does not match your original file, the difference is almost always one of the type rules above: a leading zero, an uppercased boolean, or a code that looked numeric. For parser error messages, see <a href="/guides/json-formatting-guide/">JSON formatting, validation and minification</a>; if the JSON has to travel inside a URL or an HTTP header, <a href="/guides/base64-encoding-explained/">Base64 encoding explained</a> covers that route.</p>
  <h2>Privacy: some exports should not leave your machine</h2>
  <p>Customer lists, invoices and payroll exports are exactly the files you should not paste into a site that ships them to a server to convert. Both converters here run entirely in your browser tab: nothing is uploaded, and the page keeps working after you disconnect from the internet.</p>
  <h2>Quick checklist</h2>
  <ul>
  <li>Check the header row: no blank columns, no stray spaces before a column name.</li>
  <li>Scan for columns that are codes but look like numbers — leading zeros, long ID numbers.</li>
  <li>Confirm booleans are lowercase <code>true</code> or <code>false</code> before converting.</li>
  <li>Validate the output in the JSON Formatter before sending it.</li>
  <li>Minify only for requests; keep the pretty version in version control.</li>
  <li>Round-trip a sample of ten rows back to CSV to confirm nothing shifted.</li>
  </ul>`,
    faqs: [
      ['Does CSV to JSON convert numbers automatically?', 'Yes. Cells that look like plain integers or decimals become JSON numbers, lowercase true and false become booleans, and every other value stays a string with its original text.'],
      ['Why did my ZIP codes lose their leading zeros?', 'A value such as 02134 matches the number pattern, so it is converted to 2134. Adding quotes in the CSV does not stop it; use a prefix like C-02134, or edit the value back to a string after converting.'],
      ['Can I convert JSON with nested objects to CSV?', 'Yes, with a caveat. Nested arrays and objects are written as JSON text inside a single cell, so flatten them first if each value needs its own column.'],
      ['Can I turn off the header row option?', 'Yes. Untick First row contains column names and every row is treated as data, with keys named col1, col2 and so on.'],
      ['Is my CSV uploaded to a server?', 'No. Parsing, conversion, formatting and minifying all run in your browser tab, so the file never leaves your device.'],
      ['Is there a row limit?', 'No fixed limit. The practical ceiling is your device’s memory, which comfortably handles files of tens of thousands of rows.']
    ]
  },
  {
    slug: 'days-between-two-dates',
    title: 'How to Calculate the Days Between Two Dates (Including Business Days)',
    description: 'Count the days between two dates correctly: inclusive vs exclusive counts, 90-day notice periods, business days, leap years and adding days to a date.',
    cat: 'calc',
    tools: ['date-difference-calculator', 'date-add-calculator', 'age-calculator', 'time-duration-calculator'],
    date: '2026-12-31',
    mins: 6,
    body: `
  <p>Counting the days between two dates looks like simple subtraction until a contract, a visa application or a 90-day notice period lands on your desk. The answer changes depending on whether the start date, the end date or both are counted, and that single decision is where most deadline disputes begin. This guide explains inclusive and exclusive counting, how to count business days by hand, how to add or subtract days from a date, and the edge cases — leap years, time zones, month ends — that trip people up.</p>
  <h2>Inclusive vs exclusive: which count do you need?</h2>
  <p>Every date difference comes in two flavours, and they differ by exactly one day.</p>
  <ul>
  <li><strong>Exclusive</strong>: end date minus start date. The start day is not counted, so 1 March to 31 March is 30 days. This is the normal meaning of “how many days until…”.</li>
  <li><strong>Inclusive</strong>: the first and the last day both count, which is the exclusive figure plus one. The same 1 March to 31 March is 31 days.</li>
  </ul>
  <p>In everyday speech, “days between dates” means exclusive. Contracts are less consistent: a 90-day notice period usually begins the day after notice is served and ends on the 90th day, which is an exclusive count; rental agreements and event bookings often bill both the pick-up and return day, which is inclusive. Read the wording before you pick a number.</p>
  <h2>Step by step with Date Difference Calculator</h2>
  <ol>
  <li>Open <a href="/tools/date-difference-calculator/">Date Difference Calculator</a>.</li>
  <li>Enter the start date and the end date in the two date fields.</li>
  <li>Read the main result in days. Below it you also get weeks, approximate months and total hours.</li>
  <li>Add 1 if your wording includes both endpoints; subtract 1 only if you intentionally want to exclude both.</li>
  </ol>
  <p>The calculator subtracts calendar dates directly, so its answer is exclusive. Example: 1 January 2026 to 1 March 2026 gives <strong>59 days</strong> — 31 days in January plus 28 in February. 2026 is not a leap year, so February stops at the 28th.</p>
  <p>The approximate months figure divides by 30.44, the average month length. It is handy for a rough sense of scale, but never use it for a contract that says “three months” — count calendar months instead.</p>
  <h3>Worked example: a 90-day notice period</h3>
  <p>Your contract requires 90 days’ notice, served on 15 January 2026.</p>
  <ol>
  <li>Open <a href="/tools/date-add-calculator/">Date Add Calculator</a>, enter 15 January 2026 as the start date and 90 in the “Add / subtract days” field.</li>
  <li>The result is <strong>15 April 2026</strong>, a Wednesday.</li>
  <li>Check it backwards: put 15 January 2026 and 15 April 2026 into Date Difference Calculator and you get 90 days.</li>
  </ol>
  <p>The arithmetic behind the result: 16 days left in January, 28 in February, 31 in March and 15 in April — 16 + 28 + 31 + 15 = 90. If the notice period legally starts the day after service, start from 16 January and the final day moves to 16 April. That one-day shift is exactly why inclusive and exclusive must be agreed before the clock starts.</p>
  <h2>Business days: Monday to Friday without a calendar</h2>
  <p>The calculators above count calendar days, weekends included. For a business-day deadline, count full weeks first: every seven calendar days contain five business days.</p>
  <ol>
  <li>Find the number of calendar days between the dates (exclusive) with Date Difference Calculator.</li>
  <li>Divide by 7 in your head: each full week gives 5 business days.</li>
  <li>Count the leftover days one by one, keeping only Monday to Friday.</li>
  <li>Subtract any public holidays that fall inside the window.</li>
  </ol>
  <p>Example: Monday 9 March to Friday 3 April 2026 is 25 calendar days. That is 3 full weeks (15 business days) plus four days, Monday to Thursday, so 19 business days. For longer periods, 90 business days is 18 full weeks of five working days — about 123 to 125 calendar days depending on which weekday you start, before public holidays.</p>
  <h2>Adding and subtracting dates</h2>
  <p><a href="/tools/date-add-calculator/">Date Add Calculator</a> accepts days, months and years in the same form; use negative numbers to subtract. An invoice dated 28 February 2026 on 30-day terms becomes due on <strong>Monday, 30 March 2026</strong>. If the terms read “one month” instead, enter 1 in the months field.</p>
  <p><strong>Watch month-end rollover.</strong> Adding one month to 31 January lands on 3 March, because February has no 31st day and the calculator rolls the overflow into the next month. That is mathematically consistent but rarely what a contract means. If a due date falls on a weekend or public holiday, move it to the next working day and write the adjusted date down.</p>
  <h2>Leap years, time zones and other off-by-one traps</h2>
  <ul>
  <li><strong>Leap years:</strong> February has 29 days in 2024, 2028, 2032 and so on, so 1 February to 1 March is 29 days in a leap year and 28 otherwise. A full leap year is 366 days.</li>
  <li><strong>Daylight saving:</strong> on a clock-change weekend a day is 23 or 25 hours long. Date calculators ignore this because they count calendar days, which is what you want for deadlines.</li>
  <li><strong>Time zones:</strong> a date entered as 2 January means a local calendar date. If you are comparing a deadline in another country, convert both dates to the same zone before selecting them — two people can be on different days at the same moment.</li>
  <li><strong>Age cut-offs:</strong> “18 on polling day” is a completed-years test, not a division by 365.</li>
  </ul>
  <h2>Hours, shifts and ages: the time calculators</h2>
  <ol>
  <li>Open <a href="/tools/time-duration-calculator/">Time Duration Calculator</a>.</li>
  <li>Enter the start and end time. 09:00 to 17:30 returns 8 h 30 min.</li>
  <li>If the end time is earlier than the start, the count crosses midnight: 22:00 to 06:30 is also 8 h 30 min.</li>
  <li>Use the total minutes or decimal hours for timesheets and invoices, and subtract unpaid breaks yourself.</li>
  </ol>
  <p>For birthdays, warranty cut-offs and eligibility checks, <a href="/tools/age-calculator/">Age Calculator</a> returns an exact age in years, months and days plus total days, weeks and hours. Fill in the optional “Age at date” field to test how old someone will be on a future deadline.</p>
  <p>The calculators all run in your browser: the dates you type are never uploaded, and the page keeps working offline after the first load.</p>
  <h2>Quick checklist</h2>
  <ul>
  <li>Decide whether the wording counts the start day, the end day or both.</li>
  <li>Use the exclusive result for “how many days until”, and add 1 for inclusive counts.</li>
  <li>For business days, remove weekends and public holidays after counting calendar days.</li>
  <li>When adding days, check the resulting weekday and move weekend due dates to the next working day.</li>
  <li>Check leap years and 29th–31st month-end rollovers before trusting a date.</li>
  <li>Use the time calculator for hours and shifts, and the age calculator for birthdays and cut-offs.</li>
  </ul>
  <p>Related reading: <a href="/guides/loan-emi-and-interest-explained/">Loan EMI, Interest and Percentages Explained with Examples</a> shows how monthly dates drive a repayment schedule, and <a href="/guides/common-unit-conversions-guide/">Common Unit Conversions: kg to lbs, cm to inches and More</a> covers the other everyday conversions you may need for the same project.</p>`,
    faqs: [
      ['How do I calculate the days between two dates?', 'Subtract the start date from the end date. That gives the exclusive count — for example, 1 March to 31 March is 30 days. Add 1 if both the first and last day are included.'],
      ['Do you count the start date in a 90-day notice period?', 'It depends on the contract wording. Most notice periods start the day after notice is served and end on the 90th day, which is an exclusive count. Read the clause, then use Date Add Calculator and confirm the result with Date Difference Calculator.'],
      ['How many business days are in 90 calendar days?', 'Ninety calendar days cover 12 full weeks plus 6 days, so 60 business days from the weeks plus 4 or 5 from the remainder — 64 or 65 weekdays, depending on the starting day. Subtract any public holidays in the window.'],
      ['Does Date Difference Calculator include weekends?', 'Yes. It counts every calendar day between the dates, including Saturdays and Sundays. Remove weekends yourself or use the week-by-week method above for business days.'],
      ['How many days are in a leap year?', 'A leap year has 366 days because February gets a 29th day. Leap years fall every four years, including 2024, 2028 and 2032.'],
      ['How do I add 30 days to a date?', 'Open Date Add Calculator, enter the starting date and put 30 in the “Add / subtract days” field. The result shows the full date and its ISO form so you can paste it into a contract or invoice.']
    ]
  },
  {
    slug: 'hex-vs-rgb-color-conversion',
    title: 'HEX vs RGB: Convert Colours and Pick Them From Any Image',
    description: 'HEX, RGB, RGBA and HSL are the same colour in different notation. Convert hex to rgb by hand or in the browser, pick from images, and check WCAG contrast.',
    cat: 'dev',
    tools: ['color-converter', 'color-picker-image', 'contrast-checker', 'image-palette-generator'],
    date: '2026-12-31',
    mins: 6,
    body: `
  <p>A designer sends you a hex code, your CSS needs RGB, and the logo you are matching exists only as a screenshot. HEX and RGB are the same colour written two ways: one as hexadecimal pairs, one as three numbers from 0 to 255. This guide shows how to convert hex to rgb by hand, how to do it in the browser, how to pull exact colours out of an image, and how to check that the text on top of that colour is actually readable.</p>
  <h2>The three notations in one minute</h2>
  <ul>
  <li><strong>HEX</strong> — <code>#1F6FEB</code>. Six hexadecimal digits in three pairs: red, green, blue. Each pair runs from <code>00</code> to <code>FF</code>, which is 0 to 255 in decimal, so there are 16,777,216 possible colours. A three-digit form like <code>#FFF</code> is shorthand for <code>#FFFFFF</code>.</li>
  <li><strong>RGB</strong> — <code>rgb(31, 111, 235)</code>. The same three values written in decimal. CSS accepts them as numbers or percentages.</li>
  <li><strong>HSL</strong> — <code>hsl(216, 84%, 52%)</code>. Hue in degrees (0–360), saturation and lightness as percentages. It is the friendliest model for making a colour lighter, darker or more muted without changing its hue.</li>
  <li><strong>RGBA</strong> — the RGB triple plus an alpha channel from 0 to 1, written <code>rgba(31, 111, 235, 0.5)</code>.</li>
  </ul>
  <h2>Convert HEX to RGB by hand</h2>
  <p>Split the hex code into three pairs and read each pair as base 16: the first digit is worth 16, the second is worth 1. For <code>#1F6FEB</code>:</p>
  <ul>
  <li><code>1F</code> = 1 × 16 + 15 = <strong>31</strong></li>
  <li><code>6F</code> = 6 × 16 + 15 = <strong>111</strong></li>
  <li><code>EB</code> = 14 × 16 + 11 = <strong>235</strong></li>
  </ul>
  <p>So <code>#1F6FEB</code> is <code>rgb(31, 111, 235)</code>. Going back, divide each number by 16: 31 gives 1 with a remainder of 15, and 15 is <code>F</code>; 111 gives 6 remainder 15 (<code>6F</code>); 235 gives 14 remainder 11 (<code>EB</code>). With a little practice this takes ten seconds, and it is useful for spotting a typo in a brand guide.</p>
  <p>HSL is less comfortable to do in your head. For the same colour: the largest channel is 235 and the smallest is 31, so lightness is (235 + 31) ÷ 2 ÷ 255 ≈ 52%. The hue falls between green and blue, at about 216°. Leave that conversion to a tool.</p>
  <h2>Step by step: convert with the Color Converter</h2>
  <ol>
  <li>Open <a href="/tools/color-converter/">Color Converter</a>.</li>
  <li>Type a hex code such as <code>#1F6FEB</code> in the text box, or paste an <code>rgb(31, 111, 235)</code> value — both are accepted, and a <code>#RGB</code> short form works too.</li>
  <li>Read the result cards: HEX, RGB, HSL and the three raw RGB values, each one click to copy.</li>
  <li>Prefer to pick visually? Open the <strong>Pick a color</strong> colour picker next to the text box; every change updates the values immediately.</li>
  </ol>
  <p>There is a live preview square, so you can see what you are converting rather than trusting the numbers.</p>
  <h2>Pick a colour from a screenshot or a logo</h2>
  <p>When all you have is a picture, the eye is a poor judge: a button that looks “brand blue” may be three different blues once shadows and anti-aliasing are involved. <a href="/tools/color-picker-image/">Image Color Picker</a> reads the exact value of any pixel.</p>
  <ol>
  <li>Open Image Color Picker and drop in a PNG or JPG screenshot.</li>
  <li>Click the part of the image you want. The panel shows the hex code and the matching <code>rgb()</code> value.</li>
  <li>Repeat on two or three spots of a gradient to see how much the colour drifts.</li>
  </ol>
  <p>Three practical notes. Click a flat area rather than an edge — anti-aliased edges blend the shape with the background and give you a value that exists nowhere in the design. JPEG compression shifts colour by a point or two, so a PNG screenshot is always the better source. And a fully transparent pixel reads as <code>#000000</code>, so ignore the empty corners of a logo file.</p>
  <h2>Pull a palette out of a photo</h2>
  <p>For a whole colour scheme, <a href="/tools/image-palette-generator/">Image Palette Extractor</a> samples the image and returns up to six dominant colours, each swatch showing its hex code and its contrast against white and against black. Fully transparent pixels are ignored, so cut-out logos work fine. The same colours are offered as a ready-to-paste CSS block with one variable per colour; the first two of its six lines look like this:</p>
  <p><code>:root {<br>&nbsp;&nbsp;--color-1: #1f6feb;<br>&nbsp;&nbsp;--color-2: #0a0e1c;<br>&nbsp;&nbsp;/* …four more */<br>}</code></p>
  <p>That block is the start of a small design system: take the two strongest colours as your brand and text colours, then test them as text and background combinations.</p>
  <h2>Check contrast before you ship</h2>
  <p>A colour that looks fine to you can still fail WCAG 2 contrast rules, which exist so that body text stays readable for people with low vision and on bright screens. <a href="/tools/contrast-checker/">Contrast Checker</a> takes a text colour and a background colour and reports the ratio, calculated from relative luminance rather than from brightness as the eye perceives it.</p>
  <ul>
  <li><strong>AA, normal text</strong> — at least <strong>4.5 : 1</strong>.</li>
  <li><strong>AA, large text</strong> — at least <strong>3 : 1</strong> (roughly 24 px regular or 19 px bold).</li>
  <li><strong>AAA, normal text</strong> — at least <strong>7 : 1</strong>.</li>
  <li><strong>AAA, large text</strong> — at least <strong>4.5 : 1</strong>.</li>
  </ul>
  <p>Worked example: white text on <code>#1F6FEB</code> comes out at <strong>4.63 : 1</strong>, so it passes AA for body text but fails AAA. White text on the purplish <code>#7C5CFF</code> is <strong>4.35 : 1</strong> — good enough for a heading, too low for paragraphs; pair that purple with near-black text instead, or darken it a step. Grey is the classic near miss: <code>#777777</code> on white is 4.48 : 1 and just misses the 4.5 bar, while <code>#767676</code> reaches 4.54 : 1 — one single step in the hex code.</p>
  <h2>Alpha, RGBA and eight-digit hex</h2>
  <p>CSS also lets you add transparency. <code>rgba(31, 111, 235, 0.5)</code> is the example blue at 50% opacity, and the modern hex equivalent is <code>#1F6FEB80</code> — the last two digits are the alpha in the same base-16 scale (rounded to 128 out of 255). The Color Converter parses hex and <code>rgb()</code> or <code>rgba()</code> values and returns HEX, RGB and HSL without an alpha channel, so drop the last two digits before pasting an eight-digit code, and add transparency back in your stylesheet. If you are choosing a format for the screenshot itself, <a href="/guides/convert-images-to-webp/">converting images to WebP</a> keeps a PNG’s transparency at a smaller size — useful when the image is a logo you want to sample again later. And if the palette is going into link previews, <a href="/guides/open-graph-cards-that-get-clicks/">Open Graph cards that get clicked</a> covers sizing those images.</p>
  <h2>Quick checklist</h2>
  <ul>
  <li>Keep one notation per project and convert at the edges, not in the middle.</li>
  <li>Use the short form <code>#FFF</code> only when the pairs really are doubled.</li>
  <li>Sample flat areas of a PNG, never anti-aliased edges or JPEG artefacts.</li>
  <li>Convert small logos to WebP only after you have picked your colours from the original.</li>
  <li>Run every text/background pair through the Contrast Checker; aim for 4.5 : 1 minimum.</li>
  <li>Store the final palette as CSS variables so a change happens in one place.</li>
  </ul>`,
    faqs: [
      ['How do I convert hex to rgb by hand?', 'Split the hex code into three pairs and convert each one from base 16. For #1F6FEB that gives 1F = 31, 6F = 111 and EB = 235, so the colour is rgb(31, 111, 235).'],
      ['Does RGB support transparency?', 'Not on its own. RGBA adds a fourth value from 0 to 1, as in rgba(31, 111, 235, 0.5), and modern CSS also accepts an eight-digit hex code such as #1F6FEB80.'],
      ['What contrast ratio do I need for accessibility?', 'WCAG AA asks for 4.5:1 for normal text and 3:1 for large text; AAA raises those to 7:1 and 4.5:1. The Contrast Checker shows all four results for a pair of colours.'],
      ['Why does a colour picked from an image differ from the brand guide?', 'Anti-aliased edges, shadows and JPEG compression all shift the value of a pixel. Pick the centre of a flat area in a PNG screenshot and compare it with the official code.'],
      ['Is HSL better than RGB?', 'Neither is better. HSL is easier for adjusting lightness and saturation by hand, while RGB matches what screens and image tools actually store, so computers usually work in RGB.'],
      ['Are the colour tools free to use?', 'Yes. The converter, image picker, palette extractor and contrast checker are free and run inside your browser, so no image or colour value is uploaded.']
    ]
  },
  {
    slug: 'how-to-add-a-favicon',
    title: 'How to Create a Favicon That Looks Right in Every Tab',
    description: 'Build a complete favicon pack from one square image: the sizes browsers ask for (16, 32, 180, 192, 512), how to stay legible at 16 px, and the tags to paste.',
    cat: 'web',
    tools: ['favicon-generator', 'resize-image', 'crop-image', 'image-palette-generator'],
    date: '2026-12-31',
    mins: 6,
    body: `
  <p>A blank square or a broken-image glyph in the tab bar is the first thing visitors notice about a site, and it is usually a five-minute fix. The tricky part is not the file — it is that the same image has to survive being shrunk to 16 × 16 pixels in a tab, 180 × 180 on a phone home screen and 512 × 512 in an app install prompt. This guide takes one square source image through a favicon generator, shows how to keep the design legible at the smallest size, and gives you the exact tags to paste.</p>
  <h2>What a favicon actually needs</h2>
  <p>These sizes cover every browser and device in use today. Each one is referenced by its own tag, and each has a job:</p>
  <ul>
  <li><strong>16 × 16 px</strong> — the browser tab. The default and the smallest.</li>
  <li><strong>32 × 32 px</strong> — high-density tabs, the bookmarks bar and Windows taskbar shortcuts.</li>
  <li><strong>48 × 48 px</strong> — desktop shortcuts; the classic .ico size.</li>
  <li><strong>180 × 180 px</strong> — the Apple touch icon shown on an iPhone or iPad home screen.</li>
  <li><strong>192 × 192 px and 512 × 512 px</strong> — the web app manifest icons used when the site is installed on Android or a desktop.</li>
  </ul>
  <p>The <a href="/tools/favicon-generator/">Favicon Generator</a> creates all six PNGs from a single square image and packages them in one ZIP, named <code>favicon-16x16.png</code> through <code>favicon-512x512.png</code>.</p>
  <h2>Start from a square source image</h2>
  <p>The generator scales your image to a square, so a wide wordmark handed in at 2000 × 800 gets squashed rather than trimmed. Make it square first. Take that 2000 × 800 logo: 2000 − 800 = 1200 pixels have to go, which is 600 from each side, or 30% left and 30% right. Open <a href="/tools/crop-image/">Crop Image</a>, enter 30 in Left and 30 in Right, leave Top and Bottom at 0, and you have an 800 × 800 square. Then open <a href="/tools/resize-image/">Resize Image</a> with “Keep aspect ratio” ticked and set the width to 512 — you now have a clean 512 × 512 master to feed the generator.</p>
  <h2>Design for 16 pixels first</h2>
  <p>16 × 16 is only 256 pixels in total. No tagline survives that, and neither does a four-letter wordmark. Design the smallest version first and let the larger sizes inherit it:</p>
  <ul>
  <li><strong>One idea per icon.</strong> A single initial letter or a single shape. A letter that fills about 80% of the square reads at 16 px; two letters usually do not.</li>
  <li><strong>Two colours at most.</strong> A solid background tile plus one contrasting mark.</li>
  <li><strong>Give it a background.</strong> A favicon with a transparent background vanishes against dark-mode tab bars, which sit close to <code>#202124</code>. A filled tile with slightly rounded corners survives both light and dark themes.</li>
  <li><strong>Keep the mark in the central 80%.</strong> At 16 px that leaves roughly 13 px of drawing area, and it also keeps the icon safe if Android masks it into a circle.</li>
  <li><strong>Avoid hairlines and fine serifs.</strong> Strokes thinner than 2 px at the 16 px size disappear. Bold, round shapes downscale better.</li>
  </ul>
  <h3>Pick colours from the brand palette</h3>
  <p>Do not guess the hex values. Drop the logo or a brand screenshot into <a href="/tools/image-palette-generator/">Image Palette Extractor</a>: it samples the picture and returns its six dominant colours as hex codes and CSS variables, so the icon’s tile matches the site rather than clashing with it. A reliable pairing is the darkest brand colour as the background and white, or the lightest brand colour, as the mark. Keep the same two colours across all six sizes.</p>
  <h2>Step by step: run the favicon generator</h2>
  <ol>
  <li>Crop your logo to a square that contains only the symbol with Crop Image.</li>
  <li>Resize that square to 512 × 512 with Resize Image.</li>
  <li>If you want the colours checked or matched, run the logo through Image Palette Extractor and note the two hex codes for your CSS.</li>
  <li>Open Favicon Generator and drop the 512 px file in. It builds the six PNGs and downloads a ZIP named after your file, such as <code>logo-favicons.zip</code>.</li>
  <li>Unzip and upload the files to your site root — or into an <code>/icons/</code> folder — keeping the names so the tags below match.</li>
  <li>Paste the tags below into the <code>&lt;head&gt;</code> of every page.</li>
  </ol>
  <h2>The HTML tags to paste</h2>
  <p>Modern browsers pick the right icon from a set of <code>&lt;link&gt;</code> tags. Add these inside <code>&lt;head&gt;</code>, after the character-set tag:</p>
  <ul>
  <li><code>&lt;link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png"&gt;</code></li>
  <li><code>&lt;link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png"&gt;</code></li>
  <li><code>&lt;link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png"&gt;</code></li>
  <li><code>&lt;link rel="apple-touch-icon" sizes="180x180" href="/favicon-180x180.png"&gt;</code></li>
  <li><code>&lt;link rel="manifest" href="/manifest.webmanifest"&gt;</code></li>
  </ul>
  <p>The manifest is a plain JSON file that names the two largest icons for installed apps:</p>
  <ul>
  <li><code>{ "icons": [</code></li>
  <li><code>&nbsp;&nbsp;{ "src": "/favicon-192x192.png", "sizes": "192x192", "type": "image/png" },</code></li>
  <li><code>&nbsp;&nbsp;{ "src": "/favicon-512x512.png", "sizes": "512x512", "type": "image/png" }</code></li>
  <li><code>] }</code></li>
  </ul>
  <p>If your icon has a solid background that fills the whole square, add a second 512 px entry with <code>"purpose": "maskable"</code>; keep the mark inside the central 80% circle so Android’s circular mask does not clip it.</p>
  <h3>Why you still see the old icon</h3>
  <p>Browsers cache favicons separately from pages and hold on to them stubbornly. After uploading the new files, check in a private window or a different browser first. If the new icon shows there but not in your normal tab, force a hard refresh, or rename the files — <code>favicon-32x32-v2.png</code> — and update the tags; a changed file name is the one cache-buster every browser respects. Also remember that a browser requests <code>/favicon.ico</code> at the site root when a page has no icon tags at all, so an old .ico left there can reappear until you delete it.</p>
  <h2>Common mistakes</h2>
  <ul>
  <li><strong>Feeding a rectangle to the generator.</strong> It stretches to square; crop first.</li>
  <li><strong>Transparent background.</strong> Invisible on dark tab bars.</li>
  <li><strong>Only a 512 px icon.</strong> Browsers shrink it themselves, and text in the mark turns to grey mush at 16 px.</li>
  <li><strong>Text in the icon.</strong> Anything longer than a single letter is unreadable in a tab. The full name belongs in the <a href="/guides/seo-meta-tags-checklist/">page title and meta tags</a>.</li>
  <li><strong>Forgetting the social card.</strong> A favicon is not a link preview — that is the <a href="/guides/open-graph-cards-that-get-clicks/">Open Graph card</a>, built from a 1200 × 630 image.</li>
  </ul>
  <h2>Quick checklist</h2>
  <ul>
  <li>Square source, 512 × 512, cropped with Crop Image.</li>
  <li>One letter or one shape, two colours, filled background.</li>
  <li>All six PNGs generated and uploaded with matching paths.</li>
  <li>Icon, apple-touch-icon and manifest tags in <code>&lt;head&gt;</code>.</li>
  <li>Verified in a private window on desktop and on a phone home screen.</li>
  </ul>`,
    faqs: [
      ['What size should a favicon be?', 'The core set is 16×16 and 32×32 for browser tabs, 48×48 for desktop shortcuts, 180×180 for iOS home screens, and 192×192 plus 512×512 for the web app manifest. The Favicon Generator produces all six from one square image.'],
      ['Can I use a PNG as a favicon instead of an ICO?', 'Yes. Every current browser accepts a PNG through a link tag with type image/png and a sizes attribute. The .ico format is only needed for very old browsers, and the generator does not create one.'],
      ['Why is my favicon still the old one?', 'Browsers cache favicons separately from pages. Check in a private window, hard-refresh, or rename the files and update the paths — a changed file name is the most reliable way to force a refresh.'],
      ['Do I need the 512 px icon?', 'It is used by the web app manifest when the site is installed on Android or a desktop, and as the high-resolution source for link previews. Browsers do not load it for ordinary tabs.'],
      ['Is my logo uploaded to the generator?', 'No. The favicon pack is built in your browser with the Canvas API and zipped locally, so the source image never leaves your device.']
    ]
  },
  {
    slug: 'how-to-extract-text-from-a-pdf',
    title: 'How to Extract Text from a PDF (Without Copy-Paste Headaches)',
    description: 'Extract clean text from any PDF in your browser, then fix broken lines, stray spaces and page markers — and count the words before you reuse them.',
    cat: 'pdf',
    tools: ['pdf-to-text', 'find-and-replace', 'remove-extra-spaces', 'word-counter'],
    date: '2026-12-31',
    mins: 6,
    body: `
  <p>You drag the mouse across a paragraph in a PDF, paste it into a document, and the text arrives with a line break after every six words, double spaces where a single one belongs, and page labels glued into the middle of a sentence. Copying from a PDF is easy; getting usable text out of it is not. This guide shows how to extract text from a PDF cleanly — pull the text layer out in one pass, repair the spacing, then count the words before you reuse them.</p>
  <h2>The text layer: what actually comes out of a PDF</h2>
  <p>A PDF does not store paragraphs. It stores drawing instructions: put this character at this coordinate, then that one at the next. Documents exported from Word, Google Docs, LaTeX or a web page still carry a hidden text layer, and that layer is what your viewer copies. But the line breaks in it are a side effect of the layout, not real paragraph marks — which is why pasted text looks broken even when the page looks fine.</p>
  <p>A scanned PDF is different. It is a picture of a page wrapped in a PDF container, so the text layer is empty. You find out quickly: you get page markers with nothing in between.</p>
  <h2>How to extract text from a PDF in four steps</h2>
  <ol>
  <li>Open <a href="/tools/pdf-to-text/">PDF to Text</a> and select the file. Extraction starts as soon as the file loads — there is no separate convert button.</li>
  <li>Watch the status line, for example “Extracted text from 12 pages”. The result appears in the <strong>Extracted text</strong> box.</li>
  <li>Copy the part you need from the box, or download the whole thing as a <code>.txt</code> file.</li>
  <li>Note the page markers. Between pages the tool writes a line such as <code>----- Page 3 of 12 -----</code>, which tells you exactly where each page starts.</li>
  </ol>
  <p>The PDF is read with pdf.js inside your browser tab. Nothing is uploaded, so contracts, invoices and medical records stay on your own computer, and the page keeps working offline after the first load.</p>
  <h2>Cleaning the output: the fixes that cover most cases</h2>
  <ul>
  <li><strong>Page markers and repeated headers.</strong> Strip them before you do anything else, so later passes only see real content.</li>
  <li><strong>Hyphenated line breaks.</strong> “custom-” at the end of one line and “er” at the start of the next should become “customer”, not “custom- er”.</li>
  <li><strong>Line breaks inside paragraphs.</strong> A sentence split over four lines has to be joined back into one line.</li>
  <li><strong>Repeated spaces.</strong> Columns and justified text leave runs of spaces that break searching and copy-paste.</li>
  </ul>
  <h2>A worked example: cleaning a two-page newsletter</h2>
  <p>Suppose you have extracted a two-page newsletter. The raw box holds about 1,900 characters across 64 lines, and the original article had 38 real lines. Three passes in <a href="/tools/find-and-replace/">Find and Replace Text</a> clean it up — tick the <strong>Regular expression</strong> box for each one:</p>
  <ol>
  <li>Delete the page markers. Find <code>----- Page \d+ of \d+ -----\n*</code> and leave the replacement empty. The badge reports two replacements for a two-page file.</li>
  <li>Re-join hyphenated words. Find <code>([a-z])-\n([a-z])</code> and replace with <code>$1$2</code>. The <code>$1</code> and <code>$2</code> keep the letters on either side of the hyphen.</li>
  <li>Join wrapped lines. Find <code>([a-z,;])\n([A-Za-z])</code> and replace with <code>$1 $2</code>. The pattern only fires when a line ends in a lowercase letter or punctuation, so headings and short list items keep their line breaks.</li>
  </ol>
  <p>Finally, paste the text into <a href="/tools/remove-extra-spaces/">Remove Extra Spaces</a>. It collapses every run of tabs or spaces into one space and trims each line, without touching the line breaks you deliberately kept. The 64 fragments become 38 clean lines — roughly 40 manual joins you did not have to make with the Backspace key.</p>
  <p>One extra pass worth knowing: a non-breaking space is not a normal space and survives the cleanup above. Find <code>\\u00a0</code> with the regular expression box ticked and replace it with a single space before running Remove Extra Spaces.</p>
  <h2>Check the word count before you reuse the text</h2>
  <p>Paste the cleaned version into <a href="/tools/word-counter/">Word Counter</a>. It reports words, characters, sentences and paragraphs as you type, so you can confirm the extraction is complete rather than cut short halfway through a page. As a rough sanity check, a dense A4 page of body text is usually 450–600 words; a result of 60 words for a full page points to a scanned page or a failed page, not a short chapter.</p>
  <p>Counter tools disagree on small things — whether “state-of-the-art” is one word or five, whether “2026” counts as a word — so compare like with like. The <a href="/guides/word-count-and-readability-guide/">Word Count, Character Count and Readability guide</a> covers how counting rules differ and which number matters for a byline or a translation quote.</p>
  <h2>Scanned PDFs and pages that look empty</h2>
  <p>If the Extracted text box contains only page markers, the PDF has no text layer. PDF to Text does not do OCR, so there is nothing to pull out of an image. Realistic options:</p>
  <ul>
  <li>Go back to the scanning app that produced the file — most phone scanning apps include an OCR or “recognise text” step that re-exports the PDF with a text layer.</li>
  <li>If the publisher offers a text or HTML version of the same document, download that instead.</li>
  <li>For a page or two, retype or dictate the passages you need. That beats fighting a tool that cannot see the text.</li>
  </ul>
  <p>Mixed documents are common: a scanned cover or signature page alongside real text. Extract once, find the page markers with nothing between them, and deal with only those pages separately. If a few pages are irrelevant to the text you want, <a href="/guides/split-pdf-into-pages/">split the PDF into pages</a> first and extract only the part you need.</p>
  <h2>Things that surprise people</h2>
  <ul>
  <li><strong>Two-column layouts.</strong> Research papers and magazines come out interleaved, because the text layer is read across the whole page. Expect to cut the columns apart and reorder them by hand.</li>
  <li><strong>Ligatures.</strong> Words like “file” can arrive with a single “ﬁ” character, so searching for the letters f-i finds nothing. It looks identical on screen and behaves differently in a search box.</li>
  <li><strong>Running headers.</strong> A line such as “Company report — draft” repeated on every page is easiest to delete literally: find the exact line, leave the replacement empty, and turn off the regular expression box.</li>
  <li><strong>Bullets and numbers.</strong> List markers become detached from the text they belong to; one quick pass is usually enough to tidy them.</li>
  <li><strong>Password-protected files.</strong> Remove the password in your PDF reader first — an encrypted file cannot be parsed until it is unlocked.</li>
  </ul>
  <h2>Quick checklist</h2>
  <ul>
  <li>Extract with PDF to Text and check the page count in the status line.</li>
  <li>Delete page markers with a regular expression before any other cleanup.</li>
  <li>Re-join hyphenated and wrapped lines, then collapse extra spaces.</li>
  <li>Confirm the word count looks right for the number of pages.</li>
  <li>If the box is nearly empty, treat the file as a scan and look for an OCR route.</li>
  </ul>
  <p>See the FAQ below for scanned files, password-protected PDFs and how tables come through.</p>`,
    faqs: [
      ['Is PDF to Text free, and is there a file limit?', 'Yes, it is free with no account and no page limit. Processing runs on your own device, so the only practical ceiling is your browser’s memory for very large files.'],
      ['Why does every line of extracted text end in a line break?', 'A PDF records where each line was drawn, not where paragraphs begin. Joining the wrapped lines with Find and Replace Text restores real paragraphs in a few passes.'],
      ['Can it extract text from a scanned PDF?', 'No. A scanned PDF is an image with no text layer, and the tool does not perform OCR. Use the OCR step in your scanning app or a text version of the same document.'],
      ['Are my PDFs uploaded to a server?', 'No. The file is parsed inside your browser tab and never leaves your computer, and the page keeps working offline after the first load.'],
      ['Do tables come out in rows and columns?', 'No. Tables flatten into lines of text in reading order. For a table you plan to edit, copy the lines into a spreadsheet and tidy them there.'],
      ['What happens with a password-protected PDF?', 'It cannot be read until the password is removed. Open it in your PDF reader, save an unlocked copy, then extract the text from that copy.']
    ]
  },
  {
    slug: 'images-to-pdf-guide',
    title: 'How to Convert Images to PDF',
    description: 'Convert JPG, PNG and WebP photos into one tidy PDF in your browser: page size, order, rotation and file size, with a worked six-photo example.',
    cat: 'pdf',
    tools: ['images-to-pdf', 'compress-image', 'rotate-image', 'merge-pdf'],
    date: '2026-12-31',
    mins: 6,
    body: `
  <p>You have six phone photos of a signed form and the portal only accepts a single PDF. Converting JPG, PNG or WebP images into one PDF takes about a minute in your browser — no account, no upload — and this guide also explains why the result is sometimes 20&nbsp;MB when it should be 2&nbsp;MB.</p>
  <h2>When images-to-PDF is the right tool</h2>
  <ul>
  <li>Phone photos of ID pages, signed forms, receipts or handwritten notes that must become one submission file.</li>
  <li>Scans saved as JPG or PNG from a flatbed or a scanner app.</li>
  <li>A short proof sheet, portfolio or set of product shots for a client.</li>
  <li>Any application portal that rejects .jpg uploads but accepts .pdf.</li>
  </ul>
  <p>If your pages already exist as PDFs, don’t convert them to images at all — combine them directly with <a href="/tools/merge-pdf/">Merge PDF</a>, and read <a href="/guides/merge-pdf-files-free/">How to Merge PDF Files for Free</a> for the order and quality checks.</p>
  <h2>Pick the page size before you add photos</h2>
  <p>The <a href="/tools/images-to-pdf/">Images to PDF</a> tool offers three page-size modes and a margin in points (the default 20&nbsp;pt is roughly 7&nbsp;mm).</p>
  <ul>
  <li><strong>Fit to image</strong> — each page takes the pixel dimensions of its photo as points, plus the margin on each side (2 × margin). It is the default, and it is usually the wrong choice for printing: a 4032&nbsp;×&nbsp;3024&nbsp;px phone photo becomes a page 56&nbsp;×&nbsp;42&nbsp;inches, because 1&nbsp;px maps to 1&nbsp;pt (1/72&nbsp;inch).</li>
  <li><strong>A4</strong> (595&nbsp;×&nbsp;842&nbsp;pt) — the safe default for Europe, Asia and most government portals. Each image is scaled to fit inside the margins, centred, with its aspect ratio kept.</li>
  <li><strong>US Letter</strong> (612&nbsp;×&nbsp;792&nbsp;pt) — for US and Canadian employers, universities and agencies.</li>
  </ul>
  <p>A 4032&nbsp;×&nbsp;3024 photo on A4 with 20&nbsp;pt margins fits the 555&nbsp;pt content width and ends up 555&nbsp;×&nbsp;416&nbsp;pt, centred on the page. Nothing is cropped. Set the margin to 0 if the photo already has white borders and you want it as large as possible.</p>
  <h2>Step by step: convert images to PDF in your browser</h2>
  <ol>
  <li><strong>Fix sideways photos first.</strong> Open <a href="/tools/rotate-image/">Rotate Image</a>, drop a photo and pick 90° clockwise, 180° or 270°. The rotated copy is re-encoded, so the rotation is baked into the pixels rather than left as EXIF metadata that PDF viewers ignore. Download the rotated file and use that instead of the original.</li>
  <li><strong>Shrink the heavy ones.</strong> Open <a href="/tools/compress-image/">Compress Image</a>, drop a photo, choose <strong>JPG</strong> as the output format and move the quality slider to about 70–80%. The tool shows the before and after sizes; aim for 300–500&nbsp;KB per photo of text.</li>
  <li><strong>Combine them.</strong> Open <a href="/tools/images-to-pdf/">Images to PDF</a>, select all the photos in one go (or drop them together), choose <strong>A4</strong> and keep the 20&nbsp;pt margin.</li>
  <li><strong>Process and download.</strong> Press <strong>Process file</strong>; the result is a single <code>images.pdf</code> with one page per photo, in the order the files were listed on the drop zone.</li>
  <li><strong>Adding a cover letter or appendix?</strong> If part of the submission is already a PDF, convert the photos first, then pass both files through <a href="/tools/merge-pdf/">Merge PDF</a> to put the cover first.</li>
  </ol>
  <h2>Worked example: six phone photos into a 2.1 MB PDF</h2>
  <p>Six 12&nbsp;MP photos (4032&nbsp;×&nbsp;3024&nbsp;px) straight from a phone typically weigh 3–4&nbsp;MB each — call it 3.4&nbsp;MB, or <strong>20.4&nbsp;MB</strong> for the set. That is over the 10&nbsp;MB attachment limit of most portals, and it is the version people try to upload before giving up.</p>
  <ol>
  <li>One photo was sideways, so it went through Rotate Image (90° clockwise) first.</li>
  <li>All six went through Compress Image with JPG output at quality 75. Each came out at roughly 350&nbsp;KB — about 90% smaller than the original — and small print was still readable at 100% zoom.</li>
  <li>The six compressed files went into Images to PDF with A4 and a 20&nbsp;pt margin: six pages, one per photo, each image centred and scaled to fit.</li>
  <li>Result: a 6-page <code>images.pdf</code> of about <strong>2.1&nbsp;MB</strong> — 6&nbsp;×&nbsp;350&nbsp;KB for the embedded photos plus a few kilobytes of PDF structure.</li>
  </ol>
  <p>The arithmetic scales: eight photos at 250&nbsp;KB each give a PDF of roughly 2&nbsp;MB. A scanned A4 page saved as a PNG, by contrast, can weigh 1–2&nbsp;MB on its own.</p>
  <h2>Why the PDF gets so big</h2>
  <p>Images to PDF does not re-compress the JPEGs you give it — it embeds the file bytes exactly as they are, which is good for quality and speed, but it means the PDF is roughly the sum of its images. Two inputs then surprise people:</p>
  <ul>
  <li><strong>PNG scans and screenshots.</strong> A lossless PNG of a page of text can be several megabytes, and it stays that size inside the PDF. Converting it to JPG at 75–80% first typically cuts it by 80–90%.</li>
  <li><strong>WebP photos.</strong> WebP is re-encoded to PNG internally before embedding, because PDF has no native WebP support. A 200&nbsp;KB WebP can become a 2&nbsp;MB page. Convert it to JPG in Compress Image first and the ballooning disappears.</li>
  </ul>
  <p>If the finished document still needs to fit a strict portal limit, compress the photos again rather than the PDF. For guidance on choosing quality values, see <a href="/guides/compress-images-without-losing-quality/">How to Compress Images Without Losing Quality</a>.</p>
  <h2>Things that surprise people</h2>
  <ul>
  <li><strong>Page order is the selection order.</strong> The drop zone lists files in the order they were received, which is usually alphabetical on Windows and macOS. Rename photos 01-… 02-… before selecting if order matters, and check the first and last page after download.</li>
  <li><strong>No automatic rotation.</strong> Phone photos often store orientation as EXIF metadata. Because the JPEG is embedded untouched, a portrait shot can print sideways — fix it with Rotate Image first, as in step 1.</li>
  <li><strong>Mixed orientations are fine.</strong> A portrait photo and a landscape photo both fit A4 centred; the landscape one simply leaves more white space above and below.</li>
  <li><strong>The text is not selectable.</strong> A PDF built from photos is a stack of images with no text layer. To pick up text instead, start from the <a href="/guides/pdf-to-jpg-every-page-as-image/">PDF-to-image workflow</a> and the PDF to Text tool — this converter does no OCR.</li>
  </ul>
  <h2>Privacy: why local conversion beats upload sites</h2>
  <p>Identity documents, medical letters and signed contracts are exactly the files people convert most often — and the ones that should not be sent to a stranger’s server. Everything here runs in your browser tab: photos are read from your disk and assembled into a PDF locally. Nothing is uploaded, no account is needed, and the page keeps working offline once loaded.</p>
  <h2>Quick checklist</h2>
  <ul>
  <li>Rotate sideways photos before combining them.</li>
  <li>Compress each photo to 250–500&nbsp;KB as JPG.</li>
  <li>Use A4 or US Letter, not Fit to image, for anything that will be printed.</li>
  <li>Name files 01, 02, 03… so the page order is predictable.</li>
  <li>Open the PDF and check page 1, the last page and the total count.</li>
  <li>Keep the original photos; share only the PDF.</li>
  </ul>`,
    faqs: [
      ['Can I convert JPG, PNG and WebP images into one PDF?', 'Yes. Images to PDF accepts JPG, PNG and WebP in the same selection and places each file on its own page in the order you select them. WebP files are converted internally first because PDF has no native WebP support.'],
      ['Why is my image-to-PDF file so large?', 'JPEGs are embedded at their original quality, so the PDF size is roughly the sum of the photos. Compress each photo to 250–500 KB as JPG before combining, and convert any WebP files to JPG first.'],
      ['Does converting images to PDF reduce quality?', 'Not by itself — uncompressed JPEGs are embedded untouched. Quality only drops if you compress the images first, and at JPG quality 75–80 the loss is usually invisible for documents while cutting size by about 90%.'],
      ['Should I choose A4, US Letter or Fit to image?', 'Choose A4 or US Letter for anything that will be printed or submitted, so every page is a standard size. Fit to image makes each page as large as the photo in pixels, which is only sensible for screen-only PDFs.'],
      ['Is there a page or file size limit?', 'No fixed limit. The practical ceiling is your device’s memory — phones handle a few dozen photos comfortably, desktops far more.'],
      ['Are my photos uploaded anywhere?', 'No. The conversion runs entirely in your browser tab and nothing is sent to a server; the page works offline after the first load.']
    ]
  },
  {
    slug: 'markup-vs-margin',
    title: "Markup vs Margin: What's the Difference and How to Set Prices",
    description: 'Markup is profit as a share of cost; margin is profit as a share of price. The formulas, a conversion list, a worked pricing example and the discount trap.',
    cat: 'calc',
    tools: ['markup-calculator', 'margin-calculator', 'percentage-calculator', 'discount-calculator'],
    date: '2026-12-31',
    mins: 6,
    body: `
  <p>Two shopkeepers can sell the same product at the same price, earn the same profit, and still argue about their numbers — because one is talking about markup and the other about margin. Confusing the two is the most common pricing mistake in small business, and it often ends with a product selling well at a loss. This guide separates the two formulas, shows how to convert between them, and walks through pricing a product backwards from the margin you want.</p>
  <h2>Markup vs margin: the difference in one sentence</h2>
  <p><strong>Markup</strong> measures profit as a percentage of what the item cost you. <strong>Margin</strong> measures profit as a percentage of what the customer pays.</p>
  <p>Both use the same profit figure — price minus cost — but they divide it by a different number. That is the whole story, and it explains why the same sale can be described as a 150% markup or a 60% margin without either number being wrong.</p>
  <ul>
  <li><strong>Markup %</strong> = (Price − Cost) ÷ Cost × 100</li>
  <li><strong>Margin %</strong> = (Price − Cost) ÷ Price × 100</li>
  <li><strong>Price from cost and markup</strong> = Cost × (1 + Markup ÷ 100)</li>
  <li><strong>Price from cost and target margin</strong> = Cost ÷ (1 − Margin ÷ 100)</li>
  </ul>
  <p>Markup’s denominator is your cost — a number you know before you sell anything. Margin’s denominator is the price — the number your customer sees. Because price is always larger than cost in a profitable sale, margin is always the smaller percentage of the two.</p>
  <h2>Why a 50% markup is only a 33.3% margin</h2>
  <p>Take an item that costs 100 and sells for 150. The profit is 50.</p>
  <ul>
  <li>Markup: 50 ÷ 100 × 100 = <strong>50%</strong></li>
  <li>Margin: 50 ÷ 150 × 100 = <strong>33.3%</strong></li>
  </ul>
  <p>Nothing was lost or miscalculated; the base simply changed from 100 to 150. The gap widens as prices rise: a 100% markup is a 50% margin, and a 150% markup is a 60% margin. At small markups the difference is modest, which is why the mistake hides in routine pricing until the numbers get bigger.</p>
  <p>One formula in each direction converts between them:</p>
  <ul>
  <li><strong>Margin from markup:</strong> Margin = Markup ÷ (1 + Markup)</li>
  <li><strong>Markup from margin:</strong> Markup = Margin ÷ (1 − Margin)</li>
  </ul>
  <p>Remember to use fractions, not whole percentages (50% = 0.5). A quick reference list:</p>
  <ul>
  <li>20% markup → 16.7% margin</li>
  <li>25% markup → 20% margin</li>
  <li>33.3% markup → 25% margin</li>
  <li>50% markup → 33.3% margin</li>
  <li>100% markup → 50% margin</li>
  <li>150% markup → 60% margin</li>
  <li>200% markup → 66.7% margin</li>
  </ul>
  <p>Going the other way, a 40% margin needs a 66.7% markup, and a 25% margin needs a 33.3% markup. Notice that no margin can ever reach 100% while the item still costs something.</p>
  <h2>Pricing backwards from a target margin</h2>
  <p>Suppose a product costs you 40 and you want a 60% gross margin. The wrong instinct is to multiply: 40 × 1.60 = 64. That price only produces a 37.5% margin, because 24 ÷ 64 = 0.375.</p>
  <p>The correct calculation divides: 40 ÷ (1 − 0.60) = 40 ÷ 0.40 = <strong>100</strong>. At 100 the profit is 60, and 60 ÷ 100 is exactly 60%.</p>
  <p>Try a smaller item: cost 28 and a target margin of 40% gives 28 ÷ 0.60 = 46.67. Round to 46.50 and the margin slips to 39.8% — a small slip, but worth checking before you publish the price.</p>
  <h2>Step by step with the markup and margin calculators</h2>
  <ol>
  <li>To set a price from a planned markup, open <a href="/tools/markup-calculator/">Markup Calculator</a>, enter the cost price and your markup percentage, and read the profit and selling price.</li>
  <li>To see what an existing price really earns, open <a href="/tools/margin-calculator/">Margin Calculator</a>, enter the cost and the revenue, and it shows the gross profit margin plus the equivalent markup in one go.</li>
  <li>To double-check any step, use <a href="/tools/percentage-calculator/">Percentage Calculator</a> — for example, asking what percentage 60 is of 100.</li>
  <li>Before running a sale, open <a href="/tools/discount-calculator/">Discount Calculator</a>, enter the list price and the discount, and use the final price in the margin calculator to see what is left.</li>
  </ol>
  <p>Everything runs in your browser, so your cost prices and supplier figures stay on your device.</p>
  <h2>What a discount does to your margin</h2>
  <p>Discounts fall on the price, while your cost stays put — so every percentage point of discount comes straight out of profit.</p>
  <ul>
  <li>Cost 60, price 100: margin 40%. A 20% discount drops the price to 80, leaving a profit of 20 and a margin of 25%.</li>
  <li>Cost 75, price 100: margin 25%. The same 20% discount drops the price to 80, leaving 5 of profit and a margin of just 6.25%.</li>
  <li>A 25% discount on that 25% margin item wipes the profit out entirely: 75 left against a cost of 75.</li>
  </ul>
  <p>That is why a “20% off” promotion is not a 20% cut in profit — it is usually a 50% or larger cut in margin. If you plan to run discounts regularly, build the sale price into your list price first: to keep a 40% margin after a 20% discount, the list price must be 46.67 ÷ 0.80 = 58.33 for a 28 cost item, not 46.67.</p>
  <h2>Common pricing mistakes</h2>
  <ul>
  <li><strong>Multiplied instead of divided</strong> — cost × (1 + target margin) never gives the margin you asked for.</li>
  <li><strong>Mixing gross and net</strong> — gross margin covers price minus product cost; rent, salaries, ads and payment fees come out of that margin afterwards.</li>
  <li><strong>Counting sales tax as revenue</strong> — VAT or sales tax is collected on someone else’s behalf, so calculate margin from the price excluding it.</li>
  <li><strong>Forgetting delivery and fees</strong> — add shipping, packaging and payment processing to the cost before you divide.</li>
  <li><strong>Averaging across a catalogue</strong> — a bestseller at 15% margin drags a whole range down; check each product or category.</li>
  </ul>
  <h2>Quick checklist</h2>
  <ul>
  <li>Write down the true cost: purchase, shipping, packaging and payment fees.</li>
  <li>Decide the margin you need first, then divide by (1 − margin) to get the price.</li>
  <li>Convert to markup only if a supplier or marketplace quotes it that way.</li>
  <li>Re-run the margin after any discount before approving the promotion.</li>
  <li>Review prices whenever supplier costs change — a 10% cost rise eats a surprising share of margin.</li>
  </ul>
  <p>Related reading: <a href="/guides/percentage-increase-discount-guide/">How to Calculate Percentage Increase, Discounts and Tips</a> covers the percentage basics behind these formulas, and <a href="/guides/loan-emi-and-interest-explained/">Loan EMI, Interest and Percentages Explained with Examples</a> shows how borrowing costs eat into the profit your margin protects.</p>`,
    faqs: [
      ['What is the difference between markup and margin?', 'Markup is profit as a percentage of cost, while margin is profit as a percentage of selling price. A 50 profit on a 100 cost item is a 50% markup but only a 33.3% margin at a price of 150.'],
      ['How do you convert markup to margin?', 'Divide the markup by 1 plus the markup: a 50% markup is 0.50 ÷ 1.50 = 33.3% margin. To go the other way, divide the margin by 1 minus the margin.'],
      ['Is a 50% markup the same as a 50% margin?', 'No. A 50% margin requires a 100% markup, because half the selling price must be profit. A 50% markup leaves a 33.3% margin.'],
      ['How do I price a product for a 40% margin?', 'Divide the cost by 1 minus the margin: cost ÷ 0.60. A 30 cost item needs a price of 50 to earn a 40% margin.'],
      ['Does margin include taxes and overheads?', 'Gross margin only subtracts the cost of the product from the selling price, and should be worked out on the price excluding sales tax or VAT. Rent, salaries and marketing are then covered from that gross margin to give net profit.'],
      ['What does a 20% discount do to a 25% margin?', 'It cuts it to 6.25%. A product costing 75 and selling for 100 drops to 80 after the discount, leaving 5 of profit — a 20% discount removes 20 of the 25 margin points.']
    ]
  },
  {
    slug: 'pdf-to-jpg-every-page-as-image',
    title: 'PDF to JPG: How to Save Every Page as an Image',
    description: 'Save every page of a PDF as an image in your browser: pick the right resolution, fix blank or huge pages, and compress the exports before sharing.',
    cat: 'pdf',
    tools: ['pdf-to-jpg', 'pdf-info', 'compress-image', 'pdf-to-text'],
    date: '2026-12-31',
    mins: 6,
    body: `
  <p>Sometimes the file you are uploading has to be a picture, not a document: a slide page for a chat group, a preview for a website, a single diagram for a report. This guide shows how to turn every page of a PDF into an image in your browser, how large the exports actually are, and what to do when a page renders blank or comes out enormous.</p>
  <h2>When you need images instead of a PDF</h2>
  <ul>
  <li>Posting a page of a PDF on a website, in a social post or in a messaging app where PDFs are awkward to open.</li>
  <li>Adding page images to slides, a portfolio or a learning platform that only accepts JPG or PNG.</li>
  <li>Making a thumbnail or preview of the first page of a report.</li>
  <li>Sending one page to someone whose phone will not preview PDFs.</li>
  </ul>
  <p>If you need the words rather than the look of the page, skip the conversion and extract the text instead — the PDF to Text section below explains when that is the better route. If you already have page photos and need the opposite direction, <a href="/guides/images-to-pdf-guide/">How to Convert Images to PDF</a> covers it.</p>
  <h2>How PDF to JPG exports every page</h2>
  <p><a href="/tools/pdf-to-jpg/">PDF to JPG</a> renders each page in the browser and saves the result as an image file, so what you see is exactly what a PDF reader would draw.</p>
  <ul>
  <li><strong>One page</strong> — a single file named <code>page-001.png</code> is offered for download directly.</li>
  <li><strong>Two or more pages</strong> — every page goes into a ZIP named after your file, for example <code>brochure-images.zip</code>, containing <code>page-001.png</code>, <code>page-002.png</code> and so on in page order.</li>
  <li><strong>Image quality (scale)</strong> — choose Standard (1×), High (1.5×) or Very high (2×).</li>
  <li><strong>Format</strong> — the exported images are PNG, not JPEG: a lossless format that keeps text crisp. If a portal insists on a .jpg file, run the PNGs through Compress Image with JPG output, which converts and shrinks them in a single pass.</li>
  </ul>
  <h2>Step by step: save every PDF page as an image</h2>
  <ol>
  <li><strong>Check the source first.</strong> Open <a href="/tools/pdf-info/">PDF Info</a> and drop the PDF. It reports the page count and the first page size in points (A4 is 595&nbsp;×&nbsp;842&nbsp;pt, US Letter 612&nbsp;×&nbsp;792&nbsp;pt), so you know how many images to expect in the ZIP.</li>
  <li><strong>Render the pages.</strong> Open <a href="/tools/pdf-to-jpg/">PDF to JPG</a>, drop the same PDF and choose a scale: 1.5× for screen use, 2× for slides or zooming, 1× for very large pages.</li>
  <li><strong>Process and download.</strong> Press <strong>Process file</strong>; the status line counts pages as they render. Download the ZIP, or the single PNG for a one-page document.</li>
  <li><strong>Unzip and check.</strong> Files are numbered in page order. Open page 1 and the last page to confirm nothing is missing or rotated.</li>
  <li><strong>Compress or convert if needed.</strong> Drop the exported images into <a href="/tools/compress-image/">Compress Image</a>, pick JPG as the output format and set quality to 80–85%. The before/after sizes show what you saved.</li>
  </ol>
  <h2>Resolution and file size: what each scale produces</h2>
  <p>A point is 1/72&nbsp;inch, so the three scales correspond to 72, 108 and 144 DPI.</p>
  <ul>
  <li><strong>Standard (1×)</strong> — 72 DPI. An A4 page becomes 595&nbsp;×&nbsp;842&nbsp;px, a Letter page 612&nbsp;×&nbsp;792&nbsp;px. Fine for previews and thumbnails.</li>
  <li><strong>High (1.5×)</strong> — 108 DPI. An A4 page becomes 893&nbsp;×&nbsp;1263&nbsp;px. The practical default: readable on a phone and sharp on a laptop screen.</li>
  <li><strong>Very high (2×)</strong> — 144 DPI. An A4 page becomes 1191&nbsp;×&nbsp;1684&nbsp;px. Best for slide images, zooming in and office printing at about A4.</li>
  </ul>
  <p>For comparison, a print shop asking for 300 DPI wants 2480&nbsp;×&nbsp;3508&nbsp;px for A4, which a browser export at 2× does not reach. For real print jobs, keep the PDF; export images only for proofs and screens.</p>
  <h2>Worked example: a 12-page brochure for a web page</h2>
  <p>A 12-page A4 product brochure, exported at Very high (2×), gives twelve 1191&nbsp;×&nbsp;1684&nbsp;px PNGs. Text-heavy pages typically come out at 150–400&nbsp;KB; pages with a full-bleed photo land at 1.5–2.5&nbsp;MB, so a mixed set averages around 1.5&nbsp;MB per page — an <strong>18&nbsp;MB ZIP</strong> (12&nbsp;×&nbsp;1.5&nbsp;MB). That is far too heavy for a web page.</p>
  <ol>
  <li>If the page displays the images at about 800&nbsp;px wide, re-export at High (1.5×) instead: 893&nbsp;px covers the slot and skips an extra resize step.</li>
  <li>Run the PNGs through Compress Image with JPG output at quality 80. A typical page falls to roughly 300–350&nbsp;KB, so twelve pages total about <strong>4&nbsp;MB</strong> (12&nbsp;×&nbsp;330&nbsp;KB ≈ 3.9&nbsp;MB).</li>
  <li>Keep the 2× PNGs in a folder as the archive; publish the JPGs.</li>
  </ol>
  <p>Choosing a quality value is covered in <a href="/guides/compress-images-without-losing-quality/">How to Compress Images Without Losing Quality</a>.</p>
  <h2>When a page comes out blank or enormous</h2>
  <ul>
  <li><strong>Blank page.</strong> First check whether it is genuinely blank in the source. PDF Info gives the page count, and <a href="/tools/pdf-to-text/">PDF to Text</a> prints a <code>----- Page 5 of 12 -----</code> separator for every page — if the section under a separator has no text, that page is either a scan or an empty page. Remove unwanted pages with <a href="/tools/delete-pdf-pages/">Delete PDF Pages</a> before exporting.</li>
  <li><strong>Encrypted PDF.</strong> A password-protected file cannot be rendered until it is unlocked; remove the password in your PDF reader, save a copy and drop that in.</li>
  <li><strong>Enormous page.</strong> PDF Info reports the first page size. A 24&nbsp;×&nbsp;36&nbsp;inch poster is 1728&nbsp;×&nbsp;2592&nbsp;pt, so at 2× every page is 3456&nbsp;×&nbsp;5184&nbsp;px — an 18-megapixel image. Use Standard (1×) for posters and large-format pages, or split the poster into A4 tiles before rendering.</li>
  <li><strong>Huge ZIP overall.</strong> Lower the scale first, then compress the exports as JPG. Rendering 60 pages at 2× also eats memory on a phone; do it in smaller batches.</li>
  </ul>
  <h2>When text extraction works better (PDF to Text)</h2>
  <p>If the goal is to quote, translate, search or paste a paragraph, an image is the hard way round — you would need OCR, which ToolkitSmith does not do. <a href="/tools/pdf-to-text/">PDF to Text</a> reads the text layer of each page and lays it out with page separators, ready to download as a <code>.txt</code> file. If it outputs nothing for a page, that page is a scan with no text layer. And if you only want part of a document as images, <a href="/guides/split-pdf-into-pages/">How to Split a PDF into Separate Pages</a> shows how to extract just those pages first so you are not rendering 80 pages to use two.</p>
  <h2>Privacy and a quick checklist</h2>
  <p>Contracts, ID scans and draft reports are the files people convert most often — and the ones that should not travel to a stranger’s server. The rendering happens in your browser tab, so the PDF never leaves your device, no account is needed, and the page keeps working offline after it loads.</p>
  <ul>
  <li>The number of PNGs matches the page count PDF Info reported.</li>
  <li>1.5× for screens, 2× for slides, 1× for oversized pages.</li>
  <li>Convert to JPG at 80–85% when a portal demands .jpg or the ZIP is too heavy.</li>
  <li>Remove blank or unwanted pages before exporting, not after.</li>
  <li>Keep the original PDF; images are derivatives.</li>
  </ul>`,
    faqs: [
      ['Does PDF to JPG export real JPG files?', 'It renders each page to a PNG image, which is lossless and keeps text sharper than JPEG. If a form requires .jpg, open the PNGs in Compress Image, choose JPG as the output format and download the converted copies.'],
      ['Can I convert every page of a long PDF at once?', 'Yes. All pages are rendered in order and delivered in one ZIP named after the source file, with files named page-001.png, page-002.png and so on. Very long documents use more memory, so smaller batches are safer on a phone.'],
      ['Why is one of the exported pages blank?', 'Either the source page is genuinely empty or it is a scan with no visible content. Check with PDF Info for the page count and PDF to Text to see whether the page contains a text layer, then delete unwanted pages before exporting.'],
      ['What resolution should I choose?', 'Standard (1×) is 72 DPI and suits previews; High (1.5×) is 108 DPI and the best default for screens; Very high (2×) is 144 DPI for slides and zooming. None of them reaches the 300 DPI that professional print usually asks for.'],
      ['Is my PDF uploaded to a server?', 'No. Pages are rendered in your browser tab and the file never leaves your device. The page also works offline once it has loaded.']
    ]
  },
  {
    slug: 'how-password-strength-is-measured',
    title: 'How Password Strength Is Measured: Entropy, Crack Time and Breach Checks',
    description: 'What a password meter is really estimating, how entropy and guess counts differ, and how to test whether your own passwords are already leaked.',
    cat: 'gen',
    tools: ['password-strength-checker', 'password-generator', 'random-number-generator'],
    date: '2026-12-31',
    mins: 6,
    body: `
<p>Every sign-up form now draws a coloured bar next to your password, and almost none of them explain what the bar measures. Some count character types, some estimate crack time, some just check length. Understanding the difference helps you pick a password that is actually hard to break — and stops you trusting a green bar that only means “has a number in it”.</p>
<h2>Why “one uppercase, one symbol” is the wrong model</h2>
<p>Composition rules were designed to make passwords harder to guess, but in practice they push people toward the same predictable patterns: <code>Password1!</code>, <code>Summer2026!</code>, <code>P@ssw0rd</code>. Crackers have dictionaries full of exactly those substitutions, so treating <code>@</code> as a stand-in for <code>a</code> adds almost nothing. NIST’s current guidance for memorised secrets drops mandatory composition rules in favour of length, allowing long passphrases, and screening new passwords against lists of known-breached ones.</p>
<h2>Entropy: the honest starting point</h2>
<p>Entropy measures how many guesses a password space would take, in bits. Each bit doubles the number of guesses. For a randomly generated password the maths is simple: <code>bits = length × log2(alphabet size)</code>. A random lowercase letter gives about 4.7 bits, the 10 digits give about 3.3 bits, and the 94 printable ASCII characters give about 6.5 bits per character. So:</p>
<ul>
<li>An 8-character string from the full printable set is roughly 52 bits.</li>
<li>A 16-character random string is roughly 104 bits.</li>
<li>A five-word passphrase from a 7,776-word list (the standard Diceware size) is about 5 × 12.9 ≈ 65 bits — strong, and far easier to type on a phone.</li>
</ul>
<p>The catch is that entropy assumes the characters were chosen at random. If you picked the words yourself, they came from your vocabulary, not from 7,776 equally likely options, so the real number is lower.</p>
<h2>Crack time: what the meter is actually guessing</h2>
<p>Strength checkers convert an estimated guess count into time at some assumed attack speed. Because that speed changes with hardware and with the hashing function a site uses — fast unsalted hashes fall quickly, slow memory-hard hashes such as bcrypt or Argon2 do not — treat the number as an order of magnitude, not a promise. Estimators such as zxcvbn, the algorithm behind many meters, look for patterns a real cracker would try first: names, dates, keyboard runs, repeated characters, dictionary words with digits appended. A password like <code>correcthorse2024</code> has decent raw entropy on paper, but the estimator correctly notices a year suffix and a common word pair.</p>
<h2>Breach checks are the part that matters most</h2>
<p>Most account takeovers do not involve cracking anything — the password was already in a leaked database. A strength meter cannot tell you that unless it checks a breach corpus. The safest way to do this is a range query: hash the password with SHA-1, send only the first five hexadecimal characters of the hash to the breach service, and compare the remaining characters locally against the returned list. The full password and even its full hash never leave the device.</p>
<ol>
<li>Open <a href="/tools/password-strength-checker/">Password Strength Checker</a> and type or paste the password you want to test.</li>
<li>Read the entropy estimate, the pattern warnings and the breach check together — a long password with no warnings is only safe if it has not leaked.</li>
<li>If anything it says sounds like your habit — a year at the end, a capitalised first name, a favourite team — change that habit, not just the character.</li>
<li>For new passwords, generate one with <a href="/tools/password-generator/">Password Generator</a> instead of inventing it; the tool uses the browser’s <code>crypto.getRandomValues</code> source.</li>
<li>Store it in a password manager so length costs you nothing at login time.</li>
</ol>
<h2>Randomness you can rely on</h2>
<p>A generator is only as good as its random source. The browser’s <code>crypto.getRandomValues</code> is the same cryptographically secure API used for tokens and keys; <code>Math.random</code> is not. <a href="/tools/random-number-generator/">Random Number Generator</a> uses the secure source too, which matters if you ever draw a numeric PIN or a one-time code for something real. A UUID v4 is fine as an identifier but has only 122 random bits and no secrecy guarantee, so do not treat one as a token.</p>
<h2>Beyond passwords</h2>
<p>No password survives a phishing page that copies it in real time, so pair long unique passwords with two-factor authentication or a passkey where the site offers one. Both run entirely in your browser here — you can test a password offline after the page loads, and nothing is sent anywhere.</p>`,
    faqs: [
      ['Is it safe to paste my real password into a strength checker?', 'Only into one that runs locally. ToolkitSmith’s checker estimates strength in your browser, so the password is never uploaded, logged or stored. If a site needs to send your password anywhere to score it, close the tab.'],
      ['Does a long password always beat a short complex one?', 'For random strings, yes — every extra character multiplies the search space, while one symbol adds only a small amount. A 16-character random password beats an 8-character one with every symbol class included.'],
      ['What is the difference between entropy and crack time?', 'Entropy is a property of the password space in bits; crack time is that number divided by an assumed guesses-per-second rate. The rate depends on the hash a site uses, so crack time is only a rough signal.'],
      ['Should I use a passphrase or random characters?', 'Both are fine when generated rather than invented. Random characters pack more entropy per character; a random passphrase is easier to type on a phone. Never build one yourself from words you chose.']
    ]
  },
  {
    slug: 'fair-random-picker-guide',
    title: 'Random Picker Fairness: How to Pick Winners and Build Balanced Teams',
    description: 'How to run a giveaway, pick a winner or split people into teams without bias — and the small mistakes that make a random draw anything but random.',
    cat: 'gen',
    tools: ['random-picker', 'random-team-generator', 'coin-flip', 'dice-roller', 'random-number-generator'],
    date: '2026-12-31',
    mins: 6,
    body: `
<p>“We’ll pick a winner at random” is easy to say and surprisingly easy to get wrong. Picking the name at the top of the list, re-running the draw because you did not like the result, or shaking a dice cup by hand all shift the odds. This guide covers how a fair draw actually works and how to run one in public so nobody has to take your word for it.</p>
<h2>What “random” has to mean</h2>
<p>A fair pick gives every eligible entry the same chance, and the process is decided before the result is known. That second half is what people forget: if you change the rules after the first name comes out — “let’s draw again, that person won last time” — the result is no longer random. Write the rule down first: which entries are eligible, how many winners, whether a winner can win twice, and when entries close.</p>
<h2>Why picking from a list is harder than it looks</h2>
<p>A naive shuffle has a subtle bug. The original Fisher–Yates shuffle swapped each item with any other item, including ones already placed, and that does not produce every ordering with equal probability. The corrected version walks backward from the end and swaps each item with a random position at or before its index. Good in-browser tools use that version with <code>crypto.getRandomValues</code> rather than <code>Math.random</code>, so the sequence is neither predictable nor skewed.</p>
<p>There is a second, quieter bias: modulo bias. If you map a random number onto a range by taking a remainder, ranges that do not divide evenly get slightly more probability. Serious generators use rejection sampling to throw away the leftovers. It is a tiny effect, but for a giveaway you would like the answer to be “there is no bias” rather than “small enough”.</p>
<h2>Run a transparent draw</h2>
<ol>
<li>Collect entries in one place and remove duplicates first — someone commenting twice should not double their odds.</li>
<li>Open <a href="/tools/random-picker/">Random Picker</a>, paste the list, and set the number of winners.</li>
<li>Set the picker to remove a winner from the pool if you are drawing several places, so nobody is picked twice.</li>
<li>Record the screen while you press the button, or run it live on a call.</li>
<li>Announce the result immediately and keep the entry list available for a short window afterwards.</li>
</ol>
<h2>Coins, dice and number ranges</h2>
<p>Each tool fits a different job. A <a href="/tools/coin-flip/">Coin Flip</a> is fair for exactly two outcomes. For three or more, use <a href="/tools/dice-roller/">Dice Roller</a> or a <a href="/tools/random-number-generator/">Random Number Generator</a> instead of improvising with two coins. With a physical die, a 20-sided die can cover a range of 20 directly; for a list of 50 names you would need two rolls and a defined rule for re-rolling invalid results, which is more complexity than a browser draw needs.</p>
<h2>Splitting people into balanced teams</h2>
<p>Pure randomness balances team sizes, not team skill. If the group has a mix of experience, a uniform shuffle can land three strong players together. There are two honest ways to handle this:</p>
<ul>
<li><strong>Seeded snake draft.</strong> Rank by a skill you are willing to name in public, then deal in snake order — 1, 2, 3, 3, 2, 1 — so each team gets a mix. Assign the starting order randomly with the <a href="/tools/random-picker/">Random Picker</a>.</li>
<li><strong>Bounded random.</strong> Generate teams at random, then swap only the minimum needed to break obvious clusters. List the swaps so the process stays auditable.</li>
</ul>
<p>For a plain random split — a classroom, a workshop, a five-a-side game — <a href="/tools/random-team-generator/">Random Team Generator</a> does the shuffle for you, sizes the teams evenly and handles the uneven remainder (four teams of three from thirteen names, for example). Decide in advance what happens to the extra person: sit out, join the smallest team, or shadow.</p>
<h2>Mistakes that make a draw unfair</h2>
<ul>
<li><strong>Sorting the list first.</strong> No harm on its own, but never run a draw on a list that changed after you saw it.</li>
<li><strong>Re-drawing “just because”.</strong> The only accepted re-draw is one announced beforehand, e.g. for a duplicate or an ineligible entry.</li>
<li><strong>Letting winners win again</strong> when you never said they could.</li>
<li><strong>Using <code>Math.random</code> in code you wrote yourself.</strong> For anything with a prize, use <code>crypto.getRandomValues</code> or a vetted tool.</li>
</ul>
<h2>Privacy</h2>
<p>Every draw runs in your browser tab — the entry list, the names and the team split never leave your device, which matters when you are shuffling a class list or a list of customer emails. You can disconnect from the internet after the page loads and the draw still works.</p>`,
    faqs: [
      ['Can I trust an online random picker?', 'If it runs locally and uses a cryptographically secure random source, yes. ToolkitSmith’s picker uses the browser’s crypto API, so the draw is unbiased and the entries are never uploaded.'],
      ['How do I split an odd number of people into teams?', 'Random Team Generator fills teams evenly and leaves at most one team with an extra person. Decide before the draw whether that extra person sits out or joins the smallest team.'],
      ['Is a coin flip really 50/50?', 'A fair coin has two equally likely outcomes, so it covers two choices exactly. Three options need a dice roll or a random number, not two coins.'],
      ['What is the fairest way to pick several winners from one list?', 'Draw without replacement — remove each winner before the next pick — and announce a cap on how many times one person can be picked, if any, before the draw.']
    ]
  },
  {
    slug: 'celsius-to-fahrenheit-formula',
    title: 'Celsius to Fahrenheit: The Formula, Mental Shortcuts and a Quick Reference',
    description: 'The exact °C to °F formula, two mental shortcuts that land within a couple of degrees, a quick reference table and the mistakes people make.',
    cat: 'convert',
    tools: ['celsius-to-fahrenheit', 'fahrenheit-to-celsius', 'temperature-converter'],
    date: '2026-12-31',
    mins: 5,
    body: `
<p>Temperature is the one everyday conversion that cannot be done with a single multiplication. The Celsius and Fahrenheit scales start at different zero points — water freezes at 0&nbsp;°C but at 32&nbsp;°F — so a value has to be scaled and then shifted. That is why doubling 20&nbsp;°C and calling it 40&nbsp;°F goes wrong: 40&nbsp;°F is only 4.4&nbsp;°C.</p>
<h2>The exact formula</h2>
<p><code>°F = °C × 9/5 + 32</code>, which is the same as <code>°F = °C × 1.8 + 32</code>. Going the other way: <code>°C = (°F − 32) × 5/9</code>.</p>
<p>Both come from the same two fixed points: water freezes at 0&nbsp;°C and 32&nbsp;°F, and boils at 100&nbsp;°C and 212&nbsp;°F. The gap is 100 Celsius degrees against 180 Fahrenheit degrees — a ratio of 5 to 9 — and the 32 accounts for the different zero points. There is no rounding hiding in either formula.</p>
<h2>Worked examples</h2>
<ul>
<li>20&nbsp;°C: 20 × 1.8 = 36, then 36 + 32 = <strong>68&nbsp;°F</strong>.</li>
<li>37&nbsp;°C: 37 × 1.8 = 66.6, so <strong>98.6&nbsp;°F</strong> — normal body temperature.</li>
<li>25&nbsp;°C: 25 × 1.8 = 45, so <strong>77&nbsp;°F</strong>.</li>
<li>−40&nbsp;°C: −40 × 1.8 = −72, and −72 + 32 = <strong>−40&nbsp;°F</strong>.</li>
<li>100&nbsp;°C: 100 × 1.8 = 180, so <strong>212&nbsp;°F</strong>.</li>
</ul>
<h2>Shortcut 1: double and add 30</h2>
<p><code>°F ≈ °C × 2 + 30</code> is the version to use when you only need a rough number. It is exact at 10&nbsp;°C (50&nbsp;°F), reads 70 for 20&nbsp;°C against the true 68, and 90 for 30&nbsp;°C against 86. At 0&nbsp;°C it gives 30 rather than 32. Between 0 and 30&nbsp;°C the error stays within about four degrees — fine for small talk, not for a recipe, a fever or a sensor log.</p>
<h2>Shortcut 2: exact by hand</h2>
<p>Because 1.8 is 2 minus 0.2, you can multiply accurately without a calculator: <strong>double the Celsius value, subtract a tenth of the doubled value, then add 32</strong>. For 25&nbsp;°C: 50, minus 5 = 45, plus 32 = 77&nbsp;°F. For 18&nbsp;°C: 36, minus 3.6 = 32.4, plus 32 = 64.4&nbsp;°F. This version matches the formula exactly for any value.</p>
<p>In reverse, a quick approximation is to subtract 30 and halve: 70&nbsp;°F → 20&nbsp;°C (the real answer is 21.1), 86&nbsp;°F → 28&nbsp;°C (real answer 30). The reverse shortcut drifts more because the offset has to be removed before dividing, so for anything that matters use <code>(°F − 32) × 5/9</code>.</p>
<h2>Quick reference points</h2>
<ul>
<li>−20&nbsp;°C = −4&nbsp;°F · −10&nbsp;°C = 14&nbsp;°F · 0&nbsp;°C = 32&nbsp;°F</li>
<li>5&nbsp;°C = 41&nbsp;°F · 10&nbsp;°C = 50&nbsp;°F · 15&nbsp;°C = 59&nbsp;°F</li>
<li>20&nbsp;°C = 68&nbsp;°F · 25&nbsp;°C = 77&nbsp;°F · 30&nbsp;°C = 86&nbsp;°F</li>
<li>35&nbsp;°C = 95&nbsp;°F · 37&nbsp;°C = 98.6&nbsp;°F · 40&nbsp;°C = 104&nbsp;°F</li>
<li>50&nbsp;°C = 122&nbsp;°F · 60&nbsp;°C = 140&nbsp;°F · 100&nbsp;°C = 212&nbsp;°F</li>
</ul>
<h2>Where the conversion bites</h2>
<p><strong>Oven temperatures.</strong> Printed recipes use the round numbers Fahrenheit ovens were marked with, so 180&nbsp;°C (356&nbsp;°F) is usually written as 350&nbsp;°F and 200&nbsp;°C (392&nbsp;°F) as 400&nbsp;°F. A 10–15&nbsp;°C gap matters when baking; a 10&nbsp;°F rounding is the normal tolerance.</p>
<p><strong>Fever.</strong> 38&nbsp;°C is 100.4&nbsp;°F. Because each Fahrenheit degree is only 5/9 of a Celsius degree, a change of 1&nbsp;°C is a change of 1.8&nbsp;°F — which is why a reading of 100&nbsp;°F is not “almost 38”.</p>
<p><strong>Kelvin.</strong> Kelvin uses the Celsius degree size but starts at absolute zero: <code>K = °C + 273.15</code>. A kelvin value is never negative, which is why scientific work prefers it.</p>
<h2>Checking your answer</h2>
<p>The two formulas should undo each other. Take 68&nbsp;°F back: (68 − 32) × 5/9 = 36 × 5/9 = 20&nbsp;°C. If a conversion does not return the original number, the order was probably wrong — the offset of 32 is applied after multiplying, never before. A second sanity check: Fahrenheit numbers for weather are larger than the Celsius number, so 30&nbsp;°C being 86&nbsp;°F is right while 30&nbsp;°F being 86&nbsp;°C is nonsense.</p>
<h2>Convert in the browser</h2>
<ol>
<li>Open <a href="/tools/celsius-to-fahrenheit/">Celsius to Fahrenheit</a> and type the value.</li>
<li>Going the other way, use <a href="/tools/fahrenheit-to-celsius/">Fahrenheit to Celsius</a>.</li>
<li>Need kelvin, or a chain of readings to check? <a href="/tools/temperature-converter/">Temperature Converter</a> covers Celsius, Fahrenheit and Kelvin in one place.</li>
</ol>
<p>All three run entirely in your tab with no upload, and they keep working offline once the page has loaded.</p>`,
    faqs: [
      ['At what temperature are Celsius and Fahrenheit the same?', 'At −40 degrees: −40 °C equals −40 °F. It is the single crossing point of the two scales, and a useful sanity check that a conversion formula is right.'],
      ['What is 100 °F in Celsius?', '(100 − 32) × 5/9 = 68 × 5/9 ≈ 37.8 °C. A reading of 100 °F is therefore just under normal body temperature in Celsius terms, since 37 °C is 98.6 °F.'],
      ['How do I convert Celsius to Kelvin?', 'Add 273.15: K = °C + 273.15. Kelvin uses the same degree size as Celsius, only shifted so that 0 K is absolute zero.'],
      ['How do I convert an oven temperature from Celsius to Fahrenheit?', 'Multiply by 1.8 and add 32. 180 °C is 356 °F, which recipes round to 350 °F; 200 °C is 392 °F, rounded to 400 °F; 220 °C is 428 °F, written as 425 °F.']
    ]
  },
  {
    slug: 'kg-to-lbs-conversion-guide',
    title: 'kg to lbs and Back: Converting Weight Without a Calculator',
    description: 'The exact kilogram and pound factors, a mental shortcut accurate to about 1%, a quick table, and the cases where rounding costs you.',
    cat: 'convert',
    tools: ['kg-to-lbs', 'lbs-to-kg', 'weight-converter'],
    date: '2026-12-31',
    mins: 5,
    body: `
<p>Kilograms and pounds are the most common weight conversion people need: a body-weight scale in the wrong unit, a gym plate marked lb, a suitcase limit written in kg, a recipe from an American site. The exact factors have been fixed since 1959, and the arithmetic is one multiplication — the interesting part is knowing how much you can shortcut and where you cannot.</p>
<h2>The exact factors</h2>
<ul>
<li>1 kilogram = <strong>2.20462262 pounds</strong></li>
<li>1 pound = <strong>0.45359237 kg</strong> exactly</li>
<li>1 pound = 16 ounces · 1 ounce = 28.3495 g</li>
<li>1 stone = 14 pounds = 6.35029 kg</li>
<li>1 US ton = 2,000 lb = 907.18 kg · 1 metric tonne = 1,000 kg = 2,204.62 lb</li>
</ul>
<p>Those two definitions are consistent: 0.45359237 × 2.20462262 = 1, so whichever direction you convert, you get the same answer back.</p>
<h2>Worked examples</h2>
<ul>
<li>70 kg × 2.20462262 = <strong>154.32 lb</strong></li>
<li>80 kg = <strong>176.37 lb</strong> · 100 kg = <strong>220.46 lb</strong></li>
<li>5 kg = <strong>11.02 lb</strong></li>
<li>150 lb × 0.45359237 = <strong>68.04 kg</strong></li>
<li>200 lb = <strong>90.72 kg</strong> · 45 lb = <strong>20.41 kg</strong></li>
</ul>
<h2>Shortcut 1: kg → lb</h2>
<p><strong>Double and add 10%</strong> gives 2.2 × the kilograms, which is only 0.2% below the exact factor. 70 kg → 140 + 14 = 154 lb (exact 154.32). 80 kg → 176 lb (exact 176.37). Any error is well under half a pound at typical body weights.</p>
<h2>Shortcut 2: lb → kg</h2>
<p><strong>Halve, then subtract 10%</strong> — the same as dividing by 2.2. 154 lb → 77 − 7.7 = 69.3 kg (exact 69.85). Because 2.2 is slightly low, this estimate errs low by about 0.8%: roughly 0.7 kg at 90 kg. For a 0.5 kg round-trip error to matter, as it does for a medical dose or a shipping invoice, use the calculator instead.</p>
<h2>Quick table</h2>
<ul>
<li>1 kg = 2.20 lb · 5 kg = 11.02 lb · 10 kg = 22.05 lb</li>
<li>25 kg = 55.12 lb · 50 kg = 110.23 lb · 60 kg = 132.28 lb</li>
<li>70 kg = 154.32 lb · 75 kg = 165.35 lb · 80 kg = 176.37 lb</li>
<li>90 kg = 198.42 lb · 100 kg = 220.46 lb</li>
<li>150 kg = 330.69 lb · 200 kg = 440.92 lb</li>
</ul>
<h2>Where the rounding bites</h2>
<p><strong>Airline baggage.</strong> A common limit is 23&nbsp;kg, which is 50.71&nbsp;lb — a scale that shows 50 lb is not the same as 23&nbsp;kg, it is 22.68&nbsp;kg. Re-weigh after packing with the right unit selected rather than trusting the mental shortcut.</p>
<p><strong>Gym plates.</strong> A 45&nbsp;lb plate is 20.41&nbsp;kg, not 20, while a 20&nbsp;kg bar is 44.09&nbsp;lb. A lift that “looks” the same is about 1% heavier on the pound-based set, which adds up across a barbell.</p>
<p><strong>Stone for body weight.</strong> In the UK, weight is often still given in stone: 11 st = 154 lb = 69.85&nbsp;kg, 12 st = 168 lb = 76.20&nbsp;kg, 13 st = 182 lb = 82.55&nbsp;kg. Convert stone to pounds first, then to kilograms.</p>
<p><strong>Troy ounces.</strong> Gold, silver and gemstones are weighed in troy ounces, which are 31.1035&nbsp;g — heavier than the 28.3495&nbsp;g avoirdupois ounce. Using the ordinary ounce for precious metal is a 10% error, and a common one.</p>
<h2>Converting for BMI</h2>
<p>When your measurements are in pounds and inches, the BMI formula is <code>BMI = 703 × lb ÷ in²</code>. The constant 703 exists to make pound-based inputs match the metric <code>kg ÷ m²</code>; converting to kilograms and metres directly avoids it. 154&nbsp;lb at 5&nbsp;ft 10&nbsp;in (70&nbsp;in): 703 × 154 ÷ 4900 = 22.1, which is the same as 69.85 ÷ 1.778² = 22.1.</p>
<h2>How precise should the answer be?</h2>
<p>For body weight, one decimal place in pounds is enough; for a recipe, whole grams or ounces; for customs paperwork, follow the form’s rounding rule rather than your own. Multiply on the raw value and round once at the end. Rounding 2.2046 to 2.2 first and then multiplying 80&nbsp;kg introduces exactly the 0.4&nbsp;lb error described above, which is avoidable by keeping the extra digits until the last step.</p>
<h2>Convert without typing the factor</h2>
<ol>
<li><a href="/tools/kg-to-lbs/">kg to lbs</a> multiplies by 2.20462262 and shows the result instantly.</li>
<li><a href="/tools/lbs-to-kg/">lbs to kg</a> handles the reverse direction.</li>
<li>For ounces, grams, stone or tonnes in one place, use <a href="/tools/weight-converter/">Weight Converter</a>.</li>
</ol>
<p>Everything runs in the browser, so it works offline and nothing is uploaded.</p>`,
    faqs: [
      ['How many pounds are in a kilogram?', '1 kilogram is 2.20462262 pounds. For a quick estimate, double the kilograms and add 10% — 70 kg → 154 lb, against an exact 154.32 lb.'],
      ['What is 70 kg in pounds?', '70 × 2.20462262 = 154.32 lb. In stone that is 11 st 0.3 lb, since one stone is 14 pounds.'],
      ['How do I convert pounds to kilograms quickly?', 'Halve the value and subtract 10%: 154 lb → 69.3 kg. The exact answer is 69.85 kg, so the shortcut runs about 0.8% low.'],
      ['Is an ounce the same as a troy ounce?', 'No. A normal (avoirdupois) ounce is 28.3495 g, a troy ounce is 31.1035 g. Precious metals and gemstones use troy ounces.']
    ]
  },
  {
    slug: 'kb-kib-mb-mib-data-units',
    title: 'KB vs KiB, MB vs MiB: Which Data-Storage Unit Is Which',
    description: 'Why a 1 TB disk shows up as 931 GB, what the i in KiB means, and how to tell decimal from binary storage units before comparing sizes.',
    cat: 'convert',
    tools: ['data-storage-converter'],
    date: '2026-12-31',
    mins: 5,
    body: `
<p>“1&nbsp;TB” on a hard drive box, “1,000,000,000,000 bytes” to the manufacturer, and “931&nbsp;GB” in Windows File Explorer. All three describe the same disk. The gap is not a scam or a bug — it is two different definitions of the same prefixes: decimal, based on powers of 10, and binary, based on powers of 2. Knowing which is which settles most storage arguments.</p>
<h2>Two naming systems</h2>
<ul>
<li><strong>Decimal (SI, powers of 10):</strong> 1 KB = 1,000 bytes, 1 MB = 10<sup>6</sup> bytes, 1 GB = 10<sup>9</sup>, 1 TB = 10<sup>12</sup>.</li>
<li><strong>Binary (IEC, powers of 2):</strong> 1 KiB = 1,024 bytes, 1 MiB = 2<sup>20</sup> = 1,048,576, 1 GiB = 2<sup>30</sup> = 1,073,741,824, 1 TiB = 2<sup>40</sup> = 1,099,511,627,776.</li>
</ul>
<p>The “i” in the middle is the tell: <strong>KiB</strong> is a kibibyte, <strong>MiB</strong> a mebibyte, <strong>GiB</strong> a gibibyte — names the IEC introduced in 1998 to stop “kilobyte” meaning two different things. In casual writing, and in most operating systems, “KB” is still used for the binary value, which is exactly why the confusion persists.</p>
<h2>How far apart are they?</h2>
<ul>
<li>1 KiB is 2.4% larger than 1 KB (1,024 vs 1,000 bytes).</li>
<li>1 MiB is 4.9% larger than 1 MB.</li>
<li>1 GiB is 7.4% larger than 1 GB.</li>
<li>1 TiB is 10.0% larger than 1 TB.</li>
</ul>
<p>The gap widens with each step because it is 1.024, 1.0486, 1.0737, 1.0995 — the extra 2.4% compounds. At terabyte scale it becomes big enough to notice on a receipt. Cloud storage plans are usually sold in decimal GB, so a 10&nbsp;GB allowance holds 10,000,000,000 bytes — reported by Windows as 9.31&nbsp;GB, which makes the plan look smaller than it is.</p>
<h2>Why a 1 TB drive shows 931 GB</h2>
<p>Disks are sold in decimal units: a 1&nbsp;TB drive holds 1,000,000,000,000 bytes. Windows divides by 1,073,741,824 for each “GB”, so the drive reads 10<sup>12</sup> ÷ 2<sup>30</sup> = <strong>931.32</strong> — displayed as 931&nbsp;GB. The same arithmetic applies to every drive size:</p>
<ul>
<li>128 GB drive → <strong>119.2 GiB</strong></li>
<li>256 GB drive → <strong>238.4 GiB</strong></li>
<li>500 GB drive → <strong>465.7 GiB</strong></li>
<li>1 TB drive → <strong>931.3 GiB</strong></li>
<li>4 TB drive → <strong>3.64 TiB</strong></li>
</ul>
<h2>Who uses which</h2>
<ul>
<li><strong>Drive and SSD makers:</strong> decimal. A 500&nbsp;GB SSD simply has 500,000,000,000 bytes.</li>
<li><strong>Windows:</strong> binary maths, but labels it “GB”. This is the mismatch you see in File Explorer.</li>
<li><strong>macOS:</strong> decimal since Snow Leopard (2009), so the same drive reads 500&nbsp;GB in Finder.</li>
<li><strong>Linux command-line tools:</strong> <code>ls -h</code> and <code>du -h</code> use powers of 1024; add <code>--si</code> for powers of 1000.</li>
<li><strong>RAM:</strong> always binary. An “8&nbsp;GB” module is 8 GiB = 8,589,934,592 bytes.</li>
<li><strong>Network speeds:</strong> decimal bits per second — a different unit again, covered next.</li>
</ul>
<h2>Bits vs bytes: the other factor of 8</h2>
<p>ISP plans quote megabits per second, while download managers show megabytes per second. One byte is 8 bits, so divide by 8: a 100&nbsp;Mbps connection tops out at <strong>12.5&nbsp;MB/s</strong>, a 500&nbsp;Mbps plan at 62.5&nbsp;MB/s, and 1&nbsp;Gbps at 125&nbsp;MB/s. Protocol overhead takes a little off those numbers, which is why a “100&nbsp;Mbps” line usually measures around 11–12&nbsp;MB/s in practice.</p>
<h2>Places the two systems meet</h2>
<p>Optical media and older storage are full of mixed units. A CD holds 700&nbsp;MB decimal; a DVD is 4.7&nbsp;GB decimal, which Explorer reports as 4.38&nbsp;GiB; a 25&nbsp;GB Blu-ray shows as 23.3&nbsp;GiB. The “1.44&nbsp;MB” floppy held 1,474,560 bytes — 1,440&nbsp;KiB, or 1.41&nbsp;MiB — because its label multiplied 1.44 by 1,000 by 1,024. When two numbers disagree by roughly the same fraction every time, the units are the explanation, not a faulty device.</p>
<h2>How to avoid the mistake</h2>
<ol>
<li>Before comparing two sizes, state the unit system: decimal (KB) or binary (KiB).</li>
<li>When in doubt, convert both numbers to bytes — the only unambiguous unit.</li>
<li><a href="/tools/data-storage-converter/">Data Storage Converter</a> converts between bytes, KB, MB, GB, TB and bits. It uses 1&nbsp;KB = 1,024 bytes, the same convention Windows uses, so “1 GB” in the tool matches what File Explorer shows.</li>
<li>For a quick check of a drive’s real capacity, multiply the labelled TB by 0.931 to get the GiB that Windows will report.</li>
</ol>
<p>Everything runs in the browser tab, so the converter works offline and nothing is sent anywhere.</p>`,
    faqs: [
      ['What is the difference between KB and KiB?', '1 KB is 1,000 bytes (decimal), while 1 KiB is 1,024 bytes (binary, 2^10). KiB is the stricter name; many systems still write KB when they mean KiB.'],
      ['Why does my 1 TB drive show 931 GB in Windows?', 'The manufacturer counts 1 TB as 1,000,000,000,000 bytes, while Windows divides by 1,073,741,824 (2^30) and labels the result GB. The drive is full size; the units differ.'],
      ['What is a MiB compared to an MB?', '1 MiB is 1,048,576 bytes and 1 MB is 1,000,000 bytes, so 1 MiB is about 4.9% larger than 1 MB.'],
      ['Is a 100 Mbps internet connection 100 MB per second?', 'No. Mega bits, not mega bytes: divide by 8. 100 Mbps is 12.5 MB/s at best, and real-world throughput is slightly lower because of protocol overhead.']
    ]
  },
  {
    slug: 'case-converters-explained',
    title: 'camelCase vs snake_case vs kebab-case: Which Naming Style Goes Where',
    description: 'What camelCase, PascalCase, snake_case, kebab-case and CONSTANT_CASE mean, where each style is the standard, and how case converters split words.',
    cat: 'text',
    tools: ['camel-case-converter', 'pascal-case-converter', 'snake-case-converter', 'kebab-case-converter', 'constant-case-converter'],
    date: '2026-12-31',
    mins: 5,
    body: `
<p>Sooner or later every developer and writer hits the same small decision: is it <code>userProfilePicture</code>, <code>UserProfilePicture</code>, <code>user_profile_picture</code> or <code>user-profile-picture</code>? There is no single right answer, but there are strong conventions — and knowing which style belongs where saves a lot of reformatting later.</p>
<h2>Five styles on one example</h2>
<ul>
<li><strong>camelCase</strong> — <code>userProfilePicture</code>. First word lowercase, every following word capitalised, no separators.</li>
<li><strong>PascalCase</strong> (also called UpperCamelCase) — <code>UserProfilePicture</code>. Every word capitalised, including the first.</li>
<li><strong>snake_case</strong> — <code>user_profile_picture</code>. Lowercase words joined with underscores.</li>
<li><strong>kebab-case</strong> — <code>user-profile-picture</code>. Lowercase words joined with hyphens.</li>
<li><strong>CONSTANT_CASE</strong> — <code>USER_PROFILE_PICTURE</code>. Uppercase words joined with underscores.</li>
</ul>
<h2>Where each one is the standard</h2>
<ul>
<li><strong>camelCase</strong> — JavaScript and TypeScript variables and functions, Java methods, most JSON keys, React props.</li>
<li><strong>PascalCase</strong> — class names in JavaScript and Python, types in C# and Java, React components.</li>
<li><strong>snake_case</strong> — Python and Ruby variables, SQL table and column names, Rust functions, and many JSON APIs.</li>
<li><strong>kebab-case</strong> — URLs, file names, CSS class names, npm package names and lowercase HTTP header names.</li>
<li><strong>CONSTANT_CASE</strong> — environment variables, shell variables and constants that never change.</li>
</ul>
<p>Consistency within one project matters more than which style wins a style debate. A codebase where half the JSON keys are <code>firstName</code> and half are <code>first_name</code> forces every consumer to remember which is which.</p>
<h2>How a converter decides where a word ends</h2>
<p>Two signals split a phrase into words. Any separator — space, hyphen, underscore, slash, punctuation — always starts a new word. Inside a run of letters, a capital that follows a lowercase letter or a digit also starts a new word, which is how <code>userProfile</code> becomes <code>user-profile</code>. Digits stay attached to the word before them: <code>sha256Hash</code> converts to <code>sha256-hash</code>, not <code>sha-256-hash</code>.</p>
<p>Acronyms are the weak spot. There is no visible boundary between consecutive capitals, so <code>HTMLParser</code> is treated as a single word and comes out as <code>htmlparser</code>. If you want the split, supply the boundary yourself — <code>HTML Parser</code> or <code>html_parser</code> — and convert from that. The same applies to version-like names such as <code>v2API</code>.</p>
<p>The converters work on ASCII letters and digits; anything else counts as a separator and is dropped. <code>café</code> becomes <code>caf</code>, and <code>naïve</code> comes out as <code>na_ve</code>. Transliterate accented characters before converting when you need clean, ASCII-safe identifiers.</p>
<h2>Converting a name in your browser</h2>
<ol>
<li>Open the style you need: <a href="/tools/camel-case-converter/">camelCase Converter</a>, <a href="/tools/pascal-case-converter/">PascalCase Converter</a>, <a href="/tools/snake-case-converter/">snake_case Converter</a>, <a href="/tools/kebab-case-converter/">kebab-case Converter</a> or <a href="/tools/constant-case-converter/">CONSTANT_CASE Converter</a>.</li>
<li>Paste a heading, a database column name, a list of words or an existing identifier. The output updates as you type.</li>
<li>Convert one identifier at a time. The whole text is treated as a single phrase, so several lines or a sentence become one long name rather than one per line.</li>
<li>Re-read the result and fix acronyms and digits by hand before committing it.</li>
</ol>
<h2>Rules that prevent real bugs</h2>
<ul>
<li><strong>Never rename a live API field or database column just to change its case.</strong> It is a breaking change for every client. Add the new field, migrate, then remove the old one.</li>
<li><strong>URLs are case-sensitive in practice.</strong> Most servers treat <code>/User-Guide</code> and <code>/user-guide</code> as different pages, and search engines index them separately. Keep paths lowercase and kebab-case, and add a redirect if you change one.</li>
<li><strong>Case-insensitive file systems hide problems.</strong> Two files that differ only in case are the same file on Windows and macOS but collide on Linux — a classic deployment surprise.</li>
<li><strong>Some names are not valid identifiers.</strong> <code>my-class</code> is a fine CSS class name but a syntax error as a JavaScript variable; <code>class</code> works as a class name but not as a variable.</li>
<li><strong>Follow the language's own convention.</strong> Python's style guide prefers snake_case for functions and variables and PascalCase for classes; Java and JavaScript use camelCase for methods; CSS and URLs use kebab-case.</li>
</ul>
<h2>Choosing for a new project</h2>
<p>Write down one rule per layer before the first commit: variables and functions in the language's own style, database tables in snake_case, JSON fields in camelCase or snake_case but never a mix, and everything user-visible in a URL in lowercase kebab-case. When two systems disagree — a camelCase API feeding a snake_case database — convert at the boundary in one place, so the mapping is easy to find later. A short written convention prevents the slow drift where every new file invents its own spelling.</p>
<h2>Quick checklist</h2>
<ul>
<li>Pick the style the language or platform expects — don't invent a new one.</li>
<li>Be consistent across a whole project, including JSON and database names.</li>
<li>Check acronyms and digits after converting.</li>
<li>Lowercase kebab-case for anything that ends up in a URL.</li>
</ul>`,
    faqs: [
      ['Is camelCase or snake_case better?', 'Neither is better in general; match the ecosystem. JavaScript, Java and most JSON uses camelCase, Python and SQL use snake_case, and URLs and CSS use kebab-case.'],
      ['Why did my acronym get merged into one word?', 'A converter splits words at separators and at a capital that follows a lowercase letter or digit. Consecutive capitals form no boundary, so HTMLParser becomes htmlparser. Write HTML Parser first if you need a split.'],
      ['Does changing the case of a URL affect SEO?', 'Yes. URLs are compared case-sensitively by servers and search engines, so /User-Guide and /user-guide are two pages. Choose lowercase kebab-case and add a redirect if you change an existing URL.'],
      ['Are the converters safe for private text?', 'Yes. The conversion runs entirely in your browser tab; nothing is uploaded to a server.']
    ]
  },
  {
    slug: 'text-diff-guide',
    title: 'Text Diff 101: How to Compare Two Drafts and Spot Every Change',
    description: 'How a line-by-line text diff works, what it catches and misses, how to read the + and − lines, and how to clean two drafts before comparing them.',
    cat: 'text',
    tools: ['text-diff', 'remove-extra-spaces', 'remove-empty-lines', 'find-and-replace'],
    date: '2026-12-31',
    mins: 5,
    body: `
<p>You have two versions of a document — an original and an edited one — and you need to know exactly what changed. Reading them side by side works for a paragraph; it fails for a ten-page contract. A diff tool does the comparison mechanically, line by line, and prints only the differences. This guide explains how to read that output and avoid the false alarms that make diffs confusing.</p>
<h2>How a line-by-line diff works</h2>
<p>The <a href="/tools/text-diff/">Text Diff Checker</a> treats each text as a list of lines and finds the longest common subsequence of identical lines. Lines that appear in both texts in the same order are kept as unchanged. Everything else is shown as either removed — marked with a minus sign and taken from the original — or added — marked with a plus sign and taken from the changed text. A badge above the result counts how many lines were removed and added, which gives you a quick sense of the scale of the edit.</p>
<p>Lines that only moved are shown as a removal in one place and an addition in another, which is normal: the algorithm matches order, not intent. If a block of three paragraphs was reordered, expect three minus lines and three plus lines rather than a “moved” marker.</p>
<h2>Read a diff in three passes</h2>
<ol>
<li><strong>Scan the changed pairs.</strong> A minus line followed by a plus line is usually one edit — a rewording, a corrected number, a fixed typo.</li>
<li><strong>Check the counts.</strong> If you expected to change two sentences and the summary reports twenty removed lines, something else changed too.</li>
<li><strong>Look for one-sided changes.</strong> A block of minus lines with no matching plus lines means content was deleted; a block of plus lines alone means content was inserted.</li>
</ol>
<h2>What a text diff will and will not catch</h2>
<ul>
<li><strong>Whole-line changes.</strong> The comparison is exact per line. Fixing one character in a paragraph marks the entire line as removed and re-added — that is how line diffs work, not a bug.</li>
<li><strong>Invisible whitespace.</strong> A trailing space, a tab instead of spaces, or two spaces after a full stop all count as differences. A line that looks identical can appear changed for this reason.</li>
<li><strong>Line endings.</strong> Windows (CRLF) and Unix (LF) line breaks are handled, so saving the same file on another system will not produce a fake diff.</li>
<li><strong>Case.</strong> “The” and “the” are different lines. A case-only edit shows up like any other change.</li>
<li><strong>Very large inputs.</strong> Only the first 3,000 lines of each side are compared and the display is capped at 1,500 rows. For multi-megabyte logs, split the file first.</li>
</ul>
<h2>Clean both copies before you compare</h2>
<p>Most “why is everything different?” moments come from formatting noise. Before diffing, run both texts through <a href="/tools/remove-extra-spaces/">Remove Extra Spaces</a> to collapse double spaces and trim line edges, and use <a href="/tools/remove-empty-lines/">Remove Empty Lines</a> if one copy has stray blank lines from a copy-paste. Watch for curly versus straight quotes too: a word processor often substitutes typographic quotes, and the diff treats “word” and "word" as different lines. A pass with <a href="/tools/find-and-replace/">Find and Replace</a> can normalise one style to the other before you compare.</p>
<h2>A repeatable workflow for two drafts</h2>
<ol>
<li>Save both versions as plain text so hidden formatting is not part of the comparison.</li>
<li>Normalise whitespace on both sides.</li>
<li>Open <a href="/tools/text-diff/">Text Diff Checker</a> and paste the original on the left, the changed draft on the right.</li>
<li>Work down the output and fix anything that was not an intended change.</li>
<li>If you need to record the review, copy the diff output into your notes or ticket.</li>
</ol>
<h2>When Find and Replace is the better tool</h2>
<p>If you already know every change you want to make — a renamed product, a new price, a corrected date — <a href="/tools/find-and-replace/">Find and Replace</a> applies it consistently across the whole document, and a diff afterwards verifies that only that change happened. Find and Replace also accepts a regular expression, so tasks such as removing trailing spaces with <code>\\s+$</code> or deleting lines starting with a keyword are one operation. The diff tells you what changed; Find and Replace makes the change.</p>
<h2>Privacy and offline use</h2>
<p>Contracts, cover letters and unpublished drafts are exactly the texts you should not paste into an upload-based diff site. Both tools run locally in your browser: nothing is sent to a server, the comparison continues to work offline after the page loads, and closing the tab discards everything.</p>
<h2>Quick checklist</h2>
<ul>
<li>Normalise spaces and quotes before comparing.</li>
<li>Expect whole lines to flip on a one-character edit.</li>
<li>Reordered blocks appear as a removal plus an addition.</li>
<li>Use a diff after any bulk find-and-replace to confirm the scope.</li>
</ul>`,
    faqs: [
      ['Why does a whole paragraph show as removed and added when I fixed one typo?', 'The comparison is line-based and exact. One changed character makes that line different, so it appears once with a minus sign and once with a plus sign. Split long paragraphs into shorter lines if you want finer-grained output.'],
      ['Does the diff ignore trailing spaces?', 'No. Whitespace, including trailing spaces and tabs, is part of the line and produces a difference. Run both copies through Remove Extra Spaces first.'],
      ['Is there a size limit?', 'The tool compares the first 3,000 lines of each side and displays up to 1,500 rows. Larger files need to be split before comparing.'],
      ['Is my text uploaded to compare it?', 'No. The diff runs in your browser, so private drafts never leave your device and the tool works offline.']
    ]
  },
  {
    slug: 'extract-emails-urls-numbers',
    title: 'How to Extract Emails, URLs and Numbers from Text — Cleanly',
    description: 'Pull email addresses, links and numbers out of messy text without uploading it: what each pattern matches, what it skips, and how to sort the result.',
    cat: 'text',
    tools: ['extract-emails', 'extract-urls', 'extract-numbers', 'remove-duplicate-lines', 'sort-lines'],
    date: '2026-12-31',
    mins: 5,
    body: `
<p>Someone sends you a long email thread with a dozen contacts buried in it, or a spreadsheet export that mixes links and figures into one block of prose. Copying each item by hand is slow and easy to get wrong. An extractor reads the whole text and returns just the emails, the URLs or the numbers it contains — here is what each one actually catches and where the edge cases are.</p>
<h2>What each extractor matches</h2>
<ul>
<li><strong>Emails</strong> — anything shaped like <code>name@domain.tld</code>: letters, digits, dots, underscores, percent signs and plus signs before the @, then a domain name and a top-level domain of at least two letters. Addresses such as <code>first.last+tag@mail.example.co.uk</code> are handled correctly.</li>
<li><strong>URLs</strong> — only strings that begin with <code>http://</code>, <code>https://</code> or <code>www.</code>. A bare <code>example.com</code> is not treated as a URL; add <code>https://</code> in front of it first if you need one.</li>
<li><strong>Numbers</strong> — integers and decimals, including a leading minus sign when there is one. Both <code>42</code> and <code>-3.5</code> are found.</li>
</ul>
<p>Each tool shows a count such as “14 found · 9 unique” and returns the unique values in the order they first appeared in the text.</p>
<h2>What gets skipped, and how to deal with it</h2>
<ul>
<li><strong>Obfuscated emails.</strong> “name [at] example [dot] com” will not match, and neither will an address with a typo in the domain. Replace the bracketed words with <code>@</code> and <code>.</code> using <a href="/tools/find-and-replace/">Find and Replace</a> before extracting.</li>
<li><strong>Phone numbers.</strong> “+98 912 345 6789” comes back as four separate numbers, because spaces and plus signs are not part of the number pattern. Keep phone numbers separate rather than reading them out of the number list.</li>
<li><strong>Formatted figures.</strong> “1,200” yields two numbers, 1 and 200, because the comma is not recognised as a thousands separator. Remove thousands separators first with Find and Replace if the figures matter.</li>
<li><strong>Dates and versions.</strong> “2026-12-31” returns 2026, −12 and −31: the hyphen is read as a minus sign. Version strings such as 3.14.2 split into 3.14 and 2. Expect negative fragments whenever hyphens sit between digits.</li>
<li><strong>Trailing punctuation on links.</strong> A URL followed by a full stop — <code>https://example.com/page.</code> — keeps that full stop, because a period is a legal URL character. Closing brackets and quotes are excluded, so links wrapped in parentheses come out cleanly.</li>
<li><strong>Non-ASCII addresses.</strong> Email matching covers A–Z, 0–9 and the common punctuation marks; an address whose local part uses accented letters is not matched.</li>
</ul>
<h2>Duplicates are removed automatically</h2>
<p>A busy thread repeats the same address in every reply. The extractor already outputs each value once, so the result is a ready-to-use list rather than a pile of repeats. When you are cleaning a list you built from several sources, paste the combined list into <a href="/tools/remove-duplicate-lines/">Remove Duplicate Lines</a>, then alphabetise it with <a href="/tools/sort-lines/">Sort Lines</a> — both accept case-sensitive or case-insensitive matching, which matters for addresses that differ only in capitalisation.</p>
<h2>Step by step</h2>
<ol>
<li>Copy the source text — an email thread, a chat export, a PDF you have already converted to text.</li>
<li>Open the extractor you need: <a href="/tools/extract-emails/">Extract Emails</a>, <a href="/tools/extract-urls/">Extract URLs</a> or <a href="/tools/extract-numbers/">Extract Numbers</a>.</li>
<li>Paste the text. The list of matches appears immediately along with the found and unique counts.</li>
<li>Copy the list into a spreadsheet — one value per line pastes neatly into a single column.</li>
<li>Clean the result: trim trailing punctuation from links, and check that dates and phone numbers did not slip into the numbers list.</li>
</ol>
<h2>Using the list responsibly</h2>
<p>Extracting addresses from a message you received is fine for replying to those people. It is not consent to add them to a marketing list: most jurisdictions, including the EU under GDPR and the US under CAN-SPAM, require a lawful basis or an opt-in for bulk email. The same care applies to links — a URL list can contain tracking parameters with session identifiers, so strip anything after a <code>?</code> before sharing it widely.</p>
<h2>Why local extraction matters</h2>
<p>Customer threads, invoices and internal exports contain personal data. Running the pattern matching in the browser instead of on a third-party server means the original document never leaves your device, the tool still works offline once loaded, and there is no upload size cap to trip over.</p>
<h2>Quick checklist</h2>
<ul>
<li>Normalise obfuscated emails before extracting.</li>
<li>Read number lists with dates and currencies in mind.</li>
<li>Trim trailing periods from URLs.</li>
<li>Dedupe and sort combined lists afterwards.</li>
</ul>`,
    faqs: [
      ['Why wasn’t the email address in my text found?', 'It was probably obfuscated or malformed — “name [at] example [dot] com”, a missing top-level domain, or a typo. Replace the bracketed parts with @ and . and run it again.'],
      ['Can I extract phone numbers with the number tool?', 'Not as one value. Spaces, plus signs and hyphens are not part of the number pattern, so a phone number is returned as several separate numbers.'],
      ['Why did a date turn into a negative number?', 'The hyphen between digits is read as a minus sign, so 2026-12-31 extracts as 2026, −12 and −31. Filter dates out of the number list by hand.'],
      ['Does an extractor remove duplicates?', 'Yes. Each tool outputs unique matches in the order they first appeared and shows both the total found and the unique count.']
    ]
  },
  {
    slug: 'utm-parameters-campaign-tracking-guide',
    title: 'UTM Parameters: How to Tag Campaign Links So Analytics Works',
    description: 'What the five UTM parameters do, how to name campaigns consistently, and how to build tagged links without breaking your attribution.',
    cat: 'web',
    tools: ['utm-builder', 'slug-generator'],
    date: '2026-12-31',
    mins: 6,
    body: `
<p>You post the same link in a newsletter, on X and on a partner’s blog. Without tags, analytics sees one undifferentiated pile of “referral” or “direct” traffic and cannot tell you which placement earned the click. UTM parameters fix that: five query-string values you append to a URL so Google Analytics 4 and most other analytics tools know exactly where a visit came from.</p>
<h2>The five parameters</h2>
<ul>
<li><strong>utm_source</strong> — where the click happened: <code>newsletter</code>, <code>google</code>, <code>x</code>, <code>partner-blog</code>.</li>
<li><strong>utm_medium</strong> — the channel or method: <code>email</code>, <code>cpc</code>, <code>social</code>, <code>referral</code>.</li>
<li><strong>utm_campaign</strong> — the name of the promotion or launch: <code>spring-sale</code>, <code>launch-2027</code>.</li>
<li><strong>utm_term</strong> — optional; the paid keyword on search ads.</li>
<li><strong>utm_content</strong> — optional; which link or creative was clicked, such as <code>hero-button</code> or <code>sidebar</code>.</li>
</ul>
<p>GA4’s default channel grouping classifies traffic from source and medium, so those two decide whether a visit lands under Email, Paid Search, Social or Referral. Campaign is what you group by later. Term and content only matter when you are comparing variants within the same campaign.</p>
<h2>Naming rules that keep reports readable</h2>
<p>Analytics treats every distinct string as its own row. <code>Newsletter</code>, <code>newsletter</code> and <code>news-letter</code> become three sources, and your totals split three ways. Pick one convention and write it down before anyone else on the team builds a link:</p>
<ul>
<li><strong>All lowercase.</strong> Upper-case letters are counted separately, and some tools normalise them and others do not.</li>
<li><strong>Hyphens, never spaces.</strong> A space becomes <code>%20</code> or <code>+</code> depending on the encoder, which is easy to get wrong when copying by hand.</li>
<li><strong>Fixed medium vocabulary.</strong> Decide that email is always <code>email</code> — not <code>mail</code>, <code>newsletter</code> or <code>e-mail</code> — and that organic social is always <code>social</code>.</li>
<li><strong>Campaign names descriptive enough to sort.</strong> <code>spring-sale-2027</code> beats <code>promo1</code> six months later.</li>
</ul>
<p>Treat <code>utm_source</code> as the specific publication or platform and <code>utm_medium</code> as the class of traffic. On a partner’s blog, source is <code>partner-blog</code> and medium is <code>referral</code>; the same link in your own newsletter is source <code>newsletter</code>, medium <code>email</code>.</p>
<h2>Build a tagged link in one pass</h2>
<ol>
<li>Open the <a href="/tools/utm-builder/">UTM Builder</a> and paste the full destination URL, including <code>https://</code>.</li>
<li>Fill in source, medium and campaign. Leave term and content blank unless you are tracking ads or variants.</li>
<li>Copy the generated Campaign URL. It updates the existing query string rather than adding a second <code>?</code>.</li>
<li>Test the link once in a private window before it goes into the campaign.</li>
</ol>
<p>If the landing page path itself is messy — capitals, spaces, underscores — clean it first with the <a href="/tools/slug-generator/">Slug Generator</a>. Short lowercase paths are easier to paste into ad platforms and less likely to get truncated by chat apps.</p>
<h2>Where UTM tagging goes wrong</h2>
<ul>
<li><strong>Internal links.</strong> Never add UTMs to links inside your own site. Clicking one starts a fresh session and overwrites the original attribution.</li>
<li><strong>Redirects that drop the query.</strong> A redirect on the destination path can strip or mangle the parameters. Tag the final URL, not the one that forwards.</li>
<li><strong>Fragments.</strong> A URL like <code>/docs/#install</code> puts UTMs before the <code>#</code>; anything after the hash is never sent to the server.</li>
<li><strong>Ad clicks that already carry a click ID.</strong> If a platform uses auto-tagging, GA4 gives its click ID priority over manual tags, so adding UTMs on the same ad URL can be redundant or confusing.</li>
<li><strong>Link shorteners and QR codes.</strong> Both work as long as the shortener forwards the query string; check one click before printing anything.</li>
</ul>
<h2>Keep a campaign register</h2>
<p>One spreadsheet row per campaign link — destination, source, medium, campaign, the person who built it, and the date it went live — pays for itself the first time two people tag the same promotion differently. When a report shows two sources for one newsletter, the register tells you which row is wrong and which link to fix. <a href="/tools/utm-builder/">UTM Builder</a> generates the URL from those exact fields, so the row and the link can never drift apart.</p>
<h2>Confirm the data actually arrives</h2>
<p>Open the link in a private window, then check the real-time report in your analytics tool within a minute. If the visit shows up as <code>direct / none</code>, the parameters were stripped along the way — usually by a redirect or a link handler. Export the campaign report a week later and compare sources to see which placement converted.</p>
<h2>Quick checklist</h2>
<ul>
<li>Lowercase source, medium and campaign; hyphens instead of spaces.</li>
<li>Source is the platform, medium is the channel — from one fixed vocabulary.</li>
<li>Term and content only when comparing ads or variants.</li>
<li>No UTMs on internal links.</li>
<li>One real click verified before the campaign goes live.</li>
</ul>`,
    faqs: [
      ['What is the difference between utm_source and utm_medium?', 'Source is the specific place or publication the click came from (newsletter, x, partner-blog); medium is the class of channel (email, social, cpc, referral). GA4 uses the pair to assign a default channel.'],
      ['Should I use underscores or hyphens in UTM values?', 'Hyphens are the safer habit. Underscores are allowed, but hyphens read more naturally in reports and match URL slugs. What matters most is picking one and using it every time.'],
      ['Do UTM parameters hurt SEO?', 'No. Search engines ignore them for ranking, but they do create duplicate URLs if linked internally. Use a canonical tag on tagged pages and never tag links within your own site.'],
      ['Why does my tagged traffic show as direct?', 'Usually because a redirect stripped the query string, or a link shortener did not forward it. Tag the final destination URL and test one click in a private window.']
    ]
  },
  {
    slug: 'htaccess-301-redirects-guide',
    title: '301 Redirects with .htaccess: Rules That Work and How to Test Them',
    description: 'How to write 301 and 302 redirects in Apache .htaccess: the two syntaxes, where to place the rules, and the curl check that proves each one works.',
    cat: 'web',
    tools: ['htaccess-redirect-generator', 'slug-generator'],
    date: '2026-12-31',
    mins: 6,
    body: `
<p>When a page moves, mail goes out with the old link, or a product is retired, you need the old URL to send visitors and search engines to the new one. On Apache hosting that job belongs in a file called <code>.htaccess</code> at the site root. It is a small text file, but the syntax is unforgiving: one stray slash turns a clean 301 into a redirect loop.</p>
<h2>301 or 302?</h2>
<ul>
<li><strong>301 — moved permanently.</strong> Search engines transfer link signals to the new URL and browsers cache it aggressively. Use it when the old address will never come back.</li>
<li><strong>302 — found / temporary.</strong> Use it for A/B tests, maintenance pages and seasonal promotions where the original URL will return.</li>
<li><strong>307 and 308</strong> are the modern equivalents that preserve the request method. A 308 is a permanent redirect that keeps a POST as a POST; 301 and 302 historically allowed browsers to change it.</li>
</ul>
<p>Pick the code deliberately. A 302 on a permanent move tells Google the old page is still the real one, so the new URL can take months to rank in its place.</p>
<h2>Two ways to write the rule</h2>
<p>Apache reads <code>.htaccess</code> from the directory it sits in and below. Both of these send <code>/old-page</code> to a new URL:</p>
<ul>
<li><code>Redirect 301 /old-page https://example.com/new-page</code></li>
<li><code>RewriteEngine On</code> followed by <code>RewriteRule ^old-page/?$ https://example.com/new-page [R=301,L]</code></li>
</ul>
<p>The first is <code>mod_alias</code>, the simpler module, and works well for one-off page moves. The second is <code>mod_rewrite</code>, which handles patterns — an entire folder, a trailing slash, a missing www. In a <code>.htaccess</code> file the pattern never starts with a slash, which is the most common mistake when copying a rule from a server config.</p>
<h2>Generate the rules instead of typing them</h2>
<ol>
<li>Open the <a href="/tools/htaccess-redirect-generator/">.htaccess Redirect Generator</a>.</li>
<li>Paste old paths one per line — <code>/old-page</code>, <code>/old-folder/</code>.</li>
<li>Enter the target URL, including <code>https://</code>.</li>
<li>Choose 301 or 302, then copy the generated block. Each path gets a <code>Redirect</code> line plus an equivalent commented <code>RewriteRule</code>, so you can use either approach.</li>
</ol>
<h2>Common rules you will need</h2>
<ul>
<li><strong>Whole folder moved:</strong> <code>Redirect 301 /blog https://example.com/articles</code> catches everything below <code>/blog</code>.</li>
<li><strong>Force HTTPS:</strong> a <code>RewriteCond %{HTTPS} off</code> line followed by a <code>RewriteRule</code> to <code>https://%{HTTP_HOST}%{REQUEST_URI}</code> with <code>[R=301,L]</code>.</li>
<li><strong>Pick one hostname:</strong> redirect <code>example.com</code> to <code>www.example.com</code> or the reverse — never both, or you build a loop.</li>
<li><strong>Remove a trailing slash:</strong> a matching pattern ending in <code>/?$</code> handles both forms with one rule.</li>
</ul>
<h2>Where the block goes</h2>
<p>Order matters. On WordPress sites, the redirect block must sit <em>above</em> the <code># BEGIN WordPress</code> block; below it, the front controller rewrites every URL before your rule is ever seen. Keep <code>RewriteEngine On</code> once at the top, and avoid mixing <code>Redirect</code> and <code>RewriteRule</code> for the same path unless you have tested the result.</p>
<h2>Test each rule before you walk away</h2>
<p>Browsers cache 301s, so a mistake can look fixed on the server and still fire in your tab. Check with curl:</p>
<ul>
<li><code>curl -sI https://example.com/old-page | head -5</code></li>
<li>Look for <code>HTTP/2 301</code> and a <code>location:</code> header with the exact new URL.</li>
<li>Follow it with <code>curl -sIL</code> and count how many redirects appear — a chain should be one hop, not three.</li>
</ul>
<p>Then open the old URL in a private window, confirm the new page loads, and update internal links and your <code>sitemap.xml</code> so search engines find the new address directly. In Search Console, watch the 404 report for the first weeks after a move.</p>
<h2>Query strings and edge cases</h2>
<p>Both syntaxes keep a query string that was on the old URL and append it to the target, which is usually what you want for links that carry tracking parameters. If the target itself contains a query string, test it: the two can collide. On Apache 2.4 you can add the <code>QSD</code> flag to a <code>RewriteRule</code> to discard the old query deliberately. Watch for case sensitivity too — <code>/Old-Page</code> and <code>/old-page</code> are different paths on Linux servers, so lower-case URLs from a <a href="/tools/slug-generator/">slug generator</a> save you from writing a rule for each spelling.</p>
<h2>When .htaccess is ignored</h2>
<p>Nginx does not read <code>.htaccess</code> at all. Static hosts such as Cloudflare Pages and Netlify use a <code>_redirects</code> file, and GitHub Pages has no server-side redirects — it relies on HTML meta-refresh or a static host redirect rule. If a rule that looks right does nothing, confirm which web server is actually serving the site before rewriting the syntax.</p>
<h2>Quick checklist</h2>
<ul>
<li>301 for permanent moves, 302 for temporary.</li>
<li>Full <code>https://</code> URL as the target.</li>
<li>Rules above any front-controller block.</li>
<li>One hop, no loop — verified with curl and a private window.</li>
<li>Internal links and sitemap updated to the new URL.</li>
</ul>`,
    faqs: [
      ['What is the difference between 301 and 302 redirects?', 'A 301 says the page has moved permanently and passes link signals to the new URL; a 302 says the move is temporary and keeps the old URL as the canonical one. Use 301 for permanent moves.'],
      ['Why is my .htaccess redirect not working?', 'The most common causes are a leading slash in a RewriteRule pattern, a rule placed below the WordPress front controller, a missing RewriteEngine On line, or a server — such as Nginx — that does not read .htaccess files at all.'],
      ['Do I need Redirect or RewriteRule?', 'Redirect (mod_alias) is the simplest for moving individual paths; RewriteRule (mod_rewrite) is needed for patterns such as folders, HTTPS or trailing slashes. The generator outputs both so you can choose.'],
      ['How do I test a 301 redirect?', 'Run curl -sI on the old URL and check for a 301 status plus the location header. Follow the chain with curl -sIL to confirm it resolves in one hop, then test again in a private window.']
    ]
  },
  {
    slug: 'web-design-launch-checklist',
    title: 'A Web Design Checklist Before You Launch a Site',
    description: 'The accessibility, contrast, motion and performance checks that matter before launch, and how one brand colour becomes a consistent design system.',
    cat: 'web',
    tools: ['web-design-checklist', 'design-system-generator'],
    date: '2026-12-31',
    mins: 6,
    body: `
<p>Most sites do not fail because the design is boring. They fail on details nobody checked: a button that cannot be reached with the keyboard, grey text that is unreadable in sunlight, an image with no dimensions that shoves the whole page down as it loads. A design audit catches those in a single pass before real visitors do.</p>
<h2>Start with the design system, not the page</h2>
<p>Inconsistent colour, type and spacing cause most visual bugs and most contrast problems. Instead of picking a dozen hex codes by eye, derive them from one base colour with the <a href="/tools/design-system-generator/">Design System Generator</a>:</p>
<ul>
<li><strong>Colour scale</strong> — one base colour becomes ten steps from 50 to 900, ready as CSS custom properties such as <code>--brand-600</code>.</li>
<li><strong>Type scale</strong> — choose a ratio (1.200 compact, 1.250 default, 1.333 editorial) and get six text sizes from <code>--text-sm</code> to <code>--text-3xl</code>.</li>
<li><strong>Spacing</strong> — eight steps on a 4 px base, from 4 px to 48 px.</li>
<li><strong>Radius</strong> — a base corner radius plus a smaller variant so cards, inputs and buttons match.</li>
</ul>
<p>Paste the generated <code>:root</code> block into your stylesheet and use the variables everywhere. When the brand colour changes later, you change one line rather than hunting through every component.</p>
<h2>Audit the page before launch</h2>
<p>The <a href="/tools/web-design-checklist/">Web Design Checklist</a> walks through 36 checks in eight groups and turns them into a live pass score. Tick each item as you verify it; the verdict at the bottom reads <em>Excellent — ship it</em> at 90% or higher, <em>Good — polish the remaining items</em> from 70%, and <em>Needs work</em> below that. The groups, and why each one matters:</p>
<h3>Accessibility and keyboard</h3>
<ul>
<li>Icon-only buttons need an <code>aria-label</code>; every input needs a visible label or one too.</li>
<li>Headings run in order — one <code>h1</code>, then <code>h2</code>, then <code>h3</code> — and a “Skip to content” link exists for keyboard users.</li>
<li>Every interactive element is reachable by Tab, and focus rings stay visible. Never write <code>outline: none</code> without a replacement.</li>
<li>Buttons are <code>&lt;button&gt;</code>; navigation is <code>&lt;a href&gt;</code>. A clickable <code>div</code> is invisible to a screen reader.</li>
</ul>
<h3>Forms</h3>
<ul>
<li>Use the right input type — <code>email</code>, <code>url</code>, <code>number</code>, <code>search</code> — so mobile keyboards adapt.</li>
<li>Placeholders end with an ellipsis and show a real example; they are a hint, not a label.</li>
<li>Show errors next to the field and say how to fix them. Never block paste.</li>
</ul>
<h3>Colour and contrast</h3>
<ul>
<li>Body text needs at least 4.5:1 against its background; large text 3:1. Faint secondary text is the usual offender.</li>
<li>Never rely on colour alone to show state — pair it with an icon or text.</li>
<li>Check dark mode too: <code>&lt;meta name="theme-color"&gt;</code> should match the page background.</li>
</ul>
<h3>Layout, motion and performance</h3>
<ul>
<li>No horizontal scrolling at 360 px width; long words and URLs must wrap.</li>
<li><code>prefers-reduced-motion</code> turns off parallax, marquees and loops for visitors who ask for it.</li>
<li>Animate only <code>transform</code> and <code>opacity</code>, and avoid <code>transition: all</code> — it animates properties you never meant to animate.</li>
<li>Every <code>&lt;img&gt;</code> needs explicit <code>width</code> and <code>height</code> to prevent layout shift; images below the fold get <code>loading="lazy"</code>.</li>
<li>Tap targets are at least 44 × 44 px, and destructive actions ask for confirmation or offer undo.</li>
</ul>
<h2>Finish the head and the launch basics</h2>
<p>A clean design still needs the technical basics in place before the domain is announced:</p>
<ul>
<li><strong>Title and meta description</strong> — follow the <a href="/guides/seo-meta-tags-checklist/">meta tags checklist</a> and the <a href="/guides/open-graph-cards-that-get-clicks/">Open Graph guide</a> so shared links preview correctly.</li>
<li><strong>Favicon</strong> — every tab and home screen, as covered in <a href="/guides/how-to-add-a-favicon/">the favicon guide</a>.</li>
<li><strong>Redirects</strong> — old URLs point at the new ones with a 301; anything that moved gets a rule in <a href="/guides/htaccess-301-redirects-guide/">.htaccess</a>.</li>
<li><strong>Sitemap and robots.txt</strong> — submit the sitemap and confirm nothing important is blocked.</li>
</ul>
<h2>After launch</h2>
<p>Re-run the checklist whenever a new component ships, and open the site once on a real phone. A green score is useful, but the final test is still a person tapping through the page on a small screen with one hand.</p>
<h2>Quick checklist</h2>
<ul>
<li>Tokens generated from one base colour and used everywhere.</li>
<li>All 36 audit items ticked, with accessibility first.</li>
<li>Contrast verified for body text and faint secondary text.</li>
<li>Meta tags, social card and favicon in place.</li>
<li>Redirects and sitemap ready before the announcement.</li>
</ul>`,
    faqs: [
      ['How many checks does the Web Design Checklist have?', '36, grouped into eight areas: accessibility, keyboard and focus, forms, colour and contrast, typography, layout and motion, images and performance, and touch and interaction. The score updates live as you tick items.'],
      ['What contrast ratio should body text have?', 'At least 4.5:1 against its background for normal text, and 3:1 for large text. Secondary or faint text is still normal text and needs the same 4.5:1.'],
      ['What should a design system generator produce?', 'A colour scale from 50 to 900 derived from one base colour, a type scale from a chosen ratio, spacing steps on a 4 px base, and radius values — all as CSS custom properties you can paste into :root.'],
      ['Is the checklist an automated scan of my page?', 'No. It is a guided manual audit you tick off against your site, with a live pass score. It covers issues automated tools often miss, such as hover-only features and tap target size.']
    ]
  }
  ,...GUIDE_WAVE_1
  ,...GUIDES_COMPLETE_A
  ,...GUIDES_COMPLETE_B
  ,...GUIDES_COMPLETE_C
];
