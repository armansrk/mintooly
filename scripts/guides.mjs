/* Long-form guides for ToolkitGenie (each becomes /guides/<slug>/ with Article + FAQ schema). */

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
<p>Uploading private photos — ID documents, medical scans, unreleased product designs — to an online compressor means trusting a third party with the original. ToolkitGenie processes images with the browser’s Canvas API, so the pixels never leave your device. You can even disconnect from the internet after the page loads and it will keep working.</p>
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
      ['Is it safe to compress private photos online?', 'Only if the tool runs locally. ToolkitGenie compresses images in your browser — nothing is uploaded, so private photos stay on your device.'],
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
<h2>How to merge PDFs on ToolkitGenie</h2>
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
    tools: ['word-counter', 'character-counter', 'case-converter', 'remove-extra-spaces'],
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
<h2>How to format and validate on ToolkitGenie</h2>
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
<p>API responses often contain tokens, personal data or internal URLs. ToolkitGenie parses JSON inside your browser, so nothing is posted to a server — and it keeps working when you unplug from the internet.</p>`,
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
<p>A secure generator uses a cryptographically secure random source — in a browser that is <code>crypto.getRandomValues</code>. ToolkitGenie's <a href="/tools/password-generator/">Password Generator</a> runs entirely in your tab, so the generated password never travels over the network and is not logged anywhere. You can disconnect from the internet and still generate one.</p>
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
<h2>How to split PDF pages on ToolkitGenie</h2>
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
<p>Decoding is not verifying. A decoded payload can be edited freely; only the signature proves authenticity, and that must be checked on the server with the correct secret or public key. Never paste production tokens into random online sites — use a local tool like this one, or decode offline. Since ToolkitGenie runs in your browser, the token is never sent anywhere.</p>
<h2>Common mistakes</h2>
<ul>
<li>Confusing base64url with base64 standard encoding.</li>
<li>Assuming the payload is encrypted — it is only encoded.</li>
<li>Storing tokens in localStorage when an httpOnly cookie would be safer.</li>
</ul>`,
    faqs: [
      ['Can I decode a JWT without the secret?', 'Yes. The header and payload are just base64url text. The signature cannot be verified without the key.'],
      ['Is a JWT encrypted?', 'No, it is signed. Anyone holding the token can read the payload.'],
      ['Is it safe to decode tokens in the browser?', 'Yes when the tool runs locally — ToolkitGenie processes the token in your tab and never sends it to a server.']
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
  }
];
