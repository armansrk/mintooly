export default {
  'calorie-calculator': {
    intro:
      'The Calorie Calculator estimates how many kilocalories you burn in a day. Enter Age (years), Gender, Height (cm) and Weight (kg), then pick an Activity level ranging from Sedentary (little exercise) to Very active. The engine first computes basal metabolic rate with the Mifflin-St Jeor equation — BMR = 10 × weight + 6.25 × height − 5 × age + 5 for men, and the same sum with − 161 instead of + 5 for women — then multiplies it by the activity factor attached to your choice (1.2, 1.375, 1.55, 1.725 or 1.9). The large result is the estimated daily calories, rounded to a whole number, and the table beneath lists BMR, a Lose weight row 500 kcal below that total and a Gain weight row 500 kcal above it.',
    bullets: [
      'Five inputs follow the formula directly: Age (years), Gender, Height (cm), Weight (kg) and an Activity level select with five presets from Sedentary (little exercise) at 1.2 to Very active at 1.9.',
      'BMR is reported as its own table row, so you can see the base burn before the activity multiplier is applied to produce Estimated daily calories.',
      'Lose weight and Gain weight use a flat 500 kcal/day offset from maintenance rather than a percentage, so the two rows always sit 1,000 kcal apart.',
      'Answers refresh on every numeric keystroke and select change; the form opens with 30 years, Male, 175 cm, 75 kg and Moderate (3–5 days/week) already filled in.',
      'Every output is rounded to whole kilocalories, and the headline figure repeats the maintenance estimate that the two goal rows are derived from.',
    ],
    steps: [
      'Open the Calorie Calculator: the fields start filled with 30 years, Male, 175 cm, 75 kg and Moderate (3–5 days/week), so a worked result appears at once.',
      'Type your own figures into Age (years), Height (cm) and Weight (kg), all in metric units.',
      'Choose Male or Female under Gender — the equation adds 5 for men and subtracts 161 for women.',
      'Set Activity level to the option that matches your typical week, from Sedentary (little exercise) up to Very active.',
      'Read the headline number with the Estimated daily calories caption beneath it as your maintenance target.',
      'Use the table rows below for BMR, the Lose weight figure and the Gain weight figure.',
      'Clear any of the three number fields and the box falls back to Fill in the fields to see the result until all values are present.',
    ],
    example:
      'A 34-year-old woman who trains three mornings a week weighs 62 kg and stands 165 cm. She enters 34 in Age (years), selects Female for Gender, types 165 in Height (cm) and 62 in Weight (kg), then picks Light (1–3 days/week) in Activity level. The equation gives a BMR of 1320 kcal (10 × 62 + 6.25 × 165 − 5 × 34 − 161 = 1320.25), and the 1.375 multiplier lifts that to 1815 kcal a day, shown as the headline with Estimated daily calories beneath it. The table adds a Lose weight target of 1315 kcal/day and a Gain weight target of 2315 kcal/day, each exactly 500 kcal from maintenance. Switching Activity level to Moderate (3–5 days/week) raises the estimate to 2046 kcal.',
    tips: [
      'Everything is metric: kilograms for Weight (kg) and centimetres for Height (cm). There is no unit toggle on the page, so convert pounds and feet and inches before typing.',
      'Activity level moves the answer more than anything else, because the multiplier is applied to the whole BMR — for the default body that spans 2039 kcal at Sedentary and 3228 kcal at Very active.',
      'The Lose weight and Gain weight rows subtract or add exactly 500 kcal to the total instead of scaling it, so the deficit stays fixed no matter how large or small you are.',
      'Treat the headline as a starting estimate built from body weight alone; for a body-composition view pair it with the BMI Calculator, then adjust the target from what the scale does over three or four weeks.',
    ],
    privacy: [
      'Age, height, weight and activity are evaluated inside the page with ordinary JavaScript arithmetic; no value is uploaded or posted to a server.',
      'No profile or history is kept for you: a reload restores the 30, 175 and 75 defaults, so nothing you typed outlives the open tab.',
      'Once the page has loaded, the service worker cache keeps the calculator answering even when the connection drops.',
    ],
    faqs: [
      [
        'How does the Calorie Calculator turn BMR into daily calories?',
        'BMR comes from the Mifflin-St Jeor equation in metric units: 10 × weight in kg plus 6.25 × height in cm minus 5 × age, then either plus 5 for men or minus 161 for women. That resting figure is multiplied by the factor behind your Activity level choice, so the default 30-year-old male burns 2039 kcal at Sedentary (1.2) and 3228 kcal at Very active (1.9).',
      ],
      [
        'Why do my Lose weight and Gain weight targets differ by 1,000 kcal?',
        'Both rows are derived from the same maintenance total: Lose weight subtracts 500 kcal from it and Gain weight adds 500 kcal, which is why they are always exactly 1,000 kcal apart. These are fixed offsets, not percentages of the total, and they say nothing about how quickly you would actually lose or gain.',
      ],
      [
        'Is the daily calorie figure exact or just an estimate?',
        'It is an estimate: the page multiplies a textbook resting-metabolism formula by a generic activity multiplier and ignores body-fat percentage, muscle mass or what you actually eat. Individual expenditure can easily drift a few hundred calories either way, so use the number as a starting target and judge it against your weight trend over two or three weeks.',
      ],
      [
        'Can this calculator be used for a child or teenager?',
        'The formula implemented here is the adult Mifflin-St Jeor equation and the page put no bounds on Age (years), so a young person’s result should not be treated as a reliable target. Energy needs during growth depend on age-appropriate charts and are best set with a clinician or dietitian rather than this tool.',
      ],
    ],
  },

  'age-calculator': {
    intro:
      'The Age Calculator turns a birth date into an exact span written in years, months and days. Fill Date of birth and, if you want to measure against a fixed day instead of today, add that day in Age at date (optional); leave the second picker empty and the page compares against the current calendar date. The engine subtracts calendar units month by month, borrowing days from the previous month when the day-of-month runs short, so 14 May 1990 at 31 December 2026 reads 36 years, 7 months, 17 days instead of a decimal. The table underneath reports Total days, Total weeks and Total hours, and a target date earlier than the birth date returns a dash with the hint Choose a date after the birth date.',
    bullets: [
      'Two date pickers: a required Date of birth and an optional Age at date for birthdays, anniversaries, deadlines or any day in the past.',
      'The headline answer is exact age in whole calendar years, months and days, with the caption Exact age below it.',
      'Leave Age at date (optional) blank and the tool measures against today automatically, so it doubles as a live age counter.',
      'A summary table lists Total days, Total weeks (complete weeks only) and Total hours for the same span.',
      'Entering a second date that precedes the birth date does not produce a negative age — the result box shows a dash and the hint Choose a date after the birth date.',
    ],
    steps: [
      'Open the Age Calculator and select your birth day in Date of birth with the date picker.',
      'Leave Age at date (optional) empty to use today, or set it to the day you want the age measured on.',
      'Read the large result line, for example 36 years, 7 months, 17 days, with Exact age as its caption.',
      'Check Total days underneath when you need one plain day count for the whole span.',
      'Use Total weeks for complete seven-day blocks and Total hours for the span expressed in hours.',
      'Change either date and the answer recalculates immediately; there is no button to press.',
      'If the measurement date lands before the birth date, look for the dash and the Choose a date after the birth date hint in place of a number.',
    ],
    example:
      'Someone born on 14 May 1990 wants to know their age on 31 December 2026. They enter 1990-05-14 in Date of birth and 2026-12-31 in Age at date (optional). The result line reads 36 years, 7 months, 17 days with the Exact age caption beneath it. The table converts the same span into single units: Total days shows 13,380, Total weeks shows 1,911 complete weeks, and Total hours shows 321,120. Leaving the optional date empty would give the identical answer on that day, since the current date is 31 December 2026. Reversing the two dates instead prints a dash and the hint Choose a date after the birth date.',
    tips: [
      'Months are calendar-aware: when the day-of-month runs short the engine borrows the length of the previous month, so a 31 January birth still yields a clean month count.',
      'Fill Age at date (optional) for historical ages — eligibility cut-offs, school entry dates or the age someone had on a particular day — rather than doing the subtraction by hand.',
      'Total weeks rounds down to complete weeks, while Total days stays exact; the remainder is simply the days left over after dividing by seven.',
      'This page measures a span, not a shift. To add days, months or years to a date, or to learn what weekday a future date lands on, open the Date Add Calculator instead.',
    ],
    privacy: [
      'Both pickers are read and subtracted by JavaScript running in the page; no date of birth is sent anywhere outside the browser.',
      'Nothing is remembered between visits — a reload returns two empty date fields, so no record of the dates or age you looked up stays on the device.',
      'Because the maths is entirely local, the calculator keeps working offline once the page has been loaded and cached.',
    ],
    faqs: [
      [
        'How is the exact age in years, months and days worked out?',
        'The engine subtracts the birth year, month and day from the target date. If the day-of-month difference is negative it borrows the length of the previous month, and if the month difference is negative it borrows a year, which is why the headline stays in whole calendar units. Total days and Total hours, by contrast, come straight from the difference between the two calendar dates.',
      ],
      [
        'How do I find my age on a future birthday?',
        'Enter your birth date in Date of birth and the birthday in Age at date (optional). The main line shows the exact age on that day and the table converts the same span into Total days, Total weeks and Total hours. If the date you chose is before your birth date, the result is a dash with the hint Choose a date after the birth date.',
      ],
      [
        'Why is Total weeks smaller than Total days divided by seven?',
        'Total weeks is rounded down to whole seven-day blocks, so the leftover days are dropped from that row instead of appearing as a fraction. A 13,380-day span displays as 1,911 weeks with three days remaining, and the remainder is still visible in the Total days row. Multiply the week figure by seven to see exactly how much was left over.',
      ],
      [
        'Does the age calculator handle leap years and 29 February birthdays?',
        'Yes, because the subtraction uses the real length of each month, so a leap-day birth reaches its following anniversary without manual correction. In a non-leap year the calendar count for 29 February can land a day short on 28 February or 1 March depending on the target date, and the tool reports that difference honestly. Total days is always counted between the true dates.',
      ],
    ],
  },

  'date-difference-calculator': {
    intro:
      'The Date Difference Calculator measures the span between two calendar dates and converts it into several units at once. Fill Start date and End date and the headline reports the distance in days, with the caption From start to end underneath in the normal case. The table below adds Weeks (days divided by seven), Months (approx.) (days divided by 30.44, the mean Gregorian month) and Hours (days multiplied by 24). The day count is unsigned: if the end date is the earlier of the two, the absolute totals remain and the caption switches to End date is before the start date. There are no time-of-day fields, and both dates must be set before a result appears.',
    bullets: [
      'Two date pickers, Start date and End date, produce a plain day count plus three converted rows in one pass.',
      'Weeks and Months (approx.) are decimal values rounded to ten significant digits, while the headline day count is a whole number.',
      'Swapping the dates does not produce a negative answer — the totals stay absolute and the caption changes to End date is before the start date.',
      'Hours is the day count multiplied by 24, shown as a grouped whole number for long-range planning.',
      'The result refreshes the moment either picker changes; there is no submit button and nothing to reset.',
    ],
    steps: [
      'Open the Date Difference Calculator and pick the first day in Start date.',
      'Pick the second day in End date — both pickers need a value before the result box fills in.',
      'Read the headline day count with From start to end as its caption in the usual case.',
      'Use the Weeks row for a week-based view of the span, handy for billing periods and sprint planning.',
      'Read Months (approx.) for an average-month duration; it divides the days by 30.44 rather than walking calendar months.',
      'Take the Hours row when you need the gap expressed in hours.',
      'If the ending day is earlier, the caption reads End date is before the start date and every total stays positive.',
    ],
    example:
      'A freelancer wants the length of a contract year running from 1 January 2026 to 31 December 2026. They set Start date to 2026-01-01 and End date to 2026-12-31. The headline reports 364 days with From start to end beneath it, and the rows list Weeks 52, Months (approx.) 11.95795007 and Hours 8,736. The count is 364 rather than 365 because the tool reports the distance between the two dates instead of counting both endpoints. Typed the other way round, the headline would still show 364 days, the caption would change to End date is before the start date, and Weeks, Months (approx.) and Hours would be unchanged.',
    tips: [
      'Decide whether your span includes both endpoints: a project running from the 1st to the 10th shows 9 days here, so add one day if your convention counts the start and the end day together.',
      'Months (approx.) divides by 30.44, the average Gregorian month, so it is a scale conversion and not a calendar month count; for whole calendar months between two dates, use the Age Calculator instead.',
      'A reversed pair never yields a negative duration, which stops a sign error reaching a timesheet, but check the End date is before the start date caption before copying the figure anywhere.',
      'For projecting a deadline outward — 90 days from a given date, say — use the Date Add Calculator, and reach for the Time Duration Calculator when hours and minutes are involved.',
    ],
    privacy: [
      'The two dates are subtracted inside the page by local JavaScript; no request carries them off the device.',
      'There is no saved history: reloading the page clears the pickers, so a due date, leaving date or contract window leaves no trace on your machine.',
      'After the first visit the cached page and script run offline, so the count keeps working with the network turned off.',
    ],
    faqs: [
      [
        'Does the Date Difference Calculator count the start and end dates?',
        'No — it subtracts the start date from the end date, so 1 January to 31 December 2026 comes out as 364 days rather than 365. That suits contract lengths, notice periods and countdowns measured as elapsed time. If your own convention counts both endpoints, add one day to the result.',
      ],
      [
        'How are the Weeks and Months (approx.) rows calculated?',
        'Weeks divides the day count by seven and is shown with up to eight decimal places, so a 364-day span reads 52. Months (approx.) divides the same day count by 30.44, the mean length of a Gregorian month, which gives 11.95795007 for that year. Neither row looks at calendar month boundaries.',
      ],
      [
        'What if I type the dates in the wrong order?',
        'The calculator still runs and returns positive totals — 364 days in the example above — but the caption under the headline changes to End date is before the start date. That caption is the only marker of a reversed pair, so glance at it before copying a number into a schedule or invoice.',
      ],
      [
        'Can it count business days or skip weekends and holidays?',
        'No, every calendar day counts the same and the page has no filtering options. To exclude Saturdays and Sundays you would need to take the day total and subtract them yourself, or use a dedicated working-days tool. This calculator is built for straightforward elapsed-day arithmetic.',
      ],
    ],
  },
};
