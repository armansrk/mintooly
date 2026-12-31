export default {
  'crop-image': {
    intro:
      'Crop Image removes a percentage of the picture from the top, bottom, left and right edges and draws the remaining rectangle to a new canvas. You choose the four values in the Top (%), Bottom (%), Left (%) and Right (%) fields, press Crop image, and the tool shows a preview of the trimmed result plus a download card. Percentages are measured against the original width and height, so the same numbers work identically on a small avatar and a large scan. The source image is never modified: each press starts again from the full file, which means you can refine a trim as many times as you like. The result is always saved as a lossless PNG named with -cropped appended to the original file name, and the card reports the exact pixel dimensions. Photographers fixing a tilted margin, designers cutting browser chrome from a screenshot, and anyone preparing a banner or profile picture can use it without installing an editor.',
    bullets: [
      'Independent edge trims: enter percentage values for Top (%), Bottom (%), Left (%) and Right (%) between 0 and 95.',
      'The preview canvas updates to show the cropped rectangle after you press Crop image, alongside the new width and height in pixels.',
      'Always starts from the original image, so repeated crops let you adjust the four percentages without degrading the picture.',
      'Output is an opaque or transparent lossless PNG with the exact remaining pixels and a file name ending in -cropped.png.',
      'One-click Download on the result card, with the original file left untouched on your disk.',
    ],
    steps: [
      'Drop an image into the Choose a file or drop it here box, or click the box to pick one from your computer.',
      'Read the badge under the controls to confirm the original name, pixel dimensions and file size.',
      'Enter how much to remove from the top and bottom in the Top (%) and Bottom (%) fields.',
      'Enter the horizontal trims in the Left (%) and Right (%) fields; leave any edge at 0 to keep it intact.',
      'Press Crop image to re-render the remaining area and inspect the updated preview.',
      'Check the width × height shown on the result card, then click Download to save the file as your-name-cropped.png.',
    ],
    example:
      'A support agent receives a 1600 by 900 screenshot that includes a 60-pixel browser toolbar across the top and a 280-pixel sidebar on the left. The clean content area is the only part needed for a help article. Dividing 60 by 900 gives 6.7 percent for Top (%), and dividing 280 by 1600 gives 17.5 percent for Left (%). Bottom (%) and Right (%) stay at 0. After pressing Crop image, the card reports 1320 × 840 px and offers the file as screenshot-cropped.png. If the second attempt should keep less of the right edge, entering a Right (%) value recalculates from the original 1600-pixel width rather than chaining another lossy edit.',
    tips: [
      'Convert a pixel trim into a percentage first: pixel amount divided by the original dimension, multiplied by 100. The original dimensions appear in the badge above the preview.',
      'The four values are independent, not a locked aspect ratio. To reach a 16:9 frame, adjust Top and Bottom in small steps while watching the pixel dimensions on the result card.',
      'Because every crop is encoded as PNG, a photo can become much heavier than a small JPG original. Run the cropped PNG through Convert Image or Compress Image when you need a lighter web file.',
      'Do not push opposite edges close to 100 percent together. There is no validation warning, and the canvas clamps the remaining width or height to at least one pixel.',
    ],
    privacy: [
      'The image is decoded and cropped on a local canvas in your browser; no pixel data is uploaded to ToolkitSmith or to any third party.',
      'The downloaded PNG is built from a local Blob, so the file you save is the same image shown in the preview and the original stays on your device.',
      'Re-encoding through a canvas drops the original file’s EXIF metadata, including camera details and GPS coordinates that may have been embedded in a photo.',
    ],
    faqs: [
      [
        'Why does the crop use percentages instead of pixels?',
        'Percentages let the same four values describe a trim relative to any image size and avoid ambiguity about which edge is being measured. To translate a pixel measurement, divide it by the original width or height and multiply by 100. The exact result in pixels appears on the card after you press Crop image.',
      ],
      [
        'What format is the cropped file?',
        'Every crop is written as a PNG, regardless of whether the source was JPG, PNG or WebP. PNG keeps transparency and avoids a second lossy compression step, but photographic crops can be larger than the original JPG. If you need a JPG or WebP result, convert the PNG afterwards.',
      ],
      [
        'Can I crop to an exact aspect ratio such as 1:1 or 16:9?',
        'There is no aspect-ratio preset or drag handle. You get an exact ratio by choosing percentages whose remaining pixel dimensions match it. For example, trim the longer side until the reported width and height are equal for a square. A quick resize or a calculator makes the arithmetic easy.',
      ],
      [
        'What happens if all four fields are zero?',
        'With Top, Bottom, Left and Right at 0, the tool copies the full image into a new PNG and offers it for download. That is useful for changing the format without changing the framing, though the output may be larger than the source. If opposing trims approach 100 percent, the tool clamps the result to at least one pixel instead of showing an error.',
      ],
    ],
  },

  'convert-image': {
    intro:
      'Image Converter rewrites a picture in PNG, JPG or WebP while keeping its pixel dimensions unchanged. Pick the target in the Convert to menu, set Quality (JPG / WebP), and the tool immediately draws the image onto a canvas, encodes it with the chosen browser format, and presents a preview and download card. The slider runs from 10 to 100 and starts at 90; it changes the JPG and WebP encoders, while PNG remains lossless. Choosing JPG fills a white background first because the format has no transparency channel, whereas PNG and WebP keep alpha. The file name keeps its original stem and takes the new extension, so hero-final.png becomes hero-final.webp. This is the page to reach for when a partner portal rejects WebP, an upload form insists on JPG, or a screenshot needs to become a pure PNG. No upload server or install is involved, and changing the format or quality reruns the conversion automatically.',
    bullets: [
      'Three output formats in the Convert to menu: PNG, JPG and WebP, with the original width and height preserved.',
      'A Quality (JPG / WebP) slider from 10 to 100, starting at 90, that re-encodes the image when moved.',
      'Transparency survives in PNG and WebP; JPG output is composited onto white before encoding.',
      'Changing the format menu reruns the conversion automatically, with no separate submit step.',
      'The result card shows the new file name, encoded size and format, with one-click Download.',
    ],
    steps: [
      'Drop an image into the Choose a file or drop it here area, or click it to browse for a PNG, JPG or WebP file.',
      'Confirm the source dimensions and size in the badge above the preview.',
      'Choose the target from the Convert to menu: PNG, JPG or WebP.',
      'Adjust Quality (JPG / WebP) if you want a smaller or higher-fidelity JPG or WebP; PNG ignores this setting.',
      'Wait for the preview and result card to refresh automatically after each change.',
      'Check the reported file size and format, then click Download to save the converted file.',
    ],
    example:
      'A designer exports a 2400-pixel-wide product shot from a design tool as hero-final.png because the scene uses transparent overlays. The page needs a WebP, so the file is dropped into the tool, Convert to is set to WebP, and Quality is pulled back to 82 for a smaller delivery file. The preview keeps the transparent edge, the card shows the encoded size and WEBP label, and the download is named hero-final.webp. If the same image is switched to JPG to satisfy an upload form, the transparent area turns white and the name becomes hero-final.jpg. Dimension checks on both results show the same 2400 pixel width.',
    tips: [
      'Quality affects only JPG and WebP. Moving the slider while PNG is selected re-encodes the picture but does not trade quality for size, because PNG is lossless.',
      'When converting a logo or icon with a transparent background, avoid JPG unless a white box is acceptable. Use PNG for crisp flat artwork and WebP for a compact web asset that still supports alpha.',
      'For a demanding photo, compare sizes at 85 and 90 before going lower. Text and thin lines show JPG blocking first, while WebP usually tolerates a lower setting with fewer obvious artefacts.',
      'A conversion does not resize the image. If the result needs to be smaller in pixels, use Resize Image or Crop Image as a separate step before or after converting.',
    ],
    privacy: [
      'Conversion happens entirely in the browser: the image is read from disk, painted on a canvas and encoded into a Blob without being sent to a server.',
      'The downloaded file is generated locally with the new format and extension, and the original remains unchanged in its folder.',
      'Canvas re-encoding strips EXIF metadata from the converted copy, so GPS coordinates and camera notes in the original do not travel with the output.',
    ],
    faqs: [
      [
        'Does converting change the image dimensions?',
        'No. The converter draws the picture at its natural width and height and only changes the encoding format and compression. A 1200 by 800 image remains 1200 by 800 in the output. If you need different pixel dimensions, resize or crop the image separately; this page is strictly a format conversion.',
      ],
      [
        'Why does the quality slider seem to do nothing for PNG?',
        'PNG is a lossless format, so the browser encoder does not use a quality percentage. The slider only affects the JPG and WebP encoders. With PNG selected, the result is a full-quality lossless file, which may be larger than the source JPG or WebP it came from.',
      ],
      [
        'Why did my transparent background turn white?',
        'JPG has no alpha channel, so the tool fills the canvas with white before drawing the image. To keep transparency, choose PNG or WebP as the target. If a JPG is required by another service, keep the PNG original and accept the white background only on the copy you send.',
      ],
      [
        'Can I convert several images at once?',
        'No, this page handles one file per drop. After converting an image, drop the next file into the same box and the preview and result card are replaced. The whole operation is quick for individual assets, but bulk folders need to be processed one file at a time.',
      ],
    ],
  },

  'word-counter': {
    intro:
      'Word Counter measures a piece of writing as you type or paste it, updating eight statistics on every input event. The cards report Words, Characters, Characters (no spaces), Sentences, Paragraphs, Lines, Reading time and Unique words. Words are split on whitespace, so a hyphenated compound stays one item and an em dash without spaces does not start a new one. Sentences are counted by their . ! ? terminators, paragraphs by blank lines, and reading time at 200 words per minute. Unique words are lowercased and cleaned of punctuation, apart from apostrophes and hyphens, so The and the count once. There is no Run button to forget: results refresh live, and a Clear button empties the box for the next draft. This suits essay drafts, article briefs, student assignments, speaker scripts and product copy where the editor asks for a rough length before the piece is ready. All counting runs locally in the page and nothing is uploaded.',
    bullets: [
      'Eight live cards: Words, Characters, Characters (no spaces), Sentences, Paragraphs, Lines, Reading time and Unique words.',
      'Word count treats any run of spaces, tabs or newlines as a divider, including words joined by hyphens or slashes.',
      'Reading time is estimated at 200 words per minute and rounded to whole minutes, with a less-than-one-minute label for short text.',
      'Paragraph count uses blank lines, while Lines follows every single line break in the box.',
      'A Clear button resets the textarea and all eight counters without reloading the page.',
    ],
    steps: [
      'Paste a draft into the Your text box, or begin typing; the statistics appear immediately under the eight labels.',
      'Compare the Words and Characters cards to see the approximate length of the piece.',
      'Check Sentences and Paragraphs to judge how the text is structured before sending it to an editor.',
      'Look at Unique words when you want a rough signal of repetition, especially in short marketing copy.',
      'Use Reading time as a spoken or reading-length guide; it assumes 200 words per minute.',
      'Press Clear when you want to start a fresh count, then paste the next version into the empty box.',
    ],
    example:
      'A content writer pastes a 500-word blog introduction into the Your text box. The Words card reads 500, Characters shows about 3,000 including spaces, and Reading time reports 3 min because 500 divided by 200 is 2.5 and the display rounds to the nearest minute. The paragraph card separates the opening, three body paragraphs and a closing only where blank lines were left; single line breaks inside a paragraph do not increase that count. If the writer removes a repeated phrase and rewrites the conclusion, every card updates on the next keystroke. Pressing Clear starts a new section without touching any saved file on the computer.',
    tips: [
      'The word split is whitespace-based, so state-of-the-art is one word and New York is two. If a client counts differently, compare this figure with the counter in their publishing system rather than assuming both agree.',
      'A blank line creates a new paragraph; a single newline does not. Format your draft with a full empty line between paragraphs if you want the Paragraphs card to match the visual structure.',
      'Reading time rounds to whole minutes. A 100-word passage lands on 1 min, while 99 words displays less than 1 min because 0.495 rounds to zero and the label switches.',
      'Unique words ignores capitalization and most punctuation, so Apple, apple and apple, all collapse to one entry. That makes the card useful for spotting repeated words, but not for case-sensitive vocabulary work.',
    ],
    privacy: [
      'Everything you type stays in the textarea and in JavaScript variables; the text is not posted to a server or stored in a database.',
      'Reloading or closing the tab removes the draft from the counter, so nothing remains in the tool after the session ends.',
      'The page is a static site cached by the service worker, which means counting continues to work with the network turned off.',
    ],
    faqs: [
      [
        'How does the word counter decide what counts as a word?',
        'It trims the text and splits on any run of whitespace. That means a word is anything between spaces, tabs or line breaks, so long dashes and slashes without surrounding spaces do not create new words. Hyphenated compounds such as state-of-the-art count as one, while a space-separated phrase counts as two.',
      ],
      [
        'Why does 500 words show a reading time of 3 minutes?',
        'Reading time divides the word count by 200 words per minute and rounds to the nearest whole minute. Five hundred divided by 200 is 2.5, which rounds to 3. It is only an estimate for silent reading; a slow read, a script spoken aloud or a page with many technical terms will take longer.',
      ],
      [
        'Do single line breaks count as new paragraphs?',
        'No. The Paragraphs card splits the trimmed text on a blank line, meaning a newline followed by optional whitespace and another newline. A single Enter key inside one block does not create a paragraph, though it does increase the Lines card. Use one empty line between paragraphs for an accurate paragraph count.',
      ],
      [
        'Is my draft saved or sent anywhere?',
        'No. The text is only held by the textarea on the page, and the counters are recalculated in your browser on each input. There is no upload, no account and no save step. Refreshing the page clears the draft, so copy anything you need before closing the tab.',
      ],
    ],
  },

  'character-counter': {
    intro:
      'Character Counter gives an exact character length for text that has to fit a fixed slot: meta descriptions, social posts, SMS messages, form fields, ad headlines and product titles. Paste the text into Your text box and the Characters card updates as you type, counting every character in the string as JavaScript measures it. The separate Characters (no spaces) card removes all whitespace, including spaces, tabs and line breaks, so you can see the difference between the visible characters and the full length. The same grid also reports Words, Sentences, Paragraphs, Lines, Reading time and Unique words, which is handy when a platform gives both word and character guidance. There are no platform presets or limit bars, just the raw numbers and a Clear button. Because the count is code-unit based, an emoji can consume two or more characters, which is why checking before publishing matters.',
    bullets: [
      'A live Characters total covering letters, punctuation, spaces and line breaks in the textarea.',
      'A Characters (no spaces) figure that strips every whitespace character so you can compare the two lengths.',
      'Additional cards for Words, Sentences, Paragraphs, Lines, Reading time and Unique words in the same view.',
      'Results update on every keystroke; there is no separate calculate button to press.',
      'A Clear button empties the text and resets all counters for the next field.',
    ],
    steps: [
      'Paste your headline, post or meta description into the Your text box.',
      'Read the Characters card for the total including spaces and punctuation.',
      'Check Characters (no spaces) when a field or client only cares about non-whitespace characters.',
      'Trim wording or punctuation and watch the totals update while you edit.',
      'Use Words and Sentences when the destination also mentions a word or sentence limit.',
      'Copy the final text from your editor, then press Clear before checking the next item.',
    ],
    example:
      'A marketer drafts a search meta description aimed at the 160-character display limit and pastes it into the box. The Characters card shows 164, while Characters (no spaces) shows 137, revealing that there are 27 spaces to work with. Removing a redundant phrase brings Characters down to 156, and the final sentence still reads naturally. A single emoji placeholder at the end pushes the count up by two rather than one, which explains why the platform preview might show a different number of visible symbols. After copying the finished text, pressing Clear resets the tool for the next product page.',
    tips: [
      'An emoji such as a smiley or a flag is usually stored as two UTF-16 code units, and some combined emoji use more, so the Characters card can be higher than the number of symbols you see. Confirm the limit in the destination platform when emoji are involved.',
      'Characters (no spaces) removes spaces, tabs and line breaks alike. A two-line bio with one newline loses that newline in the second figure, so use the first card when line breaks count against the limit.',
      'There is no built-in 280-character or 160-character warning. Compare the number directly to the destination limit, and leave a few characters spare in case the platform normalizes punctuation or adds a link preview.',
      'The character total counts punctuation and spaces, so trimming a phrase is often more effective than deleting a single word. Watch the Characters card as you edit rather than estimating by eye.',
    ],
    privacy: [
      'The text is counted in the page with plain JavaScript and never leaves your browser; no draft, email or social copy is sent to a server.',
      'Because nothing is stored, reloading the tab or pressing Clear removes the text from the tool. Only content you intentionally paste elsewhere can persist.',
      'The counter is part of a static site that can run offline after the first visit, so private copy can be checked on a disconnected machine.',
    ],
    faqs: [
      [
        'Why does one emoji count as two characters?',
        'JavaScript strings are measured in UTF-16 code units, and most emoji sit outside the Basic Multilingual Plane, so they take a surrogate pair of two units. Combined emoji and flags may use even more. The card follows that code-unit count, while a platform may count visible grapheme clusters instead.',
      ],
      [
        'Does Characters (no spaces) remove line breaks and tabs too?',
        'Yes. The card removes every character matched by whitespace, which includes ordinary spaces, tabs and newline characters. That is why it can be noticeably lower on a multi-line bio. Use the plain Characters card when line breaks occupy space in the field you are filling.',
      ],
      [
        'Can I set a 280-character limit and see how much is left?',
        'No. The tool reports the current length rather than a remaining budget, and it has no platform presets or progress bar. Write or paste the text, read the Characters card, and compare it with the target length yourself. This keeps the page useful for any limit instead of only one service.',
      ],
      [
        'Is pasted text kept anywhere after I close the page?',
        'No. The textarea exists only in the open page, and counting happens locally without an upload or account. Refreshing or closing the tab discards the draft, and the Clear button empties it immediately. Copy the text you want to keep back to your own document before leaving.',
      ],
    ],
  },

  'remove-duplicate-lines': {
    intro:
      'Remove Duplicate Lines takes a list with one item per line and deletes every repeat after the first occurrence while leaving the surviving lines in their original order. Paste the list into the Input box; the Result area fills in immediately. The Options section contains a single Case sensitive checkbox, which starts checked. With it enabled, Apple and apple are different entries. When you uncheck it, each line is compared after lowercasing and trimming its outer whitespace, so those two collapse into one and the first version is kept. Empty lines pass through untouched rather than being treated as duplicates, and the original line text is written to the result, not a normalized copy. The Process button re-runs the comparison, and Copy or Download (lines.txt) takes the cleaned list away. It is a straightforward way to deduplicate email lists, keyword exports, URL lists, inventory codes and CSV columns before importing or diffing.',
    bullets: [
      'Keeps the first occurrence of every line and preserves the original list order.',
      'A Case sensitive checkbox, checked by default, controls whether Apple and apple are treated as the same entry.',
      'Unchecking Case sensitive compares lines after trimming leading and trailing whitespace, while keeping the first line as written.',
      'Blank lines are preserved exactly as they appear instead of being removed or collapsed.',
      'Result box with one-click Copy and a Download button producing lines.txt; Process re-runs the filter on demand.',
    ],
    steps: [
      'Paste a list with one item per line into the Input box, replacing the placeholder text.',
      'Leave Case sensitive checked when uppercase and lowercase entries mean different things, such as codes, paths or names.',
      'Uncheck Case sensitive for emails, domains or ordinary word lists where casing is accidental; the duplicate check then ignores case and surrounding spaces.',
      'Press Process to re-run the comparison after any edit, or rely on the automatic update that happens while you type.',
      'Review the Result box to confirm the first occurrence of each value is the one you want to keep.',
      'Click Copy to put the cleaned lines on the clipboard, or Download to save them as lines.txt.',
    ],
    example:
      'A fundraiser has a pasted list of email sign-ups with several people entered twice under different capitalizations. The first pass with Case sensitive left in place produces duplicates such as Priya@Example.org and priya@example.org. Unchecking the option lowercases the comparison and trims the outer spaces, so those become one entry, and the first spelling stays in the output. A blank line between two groups remains in the Result box, which is useful when the list is later split into sections. If two lines differ only by an extra space in the middle, they stay separate because the comparison does not collapse internal whitespace.',
    tips: [
      'Order matters after unchecking Case sensitive: the first spelling encountered is the one that survives. Sort or arrange the preferred capitalization first if that matters for a directory or display list.',
      'Blank lines are not counted as duplicates. Run the clean list through Remove Empty Lines if you need a continuous block with no blank separators.',
      'The case-insensitive mode trims only the outer edges before comparing. New York and New  York, with two spaces in the middle, are still different entries, so tidy repeated internal spacing first if that variation exists.',
      'There is no fuzzy matching: punctuation, Unicode lookalikes and swapped word order are all treated as different lines. Review the result for near-duplicates before importing it into a database or mail platform.',
    ],
    privacy: [
      'The list is processed entirely in your browser by splitting the textarea into lines and filtering them with a Set; nothing is transmitted to a server.',
      'Download creates lines.txt locally from a Blob, so the saved result matches the content you can see in the Result box.',
      'The text lives only in the open page and is not saved to an account or database; reloading the tab discards it.',
    ],
    faqs: [
      [
        'Does removing duplicates keep the original order?',
        'Yes. The filter records the first occurrence of each line and drops later matches. The output therefore follows the order of the input with only repeats removed. It does not sort or reshuffle anything, so the first appearance of a line stays in its original position.',
      ],
      [
        'What does the Case sensitive checkbox change?',
        'When checked, lines are compared exactly, so Apple and apple are both kept. When unchecked, the comparison key is lowercased and trimmed, so those lines are treated as duplicates and only the first one is kept. The output still uses the original spelling of the first line.',
      ],
      [
        'Are empty lines removed automatically?',
        'No. Every blank line passes through the filter, including repeated blank lines, and is never treated as a duplicate entry. If you want to remove them as well, use the separate Remove Empty Lines tool after deduplicating, or strip them from the list before pasting it here.',
      ],
      [
        'Will it catch lines that are almost the same?',
        'No. There is no similarity scoring or fuzzy matching. Two lines count as duplicates only when they match exactly, or match after case and outer-space normalization when Case sensitive is off. Differences in internal spacing, punctuation or word order keep them separate.',
      ],
    ],
  },
};
