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

export default {
  'paint-calculator': async (page) => {
    await expectResult(page, {
      main: '41.50 m²',
      sub: '83.00 m² for 2 coats · 8.30 L of paint',
      rows: {
        'Wall area before deductions': '45.00 m²',
        'Deductions (doors + windows)': '3.50 m²',
        'Paintable wall area': '41.50 m²',
        'Total area for all coats': '83.00 m²',
        'Litres needed': '8.30 L',
        'Tins to buy (5 L)': '2',
      },
    });
    await setInput(page, 'Room length', 6);
    await setInput(page, 'Room width', 4);
    await setInput(page, 'Wall height', 3);
    await setInput(page, 'Doors', 2);
    await setInput(page, 'Windows', 3);
    await setInput(page, 'Coats', 1);
    await setInput(page, 'Coverage (m² per litre)', 12);
    await setSelect(page, 'Tin size', '10');
    await expectResult(page, {
      main: '51.50 m²',
      sub: '51.50 m² for 1 coat · 4.29 L of paint',
      rows: {
        'Deductions (doors + windows)': '8.50 m²',
        'Litres needed': '4.29 L',
        'Tins to buy (10 L)': '1',
      },
    });
    await setInput(page, 'Room length', '');
    await expectEmpty(page);
  },

  'tile-calculator': async (page) => {
    await expectResult(page, {
      main: '147 tiles',
      sub: '12.00 m² + 10% waste = 13.20 m²',
      rows: {
        'Covered area': '12.00 m²',
        'Area incl. waste': '13.20 m²',
        'Tile size': '30 × 30 cm',
        'Tiles needed': '147',
        'Tiles per box': '10',
        'Boxes needed': '15',
      },
    });
    await setSelect(page, 'Tile size', '60x60');
    await setInput(page, 'Area length (m)', 5);
    await setInput(page, 'Area width (m)', 4);
    await setInput(page, 'Waste (%)', 5);
    await setInput(page, 'Tiles per box', 4);
    await expectResult(page, {
      main: '59 tiles',
      sub: '20.00 m² + 5% waste = 21.00 m²',
      rows: { 'Tile size': '60 × 60 cm', 'Tiles needed': '59', 'Boxes needed': '15' },
    });
    await setSelect(page, 'Tile size', 'custom');
    await setInput(page, 'Area length (m)', 3);
    await setInput(page, 'Area width (m)', 3);
    await setInput(page, 'Tile width (cm)', 45);
    await setInput(page, 'Tile height (cm)', 45);
    await setInput(page, 'Waste (%)', 10);
    await setInput(page, 'Tiles per box', 10);
    await expectResult(page, {
      main: '49 tiles',
      sub: '9.00 m² + 10% waste = 9.90 m²',
      rows: { 'Tile size': '45 × 45 cm', 'Tiles needed': '49', 'Boxes needed': '5' },
    });
    await setInput(page, 'Area length (m)', '');
    await expectEmpty(page);
  },

  'concrete-calculator': async (page) => {
    await expectResult(page, {
      main: '105 bags',
      sub: '1.26 m³ of concrete incl. 5% waste',
      rows: {
        'Wet volume': '1.20 m³',
        'Volume incl. waste': '1.26 m³',
        'Premix 25 kg bags': '105',
      },
    });
    await setSelect(page, 'Mix', 'mix124');
    await expectResult(page, {
      main: '8 bags of cement',
      sub: '0.55 m³ sand · 1.11 m³ gravel',
      rows: {
        'Dry volume (× 1.54)': '1.94 m³',
        'Cement': '399.17 kg',
        'Cement bags (50 kg)': '8',
        'Sand': '0.55 m³',
        'Gravel': '1.11 m³',
      },
    });
    await setSelect(page, 'Mix', 'bags');
    await setSelect(page, 'Units', 'imperial');
    await setInput(page, 'Length', 9);
    await setInput(page, 'Width', 9);
    await setInput(page, 'Depth (thickness)', 1);
    await setInput(page, 'Waste (%)', 0);
    await expectResult(page, {
      main: '192 bags',
      sub: '3.00 yd³ of concrete incl. 0% waste',
      rows: {
        'Wet volume': '3.00 yd³',
        'Volume in m³': '2.29 m³',
        'Premix 25 kg bags': '192',
      },
    });
    await setInput(page, 'Depth (thickness)', '');
    await expectEmpty(page);
  },

  'wallpaper-calculator': async (page) => {
    await expectResult(page, {
      main: '5 rolls',
      sub: '19 strips needed · 4 strips per roll',
      rows: {
        'Wall width': '10.00 m',
        'Strips needed': '19',
        'Drop per strip': '2.50 m',
        'Strips per roll': '4',
        'Rolls needed': '5',
        'Leftover': '1 strip (2.50 m)',
      },
    });
    await setInput(page, 'Room height (m)', 2.6);
    await setInput(page, 'Pattern repeat (cm)', 32);
    await expectResult(page, {
      main: '7 rolls',
      sub: '19 strips needed · 3 strips per roll',
      rows: {
        'Drop per strip': '2.88 m',
        'Strips per roll': '3',
        'Rolls needed': '7',
        'Leftover': '2 strips (5.76 m)',
      },
    });
    await setInput(page, 'Wall width (m)', '');
    await expectEmpty(page);
  },

  'room-area-calculator': async (page) => {
    await expectResult(page, {
      main: '20.00 m²',
      sub: '215.28 ft²',
      rows: {
        'Area (m²)': '20.00 m²',
        'Area (ft²)': '215.28 ft²',
        'Perimeter': '18.00 m',
        'Perimeter (ft)': '59.06 ft',
      },
    });
    await setSelect(page, 'Shape', 'circle');
    await expectResult(page, {
      main: '28.27 m²',
      sub: '304.34 ft²',
      rows: { 'Circumference': '18.85 m', 'Circumference (ft)': '61.84 ft' },
    });
    await setSelect(page, 'Shape', 'triangle');
    await setInput(page, 'Side A (m)', 3);
    await setInput(page, 'Side B (m)', 4);
    await setInput(page, 'Side C (m)', 5);
    await expectResult(page, {
      main: '6.00 m²',
      sub: '64.58 ft²',
      rows: { 'Perimeter': '12.00 m', 'Perimeter (ft)': '39.37 ft' },
    });
    await setInput(page, 'Side C (m)', 10);
    await expectEmpty(page);
    await setSelect(page, 'Shape', 'trapezoid');
    await expectResult(page, {
      main: '15.00 m²',
      sub: '161.46 ft²',
      rows: { 'Perimeter': '16.32 m', 'Perimeter (ft)': '53.56 ft' },
    });
  },

  'flooring-calculator': async (page) => {
    await expectResult(page, {
      main: '10 packs',
      sub: '21.60 m² incl. 8% waste',
      rows: {
        'Room area': '20.00 m²',
        'Area incl. waste': '21.60 m²',
        'Packs needed': '10',
        'Planks needed': '90',
      },
    });
    assert.equal(await page.locator('#tool-mount .tn-result-box table.tn-table th', { hasText: /^Cost$/ }).count(), 0, 'cost row is hidden when price is 0');
    await setInput(page, 'Room length (m)', 5);
    await setInput(page, 'Room width (m)', 6);
    await setInput(page, 'Waste (%)', 10);
    await setInput(page, 'Price per pack (optional)', 24);
    await expectResult(page, {
      main: '15 packs',
      sub: '33.00 m² incl. 10% waste',
      rows: {
        'Room area': '30.00 m²',
        'Area incl. waste': '33.00 m²',
        'Packs needed': '15',
        'Planks needed': '138',
        'Cost': '360.00',
      },
    });
    await setInput(page, 'Pack coverage (m² per pack)', '');
    await expectEmpty(page);
  },
};
