/* Real user questions harvested from Google Autocomplete (2027-01-02) for 20 more tools.
   Answers written for ToolkitSmith (40-80 words). Source map: docs/faq-sources.md. */
export const USER_FAQS_B = {
  "pdf-to-word": [
    ["How do I convert a PDF to Word for free?", "Open PDF to Word, drop the PDF and download the .docx. The conversion runs in your browser, so the file is never uploaded, and there is no sign-up, watermark or page limit. A PDF exported from Word or Google Docs converts most cleanly."],
    ["Does the conversion keep my formatting?", "Headings, bold, lists and simple tables usually survive. Complex tables, columns, footnotes and text inside charts often need a few minutes of cleanup in Word, because a PDF stores positioned characters rather than paragraphs. Open the result and check the last page and any tables before you send the file on."],
    ["Can I convert a scanned PDF to Word?", "Not directly. A scan is an image, so there are no characters to recover. Run OCR first (many phone scanner apps and Acrobat can do it), then convert the text-layer PDF to Word, and check names and numbers by hand."]
  ],
  "pdf-to-excel": [
    ["How do I convert a PDF table to Excel?", "Open PDF to Excel, choose the PDF and download the .xlsx. Each row of the table becomes a spreadsheet row, so you can total, filter and edit the numbers without retyping them. Everything is processed in your browser. Convert one page at a time if the table spans several pages, so each sheet stays readable."],
    ["Is PDF to Excel free with no sign-up?", "Yes. There is no account, no email step and no watermark, and the file never leaves your device. That matters for invoices, bank statements and payroll sheets, which are exactly the documents people convert most often. The file is processed locally in the browser tab, which is why it works offline after the first load."],
    ["Why did the columns not line up after conversion?", "The converter infers columns from the gaps between text on the page, so a broken table header or merged cells can shift the grid. Convert the page you need only, then check the first two rows; fixing alignment in Excel is faster than redoing the PDF."]
  ],
  "rotate-pdf": [
    ["How do I rotate a PDF and save it that way?", "Open Rotate PDF, drop the file, rotate the pages and download the new PDF. Unlike rotating in a viewer, this writes the rotation into the file, so everyone who opens it sees the page the right way up. The page sizes stay exactly as they were, so the rotated file is not rescaled or re-compressed."],
    ["Can I rotate just one page of a PDF?", "Yes. Each page is shown as a thumbnail; rotate the page that is sideways and leave the rest alone. Mixed orientation is valid in PDF and normal in documents that include one landscape chart. Rotate the pages whose thumbnails look sideways and check the whole list before saving."],
    ["Why does my rotated PDF look right but print sideways?", "If you rotated in a viewer, the change was only a display setting. Rotate and save with this tool instead, then print with fit-to-page so the paper size matches the rotated page. Check the thumbnails after saving; if they look upright, the file itself is correct."]
  ],
  "watermark-pdf": [
    ["How do I add a watermark to a PDF?", "Open Watermark PDF, choose the file, type the text — a name, a client name or “DRAFT” — set the size and opacity, and apply. The watermark is drawn on every page and the PDF is rebuilt in your browser."],
    ["Can I watermark a PDF for free without a sign-up?", "Yes. Watermark PDF is free, has no account requirement and puts no watermark of its own on the file. Because the processing is local, a confidential contract or a draft report never leaves your device. A diagonal watermark across the page is the hardest to crop out of a screenshot."],
    ["Can I remove a watermark later?", "Not from the watermarked file — it is drawn into the page. Keep the original PDF and re-create the watermarked version with different settings whenever you need one; that takes seconds and always gives the cleanest result. Watermark a copy, keep the clean original, and use the copy for sharing or review."]
  ],
  "resize-image-to-kb": [
    ["How do I resize an image to an exact KB size?", "Open Resize Image to KB, pick the image and type the target size a form asks for — 100, 200 or 500 KB. The tool searches for the best quality that still fits under that number, so you do not have to guess a quality percentage."],
    ["Can I also set the pixel dimensions?", "Yes. If the form also specifies a maximum width, enter it and the image is scaled first, then compressed to the target size. Reducing dimensions is the most efficient way to hit a tight limit without visible quality loss. Enter the width limit before the target size so the tool spends its quality budget on fewer pixels."],
    ["Will the aspect ratio be preserved?", "Yes, scaling is proportional. Only a width limit you enter explicitly will change the dimensions, and it changes them for both sides, so your photo does not get stretched. If the form also states a width, set it and the height follows automatically."]
  ],
  "heic-to-jpg": [
    ["How do I convert HEIC to JPG on a Mac?", "Open HEIC to JPG, choose the .heic file from Finder and download the JPG. It runs in your browser, so you do not need to change the Mac’s camera settings or import the photos into Photos first. Safari handles the conversion locally, which is faster than dragging the file through an app."],
    ["How do I convert HEIC photos on Windows or Android?", "Windows and most Android apps cannot open HEIC directly. Convert the files here first and they behave like any other JPG — shareable, printable and accepted by websites and email forms. The conversion happens locally. Convert a whole folder one file at a time, since the tool works on a single image per pass."],
    ["Does converting HEIC to JPG reduce quality?", "Slightly, because the HEIC is decoded and re-encoded as JPEG. At high quality the difference is invisible for photos, and the JPG becomes compatible with every app. Keep the original HEIC as your archive copy. Choose the high quality setting and the visible difference disappears at normal viewing size."]
  ],
  "webp-converter": [
    ["How do I convert a WebP image to JPG or PNG?", "Open WebP Converter, select the WebP file and choose JPG or PNG as the output. JPG is smaller for photos; PNG keeps transparency and sharp edges. The conversion runs in your browser, with no upload. The file stays on your device while it is decoded, so private images are not uploaded."],
    ["Why did my downloaded image save as .webp?", "Many sites serve WebP because it is smaller, and browsers hide the extension when you save. Convert the file to JPG or PNG before you paste it into a document, a form or a design tool that does not accept WebP."],
    ["Is converting from WebP lossy?", "WebP itself can be lossy or lossless. Converting to JPG adds one more lossy step; converting to PNG is lossless. For a screenshot or an icon, choose PNG; for a photograph, JPG at high quality is fine. PNG is the safer choice when the image is a screenshot, a logo or line art."]
  ],
  "remove-exif-metadata": [
    ["How do I remove EXIF data from a photo?", "Open Remove EXIF Metadata, select the photo and download the cleaned copy. GPS coordinates, camera serial number, the exact date and the software used are all removed, while the picture itself is unchanged. Check a photo taken with the camera before posting it to a marketplace or a forum."],
    ["What does EXIF data reveal about me?", "GPS coordinates where the photo was taken, the date and time, the phone or camera model and its serial number. Posting an original photo taken at home can publish your address, which is why marketplaces and social sites ask you to strip it."],
    ["Does removing EXIF change the image quality?", "No. The metadata is a separate block stored alongside the pixels; removing it leaves the image data untouched. The file also gets slightly smaller because the EXIF block itself is gone. It also strips thumbnails that used to store an unedited copy of the picture."]
  ],
  "passport-photo-maker": [
    ["How do I make a passport photo online for free?", "Open Passport Photo Maker, upload a portrait with a plain background, choose the size you need and crop to the guide. The tool produces the photo at the required proportions without a sign-up or a watermark. The crop guides show where the head should sit within the frame for official formats."],
    ["How do I print several passport photos on one 4×6 sheet?", "Crop the photo to the required size, then place copies on a 4×6 inch canvas before printing — most tools let you tile the same image. Print at the correct size (100% scale) so the head falls inside the official measurement window."],
    ["Which photo size should I choose?", "It depends on the country and document: 35×45 mm is common in the EU and UK, 2×2 inches in the US and 33×48 mm in India. Check the official requirement for the document you are applying for, then pick that preset."]
  ],
  "base64-decoder": [
    ["How do I decode Base64?", "Paste the string into Base64 Decoder and press decode. The tool reads it in your browser and shows the original text or lets you download the decoded bytes. Nothing is sent to a server. If the input is a data URI, the tool reads the part after the comma automatically."],
    ["How do I turn a Base64 string back into an image?", "Use Base64 to Image: paste the data URI or the encoded text and the tool rebuilds a downloadable PNG or JPG. This is the reverse of what image-to-base64 produces. Copy the data URI from an HTML file or a CSS background and paste it straight in."],
    ["Why do I get an error decoding my string?", "The usual causes are a missing padding character (=), a newline or space in the middle, or a URL-safe alphabet that uses - and _ instead of + and /. Clean the string first and check its length is a multiple of four."]
  ],
  "url-encoder": [
    ["How do I URL-encode a string?", "Paste the text into URL Encoder — spaces, ampersands, question marks and non-ASCII characters are converted to percent-encoded form. Use it for query parameter values and for any text embedded in a URL. Encode the value before you put it in a query string, then decode when you read it back."],
    ["What does a space become in a URL?", "Percent-encoding turns a space into %20. The plus sign (+) is only accepted in form submissions (application/x-www-form-urlencoded). When in doubt use %20, because it works in every context. Modern APIs accept %20 everywhere, while + is only correct in form encodings."],
    ["Which characters need to be encoded?", "Reserved characters such as &, ?, #, /, : and = must be encoded inside a parameter value, as must any non-ASCII character and spaces. Letters, digits, - _ . and ~ can be left as they are. Encoding the whole value is safest; the tool leaves safe characters untouched."]
  ],
  "md5-generator": [
    ["How do I generate an MD5 hash?", "Paste the text into MD5 Generator and the 128-bit hash appears instantly. The hash is computed in your browser — no server, so even the text you are hashing stays on your device. Paste the same text twice to confirm the two hashes match before you record one."],
    ["Is MD5 safe for passwords?", "No. MD5 is fast and broken for collision resistance, so it must never be used to store passwords. Use a slow, salted password hash such as bcrypt, scrypt or Argon2 for accounts and MD5 only for checksums and cache keys."],
    ["Why do two different files sometimes have the same MD5?", "MD5 collisions can be constructed deliberately, which is why security-sensitive uses require a stronger hash. For accidental corruption a checksum comparison is still fine, and SHA-256 is the better modern default. For security checks, prefer SHA-256; MD5 stays fine for cache keys and quick checksums."]
  ],
  "sha256-generator": [
    ["How do I generate a SHA-256 hash?", "Type or paste your text into SHA-256 Generator. It returns the 64-character hex digest, computed locally in your browser, and you can copy it straight into a checksum file or an API payload. Lower-case and upper-case hex mean the same value; copy the exact case the publisher gave."],
    ["Is SHA-256 secure?", "Yes for integrity and signatures — no practical collision has been published. It is not a password hash because it is fast: use bcrypt, scrypt or Argon2 where a password has to be stored. For verifying a download or a signature it is the standard choice today."],
    ["How do I verify a download with a SHA-256 checksum?", "Compute the hash of the downloaded file and compare it character by character with the value the publisher lists. Any difference means the file is corrupt or tampered with. On Windows run certutil -hashfile file.exe SHA256, on macOS shasum -a 256."]
  ],
  "json-to-csv": [
    ["How do I convert JSON to CSV?", "Paste an array of objects into JSON to CSV. The keys become the header row and each object becomes a row, which is the format Excel, Google Sheets and most importers accept. The conversion runs in your browser. Copy the result into a .csv file and open it in Excel or Google Sheets."],
    ["What JSON structure does it expect?", "A list of objects where each object has the same keys — for example an API response page. Nested objects can be flattened with dot notation, and keys found in only some rows still appear in the header. A JSON array of equal-shaped objects is the simplest input and gives a clean table."],
    ["Why are some cells empty after conversion?", "Columns that were missing from a row are left blank, and nested values that could not be flattened appear as empty cells. Check the keys across the whole array first with a formatter — a missing key is the most common surprise."]
  ],
  "km-to-miles": [
    ["How many miles is a kilometre?", "One kilometre is 0.621371 miles. For a rough number, multiply by 0.6 and add 3% — 10 km is 6.21 miles, 42 km is 26.1 miles. The converter does the exact multiplication. Knowing 5 km is 3.1 miles and 10 km is 6.2 miles covers most road-sign conversions."],
    ["How do I convert km to miles in my head?", "Multiply by 6 and move the decimal one place: 5 km → 3.0 miles, 80 km → 48 miles. That is about 3% short of the exact answer, which is fine for a road sign or a running route. Going the other way, multiply miles by 1.6 to get kilometres."],
    ["How do I convert a 5K or 10K race distance?", "5 km is 3.11 miles and 10 km is 6.21 miles; a half marathon (21.0975 km) is 13.11 miles and a marathon (42.195 km) is 26.22 miles. Those are the numbers to remember for pace calculations. Divide kilometres by 1.609 to get miles, or use the converter for training paces."]
  ],
  "celsius-to-fahrenheit": [
    ["How do I convert Celsius to Fahrenheit?", "Multiply the Celsius value by 1.8 and add 32. So 20 °C is 68 °F and 100 °C is 212 °F. The converter does the arithmetic for any value, including negatives. For weather, remember 0 °C is 32 °F and 30 °C is 86 °F as quick reference points."],
    ["What is 0 °C in Fahrenheit?", "32 °F. Water freezes at 0 °C or 32 °F and boils at 100 °C or 212 °F — the two reference points define the scale. The formula is simple enough to memorise: multiply by 1.8 and add 32. Most thermometers show both scales for exactly this reason."],
    ["What is normal body temperature in Fahrenheit?", "37 °C is 98.6 °F. A reading of 38 °C is 100.4 °F and 39 °C is 102.2 °F, so the difference matters — use the exact conversion when reading a thermometer. Anything at or above 38 °C is a fever and worth checking against the fever range."]
  ],
  "discount-calculator": [
    ["How do I calculate a discount?", "Multiply the original price by the discount percentage, divide by 100 and subtract from the original. A 20% discount on 80 is 16 off, so you pay 64. The Discount Calculator gives the saving and the final price at once."],
    ["How do I find the original price from a discounted price?", "Divide the sale price by (1 − discount). A 64 price after 20% off came from 64 ÷ 0.8 = 80. Adding the percentage back to the sale price is the classic mistake: 20% of 64 is not 16. This is the same as removing a percentage, which the VAT calculator also does."],
    ["Can I calculate two discounts in a row?", "Yes, apply them one after the other: an item at 100 with 20% off then another 10% off costs 100 × 0.8 × 0.9 = 72, a total saving of 28%, not 30%. Run the calculator twice for stacked promotions."]
  ],
  "tip-calculator": [
    ["How do I calculate a tip?", "Multiply the bill by the tip percentage and divide by 100. A 15% tip on 60 is 9, so the total is 69. The Tip Calculator shows the tip, the total and the per-person share. Round up slightly if you are splitting the bill between friends to avoid awkward amounts."],
    ["How do I split a tip between several people?", "Add the tip to the bill and divide the total by the number of people. On 120 with a 15% tip the total is 138, which is 34.50 each between four. The calculator does the division for you. The tool shows both the total and the per-person share, so you can read one number aloud."],
    ["How much should I tip?", "Norms differ by country and by service: in the United States 15-20% is standard for restaurant service, while in many countries tipping is optional or already included. Check the local convention and any service charge on the bill. If a service charge is already on the bill, do not add a second tip unless the service was outstanding."]
  ],
  "vat-calculator": [
    ["How do I add VAT to a price?", "Multiply the net price by one plus the rate: 100 at 20% becomes 120. The VAT is the difference, 20. Enter the net amount and the rate in the VAT Calculator and it returns net, VAT and gross. To check a supplier’s invoice, run the gross figure through the remove-VAT direction."],
    ["How do I remove VAT from a gross price?", "Divide the gross by one plus the rate: 120 ÷ 1.2 = 100. Subtracting 20% of the gross instead gives 96, which is wrong, because the percentage applies to the net amount, not to the gross. The VAT portion is the difference between the gross and the net amount."],
    ["How do I work out VAT at 20%?", "For the net-to-gross direction add a fifth (multiply by 1.2); for the gross-to-net direction divide by 1.2 and the VAT is the difference. The calculator covers any rate you enter, so it also works for reduced rates. For 20% VAT, the net is gross divided by 1.2 and the tax is the remaining fifth."]
  ],
  "date-difference-calculator": [
    ["How many days are between two dates?", "Enter the start and end date and the calculator returns the difference in days, weeks, months and years. It uses the real calendar, so month lengths and leap years are already handled. Use it for contracts, notice periods and project deadlines where off-by-one matters."],
    ["Does the count include the start or end date?", "The difference between two dates counts elapsed days, so if you need inclusive counting — a hotel stay, a rental period — add one. Many contracts state which convention they use; the calculator shows each breakdown so you can check."],
    ["How many days until a date?", "Put today as the start and the target date as the end; the result is the number of days remaining. It is the quickest way to check a deadline, a warranty expiry or the run-up to an event. It also breaks the result into weeks, months and years for a readable summary."]
  ]
};
