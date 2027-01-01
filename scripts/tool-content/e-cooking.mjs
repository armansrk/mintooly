export default {
  'recipe-scaler': {
    intro:
      "This page rescales a plain-text ingredient list by the ratio of new servings to original servings. Each line is read from the left: a leading quantity (a decimal such as 2.5, a fraction like 1/2, a mixed number like 1 1/2, a unicode fraction such as ½, or a range like 2-3) is multiplied by the scale factor, rounded to three decimals and written back in decimal form; everything after that quantity, and any line that does not begin with a number, is copied through unchanged. The result panel shows the factor itself, how many lines were scaled, and an output box you can copy into a recipe file. There are no hidden assumptions about density, units or serving sizes — the arithmetic is the same for cups, grams or eggs.",
    bullets: [
      "Accepts decimals, fractions (1/2), mixed numbers (1 1/2), unicode fractions (½, ¼, ¾, ⅓, ⅔, ⅛) and ranges such as 2-3, scaling both ends of a range.",
      "Output quantities are always decimals rounded to three places, so 1/2 tsp scaled by 1.5 becomes 0.75 tsp rather than an approximation in spoons.",
      "Lines with no leading number, such as \"Salt to taste\" or \"Bananas, sliced\", are passed through untouched and counted separately.",
      "The summary table lists both serving counts, the exact factor, lines scaled and lines left unchanged, so you can sanity-check the whole list at a glance.",
      "The scaled list appears in a read-only output box with Copy and Download buttons; nothing is sent anywhere.",
    ],
    steps: [
      "Paste or type your ingredients into the Ingredient list box, one per line, with the quantity first (for example 2 cups flour or 1/2 tsp salt).",
      "Enter the number of servings the recipe was written for in Original servings.",
      "Enter the number of servings you want in New servings; the factor is calculated as new ÷ original.",
      "Read the factor above the summary table and check the Lines scaled count matches the number of ingredients you expected.",
      "Copy the text from the Scaled ingredients box with the Copy button, or download it as a text file.",
      "If a line was left unchanged by mistake, make sure the quantity is at the start of the line and uses digits, a slash or a fraction character.",
    ],
    example:
      "A cake recipe for 4 servings lists 2 cups flour, 1/2 tsp salt, 3 eggs and 1 1/2 cups milk. Typing those four lines with original servings 4 and new servings 6 gives a factor of 1.5 and the output 3 cups flour, 0.75 tsp salt, 4.5 eggs and 2.25 cups milk. Changing the target to 2 servings halves everything to 1 cup flour, 0.25 tsp salt, 1.5 eggs and 0.75 cups milk. Adding a line like 2-3 cloves garlic scales it to 3-4.5 cloves at 1.5×, while a line such as Salt to taste stays exactly as written.",
    tips: [
      "Keep the unit next to the number (2 cups, not cups 2) so the scaler reads the quantity and preserves the rest of the line intact.",
      "Fractions in the output are decimals; if you weigh ingredients, put the bowl on the scale and use the decimal figures directly instead of converting back to cups.",
      "Egg counts can come out fractional (4.5 eggs); beat the scaled eggs and weigh or measure the portion if you need an exact half.",
      "Check the factor before starting: going from 6 servings to 4 gives 0.667×, so quantities are rounded to three decimals and pan size or cooking time may need adjusting too.",
    ],
    privacy: [
      "The ingredient list is processed by JavaScript in the current tab and is never transmitted to a server.",
      "Nothing is stored between visits; reloading the page restores the sample ingredients and serving numbers.",
      "The page and its script are cached by the service worker after the first visit, so scaling works with no connection.",
      "The output stays in a local textarea you can copy; no recipe is saved to an account or a clipboard you did not request.",
    ],
    faqs: [
      [
        "How are fractions like 1/3 handled in the output?",
        "They are converted to decimals first and then multiplied. For example 1/3 cup at a 2.5× factor is 0.8333…, which rounds to 0.833 cup. That keeps every output number easy to read on a digital scale and makes the rounding rule identical for every line.",
      ],
      [
        "Why did my line stay unchanged?",
        "The scaler only changes a quantity at the very start of a line. \"Salt to taste\", \"A pinch of pepper\" and a line starting with a word are left alone. Put the number first, as in \"1 pinch pepper\", if you want it scaled.",
      ],
      [
        "Does it handle ranges such as 2-3 cloves?",
        "Yes. If a hyphen or en dash follows the first quantity and another quantity follows the dash, both ends are multiplied by the same factor and joined with a plain hyphen. So 2-3 cloves at 1.5× becomes 3-4.5 cloves.",
      ],
      [
        "Are the results rounded or exact?",
        "Every quantity is multiplied in full precision and then rounded to three decimals. That avoids long floating-point tails like 0.30000000000000004 while keeping enough precision for grams and millilitres.",
      ],
      [
        "Can I scale by an ingredient instead of servings?",
        "Not directly, but you can type the equivalent serving figure: scaling from 4 to 6 servings is the same as multiplying by 1.5, and going from 6 back to 4 is 0.667.",
      ],
    ],
  },

  'cooking-converter': {
    intro:
      "This converter translates a measured amount of a specific kitchen ingredient between volume units (cups, tablespoons, teaspoons, millilitres and US fluid ounces) and mass units (grams and ounces). Volume units are tied to the US customary cup of 236.588 ml, with 16 tablespoons, 48 teaspoons and 8 fluid ounces in a cup; mass uses the international ounce of 28.349523125 g. Cross conversions between mass and volume go through the ingredient's grams-per-cup value — 125 g for all-purpose flour, 200 g for granulated sugar, 216 g for olive oil and so on — so the answer depends on what you are measuring. Both the gram and millilitre equivalents are always shown, along with the density used.",
    bullets: [
      "Twelve ingredient presets with tested grams-per-cup figures: flour 125, granulated sugar 200, brown sugar 220, butter 227, water 237, milk 244, rolled oats 90, uncooked rice 185, honey 340, cocoa powder 85, table salt 288 and olive oil 216.",
      "Converts any direction: volume to volume, mass to mass, volume to mass and mass to volume, all in one step.",
      "Shows the converted value to two decimals, plus the same amount in grams and millilitres so you can check a scale reading against a cup measure.",
      "Uses 236.588 ml per US cup, 16 tablespoons, 48 teaspoons and 8 fluid ounces, so spoon and cup figures stay consistent with each other.",
      "Treats grams and millilitres of water as equal only through water's 237 g/cup entry, which matches the kitchen convention that 1 ml of water weighs 1 g.",
    ],
    steps: [
      "Choose the ingredient you are measuring in the Ingredient list; this sets the grams per cup used for mass-to-volume conversions.",
      "Type the amount you have in Value.",
      "Pick the unit the amount is in with From unit, and the unit you want with To unit.",
      "Read the large result, then check the In grams and In milliliters rows for the full picture.",
      "Change the ingredient if you are measuring something different — the same cup of flour and honey differ by nearly three times in weight.",
      "Copy the figure you need by hand; the tool updates as soon as any field changes.",
    ],
    example:
      "A recipe calls for 1 cup of all-purpose flour but your scale is in grams. Choosing All-purpose flour, value 1, From unit Cups and To unit Grams gives 125.00 g, with 236.59 ml in the milliliters row. Switching the ingredient to Granulated sugar and converting 250 g to cups gives 1.25 cups, which is 250.00 g and 295.74 ml. Two tablespoons of olive oil converts to 27.00 g because 2 tablespoons is 29.5735 ml and olive oil is 216 g per cup — a weight a digital scale can actually read.",
    tips: [
      "Flour is the most compressible ingredient in the list: spoon it into the cup and level it if you are relying on the 125 g figure, or weigh it directly.",
      "For sticky ingredients like honey, a cup is closer to 340 g — if the result surprises you, check the Ingredient select before blaming the maths.",
      "Spoon measures are volume units, not mass units: 1 tablespoon of flour is about 7.8 g, which is why the tool routes it through the cup density.",
      "When a recipe gives grams, trust the scale and use this converter only to sanity-check what a cup measure would hold.",
    ],
    privacy: [
      "The ingredient, amount and units stay in the browser tab; no request is made to convert them.",
      "Nothing is saved or logged, and reloading the page resets the selection to All-purpose flour, 1 cup to grams.",
      "The page works offline after the first visit because the scripts are cached by the site's service worker.",
      "The densities are constants in the page's own script, not fetched from a database or third party.",
    ],
    faqs: [
      [
        "Are these cups US or metric?",
        "The volume units are US customary: one cup is 236.588 ml, a tablespoon is one sixteenth of a cup and a teaspoon is one forty-eighth. A 250 ml metric cup is about 5.7% larger, so a metric cup of flour weighs closer to 132 g.",
      ],
      [
        "Why does the ingredient matter?",
        "A cup is a volume, while a gram is a mass, so the conversion needs the ingredient's density. One cup of honey weighs 340 g while one cup of cocoa powder weighs 85 g. Only same-category conversions (volume to volume or mass to mass) are independent of the ingredient.",
      ],
      [
        "Why is one cup of water 237 g while the cup is 236.588 ml?",
        "Water weighs 1 g per ml, so a 236.588 ml cup holds 236.588 g of water. The table rounds that to 237 g for the kitchen, which is the rounded density text you will also see on most recipe sites.",
      ],
      [
        "Can I convert ounces to tablespoons?",
        "Yes. Ounces are treated as mass (28.349523125 g each) and tablespoons as volume (14.78675 ml each), so the tool converts ounces of the chosen ingredient into grams, then into millilitres, then into tablespoons.",
      ],
      [
        "Does it handle very small amounts accurately?",
        "Yes: a teaspoon of table salt converts to 6 g and a sixteenth of a teaspoon converts cleanly through the same chain. The result is rounded to two decimals for display only; the calculation itself is unrounded.",
      ],
    ],
  },

  'oven-temperature-converter': {
    intro:
      "This converter takes one oven temperature or gas mark and returns the same heat in every scale a recipe might use: conventional °C, fan (convection) °C, °F and the nearest gas mark. Conventional and fan settings are related by the usual rule that a fan oven runs about 20 °C cooler, so fan °C equals conventional °C minus 20. Fahrenheit is calculated exactly as °C × 9/5 + 32. The gas mark is chosen by picking the closest standard mark from 1 = 140 °C up to 9 = 240 °C, using the classic dial table (275 °F, 300 °F, up to 475 °F). Results are rounded to whole degrees, which is the precision oven dials actually offer.",
    bullets: [
      "Handles four input scales: conventional °C, fan °C, °F and gas marks 1–9.",
      "Returns conventional °C, fan °C, °F and the nearest gas mark together in a four-row table.",
      "Fan temperature is always conventional minus 20 °C; Fahrenheit is exact °C × 9/5 + 32, rounded to the nearest degree.",
      "The gas mark table uses the standard dial values: 1 = 140 °C, 2 = 150, 3 = 160, 4 = 180, 5 = 190, 6 = 200, 7 = 220, 8 = 230, 9 = 240.",
      "Out-of-range gas marks (below 1 or above 9) show the fill-in prompt instead of a nonsense result.",
    ],
    steps: [
      "Type the temperature or gas mark in Temperature or gas mark.",
      "Choose which scale the number is in with Unit — for example Gas mark (1–9) when a British recipe says \"gas 4\".",
      "Read the large line: it shows the equivalent conventional °C.",
      "Check the table for fan °C, °F and the nearest gas mark with its dial temperatures.",
      "To convert backwards, change Unit and type the new figure; the panel updates on every keystroke.",
      "Round only at the end: the tool shows whole degrees, so trust the table for the scale you need rather than rounding twice.",
    ],
    example:
      "A recipe says 180 °C conventional. With the default 180 and Unit set to °C (conventional), the panel shows 180 °C conventional, 356 °F, fan 160 °C and gas mark 4 (180 °C / 350 °F). If the recipe is written for a fan oven at 200 °C, choosing °C (fan) and typing 200 returns 220 °C conventional, 428 °F and gas mark 7. Typing 400 with °F selected gives 204 °C conventional, fan 184 °C and gas mark 6, while selecting Gas mark and typing 5 returns 190 °C conventional and 374 °F.",
    tips: [
      "Fan ovens brown faster, so some bakers drop the temperature by 20 °C without converting at all — this tool shows both sides of that adjustment.",
      "Gas marks describe a dial position, not an exact temperature; the °C and °F rows are the mathematically exact figures for the number you typed.",
      "For values halfway between two marks, the nearest gas mark picks the lower setting; when in doubt, check the table rather than the headline.",
      "When converting from Fahrenheit, the result is often a fraction (350 °F is 176.7 °C); the tool rounds to whole degrees, so set the dial to the nearest marked step.",
    ],
    privacy: [
      "The temperature is converted with arithmetic in the page; nothing is sent over the network.",
      "No history is kept between visits and reloading clears the inputs back to 180 °C conventional.",
      "The converter is part of the cached app shell and keeps working offline after the first load.",
      "The gas-mark table is embedded in the script, so no lookup request is made when you change units.",
    ],
    faqs: [
      [
        "Why is 180 °C shown as 356 °F and not 350 °F?",
        "350 °F is the rounded figure printed in gas-mark tables and oven dials. The exact conversion of 180 °C is 356 °F; the gas mark row lists the dial value (350 °F) for gas mark 4 so both the mathematical answer and the oven dial are visible.",
      ],
      [
        "How do I convert a fan recipe to a conventional oven?",
        "Add 20 °C. Enter the fan temperature with Unit set to °C (fan), and the first row of the table gives the conventional setting; the tool also shows the Fahrenheit value and closest gas mark for that temperature.",
      ],
      [
        "Is the gas mark mapping the same on every cooker?",
        "The mapping used here is the common one for UK and European gas ovens: 1 = 140 °C, 4 = 180 °C, 9 = 240 °C. Older or commercial ovens can differ by a few degrees, so check your manual if a bake is borderline.",
      ],
      [
        "What happens if I type a gas mark outside 1–9?",
        "The converter shows the fill-in prompt instead of guessing. Gas marks only exist from 1 to 9 on standard dials; convert the temperature directly from °C or °F instead.",
      ],
    ],
  },

  'baking-pan-converter': {
    intro:
      "This page compares two baking pans by their top area so you can rescale a recipe for a different tin. Choose the shape and size of the pan the recipe was written for (the original pan) and the pan you want to use (the new pan), and the tool works out each area in square centimetres and square inches. The scale factor is simply the new area divided by the original area, and the batter row turns it into a percentage of the recipe. Round pans use π × (diameter ÷ 2)², square pans use width², and rectangular and loaf pans use width × length. A depth row flags when the shapes assume different tin depths, which changes baking time as well as volume.",
    bullets: [
      "Supports round, square, rectangular and loaf shapes, with results shown in cm² and in² whichever unit you type in.",
      "Presets fill the original pan fields with common tins: 8-inch round, 9-inch round, 9x13 inch, 9x5 inch loaf, 8x8 inch square, 20 cm round, 20x20 cm square and 23x33 cm.",
      "Returns the scale factor, the share of the original batter to use as a percentage, and the area of both pans to two decimals.",
      "Flags depth differences because a standard loaf tin is taken as 8 cm deep against 5 cm for round, square and rectangular tins.",
      "Accepts fractional or metric dimensions and ignores the length field for round and square shapes.",
    ],
    steps: [
      "Pick a preset in Original pan preset, or set Original pan shape and the width and length yourself. The preset also switches the Dimension unit.",
      "Enter the pan the recipe was written for in the Original fields; for round pans the width is the diameter.",
      "Set New pan shape and the new pan's width and length.",
      "Read the scale factor and the % of the original recipe line to know how much batter to mix.",
      "Check the Depth row: if it says the depths differ, expect a different baking time and check early.",
      "To compare another tin, just edit the new pan fields — the result updates immediately.",
    ],
    example:
      "A recipe uses a 20 cm round tin and you want to bake it in a 23 cm round tin. With both shapes set to Round, the original area is 314.16 cm² (48.69 in²) and the new area is 415.48 cm² (64.40 in²), giving a scale factor of 1.323× or 132.3% of the recipe. Selecting the 9x13 inch preset and comparing it with an 8x8 inch square shows how much more a rectangular tin holds. A round 20 cm tin to a 9x5 inch loaf shows the Depth row changing from \"Same depth (5 cm both)\" to \"Differs: 5 cm → 8 cm\".",
    tips: [
      "Match area first and depth second: a deeper tin with the same area may need a longer, slower bake.",
      "For a rectangular tin, measure the inside top dimensions rather than the outside, since pan walls are about a centimetre thick.",
      "A 9x13 inch tin and two 8-inch round tins are roughly equivalent in area, so a layer-cake recipe can often be split between them.",
      "When the factor is above about 1.5, split the batter between two pans rather than filling one very deep tin — the centre will cook unevenly.",
    ],
    privacy: [
      "All pan arithmetic runs in the browser; no dimensions are sent to any server.",
      "Entering your pan sizes does not create a profile or save anything between visits.",
      "The tool loads as part of the static site and remains usable offline once cached.",
      "The preset measurements are plain values in the script, not fetched remotely.",
    ],
    faqs: [
      [
        "How is the scale factor calculated?",
        "It is the new pan's area divided by the original pan's area. Area is π × radius² for round pans, width² for squares and width × length for rectangles and loaves, with inches converted to centimetres (1 in = 2.54 cm) before the comparison.",
      ],
      [
        "Does the shape matter if the areas are equal?",
        "Yes, a little. A thin, wide rectangle bakes faster at the edges than a tall round tin. The area ratio gets the batter quantity right, and the depth row warns you when the typical tin depths differ.",
      ],
      [
        "Why does the loaf tin show a different depth?",
        "Standard loaf tins are about 8 cm deep while round, square and rectangular cake tins are taken as 5 cm. The output keeps the area maths untouched and reports the depth separately so you know to adjust the time, not the batter.",
      ],
      [
        "Which dimensions do I enter for a round pan?",
        "The inside diameter goes in the width field. The length field is ignored for round and square shapes, so it does not matter what is left there.",
      ],
      [
        "Can I use the tool for free-form pan sizes?",
        "Choose the closest shape and type the inside width and length. Any size in centimetres or inches works; the unit selector applies to all four dimension fields at once.",
      ],
    ],
  },

  'coffee-ratio-calculator': {
    intro:
      "This calculator turns a brew ratio into the exact weights for a cup of coffee. A ratio of 1:15 means one part coffee grounds to fifteen parts water by weight, so the page divides or multiplies by the ratio depending on whether you typed the water or the coffee. It works out coffee grams, water grams (treated as 1 g per ml), total brew weight and how many 240 ml cups that makes. Presets set the ratio field for espresso (1:2), strong (1:12), a standard pour-over (1:15), a mild cup (1:17) and cold brew (1:8); choosing Custom lets you type any ratio you like, and editing the ratio at any time recalculates instantly.",
    bullets: [
      "Two directions in one field: enter water to get coffee, or coffee to get water, using the I know the selector.",
      "Five presets fill the ratio for espresso 1:2, strong 1:12, standard 1:15, mild 1:17 and cold brew 1:8; the ratio stays editable.",
      "Shows coffee grams, water grams, total brew weight in the cup and the equivalent number of 240 ml cups.",
      "Water is assumed to weigh 1 g per ml, so gram and millilitre readings on a scale and a jug line up.",
      "Rejects zero or blank amounts and ratios so no division by zero or empty result appears.",
    ],
    steps: [
      "Pick a Brew style to load its ratio, or choose Custom ratio and type your own in the ratio field.",
      "Choose whether you are entering water or coffee grounds in I know the.",
      "Type the amount you have in Amount (grams).",
      "Read the headline for the coffee weight and the summary line for water, total brew and cups.",
      "Check the table for the ratio used and each quantity on its own row.",
      "To plan a bigger brew, change the amount or pick a different style; nothing needs to be submitted.",
    ],
    example:
      "For a standard pour-over, leave Brew style at Standard (1:15), I know the at Water amount (g) and type 300. The calculator returns 20.0 g coffee, 300.0 g water, a total brew weight of 320.0 g and 1.25 cups of 240 ml. For an espresso, select Espresso (1:2), switch to Coffee grounds (g) and enter 18: the shot uses 36.0 g of water, weighs 54.0 g in total and is 0.15 cups. For cold brew, the 1:8 preset with 100 g of coffee asks for 800.0 g of water, giving 900.0 g of brew and 3.33 cups.",
    tips: [
      "Weigh the coffee and the water rather than using scoops; a level tablespoon of grounds varies by 30–40% depending on the grind and roast.",
      "Espresso ratios are measured against the liquid in the cup: a 1:2 shot from 18 g of coffee should stop at 36 g on the scale.",
      "A ratio of 1:15 to 1:17 is a good starting band for filter coffee; move toward 1:12 for a stronger cup or 1:17 for a lighter one, then adjust the grind.",
      "Cold brew uses a much tighter ratio and a long steep, so do not judge it by the hot-water presets — scale with the Cold brew preset instead.",
    ],
    privacy: [
      "All of the ratio arithmetic happens in the page; no numbers are uploaded or logged.",
      "Your brew settings are not stored between visits, and a reload returns to Standard 1:15 with 300 g of water.",
      "Once loaded, the page is cached by the service worker and keeps working without a network connection.",
      "The preset ratios live in the script itself, so selecting a style makes no request.",
    ],
    faqs: [
      [
        "What does the ratio mean exactly?",
        "The ratio is water weight divided by coffee weight, written as 1:water. A 1:15 ratio means for every gram of coffee you pour 15 grams of water. The calculator multiplies coffee by the second number to get water, or divides water by it to get coffee.",
      ],
      [
        "Why are the water grams and millilitres the same?",
        "One millilitre of water weighs one gram at room temperature, so the tool treats them as interchangeable. That matches typical kitchen scales, which assume 1 g = 1 ml for water; oils and milk are denser and are not covered here.",
      ],
      [
        "How many cups is a brew?",
        "The tool divides the water weight by 240 ml, the size of a standard mug, and rounds to two decimals. A 300 g pour-over is 1.25 cups, while an 18 g espresso with 36 g of water is 0.15 cups because it is a single shot.",
      ],
      [
        "Can I use a custom ratio like 1:16.5?",
        "Yes. Select Custom ratio in Brew style and type the water number in the ratio field. Decimals are accepted, so 16.5 with 330 g of water gives 20.0 g of coffee.",
      ],
      [
        "Why does the Cold brew preset use 1:8 when filter coffee uses 1:15?",
        "Cold brew is brewed with less water per gram of coffee and a long steep in the fridge, then often diluted with water or milk when served. The presets exist precisely so you do not need to remember which ratio belongs to which method.",
      ],
    ],
  },

  'dough-hydration-calculator': {
    intro:
      "This calculator turns a flour weight and baker's percentages into a complete dough formula. Baker's percentages express every ingredient as a share of the total flour, so a 70% hydration dough has 700 g of water for every 1000 g of flour. You enter the flour weight, hydration, salt and yeast percentages and, optionally, the share of flour you build as a preferment; the tool returns water, salt and yeast in grams, the total dough weight and a table of every baker's percentage. When a preferment percentage is set, it also splits out the preferment flour and water, assumed to use the same hydration as the final dough, plus what remains for the final mix.",
    bullets: [
      "Converts flour weight plus hydration, salt and yeast percentages into grams for every ingredient and the total dough weight.",
      "Hydration is water weight as a percentage of total flour weight, the standard baker's convention used in bread recipes.",
      "An optional preferment percentage (0–100%) splits the total flour and water into a preferment portion and the remainder for the final mix.",
      "The table shows each ingredient with its baker's percentage and the preferment rows appear only when a preferment is used.",
      "Handles fractional percentages, so 72.5% hydration or 1.8% salt work as easily as whole numbers.",
    ],
    steps: [
      "Enter the total flour weight in grams in Flour weight (g).",
      "Set the Hydration (%) you want, for example 70 for a standard country loaf or 80 for a wet ciabatta-style dough.",
      "Adjust Salt (%) and Yeast (%) to taste; the defaults are 2% salt and 1% instant yeast.",
      "If you are using a poolish, biga or starter, enter how much of the total flour goes into it under Preferment flour (%).",
      "Read the headline for the total dough weight and the first three values of the summary line for water, salt and yeast.",
      "Check the table rows for the preferment amounts and the remaining flour and water when a preferment is set.",
    ],
    example:
      "For a straightforward boule, type 1000 g of flour, 70% hydration, 2% salt and 1% yeast. The calculator gives 700.0 g of water, 20.0 g of salt and 10.0 g of yeast, for a total dough weight of 1730.0 g. For a smaller batch with a poolish, enter 500 g of flour, 75% hydration, 2.5% salt, 0.5% yeast and 20% preferment: the output is 375.0 g water, 12.5 g salt, 2.5 g yeast and 890.0 g total dough, with 100.0 g of preferment flour and 75.0 g of preferment water leaving 400.0 g of flour and 300.0 g of water for the final mix.",
    tips: [
      "Hydration percentages are always based on the flour weight, not on the total dough, so do not recalculate them from the final weight.",
      "New flour absorbs water differently: start two or three percentage points below the target hydration, then add water once the dough has rested.",
      "If you keep a starter at 100% hydration, account for its flour and water in the preferment percentage rather than adding it on top of the total.",
      "Salt above about 2.5% slows fermentation noticeably; if you raise it for flavour, expect a longer rise or a little more yeast.",
    ],
    privacy: [
      "The recipe numbers are calculated locally in the page and are never transmitted to a server.",
      "Nothing is saved between sessions; reloading the page restores the 1000 g, 70%, 2% and 1% defaults.",
      "The page is cached for offline use after the first visit, so it keeps working in a kitchen with no signal.",
      "The formula is embedded in the script, so no external service is called when you change a percentage.",
    ],
    faqs: [
      [
        "What is baker's percentage?",
        "Baker's percentage expresses each ingredient as a percentage of the total flour weight. Flour is always 100%, so 70% hydration means 70 g of water per 100 g of flour, regardless of how much dough you are making.",
      ],
      [
        "How does the preferment option work?",
        "It treats the percentage you enter as the share of total flour that goes into the preferment. With 20% on 500 g of flour, 100 g of flour and the matching 75 g of water at 75% hydration are set aside for the preferment, and the remaining 400 g of flour and 300 g of water are left for the final mix.",
      ],
      [
        "Is the preferment used at the same hydration as the final dough?",
        "Yes, the calculator assumes the preferment is at the same hydration as the final dough, which is the common poolish-style assumption in home baking. A stiffer biga or a 100% liquid starter would hold slightly different amounts, so adjust by hand if you use one.",
      ],
      [
        "Does the total dough weight include salt and yeast?",
        "Yes. Total dough is flour plus water plus salt plus yeast. Hydration, salt and yeast percentages themselves are always calculated against the flour weight alone.",
      ],
      [
        "What hydration should I start with?",
        "Around 70% for a standard white loaf, 60–65% for a beginner-friendly dough, 75–80% for open-crumb sourdough or ciabatta, and 55–60% for bagels or pizza with a lower hydration. The default 70% is a good middle ground.",
      ],
    ],
  },
};
