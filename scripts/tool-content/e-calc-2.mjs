export default {
  'vat-calculator': {
    intro:
      'VAT sits either on top of a price or inside it, and this calculator handles both directions from one form. Enter a figure in Amount and the tax rate in VAT rate (%), then pick a Mode: Add VAT (exclusive → inclusive) multiplies the amount by 1 + rate ÷ 100 to give the gross price, while Remove VAT (inclusive → exclusive) divides the amount by that factor to strip the tax back out. The headline number is the gross amount, captioned Price including VAT or Price excluding VAT according to the mode, and the table underneath breaks the figure into Net (excl. VAT), VAT amount and Gross (incl. VAT). Results recalculate on every keystroke, a blank field empties the result box, and the rate is simply whatever you type — no country presets and no currency symbol.',
    bullets: [
      'Both directions in one form: the Mode select offers Add VAT (exclusive → inclusive) and Remove VAT (inclusive → exclusive).',
      'Every answer is split into three labelled rows — Net (excl. VAT), VAT amount and Gross (incl. VAT) — so the tax portion is never hidden.',
      'The caption under the headline changes with the mode: Price including VAT when adding, Price excluding VAT when removing.',
      'Any rate works: type 5, 18, 20 or 27 in VAT rate (%) and the figure is used exactly as entered, with no country presets.',
      'Updates as you type; clearing Amount or VAT rate blanks the result panel instead of leaving a stale figure on screen.',
    ],
    steps: [
      'Open the VAT Calculator: Amount starts at 100, VAT rate (%) at 10 and Mode on Add VAT (exclusive → inclusive).',
      'Type the price you know into Amount — a net price when you are adding VAT, or a VAT-inclusive total when you are removing it.',
      'Set VAT rate (%) to the rate that applies, for example 20 for 20%.',
      'Choose the Mode that matches your starting figure: Add VAT (exclusive → inclusive) or Remove VAT (inclusive → exclusive).',
      'Read the large figure and its caption, then confirm the split in the Net (excl. VAT), VAT amount and Gross (incl. VAT) rows.',
      'Switch Mode back and forth to see both prices without retyping the amount.',
    ],
    example:
      'A market trader pricing a coffee machine knows her wholesale cost of 240 excludes VAT. She leaves Mode on Add VAT (exclusive → inclusive), types 240 in Amount and 20 in VAT rate (%), and reads 288.00 with the caption Price including VAT; the rows confirm Net (excl. VAT) 240.00, VAT amount 48.00 and Gross (incl. VAT) 288.00. Later a customer hands her a receipt showing 1,200.00 with tax already inside and asks how much of it is tax. Switching to Remove VAT (inclusive → exclusive) and entering 1,200 leaves the headline at 1,200.00, captioned Price excluding VAT, while the table shows a net of 1,000.00 and a VAT amount of 200.00 — the familiar one-sixth share at a 20% rate.',
    tips: [
      'Removing VAT is division, not subtraction: taking 20% off a 120 inclusive total gives 96, which is wrong, while the Remove VAT mode divides by 1.2 and returns the correct net of 100.',
      'The rate field is free text, so confirm which rate applies to the product or region before quoting a total — the page holds no country list or reduced-rate presets.',
      'In Remove VAT mode the figure you typed is the gross, so ignore the headline and read the net you want from the Net (excl. VAT) row.',
      'To build a selling price from a cost first, use the Markup Calculator; for reductions off a list price, the Discount Calculator is the better fit.',
    ],
    privacy: [
      'The amount, rate and mode are read and combined inside the page tab; no request carries your prices anywhere, so the VAT split is computed locally.',
      'Nothing is stored between visits — there is no history or saved list, and a reload returns the form to 100, 10 and Add VAT (exclusive → inclusive).',
      'After the first visit the page is cached for offline use, so the same arithmetic keeps working with no connection.',
    ],
    faqs: [
      [
        'How do I add VAT to a price that excludes tax?',
        'Set Mode to Add VAT (exclusive → inclusive), put the net price in Amount and the rate in VAT rate (%). The headline shows the gross price — 240 at 20% reads 288.00 — and the rows list the net, the VAT amount and the gross separately.',
      ],
      [
        'How do I take VAT out of a VAT-inclusive total?',
        'Choose Remove VAT (inclusive → exclusive) and enter the total in Amount. The calculator divides by 1 + rate ÷ 100, so 1,200.00 at 20% breaks down to a 1,000.00 net and a 200.00 VAT amount in the table, while the headline stays at the gross figure you typed.',
      ],
      [
        'Why is removing 20% VAT not the same as subtracting 20%?',
        'Subtracting 20% from a VAT-inclusive figure takes the percentage off the wrong base. Tax was charged on the net, so the inclusive price is 120% of the net; the Remove VAT mode therefore divides by 1.2, turning 120 into 100 rather than 96.',
      ],
      [
        'Can I use this calculator for sales tax or GST?',
        'Yes, the arithmetic is the same: enter the rate your tax uses in VAT rate (%) and pick the mode that matches the figure you hold. The tool has no country presets and adds no currency symbol, so the numbers mean whatever currency you are working in.',
      ],
    ],
  },

  'markup-calculator': {
    intro:
      'Cost-plus pricing in one line: give the Markup Calculator a Cost price and a Markup (%), and it multiplies the cost by markup ÷ 100 to get the profit, then adds that profit back to the cost for the Selling price. The headline number is the Selling price, and the table below repeats it beside the Profit row so you can see how much of the final price is your uplift. The form opens on a ready-made example — Cost price 100 and Markup (%) 30 — and recalculates on every keystroke with no submit button. This is the tool for setting a price from a known cost; if you already have a selling price and want the margin it earns, the Margin Calculator beside it answers that question instead.',
    bullets: [
      'Turns a cost and a target markup into a Selling price, with Profit shown as its own row rather than buried in the total.',
      'Uses the cost-plus formula: profit = Cost price × Markup (%) ÷ 100, selling price = Cost price + profit.',
      'Negative markups work too, so clearance pricing below cost produces a negative Profit row and a Selling price under cost.',
      'Recalculates as you type; clearing either field brings back the fill-in prompt instead of an error message.',
      'The page opens on Cost price 100 and Markup (%) 30, so the result box already reads 130.00 before you touch anything.',
    ],
    steps: [
      'Open the tool: the fields come pre-filled with 100 in Cost price and 30 in Markup (%).',
      'Replace Cost price with what the item costs you — the purchase price or unit cost, not the retail price.',
      'Enter the percentage you want to add in Markup (%), for example 25 for a quarter above cost.',
      'Read the large number above the table: that is the Selling price.',
      'Check the Profit row for the amount you earn, and the Selling price row, which repeats the headline figure.',
      'Change either field to test a few price points; the panel updates the moment a digit changes.',
    ],
    example:
      'A bicycle shop buys a commuter bike for 520 and wants a 35% markup. With Cost price set to 520 and Markup (%) to 35 the tool shows a Selling price of 702.00 and a Profit row of 182.00. The manager also looks at a floor pump bought at 12.5; a 40% markup gives a selling price of 17.50 with 5.00 of profit, which she compares against a cheaper supplier. Seeing Profit beside Selling price makes it obvious how little a small markup leaves on cheap accessories. Typing 89.99 over Cost price while the markup field still holds 30 produces a selling price of 116.99 and a Profit row of 27.00, both rounded to two decimals by the money display.',
    tips: [
      'Markup is a percentage of cost, not of the selling price; a 50% markup is only a 33.33% margin, so aim at margin with the Margin Calculator when that is the target.',
      'The money display rounds to two decimals but never changes the underlying product, so a raw selling price of 116.987 is shown as 116.99 — not 117.00.',
      'Keep cost and markup on the same unit: a cost per pack combined with a markup per item produces a price for the wrong quantity.',
      'VAT is not part of this calculation; if your shelf price must include tax, feed the Selling price into the VAT Calculator in Add VAT mode afterwards.',
    ],
    privacy: [
      'Cost and markup are combined by a single multiplication and addition inside the page tab; nothing is submitted, logged or sent off the device.',
      'No field is remembered: reloading resets the form to 100 and 30, and no calculation history is kept anywhere.',
      'Once the page has been cached by the service worker, pricing on a plane or offline behaves exactly like it does online.',
    ],
    faqs: [
      [
        'How do I price a product with a 40% markup on a 12.50 cost?',
        'Put 12.50 in Cost price and 40 in Markup (%). The Profit row shows 5.00 and the Selling price reads 17.50, because 12.50 × 0.40 = 5.00 is added back to the cost. Nothing needs doing by hand, and decimals or negative values are accepted in both fields.',
      ],
      [
        'Is markup the same as profit margin?',
        'No. Markup is measured against cost while margin is measured against the selling price. A 100% markup doubles the cost and produces a 50% margin, so the two percentages always differ; the Margin Calculator on the same site converts between them by printing both for one cost and revenue pair.',
      ],
      [
        'What happens if I enter a negative markup?',
        'The tool accepts it. A negative Markup (%) produces a negative Profit row and a Selling price below your cost, which is how clearance or loss-leader pricing is entered. There is no warning, so double-check the sign in the Markup (%) field before trusting the price.',
      ],
      [
        'Can I work out a selling price that already includes VAT?',
        'Not directly. The Selling price here is a cost-plus figure before any tax; if the shelf price must include VAT, take the Selling price into the VAT Calculator, enter your rate and pick Add VAT (exclusive → inclusive) to gross it up.',
      ],
    ],
  },

  'margin-calculator': {
    intro:
      'Turn a cost and a selling price into a percentage. Put what you paid in Cost and what you charge in Revenue (price); the Margin Calculator subtracts cost from revenue for the gross profit, divides that profit by the revenue and prints the result as a percentage captioned Gross profit margin. The table below reports the Profit as money and the equivalent Markup, which measures the same profit against cost instead of revenue. The form opens on Cost 60 and Revenue (price) 100, giving 40%, and everything recalculates as you type. A revenue of zero is not evaluated — the result box simply asks you to fill in the fields — and a losing sale shows a negative percentage rather than being hidden.',
    bullets: [
      'The headline is the Gross profit margin as a percentage, computed as (Revenue (price) − Cost) ÷ Revenue (price) × 100.',
      'The Profit row converts the difference into money rounded to two decimals, so you see the percentage and the cash amount together.',
      'The Markup row reports the same profit as a share of Cost, letting the two percentages sit side by side in one table.',
      'A loss still computes: when Cost exceeds Revenue (price) the margin turns negative instead of showing an error.',
      'Revenue (price) of 0 leaves the panel in its fill-in state, which avoids dividing by zero.',
    ],
    steps: [
      'Open the Margin Calculator: Cost holds 60 and Revenue (price) holds 100, so the box already reads 40%.',
      'Type your unit cost or purchase price into Cost.',
      'Type what you sell it for, excluding any tax you collect, into Revenue (price).',
      'Read the large percentage — that is the Gross profit margin.',
      'Look at the Profit row for the cash difference, and the Markup row for the same profit as a percentage of Cost.',
      'Edit either figure to test a price; margin, profit and markup all refresh together.',
    ],
    example:
      'A café runs its own retail shelf. A bag of coffee beans costs 9 to land in the shop and sells for 15, so the owner enters 9 in Cost and 15 in Revenue (price). The large figure reads 40%, the Profit row shows 6.00 and the Markup row reports 66.66666667%, the same profit measured against the 9 cost. She then checks a cake whose ingredients cost 4.80 and that sells for 6.00: the margin drops to 20% with 1.20 of profit, and the Markup row shows 25%. Trying a discount price of 5.40 for that cake, the margin falls to 11.11111111% while profit stays positive at 0.60, which shows how quickly the percentage on a low-cost item moves.',
    tips: [
      'Tax belongs outside this number: enter Revenue (price) net of VAT so the margin reflects what the business keeps rather than tax collected for someone else.',
      'The margin only reaches 100% when Cost is 0, and at a zero cost the Markup row divides by zero and prints infinity, so treat free stock as a special case.',
      'Use this calculator when the price already exists and you want to judge it; use the Markup Calculator when you know the cost and want to set a price.',
      'Answers are rounded to at most eight decimals, which is why a two-thirds ratio prints as 66.66666667% — round to one or two decimals when quoting it.',
    ],
    privacy: [
      'Cost and Revenue (price) are processed by the page script itself; nothing is submitted, logged or shared with any server.',
      'The calculator keeps no storage: reloading the page puts 60 and 100 back and forgets everything you entered.',
      'Offline, the cached copy of the page runs the same formula, so the margin result is identical with or without a connection.',
    ],
    faqs: [
      [
        'How do I calculate gross profit margin from cost and revenue?',
        'Subtract the cost from the revenue to get profit, then divide that profit by the revenue and multiply by 100. For a 60 cost and a 100 price the profit is 40 and the margin is 40%, which the Margin Calculator shows as the headline figure.',
      ],
      [
        'Why is the Markup row higher than the margin?',
        'Profit is measured against a smaller base in the markup calculation: cost instead of revenue. With a cost of 60 and a price of 100 the same 40 of profit is 40% of the price but 66.66666667% of the cost, so the two rows differ even though the profit amount is identical.',
      ],
      [
        'What does a negative margin mean?',
        'It means the revenue is lower than the cost, so every sale loses money. The Profit row shows a negative amount and the margin appears with a minus sign; the calculator does not block the calculation, because seeing the size of the loss is useful when testing a discount.',
      ],
      [
        'Can I get a gross profit margin of 100%?',
        'Only when the cost is zero, since the margin is profit divided by revenue. Entering a zero cost still calculates, but the Markup row then shows infinity because it divides by cost; for real products the margin always stays below 100%.',
      ],
    ],
  },
};
