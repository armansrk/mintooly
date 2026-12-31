export default {
  "loan-emi-calculator": {
    intro:
      "This page takes three numbers — the amount borrowed, the yearly interest rate and the length of the loan in years — and returns the fixed monthly instalment an amortising loan needs, using the standard annuity formula at a monthly rate of one twelfth of the annual figure. The result panel leads with the monthly payment, then lists the total paid over the full term, the total interest and the number of monthly payments. Everything recalculates while you type, and because the same formula covers mortgages, car finance and personal loans, the answer is only as good as the rate and term you feed it. There is no currency selector: outputs are plain numbers grouped with commas and two decimals, so they work in dollars, euros or any other unit. The calculator stops at the summary and does not build an amortisation schedule or add fees.",
    bullets: [
      "Monthly payment, total paid, total interest and number of payments are shown together, so you see the cost of the loan, not just the instalment.",
      "Accepts fractional years: the term is multiplied by twelve and rounded to the nearest month, so 1.5 years becomes 18 payments.",
      "Handles a 0% rate without dividing by zero by splitting the loan evenly across the payments.",
      "Recalculates on every keystroke; blank or non-numeric fields show the fill-in prompt instead of an error or a stale figure.",
      "No currency symbol, account or stored history — the three fields are the only inputs and the summary table is the only output.",
    ],
    steps: [
      "Type the principal into Loan amount; the default is 200000.",
      "Enter the yearly rate in Annual interest rate (%), for example 6 for six percent — do not divide by twelve yourself.",
      "Set the length in Term (years); decimals are allowed and are converted to whole months.",
      "Read the large figure above the table: that is the Monthly payment for every month of the term.",
      "Check the rows below for Total paid, Total interest and Number of payments.",
      "Adjust the rate or term to compare offers; the panel updates as soon as a digit changes, and nothing needs to be saved or copied.",
    ],
    example:
      "Someone comparing a 250,000 home loan at 6% over 30 years with an 18,000 car loan at 7% over five years types 250000, 6 and 30 first. The panel returns 1,498.88 as the monthly payment, with 539,595.47 paid in total and 289,595.47 of that being interest across 360 payments — a reminder that the rate and term matter more than the sticker price. Typing 18000, 7 and 5 then shows an instalment of 356.42, total paid of 21,385.29 and 3,385.29 in interest over 60 payments. Shortening the mortgage term raises its instalment while cutting the total interest, which the Total paid row makes easy to check.",
    tips: [
      "The rate is annual and the term is years, so a 24-month offer must be entered as 2 — typing 24 would calculate a 24-year loan.",
      "The formula assumes one fixed rate for the whole term, so a variable-rate offer is only an estimate; try two or three rates to see the range of outcomes.",
      "The loan amount is unit-agnostic: the tool never adds a currency symbol or converts between currencies, so label the figures yourself before pasting them into a document.",
      "A longer term always lowers the payment and raises total interest; compare the Total paid row, not just the monthly figure, when judging two offers.",
    ],
    privacy: [
      "The three numbers stay in the page: the calculation is plain JavaScript in the tab, so no request carries your loan amount or rate to a server.",
      "No input is saved between visits; reloading clears the fields back to 200000, 5.5 and 20.",
      "Once loaded, the page is cached by the service worker and keeps calculating with the network disconnected.",
      "The output is a maths result, not financial advice; fees, insurance and early-repayment rules vary by lender and sit outside this formula.",
    ],
    faqs: [
      [
        "Does this include fees, taxes or insurance?",
        "No. The calculator only knows principal, annual rate and term. Arrangement fees, mortgage insurance, property tax and payment protection sit outside the formula; add them to the amount you borrow or compute them separately to see their real effect on the monthly cost.",
      ],
      [
        "Why is my bank's quote a few cents different?",
        "Lenders round the interest rate, the instalment or both at different stages and may use actual days in each month rather than a fixed monthly rate. The formula here divides the annual rate by twelve and rounds the term to whole months, so differences of a few cents are expected.",
      ],
      [
        "Can I enter a term in months?",
        "Not directly. The field is labeled Term (years), and the code multiplies it by twelve and rounds to the nearest whole month. A 30-month loan is 2.5 years, which produces 30 payments; an 18-month loan is 1.5 years. Fractions are accepted, so there is no rounding by hand.",
      ],
      [
        "What happens with a 0% interest loan?",
        "It still works. When the rate is zero the code skips the annuity formula and divides the loan amount by the number of payments, so 12000 over 2 years returns a monthly payment of 500, a total paid equal to the amount borrowed and zero interest.",
      ],
    ],
  },

  "bmi-calculator": {
    intro:
      "Enter weight in kilograms and height in centimetres and this page divides the weight by the square of the height in metres, returning the Body Mass Index that clinics and fitness apps use as a rough screening number. The result panel shows the raw quotient, a one-decimal version in the table, and the band it falls into: Underweight below 18.5, Normal weight below 25, Overweight below 30, and Obesity at 30 or above. It reads metric figures only, so pounds and feet have to be converted first — the site's lbs-to-kg and inches-to-cm pages do that. The formula is the same one used in population screening, with no adjustment for age, sex, muscle mass or body composition, which is why the output is best treated as a conversation starter rather than a diagnosis.",
    bullets: [
      "Metric-only inputs labelled Weight (kg) and Height (cm), with defaults of 70 and 175 so a working example is on screen at load.",
      "Returns the unrounded BMI (for example 22.85714286) alongside a one-decimal value and a plain-English category.",
      "Category thresholds match the standard adult cut-offs: 18.5 for underweight, 25 for normal weight and 30 for obesity.",
      "Live recalculation on each keystroke; leaving a field empty shows the fill-in prompt rather than guessing a value.",
      "Height is converted to metres inside the formula, so there is no need to divide by 100 before typing it.",
    ],
    steps: [
      "Type your weight in kilograms into Weight (kg).",
      "Type your height in centimetres into Height (cm) — not metres and not feet.",
      "Read the BMI number above the table; its one-decimal value and category appear in the rows underneath.",
      "Use the category label as the quick interpretation: Underweight, Normal weight, Overweight or Obesity.",
      "Check the units first: if your scale reads pounds or your tape reads feet, convert to kg and cm with the companion converters.",
      "Change one field to see how a different weight moves the band; nothing is stored when you close the page.",
    ],
    example:
      "Suppose someone weighs 82 kg and stands 178 cm tall. Entering 82 and 178 gives a BMI of 25.88057064, listed as 25.9 in the table with the category Overweight — just above the 25 line that separates normal weight from overweight. Dropping about three kilograms, to 79 kg at the same height, brings the figure to 24.9 and the label back to Normal weight. Because height is squared in the denominator, a small change in height moves the number more than the same change in weight: adding 5 cm at the same 82 kg pulls the BMI down to about 24.5.",
    tips: [
      "Convert imperial measurements before you start: there are no feet and inches fields, and typing 5 and 10 would be read as 5 kg and 10 cm.",
      "The large number runs to ten significant digits, which makes small differences visible, but the one-decimal row is the figure a clinic would record.",
      "Children, athletes and pregnant people need different assessments; this page applies the adult cut-offs only.",
      "Waist circumference or body-fat percentage tells you more about health than BMI alone, especially where muscle mass is high.",
    ],
    privacy: [
      "Weight and height are typed into the tab and used only for the arithmetic; no request sends them anywhere.",
      "The inputs live in memory and reset to 70 kg and 175 cm on reload — there is no saved profile, history or account.",
      "Once loaded, the page is cached by the service worker and works offline, so a piece of health data never touches the network.",
    ],
    faqs: [
      [
        "Can I use pounds and feet?",
        "Not on this page. The fields only accept kilograms and centimetres, despite the general description mentioning imperial units. Convert your weight with the lbs to kg tool and your height with inches to cm — a five foot ten height becomes about 178 cm — then type both figures here.",
      ],
      [
        "Why does the BMI differ from my doctor's figure?",
        "Clinicians may use the same formula but round to a different number of decimals, measure height with a stadiometer, or apply age-specific charts. The result here is weight divided by height in metres squared, so any difference should be less than a tenth of a point unless the measurements themselves differ.",
      ],
      [
        "Is obesity a single category here?",
        "Yes. Once the BMI reaches 30 the label reads Obesity, with no split into class one, two or three. The tool is deliberately simple: four bands, one number and no advice attached — use the band as a rough signal to discuss specifics with a health professional.",
      ],
      [
        "Does it account for muscle mass?",
        "No. BMI cannot distinguish muscle from fat, so a muscular person can read as overweight while someone carrying little muscle can look normal. The calculator applies the standard weight-over-height-squared formula only; treat it as a screening starting point, not a body composition analysis.",
      ],
    ],
  },

  "password-generator": {
    intro:
      "This page builds passwords from the browser's cryptographic random number generator, crypto.getRandomValues, and draws a fresh buffer for every generation so two clicks never repeat the same sequence. Pick a length between 4 and 128 characters, with 16 as the default, and tick the character sets you want: uppercase letters, lowercase letters, digits and symbols. The pools are trimmed on purpose — capitals omit I and O, lowercase omits l, and digits omit 0 and 1 — so the result is easier to read aloud or copy from a screen. Every selected set is guaranteed at least one character, and the finished string appears in a plain text box with Copy and Download buttons. A strength badge grades the combination from Weak to Very strong using length multiplied by the number of selected sets.",
    bullets: [
      "Built on crypto.getRandomValues rather than Math.random; each generation draws new random values and shuffles the result.",
      "Length can be set from 4 to 128 characters; out-of-range entries are clamped and the default is 16.",
      "Four independent character sets — Uppercase A–Z, Lowercase a–z, Numbers 0–9 and Symbols !@#$ — with ambiguous characters removed.",
      "Guarantees at least one character from each ticked set before shuffling, so a symbol is never accidentally left out.",
      "The strength badge scores length multiplied by selected sets: 50 or more is Very strong, 30 Strong, 16 Okay, below that Weak.",
    ],
    steps: [
      "Set Password length; 16 is the default and the field accepts 4 to 128.",
      "Tick or untick Uppercase A–Z, Lowercase a–z, Numbers 0–9 and Symbols !@#$ — at least one set must stay selected.",
      "The Generated password box fills immediately; press Generate new password for a fresh draw with the same settings.",
      "Copy the password to the clipboard or use Download to save it as password.txt.",
      "Read the Strength badge beside the button to confirm the current settings are not sitting at Weak or Okay.",
      "Paste the password into your password manager and confirm it arrived intact before closing the tab.",
    ],
    example:
      "A new work account needs a password that will be typed once, because it goes straight into a manager. Setting Password length to 24 with all four boxes ticked gives a score of 96 and a Very strong badge. A typical draw looks like 9vT#kLm2!pQw8xRz@4sBdF6y — uppercase, lowercase, digits and symbols in one string with no O, 0, I, l or 1 to confuse a screenshot. Copy puts it on the clipboard and Download writes password.txt for a shared machine. Lowering the length to 10 with only Uppercase and Numbers checked drops the score to 20 and the badge to Okay, which shows the trade-off the badge is flagging.",
    tips: [
      "The score is length times the number of sets, not a real entropy estimate: 20 lowercase-only characters score 20 (Okay) while 12 characters from all four sets score 48 (Strong).",
      "Turning a checkbox on or off regenerates the password immediately, so finish changing settings before you copy — an old paste will be stale.",
      "There is no password history: once you close or reload the page the generated value is gone, so save it to your manager first.",
      "The symbol pool stops at !@#$%^&*()-_=+[]{};:,.? — if a site rejects one of those characters, untick Symbols and lengthen the password instead of fighting the form.",
    ],
    privacy: [
      "Generation happens entirely in the tab with the Web Crypto API; no password is sent, logged or stored on any server.",
      "The output box is plain text in the page; copying uses the clipboard API and downloading writes password.txt locally.",
      "There is no history, no account and no telemetry — reloading erases the password permanently.",
      "Anyone who can see the screen can read the box, so generate at the moment of use and paste straight into your manager.",
    ],
    faqs: [
      [
        "Is the password sent anywhere?",
        "No. The random values come from crypto.getRandomValues in your browser, the characters are assembled in local JavaScript, and the result is written into the text box on the same page. There is no upload step and no account, so the password only exists on your screen until you copy it.",
      ],
      [
        "Can I use my own character sets?",
        "Not in this tool. The four checkboxes are fixed: uppercase, lowercase, numbers and symbols. Turning off Symbols leaves alphanumerics, turning off Uppercase produces lowercase plus digits, and so on. For an exact allowed-character list, generate here and replace any character the site rejects.",
      ],
      [
        "Why are some letters missing from the alphabet?",
        "The pools deliberately leave out look-alike characters: capital I and O, lowercase l, and digits 0 and 1. That makes the password easier to read from a screen or write down without ambiguity, and it costs almost nothing in strength because the pool is still large.",
      ],
      [
        "Is the Strength badge a real entropy measure?",
        "No. It multiplies the length by the number of selected sets, so a 16-character password using all four is labeled Very strong. It cannot know whether a generated string happens to be guessable. For an entropy-based estimate, use the Password Strength Checker in the same category.",
      ],
    ],
  },

  "qr-code-generator": {
    intro:
      "Type any text or web address into the Text or URL box and this page draws a scannable QR code on an in-browser canvas, updating as you type. You choose the output size — 256, 512 or 1024 pixels square — and the error correction level, from Low (7%) through Medium (15%) and Quartile (25%) up to High (30%), which controls how much of the pattern can be damaged before a scanner fails. The code is rendered with a fixed four-module quiet zone on a white background, with dark modules in #0a0e1c, and the status line beside the Download PNG button reports the pixel dimensions and the number of modules in the finished matrix. The encoding library is bundled with the site rather than fetched from a third-party CDN, and the PNG is produced by the canvas itself, so the link or text you encode never leaves the page.",
    bullets: [
      "Live preview: the canvas redraws on every keystroke, with a badge showing the chosen size in pixels and the module count.",
      "Three output sizes — 256 × 256 px, 512 × 512 px and 1024 × 1024 px — drawn onto the same canvas.",
      "Four error correction settings: Medium (15%) is the default, alongside Low (7%), Quartile (25%) and High (30%).",
      "Always includes a four-module white quiet zone and a white background, which scanners need to lock onto.",
      "Download PNG saves the exact canvas as qr-code.png at the size you selected; nothing is uploaded.",
    ],
    steps: [
      "Type or paste the destination into the Text or URL box; it starts with https://example.com as a sample.",
      "Pick the pixel size from the Image size menu: 256 × 256 px, 512 × 512 px or 1024 × 1024 px.",
      "Choose an Error correction level — Medium (15%) suits most links, High (30%) if the print may get scuffed.",
      "Check the badge next to Download PNG: it reads the pixel size and module count once the code renders.",
      "Scan the on-screen code with a phone before downloading to confirm it resolves to the right text.",
      "Press Download PNG to save qr-code.png to your device.",
    ],
    example:
      "A café wants a QR code on a table card that opens its menu page, around 60 characters long. Pasting the URL with Image size set to 512 × 512 px and Error correction left on Medium (15%) redraws the canvas immediately, and the badge confirms a 512 × 512 px code together with its module count. Download PNG produces qr-code.png, which the print shop can drop into a card about five centimetres wide. Raising error correction to High (30%) adds modules to the pattern, so the same URL becomes denser — worth it for a printed card that might get coffee on it.",
    tips: [
      "The tool does not build special payload formats; for Wi-Fi sharing, type the raw WIFI:T:WPA;S:network;P:password;; string yourself and check it with a phone camera.",
      "Error correction High adds redundancy but packs the same text into more modules, so each module gets smaller on paper — pick it for damaged surfaces, not for very long URLs.",
      "Keep encoded text short: past a certain length the badge replaces the code with a message that the text is too long for a QR code.",
      "For print, choose 1024 × 1024 px and test the printed size with a real scanner; tight crops can eat into the quiet zone and break scanning.",
    ],
    privacy: [
      "The library is loaded from the site's own assets/vendor/qrcode.js, not a third-party script, and the encoding runs locally on the canvas.",
      "Any URL, token or contact detail you type stays in the tab; no request carries it to a server.",
      "The downloaded file is generated by canvas.toBlob as qr-code.png — a local image, not a hosted link.",
    ],
    faqs: [
      [
        "Can I put a logo in the middle?",
        "No. The generator draws the plain module grid with a white quiet zone and solid dark modules; there is no image overlay, colour picker or style option. With Error correction set to High (30%) the printed code can survive some damage, but this page will not add your logo for you.",
      ],
      [
        "Why does the status say the text is too long?",
        "QR codes have a capacity that depends on the error correction level, and the bundled encoder signals when a string will not fit. Shorten the URL, or drop Error correction from High to Medium or Low to fit more characters into the same symbol.",
      ],
      [
        "What does Error correction actually change?",
        "It sets how much of the pattern can be covered or damaged while staying readable: Low tolerates about 7%, Medium about 15%, Quartile about 25% and High about 30%. Higher levels also add modules, making the code denser, which is why Medium is the default for ordinary links.",
      ],
      [
        "Can I get an SVG or a different file type?",
        "Only PNG is offered. The download button converts the canvas to a PNG blob named qr-code.png at whichever of the 256, 512 or 1024 pixel sizes you chose. For print, the 1024 option gives enough pixels for a small poster; an SVG would need a different tool.",
      ],
    ],
  },

  "kg-to-lbs": {
    intro:
      "Kilograms to pounds, done in a single field. Type a weight in kilograms into the box labeled Kilogram → Pound and the page multiplies it by one divided by 0.453592 — the pound factor stored in the site's weight table — and prints the answer in pounds the moment you type. The result box repeats the equation underneath in the form 80 Kilogram = 176.3699536 Pound, so you can see both the answer and what was converted. Values are displayed with up to ten significant digits and a maximum of eight decimal places, with thousands separators, and an empty field prompts you to enter a value. There is no swap button on this page: the reverse direction lives on the lbs-to-kg page, while the general Weight Converter adds grams, ounces, stone and metric tons.",
    bullets: [
      "Single numeric field with a default of 1, so the page shows the conversion factor straight away.",
      "Converts with a pound of 0.453592 kilograms, producing 2.20462442 pounds for 1 kilogram.",
      "Shows the full equation under the result, for example 80 Kilogram = 176.3699536 Pound.",
      "Output is rounded to ten significant digits with at most eight decimal places and comma grouping.",
      "Updates on every keystroke and shows Enter a value to convert when the field is empty.",
    ],
    steps: [
      "Click the Kilogram → Pound field, which starts at 1.",
      "Type the weight in kilograms, using a decimal point for fractions such as 72.5.",
      "Read the large pound figure below the field.",
      "Check the smaller line underneath, which repeats the input and the equal sign in pounds.",
      "Clear the field with backspace to see the prompt, or overwrite it with the next weight.",
      "For pounds to kilograms, switch to the lbs-to-kg tool; for other units open the Weight Converter.",
    ],
    example:
      "The field default of 1 kilogram already shows 2.20462442 pounds. Enter 70 and the result becomes 154.3237094 pounds, matching the factor many people keep in their head. A checked bag at 23 kg comes out as 50.70636166 pounds, right above the 50-pound allowance some carriers advertise — the kind of comparison this page is handy for. Because the result is calculated live, you can try successive weights and watch the pound figure move until it lands on the value you need for a label or a form.",
    tips: [
      "The factor used is 0.453592, one digit shorter than the exact international definition of 0.45359237 kg per pound; at a few hundred kilograms the difference stays in the seventh decimal place, so it does not matter for shipping or gym use.",
      "The field is a number input, so browsers reject group separators like 1,000; type 1000 or 1000.5 and let the result add its own commas.",
      "Negative numbers are accepted and converted as-is — the tool does not treat weight as a positive-only quantity.",
      "There is no copy button on this page; select the result text or retype the figure from the equation line.",
    ],
    privacy: [
      "The conversion is a single multiplication in the page; the weight you type is never transmitted.",
      "Nothing about your entries is saved, and a reload returns the field to 1.",
      "The page is cached by the service worker and keeps converting with no network connection.",
    ],
    faqs: [
      [
        "How many pounds is a kilogram?",
        "This page multiplies by 1 divided by 0.453592, so one kilogram shows as 2.20462442 pounds. That is the site's stored pound value; the exact definition of the international pound is 0.45359237 kg, which gives 2.20462262. For everyday weights the gap is negligible, far smaller than the accuracy of a bathroom scale.",
      ],
      [
        "Can I convert pounds back to kilograms here?",
        "No. This page is one-way: there is no swap control and the unit pair is fixed as Kilogram to Pound. Use the lbs to kg tool for the reverse direction, or the general Weight Converter, which has From and To menus plus a Swap units button for grams, ounces or stone.",
      ],
      [
        "Why does the result have so many decimals?",
        "Results are shown to ten significant digits with up to eight decimals rather than rounded to a fixed number of places. That is useful for checking the arithmetic, but when you copy a figure into a document, round to the precision you actually need, such as one decimal for a body weight.",
      ],
      [
        "Does the field accept values with commas?",
        "It is a number input, and browsers reject group separators like 1,000 in such fields; type 1000 or 1000.5 and the result adds comma grouping itself. Keyboards that produce a decimal comma may also be rejected, so use a dot for the fractional part.",
      ],
    ],
  },
};
