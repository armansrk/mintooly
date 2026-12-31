export default {
  'date-add-calculator': {
    intro:
      'The Date Add Calculator shifts a calendar date forward or backward by days, months and years and prints the answer as a full weekday date. Pick a day in Start date, then set the three offsets: Add / subtract days, which already holds 30, and Add / subtract months and Add / subtract years, both at 0. The main line reads like Wednesday, February 14, 2024, the small caption calls it Resulting date, and the table underneath repeats the day as an ISO date in yyyy-mm-dd form for code, forms and spreadsheets. The offsets are applied in the order days, then months, then years, each through the browser’s own calendar arithmetic, and a negative number in any field moves the date backwards instead of forwards.',
    bullets: [
      'Four inputs in a single row: Start date, Add / subtract days (default 30), Add / subtract months and Add / subtract years.',
      'Negative numbers in any offset field subtract instead of add, so one form handles both directions.',
      'The answer is spelled out as a weekday and full date, such as Wednesday, February 14, 2024, labelled Resulting date.',
      'A one-row table below gives the same day as an ISO date (yyyy-mm-dd), ready to paste into a database or CSV.',
      'Leap years and unequal month lengths are handled by the browser calendar, with no lookup table and no submit button.',
    ],
    steps: [
      'Open the tool and set Start date to the day you are counting from; the picker accepts any calendar date.',
      'Type the day offset into Add / subtract days, which already holds 30.',
      'Set Add / subtract months and Add / subtract years to 0 when you only need a day offset.',
      'Use minus signs to go back in time: −10 in Add / subtract days moves the date ten days earlier.',
      'Read the large line beneath the fields, for example Wednesday, February 14, 2024, labelled Resulting date.',
      'Copy the ISO date row (2024-02-14) when you need the value for a spreadsheet, form field or URL.',
    ],
    example:
      'A 30-day free trial opens on 15 January 2024. Enter 2024-01-15 in Start date and leave Add / subtract days at 30; the result box shows Wednesday, February 14, 2024 and the ISO date row reads 2024-02-14, the day the first payment would charge. To see when a 12-month warranty bought the same day would end, type 0 in Add / subtract days and 12 in Add / subtract months: the answer becomes Wednesday, January 15, 2025. For a deadline 90 days after 10 March 2026, put 90 in Add / subtract days with the other two fields at 0, and the tool returns Monday, June 8, 2026 with ISO 2026-06-08.',
    tips: [
      'Match the number to its unit: typing 12 in Add / subtract days adds twelve days, not a year, so use Add / subtract years for annual shifts.',
      'Months are calendar months, not fixed 30-day blocks. When the target month is shorter the date rolls into the next month, so check the printed result whenever you shift from the 29th to the 31st.',
      'The offsets stack in the order days, months, years; adding 31 days and then one month can land a day or two away from adding the month first, so verify mixed offsets.',
      'To measure the gap between two dates (weeks, months and total days) instead of shifting one, use the Date Difference Calculator in the same category.',
    ],
    privacy: [
      'The date arithmetic runs in JavaScript on your own device; nothing you enter is uploaded, logged or sent to a server.',
      'The page keeps no history of shifted dates and has no account or storage, so reloading resets the fields to the 30-day default.',
      'Once your browser has cached the page, the calculator keeps working with the network turned off.',
    ],
    faqs: [
      [
        'How do I add 30 days to a date?',
        'Put the date in Start date and leave the other fields at their defaults, where Add / subtract days is already 30 with months and years at 0. The box shows the new weekday and date, and the ISO date row gives the yyyy-mm-dd form. For any other span, replace 30 with your own number.',
      ],
      [
        'Why did 31 January plus one month become 2 March?',
        'Months land in the calendar rather than on a fixed count of days, so adding one month to 31 January asks for 31 February, which does not exist. The browser rolls the overflow into the next month, producing 2 March in a leap year or 3 March in a common year. Add 28 or 29 days instead if you want the last day of February.',
      ],
      [
        'Can I subtract days, months or years instead of adding them?',
        'Yes. Type a negative number in any of the three offset fields, such as −10 in Add / subtract days, and the date moves backwards by that amount. You can mix directions too, for example −1 in Add / subtract months with 15 in Add / subtract days, and the result still prints as a full date and an ISO date.',
      ],
      [
        'What format does the ISO date row use?',
        'It prints the resulting day as yyyy-mm-dd with zero padding, such as 2024-02-14, the form date inputs, SQL databases and sortable spreadsheets expect. The larger line above it spells out the weekday and month name for a human reader, so both formats come from the same answer without you converting anything.',
      ],
    ],
  },

  'time-duration-calculator': {
    intro:
      'The Time Duration Calculator measures how long something lasts between a start and an end time of day. Set Start time and End time, which open pre-filled with 09:00 and 17:30, and the result box prints the span in hours and minutes, such as 8 h 30 min, with the caption Duration. Two rows below give Total minutes (510) and Decimal hours (8.50), the form timesheets and invoices usually ask for. The engine converts both clock times to minutes since midnight, subtracts start from end, and adds 1440 minutes whenever the end falls earlier than the start, so an overnight run from 22:00 to 01:30 correctly reads 3 h 30 min. Results refresh on every change with no submit button, and clearing either field leaves the box empty.',
    bullets: [
      'Two time fields, Start time and End time, pre-filled with 09:00 and 17:30 and recalculated as you edit either one.',
      'The main result states the gap in hours and minutes, for example 8 h 30 min, under the caption Duration.',
      'A Total minutes row gives the raw minute count for rounding, summing or multiplying by an hourly rate.',
      'A Decimal hours row divides the minutes by 60 and rounds to two decimals, so 510 minutes becomes 8.50.',
      'Overnight shifts roll over midnight automatically: when the end time is earlier than the start, 24 hours are added to the gap.',
    ],
    steps: [
      'Open the tool: Start time shows 09:00 and End time shows 17:30, and the result already reads 8 h 30 min.',
      'Set Start time to when the activity begins, using the time picker or typing the hours and minutes.',
      'Set End time to when it finishes; for work that runs past midnight, enter the morning clock time.',
      'Read the Duration line for the hours-and-minutes answer.',
      'Check the Total minutes and Decimal hours rows when you need a single number for billing or payroll.',
      'Clear a field to blank the result while you look up the second time, then enter it to recalculate.',
    ],
    example:
      'A part-time employee checks a late shift at a small café. The clock-in is 22:00 and the last customer leaves at 01:30, so she enters 22:00 in Start time and 01:30 in End time. Because the end time is earlier than the start, the tool adds a full day to the difference and reports 3 h 30 min as the Duration, with Total minutes set to 210 and Decimal hours set to 3.50. Multiplying 3.50 by an hourly wage of 12 gives 42 for the night, with no manual adding of 24 hours. A daytime shift entered as 09:15 to 18:00 shows 8 h 45 min, 525 Total minutes and 8.75 Decimal hours.',
    tips: [
      'Enter times in 24-hour form: a shift that starts at 10 pm and ends at 1:30 am is 22:00 to 01:30, not 10:00 to 01:30.',
      'The calculator reads a clock, not a calendar, so a span longer than 24 hours cannot be represented; split multi-day work into separate days and add the Total minutes yourself.',
      'Decimal hours are rounded to two decimals, so 1 h 20 min shows 1.33; if payroll needs exactness, multiply the Total minutes by the rate and divide by 60.',
      'For an unpaid break, subtract it from the decimal figure: a 09:00 to 17:30 shift with 30 minutes off is 8.00 Decimal hours.',
    ],
    privacy: [
      'Both times are compared by a few lines of JavaScript inside the page, so your schedule never leaves the device and no request is made to a server.',
      'Nothing is stored between visits: the form always reopens at 09:00 and 17:30, with no saved history and no account to sign in to.',
      'After the first load the page is cached for offline use, so the calculator still answers when there is no connection.',
    ],
    faqs: [
      [
        'How many hours is 09:00 to 17:30?',
        'Enter 09:00 in Start time and 17:30 in End time, the values the page already shows. The Duration line reads 8 h 30 min, while the rows below report 510 Total minutes and 8.50 Decimal hours. If an unpaid lunch break comes out of that shift, subtract the break from the decimal figure before multiplying by the pay rate.',
      ],
      [
        'What happens if the end time is earlier than the start time?',
        'The tool treats it as an overnight span and adds 1440 minutes before subtracting, so a start of 22:00 with an end of 01:30 gives 3 h 30 min instead of a negative figure. That is correct for night shifts, but it also means a typo such as 08:00 to 07:00 reads as 23 h 0 min rather than an error.',
      ],
      [
        'How is Decimal hours different from hours and minutes?',
        'Decimal hours express the whole duration as one number instead of 8 h 30 min, so 510 minutes becomes 8.50, which you can multiply straight by an hourly rate or type into a payroll sheet. People planning a shift prefer hours and minutes, while billing systems usually want the decimal figure.',
      ],
      [
        'Can I total several short tasks in one run?',
        'No, each calculation measures a single start and end pair. To add up several tasks, note the Total minutes from each shift or session, add them together and divide by 60 for hours. If you also want the average length of those sessions, the Average Calculator in the same category can take the list.',
      ],
    ],
  },

  'jalali-date-converter': {
    intro:
      'The Persian (Jalali) Date Converter translates between the Solar Hijri calendar used in Iran and the Gregorian calendar in both directions. Type or pick a day in Gregorian date and the Jalali year, month and day controls update at once; change any of those three and the Gregorian field follows, with the month list running from 1 — Farvardin to 12 — Esfand. A table underneath prints five rows: Gregorian and Jalali (Solar Hijri) in full weekday-and-month form, the ISO date, the Jalali year length (common year of 365 days with a 29-day Esfand, or leap year of 366 days with a 30-day Esfand), and Next Nowruz with a countdown of days. The same Jalali arithmetic converts years 1178 to 3177, and a Today button returns to the current date.',
    bullets: [
      'Bidirectional conversion: a Gregorian date fills the Jalali year, month and day, and editing any Jalali control rewrites the Gregorian date.',
      'Month options are labelled from 1 — Farvardin to 12 — Esfand, and the Jalali year field covers 1178 to 3177.',
      'Five result rows: Gregorian, Jalali (Solar Hijri), ISO, Jalali year length and Next Nowruz with days remaining.',
      'The Day selector is clamped to the real length of the chosen month, so Esfand never exceeds 29 days in a common year or 30 in a leap year.',
      'A Today button resets both calendars to the current date, and the page starts on today with the table already filled in.',
    ],
    steps: [
      'Open the tool: Gregorian date holds today, the Jalali fields show the matching Shamsi date, and the result table is already rendered.',
      'To convert from Gregorian, pick a date in Gregorian date and the Jalali year, month and day update immediately.',
      'To convert the other way, type a year in Jalali year, choose a month from 1 — Farvardin to 12 — Esfand and pick a Day.',
      'Read the Gregorian and Jalali (Solar Hijri) rows for both dates with English weekday and month names.',
      'Check the ISO row for the yyyy-mm-dd form and the Jalali year length row to see whether Esfand has 29 or 30 days.',
      'Look at the Next Nowruz row for the Gregorian date of the coming New Year and the days left, or press Today to return to the current day.',
    ],
    example:
      'A Nowruz greeting sent on 20 March 2026 needs the Persian date to match. Enter 2026-03-20 in Gregorian date: the Jalali controls switch to year 1404, month 12 and day 29, and the table reports Gregorian as Friday, 20 March 2026 and Jalali (Solar Hijri) as Friday, 29 Esfand 1404. The Jalali year length row confirms a Common year (365 days) — Esfand has 29 days, so this is the last day of the year, and Next Nowruz reads 2026-03-21 — 1 day away. For a leap year instead, 2024-03-20 converts to Wednesday, 1 Farvardin 1403, the length row shows Leap year (366 days) — Esfand has 30 days, and Next Nowruz is 366 days away on 2025-03-21.',
    tips: [
      'The Gregorian field is the output when you edit the Jalali side: after changing the Jalali year, month or day, re-read Gregorian date before copying it into another form.',
      'Months 1 to 6 have 31 days, months 7 to 11 have 30, and Esfand has 29 or 30 depending on the year; the Jalali year length row tells you which applies.',
      'Years outside 1178–3177 replace the table with the error Year out of supported range (1178–3177 Jalali), so keep dates roughly between 1799 and 3798 in the Gregorian calendar.',
      'To shift a Persian date by days, months or years rather than convert it, convert first and then use the Date Add Calculator on the Gregorian result.',
    ],
    privacy: [
      'Both calendars are computed in the browser with the standard Jalali arithmetic, so the dates you enter never leave the page and no lookup request is made.',
      'The converter works offline once your browser has cached it, which helps when you open it on a phone with no data connection.',
      'Nothing is remembered between visits: after a reload the fields reset to today and no converted date is stored.',
    ],
    faqs: [
      [
        'What is the Jalali date for 20 March 2026?',
        'Enter 2026-03-20 in Gregorian date and the table shows Friday, 29 Esfand 1404, with the Jalali controls set to year 1404, month 12 (Esfand) and day 29. The year length row confirms a Common year (365 days) — Esfand has 29 days, and Next Nowruz reads 2026-03-21 — 1 day away.',
      ],
      [
        'Why does 20 March 2024 convert to 1 Farvardin 1403?',
        'Nowruz falls on 20 or 21 March depending on the year, and in 2024 it landed on 20 March. Jalali year 1403 is a leap year of 366 days with a 30-day Esfand, so the table shows Leap year (366 days) — Esfand has 30 days and the next Nowruz is 366 days later on 2025-03-21.',
      ],
      [
        'How do I type a Persian date and get the Gregorian one?',
        'Set Jalali year to the Shamsi year, pick the month by number and name in Month, and choose the day in Day. Gregorian date updates as soon as any of the three changes, and the table prints the matching ISO date. The Day list runs 1 to 31, but a value longer than the month is cut back to that month’s last real day.',
      ],
      [
        'Which year does the Jalali year length row describe?',
        'It describes the Jalali year of the date currently shown, not the Gregorian year. It prints Common year (365 days) — Esfand has 29 days or Leap year (366 days) — Esfand has 30 days, and only Esfand changes length, since months 1 to 6 always have 31 days and months 7 to 11 have 30.',
      ],
    ],
  },
};
