/* Wave 1 — new guides, batch C (developer, web, generators). */
export const GUIDES_C = [
  {
    slug: 'cron-expressions-explained',
    title: 'Cron Expressions Explained: Reading, Writing and Debugging Schedules',
    description: 'The five fields, the traps that make a job run at the wrong time, and how to see the next ten run times before you deploy.',
    cat: 'dev',
    tools: ['cron-expression-explainer', 'unix-timestamp-converter', 'date-add-calculator'],
    date: '2027-01-01',
    mins: 6,
    body: `
<p>A cron expression is five tiny fields that decide when a server runs a job — backups, report emails, cache cleanup, billing runs. They are concise, and that is exactly why a single misplaced character turns “every night at 2 am” into “every two minutes, forever”. This guide is a reading guide and a debugging guide: what each field means, which patterns come up in real systems, and how to check the next runs before you ship.</p>
<h2>The five fields, left to right</h2>
<p>A standard cron line is <code>minute hour day-of-month month day-of-week</code>:</p>
<ul>
<li><strong>minute</strong> — 0–59</li>
<li><strong>hour</strong> — 0–23, in 24-hour time</li>
<li><strong>day of month</strong> — 1–31</li>
<li><strong>month</strong> — 1–12 (names like <code>JAN</code> are accepted by many implementations)</li>
<li><strong>day of week</strong> — 0–6, where 0 is Sunday (<code>SUN</code> is also accepted in most systems)</li>
</ul>
<p>Each field accepts <code>*</code> for “every value”, a single number, a list (<code>1,15</code>), a range (<code>1-5</code>), and a step (<code>*/15</code> means every 15 units, <code>0-30/10</code> means the first half of the hour in steps of ten).</p>
<h2>Expressions you will actually use</h2>
<ul>
<li><code>0 2 * * *</code> — every day at 02:00.</li>
<li><code>*/15 * * * *</code> — every 15 minutes, on the hour, quarter past, half past, quarter to.</li>
<li><code>30 6 * * 1-5</code> — weekdays at 06:30.</li>
<li><code>0 0 1 * *</code> — midnight on the first day of every month.</li>
<li><code>0 9 * * 1</code> — Mondays at 09:00.</li>
<li><code>0 0 * * 0</code> — Sundays at midnight.</li>
</ul>
<p>Note the difference between <code>0</code> and <code>*</code> in the minute field: <code>0 9 * * 1</code> runs once a week at 09:00, while <code>* 9 * * 1</code> runs every minute during the 09:00 hour — 60 times, not once.</p>
<h2>The traps that bite in production</h2>
<ul>
<li><strong>Time zones.</strong> Most cron daemons run in the server’s local time, which is usually UTC on a server. A job scheduled for 02:00 UTC runs at 02:00 UTC — not at 2 am for your users. Decide which you mean and write it down; if your scheduler accepts a time zone, set it explicitly.</li>
<li><strong>Day-of-month and day-of-week together.</strong> In classic cron, if both fields are restricted, the job runs when <em>either</em> matches, not when both do. <code>0 3 1 * 1</code> fires on the 1st of the month <em>and</em> on every Monday. Most people who write that mean one or the other; write two separate entries instead.</li>
<li><strong>Month-end jobs.</strong> <code>0 0 31 * *</code> skips February entirely and fires on months with 31 days only. There is no “last day of month” in plain five-field cron; check the schedule against a 30-day month before relying on it.</li>
<li><strong>Midnight on Sunday.</strong> Some implementations treat 7 as Sunday as well as 0, and week-number fields differ between cron flavours. Check your scheduler’s documentation for the field you are using.</li>
<li><strong>Oracle’s second field.</strong> Some schedulers use a six-field format with seconds first. A five-field expression pasted into a six-field scheduler shifts everything one place to the left, and the result is a job that fires 60 times as often as intended. If a job starts behaving wildly, check the field count first.</li>
<li><strong>Daylight saving.</strong> In a zone that observes DST, a 02:30 job may run twice or not at all on the switch day. For anything billing-related, schedule in UTC and accept the local-time shift.</li>
</ul>
<h2>Decode and verify before deploying</h2>
<ol>
<li>Paste the expression into <a href="/tools/cron-expression-explainer/">Cron Expression Explainer</a>. It reads the five fields and describes the schedule in plain English, so an obvious mistake shows up as an obviously wrong sentence.</li>
<li>Read the next ten run times. This is the part that catches time-zone and day-of-week errors — the list is shown in your own time zone, so you see when the job actually fires for you.</li>
<li>If the times look right, check the boundary case you care about: the first of the month, a leap day, a Sunday. Adjust the expression and let the preview recompute.</li>
<li>Save the expression next to the job’s documentation with a comment saying what you intended, in words. “Every weekday at 06:30 UTC” is the sentence you will want in six months.</li>
</ol>
<h2>When the schedule is right but the job is late</h2>
<p>Once the expression is correct, the next suspect is the machine. A server that restarts at 2 am does not run the 2 am job; most cron implementations skip missed runs rather than queueing them. If you need a task to happen after a restart, or to run on a long interval such as every two weeks, cron is often the wrong tool — a scheduler with durable jobs is better.</p>
<p>For date arithmetic around a schedule — “how many days until the report period ends” — <a href="/tools/date-add-calculator/">Date Add Calculator</a> handles the arithmetic, and the <a href="/guides/days-between-two-dates/">days-between-dates guide</a> covers business days. When your job logs timestamps rather than readable dates, <a href="/tools/unix-timestamp-converter/">Unix Timestamp Converter</a> turns epoch seconds into a local date so you can compare runs at a glance.</p>
<h2>Quick checklist</h2>
<ul>
<li>Five fields, minute first, Sunday is 0.</li>
<li>Restrict either day-of-month or day-of-week, not both.</li>
<li>Decide the time zone and record it in the job’s documentation.</li>
<li>Preview the next ten runs in your own time zone.</li>
<li>Check month-end and leap-year behaviour for anything important.</li>
</ul>`,
    faqs: [
      ['What does */15 mean in cron?', 'Every 15 units of that field. In the minute field it means minutes 0, 15, 30 and 45 of every hour.'],
      ['Why does my cron job run on Mondays and on the 1st of the month?', 'Because in classic cron, when both day-of-month and day-of-week are restricted, a time matches if either condition is true. Split the schedule into two separate entries to get one rule each.'],
      ['Which time zone does a cron expression use?', 'The scheduler’s own time zone, which is usually UTC on servers and the system time zone locally. The explainer previews the next run times in your browser’s time zone so you can see the difference.'],
      ['How do I schedule the last day of the month?', 'Plain five-field cron has no direct “last day” value. Use a dedicated scheduler feature, or run daily and let the script check whether tomorrow is the first of the month.']
    ]
  },
  {
    slug: 'uuid-guide',
    title: 'UUIDs Explained: When to Use Them, Which Version, and When a Serial Is Enough',
    description: 'Version 4 randoms, collision odds, storage formats and the database-index trap that surprises almost everyone.',
    cat: 'dev',
    tools: ['uuid-generator', 'password-generator', 'random-number-generator', 'md5-generator'],
    date: '2027-01-01',
    mins: 6,
    body: `
<p>You need an identifier that does not come from a counter. Your database can generate one, your client application wants one before it calls the API, and two systems need to agree on the same record without a round trip. That is the job a UUID does. This guide explains what the guaranteed properties are, which version to pick, and the storage choice that matters more than the ID itself.</p>
<h2>What a UUID actually is</h2>
<p>A UUID is a 128-bit value written as 32 hex digits in five groups: <code>f47ac10b-58cc-4372-a567-0e02b2c3d479</code>. That is 16 bytes. The guarantee that makes it useful is not randomness — it is namespace uniqueness. A version-4 UUID is generated from random bits (122 of the 128 are random; six are fixed by the version and variant), so two systems can generate them independently, at any time, without talking to each other, and the chance of a collision is astronomically small.</p>
<p>How small? With 122 random bits, you would need to generate billions per second for many decades before a 50% collision probability appears. For an application with millions of rows, a duplicate UUID is not a practical worry — unlike a 6-character short ID, which collides far sooner. For short IDs, see the birthday-problem discussion in our <a href="/guides/fair-random-picker-guide/">random picker guide</a>, which covers the same maths in a friendlier setting.</p>
<h2>Which version, when</h2>
<ul>
<li><strong>Version 4 (random)</strong> — what <a href="/tools/uuid-generator/">UUID Generator</a> produces. The right default for records, uploads, idempotency keys, filenames and anything created independently by multiple systems.</li>
<li><strong>Version 7 (time-ordered)</strong> — carries a millisecond timestamp at the front and random bits after. It sorts chronologically, which is friendlier to database indexes. It is not offered by the generator tool; if your database team wants ordered IDs, generate v7 in application code.</li>
<li><strong>Version 5 (name-based, SHA-1)</strong> — deterministic: the same name and namespace always produce the same UUID. Useful for stable IDs derived from an email or URL. Also not in this tool; use a library if you need it.</li>
<li><strong>A plain serial number</strong> — still fine for a single database that never merges with another one, and much shorter. Choose UUIDs when independence matters, not out of fashion.</li>
</ul>
<h2>Using the generator</h2>
<ol>
<li>Open <a href="/tools/uuid-generator/">UUID Generator</a>.</li>
<li>Choose how many identifiers you need. They appear as standard version-4 UUIDs with hyphenated lowercase hex.</li>
<li>Copy one, or copy the whole list for seed data and fixtures. There is no state, no counter and no server involved — the values come from your browser’s cryptographic random source, so they are safe to commit as test fixtures.</li>
</ol>
<h2>The storage decision that matters</h2>
<p>How you store the 16 bytes affects every query. A few practical notes:</p>
<ul>
<li><strong>UUID type</strong> — PostgreSQL has a native 16-byte type; use it. It validates the format on insert and stores compactly.</li>
<li><strong>VARCHAR(36)</strong> — portable but 2.25× the bytes plus index overhead. Fine for a small table; wasteful at scale.</li>
<li><strong>BINARY(16)</strong> — smallest, needs conversion code at the edges. Good when you control everything.</li>
<li><strong>Case and formatting.</strong> Pick one canonical form — lowercase with hyphens is the standard — and normalise on input. Two IDs that differ only in case or hyphenation are two different values in a text column, and you will have duplicate-looking records.</li>
</ul>
<p>There is one more gotcha worth knowing: a purely random UUID has no order, so inserts scatter across a database index. That is why time-ordered v7 exists. If your table is huge and write-heavy, ask before choosing v4 — but for normal application sizes v4 is fine.</p>
<h2>Uses where a UUID is the wrong answer</h2>
<ul>
<li><strong>User-facing codes.</strong> Nobody can read a UUID over the phone. If a human will say it out loud, use a short, check-digit code — see our <a href="/guides/base64-encoding-explained/">encoding guide</a> for the difference between an identifier and an encoding.</li>
<li><strong>Security tokens.</strong> An identifier is not a secret. A UUID in a URL is not an access control mechanism. If you need a token that cannot be guessed, generate it with <a href="/tools/password-generator/">Password Generator</a> using the full character set and enough length.</li>
<li><strong>Deduplication keys derived from content.</strong> For “have I seen this exact file before?”, a content hash is the right identifier. A <a href="/tools/md5-generator/">hash</a> is deterministic; a UUID would give the same file two different names.</li>
<li><strong>Sequential ordering.</strong> Sorting v4 UUIDs tells you nothing about creation order. Add a separate timestamp column or use v7.</li>
</ul>
<h2>Common mistakes</h2>
<ul>
<li><strong>Generating IDs in the browser and trusting them as authoritative.</strong> They are fine as identifiers — just validate the format on the server and never treat a client-generated UUID as proof of anything.</li>
<li><strong>Stripping hyphens in one place and not the other.</strong> Pick one representation and stick to it.</li>
<li><strong>Using the same UUID as a public ID and a secret.</strong> They are two different roles; generate a separate token.</li>
<li><strong>Assuming version numbers are quality levels.</strong> v4 and v7 are both sound; v2 and v5 are specialised. The version describes the generation method, not how good the ID is.</li>
<li><strong>Sanitising something that looks like a UUID but is not.</strong> Validate the full 8-4-4-4-12 pattern before using an incoming value as an identifier.</li>
</ul>
<h2>Privacy</h2>
<p>Test fixtures sometimes carry real customer identifiers. The generator produces values on your device from the Web Crypto API — nothing is logged, and the same list cannot be regenerated because there is no seed stored anywhere. That is the correct behaviour for identifiers: every value is new.</p>
<h2>Quick checklist</h2>
<ul>
<li>Use v4 by default; consider v7 for huge, index-sensitive tables.</li>
<li>Store 16 bytes, not a 36-character string, when you can.</li>
<li>Normalise case and hyphens on input.</li>
<li>Never treat an identifier as a secret token.</li>
<li>Use a content hash when the ID should be stable for the same content.</li>
</ul>`,
    faqs: [
      ['Can two UUIDs collide?', 'With 122 random bits in a version-4 UUID, the probability of a collision across millions of generated values is negligible. It is not zero — nothing random is — but it is far below any practical failure rate.'],
      ['Which UUID version should I use?', 'Version 4 is the standard choice for independently generated identifiers. Version 7 is time-ordered and better for very large, write-heavy indexes; version 5 is deterministic from a name.'],
      ['Are UUIDs secure tokens?', 'No. A UUID is an identifier, not a secret. For links or tokens that must not be guessed, generate a long random string with a password or token generator instead.'],
      ['Do the generated UUIDs leave my browser?', 'No. They are created locally with the browser’s cryptographic random source and never sent to a server.']
    ]
  },
  {
    slug: 'url-encoding-vs-html-escaping',
    title: 'URL Encoding, HTML Escaping and Base64: Choosing the Right One',
    description: 'Three encodings people mix up constantly — what each protects against, what it looks like, and the bugs they cause when swapped.',
    cat: 'dev',
    tools: ['url-encoder', 'url-decoder', 'html-escape', 'html-unescape', 'url-parser', 'base64-decoder'],
    date: '2027-01-01',
    mins: 6,
    body: `
<p>Three different encodings show up in every web project, and they look interchangeable to anyone who has not been bitten by them: percent-encoding for URLs, HTML escaping for markup, and Base64 for binary data in text. Using the wrong one produces a bug that looks like “the server sent garbage” or “the page renders the tag literally”. This guide is a decision table with the reason behind each row.</p>
<h2>URL encoding (percent-encoding)</h2>
<p>A URL has reserved characters: <code>?</code> starts the query string, <code>&amp;</code> separates parameters, <code>/</code> separates path segments, <code>#</code> starts a fragment. If a value you are putting into a URL contains one of those characters, it must be encoded so the parser does not treat it as structure. Percent-encoding writes the character as <code>%</code> followed by two hex digits: a space becomes <code>%20</code>, <code>&amp;</code> becomes <code>%26</code>, and a non-ASCII character becomes its UTF-8 bytes, each percent-encoded.</p>
<p>Typical values that need it:</p>
<ul>
<li>A search term with a space, such as <code>café table</code>.</li>
<li>A redirect URL passed as a parameter — the entire inner URL has to be encoded.</li>
<li>A file name containing <code>#</code>, <code>?</code> or <code>&amp;</code>.</li>
<li>An email address in a <code>mailto:</code> query parameter.</li>
</ul>
<p>Encode with <a href="/tools/url-encoder/">URL Encoder</a> and reverse it with <a href="/tools/url-decoder/">URL Decoder</a>. Two subtleties matter: <code>+</code> means a space in <code>application/x-www-form-urlencoded</code> form data but is a literal plus in a URL path, and the path segment versus query string sometimes need different character sets. When you need to see a URL broken into its parts — scheme, host, path, individual query parameters — paste it into <a href="/tools/url-parser/">URL Parser</a> instead of reading it by eye.</p>
<h2>HTML escaping</h2>
<p>HTML has its own characters with meaning: <code>&lt;</code> opens a tag, <code>&amp;</code> starts an entity, <code>"</code> closes an attribute. If user-supplied text contains those characters and you insert it into markup, the browser will do what the text says instead of showing it. That is the mechanism behind cross-site scripting — the classic example is a comment containing a <code>&lt;script&gt;</code> tag.</p>
<p>HTML escaping replaces them with entities: <code>&amp;</code> → <code>&amp;amp;</code>, <code>&lt;</code> → <code>&amp;lt;</code>, <code>&gt;</code> → <code>&amp;gt;</code>, <code>"</code> → <code>&amp;quot;</code>, and often <code>'</code> → <code>&amp;#39;</code>. Use <a href="/tools/html-escape/">HTML Escape</a> when you need to display code or markup as text on a page, and <a href="/tools/html-unescape/">HTML Unescape</a> when a source gives you entity-encoded text and you want the characters back.</p>
<p>Important: escaping is the right fix for the display case, but it is not a substitute for proper templating or a sanitising library if you are rendering user HTML. If you want links allowed and scripts blocked, you need a real sanitiser, not a string replacement.</p>
<h2>Base64</h2>
<p>Base64 does not protect anything and it is not about structure. It turns arbitrary bytes into a 64-character alphabet so they can survive a text channel — an email attachment, a JSON field, a <code>data:</code> URL. It makes data about a third larger and adds <code>=</code> padding to reach a multiple of four characters. It is reversible by anyone, which is why “we encoded the API key in Base64” is not security.</p>
<p>Decode it with <a href="/tools/base64-decoder/">Base64 Decoder</a> or encode it with the matching encoder; our <a href="/guides/base64-encoding-explained/">Base64 guide</a> goes deeper into when it is appropriate.</p>
<h2>The decision table</h2>
<ul>
<li><strong>Putting a value into a URL, query string or redirect parameter</strong> → URL encoding.</li>
<li><strong>Displaying text that contains markup or code, inside an HTML page</strong> → HTML escaping.</li>
<li><strong>Carrying binary data or an arbitrary payload through a text-only channel</strong> → Base64.</li>
<li><strong>Storing a hash</strong> → hex, from the matching hash generator — see <a href="/guides/md5-vs-sha-hashes/">MD5 vs SHA-256</a>.</li>
<li><strong>Keeping data secret</strong> → none of these. Use encryption with a real key.</li>
</ul>
<h2>Common mistakes</h2>
<ul>
<li><strong>Double encoding.</strong> If a redirect URL is encoded once and then the whole request is encoded again, the receiving side decodes once and gets an encoded string. Decode and look at the actual value before assuming the receiver is broken.</li>
<li><strong>HTML-escaping inside a URL.</strong> A <code>&amp;amp;</code> in a query string is a broken parameter, not a safer one. Each layer has its own encoding; encode at the boundary where the value enters that layer.</li>
<li><strong>Encoding a space as <code>+</code> in a path.</strong> In a path <code>+</code> is a literal plus; use <code>%20</code>.</li>
<li><strong>Decoding Base64 twice.</strong> The first decode gives you the original bytes; if it still looks like Base64, you were sent data encoded twice, not a tool bug.</li>
<li><strong>Trusting “it displayed fine”.</strong> The dangerous case is the character you did not type: a quotation mark in a form field breaking out of an attribute. Escape before insertion, always.</li>
<li><strong>Calling URL encoding “encryption”.</strong> A percent-encoded ID is readable after one decode by anyone.</li>
</ul>
<h2>Privacy</h2>
<p>All six tools — <a href="/tools/url-encoder/">URL Encoder</a>, <a href="/tools/url-decoder/">URL Decoder</a>, <a href="/tools/url-parser/">URL Parser</a>, <a href="/tools/html-escape/">HTML Escape</a>, <a href="/tools/html-unescape/">HTML Unescape</a> and <a href="/tools/base64-decoder/">Base64 Decoder</a> — run in your browser. URLs with tokens in them and payloads with customer data never leave your device, which is exactly what you want when you are debugging a signed link.</p>
<h2>Quick checklist</h2>
<ul>
<li>URL structure → percent-encoding.</li>
<li>Markup display → HTML escaping.</li>
<li>Bytes in text → Base64.</li>
<li>Encode at the boundary, once.</li>
<li>Decode and read the value when something looks wrong.</li>
</ul>`,
    faqs: [
      ['What is the difference between URL encoding and HTML escaping?', 'URL encoding protects the structure of a URL by percent-encoding reserved characters. HTML escaping protects markup by replacing angle brackets, ampersands and quotes with entities. Each is used at the layer where the value is inserted.'],
      ['Is Base64 encryption?', 'No. It is a reversible text encoding with no key — anyone can decode it. Use encryption for confidentiality.'],
      ['Why is my parameter value full of %26 and %3D?', 'That value was URL-encoded once. Decode it with the URL decoder to see the original, and make sure you are not encoding it a second time on the way out.'],
      ['Can I use HTML escaping to make user content safe?', 'Escaping stops markup from being interpreted when you display it as text. If you intend to allow some markup such as links, use a dedicated sanitiser rather than writing your own replacement.']
    ]
  },
  {
    slug: 'spf-and-dmarc-email-guide',
    title: 'SPF and DMARC: Why Your Email Lands in Spam (and How to Fix It)',
    description: 'What SPF and DMARC records do, how to read the DNS limits, and a staged rollout that does not block your own mail.',
    cat: 'web',
    tools: ['spf-validator', 'dmarc-record-generator', 'meta-tag-generator'],
    date: '2027-01-01',
    mins: 7,
    body: `
<p>You send an invoice from your own domain, it arrives in the customer’s spam folder, and you start reading about email authentication. The fix usually comes down to two DNS records — SPF and DMARC — and a rollout that is cautious enough not to lock you out of your own mail. This guide explains what the records mean, how to inspect your SPF record for the classic mistakes, and how to generate a DMARC record that reports first and enforces later.</p>
<h2>The problem these records solve</h2>
<p>The “From” address on an email is just a header. Anyone can put your domain in it. Receiving servers try to check whether the message really came from an authorised server for that domain, using two systems:</p>
<ul>
<li><strong>SPF</strong> — a DNS TXT record listing which servers may send mail for your domain. The receiver checks the connecting server’s IP against that list.</li>
<li><strong>DMARC</strong> — a separate DNS record that tells receivers what to do when SPF (and DKIM, the signature-based check) fail, and where to send reports. It also defines <em>alignment</em>: whether the authenticated domain matches the visible “From” domain.</li>
</ul>
<p>Set up properly, a message that fails authentication can be quarantined or rejected before it reaches a customer. That protects both your deliverability and your customers from spoofed invoices.</p>
<h2>Read your SPF record like a reviewer</h2>
<p>An SPF record is a single TXT record on the domain root, starting with <code>v=spf1</code>, followed by mechanisms: <code>include:</code>, <code>a</code>, <code>mx</code>, <code>ip4:</code>, <code>ip6:</code>, and ends with an <code>all</code> term such as <code>-all</code> or <code>~all</code>. Paste yours into <a href="/tools/spf-validator/">SPF Record Validator</a> and read what it finds:</p>
<ul>
<li><strong>Mechanism count and the 10-lookup limit.</strong> SPF performs a maximum of ten DNS lookups when evaluating a record — an <code>include:</code> costs a lookup, and some includes cost several. Going over the limit is a permanent error that causes receivers to fail the check regardless of what the record says. This is the most common hidden bug, because you do not see the limit when you add “just one more” include.</li>
<li><strong>Duplicate includes</strong> — the same provider added twice by accident, wasting lookups.</li>
<li><strong>Weak qualifiers</strong> — a trailing <code>+all</code> authorises the entire internet to send as you; <code>?all</code> is neutral and gives receivers nothing to act on.</li>
<li><strong>Syntax problems</strong> — a typo in an <code>ip4:</code> mask or a missing space between mechanisms fails the whole record.</li>
<li><strong>Missing raises numbers.</strong> If a <code>~all</code> is at the end, failures are marked rather than rejected, which is a sensible stage while you are still finding legit senders.</li>
</ul>
<p>Start with <code>~all</code> (soft fail) while you list every service that sends mail as you — your host, your newsletter platform, your invoicing tool. Move to <code>-all</code> (hard fail) only once the reports show nothing legitimate is failing.</p>
<h2>Build a DMARC record that reports first</h2>
<ol>
<li>Open <a href="/tools/dmarc-record-generator/">DMARC Record Generator</a>.</li>
<li>Set the policy. <code>p=none</code> means “monitor, do not act” — the correct first step. It lets you see who is sending mail as your domain without breaking anything.</li>
<li>Set a subdomain policy if you need one; <code>sp=none</code> mirrors the parent for the first phase.</li>
<li>Add a reporting address in <code>rua=mailto:</code>. Use an address you actually read — reports arrive as XML attachments and show which senders pass, fail and get aligned.</li>
<li>Choose alignment. Relaxed alignment (<code>aspf=r</code>, <code>adkim=r</code>) is the common default; strict alignment requires an exact domain match and is harder to satisfy when you use subdomains.</li>
<li>Copy the generated record and publish it as a TXT record on <code>_dmarc.yourdomain.com</code>. The tool shows that host name explicitly so you do not paste it on the root by mistake.</li>
<li>Wait for DNS to propagate, then check the record with a DNS lookup tool before sending anything. A record in the wrong place is the most common silent failure.</li>
</ol>
<h2>Move from monitoring to enforcement</h2>
<p>After a couple of weeks with <code>p=none</code>, read the reports. Every legitimate sender should show a pass, and the failing sources should be either spoofers or something you forgot — an old newsletter tool, a CRM, a legacy application that sends from your domain. Fix the legitimate ones first. Then move the policy in steps: <code>p=quarantine</code> with a percentage, then full quarantine, then <code>p=reject</code>. Each step should sit for a few days of reports before the next.</p>
<h2>Common mistakes</h2>
<ul>
<li><strong>Two SPF records.</strong> A domain may publish only one; two records cause a permanent error, not a merge. Combine them into one.</li>
<li><strong>Editing SPF while DMARC is already at reject.</strong> A typo now rejects all your mail. Change one thing at a time and verify after each edit.</li>
<li><strong>Publishing DMARC on the root host instead of the subdomain the mail actually uses.</strong> The <code>_dmarc</code> prefix is not cosmetic.</li>
<li><strong>Expecting DKIM to be optional.</strong> DMARC can pass on either SPF or DKIM alignment, but in practice you want both — a forwarded message breaks SPF and survives on DKIM.</li>
<li><strong>Reading “all” as safe.</strong> <code>+all</code> is effectively a signed permission slip for spammers.</li>
<li><strong>Not reading the reports.</strong> A <code>p=none</code> record with nobody reading the reports is a placeholder forever.</li>
</ul>
<h2>Privacy</h2>
<p>DNS records are public by design, but your internal notes and the access key some providers put in a verification TXT record are not. The ToolkitSmith <a href="/tools/spf-validator/">SPF Record Validator</a> and <a href="/tools/dmarc-record-generator/">DMARC Record Generator</a> run in your browser, so you can paste records that contain your internal domains and reporting addresses without sending them to a third-party service.</p>
<h2>Quick checklist</h2>
<ul>
<li>One SPF record, under ten DNS lookups, ending in <code>~all</code> until you are sure.</li>
<li>DMARC at <code>_dmarc.yourdomain.com</code>, starting with <code>p=none</code> and a real reporting address.</li>
<li>Read reports, fix the legitimate failures, then escalate the policy.</li>
<li>Verify after every DNS change.</li>
</ul>`,
    faqs: [
      ['Why does my SPF record fail even though the syntax looks right?', 'The usual cause is the ten-DNS-lookup limit: each include costs lookups, and adding one more provider can push the record over. The validator counts them for you and flags the offending mechanisms.'],
      ['Should I start DMARC with p=reject?', 'No. Start with p=none, collect reports, fix legitimate senders, then move to quarantine and finally reject. Enforcing immediately risks blocking your own mail.'],
      ['What host name does a DMARC record go on?', 'A TXT record at _dmarc.yourdomain.com — not on the domain root. The generator shows the exact host name for your domain.'],
      ['Do SPF and DMARC replace DKIM?', 'No. DKIM signs the message so receivers can verify it, and DMARC needs either SPF or DKIM to align. Set up both for reliable delivery, especially with forwarding.']
    ]
  },
  {
    slug: 'two-factor-authentication-totp',
    title: 'Two-Factor Authentication: How TOTP Codes Work and What to Do When You Lose Your Phone',
    description: 'The six-digit code, the shared secret behind it, recovery codes and the setup checklist that keeps you from being locked out.',
    cat: 'gen',
    tools: ['totp-generator', 'password-generator', 'password-strength-checker', 'qr-code-generator'],
    date: '2027-01-01',
    mins: 6,
    body: `
<p>You sign in, type a password, and then an app shows six digits that change every thirty seconds. That second step is two-factor authentication, and the code is usually generated by TOTP — a standard that lets an app and a server agree on a value without any connection between them. Understanding the mechanism makes the setup and recovery decisions much less mysterious, and it explains the one backup step people skip until the day their phone dies.</p>
<h2>How the code is generated</h2>
<p>When you enable two-factor authentication on a site, the server creates a random shared secret and shows it to you, usually as a QR code and as a Base32 string of letters and digits. You save it in your authenticator app. After that, both sides compute the same thing:</p>
<ul>
<li>Take the current time in 30-second steps — a counter that increments every half minute.</li>
<li>Combine that counter with the shared secret using an HMAC, a keyed hash.</li>
<li>Truncate the result to six digits.</li>
</ul>
<p>The server does the same calculation and accepts the code if it matches, usually allowing one step either side for clock drift. No message is sent between the app and the server — which is why TOTP works offline, and why the code on your screen is only valid for its time window. The standard is RFC 6238; the six-digit, thirty-second configuration is by far the most common.</p>
<h2>When you need to see a code yourself</h2>
<p>Most of the time your authenticator app draws the code and you read it. But there are legitimate occasions when you have the Base32 secret in front of you and no app: you are setting up a new device, you exported a backup, you are testing your own server’s implementation, or a site gave you the setup string as text instead of a QR code. <a href="/tools/totp-generator/">TOTP Generator</a> takes that secret and shows the current code with a live countdown, plus the option of six or eight digits. Because it is a local implementation of the same algorithm, the code it produces matches what the server expects — which makes it a good way to confirm your secret was copied correctly during setup.</p>
<ol>
<li>Open <a href="/tools/totp-generator/">TOTP Generator</a>.</li>
<li>Paste the Base32 secret — the string of letters and digits, not the QR code and not the label.</li>
<li>Choose six or eight digits to match the service. Six is the default nearly everywhere.</li>
<li>Copy the code before the countdown reaches zero. A code from the next window is accepted by most servers because of the drift allowance, but not all.</li>
</ol>
<h2>A safety rule about secrets</h2>
<p>The secret is a long-lived key to your account. Treat it like a password: never paste it into a webpage you do not control, and never store it in a screenshot or a shared document. The reason the browser-based generator is acceptable is that the calculation happens in your tab and the secret is never transmitted — but the general rule stands for any site that asks for a 2FA secret. A site that asks for the secret itself and then sends it to a server can read it and generate codes forever.</p>
<h2>Recovery: the step that saves you</h2>
<p>TOTP is designed so that the server cannot tell you the secret back — it only stores a hash or a shared key it already has. That means if you lose the device and the secret, you lose access. Plan for it:</p>
<ul>
<li><strong>Save the recovery codes</strong> the site shows you when you enable 2FA. They are single-use passwords. Store them in a password manager or a printed copy kept somewhere safe — not in your email, which is often one of the accounts protected.</li>
<li><strong>Add a second authenticator</strong> when the site offers it. Most allow several enrolled devices; set up a backup phone or a desktop app before you need it.</li>
<li><strong>Keep an encrypted backup of your secrets</strong> if your app supports export. The exported file is as sensitive as the accounts it opens.</li>
<li><strong>Enable 2FA on your email first.</strong> Email is usually the password-reset route for every other account; protecting it protects everything else.</li>
</ul>
<h2>Passwords still matter</h2>
<p>2FA is a second factor, not a replacement. Reuse a weak password and an attacker who has it can still trigger password-reset flows and phishing pages. Generate a long, unique password for every account with <a href="/tools/password-generator/">Password Generator</a>, check the weak ones with <a href="/tools/password-strength-checker/">Password Strength Checker</a>, and store them in a password manager rather than a text file. Our guide to <a href="/guides/how-password-strength-is-measured/">how password strength is measured</a> explains why a long passphrase beats a short symbol soup.</p>
<h2>Common mistakes</h2>
<ul>
<li><strong>Scanning a 2FA QR code with the phone’s camera app and saving it as a photo.</strong> The photo is the secret in plain sight. The QR must go into an authenticator app, not the gallery.</li>
<li><strong>Pasting the secret into a random online “TOTP tool” during setup.</strong> If it runs on a server, the secret has left your device. Use a local tool or your authenticator.</li>
<li><strong>Relying on SMS as the only second factor when a better option exists.</strong> SMS is better than nothing and vulnerable to SIM-swap fraud; TOTP or a hardware key is stronger.</li>
<li><strong>Forgetting to enable 2FA on the account that can reset everything.</strong> That is your email address.</li>
<li><strong>Assuming the code is secret.</strong> Anyone who sees your screen at that moment sees a valid code for thirty seconds — do not read it aloud on a call.</li>
</ul>
<h2>Privacy</h2>
<p><a href="/tools/totp-generator/">TOTP Generator</a> runs the algorithm in your browser: the secret is read from the input field, used locally to compute the code and never sent over the network. Nothing is stored, so refreshing the page clears it. The same is true for the password tools linked above.</p>
<h2>Quick checklist</h2>
<ul>
<li>Enable 2FA everywhere, starting with email.</li>
<li>Store recovery codes somewhere separate and safe.</li>
<li>Enroll two authenticators when the service allows it.</li>
<li>Use long unique passwords behind the second factor.</li>
<li>Never send the shared secret to a server you do not control.</li>
</ul>`,
    faqs: [
      ['How does TOTP work without an internet connection?', 'Both the app and the server compute the same six-digit code from the shared secret and the current 30-second time window, so no message needs to travel between them.'],
      ['Can I recover access if I lose my phone?', 'Only if you saved the recovery codes provided when you enabled 2FA, or enrolled a second authenticator. Without either, the service must reset your two-factor settings manually — and not all services will.'],
      ['Is a TOTP code the same as a password?', 'No. The code changes every 30 seconds and only works within that window. The shared secret behind it is the real long-term credential and must be kept private.'],
      ['Does the TOTP generator send my secret anywhere?', 'No. The code is computed in your browser and the secret is never uploaded or stored.']
    ]
  }
];
