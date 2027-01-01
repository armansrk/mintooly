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

async function emptyText(page) {
  const node = page.locator('#tool-mount .tn-result-box .tn-empty').first();
  await node.waitFor({ state: 'visible' });
  return (await node.textContent()).trim();
}

async function rowCount(page, label) {
  return page.locator('#tool-mount .tn-result-box table.tn-table tr').filter({
    has: page.locator('th', { hasText: new RegExp(`^${esc(label)}$`) }),
  }).count();
}

const EMPTY = 'Fill in the fields to see the result.';

export default {
  /* ============================ INFLATION ============================ */
  'inflation-calculator': async (page) => {
    await expectResult(page, {
      main: '1,343.92',
      sub: 'Equivalent value in 10 years at 3% inflation',
      rows: {
        'Total change': '34.39%',
        'Purchasing-power loss': '25.59%',
        'Amount today': '1,000.00',
      },
    });

    await setInput(page, 'Years', '-10');
    await expectResult(page, {
      main: '744.09',
      sub: 'Equivalent value 10 years ago at 3% inflation',
      rows: {
        'Total change': '-25.59%',
        'Purchasing-power loss': '-34.39%',
      },
    });

    await setInput(page, 'Amount', '2000');
    await setInput(page, 'Annual inflation rate (%)', '5');
    await setInput(page, 'Years', '20');
    await expectResult(page, {
      main: '5,306.60',
      sub: 'Equivalent value in 20 years at 5% inflation',
      rows: {
        'Total change': '165.33%',
        'Purchasing-power loss': '62.31%',
      },
    });

    await setInput(page, 'Amount', '');
    assert.equal(await emptyText(page), EMPTY);
  },

  /* ============================ CRYPTO PROFIT ============================ */
  'crypto-profit-calculator': async (page) => {
    await expectResult(page, {
      main: '5,964.00',
      sub: 'Net profit after buy and sell fees',
      rows: {
        'Cost incl. buy fee': '15,015.00',
        'Proceeds after sell fee': '20,979.00',
        'Total fees': '36.00',
        ROI: '39.72%',
        'Break-even sell price': '30,060.06',
      },
    });

    await setInput(page, 'Quantity (coins)', '2');
    await setInput(page, 'Buy price', '100');
    await setInput(page, 'Sell price', '150');
    await setInput(page, 'Buy fee (%)', '0.5');
    await setInput(page, 'Sell fee (%)', '0.5');
    await expectResult(page, {
      main: '97.50',
      rows: {
        'Cost incl. buy fee': '201.00',
        'Proceeds after sell fee': '298.50',
        'Total fees': '2.50',
        ROI: '48.51%',
        'Break-even sell price': '101.01',
      },
    });

    await setInput(page, 'Sell price', '90');
    await expectResult(page, {
      main: '-21.90',
      rows: {
        ROI: '-10.90%',
        'Total fees': '1.90',
        'Break-even sell price': '101.01',
      },
    });

    await setInput(page, 'Sell price', '');
    assert.equal(await emptyText(page), EMPTY);
  },

  /* ============================ POSITION SIZE ============================ */
  'position-size-calculator': async (page) => {
    await expectResult(page, {
      main: '20 units',
      sub: 'Long position at 100.00 entry',
      rows: {
        'Risk amount': '100.00',
        'Position value': '2,000.00',
        'Margin required': '2,000.00',
        'Distance to stop': '5.00%',
        'Risk per unit': '5',
      },
    });

    await setInput(page, 'Account balance', '50000');
    await setInput(page, 'Risk per trade (%)', '2');
    await setInput(page, 'Entry price', '250');
    await setInput(page, 'Stop-loss price', '280');
    await setInput(page, 'Leverage (optional)', '3');
    await expectResult(page, {
      main: '33.3333 units',
      sub: 'Short position at 250.00 entry',
      rows: {
        'Risk amount': '1,000.00',
        'Position value': '8,333.33',
        'Margin required': '2,777.78',
        'Distance to stop': '12.00%',
        'Risk per unit': '30',
      },
    });

    await setInput(page, 'Leverage (optional)', '');
    await expectResult(page, { main: '33.3333 units', sub: 'Short position at 250.00 entry' });
    assert.equal(await row(page, 'Margin required'), '8,333.33');

    await setInput(page, 'Stop-loss price', '250');
    assert.equal(await emptyText(page), EMPTY);
  },

  /* ============================ RSI ============================ */
  'rsi-calculator': async (page) => {
    await expectResult(page, {
      main: '84.92',
      sub: 'Overbought',
      rows: {
        'Signal zone': 'Overbought',
        'Prices used': '16',
        Period: '14',
      },
    });

    await setInput(page, 'Period', '3');
    await expectResult(page, {
      main: '74.38',
      sub: 'Overbought',
      rows: { Period: '3', 'Prices used': '16' },
    });

    await setInput(page, 'Period', '14');
    await setInput(page, 'Prices', '10, 9.5, 9, 8.6, 8.1, 7.8, 7.2, 6.9, 6.5, 6.1, 5.8, 5.4, 5.1, 4.9, 4.6');
    await expectResult(page, {
      main: '0.00',
      sub: 'Oversold',
      rows: { 'Signal zone': 'Oversold', 'Prices used': '15', Period: '14' },
    });

    await setInput(page, 'Prices', '10, 11, 12');
    assert.equal(await emptyText(page), 'Enter at least 15 prices (period + 1) to calculate RSI.');

    await setInput(page, 'Period', '');
    assert.equal(await emptyText(page), EMPTY);
  },

  /* ============================ MOVING AVERAGE ============================ */
  'moving-average-calculator': async (page) => {
    await expectResult(page, {
      main: '19',
      sub: 'Latest price is 5.26% above the 5-period SMA',
      rows: {
        'Latest price': '20',
        'Latest value': '19',
        'Change vs MA': '+5.26%',
        '#5': '12.2',
        '#8': '15.2',
        '#12': '19',
      },
    });

    await setSelect(page, 'Type', 'ema');
    await expectResult(page, {
      main: '18.8384',
      sub: 'Latest price is 6.17% above the 5-period EMA',
      rows: {
        'Latest value': '18.8384',
        'Change vs MA': '+6.17%',
        '#6': '12.8',
        '#12': '18.8384',
      },
    });

    await setSelect(page, 'Type', 'sma');
    await setInput(page, 'Period', '4');
    await expectResult(page, {
      main: '19.25',
      sub: 'Latest price is 3.90% above the 4-period SMA',
      rows: {
        'Change vs MA': '+3.90%',
        '#4': '11.5',
        '#12': '19.25',
      },
    });

    await setInput(page, 'Prices', '10, 11');
    assert.equal(await emptyText(page), 'Enter at least 4 prices for a 4-period SMA.');
  },

  /* ============================ LIQUIDATION PRICE ============================ */
  'liquidation-price-calculator': async (page) => {
    await expectResult(page, {
      main: '45,250.00',
      sub: 'Long liquidation price at 10× leverage',
      rows: {
        'Distance to liquidation': '9.50%',
        'Initial margin per unit': '5,000.00',
        'Position value per unit': '50,000.00',
        'Maintenance margin': '0.5%',
      },
    });

    await setSelect(page, 'Side', 'short');
    await expectResult(page, {
      main: '54,750.00',
      sub: 'Short liquidation price at 10× leverage',
      rows: {
        'Distance to liquidation': '9.50%',
        'Initial margin per unit': '5,000.00',
      },
    });

    await setInput(page, 'Entry price', '2000');
    await setInput(page, 'Leverage', '20');
    await expectResult(page, {
      main: '2,090.00',
      sub: 'Short liquidation price at 20× leverage',
      rows: {
        'Distance to liquidation': '4.50%',
        'Initial margin per unit': '100.00',
        'Position value per unit': '2,000.00',
      },
    });

    await setSelect(page, 'Side', 'long');
    await expectResult(page, {
      main: '1,910.00',
      sub: 'Long liquidation price at 20× leverage',
    });

    await setInput(page, 'Leverage', '');
    assert.equal(await emptyText(page), EMPTY);
  },

  /* ============================ DIVIDEND YIELD ============================ */
  'dividend-yield-calculator': async (page) => {
    await expectResult(page, {
      main: '4.00%',
      sub: 'Dividend yield at the current share price',
      rows: {
        'Annual income': '200.00',
        'Quarterly income': '50.00',
        'Monthly income': '16.67',
        'Cost basis': '4,000.00',
        'Yield on cost': '5.00%',
      },
    });

    await setInput(page, 'Share price', '50');
    await setInput(page, 'Annual dividend per share', '1.2');
    await setInput(page, 'Number of shares', '200');
    await setInput(page, 'Purchase price (optional)', '30');
    await expectResult(page, {
      main: '2.40%',
      rows: {
        'Annual income': '240.00',
        'Quarterly income': '60.00',
        'Monthly income': '20.00',
        'Cost basis': '6,000.00',
        'Yield on cost': '4.00%',
      },
    });

    await setInput(page, 'Purchase price (optional)', '');
    await expectResult(page, { main: '2.40%' });
    assert.equal(await rowCount(page, 'Yield on cost'), 0);
    assert.equal(await rowCount(page, 'Cost basis'), 0);

    await setInput(page, 'Share price', '');
    assert.equal(await emptyText(page), EMPTY);
  },
};
