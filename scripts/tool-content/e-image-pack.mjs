export default {
  'heic-to-jpg': {
    intro:
      'HEIC to JPG turns an iPhone or iPad HEIC/HEIF photo into a JPG or PNG that every browser, upload form and chat app can open. Drop one file into the box, choose the target in the Convert to menu and set Quality (JPG) between 10 and 100 — the default is 90 and the setting affects only JPG. When the browser cannot open HEIC by itself, the page loads a self-hosted WebAssembly HEIF decoder (libheif, about 1.2 MB, downloaded once on first use) to read the picture, then draws it on a canvas and encodes the result. The badge above the preview shows the original name, pixel dimensions and size; the result card shows the new format and size, and the download keeps the original name with .jpg or .png. JPG output is composited onto white, and the camera metadata in the original is not carried over.',
    bullets: [
      'Converts one HEIC or HEIF photo to JPG or PNG, keeping the original pixel dimensions.',
      'Convert to menu with JPG and PNG; changing the format re-runs the conversion immediately.',
      'Quality (JPG) slider from 10 to 100, defaulting to 90, applied only to JPG output.',
      'Uses the browser’s native HEIC support when available and falls back to a bundled WebAssembly libheif decoder of about 1.2 MB, cached after the first use.',
      'The result card reports the new size and lets you download the file as original-name.jpg or original-name.png.',
    ],
    steps: [
      'Drop a HEIC or HEIF file into the Choose a file or drop it here box, or click the box to pick one from your phone or computer.',
      'Wait while the photo is decoded; the very first HEIC conversion may pause briefly to download the HEIC decoder.',
      'Check the badge for the original file name, pixel dimensions and size, and confirm the preview matches the photo you expect.',
      'Pick JPG or PNG in the Convert to menu.',
      'For JPG, drag the Quality (JPG) slider; 90 is a good balance, and lower values produce a smaller file.',
      'Click Download on the result card to save the photo under its original name with the .jpg or .png extension.',
    ],
    example:
      'An iPhone photo named IMG_4821.HEIC is 4032 × 3024 pixels and 3.1 MB. Dropping it on the page decodes the picture and produces IMG_4821.jpg at the default quality of 90, with the card reporting the new size — often around 1–2 MB for a typical scene. A support form that rejects JPG headers can instead take IMG_4821.png produced by switching Convert to to PNG. The picture is never resized, so both files keep the full 4032 × 3024 frame, and the location data recorded by the camera does not travel with the new file.',
    tips: [
      'Use JPG for photos that will be shared, uploaded or emailed, because it is the most widely accepted format and much smaller than PNG.',
      'Switch to PNG when the photo contains transparency or when you want a lossless copy of the decoded pixels, accepting a larger file.',
      'If a conversion fails, check that the file really is HEIC or HEIF. A JPEG renamed to .heic will not decode.',
      'Send the converted file before deleting the original from the phone; the tool never modifies or removes your source file.',
    ],
    privacy: [
      'The photo is decoded and re-encoded inside the browser; the file is never uploaded to ToolkitSmith or any other server.',
      'The HEIF decoder is a self-hosted WebAssembly file loaded only when it is needed, so the image data stays on your device.',
      'Camera details, capture date and GPS coordinates are not copied into the output because the conversion draws fresh pixels on a canvas and encodes them from scratch.',
    ],
    faqs: [
      [
        'Why does the first HEIC conversion take a moment?',
        'When the browser cannot open HEIC natively, the page downloads the libheif WebAssembly decoder, which is about 1.2 MB. The download happens once and is cached, so later conversions are much quicker. A large photo also takes a little longer to decode and re-encode even when the decoder is ready.',
      ],
      [
        'Does converting to JPG lose transparency?',
        'JPG has no transparency channel, so the image is composited onto white before encoding and any transparent area becomes white. Choose PNG if you need to keep the alpha channel.',
      ],
      [
        'Is the photo resized or cropped during the conversion?',
        'No. The tool draws the decoded picture at its original width and height, so the JPG or PNG keeps the same pixel dimensions. Use Resize Image afterwards if the result needs to be smaller.',
      ],
      [
        'Will the JPG keep the location and camera details from the iPhone photo?',
        'No. Encoding a canvas produces a new file without the original EXIF block, so GPS coordinates, camera model and capture date are dropped. That is usually what you want before posting a photo online.',
      ],
    ],
  },

  'webp-converter': {
    intro:
      'WebP Converter rewrites an image as WebP, JPG or PNG without changing its width or height. It accepts PNG, JPG, WebP, GIF, AVIF and BMP files: drop one into the box and pick the target in the Convert to menu. The Quality slider runs from 10 to 100 and starts at 80; it changes the WebP and JPG encoders, while PNG is lossless and ignores the setting. The conversion re-runs automatically whenever you change the format or move a quality slider, so the preview and the size figure refresh without a separate submit step. WebP output is produced natively by the browser where it can encode WebP, and by a small bundled WebAssembly encoder otherwise (for example in Safari), so the download is always a real WebP file. Transparency survives in WebP and PNG, while JPG is flattened onto white. The file name keeps its stem and takes the new extension, and everything runs locally in your browser.',
    bullets: [
      'Converts one PNG, JPG, WebP, GIF, AVIF or BMP image to WebP, JPG or PNG.',
      'Convert to menu with WebP, JPG and PNG, plus a Quality slider from 10 to 100 that defaults to 80.',
      'Quality applies to WebP and JPG; PNG is always lossless and ignores the slider.',
      'WebP is encoded natively by the browser when possible and by a bundled WebAssembly encoder otherwise, so older engines like Safari still produce real WebP.',
      'Transparency is kept in WebP and PNG and flattened onto white in JPG; the result card shows dimensions, size and the new name.',
    ],
    steps: [
      'Drop a PNG, JPG, WebP, GIF, AVIF or BMP file into the Choose a file or drop it here box, or click the box to browse.',
      'Check the badge above the preview for the original name, pixel dimensions and file size.',
      'Choose WebP, JPG or PNG from the Convert to menu.',
      'For WebP or JPG, drag the Quality slider to trade file size against detail; the default is 80.',
      'Wait for the preview and result card to update, which happens automatically after each change.',
      'Check the shown size and extension, then click Download to save the converted image.',
    ],
    example:
      'A screenshot saved as header.png is 1600 × 900 and 1.8 MB because of its flat colour and text. Dropping it here and choosing WebP at Quality 80 produces header.webp in a fraction of that size while keeping the transparent corner intact. If an older tool later refuses WebP, the same file can be switched to JPG, which fills the transparent corner with white and produces header.jpg, or to PNG for a lossless copy. Because every change re-runs automatically, comparing the WebP and JPG card sizes takes a single menu change.',
    tips: [
      'Quality 75–85 is the useful range for photos; drop lower only for thumbnails where soft detail is acceptable.',
      'For screenshots and line art, compare WebP against PNG before committing. PNG ignores the slider but can be sharper for flat graphics.',
      'Animated GIFs are converted from their first frame only, because the image is drawn on a single canvas.',
      'Avoid converting to JPG when the source has transparency; pick WebP or PNG to keep the alpha channel.',
    ],
    privacy: [
      'The image is read, drawn on a canvas and re-encoded inside the browser; the file is never uploaded to ToolkitSmith or a third party.',
      'The WebP fallback encoder is a self-hosted script loaded only when the browser needs it, so the conversion itself never sends image data over the network.',
      'The result is a new canvas-based image, so the original file’s EXIF metadata — including camera details and GPS coordinates — is not copied to the converted file.',
    ],
    faqs: [
      [
        'Will the WebP file open in every browser and app?',
        'Modern browsers including Chrome, Firefox, Edge and Safari display WebP, and most image viewers handle it. A few older programs still do not, in which case convert to JPG or keep a PNG copy.',
      ],
      [
        'Why does changing the quality slider do nothing when PNG is selected?',
        'PNG is a lossless format, so there is no quality dial to turn. The slider only feeds the WebP and JPG encoders. If you want a smaller file from a PNG source, switch the target to WebP or JPG.',
      ],
      [
        'Is the original image modified?',
        'No. The tool reads a copy of the file into your browser and creates a new image for download. The file on your disk stays exactly as it was.',
      ],
      [
        'Does the converted file keep the original name?',
        'Yes. The stem stays the same and only the extension changes, so holiday.jpg becomes holiday.webp. The result card shows the full new name before you download it.',
      ],
    ],
  },

  'avif-converter': {
    intro:
      'AVIF Converter turns a JPG, PNG, WebP, AVIF or other browser-readable image into AVIF, JPG or PNG. AVIF is an AV1-based image format that usually produces much smaller files than JPG at the same visual quality. Browsers cannot encode AVIF from a canvas by themselves, so the page bundles a WebAssembly AV1 encoder (libaom): the first AVIF conversion downloads about 3.5 MB of encoder code, cached afterwards, and the page shows an Encoding AVIF… status while it works. AVIF encoding takes a few seconds for ordinary images, and a large 12-megapixel photo can take up to a couple of minutes, so resizing first is advised. JPG and PNG output is instant. Pick the target in the Convert to menu and adjust Quality from 10 to 100; the default is 60 and applies to AVIF and JPG. The result is saved under the original name with the new extension, and everything runs locally in your browser.',
    bullets: [
      'Converts JPG, PNG, WebP, AVIF and other browser-readable images to AVIF, JPG or PNG.',
      'Convert to menu with AVIF, JPG and PNG, and a Quality slider from 10 to 100 that defaults to 60 for this tool.',
      'AVIF is produced by a bundled WebAssembly AV1 encoder (libaom) of about 3.5 MB that is downloaded on the first AVIF conversion and cached after that.',
      'A status line reads Encoding AVIF… during the run; small images finish in seconds, while a 12-megapixel photo can take up to a couple of minutes.',
      'JPG and PNG results appear instantly, and every result card reports dimensions, format and size against the original.',
    ],
    steps: [
      'Drop a JPG, PNG, WebP or AVIF image into the Choose a file or drop it here box, or click it to pick one.',
      'Confirm the original name, dimensions and size in the badge above the preview.',
      'Choose AVIF, JPG or PNG in the Convert to menu.',
      'For AVIF or JPG, set Quality; 60 is the default and a reasonable starting point.',
      'Wait for the Encoding AVIF… status to clear and the result card to appear; PNG and JPG appear immediately.',
      'Click Download to save the image under the original name with the new extension.',
    ],
    example:
      'A 2400 × 1600 hero photo stored as hero.jpg at 2.4 MB is dropped on the page and Convert to is switched to AVIF at the default quality of 60. The first run downloads the encoder and briefly shows Encoding AVIF… before offering hero.avif, often a fraction of the original size. A second photo converts faster because the encoder is already cached in the browser. When a recipient needs a universally supported file, the same photo can be switched to JPG at quality 85 and downloaded as hero.jpg without another download.',
    tips: [
      'Resize very large photos before AVIF conversion. A 12-megapixel image can take up to a couple of minutes, while a 2000-pixel-wide copy finishes far sooner.',
      'Quality 50–65 suits AVIF well, because the format stays clean at lower settings than JPG; use 75–85 if the image must pass through more editing.',
      'The encoder download is about 3.5 MB and only happens on the first AVIF conversion in a browser session, so warn others on slow connections.',
      'Keep a JPG or PNG version for older software that still cannot open AVIF.',
    ],
    privacy: [
      'Conversion happens entirely in the browser: the image is read from disk, drawn on a canvas and encoded locally with WebAssembly.',
      'Nothing is uploaded to ToolkitSmith; the AV1 encoder file is served from this site and runs on your device, so your photo never leaves it.',
      'The canvas-based output does not copy the original EXIF metadata, including camera details and GPS coordinates.',
    ],
    faqs: [
      [
        'Why is AVIF slower than JPG?',
        'There is no built-in browser encoder for AVIF, so the page runs a WebAssembly AV1 encoder on your CPU. That is much heavier work than a JPG encode. Ordinary images finish in seconds; very large photos can take up to a couple of minutes, which is why resizing first is recommended.',
      ],
      [
        'What does the first-use download contain?',
        'It is the self-hosted libaom WebAssembly encoder, about 3.5 MB. The browser caches it, so later AVIF conversions reuse it without downloading again. JPG and PNG output never needs it.',
      ],
      [
        'Does Quality affect PNG output?',
        'No. PNG is lossless and ignores the Quality slider. The slider only changes the AVIF and JPG encoders.',
      ],
      [
        'Will the AVIF file open in every browser?',
        'Current versions of Chrome, Firefox, Safari and Edge all open AVIF. Some older image editors and a few legacy apps do not, so download a JPG or PNG copy as well if you cannot be sure of the recipient’s software.',
      ],
    ],
  },

  'batch-image-converter': {
    intro:
      'Batch Image Converter converts many images in one pass, which is the practical choice when a folder of photos needs a single format. Drop a group of files into the box or pick them with the file browser, choose JPG, WebP or PNG in the Convert to menu, and set Quality from 10 to 100 (the default is 80). An optional Max width (px) field caps the width of wider images and scales their height proportionally; leave it empty to keep the original width, and note that smaller images are never enlarged. Press Convert images to start. The tool works through the list one at a time, shows a progress line such as Converting 3 of 12…, adds a row for each finished file with its new dimensions and size saving, and offers an individual Download link on every row. A final card bundles them all into converted-images.zip. Output files keep their original names with the new extension, and everything runs locally in the browser.',
    bullets: [
      'Accepts many images at once by dropping them on the page or picking them in the file dialog.',
      'Convert to menu with JPG, WebP and PNG, plus a Quality slider from 10 to 100 that defaults to 80.',
      'Optional Max width (px) shrinks wider images proportionally; images narrower than the limit are never enlarged.',
      'The progress line reports Converting 3 of 12… while each row appears with its new dimensions and size compared with the source.',
      'Download files one at a time from their rows or grab every result in a single converted-images.zip.',
    ],
    steps: [
      'Drop a set of images into the Choose files or drop them here box, or click it to select them.',
      'Check the count badge to confirm every intended file is in the queue.',
      'Choose JPG, WebP or PNG in the Convert to menu.',
      'Set Quality, and if the images are too wide, type a value in Max width (px); leave it empty to keep original widths.',
      'Press Convert images and watch the Converting X of Y… line as each file is processed.',
      'Download each finished image from its row, or click the Download link on converted-images.zip to get them all.',
    ],
    example:
      'A shop owner has 12 product photos straight from a camera, each around 4000 pixels wide and 5 MB. After dropping them, Convert to is set to WebP, Quality to 80 and Max width (px) to 1600. Pressing Convert images shows Converting 3 of 12… and fills in one row per photo, each reporting the 1600 × 1067 px result and its smaller size. The final card offers converted-images.zip with all 12 WebP files, whose names match the originals but end in .webp, ready to upload as one archive.',
    tips: [
      'Keep Max width at a sensible delivery size — 1600 or 2000 px for web pages — instead of converting full camera resolution.',
      'PNG ignores Quality, so leave the slider alone when exporting PNG files; use WebP or JPG when file size matters.',
      'If two source files have the same name, the later output is renamed with a number such as photo-2.webp so nothing is overwritten in the ZIP.',
      'Very large batches take proportionally longer; you can download finished rows, but wait for the ZIP card if you want one archive.',
    ],
    privacy: [
      'Each image is read, resized and re-encoded inside your browser; the files are never uploaded to a server.',
      'The ZIP archive is assembled locally from the converted blobs, so the download comes straight from your own tab.',
      'Because pixels pass through a canvas, the results do not carry the source photos’ EXIF metadata, including GPS coordinates.',
    ],
    faqs: [
      [
        'Can I convert and resize at the same time?',
        'Yes. Set Max width (px) and every image wider than that is scaled down proportionally before encoding. Images that are already narrower stay at their original size, so there is no upscaling.',
      ],
      [
        'What happens to transparent backgrounds?',
        'WebP and PNG keep transparency; JPG has no alpha channel, so transparent areas are filled with white. Choose WebP or PNG for logos and cut-out images.',
      ],
      [
        'Are the files converted all at once?',
        'The page processes them one by one and updates the progress line as it goes, which keeps memory use predictable on large batches. Each completed row is usable right away, and the ZIP card appears when the queue is done.',
      ],
      [
        'Do the output files keep their original names?',
        'Yes, each file keeps its stem and takes the extension of the chosen format. If two inputs would produce the same name, a -2, -3 and so on is added so none of the outputs collide.',
      ],
    ],
  },

  'collage-maker': {
    intro:
      'Collage Maker arranges two or more images into one tidy grid image. Add the pictures, choose how many Columns to use (1 to 6), the Cell size (px) for each square cell (64 to 1200), the Gap (px) between cells and around the outside (0 to 60), and a Background colour. The Fit menu decides what happens to photos that do not match the square cell: Crop to fill centre-crops each picture so it covers the cell, while Fit whole image scales it down to fit and pads the leftover space with the background colour. Pick PNG or JPG in the Format menu and press Make collage — the preview also refreshes automatically when you change a setting after loading images. The result card reports the exact pixel dimensions and offers collage.png or collage.jpg; rows are filled left to right in the order the images were added, and Columns is pre-set to the nearest whole square root of the image count.',
    bullets: [
      'Accepts two or more images and lays them out in a uniform grid of square cells, filled left to right.',
      'Columns (1–6), Cell size (px) (64–1200), Gap (px) (0–60) and a Background colour picker control the layout.',
      'Fit offers Crop to fill, which centre-crops to the cell, and Fit whole image, which letterboxes over the background colour.',
      'Format switches between PNG and JPG; the preview refreshes when a setting changes and Make collage rebuilds on demand.',
      'The card shows the exact final dimensions and size, and the download is named collage.png or collage.jpg.',
    ],
    steps: [
      'Drop two or more images into the Choose files or drop them here box, or click it to select them.',
      'Check that the picked count matches the images you expect; the grid builds immediately on load.',
      'Set Columns, Cell size (px) and Gap (px) to choose the shape and spacing of the grid.',
      'Pick Crop to fill or Fit whole image in the Fit menu, and choose a Background colour for the gaps and letterboxed areas.',
      'Choose PNG or JPG in the Format menu and press Make collage to rebuild after any manual tweaks.',
      'Read the final W × H px on the card and click Download to save collage.png or collage.jpg.',
    ],
    example:
      'Seven holiday photos are added and the page sets Columns to 3 automatically. With Cell size at 400 px and Gap at 8 px, the grid becomes three columns by three rows, so the collage is 1232 × 1232 pixels — three cells and four gaps across, and the same vertically. With Fit set to Crop to fill, each photo fills its square cell without stretching. With Fit whole image instead, a tall portrait is shown in full over the white background, leaving colour bars at its sides. Pressing Make collage produces collage.png at the reported size.',
    tips: [
      'Use Fit whole image when cropping would cut off faces or text; use Crop to fill for a denser, edge-to-edge look.',
      'Choose PNG for clean lines and solid colours, and JPG for photographic collages that should be smaller to share.',
      'Keep gaps modest, 8–16 px at a 400 px cell size, so the outer border does not look thicker than the spacing inside.',
      'If the requested cell size would push the canvas past 8192 px on a side, it is reduced automatically so the export still succeeds.',
    ],
    privacy: [
      'All images are decoded, arranged and encoded on a canvas inside your browser; nothing is uploaded.',
      'The downloaded collage is built from a local canvas, so the file stays on your device and no copy is stored elsewhere.',
      'The collage is a new image without EXIF metadata; the original files on your disk keep their own details untouched.',
    ],
    faqs: [
      [
        'What happens when my images have different sizes or aspect ratios?',
        'Every cell is square, so each image is either centre-cropped to fill it or scaled to fit inside it, depending on Fit. With Fit whole image, the remaining space shows the Background colour.',
      ],
      [
        'How are the rows and total size calculated?',
        'The number of rows is the number of images divided by Columns, rounded up. The width is Columns × cell size plus one gap per column plus outer gaps, and the height is Rows × cell size with the same gap count, which is why the outer border equals the gap.',
      ],
      [
        'How many images can I put in one collage?',
        'There is no fixed image limit, though every extra image adds another cell and more pixels to encode. Keep the total grid within 8192 pixels on each side, and use a smaller cell size for large sets.',
      ],
      [
        'Why did my Columns value change after loading images?',
        'The tool pre-sets Columns to the nearest whole square root of the image count so a balanced grid appears right away. You can still change Columns to anything from 1 to 6 and press Make collage to rebuild.',
      ],
    ],
  },

  'compare-images': {
    intro:
      'Compare Images puts two pictures side by side to show what changed between versions. Drop one file in Image A (before) and the other in Image B (after); the preview updates as soon as both are loaded. The View menu offers Slider, Side by side and Difference. In Slider view, Image B is revealed to the left of a vertical divider that you move with the Reveal position slider (0 to 100, default 50) or by dragging on the preview; Image A fills the rest. Side by side shows the two pictures next to each other with A and B badges. Difference paints the absolute pixel difference between the images, so identical areas turn black and edits stand out brightly. If the two files have different dimensions, Image B is scaled to fit Image A’s frame. Download comparison saves the current view as a PNG, and both files stay in the browser tab — nothing is uploaded.',
    bullets: [
      'Two drop boxes, Image A (before) and Image B (after), each take one image.',
      'View menu switches between Slider, Side by side and Difference.',
      'Reveal position slider (0–100, default 50) sets the split in Slider view and can also be dragged directly on the preview.',
      'Difference view paints the absolute per-pixel difference, so identical pixels come out black and changed areas bright.',
      'Download comparison saves the current view as a PNG; if the sizes differ, Image B is scaled to Image A’s frame.',
    ],
    steps: [
      'Drop the first picture into Image A (before), or click that box to pick it.',
      'Drop the second picture into Image B (after).',
      'Choose Slider, Side by side or Difference in the View menu.',
      'In Slider view, drag Reveal position or drag on the preview to move the divider where the change is easiest to see.',
      'Switch to Difference to spot small edits that are hard to see with the naked eye.',
      'Click Download comparison to save the view you are looking at as comparison.png.',
    ],
    example:
      'A designer exports a retouched product photo as after.jpg and wants to check it against the original before.jpg. Dropping them into Image A (before) and Image B (after) shows the Slider view at 50 percent: the left half is the new file and the right half the old one. Switching to Difference reveals a bright patch around a scratch that was removed and otherwise black pixels where nothing moved. If the new export was saved at a slightly different size, Image B is scaled to Image A’s frame so the comparison still lines up. The Difference view is saved as comparison.png for the review thread.',
    tips: [
      'For the cleanest Difference result, use versions with identical dimensions; otherwise the scaled Image B introduces differences around edges.',
      'The Difference view doubles the difference between pixel values, so faint edits appear brighter — a small grey area still means a real change.',
      'Both files should show the same content in the same orientation; a rotated or re-cropped copy will light up almost everywhere in Difference.',
      'Use Side by side when explaining a change to someone else, and Slider when hunting for a subtle edit yourself.',
    ],
    privacy: [
      'Both images are decoded and compared on a local canvas; neither file is uploaded to ToolkitSmith or a third party.',
      'The downloaded comparison PNG is generated in the browser from the preview canvas, so your pictures stay on your device.',
      'Nothing about the comparison is stored after you close the tab; load the files again to compare them another time.',
    ],
    faqs: [
      [
        'How do I read the Difference view?',
        'Each pixel shows how far the two images differ at that spot, amplified so changes are easy to spot. Black pixels are identical or nearly identical, while bright coloured pixels mark where the pictures differ. It is a quick way to find retouching, compression artefacts or an unintended edit.',
      ],
      [
        'Can I compare images of different sizes?',
        'Yes, but Image B is scaled to fit Image A’s frame. That is fine for a rough check, yet resizing can create edge differences in the Difference view. For a precise comparison, export both at the same dimensions first.',
      ],
      [
        'What does Reveal position do in the other views?',
        'It only affects Slider view. Side by side and Difference run edge to edge, so the slider has nothing to split there. Returning to Slider brings the last position back.',
      ],
      [
        'Is the downloaded comparison full resolution?',
        'The PNG is a snapshot of the comparison as shown: large images are scaled down to fit the preview, up to 1100 pixels wide for Slider and Difference and 860 pixels per panel for Side by side. For pixel-accurate inspection, work with crops at their original size.',
      ],
    ],
  },

  'remove-exif-metadata': {
    intro:
      'EXIF Viewer & Metadata Remover shows what a photo file carries besides its pixels — camera make and model, software, capture and modification dates, exposure time, aperture, ISO, orientation and, often, the GPS coordinates where it was taken — and lets you strip that data without touching the picture. Drop one JPEG, PNG or WebP file on the page and a table lists the metadata it finds. If GPS coordinates are present, a red warning explains that anyone who downloads the file can see where it was shot. Press Remove metadata and download and the tool rewrites the file as name-clean.jpg, name-clean.png or name-clean.webp: it removes the metadata containers but copies the compressed image data byte for byte, so the pixels and visual quality stay identical. The page reports how many bytes the cleanup saved. Everything happens in your browser; the photo is never uploaded.',
    bullets: [
      'Reads one JPEG, PNG or WebP image and lists the metadata it contains in a table before any change is made.',
      'JPEG cleanup drops APP1 (EXIF and XMP), APP13 (IPTC/Photoshop) and comment segments; PNG cleanup drops tEXt, iTXt, zTXt, eXIf and tIME chunks; WebP cleanup removes EXIF and XMP chunks and clears the matching VP8X flags.',
      'The file is rewritten without re-encoding, so compressed pixel data is untouched and there is no quality loss.',
      'A red warning appears when GPS coordinates are found, and a note reports how many bytes were saved.',
      'The cleaned copy downloads as name-clean.jpg, name-clean.png or name-clean.webp; the original file is never modified.',
    ],
    steps: [
      'Drop a JPEG, PNG or WebP file into the box, or click it to pick one from your computer.',
      'Read the table that appears: JPEG photos list fields such as Make, Model, Software, dates, exposure, ISO, Orientation and GPS; PNG and WebP list the metadata chunks found.',
      'Look for the red warning, which appears only when GPS coordinates are present.',
      'Press Remove metadata and download.',
      'Check the hint under the table, which states how many bytes the removal saves without re-encoding.',
      'Open the downloaded name-clean file to confirm the photo looks exactly as before.',
    ],
    example:
      'A phone photo named beach.jpg is 3.8 MB and the table shows Make and Model, a capture date, ISO 100, an exposure time and GPS coordinates. The red warning confirms the location data is embedded. Pressing Remove metadata and download produces beach-clean.jpg: the GPS, camera and software blocks are gone, the JPEG image data is copied over unchanged, and the page reports the small saving in bytes. Uploading that copy to a classifieds site or sending it to a stranger no longer reveals where the photo was taken, while its pixel dimensions and appearance remain exactly the same.',
    tips: [
      'If the table lists an Orientation value other than 1, some viewers rely on that tag to rotate the picture. Removing it can leave an older viewer showing the photo sideways, so rotate the pixels first if that matters.',
      'Metadata is tiny compared with the image data, so expect the saved bytes to be modest — this tool is about privacy, not file size.',
      'Run the cleanup before posting photos to social networks, marketplaces or public forms; chat apps and email often pass the tags along untouched.',
      'Keep the original file if you still need the capture date or camera settings; the download is a separate -clean copy.',
    ],
    privacy: [
      'The file is read and rewritten entirely in your browser; it is not uploaded or sent anywhere.',
      'The cleaned image is built as a local Blob, so the copy you save comes straight from your own device.',
      'Only the metadata blocks are removed — the tool copies the compressed pixel data unchanged, which is why the result opens exactly like the source.',
    ],
    faqs: [
      [
        'Does removing metadata reduce image quality?',
        'No. The picture data is not decoded or re-encoded; the file is rebuilt without its metadata segments while the image stream is copied as-is. The visual result is pixel-for-pixel identical, only smaller by the metadata blocks.',
      ],
      [
        'Why is the size saving so small on my photo?',
        'EXIF, XMP and text chunks are usually a few kilobytes, while the image data takes megabytes. Removing a few KB from a multi-megabyte photo changes the total size only slightly, which is normal.',
      ],
      [
        'Does it remove GPS from PNG and WebP files too?',
        'Yes. PNG eXIf, tEXt, iTXt and zTXt chunks are dropped, and WebP EXIF and XMP chunks are removed with the VP8X metadata flags cleared. The tool checks the file signature so each container is handled with its own rules.',
      ],
      [
        'Can I restore the metadata after downloading the clean file?',
        'No. The original file is left untouched on your device, so keep it if you need the metadata. The downloaded -clean file contains only the image and whatever structural chunks the format requires.',
      ],
    ],
  },
};
