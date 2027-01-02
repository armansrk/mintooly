# Real-user FAQ: sources

Every question added by this change (150 questions across 50 tool pages) was harvested from
**Google Autocomplete**, queried 2027-01-02 with:

```
https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=<query>
```

for each tool, with the prefixes `""` (the term itself), `"how to "` and `"why "`.
Questions were rewritten from the actual suggestion text (e.g. the suggestion
`compress pdf to 200kb` became “How do I compress a PDF to 200 KB?”) and answered in
40–80 words for ToolkitSmith. No question is invented; each one maps to a query below.

## Long-tail set (the 30 PRIORITY_TOOLS pages) — 90 questions

| Tool page | Autocomplete queries used | Questions |
|---|---|---|
| merge-pdf | `merge pdf`, `how to merge pdf`, `why merge pdf` | 3 |
| split-pdf | `split pdf`, `how to split pdf` | 3 |
| compress-pdf | `compress pdf`, `how to compress pdf` | 3 |
| pdf-to-jpg | `pdf to jpg`, `how to pdf to jpg` | 3 |
| images-to-pdf | `images to pdf`, `how to images to pdf` | 3 |
| compress-image | `compress image`, `how to compress image` | 3 |
| resize-image | `resize image`, `how to resize image` | 3 |
| convert-image | `convert image`, `how to convert image` | 3 |
| crop-image | `crop image`, `how to crop image` | 3 |
| word-counter | `word counter`, `how to word counter` | 3 |
| character-counter | `character counter`, `how to character counter` | 3 |
| remove-duplicate-lines | `remove duplicate lines`, `how to remove duplicate lines` | 3 |
| text-diff | `text diff`, `how to text diff` | 3 |
| json-formatter | `json formatter`, `how to json format` | 3 |
| base64-encoder | `base64 encode`, `how to base64 encode` | 3 |
| regex-tester | `regex tester`, `how to use regex tester` | 3 |
| jwt-decoder | `jwt decoder`, `how to jwt decode` | 3 |
| unix-timestamp-converter | `unix timestamp converter`, `how to unix timestamp` | 3 |
| temperature-converter | `temperature converter`, `how to convert temperature` | 3 |
| length-converter | `length converter`, `how to convert length` | 3 |
| kg-to-lbs | `kg to lbs`, `how to kg to lbs` | 3 |
| cm-to-inches | `cm to inches`, `how to cm to inches` | 3 |
| percentage-calculator | `percentage calculator`, `how to percentage` | 3 |
| bmi-calculator | `bmi calculator`, `how to bmi` | 3 |
| loan-emi-calculator | `emi calculator`, `how to emi calculator` | 3 |
| age-calculator | `age calculator`, `how to age calculator` | 3 |
| meta-tag-generator | `meta tag generator`, `what is meta tag generator` | 3 |
| password-generator | `password generator`, `how to make password generator` | 3 |
| qr-code-generator | `qr code generator`, `how to qr code generator` | 3 |
| uuid-generator | `uuid generator`, `how uuid generator works` | 3 |

## High-traffic set — 60 questions

| Tool page | Autocomplete queries used | Questions |
|---|---|---|
| pdf-to-word | `pdf to word`, `how to pdf to word` | 3 |
| pdf-to-excel | `pdf to excel`, `how to pdf to excel` | 3 |
| rotate-pdf | `rotate pdf`, `rotate pdf and save it that way` | 3 |
| watermark-pdf | `watermark pdf`, `how to watermark pdf` | 3 |
| resize-image-to-kb | `resize image to kb`, `how to resize image to kb` | 3 |
| heic-to-jpg | `heic to jpg`, `heic to jpg on mac`, `heic to jpg on iphone` | 3 |
| webp-converter | `webp converter`, `webp converter to jpg`, `webp converter to png` | 3 |
| remove-exif-metadata | `remove exif metadata`, `how to remove exif metadata from photos` | 3 |
| passport-photo-maker | `passport photo maker`, `passport photo maker 4x6`, `how to make passport photo online free` | 3 |
| base64-decoder | `base64 decode`, `base64 decode image`, `how to base64 decode` | 3 |
| url-encoder | `url encode`, `url encode space`, `url encode ampersand` | 3 |
| md5-generator | `md5 generator`, `how to generate md5 hash` | 3 |
| sha256-generator | `sha256 generator`, `how to verify sha256` | 3 |
| json-to-csv | `json to csv`, `how to convert json to csv` | 3 |
| km-to-miles | `km to miles`, `how to convert km to miles` | 3 |
| celsius-to-fahrenheit | `celsius to fahrenheit`, `celsius to fahrenheit formula` | 3 |
| discount-calculator | `discount calculator`, `how to calculate discount` | 3 |
| tip-calculator | `tip calculator`, `how to calculate tip` | 3 |
| vat-calculator | `vat calculator`, `how to add vat` | 3 |
| date-difference-calculator | `date difference calculator`, `how many days between two dates` | 3 |

## What each entry looks like

Questions live in `scripts/tool-content/user-faqs-a.mjs` and `user-faqs-b.mjs` as
`[question, answer]` pairs, are appended after the tool's existing FAQs in
`scripts/content.mjs` (`toolCopy`), and are rendered on the tool page and in the
`FAQPage` JSON-LD block automatically, because both read from the same `faqs` array.
