export default {
  'fraction-to-decimal-converter': {
    intro:
      'The Fraction to Decimal Converter turns a single fraction into three answers at once. Type the top number into Numerator and the bottom number into Denominator — the form opens with 3 and 8 already filled in — and the result box prints the decimal value, 0.375 for 3/8, with the caption 3/8 as a decimal. Beneath it, a two-row table gives the Percentage row, which multiplies the quotient by 100 and appends a percent sign, and the Simplified fraction row, which divides both parts by their greatest common divisor. The calculation is numerator divided by denominator; the simplification step finds the largest number that divides both values. Everything recalculates on every keystroke, with no submit button, and a zero denominator or an empty field simply blanks the output.',
    bullets: [
      'Exact field labels: Numerator and Denominator, prefilled with 3 and 8 so the page shows 0.375 the moment it loads.',
      'Three outputs from one division: the decimal value as the main result, a Percentage row and a Simplified fraction row.',
      'Simplification uses the greatest common divisor of the two numbers, so 9 over 24 is reported as 3/8.',
      'Accepts decimals and negative numbers in either field, because both inputs are number fields with any step.',
      'Recalculates as you type; an empty field or a denominator of 0 shows the placeholder Fill in the fields to see the result.',
    ],
    steps: [
      'Open the tool: Numerator holds 3 and Denominator holds 8, and the result box already shows 0.375 with the caption 3/8 as a decimal.',
      'Replace Numerator with the top number of your fraction.',
      'Replace Denominator with the bottom number; keep the sign on the top value so the fraction reads naturally.',
      'Read the main result for the decimal value, rounded to at most eight decimal places.',
      'Check the Percentage row for the same value multiplied by 100, and the Simplified fraction row for the reduced form.',
      'Edit either field to update all three outputs immediately; a zero denominator blanks the result box.',
    ],
    example:
      'An electrician is matching a 7/12 inch drill bit to a decimal drill chart. She types 7 into Numerator and 12 into Denominator; the result box shows 0.58333333 with the caption 7/12 as a decimal, and the table reports Percentage 58.33333333% and Simplified fraction 7/12, because 7 and 12 share no common divisor. Her chart is marked in decimals, so she rounds the main result to 0.583 on the shop floor. Later she checks a 9/24 measurement taken from a drawing; the decimal is again 0.375, and the Simplified fraction row tells her it is really 3/8, matching the bit already in her toolbox.',
    tips: [
      'Keep any minus sign in Numerator rather than Denominator; the decimal comes out the same either way, but putting the sign on top matches how reduced fractions are normally written.',
      'Repeating fractions such as 1/3 display eight decimal places (0.33333333); treat that as display rounding, not an exact value.',
      'Simplify first when a fraction has large numbers, like 9/24 becoming 3/8, to sanity-check your inputs before trusting the decimal.',
      'For mixed numbers, convert the whole part to a fraction yourself — 2 1/4 becomes 9/4 — since the form has only two fields, or open the Percentage Calculator if you need the share as a rate.',
    ],
    privacy: [
      'Both numbers are divided inside the browser using ordinary JavaScript; nothing is submitted to a server and no request carries your values.',
      'There is no account or history: reloading the page returns Numerator to 3 and Denominator to 8 and forgets whatever you entered.',
      'Because the page is cached by the service worker after the first visit, the converter keeps working offline.',
    ],
    faqs: [
      [
        'What does the Simplified fraction row show for 9/24?',
        'It divides both parts by the greatest common divisor of 9 and 24, which is 3, and prints 3/8. The main decimal stays 0.375 because reducing a fraction does not change its value, so that row is a readability aid rather than a different answer.',
      ],
      [
        'Why does my answer show 0.33333333 instead of 1/3?',
        'The converter prints at most eight decimal places, so one third appears as 0.33333333. The Simplified fraction row still shows 1/3 exactly, which is the form to quote when you need a true fraction rather than a decimal approximation.',
      ],
      [
        'Can I enter a negative fraction or a value greater than 1?',
        'Yes. Both fields accept any number with a decimal point, so -3/8 gives -0.375 and 5/4 gives 1.25. The Percentage row follows the sign and the magnitude, which is handy for spotting results such as 125% for 5/4.',
      ],
      [
        'What happens when the Denominator is empty or zero?',
        'The result box shows the placeholder Fill in the fields to see the result instead of a number, because division by zero has no finite value. Put a positive number in Denominator and the decimal, percentage and simplified fraction all return straight away.',
      ],
    ],
  },

  'roman-numeral-converter': {
    intro:
      'The Roman Numeral Converter translates in both directions from a single field. Type a number into Number (1–3999) or Roman numeral and the result box prints the matching Roman numeral — 2026 becomes MMXXVI — with the caption Roman numeral and a Decimal row that echoes your input. Type letters instead, in capitals or lowercase, and the tool walks the string from left to right, subtracting a smaller symbol when it sits before a larger one, so MCMXCIV returns 1994 with the caption Decimal value and a Roman numeral row. The page decides which way to run by inspecting the raw input: digits mean encode, letters mean decode. Invalid input shows a dash with a short message instead of guessing.',
    bullets: [
      'One text field labelled Number (1–3999) or Roman numeral handles both directions, opening with 2026 filled in.',
      'Digits are encoded from the standard table including subtractive pairs such as CM, CD, XC, XL, IX and IV, so 3999 becomes MMMCMXCIX.',
      'Roman letters are decoded by subtracting a symbol that sits before a larger one, and lowercase input is uppercased automatically.',
      'A number outside the range prints a dash with Enter a number between 1 and 3999; stray characters print Enter a number or a valid Roman numeral.',
      'A table row repeats your own input back as Decimal or Roman numeral so the reading direction is always obvious.',
    ],
    steps: [
      'Open the tool: the single field Number (1–3999) or Roman numeral already contains 2026 and the result reads MMXXVI.',
      'To encode, clear the field and type a whole number from 1 to 3999.',
      'Read the Roman numeral in the main result and check the Decimal row matches what you typed.',
      'To decode, replace the number with a Roman numeral such as MCMXCIV; lowercase letters work too.',
      'Read the decimal value under the caption Decimal value and confirm the Roman numeral row repeats the string in uppercase.',
      'Edit the field to convert again; a number above 3999 or a stray letter shows a dash with an explanatory message.',
    ],
    example:
      'An archivist is cataloguing a cornerstone inscribed with the year MCMXCIV and needs the modern date for a record. She pastes MCMXCIV into Number (1–3999) or Roman numeral; the result box answers 1994 with the caption Decimal value, and the Roman numeral row repeats MCMXCIV so she can see exactly what was read. Later she records a newer plaque dated 2026 and types the digits instead: the main result becomes MMXXVI, the caption switches to Roman numeral, and the Decimal row reads 2026. A colleague mistypes 4000 and the tool answers with a dash and Enter a number between 1 and 3999 rather than inventing a numeral.',
    tips: [
      'The decoder checks only which letters appear, not whether the numeral is written in standard form, so IIII is accepted and returns 4 even though IV is the conventional spelling.',
      'Stay inside 1 to 3999: that range covers every value expressible with M, D, C, L, X, V and I under the usual notation, which is why the field label states it.',
      'Enter a whole number with digits only; decimals and thousands separators are not handled and will be treated as invalid Roman characters.',
      'Handy for checking tattoo ideas or clock faces, but for combining a Roman year with arithmetic on dates, convert the year here and continue in the Date Difference Calculator.',
    ],
    privacy: [
      'The conversion is a short loop over the characters you type in the page itself; the string never leaves the browser.',
      'No history is recorded: refreshing the page puts 2026 back in the field and forgets whatever numeral or number you entered.',
      'Once the service worker has cached the page, the converter works with no connection at all.',
    ],
    faqs: [
      [
        'What Roman numeral is 2026?',
        'Type 2026 into the field and the main result reads MMXXVI: two M symbols for 2000, then XX for 20 and VI for 6. The Decimal row echoes 2026, so you can confirm the converter chose the encode direction.',
      ],
      [
        'How is the year 1994 written in Roman numerals?',
        '1994 is MCMXCIV. The converter builds it from the subtractive pairs in its table: M for 1000, CM for 900, XC for 90 and IV for 4. Paste MCMXCIV back into the field and the decoder returns 1994.',
      ],
      [
        'Why does the tool reject 4000 or the letter Z?',
        'Numbers outside 1 to 3999 are not covered by the standard table, so the converter prints a dash and Enter a number between 1 and 3999. Characters outside M, D, C, L, X, V and I trigger Enter a number or a valid Roman numeral.',
      ],
      [
        'Does lowercase Roman numeral input work?',
        'Yes. The field is trimmed and converted to uppercase before decoding, so mcmxciv gives 1994 just like MCMXCIV. The Roman numeral row in the table always shows the uppercase form the decoder actually used.',
      ],
    ],
  },

  'gpa-calculator': {
    intro:
      'The GPA Calculator turns a list of course credits and letter grades into a weighted grade point average on the 4.0 scale. Each row has a Credits box, a number from 1 to 12, and a Grade dropdown offering eleven options from A (4.0) down to F (0.0), in 0.3 steps for plus and minus grades. The page multiplies every course’s credits by its grade value, adds the products into Total grade points, adds the credits into Total credits, and prints GPA as grade points divided by credits rounded to two decimals. Three rows open by default at 3 credits and A (4.0), Add course appends more, and each row has its own Remove button; every change recalculates at once.',
    bullets: [
      'Eleven grade options in the dropdown, labelled with letter and value: A (4.0), A- (3.7), B+ (3.3), B (3.0), B- (2.7), C+ (2.3), C (2.0), C- (1.7), D+ (1.3), D (1.0) and F (0.0).',
      'Each course row pairs a Credits field accepting 1 to 12 with a Grade select and its own Remove button.',
      'Add course appends another credits-and-grade row, so a transcript of any length can be entered.',
      'The result box shows the GPA to two decimals with the caption GPA on a 4.0 scale and a live course count such as 3 courses.',
      'A summary table reports Total credits, Total grade points and GPA, so the arithmetic behind the average stays visible.',
    ],
    steps: [
      'Open the tool: three course rows appear, each set to 3 credits with grade A (4.0), and the result already reads 4.00.',
      'Set Credits on the first course to its credit hours, between 1 and 12.',
      'Pick the matching letter grade from the Grade dropdown; the number in brackets is the grade point it contributes.',
      'Press Add course for each extra class and fill in its credits and grade.',
      'Use Remove on any row you do not need, such as a repeated or test entry.',
      'Read the GPA in the result box and check Total credits and Total grade points in the table underneath.',
    ],
    example:
      'A student is checking the average for a term with three classes. She keeps the first row at 4 credits with A (4.0), sets the second to 3 credits with B+ (3.3) and the third to 3 credits with A- (3.7). The result box prints 3.70 with the caption GPA on a 4.0 scale · 3 courses, and the table underneath confirms Total credits 10 and Total grade points 37 — the 16, 9.9 and 11.1 from each row added together. When she then changes the middle grade to B (3.0), the total drops to 36.1 and the GPA becomes 3.61, showing how much one letter grade moves a ten-credit load.',
    tips: [
      'Enter credits, not course counts: a 4-credit class pulls the average twice as hard as a 2-credit class, which is exactly why the total is weighted.',
      'A row with empty, zero or invalid credits is skipped entirely, so an untouched row will not drag the GPA down; remove rows you prefer not to keep.',
      'This is an unweighted 4.0-scale average with no honours or AP bonuses, so apply those adjustments yourself if your school uses a weighted scale.',
      'To estimate a single term instead of a whole transcript, enter just that term’s courses; for a cumulative figure, keep one row per past course and one per new course.',
    ],
    privacy: [
      'Credits and grades are multiplied and summed inside the browser; no transcript or course data is uploaded or recorded anywhere.',
      'Reloading resets the form to three 3-credit A rows, so nothing you enter persists between visits.',
      'The page is a static script cached after the first load, so the GPA tool also runs offline.',
    ],
    faqs: [
      [
        'How is the GPA calculated from credits and grades?',
        'Each row multiplies its Credits value by the grade point chosen in its Grade dropdown, and the products are added into Total grade points. Total credits is the plain sum of the Credits column, and GPA is grade points divided by credits, displayed to two decimal places on a 4.0 scale.',
      ],
      [
        'What grade points does the calculator use for A-, B+ and C-?',
        'The dropdown follows the common 4.0 scale: A is 4.0, A- 3.7, B+ 3.3, B 3.0, B- 2.7, C+ 2.3, C 2.0, C- 1.7, D+ 1.3, D 1.0 and F 0.0. Each option is labelled with its value in brackets so you can check the mapping before selecting it.',
      ],
      [
        'Why does the result say GPA on a 4.0 scale · 3 courses?',
        'That caption under the large number tells you two things: the grade points sit on a 4.0 scale, and three rows counted toward the average. Rows with blank, zero or invalid credits are excluded, so the count reflects only courses that actually contributed.',
      ],
      [
        'Can I calculate a GPA with more than three courses?',
        'Yes. Press Add course to append another Credits and Grade row for every class on your transcript, and use Remove to delete any you no longer need. The GPA, the course count, Total credits and Total grade points all refresh immediately as the rows change.',
      ],
    ],
  },
};
