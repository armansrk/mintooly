/* Long-form guides for Toolmint (each becomes /guides/<slug>/ with Article + FAQ schema). */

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
<p>Uploading private photos — ID documents, medical scans, unreleased product designs — to an online compressor means trusting a third party with the original. Toolmint processes images with the browser’s Canvas API, so the pixels never leave your device. You can even disconnect from the internet after the page loads and it will keep working.</p>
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
      ['Is it safe to compress private photos online?', 'Only if the tool runs locally. Toolmint compresses images in your browser — nothing is uploaded, so private photos stay on your device.'],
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
<h2>How to merge PDFs on Toolmint</h2>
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
<h2>How to format and validate on Toolmint</h2>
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
<p>API responses often contain tokens, personal data or internal URLs. Toolmint parses JSON inside your browser, so nothing is posted to a server — and it keeps working when you unplug from the internet.</p>`,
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
<p>A secure generator uses a cryptographically secure random source — in a browser that is <code>crypto.getRandomValues</code>. Toolmint's <a href="/tools/password-generator/">Password Generator</a> runs entirely in your tab, so the generated password never travels over the network and is not logged anywhere. You can disconnect from the internet and still generate one.</p>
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
  }
];
