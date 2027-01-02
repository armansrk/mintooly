/* Complete articles — batch A (PDF conversion, PDF rotation, accessibility contrast, JSON → TypeScript). */

export const GUIDES_COMPLETE_A = [
  {
    slug: 'convert-pdf-to-word-free',
    title: 'How to Convert a PDF to Word Free (and Keep the Formatting)',
    description: 'Convert a PDF into an editable .docx in your browser, understand why some files convert cleanly and others do not, and fix the layout when it breaks.',
    cat: 'pdf',
    tools: ['pdf-to-word', 'pdf-to-text', 'pdf-info', 'compress-pdf', 'pdf-to-jpg', 'split-pdf'],
    date: '2027-01-01',
    updated: '2027-01-01',
    mins: 7,
    figures: [
      {
        id: 'compare', kind: 'compare', title: 'Text PDF vs scanned PDF',
        head: ['Text-based PDF', 'Scanned PDF'],
        rows: [
          ['What the file stores', 'Characters, fonts, positions', 'Pictures of pages'],
          ['Converted to Word', 'Editable paragraphs', 'Images, no editable text'],
          ['What to do first', 'Convert immediately', 'Run OCR or extract page images']
        ],
        caption: 'A PDF only converts to editable text when the file actually contains text. Scans are images, so they need OCR before conversion.',
        alt: 'Comparison table: text-based PDFs convert to editable Word paragraphs, scanned PDFs convert to images and need OCR first'
      },
      {
        id: 'sizes', kind: 'bars', title: 'When to convert only part of the document', unit: 'pages',
        items: [
          { label: 'Contract you must edit', value: 1 },
          { label: 'Only chapter 3 is needed', value: 3 },
          { label: 'Whole report, keep layout', value: 12 }
        ],
        caption: 'Converting fewer pages is faster and produces a smaller .docx — split or extract the pages you need first.',
        alt: 'Bar chart showing the number of pages worth converting: a single contract page, chapter three, or a twelve page report'
      }
    ],
    sources: [
      ['PDF format overview — Adobe', 'https://www.adobe.com/acrobat/about-adobe-pdf.html'],
      ['ISO 32000-1: PDF 1.7 reference', 'https://opensource.adobe.com/dc-acrobat-sdk-docs/pdfstandards/pdfreference1.7old.pdf'],
      ['PDF/UA and accessibility of PDF documents — W3C', 'https://www.w3.org/WAI/standards-guidelines/pdf/']
    ],
    faqs: [
      ['Is the conversion really free and private?', 'Yes. The PDF is read and rebuilt inside your browser tab, so the file is never uploaded to a server. There is no account, no watermark and no limit on page count.'],
      ['Why does my converted document look broken?', 'The PDF probably does not contain paragraph information — design exports and print-to-PDF files store glyphs at coordinates. The converter has to guess where paragraphs and columns end, and longer documents give it more chances to guess wrong.'],
      ['Can it convert a scanned PDF to editable text?', 'Not directly. A scan is an image, so there are no characters to recover. Run optical character recognition (OCR) first, or use PDF to Text after OCR, then convert the text version.'],
      ['Does the conversion preserve tables, headers and images?', 'Simple tables usually survive. Complex tables with merged cells, repeating page headers and floating images often need a few minutes of manual cleanup in Word.'],
      ['Will the .docx open in Google Docs and LibreOffice?', 'Yes. The output is a standard Office Open XML document, which Word, Google Docs, LibreOffice Writer and Pages all open.']
    ],
    body: `
<p>You have a PDF and you need to change one sentence in it. Copying from the PDF gives you a wall of broken lines, and retyping a ten-page contract is not an option. Converting the file to a Word document is the usual answer — and the result depends far more on how the PDF was made than on which converter you pick. This guide explains what a converter actually does, how to get a clean result, and what to do when your file is a scan.</p>

<h2>What actually happens when a PDF becomes a Word file</h2>
<p>A PDF is not a document with paragraphs. It is a page description: draw this character at these coordinates, in this font, at this size. A Word file is the opposite — it is a document model built from paragraphs, runs, styles and tables. Conversion means rebuilding the second model from the first: deciding where each line ends, which lines belong to one paragraph, where a column stops, and whether a row of aligned cells is a real table or a set of tabs.</p>
<p>That is why conversion quality swings so wildly. A PDF exported from Word, Google Docs or LibreOffice still contains the logical structure the converter needs, so headings stay headings, bold stays bold and bullets stay bullets. A PDF produced by a design tool or a “print to PDF” driver only has positioned glyphs, so every paragraph is a best guess. Knowing which kind of file you have tells you what to expect before you press convert.</p>
<p>If you want to check what is inside your file first, <a href="/tools/pdf-info/">PDF Info</a> reports page count, page size, the producer application and whether text is present. A producer like “Word” or “LibreOffice” is a good sign; “Scanner” or “ImageMagick” usually means the page is a picture.</p>

<h2>Step by step: convert a PDF to Word</h2>
<ol>
<li>Open <a href="/tools/pdf-to-word/">PDF to Word</a>. The page runs the conversion inside your browser tab, so the document never leaves your device.</li>
<li>Drop the PDF onto the page or pick it with the file chooser.</li>
<li>Wait for the conversion to finish. Files with many pages and embedded images take a few seconds longer because the layout reconstruction runs on your device.</li>
<li>Download the generated .docx and open it in Word, Google Docs or LibreOffice Writer.</li>
<li>Scroll to the last page and check every table against the original PDF before you send the file to anyone.</li>
</ol>
<p>When you only need the words — to paste into an email, a spreadsheet or a document you are rewriting — <a href="/tools/pdf-to-text/">PDF to Text</a> is faster and gives cleaner text than converting to Word and copying out of it.</p>

<!--art:compare-->

<h2>Reading the two kinds of PDF before you convert</h2>
<p>Open the file and try to select a sentence. If the words highlight, the PDF has a text layer and the converter has something to work with. If the whole page highlights as one block, or nothing highlights at all, the page is an image. That one test saves a lot of confusion.</p>
<p>Scanned documents, phone photos saved as PDF and faxes fall into the second group. Conversion will produce a .docx full of pictures, which is technically correct but useless for editing. If you see that result, do not keep re-running the converter — the file simply has no text to recover.</p>

<h2>Fixing a broken conversion in Word</h2>
<p>Most imperfect conversions fail in the same four places, and each has a quick fix:</p>
<ul>
<li><strong>Paragraphs broken mid-sentence.</strong> Select the affected block and use Find &amp; Replace with <code>^p</code> to remove the stray line breaks, then re-flow with a single replace where a paragraph really ends.</li>
<li><strong>Headings that became bold body text.</strong> Apply the built-in Heading 1 / Heading 2 styles instead of manual formatting. That also repairs the navigation pane and the table of contents.</li>
<li><strong>Tables that became tabs.</strong> Select the rows and choose Convert Text to Table using the tab character as the separator.</li>
<li><strong>Headers and footers repeated on every page.</strong> Delete the extra copies and add a real page header in Word, so page numbers and letterhead behave when the document is edited.</li>
</ul>
<p>A five-minute cleanup on a ten-page document is normal. If the document is mostly tables, converting to a spreadsheet with <a href="/tools/pdf-to-excel/">PDF to Excel</a> preserves the grid far better than Word does.</p>

<h2>What to do with a scanned PDF</h2>
<p>For a scan, the order of operations matters. Run OCR first — Adobe Acrobat, Google Drive and most phone scanner apps can do it — and save a text-layer PDF. Then convert that new file to Word. If OCR is not an option and you only need to read the pages, <a href="/tools/pdf-to-jpg/">PDF to JPG</a> turns each page into an image you can view or send to someone who has OCR. If you need the page images placed inside a new document, <a href="/tools/pdf-to-word/">PDF to Word</a> keeps them as pictures that you can crop and reposition.</p>
<p>One warning about OCR quality: a 200 dpi scan of clean printed text is usually accurate; a photo of a curved page in poor light is not. Check names, numbers and dates by hand before trusting an OCR result in a contract or an invoice.</p>

<h2>Convert only the pages you need</h2>
<p>A 180-page annual report takes longer to convert and produces a bloated .docx, especially when you only need page 47. Use <a href="/tools/extract-pdf-pages/">Extract PDF Pages</a> or <a href="/tools/split-pdf/">Split PDF</a> to pull out the pages you actually need, convert those, and keep the rest of the document unchanged.</p>
<p>If the finished .docx is too heavy to email, <a href="/tools/compress-pdf/">Compress PDF</a> can shrink the source PDF first, which also reduces the images carried into the Word file. For email limits in general, our guide on <a href="/guides/shrink-a-pdf-to-a-target-size/">shrinking a PDF to a target size</a> walks through the numbers.</p>

<h2>Privacy: local conversion versus upload converters</h2>
<p>Most “free online converters” upload your file to a server, process it there and send back a link that expires. That is fine for a restaurant menu, and a bad idea for a passport scan, a medical letter or anything under an NDA. A browser-based converter such as <a href="/tools/pdf-to-word/">PDF to Word</a> does the work with JavaScript on your own machine: there is no upload, no queue and no copy of your document on someone else's disk.</p>
<p>That also means it works offline after the first load, because the site is an installable web app. If you want to know how we compare with the big upload services, see <a href="/compare/toolkitsmith-vs-smallpdf/">ToolkitSmith vs Smallpdf</a>.</p>

<h2>Converting a folder of PDFs</h2>
<p>If you are converting a stack of invoices or class handouts, work through them one at a time rather than dropping twenty files onto the page and hoping. The reason is verification: every converted .docx needs a glance at its last page and at any table, and checking twenty files at the end takes far longer than checking each one as it goes. Convert, open, check, rename — the rename is the step everyone skips, which is why three files called document.docx end up in your Downloads folder.</p>
<p>Name the output with the same stem as the source and keep the originals in a separate folder. When a conversion damages something, you still have an untouched copy to redo from instead of trying to repair the Word file.</p>

<h2>What survives the trip and what does not</h2>
<p>Most structure survives well: headings, bold and italic, bullet lists, simple tables, inline images and page breaks. Things that frequently do not include footnotes and endnotes, text inside charts, form fields and checkboxes, tracked changes, and columns laid out with absolute coordinates. If the document is a fill-in form, conversion is the wrong route — fill the form in the PDF itself and sign it with <a href="/tools/sign-pdf/">Sign PDF</a>.</p>

<h2>Which route fits your document</h2>
<table>
<thead><tr><th>You need to…</th><th>Use</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Edit the text and keep the layout</td><td><a href="/tools/pdf-to-word/">PDF to Word</a></td><td>Rebuilds paragraphs, headings and simple tables</td></tr>
<tr><td>Copy the words only</td><td><a href="/tools/pdf-to-text/">PDF to Text</a></td><td>Clean plain text, no reconstruction errors</td></tr>
<tr><td>Edit numbers from a table</td><td><a href="/tools/pdf-to-excel/">PDF to Excel</a></td><td>Keeps row and column structure intact</td></tr>
<tr><td>Work on one chapter</td><td><a href="/tools/extract-pdf-pages/">Extract PDF Pages</a></td><td>Smaller, faster, easier to check</td></tr>
</tbody>
</table>
<p>If you are new to the PDF tools on the site, the <a href="/categories/pdf-tools/">PDF tools hub</a> lists all sixteen of them, from merging and splitting to redaction and signing.</p>
`,
  },

  {
    slug: 'rotate-pdf-permanently',
    title: 'How to Rotate a PDF Permanently (and Straighten Scans)',
    description: 'Fix sideways pages so the file opens the right way up everywhere: how PDF rotation flags work, how to rotate one page or the whole document, and how to deal with a tilted scan.',
    cat: 'pdf',
    tools: ['rotate-pdf', 'pdf-info', 'pdf-to-jpg', 'crop-image', 'merge-pdf', 'compress-pdf'],
    date: '2027-01-01',
    updated: '2027-01-01',
    mins: 6,
    figures: [
      {
        id: 'compare', kind: 'compare', title: 'Temporary view vs permanent rotation',
        head: ['Viewer rotate', 'Rotate then save'],
        rows: [
          ['Where it is stored', 'Only in your viewer', 'In the PDF itself'],
          ['After you close the file', 'Back to sideways', 'Stays upright'],
          ['Printing and sharing', 'Prints sideways', 'Prints correctly']
        ],
        caption: 'Rotating in the viewer changes how you see the page, not how the page is stored. Saving a rotated copy is what fixes the file for other people.',
        alt: 'Comparison table of viewer rotation versus permanent rotation: viewer rotation is lost when the file is reopened and prints sideways'
      }
    ],
    sources: [
      ['PDF page rotation attribute — PDF 1.7 reference', 'https://opensource.adobe.com/dc-acrobat-sdk-docs/pdfstandards/pdfreference1.7old.pdf'],
      ['ISO 216: paper sizes and orientations', 'https://www.iso.org/standard/36631.html'],
      ['Digital images and deskew — scan quality guidance', 'https://www.loc.gov/preservation/digital/format/']
    ],
    faqs: [
      ['Why do my pages keep turning back after I rotate them in my PDF viewer?', 'Viewer rotation is a display preference — it is not written to the file. You have to rotate and save a new PDF, which is what the Rotate PDF tool does.'],
      ['Can I rotate only one page of a PDF?', 'Yes. Select the page in the thumbnail list, rotate it once or twice, and leave the others alone. Mixed orientations are valid in PDF and common in documents that include a landscape chart.'],
      ['Does rotation reduce quality or change file size?', 'No. Rotation changes a number in the page dictionary, so text stays sharp and vector graphics stay vector. A rotated save is usually exactly the same size.'],
      ['My scan is tilted by a few degrees, not 90 — can I fix that?', 'A small tilt is not rotation. Straighten it by re-scanning with the page flat, or convert the page to an image, crop it and rotate it by the small angle before rebuilding the PDF.'],
      ['Does rotating work offline and without uploading?', 'Yes. The file is rewritten in your browser with no upload, so passports, medical letters and contracts never leave your device.']
    ],
    body: `
<p>Every so often a PDF arrives with its pages sideways: a contract shot on a phone, a landscape table dropped into a portrait report, a scan where the feeder fed the paper the wrong way. Rotating in the viewer does not stick, and the person you send it to sees the same sideways page. This guide explains why, and how to rotate pages so the fix is saved in the file.</p>

<h2>Why viewer rotation does not stick</h2>
<p>Every page in a PDF has a rotation attribute — zero, 90, 180 or 270 degrees — that tells the viewer how to lay the page out before drawing it. You can change it without touching a single pixel of content, which is why rotation is lossless and instant.</p>
<p>Most desktop viewers treat rotation as a temporary view setting and never write it back. The page looks right on your screen, then opens sideways the next time, and prints exactly as stored. To fix the file for everybody you have to save a new PDF with the updated attribute. That is what <a href="/tools/rotate-pdf/">Rotate PDF</a> does, inside your browser.</p>

<h2>Step by step: rotate the pages and save the result</h2>
<ol>
<li>Open <a href="/tools/rotate-pdf/">Rotate PDF</a> and drop the file onto the page.</li>
<li>Each page appears as a thumbnail. Click a page and use the rotate button to turn it clockwise; the button is cumulative, so two clicks make 180 degrees.</li>
<li>Use the rotate-all control when the whole document arrived sideways from a phone scan.</li>
<li>Check the thumbnails once more before saving — thumbnails show the stored orientation, so if they look upright, the file is correct.</li>
<li>Download the rotated PDF. The content is copied unchanged, so text stays selectable and nothing is re-compressed.</li>
</ol>
<p>If you want to confirm the result before sending it, open the saved file with <a href="/tools/pdf-info/">PDF Info</a>. It reports page sizes, which reveals a second problem worth checking: a landscape page that was never really rotated often has an odd page size.</p>

<!--art:compare-->

<h2>Rotating one page versus the whole document</h2>
<p>Mixed orientation is normal and allowed: a portrait report with one landscape spreadsheet page, a signed page scanned upright into a sideways batch, an appendix that was assembled from another source. Rotate the individual pages rather than the document as a whole, and read through the thumbnails page by page.</p>
<p>If the whole document is uniform and just came out sideways, rotate everything at once. If the pages disagree page by page, rotate each one separately — mixing the two approaches is how people end up with a 180-degree page in the middle of the file.</p>

<h2>What rotation cannot fix: a tilted scan</h2>
<p>Rotation is a multiple of 90 degrees. A scan that is skewed by 3 or 4 degrees is not rotated, it is crooked, and no PDF rotation flag can correct that. There are three practical fixes:</p>
<ul>
<li><strong>Re-scan with the paper flat.</strong> Most scanners and phone scanning apps have a straighten or deskew option. It costs less time than editing pixels.</li>
<li><strong>Crop the tilt away.</strong> Convert the page with <a href="/tools/pdf-to-jpg/">PDF to JPG</a>, straighten it in the phone photo editor, then rebuild the PDF.</li>
<li><strong>Rebuild the page.</strong> Convert the page image, adjust it, and put the pages back together with <a href="/tools/images-to-pdf/">Images to PDF</a>, which places each image on a clean page.</li>
</ul>
<p>If the page tilt is small but the margins are wrong, <a href="/tools/crop-image/">Crop Image</a> handles the trimming on the image before you rebuild the document.</p>

<h2>Rotating a page that contains a signature or a stamp</h2>
<p>Signed contracts and stamped certificates deserve a warning. Rotation is safe for the signature itself because nothing is redrawn, but it will also rotate the page around it, and a signature that was placed at the bottom of a landscape sheet can end up along the side. If the document has already been signed, rotate only the pages that no one signed, or leave the whole file alone and ask the sender to re-export it upright. When the page is unsigned, rotate first and sign afterwards with <a href="/tools/sign-pdf/">Sign PDF</a> so the signature lands in the right place.</p>

<h2>Rotation, page size and printing</h2>
<p>After rotation, a page that was built as a landscape page stays landscape; you have only changed which way it is displayed. If the printed result is still wrong, the issue is the paper size, not the angle. A4 is 210 by 297 millimetres in portrait and 297 by 210 in landscape, and many printers swap in letter paper if the job does not specify. That difference explains the white strip people see along one edge.</p>
<p>When the goal is a clean print rather than an edited file, the reliable route is: rotate, save, open the result and print with “fit to page”. If the document is large and slow to print, <a href="/tools/compress-pdf/">Compress PDF</a> will reduce the embedded images first.</p>

<h2>Rotation in a workflow: phone scans and merged documents</h2>
<p>Phone scanners produce folders of images, one per page, and one of them is usually upside down. The order that works: put the pages into a PDF with <a href="/tools/images-to-pdf/">Images to PDF</a>, rotate the offending pages with <a href="/tools/rotate-pdf/">Rotate PDF</a>, and only then merge into the rest of the dossier with <a href="/tools/merge-pdf/">Merge PDF</a>. Rotating before merging is faster because each file is smaller and easier to eyeball.</p>
<p>It also protects against a subtle mistake: a page that looks fine on screen but has its text at 180 degrees is still selectable and searchable, so it is easy to send out unchecked. Look at every thumbnail once before you export.</p>

<h2>Why the rotated page still prints differently</h2>
<p>Printing is where rotation mistakes surface. A page that was built as a landscape design and then rotated to portrait keeps its original dimensions; the content is now sideways inside a taller frame, so the printer scales the whole thing down and leaves white bands. The fix is not another rotation but a new page size: rotate the page, then print with “fit to page” rather than “actual size”, or rebuild the page as an image on a correctly sized sheet.</p>
<p>This also explains the classic complaint “it looks fine on screen but the printout is half empty”. On screen the viewer zooms to the page and hides the mismatch; the printer obeys the MediaBox. Check the page size in <a href="/tools/pdf-info/">PDF Info</a> before you blame the printer or the paper tray.</p>

<h2>Phone scans and automatic rotation</h2>
<p>Phone scanner apps try to detect orientation automatically and get it wrong on ticket stubs, receipts and pages with a big logo at the top. That is not a reason to re-scan: open the file in any viewer, find the pages that are wrong, and rotate only those. It takes about fifteen seconds and preserves the resolution you already captured.</p>
<p>One more habit that pays off: after rotating, always scroll to the end before saving. It is remarkably common to fix page one and miss the last page, which came from the same batch and has the same problem. Thumbnails make that mistake obvious — use them.</p>

<h2>Privacy when rotating sensitive documents</h2>
<p>Rotation is one of those operations people do to passports, ID cards, medical records and signed contracts — exactly the files that should not be uploaded to a random web service. <a href="/tools/rotate-pdf/">Rotate PDF</a> rewrites the file inside your browser, with no upload and no server-side copy. If you are comparing services, <a href="/compare/toolkitsmith-vs-ilovepdf/">ToolkitSmith vs iLovePDF</a> lays out where each one processes files.</p>
<p>For the wider set of fixes that documents usually need — splitting, merging, watermarking, redaction — start from the <a href="/categories/pdf-tools/">PDF tools hub</a>, and read <a href="/guides/split-pdf-into-pages/">how to split a PDF into pages</a> next.</p>
`,
  },

  {
    slug: 'wcag-contrast-ratio-guide',
    title: 'WCAG Contrast Ratio: How to Check Text Is Readable (AA and AAA)',
    description: 'What the WCAG contrast thresholds really mean, how the ratio is calculated from hex colours, and how to test and fix low-contrast text, buttons and placeholders.',
    cat: 'web',
    tools: ['contrast-checker', 'color-converter', 'image-palette-generator', 'design-system-generator', 'web-design-checklist', 'meta-tag-generator'],
    date: '2027-01-01',
    updated: '2027-01-01',
    mins: 8,
    figures: [
      {
        id: 'compare', kind: 'compare', title: 'What WCAG asks for',
        head: ['AA (minimum)', 'AAA (enhanced)'],
        rows: [
          ['Body text', '4.5:1', '7:1'],
          ['Large text (18pt+ or 14pt bold)', '3:1', '4.5:1'],
          ['Icons, inputs, focus rings', '3:1', '3:1']
        ],
        caption: 'WCAG 2.2 levels: 1.4.3 and 1.4.6 for text, 1.4.11 for non-text elements such as inputs and icons.',
        alt: 'Table of WCAG contrast thresholds: AA requires 4.5 to 1 for body text and 3 to 1 for large text; AAA requires 7 to 1 and 4.5 to 1'
      },
      {
        id: 'examples', kind: 'bars', title: 'Contrast of five foreground colours on white', unit: ':1',
        items: [
          { label: '#000000 (black)', value: 21 },
          { label: '#2563EB (blue link)', value: 5.2 },
          { label: '#767676 (grey text)', value: 4.5 },
          { label: '#949494 (light grey)', value: 3.0 },
          { label: '#A0A0A0 (placeholder)', value: 2.6 }
        ],
        caption: 'Contrast of five text colours against a white background. #767676 is about the lightest grey that still passes AA for body text; #A0A0A0 is readable only as a large decorative label.',
        alt: 'Bar chart of contrast ratios on white: black 21 to 1, blue 5.2, grey 4.5, light grey 3.0, placeholder grey 2.6'
      }
    ],
    sources: [
      ['WCAG 2.2 — Contrast (Minimum) 1.4.3', 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html'],
      ['WCAG 2.2 — Non-text Contrast 1.4.11', 'https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html'],
      ['WCAG 2.2 Recommendation', 'https://www.w3.org/TR/WCAG22/'],
      ['Web Content Accessibility Guidelines overview — W3C WAI', 'https://www.w3.org/WAI/standards-guidelines/wcag/']
    ],
    faqs: [
      ['What contrast ratio does WCAG require?', 'For AA, normal body text needs at least 4.5:1, large text (18pt, or 14pt bold) needs 3:1, and non-text elements such as input borders and icons need 3:1. AAA raises body text to 7:1 and large text to 4.5:1.'],
      ['How is the contrast ratio calculated?', 'Each colour is converted from sRGB to relative luminance on a 0–1 scale, then the ratio is (lighter + 0.05) / (darker + 0.05). The maximum is 21:1 for black on white and the minimum is 1:1 for identical colours.'],
      ['Is 4.5:1 enough for buttons and navigation?', 'If the label is normal-size text, yes — the text still needs 4.5:1 against the button background. If the button is icon-only, or has a coloured border on a coloured page, the 3:1 non-text rule applies instead.'],
      ['Why do placeholder text and disabled states fail so often?', 'They are deliberately faded, which drops the ratio below 3:1. Placeholders should stay at least 4.5:1 because they carry instructions, and disabled controls should still be recognisable next to enabled ones.'],
      ['Does contrast matter for SEO?', 'Indirectly. Readability affects dwell time and mobile users in bright light bounce sooner; Google also tests core web vitals on mobile devices, where the same text is smaller and the same low contrast fails harder.']
    ],
    body: `
<p>Contrast is the cheapest accessibility fix there is — change one hex value and the page becomes readable for everyone in bright sunlight, with ageing eyes or with low vision. It is also the issue that automated audits flag most often, because text that looks elegant in a mockup is frequently below the legal minimum when it ships. This guide explains the thresholds, how the ratio is computed, and how to test a colour pair in seconds.</p>

<h2>What WCAG 2.2 requires</h2>
<p>The Web Content Accessibility Guidelines define four thresholds that cover almost every case:</p>
<ul>
<li><strong>4.5:1</strong> for body text at level AA (success criterion 1.4.3).</li>
<li><strong>3:1</strong> for large text — 18pt or larger, or 14pt and bold — at level AA.</li>
<li><strong>7:1</strong> for body text and <strong>4.5:1</strong> for large text at level AAA.</li>
<li><strong>3:1</strong> for non-text user interface parts: input borders, icons that carry meaning, focus outlines (criterion 1.4.11).</li>
</ul>
<p>Those numbers are ratios, not percentages. White on black is 21:1 — the maximum. Black on black is 1:1. A colour pair does not care which one is the “foreground”: what matters is the ratio between them.</p>

<h2>How the ratio is calculated</h2>
<p>Each sRGB channel is converted from its 0–255 value into a linear light value: split by 255, then apply the standard sRGB transfer function — divide by 12.92 for very dark values, otherwise add 0.055, divide by 1.055 and raise to the power 2.4. The three linear channels are then combined into relative luminance with the coefficients 0.2126 for red, 0.7152 for green and 0.0722 for blue, because the eye is far more sensitive to green light than to blue.</p>
<p>Finally the ratio is (lighter + 0.05) / (darker + 0.05). The 0.05 offset is what stops a nearly-black colour from producing an infinite ratio and keeps the scale between 1 and 21. Because the calculation uses luminance, two colours that look equally dark to the eye — a saturated blue and a mid grey — can have very different ratios.</p>

<h2>Step by step: check a colour pair</h2>
<ol>
<li>Open <a href="/tools/contrast-checker/">Contrast Checker</a>. Both fields accept hex codes, so you can paste values straight out of a stylesheet or a design file.</li>
<li>Enter the text colour and the background colour. If you need RGB converted to hex first, <a href="/tools/color-converter/">Color Converter</a> handles hex, rgb(), hsl() and named colours.</li>
<li>Read the ratio and the pass/fail line. The tool reports the result for normal text at AA and AAA as well as large text, so you do not have to remember which threshold applies.</li>
<li>If it fails, adjust the colour and re-check. Darkening a light background and lightening a dark background both raise the ratio; nudging readability usually takes two or three tries.</li>
<li>Record the new value in your design tokens so the fix survives the next redesign. <a href="/tools/design-system-generator/">Design System Generator</a> will emit a palette with the corrected shades in CSS custom properties.</li>
</ol>

<!--art:compare-->

<!--art:examples-->

<h2>The places contrast breaks in real interfaces</h2>
<p>Body text is rarely the problem. The failures cluster in five places:</p>
<div class="tn-callout">
<ul>
<li><strong>Placeholder text.</strong> The grey hint inside an input is often 30% opacity, which lands near 2.5:1. Placeholders carry instructions, so keep them at 4.5:1 or move the hint to a visible label.</li>
<li><strong>Secondary labels and metadata.</strong> Date stamps, breadcrumbs and helper text are not decoration — a user who cannot read the error message cannot fix the form.</li>
<li><strong>Coloured buttons.</strong> A white label on a saturated brand colour is frequently 3.5–4.5:1. Either darken the background or use a dark label on a light tint.</li>
<li><strong>Focus outlines.</strong> A 1px light-grey ring on white fails the 3:1 non-text rule and disappears for keyboard users. Two-tone rings are a common fix.</li>
<li><strong>Charts and status colours.</strong> Red/green status text needs a symbol or a word next to it; colour alone is not a label for anyone who cannot distinguish the two.</li>
</ul>
</div>
<p>A quick audit route: take a screenshot of the page, run it through <a href="/tools/image-palette-generator/">Image Palette Generator</a> to pull the real colours the interface uses, and test the worst pairs first. It finds the sneaky translucent overlays that never appeared in the design file.</p>

<h2>Fixing a failing colour without redesigning the page</h2>
<p>Work in lightness, not in hue. Increasing or decreasing the background’s lightness keeps the brand character but changes the ratio predictably. If you need a specific target, convert the background to HSL, change the L value only, and check again — a darkening of 10–15 points in HSL lightness is usually enough to move from 3:1 to 4.5:1.</p>
<p>When the background is an image or a gradient, add a solid scrim behind the text instead of changing the image. A semi-transparent black panel at 55% over a photo makes white text pass on almost any picture, and it keeps the text legible in every viewport size.</p>
<p>Two more rules that come from the same guideline and cost nothing: never use colour as the only way to convey meaning, and always give text enough size. A 12px grey caption at 4.5:1 is still hard to read on a phone, whereas the same caption at 14px at 5:1 is comfortable.</p>

<h2>Contrast, mobile and SEO</h2>
<p>Contrast is not only a compliance checkbox. Google’s page experience signals are measured on mobile, where text is smaller and ambient light is worse; low-contrast pages are abandoned faster, and abandonment shows up as lower engagement. Accessibility improvements that also help sighted users in a hurry are the easiest ones to justify to a product owner.</p>
<p>If you are checking a whole landing page rather than a single pair, the <a href="/tools/web-design-checklist/">Web Design Checklist</a> covers the other structural points (heading order, alt text, tap targets, meta tags) that accessibility audits check alongside contrast, and the <a href="/guides/web-design-launch-checklist/">launch checklist guide</a> walks through them in order.</p>

<h2>Contrast for errors, focus and disabled states</h2>
<p>States are where accessibility work quietly breaks. An error message in light red on white can sit at 2.8:1 and become unreadable exactly when a user needs it; a disabled button should look inactive, but its label still has to be legible enough to know what the button does. A practical rule set:</p>
<ul>
<li>Error text: darken the red until it passes 4.5:1 against the page background, and add an icon or the word “Error” so colour is not the only signal.</li>
<li>Focus ring: at least 3:1 against both the component and the page. The safest pattern is a two-tone ring — a dark outline inside a light outline — because one of the two always has contrast.</li>
<li>Disabled controls: drop the opacity to about 55% but keep the label above 3:1, and never rely on “greyed out” as the only explanation of why something is unavailable.</li>
<li>Charts and status badges: pair colour with a shape, a number or a short label. Colour alone fails for roughly one in twelve men.</li>
</ul>
<p>Test the states at the same time as the resting colour. Most contrast bugs reported after launch are state colours that were never checked, because the default view passes and the error view was never opened in a browser.</p>

<h2>Contrast in dark mode</h2>
<p>Dark mode flips the problem. A brand colour that passed on white now sits on a near-black surface and may fail in the other direction; a light grey that was too faint on white becomes comfortable. Test both modes with the same tool rather than assuming the ratio is preserved. In practice you need two sets of tokens: one for light surfaces and one for dark, each verified independently.</p>
<p>For a summary of what we compare against accessible design tools, see <a href="/compare/toolkitsmith-vs-codebeautify/">ToolkitSmith vs Code Beautify</a>, and for the colour maths in more depth read <a href="/guides/hex-vs-rgb-color-conversion/">hex vs RGB colour conversion</a>.</p>
`,
  },

  {
    slug: 'json-to-typescript-types',
    title: 'JSON to TypeScript Types: Turn an API Response into Interfaces',
    description: 'Generate TypeScript interfaces from a JSON sample in your browser, then harden them: optional fields, nulls, arrays, unions and the places where any should be unknown.',
    cat: 'dev',
    tools: ['json-to-typescript', 'json-formatter', 'json-minifier', 'json-to-csv', 'csv-to-json', 'json-to-yaml'],
    date: '2027-01-01',
    updated: '2027-01-01',
    mins: 8,
    figures: [
      {
        id: 'compare', kind: 'compare', title: 'What the generator infers from a sample',
        head: ['Sampled value', 'Generated type'],
        rows: [
          ['"id": 42', 'id: number'],
          ['"tags": ["a", "b"]', 'tags: string[]'],
          ['"note": null', 'note: string | null'],
          ['missing on some rows', 'field?: string']
        ],
        caption: 'A generator can only describe what is in the sample. If the API can return null or omit the field, add the optional marker yourself.',
        alt: 'Table showing how sample JSON values map to TypeScript types: numbers, string arrays, nullable fields and optional properties'
      },
      {
        id: 'sizes', kind: 'bars', title: 'Type-checking safety by how the type is written', unit: '%',
        items: [
          { label: 'Hand-written interface', value: 100 },
          { label: 'Generated + reviewed', value: 95 },
          { label: 'Generated, untested', value: 70 },
          { label: 'any everywhere', value: 20 }
        ],
        caption: 'Relative confidence in the types at a call site. Generated types are a starting point, not a finished contract.',
        alt: 'Bar chart comparing confidence in types: hand written 100 percent, generated and reviewed 95, generated untested 70, any 20'
      }
    ],
    sources: [
      ['TypeScript Handbook — object types', 'https://www.typescriptlang.org/docs/handbook/2/objects.html'],
      ['TypeScript Handbook — everyday types', 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html'],
      ['JSON specification (RFC 8259)', 'https://www.rfc-editor.org/rfc/rfc8259']
    ],
    faqs: [
      ['Is my JSON sent anywhere?', 'No. The generator runs in your browser, so API payloads, tokens and customer data never leave your device. You can confirm it works offline after the first load.'],
      ['Should generated types be committed to the repository?', 'Yes — once you have reviewed them. Commit them next to your API client and add a comment pointing at the endpoint they describe, so the next person knows the contract they represent.'],
      ['How do I handle fields that are sometimes missing?', 'Mark them optional with a question mark: name?: string. Deriving that from one sample is impossible, so check the API documentation or log a few real responses and look for absent keys.'],
      ['Should I use interface or type in TypeScript?', 'Both describe object shapes. interface is extendable and commonly used for public shapes; type is handy for unions and intersections. Pick one convention and keep it across the project.'],
      ['What is the difference between any and unknown?', 'any switches type checking off for that value and everything derived from it. unknown keeps the check on — you must narrow the value before you can touch a property, which is what you want for data coming from an API or a form.']
    ],
    body: `
<p>You are wiring a new endpoint into a TypeScript app and the response has fourteen nested fields. Typing it by hand takes twenty minutes and, inevitably, one field ends up with the wrong type and only surfaces on a Friday evening. Generating the interfaces from a real response gets you 90% of the way in one paste — as long as you treat the output as a draft and harden it before anyone relies on it.</p>

<h2>What the generator can and cannot know</h2>
<p>A JSON-to-TypeScript converter looks at an actual sample and infers the narrowest type that describes it: strings become <code>string</code>, numbers become <code>number</code>, arrays are typed from their elements, and nested objects become named interfaces. If the sample contains an object that appears in a list, the generator merges the shapes into one interface and marks the fields that were not present in every row as optional.</p>
<p>What it cannot know is what is not in the sample. It cannot tell you that <code>note</code> is null for half of all users, that <code>tags</code> is an empty array rather than <code>never[]</code>, that IDs are numeric strings, or that two fields are mutually exclusive. Those are contract facts, and getting them right is what makes the difference between types that protect you and types that merely describe your test fixture.</p>

<h2>Step by step: generate the interfaces</h2>
<ol>
<li>Open the endpoint in a browser tab or your HTTP client and copy a response — a real one with as many distinct records as you can get, since more rows means better inference.</li>
<li>Paste it into <a href="/tools/json-to-typescript/">JSON to TypeScript</a>. The sample is formatted and converted locally in your browser.</li>
<li>Read the generated interfaces before you copy them. Check the root type name and every property whose type looks too specific.</li>
<li>Paste into a file such as <code>src/api/types/orders.ts</code>, and add a comment with the endpoint, the date of the sample and the API version.</li>
<li>Change every field that can be null to <code>| null</code>, and every field that the API may omit to a question mark.</li>
</ol>
<p>If the response is minified and one huge line is hard to read, <a href="/tools/json-formatter/">JSON Formatter</a> pretty-prints it with a collapsible tree first. If the operation showed a nested JSON string inside a field, unescape it once with the formatter before generating types, otherwise the generator will produce a <code>string</code> where you expected an object.</p>

<!--art:compare-->

<h2>Hardening the generated types</h2>
<p>Three edits turn a generated file into a contract that will catch bugs:</p>
<ul>
<li><strong>Nullable fields.</strong> If the API sends <code>null</code> for “not set yet”, write <code>string | null</code>. TypeScript will then force you to handle the empty case instead of crashing at runtime on <code>.toLowerCase()</code>.</li>
<li><strong>Optional vs nullable.</strong> A missing key and a key whose value is null are different. Use <code>field?: string | null</code> when the API does both, and read the docs before guessing.</li>
<li><strong>Unknown for untrusted input.</strong> Parse JSON with a typed boundary: declare <code>const raw: unknown = await res.json()</code> and narrow it with a small validator before you trust the interface. Generated interfaces describe what the data should be, not what it is.</li>
</ul>

<h2>Nested shapes and reusable sub-interfaces</h2>
<p>An endpoint that returns orders with line items, addresses and totals generates several interfaces. Keep them all in one file and reuse them for other endpoints rather than regenerating the same <code>Address</code> shape in five files. When two generated types collide, rename the more specific one — <code>Address</code> for the shared type, <code>ShippingAddress</code> for the order-specific variant that includes a delivery window.</p>
<p>Watch for arrays that the generator types as <code>never[]</code>: that happens when your sample contained an empty list. Widen it manually to the element type you know the API returns, or you will get a type error the moment real data arrives.</p>

<h2>Where the types should live</h2>
<p>Types are the seam between the API and the rest of your code, so give them a home and a rule. A common layout is <code>src/api/types/&lt;resource&gt;.ts</code> for wire shapes and <code>src/models/</code> for the normalised shapes your components use. The fetch layer converts one into the other — dates become <code>Date</code>, snake_case keys become camelCase, null strings become undefined — which keeps the messiness of the API out of the UI.</p>
<p>For the rest of the pipeline, <a href="/tools/json-to-csv/">JSON to CSV</a> is the fastest way to dump a response into a spreadsheet for review, and <a href="/tools/json-to-yaml/">JSON to YAML</a> helps when the response needs to become configuration. The reverse direction is covered by <a href="/tools/csv-to-json/">CSV to JSON</a>.</p>

<h2>Practical workflow for an existing codebase</h2>
<p>If you are adding types to a project that already uses <code>any</code>, do it in slices. Generate the types for one endpoint, tighten that call site, run the compiler, and commit. Repeating this once per endpoint turns a vague codebase into one where changing a field on the server produces a compiler error instead of a blank screen.</p>
<p>If you are building a reusable schema for a form or a database table, the <a href="/tools/design-system-generator/">Design System Generator</a> and the rest of the <a href="/categories/developer-tools/">developer tools hub</a> cover the surrounding work — formatting, hashing, regex testing and the other small utilities that come up while wiring an API.</p>

<h2>A worked example</h2>
<p>Take this response from an orders endpoint:</p>
<pre><code>{
  "orders": [
    { "id": 1043, "status": "shipped", "total": 89.5, "coupon": null,
      "items": [ { "sku": "A-12", "qty": 2 } ] },
    { "id": 1044, "status": "pending", "total": 12, "items": [] }
  ],
  "nextPage": null
}</code></pre>
<p>The generated file looks close to the code below. The edits a person has to add are marked in the comments:</p>
<pre><code>export interface OrderItem {
  sku: string;
  qty: number;
}

export interface Order {
  id: number;
  status: "shipped" | "pending";   // narrow the string to the real states
  total: number;
  coupon?: string | null;          // optional and nullable
  items: OrderItem[];
}

export interface OrdersResponse {
  orders: Order[];
  nextPage: string | null;         // null on the last page
}</code></pre>
<p>Two things are worth noticing. First, the generator produced <code>status: string</code>; narrowing it to a union of the states the API documents turns a whole class of impossible values into compile errors. Second, one row had an empty <code>items</code> array, which is exactly the case where inference can produce a type that is too narrow or too loose — confirm it against a real response before relying on it.</p>

<h2>Keeping types in sync with the API</h2>
<p>Types drift the moment the server changes. Two cheap habits keep them honest: store the sample response beside the type file as a fixture and run <code>tsc --noEmit</code> in CI, and add one integration test that validates a live response with a runtime schema. When the API adds a field you will not notice, and that is fine — extra properties are safe. When it renames or removes one, the compiler or the test catches it before your users do.</p>

<h2>Related reading</h2>
<p>For the rest of the JSON toolchain see <a href="/guides/json-formatting-guide/">the JSON formatting guide</a>. If you need to turn a table of records the other way round, <a href="/guides/csv-to-json-and-back/">CSV to JSON and back</a> covers the conversion rules, <a href="/guides/base64-encoding-explained/">base64 encoding explained</a> covers payloads embedded in tokens, and <a href="/compare/toolkitsmith-vs-codebeautify/">ToolkitSmith vs Code Beautify</a> compares the developer tools side by side.</p>
`,
  }
];
