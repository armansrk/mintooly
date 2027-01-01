/* Home & DIY calculators: paint, tiles, concrete, wallpaper, room area and flooring */
(function () {
  const { h, ui, registerEngine } = Nivra;

  const fmt2 = (n) => (Number.isFinite(n) ? n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—');
  const ceilEps = (x) => Math.ceil(x - 1e-9);
  const valid = (...nums) => nums.every((n) => Number.isFinite(n));
  const M_PER_FT = 0.3048;
  const FT_PER_M = 3.280839895013123;
  const FT2_PER_M2 = 10.763910416709722;
  const M3_PER_FT3 = 0.028316846592;
  const M3_PER_YD3 = 0.764554857984;

  function renderResult(out, res) {
    out.innerHTML = '';
    if (!res) { out.append(h('p', { class: 'tn-empty', text: 'Fill in the fields to see the result.' })); return; }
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
  }

  function homeForm(mount, fields, compute, opts) {
    opts = opts || {};
    const inputs = {};
    const row = h('div', { class: 'tn-row tn-row-wrap' });
    for (const f of fields) {
      let el;
      if (f.type === 'select') {
        el = ui.select(f.options.map((o) => [o[0], o[1]]), { value: f.value });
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
      if (opts.sync) opts.sync(read(), inputs);
      const values = read();
      let res;
      try { res = compute(values); } catch (err) { res = null; }
      renderResult(out, res);
    };
    Object.values(inputs).forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
    mount.append(row, out);
    run();
  }

  /* ============================ PAINT ============================ */
  registerEngine('paintCalc', (mount) => {
    homeForm(mount, [
      { id: 'length', label: 'Room length', value: 4, hint: 'In the unit chosen below' },
      { id: 'width', label: 'Room width', value: 5 },
      { id: 'height', label: 'Wall height', value: 2.5 },
      { id: 'unit', label: 'Units', type: 'select', options: [['metric', 'Metres (m)'], ['imperial', 'Feet (ft)']], value: 'metric' },
      { id: 'doors', label: 'Doors', value: 1, hint: '2 m² each' },
      { id: 'windows', label: 'Windows', value: 1, hint: '1.5 m² each' },
      { id: 'coats', label: 'Coats', value: 2 },
      { id: 'coverage', label: 'Coverage (m² per litre)', value: 10 },
      { id: 'tin', label: 'Tin size', type: 'select', options: [['1', '1 L'], ['2.5', '2.5 L'], ['5', '5 L'], ['10', '10 L']], value: '5' }
    ], (v) => {
      if (!valid(v.length, v.width, v.height, v.doors, v.windows, v.coats, v.coverage)) return null;
      const tin = parseFloat(v.tin);
      if (!valid(tin) || v.length <= 0 || v.width < 0 || v.height <= 0 || v.doors < 0 || v.windows < 0 || v.coats < 1 || v.coverage <= 0) return null;
      const k = v.unit === 'imperial' ? M_PER_FT : 1;
      const L = v.length * k, W = v.width * k, H = v.height * k;
      const wallArea = 2 * (L + W) * H;
      const deduction = v.doors * 2 + v.windows * 1.5;
      const paintable = Math.max(0, wallArea - deduction);
      const total = paintable * v.coats;
      const litres = total / v.coverage;
      const tins = ceilEps(litres / tin);
      const coatWord = v.coats === 1 ? 'coat' : 'coats';
      return {
        main: `${fmt2(paintable)} m²`,
        sub: `${fmt2(total)} m² for ${v.coats} ${coatWord} · ${fmt2(litres)} L of paint`,
        rows: [
          ['Wall area before deductions', `${fmt2(wallArea)} m²`],
          ['Deductions (doors + windows)', `${fmt2(deduction)} m²`],
          ['Paintable wall area', `${fmt2(paintable)} m²`],
          ['Total area for all coats', `${fmt2(total)} m²`],
          ['Litres needed', `${fmt2(litres)} L`],
          [`Tins to buy (${tin} L)`, `${tins}`]
        ],
        note: `Deducted ${v.doors} door(s) × 2 m² and ${v.windows} window(s) × 1.5 m² = ${fmt2(deduction)} m². Litres are divided by the ${fmt2(v.coverage)} m²/L coverage and rounded up to whole ${tin} L tins.`
      };
    });
  });

  /* ============================ TILES ============================ */
  registerEngine('tileCalc', (mount) => {
    let lastPreset = '30x30';
    homeForm(mount, [
      { id: 'length', label: 'Area length (m)', value: 4 },
      { id: 'width', label: 'Area width (m)', value: 3 },
      { id: 'size', label: 'Tile size', type: 'select', options: [['30x30', '30 × 30 cm'], ['40x40', '40 × 40 cm'], ['60x60', '60 × 60 cm'], ['30x60', '30 × 60 cm'], ['20x20', '20 × 20 cm'], ['10x10', '10 × 10 cm'], ['custom', 'Custom size']], value: '30x30' },
      { id: 'tw', label: 'Tile width (cm)', value: 30 },
      { id: 'th', label: 'Tile height (cm)', value: 30 },
      { id: 'waste', label: 'Waste (%)', value: 10 },
      { id: 'perBox', label: 'Tiles per box', value: 10 }
    ], (v) => {
      if (!valid(v.length, v.width, v.tw, v.th, v.waste, v.perBox)) return null;
      if (v.length <= 0 || v.width <= 0 || v.tw <= 0 || v.th <= 0 || v.waste < 0 || v.perBox < 1) return null;
      const area = v.length * v.width;
      const areaWaste = area * (1 + v.waste / 100);
      const tileArea = (v.tw / 100) * (v.th / 100);
      const exact = area / tileArea;
      const tiles = ceilEps(exact * (1 + v.waste / 100));
      const boxes = ceilEps(tiles / v.perBox);
      return {
        main: `${tiles} tiles`,
        sub: `${fmt2(area)} m² + ${v.waste}% waste = ${fmt2(areaWaste)} m²`,
        rows: [
          ['Covered area', `${fmt2(area)} m²`],
          ['Area incl. waste', `${fmt2(areaWaste)} m²`],
          ['Tile size', `${v.tw} × ${v.th} cm`],
          ['Tiles needed', `${tiles}`],
          ['Tiles per box', `${v.perBox}`],
          ['Boxes needed', `${boxes}`]
        ],
        note: `Each ${v.tw} × ${v.th} cm tile covers ${fmt2(tileArea)} m². ${fmt2(exact)} tiles before waste, rounded up to ${tiles}, then packed ${v.perBox} per box: ${boxes} boxes.`
      };
    }, {
      sync: (v, inputs) => {
        if (v.size !== 'custom' && v.size !== lastPreset) {
          const parts = v.size.split('x');
          inputs.tw.value = parts[0];
          inputs.th.value = parts[1];
          lastPreset = v.size;
        } else if (v.size !== 'custom') {
          const parts = v.size.split('x').map(Number);
          if (parseFloat(inputs.tw.value) !== parts[0] || parseFloat(inputs.th.value) !== parts[1]) {
            inputs.size.value = 'custom';
            lastPreset = 'custom';
          }
        } else {
          lastPreset = 'custom';
        }
      }
    });
  });

  /* ============================ CONCRETE ============================ */
  registerEngine('concreteCalc', (mount) => {
    homeForm(mount, [
      { id: 'shape', label: 'Shape', type: 'select', options: [['slab', 'Slab'], ['footing', 'Footing (strip foundation)']], value: 'slab' },
      { id: 'length', label: 'Length', value: 4, hint: 'Metres or feet, matching the units below' },
      { id: 'width', label: 'Width', value: 3 },
      { id: 'depth', label: 'Depth (thickness)', value: 0.1 },
      { id: 'unit', label: 'Units', type: 'select', options: [['metric', 'Metres → m³'], ['imperial', 'Feet → yd³']], value: 'metric' },
      { id: 'waste', label: 'Waste (%)', value: 5 },
      { id: 'mix', label: 'Mix', type: 'select', options: [['bags', 'Premix 25 kg bags'], ['mix124', '1:2:4 mix (cement, sand, gravel)']], value: 'bags' }
    ], (v) => {
      if (!valid(v.length, v.width, v.depth, v.waste)) return null;
      if (v.length <= 0 || v.width <= 0 || v.depth <= 0 || v.waste < 0) return null;
      const imperial = v.unit === 'imperial';
      const volM3 = imperial ? v.length * v.width * v.depth * M3_PER_FT3 : v.length * v.width * v.depth;
      const volYd3 = volM3 / M3_PER_YD3;
      const factor = 1 + v.waste / 100;
      const wetM3 = volM3 * factor;
      const wetYd3 = volYd3 * factor;
      const volRow = imperial ? `${fmt2(volYd3)} yd³` : `${fmt2(volM3)} m³`;
      const wetRow = imperial ? `${fmt2(wetYd3)} yd³` : `${fmt2(wetM3)} m³`;
      const rows = [['Wet volume', volRow], ['Volume incl. waste', wetRow]];
      if (imperial) rows.push(['Volume in m³', `${fmt2(volM3)} m³`], ['Volume incl. waste in m³', `${fmt2(wetM3)} m³`]);
      if (v.mix === 'bags') {
        const bags = ceilEps(wetM3 / 0.012);
        rows.push(['Premix 25 kg bags', `${bags}`]);
        return {
          main: `${bags} bags`,
          sub: `${wetRow} of concrete incl. ${v.waste}% waste`,
          rows,
          note: `Each 25 kg bag of concrete premix yields about 0.012 m³. Bags are rounded up from ${fmt2(wetM3 / 0.012)}. For a footing, Length is the run of the trench.`
        };
      }
      const dry = wetM3 * 1.54;
      const cementKg = dry / 7 * 1440;
      const cementBags = ceilEps(cementKg / 50);
      const sand = dry * 2 / 7;
      const gravel = dry * 4 / 7;
      rows.push(
        ['Dry volume (× 1.54)', `${fmt2(dry)} m³`],
        ['Cement', `${fmt2(cementKg)} kg`],
        ['Cement bags (50 kg)', `${cementBags}`],
        ['Sand', `${fmt2(sand)} m³`],
        ['Gravel', `${fmt2(gravel)} m³`]
      );
      return {
        main: `${cementBags} bags of cement`,
        sub: `${fmt2(sand)} m³ sand · ${fmt2(gravel)} m³ gravel`,
        rows,
        note: '1:2:4 mix: dry volume is wet volume × 1.54, split into 1 part cement, 2 parts sand and 4 parts gravel. Cement is taken at 1,440 kg/m³ and rounded up to 50 kg bags.'
      };
    });
  });

  /* ============================ WALLPAPER ============================ */
  registerEngine('wallpaperCalc', (mount) => {
    homeForm(mount, [
      { id: 'wall', label: 'Wall width (m)', value: 10, hint: 'Total width to cover — use the room perimeter for a whole room' },
      { id: 'height', label: 'Room height (m)', value: 2.5 },
      { id: 'strip', label: 'Strip width (cm)', value: 53 },
      { id: 'roll', label: 'Roll length (m)', value: 10 },
      { id: 'repeat', label: 'Pattern repeat (cm)', value: 0, hint: '0 for plain or free-match paper' }
    ], (v) => {
      if (!valid(v.wall, v.height, v.strip, v.roll, v.repeat)) return null;
      if (v.wall <= 0 || v.height <= 0 || v.strip <= 0 || v.roll <= 0 || v.repeat < 0) return null;
      const strips = ceilEps(v.wall / (v.strip / 100));
      const repeatM = v.repeat / 100;
      const drop = repeatM > 0 ? ceilEps(v.height / repeatM) * repeatM : v.height;
      const stripsPerRoll = Math.floor(v.roll / drop + 1e-9);
      const dropStr = `${fmt2(drop)} m`;
      if (stripsPerRoll < 1) {
        return {
          main: 'Roll too short',
          sub: `A ${dropStr} drop does not fit a ${fmt2(v.roll)} m roll`,
          rows: [['Strips needed', `${strips}`], ['Drop per strip', dropStr]],
          note: 'Choose a longer roll or a shorter drop; a roll must supply at least one full strip.'
        };
      }
      const rolls = ceilEps(strips / stripsPerRoll);
      const spare = rolls * stripsPerRoll - strips;
      const spareLen = spare * drop;
      return {
        main: `${rolls} rolls`,
        sub: `${strips} strips needed · ${stripsPerRoll} strips per roll`,
        rows: [
          ['Wall width', `${fmt2(v.wall)} m`],
          ['Strips needed', `${strips}`],
          ['Drop per strip', dropStr],
          ['Strips per roll', `${stripsPerRoll}`],
          ['Rolls needed', `${rolls}`],
          ['Leftover', `${spare} strip${spare === 1 ? '' : 's'} (${fmt2(spareLen)} m)`]
        ],
        note: repeatM > 0
          ? `Pattern repeat ${v.repeat} cm: the ${fmt2(v.height)} m height is rounded up to ${fmt2(drop / repeatM)} full repeats (${dropStr}). Strips per roll = floor(${fmt2(v.roll)} ÷ ${dropStr}); rolls = ceil(strips ÷ strips per roll).`
          : `No pattern repeat: each drop is the full ${fmt2(v.height)} m room height. Strips per roll = floor(${fmt2(v.roll)} ÷ ${fmt2(v.height)}); rolls = ceil(strips ÷ strips per roll).`
      };
    });
  });

  /* ============================ ROOM AREA ============================ */
  registerEngine('roomArea', (mount) => {
    const shape = ui.select([['rectangle', 'Rectangle'], ['triangle', 'Triangle'], ['circle', 'Circle'], ['trapezoid', 'Trapezoid']], { value: 'rectangle' });
    const dims = h('div', { class: 'tn-row tn-row-wrap' });
    const out = h('div', { class: 'tn-result-box' });
    const DEFS = {
      rectangle: [{ id: 'l', label: 'Length (m)', value: 4 }, { id: 'w', label: 'Width (m)', value: 5 }],
      triangle: [{ id: 'a', label: 'Side A (m)', value: 3 }, { id: 'b', label: 'Side B (m)', value: 4 }, { id: 'c', label: 'Side C (m)', value: 5 }],
      circle: [{ id: 'r', label: 'Radius (m)', value: 3 }],
      trapezoid: [{ id: 'a', label: 'Side A (m)', value: 4 }, { id: 'b', label: 'Side B (m)', value: 6 }, { id: 'h', label: 'Height (m)', value: 3 }]
    };
    let inputs = {};
    const compute = () => {
      const v = {};
      for (const f of DEFS[shape.value]) {
        const raw = inputs[f.id].value;
        v[f.id] = raw === '' ? NaN : parseFloat(raw);
      }
      const s = shape.value;
      let area, perim, perimLabel = 'Perimeter', extra = '';
      if (s === 'rectangle') {
        if (!valid(v.l, v.w) || v.l <= 0 || v.w <= 0) return null;
        area = v.l * v.w;
        perim = 2 * (v.l + v.w);
      } else if (s === 'triangle') {
        if (!valid(v.a, v.b, v.c) || v.a <= 0 || v.b <= 0 || v.c <= 0) return null;
        if (v.a + v.b <= v.c || v.a + v.c <= v.b || v.b + v.c <= v.a) return null;
        const p = (v.a + v.b + v.c) / 2;
        area = Math.sqrt(p * (p - v.a) * (p - v.b) * (p - v.c));
        perim = v.a + v.b + v.c;
        extra = ' Area uses Heron’s formula on the three sides.';
      } else if (s === 'circle') {
        if (!valid(v.r) || v.r <= 0) return null;
        area = Math.PI * v.r * v.r;
        perim = 2 * Math.PI * v.r;
        perimLabel = 'Circumference';
      } else {
        if (!valid(v.a, v.b, v.h) || v.a <= 0 || v.b <= 0 || v.h <= 0) return null;
        area = (v.a + v.b) / 2 * v.h;
        const leg = Math.sqrt(v.h * v.h + Math.pow((v.b - v.a) / 2, 2));
        perim = v.a + v.b + 2 * leg;
        extra = ' Perimeter assumes an isosceles trapezoid (both sloping sides equal).';
      }
      return {
        main: `${fmt2(area)} m²`,
        sub: `${fmt2(area * FT2_PER_M2)} ft²`,
        rows: [
          ['Area (m²)', `${fmt2(area)} m²`],
          ['Area (ft²)', `${fmt2(area * FT2_PER_M2)} ft²`],
          [perimLabel, `${fmt2(perim)} m`],
          [`${perimLabel} (ft)`, `${fmt2(perim * FT_PER_M)} ft`]
        ],
        note: `Add about 10% for cuts and waste: ${fmt2(area * 1.1)} m².${extra}`
      };
    };
    const run = () => renderResult(out, compute());
    const build = () => {
      dims.innerHTML = '';
      inputs = {};
      for (const f of DEFS[shape.value]) {
        const el = ui.input({ type: 'number', step: 'any', value: f.value });
        inputs[f.id] = el;
        el.addEventListener('input', run);
        dims.append(ui.field(f.label, el));
      }
      run();
    };
    shape.addEventListener('change', build);
    mount.append(ui.row(ui.field('Shape', shape)), dims, out);
    build();
  });

  /* ============================ FLOORING ============================ */
  registerEngine('flooringCalc', (mount) => {
    homeForm(mount, [
      { id: 'length', label: 'Room length (m)', value: 4 },
      { id: 'width', label: 'Room width (m)', value: 5 },
      { id: 'waste', label: 'Waste (%)', value: 8 },
      { id: 'coverage', label: 'Pack coverage (m² per pack)', value: 2.2 },
      { id: 'plankL', label: 'Plank length (cm)', value: 120 },
      { id: 'plankW', label: 'Plank width (cm)', value: 20 },
      { id: 'price', label: 'Price per pack (optional)', value: 0 }
    ], (v) => {
      if (!valid(v.length, v.width, v.waste, v.coverage, v.plankL, v.plankW, v.price)) return null;
      if (v.length <= 0 || v.width <= 0 || v.waste < 0 || v.coverage <= 0 || v.plankL <= 0 || v.plankW <= 0 || v.price < 0) return null;
      const area = v.length * v.width;
      const areaWaste = area * (1 + v.waste / 100);
      const packs = ceilEps(areaWaste / v.coverage);
      const plankArea = (v.plankL / 100) * (v.plankW / 100);
      const planks = ceilEps(areaWaste / plankArea);
      const rows = [
        ['Room area', `${fmt2(area)} m²`],
        ['Area incl. waste', `${fmt2(areaWaste)} m²`],
        ['Packs needed', `${packs}`],
        ['Planks needed', `${planks}`]
      ];
      const hasPrice = v.price > 0;
      if (hasPrice) rows.push(['Cost', fmt2(packs * v.price)]);
      return {
        main: `${packs} packs`,
        sub: `${fmt2(areaWaste)} m² incl. ${v.waste}% waste`,
        rows,
        note: `Packs are rounded up from ${fmt2(areaWaste / v.coverage)} at ${fmt2(v.coverage)} m² per pack. Planks use a ${v.plankL} × ${v.plankW} cm size (${fmt2(plankArea)} m² each).${hasPrice ? '' : ' Add a price per pack to see the total cost.'}`
      };
    });
  });
})();
