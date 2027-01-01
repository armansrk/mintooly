export default {
  'fuel-cost-calculator': {
    intro:
      'A road trip has two fuel questions: how many litres it will burn and what those litres will cost. This calculator takes Distance (km) and Consumption (L / 100 km), multiplies them and divides by 100 to get the litres needed, then multiplies by Fuel price per liter for the bill. The headline result is the Estimated trip fuel cost, and two rows underneath break it down into Fuel needed in litres and Cost per 100 km, which is simply consumption times price. All three fields start with a worked example — 500 km, 7 L / 100 km and 1.5 per litre — and the panel refreshes on every keystroke with no submit button. Outputs are plain numbers with thousands separators and two decimals, with no currency symbol, so any currency works as long as you are consistent.',
    bullets: [
      'Three inputs — Distance (km), Consumption (L / 100 km) and Fuel price per liter — prefilled with 500, 7 and 1.5.',
      'Prints the Estimated trip fuel cost as the headline figure and the litres required in the Fuel needed row.',
      'A Cost per 100 km row turns consumption and price into a running cost you can compare across cars or routes.',
      'Recalculates on every keystroke; clearing a field replaces the result with the fill-in prompt instead of an error.',
      'Currency-agnostic output: figures are formatted with commas and two decimals and carry no currency symbol.',
    ],
    steps: [
      'Open the page: Distance (km) shows 500, Consumption (L / 100 km) shows 7 and Fuel price per liter shows 1.5.',
      'Replace Distance (km) with the length of the trip or leg you are budgeting for.',
      'Enter your car’s average consumption in Consumption (L / 100 km) — the combined figure from its trip computer is a fine starting point.',
      'Type the pump price in Fuel price per liter, using the currency you want the answer in.',
      'Read the large number above the table: it is the estimated trip fuel cost, and Fuel needed underneath shows the litres.',
      'Check Cost per 100 km to see what each 100 km costs at that price, then tweak the numbers to compare routes or vehicles.',
    ],
    example:
      'The default screen answers a common question: a 500 km drive in a car that uses 7 L / 100 km at 1.5 per litre. The calculator divides 500 by 100 to get five hundreds, multiplies by 7 for 35 litres, and the headline reads 52.50, while Fuel needed shows 35 L and Cost per 100 km shows 10.50. Change the trip to 640 km, the consumption to 6.5 and the price to 1.75 and the figures become 41.6 L, 72.80 for the trip and 11.38 per 100 km. That last row is the quickest way to tell two cars apart: at the same pump price, different L / 100 km figures separate them on cost alone, before you factor in how far you actually drive.',
    tips: [
      'Consumption has to be in litres per 100 km. If your car reports kilometres per litre or miles per gallon, convert it first with the Fuel Economy Converter so the litres figure is not off by a large factor.',
      'The answer covers fuel only. Tolls, parking, tyres and servicing sit outside the formula, so treat the figure as the energy share of the trip rather than the full driving cost.',
      'Real-world consumption usually exceeds the brochure number: add a litre or two per 100 km for heavy city traffic, air conditioning or a fully loaded car to avoid underestimating.',
      'For a round trip, double Distance (km) before reading the result, or add the return leg as its own calculation and sum the two fuel costs.',
    ],
    privacy: [
      'Distance, consumption and price are evaluated in the browser tab with ordinary JavaScript arithmetic; no request carries them to a server.',
      'Nothing is saved between visits: reloading resets the fields to 500, 7 and 1.5, and there is no history, account or stored trip log.',
      'After the first load the service worker caches the page, so the calculator keeps working with the network off — useful at a fuel station with poor signal.',
    ],
    faqs: [
      [
        'How do I work out the fuel for a 500 km trip?',
        'Put 500 in Distance (km), your car’s figure in Consumption (L / 100 km) and the pump price in Fuel price per liter. With the defaults of 7 and 1.5 the result is 35 litres and a cost of 52.50, shown as Fuel needed 35 L and Cost per 100 km 10.50. Nothing needs submitting; the numbers follow each edit.',
      ],
      [
        'Can I enter miles per gallon or kilometres per litre?',
        'Not directly. Both the consumption field and the price field are tied to litres and kilometres, so an mpg figure would produce nonsense. Convert your economy to L / 100 km with the Fuel Economy Converter first, and use a price per litre rather than a price per gallon.',
      ],
      [
        'Why is there no currency symbol on the result?',
        'The calculator prints plain numbers grouped with commas and two decimals, such as 52.50, so it works unchanged in dollars, euros, pounds or any other currency. Whatever currency you type into Fuel price per liter is the currency the cost is expressed in.',
      ],
      [
        'Does the result include a return journey or road tolls?',
        'No. Distance (km) is treated as one straight figure for the fuel calculation, so a round trip needs double the distance or two separate runs added together. Tolls, ferry fares and parking are not part of the formula, so budget for them separately.',
      ],
    ],
  },

  'salary-to-hourly-calculator': {
    intro:
      'A yearly salary is hard to compare with a job advert that quotes an hourly rate, so this calculator normalises any pay figure into an hourly equivalent and projects it back out across five frames. Enter Pay amount, pick the period it covers in Paid per — Year, Month, Week, Day or Hour — and set Hours worked per week; the result panel prints the Equivalent hourly rate as its headline. Four rows underneath show the same pay as Per day (8 h), Per week, Per month and Per year. The conversions assume a 52-week year and a five-day week, so a monthly figure becomes amount × 12 ÷ 52 per week and a day rate becomes five times the daily amount. The form updates as you type and attaches no currency symbol.',
    bullets: [
      'Paid per offers Year, Month, Week, Day and Hour so any pay figure can be normalised to a single hourly rate.',
      'Hours worked per week is the divisor, so part-time weeks and overtime-heavy roles give different hourly figures for the same salary.',
      'Reports four projections beneath the headline: Per day (8 h), Per week, Per month and Per year, all built from the hourly rate.',
      'Assumes a 52-week year: month pay becomes amount × 12 ÷ 52 per week, day pay becomes five times the daily amount per week.',
      'Updates on every keystroke; zero or blank Hours worked per week leaves the result box on the fill-in prompt rather than dividing by zero.',
    ],
    steps: [
      'Start with the defaults — Pay amount 60000, Paid per Year and Hours worked per week 40 — or type the figure from your offer letter.',
      'Set Paid per to the period the figure refers to: Year, Month, Week, Day or Hour.',
      'Enter weekly hours in Hours worked per week: 40 for a standard full-time contract, 20 for part-time.',
      'Read the headline: it is the Equivalent hourly rate for those hours.',
      'Use the rows below to see the same pay as Per day (8 h), Per week, Per month and Per year.',
      'Compare a salary with an hourly contract by entering the same weekly hours for both and checking their hourly figures side by side.',
    ],
    example:
      'Two offers arrive: a salaried role at 72,000 a year and a contract at 35 an hour. Type 72000, keep Paid per on Year and set Hours worked per week to 40. The headline shows 34.62, with 276.92 Per day (8 h), 1,384.62 Per week, 6,000.00 Per month and 72,000.00 Per year underneath. The contract, entered as 35 with Paid per on Hour, returns 35.00 hourly, 280.00 a day, 1,400.00 a week, 6,066.67 a month and 72,800.00 a year — slightly ahead. If the salaried job asked for 45 hours a week instead, the same 72,000 drops to 30.77 an hour, which suddenly makes the contract look considerably better.',
    tips: [
      'A day rate is assumed to be five days a week: Paid per: Day multiplies the amount by five to build the weekly figure, so a four-day week should be entered as a weekly amount instead.',
      'The Per day (8 h) row is a fixed eight-hour projection of the hourly rate, not your contracted day length; if you work ten-hour days, multiply the hourly figure yourself.',
      'The tool converts pay only. Holiday pay, pension contributions, bonuses and tax are excluded, so compare gross figures with gross figures and adjust for the offer’s benefits afterwards.',
      'For an hourly-to-annual check that includes overtime, fold the overtime hours into Hours worked per week first, or calculate the overtime separately and add the two totals.',
    ],
    privacy: [
      'Pay amount, the pay period and weekly hours are arithmetic inputs evaluated inside the page; nothing is sent to a server.',
      'There is no profile, history or saved timesheet: reloading the page returns the defaults of 60000, Year and 40.',
      'The page is served as a static file and cached by the service worker, so pay figures can be checked with the network switched off.',
    ],
    faqs: [
      [
        'How do I convert a 60,000 salary to an hourly rate?',
        'Leave Pay amount at 60000 and Paid per on Year, then enter 40 in Hours worked per week. Dividing by 52 gives 1,153.85 a week and dividing again by 40 gives an Equivalent hourly rate of 28.85. The rows below show 230.77 Per day (8 h), 1,153.85 Per week, 5,000.00 Per month and 60,000.00 Per year.',
      ],
      [
        'Does the calculator account for holidays or unpaid leave?',
        'No. It assumes you are paid for a full 52-week year at the weekly hours you enter, with no deduction for unpaid leave or extra payment for public holidays. If you take substantial unpaid time off, lower Pay amount or raise the effective hours to reflect what you actually work.',
      ],
      [
        'Can I enter an hourly wage and see the yearly figure?',
        'Yes. Set Paid per to Hour, type the wage in Pay amount and enter your weekly hours. A 25 an hour job at 40 hours returns 25.00 hourly, 200.00 Per day (8 h), 1,000.00 Per week, 4,333.33 Per month and 52,000.00 Per year, which is the number to compare against a salaried offer.',
      ],
      [
        'Why does Per day (8 h) differ from the day rate I typed?',
        'Because the row always projects eight hours from the hourly rate, while a day-paid figure is assumed to cover a five-day week totalling your stated hours. Enter 200 with Paid per on Day and 50 weekly hours and the headline is 20.00 hourly, so Per day (8 h) reads 160.00 even though you typed 200 per day. Use 40 hours for an eight-hour day to make the two agree.',
      ],
    ],
  },

  'aspect-ratio-calculator': {
    intro:
      'This calculator keeps an image or video frame the same shape while resizing it. It takes Original width and Original height, reduces them to their lowest whole-number ratio by dividing both by their greatest common divisor, and then solves the missing dimension: enter New width and the headline returns the New height (same aspect ratio) in pixels, calculated as new width multiplied by original height divided by original width. A single row reports the reduced ratio, so a 1920 by 1080 source shows 16 : 9. The three fields arrive filled with that common example and the answer refreshes with each keystroke. There is no crop, pad or fit option — the maths is pure proportional scaling — and a zero original width or blank field simply shows the fill-in prompt.',
    bullets: [
      'Enter Original width, Original height and New width to get the matching New height (same aspect ratio) in pixels.',
      'The Aspect ratio row reduces the original dimensions by their greatest common divisor, reporting 1920 × 1080 as 16 : 9.',
      'Pure proportional scaling: New height is New width × Original height ÷ Original width, printed to a decimal when it is not whole.',
      'Accepts decimals as well as whole pixels; the ratio row is built from the original dimensions rounded to whole numbers.',
      'Live recalculation with no submit button, and the fill-in prompt appears if Original width is zero or a field is empty.',
    ],
    steps: [
      'Open the tool: Original width is 1920, Original height is 1080 and New width is 1280, so the result already reads 720 px and 16 : 9.',
      'Replace Original width and Original height with the dimensions of the image, video frame or canvas you have.',
      'Read the Aspect ratio row to confirm the shape is the one you expect before resizing.',
      'Type the target width in New width, keeping both width figures in the same unit.',
      'Read the headline to get the New height (same aspect ratio) in px.',
      'Change New width to test a few sizes; the ratio row stays fixed to the original dimensions while the height follows the new width.',
    ],
    example:
      'A designer downsizing a 4000 × 3000 camera JPEG for the web types 4000 and 3000 into the original fields, and the Aspect ratio row reduces them to 4 : 3. Setting New width to 1600 returns 1,200 px as the new height, so the preview is 1600 × 1200 with no stretching. For a video thumbnail taken from a 1920 × 1080 source, the ratio reads 16 : 9 and a New width of 1000 gives 562.5 px — the tool prints the decimal rather than rounding it away. That is useful when a destination demands an exact height of 600: entering it as the new width with the original dimensions transposed returns the width you need.',
    tips: [
      'Both width figures must use the same unit and the height comes back in the unit of Original height. Mixing centimetres with pixels breaks the result without any warning.',
      'The ratio row describes the original dimensions only. If it reads something odd like 683 : 384 for a 1366 × 768 screen, the size simply is not a clean standard shape; the scaling itself is still exact.',
      'To find a new width from a target height, swap the roles: put the target height in New width, enter the original height in Original width and the original width in Original height, then read the headline as the width.',
      'This tool only scales. For cropping, letterboxing or padding to a target ratio, use an image resizer or editor; the calculator never trims or adds pixels.',
    ],
    privacy: [
      'The three dimensions are evaluated in the browser tab using a greatest-common-divisor loop and one division; no request sends them to a server.',
      'Nothing is stored between visits: reload the page and the fields return to 1920, 1080 and 1280, with no history or account attached.',
      'Once loaded, the page is cached by the service worker, so the calculator keeps working offline while you size assets on a plane or in a meeting room.',
    ],
    faqs: [
      [
        'How do I scale 1920 × 1080 down to a 720p height?',
        'Put 1920 and 1080 in the two original fields and 1280 in New width. The headline returns 720 px and the Aspect ratio row confirms 16 : 9. If you already know the height you want and need the width, transpose the original fields and enter the target height as New width instead.',
      ],
      [
        'Why does my 1366 × 768 screen show a ratio of 683 : 384?',
        'The ratio is the exact original dimensions divided by their greatest common divisor, and 1366 and 768 only share a factor of two. That is mathematically correct for a screen that is close to, but not exactly, 16 : 9. Scaling with the resulting pixel figure still preserves the original proportions.',
      ],
      [
        'Can I enter a height and get the width directly?',
        'The form has a fixed input role: New width is always the value you supply, and the result is a height. To go the other way, enter the target height as New width and place the original height in Original width and the original width in Original height; the headline then returns the width.',
      ],
      [
        'What happens with decimal sizes or a width of zero?',
        'Decimals are accepted in every field and the new height is printed with a decimal when needed, because the calculation is a plain division rather than an integer operation. The fewest surprises come from whole numbers. An Original width of zero or any empty field blanks the result with the fill-in prompt instead of showing an error.',
      ],
    ],
  },
};
