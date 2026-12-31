export default {
  'json-formatter': {
    intro:
      'Paste a JSON document into the JSON input box and this formatter tells you within a keystroke whether it is syntactically valid, then prints the same data with readable indentation. It does one job: the browser’s JSON parser reads your text and its serializer writes it back using the spacing you chose. The status badge beside the Format button gives the verdict — Valid JSON after a successful parse, or Invalid JSON followed by the parser’s own message when something breaks. The Indentation menu offers 2 spaces, 4 spaces, Tab and Compact, so the same page covers indented output and quick compacting. Minified API responses, webhook payloads, configuration files and package manifests are the typical inputs, and it sits among the other developer utilities for minifying, CSV conversion and hashing. The work happens in the tab with JSON.parse and JSON.stringify, so internal payloads such as customer records or environment settings never leave the machine.',
    bullets: [
      'Live validation: the status badge switches to Valid JSON or Invalid JSON with the parser message as soon as the text changes.',
      'Four indentation choices — 2 spaces, 4 spaces, Tab and Compact — applied when you change the menu or press Format.',
      'Accepts any JSON value at the top level, including objects, arrays, strings, numbers, booleans and null.',
      'One-click Copy or Download from the Output box, saved as data.json with the application/json type.',
      'Key order is left exactly as the parser read it; the tool does not sort keys and does not filter fields.',
    ],
    steps: [
      'Paste or type your JSON into the JSON input box; a small sample object is shown as the placeholder.',
      'Check the status badge next to the Format button — Valid JSON means the text parsed, and Invalid JSON quotes the parser message.',
      'Pick the layout you want from the Indentation menu: 2 spaces, 4 spaces, Tab or Compact.',
      'Press Format to re-run it manually; the Output box also refreshes on every edit and when the indentation changes.',
      'Read the result in the Output box, where the re-serialized JSON is shown with the spacing you selected.',
      'Copy the text to the clipboard or download it as data.json.',
    ],
    example:
      'A developer pulls a six-kilobyte shipping quote from an API and it arrives as one unbroken line. Pasting it into the JSON input box turns the badge to Valid JSON, and with 2 spaces selected the Output box shows the quote, its line items and a nested address block each on its own line. Switching Indentation to Tab reformats the same text for a project that uses tabs, and choosing Compact produces the single-line version to paste back into a request or a config value. If a trailing comma had been left after the last quote, the badge would switch to Invalid JSON and quote the unexpected token, which points straight at the character to fix.',
    tips: [
      'Trailing commas and comments are rejected because JSON is stricter than a JavaScript object literal — delete the comma after the last property before formatting.',
      'Re-serialization normalizes numbers, so 1.0 becomes 1 and 1e3 becomes 1000; integers above 9007199254740991 can lose precision, so keep long identifiers as strings.',
      'Duplicate keys are not an error: the last one wins when the text is parsed, and only that value is written back.',
      'Reach for Compact on the Indentation menu when you want minified output; it is the same serializer with zero spacing, so the separate JSON Minifier is optional.',
    ],
    privacy: [
      'Your JSON is parsed and serialized by JavaScript in the tab; the text is not posted to a server, so tokens, customer records and database exports stay on your device.',
      'Download builds data.json locally from a Blob, so the saved file matches the text you saw in the Output box.',
      'After the first load the page is cached by the service worker, so formatting keeps working with the network disconnected.',
    ],
    faqs: [
      [
        'Why does it say Invalid JSON when my object works in code?',
        'JavaScript object literals permit trailing commas, comments, single-quoted keys and unquoted property names, and JSON allows none of them. The badge quotes the browser parser’s message, usually something about an unexpected token or unexpected end of input, which points to the first character that breaks the standard. Fix that spot and the text parses here and in any strict JSON reader.',
      ],
      [
        'Does formatting change my data?',
        'Only whitespace and serialization details change. Keys keep the order they were written in, string escapes are rewritten in a canonical form, and numbers are normalized, so 1.0 becomes 1. Duplicate keys collapse to the last value, and integers above about 2 to the power of 53 can lose precision. Keep long IDs as quoted strings if exact digits matter.',
      ],
      [
        'Can I format a JSON array or a bare string?',
        'Yes. The parser accepts every JSON value at the top level, not just objects: arrays, quoted strings, numbers, true, false and null all format into their indented or compact form. An array of records is the common case, but a single string or number works too and appears in the Output box with only the spacing changed.',
      ],
      [
        'Can it sort keys or validate against a schema?',
        'No. This page parses the text and prints it again with the spacing you selected. Key order is preserved exactly as written, there is no alphabetical sort, no query box and no schema validation. If you need to reshape the content, format it first and edit the fields by hand, or use the JSON to CSV converter in the same category.',
      ],
    ],
  },

  'base64-encoder': {
    intro:
      'Base64 turns any byte sequence into a string of A–Z, a–z, 0–9, + and / so it can travel through channels that only expect text: email headers, JSON fields, data URIs, Basic authentication headers and API payloads. This encoder reads your text as UTF-8 bytes with the browser’s TextEncoder and runs btoa in the tab, so accented letters, Cyrillic, Arabic and emoji encode from their real bytes rather than breaking as a naïve character-code call would. Type or paste into the Your text box and the Result box updates immediately; Copy or Download takes the output away as output.txt. The output is standard Base64 with = padding, not the URL-safe variant, and line breaks in your input are encoded as real bytes rather than ignored. Its companion Base64 Decoder accepts both standard and URL-safe strings for the trip back.',
    bullets: [
      'UTF-8 aware: multi-byte characters such as é, Japanese text or an emoji encode from their real bytes instead of failing.',
      'Standard Base64 alphabet with + / and = padding, matching what most APIs, headers and data URIs expect.',
      'The Result box refreshes as you type in Your text, and the Run button re-runs the same encoding on demand.',
      'Copy the Result in one click or download it as output.txt.',
      'Reverse direction and other inputs are covered by the Base64 Decoder and the File to Base64 tool in the same category.',
    ],
    steps: [
      'Paste or type the text you want to encode into the Your text box.',
      'Watch the Result box: it updates on every keystroke with the Base64 string for the UTF-8 bytes of your input.',
      'Press Run if you want to re-run the encoder after pasting a large block.',
      'Confirm the output is complete — a standard Base64 string ends in = or == when the input length is not a multiple of three.',
      'Use Copy to put the string on the clipboard, or Download to save it as output.txt.',
      'For the trip back, paste the string into the Base64 Decoder rather than retyping it.',
    ],
    example:
      'A support engineer needs a Basic authentication header for a test request with the username alice and the password p@ssw0rd. Typing alice:p@ssw0rd into the Your text box produces YWxpY2U6cEBzc3cwcmQ= in the Result box, which pasted after Basic in an Authorization header is exactly what the API expects. The same method builds a data URI: encode the text or markup you want, then prefix it with data:text/plain;base64, to embed it in a link or a style attribute. Because the encoder goes through UTF-8 bytes first, a password or message containing é or another non-ASCII character still produces a clean, valid string.',
    tips: [
      'There is no line wrapping: a long input produces one continuous Base64 string, ideal for JSON fields and data URIs, but MIME bodies and some email headers expect lines wrapped at 76 characters.',
      'The output uses + and / rather than the URL-safe - and _, so run the result through the URL Encoder before putting it in a query string.',
      'Base64 makes the data roughly a third larger, which is why it is for transport and embedding rather than storage saving.',
      'Spaces and newlines in Your text are encoded as data, not trimmed, so clear stray blank lines from a pasted block first.',
    ],
    privacy: [
      'Encoding runs entirely in the browser tab over the UTF-8 bytes of your text, so passwords, tokens and headers you paste are never sent to a server.',
      'Base64 is not encryption. Anyone holding the string can decode it back to the exact input with the Base64 Decoder in seconds, so it should not be used to hide secrets.',
      'Copy uses the clipboard API and Download writes output.txt locally; the site stores no copy of what you encoded.',
    ],
    faqs: [
      [
        'Why does the result end with equals signs?',
        'Base64 packs three bytes into four characters. When the input length is not a multiple of three, the final group is padded with = characters so the string still decodes cleanly: one = means two bytes in the last group, two = mean one remaining byte. The padding is part of a valid Base64 string and should not be stripped by hand.',
      ],
      [
        'Does it handle emoji and non-English text?',
        'Yes. The input is converted to UTF-8 bytes before encoding, so emoji, Arabic, Chinese, accents and other multi-byte characters produce the Base64 of their real bytes. The matching Base64 Decoder reverses that step and decodes the bytes back to UTF-8, so a round trip through both tools preserves the original text.',
      ],
      [
        'Is the output URL-safe?',
        'Not by default. The encoder emits the standard alphabet, where the 62nd and 63rd characters are + and /, and padding uses =. That is correct for headers, data URIs and JSON fields. For a query parameter or a filename, encode the result with the URL Encoder first; on the way back, the Base64 Decoder accepts both - and _.',
      ],
      [
        'Can I encode a file or an image here?',
        'No, this page has a text box, so it encodes what you type or paste. For a real file such as a PNG, PDF or binary document, open the File to Base64 tool in the same Developer Tools category, which reads the file and produces a data URI with the right MIME prefix.',
      ],
    ],
  },

  'sha256-generator': {
    intro:
      'Enter any string in the Text box and this page prints its SHA-256 digest: a fixed 64-character hexadecimal fingerprint that is effectively unique to that input. The calculation uses the Web Crypto API in the browser, crypto.subtle.digest over the UTF-8 bytes of your text, so the result is the same digest you would get from sha256sum, openssl or Python’s hashlib — and it appears as you type without a click or an upload. It sits with its siblings for MD5, SHA-1 and SHA-512 and is the one people reach for when comparing checksums, building a signature input, salting a test fixture or confirming that two strings are identical. There is no file picker and no salt or HMAC option: this tool hashes exactly the characters in the box, including every space and line break, character for character.',
    bullets: [
      'Lowercase hexadecimal SHA-256 output, 64 characters, computed with the browser’s native Web Crypto implementation.',
      'Recomputes on every keystroke and once on load, so an empty field returns the well-known empty-string digest to check against.',
      'Copy the digest in one click or save it to hash.txt from the SHA-256 hash box.',
      'A sequence guard discards stale async results, so very fast typing cannot replace a newer digest with an older one.',
      'Same algorithm as command-line tools: compare the output directly with sha256sum, shasum -a 256 or openssl dgst -sha256.',
    ],
    steps: [
      'Type or paste the exact string you want to fingerprint into the Text box.',
      'Read the SHA-256 hash box below it; the digest updates live as you type.',
      'Check the length — a correct SHA-256 digest is always 64 hexadecimal characters using 0–9 and a–f.',
      'Copy the value, or Download it as hash.txt, to compare against another implementation.',
      'If the box reports that hashing is unavailable, load the page over HTTPS or from localhost so SubtleCrypto is enabled.',
      'To test the page, clear the field and confirm the digest starts with e3b0c442, the SHA-256 of zero bytes.',
    ],
    example:
      'A developer is debugging a webhook signature and needs the SHA-256 of the exact request body. She pastes the body into the Text box and the SHA-256 hash box shows the 64-character digest. The digest differs from the one her server computed, and reading closely she finds a trailing newline that her terminal added when she copied the body; removing it makes the two agree. To sanity-check the page, she clears the box and confirms the empty-string hash starts e3b0c442. Pasting the final body back into the box reproduces the server-side value exactly, and that value goes straight into the test fixture.',
    tips: [
      'Clear the box to test the tool itself: the SHA-256 of the empty string is e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855, so any other value means the field is not truly empty.',
      'Whitespace is data: a trailing space or a Windows-style line break changes the entire digest, so paste the exact bytes your code hashes rather than a text-editor copy that adds a final newline.',
      'Hashing is one-way, yet common passwords hash to values already published in rainbow tables; for real password storage use a slow KDF such as bcrypt or Argon2.',
      'If hashing is reported as unavailable, the browser is withholding SubtleCrypto because the page is not on HTTPS or localhost; the tool never falls back to a weaker algorithm.',
    ],
    privacy: [
      'The text is turned into UTF-8 bytes and hashed locally by the Web Crypto API; nothing is transmitted, so you can hash API keys, tokens or customer identifiers without sending them anywhere.',
      'The digest is not reversible, but short or guessable inputs can be brute-forced from a published hash; think twice before sharing the digest of a secret.',
      'Copy and Download use the browser clipboard and a local Blob, so the only copy of the result is the one you paste or save.',
    ],
    faqs: [
      [
        'Why is the digest always 64 characters?',
        'SHA-256 produces 256 bits of output, printed here as two hexadecimal characters per byte: 32 bytes, 64 characters, using only 0–9 and a–f. Every input, from an empty string to a long document, produces exactly that length. A comparison value that is shorter or has uppercase letters is formatted differently, not a different algorithm.',
      ],
      [
        'Can I hash a file or a password here?',
        'No. The input is a text box, so the bytes hashed are the characters you paste, line breaks included. For a file you would need to feed its bytes to the hash, which this page does not do. For a password, plain SHA-256 is too fast to resist guessing, so use a dedicated password KDF such as bcrypt or Argon2.',
      ],
      [
        'Does the result match sha256sum or openssl?',
        'Yes. Web Crypto implements the same SHA-256 standard as those command-line tools, and the output is lowercase hex, so the digest can be compared character for character with sha256sum on Linux, shasum -a 256 on macOS or openssl dgst -sha256 — as long as the input bytes are identical, including trailing whitespace.',
      ],
      [
        'Why does the page show a hash as soon as it opens?',
        'The engine runs once when the tool mounts, so a freshly opened page hashes the empty field and shows e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855. Pasting text replaces it on the next keystroke, and clearing the box brings the same constant back as a quick way to check the page is computing correctly.',
      ],
    ],
  },

  'jwt-decoder': {
    intro:
      'Paste a JSON Web Token into the JWT token box and this decoder splits it at the dots, Base64Url-decodes the first two segments and prints the Header and Payload as indented JSON. You can read the algorithm the token claims in the header and the claims it carries in the payload — sub, iss, aud, scopes and anything else the issuer put there. When the payload has an exp claim, a notice below the blocks converts it from Unix seconds into your local date and tells you whether the token has expired or is still valid. The signature segment is neither decoded nor checked and no key is used anywhere, so treat the output as an inspection of what the token says, not proof that it is genuine. It lives beside the Base64 Decoder, which is the tool to reach for when a token is wrapped in another encoding.',
    bullets: [
      'Splits the token and decodes its header and payload from Base64Url, accepting the - and _ characters, into formatted JSON.',
      'Shows each block with its own Copy button, copying the indented JSON rather than the raw segment.',
      'Reads the exp claim when present and displays a local-time notice saying whether the token has expired or is still valid.',
      'Malformed input produces a readable Could not decode this token message instead of an empty panel.',
      'Never verifies the signature or any other claim — the signature part is ignored entirely.',
    ],
    steps: [
      'Copy the whole token, the three dot-separated parts, and paste it into the JWT token box.',
      'The Header and Payload blocks appear as you type; press Decode to re-run the inspection after an edit.',
      'Read the alg value in the Header to see what algorithm the issuer claims the token was signed with.',
      'Scan the Payload for claims such as sub, iss, aud, roles or scopes — the facts the token asserts.',
      'Look under the blocks when exp is present: the notice gives the expiry in your local time and says expired or still valid.',
      'Copy either block with its Copy button, or clear the box and paste a second token for comparison.',
    ],
    example:
      'A frontend developer gets a 401 response and copies the bearer token into the JWT token box. The Header block reports an alg of HS256 and the Payload shows sub 1024, role admin and an exp value that the notice converts to a time earlier today, with the label this token has expired. That answers the question immediately: the session needs a refresh rather than a code change. Had the notice said still valid, the search would move on to scopes, audience or the server clock. Either way the signature is untouched, so the tool is confirming what the token claims, not that the API should trust it.',
    tips: [
      'Decoding is not verification: anyone can rewrite the payload and re-encode it, so the alg and claims are trustworthy only after your server has validated the signature.',
      'A token starting with eyJ is just Base64Url for a JSON object; the decoder accepts the URL-safe - and _ characters and ignores whitespace.',
      'If you get Could not decode this token, check for a line wrap inserted by an email or chat client, and remove any Bearer prefix — the box expects only the bare token.',
      'exp counts seconds since the Unix epoch; the notice multiplies it by 1000 and formats it with your system locale, so check your clock before blaming the server.',
    ],
    privacy: [
      'The token is decoded in the tab with atob and JSON.parse and is not sent to a server, so real session tokens can be inspected without handing them to a third-party site.',
      'A JWT is Base64Url, not encryption — anyone who sees the string can read its payload, so do not paste tokens whose contents you would not share.',
      'A copied token remains a live credential until it expires; avoid pasting one into a shared screen or leaving the decoded payload in a session you do not control.',
    ],
    faqs: [
      [
        'Does this tool verify the JWT signature?',
        'No. The decoder only Base64Url-decodes the header and payload and shows them; the third part, the signature, is never checked or displayed. A token that decodes here can still be forged, expired or signed with a key you do not trust. Your server should verify the signature and claims before acting on any token.',
      ],
      [
        'Why do I get Could not decode this token?',
        'The usual reasons are a truncated paste, a line break inserted mid-token, or a string that is not a JWT at all. The tool needs at least two dot-separated Base64Url segments, and both must decode to JSON. A Bearer prefix in front of the token also breaks the split, so paste only the token itself.',
      ],
      [
        'Is the expiry notice reliable?',
        'It reads only the exp claim from the payload, compares it with your device clock and shows it in your local timezone; tokens without exp get no notice. Because nothing is verified, an expired label is a hint rather than proof. A server can reject a token for many unrelated reasons, including audience or issuer checks.',
      ],
      [
        'How is this different from the Base64 Decoder?',
        'The Base64 Decoder returns raw characters, while a JWT is three Base64Url parts joined by dots whose header and payload are JSON. This tool splits those parts, applies the URL-safe alphabet, parses and formats both JSON objects, and adds the expiry notice. The Base64 Decoder is still useful for the signature segment or for a token wrapped in another encoding.',
      ],
    ],
  },

  'percentage-calculator': {
    intro:
      'Two everyday percentage questions share one form. The first asks what a rate of a number is: enter the rate in Percentage (%) and the amount in Of number, and the result box shows the answer with a sentence like 15% of 200 = 30. The second runs in reverse: put a part in Or: value and a total in Is what % of, and the Value is % of total row gives the share as a percentage — 50 of 400 is 12.5%. Both calculations update as you type, with no submit button; blank or non-numeric fields simply leave the box empty until the numbers are valid. It shares its form engine with the percent change, discount, tip and VAT calculators but is stripped down to the two questions people ask most: a fraction of something, and one number as a share of another.',
    bullets: [
      'Two independent calculations on one screen: what a percentage of a number is, and what percentage one number is of another.',
      'Results update on every keystroke with no submit button, and the main answer is repeated in a readable sentence.',
      'A breakdown row shows the share as a percentage alongside the first answer, so both results are visible at once.',
      'Decimals, negative values and rates above 100 all work without special cases; output is rounded to at most eight decimal places.',
      'The default fields hold a worked example — 15% of 200 and 50 out of 400 — the moment the page loads.',
    ],
    steps: [
      'Open the tool: the form starts with 15, 200, 50 and 400 filled in, so the result box already shows a worked example.',
      'For what is X% of Y, set Percentage (%) to the rate and Of number to the amount.',
      'Read the main result under the fields; the sentence beneath repeats it as 15% of 200 = 30.',
      'For X is what percent of Y, replace Or: value with the part and Is what % of with the whole.',
      'Read the Value is % of total row in the table below the answer for the share in percent.',
      'Change any field and the numbers recalculate immediately; clear a field to blank the result while you think.',
    ],
    example:
      'A shopper compares two prices for the same laptop. The first store offers 12% off an 850 dollar list price, so she puts 12 in Percentage (%) and 850 in Of number and reads 102, the discount. The second store lists the laptop at 749 dollars; to compare, she puts 749 in Or: value and 850 in Is what % of, and the Value is % of total row answers 88.11764706%. Two lines on a phone answer which deal is better, and the sentence beneath the first result confirms she entered 12% of 850 before trusting the number.',
    tips: [
      'The two halves are independent: editing Percentage (%) or Of number changes only the first result and its sentence, while the Value is % of total row follows Or: value and Is what % of.',
      'Results keep up to eight decimal places and are not rounded to cents, so round to two decimals yourself when the answer is money.',
      'A zero in Is what % of has no meaningful share — division by zero is not blocked, so the row shows infinity; keep that field positive.',
      'For increases and decreases use the neighbouring Percentage Change Calculator, which takes an original and a new value; this page only multiplies by a rate and divides one value by another.',
    ],
    privacy: [
      'The four numbers stay in the page and are evaluated with ordinary JavaScript arithmetic; nothing is logged or sent to a server, so the tool also works offline.',
      'There is no account, history or saved calculation: reloading the page restores 15, 200, 50 and 400, and nothing you typed is kept.',
      'After the first load the service worker caches the page, so the calculator keeps working with the network turned off.',
    ],
    faqs: [
      [
        'How do I calculate 18% of 64?',
        'Put 18 in the Percentage (%) field and 64 in Of number. The result box shows 11.52 and the sentence below reads 18% of 64 = 11.52. Nothing needs pressing — the answer updates as you type, and decimals work the same way, so 18.5% of 64 gives 11.84.',
      ],
      [
        'What does the Value is % of total row do?',
        'It uses Or: value and Is what % of, not the percentage pair. Enter 50 and 400 and it reports 12.5%, meaning 50 is 12.5% of 400. Use it when you have a part and a whole and want the share, such as a score out of a total or a line item out of a budget.',
      ],
      [
        'Can I work out percentage increase or decrease here?',
        'Not on this page. This calculator multiplies a number by a rate and divides one number by another; it has no original-versus-new comparison. To go from an old value to a new one and see the rise or fall, open the Percentage Change Calculator in the same Calculators category, which prints a signed percent and the absolute difference.',
      ],
      [
        'Why does the result show so many decimal places?',
        'Answers are rounded to ten significant digits and at most eight decimal places, which is precise enough for most rate questions but looks long for repeating fractions. If you are working with money, round the displayed value to two decimals yourself, or use the extra digits to confirm you copied the right number.',
      ],
    ],
  },
};
