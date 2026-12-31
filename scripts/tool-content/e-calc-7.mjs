export default {
  'average-calculator': {
    intro:
      'One field and one answer: type a list of numbers into Numbers (comma separated) and the Average Calculator returns the mean as the headline figure, labelled Average (mean). The mean is the sum of the values divided by how many there are, so 10, 20, 30, 40, 50 gives 30. A small table under the answer adds the supporting statistics in the same pass: Count, Sum, Median, Mode, Min and Max. Median is the middle value of the sorted list, or the average of the two middle values when the count is even; Mode lists every value that appears most often, or says No mode when all values are distinct. Reading a list takes commas, spaces or semicolons equally well, and every number recalculates immediately as you type.',
    bullets: [
      'The headline result is the arithmetic mean of the list, labelled Average (mean), and it refreshes on every keystroke.',
      'A statistics table adds Count, Sum, Median, Mode, Min and Max for the same list in a single view.',
      'Separators can be commas, spaces or semicolons — the field is split on all three, so pasted spreadsheet columns work.',
      'Mode lists every tied value separated by commas, and prints No mode when no number repeats.',
      'The page opens with 10, 20, 30, 40, 50 already in place, showing Count 5, Sum 150, Median 30 and an average of 30.',
    ],
    steps: [
      'Open the Average Calculator; the Numbers (comma separated) field is pre-filled with 10, 20, 30, 40, 50.',
      'Replace that list with your own values, keeping a comma, space or semicolon between them.',
      'Read the large number in the result box: it is the average, and the label beneath confirms Average (mean).',
      'Scan the table for Count and Sum to check the list was split the way you expected.',
      'Use Median for the middle of the sorted values and Mode to see which values repeat most often.',
      'Check Min and Max to spot an out-of-range entry before trusting the mean.',
      'Clear the field to hide the results while you gather the next set of numbers; nothing is submitted.',
    ],
    example:
      'A student records six quiz scores — 4, 8, 15, 16, 23, 42 — and pastes them into Numbers (comma separated). The result box answers 18, labelled Average (mean), because the Sum row shows 108 and Count shows 6. The table goes further than the mean: Median is 15.5, the midpoint between 15 and 16, while Mode reads No mode since every score appears once. Min is 4 and Max is 42, which hints at how spread out the scores are — one very high score is pulling the mean above most of the set. Retyping the same six values with semicolons or spaces produces identical rows, so a column copied out of a spreadsheet can be pasted as-is.',
    tips: [
      'The mean is sensitive to outliers: a single value far from the rest can move Average (mean) while Median barely shifts, so quote both when the data is skewed.',
      'Tokens that are not numbers are dropped silently, so a stray label shrinks the Count; glance at Count before trusting the result.',
      'A single number is accepted as a list: the mean equals that number and Mode reads No mode; an empty field simply leaves the result box at its fill-in prompt.',
      'For spread rather than centre, use the Standard Deviation Calculator in the same category — this page stops at Min and Max.',
    ],
    privacy: [
      'The list is split and averaged by JavaScript inside the page; the numbers never leave the browser tab and no request carries them anywhere.',
      'There is no storage or history — reloading the page restores the default 10, 20, 30, 40, 50 list and forgets everything you entered.',
      'Because the calculation is purely local, the calculator keeps working offline once the page has been cached.',
    ],
    faqs: [
      [
        'How do I calculate the average of a list of numbers?',
        'Type the numbers into Numbers (comma separated) with any mix of commas, spaces or semicolons, and the result box prints the arithmetic mean: the sum of the values divided by how many values there are. The Sum and Count rows beneath it let you confirm that division, and the list 10, 20, 30, 40, 50 gives 150 divided by 5, so 30.',
      ],
      [
        'What is the difference between median and mode here?',
        'Median takes the sorted list and picks the middle value, or averages the two middle values when Count is even; for 4, 8, 15, 16, 23, 42 it reports 15.5. Mode looks at repetition instead and lists every value tied for the highest frequency, or prints No mode when each number appears exactly once.',
      ],
      [
        'Why does the Mode row say No mode?',
        'The mode only prints a value when at least one number repeats. In a list where every number is distinct there is no most frequent value, so the row reads No mode rather than picking an arbitrary entry. When two or more numbers tie for the top frequency, all of them appear separated by commas.',
      ],
      [
        'Can I paste a column copied from a spreadsheet?',
        'Yes. The field splits on commas, spaces and semicolons, which covers spreadsheet cells copied side by side as well as pasted text columns. Check the Count row afterwards, though, because anything that does not parse as a number is quietly skipped and would lower the total without an error message.',
      ],
    ],
  },

  'standard-deviation-calculator': {
    intro:
      'Spread tells you how tightly a set of values clusters around its centre, and this tool computes it two ways at once. Enter your data in Numbers (comma separated) and the result box shows the sample standard deviation — the square root of the summed squared deviations divided by one less than the Count — labelled Sample standard deviation. A table beneath it gives Population SD (the same sum divided by Count instead of Count minus one), Mean and Count. The sample figure is the default because most data comes from a larger group; the population figure treats the list as the whole group. Commas, spaces and semicolons all work as separators, at least two numbers are required, and every figure recalculates on each keystroke.',
    bullets: [
      'Both figures come from one pass: the headline is Sample standard deviation and the table lists Population SD, Mean and Count beside it.',
      'The sample formula divides the squared deviations by Count minus one, while Population SD divides by Count, so the two rows differ unless the list is very large or the spread is zero.',
      'The field accepts commas, spaces or semicolons as separators and silently ignores tokens that are not numbers.',
      'With fewer than two numbers the result box asks you to fill in the fields, because a standard deviation needs a pair of values.',
      'The page loads with 4, 9, 11, 15, 20 filled in, producing a sample standard deviation of 6.05805249 against a population figure of 5.41848687.',
    ],
    steps: [
      'Open the Standard Deviation Calculator; Numbers (comma separated) starts with the example set 4, 9, 11, 15, 20.',
      'Paste or type your own values, keeping commas, spaces or semicolons between them.',
      'Read the large result — it is the Sample standard deviation, the figure to quote when your numbers are a sample of a bigger group.',
      'Compare it with the Population SD row if your list is the entire population you are describing.',
      'Use the Mean row to sanity-check the centre, and Count to confirm no entry was dropped while pasting.',
      'Edit any number and both deviations and the mean refresh straight away; empty the field to hide the table.',
    ],
    example:
      'A quality engineer measures the fill weight of five bottles from a production batch — 12, 15, 15, 18, 20 — and enters the list in Numbers (comma separated). The Mean row reports 16 and Count shows 5. Because the five bottles are a sample of a much larger run, the headline figure matters most: Sample standard deviation is 3.082207, while the Population SD row reads 2.75680975. The gap is expected — dividing by four instead of five makes the sample estimate larger, and the difference shrinks as the list grows. Seeing both numbers reminds the engineer which denominator applies to the decision, and the mean confirms the readings are centred where the batch was meant to be.',
    tips: [
      'Quote the sample figure whenever the numbers are a sample; reserve Population SD for complete sets such as every score in one class or every month of a finished year.',
      'A zero result means all values are identical, and it is the only situation where the sample and population rows agree exactly.',
      'The deviations are squared before averaging, so one extreme reading can dominate the result; compare with the range by also running the list through the Average Calculator’s Min and Max rows.',
      'Keep full precision until the end: the headline is rounded to about ten significant digits, so round to the units of your data only when reporting.',
    ],
    privacy: [
      'The dataset is parsed and the deviations are squared in JavaScript on your device; no part of the list is uploaded or logged.',
      'Reloading the page resets the field to 4, 9, 11, 15, 20 — nothing about your entries is stored between visits.',
      'The calculation needs no network, so the tool keeps working offline once its page and script have been cached.',
    ],
    faqs: [
      [
        'Should I use the sample or population standard deviation?',
        'Use Sample standard deviation, the headline figure, when your numbers are a subset drawn from a larger group — survey responses, production samples, measurements you intend to generalise from. Use the Population SD row when the list is every member of the group you care about, such as all twelve monthly totals for one finished year. The only difference is the denominator: Count minus one for the sample, Count for the population.',
      ],
      [
        'Why is the population SD smaller than the sample result?',
        'Both figures share the same sum of squared deviations from the Mean, but the sample calculation divides by Count minus one while the population calculation divides by Count. Dividing by the smaller number produces a larger square root, so the sample figure is always the bigger of the two for any list of two or more values. The gap narrows as Count grows.',
      ],
      [
        'What happens if I enter only one number?',
        'The tool needs at least two values, so a single number leaves the result box showing its fill-in prompt rather than an answer. With one reading there is nothing to measure variation against, and dividing by Count minus one would mean division by zero. Add a second value and the Mean, Population SD and Sample standard deviation appear immediately.',
      ],
      [
        'Does the order of the numbers matter?',
        'No. The mean is computed over the whole list and each value is compared with that mean using its squared distance, so shuffling or reversing the entries changes nothing. Only the values themselves and the Count matter. Separators behave the same way — commas, spaces and semicolons are all treated as boundaries between numbers.',
      ],
    ],
  },

  'square-root-calculator': {
    intro:
      'A single input returns three related figures. Type any non-negative value into Number and the Square Root Calculator prints its square root as the main result — 144 gives 12, since 12 × 12 = 144. A two-row table underneath adds the Cube root, the value that multiplied by itself three times returns your number, and Squared, which multiplies your input by itself rather than squaring the root. Negative inputs are handled explicitly: instead of an imaginary result the main figure shows a dash and a note that the square root is not a real number for negatives. The field starts at 144, decimals are accepted, and all three figures refresh with every keystroke.',
    bullets: [
      'The headline result is the square root of Number, labelled Square root, and it recalculates on every keystroke.',
      'The table adds Cube root and Squared, which squares the input you typed rather than the root shown above it.',
      'A negative Number shows a dash instead of a result, with the note that the square root is not a real number for negatives.',
      'Decimals work as input, and results are rounded to ten significant digits with at most eight decimal places.',
      'The page opens on 144 and immediately shows 12, a Cube root of 5.24148279 and 20,736 in the Squared row.',
    ],
    steps: [
      'Open the Square Root Calculator: the Number field is already set to 144 and the result box shows 12.',
      'Replace 144 with the value you want to reduce; decimals such as 2.25 are accepted as typed.',
      'Read the large figure — it is the Square root, the non-negative number that multiplies by itself to give your input.',
      'Look at Cube root in the table when you need the third root of the same number.',
      'Check the Squared row to see your input multiplied by itself; it is useful for confirming what to type back.',
      'Enter a negative value to see the warning, then restore a positive one to bring the numbers back.',
    ],
    example:
      'Someone laying out a square garden plot knows the area is 1,225 square feet and needs the side length. Typing 1225 into Number gives 35 in the result box, labelled Square root, because 35 × 35 = 1,225. The same screen answers two nearby questions: the Cube root row shows 10.69987481, the side of a cube with that volume, and Squared shows 1,500,625, the result of multiplying 1,225 by itself. Decimals work the same way — 2.25 has a square root of 1.5 — and the answer updates as soon as the last digit of the input is typed, with no button to press.',
    tips: [
      'Remember that Squared squares the Number you typed, not the root printed above it: for 144 the row reads 20,736, which is the input times itself.',
      'Negative inputs are refused on purpose because real square roots of negatives do not exist; flip the sign when solving an equation and track it separately.',
      'Perfect squares make fast checks: 144, 529 and 1,225 give clean roots of 12, 23 and 35, so a decimal answer on one of them means a typo in the input.',
      'For roots other than square and cube, raise the number to a fractional power elsewhere; this page reports only the second and third roots.',
    ],
    privacy: [
      'The number is read and the root computed by JavaScript in the page itself; no value is transmitted to any server.',
      'No calculation is saved: refreshing the page returns Number to 144 and wipes whatever you entered.',
      'With no network dependency, the calculator keeps working offline after the page has been cached in your browser.',
    ],
    faqs: [
      [
        'How do I find the square root of 144?',
        'Enter 144 in the Number field. The result box shows 12 and the label Square root confirms what the figure represents, because 12 multiplied by 12 gives 144. The same box also lists the Cube root at 5.24148279 and Squared at 20,736, the value of 144 times itself.',
      ],
      [
        'Why does the calculator show a dash for negative numbers?',
        'Negative values have no real square root, since no real number multiplied by itself produces a negative result. Rather than display an imaginary number, the tool prints a dash and the note that the square root is not a real number for negatives. The Cube root and Squared rows disappear in that case, so enter a positive value to get numbers again.',
      ],
      [
        'What is the difference between Square root and Cube root here?',
        'The Square root is the value that gives your input when multiplied by itself twice, while Cube root is the value that gives your input when multiplied by itself three times. For 1,225 the root is a clean 35 but the cube root is the decimal 10.69987481. Both are computed at once from the same Number field.',
      ],
      [
        'Can I enter decimals such as 2.25?',
        'Yes, the Number field accepts decimals and the root is calculated directly: 2.25 returns 1.5, its cube root reads 1.3103707 and the Squared row shows 5.0625. Scientific notation such as 1e12 also parses, and very large outputs switch to exponential format once they pass one trillion.',
      ],
    ],
  },
};
