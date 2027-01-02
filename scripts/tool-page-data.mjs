/* Category-level content for the tool page template:
   - CAT_HOW: three-step Input -> Process in your browser -> Result flow (+ why it is safe and fast)
   - CAT_EXAMPLE: visual before/after mock built with plain HTML/CSS
   Both are keyed by category id (pdf, image, text, dev, convert, calc, web, gen). */

export const CAT_HOW = {
  pdf: {
    input: 'Choose one or more PDFs from your device, or drag them into the drop zone.',
    process: 'Pages are parsed and rebuilt right in this tab — no upload and no queue.',
    result: 'Download the finished PDF. The original stays untouched on your device.',
    why: 'Your PDFs never leave your device: the file is read with JavaScript in your browser, so there is no upload time, no server copy and no account. After the first load the tool keeps working offline.'
  },
  image: {
    input: 'Drop a PNG, JPG, WebP or GIF into the tool.',
    process: 'Pixels are redrawn on a local canvas with the settings you pick.',
    result: 'Save the optimised image and compare it with the original.',
    why: 'Compression, resizing and conversion happen on your own canvas, so photos stay private and there is no upload wait. Large images finish in seconds because nothing is sent over the network.'
  },
  text: {
    input: 'Paste or type your text into the box.',
    process: 'Characters are counted and transformed instantly as you type.',
    result: 'Copy the clean result with one click.',
    why: 'Text is processed locally in memory, so drafts, notes and anything private never leave the page. There is no request to wait for — the answer appears as you type.'
  },
  dev: {
    input: 'Paste JSON, text, a URL, a token or a hash target.',
    process: 'The browser runs the parser, encoder or hash algorithm directly.',
    result: 'Copy or download the output in the format you need.',
    why: 'Developer helpers run client-side, so secrets, tokens and payloads never touch a server. The algorithm is deterministic — the same input always gives the same output, online or offline.'
  },
  convert: {
    input: 'Enter the value you want to convert.',
    process: 'The exact conversion factor is applied in your browser.',
    result: 'Read the result with the formula shown underneath.',
    why: 'Conversion is simple arithmetic done on your device — instant, exact and completely private. Nothing is sent anywhere, so it keeps working offline.'
  },
  calc: {
    input: 'Fill in the fields with your numbers.',
    process: 'The formula runs live as you type and shows each step.',
    result: 'Read the result, then tweak a field to compare scenarios.',
    why: 'Calculations are done locally in real time, so there is no lag and no stored history. Your figures stay on your device and the page works offline.'
  },
  web: {
    input: 'Fill in the fields for your page or campaign.',
    process: 'The snippet is generated and escaped in your browser.',
    result: 'Copy standards-compliant markup into your site or sheet.',
    why: 'Generators build valid markup locally, so drafts and campaign URLs stay private. The result is instant and ready to paste, even without a connection.'
  },
  gen: {
    input: 'Choose the generator and set its options.',
    process: 'Values are created with the browser’s cryptographic random source.',
    result: 'Copy or download the result, or regenerate in one click.',
    why: 'Random values are generated on your device with crypto.getRandomValues, never logged and never transmitted. Nothing is predictable or reused, and the tool works offline.'
  }
};

const FILE_BEFORE = `<div class="tn-ba-files">
        <div class="tn-ba-file"><span class="tn-ba-doc">PDF</span><span class="tn-ba-file-meta"><b>contract.pdf</b><small>4 pages · 820 KB</small></span></div>
        <div class="tn-ba-file"><span class="tn-ba-doc">PDF</span><span class="tn-ba-file-meta"><b>invoice.pdf</b><small>2 pages · 310 KB</small></span></div>
        <div class="tn-ba-file"><span class="tn-ba-doc">PDF</span><span class="tn-ba-file-meta"><b>scan.pdf</b><small>1 page · 1.4 MB</small></span></div>
      </div>`;
const FILE_AFTER = `<div class="tn-ba-files">
        <div class="tn-ba-file tn-ba-file-ok"><span class="tn-ba-doc">PDF</span><span class="tn-ba-file-meta"><b>merged.pdf</b><small>7 pages · 2.5 MB</small></span><span class="tn-ba-check" aria-hidden="true">✓</span></div>
      </div>
      <p class="tn-ba-caption">One tidy file, pages in the order you set.</p>`;

