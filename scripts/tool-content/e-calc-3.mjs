export default {
  'simple-interest-calculator': {
    intro:
      'Simple interest is the flat fee a principal earns or costs over a term, without interest ever being charged on interest. Enter the Principal, the Annual interest rate (%) and the Time (years), and the result box prints the interest as its main figure with the caption Simple interest beneath it. The arithmetic is interest = Principal × rate ÷ 100 × years, so 10000 at 5% for 3 years shows 1,500.00. A row labeled Total amount adds that interest back to the principal — 11,500.00 in the same example — so you see both what the term produces and what the balance becomes. Every field recalculates as you type; decimals such as a 4.5% rate or a 1.5-year term are accepted, and a blank field leaves the box reading Fill in the fields to see the result. until all three inputs are valid.',
    bullets: [
      'Three inputs — Principal, Annual interest rate (%) and Time (years) — open pre-filled with 10000, 5 and 3 so a worked answer is visible on load.',
      'The result box leads with the interest and labels it Simple interest, then prints a single Total amount row beneath it.',
      'Interest is computed as Principal × Annual interest rate ÷ 100 × Time, with no compounding at any point in the term.',
      'Results refresh on every keystroke through a single shared form engine, and blank or non-numeric fields blank the result instead of showing a stale number.',
      'Money is formatted with thousands separators and exactly two decimal places, such as 1,500.00 and 11,500.00, so the output matches a statement layout.',
    ],
    steps: [
      'Open the Simple Interest Calculator; the form already holds 10000, 5 and 3.',
      'Type the starting amount into Principal.',
      'Enter the yearly rate as a percentage in Annual interest rate (%) — for 4.5% type 4.5, not 0.045.',
      'Set Time (years) to the term; use a decimal such as 1.5 for eighteen months.',
      'Read the large figure in the result box as the interest, confirmed by the Simple interest caption.',
      'Check the Total amount row directly below it for the principal plus interest you would repay or receive.',
    ],
    example:
      'A designer borrows 8,000 for a laptop and software on a 4.5% annual simple-interest loan over four years. She types 8000 in Principal, 4.5 in Annual interest rate (%) and 4 in Time (years). The result box answers 1,440.00 with the caption Simple interest, and the Total amount row underneath reads 9,440.00. Because the charge is calculated on the original 8,000 each year rather than on a growing balance, every year adds 360.00 of interest. Settling the loan after three years instead would show 1,080.00 of interest in total, which is what the same form returns when Time (years) is changed to 3.',
    tips: [
      'Enter the rate as a percentage, not a decimal: 4.5 means 4.5% per year. Typing 0.045 would calculate interest at 0.045% and understate the cost by a factor of a hundred.',
      'Time is in years, so convert months before typing — 18 months is 1.5 and 9 months is 0.75. The calculator does no date arithmetic of its own.',
      'Because this formula never compounds, it suits fixed-rate car loans, short-term notes and one-off deposits; for interest added back to the balance each period, switch to the Compound Interest Calculator.',
      'The output has no currency symbol, so the figures are in whatever unit you type — dollars, euros or anything else — and always carry two decimals.',
    ],
    privacy: [
      'The three numbers are parsed and multiplied inside the browser tab with plain JavaScript; they are never posted to a server, so the calculation behaves the same with the network disconnected.',
      'Nothing is kept between visits: there is no account, history or saved entry for this tool, and reloading the page restores the defaults 10000, 5 and 3.',
      'Once the site service worker has cached the page, the calculator opens and answers offline, which makes it convenient for figures you would rather not send over a connection.',
    ],
    faqs: [
      [
        'How do I work out simple interest on 2500 at 6% for 18 months?',
        'Type 2500 in Principal, 6 in Annual interest rate (%) and 1.5 in Time (years), since 18 months is one and a half years. The result box shows 225.00 with the caption Simple interest, and the Total amount row prints 2,725.00. That is the figure a lender using flat-rate interest would quote for the term.',
      ],
      [
        'What is the difference between Simple interest and Total amount?',
        'Simple interest is the charge or the return itself: Principal × Annual interest rate ÷ 100 × Time. Total amount is the original principal added back to that interest, which is the lump sum you repay or end up holding. For a 10,000 principal at 5% over 3 years the result box shows 1,500.00 and the Total amount row shows 11,500.00.',
      ],
      [
        'Can I use it for a loan that is repaid in monthly instalments?',
        'You can price flat-rate interest on such a loan, but you cannot build an amortising repayment schedule. This calculator returns one interest figure for the whole term and never spreads it across monthly payments, so a declining balance and monthly instalments belong in the Loan Calculator instead.',
      ],
      [
        'Does the calculator accept a zero rate, a zero term or a fractional one?',
        'A zero rate or a zero term returns 0.00 of interest, because the formula multiplies by both quantities, and Total amount then equals the principal. Fractional values work without any special handling, so 0.5 years is six months and 0.25 is three months. Negative entries are passed straight through rather than blocked.',
      ],
    ],
  },

  'compound-interest-calculator': {
    intro:
      'Compound Interest Calculator shows what a balance grows to when interest is added back to it every month. Enter the Initial amount, the Annual interest rate (%), the number of Years and an optional Monthly contribution, and the result box prints the Future value as its main figure followed by a table with Total contributed and Interest earned. The engine divides the yearly rate by 12, multiplies Years by 12 to get the number of periods, grows the starting balance as P × (1 + i)^n, and adds the future value of the monthly deposits on top. With the default 10,000 at 7% over 10 years and no contribution, the Future value reads 20,096.61, of which 10,096.61 is Interest earned.',
    bullets: [
      'Four inputs — Initial amount, Annual interest rate (%), Years and Monthly contribution — start at 10000, 7, 10 and 0.',
      'Interest compounds monthly: the annual rate is divided by 12 and the term is multiplied by 12 before the growth factor is applied.',
      'The result box shows Future value as the headline number, with Total contributed and Interest earned listed in the table below.',
      'Monthly contribution is optional — leave it at 0 for a lump sum, or enter a regular deposit to combine lump-sum growth with an annuity.',
      'A zero rate is handled without dividing by zero: the Future value then equals Initial amount plus Monthly contribution × number of months.',
    ],
    steps: [
      'Open the Compound Interest Calculator; the defaults 10000, 7, 10 and 0 already render a complete result.',
      'Put your starting balance in Initial amount.',
      'Enter the yearly rate as a percentage in Annual interest rate (%) — type 7 for 7%, never the pre-divided monthly figure.',
      'Set Years to the full term; the calculator converts it to months internally.',
      'If you add the same amount every month, type it in Monthly contribution; otherwise leave the field at 0.',
      'Read the Future value at the top, then compare it with Total contributed and Interest earned to see how much of the balance is growth.',
    ],
    example:
      'A graduate opens a savings account with 5,000 and transfers 100 into it at the end of every month. She enters 5000 in Initial amount, 6 in Annual interest rate (%), 15 in Years and 100 in Monthly contribution. The result box prints 41,352.34 as the Future value; the table reports Total contributed of 23,000.00 — the 5,000 opening balance plus 180 deposits of 100 — and Interest earned of 18,352.34. Leaving the contribution at 0 with the same 6% rate and 15 years would give a Future value of 12,270.47 from the opening balance alone, which shows how much of the final figure the monthly deposits are responsible for.',
    tips: [
      'Monthly contributions are valued as arriving at the end of each month, so a deposit starts earning from the following period; the calculator has no field for deposits made at the start of a month.',
      'Type the yearly rate as a percentage and let the tool divide by 12 itself — entering a monthly rate there would compound interest twelve times too fast.',
      'Ignore the Future value for a moment and read Interest earned first: in the early years most of the balance is your own deposits, and that row is the honest measure of growth.',
      'There is no annual, quarterly or daily compounding setting; the engine always compounds monthly. For flat interest that is never added back to the balance, use the Simple Interest Calculator instead.',
    ],
    privacy: [
      'Initial amount, rate, term and contribution are read straight from the form and combined with Math.pow in the browser tab, so no figure in this calculation leaves your device.',
      'The tool keeps no history and no stored copy of your inputs; a refresh returns the form to 10000, 7, 10 and 0 and nothing you typed survives.',
      'Because the page is cached by the service worker, the calculator keeps producing projections when you are offline, such as while checking a savings plan on a plane.',
    ],
    faqs: [
      [
        'How much will 2000 grow to at 5% for 20 years with no extra deposits?',
        'Enter 2000 in Initial amount, 5 in Annual interest rate (%), 20 in Years and leave Monthly contribution at 0. The result box shows a Future value of 5,425.28, the table confirms Total contributed of 2,000.00 and Interest earned of 3,425.28. That gap is the whole effect of compounding monthly at the same rate over two decades.',
      ],
      [
        'How is Total contributed calculated when I add a monthly contribution?',
        'Total contributed is the Initial amount plus the Monthly contribution multiplied by Years × 12, with no interest counted in it. In the 5,000 example with 100 a month for 15 years the row reads 23,000.00, which is 5,000 plus 180 deposits of 100. Subtracting that row from the Future value gives Interest earned.',
      ],
      [
        'What does the calculator do when the interest rate is 0%?',
        'It skips the compounding branch and simply adds Monthly contribution × number of months to the Initial amount, so no division by zero occurs. For example 2,000 at 0% over 10 years with 50 a month returns a Future value of 8,000.00, and Interest earned is 0.00. It is a quick way to check how much of a target balance comes from deposits alone.',
      ],
      [
        'Does it compound monthly or yearly, and can I change that?',
        'Compounding is always monthly: the annual rate is divided by 12, the term is multiplied by 12 and the growth factor is raised to that number of months. There is no selector for annual, quarterly or daily compounding on this page, so for those conventions you would need a different calculator or a spreadsheet.',
      ],
    ],
  },

  'electricity-cost-calculator': {
    intro:
      'Electricity Cost Calculator converts an appliance’s wattage and daily running time into money. Enter its Power (watts), the Hours used per day and your Price per kWh, and the result box shows the Cost per day as its main figure above a three-row table holding Per month (30 days), Per year and Energy per day in kWh. The maths is watts ÷ 1000 × hours × price, repeated for a 30-day month and a 365-day year, while the energy row reports kilowatt-hours with no price attached. The defaults — a 100-watt device running 5 hours a day at 0.15 per kWh — come to 0.08 per day, 2.25 per month, 27.38 per year and 0.5 kWh per day.',
    bullets: [
      'Three inputs — Power (watts), Hours used per day and Price per kWh — start at 100, 5 and 0.15.',
      'Cost per day is the headline result, computed as watts ÷ 1000 × hours × Price per kWh.',
      'The table projects that same daily cost over a fixed 30-day month and a 365-day year without any extra button.',
      'Energy per day is reported on its own in kWh, so consumption can be checked even when the tariff is not known yet.',
      'Amounts carry two decimal places and thousands separators with no currency symbol, so the price you enter decides the currency.',
    ],
    steps: [
      'Open the Electricity Cost Calculator; the fields begin at 100 watts, 5 hours and 0.15 per kWh.',
      'Find the wattage on the appliance label or in the manual and type it into Power (watts).',
      'Estimate how long the device runs in a typical day and enter it in Hours used per day; decimals such as 1.5 are accepted.',
      'Copy your tariff from the bill into Price per kWh, without a currency symbol or thousands separator.',
      'Read Cost per day in the result box to see the headline daily expense.',
      'Compare the Per month (30 days), Per year and Energy per day rows to size the appliance against others.',
    ],
    example:
      'A household wants to know whether a 1,200-watt space heater is expensive to run. Someone enters 1200 in Power (watts), 6 in Hours used per day and 0.18 in Price per kWh. The result box reports 1.30 as the Cost per day, and the table shows 38.88 for Per month (30 days), 473.04 for Per year and 7.2 kWh for Energy per day. Cutting the heater back to four hours a day would change those figures to 0.86 per day, 25.92 per month and 315.36 per year, which makes the saving from a shorter schedule easy to judge and helps the household decide whether the heater is worth running through the winter.',
    tips: [
      'The month is fixed at 30 days and the year at 365, so a billing period with 31 days or a leap year will differ slightly; lean on the per-day figure for exact comparisons.',
      'If the label lists amps or kilowatts instead of watts, convert first: 1 kW is 1000 watts, and watts equal amps × volts, so a 120-volt appliance drawing 2 amps is 240 watts.',
      'Include idle time in Hours used per day for devices left on standby; there is no separate standby field, so a 24-hour entry is the only way to capture them.',
      'To price a whole room, calculate each appliance on its own and add the Per month rows; the tool models one device at a time and takes no load profile.',
    ],
    privacy: [
      'Wattage, hours and tariff are read from the form and multiplied locally by the page script, so no data about your appliances or your bill is ever transmitted.',
      'The calculator stores nothing about your entries: there is no history or saved appliance list, and a refresh puts the defaults 100, 5 and 0.15 back in place.',
      'After the first visit the service worker serves the page from cache, so the estimate still works with the connection off.',
    ],
    faqs: [
      [
        'How much does a 2000 W heater cost to run for 8 hours a day?',
        'Enter 2000 in Power (watts), 8 in Hours used per day and your tariff, say 0.20, in Price per kWh. The result box reads 3.20 for Cost per day, with 96.00 for Per month (30 days), 1,168.00 for Per year and 16 kWh for Energy per day. Change the tariff and every amount follows immediately.',
      ],
      [
        'Why is there no currency symbol on the results?',
        'The engine formats amounts with two decimals and thousands separators but does not know which currency your bill uses. Whatever unit you type into Price per kWh is the unit the answer comes back in, so 0.15 per kWh and 0.15 dollars per kWh produce identical numbers. Nothing is converted behind the scenes.',
      ],
      [
        'Should I enter a tariff that already includes taxes and fixed charges?',
        'Yes — the single Price per kWh field is applied to every kilowatt-hour, so an all-in rate that folds in taxes and supply charges gives a closer match to what you actually pay. If your bill separates a fixed daily standing charge, that part cannot be modelled here and has to be added by hand to the monthly figure.',
      ],
      [
        'What does the Energy per day row actually measure?',
        'It reports kilowatt-hours, calculated as watts ÷ 1000 × hours, with no tariff applied at all. The defaults return 0.5 kWh for a 100-watt device running five hours, and the heater example returns 7.2 kWh. Use it when you want to compare consumption before you know the price, or to cross-check a meter reading.',
      ],
    ],
  },
};
