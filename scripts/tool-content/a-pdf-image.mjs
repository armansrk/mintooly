export default {
  'merge-pdf': {
    intro:
      'Merge PDF takes two or more PDF files from your computer and writes them into a single new document called merged.pdf. Behind the page, the pdf-lib library loads each file you select and copies its pages, in the order the files appear in your selection list, into a fresh PDF. There is no server in the loop: the files are read as byte arrays inside the browser tab, so a signed contract, medical record or internal report never leaves your machine. Because the tool copies pages rather than re-rendering them, text stays selectable and vector graphics and embedded fonts survive the join. The merge is purely structural, though: page sizes can differ between source files and are kept as they are, and the fresh document starts without the title, author or creation dates of the originals. It is the right tool when a tender asks for one file, when a scanned cover sheet has to go in front of an invoice, or when monthly statements should become a single bundle. If a source PDF is encrypted, the merge stops with an error and you need an unlocked copy first.',
    bullets: [
      'Combines any number of PDFs into one document; each page is copied intact, so selectable text, vector lines and embedded fonts are preserved.',
      'Pages appear in the order the files were selected — sort or rename the files beforehand, since the interface has no up or down arrows.',
      'The result is always offered as merged.pdf, with no new title, author or creation date added by the tool itself.',
      'Mixed page sizes are allowed: an A4 letterhead can be followed by a US Letter attachment without any rescaling.',
      'At least two files are required; pressing Process file with a single PDF shows the message Add at least two PDF files to merge.',
    ],
    steps: [
      'Click the Choose files or drop them here box and select two or more PDFs — you can also drag a group of files onto it.',
      'Check the order of the file names now listed in the box: that order becomes the page order in the finished document.',
      'Press the Process file button; the status line reads Working on your file while the pages are copied.',
      'Wait for the confirmation Merged N files into one PDF. above the result card.',
      'Inspect the merged.pdf card: it shows the final file size and a Download button for the new document.',
      'If a file is rejected, the error line begins with Could not process this file — remove the offending PDF and select the set again.',
    ],
    example:
      'A freelancer has to submit one dossier for a grant application: a one-page cover letter, a ten-page proposal exported from a word processor, and two scanned certificates at different page sizes. Selecting the three files in that order and pressing Process file produces merged.pdf with fourteen pages, the cover sheet first and no resampling of the scans. The status line confirms that three files were merged, the card shows the resulting file size, and Download saves it next to the original folder. Because the pages are copied rather than flattened, the grant committee can still search the proposal text.',
    tips: [
      'Encrypted PDFs are not unlocked on the way in: pdf-lib refuses to load them, so open the file in a reader that knows the password and save an unlocked copy before merging.',
      'Document-level details such as title, author and creator from the first file are not carried into merged.pdf; page content is copied, document metadata is not.',
      'Merging adds almost no overhead, but the output still holds every source page, so a 40 MB scan pack stays around 40 MB — shrink the individual scans first if the recipient enforces a size limit.',
      'Order is fixed at selection time. To move a chapter forward, clear the selection and pick the files again in the order you want rather than hunting for a reorder control.',
    ],
    privacy: [
      'Reading, page copying and writing all happen in the browser tab; the PDFs are never uploaded, which matters for contracts, payslips and identity documents.',
      'The download is a Blob created locally by pdf-lib, so the merged.pdf you save is identical to the bytes produced in memory.',
      'pdf-lib is loaded from the site’s own vendor folder and cached by the service worker, so after the first visit a merge works with the network disconnected.',
    ],
    faqs: [
      [
        'Is my PDF uploaded to a server to be merged?',
        'No. The files are read with the browser File API and processed by pdf-lib inside the tab; nothing is transmitted. You can disconnect from the internet after the page loads and still merge documents. The only network use is the initial download of the tool page and the bundled pdf-lib script.',
      ],
      [
        'Can I merge password-protected PDFs?',
        'Not directly. The tool loads each file with pdf-lib’s standard loader, which throws an error on encrypted documents, and the status line then shows Could not process this file with the library’s message. Open the protected PDF in a reader, enter the password and save or print it to an unencrypted copy first, then merge that copy.',
      ],
      [
        'Why does it say Add at least two PDF files to merge?',
        'Because a merge needs something to join. Selecting only one file shows that error when you press Process file. If you actually want to change a single document, use Extract PDF Pages, Delete PDF Pages or Split PDF instead — those accept one file and write a new document from it.',
      ],
      [
        'Will merging reduce quality or compress the PDF?',
        'No. Pages are copied as objects, not re-rendered, so text stays sharp and searchable, images keep their original resolution and nothing is recompressed. The trade-off is that the merged file is roughly the total size of its inputs; shrink the scans or images first if the final size matters.',
      ],
    ],
  },

  'split-pdf': {
    intro:
      'Split PDF cuts one PDF into several smaller documents using nothing but page numbers. You select the file, optionally type a list of ranges into the Ranges box, and press Process file. Each semicolon-separated group in that box becomes its own PDF: 1-3; 4-6; 7 produces three files, while a single group such as 2, 4-5 produces just one. If you leave the field empty, the tool plays it safe and writes every page out as an individual single-page PDF — handy for turning a batch scan into separate forms. Pages inside a group are sorted and de-duplicated, so 3, 1, 1 comes out as pages 1 and 3. When more than one part is produced they are packed into a zip archive named after your file (report-split.zip) with members part-1.pdf, part-2.pdf and so on; a single part downloads directly as part-1.pdf. Copying with pdf-lib keeps the original text layer, vector graphics and embedded fonts.',
    bullets: [
      'The Ranges box accepts comma-separated page numbers and hyphen ranges inside each group, with semicolons separating one output file from the next.',
      'Leaving Ranges empty saves every page of the document as its own single-page PDF.',
      'One group gives a direct part-1.pdf download; two or more groups are zipped as yourfile-split.zip containing part-1.pdf, part-2.pdf and so on.',
      'Page numbers inside a group are tidied automatically: duplicates are dropped and the order is sorted ascending, and numbers beyond the document length are ignored.',
      'Splitting copies pages without re-rendering, so each output keeps the source page size, image resolution and text layer.',
    ],
    steps: [
      'Click Choose a file or drop it here and pick the single PDF you want to divide.',
      'Type your groups into the Ranges box, for example 1-3; 4-6; 7 for three files, or leave it empty to put every page in its own PDF.',
      'Press Process file; the status line shows Working on your file while the source pages are copied.',
      'For one group the result card shows part-1.pdf with Split complete. above it, ready to Download.',
      'For several groups download yourfile-split.zip and unpack it to find part-1.pdf through part-N.pdf in group order.',
      'Repeat with a different range list if you need other cuts — the original file on disk is never modified.',
    ],
    example:
      'A 40-page employee handbook has to be handed to three departments with different chapters. Typing 1-8; 9-26; 27-40 in the Ranges box and pressing Process file returns a single handbook-split.zip that unpacks into part-1.pdf, part-2.pdf and part-3.pdf, matching the three sections exactly. Because groups are separated by semicolons, the comma syntax inside a group (for example 9-14, 17-26) can skip a divider page that belongs nowhere. The archive is assembled in the browser from the local file, so the handbook never reaches a splitting service.',
    tips: [
      'Semicolons, not commas, create new files: 1-3, 5 is one PDF containing pages 1, 2, 3 and 5, while 1-3; 5 gives two separate files.',
      'Ranges count physical pages from 1 in file order — printed page numbers, Roman numerals on front matter or logical labels are ignored.',
      'Need the whole document minus a few pages? Use Delete PDF Pages instead; Split always starts from a range list of what to keep.',
      'Leaving Ranges empty on a 300-page scan produces 300 single-page PDFs in one zip; fine for scanner batches, unwieldy for an ordinary report.',
    ],
    privacy: [
      'The PDF is opened with the browser’s file reader and split by pdf-lib in the tab; no page, filename or range typed into the form is sent to a server.',
      'The zip archive is assembled in memory from the same local bytes, so the smaller PDFs are as private as the original document.',
      'Once the page and the pdf-lib script are cached, splitting keeps working without a network connection.',
    ],
    faqs: [
      [
        'What syntax does the Ranges box accept?',
        'Use plain page numbers, hyphen ranges and commas inside one group, and semicolons between groups. For example 1-3, 5; 7; 10-12 creates three files: pages 1, 2, 3 and 5 in the first, page 7 in the second and pages 10 to 12 in the third. Spaces are ignored and numbers outside the document are skipped.',
      ],
      [
        'Why do I get a zip file instead of a PDF?',
        'When your range list produces more than one part, the individual PDFs are packed into a zip named after the source (report-split.zip) holding part-1.pdf, part-2.pdf and so on. With only one group there is nothing to zip, so part-1.pdf is offered directly. An empty Ranges box always produces many parts and therefore a zip.',
      ],
      [
        'Can I split a password-protected PDF?',
        'No. The loader used here cannot open encrypted PDFs and the status line reports an error instead. Remove the password in a PDF reader first, save an unlocked copy and run Split PDF on that file. The split parts are copied without re-encryption, so store the unlocked copy carefully.',
      ],
      [
        'Does splitting reorder or change my original file?',
        'Neither. Split PDF only reads the source and writes new documents in the browser; the original stays exactly as it was. Inside a group the numbers are sorted ascending and duplicates are dropped, so 5, 2, 2 yields pages 2 and 5. Page contents themselves are copied unchanged.',
      ],
    ],
  },

  'pdf-to-jpg': {
    intro:
      'PDF to JPG renders every page of a PDF as a bitmap image using the pdf.js engine, the same renderer that powers Firefox’s built-in PDF viewer. Pick a file, choose a resolution from the Image quality (scale) menu and press Process file; for each page a canvas is sized to the page dimensions multiplied by the selected scale, the page is painted onto it and the result is encoded as a PNG. The name of the page says JPG, but the files this tool writes are PNG: page-001.png, page-002.png and so on. A single-page PDF is offered directly as page-001.png, while anything longer arrives as yourfile-images.zip with the PNGs inside, zero-padded so they sort correctly in a file browser. Standard (1×) maps one PDF point to one pixel, High (1.5×) and Very high (2×) produce 108 and 144 pixel-per-inch equivalents for zooming or print. Because pdf.js rasterizes the page, the output shows exactly what the page looks like — fonts, stamps and transparency included — but the text layer is gone.',
    bullets: [
      'Every page becomes a PNG image named page-001.png, page-002.png and so on, padded to three digits so they sort in order.',
      'The Image quality (scale) menu offers three resolutions: Standard (1×), High (1.5×) and Very high (2×).',
      'A one-page PDF downloads straight as page-001.png; a longer document is packed into yourfile-images.zip.',
      'Rendering is done page by page by the bundled pdf.js library, so stamps, annotations and transparency appear as they do in a PDF viewer.',
      'Progress is shown in the status line as Rendering page 3 of 12…, and the final message reads Converted 12 pages to PNG images.',
    ],
    steps: [
      'Click Choose a file or drop it here and select the PDF you want as images.',
      'Open the Image quality (scale) menu and choose Standard (1×) for screen use, or High (1.5×) and Very high (2×) for sharper output.',
      'Press Process file; the status line counts each page as it renders, for example Rendering page 4 of 20…',
      'Wait for the message Converted N pages to PNG images.',
      'Download page-001.png directly if the PDF had one page, or yourfile-images.zip when it had several.',
      'Unzip the archive: the images are numbered in page order, so page-001.png is the first page of the document.',
    ],
    example:
      'A designer wants to show a six-page client proposal as pictures in a chat thread. Running the PDF through the converter at High (1.5×) yields proposal-images.zip with page-001.png to page-006.png, each 1.5 times the page’s point width and tall enough to read body text without zooming. The zip is unpacked on the phone and the six PNGs are dropped into the chat in sequence. If only the cover had been needed, extracting that page first or sticking to Standard (1×) would have kept each file to a few hundred kilobytes.',
    tips: [
      'The output format is PNG, not JPEG — if a service insists on .jpg uploads, pass the PNGs through Image Converter, which can also re-encode them to WebP or JPG at a chosen quality.',
      'Scale multiplies PDF points: 1× is 72 pixels per inch, 2× is 144, so a US Letter page lands at 1224 × 1584 pixels at Very high. Doubling the scale quadruples the pixel count and file size.',
      'There is no page-range picker on this tool. To convert only part of a long document, extract those pages first with Extract PDF Pages and convert the smaller PDF.',
      'Very high (2×) suits small print or signatures you plan to zoom into; Standard (1×) is usually plenty for thumbnails and previews.',
    ],
    privacy: [
      'The PDF is read in the tab and rendered by pdf.js onto a local canvas; no page leaves the browser, so ID scans or medical letters stay on your device.',
      'The zip archive is created in memory with the site’s own zip builder and downloaded straight from a Blob URL.',
      'pdf.js and its worker are served from the site’s vendor folder; after the first load the converter is cached and keeps working offline.',
    ],
    faqs: [
      [
        'Why are my images PNG when the tool is called PDF to JPG?',
        'Because that is what the renderer produces. Each page is drawn to a canvas and encoded as image/png, so the files are named page-001.png and the archive is yourfile-images.zip. If you specifically need JPG, WebP or smaller files, convert the PNGs with the Image Converter tool, which offers those formats with a quality setting.',
      ],
      [
        'What do the resolution options mean?',
        'They are scale multipliers applied to the PDF page size: Standard (1×) renders at 72 pixels per inch, High (1.5×) at 108 and Very high (2×) at 144. Higher scale gives crisper small text and larger files, because every extra pixel is rendered and stored in the PNG.',
      ],
      [
        'Can I convert only selected pages?',
        'Not here. The tool renders the whole document and writes one image per page. To shorten the job or the archive, first run Extract PDF Pages or Delete PDF Pages to make a smaller PDF containing only the pages you want, then feed that file to the converter.',
      ],
      [
        'Why did it fail on my password-protected PDF?',
        'pdf.js is given the raw bytes of your file without a password, so an encrypted document cannot be opened and the status line shows an error instead of images. Unlock it in a PDF reader and save an unprotected copy, or print it to a new PDF, before converting.',
      ],
    ],
  },

  'compress-image': {
    intro:
      'Compress Image re-encodes a single JPG, PNG or WebP picture at a lower quality setting without touching its pixel dimensions. As soon as the file is loaded, the browser draws it onto a canvas at its full original width and height and encodes the canvas back to a Blob using the format chosen in the Output format menu: JPG, WebP or PNG (lossless). The Quality slider runs from 10 to 95 and starts at 80, and it feeds the browser encoder’s quality parameter for JPG and WebP; choosing PNG makes it irrelevant because PNG is lossless. Every change to the slider or format re-runs the compression immediately, and the result card reports the before and after sizes with the percentage saved, for instance 2.4 MB → 310 KB (87% smaller). People documenting rentals, developers chasing Core Web Vitals scores and anyone emailing a scan to a size-limited inbox reach the same result in seconds. White is painted behind transparent areas when the output is JPG, while WebP and PNG keep the alpha channel.',
    bullets: [
      'Quality slider from 10 to 95, defaulting to 80, applied live as you drag; the badge next to it shows the current percentage.',
      'Three output formats: JPG, WebP or PNG (lossless). Width and height never change, only the encoding.',
      'Transparent pixels are kept for WebP and PNG and flattened onto white for JPG.',
      'The result card shows old size, new size and the saving, or says slightly larger when re-encoding adds bytes.',
      'Saved files are named originalname-compressed.jpg, -compressed.webp or -compressed.png according to the format picked.',
    ],
    steps: [
      'Drop a JPG, PNG or WebP into Choose a file or drop it here; the first pass at 80% JPG runs automatically.',
      'Watch the preview and the result card: they show the before and after file sizes and the percentage saved.',
      'Drag the Quality slider anywhere between 10 and 95 until the saving matches what you need; every move re-encodes the picture.',
      'Switch Output format to WebP for photos that must be really small, or to PNG (lossless) when the picture has sharp text, flat colours or transparency to protect.',
      'Check that the figure is positive — if the card says slightly larger, lower the quality or try another format.',
      'Click Download on the filename card to save the compressed copy; the original on disk stays untouched.',
    ],
    example:
      'A small online shop uploads a 3.8 MB smartphone photo of a ceramic mug for its product grid, where the theme caps images at 300 KB. Dropping the JPEG into the tool runs it through the encoder at the default 80% and produces a JPG of roughly 420 KB. Dragging Quality down to 62% brings it to 260 KB, reported as 93% smaller, and the preview still shows crisp edges on the handle. Switching the format to WebP at the same quality drops it further to about 140 KB. The picture stays 4032 × 3024 pixels throughout, so the zoom on the product page keeps its detail.',
    tips: [
      'Pixel dimensions are never reduced; if a photo is still too heavy at the lowest quality, resize it first and compress the smaller image — resizing matters far more for file size than the slider.',
      'PNG (lossless) ignores the Quality slider: the canvas is re-encoded losslessly, which can shrink a bloated screenshot or make a photograph in millions of colours much heavier than the JPEG it came from.',
      'JPG has no transparency, so transparent pixels are filled with white before encoding; keep PNG or WebP for logos and cut-outs.',
      'Save under the generated -compressed name so the sharp original stays available for print or later runs.',
    ],
    privacy: [
      'The image is decoded, redrawn and re-encoded entirely in the browser tab with the Canvas API; not even the filename leaves your device.',
      'Metadata of the original is dropped along the way: camera model, GPS coordinates and other EXIF tags are not copied into the compressed copy.',
      'Because no upload happens, compressing photos of documents, ID cards or children adds no exposure beyond opening the file locally.',
    ],
    faqs: [
      [
        'Does compression change the dimensions of my image?',
        'No. The canvas is created with the image’s original natural width and height, so the output keeps the exact pixel dimensions. Only the encoding changes: JPG and WebP lose some detail according to the quality value, PNG is lossless. To reduce pixel dimensions, use Resize Image first and compress the smaller result.',
      ],
      [
        'Which quality value should I use?',
        'The slider starts at 80, a good compromise for photographs. Screenshots, text and line art usually need 85 to 95 to stay clean, while large photos can often drop to 60 or 70 before the difference is visible at normal size. The result card recalculates the saved percentage on every move, so judge by that number and the preview.',
      ],
      [
        'Why did PNG make my file bigger?',
        'PNG is a lossless format, so the slider does nothing and every colour is stored exactly. A photo with millions of subtle tones compresses poorly as PNG, while a screenshot with flat colours may shrink. If size matters for a photographic image, choose JPG or WebP; keep PNG when transparency or crisp text matters more.',
      ],
      [
        'Is my image uploaded when I compress it?',
        'No. The file is read with the browser’s File API, drawn to a canvas and re-encoded by the browser’s own encoder; the resulting Blob becomes a local download link. Nothing is sent over the network, and after the first load the page works offline.',
      ],
    ],
  },

  'resize-image': {
    intro:
      'Resize Image changes a picture’s pixel dimensions to an exact width and height you type. When the file loads, the Width (px) and Height (px) boxes are filled with the image’s real measurements and the Keep aspect ratio checkbox is on. If you edit one box and press Resize image, the tool compares the resulting proportion with the original and silently adjusts whichever side does not match, so a 4000 × 3000 photo stays 4:3. Untick the checkbox when you need a specific shape, such as a 1200 × 1200 marketplace thumbnail; the picture is then stretched into your numbers without cropping. The resampled result always comes out as PNG, named photo-1200x800.png after the dimensions used, so a resized JPEG trades its small file size for the format’s lossless bytes. Both upscaling and downscaling are allowed, and the whole canvas operation happens in the tab with no upload involved.',
    bullets: [
      'Width (px) and Height (px) fields start from the image’s original size and accept values from 1 upward.',
      'Keep aspect ratio, checked by default, recalculates one side so the proportions stay as shot.',
      'Untick it for an exact width and height; the picture is stretched to fill the new box rather than cropped.',
      'Every result is encoded as PNG with the dimensions in the filename, for example photo-1200x800.png.',
      'Nothing runs until you press the Resize image button, so you can set both fields before committing.',
    ],
    steps: [
      'Drop your picture into Choose a file or drop it here; the badge shows its name, original dimensions and file size, and both fields fill in with those numbers.',
      'Type the target width into Width (px); with Keep aspect ratio ticked the height is matched to the original proportions.',
      'If the exact shape matters, untick Keep aspect ratio and enter both Width (px) and Height (px) yourself.',
      'Press Resize image — the button is the only trigger, so nothing changes while you type.',
      'Check the result card, which lists the new size as 1200 × 800 px along with the PNG file size.',
      'Click Download to save the PNG under its generated name; the source image is untouched.',
    ],
    example:
      'A web developer needs a 1600-pixel-wide hero banner from a 6000 × 4000 camera photo. Dropping the JPEG in fills Width (px) with 6000 and Height (px) with 4000. Typing 1600 into the width box with Keep aspect ratio ticked makes the tool work out the height as 1067 px and output photo-1600x1067.png. Because the result is PNG it is much heavier than the original JPEG, so the developer passes it through Compress Image in WebP at 75% before uploading. A second run with the checkbox unticked produces the 1200 × 1200 square the marketplace listing asks for.',
    tips: [
      'Output is always PNG regardless of the input. A resized JPG often ends up several times larger, so follow up with Compress Image if the file has to travel by email.',
      'Upscaling works but adds no real detail — enlarging a 400 × 300 picture to 1600 × 1200 just spreads the same pixels; about 1.5× is the limit before it looks soft.',
      'With Keep aspect ratio on, the tool keeps the side that already matches the original proportion, so enlarging by editing only one box can snap back to the old value; change the other dimension too if that happens.',
      'Entering 0 or clearing a field falls back to the original dimension for that side, so leave a box empty only when you genuinely want no change there.',
    ],
    privacy: [
      'The photo is loaded from your own disk into a canvas and exported as a Blob inside the tab; no copy is uploaded anywhere.',
      'Resizing discards the original camera metadata — EXIF fields such as GPS position are not written into the PNG.',
      'The download link points at a temporary blob URL, so the result exists only in the browser’s memory until you save it.',
    ],
    faqs: [
      [
        'Does resizing reduce quality?',
        'Shrinking an image loses some detail because fewer pixels survive, but the tool redraws at the new size in one step with the browser’s canvas scaler and saves losslessly as PNG, so the saved file adds no compression artefacts. Upscaling cannot invent detail: enlarging past roughly 1.5× the original starts to look soft or blocky.',
      ],
      [
        'Why is the resized file larger than my original JPG?',
        'Because the result is always written as PNG, a lossless format that stores every pixel exactly. A heavily compressed JPEG of a photograph can easily be a tenth the size of the same picture in PNG. If size matters, run the resized PNG through Compress Image and choose WebP or JPG.',
      ],
      [
        'Can I crop while resizing?',
        'No. With Keep aspect ratio off, the original picture is stretched or squeezed to the width and height you enter; nothing is cut away. To remove edges around the subject first, use the Crop Image tool and then resize the cropped result to the exact dimensions you need.',
      ],
      [
        'What happens if I enter a width only?',
        'With Keep aspect ratio ticked, the height is recalculated to match the original proportions, so typing 1600 gives a height of 1067 on a 3:2 photo. Untick the box and the height stays at whatever the field shows, which distorts the picture unless the proportions already match.',
      ],
    ],
  },
};