const IMG_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 16-5-5-9 9"/></svg>`;
const IMG_BEFORE = `<div class="tn-ba-media">${IMG_ICON}</div>
      <p class="tn-ba-meta"><b>photo.png</b> · 2.4 MB · 4032×3024</p>
      <div class="tn-ba-meter"><span style="width:100%"></span></div>`;
const IMG_AFTER = `<div class="tn-ba-media tn-ba-media-ok">${IMG_ICON}</div>
      <p class="tn-ba-meta"><b>photo.webp</b> · 148 KB · 1200×900</p>
      <div class="tn-ba-meter tn-ba-meter-ok"><span style="width:12%"></span></div>`;

export const CAT_EXAMPLE = {
  pdf: {
    before: FILE_BEFORE,
    after: FILE_AFTER,
    caption: 'Three separate PDFs become one tidy document, ready to download.'
  },
  image: {
    before: IMG_BEFORE,
    after: IMG_AFTER,
    caption: 'The same photo at a fraction of the size, with visual quality kept.'
  },
  text: {
    before: `<p class="tn-ba-messy">  hello    WORLD  ,   this   is  a rough   DRAFT...  </p>
      <p class="tn-ba-meta">146 characters · mixed spacing and case</p>`,
    after: `<p class="tn-ba-clean">Hello world, this is a rough draft.</p>
      <p class="tn-ba-meta">36 characters · clean and consistent</p>`,
    caption: 'Random spacing and shouting capitals turn into text you can paste anywhere.'
  },
  dev: {
    before: `<pre class="tn-ba-code">{"name":"ToolkitSmith","tools":181,"free":true}</pre>
      <p class="tn-ba-meta">One unreadable line</p>`,
    after: `<pre class="tn-ba-code">{
  "name": "ToolkitSmith",
  "tools": 181,
  "free": true
}</pre>
      <p class="tn-ba-meta">Valid, indented JSON</p>`,
    caption: 'A single minified line becomes JSON you can read and debug at a glance.'
  },
  convert: {
    before: `<p class="tn-ba-value">5 <small>ft</small></p>
      <p class="tn-ba-meta">Length · imperial units</p>`,
    after: `<p class="tn-ba-value">1.524 <small>m</small></p>
      <p class="tn-ba-meta">Exact result · 5 × 0.3048</p>`,
    caption: 'The exact value appears with the formula behind it, so you can check the maths.'
  },
  calc: {
    before: `<p class="tn-ba-meta">Loan · $20,000 · 5% APR · 4 years</p>
      <div class="tn-ba-meter"><span style="width:72%"></span></div>`,
    after: `<p class="tn-ba-value">$460.59 <small>/ month</small></p>
      <p class="tn-ba-meta">Principal and interest · 48 payments</p>`,
    caption: 'The monthly payment and the breakdown appear as soon as you fill in the fields.'
  },
  web: {
    before: `<p class="tn-ba-value tn-ba-url">My Blog Post About Coffee! (2026)</p>
      <p class="tn-ba-meta">Page title · raw</p>`,
    after: `<p class="tn-ba-value tn-ba-url">my-blog-post-about-coffee-2026</p>
      <p class="tn-ba-meta">URL slug · lowercase, hyphen-separated</p>`,
    caption: 'A human title turns into a clean, shareable URL slug.'
  },
  gen: {
    before: `<p class="tn-ba-meta">Length 16 · symbols · numbers</p>
      <div class="tn-ba-meter"><span style="width:0%"></span></div>`,
    after: `<p class="tn-ba-value tn-ba-pass">Mint-Vault-42!gh</p>
      <div class="tn-ba-meter tn-ba-meter-ok"><span style="width:92%"></span></div>
      <p class="tn-ba-meta">Generated locally · never transmitted</p>`,
    caption: 'A fresh random value is created on your device and shown only to you.'
  }
};

export function toolHow(catId) {
  return CAT_HOW[catId] || CAT_HOW.gen;
}

export function toolExample(catId) {
  return CAT_EXAMPLE[catId] || CAT_EXAMPLE.gen;
}
