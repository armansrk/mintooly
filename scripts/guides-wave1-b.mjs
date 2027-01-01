/* Wave 1 — new guides, batch B (image + developer). */
export const GUIDES_B = [
  {
    slug: 'exif-metadata-privacy',
    title: 'What Your Photos Tell Strangers: EXIF Metadata and How to Strip It',
    description: 'GPS coordinates, camera serial numbers and timestamps hide inside ordinary photos. Here is what to look for and how to remove it.',
    cat: 'image',
    tools: ['remove-exif-metadata', 'resize-image-to-kb', 'compress-image', 'blur-image'],
    date: '2027-01-01',
    mins: 6,
    body: `
<p>A photo is not just pixels. Most images taken with a phone or a camera carry a hidden block of metadata called EXIF: the device model, the exact time the shutter fired, sometimes the lens and serial number, and — if location was enabled — the GPS coordinates, accurate to within a few metres. People post a photo of a chair they are selling and publish the floor plan of their home. This guide shows what is in there, how to check a file, and how to remove it without wrecking the image.</p>
<h2>What EXIF can contain</h2>
<ul>
<li><strong>Location</strong> — latitude and longitude, often with altitude and direction. On a phone this is the big one: it identifies a building, not just a city.</li>
<li><strong>Time</strong> — the original capture time and a “date digitised” field, accurate to the second.</li>
<li><strong>Device</strong> — make, model, lens, and in some camera formats a serial number.</li>
<li><strong>Settings</strong> — exposure time, aperture, ISO, focal length, whether a flash fired.</li>
<li><strong>Software trail</strong> — editing applications that touched the file and the order in which they did.</li>
<li><strong>Thumbnails</strong> — many images embed a small preview JPEG that survives even if the main image is edited.</li>
</ul>
<p>For social uploads this matters in two ways. First, details you did not intend to share can be extracted before the platform strips them. Second, an edit that covers something in the picture — a blurred faces photo, a covered document — can be defeated if a thumbnail or a second copy still exists inside the file.</p>
<h2>Check a photo before you know what to remove</h2>
<p>Open <a href="/tools/remove-exif-metadata/">EXIF Viewer &amp; Metadata Remover</a> and drop an image in. It lists the metadata it finds — camera, capture time, GPS — in plain language, so you can see exactly what a stranger would see. If the file is a screenshot or an image that has already been through a chat app, the list may be nearly empty; chat apps and social platforms often strip metadata when they re-encode. That is not a guarantee for the original on your disk, which still carries everything.</p>
<h2>Remove it without losing quality</h2>
<ol>
<li>Open <a href="/tools/remove-exif-metadata/">EXIF Viewer &amp; Metadata Remover</a>.</li>
<li>Select the photo and check the metadata panel. Pay attention to GPS — that is the field that reveals where you are.</li>
<li>Run the removal and download the cleaned file. The tool strips the metadata block without re-encoding the pixels, so the image you get back is bit-for-bit the same picture, minus the hidden block.</li>
<li>Re-open the cleaned file to confirm the metadata is gone. A second pass on the download is the quickest sanity check.</li>
</ol>
<p>Re-encoding the image also removes metadata, because encoders generally do not copy the old block. That is what happens when you run a photo through <a href="/tools/resize-image-to-kb/">Resize Image to KB</a> or <a href="/tools/compress-image/">Compress Image</a> — but you have paid with quality. Stripping metadata on its own keeps the original pixels, which matters for photos you also want to keep.</p>
<h2>When a strip is not enough</h2>
<p>Metadata is one leak. The image itself can leak the rest:</p>
<ul>
<li><strong>Reflections and background.</strong> A photo of an ID card on a desk shows the address on a letter beside it.</li>
<li><strong>Screen glare.</strong> A photo of a monitor often contains readable email and file names.</li>
<li><strong>Blurred regions.</strong> Before publishing, blur the sensitive area with <a href="/tools/blur-image/">Blur Image</a> and check the result at 100% — a light blur over large text can still be read.</li>
<li><strong>File names.</strong> <code>IMG_20270104_142233.jpg</code> tells anyone the date and time of the capture. Rename before sending.</li>
</ul>
<p>Blurring the pixels and stripping the metadata together is the standard for sharing documents and identity photos. If you need to remove a region from a PDF rather than a photo, that is a different job — see <a href="/guides/redact-a-pdf-properly/">how to redact a PDF properly</a>.</p>
<h2>Who should strip metadata, and when</h2>
<ul>
<li><strong>Freelancers</strong> sending portfolio photos, product shots or design previews to clients — the extra data is noise at best, a leak at worst.</li>
<li><strong>People selling or renting</strong> on classifieds: post the photo of the room, not the coordinates of the room.</li>
<li><strong>Students and researchers</strong> submitting field photos or lab images: capture time and device details are rarely wanted in a submission.</li>
<li><strong>Anyone sharing screenshots</strong> of documents, messages or invoices, where the metadata includes the device and the edit history.</li>
</ul>
<p>There are cases where you want to <em>keep</em> metadata deliberately: professional photographers whose contracts require the copyright and attribution fields, or archival images where capture time matters. If you are in that group, note that stripping is all-or-nothing with most tools — keep an untrimmed master copy separately.</p>
<h2>Common mistakes</h2>
<ul>
<li><strong>Assuming “it is just a photo of a wall”.</strong> If location is on, the wall has an address.</li>
<li><strong>Blurring but not stripping.</strong> The metadata survives a crop and a blur in many editors.</li>
<li><strong>Stripping the copy you keep.</strong> Work on a copy; keep the original with metadata in a private archive if you might need it later.</li>
<li><strong>Trusting a chat app to strip it.</strong> “Sent as a document” usually preserves the original file, metadata included.</li>
<li><strong>Using an online metadata remover.</strong> You would be uploading the private image — with the very metadata you are trying to remove — to a server. Do it locally.</li>
</ul>
<h2>Privacy note</h2>
<p>Both the viewer and the remover run entirely in your browser: the file is read with JavaScript on your device, the metadata block is parsed and stripped there, and the clean image is written straight to your downloads. No upload, no account, works offline.</p>
<h2>Quick checklist</h2>
<ul>
<li>Open the file in the EXIF tool and read what is in it.</li>
<li>Note the GPS field — that is the priority.</li>
<li>Strip metadata without re-encoding to keep full quality.</li>
<li>Blur anything sensitive in the pixels themselves.</li>
<li>Rename the file if the name contains a date or location.</li>
</ul>`,
    faqs: [
      ['Does removing EXIF reduce image quality?', 'Not in this tool. It strips the metadata block without re-encoding the picture, so the pixels are unchanged. Resizing or re-compressing the image would also remove metadata, but at the cost of quality.'],
      ['What metadata do phone photos usually contain?', 'Typically the device model, capture date and time, exposure settings and — when location services are enabled — GPS coordinates. Some formats also store a thumbnail and software history.'],
      ['Is it enough to blur part of a photo before sharing it?', 'Blur the sensitive area and strip the metadata as well. Files often carry GPS and timestamps that survive editing, and a light blur can leave large text readable.'],
      ['Does the tool upload my image?', 'No. The viewer and remover work on your device inside the browser tab, so private photos never leave your computer.']
    ]
  },
  {
    slug: 'passport-photo-at-home',
    title: 'How to Make a Passport or Visa Photo at Home',
    description: 'Crop a portrait to a standard document size at 300 dpi, print a 6×4 sheet, and avoid the mistakes that get photos rejected.',
    cat: 'image',
    tools: ['passport-photo-maker', 'remove-exif-metadata', 'resize-image-to-kb', 'crop-image'],
    date: '2027-01-01',
    mins: 6,
    body: `
<p>Passport and visa photos are one of the few places where a millimetre of cropping matters. Studios get it right because they work from a fixed spec; you can do the same at home with a decent portrait photo and the right crop. This guide covers how to produce a photo at the correct size and resolution, how to print a sheet of copies, and where the rules come from — so you can check the current requirements for your own document rather than trusting a blog post.</p>
<h2>What actually makes a compliant photo</h2>
<p>Every authority publishes its own requirements, and they change. Two facts are stable across almost all of them:</p>
<ul>
<li><strong>The physical size and the aspect ratio.</strong> A US passport photo is square; most European, Asian and Commonwealth documents are a taller rectangle. The wrong ratio is rejected before anyone looks at your face.</li>
<li><strong>The head size relative to the frame.</strong> Usually a specific fraction of the photo height, with a margin above the crown. A full-body photo cropped down will not match.</li>
</ul>
<p>Beyond geometry come the rules that depend on the country and the document: plain background colour, no glasses in many places, neutral expression, how recent the photo must be. Check those on the official page of the authority you are applying to — it takes a minute and is the only reliable source.</p>
<h2>Take the source photo properly</h2>
<p>The tool crops what you give it, so the quality of the crop depends on the source. Before opening anything:</p>
<ul>
<li>Stand against a plain, evenly lit wall. Avoid a window on one side of the face — uneven light is the usual reason a home photo looks amateur.</li>
<li>Hold the phone at eye level, a little further back than a selfie, so the face is not distorted by a wide-angle lens.</li>
<li>Shoot from a little above and keep the head straight. Both shoulders visible.</li>
<li>Use the highest resolution your camera has. A photo with a 600-pixel head cannot be enlarged to 300 dpi without looking soft.</li>
</ul>
<h2>Step by step with Passport Photo Maker</h2>
<ol>
<li>Open <a href="/tools/passport-photo-maker/">Passport Photo Maker</a> and choose the portrait.</li>
<li>Select the specification you need from the list — for example United States (2×2 in / 51×51 mm), EU and Schengen (35×45 mm), United Kingdom (35×45 mm), Canada (50×70 mm), Australia, Japan, China or India. Each option is rendered at 300 dpi, so the pixel dimensions are shown under the preview.</li>
<li>Use the <strong>Zoom</strong> slider to fit the head to the frame, then <strong>Move horizontally</strong> and <strong>Move vertically</strong> to centre it. The tool always covers the frame, so you will never get white bands at the edges.</li>
<li>Check the preview: head centred, a small margin above the hair, chin comfortably inside the bottom of the frame, both shoulders level.</li>
<li>Download two files: the single photo at the exact size, and a <strong>6×4 inch print sheet</strong> with as many copies as fit, ready to print at a photo lab or on a home printer at 100% scale.</li>
</ol>
<h2>Printing the sheet correctly</h2>
<p>A 6×4 inch (10×15 cm) print is the standard photo-lab size and the easiest way to get several copies from one file. Two things go wrong with home printing:</p>
<ul>
<li><strong>“Fit to page” scaling.</strong> The printer driver shrinks the image to fit margins, and a 35×45&nbsp;mm photo becomes 34&nbsp;mm. Choose “actual size” or “100%” in the print dialog, and verify the head height with a ruler on the first print.</li>
<li><strong>Matte paper glare.</strong> Glossy paper photographed under flash can look like a reflection. Matte or semi-gloss shows less glare.</li>
</ul>
<p>If a lab asks for a single photo instead of a sheet, hand them the single-size file — it already carries the 300 dpi metadata for the physical dimensions shown under the preview.</p>
<h2>Common mistakes</h2>
<ul>
<li><strong>Cropping a group photo.</strong> The resolution is not there, and the shoulders angle is wrong.</li>
<li><strong>Using a filter or beauty mode.</strong> Filters change skin tone and are often rejected automatically.</li>
<li><strong>Leaving the shadow on the wall behind you.</strong> A second light on the other side, even a phone torch bounced off a wall, removes it.</li>
<li><strong>Picking the wrong spec from the dropdown.</strong> Check the authority’s page for the exact millimetre size you need before you pick.</li>
<li><strong>Sending the full-resolution original with GPS metadata.</strong> Strip the location data first with <a href="/tools/remove-exif-metadata/">EXIF Viewer &amp; Metadata Remover</a>.</li>
<li><strong>Shrinking to an arbitrary KB limit.</strong> If the upload portal insists on a maximum file size, use <a href="/tools/resize-image-to-kb/">Resize Image to KB</a> after you have the right dimensions, and keep the print sheet at full quality.</li>
<li><strong>Not checking the upload preview.</strong> Some portals crop the image to their own square; look at the preview before submitting.</li>
</ul>
<h2>Privacy</h2>
<p>A portrait plus your name is exactly the kind of file that should not be uploaded to a photo website. <a href="/tools/passport-photo-maker/">Passport Photo Maker</a> loads the image into a canvas in your browser, renders the crop locally at 300 dpi and builds the print sheet on your device. Nothing is transmitted, and both downloads are generated in the tab. The whole thing also works offline after the page loads — handy if you are working with a connection you do not trust.</p>
<h2>Quick checklist</h2>
<ul>
<li>Plain wall, even light, eye-level camera, head straight.</li>
<li>Pick the exact specification the authority publishes.</li>
<li>Centre the head and leave a small margin above the crown.</li>
<li>Download the single photo and the 6×4 print sheet.</li>
<li>Print at 100% and measure the print before sending.</li>
<li>Strip metadata and, if required, hit the upload size limit.</li>
</ul>`,
    faqs: [
      ['What size should a passport photo be?', 'It depends on the document: the United States uses a 2×2 inch (51×51 mm) photo, while the EU, UK, Australia, Japan and India commonly ask for 35×45 mm, and Canada 50×70 mm. Always check the exact size on the authority’s own site before you crop.'],
      ['What resolution does the tool produce?', 'Each size is rendered at 300 dpi, which is the usual requirement for printed identity photos. The exact pixel dimensions are shown under the preview.'],
      ['Can I get several copies from one photo?', 'Yes. The tool produces a 6×4 inch print sheet that packs as many copies as fit, so one photo-lab print gives you multiple photos.'],
      ['Is my photo uploaded to a server?', 'No. The crop, the resize and the print sheet are all rendered in your browser on your device.']
    ]
  },
  {
    slug: 'minify-html-css-js',
    title: 'Minifying HTML, CSS and JavaScript: What It Saves and Where It Breaks',
    description: 'When shrinking source files is worth it, what safe whitespace removal does, and the mistakes that turn a working page into a blank screen.',
    cat: 'dev',
    tools: ['html-minifier', 'css-minifier', 'js-minifier', 'svg-optimizer'],
    date: '2027-01-01',
    mins: 6,
    body: `
<p>“Minify your assets” is standard advice, and it is often applied by pasting code into an online minifier, copying the output back and shipping. That works most of the time — until it does not, and a broken site is debugged for an hour because a comment was removed or a space mattered. This guide explains what minification actually removes, what a conservative browser minifier will and will not do, and how to check the result before you deploy.</p>
<h2>What minification is, in one paragraph</h2>
<p>HTML, CSS and JavaScript are text meant for humans and can be shipped in a smaller form for machines. Minification removes comments, collapses runs of whitespace, and deletes whitespace where the language allows it. It does not change algorithms. It is different from <em>obfuscation</em> (renaming identifiers) and from <em>compression</em> over the wire (gzip or Brotli, which the server applies to whatever you serve). A minified file still needs to be compressed in transit; minification is the step before that.</p>
<h2>What safe removal can achieve</h2>
<ul>
<li><strong>HTML</strong> — comments, indentation and line breaks between tags are the bulk of what goes. For a 40 KB template the saving is usually meaningful; for a small page it is a few hundred bytes.</li>
<li><strong>CSS</strong> — comments, whitespace and trailing semicolons. This is where minification is safest and most useful: CSS syntax is regular, so removing space around selectors is unambiguous.</li>
<li><strong>JavaScript</strong> — comments and indentation. Conservative minifiers deliberately do not rename variables or restructure code, because that is where bugs come from.</li>
<li><strong>SVG</strong> — <a href="/tools/svg-optimizer/">SVG Optimizer</a> removes comments, metadata, editor attributes and unused <code>id</code> cruft. This is the biggest win of the four in practice: a logo exported from a design tool is often 80% metadata.</li>
</ul>
<h2>Where whitespace removal breaks things</h2>
<p>If a minified file stops working, the cause is almost always one of these:</p>
<ul>
<li><strong>JavaScript automatic semicolon insertion.</strong> A line break can be the only thing separating two statements. Removing newlines joins them into one invalid statement. This is why a conservative JS minifier leaves line breaks alone where they matter — and why you should test the output.</li>
<li><strong><code>&lt;pre&gt;</code> and <code>textarea</code> content.</strong> Whitespace inside these elements is visible. Remove it and your code sample renders as one line. A safe HTML minifier preserves the content of <code>pre</code>, <code>textarea</code> and <code>script</code>.</li>
<li><strong>Inline-block spacing.</strong> Two inline elements separated by a newline render with a small gap. Collapsing the newline removes the gap and shifts your layout.</li>
<li><strong>CSS values that need a space.</strong> <code>calc(100% - 20px)</code> requires spaces around the minus. Removing them makes the declaration invalid.</li>
<li><strong>String concatenation across lines.</strong> Backslash line continuations and template literals are sensitive.</li>
</ul>
<h2>A workflow that does not break production</h2>
<ol>
<li>Keep the readable source. Minify at build or deploy time, not by editing the file you maintain.</li>
<li>Run the file through the matching tool: <a href="/tools/html-minifier/">HTML Minifier</a>, <a href="/tools/css-minifier/">CSS Minifier</a>, <a href="/tools/js-minifier/">JS Minifier</a> or <a href="/tools/svg-optimizer/">SVG Optimizer</a>.</li>
<li>Compare sizes. If the saving is under a few percent, the file is already compact and minifying adds risk for nothing.</li>
<li>Test the minified output locally. For CSS, open the page and check that nothing shifted; for JS, use it and watch the console; for HTML, view source and confirm the title, meta tags and structured data are intact.</li>
<li>Check JSON-LD and meta tags specifically after minifying HTML. They are invisible on the page, so a broken tag is discovered weeks later by a search crawler. Paste the output of <a href="/tools/json-formatter/">JSON Formatter</a> on any embedded JSON and check the structured-data you rely on.</li>
<li>Deploy, then confirm from the network panel that the served size went down and the page still works.</li>
</ol>
<h2>How much can you expect to save?</h2>
<p>It depends entirely on the file. A hand-written page with comments and clean indentation typically loses a meaningful slice; an already-minified bundle from a framework loses almost nothing. For text assets in general, minification and server compression are complementary: running gzip or Brotli over an unminified file captures most of the whitespace saving, while minifying first makes it slightly smaller again. If the whole difference is a few kilobytes, spend the time on images instead — a single unoptimised photo is worth a hundred minified HTML files.</p>
<h2>Common mistakes</h2>
<ul>
<li><strong>Minifying a file you also edit.</strong> Six months later nobody can read the diff.</li>
<li><strong>Running minified JavaScript through the minifier again.</strong> Line breaks that carried meaning are already gone; a second pass risks more.</li>
<li><strong>Assuming minification hides your code.</strong> It does not. It is still readable after a formatter, and it offers no security.</li>
<li><strong>Forgetting the source map question.</strong> If you ship production JavaScript and need to debug it, keep the unminified source or a source map.</li>
<li><strong>Minifying SVG and pasting it into HTML with <code>currentColor</code> removed.</strong> Check that the optimiser preserved the attributes your CSS relies on — preview the SVG after the pass.</li>
<li><strong>Ignoring a broken tag.</strong> After minifying HTML, check that the head still contains the title, canonical link and Meta tags described in our <a href="/guides/seo-meta-tags-checklist/">SEO checklist</a>.</li>
</ul>
<h2>Privacy</h2>
<p>Developers paste far more snippets into online tools than they should — internal endpoints, keys in a config file, unpublished code. The ToolkitSmith minifiers and <a href="/tools/svg-optimizer/">SVG Optimizer</a> run in the browser: the text is processed in the tab and never sent to a server. Nothing is logged, so a file with an internal URL stays internal.</p>
<h2>Quick checklist</h2>
<ul>
<li>Minify a copy, not your editable source.</li>
<li>Use the matching tool for HTML, CSS, JS or SVG.</li>
<li>Check <code>pre</code> content, <code>calc()</code> expressions and inline-block spacing.</li>
<li>Test the output in a browser and check the page head.</li>
<li>Measure the actual saving — if it is tiny, skip the step.</li>
</ul>`,
    faqs: [
      ['Does minifying break JavaScript?', 'Conservative minification removes comments and whitespace only, which is safe in most code. The risk is code that relies on line breaks between statements; always test the minified file in a browser before deploying.'],
      ['Is a minified file smaller than a gzipped file?', 'They are complementary: minification removes comments and indentation before delivery, and gzip or Brotli compresses the result in transit. Serving a minified file with server compression gives the smallest transfer.'],
      ['Can I minify code from a framework bundle?', 'Frameworks already minify in their production build, so there is little left to remove. A second pass is usually pointless and adds risk.'],
      ['Are these tools safe for private code?', 'Yes — the minifiers run entirely in your browser. The source is not uploaded and nothing is stored.']
    ]
  },
  {
    slug: 'md5-vs-sha-hashes',
    title: 'MD5 vs SHA-1 vs SHA-256 and SHA-512: Which Hash for Which Job',
    description: 'The four common hashes, what each one is good for, why two are broken for security, and how to check a value in your browser.',
    cat: 'dev',
    tools: ['md5-generator', 'sha1-generator', 'sha256-generator', 'sha512-generator'],
    date: '2027-01-01',
    mins: 6,
    body: `
<p>You will meet MD5, SHA-1, SHA-256 and SHA-512 in the wild constantly: in webhook signatures, cache keys, API payloads, checksum lists and database columns. They look interchangeable — one input, one fixed-length string out — but two of them are broken for security and one is the right default for almost everything else. This guide is a practical field guide, not a maths lecture.</p>
<h2>What all four have in common</h2>
<p>A cryptographic hash takes any input — a word, a JSON body, an entire file — and returns a value of a fixed length. The same input always produces the same output, on every device, with no key. Change one character and the output changes completely and unpredictably. That is what makes hashes useful for fingerprints and integrity checks.</p>
<p>All four are fast. That is a design goal for a general-purpose hash, and it is also why you should not use any of them on their own to store passwords. Password storage needs a slow, salted function such as bcrypt, scrypt or Argon2 for exactly the reason these are popular: an attacker with a stolen database can try billions of fast guesses per second. Our guide to <a href="/guides/how-password-strength-is-measured/">how password strength is measured</a> explains why length matters more than symbols in that context.</p>
<h2>The four algorithms in one table</h2>
<ul>
<li><strong>MD5</strong> — 128 bits, 32 hex characters. Very fast, ancient, and broken: collisions — two different inputs with the same hash — have been publicly constructed by researchers. Fine as a non-security checksum for a cache key or a content fingerprint, never for signatures or authentication.</li>
<li><strong>SHA-1</strong> — 160 bits, 40 hex characters. Used for decades in Git and TLS certificate chains. Also broken: published collision attacks exist. Git still shows SHA-1 object IDs, but newer repositories use SHA-256 and modern TLS stopped trusting SHA-1 certificates years ago.</li>
<li><strong>SHA-256</strong> — 256 bits, 64 hex characters. Part of the SHA-2 family, standardised by NIST, and the safe default for checksums, signatures, integrity checks and blockchain hashing. Fast on modern CPUs and hardware accelerated.</li>
<li><strong>SHA-512</strong> — 512 bits, 128 hex characters. Same family, different internal word size. On 64-bit hardware it is often as fast or faster than SHA-256, but the digest is longer. Use it where your protocol or compliance document names it; otherwise SHA-256 is plenty.</li>
</ul>
<h2>Practical advice by use case</h2>
<ul>
<li><strong>Webhook signatures and HMAC</strong> — SHA-256. If a provider documents HMAC-SHA256, that is the one to compute and compare.</li>
<li><strong>File integrity and “did this download change?”</strong> — SHA-256. A published checksum list built with SHA-256 is the modern norm.</li>
<li><strong>Content fingerprints and cache keys</strong> — MD5 is acceptable when no attacker benefits from a collision, and its small size is convenient. If an attacker can choose inputs, use SHA-256.</li>
<li><strong>Storing anything secret</strong> — none of these. Use a password-hashing library with a salt and a work factor.</li>
<li><strong>Legacy system that requires SHA-1</strong> — keep the format if you must, but plan the migration; it is not a defensible choice for new work.</li>
<li><strong>Compliance picking SHA-512</strong> — use it. The cost is bigger strings, not security.</li>
</ul>
<h2>Compute a hash in your browser</h2>
<p>The ToolkitSmith hash tools take text — a string, a payload, a password you want to check against a database value — and return the digest on your device:</p>
<ol>
<li>Open <a href="/tools/md5-generator/">MD5 Hash Generator</a>, <a href="/tools/sha1-generator/">SHA-1</a>, <a href="/tools/sha256-generator/">SHA-256</a> or <a href="/tools/sha512-generator/">SHA-512</a>.</li>
<li>Paste the exact text. Whitespace counts: a trailing newline produces a completely different digest.</li>
<li>Copy the output. Compare it case-insensitively — hex is usually lowercase, and some systems print uppercase.</li>
</ol>
<p>This matters for privacy too. When you need to check whether a leaked password appears in a known-hash list, you should never paste the password into a website that sends it to a server. A hash tool that runs locally, or one you host yourself, keeps the input on your machine.</p>
<h2>Common mistakes</h2>
<ul>
<li><strong>Hashing the wrong encoding of the same text.</strong> UTF-8 bytes and UTF-16 bytes of the same string produce different digests. If your value does not match, serialise the payload the way the sender did — including whitespace and key order.</li>
<li><strong>Hashing a whole JSON payload with different key ordering.</strong> A digest of <code>{"a":1,"b":2}</code> must be computed from the exact text, not from an object re-serialised by a different library.</li>
<li><strong>Using MD5 for an “integrity” check against a motivated attacker.</strong> Collisions are practical. Use SHA-256.</li>
<li><strong>Treating a salted SHA-256 as a password hash.</strong> It is better than plain SHA-256, but the speed is the problem; use a purpose-built password hash.</li>
<li><strong>Confusing a hash with encryption.</strong> Encryption is reversible with a key; a hash is not reversible at all. For reversible encoding of data, base64 and hex are the tools — see <a href="/guides/base64-encoding-explained/">Base64 encoding explained</a>.</li>
<li><strong>Comparing digests with a case-sensitive string check.</strong> Normalise case and strip spaces before comparing.</li>
</ul>
<h2>Privacy and offline work</h2>
<p>All four generators run in the browser using the Web Crypto API and a local MD5 implementation. No input is uploaded, so you can hash an internal payload, an API secret you are checking against a signature, or a user record without sending it anywhere. Once the page has loaded, the tools keep working offline.</p>
<h2>Quick checklist</h2>
<ul>
<li>SHA-256 by default; SHA-512 if a spec asks for it.</li>
<li>MD5 only for non-security fingerprints and legacy compatibility.</li>
<li>SHA-1 only where a legacy system forces it.</li>
<li>Never use any of them for password storage.</li>
<li>Match the exact bytes — encoding and whitespace included.</li>
</ul>`,
    faqs: [
      ['Is MD5 still safe to use?', 'Not for security. Collisions have been publicly demonstrated, so MD5 cannot protect signatures or authentication. It remains a convenient checksum for content fingerprints where no attacker is choosing the input.'],
      ['Should I use SHA-256 or SHA-512?', 'SHA-256 is the common default and is secure. SHA-512 produces a longer digest and is roughly similar in speed on 64-bit hardware; choose it only when a specification or compliance requirement names it.'],
      ['Can I use these hashes to store passwords?', 'No. They are designed to be fast, which makes brute-force guessing cheap. Password storage needs a slow, salted algorithm such as bcrypt, scrypt or Argon2.'],
      ['Why does my hash not match the expected value?', 'Usually the input bytes differ: trailing whitespace, a different encoding (UTF-8 vs UTF-16), or a JSON payload with keys in a different order all produce a different digest.']
    ]
  },
  {
    slug: 'regex-for-everyday-tasks',
    title: 'Regex for Everyday Tasks: Matching, Validating and Replacing Safely',
    description: 'Practical regular expressions for dates, emails, logs and clean-up — tested with a live tool instead of guessed at.',
    cat: 'dev',
    tools: ['regex-tester', 'find-and-replace', 'extract-numbers', 'text-diff'],
    date: '2027-01-01',
    mins: 7,
    body: `
<p>Regular expressions have a reputation for being cryptic and dangerous. Both are partly earned — but for a handful of everyday jobs (find the dates, pull out the order numbers, check a slug, clean up stray spaces) a two-line pattern saves twenty minutes of manual editing. The trick is to test the pattern against real samples before trusting it. This guide gives tested patterns for common tasks and the failure modes that matter.</p>
<h2>The ten tokens that cover most real patterns</h2>
<ul>
<li><code>.</code> any character except a newline.</li>
<li><code>\\d</code> a digit, <code>\\w</code> a word character (letters, digits, underscore), <code>\\s</code> whitespace.</li>
<li><code>+</code> one or more, <code>*</code> zero or more, <code>?</code> optional, <code>{2,4}</code> between two and four.</li>
<li><code>[abc]</code> one of these characters, <code>[^abc]</code> anything except these.</li>
<li><code>^</code> start of line, <code>$</code> end of line — with the multiline flag on. Inside <code>[...]</code> a caret means “not”.</li>
<li><code>(...)</code> a capture group, referenced as <code>$1</code>, <code>$2</code> in a replacement.</li>
<li><code>|</code> alternation — either side.</li>
<li><code>.*?</code> the non-greedy version of <code>.*</code>, which stops at the first match instead of the last.</li>
</ul>
<h2>Patterns worth memorising</h2>
<p>These are deliberately permissive. Validating a full email address or a date with a single regex is a known trap: the official email grammar is far too complex for a practical pattern, and calendar rules (leap years, month lengths) are easier in code. Match the shape, then check the value.</p>
<ul>
<li><strong>ISO date</strong> — <code>\\d{4}-\\d{2}-\\d{2}</code>. Accepts <code>2027-01-04</code>, also <code>2027-99-99</code>; validate month and day afterwards.</li>
<li><strong>Email, lenient</strong> — <code>[\\w.+-]+@[\\w-]+\\.[\\w.]+</code>. Good for pulling addresses out of a block of text, not for gatekeeping sign-up.</li>
<li><strong>URL</strong> — <code>https?://[^\\s<>"]+</code>. Runs until whitespace or a closing angle bracket. For a stricter job, parse with <a href="/tools/url-parser/">URL Parser</a> instead.</li>
<li><strong>Numbers with thousand separators</strong> — <code>\\d{1,3}(,\\d{3})*(?:\\.\\d+)?</code>. Use a non-capturing group <code>(?:...)</code> for the repetition so your <code>$1</code> stays predictable.</li>
<li><strong>Slug check</strong> — <code>^[a-z0-9]+(?:-[a-z0-9]+)*$</code>. Rejects uppercase, double hyphens and leading/trailing hyphens.</li>
<li><strong>Log line timestamp</strong> — <code>^\\[?(\\d{4}-\\d{2}-\\d{2})[T ](\\d{2}:\\d{2}:\\d{2})</code> captures date and time separately.</li>
<li><strong>Template placeholder</strong> — <code>\\{\\{\\s*(\\w+)\\s*\\}\\}</code> matches <code>{{ name }}</code> with optional spaces and captures the variable.</li>
</ul>
<h2>Test before you trust</h2>
<ol>
<li>Open <a href="/tools/regex-tester/">Regex Tester</a> and paste a sample of your real text — not a made-up example. Ten lines from the actual file beats any demo.</li>
<li>Enter the pattern and look at the highlighted matches. Count them: if the expected number does not match the highlighted number, the pattern is wrong.</li>
<li>Use the replacement preview to check what <code>$1</code>, <code>$2</code> actually capture. A group that is empty in the preview is usually a misplaced bracket.</li>
<li>Add the flags you need explicitly: <em>global</em> to match every occurrence, <em>multiline</em> for <code>^</code> and <code>$</code> per line, <em>case-insensitive</em> when case does not matter.</li>
<li>Try the pattern against an empty input and a very long line. Either it handles both, or you know the limitation before it bites.</li>
</ol>
<h2>Replacing safely</h2>
<p>A tested pattern becomes a find-and-replace pass. The risk in bulk replacement is the match you did not see: a pattern that is too broad silently destroys data. Two habits prevent this:</p>
<ul>
<li><strong>Run the replacement on a copy and run a <a href="/guides/text-diff-guide/">text diff</a> afterwards.</strong> The diff shows every line that changed; scan it before saving.</li>
<li><strong>Anchor the pattern when the position matters.</strong> <code>^</code> and <code>$</code> turn a pattern that matches anywhere into one that matches a whole line, which is what you usually want for line-based data.</li>
</ul>
<p>For simple jobs you do not need regex at all: <a href="/tools/extract-numbers/">Extract Numbers</a>, <a href="/tools/extract-emails/">Extract Emails</a> and <a href="/tools/extract-urls/">Extract URLs</a> do the extraction without a pattern. Regex is for the case where the structure is specific — the reference number that starts with two letters, the date in a particular position.</p>
<h2>Common mistakes</h2>
<ul>
<li><strong>Catastrophic backtracking.</strong> Nested quantifiers such as <code>(a+)+</code> over a long failing string can take exponential time and freeze the tab. If a pattern hangs, rewrite it with explicit character classes.</li>
<li><strong>Greedy by default.</strong> <code>.*</code> spans to the last match on the line. Use <code>.*?</code> or a negated class such as <code>[^,]</code> when you mean “up to the next comma”.</li>
<li><strong>Validating emails with a huge regex.</strong> It rejects valid addresses and accepts invalid ones. Check the shape, then send a verification email.</li>
<li><strong>Forgetting to escape.</strong> A literal dot is <code>\\.</code>; a literal plus is <code>\\+</code>; a backslash is <code>\\\\</code>. A pattern copied from a comment string may already be double-escaped.</li>
<li><strong>Case of hex and IDs.</strong> Add the case-insensitive flag rather than writing <code>[a-fA-F0-9]</code> everywhere — unless you actually want to reject the other case.</li>
<li><strong>Assuming the engine is the same everywhere.</strong> Lookbehind and named groups are supported in modern browsers and most tools, but not in every engine or older language runtime. Check with the tool you will ship on.</li>
</ul>
<h2>Privacy</h2>
<p>Log lines, customer lists and support tickets are exactly the data you should not paste into an online regex tester. The ToolkitSmith <a href="/tools/regex-tester/">Regex Tester</a> runs the pattern against your text in the browser, so nothing is uploaded; you can work offline once the page has loaded.</p>
<h2>Quick checklist</h2>
<ul>
<li>Paste real samples, not invented ones.</li>
<li>Count the matches before replacing anything.</li>
<li>Use non-greedy matching or negated classes.</li>
<li>Anchor line-based patterns with <code>^</code> and <code>$</code>.</li>
<li>Diff the result before saving over the original.</li>
</ul>`,
    faqs: [
      ['Can I validate an email address with regex?', 'You can check the shape with a simple pattern, but no practical regex fully validates an email address. Match the general form, then confirm the mailbox by sending a message with a link.'],
      ['What is catastrophic backtracking?', 'A pattern with nested quantifiers can take exponentially long to fail on long inputs, freezing the browser. Rewrite it with explicit character classes or fewer nested repetitions.'],
      ['What is the difference between greedy and lazy matching?', 'Greedy quantifiers match as much as possible; adding a question mark (such as .*?) makes the match stop at the shortest valid sequence.'],
      ['Are the regex tools private?', 'Yes. Matching and replacement previews run inside your browser, so the text is never uploaded.']
    ]
  }
];
