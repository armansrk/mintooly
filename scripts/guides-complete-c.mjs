/* Complete articles — batch C (PNG to ICO, VAT maths, electricity cost, SVG optimisation). */

export const GUIDES_COMPLETE_C = [
  {
    slug: 'png-to-ico-guide',
    title: 'PNG to ICO: Make a Favicon and a Windows Icon That Works Everywhere',
    description: 'Convert a PNG into a multi-size .ico in your browser, pick the sizes that matter for browsers and Windows, and avoid the classic rename-a-PNG mistake.',
    cat: 'image',
    tools: ['png-to-ico', 'favicon-generator', 'resize-image', 'convert-image', 'compress-image', 'image-to-base64'],
    date: '2027-01-01',
    updated: '2027-01-01',
    mins: 7,
    figures: [
      {
        id: 'compare', kind: 'compare', title: 'ICO and PNG are not the same container',
        head: ['PNG file', 'ICO file'],
        rows: [
          ['Holds', 'One image', 'Several sizes in one file'],
          ['Browser tab icon', 'Ignored if renamed', 'Read at 16 or 32 px'],
          ['Windows shortcut', 'Rejected', 'Read at 48 or 256 px'],
          ['How to make it', 'Screenshot or export', 'Pack sizes with PNG to ICO']
        ],
        caption: 'Renaming a PNG to .ico does not convert it. An ICO is a container; the tool builds that container from your PNG.',
        alt: 'Comparison of PNG and ICO files: PNG holds one image and ICO holds several sizes for browser tabs and Windows shortcuts'
      },
      {
        id: 'sizes', kind: 'bars', title: 'Every icon size and where it is used', unit: 'pixels',
        items: [
          { label: 'Browser tab', value: 16 },
          { label: 'Taskbar, small icon', value: 32 },
          { label: 'Desktop shortcut', value: 48 },
          { label: 'Explorer large view', value: 64 },
          { label: 'High DPI / Windows 10+', value: 256 }
        ],
        caption: 'Pack at least 16, 32 and 48 pixels into the .ico. Add 256 for high-DPI screens, where a single small icon looks blurry.',
        alt: 'Bar chart of icon sizes: 16 pixels for browser tabs, 32 for taskbars, 48 for desktop shortcuts, 64 for explorer views and 256 for high DPI'
      }
    ],
    sources: [
      ['Microsoft: icons and icon files', 'https://learn.microsoft.com/en-us/windows/win32/menurc/icons'],
      ['W3C: PNG specification (third edition)', 'https://www.w3.org/TR/png-3/'],
      ['WHATWG: link type “icon”', 'https://html.spec.whatwg.org/multipage/links.html#rel-icon']
    ],
    faqs: [
      ['Can I just rename logo.png to favicon.ico?', 'No. Browsers and Windows read the ICO container header; a renamed PNG usually shows nothing or a generic blank icon. Use the converter to build a real .ico.'],
      ['Which sizes should I include?', '16, 32 and 48 are the minimum practical set; 256 makes it look sharp on high-DPI displays and in Windows Explorer. The tool lets you tick exactly the sizes you need.'],
      ['Does the icon keep transparency?', 'Yes. PNG transparency is preserved in every size, which is what makes a rounded logo sit cleanly on a coloured tab bar.'],
      ['What is the difference between PNG to ICO and the favicon generator?', 'PNG to ICO builds a single .ico file. The favicon generator produces a ZIP with separate PNG files at 16, 32, 48, 180, 192 and 512 pixels for the HTML link tags and the web manifest.'],
      ['Is the conversion private?', 'Yes. The images are decoded and repacked in your browser; nothing is uploaded.']
    ],
    body: `
<p>A favicon is the smallest piece of branding on your site and the one people see most often — in a tab strip, a bookmark bar, a Windows shortcut. The file is usually tiny, the process is fiddly: you need an .ico container with several sizes inside, plus PNG icons for the manifest. Converting a square PNG into that set takes about a minute in the browser.</p>

<h2>What an ICO file actually is</h2>
<p>An .ico is a container, not an image format. It holds several small images — 16×16, 32×32, 48×48 and sometimes 256×256 — each of which can be stored as a BMP or an embedded PNG. The operating system picks the size it needs for the context: a 16-pixel icon in the browser tab, a 48-pixel icon on the desktop, a 256-pixel icon in a high-DPI Explorer view.</p>
<p>That is why renaming a PNG to .ico fails. The extension changes but the header does not, and Windows ignores the file or shows a blank page icon. A real converter reads the PNG, renders the square sizes you choose and writes the container with a directory of entries.</p>
<p>ICO also predates PNG in one important way: a PNG carries colour and alpha but no notion of “which small size”. Bundling multiple sizes is the whole point of the format, so always ship at least three.</p>

<h2>Step by step: convert PNG to ICO</h2>
<ol>
<li>Start with a square PNG, ideally 512×512 or larger. Non-square images get stretched, so crop first with <a href="/tools/crop-image/">Crop Image</a> or resize with <a href="/tools/resize-image/">Resize Image</a>.</li>
<li>Open <a href="/tools/png-to-ico/">PNG to ICO</a>. The conversion happens inside your browser.</li>
<li>Tick the sizes to include. 16, 32 and 48 cover browsers and Windows shortcuts; 64 and 256 add Explorer and high-DPI sharpness.</li>
<li>Drop the PNG onto the page and check the preview frames, which show how the logo reads at each size.</li>
<li>Download the .ico — the file is named favicon.ico and can be dropped straight into the web root.</li>
</ol>
<p>If you also need the standalone PNG icons for a web app manifest, <a href="/tools/favicon-generator/">Favicon Generator</a> produces a ZIP with 16, 32, 48, 180, 192 and 512 pixel files. Our guide on <a href="/guides/how-to-add-a-favicon/">adding a favicon to a site</a> shows the exact link tags for both.</p>

<!--art:compare-->

<h2>Designing an icon that survives 16 pixels</h2>
<p>Most conversion problems are really design problems. A logo with a tagline, six words or a thin outline collapses into grey mush when it is scaled to 16×16. Three rules make the difference:</p>
<ul>
<li><strong>One shape, no text.</strong> The mark should read as a silhouette — a letter, a symbol, a filled shape.</li>
<li><strong>Thick strokes.</strong> Lines should be at least 1.5–2 pixels wide at the smallest size, which usually means 4–8% of the canvas.</li>
<li><strong>Contrast on both themes.</strong> The tab bar can be light or dark. A transparent background with a mid-tone mark works on both; a white logo on white vanishes.</li>
</ul>
<p>See the icon at the sizes you plan to ship, not just at full size — the preview frames in the tool exist for exactly that reason.</p>

<!--art:sizes-->

<h2>Where the file goes</h2>
<p>For a website, the minimum is a favicon.ico at the root: browsers request <code>/favicon.ico</code> automatically, which means it will show up even on pages where you forgot to add a link tag. Then in your HTML head:</p>
<pre><code>&lt;link rel="icon" href="/favicon.ico" sizes="any"&gt;
&lt;link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png"&gt;
&lt;link rel="apple-touch-icon" href="/favicon-180.png"&gt;</code></pre>
<p>For a Windows application or shortcut, the .ico is referenced by the project's icon setting; shortcuts on the desktop take their icon from the file's property dialog. For an installable web app, add the 192 and 512 PNG icons to the manifest, which is where a phone reads them from when the site is added to the home screen.</p>

<h2>Keeping the file small</h2>
<p>Icons are cached aggressively, and a 256-pixel entry adds only a few kilobytes to an ICO that already contains three smaller ones. The real bloat comes from a 512-pixel PNG being used at 16 pixels, which wastes bytes and looks soft. If your source PNG is huge, compress it first with <a href="/tools/compress-image/">Compress Image</a> — the icon conversion downscales, so an oversized source buys nothing.</p>
<p>If you are converting a logo for the first time, <a href="/tools/convert-image/">Convert Image</a> handles SVG to PNG (or the reverse) and <a href="/tools/image-to-base64/">Image to Base64</a> is handy for inlining a tiny favicon directly in a stylesheet or an HTML file. The <a href="/categories/image-tools/">image tools hub</a> has the rest of the pipeline — cropping, resizing, compression and colour work.</p>

<h2>Why the favicon does not update after you replace it</h2>
<p>Browsers cache favicons far more aggressively than pages — often for weeks — so a new icon can look like it did not change. Test in a private window before assuming the file is wrong, and append a version query to the link, such as <code>favicon.ico?v=2</code>. Some browsers also keep a separate icon database on disk; on Windows that cache is why an old shortcut icon persists after the executable is updated, and why removing and re-creating the shortcut is faster than fighting it.</p>
<p>On the server side, make sure the content type for .ico is image/x-icon or image/vnd.microsoft.icon. A misconfigured server that serves the file as text/plain will show the icon on some browsers and not others, which looks like a conversion bug but is not.</p>

<h2>Testing the icon in every place it appears</h2>
<p>Once the file is in place, walk through the contexts that matter: the browser tab in both a light and a dark theme, a bookmark in the bookmarks bar, the Windows taskbar with the app pinned, a desktop shortcut and the file's properties dialog. Each of these reads a different size from the container, which is the point of packing several. If one looks soft, the size it needed was not in the file — add it and re-convert rather than scaling the PNG by hand.</p>
<p>For a quick visual check of all sizes at once, open the .ico in an image viewer that shows frames, or drop it back onto the converter and look at the preview. The 16-pixel frame is the honest one: if the mark is still readable there, the icon is finished.</p>

<h2>Icons for Mac, iOS and Android</h2>
<p>The .ico is a Windows and browser-tab format; the other platforms want PNG. iOS uses apple-touch-icon at 180×180 and ignores the small sizes; Android's home screen reads the 192 and 512 pixel entries from the web app manifest. macOS application bundles use an .icns container, which you build from a PNG set with a system tool rather than this converter, while a Safari pinned tab takes an SVG mask. Export the 180, 192 and 512 PNGs once and reuse the same source for all of them, so every platform shows the same mark.</p>

<h2>A quick checklist before shipping</h2>
<ul>
<li>The source PNG was square and at least 256×256.</li>
<li>The .ico contains 16, 32, 48 and 256 pixel entries.</li>
<li>You checked the preview at 16 pixels — the mark is still recognisable.</li>
<li>Transparency is preserved and the icon is visible on both light and dark tabs.</li>
<li>The HTML head links the .ico and, if you ship a manifest, the 192 and 512 PNGs.</li>
<li>After deploying, hard-refresh or test in a private window — browsers cache icons for days.</li>
</ul>
`,
  },

  {
    slug: 'vat-calculation-guide',
    title: 'How to Calculate VAT: Add It, Remove It, and Get the Invoice Right',
    description: 'The two VAT formulas that cover every case — adding VAT to a net price and extracting it from a gross price — with worked examples, rounding rules and invoice notes.',
    cat: 'calc',
    tools: ['vat-calculator', 'percentage-calculator', 'discount-calculator', 'markup-calculator', 'margin-calculator', 'invoice-generator'],
    date: '2027-01-01',
    updated: '2027-01-01',
    mins: 7,
    figures: [
      {
        id: 'compare', kind: 'compare', title: 'Adding versus removing VAT',
        head: ['Add VAT', 'Remove VAT'],
        rows: [
          ['You have', 'A net (ex-VAT) price', 'A gross (VAT-included) price'],
          ['Formula', 'net × (1 + rate)', 'gross ÷ (1 + rate)'],
          ['Example at 20%', '100 → 120', '120 → 100'],
          ['Never do this', 'Add a percentage to the wrong base', 'Multiply gross by 0.8']
        ],
        caption: 'Removing VAT divides; it does not subtract a percentage. 120 ÷ 1.2 = 100, while 120 − 20% = 96, which is wrong.',
        alt: 'Comparison of adding VAT by multiplying the net price and removing VAT by dividing the gross price, with a 20 percent example'
      },
      {
        id: 'sizes', kind: 'bars', title: 'VAT on a 1000 net invoice at common rates', unit: 'VAT',
        items: [
          { label: '10% rate', value: 100 },
          { label: '15% rate', value: 150 },
          { label: '20% rate', value: 200 },
          { label: '25% rate', value: 250 }
        ],
        caption: 'The VAT on a net 1000 invoice at the rates used in many countries. The gross total is 1000 plus that figure.',
        alt: 'Bar chart of VAT on a 1000 net invoice: 100 at 10 percent, 150 at 15 percent, 200 at 20 percent and 250 at 25 percent'
      }
    ],
    sources: [
      ['HMRC: VAT rates on different goods and services (UK)', 'https://www.gov.uk/vat-rates'],
      ['European Commission: VAT rates applied in the EU member states', 'https://taxation-customs.ec.europa.eu/taxation/taxes/value-added-tax-vat_en'],
      ['IRS: sales tax versus VAT guidance', 'https://www.irs.gov/businesses/small-businesses-self-employed']
    ],
    faqs: [
      ['How do I add VAT to a net price?', 'Multiply the net price by one plus the rate as a decimal. At 20%, net 100 becomes 100 × 1.20 = 120. The VAT portion is 20.'],
      ['How do I remove VAT from a gross price?', 'Divide by one plus the rate. A 120 gross at 20% is 120 ÷ 1.20 = 100. Subtract 100 from 120 to find the VAT of 20.'],
      ['Why is removing VAT not simply subtracting the percentage?', 'Because the percentage applies to the net figure, not the gross one. Subtracting 20% of 120 gives 96, which is lower than the real net of 100. Division puts the percentage back on the correct base.'],
      ['Should I round VAT per line or on the total?', 'Follow local rules — many tax authorities allow either, but the invoice must be internally consistent. Rounding per line and summing is the most defensible because each line can be checked individually.'],
      ['Does the VAT calculator handle mixed-rate invoices?', 'Use it once per rate. Calculate each group separately and add the totals, so the invoice shows the VAT subtotal per rate, which is what most tax authorities expect.']
    ],
    body: `
<p>VAT is the number that makes an invoice look wrong when it is done in a hurry. There are only two formulas and they are the inverse of each other, but because one of them divides instead of subtracting a percentage, it is the one people get wrong at month end. This guide covers both directions with worked numbers you can check against the calculator.</p>

<h2>What VAT is and which price you are looking at</h2>
<p>Value added tax is charged on the sale of goods and services at each stage of supply, and the final customer pays it. Businesses collect it on their sales, reclaim it on their purchases, and send the difference to the tax authority. The rates are set by country — 20% in the United Kingdom, 19–25% across much of the EU, 9% in some places including a reduced rate for essentials.</p>
<p>The confusion starts with the two prices. A <strong>net</strong> price excludes VAT: it is what the seller receives. A <strong>gross</strong> price includes it: it is what the buyer pays. Every VAT calculation is either “add the tax to the net” or “extract the tax from the gross”, and the only mistake is applying the wrong formula to the number you have.</p>

<h2>Formula 1: adding VAT to a net price</h2>
<p>Take the net amount and multiply by one plus the rate:</p>
<pre><code>VAT   = net × rate
Gross = net × (1 + rate)</code></pre>
<p>At 20%, a net of 100 gives VAT of 20 and a gross of 120. At 15%, the same net gives 15 and 115. If you bill several lines, add the net totals first and apply the rate once, so the tax is rounded a single time.</p>

<h2>Formula 2: removing VAT from a gross price</h2>
<p>This is the one people get wrong. To find the net from a gross figure, divide:</p>
<pre><code>Net = gross ÷ (1 + rate)
VAT = gross − net</code></pre>
<p>A gross of 120 at 20% becomes 100 net and 20 VAT. Subtracting 20% of 120 would give 96, which understates the net by 4 and overstates the tax. The formula is the only correct way; dividing by 1.2 is what the calculator does.</p>

<h2>Step by step: calculate with the VAT calculator</h2>
<ol>
<li>Open <a href="/tools/vat-calculator/">VAT Calculator</a>. It runs in your browser, so invoice amounts stay on your device.</li>
<li>Choose the direction: add VAT to a net amount, or remove it from a gross amount.</li>
<li>Enter the amount and the rate that applies to your invoice.</li>
<li>Read the three figures — net, VAT, gross — and copy the one you need.</li>
<li>For a mixed-rate invoice, run one calculation per rate and add the totals.</li>
</ol>

<!--art:compare-->

<!--art:sizes-->

<h2>Rounding: the part that causes disputes</h2>
<p>Two methods exist and both are defensible, but they give different totals:</p>
<ul>
<li><strong>Round each line</strong> to the smallest currency unit, then sum. Each line can be verified by the customer; this is the most common approach for invoices with many lines.</li>
<li><strong>Round the total</strong> once after summing all lines. This is simpler and often preferred when the lines are small, but individual lines may look like they add up to one unit less.</li>
</ul>
<p>Whichever you choose, be consistent on a document and state the currency and the rate on the invoice. A line of 9.99 at 20% VAT is 1.998 — the difference between 2.00 and 1.99 accumulates across a long invoice into a visible mismatch in the summary.</p>

<h2>VAT on invoices and quotes</h2>
<p>A VAT invoice usually needs the supplier's name and tax number, the date, the customer's details, a description of the goods or services, the net amount, the rate applied, the VAT amount and the gross total. Some countries require sequential invoice numbering. Getting those fields right matters more than the arithmetic, because a wrong invoice can be rejected by the buyer's accounts team.</p>
<p>Our <a href="/tools/invoice-generator/">Invoice Generator</a> lays out those fields, and <a href="/guides/freelance-invoice-guide/">the freelance invoice guide</a> walks through numbering, payment terms and what to do when a client asks for an invoice in a different currency. When you are working out what a price should be, <a href="/tools/markup-calculator/">Markup Calculator</a> and <a href="/tools/margin-calculator/">Margin Calculator</a> handle the cost-plus side, and <a href="/tools/discount-calculator/">Discount Calculator</a> handles promotions — remember that a discount is usually applied to the net price before VAT, not to the gross.</p>

<h2>Discounts, deposits and part payments</h2>
<p>VAT is charged on what the customer actually pays, so the order of operations matters. A 10% discount on a 120 gross invoice at 20% VAT is not 120 minus 12: the discount applies to the net price first, then VAT is recalculated on the reduced net. The clean way is to work entirely in net figures — net 100 less 10% equals net 90, VAT 18, gross 108 — and only convert to gross at the end.</p>
<p>Deposits follow the same rule with a timing twist. If you take a deposit before the work and invoice the balance later, VAT is usually due on the deposit when it is received and on the balance when that invoice is issued. Keep both documents with their own tax point; collapsing them into one invoice is what makes a tidy ledger look like a discrepancy in an audit.</p>

<h2>Cross-border sales and reverse charge</h2>
<p>When a business in one country sells to a business in another, the rule is often that VAT is accounted for by the buyer rather than charged by the seller — the reverse charge. Your invoice then shows the net amount, cites both VAT numbers and states the reverse charge note instead of a tax amount. A consumer in the same situation is normally charged the destination country's rate. Both cases start from the same arithmetic: find the rate that applies to the destination, apply it to the net, and check whether the buyer is a business or an individual.</p>
<p>This is also why a good invoice template includes the VAT number, the rate and a note line. The <a href="/tools/invoice-generator/">Invoice Generator</a> carries those fields, and if the numbers change because a different rate applies, recompute rather than editing the gross figure by hand.</p>

<h2>Keeping a VAT record that survives an audit</h2>
<p>Two habits save hours later: store the rate alongside the amount on every invoice line, and keep the calculation visible in your bookkeeping rather than only the final total. When a rate changes, an older invoice should still show the rate that applied on its date, not today's rate. If you reverse-engineer a net from a gross figure months later, note whether you used the divider on the total or per line, because the two can differ by a cent and that is exactly the line an auditor asks about.</p>
<p>If you sell through a marketplace that collects tax on your behalf, the invoice you issue may show zero VAT with a note that tax was collected by the marketplace. Recompute the gross the customer paid anyway, so your records and theirs agree on the same number.</p>

<h2>VAT versus sales tax — why the same invoice differs by country</h2>
<p>VAT is collected at each stage of the supply chain, with businesses reclaiming what they paid, which is why a VAT invoice shows the tax as a separate line. Sales tax, as used in the United States, is charged once at the point of final sale and is usually not shown on a business-to-business invoice at all. Australian and Canadian systems have similar multi-stage taxes under different names. If you sell across borders, the rule is generally that the destination country's rate applies on digital and cross-border sales, with thresholds for small sellers.</p>
<p>For converting a percentage of anything else — an increase, a tip, a service charge — <a href="/tools/percentage-calculator/">Percentage Calculator</a> covers the general case, and <a href="/guides/percentage-increase-discount-guide/">the percentage and discount guide</a> explains the difference between “percent of” and “percent change”, which is where most spreadsheet arguments come from.</p>
`,
  },

  {
    slug: 'electricity-cost-guide',
    title: 'How to Calculate Electricity Cost From Watts and a kWh Rate',
    description: 'Work out what an appliance costs per day, month and year from its wattage and your per-kWh electricity price, and understand what the number on the plug actually means.',
    cat: 'calc',
    tools: ['electricity-cost-calculator', 'fuel-cost-calculator', 'energy-converter', 'power-converter', 'percentage-calculator'],
    date: '2027-01-01',
    updated: '2027-01-01',
    mins: 7,
    figures: [
      {
        id: 'compare', kind: 'compare', title: 'Watts, kilowatts and kilowatt-hours',
        head: ['Unit', 'What it measures'],
        rows: [
          ['Watt (W)', 'Power at this instant'],
          ['Kilowatt (kW)', '1,000 watts of power'],
          ['Kilowatt-hour (kWh)', 'Energy used over time'],
          ['Cost', 'kWh × price per kWh']
        ],
        caption: 'The meter counts kilowatt-hours, not watts. Running a 1,000 W heater for one hour uses exactly 1 kWh.',
        alt: 'Table explaining watts, kilowatts, kilowatt-hours and how cost is kWh multiplied by the price per kWh'
      },
      {
        id: 'sizes', kind: 'bars', title: 'Monthly cost of common appliances at $0.15 per kWh', unit: '$',
        items: [
          { label: 'LED bulb, 10 W, 6 h/day', value: 0.27 },
          { label: 'Laptop, 60 W, 8 h/day', value: 2.16 },
          { label: 'Refrigerator, 150 W avg', value: 16.2 },
          { label: 'Space heater, 1500 W, 5 h/day', value: 34.2 }
        ],
        caption: 'Monthly cost for a 30-day month. The heater dominates because it runs at high power for hours.',
        alt: 'Bar chart of monthly electricity cost at 15 cents per kilowatt-hour: LED bulb 27 cents, laptop 2 dollars 16, refrigerator 16 dollars 20, space heater 34 dollars 20'
      }
    ],
    sources: [
      ['U.S. EIA: electricity explained — measuring and billing', 'https://www.eia.gov/energyexplained/electricity/'],
      ['U.S. EIA: FAQ — average price of electricity', 'https://www.eia.gov/tools/faqs/faq.php?id=285&t=11'],
      ['U.S. Department of Energy: energy saver guides', 'https://www.energy.gov/energysaver/energy-saver'],
      ['Ofgem: understanding your electricity bill (UK)', 'https://www.ofgem.gov.uk/information-consumers/energy-advice-households']
    ],
    faqs: [
      ['How do I convert watts to kWh?', 'Multiply watts by the number of hours used, then divide by 1,000. A 1,500 W heater running for 5 hours uses 1,500 × 5 ÷ 1,000 = 7.5 kWh.'],
      ['Why is the cost estimate different from my bill?', 'The calculator uses the rate you enter. Real bills add standing charges, taxes, time-of-use pricing and tiered rates, and an appliance rarely draws its rated power the whole time it is on.'],
      ['Does a 100 W charger use 100 W all the time it is plugged in?', 'No. A charger draws power proportional to the load. Once a phone is charged the draw drops to a fraction of a watt, which is why the standby figure on a power strip is so much smaller than its label.'],
      ['What does the kWh number on an appliance label mean?', 'It is an energy consumption figure for a standard cycle or a year under normal use. Multiply it by your tariff to compare two models on running cost rather than purchase price.'],
      ['Can I use this for gas?', 'The arithmetic is the same, but gas is billed per kWh or per therm and the rate is different. Convert the units first with Energy Converter, then use the same kWh × price formula.']
    ],
    body: `
<p>Electricity bills are measured in kilowatt-hours, and every appliance is labelled in watts. Converting one into the other is a multiplication, but the number that ends up on the bill surprises people because the difference between a 10 W bulb and a 1,500 W heater is not a factor of a few — it is a factor of 150. This guide shows the arithmetic, the common traps, and how to use it to answer “which of these two appliances is expensive to run”.</p>

<h2>Power versus energy: watts and kilowatt-hours</h2>
<p>A watt is a rate — power at this moment. A kilowatt-hour is a quantity — energy used over time. One kilowatt-hour is one kilowatt sustained for one hour, which is the same as 1,000 watts for one hour, or 100 watts for ten hours.</p>
<p>Your meter counts kilowatt-hours. That is what you are billed for, and the price per kWh is the number on the bill (in the US around 15–17 cents on average, in the UK and Europe roughly 20–35 pence/cents, varying widely by region and tariff). Everything else is conversion.</p>

<h2>The formula</h2>
<pre><code>kWh per run = watts × hours ÷ 1000
Cost        = kWh × price per kWh</code></pre>
<p>Two examples make it concrete. A 1,500 W space heater running five hours a day uses 1,500 × 5 ÷ 1,000 = 7.5 kWh per day. At $0.15 per kWh that is $1.13 per day, or about $34 for a 30-day month. A 10 W LED bulb running six hours a day uses 0.06 kWh per day — less than a cent, or about 27 cents a month.</p>
<p>The ratio between those two numbers is why the heater matters and the bulb does not, and it is why the biggest savings usually come from heating, cooling, hot water and anything with a motor.</p>

<h2>Step by step: calculate an appliance cost</h2>
<ol>
<li>Find the power rating on the label or the manual. Wattages are usually printed on a plate on the back or under the appliance.</li>
<li>Estimate the hours used per day. If the appliance cycles — a fridge, an oven, a washing machine — use the average daily runtime rather than the length of a cycle.</li>
<li>Open <a href="/tools/electricity-cost-calculator/">Electricity Cost Calculator</a>. The calculation runs in your browser.</li>
<li>Enter the wattage, the daily hours and your tariff price per kWh.</li>
<li>Read the daily, monthly and yearly cost. Compare two models by changing the wattage and looking at the yearly figure.</li>
</ol>
<p>If the label gives a yearly kWh figure instead — common on fridges and washing machines in Europe — skip the wattage step and multiply that number by your tariff.</p>

<!--art:compare-->

<!--art:sizes-->

<h2>Appliance label versus reality</h2>
<p>A rating plate shows the maximum draw. Real consumption depends on how the appliance is used and how it controls its output:</p>
<ul>
<li><strong>Heaters, kettles, hair dryers</strong> draw close to their rating whenever they are on — the estimate will be accurate.</li>
<li><strong>Fridges and freezers</strong> cycle on and off. Their rated wattage is the compressor peak; the average over a day is much lower. Look for the annual kWh figure on the energy label.</li>
<li><strong>Laptops and chargers</strong> draw far less than their power brick rating except when charging a flat battery from empty.</li>
<li><strong>Anything with a thermostat</strong> — ovens, irons, space heaters with a sensor — averages roughly half its rating over a session because the element switches on and off.</li>
</ul>
<p>If you want precision rather than an estimate, a plug-in energy monitor costs less than a takeaway and logs real usage for a week. Average the daily kWh and drop it into the calculator.</p>

<h2>Understanding the bill</h2>
<p>Your bill is usually more than kWh × rate. Typical extras: a standing charge (fixed daily), taxes and levies, and tariff structures such as time-of-use where the price is higher in the evening peak and lower overnight, or tiered rates where the first block of units is cheaper. That is why the calculator's total rarely matches the bill to the cent.</p>
<p>For a more exact comparison of two tariffs, work out the monthly usage in kWh from the calculator, then compare the tariff formulas: <code>standing charge × days + kWh × rate</code>. For a time-of-use plan, split the usage between off-peak and peak hours and apply two rates. <a href="/tools/percentage-calculator/">Percentage Calculator</a> helps when you are checking whether a 12% price rise or a 15% saving claim holds up on your real numbers.</p>

<h2>Standby power is smaller than people fear — and larger than it looks</h2>
<p>Plug-in power supplies, TVs, set-top boxes and games consoles draw a small amount continuously when idle: anything from 0.3 W for a phone charger to 15 W for a set-top box. Multiply 10 W by 24 hours by 30 days and you get 7.2 kWh a month — about a dollar at 15 cents. A household with eight such devices can easily spend a few dollars a month on nothing at all. One power strip that switches everything off at night does more than replacing any single appliance.</p>
<p>The calculation is the same formula as above, so it is a good sanity check on which standby loads matter: measure the watts of each device, sort by daily kWh, and only unplug the top two. Unplugging twelve devices to save a dollar a year is the kind of advice that gets ignored.</p>

<h2>Is it worth replacing the appliance? The payback calculation</h2>
<p>A new fridge or washer costs hundreds and saves a few dollars a month, so the honest question is payback time: <code>price ÷ monthly saving</code>. Take an old dryer using 4 kWh per cycle at three cycles a week — about 12 kWh a week, or 52 kWh a month. If a new one uses 2.5 kWh per cycle, the saving is about 18 kWh a month, roughly $2.70. Against a $700 purchase that is 260 months, which is longer than the machine will live. The same sums work in your favour when the difference is both large and continuous, such as a modern refrigerator or a heat pump replacing electric resistance heating.</p>
<p>Compare running costs on the annual kWh figures on the energy label where available, and use the calculator to translate the difference into money at your tariff. If a salesperson gives you a percentage saving, check it against your own usage — the percentage applies to consumption, not to the bill, because the standing charge and taxes do not change.</p>

<h2>Reading the meter yourself</h2>
<p>If you have a simple meter that shows a running total in kWh, you can verify the estimate in a week. Write down the reading on a Monday morning and again the next Monday, subtract, then divide by seven for a daily average. Compare that with what the calculator predicted for your typical appliances. A large gap usually means a heating element, a tumble dryer or an immersion heater is running far more than anyone assumed, and a plug-in monitor on the likely suspect will find it in a day.</p>
<p>Time-of-use meters show separate registers for peak and off-peak consumption. Read both, price each with its own rate, and add them; that is the only accurate way to model a tariff where the evening rate is several times the overnight one.</p>

<h2>Related conversions and tools</h2>
<p>Energy is stored in several units and they are not interchangeable by intuition — a therm, a BTU and a joule all measure energy while a watt measures power. <a href="/tools/energy-converter/">Energy Converter</a> and <a href="/tools/power-converter/">Power Converter</a> convert between them, and <a href="/tools/fuel-cost-calculator/">Fuel Cost Calculator</a> does the same arithmetic for petrol and diesel where consumption is litres per 100 km rather than kWh.</p>
<p>If the label is in dBm, horsepower or BTU, the <a href="/categories/unit-converters/">unit converters hub</a> has the full set. For fuel economy across countries — mpg, L/100 km, litres per mile — the <a href="/guides/common-unit-conversions-guide/">common unit conversions guide</a> lists the formulas.</p>
`,
  },

  {
    slug: 'svg-optimization-guide',
    title: 'How to Optimize SVG Files: Cut 40% Without Changing the Drawing',
    description: 'Why exported SVGs are bloated, what an optimiser removes, when minifying is safe, and how to ship SVG icons that stay sharp and lightweight on every page.',
    cat: 'dev',
    tools: ['svg-optimizer', 'html-minifier', 'css-minifier', 'compress-image', 'convert-image', 'image-to-base64'],
    date: '2027-01-01',
    updated: '2027-01-01',
    mins: 8,
    figures: [
      {
        id: 'compare', kind: 'compare', title: 'What an SVG optimiser can safely remove',
        head: ['Removed', 'Kept'],
        rows: [
          ['Designer metadata', 'Shapes and paths'],
          ['Editor namespaces', 'Fills, strokes, gradients'],
          ['Commented-out groups', 'Text content'],
          ['Extra whitespace', 'The viewBox']
        ],
        caption: 'An optimiser strips scaffolding left behind by design tools. The drawing itself, and the viewBox that makes it scale, must survive.',
        alt: 'Table of what an SVG optimiser removes such as metadata and editor namespaces, and what it keeps such as paths, text and the viewBox'
      },
      {
        id: 'sizes', kind: 'bars', title: 'Typical SVG size after cleaning', unit: 'bytes',
        items: [
          { label: 'Raw export from a design tool', value: 18400 },
          { label: 'Metadata removed', value: 9200 },
          { label: 'Whitespace and comments removed', value: 6100 },
          { label: 'Gzipped over the wire', value: 1900 }
        ],
        caption: 'A typical icon exported from a design tool shrinks by more than half before compression and by about 90% once the server gzips it.',
        alt: 'Bar chart of SVG size in bytes: raw export 18400, metadata removed 9200, whitespace removed 6100, gzipped 1900'
      }
    ],
    sources: [
      ['W3C: SVG 2 specification', 'https://www.w3.org/TR/SVG2/'],
      ['web.dev: optimized SVGs', 'https://web.dev/articles/use-svg-for-icons'],
      ['MDN: SVG in HTML and accessibility', 'https://developer.mozilla.org/en-US/docs/Web/SVG']
    ],
    faqs: [
      ['Does optimising an SVG change how it looks?', 'A good optimiser removes metadata, comments and whitespace that never render. If the result looks different, something in the file depended on whitespace — usually text elements or a style block — so compare the two versions side by side.'],
      ['Compact or pretty mode?', 'Compact for anything that goes over the network, because it is smaller. Pretty when the file will be edited by hand, because readable structure is worth a few hundred bytes.'],
      ['Can I inline the optimized SVG directly in HTML?', 'Yes, and that saves a request. Inline SVG can also be styled with CSS and animated, but it makes the HTML bigger and is not cached separately. Inline small icons, keep large illustrations as files.'],
      ['Why is my SVG still large after optimization?', 'Usually because it contains a big embedded raster image, a complex traced path from a photo, or embedded webfonts. Path nodes from an autotrace can number in the thousands; simplify them in a vector editor or use a raster image instead.'],
      ['Should I gzip SVGs?', 'Yes. SVG is XML, so it compresses extremely well — typically 70–80% smaller. Most servers and CDNs do it automatically for text-based content types.']
    ],
    body: `
<p>SVG is the right format for icons, logos and line art: it scales to any resolution, stays sharp on retina screens and is usually smaller than a PNG. The catch is that the file exported from a design tool carries a lot of baggage — editor metadata, namespaces, commented layers and generous whitespace — that renders nothing and travels everywhere. Cleaning it is a one-minute job with a measurable payoff.</p>

<h2>Why exported SVGs are bloated</h2>
<p>Open an SVG in a text editor and you will find the drawing near the top and a large block of bookkeeping below it. Design tools write generator names, unique layer IDs, editor-specific namespace attributes and comments so the file can be reopened with layers intact. None of that is required for rendering; all of it inflates the file.</p>
<p>There is a second source of bloat: precision. An icon exported with six decimal places on every coordinate is three times larger than the same icon rounded to one or two. Pixel art, traced images and flattened shapes are the worst offenders because they multiply the node count.</p>

<h2>What the optimiser actually does</h2>
<p><a href="/tools/svg-optimizer/">SVG Optimizer</a> parses the file as XML, validates it, then rewrites it in the smallest equivalent form:</p>
<ul>
<li><strong>Removes</strong> comments, doctype declarations, <code>&lt;metadata&gt;</code> blocks and editor-specific namespaces and attributes.</li>
<li><strong>Normalises</strong> whitespace inside style attributes and attribute lists, so the output is consistent.</li>
<li><strong>Shrinks colour and number notation</strong> where the value is equivalent — six-digit hex shortened where possible, redundant units dropped.</li>
<li><strong>Reports</strong> the size before and after, so you can see the saving as a percentage.</li>
</ul>
<p>The tool works on the text of the file; it does not rasterise anything, so paths, gradients and transparency survive intact. It is the same category of work that a build-step optimiser does, without installing a toolchain.</p>

<h2>Step by step: clean an SVG icon</h2>
<ol>
<li>Open <a href="/tools/svg-optimizer/">SVG Optimizer</a>. The file is processed in your browser and never uploaded.</li>
<li>Paste the SVG source or open the file depending on how you exported it.</li>
<li>Choose <strong>Compact</strong> mode for production — it removes the whitespace that pretty-printing adds back.</li>
<li>Check the status line: it reports whether the SVG is valid and how much smaller it got.</li>
<li>Copy the output into your icon file or your HTML. If you plan to hand-edit it later, keep a pretty copy as well.</li>
</ol>
<p>If the file is an SVG containing an embedded bitmap, optimize first and then look at the size — a base64 photo inside an SVG is the one case where <a href="/tools/convert-image/">Convert Image</a> to WebP is a better answer than optimisation.</p>

<!--art:compare-->

<h2>When minifying an SVG is not safe</h2>
<p>Almost always it is safe. Three cases deserve a side-by-side check:</p>
<ul>
<li><strong>Text elements.</strong> Whitespace inside <code>&lt;text&gt;</code> can be meaningful. If the drawing contains words, render both versions and compare.</li>
<li><strong>Embedded CSS.</strong> A <code>&lt;style&gt;</code> block with descendant selectors can depend on the DOM structure. If the optimiser removes empty groups, those selectors may stop matching.</li>
<li><strong>Scripted or animated SVG.</strong> If the file uses <code>&lt;script&gt;</code> or SMIL animation, keep a copy of the original before optimising and test the animation.</li>
</ul>

<h2>Sizing, viewBox and accessibility</h2>
<p>An SVG needs a <code>viewBox</code> to scale correctly. Without one, the file has an intrinsic size and behaves like a blurry bitmap when stretched. Keep <code>viewBox</code> and drop the redundant <code>width</code> and <code>height</code> attributes if you plan to size the icon in CSS — a mistake that is invisible on one design and obvious on another.</p>
<p>Icons that carry meaning need a name. Add <code>role="img"</code> and an <code>&lt;title&gt;</code> for decorative-labelled icons, or <code>aria-hidden="true"</code> when the icon is purely decorative and the adjacent text already says what it is. For a full pass on the surrounding markup, the <a href="/guides/web-design-launch-checklist/">web design launch checklist</a> covers alt text, heading order and tap targets too.</p>

<!--art:sizes-->

<h2>Delivery: inline, file or sprite</h2>
<p>How you serve the optimised icon matters as much as the cleanup:</p>
<ul>
<li><strong>Inline</strong> — small icons that are reused rarely and need CSS colour control (currentColor). Saves a request, costs HTML bytes.</li>
<li><strong>As a file</strong> — logos and illustrations that are cached across pages. Reference with <code>&lt;img src&gt;</code> and set width/height to avoid layout shift.</li>
<li><strong>As a sprite</strong> — many small icons in one file, referenced by symbol id. One request, shared cache, but more complex to maintain.</li>
</ul>
<p>Whichever you choose, enable gzip or brotli on the server — SVG is XML and typically compresses by 70–80%. If you need to embed a tiny icon in CSS, <a href="/tools/image-to-base64/">Image to Base64</a> gives you a data URI, though a separate request is often cheaper than the base64 overhead (about 33% more bytes).</p>

<h2>Writing an SVG that is accessible and themeable</h2>
<p>Three attributes make an icon behave. <code>fill="currentColor"</code> lets the icon inherit the text colour, so a light-mode header and a dark-mode footer need no second file; internal shapes then use <code>opacity</code> or a second colour variable for accents. <code>role="img"</code> with a <code>&lt;title&gt;</code> gives assistive technology a name, while <code>aria-hidden="true"</code> removes a purely decorative icon from the accessibility tree so a screen reader does not announce it twice. And <code>vector-effect="non-scaling-stroke"</code> on a stroked path keeps a 2-pixel outline at 2 pixels no matter how large the icon is drawn, which is the fix for outlines that get ugly at small sizes.</p>
<p>Test with the icon at 16, 24 and 48 pixels. An icon designed at 24 and used at 16 usually loses detail unless the shapes were drawn on a whole-pixel grid; snapping paths to integer coordinates costs nothing and removes the blur that comes from half-pixel strokes.</p>

<h2>Optimizing a whole icon set</h2>
<p>For a set of twenty icons, do not paste them one by one into the tool if you can avoid it — batch the work with a small script rather than clicking twenty times. The optimiser is one function call away in a build step (the approach that tools like svgo take), so a loop over the source folder is twenty lines of code. What matters either way is a quick visual check afterwards: render the before and after set side by side at real size.</p>
<p>Keep a small manifest of the sizes each icon is designed for and which files are decorative, so the accessibility attributes are consistent across the set. It is also worth deduplicating: the same arrow used in three colours can be one file with <code>currentColor</code>, which saves two requests and two cache misses.</p>

<h2>What to check before you ship the file</h2>
<p>Open the optimised SVG in a browser tab on its own and look at it at the size it will be used. Check the corners for shapes that lost their colour — the classic symptom of a removed style rule — and confirm the file still contains a <code>viewBox</code>. For icons that sit on a coloured background, view them on both a light and a dark surface, because a hard-coded black fill that passes one design fails the other. Save a copy of the original export in your design folder; regeneration from the source is cheaper than recovering a hand-edited file.</p>
<p>Run a last size check with the network panel open: an icon should arrive in a couple of kilobytes and be served once. If you see the same file requested with several cache-busting query strings, the versioning is being applied at the wrong level, and consolidating the URL will recover a request on every page load.</p>

<h2>Optimizing the rest of the page</h2>
<p>After the SVGs, the next biggest wins come from CSS and JavaScript. <a href="/tools/html-minifier/">HTML Minifier</a>, <a href="/tools/css-minifier/">CSS Minifier</a> and <a href="/tools/js-minifier/">JS Minifier</a> strip comments and redundant whitespace from those files in the same way, and the guide on <a href="/guides/minify-html-css-js/">minifying HTML, CSS and JS</a> goes through the build order. Raster images still need their own pass: <a href="/tools/compress-image/">Compress Image</a> and <a href="/guides/convert-images-to-webp/">converting images to WebP</a> cover the rest.</p>
`,
  }
];
