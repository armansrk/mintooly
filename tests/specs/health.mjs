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

async function boxText(page) {
  return (await page.locator('#tool-mount .tn-result-box').textContent()).trim();
}

export default {
  'water-intake-calculator': async (page) => {
    await expectResult(page, {
      main: '2.80 L per day',
      sub: '11.20 cups of 250 ml',
      rows: {
        'Millilitres per day': '2800 ml',
        'Cups (250 ml)': '11.20',
        'Glasses (240 ml / 8 oz)': '11.67',
        'Litres per day': '2.80',
      },
    });
    await setSelect(page, 'Unit', 'lb');
    await setInput(page, 'Weight', 154);
    await setInput(page, 'Exercise (minutes per day)', 60);
    await setSelect(page, 'Climate', 'hot');
    await expectResult(page, {
      main: '3.62 L per day',
      sub: '14.47 cups of 250 ml',
      rows: {
        'Millilitres per day': '3617 ml',
        'Cups (250 ml)': '14.47',
        'Glasses (240 ml / 8 oz)': '15.07',
        'Litres per day': '3.62',
      },
    });
    await setInput(page, 'Weight', '');
    assert.equal(await boxText(page), 'Fill in the fields to see the result.');
  },

  'sleep-calculator': async (page) => {
    await expectResult(page, {
      main: 'Bed at 23:15',
      sub: '5 sleep cycles · 7 h 30 min of sleep',
      rows: {
        '6 cycles (9 h sleep)': '21:45',
        '5 cycles (7 h 30 min sleep)': '23:15',
        '4 cycles (6 h sleep)': '00:45',
      },
    });
    await setSelect(page, 'Mode', 'bed');
    await setInput(page, 'Time', '23:00');
    await expectResult(page, {
      main: 'Wake up at 06:45',
      rows: {
        '6 cycles (9 h sleep)': '08:15',
        '5 cycles (7 h 30 min sleep)': '06:45',
        '4 cycles (6 h sleep)': '05:15',
      },
    });
    await setSelect(page, 'Mode', 'wake');
    await setInput(page, 'Time', '06:30');
    await expectResult(page, {
      main: 'Bed at 22:45',
      rows: {
        '6 cycles (9 h sleep)': '21:15',
        '5 cycles (7 h 30 min sleep)': '22:45',
        '4 cycles (6 h sleep)': '00:15',
      },
    });
    await setInput(page, 'Time', '');
    assert.equal(await boxText(page), 'Fill in the fields to see the result.');
  },

  'heart-rate-zones-calculator': async (page) => {
    await expectResult(page, {
      main: '187 bpm',
      sub: 'Estimated maximum heart rate (Tanaka)',
      rows: {
        'Method': '% of maximum HR',
        'Zone 1 (50–60%)': '94–112 bpm',
        'Zone 2 (60–70%)': '112–131 bpm',
        'Zone 3 (70–80%)': '131–150 bpm',
        'Zone 4 (80–90%)': '150–168 bpm',
        'Zone 5 (90–100%)': '168–187 bpm',
      },
    });
    await setInput(page, 'Age (years)', 40);
    await setInput(page, 'Resting heart rate (bpm, optional)', 60);
    await setSelect(page, 'Method', 'karvonen');
    await expectResult(page, {
      main: '180 bpm',
      rows: {
        'Method': 'Karvonen (resting 60 bpm)',
        'Zone 1 (50–60%)': '120–132 bpm',
        'Zone 2 (60–70%)': '132–144 bpm',
        'Zone 3 (70–80%)': '144–156 bpm',
        'Zone 4 (80–90%)': '156–168 bpm',
        'Zone 5 (90–100%)': '168–180 bpm',
      },
    });
    await setSelect(page, 'Method', 'percent');
    await expectResult(page, {
      main: '180 bpm',
      rows: {
        'Method': '% of maximum HR',
        'Zone 1 (50–60%)': '90–108 bpm',
        'Zone 5 (90–100%)': '162–180 bpm',
      },
    });
    await setInput(page, 'Age (years)', '');
    assert.equal(await boxText(page), 'Fill in the fields to see the result.');
  },

  'body-fat-calculator': async (page) => {
    await expectResult(page, {
      main: '16.9%',
      sub: 'Fitness (ACE)',
      rows: {
        'Category': 'Fitness',
        'Fat mass': '12.7 kg',
        'Lean body mass': '62.3 kg',
        'Equation': 'US Navy (metric, cm)',
      },
    });
    await setSelect(page, 'Sex', 'female');
    await setInput(page, 'Height', 165);
    await setInput(page, 'Weight', 60);
    await setInput(page, 'Neck', 32);
    await setInput(page, 'Waist', 72);
    await setInput(page, 'Hip', 96);
    await expectResult(page, {
      main: '26.4%',
      sub: 'Average (ACE)',
      rows: {
        'Category': 'Average',
        'Fat mass': '15.8 kg',
        'Lean body mass': '44.2 kg',
        'Equation': 'US Navy (metric, cm)',
      },
    });
    await setSelect(page, 'Sex', 'male');
    await setSelect(page, 'Units', 'imperial');
    await setInput(page, 'Height', 70);
    await setInput(page, 'Weight', 170);
    await setInput(page, 'Neck', 15);
    await setInput(page, 'Waist', 34);
    await expectResult(page, {
      main: '17.5%',
      sub: 'Fitness (ACE)',
      rows: {
        'Fat mass': '29.8 lb',
        'Lean body mass': '140.2 lb',
        'Equation': 'US Navy (imperial, inches)',
      },
    });
    await setSelect(page, 'Units', 'metric');
    await setInput(page, 'Height', 175);
    await setInput(page, 'Neck', 38);
    await setInput(page, 'Waist', 30);
    assert.equal(await boxText(page), 'Fill in the fields to see the result.');
  },

  'pace-calculator': async (page) => {
    await expectResult(page, {
      main: '5:00 /km',
      sub: '8:03 /mi',
      rows: {
        'Pace per km': '5:00',
        'Pace per mile': '8:03',
        'Speed': '12.00 km/h',
        'Total distance': '5.00 km',
      },
    });
    await setSelect(page, 'Distance', 'half');
    await setInput(page, 'Hours', 1);
    await setInput(page, 'Minutes', 45);
    await setInput(page, 'Seconds', 0);
    await expectResult(page, {
      main: '4:59 /km',
      sub: '8:01 /mi',
      rows: {
        'Pace per km': '4:59',
        'Pace per mile': '8:01',
        'Speed': '12.06 km/h',
        'Total distance': '21.10 km',
      },
    });
    await setSelect(page, 'Distance', 'custom');
    await setInput(page, 'Custom distance', 10);
    await setSelect(page, 'Custom distance unit', 'mi');
    await setInput(page, 'Hours', 1);
    await setInput(page, 'Minutes', 30);
    await setInput(page, 'Seconds', 0);
    await expectResult(page, {
      main: '5:36 /km',
      sub: '9:00 /mi',
      rows: {
        'Pace per km': '5:36',
        'Pace per mile': '9:00',
        'Speed': '10.73 km/h',
        'Total distance': '16.09 km',
      },
    });
    await setSelect(page, 'Distance', '5k');
    await setInput(page, 'Hours', 0);
    await setInput(page, 'Minutes', 0);
    await setInput(page, 'Seconds', 0);
    assert.equal(await boxText(page), 'Fill in the fields to see the result.');
  },

  'ideal-weight-calculator': async (page) => {
    await expectResult(page, {
      main: '56.7–76.3 kg',
      sub: 'Healthy BMI weight range (18.5–24.9)',
      rows: {
        'Robinson formula': '68.9 kg',
        'Miller formula': '68.7 kg',
        'Devine formula': '70.5 kg',
        'Hamwi formula': '72.0 kg',
        'Healthy BMI range': '56.7–76.3 kg',
      },
    });
    await setSelect(page, 'Height unit', 'ftin');
    await setSelect(page, 'Sex', 'female');
    await expectResult(page, {
      main: '125.3–168.6 lb',
      rows: {
        'Robinson formula': '141.8 lb',
        'Miller formula': '144.1 lb',
        'Devine formula': '145.9 lb',
        'Hamwi formula': '144.0 lb',
        'Healthy BMI range': '125.3–168.6 lb',
      },
    });
    await setSelect(page, 'Height unit', 'cm');
    await setInput(page, 'Height (cm)', 160);
    await expectResult(page, {
      main: '47.4–63.7 kg',
      rows: {
        'Robinson formula': '54.1 kg',
        'Miller formula': '57.2 kg',
        'Devine formula': '52.4 kg',
        'Hamwi formula': '52.1 kg',
        'Healthy BMI range': '47.4–63.7 kg',
      },
    });
    await setInput(page, 'Height (cm)', '');
    assert.equal(await boxText(page), 'Fill in the fields to see the result.');
  },

  'one-rep-max-calculator': async (page) => {
    await expectResult(page, {
      main: '93.3 kg',
      sub: 'Estimated one-rep max (Epley)',
      rows: {
        'Brzycki 1RM': '90.0 kg',
        '95% of 1RM': '88.7 kg (~2 reps)',
        '90% of 1RM': '84.0 kg (~3 reps)',
        '85% of 1RM': '79.3 kg (~5 reps)',
        '80% of 1RM': '74.7 kg (~8 reps)',
        '75% of 1RM': '70.0 kg (~10 reps)',
        '70% of 1RM': '65.3 kg (~13 reps)',
      },
    });
    await setInput(page, 'Weight lifted', 225);
    await setSelect(page, 'Unit', 'lb');
    await setInput(page, 'Reps', 3);
    await expectResult(page, {
      main: '247.5 lb',
      rows: {
        'Brzycki 1RM': '238.2 lb',
        '95% of 1RM': '235.1 lb (~2 reps)',
        '90% of 1RM': '222.8 lb (~3 reps)',
        '85% of 1RM': '210.4 lb (~5 reps)',
        '80% of 1RM': '198.0 lb (~8 reps)',
        '75% of 1RM': '185.6 lb (~10 reps)',
        '70% of 1RM': '173.3 lb (~13 reps)',
      },
    });
    await setInput(page, 'Reps', 25);
    await expectResult(page, { main: '—', sub: 'Reps must be between 1 and 20' });
    const note = (await page.locator('#tool-mount .tn-result-box .tn-result-note').textContent()).trim();
    assert.match(note, /1 to 20 repetitions/);
    await setInput(page, 'Weight lifted', '');
    assert.equal(await boxText(page), 'Fill in the fields to see the result.');
  },
};
