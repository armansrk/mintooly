import assert from 'node:assert/strict';

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function field(page, label) {
  return page.locator('#tool-mount label.tn-field').filter({
    has: page.locator('span.tn-field-label', { hasText: new RegExp(`^${esc(label)}$`) }),
  });
}

async function setInput(page, label, value) {
  const el = field(page, label).locator('input, textarea, select').first();
  await el.fill(String(value));
}

async function setSelect(page, label, value) {
  await field(page, label).locator('select').first().selectOption(value);
}

async function main(page) {
  return (await page.locator('#tool-mount .tn-result-box .tn-result-main').first().textContent()).trim();
}

async function sub(page) {
  return (await page.locator('#tool-mount .tn-result-box .tn-result-sub').first().textContent()).trim();
}

async function row(page, label) {
  const tr = page.locator('#tool-mount .tn-result-box table.tn-table tr').filter({
    has: page.locator('th', { hasText: new RegExp(`^${esc(label)}$`) }),
  });
  assert.equal(await tr.count(), 1, `one result row labelled "${label}"`);
  return (await tr.locator('td').textContent()).trim();
}

async function expectResult(page, { main: m, sub: s, rows }) {
  if (m !== undefined) assert.equal(await main(page), m);
  if (s !== undefined) assert.equal(await sub(page), s);
  for (const [label, val] of Object.entries(rows || {})) assert.equal(await row(page, label), val);
}

/* ---------- unit converter (kind driven) ---------- */
function unitTest({ value, from, to, expected }) {
  return async (page) => {
    await setSelect(page, 'From', from);
    await setSelect(page, 'To', to);
    await setInput(page, 'Value', value);
    await expectResult(page, {
      main: `${expected} ${to}`,
      sub: `${value} ${from} = ${expected} ${to}`,
    });
  };
}

/* ---------- unit pair (fixed from -> to) ---------- */
function pairTest({ value, from, to, expected }) {
  return async (page) => {
    await setInput(page, `${from} → ${to}`, value);
    await expectResult(page, {
      main: `${expected} ${to}`,
      sub: `${value} ${from} = ${expected} ${to}`,
    });
  };
}

