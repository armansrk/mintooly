/* Complete articles — batch B (Unix timestamps, Code 128 barcodes, aspect ratios, photo watermarks). */

export const GUIDES_COMPLETE_B = [
  {
    slug: 'unix-timestamp-converter-guide',
    title: 'Unix Timestamps Explained: Convert Seconds to Dates (and Back)',
    description: 'What a Unix timestamp really is, why JavaScript gives you 13 digits instead of 10, how to convert between epochs and readable dates, and the timestamp bugs that break code.',
    cat: 'dev',
    tools: ['unix-timestamp-converter', 'jwt-decoder', 'cron-expression-explainer', 'date-difference-calculator', 'age-calculator', 'date-add-calculator'],
    date: '2027-01-01',
    updated: '2027-01-01',
    mins: 8,
    figures: [
      {
        id: 'compare', kind: 'compare', title: 'Ten digits or thirteen?',
        head: ['Seconds (10 digits)', 'Milliseconds (13 digits)'],
        rows: [
          ['Example', '1767225600', '1767225600000'],
          ['Annual revenue', 'PostgreSQL, MySQL, JWT', 'JavaScript Date.now()'],
          ['Range limit', 'Year 2038 (32-bit)', 'Year 275760'],
          ['Common bug', 'Off by 1000×', 'Off by 1000× when fed to a seconds API']
        ],
        caption: 'Both are “Unix time”; one counts seconds and the other milliseconds. Mixing them is the single most common timestamp bug.',
        alt: 'Comparison of ten digit second timestamps and thirteen digit millisecond timestamps, their typical APIs and failure modes'
      },
      {
        id: 'sizes', kind: 'bars', title: 'The same moment shown in five time zones', unit: 'hour',
        items: [
          { label: 'UTC', value: 12 },
          { label: 'Tehran (UTC+3:30)', value: 15 },
          { label: 'Berlin (UTC+1)', value: 13 },
          { label: 'New York (UTC-5)', value: 7 },
          { label: 'Tokyo (UTC+9)', value: 21 }
        ],
        caption: 'A timestamp is a single instant. The hour changes with the zone; the timestamp never does.',
        alt: 'Bar chart showing the same instant at 12:00 UTC displayed as 15:00 in Tehran, 13:00 in Berlin, 07:00 in New York and 21:00 in Tokyo'
      }
    ],
    sources: [
      ['RFC 3339: Date and Time on the Internet', 'https://www.rfc-editor.org/rfc/rfc3339'],
      ['IANA Time Zone Database', 'https://www.iana.org/time-zones'],
      ['ECMAScript specification — Date values', 'https://tc39.es/ecma262/'],
      ['MDN: Date.now()', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/now']
    ],
    faqs: [
      ['Is a Unix timestamp in seconds or milliseconds?', 'Unix time is defined in seconds since 1970-01-01T00:00:00Z, but JavaScript and many APIs use milliseconds. Ten digits is seconds, thirteen is milliseconds — JavaScript Date.now() always returns milliseconds.'],
      ['Why do my dates show 1970 or the year 55000?', 'Almost always a unit mismatch. Passing seconds where milliseconds are expected lands in January 1970; passing milliseconds where seconds are expected lands tens of thousands of years in the future. Divide or multiply by 1000.'],
      ['What is the year 2038 problem?', 'A signed 32-bit integer of seconds runs out at 2147483647, which is 2038-01-19T03:14:07Z. Systems that still store timestamps in 32-bit signed integers will overflow; 64-bit integers and the rest of the modern stack are fine.'],
      ['Do timestamps change with time zones or daylight saving?', 'No. A timestamp is an absolute point on the timeline. Time zones and DST only affect how that point is displayed or compared to a local wall-clock time.'],
      ['How do I get “now” in seconds in JavaScript?', 'Math.floor(Date.now() / 1000). For a database column, store an integer and convert at display time rather than storing local strings.']
    ],
    body: `
<p>The Unix timestamp is the most common way software says “when”: one integer, counting from the first second of 1970 in UTC. It survives every time zone, every locale and every daylight-saving rule, which is exactly why databases, APIs and tokens use it. The problems start when two systems disagree on the unit, or when a developer forgets that a timestamp has no time zone at all — only a display does.</p>

<h2>What a Unix epoch timestamp is</h2>
<p>Unix time counts seconds since the Unix epoch: 1970-01-01T00:00:00Z, midnight UTC. It ignores leap seconds, which means it is not a strict count of elapsed SI seconds but a consistent count of civil seconds. That trade-off is why it maps cleanly to calendar arithmetic and why every time zone, calendar and database can agree on it.</p>
<p>The format is unglamorous on purpose. A single integer sorts correctly, compares with a single instruction, stores in eight bytes and needs no parsing. A timestamp of <code>1767225600</code> is 2026-01-01T00:00:00Z. The same instant in Tehran, Berlin and New York is the same integer; only the rendered local time differs, because the local clock is a projection of that number through a time-zone rule set.</p>

<h2>Seconds versus milliseconds: the bug everyone ships once</h2>
<p>Unix time is defined in seconds. JavaScript, Java, and many mobile SDKs use milliseconds. That means <code>Date.now()</code> returns thirteen digits and a typical API returns ten. Pass seconds into a browser date constructor and you get the era of the moon landings; pass milliseconds into a server expecting seconds and you get the year 58000.</p>
<p>Two rules prevent the entire class of bug. First, name the variable: <code>createdAtSec</code> or <code>createdAtMs</code>, never plain <code>createdAt</code>. Second, normalise at the boundary: convert once, on the way in, and keep one unit across your codebase. When a value is only ever milliseconds internally, you never have to remember which is which.</p>

<h2>Step by step: convert a timestamp to a readable date</h2>
<ol>
<li>Open <a href="/tools/unix-timestamp-converter/">Unix Timestamp Converter</a>. It works in your browser, so internal timestamps from logs and tokens never leave your machine.</li>
<li>Paste the number. If it has ten digits it is treated as seconds; thirteen is milliseconds. You can also type the current time to get the timestamp for now.</li>
<li>Read the result in UTC and in your local zone. If the two disagree, that is expected — they are the same instant shown twice.</li>
<li>Copy the ISO 8601 string when you need it for a log line or a database export; it sorts correctly and is unambiguous.</li>
<li>Work the other way round by entering a date — the tool returns the seconds and milliseconds representation.</li>
</ol>
<p>When you are decoding a token rather than a log, <a href="/tools/jwt-decoder/">JWT Decoder</a> shows the <code>iat</code>, <code>nbf</code> and <code>exp</code> claims as readable dates. Those three claims are Unix timestamps in seconds, so a token that is rejected for “not yet valid” is almost always an <code>nbf</code> a few seconds in the future caused by clock skew between servers.</p>

<!--art:compare-->

<!--art:sizes-->

<h2>Timestamps in APIs and databases</h2>
<p>Three storage strategies appear in the wild, and mixing them is where trouble starts:</p>
<ul>
<li><strong>Integer seconds</strong> — compact, portable, sortable. The default choice for logs, events and APIs.</li>
<li><strong>Milliseconds</strong> — what JavaScript and Java produce. Fine to store as an integer, but never mix with second-based columns.</li>
<li><strong>Database timestamp types</strong> — <code>TIMESTAMP</code> without time zone in several engines stores a local wall-clock value, which is a trap: queries depend on the session time zone. Use <code>timestamptz</code> (PostgreSQL) or store the integer if you want a value that cannot be misinterpreted.</li>
</ul>
<p>Whichever you pick, return ISO 8601 with a <code>Z</code> suffix in your JSON API (<code>2026-01-01T00:00:00Z</code>) instead of a raw number when a human will read it, and return the integer when a machine will. Do not return both unless there is a versioning reason — two fields drift apart.</p>

<h2>Time zones, DST and “tomorrow”</h2>
<p>Timestamps have no time zone. Time zones only appear when you convert a timestamp to a local display, or when you convert a local wall-clock input (a date input on a form) into a timestamp. The second direction is where daylight saving bites: on the day clocks skip forward, an entered local time may not exist; on the day they fall back, the same wall-clock time happens twice. A reliable approach is to parse the local input, record the user’s zone, and store the resulting instant — never store the local string as the source of truth.</p>
<p>For scheduling, <a href="/tools/cron-expression-explainer/">Cron Expression Explainer</a> decodes a schedule expression into plain English and shows the next run times, which is the most practical way to check whether a job will fire on the day you expect.</p>

<h2>Reading a timestamp in your head</h2>
<p>You do not need a calculator to place most timestamps roughly. The trick is to memorize two anchors. A billion seconds since 1970 is 2001-09-09; 1.7 billion is late 2023. After that, one year is about 31.5 million seconds, so a timestamp that is 31 million higher than another is roughly one year later. That is enough to spot a wrong value — a “future” timestamp that is 1.7 trillion is milliseconds, and a date in 1970 that should be recent means the value was divided twice.</p>
<p>For anything exact, convert it. The arithmetic is not the hard part; remembering which unit a given system uses always is. Teams that write the unit into the column name (<code>created_at_s</code>, <code>expires_at_ms</code>) spend far less time debugging “why is this date in 1970”.</p>

<h2>Timestamps in URLs, logs and exports</h2>
<p>Log lines, CDN cache keys and analytics exports all lean on epoch values because they are cheap to sort and compare. When you read a log, the timestamp is usually seconds with fractional milliseconds (<code>1767225600.482</code>); the integer part is the second and the fraction is 482 ms. A cache key with a timestamp embedded also explains a class of bug that is easy to miss: two URLs that look identical can have different cache entries because one was built a second later.</p>
<p>When exporting data to a spreadsheet, resist the temptation to hand a raw ten-digit column to a colleague. Convert to ISO 8601 first so the column sorts as text and reads as a date, and keep the integer alongside it in a separate column if you still need machine precision. The same logic applies to CSV exports from a database: a formatted date is for people, a timestamp is for machines, and mixing the two in one column is how an import lands every record in 1970.</p>

<h2>Working with timestamps day to day</h2>
<p>Two supporting calculators save arithmetic mistakes. <a href="/tools/date-difference-calculator/">Date Difference Calculator</a> counts the days, hours and minutes between two dates, and <a href="/tools/age-calculator/">Age Calculator</a> turns a birth date into years, months and days. Both resolve time zones at the boundary for you, which is the part hand arithmetic gets wrong.</p>
<p>If you are new to the developer tools on the site, the <a href="/categories/developer-tools/">developer tools hub</a> lists the formatters, encoders and validators; our guide on <a href="/guides/how-to-decode-jwt/">decoding a JWT</a> shows the token case end to end, and <a href="/guides/days-between-two-dates/">days between two dates</a> covers date arithmetic without a timestamp at all.</p>
<p>One last habit: when you write a timestamp into a user-visible message, format it on the server with an explicit time zone and send both the timestamp and the string. Clients in different zones then show the same instant consistently, and support requests about “the wrong time” drop sharply.</p>
`,
  },

  {
    slug: 'barcode-generator-guide',
    title: 'How to Make a Code 128 Barcode (and When You Need EAN-13 Instead)',
    description: 'Generate a scannable Code 128 barcode from any text or number, download it as SVG or PNG, and learn which symbology your retail, shipping or inventory label actually needs.',
    cat: 'gen',
    tools: ['barcode-generator', 'qr-code-generator', 'resize-image', 'convert-image', 'compress-image', 'slug-generator'],
    date: '2027-01-01',
    updated: '2027-01-01',
    mins: 7,
    figures: [
      {
        id: 'compare', kind: 'compare', title: 'Code 128 or EAN-13?',
        head: ['Code 128', 'EAN-13'],
        rows: [
          ['Best for', 'Labels, inventory, shipping', 'Retail products at the till'],
          ['Characters', 'Any printable ASCII', '13 digits only'],
          ['Allowed length', '1 to about 40 characters', 'Always 13 digits'],
          ['Made by', 'This tool, free', 'GS1 licences the number range']
        ],
        caption: 'Code 128 carries arbitrary text for internal labels. Retail barcodes must be EAN-13 numbers issued through GS1.',
        alt: 'Comparison table of Code 128 and EAN-13 barcodes: Code 128 for internal labels and shipping, EAN-13 for retail products'
      },
      {
        id: 'sizes', kind: 'bars', title: 'Minimum print size by barcode length', unit: 'mm',
        items: [
          { label: '6 characters', value: 38 },
          { label: '12 characters', value: 46 },
          { label: '18 characters', value: 54 },
          { label: '24 characters', value: 62 }
        ],
        caption: 'As the payload gets longer the barcode gets wider. Print it smaller than roughly 80% of these figures and phone scanners start to fail.',
        alt: 'Bar chart of minimum barcode print widths: 6 characters need 38 millimetres, 12 need 46, 18 need 54 and 24 need 62'
      }
    ],
    sources: [
      ['GS1: barcode standards and guidance', 'https://www.gs1.org/standards/barcodes'],
      ['ISO/IEC 15417 — Code 128 barcode symbology', 'https://www.iso.org/standard/30097.html'],
      ['QR Code specification — ISO/IEC 18004', 'https://www.iso.org/standard/83370.html']
    ],
    faqs: [
      ['Can this tool create an EAN-13 barcode for a product I sell in shops?', 'No. It generates Code 128, which is an internal-use symbology. Retail barcodes must be EAN-13 with a number prefix issued by GS1 in your country, and shops will reject anything else.'],
      ['Should I download SVG or PNG?', 'SVG for labels you will print or resize — it stays sharp at any size. PNG is fine for a screen display or a quick preview, but scale it only in whole multiples so the bars stay crisp.'],
      ['Why does my barcode not scan?', 'Usually three things: the print is too small, the quiet zone at both ends was cropped, or the bars were stretched non-uniformly. Keep at least 10× the narrow bar width as white space on each side and never squash the image.'],
      ['What is the difference between a barcode and a QR code?', 'Code 128 stores 1D line data — fast, cheap and readable by any laser scanner. A QR code is 2D and can hold hundreds of characters plus a URL, which is why it is used on packaging and print ads rather than supermarket labels.'],
      ['Does the barcode contain hidden data or track anyone?', 'No. It encodes exactly the string you typed. The data never leaves your browser and nothing is stored or logged.']
    ],
    body: `
<p>A barcode is a simple bargain: the bars encode a string, the scanner reads it back in a few milliseconds, and the same symbol has been trusted by warehouses since the 1970s. What people usually get wrong is not the barcode itself but the choice of symbology, the print size and the quiet zone around it. This guide covers all three, using the free <a href="/tools/barcode-generator/">Code 128 barcode generator</a>.</p>

<h2>Code 128 in one minute</h2>
<p>Code 128 is a one-dimensional symbology that can encode any printable ASCII character — letters, digits, punctuation and spaces — with a checksum built into the symbol so a misread is rejected rather than silently accepted. That flexibility makes it the default for shipping labels, asset tags, library books, patient wristbands and any internal label where you want to encode something human-readable like <code>WH-A12-0042</code>.</p>
<p>Its limits matter too. Bars get wider as the payload lengthens, so a 30-character string produces a long barcode that will not fit on a small label. Keep payloads under about 20 characters when you can, and prefer short, structured codes such as a prefix plus a numeric ID rather than a sentence.</p>

<h2>Step by step: create a barcode</h2>
<ol>
<li>Open <a href="/tools/barcode-generator/">Barcode Generator</a>. Everything happens in your browser, so internal part numbers and customer references stay on your device.</li>
<li>Type or paste the value you want to encode. Printable ASCII only — letters, digits, spaces and everyday punctuation.</li>
<li>Adjust the size if you plan to print small. Check the live preview: the bars must stay sharp and evenly spaced.</li>
<li>Download the SVG for print work, or the PNG for anything on screen. The SVG is the better choice because it scales without blurring.</li>
<li>Before you print a run of labels, scan the printed proof with at least two different scanners, preferably including a phone camera app.</li>
</ol>
<p>If the value needs to be a link — a menu, a Wi-Fi setup page, a form — a QR code is the right symbol instead. Use the <a href="/tools/qr-code-generator/">QR Code Generator</a> for that, and keep the barcode for the kind of data a laser scanner reads: IDs, SKUs and ticket numbers.</p>

<!--art:compare-->

<h2>Choose the symbology that matches the job</h2>
<p>The symbol you pick must match the data and the reader:</p>
<table>
<thead><tr><th>Where the label is used</th><th>Symbology</th><th>Notes</th></tr></thead>
<tbody>
<tr><td>Retail product sold in shops</td><td>EAN-13 or UPC-A</td><td>Numbers issued by GS1; the last digit is a checksum</td></tr>
<tr><td>Shipping, warehouse, asset tags</td><td>Code 128</td><td>Any ASCII string, compact, includes a checksum</td></tr>
<tr><td>Legacy industrial systems</td><td>Code 39</td><td>Uppercase letters and digits only, larger symbol</td></tr>
<tr><td>Web link, menu, app install</td><td>QR code</td><td>2D, holds a URL and works from a phone camera</td></tr>
</tbody>
</table>
<p>The EAN-13 case is worth understanding. Its thirteen digits are not free-form: the first digits identify the GS1 member company, the last is a check digit derived from the previous twelve. GS1 allocates the prefixes for a fee, which is why you cannot invent a valid retail barcode at home — a shop's till will only accept numbers in the GS1 registry.</p>

<h2>Printing a barcode that actually scans</h2>
<p>Three parameters decide whether the printed symbol works:</p>
<ul>
<li><strong>Module size.</strong> The narrow bar has a minimum width. At 100% magnification in Code 128 that is about 0.25 mm; scanning reliably on a handheld scanner usually wants 0.33 mm or more. Shorten the payload rather than shrinking the bars.</li>
<li><strong>Quiet zone.</strong> Readers need blank space before the first bar and after the last, at least ten times the narrow bar width. A label printed to the edge of the paper fails for exactly this reason.</li>
<li><strong>Bar height.</strong> The standard suggests a height of at least 15% of the symbol length, or about 10 mm in practice. A stretched or squashed barcode loses the scan line speed it needs.</li>
</ul>
<p>Laser printers at 300 dpi handle this comfortably; thermal label printers at 203 dpi need a slightly shorter payload to stay inside their resolution. If you export a PNG, resize it only by whole-number multiples — a 3× enlargement keeps the bars sharp, a 130% enlargement introduces grey edges that confuse the reader, as explained in <a href="/guides/resize-image-without-blurring/">resizing without blurring</a>.</p>

<!--art:sizes-->

<h2>Structuring the value so the barcode stays useful</h2>
<p>The string you encode should survive being read by a person and by a machine. A good internal scheme is short, fixed-length where possible, and obviously not a guess: <code>WH-A12-0042</code> tells a warehouse worker the zone, the aisle and the item number, while <code>0000042</code> tells them nothing when the scanner is down. Avoid spaces at the beginning or end — most scanners pass them straight through and your lookup will miss — and avoid lower-case letters if you might ever print a Code 39 version of the same label, because Code 39 only encodes upper case.</p>
<p>Keep a single source of truth for the numbering. If the barcode is generated from a spreadsheet column, make that column the master and generate the label from it, instead of typing codes in two places. A duplicated code is far worse than a missing one: it silently points at the wrong item, and you only find out at inventory or at the till.</p>

<h2>Batching and label sheets</h2>
<p>For a sheet of labels, generate the SVGs once and place them in a document or a print template. Each label gets its own symbol plus the human-readable text underneath — the text matters more than people expect, because a scanner dies and someone still has to type the code. For image-heavy documents you can shrink the page again with <a href="/tools/compress-image/">Compress Image</a> after the labels are placed.</p>
<p>Keep the source SVGs in a folder named after the batch. When a number changes you regenerate one file instead of rebuilding the whole sheet, and when you need a different format for a print shop, <a href="/tools/convert-image/">Convert Image</a> handles SVG to PNG or PDF-friendly output.</p>

<h2>Scanning quirks that are not the barcode's fault</h2>
<p>When a freshly printed label refuses to scan, the fault is usually in the reader or the label stock rather than the symbol. Two cheap tests identify it: try a phone camera app as well as the handheld scanner, and try scanning a label you have printed on plain A4 instead of the adhesive stock. If the plain paper works, the label printer's resolution or darkness setting is the problem; if the phone reads it and the scanner does not, the scanner's configuration for that symbology is switched off or its scan line is too slow for the symbol's height.</p>
<p>Glossy thermal labels also reflect in a way that washes out a low-contrast print. Increasing contrast rather than size is often the fix: black bars on a white background with no grey in between. If you are converting a PNG export into a label sheet, check that the image has not been re-compressed with heavy JPEG artefacts — a barcode is high-frequency detail and the first thing a lossy codec mangles.</p>

<h2>Where barcodes stop being sensible</h2>
<p>If your data is longer than about twenty characters, or contains a URL, a QR code is a better fit. If your data must be read by a supermarket till, you need GS1 licensing. If the label will be photographed in poor light, 2D codes tolerate blur far better than 1D bars. Otherwise, Code 128 is the fastest, cheapest thing to print — and the <a href="/categories/generators/">generators hub</a> has QR codes, UUIDs, passwords and more for the rest of the workflow.</p>
`,
  },

  {
    slug: 'aspect-ratio-calculator-guide',
    title: 'Aspect Ratio Calculator: Resize Without Stretching (16:9, 4:5, 1:1)',
    description: 'Work out the exact width or height for any aspect ratio, avoid squashed images and letterboxed video, and learn the ratios every platform expects.',
    cat: 'calc',
    tools: ['aspect-ratio-calculator', 'resize-image', 'crop-image', 'convert-image', 'compress-image', 'circle-crop-image'],
    date: '2027-01-01',
    updated: '2027-01-01',
    mins: 7,
    figures: [
      {
        id: 'compare', kind: 'compare', title: 'Common ratios and where they belong',
        head: ['Ratio', 'Width × height'],
        rows: [
          ['16:9 video', '1920 × 1080'],
          ['1:1 square', '1080 × 1080'],
          ['4:5 portrait post', '1080 × 1350'],
          ['9:16 story, reel', '1080 × 1920'],
          ['1.91:1 link preview', '1200 × 630']
        ],
        caption: 'The width is almost always 1080 or 1200 pixels. Get the ratio right and the platform will not crop your subject.',
        alt: 'Table of common aspect ratios with pixel sizes: 16 to 9 is 1920 by 1080, 1 to 1 is 1080 by 1080, 4 to 5 is 1080 by 1350, 9 to 16 is 1080 by 1920'
      },
      {
        id: 'sizes', kind: 'bars', title: 'Same 16:9 ratio, different resolutions', unit: 'pixels wide',
        items: [
          { label: '720p', value: 1280 },
          { label: '1080p', value: 1920 },
          { label: '1440p', value: 2560 },
          { label: '4K UHD', value: 3840 }
        ],
        caption: 'Resolution is the pixel count; ratio is the shape. Changing resolution keeps the shape, which is what the calculator solves.',
        alt: 'Bar chart of 16 to 9 resolutions: 1280, 1920, 2560 and 3840 pixels wide'
      }
    ],
    sources: [
      ['Aspect ratio (image) — Wikipedia', 'https://en.wikipedia.org/wiki/Aspect_ratio_(image)'],
      ['YouTube: video aspect ratio and resolution guidance', 'https://support.google.com/youtube/answer/6375112'],
      ['Facebook: sharing image best practices (1200 × 630)', 'https://developers.facebook.com/docs/sharing/webmasters/images/'],
      ['Web.dev — media and image best practices', 'https://web.dev/articles/choose-the-right-image-format']
    ],
    faqs: [
      ['How do I calculate a missing width or height?', 'Divide the ratio into a fraction. For 16:9 at a height of 1080, the width is 1080 × 16 ÷ 9 = 1920. For 4:5 at a width of 1080, the height is 1080 × 5 ÷ 4 = 1350.'],
      ['What happens if I just stretch an image to the new size?', 'It distorts. Faces get wider, circles become ovals and text looks wrong. Resize proportionally and crop the leftover, or pad the edges with a blur or a solid colour.'],
      ['Which ratio should I post on Instagram in 2027?', 'Square 1:1 and portrait 4:5 occupy the most feed space; 9:16 is for stories and reels. Upload at 1080 pixels wide so the platform does not have to upscale.'],
      ['Why does my 1200 × 630 link preview get cropped?', 'Some platforms crop to 1.91:1 and others prefer square. Keep important content in the centre and leave about 100 pixels of margin on every side.'],
      ['Is the calculator free to use offline?', 'Yes. It runs in your browser with no upload and works after the page has loaded once.']
    ],
    body: `
<p>Aspect ratio is the reason your portrait photo became a squashed pancake when you dragged the corner of its bounding box, and the reason a logo looks stretched on one platform and clipped on another. It is also trivially easy to get right once you know the two or three ratios that matter — and how to solve for the missing dimension without a spreadsheet.</p>

<h2>What an aspect ratio is</h2>
<p>An aspect ratio is width divided by height, written as a pair such as 16:9 or 4:5. It is independent of resolution: 1280 × 720, 1920 × 1080 and 3840 × 2160 are all 16:9. Changing the resolution changes how many pixels exist; the ratio decides the shape, and the shape is what determines whether an image fits a slot without cropping or distortion.</p>
<p>Two ratios that describe the same shape can look different because the numbers have been simplified. 1920:1080 and 16:9 are the same ratio; the calculator reduces to the smallest whole numbers so you can recognise it. 1200:630 reduces to roughly 1.9:1, which is the “link preview” ratio used by most social platforms.</p>

<h2>Solving for a missing dimension</h2>
<p>The arithmetic is one line once you have the ratio as a fraction:</p>
<ul>
<li><strong>Width known, height missing:</strong> height = width × (ratio height ÷ ratio width). For 16:9 at 1280 wide: 1280 × 9 ÷ 16 = 720.</li>
<li><strong>Height known, width missing:</strong> width = height × (ratio width ÷ ratio height). For 9:16 at 1920 high: 1920 × 9 ÷ 16 = 1080.</li>
<li><strong>Fitting inside a box:</strong> compute both candidates and take the smaller one, so neither dimension overflows.</li>
</ul>
<p>The rounding matters more than it looks. Video encoders often require even dimensions, so if a calculation lands on 731, round to 730 or 732 — an odd number in an H.264 stream can fail to encode or produce a broken frame.</p>

<h2>Step by step: use the aspect ratio calculator</h2>
<ol>
<li>Open <a href="/tools/aspect-ratio-calculator/">Aspect Ratio Calculator</a>. Everything is computed locally, so unreleased artwork stays on your device.</li>
<li>Pick a preset ratio (16:9, 4:3, 1:1, 4:5, 9:16) or type a custom one.</li>
<li>Enter the width you need. The calculator returns the matching height, and vice versa.</li>
<li>Use the resulting numbers in <a href="/tools/resize-image/">Resize Image</a> to resize proportionally, or in your video project's export settings.</li>
<li>If the target slot has a different ratio, crop with <a href="/tools/crop-image/">Crop Image</a> rather than stretching. The calculator tells you how much you will trim.</li>
</ol>

<!--art:compare-->

<h2>The ratios that actually come up</h2>
<p>Most work happens in six ratios. Learn these and the rest are arithmetic:</p>
<ul>
<li><strong>16:9</strong> — video, YouTube, presentations, desktop hero images. 1920 × 1080 is the safe default.</li>
<li><strong>4:3</strong> — older video, tablets, cameras, slide decks in some organisations. Still common in PDF embeds.</li>
<li><strong>1:1</strong> — product photos, profile images, square social posts. 1080 × 1080 is the smallest sensible size.</li>
<li><strong>4:5</strong> — portrait social posts. It takes more vertical space in a feed than a square, which is why it converts better.</li>
<li><strong>9:16</strong> — stories, reels, shorts. 1080 × 1920; the top and bottom ~250 pixels are often covered by interface chrome.</li>
<li><strong>1.91:1</strong> — link previews: 1200 × 630 is the industry standard for Open Graph images.</li>
</ul>
<p>When you build a link preview from scratch, the guide on <a href="/guides/open-graph-cards-that-get-clicks/">Open Graph cards that get clicks</a> covers text sizing and safe areas, and <a href="/tools/convert-image/">Convert Image</a> gets the file into the right format before upload.</p>

<h2>Safe areas: where the interface covers your image</h2>
<p>Ratio alone does not guarantee that the important part survives. Social platforms draw their own controls over the image: a profile badge on a story, a caption block on a reel, a timestamp on a video thumbnail. On a 9:16 story the top and bottom 250 pixels are routinely covered, which is why a portrait photo with the subject's face near the top edge looks fine in an editor and wrong after posting. Keep the subject within the middle 60% of the frame and treat the edges as sacrificial.</p>
<p>The same rule applies to link previews. A 1200 × 630 image is cropped differently by different platforms, so the logo and headline belong in the centre with a margin of roughly 100 pixels on every side. When you build the card in a design tool, turn on a guide layer at that inset rather than trusting the full-bleed view.</p>

<h2>Cropping versus letterboxing versus stretching</h2>
<p>When the source and the target do not match, you have three options and only one of them is unacceptable:</p>
<ul>
<li><strong>Stretch</strong> — always wrong. It distorts content and is immediately visible on faces, logos and text.</li>
<li><strong>Crop</strong> — removes pixels from the edges. Great for photos where the subject is centred; dangerous for screenshots and slides where content reaches the edges.</li>
<li><strong>Pad or letterbox</strong> — adds bars or a blurred copy of the image. Preserves everything, at the cost of some empty area. For video, blurred padding reads as intentional; black bars look dated.</li>
</ul>
<p>For a square crop with a circular mask — avatars, badges, product vignettes — the <a href="/guides/circle-crop-image-guide/">circle crop guide</a> covers the workflow, and <a href="/guides/resize-image-without-blurring/">resizing without blurring</a> explains how to upscale cleanly when the source is smaller than the target.</p>

<!--art:sizes-->

<h2>Pixel density, retina screens and why your “sharp” image is soft</h2>
<p>A CSS layout asks for an image of 600 pixels wide, but a phone with a device pixel ratio of 3 needs 1800 real pixels to look sharp. The ratio of the design does not change; the number of pixels does. That is why export settings should be based on the largest slot size times the highest pixel ratio you care about — often 2× on desktop and 3× on mobile. Anything above that is wasted bytes, and the file grows quadratically: a 6× larger area is 36× the pixels.</p>
<p>Compression then brings the size back down. <a href="/tools/compress-image/">Compress Image</a> shrinks a 2000-pixel hero photo by 60–80% with no visible difference at normal zoom, and the <a href="/guides/compress-images-without-losing-quality/">image compression guide</a> explains which quality setting to pick.</p>

<h2>Aspect ratio in CSS and video pipelines</h2>
<p>On the web, the ratio is declared in CSS rather than baked into pixels, and doing that well prevents the layout jump that hurts both users and Core Web Vitals. The modern syntax is one line: <code>aspect-ratio: 16 / 9</code> on the container, with the image inside set to <code>object-fit: cover</code> for a crop or <code>object-fit: contain</code> for a letterbox. The older padding-top hack — a wrapper with <code>padding-top: 56.25%</code> for 16:9 — does the same thing for browsers that predate the property, and 56.25 is simply 9 divided by 16 times 100.</p>
<p>Video pipelines have the same arithmetic at the export step. Most editors let you set the canvas to a ratio and then decide per clip whether to scale to fill or fit. Choosing fit for a 4:3 clip inside a 16:9 canvas adds black bars; choosing fill crops the top and bottom. Neither is wrong, but decide deliberately — a talking-head clip usually survives a fill crop, a screen recording usually does not.</p>

<h2>Adding it all up</h2>
<p>Set the ratio first, pick a resolution from the ratio, then compress. That order avoids the classic mistake of compressing an image and then realising the ratio was wrong and starting again. When you are done, the <a href="/categories/calculators/">calculators hub</a> has the other measurement tools — percentages, discounts, dates and unit conversions — and <a href="/tools/circle-crop-image/">Circle Crop Image</a> handles the round avatar case.</p>
`,
  },

  {
    slug: 'watermark-photos-free',
    title: 'How to Watermark Photos Free (Without Ruining Them)',
    description: 'Add a readable text watermark to any photo in your browser: where to place it, what size and opacity to use, and why a watermark is not the same as copyright protection.',
    cat: 'image',
    tools: ['watermark-image', 'compress-image', 'resize-image', 'crop-image', 'blur-image', 'remove-exif-metadata'],
    date: '2027-01-01',
    updated: '2027-01-01',
    mins: 7,
    figures: [
      {
        id: 'compare', kind: 'compare', title: 'What each protection actually does',
        head: ['Watermark', 'Metadata (EXIF)'],
        rows: [
          ['Survives a screenshot', 'Yes', 'No'],
          ['Survives re-saving the image', 'Yes, it is in the pixels', 'No, most tools strip it'],
          ['Visible on the photo', 'Always', 'Never'],
          ['Good for', 'Credit and deterrence', 'Camera info, dates']
        ],
        caption: 'A watermark is baked into the pixels; EXIF is just metadata that any re-save can drop. They solve different problems.',
        alt: 'Comparison of watermarks and EXIF metadata: watermarks survive re-saving and screenshots, EXIF is stripped by most tools'
      },
      {
        id: 'sizes', kind: 'bars', title: 'Watermark opacity by background', unit: '%',
        items: [
          { label: 'Busy outdoor photo', value: 70 },
          { label: 'Portrait, plain background', value: 55 },
          { label: 'Product on white', value: 40 },
          { label: 'Subtle corner credit', value: 30 }
        ],
        caption: 'Use the lowest opacity that is still legible. A watermark that hides the subject defeats the point of publishing the photo.',
        alt: 'Bar chart of suggested watermark opacity by background type: 70 percent for busy photos, 55 for portraits, 40 for product shots, 30 for subtle corner credits'
      }
    ],
    sources: [
      ['U.S. Copyright Office — fair use and registration', 'https://www.copyright.gov/'],
      ['CIPA DC-008: Exif standard for digital cameras', 'https://www.cipa.jp/std/documents/download_e.html?DC-008-Translation-2023-E'],
      ['W3C: images and accessibility (alt text)', 'https://www.w3.org/WAI/tutorials/images/']
    ],
    faqs: [
      ['Does adding a watermark legally protect my photo?', 'A watermark discourages copying and makes provenance visible, but copyright protection comes from owning the work and being able to prove it. Registering the work or keeping raw files and timestamps is what makes enforcement possible.'],
      ['Can someone remove a watermark?', 'A visible watermark over a detailed area is hard to remove cleanly; a small corner mark is easy to crop out. If the image matters commercially, keep the original offline and publish a lower-resolution version.'],
      ['What size should the watermark text be?', 'A common starting point is 4–6% of the image width for a corner credit, or about 8% for a centre mark. The tool accepts a pixel value: for a 2000-pixel-wide photo, 42 pixels is a good first try.'],
      ['Does the tool remove camera metadata too?', 'No — it only draws the watermark and saves a new PNG, which drops most metadata in the process. If you want to strip EXIF deliberately, use Remove EXIF Metadata.'],
      ['Why is my output always a PNG?', 'Drawing text onto the image and saving as PNG keeps the text edges crisp and avoids a second round of lossy compression. Convert to JPEG afterwards with Compress Image when you need a smaller file.']
    ],
    body: `
<p>Watermarking is the oldest trick for keeping your name attached to a photo once it escapes your hands. Done well, it is a three-second job: pick the text, put it somewhere intentional, choose an opacity that survives a re-upload without covering the subject. Done badly, it is a giant diagonal sentence across a face or a tiny mark cropped off by the first re-poster. Here is how to get the second result.</p>

<h2>What a watermark is — and is not</h2>
<p>A watermark is content baked into the pixels. It travels with the image through screenshots, saves and re-uploads, which is why it is useful for credit and for deterring casual use. It is not a lock: anything visible can theoretically be painted out, and a small corner mark is often cropped by accident when a page re-frames the image.</p>
<p>That distinction explains the usual advice — publish a smaller version than the original and keep the full-resolution file on your own disk. The watermark says “this is mine”; the resolution loss means nobody can use the file for a large print anyway. If you want to remove camera details before sharing, our guide on <a href="/guides/exif-metadata-privacy/">EXIF metadata and privacy</a> covers what a photo reveals about you and how to strip it with <a href="/tools/remove-exif-metadata/">Remove EXIF Metadata</a>.</p>

<h2>Step by step: add a watermark</h2>
<ol>
<li>Open <a href="/tools/watermark-image/">Watermark Image</a>. The photo is processed in your browser, so it is never uploaded to a server.</li>
<li>Choose the photo. The original resolution is preserved, so a 4000-pixel photo stays 4000 pixels.</li>
<li>Type the watermark text — a name, a domain, an Instagram handle from this year. Keep it short enough to read at thumbnail size.</li>
<li>Pick the position. Bottom right is the convention for credit; centre is for proof copies; top left survives most cropping and interface overlays.</li>
<li>Set the font size and the opacity, then press Apply. Start around 42 pixels and 60% for a 2000-pixel-wide photo and adjust from there.</li>
<li>Download the PNG. If you need a smaller file for a website, run it through <a href="/tools/compress-image/">Compress Image</a> next.</li>
</ol>

<!--art:compare-->

<h2>Position: where the mark should live</h2>
<p>The position decides whether the watermark survives being reused:</p>
<ul>
<li><strong>Bottom right</strong> — the professional default. Recognised as a credit, rarely covers important content, and reads naturally in a feed.</li>
<li><strong>Center</strong> — strongest deterrent for proof copies and client previews, because it cannot be cropped without destroying the image. Use a lower opacity so it does not obscure the subject.</li>
<li><strong>Top left</strong> — the most crop-resistant corner; some platforms overlay controls on the top right and bottom, so top left is the one that stays visible.</li>
<li><strong>Bottom left</strong> — good for a website address since it reads as a caption line.</li>
</ul>
<p>Wherever you place it, leave a margin. Text flush against the edge feels like a mistake and gets trimmed by rounded-corner crops on some platforms.</p>

<h2>Size and opacity: the two numbers that decide if it looks amateur</h2>
<p>Work from the image width. For a corner credit, 4–6% of the width is readable without shouting: 42 pixels on a 1000-pixel image, 84 pixels on a 2000-pixel image. For a centre mark, up to about 8%. Below 3% the text disappears when the image is scaled down in a feed or a gallery thumbnail.</p>
<p>Opacity is about contrast with the content underneath. Busy outdoor shots can take 70%; a portrait with a plain background starts around 55%; a product shot on white can go as low as 40% because the text has nothing to fight. The tool draws a subtle dark shadow behind the text, which is what keeps a white mark readable over bright skies and white paper without needing a solid background box.</p>

<!--art:sizes-->

<h2>Choosing the words</h2>
<p>The content of the watermark matters as much as its placement. A bare web address is unambiguous and survives search; a studio name works if it is already recognisable; a social handle dates quickly when you change it. Avoid adding the year unless you want anyone reusing the photo to be able to claim the image is old, and avoid a long URL with a query string because it becomes unreadable at small sizes. If you want two pieces of information — name and domain — pick one for the watermark and put the other in the image description where it is read by search engines and screen readers rather than drawn onto the picture.</p>
<p>It is worth deciding whether the mark is a credit or a deterrent, because the two designs are different. A credit is small, quiet and best in a corner with an opening left for cropping. A deterrent is larger, centred and slightly more opaque, and it is what you use for proofs and previews you do not want anyone printing.</p>

<h2>Batch workflows</h2>
<p>For a set of photos — a portfolio, a product catalogue, a wedding album proof — work in a consistent order: watermark first at full resolution, then resize for the specific destination, then compress. Resizing before watermarking makes the text size inconsistent between images, because the same pixel value is a different proportion of a 4000-pixel and a 1200-pixel photo.</p>
<p>Keep the watermarked masters in one folder and the web versions in another. When you need a new resolution, export again from the master with <a href="/tools/resize-image/">Resize Image</a> rather than upscaling a compressed copy. If part of the photo needs hiding — a house number, a badge, a face — <a href="/tools/blur-image/">Blur Image</a> does that before the watermark goes on, and <a href="/tools/crop-image/">Crop Image</a> trims framing issues at the same stage.</p>

<h2>What to do when the mark gets cropped off</h2>
<p>If you find your image reused without the watermark, the workable response is practical rather than legal: publish a version with the mark closer to the centre and a lower resolution so the copy is not useful for print. For images that matter commercially, a centre mark at 40–50% opacity is the only version that survives a crop, and a 1000-pixel-wide export discourages large reproduction without spoiling the image for someone who follows your link.</p>
<p>It is also worth knowing what happens to the EXIF block. Drawing text onto a canvas and saving a new PNG drops most camera metadata — orientation, GPS coordinates, camera serial number — which is a side benefit if you were worried about location leaks. The original file on your disk still has the metadata, so clean that copy separately with <a href="/tools/remove-exif-metadata/">Remove EXIF Metadata</a> before you send it to a client.</p>

<h2>Watermarks in context: social, stock and client work</h2>
<p>One practical detail people miss: the watermark is drawn at the resolution of the image, so it will look proportionally smaller once a platform scales the photo down in a grid. Check the result in a thumbnail view before publishing, and if the text disappears, increase the pixel size rather than the opacity.</p>
<p>On social platforms, a small, consistent mark in the same place on every post becomes recognisable faster than a large one that moves around. For stock and client previews, a centre mark at 40–50% opacity is the norm; deliver the clean file after payment. For anything you might need to prove authorship of, keep the raw camera file and note the date — that record is worth more than any mark you draw.</p>
<p>If you are also sharing the image on a web page, remember alt text: the <a href="/guides/web-design-launch-checklist/">web design launch checklist</a> covers image accessibility, and the <a href="/categories/image-tools/">image tools hub</a> has compression, conversion and cropping covered end to end.</p>
`,
  }
];
