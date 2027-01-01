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

async function expectEmpty(page) {
  assert.equal((await page.locator('#tool-mount .tn-result-box').textContent()).trim(), 'Fill in the fields to see the result.');
}

async function outputValue(page) {
  return page.locator('#tool-mount textarea.tn-output').inputValue();
}

export default {
  /* ============================ RECIPE SCALER ============================ */
  'recipe-scaler': async (page) => {
    await expectResult(page, {
      main: '1.5×',
      sub: 'Scale factor from 4 to 6 servings',
      rows: {
        'Original servings': '4',
        'New servings': '6',
        'Scale factor': '1.5×',
        'Lines scaled': '4',
        'Lines left unchanged': '0',
      },
    });
    assert.equal(await outputValue(page), '3 cups flour\n0.75 tsp salt\n4.5 eggs\n2.25 cups milk');

    await setInput(page, 'Ingredient list', '1 1/2 cups sugar\n½ tsp vanilla\n2-3 cloves garlic\n1/3 cup oil\npinch of salt\nbananas, sliced');
    await setInput(page, 'Original servings', 2);
    await setInput(page, 'New servings', 5);
    await expectResult(page, {
      main: '2.5×',
      sub: 'Scale factor from 2 to 5 servings',
      rows: {
        'Scale factor': '2.5×',
        'Lines scaled': '4',
        'Lines left unchanged': '2',
      },
    });
    assert.equal(await outputValue(page), '3.75 cups sugar\n1.25 tsp vanilla\n5-7.5 cloves garlic\n0.833 cup oil\npinch of salt\nbananas, sliced');

    await setInput(page, 'New servings', 0);
    await expectEmpty(page);
    assert.equal(await outputValue(page), '');
    await setInput(page, 'New servings', 5);
    await setInput(page, 'Ingredient list', '');
    await expectEmpty(page);
  },

  /* ============================ COOKING UNIT CONVERTER ============================ */
  'cooking-converter': async (page) => {
    await expectResult(page, {
      main: '125.00 g',
      sub: '1 cups of All-purpose flour = 125.00 g',
      rows: {
        'Grams per US cup': '125 g',
        'In grams': '125.00 g',
        'In milliliters': '236.59 ml',
      },
    });

    await setSelect(page, 'Ingredient', 'Granulated sugar');
    await setSelect(page, 'From unit', 'g');
    await setSelect(page, 'To unit', 'cups');
    await setInput(page, 'Value', 250);
    await expectResult(page, {
      main: '1.25 cups',
      sub: '250 g of Granulated sugar = 1.25 cups',
      rows: {
        'Grams per US cup': '200 g',
        'In grams': '250.00 g',
        'In milliliters': '295.74 ml',
      },
    });

    await setSelect(page, 'Ingredient', 'Olive oil');
    await setSelect(page, 'From unit', 'tbsp');
    await setSelect(page, 'To unit', 'g');
    await setInput(page, 'Value', 2);
    await expectResult(page, {
      main: '27.00 g',
      sub: '2 tablespoons of Olive oil = 27.00 g',
      rows: { 'Grams per US cup': '216 g', 'In grams': '27.00 g' },
    });

    await setInput(page, 'Value', '');
    await expectEmpty(page);
  },

  /* ============================ OVEN TEMPERATURE ============================ */
  'oven-temperature-converter': async (page) => {
    await expectResult(page, {
      main: '180 °C conventional',
      sub: '356 °F · fan 160 °C · gas mark 4',
      rows: {
        '°C conventional': '180 °C',
        '°C fan': '160 °C',
        '°F': '356 °F',
        'Nearest gas mark': 'Gas mark 4 (180°C / 350°F)',
      },
    });

    await setSelect(page, 'Unit', 'f');
    await setInput(page, 'Temperature or gas mark', 400);
    await expectResult(page, {
      main: '204 °C conventional',
      sub: '400 °F · fan 184 °C · gas mark 6',
      rows: {
        '°C conventional': '204 °C',
        '°C fan': '184 °C',
        '°F': '400 °F',
        'Nearest gas mark': 'Gas mark 6 (200°C / 400°F)',
      },
    });

    await setSelect(page, 'Unit', 'gas');
    await setInput(page, 'Temperature or gas mark', 5);
    await expectResult(page, {
      main: '190 °C conventional',
      sub: '374 °F · fan 170 °C · gas mark 5',
      rows: { '°C conventional': '190 °C', '°C fan': '170 °C', '°F': '374 °F' },
    });

    await setSelect(page, 'Unit', 'fan');
    await setInput(page, 'Temperature or gas mark', 200);
    await expectResult(page, {
      main: '220 °C conventional',
      sub: '428 °F · fan 200 °C · gas mark 7',
    });

    await setSelect(page, 'Unit', 'gas');
    await setInput(page, 'Temperature or gas mark', 12);
    await expectEmpty(page);
    await setInput(page, 'Temperature or gas mark', '');
    await expectEmpty(page);
  },

  /* ============================ BAKING PAN ============================ */
  'baking-pan-converter': async (page) => {
    await expectResult(page, {
      main: '1.323×',
      sub: '415.48 cm² ÷ 314.16 cm²',
      rows: {
        'Original pan area': '314.16 cm² (48.69 in²)',
        'New pan area': '415.48 cm² (64.40 in²)',
        'Scale factor': '1.323×',
        'Use this much batter': '132.2% of the original recipe',
        Depth: 'Same depth (5 cm both)',
      },
    });

    await setSelect(page, 'Original pan preset', '8-inch-round');
    await setSelect(page, 'New pan shape', 'square');
    await setInput(page, 'New width (cm/in)', 9);
    await expectResult(page, {
      main: '1.611×',
      sub: '522.58 cm² ÷ 324.29 cm²',
      rows: {
        'Original pan area': '324.29 cm² (50.27 in²)',
        'New pan area': '522.58 cm² (81.00 in²)',
        'Scale factor': '1.611×',
        'Use this much batter': '161.1% of the original recipe',
        Depth: 'Same depth (5 cm both)',
      },
    });

    await setSelect(page, 'Original pan preset', '23x33-cm');
    await setSelect(page, 'New pan shape', 'loaf');
    await setInput(page, 'New width (cm/in)', 23);
    await setInput(page, 'New length (cm/in)', 13);
    await expectResult(page, {
      main: '0.394×',
      sub: '299.00 cm² ÷ 759.00 cm²',
      rows: {
        'Scale factor': '0.394×',
        'Use this much batter': '39.4% of the original recipe',
        Depth: 'Differs: 5 cm → 8 cm',
      },
    });

    await setInput(page, 'Original width (cm/in)', '');
    await expectEmpty(page);
  },

  /* ============================ COFFEE RATIO ============================ */
  'coffee-ratio-calculator': async (page) => {
    await expectResult(page, {
      main: '20.0 g coffee',
      sub: '300.0 g water · 320.0 g total brew · 1.25 cups (240 ml)',
      rows: {
        'Brew ratio': '1:15',
        'Coffee grounds': '20.0 g',
        Water: '300.0 g',
        'Total brew weight': '320.0 g',
        'Cups (240 ml)': '1.25 cups',
      },
    });

    await setSelect(page, 'Brew style', 'espresso');
    await setSelect(page, 'I know the', 'coffee');
    await setInput(page, 'Amount (grams)', 18);
    await expectResult(page, {
      main: '18.0 g coffee',
      sub: '36.0 g water · 54.0 g total brew · 0.15 cups (240 ml)',
      rows: {
        'Brew ratio': '1:2',
        'Coffee grounds': '18.0 g',
        Water: '36.0 g',
        'Total brew weight': '54.0 g',
        'Cups (240 ml)': '0.15 cups',
      },
    });

    await setSelect(page, 'Brew style', 'strong');
    await setSelect(page, 'I know the', 'water');
    await setInput(page, 'Amount (grams)', 600);
    await expectResult(page, {
      main: '50.0 g coffee',
      sub: '600.0 g water · 650.0 g total brew · 2.50 cups (240 ml)',
      rows: { 'Brew ratio': '1:12', 'Coffee grounds': '50.0 g' },
    });

    await setSelect(page, 'Brew style', 'custom');
    await setInput(page, 'Ratio (1 : water ÷ coffee)', 10);
    await setInput(page, 'Amount (grams)', 250);
    await expectResult(page, {
      main: '25.0 g coffee',
      sub: '250.0 g water · 275.0 g total brew · 1.04 cups (240 ml)',
      rows: { 'Brew ratio': '1:10' },
    });

    await setInput(page, 'Amount (grams)', '');
    await expectEmpty(page);
    await setInput(page, 'Amount (grams)', 250);
    await setInput(page, 'Ratio (1 : water ÷ coffee)', 0);
    await expectEmpty(page);
  },

  /* ============================ DOUGH HYDRATION ============================ */
  'dough-hydration-calculator': async (page) => {
    await expectResult(page, {
      main: '1730.0 g total dough',
      sub: '700.0 g water · 20.0 g salt · 10.0 g yeast',
      rows: {
        Flour: '1000.0 g (100%)',
        Water: '700.0 g (70%)',
        Salt: '20.0 g (2%)',
        Yeast: '10.0 g (1%)',
        'Total dough': '1730.0 g',
      },
    });

    await setInput(page, 'Flour weight (g)', 500);
    await setInput(page, 'Hydration (%)', 75);
    await setInput(page, 'Salt (%)', 2.5);
    await setInput(page, 'Yeast (%)', 0.5);
    await setInput(page, 'Preferment flour (%)', 20);
    await expectResult(page, {
      main: '890.0 g total dough',
      sub: '375.0 g water · 12.5 g salt · 2.5 g yeast',
      rows: {
        Flour: '500.0 g (100%)',
        Water: '375.0 g (75%)',
        Salt: '12.5 g (2.5%)',
        Yeast: '2.5 g (0.5%)',
        'Preferment flour': '100.0 g (20%)',
        'Preferment water': '75.0 g',
        'Preferment total': '175.0 g',
        'Remaining flour': '400.0 g',
        'Remaining water': '300.0 g',
        'Total dough': '890.0 g',
      },
    });

    await setInput(page, 'Preferment flour (%)', 150);
    await expectEmpty(page);
    await setInput(page, 'Preferment flour (%)', 0);
    await setInput(page, 'Flour weight (g)', '');
    await expectEmpty(page);
  },
};