export default {
  /* ============================ UNIT CONVERTERS ============================ */
  'length-converter': async (page) => {
    await unitTest({ value: 10, from: 'Meter', to: 'Foot', expected: '32.80839895' })(page);
    await page.locator('#tool-mount button:has-text("Swap units")').click();
    await expectResult(page, { main: '3.048 Meter', sub: '10 Foot = 3.048 Meter' });
  },
  'weight-converter': async (page) => {
    await unitTest({ value: 2, from: 'Kilogram', to: 'Pound', expected: '4.40924884' })(page);
    await setInput(page, 'Value', '');
    assert.equal((await page.locator('#tool-mount .tn-result-box').textContent()).trim(), 'Enter a value to convert.');
  },
  'temperature-converter': async (page) => {
    await unitTest({ value: 100, from: 'Celsius', to: 'Fahrenheit', expected: '212' })(page);
    await unitTest({ value: 0, from: 'Celsius', to: 'Fahrenheit', expected: '32' })(page);
    await unitTest({ value: 0, from: 'Celsius', to: 'Kelvin', expected: '273.15' })(page);
  },
  'area-converter': unitTest({ value: 1, from: 'Hectare', to: 'Square meter', expected: '10,000' }),
  'volume-converter': unitTest({ value: 1, from: 'Gallon (US)', to: 'Liter', expected: '3.78541' }),
  'speed-converter': unitTest({ value: 1, from: 'Kilometer per hour', to: 'Meter per second', expected: '0.277778' }),
  'time-converter': unitTest({ value: 1, from: 'Hour', to: 'Minute', expected: '60' }),
  'data-storage-converter': unitTest({ value: 1, from: 'Kilobyte (KB)', to: 'Byte', expected: '1,024' }),
  'pressure-converter': unitTest({ value: 1, from: 'Atmosphere', to: 'Pascal', expected: '101,325' }),
  'energy-converter': unitTest({ value: 1, from: 'Kilowatt-hour', to: 'Joule', expected: '3,600,000' }),
  'power-converter': unitTest({ value: 1, from: 'Horsepower', to: 'Watt', expected: '745.7' }),
  'angle-converter': unitTest({ value: 180, from: 'Degree', to: 'Radian', expected: '3.14159265' }),
  'frequency-converter': unitTest({ value: 1, from: 'Gigahertz', to: 'Megahertz', expected: '1,000' }),
  'fuel-economy-converter': async (page) => {
    await unitTest({ value: 5, from: 'Liters per 100 km', to: 'Kilometers per liter', expected: '20' })(page);
    await unitTest({ value: 5, from: 'Liters per 100 km', to: 'Miles per gallon (US)', expected: '47.043' })(page);
  },
  'number-base-converter': async (page) => {
    await unitTest({ value: 255, from: 'Decimal', to: 'Hexadecimal', expected: 'FF' })(page);
    await unitTest({ value: 10, from: 'Decimal', to: 'Binary', expected: '1010' })(page);
    await unitTest({ value: 'ff', from: 'Hexadecimal', to: 'Decimal', expected: '255' })(page);
  },

  'kg-to-lbs': pairTest({ value: 2, from: 'Kilogram', to: 'Pound', expected: '4.40924884' }),
  'lbs-to-kg': pairTest({ value: 10, from: 'Pound', to: 'Kilogram', expected: '4.53592' }),
  'cm-to-inches': pairTest({ value: 2.54, from: 'Centimeter', to: 'Inch', expected: '1' }),
  'inches-to-cm': pairTest({ value: 10, from: 'Inch', to: 'Centimeter', expected: '25.4' }),
  'km-to-miles': pairTest({ value: 5, from: 'Kilometer', to: 'Mile', expected: '3.10685596' }),
  'miles-to-km': pairTest({ value: 10, from: 'Mile', to: 'Kilometer', expected: '16.09344' }),
  'celsius-to-fahrenheit': async (page) => {
    await pairTest({ value: 0, from: 'Celsius', to: 'Fahrenheit', expected: '32' })(page);
    await pairTest({ value: 100, from: 'Celsius', to: 'Fahrenheit', expected: '212' })(page);
  },
  'fahrenheit-to-celsius': async (page) => {
    await pairTest({ value: 98.6, from: 'Fahrenheit', to: 'Celsius', expected: '37' })(page);
    await pairTest({ value: 32, from: 'Fahrenheit', to: 'Celsius', expected: '0' })(page);
  },

  /* ============================ CALCULATORS ============================ */
  'percentage-calculator': async (page) => {
    await setInput(page, 'Percentage (%)', 20);
    await setInput(page, 'Of number', 250);
    await setInput(page, 'Or: value', 50);
    await setInput(page, 'Is what % of', 200);
    await expectResult(page, {
      main: '50',
      sub: '20% of 250 = 50',
      rows: { 'Value is % of total': '25%' },
    });
  },
  'percent-change-calculator': async (page) => {
    await setInput(page, 'Original value', 100);
    await setInput(page, 'New value', 125);
    await expectResult(page, {
      main: '+25%',
      sub: 'Percentage increase',
      rows: { 'Absolute difference': '25' },
    });
    await setInput(page, 'Original value', 200);
    await setInput(page, 'New value', 150);
    await expectResult(page, { main: '-25%', sub: 'Percentage decrease' });
  },
  'discount-calculator': async (page) => {
    await expectResult(page, {
      main: '80.00',
      sub: 'You save 20.00 (20% off)',
      rows: { 'Original price': '100.00', 'Discount amount': '20.00', 'Final price': '80.00' },
    });
    await setInput(page, 'Original price', 250);
    await setInput(page, 'Discount (%)', 30);
    await expectResult(page, { main: '175.00', sub: 'You save 75.00 (30% off)' });
  },
  'tip-calculator': async (page) => {
    await expectResult(page, {
      main: '28.75',
      sub: 'Total per person',
      rows: { 'Tip amount': '7.50', 'Total bill': '57.50', 'Per person': '28.75' },
    });
    await setInput(page, 'Bill amount', 100);
    await setInput(page, 'Tip (%)', 20);
    await setInput(page, 'Number of people', 4);
    await expectResult(page, { main: '30.00', rows: { 'Tip amount': '20.00', 'Total bill': '120.00' } });
  },
  'vat-calculator': async (page) => {
    await expectResult(page, {
      main: '110.00',
      sub: 'Price including VAT',
      rows: { 'Net (excl. VAT)': '100.00', 'VAT amount': '10.00', 'Gross (incl. VAT)': '110.00' },
    });
    await setSelect(page, 'Mode', 'remove');
    await setInput(page, 'Amount', 120);
    await setInput(page, 'VAT rate (%)', 10);
    await expectResult(page, {
      main: '120.00',
      sub: 'Price excluding VAT',
      rows: { 'Net (excl. VAT)': '109.09', 'VAT amount': '10.91', 'Gross (incl. VAT)': '120.00' },
    });
  },
  'markup-calculator': async (page) => {
    await expectResult(page, {
      main: '130.00',
      sub: 'Selling price',
      rows: { Profit: '30.00', 'Selling price': '130.00' },
    });
  },
  'margin-calculator': async (page) => {
    await expectResult(page, {
      main: '40%',
      sub: 'Gross profit margin',
      rows: { Profit: '40.00', Markup: '66.66666667%' },
    });
  },
  'simple-interest-calculator': async (page) => {
    await expectResult(page, {
      main: '1,500.00',
      sub: 'Simple interest',
      rows: { 'Total amount': '11,500.00' },
    });
    await setInput(page, 'Principal', 2000);
    await setInput(page, 'Annual interest rate (%)', 4);
    await setInput(page, 'Time (years)', 5);
    await expectResult(page, { main: '400.00', rows: { 'Total amount': '2,400.00' } });
  },
  'compound-interest-calculator': async (page) => {
    await expectResult(page, {
      main: '20,096.61',
      sub: 'Future value',
      rows: { 'Total contributed': '10,000.00', 'Interest earned': '10,096.61' },
    });
  },
  'loan-emi-calculator': async (page) => {
    await expectResult(page, {
      main: '1,375.77',
      sub: 'Monthly payment',
      rows: { 'Total paid': '330,185.91', 'Total interest': '130,185.91', 'Number of payments': '240' },
    });
  },
  'bmi-calculator': async (page) => {
    await expectResult(page, {
      main: '22.85714286',
      sub: 'Normal weight',
      rows: { BMI: '22.9', Category: 'Normal weight' },
    });
  },
  'calorie-calculator': async (page) => {
    await expectResult(page, {
      main: '2633 kcal',
      sub: 'Estimated daily calories',
      rows: { BMR: '1699 kcal', 'Lose weight': '2133 kcal/day', 'Gain weight': '3133 kcal/day' },
    });
  },
  'age-calculator': async (page) => {
    await setInput(page, 'Date of birth', '1990-06-15');
    await setInput(page, 'Age at date (optional)', '2020-06-20');
    await expectResult(page, {
      main: '30 years, 0 months, 5 days',
      sub: 'Exact age',
      rows: { 'Total days': '10,963', 'Total weeks': '1,566', 'Total hours': '263,112' },
    });
  },
  'date-difference-calculator': async (page) => {
    await setInput(page, 'Start date', '2024-01-01');
    await setInput(page, 'End date', '2024-03-01');
    await expectResult(page, {
      main: '60 days',
      sub: 'From start to end',
      rows: { Weeks: '8.57142857', 'Months (approx.)': '1.97109067', Hours: '1,440' },
    });
  },
  'date-add-calculator': async (page) => {
    await setInput(page, 'Start date', '2024-01-15');
    await setInput(page, 'Add / subtract days', 30);
    await setInput(page, 'Add / subtract months', 0);
    await setInput(page, 'Add / subtract years', 0);
    await expectResult(page, {
      main: 'Wednesday, February 14, 2024',
      sub: 'Resulting date',
      rows: { 'ISO date': '2024-02-14' },
    });
  },
  'time-duration-calculator': async (page) => {
    await expectResult(page, {
      main: '8 h 30 min',
      sub: 'Duration',
      rows: { 'Total minutes': '510', 'Decimal hours': '8.50' },
    });
    await setInput(page, 'Start time', '22:00');
    await setInput(page, 'End time', '01:30');
    await expectResult(page, { main: '3 h 30 min', rows: { 'Total minutes': '210', 'Decimal hours': '3.50' } });
  },
  'aspect-ratio-calculator': async (page) => {
    await expectResult(page, {
      main: '720 px',
      sub: 'New height (same aspect ratio)',
      rows: { 'Aspect ratio': '16 : 9' },
    });
    await setInput(page, 'New width', 640);
    await expectResult(page, { main: '360 px', rows: { 'Aspect ratio': '16 : 9' } });
  },
  'average-calculator': async (page) => {
    await expectResult(page, {
      main: '30',
      sub: 'Average (mean)',
      rows: { Count: '5', Sum: '150', Median: '30', Mode: 'No mode', Min: '10', Max: '50' },
    });
    await setInput(page, 'Numbers (comma separated)', '1, 2, 2, 3, 10');
    await expectResult(page, { main: '3.6', rows: { Count: '5', Sum: '18', Median: '2', Mode: '2', Max: '10' } });
  },
  'standard-deviation-calculator': async (page) => {
    await expectResult(page, {
      main: '6.05805249',
      sub: 'Sample standard deviation',
      rows: { 'Population SD': '5.41848687', Mean: '11.8', Count: '5' },
    });
  },
  'fraction-to-decimal-converter': async (page) => {
    await expectResult(page, {
      main: '0.375',
      sub: '3/8 as a decimal',
      rows: { Percentage: '37.5%', 'Simplified fraction': '3/8' },
    });
    await setInput(page, 'Numerator', 6);
    await setInput(page, 'Denominator', 9);
    await expectResult(page, { main: '0.66666667', rows: { Percentage: '66.66666667%', 'Simplified fraction': '2/3' } });
  },
  'roman-numeral-converter': async (page) => {
    await expectResult(page, { main: 'MMXXVI', sub: 'Roman numeral', rows: { Decimal: '2026' } });
    await setInput(page, 'Number (1–3999) or Roman numeral', 'mcmxcix');
    await expectResult(page, { main: '1999', sub: 'Decimal value', rows: { 'Roman numeral': 'MCMXCIX' } });
    await setInput(page, 'Number (1–3999) or Roman numeral', '4000');
    await expectResult(page, { main: '—', sub: 'Enter a number between 1 and 3999' });
  },
  'electricity-cost-calculator': async (page) => {
    await setInput(page, 'Power (watts)', 1000);
    await setInput(page, 'Hours used per day', 5);
    await setInput(page, 'Price per kWh', 0.15);
    await expectResult(page, {
      main: '0.75',
      sub: 'Cost per day',
      rows: { 'Per month (30 days)': '22.50', 'Per year': '273.75', 'Energy per day': '5 kWh' },
    });
  },
  'fuel-cost-calculator': async (page) => {
    await expectResult(page, {
      main: '52.50',
      sub: 'Estimated trip fuel cost',
      rows: { 'Fuel needed': '35 L', 'Cost per 100 km': '10.50' },
    });
  },
  'square-root-calculator': async (page) => {
    await expectResult(page, {
      main: '12',
      sub: 'Square root',
      rows: { 'Cube root': '5.24148279', Squared: '20,736' },
    });
    await setInput(page, 'Number', -4);
    await expectResult(page, { main: '—', sub: 'Square root is not a real number for negatives' });
  },
  'gpa-calculator': async (page) => {
    const gpaRows = page.locator('#tool-mount .tn-gpa-row');
    assert.equal(await gpaRows.count(), 3);
    await expectResult(page, {
      main: '4.00',
      sub: 'GPA on a 4.0 scale · 3 courses',
      rows: { 'Total credits': '9', 'Total grade points': '36', GPA: '4.00' },
    });
    await gpaRows.nth(1).locator('select').selectOption('3');
    await expectResult(page, {
      main: '3.67',
      sub: 'GPA on a 4.0 scale · 3 courses',
      rows: { 'Total credits': '9', 'Total grade points': '33', GPA: '3.67' },
    });
    await gpaRows.nth(1).locator('input').fill('4');
    await expectResult(page, { main: '3.60', rows: { 'Total credits': '10', 'Total grade points': '36', GPA: '3.60' } });
    await gpaRows.nth(2).locator('button:has-text("Remove")').click();
    await expectResult(page, { main: '3.43', sub: 'GPA on a 4.0 scale · 2 courses', rows: { 'Total credits': '7', 'Total grade points': '24', GPA: '3.43' } });
  },
  'salary-to-hourly-calculator': async (page) => {
    await expectResult(page, {
      main: '28.85',
      sub: 'Equivalent hourly rate',
      rows: {
        'Per day (8 h)': '230.77',
        'Per week': '1,153.85',
        'Per month': '5,000.00',
        'Per year': '60,000.00',
      },
    });
    await setSelect(page, 'Paid per', 'month');
    await setInput(page, 'Pay amount', 5000);
    await expectResult(page, { main: '28.85', rows: { 'Per year': '60,000.00' } });
    await setSelect(page, 'Paid per', 'hour');
    await setInput(page, 'Pay amount', 25);
    await setInput(page, 'Hours worked per week', 40);
    await expectResult(page, { main: '25.00', rows: { 'Per week': '1,000.00', 'Per month': '4,333.33', 'Per year': '52,000.00' } });
  },

  'jalali-date-converter': async (page) => {
    const rows = () => page.locator('#tool-mount table.tn-table tbody tr').evaluateAll((trs) =>
      Object.fromEntries(trs.map((tr) => [tr.querySelector('th').textContent, tr.querySelector('td').textContent]))
    );
    await setInput(page, 'Gregorian date', '2024-03-20');
    assert.deepEqual(await rows(), {
      Gregorian: 'Wednesday, 20 March 2024',
      'Jalali (Solar Hijri)': 'Wednesday, 1 Farvardin 1403',
      ISO: '2024-03-20',
      'Jalali year length': 'Leap year (366 days) — Esfand has 30 days',
      'Next Nowruz': '2025-03-21 — 366 days away',
    });
    assert.equal(await field(page, 'Jalali year').locator('input').inputValue(), '1403');
    assert.equal(await field(page, 'Month').locator('select').inputValue(), '1');
    assert.equal(await field(page, 'Day').locator('select').inputValue(), '1');

    await setInput(page, 'Jalali year', '1402');
    await setSelect(page, 'Month', '12');
    await setSelect(page, 'Day', '29');
    assert.equal(await field(page, 'Gregorian date').locator('input').inputValue(), '2024-03-19');
    assert.deepEqual(await rows(), {
      Gregorian: 'Tuesday, 19 March 2024',
      'Jalali (Solar Hijri)': 'Tuesday, 29 Esfand 1402',
      ISO: '2024-03-19',
      'Jalali year length': 'Common year (365 days) — Esfand has 29 days',
      'Next Nowruz': '2024-03-20 — 1 day away',
    });

    await setSelect(page, 'Day', '30');
    assert.equal(await field(page, 'Day').locator('select').inputValue(), '29', 'day clamps to Esfand 29 in a common year');
    assert.equal(await field(page, 'Gregorian date').locator('input').inputValue(), '2024-03-19');

    await setInput(page, 'Jalali year', '1403');
    await setSelect(page, 'Day', '30');
    assert.equal(await field(page, 'Gregorian date').locator('input').inputValue(), '2025-03-20', 'Esfand 30 exists in leap year 1403');
    assert.equal((await rows())['Jalali (Solar Hijri)'], 'Thursday, 30 Esfand 1403');

    await setInput(page, 'Gregorian date', '2000-01-01');
    let r = await rows();
    assert.equal(r['Jalali (Solar Hijri)'], 'Saturday, 11 Dey 1378');
    assert.equal(r['Gregorian'], 'Saturday, 1 January 2000');
    assert.equal(r.ISO, '2000-01-01');

    const T = new Date('2027-06-15T12:00:00Z');
    await page.clock.install({ time: T });
    await page.clock.setFixedTime(T);
    await page.locator('#tool-mount button:has-text("Today")').click();
    assert.equal(await field(page, 'Gregorian date').locator('input').inputValue(), '2027-06-15');
    r = await rows();
    assert.equal(r['Jalali (Solar Hijri)'], 'Tuesday, 25 Khordad 1406');
  },
};
