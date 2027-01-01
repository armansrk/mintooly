/* Wave 1 — new guides, batch A (PDF). */
export const GUIDES_A = [
  {
    slug: 'shrink-a-pdf-to-a-target-size',
    title: 'How to Shrink a PDF to a Target Size (and When Rasterising Is Safe)',
    description: 'Hit a file-size limit for email, a job portal or a visa form — and know exactly what you lose when a PDF compressor re-renders pages as images.',
    cat: 'pdf',
    tools: ['compress-pdf', 'pdf-info', 'split-pdf', 'extract-pdf-pages'],
    date: '2027-01-01',
    mins: 6,
    body: `
<p>A 14 MB PDF that will not upload, an email that bounces because the attachment is over the limit, a government portal that refuses anything above 2 MB — these are the moments people reach for a PDF compressor. Most online compressors work, but they upload the whole document to a server and quietly change how the file is built. This guide explains what compression actually does to a PDF, how to hit a target size, and when you should refuse to use it.</p>
<h2>Why PDFs get so large</h2>
<p>A PDF is a container, not a single image. Its size comes from three things:</p>
<ul>
<li><strong>Embedded images</strong> — a scanned page is one big picture, and a phone scan at 12 megapixels can weigh 3–5 MB per page. This is usually the culprit.</li>
<li><strong>Embedded fonts</strong> — a document that uses six fonts carries a subset of each one inside the file.</li>
<li><strong>Text and vector paths</strong> — almost free by comparison; a hundred pages of plain text is often under 300 KB.</li>
</ul>
<p>Before you compress anything, open <a href="/tools/pdf-info/">PDF Info</a> to see the page count, page sizes and document properties. A 60-page scan with 8 MB of images needs a different fix (lead with page selection) than a 3-page text document that is somehow 6 MB.</p>
<h2>Two very different kinds of compression</h2>
<p>Compressors fall into two families, and the difference matters more than any quality slider:</p>
<ul>
<li><strong>Stream-level compression</strong> keeps the page structure. It re-encodes images at a lower JPEG quality, drops unused objects and removes duplicate font data. The text stays text: selectable, searchable, copyable.</li>
<li><strong>Rasterising compression</strong> renders every page to a picture and rebuilds the PDF out of those pictures. It can shrink a stubborn file dramatically, but the text layer is gone.</li>
</ul>
<p>ToolkitSmith’s <a href="/tools/compress-pdf/">Compress PDF</a> uses the second approach: it re-renders each page at 110, 150 or 200&nbsp;dpi, embeds the result as a JPEG, and keeps the original page dimensions. That is why it can hit targets that stream-level tools cannot — and why you must read the next section before using it on anything important.</p>
<h2>When rasterising is safe — and when it is not</h2>
<p><strong>Safe enough:</strong> scans of receipts and invoices you only need to view, printouts of tickets, photo-heavy documents, a signed copy whose signature is itself an image, anything that must simply be submitted and read.</p>
<p><strong>Not safe:</strong> a document that must stay searchable, editable, fillable, accessible to a screen reader, or legally identical to the original. Rasterising also removes annotations, form fields, bookmarks, links and document metadata, because the output is a new file built from page images. If a court, a bank or a university asks for “the original”, send a smaller file with the pages removed instead of a re-rendered one.</p>
<h2>Step by step: hit the limit without wrecking the file</h2>
<ol>
<li><strong>Cut first, compress second.</strong> If the PDF has pages the recipient does not need — terms and conditions, blank pages, attachments — remove them with <a href="/tools/extract-pdf-pages/">Extract PDF Pages</a> or split the document with <a href="/tools/split-pdf/">Split PDF</a>. Dropping half the pages often solves the problem with no quality loss at all.</li>
<li>Open <a href="/tools/compress-pdf/">Compress PDF</a> and drop in the file. It starts working as soon as the file loads.</li>
<li>Pick a quality profile: <em>110 dpi</em> for the smallest file, <em>150 dpi</em> for a balanced result, <em>200 dpi</em> if the document will be read on a large screen or printed.</li>
<li>If the portal states a hard limit, type it into the target-size field in KB — for example <code>500</code> for a 500&nbsp;KB cap. The tool tries a series of resolutions and quality levels until the output fits.</li>
<li>Press <strong>Apply settings</strong> and wait for the download card. The page shows the before/after size and the percentage saved.</li>
<li>Open the result and check three things: page count, readability at 100% zoom, and whether you can still select a line of text. If the file is larger than the original, the PDF was already well optimised — keep the original.</li>
</ol>
<h2>What “target size” does under the hood</h2>
<p>Shrinking to an exact KB is a search problem, not a single setting. The compressor starts at the resolution you chose and a middle quality level, checks the resulting size, and if it is still too big it lowers quality and then resolution until the file fits or the attempts run out. That means the quality you get depends on how much the document is over the limit: a 9 MB scan squeezed to 200 KB will look soft, while a 1.1 MB file squeezed to 1 MB will look identical.</p>
<p>If the result is too soft, do not fight the same file again — remove more pages or accept a higher limit. If the result is unexpectedly large, check for one giant scanned page: converting that page alone with <a href="/tools/resize-image-to-kb/">Resize Image to KB</a> after exporting it as JPG, then rebuilding the document with <a href="/tools/images-to-pdf/">Images to PDF</a>, sometimes beats a straight re-render.</p>
<h2>Common mistakes</h2>
<ul>
<li><strong>Compressing a form that will be filled in.</strong> Rasterising removes the form fields; fill it in first, then compress for submission.</li>
<li><strong>Compressing before splitting.</strong> You throw away quality to shrink pages you were going to delete anyway.</li>
<li><strong>Sending the compressed copy as the master.</strong> Keep the original; send the small copy. This is the single most expensive mistake in this list.</li>
<li><strong>Assuming smaller always means better.</strong> A 150&nbsp;dpi scan of small print can become unreadable. Zoom to 100% and read the smallest line before you send it.</li>
<li><strong>Re-compressing a compressed file.</strong> Each pass rasterises again; the second pass makes soft text blurry. Go back to the original.</li>
</ul>
<h2>Privacy: why the browser matters here</h2>
<p>Contracts, medical letters and visa paperwork are exactly the files people should not upload to an anonymous compression website. <a href="/tools/compress-pdf/">Compress PDF</a> runs entirely in the tab with <code>pdf.js</code> and <code>pdf-lib</code>; the file never leaves your device, and the tool keeps working if you disconnect from the internet after the page has loaded.</p>
<p>After compressing, rename the file so the recipient knows what it is, and send it with the context they need. If you also need to remove private areas rather than shrink the file, that is a different job — see our guide to <a href="/guides/redact-a-pdf-properly/">redacting a PDF properly</a>.</p>
<h2>Quick checklist</h2>
<ul>
<li>Check the page count and sizes first.</li>
<li>Delete or split out pages you do not need.</li>
<li>Match the dpi profile to the destination.</li>
<li>Use the target-size field when the portal states a limit.</li>
<li>Verify text legibility at 100% zoom, and keep the original.</li>
</ul>`,
    faqs: [
      ['Does compressing a PDF keep the text selectable?', 'Not with a rasterising compressor such as Compress PDF — pages are re-rendered as images, so the text layer is replaced by pixels. If you need selectable or searchable text, use a stream-level compressor on the desktop or keep the original file.'],
      ['What file size should I aim for?', 'Match the destination: many email servers cap attachments around 20–25 MB and web forms often ask for 2–5 MB. If the form states a limit, enter it as the target size and let the tool search for the best quality that fits.'],
      ['Why is the “compressed” PDF bigger than the original?', 'A PDF that is already well optimised contains little to remove, and re-rendering pages at 150 dpi can add more image data than the original had. The tool says so in the status line — keep the original in that case.'],
      ['Can I compress a password-protected PDF?', 'No. Encrypted PDFs must be unlocked in a reader first; the compressor cannot open them. Once unlocked, process the copy and delete it when you are done.']
    ]
  },
  {
    slug: 'redact-a-pdf-properly',
    title: 'How to Redact a PDF Properly (Black Boxes Are Not Enough)',
    description: 'Why drawing a black rectangle over text usually leaves it readable, and how to produce a PDF where the hidden content is really gone.',
    cat: 'pdf',
    tools: ['redact-pdf', 'blur-image', 'remove-exif-metadata', 'pdf-info'],
    date: '2027-01-01',
    mins: 7,
    body: `
<p>Every few months a story surfaces about a document released with black boxes that could be removed to reveal the text underneath. It keeps happening because most “redaction” in PDF editors is cosmetic: a filled rectangle is drawn <em>on top of</em> the page, and the original letters are still sitting in the file. Anyone who opens the PDF, selects the area and copies, or extracts the text, gets the “redacted” content back.</p>
<h2>What redaction actually has to remove</h2>
<p>A PDF page holds content in several layers, and a real redaction must remove the sensitive data from all of them:</p>
<ul>
<li><strong>Page text</strong> — the words themselves, including text partly hidden by overlays.</li>
<li><strong>Annotations and form data</strong> — comments, sticky notes, filled fields.</li>
<li><strong>Document metadata</strong> — title, author, subject, and any custom properties written by the software that created it.</li>
<li><strong>Bookmarks and attachments</strong> — outline entries can repeat the redacted string; embedded files can carry the original.</li>
<li><strong>Incremental saves</strong> — older versions of the page can still live inside the file after an edit.</li>
</ul>
<p>Covering a region changes none of those. That is why the professional definition of redaction is “the information is not present in the file”, not “the information is not visible”.</p>
<h2>How to redact a PDF in the browser</h2>
<ol>
<li>Open <a href="/tools/redact-pdf/">Redact PDF</a> and choose the document. Nothing is uploaded — the file is read with <code>pdf.js</code> in your tab.</li>
<li>Drag with the mouse or a finger across anything private: a name, an account number, a signature, a photo of an ID. The black boxes are stored per page.</li>
<li>Use <strong>Previous page</strong> and <strong>Next page</strong> to work through the document. The counter shows how many boxes you have drawn across the whole file.</li>
<li>Made a mistake? <strong>Undo box on this page</strong> removes the most recent box on the page you are on.</li>
<li>Press <strong>Apply redaction &amp; download</strong>. Every page is rendered at a higher resolution, the boxes are burned into the pixels, and the output is assembled as a brand-new PDF.</li>
<li>Open the downloaded file and try to break it: press <code>Ctrl+A</code> or <code>Cmd+A</code> and copy, search for a word you covered, and check the document properties. A properly redacted file has no text to find.</li>
</ol>
<h2>Why the result is an image, and why that is the point</h2>
<p>The redacted output is rasterised: each page becomes one picture with the boxes painted in. That is a deliberate trade. You lose searchable text, selectable paragraphs and screen-reader compatibility, and the file may be larger or smaller than the original depending on what was inside it. In exchange, the sensitive words are not in the file at all — not in the content stream, not in an older revision, not in the metadata. For most redaction tasks (a bank statement sent to a landlord, a contract sent to a third party, an ID shared with a client) the trade is exactly right.</p>
<p>If the recipient needs a searchable document <em>and</em> redaction, that is a job for a PDF editor that rewrites the content stream, not a browser tool. Do not send a cosmetic black box and hope.</p>
<h2>Check the whole file, not just the page you looked at</h2>
<p>A large share of real leaks are not in the page body at all. Before you share anything, walk through the document:</p>
<ul>
<li>Open <a href="/tools/pdf-info/">PDF Info</a> on the <em>original</em> to see the title, author and creation date it carries. If you share the original as well as the redacted copy, that metadata goes with it.</li>
<li>Check the first and last pages for headers, footers and file paths, which often contain names or internal references.</li>
<li>Look at page numbers against the original: “page 7 of 12” in a redacted excerpt tells the reader how much was removed.</li>
<li>Remember charts, tables and images. A logo can identify a company; a photo of a whiteboard or a screen is as sensitive as a paragraph.</li>
</ul>
<p>For image files the same logic applies. Blur, not black bars, is the safe technique for photos because a solid bar tells people there is something worth recovering — <a href="/tools/blur-image/">Blur Image</a> softens the pixels beyond recognition in your browser. And photos carry a second hidden layer: GPS coordinates and camera details. <a href="/tools/remove-exif-metadata/">EXIF Viewer &amp; Metadata Remover</a> shows what is in the file and strips it without re-encoding the image.</p>
<h2>Common mistakes</h2>
<ul>
<li><strong>Redacting the wrong version.</strong> Redact the final draft, not an older copy that then gets overwritten with the original.</li>
<li><strong>Leaving the original in the same folder or email thread.</strong> If you reply-all with the file attached, remove the earlier attachment; the thread still holds it.</li>
<li><strong>Covering text with a text box of spaces.</strong> The text underneath remains selectable.</li>
<li><strong>Forgetting screenshots inside the document.</strong> A screenshot of an email thread in a report can undo the whole redaction.</li>
<li><strong>Sharing a crop of a page as an image.</strong> Cropping cuts pixels away, which is not the same as blurring: a diagonal crop or a partially visible line can still expose a name. Use a blur and check the result.</li>
<li><strong>Assuming the recipient is the only reader.</strong> Once a document is default-shared or forwarded, redaction that was cosmetic becomes a real disclosure.</li>
</ul>
<h2>Privacy note</h2>
<p>Redaction is the one task where uploading a document to a server is especially absurd: the whole point is that the content is confidential. <a href="/tools/redact-pdf/">Redact PDF</a> never sends the bytes anywhere — it reads the PDF, draws the boxes on a local canvas and writes the new file on your device. The same is true for the image tools linked above. If you are working with a document you cannot legally upload, that is the difference between a tool you can use and a tool you cannot.</p>
<h2>Quick checklist</h2>
<ul>
<li>Draw boxes over every sensitive region on every page.</li>
<li>Apply — do not just leave the boxes drawn.</li>
<li>Try to select and search the output to confirm nothing is left.</li>
<li>Check headers, footers, metadata and page numbering.</li>
<li>Delete the original copy you redacted from before you hit send.</li>
</ul>`,
    faqs: [
      ['Does a black box in a PDF editor remove the text underneath?', 'Usually not. In most editors the rectangle is an overlay; the text remains in the content stream and can be copied or extracted. Real redaction removes the content, which is why the result is a rebuilt file.'],
      ['Can I copy text from a redacted PDF?', 'Not from a file produced by Redact PDF — the pages are flattened to images with the boxes burned in, so there is no text layer to copy or search.'],
      ['Is the original PDF modified when I redact?', 'No. The tool creates a new, separate file and leaves your original on disk untouched. Delete the original relationship to the recipient before you send the redacted copy.'],
      ['What should I do about photos that contain private information?', 'Blur the area instead of covering it with a bar, then strip the EXIF metadata, which can include GPS coordinates, the camera model and a timestamp.']
    ]
  },
  {
    slug: 'sign-a-pdf-without-printing',
    title: 'How to Sign a PDF Without Printing It (and Return It Like a Pro)',
    description: 'Draw a signature, place it on the right page, and send back a document that looks intentional — plus what a drawn signature does not prove.',
    cat: 'pdf',
    tools: ['sign-pdf', 'merge-pdf', 'compress-pdf', 'pdf-info'],
    date: '2027-01-01',
    mins: 6,
    body: `
<p>Renting a flat, starting a job, freelancing for a new client — every one of them ends with “please sign and return”. Printing, signing, photographing the page and emailing a blurry JPEG is still how a surprising number of people do it. You can sign the PDF directly in your browser in about a minute, with no app and no upload. Here is the whole workflow, including the details that make the returned file look professional rather than improvised.</p>
<h2>Three kinds of “signing” — pick consciously</h2>
<p>People use one word for three different things, and the difference matters when a document is disputed:</p>
<ul>
<li><strong>Typed name in a document field</strong> — the weakest. Useful for internal forms, meaningless on a contract.</li>
<li><strong>A drawn signature image stamped on a PDF</strong> — what most people mean. It is a picture of your handwritten signature placed on a page. It looks right and is accepted almost everywhere, but technically it is a stamp: nothing cryptographic ties it to you.</li>
<li><strong>A digital signature with a certificate</strong> — a cryptographic signature with an audit trail, used where the law or the counterparty requires verified e-signing. That needs a dedicated service, not a browser tool.</li>
</ul>
<p><a href="/tools/sign-pdf/">Sign PDF</a> does the second one. For a lease, an invoice acknowledgement or a job offer it is exactly what you need. For a document a regulator demands a certificate-based signature on, it is not — and you should not pretend otherwise.</p>
<h2>Step by step</h2>
<ol>
<li>Draw your signature on the pad at the top of <a href="/tools/sign-pdf/">Sign PDF</a>, using a mouse, trackpad, finger or stylus. Draw it large; the tool scales it down and the line stays crisp.</li>
<li>Choose the PDF you want to sign.</li>
<li>Pick the page: <em>Last page</em> is the usual home for a contract signature; <em>First page</em> suits one-page documents; <em>Custom page number</em> covers everything else.</li>
<li>Select a position — bottom right, bottom left, top right, top left or centre — and set the width as a percentage of the page. Around 20–35% looks natural; under 15% is unreadable, over 40% looks like a stamp.</li>
<li>Download the signed file.</li>
</ol>
<h2>Before you sign: check the document, not just the page</h2>
<p>Signing the wrong draft is the most common and most expensive mistake in this workflow. Take thirty seconds:</p>
<ul>
<li>Open <a href="/tools/pdf-info/">PDF Info</a> on the file to confirm the page count, page size and creation date. If the date predates your last email with the other side, you are probably signing an old version.</li>
<li>Check that every page is there. A contract missing its annex is not the contract you agreed to.</li>
<li>If the document arrived as several files — the contract, the annex, the direct-debit form — combine them first with <a href="/tools/merge-pdf/">Merge PDF</a>, then sign the single file.</li>
<li>Initial each page if the instructions ask for it. Run the signing step once per page: place your initials bottom-right at 10–15% width, download, then repeat on the next page.</li>
</ul>
<h2>After you sign: make the file easy to accept</h2>
<p>An unsigned contract arriving as <code>Scan_20270104_1132_final_v3.pdf</code> wastes the other side’s time. Rename the file to something a human can find later — <code>lease-agreement-signed-arman.pdf</code> — and, if the recipient’s inbox or portal has a size limit, run it through <a href="/tools/compress-pdf/">Compress PDF</a> first. Be careful with that step: re-rendering pages turns text into an image, so a contract that must stay searchable or editable should be sent at its original size or split with <a href="/tools/split-pdf/">Split PDF</a> if it is too big.</p>
<p>Keep a copy of exactly what you sent, and note the date. If the other side later sends a modified version, a <a href="/guides/text-diff-guide/">text diff</a> of the extracted text shows what changed.</p>
<h2>Where the signature lands — and what not to cover</h2>
<p>The bottom-right corner works because it is the empty area reserved for it. Glance at the result before sending: a signature placed over a paragraph or a date field is a red flag on a scanned contract and a nuisance on a clean one. If the document has a signature box on page 3 but you placed the signature on the last page, move it. Some contracts want a signature plus a printed name and date — type those alongside the signature or add them in the field if the PDF has one.</p>
<h2>Common mistakes</h2>
<ul>
<li><strong>Signing a scanned copy of a signed contract.</strong> Check whose signature is already there before you add yours.</li>
<li><strong>Two signatures on one PDF in the wrong order.</strong> If the counterparty has to sign too, annotate who signed where, or sign first and let them sign second.</li>
<li><strong>A black scribble signature on a dark page.</strong> Draw with a consistent stroke and check the preview over the actual page background.</li>
<li><strong>Signing every page by accident.</strong> One signature on the signature page is the norm unless initials are requested per page.</li>
<li><strong>Forgetting the date line.</strong> A signed document without a date is a question waiting to be asked.</li>
</ul>
<h2>Privacy</h2>
<p>Contracts and personal documents should not be uploaded to a random “sign PDF” website. <a href="/tools/sign-pdf/">Sign PDF</a> runs entirely in your browser: your signature is drawn on a canvas on your device, stamped with <code>pdf-lib</code>, and the signed file is generated locally. Your signature image is never stored or transmitted.</p>
<h2>Quick checklist</h2>
<ul>
<li>Confirm the version, page count and dates first.</li>
<li>Draw, pick the page and position, size around 20–35% of the page width.</li>
<li>Initial each page only if asked.</li>
<li>Rename, keep a copy, and compress only if the destination needs a smaller file.</li>
<li>Remember what a drawn signature is not: a certified e-signature.</li>
</ul>`,
    faqs: [
      ['Is a drawn signature on a PDF legally valid?', 'In many jurisdictions a handwritten-style signature image on a contract is accepted the same way a scanned signature is. Rules differ by country and document type, so for anything regulated check the requirement — a certificate-based e-signature is the safe choice where identity verification matters.'],
      ['Can I add my signature to a specific page?', 'Yes. Sign PDF lets you choose the last page, the first page, or any custom page number, and place the signature in a corner or in the centre at a chosen width.'],
      ['Does the tool keep my signature image?', 'No. The signature is drawn on a canvas in your browser and embedded into the PDF on your device. Nothing is uploaded or stored.'],
      ['How do I sign a PDF on my phone?', 'Open Sign PDF in the phone browser, draw with a finger on the pad, pick the page and position, then download the file. The interface is touch-friendly and works without an app.']
    ]
  },
  {
    slug: 'pdf-tables-into-excel',
    title: 'Getting PDF Tables Into Excel Without Retyping Them',
    description: 'What a PDF-to-Excel conversion can and cannot recover, and a realistic cleanup workflow for statements, invoices and reports.',
    cat: 'pdf',
    tools: ['pdf-to-excel', 'pdf-to-text', 'pdf-to-word', 'json-to-csv'],
    date: '2027-01-01',
    mins: 7,
    body: `
<p>Bank statements, supplier price lists, monthly reports — the data is in a PDF table, and you need it in a spreadsheet. Retyping forty rows is an hour you will never get back; a conversion tool does it in seconds. The catch is expectation. A PDF is a page-layout format: it stores “this text is at this position on the page”, not “this cell belongs to the Prices column”. A converter has to reconstruct rows and columns from geometry, and it will get some of it wrong.</p>
<h2>First, is your PDF text or a scan?</h2>
<p>Try selecting a line of text in your PDF reader. If the words highlight, the file has a text layer and conversion will work. If selecting drags a blue rectangle around a whole page, the page is an image — a scan or a photo saved to PDF. No converter can read text that is not there; you need OCR first. Running a scanned PDF through any text extractor returns an empty file, and the right next step is an OCR tool, not a spreadsheet.</p>
<h2>What PDF to Excel produces</h2>
<p><a href="/tools/pdf-to-excel/">PDF to Excel</a> reads the selectable text of a PDF in your browser and creates an <code>.xlsx</code> file with one worksheet per PDF page. On each sheet, every text line in the PDF becomes one row, with the text fragments joined in reading order. That design is honest about what can be recovered reliably: it never invents column boundaries. If the PDF is a scanned image or has no text, the tool tells you so instead of producing an empty workbook.</p>
<p>So the output is closer to “one row per line, cells still merged” than to a finished spreadsheet. For a statement where each line is <code>2027-01-04 | Coffee Shop | -4.20</code>, you get one cell containing the whole line. Turning that into three columns is a mechanical step, and knowing it is coming makes the workflow fast.</p>
<h2>The practical workflow</h2>
<ol>
<li><strong>Convert first.</strong> Open <a href="/tools/pdf-to-excel/">PDF to Excel</a>, choose the PDF and download the workbook. If it reports no text, stop and find an OCR path.</li>
<li><strong>Save a raw copy.</strong> Keep the untouched sheet as <em>Raw</em>. Every later edit happens on a duplicate, so you can compare against the source.</li>
<li><strong>Split the line into columns.</strong> Select column A, then use <em>Data → Text to Columns</em> (Excel) or <em>Data → Split text to columns</em> (Google Sheets). Pick the delimiter that actually appears between fields — a tab, a pipe, or a run of two or more spaces. If the delimiter is inconsistent, first replace it: <code>Ctrl+H</code> with two spaces replaced by one tab, or use <a href="/tools/find-and-replace/">Find and Replace Text</a> to normalise the extracted text before converting.</li>
<li><strong>Clean the headers and footers.</strong> Page numbers, “continued”, and column headers repeated on every page mean a PDF with 12 pages produces 12 header rows. Delete them; if you need to keep them per page, they identify where a new page started.</li>
<li><strong>Fix numbers before analysis.</strong> Check for currency symbols, thousands separators and parentheses used for negatives. Format the column as a number, or use find-and-replace to strip the symbols. Leading zeros disappear the moment a spreadsheet treats an ID as a number — format that column as text first.</li>
<li><strong>Check dates.</strong> A date like <code>04/01/2027</code> is ambiguous between day-first and month-first. Sort the column and look for impossible sequences; then apply one consistent date format.</li>
<li><strong>Reconcile totals.</strong> Sum the amount column and compare it with the total printed on the PDF. If they differ, a line was dropped or split. That check takes ten seconds and catches almost every conversion error.</li>
</ol>
<h2>When line-per-row is not good enough</h2>
<p>Some tables wrap a row across two lines: a long description occupies the first line, the amount sits on the second. In that case the row count will be higher than the number of data rows. Two fixes work well:</p>
<ul>
<li>Convert the PDF to raw text with <a href="/tools/pdf-to-text/">PDF to Text</a>, clean it in a text editor, and only then paste it into a spreadsheet — you can see the line breaks and decide where a record starts.</li>
<li>Ask for a different source file. Invoices and statements are often generated from data; a CSV export is exact and takes no cleanup.</li>
</ul>
<p>For documents where the important thing is the wording rather than the columns — contracts, reports, appendices — <a href="/tools/pdf-to-word/">PDF to Word</a> preserves paragraphs better than a spreadsheet conversion, and the resulting text can be pasted into Excel as a list.</p>
<h2>Moving data on from Excel</h2>
<p>Once cleaned, a spreadsheet is usually a waypoint. If the next system wants JSON or CSV, export the sheet as CSV and turn it into structured data with <a href="/tools/json-to-csv/">JSON to CSV</a> or its reverse; our <a href="/guides/csv-to-json-and-back/">CSV ↔ JSON guide</a> covers type detection and escaping. For quick sharing, a Markdown table generated from CSV pastes cleanly into issues and documentation.</p>
<h2>Common mistakes</h2>
<ul>
<li><strong>Converting a scanned PDF and assuming the tool failed.</strong> It did not — there was no text. OCR is the prior step.</li>
<li><strong>Treating page sheets as data rows.</strong> Remember the converter starts a new sheet for every page.</li>
<li><strong>Trusting the first import for a tax filing.</strong> Always reconcile the total with the printed total.</li>
<li><strong>Keeping the raw page numbers as data.</strong> Page numbers become rows like <code>Page 2 of 14</code>; filter them out early.</li>
<li><strong>Widening columns instead of reshaping data.</strong> If a row looks wrong after text-to-columns, inspect the delimiter before editing cell by cell.</li>
</ul>
<h2>Privacy</h2>
<p>Bank statements and payroll reports are among the most sensitive documents people convert. <a href="/tools/pdf-to-excel/">PDF to Excel</a> extracts the text in your browser and builds the workbook locally; the PDF and the spreadsheet never leave your device. You can convert on an air-gapped machine once the page has loaded.</p>
<h2>Quick checklist</h2>
<ul>
<li>Confirm the PDF has selectable text before converting.</li>
<li>Keep a raw sheet and work on a copy.</li>
<li>Split text into columns with one consistent delimiter.</li>
<li>Fix numbers, leading zeros and dates before analysis.</li>
<li>Reconcile the totals with the PDF.</li>
</ul>`,
    faqs: [
      ['Can PDF to Excel detect columns automatically?', 'Not from a PDF alone. The tool extracts each text line as a row and leaves it to the spreadsheet to split columns, which avoids inventing a wrong layout. Use Text to Columns with the delimiter that appears in your file.'],
      ['Why did the conversion produce an empty file?', 'The PDF most likely contains scanned images with no text layer. Select some text in your PDF reader to check — if nothing highlights, run OCR on the PDF first.'],
      ['How many sheets does the output have?', 'One sheet per PDF page, named Page 1, Page 2 and so on, so you can trace every row back to the page it came from.'],
      ['Does converting a PDF upload my data?', 'No. PDF to Excel runs in your browser — the document is parsed on your device and the .xlsx file is generated locally.']
    ]
  },
  {
    slug: 'resize-image-to-exact-kb',
    title: 'How to Resize an Image to an Exact File Size (100 KB, 200 KB, 500 KB)',
    description: 'When a form demands “under 200 KB”, this is how to hit the limit with the best quality left — and what to check before you upload.',
    cat: 'image',
    tools: ['resize-image-to-kb', 'compress-image', 'resize-image', 'convert-image'],
    date: '2027-01-01',
    mins: 6,
    body: `
<p>Job applications, visa portals, university systems, insurance claims — plenty of them ask for a photo “under 200 KB” or “between 50 KB and 100 KB”. People respond by emailing the file to themselves twelve times or by opening the screenshot tool and hoping. There is a cleaner way: ask the tool for the size you need, and let it search for the best quality that fits under that number.</p>
<h2>Dimensions and file size are two different limits</h2>
<p>Most forms state both: “JPEG, 600&nbsp;×&nbsp;800&nbsp;px, under 200&nbsp;KB”. They are independent knobs:</p>
<ul>
<li><strong>Dimensions</strong> (width × height in pixels) decide how much detail exists. A 100&nbsp;KB file at 1,200&nbsp;px wide will look sharper than a 100&nbsp;KB file at 3,000&nbsp;px wide, because fewer pixels share more bytes.</li>
<li><strong>File size</strong> is determined by dimensions, compression quality and format together.</li>
</ul>
<p>So if the limit is tight, reducing the dimensions first is more efficient than crushing the quality. That is why the <a href="/tools/resize-image-to-kb/">Resize Image to KB</a> tool has both a target size and an optional max width.</p>
<h2>Step by step</h2>
<ol>
<li>Open <a href="/tools/resize-image-to-kb/">Resize Image to KB</a> and choose your image.</li>
<li>Set the target size in KB. Use the number the form actually states — 100, 200, 500. Do not aim for 20&nbsp;KB “to be safe”; you will get a visibly worse image for no reason.</li>
<li>If the form states pixel dimensions, enter the maximum width. The tool scales from there and shrinks further only if it must.</li>
<li>Pick a format. <strong>JPEG</strong> is the safest choice for forms that say “JPG, JPEG or PNG”; <strong>WebP</strong> is smaller for the same quality but many upload forms reject it. When in doubt, JPEG.</li>
<li>Wait for the card. It shows the resulting size, pixel dimensions and the quality level used.</li>
<li>Open the file and zoom to 100% to check faces and text before uploading.</li>
</ol>
<p>The output filename includes the target, for example <code>photo-200kb.jpg</code>, so you can tell two attempts apart.</p>
<h2>What happens under the hood</h2>
<p>Hitting an exact size is a search, not a setting. For a given resolution the tool encodes at the lowest quality it supports; if that is still too large, it scales the image down and tries again. Once the dimensions fit, it binary-searches the quality between 30% and 96% to find the highest quality that still lands under the limit. Roughly seven encode passes, done in a fraction of a second on your device.</p>
<p>This is why you should not fight the result if it looks soft. A very aggressive limit (for example 20&nbsp;KB for a full-length photo) is mathematically impossible to deliver sharply; a limit of 100&nbsp;KB for a head-and-shoulders photo almost always looks fine.</p>
<h2>Which tool for which job</h2>
<ul>
<li><strong>“Under X KB”</strong> → <a href="/tools/resize-image-to-kb/">Resize Image to KB</a>. Use it when the file-size cap is the hard requirement.</li>
<li><strong>“Max width 800 px”</strong> → <a href="/tools/resize-image/">Resize Image</a>. Exact dimensions, no size target.</li>
<li><strong>“Keep it under 150 KB for the web”</strong> → <a href="/tools/compress-image/">Compress Image</a> with a before/after preview, so you trade quality by eye.</li>
<li><strong>“PNG or WebP?”</strong> → <a href="/tools/convert-image/">Image Converter</a>. Convert a PNG screenshot to JPEG before targeting a size — PNG is lossless and often cannot get under 200&nbsp;KB without shrinking the dimensions a lot.</li>
</ul>
<h2>Common mistakes</h2>
<ul>
<li><strong>Renaming the extension.</strong> Changing <code>photo.png</code> to <code>photo.jpg</code> does not re-encode anything; the file stays large and some uploaders reject it. Convert instead.</li>
<li><strong>Sending a screenshot of the photo.</strong> A screenshot of a photo includes the viewer chrome and screen colour profile, and usually lands bigger than the original.</li>
<li><strong>Shrinking the width but not the height.</strong> Always scale proportionally; a stretched portrait is an instant rejection on any ID photo.</li>
<li><strong>Compressing an already compressed file.</strong> Each pass adds softness. Go back to the original for the second attempt.</li>
<li><strong>Ignoring other requirements.</strong> Plenty of forms also demand a minimum size, a specific pixel dimension or a plain background. Check those before spending time on the KB number.</li>
<li><strong>Assuming the file on your disk is the file being uploaded.</strong> Check the size in the file manager after download; the browser card is accurate, but the destination matters.</li>
</ul>
<h2>Privacy</h2>
<p>Hitting a size limit almost always involves a photo you would not post publicly: an ID snapshot, a passport portrait, a signed form you scan. <a href="/tools/resize-image-to-kb/">Resize Image to KB</a> uses the browser’s canvas on your device, so the photo is never uploaded — the only place it goes is the form you choose. It also means there is no daily quota and no queue; the search runs at the speed of your own computer.</p>
<p>When you are done, check what the file still carries: phone photos often include GPS coordinates. <a href="/tools/remove-exif-metadata/">EXIF Viewer &amp; Metadata Remover</a> strips that before you send the file on, and our <a href="/guides/exif-metadata-privacy/">EXIF guide</a> explains what is hiding in there.</p>
<h2>Quick checklist</h2>
<ul>
<li>Use the exact KB limit the form states.</li>
<li>Enter the required max width when one is given.</li>
<li>Pick JPEG unless the form allows WebP.</li>
<li>Zoom to 100% and check sharpness.</li>
<li>Strip location metadata before sending personal photos.</li>
</ul>`,
    faqs: [
      ['What is the best way to get an image under 200 KB?', 'Set the target size to 200 KB, keep the proportions and use JPEG. If the result looks soft, enter the maximum pixel width the form allows so quality is spent on fewer pixels.'],
      ['Why is my PNG still over the limit?', 'PNG is lossless — it stores every pixel exactly, so a photograph stays large. Convert it to JPEG or WebP first, then target the size.'],
      ['Will the image keep its proportions?', 'Yes. Scaling is proportional; only a width limit you set explicitly will reduce the dimensions.'],
      ['Is the tool free and private?', 'Yes. The size search runs in your browser with no upload, no account and no watermark. Once the page has loaded it works offline.']
    ]
  }
];
