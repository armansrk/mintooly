export default {
  'percent-change-calculator': {
    intro:
      'A rise from 100 to 125 is a 25% increase, and this page answers that question in one line. Type the starting figure into Original value and the later figure into New value, and the result box updates on every keystroke: a signed percentage with a plus sign for a gain or a minus sign for a loss, with a subtitle reading Percentage increase or Percentage decrease. The formula is (New value − Original value) ÷ |Original value| × 100, so the original value is always the denominator and a negative starting number is taken at its absolute value. An extra row called Absolute difference reports the change in the original units. The form opens with 100 and 125 already filled in, and clearing either field blanks the result while you gather your numbers.',
    bullets: [
      'Two fields only — Original value and New value — recalculated on every keystroke with no submit button.',
      'The main result is a signed percentage: +25% for a rise, -25% for a fall, and +0% when the two values are equal.',
      'A subtitle names the direction as Percentage increase or Percentage decrease so the sign is confirmed in words.',
      'The Absolute difference row shows New value minus Original value in the original units, alongside the percentage.',
      'A zero in Original value is caught and replaced by the note Original value cannot be zero instead of dividing by zero.',
    ],
    steps: [
      'Open the Percentage Change Calculator: the form starts with Original value 100 and New value 125, so the result box already shows +25%.',
      'Replace Original value with the figure you are starting from — the earlier price, measurement or count.',
      'Replace New value with the later figure from the same series.',
      'Read the main answer: a plus sign marks an increase and a minus sign marks a decrease.',
      'Check the subtitle, Percentage increase or Percentage decrease, to confirm the direction you expected.',
      'Read the Absolute difference row for the change in the original units.',
      'Clear either field to blank the result while you think; a zero in Original value prints Original value cannot be zero.',
    ],
    example:
      'A subscription plan moved from 240 dollars a month to 180 dollars after a renegotiation, and the team wants the drop expressed as a rate. Entering 240 in Original value and 180 in New value puts -25% in the result box with Percentage decrease underneath, and the Absolute difference row reads -60. Another department had a larger contract cut from 480 dollars to 420 dollars; the same 60-dollar saving entered as 480 and 420 returns -12.5% and -60. The two results sit side by side on a phone and show that the size of a percentage change depends on the starting figure, not on the absolute amount saved.',
    tips: [
      'The denominator is the original value, so a price rising from 50 to 60 is a 20% increase, not a 16.67% change — swapping the two numbers flips the sign and moves the base.',
      'Percentages in stages do not add up: a 20% rise followed by a 20% fall leaves 96% of the starting figure, because each move is measured from its own original.',
      'Reversing a 25% drop needs a 33.33% rise on the smaller base; enter both directions here and compare rather than assuming the percentages cancel out.',
      'A negative Original value is handled through its absolute value, so a move from -100 to -50 reports +50%; enter the numbers in the order they occurred to keep the sign meaningful.',
    ],
    privacy: [
      'Both figures are evaluated by JavaScript in the tab as you type; nothing is posted to a server, so salary figures, loan balances and sales numbers stay on your device.',
      'There is no account, history or saved calculation: reloading the page restores Original value and New value to 100 and 125, and nothing you typed is kept.',
      'Once the service worker has cached the page, the calculator opens and keeps working with the network disconnected.',
    ],
    faqs: [
      [
        'Why is the result a negative percentage?',
        'The formula subtracts the original value from the new one, so a lower New value produces a negative number and the subtitle switches to Percentage decrease. Enter 80 and then 100 and the result becomes +25% with Percentage increase. The Absolute difference row carries the same sign, so you can check at a glance that the direction is right.',
      ],
      [
        'What happens when the original value is zero?',
        'A percentage change from zero has no defined answer because the formula divides by the original value, so the page prints a dash and the note Original value cannot be zero instead of a meaningless figure. A zero in New value is fine and produces -100% from any positive starting point. Raise the baseline above zero and the calculation resumes immediately.',
      ],
      [
        'How do I read a drop from 125 back to 100?',
        'Put 125 in Original value and 100 in New value: the result is -20%, not -25%, because the original 125 is the denominator. The earlier 25% rise and this 20% fall do not cancel out, which is why the page reports an Absolute difference of -25 alongside the rate. Compare each move against its own starting figure when a round trip matters.',
      ],
      [
        'Does it handle increases and decreases differently?',
        'No, one formula covers both directions: (New value − Original value) ÷ |Original value| × 100. A positive result prints with a plus sign and the Percentage increase subtitle, a negative one with a minus sign and Percentage decrease, so there is no mode to switch between. When the two values are identical the result is +0% rather than an error.',
      ],
    ],
  },

  'discount-calculator': {
    intro:
      'Enter what an item normally costs in Original price and the percentage off in Discount (%), and this page works out the sale price and what you save. The result box leads with the final price in en-US currency style, such as 80.00, and the line beneath reads You save 20.00 (20% off) so the saving is spelled out in both money and rate. A three-row table repeats Original price, Discount amount and Final price for the same input. The arithmetic is saving = price × discount ÷ 100, final price = price − saving. Both fields recalculate as you type, and the form opens with 100 and 20 pre-filled. It covers a single reduction only — there is no stacked or double-discount chain, and no tax is applied.',
    bullets: [
      'Two fields — Original price and Discount (%) — with the result updating on every keystroke and no submit button.',
      'The main result is the final price formatted to two decimals in the en-US style, so 1200 prints as 1,200.00.',
      'The subtitle states the saving in words: You save 20.00 (20% off), with the entered discount rate echoed back.',
      'A breakdown table lists Original price, Discount amount and Final price together for quick checking.',
      'Decimals and discount rates above 100 are not clamped; they pass through the same formula, so a rate over 100% yields a negative final price.',
    ],
    steps: [
      'Open the Discount Calculator: the form begins at Original price 100 and Discount (%) 20, showing a final price of 80.00.',
      'Type the pre-sale price into Original price.',
      'Type the percentage reduction into Discount (%), for example 15 for 15% off.',
      'Read the large number in the result box — that is the final price you pay.',
      'Check the line beneath it, which spells out You save … (% off).',
      'Use the table to confirm Original price, Discount amount and Final price before quoting the figure.',
      'Change either field and all four numbers refresh immediately.',
    ],
    example:
      'A jacket is listed at 249.99 dollars and the store advertises 15% off. Entering 249.99 in Original price and 15 in Discount (%) puts 212.49 in the result box, with You save 37.50 (15% off) underneath. The table lists Original price 249.99, Discount amount 37.50 and Final price 212.49, each rounded to cents the way the page formats them. A second item at 1,200 dollars with 25% off shows a saving of 300.00 and a final price of 900.00, with the thousands comma in place. Comparing the two final prices side by side makes it obvious which deal saves more money.',
    tips: [
      'A reduction comes off the original price, not the running total: 20% off followed by a further 10% off is 28% off overall, not 30%, because the second cut applies to the reduced price.',
      'The rows are rounded to cents for display only; in a spreadsheet use price × (1 − discount ÷ 100) and round once at the end to avoid a one-cent mismatch.',
      'A discount above 100 is accepted and produces a negative final price with a saving larger than the item — treat that as a typing error rather than a real sale.',
      'To add tax on top of a discounted price, carry the Final price into the VAT Calculator; to express the saving as a percentage between two quoted prices, use the Percentage Change Calculator.',
    ],
    privacy: [
      'The price and rate are multiplied and subtracted in the browser tab; no request carries them anywhere, so supplier costs and sale plans stay on your machine.',
      'There is no submission step, account or stored history: reloading the page resets Original price and Discount (%) to 100 and 20.',
      'After the first visit the page is cached by the service worker, so the calculator keeps working offline on a phone in a store.',
    ],
    faqs: [
      [
        'How do I work out 30% off a price?',
        'Put the full price in Original price and 30 in Discount (%). The calculator multiplies the price by 30, divides by 100 to get the saving, subtracts that from the original, and prints the final price in the result box. On a 60.00 item that gives a Discount amount of 18.00 and a Final price of 42.00.',
      ],
      [
        'Why do the results show two decimals and commas?',
        'The outputs use the en-US format with exactly two decimal places and thousands separators, so 1200 renders as 1,200.00 and 37.4985 becomes 37.50. Rounding happens only when a value is displayed while the maths keeps full precision, which is why the Final price is taken from the unrounded saving and can differ by a cent from hand subtraction of the rounded Discount amount.',
      ],
      [
        'Can I chain two discounts together?',
        'The form holds one percentage, so two successive reductions have to be combined first. 20% off then a further 10% off equals 28% off, because the second reduction applies to the already-reduced price, and 30% then 20% equals 44% off, not 50%. Enter that combined rate in Discount (%) to see the final price and the total saving.',
      ],
      [
        'Does it apply tax or stacked coupons?',
        'No, the page applies the single Discount (%) you enter and nothing else. Many prices have tax added after the reduction, so take the Final price printed here into the VAT Calculator to add or remove tax on top. If you instead know the original and the sale price and want the percentage saved, the Percentage Calculator gives that share.',
      ],
    ],
  },

  'tip-calculator': {
    intro:
      'A 50-dollar bill with a 15% tip shared by two diners comes to 28.75 each, and this page reaches that number from three fields: Bill amount, Tip (%) and Number of people. The browser multiplies the bill by the tip rate for the Tip amount, adds it for the Total bill, then divides by the number of diners; the largest figure in the result box is the share looked for, captioned Total per person. A table underneath lists Tip amount, Total bill and Per person with the same values, all rounded to two decimals in en-US style. Every field recalculates on each keystroke. The form opens with 50, 15 and 2 filled in, and Number of people must be 1 or more or the result clears.',
    bullets: [
      'Three inputs — Bill amount, Tip (%), Number of people — with live results and no submit button.',
      'The main answer is each diner’s share, captioned Total per person.',
      'The Tip amount, Total bill and Per person rows unpack the split step by step.',
      'Money is formatted to two decimals in en-US style, with a comma once a total reaches 1,000 or more.',
      'A Number of people value below 1 clears the result to the message Fill in the fields to see the result instead of dividing by zero.',
    ],
    steps: [
      'Open the Tip Calculator: Bill amount 50, Tip (%) 15 and Number of people 2 are filled in, so the result already shows 28.75.',
      'Enter the amount before tip in Bill amount.',
      'Enter the tip rate you want in Tip (%); decimals such as 17.5 work without changes.',
      'Set Number of people to the size of your group, keeping it at 1 or more.',
      'Read the big number in the result box — the Total per person.',
      'Check the table for Tip amount, Total bill and Per person to see how that figure was built.',
      'Round the per-person share up to the next cent yourself when you are collecting cash.',
    ],
    example:
      'Three friends split an 86.40 dollar dinner and agree on an 18% tip. With 86.40 in Bill amount, 18 in Tip (%) and 3 in Number of people, the result box shows 33.98 as the Total per person. The table gives Tip amount 15.55, Total bill 101.95 and Per person 33.98. A larger party behaves identically: 240.00 at 20% for five people yields a Tip amount of 48.00, a Total bill of 288.00 and 57.60 each. Because each row is rounded separately for display, 33.98 multiplied by three comes to 101.94, one cent short of the Total bill row, so add the missing cent when you settle up.',
    tips: [
      'The tip is calculated on Bill amount only, so if you prefer to tip on the pre-tax subtotal, enter that subtotal rather than the printed total and handle tax separately.',
      'Rounding is done per row, so a repeating split can leave a cent unaccounted for: multiply the Per person figure by the party size and adjust the difference.',
      'Tip norms differ by country; if a service charge already appears on the bill, include it in Bill amount and lower Tip (%) so you are not tipping twice.',
      'To see the Tip amount on its own at another rate, or to work out a percentage before splitting, the Percentage Calculator uses the same rate × amount arithmetic.',
    ],
    privacy: [
      'The bill, tip rate and party size are multiplied and divided in the tab by plain JavaScript; nothing is transmitted, so what you spent on dinner stays on the device.',
      'Nothing is saved between visits — there is no history or account, and reloading resets Bill amount, Tip (%) and Number of people to 50, 15 and 2.',
      'Once cached by the service worker the page opens without a connection, which helps at a table with poor reception.',
    ],
    faqs: [
      [
        'How much do I tip on a 50 dollar bill?',
        'With the default 15% Tip (%), a 50.00 Bill amount produces a Tip amount of 7.50 and a Total bill of 57.50. Switch Tip (%) to 20 and the same bill gives a tip of 10.00 and a total of 60.00. The tip rate applies to the bill itself, so the Tip amount row is the figure to write on the receipt before dividing.',
      ],
      [
        'How do I split the bill between a different number of people?',
        'Change Number of people to your group size and the Total per person in the result box updates straight away, while the table repeats that share in the Per person row next to the Total bill it came from. Values below 1 are ignored and the box asks for fields to be filled, so keep the count at 1 or more; a single diner simply receives the whole total.',
      ],
      [
        'Should I tip on the tax?',
        'The calculator applies Tip (%) to whatever you enter in Bill amount, so the answer depends entirely on that number. Many people tip on the pre-tax subtotal and enter that subtotal instead of the printed total; others tip on the total including tax, and both are valid as long as the amount you enter is the one you intend to tip on. The page does not split tax out of the bill.',
      ],
      [
        'Why does the per-person amount not add up exactly?',
        'All three rows are rounded to two decimals only when displayed, while the arithmetic behind them keeps full precision. With an 86.40 bill at 18% for three people, 33.98 multiplied by three is 101.94 while the Total bill row reads 101.95. Collect the extra cent from one diner, or round the Per person figure up to the next cent before sharing.',
      ],
    ],
  },
};
