/* Cooking and kitchen calculators */
(function () {
  const { h, ui, registerEngine } = Nivra;

  const round = (n, d = 2) => {
    const m = Math.pow(10, d);
    return Math.round((n + Number.EPSILON) * m) / m;
  };
  const fixed = (n, d = 2) => round(n, d).toFixed(d);
  const trim = (n, d = 3) => String(round(n, d));
  const valid = (...nums) => nums.every((n) => Number.isFinite(n));

  function buildForm(mount, fields, compute) {
    const inputs = {};
    const row = h('div', { class: 'tn-row tn-row-wrap' });
    for (const f of fields) {
      let el;
      if (f.type === 'select') {
        el = ui.select(f.options, { value: f.value });
        if (f.value !== undefined) el.value = f.value;
      } else {
        el = ui.input({ type: f.type || 'number', step: f.step || 'any', value: f.value !== undefined ? f.value : '', placeholder: f.placeholder || '' });
      }
      inputs[f.id] = el;
      const field = ui.field(f.label, el, f.hint);
      if (f.type === 'select') field.querySelector('select').classList.add('tn-input');
      row.append(field);
    }
    const out = h('div', { class: 'tn-result-box' });
    const read = () => {
      const values = {};
      for (const f of fields) {
        const el = inputs[f.id];
        values[f.id] = f.type === 'select' || f.type === 'text' ? el.value : (el.value === '' ? NaN : parseFloat(el.value));
      }
      return values;
    };
    const run = () => {
      const values = read();
      let res;
      try { res = compute(values); } catch (err) { res = null; }
      out.innerHTML = '';
      if (!res) {
        out.append(h('p', { class: 'tn-empty', text: 'Fill in the fields to see the result.' }));
        return;
      }
      out.append(h('strong', { class: 'tn-result-main', text: res.main }));
      if (res.sub) out.append(h('span', { class: 'tn-result-sub', text: res.sub }));
      if (res.rows) {
        const table = h('table', { class: 'tn-table' });
        const body = h('tbody');
        for (const [label, val] of res.rows) body.append(h('tr', null, h('th', { text: label }), h('td', { text: val })));
        table.append(body);
        out.append(table);
      }
      if (res.note) out.append(h('p', { class: 'tn-result-note', text: res.note }));
    };
    Object.values(inputs).forEach((el) => {
      el.addEventListener('input', run);
      el.addEventListener('change', run);
    });
    mount.append(row, out);
    run();
    return { inputs, out, run, read };
  }

  /* ============================ RECIPE SCALER ============================ */
  const UNICODE_FRACTIONS = { '½': 1 / 2, '¼': 1 / 4, '¾': 3 / 4, '⅓': 1 / 3, '⅔': 2 / 3, '⅛': 1 / 8, '⅜': 3 / 8, '⅝': 5 / 8, '⅞': 7 / 8 };

  function parseQty(s) {
    let m = /^(\d+)\s+(\d+)\s*\/\s*(\d+)/.exec(s);
    if (m) {
      const d = +m[3];
      if (!d) return null;
      return { value: +m[1] + +m[2] / d, len: m[0].length };
    }
    m = /^(\d+)\s*\/\s*(\d+)/.exec(s);
    if (m) {
      const d = +m[2];
      if (!d) return null;
      return { value: +m[1] / d, len: m[0].length };
    }
    m = /^(\d+)\s*([½¼¾⅓⅔⅛⅜⅝⅞])/.exec(s);
    if (m) return { value: +m[1] + UNICODE_FRACTIONS[m[2]], len: m[0].length };
    m = /^(\d+(?:\.\d+)?|\.\d+)/.exec(s);
    if (m) return { value: parseFloat(m[1]), len: m[0].length };
    if (s[0] && UNICODE_FRACTIONS[s[0]] !== undefined) return { value: UNICODE_FRACTIONS[s[0]], len: 1 };
    return null;
  }

  function scaleLine(line, factor) {
    const lead = /^\s*/.exec(line)[0];
    const body = line.slice(lead.length);
    const first = parseQty(body);
    if (!first) return { text: line, scaled: false };
    let idx = first.len;
    let second = null;
    const sep = /^\s*[-–—]\s*/.exec(body.slice(idx));
    if (sep) {
      const cand = parseQty(body.slice(idx + sep[0].length));
      if (cand) {
        second = cand;
        idx += sep[0].length + cand.len;
      }
    }
    const tail = body.slice(idx);
    const q = (v) => trim(v * factor, 3);
    const text = lead + (second ? `${q(first.value)}-${q(second.value)}` : q(first.value)) + tail;
    return { text, scaled: true };
  }

  registerEngine('recipeScaler', (mount) => {
    const list = ui.textarea({ rows: 6, value: '2 cups flour\n1/2 tsp salt\n3 eggs\n1 1/2 cups milk' });
    const from = ui.input({ type: 'number', step: 'any', value: 4 });
    const to = ui.input({ type: 'number', step: 'any', value: 6 });
    const out = h('div', { class: 'tn-result-box' });
    const output = ui.resultText('Scaled ingredients', 'scaled-recipe.txt', { rows: 6 });
    const run = () => {
      const a = parseFloat(from.value);
      const b = parseFloat(to.value);
      const raw = list.value;
      out.innerHTML = '';
      if (!Number.isFinite(a) || !Number.isFinite(b) || a <= 0 || b <= 0 || !raw.trim()) {
        output.set('');
        out.append(h('p', { class: 'tn-empty', text: 'Fill in the fields to see the result.' }));
        return;
      }
      const factor = b / a;
      let scaled = 0;
      let unchanged = 0;
      const result = raw.split(/\r?\n/).map((line) => {
        if (!line.trim()) return line;
        const r = scaleLine(line, factor);
        if (r.scaled) scaled++; else unchanged++;
        return r.text;
      });
      output.set(result.join('\n'));
      const factorText = `${trim(factor, 3)}×`;
      const table = h('table', { class: 'tn-table' });
      const body = h('tbody');
      [
        ['Original servings', trim(a, 3)],
        ['New servings', trim(b, 3)],
        ['Scale factor', factorText],
        ['Lines scaled', String(scaled)],
        ['Lines left unchanged', String(unchanged)]
      ].forEach(([label, val]) => body.append(h('tr', null, h('th', { text: label }), h('td', { text: val }))));
      table.append(body);
      out.append(
        h('strong', { class: 'tn-result-main', text: factorText }),
        h('span', { class: 'tn-result-sub', text: `Scale factor from ${trim(a, 3)} to ${trim(b, 3)} servings` }),
        table,
        h('p', { class: 'tn-result-note', text: 'Every leading quantity is multiplied by the factor and rounded to 3 decimals. Fractions are accepted (1/2, 1 1/2, ½), ranges scale both ends, and text after the quantity or lines with no leading number stay as written.' })
      );
    };
    [list, from, to].forEach((el) => {
      el.addEventListener('input', run);
      el.addEventListener('change', run);
    });
    mount.append(
      ui.row(
        ui.field('Ingredient list', list, 'One ingredient per line, e.g. 2 cups flour'),
        ui.field('Original servings', from),
        ui.field('New servings', to)
      ),
      out,
      output.node
    );
    run();
  });

  /* ============================ COOKING UNIT CONVERTER ============================ */
  const DENSITY = {
    'All-purpose flour': 125,
    'Granulated sugar': 200,
    'Brown sugar': 220,
    'Butter': 227,
    'Water': 237,
    'Milk': 244,
    'Rolled oats': 90,
    'Uncooked rice': 185,
    'Honey': 340,
    'Cocoa powder': 85,
    'Salt (table)': 288,
    'Olive oil': 216
  };
  const CUP_ML = 236.588;
  const VOLUME_ML = { cups: CUP_ML, tbsp: CUP_ML / 16, tsp: CUP_ML / 48, ml: 1, floz: CUP_ML / 8 };
  const MASS_G = { g: 1, oz: 28.349523125 };
  const UNIT_LABEL = { cups: 'cups', tbsp: 'tablespoons', tsp: 'teaspoons', ml: 'ml', floz: 'fl oz', g: 'g', oz: 'oz' };
  const UNIT_OPTIONS = [
    ['cups', 'Cups'],
    ['tbsp', 'Tablespoons'],
    ['tsp', 'Teaspoons'],
    ['ml', 'Milliliters'],
    ['floz', 'Fluid ounces'],
    ['g', 'Grams'],
    ['oz', 'Ounces']
  ];

  registerEngine('cookingConverter', (mount) => {
    buildForm(mount, [
      { id: 'ingredient', label: 'Ingredient', type: 'select', options: Object.keys(DENSITY).map((k) => [k, k]), value: 'All-purpose flour' },
      { id: 'value', label: 'Value', value: 1, placeholder: 'Amount to convert' },
      { id: 'from', label: 'From unit', type: 'select', options: UNIT_OPTIONS, value: 'cups' },
      { id: 'to', label: 'To unit', type: 'select', options: UNIT_OPTIONS, value: 'g' }
    ], (v) => {
      if (!valid(v.value) || v.value < 0) return null;
      const gramsPerCup = DENSITY[v.ingredient];
      const grams = MASS_G[v.from] !== undefined ? v.value * MASS_G[v.from] : v.value * VOLUME_ML[v.from] / CUP_ML * gramsPerCup;
      const ml = VOLUME_ML[v.from] !== undefined ? v.value * VOLUME_ML[v.from] : v.value * MASS_G[v.from] / gramsPerCup * CUP_ML;
      const res = MASS_G[v.to] !== undefined ? grams / MASS_G[v.to] : ml / VOLUME_ML[v.to];
      const fromLabel = UNIT_LABEL[v.from];
      const toLabel = UNIT_LABEL[v.to];
      return {
        main: `${fixed(res, 2)} ${toLabel}`,
        sub: `${trim(v.value, 3)} ${fromLabel} of ${v.ingredient} = ${fixed(res, 2)} ${toLabel}`,
        rows: [
          ['Grams per US cup', `${gramsPerCup} g`],
          ['In grams', `${fixed(grams, 2)} g`],
          ['In milliliters', `${fixed(ml, 2)} ml`]
        ],
        note: `Density used: ${gramsPerCup} g per US cup (${CUP_ML} ml). Mass-to-volume conversions assume this density for ${v.ingredient}.`
      };
    });
  });

  /* ============================ OVEN TEMPERATURE ============================ */
  const GAS_MARKS = {
    1: { c: 140, f: 275 },
    2: { c: 150, f: 300 },
    3: { c: 160, f: 325 },
    4: { c: 180, f: 350 },
    5: { c: 190, f: 375 },
    6: { c: 200, f: 400 },
    7: { c: 220, f: 425 },
    8: { c: 230, f: 450 },
    9: { c: 240, f: 475 }
  };

  registerEngine('ovenTemp', (mount) => {
    buildForm(mount, [
      { id: 'value', label: 'Temperature or gas mark', value: 180 },
      { id: 'from', label: 'Unit', type: 'select', options: [['c', '°C (conventional)'], ['fan', '°C (fan)'], ['f', '°F'], ['gas', 'Gas mark (1–9)']], value: 'c' }
    ], (v) => {
      if (!valid(v.value) || v.value < 0) return null;
      let c;
      if (v.from === 'c') c = v.value;
      else if (v.from === 'fan') c = v.value + 20;
      else if (v.from === 'f') c = (v.value - 32) * 5 / 9;
      else {
        const g = Math.round(v.value);
        if (g < 1 || g > 9) return null;
        c = GAS_MARKS[g].c;
      }
      const fan = c - 20;
      const f = c * 9 / 5 + 32;
      let gas = 1;
      for (let i = 1; i <= 9; i++) if (Math.abs(GAS_MARKS[i].c - c) < Math.abs(GAS_MARKS[gas].c - c)) gas = i;
      const cDisp = Math.round(c);
      const fanDisp = Math.round(fan);
      const fDisp = Math.round(f);
      return {
        main: `${cDisp} °C conventional`,
        sub: `${fDisp} °F · fan ${fanDisp} °C · gas mark ${gas}`,
        rows: [
          ['°C conventional', `${cDisp} °C`],
          ['°C fan', `${fanDisp} °C`],
          ['°F', `${fDisp} °F`],
          ['Nearest gas mark', `Gas mark ${gas} (${GAS_MARKS[gas].c}°C / ${GAS_MARKS[gas].f}°F)`]
        ],
        note: 'Fan ovens run about 20 °C cooler than conventional. Gas mark dial temperatures are approximate; use the °C and °F rows for exact conversions. The nearest gas mark is the closest standard setting, with ties going to the lower mark.'
      };
    });
  });

  /* ============================ BAKING PAN CONVERTER ============================ */
  const PAN_PRESETS = {
    custom: null,
    '8-inch-round': { shape: 'round', w: 8, l: 8, unit: 'in' },
    '9-inch-round': { shape: 'round', w: 9, l: 9, unit: 'in' },
    '9x13-inch': { shape: 'rect', w: 9, l: 13, unit: 'in' },
    '9x5-loaf': { shape: 'loaf', w: 9, l: 5, unit: 'in' },
    '8x8-inch': { shape: 'square', w: 8, l: 8, unit: 'in' },
    '20-cm-round': { shape: 'round', w: 20, l: 20, unit: 'cm' },
    '20x20-cm': { shape: 'square', w: 20, l: 20, unit: 'cm' },
    '23x33-cm': { shape: 'rect', w: 23, l: 33, unit: 'cm' }
  };
  const PAN_DEPTH_CM = { round: 5, square: 5, rect: 5, loaf: 8 };
  const SHAPE_OPTIONS = [['round', 'Round'], ['square', 'Square'], ['rect', 'Rectangular'], ['loaf', 'Loaf']];

  registerEngine('bakingPan', (mount) => {
    const form = buildForm(mount, [
      {
        id: 'preset', label: 'Original pan preset', type: 'select', value: 'custom',
        options: [
          ['custom', 'Custom / manual'],
          ['8-inch-round', '8-inch round (20 cm)'],
          ['9-inch-round', '9-inch round (23 cm)'],
          ['9x13-inch', '9x13 inch (23x33 cm)'],
          ['9x5-loaf', '9x5 inch loaf (23x13 cm)'],
          ['8x8-inch', '8x8 inch square (20x20 cm)'],
          ['20-cm-round', '20 cm round'],
          ['20x20-cm', '20x20 cm square'],
          ['23x33-cm', '23x33 cm rectangle']
        ]
      },
      { id: 'fromShape', label: 'Original pan shape', type: 'select', options: SHAPE_OPTIONS, value: 'round' },
      { id: 'fromW', label: 'Original width (cm/in)', value: 20 },
      { id: 'fromL', label: 'Original length (cm/in)', value: 20 },
      { id: 'toShape', label: 'New pan shape', type: 'select', options: SHAPE_OPTIONS, value: 'round' },
      { id: 'toW', label: 'New width (cm/in)', value: 23 },
      { id: 'toL', label: 'New length (cm/in)', value: 23 },
      { id: 'unit', label: 'Dimension unit', type: 'select', options: [['cm', 'Centimetres'], ['in', 'Inches']], value: 'cm' }
    ], (v) => {
      const toCm = (n) => (v.unit === 'in' ? n * 2.54 : n);
      const areaOf = (shape, w, l) => {
        if (!(w > 0)) return NaN;
        if (shape === 'round') return Math.PI * Math.pow(w / 2, 2);
        if (shape === 'square') return w * w;
        if (!(l > 0)) return NaN;
        return w * l;
      };
      const a1 = areaOf(v.fromShape, toCm(v.fromW), toCm(v.fromL));
      const a2 = areaOf(v.toShape, toCm(v.toW), toCm(v.toL));
      if (!Number.isFinite(a1) || !Number.isFinite(a2) || a1 <= 0 || a2 <= 0) return null;
      const factor = a2 / a1;
      const d1 = PAN_DEPTH_CM[v.fromShape];
      const d2 = PAN_DEPTH_CM[v.toShape];
      const in2 = (a) => a / 6.4516;
      const factorDisp = `${trim(factor, 3)}×`;
      return {
        main: factorDisp,
        sub: `${fixed(a2, 2)} cm² ÷ ${fixed(a1, 2)} cm²`,
        rows: [
          ['Original pan area', `${fixed(a1, 2)} cm² (${fixed(in2(a1), 2)} in²)`],
          ['New pan area', `${fixed(a2, 2)} cm² (${fixed(in2(a2), 2)} in²)`],
          ['Scale factor', factorDisp],
          ['Use this much batter', `${trim(factor * 100, 1)}% of the original recipe`],
          ['Depth', Math.abs(d1 - d2) < 0.5 ? `Same depth (${d1} cm both)` : `Differs: ${d1} cm → ${d2} cm`]
        ],
        note: 'Scale every ingredient by the factor to fill the new pan to the same level. Pan shapes are compared by their top area; round pans use the diameter and loaf pans use the top opening.'
      };
    });
    form.inputs.preset.addEventListener('change', () => {
      const preset = PAN_PRESETS[form.inputs.preset.value];
      if (!preset) return;
      form.inputs.fromShape.value = preset.shape;
      form.inputs.fromW.value = preset.w;
      form.inputs.fromL.value = preset.l;
      form.inputs.unit.value = preset.unit;
      form.run();
    });
  });

  /* ============================ COFFEE RATIO ============================ */
  const BREW_STYLES = { espresso: 2, strong: 12, standard: 15, mild: 17, cold: 8 };

  registerEngine('coffeeRatio', (mount) => {
    const form = buildForm(mount, [
      {
        id: 'style', label: 'Brew style', type: 'select', value: 'standard',
        options: [
          ['espresso', 'Espresso (1:2)'],
          ['strong', 'Strong (1:12)'],
          ['standard', 'Standard (1:15)'],
          ['mild', 'Mild (1:17)'],
          ['cold', 'Cold brew (1:8)'],
          ['custom', 'Custom ratio']
        ]
      },
      { id: 'ratio', label: 'Ratio (1 : water ÷ coffee)', value: 15 },
      { id: 'mode', label: 'I know the', type: 'select', options: [['water', 'Water amount (g)'], ['coffee', 'Coffee grounds (g)']], value: 'water' },
      { id: 'value', label: 'Amount (grams)', value: 300 }
    ], (v) => {
      if (!valid(v.ratio, v.value) || v.ratio <= 0 || v.value <= 0) return null;
      const coffee = v.mode === 'water' ? v.value / v.ratio : v.value;
      const water = v.mode === 'water' ? v.value : v.value * v.ratio;
      const total = coffee + water;
      const cups = water / 240;
      return {
        main: `${fixed(coffee, 1)} g coffee`,
        sub: `${fixed(water, 1)} g water · ${fixed(total, 1)} g total brew · ${fixed(cups, 2)} cups (240 ml)`,
        rows: [
          ['Brew ratio', `1:${trim(v.ratio, 2)}`],
          ['Coffee grounds', `${fixed(coffee, 1)} g`],
          ['Water', `${fixed(water, 1)} g`],
          ['Total brew weight', `${fixed(total, 1)} g`],
          ['Cups (240 ml)', `${fixed(cups, 2)} cups`]
        ],
        note: 'Water is treated as 1 g per ml, so water grams equal millilitres. Espresso ratios describe the liquid weight in the cup rather than the water put into the basket.'
      };
    });
    form.inputs.style.addEventListener('change', () => {
      const r = BREW_STYLES[form.inputs.style.value];
      if (r === undefined) return;
      form.inputs.ratio.value = r;
      form.run();
    });
  });

  /* ============================ DOUGH HYDRATION ============================ */
  registerEngine('doughHydration', (mount) => {
    buildForm(mount, [
      { id: 'flour', label: 'Flour weight (g)', value: 1000 },
      { id: 'hydration', label: 'Hydration (%)', value: 70 },
      { id: 'salt', label: 'Salt (%)', value: 2 },
      { id: 'yeast', label: 'Yeast (%)', value: 1 },
      { id: 'pref', label: 'Preferment flour (%)', value: 0, hint: 'Optional share of the total flour built as a preferment' }
    ], (v) => {
      if (!valid(v.flour, v.hydration, v.salt, v.yeast, v.pref) || v.flour <= 0 || v.hydration < 0 || v.salt < 0 || v.yeast < 0 || v.pref < 0 || v.pref > 100) return null;
      const water = v.flour * v.hydration / 100;
      const salt = v.flour * v.salt / 100;
      const yeast = v.flour * v.yeast / 100;
      const prefFlour = v.flour * v.pref / 100;
      const prefWater = prefFlour * v.hydration / 100;
      const total = v.flour + water + salt + yeast;
      const pct = (n) => `${trim(n, 2)}%`;
      const rows = [
        ['Flour', `${fixed(v.flour, 1)} g (100%)`],
        ['Water', `${fixed(water, 1)} g (${pct(v.hydration)})`],
        ['Salt', `${fixed(salt, 1)} g (${pct(v.salt)})`],
        ['Yeast', `${fixed(yeast, 1)} g (${pct(v.yeast)})`]
      ];
      if (prefFlour > 0) {
        rows.push(
          ['Preferment flour', `${fixed(prefFlour, 1)} g (${pct(v.pref)})`],
          ['Preferment water', `${fixed(prefWater, 1)} g`],
          ['Preferment total', `${fixed(prefFlour + prefWater, 1)} g`],
          ['Remaining flour', `${fixed(v.flour - prefFlour, 1)} g`],
          ['Remaining water', `${fixed(water - prefWater, 1)} g`]
        );
      }
      rows.push(['Total dough', `${fixed(total, 1)} g`]);
      return {
        main: `${fixed(total, 1)} g total dough`,
        sub: `${fixed(water, 1)} g water · ${fixed(salt, 1)} g salt · ${fixed(yeast, 1)} g yeast`,
        rows,
        note: "Baker's percentages are relative to total flour weight. The preferment is assumed to use the same hydration as the final dough; its flour and water are included in the total dough."
      };
    });
  });
})();
