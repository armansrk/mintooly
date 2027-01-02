/* Real user questions harvested from Google Autocomplete (2027-01-02) for the 50 highest-traffic tools.
   Answers written for ToolkitSmith (40-80 words). Source map: docs/faq-sources.md. */
export const USER_FAQS_A = {
  "merge-pdf": [
    ["How do I merge several PDFs into one file?", "Open Merge PDF, drop your files in the order you want them, and press the merge button. The order of the list is the order of pages in the result. Everything happens in your browser, so the files are never uploaded and a contract or medical record stays on your device."],
    ["Can I merge PDFs for free without uploading them?", "Yes. Merge PDF is free, has no sign-up or watermark, and runs entirely in your browser tab — the files are read locally and the new PDF is written locally. You can even disconnect from the internet after the page has loaded and the merge still works."],
    ["Does merging PDFs change the quality of the pages?", "No. The pages are copied into the new document as they are, so text stays selectable, fonts stay embedded and vector graphics stay sharp. Page sizes can differ between the source files and each page keeps its original size. If the merged file is too large to send, compress it afterwards."]
  ],
  "split-pdf": [
    ["How do I split a PDF into separate files?", "Open Split PDF, choose the file, pick the page ranges you want, and split. Each range becomes its own PDF that you can download. Because the work happens in your browser, nothing is uploaded and the original file is not modified."],
    ["How do I split a PDF into single pages?", "Enter one page per range — 1, 2, 3 and so on — or use the split-every-page option if the tool offers it. You then get one file per page. Splitting a 40-page scan into single pages this way takes a few seconds on a phone."],
    ["Can I split a PDF for free without a watermark?", "Yes. Split PDF is free with no account, no watermark and no daily limit. The only ceiling is your device memory, so very large files with hundreds of pages may need a moment before the download appears. Split the range you need first and the file stays small and quick to share."]
  ],
  "compress-pdf": [
    ["How do I compress a PDF to 200 KB?", "Open Compress PDF, select the file, and choose the compression level. If the result is still above your limit, compress again or lower the level; for portals like visa and job forms, check the exact KB limit first and compress to that target rather than guessing."],
    ["Why is my compressed PDF still over the limit?", "The biggest weight in a PDF is usually embedded images. If they were inserted at full camera resolution, re-encoding them only removes so much. Splitting the file or converting image-heavy pages to lower-resolution JPGs first will drop the size further."],
    ["Does compressing a PDF reduce quality?", "It depends on the level. Lower levels optimise the file structure with almost no visible change. Higher levels down-sample embedded images and can soften text in scans. Always open the result once and check a page with small print before you send it."]
  ],
  "pdf-to-jpg": [
    ["How do I convert a PDF page to JPG in high quality?", "Open PDF to JPG, choose the file, and pick the quality setting. The higher setting keeps more detail in the rendered page but produces larger images. The conversion renders each page locally at your chosen scale, so text stays crisp and nothing is uploaded."],
    ["Can I convert a PDF to JPG on an iPhone?", "Yes, in Safari. Open the tool, choose the PDF from Files, wait for the render and save the images to Photos. Because it runs in the browser, the file never leaves the phone and the same page works offline after the first visit."],
    ["Is every page converted, or just the first one?", "Every page is converted by default. If you only need one page, split that page out first with Extract PDF Pages or Split PDF, then convert it — this is also much faster for long documents. For a single page, Extract PDF Pages takes the page out in one step."]
  ],
  "images-to-pdf": [
    ["How do I turn photos into a single PDF?", "Open Images to PDF, select all the photos, and reorder them if needed. Each image becomes a page in the new PDF. Photos taken straight from a phone are often huge, so compressing them first with Compress Image keeps the finished file small enough for email."],
    ["Can I choose the page order and size?", "The order of the images in the list is the order of the pages, so arrange them before converting. The page follows the image dimensions; if you need an A4 sheet, resize the images first or use the page-size option when the tool shows one."],
    ["Is Images to PDF really free and private?", "Yes. The photos are read and assembled in your browser tab — nothing is uploaded to a server. That matters for ID documents, receipts and medical photos, and it is why the tool keeps working offline after the first load."]
  ],
  "compress-image": [
    ["How do I compress an image to 50 KB?", "Open Compress Image, upload the picture and set the target size or quality. The encoder searches for the best quality that still fits under 50 KB, so you do not have to guess a percentage. For forms that also state pixel dimensions, resize first, then compress."],
    ["How do I compress an image without losing quality?", "Use a moderate quality setting and let the tool pick the best result for the size you need. Quality 75-85 on a JPEG is visually identical to the original at normal zoom for most photographs, and it typically removes more than half of the bytes."],
    ["Why is my PNG still large after compressing?", "PNG is lossless, so it keeps every pixel exactly and photographs remain big. Convert the photo to JPEG or WebP first, then compress. Line art, screenshots and logos are the cases where PNG is the right format. Screenshots of photographs behave the same way: convert, then compress."]
  ],
  "resize-image": [
    ["How do I resize an image for Instagram without cropping?", "Pick the target ratio for the post — 1:1, 4:5 or 9:16 — and resize proportionally so nothing is cut. If the photo ratio does not match, pad the extra space with a background rather than stretching; our aspect ratio guide explains the numbers for each slot."],
    ["How do I resize an image without losing quality?", "Avoid upscaling. If the source is smaller than the target, the result will be soft; resize down and keep the aspect ratio locked. Exporting at 80-85% quality after resizing gives a file that looks identical at normal zoom but weighs far less."],
    ["Can I resize to an exact pixel size?", "Yes. Enter the width and height you need and the tool resamples to exactly those dimensions. Lock the ratio if you are only changing one side, or let the tool scale proportionally to avoid stretching the picture. Round to whole pixels and keep the aspect ratio locked to avoid distortion."]
  ],
  "convert-image": [
    ["How do I convert an image to PNG or JPG?", "Open Convert Image, select the picture, choose the output format and download. PNG keeps transparency and sharp lines; JPEG is smaller for photographs. The conversion happens in your browser, so the file is not uploaded. The same page also converts to WebP, which is usually smaller than both."],
    ["How do I convert an image to PDF?", "Use Images to PDF instead — it places each image on its own page. Converting to a picture format first and then to PDF adds an extra lossy step for no benefit. Images to PDF keeps one photo per page and lets you reorder them first."],
    ["Which image formats can I convert between?", "The common formats are covered: JPG, PNG, WebP, GIF and BMP, with HEIC handled by its own converter. If your file is an unusual format, convert it on the device that created it first, then use Convert Image for the rest."]
  ],
  "crop-image": [
    ["How do I crop an image online for free?", "Open Crop Image, choose the photo, drag the crop box over the part you want and download the result. There is no sign-up and no upload — the crop runs in your browser, so it is fast even for large photos."],
    ["How do I crop an image into a circle?", "Use Circle Crop Image: it masks the centre of the picture into a round shape and saves it as a PNG with a transparent background. It is the quickest way to make avatars, badges and icon previews. The result is a square PNG with transparent corners, ready for profile pictures."],
    ["Does cropping reduce image quality?", "A crop discards the pixels outside the box but leaves the ones inside untouched, so the saved part is not re-compressed or resampled. The result keeps the resolution of the original for the area you kept. Re-exporting after the crop is where quality can drop, so keep the setting high."]
  ],
  "word-counter": [
    ["How do I count the words in a PDF?", "Copy the text out of the PDF — or run it through PDF to Text — and paste it into Word Counter. The counter reads the text you paste, so scanned pages need OCR first, otherwise you only have an image of words."],
    ["Does the word counter include spaces?", "The word count is separate from the character count: words are sequences separated by spaces, while the character counter reports both with and without spaces. Use both numbers when a limit is expressed in characters, like a tweet or a meta description."],
    ["How does the counter treat numbers and hyphens?", "Numbers count as words, and a hyphenated word like well-known is counted as one because there is no space in it. Sentences and paragraphs are counted separately, and reading time is estimated at a typical 200-250 words per minute. Paste the final version again after edits, because the numbers update live."]
  ],
  "character-counter": [
    ["Does the character counter include spaces?", "Yes — it shows counts with and without spaces so you can match whichever rule an application states. Platforms like X count every character including spaces, so use the \"with spaces\" figure for those limits. Both numbers sit side by side, so you can copy whichever the form requires."],
    ["How do I count characters in Word or Google Docs?", "In Word, use Review > Word Count, which shows characters with and without spaces. Google Docs shows its counter under Tools > Word count while text is selected. Both update live, so you can paste your final text here for a second opinion."],
    ["How many characters are allowed in an X post?", "A standard X post allows 280 characters and every character counts, including spaces and links. Instagram captions allow 2,200, a LinkedIn post 3,000, and an SMS message 160. The counter lets you check the exact number before you paste. Links are counted as full t.co length, so leave room before pasting one."]
  ],
  "remove-duplicate-lines": [
    ["How do I remove duplicate lines from a list?", "Paste the list into Remove Duplicate Lines and the duplicates are stripped as soon as the text changes. Everything runs locally in the browser, so customer lists, emails and drafts never leave your device. It also tells you how many duplicates were removed when the list is processed."],
    ["Does it keep the original order of the lines?", "Yes, the first occurrence of each line is kept and later copies are removed, so the order of the original list is preserved. Empty lines can be removed at the same time with Remove Empty Lines. Sort the result afterwards if you want an alphabetical list rather than the original order."],
    ["How do I remove duplicate rows in Excel?", "Select your data and use Data > Remove Duplicates on the column you want to check. If you want a quick pass without opening Excel, paste the column here, deduplicate and paste the result back. Copy the deduplicated column back and paste values only, so formulas are not disturbed."]
  ],
  "text-diff": [
    ["How can I compare two texts and see what changed?", "Paste the original in one box and the revised version in the other. Text Diff highlights additions and deletions line by line and marks the changed words, which is the fastest way to check an edit before you send a contract back."],
    ["Does the comparison ignore upper and lower case?", "The comparison works on the exact text you paste, so case and spacing differences are shown as changes. If you want to ignore them, normalize with the case converter or extra-spaces remover first, then run the comparison. Use the case converter on one side first when only capitalisation changed."],
    ["Is the text I compare sent anywhere?", "No. The diff is calculated in your browser tab, which matters when the texts are unpublished or confidential. The page also keeps working offline after the first visit. Reload the page and both boxes are cleared, which is handy on a shared computer."]
  ],
  "json-formatter": [
    ["How do I format and validate JSON?", "Paste your JSON into JSON Formatter. Invalid input is flagged with the position of the error, and valid input is pretty-printed with indentation and a collapsible tree so you can read the structure at a glance. Copy the formatted result back into your editor with proper indentation."],
    ["Why does my JSON fail validation?", "The most common causes are a trailing comma before a closing brace, single quotes instead of double quotes, unquoted keys, and comments — none of which are allowed in JSON. The error message points at the line where parsing stopped, which is usually the first problem."],
    ["Is my JSON uploaded anywhere?", "No. The formatter parses the text in your browser, so API keys, tokens and customer data never leave your device. Nothing is logged, and you can keep working after you disconnect. Paste a redacted sample if the real response contains tokens or personal data."]
  ],
  "base64-encoder": [
    ["How do I Base64-encode an image or file?", "Use Image to Base64 for pictures and File to Base64 for any other file. The output is a data URI you can paste into HTML or CSS. Everything runs locally in the browser, so even a private document you are embedding stays on your device."],
    ["Why does Base64 make my data bigger?", "Base64 turns every three bytes into four ASCII characters, so the encoded text is about 33% larger than the original plus a small header. It is a transport encoding, not a compression method — it makes binary data safe to paste into text formats."],
    ["Is Base64 a form of encryption?", "No. Anyone can decode it instantly, which is why it must never be used to hide passwords or secrets. Use it only to make binary data travel through text channels safely. Use it for data transport, never for hiding something you want to keep secret."]
  ],
  "regex-tester": [
    ["How do I test a regular expression online?", "Open Regex Tester, type your pattern and flags, and paste a sample of the text you want to match. Matches are highlighted live, so you can see exactly which parts are captured before you put the pattern into your code."],
    ["What do the flags g, i and m mean?", "g finds every match rather than only the first, i makes the match case-insensitive, and m lets ^ and $ match the start and end of each line instead of the whole string. s lets a dot match newlines as well."],
    ["Why does my regex not match?", "The usual culprits are a greedy quantifier that swallows more than expected, a missing escape for a character like . or ?, and anchors that only match the whole string. Test on a small sample first, then widen the text until it behaves."]
  ],
  "jwt-decoder": [
    ["How do I decode a JWT?", "Paste the token into JWT Decoder. It splits the header, payload and signature, decodes the first two from Base64URL and formats them as JSON, so you can read claims such as sub, exp and roles. The token is decoded in your browser."],
    ["Does decoding a JWT need the secret key?", "No — decoding only reads the claims, which are not encrypted. Checking the signature needs the key or the public certificate. A decoded payload proves nothing about authenticity, which is why you must never trust it on the client side without verifying."],
    ["What do exp, iat and nbf mean?", "All three are Unix timestamps in seconds: iat is when the token was issued, nbf is the earliest time it may be used, and exp is when it expires. A token that seems invalid is often just exp in the past or nbf a few seconds in the future."]
  ],
  "unix-timestamp-converter": [
    ["How do I convert a Unix timestamp to a date?", "Paste the number into Unix Timestamp Converter. A ten-digit value is treated as seconds and a thirteen-digit value as milliseconds, and the tool shows the same instant in UTC and in your local time zone. Copy the ISO 8601 output when you need a string that sorts chronologically."],
    ["Is my timestamp in seconds or milliseconds?", "Count the digits: ten digits is seconds, thirteen is milliseconds. JavaScript and Java use milliseconds, most APIs and databases use seconds. Mixing them is the classic bug that lands a date in 1970 or 58,000. Divide by 1000 to go from milliseconds to seconds, or multiply for the reverse."],
    ["How do I convert a Unix timestamp in Excel?", "Use =A1/86400 + DATE(1970,1,1) for seconds (divide by 86,400,000 for milliseconds), then format the cell as a date and time. Excel stores dates in days since 1900, which is why the offset is needed. For milliseconds, divide by 86,400,000 instead and format the cell as a date and time."]
  ],
  "temperature-converter": [
    ["What is the formula to convert Fahrenheit to Celsius?", "C = (F - 32) × 5/9. For a quick estimate, subtract 30 and halve the result. The converter does the exact arithmetic so you do not have to round twice on a recipe or a medical reading. For a rough mental estimate, subtract 30 and halve the result."],
    ["What is the formula to convert Celsius to Fahrenheit?", "F = (C × 9/5) + 32. In other words: multiply by 1.8 and add 32. So 20 °C is 68 °F, and a fever of 38 °C is 100.4 °F — the exact number matters when you are reading a thermometer."],
    ["Why do Celsius and Fahrenheit meet at -40?", "It is the one value where the two scales cross: plug -40 into either formula and the result is -40. This happens because the scales have different zero points and different step sizes. It is the only temperature where both scales show the same number."]
  ],
  "length-converter": [
    ["How many centimetres are in an inch?", "Exactly 2.54 cm. That one number converts between the two systems: divide centimetres by 2.54 to get inches, or multiply inches by 2.54 to get centimetres. Most ruler and screen-size questions are solved by it. Screens, paper sizes and shoe charts all usually ask for the centimetre figure."],
    ["How do I convert feet to metres?", "Multiply feet by 0.3048 (one foot is exactly 0.3048 metres). So a 6-foot person is 1.83 m. The converter shows the value in metres, centimetres and inches at once so you can match the unit a form asks for. The converter also shows the value in centimetres and inches at the same time."],
    ["Does this tool handle more than one unit per conversion?", "Yes. Length Converter covers millimetres, centimetres, metres, kilometres, inches, feet, yards and miles, and shows the full set for the value you enter — handy when a specification mixes imperial and metric measurements. Enter one value and every unit is filled in, so you can copy the row you need."]
  ],
  "kg-to-lbs": [
    ["How do I convert kg to lbs?", "Multiply kilograms by 2.20462. For example, 70 kg × 2.20462 = 154.3 lbs. The converter rounds to a sensible number of decimals so the result reads cleanly on a form or a shipping label. For luggage limits, remember that 23 kg is about 50.7 lbs, just under the common 50 lb cap."],
    ["How do I convert kg to pounds and ounces?", "Split the pounds into a whole number and a fraction, then multiply the fraction by 16 to get ounces. 70 kg is 154.32 lbs, which is 154 lbs and about 5 oz. Use the converter for the pounds first, then multiply the decimal by 16."],
    ["What is the difference between kg and lbs?", "A kilogram is the SI unit of mass and a pound is an imperial unit: one pound is exactly 0.45359237 kg. Luggage, parcels and gym plates are the places the two systems meet most often. The converter shows both units side by side so you can check a luggage or postal limit."]
  ],
  "cm-to-inches": [
    ["How many inches is 1 cm?", "One centimetre is 0.3937 inches. The quick mental version is \"divide by 2.5 and add about 1.5%\" — for most measurements that is close enough to check a result against the converter. The converter shows the decimal value and the matching fraction for the same measurement."],
    ["How do I convert cm to inches quickly?", "Divide the centimetres by 2.54. So 30 cm is 11.81 inches and 100 cm is 39.37 inches. If you are reading a size chart, converting the full range once beats counting on a tape measure each time. The converter does the same arithmetic for any value, including fractions and decimals."],
    ["Can I get the answer as a fraction of an inch?", "Yes, in a spreadsheet: take the inches value, subtract the whole part, multiply the remainder by 16 and round — that gives the nearest 16th of an inch used in most tool and lumber measurements. The converter gives the decimal answer first."]
  ],
  "percentage-calculator": [
    ["How do I calculate a percentage of a number?", "Multiply the number by the percentage and divide by 100. So 15% of 240 is 240 × 0.15 = 36. The Percentage Calculator takes the two known values and gives the third without needing a formula. The tool solves all three forms: percent of a number, percent increase and percent change."],
    ["How do I calculate percentage increase?", "Subtract the old value from the new one, divide by the old value, then multiply by 100. A price that rose from 80 to 100 is (100 - 80) / 80 × 100 = 25% higher. Going back down from 100 to 80 is a 20% decrease, not 25%."],
    ["How do I work out a percentage of marks?", "Divide the marks you scored by the total marks and multiply by 100. 68 out of 80 is 85%. The calculator handles the division and the rounding, which is useful when the total is not 100. Use the calculator when the total is not 100, since the percentage is rarely a round number."]
  ],
  "bmi-calculator": [
    ["How is BMI calculated?", "BMI is your weight in kilograms divided by your height in metres squared. A person at 70 kg and 1.75 m has a BMI of 70 / (1.75 × 1.75) = 22.9. The calculator converts your units for you. Adult cut-offs are 18.5, 25 and 30; the calculator prints which band your number falls into."],
    ["Does BMI work the same for children and teens?", "No. For anyone under 20 the number is compared against age- and sex-specific growth charts rather than the adult cut-offs. Use the result as a screening measure and talk to a doctor before reading anything into it. Paediatricians use percentile charts instead, so age changes the interpretation completely."],
    ["Is BMI accurate for athletes?", "Not always. BMI cannot tell muscle from fat, so a muscular person can be labelled overweight. It is a population screening tool: useful to start a conversation, not a diagnosis of anyone’s health. Waist circumference or a body-fat measurement gives a more realistic picture for very muscular people."]
  ],
  "loan-emi-calculator": [
    ["How is an EMI calculated?", "EMI = P × r × (1 + r)^n / ((1 + r)^n − 1), where P is the loan amount, r the monthly interest rate (annual rate ÷ 12 ÷ 100) and n the number of monthly payments. The calculator takes the rate, amount and term and returns the monthly payment."],
    ["Can I use this for a home loan or car loan?", "Yes, the formula is the same for any fixed-rate loan with equal monthly instalments. Enter the loan amount, the annual interest rate and the term in months or years and you get the payment and the total interest over the life of the loan."],
    ["What is the difference between EMI, simple interest and compound interest?", "An EMI is a fixed monthly payment that includes both interest and principal, so the interest is effectively compounded monthly. Simple interest only ever charges on the original amount. Comparing a loan quoted with simple interest against a compound one is comparing different numbers."]
  ],
  "age-calculator": [
    ["How do I calculate my exact age?", "Enter your date of birth; the calculator returns your age in years, months and days, plus the total number of days. It handles month lengths and leap years, which is where mental arithmetic usually goes wrong. The result also shows the total number of days, which is what age verification forms often ask for."],
    ["How is age calculated for a 29 February birthday?", "The date arithmetic follows the real calendar, so in a non-leap year the anniversary lands on 28 February or 1 March depending on the convention used. The total-days figure is always the true count between the two dates. The calculator shows both the years and the exact day count, so there is no ambiguity."],
    ["Can I calculate my age on a future date?", "Yes. Enter the date you want to measure to — a birthday, an application deadline, a retirement date — and the calculator gives your age in years, months and days on that day. Set the target date and the calculator gives the years, months and days on that day."]
  ],
  "meta-tag-generator": [
    ["What meta tags do I need for SEO?", "At minimum: a title (around 50-60 characters), a meta description (about 150-160), a canonical URL, and Open Graph title, description and image for link previews. The generator writes all of them in the correct order for your head section. Also add a viewport tag, a canonical URL and a theme colour for mobile browsers."],
    ["How do I add meta tags to my website?", "Paste the generated tags inside the <head> element of your page, under the title. With a CMS, use the theme’s custom head field or the SEO plugin settings rather than editing templates, so updates do not overwrite them. Paste the generated block just before the closing </head> tag in your template."],
    ["What is the right title and description length?", "Aim for 50-60 characters for the title and 150-160 for the description; Google truncates what is longer. The generator shows a preview so you can see where the cut will happen before you paste the tags into your site. Keep the title front-loaded: the words near the start are the ones that survive the cut."]
  ],
  "password-generator": [
    ["How long should a password be?", "Twelve characters is the minimum for anything important, and 16 or more is better when you are storing it in a password manager. Length beats complexity: a long random passphrase is both stronger and easier to type than a short string of symbols."],
    ["Are the passwords generated in my browser?", "Yes. The generator uses your browser’s cryptographic random source and nothing is sent anywhere, logged or stored. Reload the page and the password disappears — copy it into your password manager before you close the tab. Copy the password into a manager before closing the tab, since it is not stored anywhere."],
    ["Should I use a passphrase instead of random characters?", "A four- or five-word random passphrase is strong and easy to remember; a random character string is stronger per character but must be stored. Use passphrases where you have to type it, and random strings everywhere a manager can paste it."]
  ],
  "qr-code-generator": [
    ["Do the QR codes expire?", "No. The QR code encodes your text or URL directly in the pattern, so there is nothing on a server to expire. Once you have downloaded the image it keeps working for as long as the link inside it does."],
    ["Can I create a QR code for a URL for free?", "Yes. Open QR Code Generator, paste the link, download the PNG or SVG, and use it on a slide, a package or a poster. There is no account, no tracking redirect and no watermark. Download the SVG when the code will be printed, so it stays sharp at any size."],
    ["What size should a printed QR code be?", "At least 2 × 2 cm for a close scan at 10 cm, and larger as the reading distance grows — a common guide is 1 cm per 10 cm of distance. Keep a clear white margin around the code and make sure the contrast between the squares and background is high."]
  ],
  "uuid-generator": [
    ["What is a UUID v4 and is it unique?", "A UUID v4 is a 122-bit random identifier written as 36 characters. The chance of two colliding among a million IDs is around 10^-26, so they can be generated anywhere without coordinating. Version 4 is what most databases and APIs mean when they ask for a UUID."],
    ["Is a UUID v4 random or sequential?", "Random. The version and variant bits are fixed and the rest comes from a cryptographically secure random source, which is why UUID v4 values share nothing in common and cannot be predicted from each other. If you need sortable IDs for a queue, a time-ordered UUID v7 is the better choice."],
    ["Should I use a UUID as a database primary key?", "It is convenient when IDs must be generated before a row exists, and it does not leak the record count. The trade-off is index size and write locality: random values fragment B-tree indexes, so some teams keep an integer key and a UUID as a public identifier."]
  ]
};
