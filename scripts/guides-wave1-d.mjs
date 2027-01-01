/* Wave 1 — new guides, batch D (text, web, calculators). */
export const GUIDES_D = [
  {
    slug: 'clean-messy-contact-lists',
    title: 'How to Clean a Messy Contact or Email List Before Importing It',
    description: 'A repeatable cleanup order for pasted lists: blank lines, spacing, punctuation, emoji, duplicates and sorting — without losing records.',
    cat: 'text',
    tools: ['remove-empty-lines', 'remove-extra-spaces', 'remove-punctuation', 'emoji-remover', 'sort-lines', 'extract-emails', 'find-and-replace'],
    date: '2027-01-01',
    mins: 6,
    body: `
<p>Someone hands you a spreadsheet column, a WhatsApp export or a pile of addresses copied out of email and asks you to import it into the newsletter tool. The list is a mess: blank lines from the copy-paste, tabs, trailing spaces, a row with emoji in the name, duplicates, names in mixed case. Cleaning it by hand for two hundred rows is an afternoon; cleaning it in the right order takes five minutes and produces a better result. This guide is that order.</p>
<h2>Rule zero: work on a copy</h2>
<p>Every step here is destructive. Keep the raw paste in a separate file or tab and apply each operation to a working copy, so you can restart from the original if a step goes wrong. That is the whole reason these are separate one-job tools rather than one big “clean” button — you can see exactly what each step changed.</p>
<h2>The order that avoids rework</h2>
<ol>
<li><strong>Remove empty lines.</strong> Start with <a href="/tools/remove-empty-lines/">Remove Empty Lines</a>. Blank rows break every later operation: sorting puts them at the top, splitting columns misaligns, and duplicate detection counts them as data.</li>
<li><strong>Collapse spacing.</strong> Run <a href="/tools/remove-extra-spaces/">Remove Extra Spaces</a> to collapse double spaces and strip the leading and trailing whitespace. Copy-pasted data from spreadsheets almost always carries trailing tabs or spaces that make two identical entries look different.</li>
<li><strong>Normalise line endings.</strong> If the list came from a mix of Windows and Unix sources, extra carriage returns can survive. One pass of find-and-replace with <a href="/tools/find-and-replace/">Find and Replace Text</a> to turn blank runs into a single line break helps here — or simply remove empty lines again after any paste.</li>
<li><strong>Strip what you do not need.</strong> <a href="/tools/remove-punctuation/">Remove Punctuation</a> is right for a list of plain names or tags; it is wrong for email addresses, which contain dots and dashes in every entry. Only use it when you know the column contains plain text. <a href="/tools/emoji-remover/">Emoji Remover</a> is safe on names and also tidies the leftover spaces it creates.</li>
<li><strong>Split out the emails.</strong> If the list mixes names and email addresses, <a href="/tools/extract-emails/">Extract Emails</a> produces a clean one-per-line column of just the addresses, which is what an import needs. Do the same for URLs if any records are links.</li>
<li><strong>Sort and compare.</strong> Run <a href="/tools/sort-lines/">Sort Lines</a> alphabetically. Now identical entries sit next to each other and you can remove duplicates with a single pass of <a href="/tools/remove-duplicate-lines/">Remove Duplicate Lines</a> — our <a href="/guides/remove-duplicate-lines-from-list/">deduplication guide</a> covers the case-sensitive and whitespace pitfalls.</li>
<li><strong>Case normalisation is the last step, and it is optional.</strong> For email addresses, lowercase everything; the local part is technically case-sensitive but practically never is, and consistency avoids duplicate-looking records. For names, do not blanket-uppercase — leave the data as the person entered it or use a title-case converter and correct the exceptions.</li>
</ol>
<h2>Do not deduplicate by eye</h2>
<p>After sorting, the duplicates are next to each other. Two traps:<br>
— <code>Ali@example.com</code> and <code>ali@example.com</code> are the same address in practice, and a case-sensitive sort leaves them apart. Lowercase the whole column before sorting.<br>
— A name like <code>Ali Rezaei</code> and <code>Ali  Rezaei</code> (two spaces) are different strings until you have collapsed spaces — which is why step two comes first.</p>
<h2>Verify before importing</h2>
<ul>
<li>Count the rows before and after every step. A drop of more than the duplicates you expected means a step removed records it should not have.</li>
<li>Skim the first twenty and last twenty lines of the result. Mechanical errors are almost always at the boundaries.</li>
<li>If the list goes into a spreadsheet, paste it into one column and check that the row count matches your working file exactly.</li>
<li>Run a <a href="/guides/text-diff-guide/">text diff</a> against the raw paste if you are unsure what changed — every edit is visible there.</li>
</ul>
<h2>Common mistakes</h2>
<ul>
<li><strong>Removing punctuation from email addresses.</strong> It strips the dots and the plus signs that make the address valid.</li>
<li><strong>Deduplicating before normalising whitespace.</strong> The duplicates survive the sort because they differ by a space.</li>
<li><strong>Sorting before removing empty lines.</strong> Blank rows land at the top and shift everything.</li>
<li><strong>Overwriting the source data.</strong> One copy stays untouched; the cleaned version is a new file.</li>
<li><strong>Cleaning addresses, then importing them alongside the old ones.</strong> If the newsletter tool already has the list, the only way to see the change is to compare counts before and after import.</li>
<li><strong>Trusting emoji removal to fix encoding.</strong> If a name shows as <code>Ã©</code> instead of <code>é</code>, the problem is a character-encoding mismatch, not emoji; re-export the source in UTF-8.</li>
</ul>
<h2>Privacy</h2>
<p>A contact list is personal data, and uploading it to a free “clean your list” website is a data-protection incident waiting to happen — you do not know what happens to the file afterwards. Every tool in this workflow runs in your browser: the text is processed in the tab and never transmitted, so you can clean a customer list on a laptop with no network and nothing leaves the device.</p>
<h2>Quick checklist</h2>
<ul>
<li>Keep the raw paste; clean a copy.</li>
<li>Empty lines → spaces → unwanted characters → extract → sort → dedupe.</li>
<li>Lowercase emails before sorting.</li>
<li>Never strip punctuation from addresses.</li>
<li>Count rows before and after each step.</li>
</ul>`,
    faqs: [
      ['What order should I clean a list in?', 'Remove empty lines, collapse spaces, strip unwanted characters or emoji, extract the column you need, then sort and deduplicate. Each step depends on the one before it.'],
      ['How do I remove duplicate emails that differ only in capitalisation?', 'Convert the whole column to lowercase first, then sort and remove duplicates. Ali@example.com and ali@example.com are the same address for practical purposes.'],
      ['Will the punctuation remover break email addresses?', 'Yes — it strips the dots and dashes that emails contain. Use it only for plain-text columns such as names or tags.'],
      ['Are my lists uploaded?', 'No. Every step of the cleanup runs locally in your browser, so contact data never leaves your device.']
    ]
  },
  {
    slug: 'subtitle-srt-vtt-guide',
    title: 'SRT vs VTT: Convert, Shift and Check Subtitles Without Breaking Sync',
    description: 'What the two subtitle formats are, when a player needs WebVTT, and how to shift every cue after a timing mistake or a frame-rate mismatch.',
    cat: 'text',
    tools: ['subtitle-converter', 'remove-empty-lines', 'word-counter', 'find-and-replace'],
    date: '2027-01-01',
    mins: 6,
    body: `
<p>You have a video and a subtitle file that is out of sync, or a platform that refuses <code>.srt</code> and insists on <code>.vtt</code>. Both problems have the same root: subtitle files are plain text with timestamps, and once you can read them you can fix them yourself in seconds. This guide covers the two formats, the differences that break players, and the timing operations that solve the everyday “subtitles lag behind the audio” problem.</p>
<h2>What the two formats are</h2>
<p><strong>SRT</strong> (SubRip) is the older, simplest format: an index number, a start and end timestamp, the text, then a blank line. It is supported almost everywhere a desktop player runs.</p>
<pre>1
00:00:02,000 --&gt; 00:00:04,500
Hello and welcome.

2
00:00:04,600 --&gt; 00:00:07,000
Today we are talking about subtitles.</pre>
<p><strong>WebVTT</strong> (.vtt) is the format the web needs. The timestamp separator is a dot rather than a comma, the file starts with the line <code>WEBVTT</code>, and the text supports some styling with cue settings. HTML tracks, streaming platforms and most online video players expect it.</p>
<pre>WEBVTT

1
00:00:02.000 --&gt; 00:00:04.500
Hello and welcome.</pre>
<p>A player that expects WebVTT will reliably reject an SRT file, usually with no useful error. That is the single most common “why are my subtitles not loading” question.</p>
<h2>Convert with the right format and encoding</h2>
<ol>
<li>Open the file in a plain-text editor. If every accented character looks like <code>Ã©</code>, the file is not UTF-8 — re-save it as UTF-8 before doing anything else.</li>
<li>Open <a href="/tools/subtitle-converter/">Subtitle Converter</a>.</li>
<li>Paste the subtitle file, choose SRT → VTT or VTT → SRT, and convert.</li>
<li>Download the result and load it into the player. If it still fails, check the first line of a VTT file is exactly <code>WEBVTT</code> and that no blank line follows it before the first cue.</li>
</ol>
<h2>Shifting every cue when the timing is wrong</h2>
<p>The universal fix for “the subtitles appear two seconds early” is to shift every timestamp by the same amount. The converter has a shift field for exactly this: enter a positive number of seconds to make subtitles appear later, or a negative number to make them appear earlier. A couple of workflow notes:</p>
<ul>
<li><strong>Find the constant offset from one line.</strong> Play the file, find a cue that is clearly wrong, and note the difference between when the line is spoken and when the subtitle appears. A single offset applies to the whole file when the cause is a constant delay.</li>
<li><strong>Do not shift into negative time.</strong> If the first cue starts at 00:00:00.500 and you shift by -5 seconds, some players display nothing or a broken timestamp. Trim the early cues or use a smaller shift.</li>
<li><strong>Re-check three points.</strong> After shifting, check the first cue, a cue in the middle and the last cue. A wrong shift value can look fine in the opening and drift over the file — which brings us to frame rates.</li>
<li><strong>Undo cleanly.</strong> Save a copy of the original file. Shifting twice with opposite signs is not guaranteed to be exact if the tool rounds to milliseconds.</li>
</ul>
<h2>Frame-rate changes: the drift that looks like a bad fix</h2>
<p>If the subtitle starts correct and gets worse over the length of the video, the cause is a frame-rate mismatch, not a constant offset. A file timed for one frame rate played at another runs fast or slow, and the offset grows linearly. The standard ratios are worth remembering: <code>23.976</code> and <code>25</code> frames per second differ by about 4.27%, and <code>24</code> versus <code>25</code> is exactly 4%. The exact factor depends on both rates, so identify the intended and actual rates and compute the ratio rather than guessing — then confirm against the first and last cue. If the drift is small, some editors handle it; if you cannot identify the source rates, re-time from a transcript instead of guessing a multiplier.</p>
<h2>Readability rules worth applying</h2>
<p>Correct timing does not make a subtitle usable. A few habits from subtitling standards make a large difference:</p>
<ul>
<li><strong>Two lines maximum</strong>, each around 42 characters — a longer line runs off screen on a phone.</li>
<li><strong>Reading speed.</strong> A cue that is too short for its text is effectively unreadable. Our <a href="/guides/word-count-and-readability-guide/">readability guide</a> covers how many words a second a viewer can comfortably follow; a rough rule is a maximum of around 20 characters per second.</li>
<li><strong>One sentence per cue when possible.</strong> Split long dialogue at a natural pause.</li>
<li><strong>No blank cues.</strong> Empty cues confuse some players; run the file through <a href="/tools/remove-empty-lines/">Remove Empty Lines</a> and re-check that no timestamp was left orphaned.</li>
</ul>
<h2>Common mistakes</h2>
<ul>
<li><strong>Renaming the extension as the conversion.</strong> Changing <code>.srt</code> to <code>.vtt</code> leaves commas in the timestamps and no WEBVTT header; the player still rejects it.</li>
<li><strong>Pasting SRT into a rich-text editor.</strong> Smart quotes and non-breaking spaces break the timestamp syntax. Use a plain-text editor.</li>
<li><strong>Line endings.</strong> A file edited on Windows and played on a web player can carry CRLF line endings that some parsers trip over; a text editor set to LF solves it.</li>
<li><strong>Fixing one cue by hand.</strong> If one cue is wrong and the rest are right, a global shift makes the rest worse. Edit the file directly for a single cue.</li>
<li><strong>Leaving index numbers after editing.</strong> When you insert a cue, renumber or remove the index — WebVTT allows cues without indices, SRT does not.</li>
</ul>
<h2>Privacy</h2>
<p>Subtitle files are unpublished content — client videos, lectures, interviews. <a href="/tools/subtitle-converter/">Subtitle Converter</a> processes the text in your browser and never uploads it, so a script for an unreleased video stays private. The other text tools linked here run the same way.</p>
<h2>Quick checklist</h2>
<ul>
<li>Save as UTF-8 before converting.</li>
<li>Convert SRT ↔ VTT with the tool, do not rename.</li>
<li>Shift by seconds to fix a constant offset; check first, middle and last cues.</li>
<li>If the drift grows, suspect frame rate rather than a shift.</li>
<li>Keep the original file until the final version plays correctly.</li>
</ul>`,
    faqs: [
      ['What is the difference between SRT and VTT?', 'SRT uses commas in timestamps and is supported by desktop players; WebVTT uses dots, begins with a WEBVTT header line and supports cue styling. Browsers and online video players expect WebVTT.'],
      ['How do I fix subtitles that are out of sync?', 'Shift all cues by the same number of seconds: positive for later, negative for earlier. Find the offset from one clearly wrong cue, then verify the first, middle and last cues after shifting.'],
      ['Why does my subtitle drift more over the video?', 'That is the signature of a frame-rate mismatch rather than a constant delay. Subtitles timed for one frame rate played at another drift linearly, so a fixed shift cannot fix it.'],
      ['Why does my VTT file fail to load?', 'Usually a missing WEBVTT header line, commas left over from an SRT file, or a blank line between the header and the first cue. Convert with the tool and keep the file UTF-8.']
    ]
  },
  {
    slug: 'freelance-invoice-guide',
    title: 'How to Write a Freelance Invoice That Gets Paid on Time',
    description: 'What a clear invoice contains, how to handle VAT and totals, and the numbering and terms habits that stop payment chasing.',
    cat: 'web',
    tools: ['invoice-generator', 'vat-calculator', 'numbers-to-words', 'date-add-calculator'],
    date: '2027-01-01',
    mins: 6,
    body: `
<p>Freelance invoices get paid late for boring reasons: a missing reference number the client’s finance system needs, a total that does not reconcile, or a due date nobody wrote down. Fixing the invoice itself removes most of the friction, and it takes less time than chasing the payment later. This guide covers what to put on an invoice, how to get the arithmetic right, and the habits that make a client’s accounts department process it on the first pass.</p>
<h2>What every invoice needs</h2>
<ul>
<li><strong>Your business details</strong> — the name you trade under, an address, and the contact details where you want queries sent.</li>
<li><strong>A unique invoice number</strong> — and never reuse one. A simple sequence like <code>2027-014</code> is easier to reference than a random string.</li>
<li><strong>The issue date and the due date</strong>, both written out. “Net 14” is fine as a term, but a calendar date removes any interpretation.</li>
<li><strong>The client’s legal name and billing address</strong> — as their finance team has it on file, including any tax or registration number they require you to quote.</li>
<li><strong>Line items with a description, quantity, rate and amount.</strong> “Design work” invites questions; “Landing page redesign — 3 pages × rate” does not.</li>
<li><strong>Subtotal, tax if applicable, and total due.</strong> Be explicit about whether tax is included or added.</li>
<li><strong>Payment details</strong> — the method and reference the client should use, so the payment arrives with an identifier attached.</li>
</ul>
<p>Two extra fields that are small and worth the effort: a purchase-order or contract reference if the client uses them, and a one-line summary of the work covered — some finance systems match an invoice to a project by the description.</p>
<h2>Build it in the browser</h2>
<ol>
<li>Open <a href="/tools/invoice-generator/">Invoice Generator</a>.</li>
<li>Add your details and the client’s, then enter line items. The totals calculate as you add rows.</li>
<li>Set the tax rate if your business charges it. If you are unsure whether the rate applies, confirm with an accountant rather than guessing — rules change by country and by the type of service.</li>
<li>Print the invoice or save it as a PDF from the print dialog. The PDF is generated on your device; nothing is uploaded.</li>
<li>Name the saved file <code>invoice-2027-014-clientname.pdf</code> so it is findable in both inboxes three months later.</li>
</ol>
<h2>Get the arithmetic right, and check it twice</h2>
<p>Invoicing mistakes are usually one of three kinds:</p>
<ul>
<li><strong>Tax added on top versus included in the rate.</strong> A 10% add-on applied to an untaxed subtotal is not the same as “the amount includes tax”. <a href="/tools/vat-calculator/">VAT Calculator</a> does both directions — adding tax to a net amount and extracting it from a gross amount — and shows the result. Use it to double-check the invoice total before sending.</li>
<li><strong>Rounding.</strong> Round at the line total, not at every unit, and keep the subtotal equal to the sum of the rounded lines. If your invoice total is one cent off from a client’s expectation, their system may reject it.</li>
<li><strong>Words beside figures.</strong> For invoices in a formal setting, a number written both in digits and in words is standard practice on cheques and legal documents. <a href="/tools/numbers-to-words/">Numbers to Words Converter</a> produces the English words for any amount — useful for a printed invoice line that carries the total “one thousand two hundred and fifty”.</li>
</ul>
<h2>Set terms that make late payment obvious</h2>
<p>An invoice without a due date is an open invitation. Write the due date as a specific calendar date, and work it out from your terms with <a href="/tools/date-add-calculator/">Date Add Calculator</a>: issue date plus 14 days, or plus 30 for corporate clients. Then state the consequence in one neutral line — a late fee that applies under your contract, or simply “please contact me if payment is delayed”. Neutral wording works better than aggressive wording, and a contract that names a late fee is what actually gives it effect.</p>
<h2>Small habits that shorten the payment cycle</h2>
<ul>
<li><strong>Send one invoice per project, per period.</strong> Not five small invoices — promotions go slower.</li>
<li><strong>Send the invoice with the deliverable</strong> while your work is still the thing they are thinking about.</li>
<li><strong>Ask for a purchase order number before you start.</strong> If a client needs one, an invoice without it is almost always returned.</li>
<li><strong>Keep a log</strong> of invoice number, client, date sent, due date and date paid. The pattern of who pays late is worth knowing before you set terms.</li>
<li><strong>Follow up once, politely, with the invoice attached.</strong> A reminder with the file attached on the day after the due date resolves a surprising share of late payments.</li>
<li><strong>Do not change an invoice after sending.</strong> Issue a corrected one with a new number and a note that it replaces the earlier document — accounting systems depend on stable numbers.</li>
</ul>
<h2>Common mistakes</h2>
<ul>
<li><strong>Wrong client entity.</strong> Invoicing the brand name instead of the legal billing entity can delay approval.</li>
<li><strong>Missing tax registration details.</strong> If you are registered, your invoice usually must show the required identifiers — check the current rules for your jurisdiction.</li>
<li><strong>No description of work.</strong> It gets bounced back to you for context.</li>
<li><strong>Personal bank details in an editable file.</strong> A PDF that is a fixed document is harder to tamper with than a spreadsheet; export to PDF before sending.</li>
<li><strong>Forgetting to update your address or bank details after a change.</strong> Old details mean an unanswered invoice.</li>
</ul>
<h2>Privacy</h2>
<p>An invoice shows your address, bank details and client list. <a href="/tools/invoice-generator/">Invoice Generator</a> builds the document entirely in your browser — there is no account, nothing is uploaded to build the PDF, and the saved file is created on your own device. That matters most when you are invoicing from a rental property or using bank details you would not post publicly.</p>
<h2>Quick checklist</h2>
<ul>
<li>Unique number, issue date, explicit due date.</li>
<li>Line items with quantity and rate.</li>
<li>Check tax both ways before sending.</li>
<li>Use the client’s legal name and any PO reference.</li>
<li>Export to PDF, rename it predictably, and log what you sent.</li>
</ul>`,
    faqs: [
      ['What should a simple freelance invoice include?', 'Your business details, a unique invoice number, the issue and due dates, the client’s legal name and address, itemised work with quantities and rates, the total and tax, and your payment details.'],
      ['How do I add tax to an invoice total?', 'Use the VAT calculator to add tax to a net subtotal or extract tax from a gross amount, and state clearly whether your line rates include tax.'],
      ['How do I make payment terms clear?', 'Write a specific due date on the invoice — for example issue date plus 14 days — rather than only writing a term like “net 14”.'],
      ['Is the generated invoice uploaded anywhere?', 'No. The invoice is built in your browser and the PDF is created on your device when you print or save it.']
    ]
  },
  {
    slug: 'salary-hourly-pay-guide',
    title: 'Salary to Hourly and Back: Comparing Job Offers Honestly',
    description: 'Convert annual, monthly and weekly pay to an hourly rate, remember the hours you do not get paid for, and compare offers properly.',
    cat: 'calc',
    tools: ['salary-to-hourly-calculator', 'percentage-calculator', 'date-add-calculator', 'loan-emi-calculator'],
    date: '2027-01-01',
    mins: 6,
    body: `
<p>One offer says “$60,000 a year”, another says “$30 an hour”, and a third is a freelance contract at a day rate. Converting them into the same unit is the only way to compare them, and the naive conversion — divide by 2,080 hours — is right for the raw arithmetic and misleading for the decision. This guide does the conversion properly, then adds the parts people forget: unpaid hours, benefits and the tax hit of a self-employed contract.</p>
<h2>The base arithmetic</h2>
<p>A standard full-time year is often calculated as 40 hours × 52 weeks = <strong>2,080 hours</strong>. Monthly pay is that annual figure divided by 12, and a weekly pay divided by 52. The <a href="/tools/salary-to-hourly-calculator/">Salary to Hourly Calculator</a> converts between yearly, monthly, weekly and hourly rates, so you can put two offers into the same unit without doing the long division in your head:</p>
<ol>
<li>Enter the figure you have — annual, monthly, weekly or hourly.</li>
<li>Read the equivalent rates in the other units.</li>
<li>Do the same for the second offer and compare the two hourly figures.</li>
</ol>
<h2>Why the base number is not the whole story</h2>
<p>The 2,080-hour year assumes a very specific employment: 40 paid hours a week, two weeks of paid leave, and no unpaid overtime. Every one of those assumptions changes the real rate:</p>
<ul>
<li><strong>Unpaid overtime.</strong> If you actually work 45 hours a week on a salary, the real hourly rate is the annual salary divided by 45 × 52 = 2,340 hours. A $60,000 salary at 45 hours a week is about $25.64 an hour, not $28.85.</li>
<li><strong>Unpaid leave.</strong> A salaried job with four weeks of leave keeps your annual pay; a contract at an hourly rate does not. If you plan to take unpaid weeks, the hourly equivalent drops.</li>
<li><strong>Benefits.</strong> Employer retirement contributions, health insurance, paid leave and any bonus are real compensation. Working from a clear number is hard since they vary widely, but the question “what would these cost me if I paid for them myself?” is the right one. Roughly, a salaried role with a strong benefits package can be worth noticeably more than the same salary paid as a bare hourly rate.</li>
<li><strong>Paid vs productive hours for freelancers.</strong> A freelancer at an hourly rate does not bill 2,080 hours a year. Time goes to marketing, admin, invoicing and learning. If you bill 1,200 hours and want an annual income of $60,000, your rate needs to be $50 an hour, not $28.85. The 2,080 figure is an employer’s assumption; the billable-hours figure is yours.</li>
</ul>
<h2>Converting the other way: from hourly to annual</h2>
<p>Take the hourly rate × hours per week × weeks worked per year. Two scenarios worth modelling separately:</p>
<ul>
<li><strong>Employment:</strong> hourly rate × 40 × 52, then add any guaranteed overtime or bonuses.</li>
<li><strong>Self-employed:</strong> hourly rate × billable hours per week × working weeks, minus unpaid holiday weeks, minus business costs. A rate of $50 with 30 billable hours a week over 46 weeks is $69,000 gross, not $104,000 — and that is before expenses and tax.</li>
</ul>
<p>For the percentage side of a negotiation — “a 6% raise”, “this offer is 12% lower” — <a href="/tools/percentage-calculator/">Percentage Calculator</a> handles both directions: a percentage of a number and what percentage one number is of another. Our <a href="/guides/percentage-increase-discount-guide/">percentage guide</a> covers the traps with change in either direction.</p>
<h2>Compare the whole package</h2>
<p>Write the offers side by side in the same units, then adjust:</p>
<ul>
<li><strong>Hourly equivalent at the hours you will actually work</strong>, not the hours on the contract.</li>
<li><strong>Value of benefits</strong> the salaried role includes and the contract does not.</li>
<li><strong>Tax and contributions.</strong> A salaried employee usually has tax withheld and employer contributions paid; a self-employed contractor typically handles both. The gross figures are not comparable until you account for that — check your local rules or ask an accountant, since this varies by country.</li>
<li><strong>Risk.</strong> A contract can end on shorter notice and normally has no paid leave. A higher hourly figure is partly compensation for that risk.</li>
<li><strong>Time value.</strong> If one offer is a 12-month contract and the other is permanent, the hourly figure is the wrong comparison — compare the expected amount over the same period.</li>
</ul>
<h2>Common mistakes</h2>
<ul>
<li><strong>Dividing by 12 to get a weekly figure.</strong> A month is not four weeks. Weekly pay is annual ÷ 52; a month is roughly 4.33 weeks.</li>
<li><strong>Comparing a contract day rate to a salary directly.</strong> Convert the day rate to an annual figure using realistic working days — around 220–230 in many calendar systems after weekends and holidays — and remember unpaid leave and admin time.</li>
<li><strong>Forgetting that a raise is not a raise in real terms.</strong> A 3% raise when prices rose more than that is a pay cut. Compare the percentage to inflation rather than to zero.</li>
<li><strong>Ignoring unpaid overtime when negotiating.</strong> Two jobs at the same salary are not equal if one has a 50-hour week and the other 38.</li>
<li><strong>Using the gross figure as take-home.</strong> Tax, social contributions and pension deductions all come out before you see it. A loan or rent budget needs the net figure; <a href="/tools/loan-emi-calculator/">Loan EMI Calculator</a> and the rest of the calculators section work from the monthly amount you actually receive.</li>
</ul>
<h2>Privacy</h2>
<p>Salary figures are among the most confidential numbers people type. The <a href="/tools/salary-to-hourly-calculator/">Salary to Hourly Calculator</a> runs in your browser — the numbers are not sent anywhere, nothing is saved, and refreshing the page clears them. That makes it usable for comparing offers on a work laptop without leaving a trail in an analytics dashboard.</p>
<h2>Quick checklist</h2>
<ul>
<li>Convert both offers to the same unit first.</li>
<li>Recalculate at the hours you will really work.</li>
<li>Add the value of benefits to the salaried side.</li>
<li>For freelance work, budget on billable hours, not 2,080.</li>
<li>Compare take-home, not gross, before committing to a fixed cost.</li>
</ul>`,
    faqs: [
      ['How many hours are in a work year?', 'A common assumption is 40 hours a week for 52 weeks, or 2,080 hours. That assumes paid leave and no unpaid overtime, so recalculate if either is not true for you.'],
      ['How do I convert an hourly rate to an annual salary?', 'Multiply the hourly rate by hours per week and then by weeks worked per year. For a freelance contract, use billable hours and subtract unpaid holiday weeks.'],
      ['Is an hourly contractor rate of $50 the same as a $100,000 salary?', 'Rarely. Contractors usually have unpaid leave, no employer contributions and unpaid admin time, so a higher gross hourly rate is expected to cover those differences.'],
      ['Is the calculator private?', 'Yes. It runs entirely in your browser, nothing is uploaded and no inputs are stored.']
    ]
  },
  {
    slug: 'gpa-calculation-guide',
    title: 'How to Calculate Your GPA (and Plan a Semester Before You Spend It)',
    description: 'The credit-weighted formula behind a 4.0 GPA, how retakes and pass/fail courses change it, and how to use it to plan your term.',
    cat: 'calc',
    tools: ['gpa-calculator', 'average-calculator', 'percentage-calculator', 'date-add-calculator'],
    date: '2027-01-01',
    mins: 6,
    body: `
<p>A semester ends, grades come back, and everyone starts multiplying numbers in their head. The GPA formula itself is simple — a credit-weighted average of grade points — but the assumptions around it (which grades map to which points, what counts, what does not) are where the confusion lives. This guide explains the arithmetic, shows how to compute it in a browser, and then turns it into something more useful: a way to plan the term you have not taken yet.</p>
<h2>The formula, in plain terms</h2>
<p>Each course has two numbers: its <strong>credits</strong> (the weight) and your <strong>grade points</strong>. The GPA is the total of credit × grade points divided by the total credits:</p>
<pre>GPA = Σ (credits × grade points) ÷ Σ credits</pre>
<p>So a four-credit course influences the result twice as much as a two-credit one. That is the whole idea: a “B” in a heavy course moves the average further than the same grade in a light elective.</p>
<h2>Grade points on a 4.0 scale</h2>
<p>Most institutions using a four-point scale map letters roughly as follows — but the exact mapping is set by the institution, and plus/minus grades vary:</p>
<ul>
<li><strong>A</strong> → 4.0, usually with A− at 3.7</li>
<li><strong>B+</strong> → 3.3, <strong>B</strong> → 3.0, <strong>B−</strong> → 2.7</li>
<li><strong>C+</strong> → 2.3, <strong>C</strong> → 2.0, <strong>C−</strong> → 1.7</li>
<li><strong>D</strong> → 1.0, with D+ and D− near it at some schools</li>
<li><strong>F</strong> → 0.0</li>
</ul>
<p>Some institutions use a different scale — a 5.0 maximum, a percentage-based average, or a formula conversion. Check your transcript or student handbook for the scale that applies to you before trusting any calculator, including this one.</p>
<h2>Calculate it in your browser</h2>
<ol>
<li>Open <a href="/tools/gpa-calculator/">GPA Calculator</a>.</li>
<li>Add each course with its credits and letter grade. The grade points come from the standard 4.0 mapping.</li>
<li>The GPA appears as you enter rows. Credits with a pass/fail grade are the usual exception — treat them the way your institution does, which is often to exclude them from the GPA while still counting them towards the degree.</li>
<li>Save the list of courses and credits. The calculation is cheap; the data entry is the part you will not want to repeat.</li>
</ol>
<h2>Which grades count, and which do not</h2>
<p>The arithmetic is easy; policy is the part that changes answers. Check your institution’s rules for each of these:</p>
<ul>
<li><strong>Retakes.</strong> Many schools replace the old grade with the new one; others average the two or keep both on the transcript. The GPA difference between those policies is large — a replaced F is very different from an averaged F.</li>
<li><strong>Pass/fail and credit/no-credit.</strong> Usually excluded from the GPA but counted toward graduation.</li>
<li><strong>Withdrawals.</strong> A “W” normally does not affect the GPA; failing a course usually does.</li>
<li><strong>Transfer credits.</strong> Often accepted toward the degree without counting in the GPA.</li>
<li><strong>Cumulative versus term.</strong> Cumulative GPA includes everything; term GPA covers one semester. When an application asks for “your GPA”, it usually means cumulative unless stated otherwise.</li>
</ul>
<h2>Use it to plan before you register</h2>
<p>Once you have a cumulative GPA and total credits, you can answer the question people actually care about: <em>what would it take to reach the next level?</em> The formula works backwards:</p>
<ul>
<li>Pick a target cumulative GPA and a realistic number of credits for the coming term.</li>
<li>The required term GPA is <code>(target × total credits after the term) − (current GPA × current credits)</code>, divided by the new credits.</li>
<li>If that number is above 4.0, the target is not reachable in one term — adjust the target or the number of credits.</li>
</ul>
<p>That single calculation changes decisions. It tells you whether a 3.5 is reachable in one semester or takes two, and it shows that a heavy-credit term with good grades is the fastest lever. The <a href="/tools/percentage-calculator/">Percentage Calculator</a> handles the adjacent arithmetic — a grade is usually also a percentage of the total points, and working out what a final exam is worth as a share of the course grade is the same operation.</p>
<p>If your grades are recorded on a percentage scale instead of letters, <a href="/tools/average-calculator/">Average Calculator</a> gives the weighted mean, median and count for a list of numbers — useful for checking a course total before you convert it to a letter. The deadline side is covered by <a href="/tools/date-add-calculator/">Date Add Calculator</a> when you are working out when a term ends.</p>
<h2>Common mistakes</h2>
<ul>
<li><strong>Unweighted average of grades.</strong> Averaging the letters without credits gives a different, usually optimistic number. Weight by credits.</li>
<li><strong>Forgetting that an F is still credits.</strong> A failed course typically counts in the denominator; dropping it from the calculation is a common and hopeful error.</li>
<li><strong>Using the wrong scale.</strong> A 4.0 map applied to an institution that uses 5.0 or percentages is meaningless.</li>
<li><strong>Mixing cumulative and term.</strong> One bad semester looks better in the cumulative figure, one good semester looks worse; know which one an application will read.</li>
<li><strong>Ignoring retake policy.</strong> Before deciding to retake a course, read how your institution treats retakes — it can help more or less than you expect.</li>
<li><strong>Planning a term with too many credits.</strong> The formula will happily tell you a target needs a 4.3 term GPA; the schedule is the problem, not the arithmetic.</li>
</ul>
<h2>Privacy</h2>
<p>Grades are personal data. The <a href="/tools/gpa-calculator/">GPA Calculator</a> runs entirely in your browser — no account, no upload, and the courses you enter are not stored on a server. Refresh the page and they are gone.</p>
<h2>Quick checklist</h2>
<ul>
<li>Weight each grade by credits.</li>
<li>Confirm your institution’s grade-point scale and retake rules.</li>
<li>Exclude pass/fail credits the way the handbook says.</li>
<li>Use the backwards formula to plan a target, not to hope.</li>
<li>Check the plan against a realistic course load.</li>
</ul>`,
    faqs: [
      ['How do I calculate GPA on a 4.0 scale?', 'Multiply each course’s credits by its grade points, add those products up and divide by the total credits. Every grade is weighted by the number of credits the course is worth.'],
      ['Do pass/fail courses affect my GPA?', 'Usually not. Many institutions count them toward completion but leave them out of the GPA calculation — check your own handbook, because the rule is set by the institution.'],
      ['How can I work out what grades I need for a target GPA?', 'Use the formula backwards: the required term GPA is (target × total credits including the new term − current GPA × current credits) ÷ new credits. If the answer is above the maximum, the target needs more than one term.'],
      ['Is the GPA calculator private?', 'Yes. It runs in your browser, nothing is uploaded and no course data is stored.']
    ]
  }
];
