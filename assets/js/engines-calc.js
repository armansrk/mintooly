/* Unit converters and calculators */
(function () {
  const { h, ui, registerEngine } = Nivra;

  /* ============================ UNIT TABLES ============================ */
  const UNITS = {
    length: { units: { Millimeter: 0.001, Centimeter: 0.01, Meter: 1, Kilometer: 1000, Inch: 0.0254, Foot: 0.3048, Yard: 0.9144, Mile: 1609.344, 'Nautical mile': 1852 } },
    weight: { units: { Milligram: 0.000001, Gram: 0.001, Kilogram: 1, 'Metric ton': 1000, Ounce: 0.0283495, Pound: 0.453592, Stone: 6.35029 } },
    temperature: { special: 'temperature', units: { Celsius: 1, Fahrenheit: 1, Kelvin: 1 } },
    area: { units: { 'Square millimeter': 0.000001, 'Square centimeter': 0.0001, 'Square meter': 1, Hectare: 10000, 'Square kilometer': 1000000, 'Square inch': 0.00064516, 'Square foot': 0.092903, 'Square yard': 0.836127, Acre: 4046.86, 'Square mile': 2589988 } },
    volume: { units: { Milliliter: 0.001, Liter: 1, 'Cubic meter': 1000, Teaspoon: 0.00492892, Tablespoon: 0.0147868, 'Fluid ounce (US)': 0.0295735, 'Cup (US)': 0.236588, 'Pint (US)': 0.473176, 'Gallon (US)': 3.78541, 'Gallon (UK)': 4.54609 } },
    speed: { units: { 'Meter per second': 1, 'Kilometer per hour': 0.277778, 'Mile per hour': 0.44704, 'Foot per second': 0.3048, Knot: 0.514444 } },
    time: { units: { Millisecond: 0.001, Second: 1, Minute: 60, Hour: 3600, Day: 86400, Week: 604800, 'Month (30 days)': 2592000, 'Year (365 days)': 31536000 } },
    data: { units: { Bit: 0.125, Byte: 1, 'Kilobyte (KB)': 1024, 'Megabyte (MB)': 1048576, 'Gigabyte (GB)': 1073741824, 'Terabyte (TB)': 1099511627776 } },
    pressure: { units: { Pascal: 1, Kilopascal: 1000, Bar: 100000, PSI: 6894.76, Atmosphere: 101325, Torr: 133.322 } },
    energy: { units: { Joule: 1, Kilojoule: 1000, Calorie: 4.184, Kilocalorie: 4184, 'Watt-hour': 3600, 'Kilowatt-hour': 3600000 } },
    power: { units: { Watt: 1, Kilowatt: 1000, Megawatt: 1000000, Horsepower: 745.7, 'BTU per hour': 0.29307107 } },
    angle: { units: { Degree: 1, Radian: 57.2957795, Gradian: 0.9 } },
    frequency: { units: { Hertz: 1, Kilohertz: 1000, Megahertz: 1000000, Gigahertz: 1000000000 } },
    fuel: { special: 'fuel', units: { 'Liters per 100 km': 1, 'Kilometers per liter': 1, 'Miles per gallon (US)': 1 } },
    base: { special: 'base', units: { Binary: 2, Octal: 8, Decimal: 10, Hexadecimal: 16 } }
  };

  function convertUnit(kind, value, from, to) {
    const table = UNITS[kind];
    if (table.special === 'temperature') {
      let c;
      if (from === 'Celsius') c = value;
      else if (from === 'Fahrenheit') c = (value - 32) * 5 / 9;
      else c = value - 273.15;
      if (to === 'Celsius') return c;
      if (to === 'Fahrenheit') return c * 9 / 5 + 32;
      return c + 273.15;
    }
    if (table.special === 'fuel') {
      const toL100 = (v, u) => u === 'Liters per 100 km' ? v : u === 'Kilometers per liter' ? (v ? 100 / v : 0) : (v ? 235.215 / v : 0);
      const fromL100 = (v, u) => u === 'Liters per 100 km' ? v : u === 'Kilometers per liter' ? (v ? 100 / v : 0) : (v ? 235.215 / v : 0);
      return fromL100(toL100(value, from), to);
    }
    if (table.special === 'base') {
      const decimal = parseInt(String(value).trim(), table.units[from]);
      if (Number.isNaN(decimal)) return NaN;
      return table.units[to] === 10 ? decimal : decimal.toString(table.units[to]).toUpperCase();
    }
    return value * table.units[from] / table.units[to];
  }
  const pretty = (n) => {
    if (typeof n === 'string') return n;
    if (!Number.isFinite(n)) return '∞';
    if (n === 0) return '0';
    const abs = Math.abs(n);
    if (abs >= 1e12 || (abs < 1e-6 && abs > 0)) return n.toExponential(6);
    return parseFloat(n.toPrecision(10)).toLocaleString('en-US', { maximumFractionDigits: 8 });
  };

  registerEngine('unit', (mount, p) => {
    const table = UNITS[p.kind];
    const names = Object.keys(table.units);
    const value = ui.input({ type: 'text', value: '1', placeholder: 'Enter a value' });
    const from = ui.select(names.map((n) => [n, n]));
    const to = ui.select(names.map((n) => [n, n]));
    to.selectedIndex = Math.min(1, names.length - 1);
    if (p.kind === 'temperature') { from.value = 'Celsius'; to.value = 'Fahrenheit'; }
    const result = h('div', { class: 'tn-result-box' });
    const run = () => {
      const raw = value.value.trim().replace(/,/g, '');
      if (raw === '') { result.innerHTML = '<p class="tn-empty">Enter a value to convert.</p>'; return; }
      const num = table.special === 'base' ? raw : parseFloat(raw);
      if (table.special !== 'base' && Number.isNaN(num)) { result.innerHTML = '<p class="tn-empty">Please enter a valid number.</p>'; return; }
      const res = convertUnit(p.kind, num, from.value, to.value);
      result.innerHTML = '';
      result.append(
        h('strong', { class: 'tn-result-main', text: `${pretty(res)} ${to.value}` }),
        h('span', { class: 'tn-result-sub', text: `${raw} ${from.value} = ${pretty(res)} ${to.value}` })
      );
    };
    [value].forEach((el) => el.addEventListener('input', run));
    [from, to].forEach((el) => el.addEventListener('change', run));
    const swap = ui.button('⇄ Swap units', () => { const f = from.value; from.value = to.value; to.value = f; run(); }, 'secondary');
    mount.append(ui.row(ui.field('Value', value), ui.field('From', from), ui.field('To', to)), ui.actions(swap), result);
    run();
  });

  registerEngine('unitPair', (mount, p) => {
    const table = UNITS[p.kind];
    const value = ui.input({ type: 'number', value: '1', step: 'any', placeholder: 'Value' });
    const result = h('div', { class: 'tn-result-box' });
    const run = () => {
      const num = parseFloat(value.value);
      if (Number.isNaN(num)) { result.innerHTML = '<p class="tn-empty">Enter a value to convert.</p>'; return; }
      const res = convertUnit(p.kind, num, p.from, p.to);
      result.innerHTML = '';
      result.append(h('strong', { class: 'tn-result-main', text: `${pretty(res)} ${p.to}` }), h('span', { class: 'tn-result-sub', text: `${num} ${p.from} = ${pretty(res)} ${p.to}` }));
    };
    value.addEventListener('input', run);
    mount.append(ui.field(`${p.from} → ${p.to}`, value), result);
    run();
  });

  /* ============================ CALCULATORS ============================ */
  const money = (n) => (Number.isFinite(n) ? n.toLocaleString('en-US', { maximumFractionDigits: 2, minimumFractionDigits: 2 }) : '—');
  const num = (n) => pretty(n);

  function calcForm(mount, fields, compute) {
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
    const run = () => {
      const values = {};
      for (const f of fields) {
        const el = inputs[f.id];
        values[f.id] = f.type === 'select' || f.type === 'date' || f.type === 'time' || f.type === 'text' ? el.value : (el.value === '' ? NaN : parseFloat(el.value));
      }
      let res;
      try { res = compute(values); } catch (err) { res = null; }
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
    };
    Object.values(inputs).forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
    mount.append(row, out);
    run();
  }

  const valid = (...nums) => nums.every((n) => Number.isFinite(n));

  const CALCS = {
    percentage: (m) => calcForm(m, [
      { id: 'p', label: 'Percentage (%)', value: 15 },
      { id: 'n', label: 'Of number', value: 200 },
      { id: 'part', label: 'Or: value', value: 50 },
      { id: 'whole', label: 'Is what % of', value: 400 }
    ], (v) => {
      if (!valid(v.p, v.n, v.part, v.whole)) return null;
      return {
        main: `${num(v.n * v.p / 100)}`,
        sub: `${v.p}% of ${v.n} = ${num(v.n * v.p / 100)}`,
        rows: [['Value is % of total', `${num(v.part / v.whole * 100)}%`]]
      };
    }),
    percentChange: (m) => calcForm(m, [
      { id: 'from', label: 'Original value', value: 100 },
      { id: 'to', label: 'New value', value: 125 }
    ], (v) => {
      if (!valid(v.from, v.to)) return null;
      if (v.from === 0) return { main: '—', sub: 'Original value cannot be zero' };
      const change = (v.to - v.from) / Math.abs(v.from) * 100;
      return { main: `${change >= 0 ? '+' : ''}${num(change)}%`, sub: change >= 0 ? 'Percentage increase' : 'Percentage decrease', rows: [['Absolute difference', num(v.to - v.from)]] };
    }),
    discount: (m) => calcForm(m, [
      { id: 'price', label: 'Original price', value: 100 },
      { id: 'discount', label: 'Discount (%)', value: 20 }
    ], (v) => {
      if (!valid(v.price, v.discount)) return null;
      const save = v.price * v.discount / 100;
      return { main: money(v.price - save), sub: `You save ${money(save)} (${v.discount}% off)`, rows: [['Original price', money(v.price)], ['Discount amount', money(save)], ['Final price', money(v.price - save)]] };
    }),
    tip: (m) => calcForm(m, [
      { id: 'bill', label: 'Bill amount', value: 50 },
      { id: 'tip', label: 'Tip (%)', value: 15 },
      { id: 'people', label: 'Number of people', value: 2 }
    ], (v) => {
      if (!valid(v.bill, v.tip, v.people) || v.people < 1) return null;
      const tipAmt = v.bill * v.tip / 100;
      return { main: money((v.bill + tipAmt) / v.people), sub: 'Total per person', rows: [['Tip amount', money(tipAmt)], ['Total bill', money(v.bill + tipAmt)], ['Per person', money((v.bill + tipAmt) / v.people)]] };
    }),
    vat: (m) => calcForm(m, [
      { id: 'amount', label: 'Amount', value: 100 },
      { id: 'rate', label: 'VAT rate (%)', value: 10 },
      { id: 'mode', label: 'Mode', type: 'select', options: [['add', 'Add VAT (exclusive → inclusive)'], ['remove', 'Remove VAT (inclusive → exclusive)']], value: 'add' }
    ], (v) => {
      if (!valid(v.amount, v.rate)) return null;
      const add = v.mode === 'add';
      const net = add ? v.amount : v.amount / (1 + v.rate / 100);
      const gross = add ? v.amount * (1 + v.rate / 100) : v.amount;
      return { main: money(gross), sub: add ? 'Price including VAT' : 'Price excluding VAT', rows: [['Net (excl. VAT)', money(net)], ['VAT amount', money(gross - net)], ['Gross (incl. VAT)', money(gross)]] };
    }),
    markup: (m) => calcForm(m, [
      { id: 'cost', label: 'Cost price', value: 100 },
      { id: 'markup', label: 'Markup (%)', value: 30 }
    ], (v) => {
      if (!valid(v.cost, v.markup)) return null;
      const profit = v.cost * v.markup / 100;
      return { main: money(v.cost + profit), sub: 'Selling price', rows: [['Profit', money(profit)], ['Selling price', money(v.cost + profit)]] };
    }),
    margin: (m) => calcForm(m, [
      { id: 'cost', label: 'Cost', value: 60 },
      { id: 'revenue', label: 'Revenue (price)', value: 100 }
    ], (v) => {
      if (!valid(v.cost, v.revenue) || v.revenue === 0) return null;
      const profit = v.revenue - v.cost;
      return { main: `${num(profit / v.revenue * 100)}%`, sub: 'Gross profit margin', rows: [['Profit', money(profit)], ['Markup', `${num(profit / v.cost * 100)}%`]] };
    }),
    simpleInterest: (m) => calcForm(m, [
      { id: 'p', label: 'Principal', value: 10000 },
      { id: 'r', label: 'Annual interest rate (%)', value: 5 },
      { id: 't', label: 'Time (years)', value: 3 }
    ], (v) => {
      if (!valid(v.p, v.r, v.t)) return null;
      const interest = v.p * v.r / 100 * v.t;
      return { main: money(interest), sub: 'Simple interest', rows: [['Total amount', money(v.p + interest)]] };
    }),
    compoundInterest: (m) => calcForm(m, [
      { id: 'p', label: 'Initial amount', value: 10000 },
      { id: 'r', label: 'Annual interest rate (%)', value: 7 },
      { id: 't', label: 'Years', value: 10 },
      { id: 'add', label: 'Monthly contribution', value: 0 }
    ], (v) => {
      if (!valid(v.p, v.r, v.t, v.add)) return null;
      const i = v.r / 100 / 12, n = v.t * 12;
      const fv = v.p * Math.pow(1 + i, n) + (i ? v.add * ((Math.pow(1 + i, n) - 1) / i) : v.add * n);
      const contributed = v.p + v.add * n;
      return { main: money(fv), sub: 'Future value', rows: [['Total contributed', money(contributed)], ['Interest earned', money(fv - contributed)]] };
    }),
    loan: (m) => calcForm(m, [
      { id: 'amount', label: 'Loan amount', value: 200000 },
      { id: 'rate', label: 'Annual interest rate (%)', value: 5.5 },
      { id: 'years', label: 'Term (years)', value: 20 }
    ], (v) => {
      if (!valid(v.amount, v.rate, v.years) || v.years <= 0) return null;
      const r = v.rate / 100 / 12, n = Math.round(v.years * 12);
      const emi = r === 0 ? v.amount / n : v.amount * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
      return { main: money(emi), sub: 'Monthly payment', rows: [['Total paid', money(emi * n)], ['Total interest', money(emi * n - v.amount)], ['Number of payments', String(n)]] };
    }),
    bmi: (m) => calcForm(m, [
      { id: 'weight', label: 'Weight (kg)', value: 70 },
      { id: 'height', label: 'Height (cm)', value: 175 }
    ], (v) => {
      if (!valid(v.weight, v.height) || v.height <= 0) return null;
      const bmi = v.weight / Math.pow(v.height / 100, 2);
      const category = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal weight' : bmi < 30 ? 'Overweight' : 'Obesity';
      return { main: num(bmi), sub: category, rows: [['BMI', bmi.toFixed(1)], ['Category', category]] };
    }),
    calorie: (m) => calcForm(m, [
      { id: 'age', label: 'Age (years)', value: 30 },
      { id: 'gender', label: 'Gender', type: 'select', options: [['male', 'Male'], ['female', 'Female']], value: 'male' },
      { id: 'height', label: 'Height (cm)', value: 175 },
      { id: 'weight', label: 'Weight (kg)', value: 75 },
      { id: 'activity', label: 'Activity level', type: 'select', options: [['1.2', 'Sedentary (little exercise)'], ['1.375', 'Light (1–3 days/week)'], ['1.55', 'Moderate (3–5 days/week)'], ['1.725', 'Active (6–7 days/week)'], ['1.9', 'Very active']], value: '1.55' }
    ], (v) => {
      if (!valid(v.age, v.height, v.weight)) return null;
      const bmr = 10 * v.weight + 6.25 * v.height - 5 * v.age + (v.gender === 'male' ? 5 : -161);
      const tdee = bmr * parseFloat(v.activity);
      return { main: `${Math.round(tdee)} kcal`, sub: 'Estimated daily calories', rows: [['BMR', `${Math.round(bmr)} kcal`], ['Lose weight', `${Math.round(tdee - 500)} kcal/day`], ['Gain weight', `${Math.round(tdee + 500)} kcal/day`]] };
    }),
    age: (m) => calcForm(m, [
      { id: 'birth', label: 'Date of birth', type: 'date', value: '' },
      { id: 'on', label: 'Age at date (optional)', type: 'date', value: '' }
    ], (v) => {
      if (!v.birth) return null;
      const now = new Date();
      const birth = new Date(v.birth + 'T00:00:00Z');
      const until = v.on ? new Date(v.on + 'T00:00:00Z') : new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
      if (isNaN(birth) || isNaN(until) || until < birth) return { main: '—', sub: 'Choose a date after the birth date' };
      let y = until.getUTCFullYear() - birth.getUTCFullYear();
      let mo = until.getUTCMonth() - birth.getUTCMonth();
      let d = until.getUTCDate() - birth.getUTCDate();
      if (d < 0) { mo--; d += new Date(Date.UTC(until.getUTCFullYear(), until.getUTCMonth(), 0)).getUTCDate(); }
      if (mo < 0) { y--; mo += 12; }
      const days = Math.round((until - birth) / 86400000);
      return { main: `${y} years, ${mo} months, ${d} days`, sub: 'Exact age', rows: [['Total days', days.toLocaleString()], ['Total weeks', Math.floor(days / 7).toLocaleString()], ['Total hours', (days * 24).toLocaleString()]] };
    }),
    dateDiff: (m) => calcForm(m, [
      { id: 'start', label: 'Start date', type: 'date', value: '' },
      { id: 'end', label: 'End date', type: 'date', value: '' }
    ], (v) => {
      if (!v.start || !v.end) return null;
      const a = new Date(v.start + 'T00:00:00'), b = new Date(v.end + 'T00:00:00');
      const days = Math.round((b - a) / 86400000);
      return { main: `${Math.abs(days).toLocaleString()} days`, sub: days >= 0 ? 'From start to end' : 'End date is before the start date', rows: [['Weeks', num(Math.abs(days) / 7)], ['Months (approx.)', num(Math.abs(days) / 30.44)], ['Hours', Math.abs(days * 24).toLocaleString()]] };
    }),
    dateAdd: (m) => calcForm(m, [
      { id: 'date', label: 'Start date', type: 'date', value: '' },
      { id: 'days', label: 'Add / subtract days', value: 30 },
      { id: 'months', label: 'Add / subtract months', value: 0 },
      { id: 'years', label: 'Add / subtract years', value: 0 }
    ], (v) => {
      if (!v.date || !valid(v.days, v.months, v.years)) return null;
      const d = new Date(v.date + 'T00:00:00');
      d.setDate(d.getDate() + Math.round(v.days));
      d.setMonth(d.getMonth() + Math.round(v.months));
      d.setFullYear(d.getFullYear() + Math.round(v.years));
      const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      return { main: d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }), sub: 'Resulting date', rows: [['ISO date', iso]] };
    }),
    timeDuration: (m) => calcForm(m, [
      { id: 'start', label: 'Start time', type: 'time', value: '09:00' },
      { id: 'end', label: 'End time', type: 'time', value: '17:30' }
    ], (v) => {
      if (!v.start || !v.end) return null;
      const toMin = (t) => { const [hh, mm] = t.split(':').map(Number); return hh * 60 + mm; };
      let diff = toMin(v.end) - toMin(v.start);
      if (diff < 0) diff += 1440;
      return { main: `${Math.floor(diff / 60)} h ${diff % 60} min`, sub: 'Duration', rows: [['Total minutes', String(diff)], ['Decimal hours', (diff / 60).toFixed(2)]] };
    }),
    aspectRatio: (m) => calcForm(m, [
      { id: 'w', label: 'Original width', value: 1920 },
      { id: 'h', label: 'Original height', value: 1080 },
      { id: 'nw', label: 'New width', value: 1280 }
    ], (v) => {
      if (!valid(v.w, v.h, v.nw) || v.w === 0) return null;
      const nh = v.nw * v.h / v.w;
      const g = (a, b) => (b ? g(b, a % b) : a);
      const gcd = g(Math.round(v.w), Math.round(v.h));
      return { main: `${num(nh)} px`, sub: 'New height (same aspect ratio)', rows: [['Aspect ratio', `${Math.round(v.w / gcd)} : ${Math.round(v.h / gcd)}`]] };
    }),
    average: (m) => calcForm(m, [
      { id: 'list', label: 'Numbers (comma separated)', type: 'text', value: '10, 20, 30, 40, 50' }
    ], (v) => {
      const nums = v.list.split(/[,\s;]+/).map(Number).filter((x) => Number.isFinite(x));
      if (!nums.length) return null;
      const sorted = [...nums].sort((a, b) => a - b);
      const sum = nums.reduce((a, b) => a + b, 0);
      const mid = sorted.length >> 1;
      const median = sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
      const freq = new Map();
      nums.forEach((x) => freq.set(x, (freq.get(x) || 0) + 1));
      const maxFreq = Math.max(...freq.values());
      const mode = maxFreq > 1 ? [...freq.entries()].filter(([, c]) => c === maxFreq).map(([k]) => k).join(', ') : 'No mode';
      return { main: num(sum / nums.length), sub: 'Average (mean)', rows: [['Count', nums.length], ['Sum', num(sum)], ['Median', num(median)], ['Mode', mode], ['Min', num(sorted[0])], ['Max', num(sorted[sorted.length - 1])]] };
    }),
    stddev: (m) => calcForm(m, [
      { id: 'list', label: 'Numbers (comma separated)', type: 'text', value: '4, 9, 11, 15, 20' }
    ], (v) => {
      const nums = v.list.split(/[,\s;]+/).map(Number).filter((x) => Number.isFinite(x));
      if (nums.length < 2) return null;
      const mean = nums.reduce((a, b) => a + b, 0) / nums.length;
      const variance = nums.reduce((a, b) => a + (b - mean) ** 2, 0);
      const pop = Math.sqrt(variance / nums.length);
      const sample = Math.sqrt(variance / (nums.length - 1));
      return { main: num(sample), sub: 'Sample standard deviation', rows: [['Population SD', num(pop)], ['Mean', num(mean)], ['Count', nums.length]] };
    }),
    fraction: (m) => calcForm(m, [
      { id: 'n', label: 'Numerator', value: 3 },
      { id: 'd', label: 'Denominator', value: 8 }
    ], (v) => {
      if (!valid(v.n, v.d) || v.d === 0) return null;
      const g = (a, b) => (b ? g(b, a % b) : a);
      const div = g(Math.abs(v.n), Math.abs(v.d)) || 1;
      return { main: num(v.n / v.d), sub: `${v.n}/${v.d} as a decimal`, rows: [['Percentage', `${num(v.n / v.d * 100)}%`], ['Simplified fraction', `${v.n / div}/${v.d / div}`]] };
    }),
    roman: (m) => calcForm(m, [
      { id: 'value', label: 'Number (1–3999) or Roman numeral', type: 'text', value: '2026' }
    ], (v) => {
      const raw = v.value.trim().toUpperCase();
      if (!raw) return null;
      if (/^\d+$/.test(raw)) {
        let n = parseInt(raw, 10);
        if (n < 1 || n > 3999) return { main: '—', sub: 'Enter a number between 1 and 3999' };
        const map = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
        let out = '';
        for (const [val, sym] of map) while (n >= val) { out += sym; n -= val; }
        return { main: out, sub: 'Roman numeral', rows: [['Decimal', raw]] };
      }
      if (!/^[MDCLXVI]+$/.test(raw)) return { main: '—', sub: 'Enter a number or a valid Roman numeral' };
      const vals = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
      let total = 0;
      for (let i = 0; i < raw.length; i++) {
        const cur = vals[raw[i]], next = vals[raw[i + 1]];
        total += next && cur < next ? -cur : cur;
      }
      return { main: String(total), sub: 'Decimal value', rows: [['Roman numeral', raw]] };
    }),
    electricity: (m) => calcForm(m, [
      { id: 'watts', label: 'Power (watts)', value: 100 },
      { id: 'hours', label: 'Hours used per day', value: 5 },
      { id: 'rate', label: 'Price per kWh', value: 0.15 }
    ], (v) => {
      if (!valid(v.watts, v.hours, v.rate)) return null;
      const perDay = v.watts / 1000 * v.hours * v.rate;
      return { main: money(perDay), sub: 'Cost per day', rows: [['Per month (30 days)', money(perDay * 30)], ['Per year', money(perDay * 365)], ['Energy per day', `${num(v.watts / 1000 * v.hours)} kWh`]] };
    }),
    fuel: (m) => calcForm(m, [
      { id: 'distance', label: 'Distance (km)', value: 500 },
      { id: 'consumption', label: 'Consumption (L / 100 km)', value: 7 },
      { id: 'price', label: 'Fuel price per liter', value: 1.5 }
    ], (v) => {
      if (!valid(v.distance, v.consumption, v.price)) return null;
      const liters = v.distance * v.consumption / 100;
      return { main: money(liters * v.price), sub: 'Estimated trip fuel cost', rows: [['Fuel needed', `${num(liters)} L`], ['Cost per 100 km', money(v.consumption * v.price)]] };
    }),
    sqrt: (m) => calcForm(m, [
      { id: 'n', label: 'Number', value: 144 }
    ], (v) => {
      if (!valid(v.n)) return null;
      if (v.n < 0) return { main: '—', sub: 'Square root is not a real number for negatives' };
      return { main: num(Math.sqrt(v.n)), sub: 'Square root', rows: [['Cube root', num(Math.cbrt(v.n))], ['Squared', num(v.n * v.n)]] };
    }),
    salary: (m) => calcForm(m, [
      { id: 'amount', label: 'Pay amount', value: 60000 },
      { id: 'period', label: 'Paid per', type: 'select', options: [['year', 'Year'], ['month', 'Month'], ['week', 'Week'], ['day', 'Day'], ['hour', 'Hour']], value: 'year' },
      { id: 'hours', label: 'Hours worked per week', value: 40 }
    ], (v) => {
      if (!valid(v.amount, v.hours) || v.hours <= 0) return null;
      const weekly = v.period === 'hour' ? v.amount * v.hours : v.period === 'day' ? v.amount * 5 : v.period === 'week' ? v.amount : v.period === 'month' ? v.amount * 12 / 52 : v.amount / 52;
      const hourly = weekly / v.hours;
      return {
        main: money(hourly), sub: 'Equivalent hourly rate',
        rows: [['Per day (8 h)', money(hourly * 8)], ['Per week', money(weekly)], ['Per month', money(weekly * 52 / 12)], ['Per year', money(weekly * 52)]]
      };
    })
  };

  registerEngine('calc', (mount, p) => {
    const builder = CALCS[p.kind];
    if (builder) builder(mount);
  });

  /* ============================ GPA CALCULATOR ============================ */
  registerEngine('gpa', (mount) => {
    const GRADES = [['A', 4], ['A-', 3.7], ['B+', 3.3], ['B', 3], ['B-', 2.7], ['C+', 2.3], ['C', 2], ['C-', 1.7], ['D+', 1.3], ['D', 1], ['F', 0]];
    const rows = h('div', { class: 'tn-rows' });
    const out = h('div', { class: 'tn-result-box' });
    const rowRefs = [];

    const recalc = () => {
      let credits = 0, points = 0, courses = 0;
      rowRefs.forEach(({ credit, grade }) => {
        const c = parseFloat(credit.value);
        if (!Number.isFinite(c) || c <= 0) return;
        const g = parseFloat(grade.value);
        credits += c; points += c * g; courses++;
      });
      out.innerHTML = '';
      if (!courses) { out.append(h('p', { class: 'tn-empty', text: 'Add at least one course with credits to see your GPA.' })); return; }
      const gpa = points / credits;
      out.append(h('strong', { class: 'tn-result-main', text: gpa.toFixed(2) }));
      out.append(h('span', { class: 'tn-result-sub', text: `GPA on a 4.0 scale · ${courses} course${courses > 1 ? 's' : ''}` }));
      const table = h('table', { class: 'tn-table' });
      const body = h('tbody');
      [['Total credits', num(credits)], ['Total grade points', num(points)], ['GPA', gpa.toFixed(2)]].forEach(([k, v]) => body.append(h('tr', null, h('th', { text: k }), h('td', { text: v }))));
      table.append(body);
      out.append(table);
    };

    const addRow = (creditVal = 3, gradeVal = '4') => {
      const credit = ui.input({ type: 'number', min: 1, max: 12, step: 'any', value: creditVal });
      const grade = ui.select(GRADES.map(([label, val]) => [String(val), `${label} (${val.toFixed(1)})`]), { value: gradeVal });
      const ref = { credit, grade };
      const remove = ui.button('Remove', () => {
        rows.removeChild(rowEl);
        rowRefs.splice(rowRefs.indexOf(ref), 1);
        recalc();
      }, 'ghost');
      const rowEl = h('div', { class: 'tn-row tn-gpa-row' }, ui.field('Credits', credit), ui.field('Grade', grade), remove);
      rowRefs.push(ref);
      rows.append(rowEl);
      credit.addEventListener('input', recalc);
      grade.addEventListener('change', recalc);
      recalc();
    };

    for (let i = 0; i < 3; i++) addRow();
    mount.append(rows, ui.actions(ui.button('Add course', () => addRow())), out);
    recalc();
  });
/* ---------------- Jalali (Persian / Solar Hijri) date converter ---------------- */
  registerEngine('jalali', (mount) => {
    const div = (a, b) => Math.trunc(a / b);
    const mod = (a, b) => a - Math.trunc(a / b) * b;
    const BREAKS = [-61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097, 2192, 2262, 2324, 2394, 2456, 3178];
    const jalCal = (jy, withoutLeap) => {
      const bl = BREAKS.length;
      const gy = jy + 621;
      let leapJ = -14;
      let jp = BREAKS[0];
      if (jy < jp || jy >= BREAKS[bl - 1]) throw new Error('Year out of supported range (1178–3177 Jalali).');
      let jm = 0, jump = 0;
      for (let i = 1; i < bl; i += 1) {
        jm = BREAKS[i];
        jump = jm - jp;
        if (jy < jm) break;
        leapJ = leapJ + div(jump, 33) * 8 + div(mod(jump, 33), 4);
        jp = jm;
      }
      let n = jy - jp;
      leapJ = leapJ + div(n, 33) * 8 + div(mod(n, 33) + 3, 4);
      if (mod(jump, 33) === 4 && jump - n === 4) leapJ += 1;
      const leapG = div(gy, 4) - div((div(gy, 100) + 1) * 3, 4) - 150;
      const march = 20 + leapJ - leapG;
      if (!withoutLeap) {
        if (jump - n < 6) n = n - jump + div(jump + 4, 33) * 33;
        let leap = mod(mod(n + 1, 33) - 1, 4);
        if (leap === -1) leap = 4;
        return { leap, gy, march };
      }
      return { gy, march };
    };
    const g2d = (gy, gm, gd) => {
      let d = div((gy + div(gm - 8, 6) + 100100) * 1461, 4) + div(153 * mod(gm + 9, 12) + 2, 5) + gd - 34840408;
      d = d - div(div(gy + 100100 + div(gm - 8, 6), 100) * 3, 4) + 752;
      return d;
    };
    const d2g = (jdn) => {
      let j = 4 * jdn + 139361631;
      j = j + div(div(4 * jdn + 183187720, 146097) * 3, 4) * 4 - 3908;
      const i = div(mod(j, 1461), 4) * 5 + 308;
      const gd = div(mod(i, 153), 5) + 1;
      const gm = mod(div(i, 153), 12) + 1;
      const gy = div(j, 1461) - 100100 + div(8 - gm, 6);
      return { gy, gm, gd };
    };
    const j2d = (jy, jm, jd) => {
      const r = jalCal(jy, true);
      return g2d(r.gy, 3, r.march) + (jm - 1) * 31 - div(jm, 7) * (jm - 7) + jd - 1;
    };
    const d2j = (jdn) => {
      const gy = d2g(jdn).gy;
      let jy = gy - 621;
      const r = jalCal(jy, false);
      const jdn1f = g2d(gy, 3, r.march);
      let k = jdn - jdn1f;
      if (k >= 0) {
        if (k <= 185) return { jy, jm: 1 + div(k, 31), jd: mod(k, 31) + 1 };
        k -= 186;
      } else {
        jy -= 1;
        k += 179;
        if (r.leap === 1) k += 1;
      }
      return { jy, jm: 7 + div(k, 30), jd: mod(k, 30) + 1 };
    };
    const toJalali = (gy, gm, gd) => d2j(g2d(gy, gm, gd));
    const toGregorian = (jy, jm, jd) => d2g(j2d(jy, jm, jd));

    const J_MONTHS = ['Farvardin', 'Ordibehesht', 'Khordad', 'Tir', 'Mordad', 'Shahrivar', 'Mehr', 'Aban', 'Azar', 'Dey', 'Bahman', 'Esfand'];
    const G_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const pad2 = (n) => String(n).padStart(2, '0');
    const monthDays = (jy, jm) => (jm <= 6 ? 31 : jm <= 11 ? 30 : jalCal(jy, false).leap === 0 ? 30 : 29);

    const today = new Date();
    const tJ = toJalali(today.getFullYear(), today.getMonth() + 1, today.getDate());

    const gInput = ui.input({ type: 'date', value: `${today.getFullYear()}-${pad2(today.getMonth() + 1)}-${pad2(today.getDate())}` });
    const jyInput = ui.input({ type: 'number', value: tJ.jy, min: 1178, max: 3177, step: 1 });
    const jmSelect = ui.select(J_MONTHS.map((m, i) => [String(i + 1), `${i + 1} — ${m}`]), { value: String(tJ.jm) });
    const jdSelect = ui.select(Array.from({ length: 31 }, (_, i) => [String(i + 1), String(i + 1)]), { value: String(tJ.jd) });
    const out = h('div', { class: 'tn-table-wrap' });

    const render = (gy, gm, gd) => {
      const g = new Date(gy, gm - 1, gd);
      const j = toJalali(gy, gm, gd);
      const leap = jalCal(j.jy, false).leap === 0;
      let nextNowruz = toGregorian(j.jy + 1, 1, 1);
      let nextDate = new Date(nextNowruz.gy, nextNowruz.gm - 1, nextNowruz.gd);
      if (nextDate < new Date(gy, gm - 1, gd)) {
        nextNowruz = toGregorian(j.jy + 2, 1, 1);
        nextDate = new Date(nextNowruz.gy, nextNowruz.gm - 1, nextNowruz.gd);
      }
      const days = Math.round((nextDate - new Date(gy, gm - 1, gd)) / 86400000);
      const rows = [
        ['Gregorian', `${WEEKDAYS[g.getDay()]}, ${gd} ${G_MONTHS[gm - 1]} ${gy}`],
        ['Jalali (Solar Hijri)', `${WEEKDAYS[g.getDay()]}, ${j.jd} ${J_MONTHS[j.jm - 1]} ${j.jy}`],
        ['ISO', `${gy}-${pad2(gm)}-${pad2(gd)}`],
        ['Jalali year length', leap ? 'Leap year (366 days) — Esfand has 30 days' : 'Common year (365 days) — Esfand has 29 days'],
        ['Next Nowruz', `${nextNowruz.gy}-${pad2(nextNowruz.gm)}-${pad2(nextNowruz.gd)} — ${days} day${days === 1 ? '' : 's'} away`]
      ];
      out.innerHTML = '<table class="tn-table"><tbody>' + rows.map(([k, v]) => `<tr><th>${Nivra.escapeHtml(k)}</th><td>${Nivra.escapeHtml(v)}</td></tr>`).join('') + '</tbody></table>';
    };

    let syncing = false;
    const fromGregorian = () => {
      if (syncing) return;
      syncing = true;
      const [y, m, d] = (gInput.value || '').split('-').map(Number);
      if (y && m && d) {
        const j = toJalali(y, m, d);
        jyInput.value = j.jy;
        jmSelect.value = String(j.jm);
        jdSelect.value = String(j.jd);
        render(y, m, d);
      }
      syncing = false;
    };
    const fromJalali = () => {
      if (syncing) return;
      syncing = true;
      const jy = Number(jyInput.value), jm = Number(jmSelect.value), jd = Number(jdSelect.value);
      try {
        const maxDay = monthDays(jy, jm);
        jdSelect.value = String(Math.min(jd, maxDay));
        const g = toGregorian(jy, jm, Math.min(jd, maxDay));
        gInput.value = `${g.gy}-${pad2(g.gm)}-${pad2(g.gd)}`;
        render(g.gy, g.gm, g.gd);
      } catch (err) {
        out.innerHTML = `<p class="tn-empty">${Nivra.escapeHtml(err.message)}</p>`;
      }
      syncing = false;
    };
    gInput.addEventListener('change', fromGregorian);
    gInput.addEventListener('input', fromGregorian);
    [jyInput, jmSelect, jdSelect].forEach((el) => {
      el.addEventListener('change', fromJalali);
      el.addEventListener('input', fromJalali);
    });

    mount.append(
      ui.field('Gregorian date', gInput, 'Pick any date — the Persian (Solar Hijri) date updates instantly.'),
      ui.row(ui.field('Jalali year', jyInput), ui.field('Month', jmSelect), ui.field('Day', jdSelect)),
      out,
      ui.actions(ui.button('Today', () => { const n = new Date(); gInput.value = `${n.getFullYear()}-${pad2(n.getMonth() + 1)}-${pad2(n.getDate())}`; fromGregorian(); }, 'secondary'))
    );
    render(today.getFullYear(), today.getMonth() + 1, today.getDate());
  });
/* ---------------- Time zone converter ---------------- */
  registerEngine('timeZone', (mount) => {
    const esc = Nivra.escapeHtml;
    const ZONES = [
      ['UTC', 'UTC'], ['Europe/London', 'London'], ['Europe/Berlin', 'Berlin'], ['Europe/Moscow', 'Moscow'], ['Europe/Istanbul', 'Istanbul'],
      ['Asia/Tehran', 'Tehran'], ['Asia/Dubai', 'Dubai'], ['Asia/Karachi', 'Karachi'], ['Asia/Kolkata', 'Mumbai / Delhi'], ['Asia/Singapore', 'Singapore'],
      ['Asia/Shanghai', 'Shanghai'], ['Asia/Tokyo', 'Tokyo'], ['Australia/Sydney', 'Sydney'], ['America/New_York', 'New York'], ['America/Chicago', 'Chicago'],
      ['America/Los_Angeles', 'Los Angeles'], ['America/Sao_Paulo', 'São Paulo']
    ];
    const localZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
    const zones = [[localZone, `My time zone (${localZone})`]].concat(ZONES.map(([v, l]) => [v, `${l} — ${v}`]));
    const zoneLabel = (z) => (ZONES.find(([v]) => v === z) || [z, z])[1];

    const zonedToUtc = (y, mo, d, h, mi, zone) => {
      const fmt = new Intl.DateTimeFormat('en-US', { timeZone: zone, hour12: false, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const target = Date.UTC(y, mo - 1, d, h, mi);
      let ts = target;
      for (let i = 0; i < 3; i++) {
        const p = Object.fromEntries(fmt.formatToParts(new Date(ts)).map((x) => [x.type, x.value]));
        const asUtc = Date.UTC(+p.year, +p.month - 1, +p.day, (+p.hour) % 24, +p.minute, +p.second);
        ts -= asUtc - target;
      }
      return ts;
    };
    const fmtIn = (ts, zone, withDate = true) => {
      const opts = { timeZone: zone, hour: '2-digit', minute: '2-digit', hour12: false };
      if (withDate) Object.assign(opts, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
      return new Intl.DateTimeFormat('en-GB', opts).format(new Date(ts));
    };
    const offsetMinutes = (ts, zone) => {
      const fmt = new Intl.DateTimeFormat('en-US', { timeZone: zone, hour12: false, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
      const p = Object.fromEntries(fmt.formatToParts(new Date(ts)).map((x) => [x.type, x.value]));
      return Math.round((Date.UTC(+p.year, +p.month - 1, +p.day, (+p.hour) % 24, +p.minute) - ts) / 60000);
    };

    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const dateInput = ui.input({ type: 'datetime-local', value: `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}` });
    const fromSel = ui.select(zones, { value: localZone });
    const toSel = ui.select(zones, { value: 'UTC' });
    const result = h('div', { class: 'tn-table-wrap' });
    const worldBox = h('div', { class: 'tn-table-wrap' });

    const run = () => {
      const v = dateInput.value;
      if (!v) { result.innerHTML = '<p class="tn-empty">Pick a date and time.</p>'; return; }
      const [datePart, timePart] = v.split('T');
      const [y, mo, d] = datePart.split('-').map(Number);
      const [h, mi] = (timePart || '00:00').split(':').map(Number);
      try {
        const ts = zonedToUtc(y, mo, d, h, mi, fromSel.value);
        const diff = (offsetMinutes(ts, toSel.value) - offsetMinutes(ts, fromSel.value)) / 60;
        const diffText = diff === 0 ? 'the same time' : `${Math.abs(diff)} hour${Math.abs(diff) === 1 ? '' : 's'} ${diff > 0 ? 'ahead of' : 'behind'} ${zoneLabel(fromSel.value)}`;
        result.innerHTML = `<table class="tn-table"><tbody>
          <tr><th>${esc(zoneLabel(fromSel.value))}</th><td>${esc(fmtIn(ts, fromSel.value))}</td></tr>
          <tr><th>${esc(zoneLabel(toSel.value))}</th><td><strong>${esc(fmtIn(ts, toSel.value))}</strong></td></tr>
          <tr><th>Difference</th><td>${esc(zoneLabel(toSel.value))} is ${esc(diffText)}</td></tr>
          <tr><th>UTC</th><td>${esc(fmtIn(ts, 'UTC'))}</td></tr>
        </tbody></table>`;
      } catch (err) {
        result.innerHTML = `<p class="tn-empty">${esc(err.message)}</p>`;
      }
    };

    const drawWorld = () => {
      const ts = Date.now();
      worldBox.innerHTML = '<table class="tn-table"><thead><tr><th>City</th><th>Local time now</th><th>Offset</th></tr></thead><tbody>' +
        ZONES.map(([z, label]) => {
          const off = offsetMinutes(ts, z) / 60;
          return `<tr><td>${esc(label)}</td><td>${esc(fmtIn(ts, z))}</td><td>${off >= 0 ? '+' : ''}${off % 1 === 0 ? off : off.toFixed(1)}h</td></tr>`;
        }).join('') + '</tbody></table>';
    };

    [dateInput, fromSel, toSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
    mount.append(
      ui.row(ui.field('Date & time', dateInput), ui.field('In time zone', fromSel), ui.field('Convert to', toSel)),
      result,
      h('h3', { text: 'Right now around the world' }),
      worldBox
    );
    run();
    drawWorld();
  });

  /* ---------------- Business days calculator ---------------- */
  registerEngine('businessDays', (mount) => {
    const esc = Nivra.escapeHtml;
    const pad = (n) => String(n).padStart(2, '0');
    const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const parse = (s) => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, m - 1, d); };
    const today = new Date();
    const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

    const startIn = ui.input({ type: 'date', value: iso(today) });
    const endIn = ui.input({ type: 'date', value: iso(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 10)) });
    const holidaysIn = ui.textarea({ rows: 3, placeholder: 'Holidays to skip, one per line: 2027-01-01' });
    const countIncl = ui.select([['no', 'Do not count the end date'], ['yes', 'Include the end date']]);
    const addStart = ui.input({ type: 'date', value: iso(today) });
    const addDays = ui.input({ type: 'number', value: 10, min: 1, step: 1 });
    const out = h('div', { class: 'tn-table-wrap' });
    const out2 = h('div', { class: 'tn-table-wrap' });

    const holidaysOf = () => new Set(holidaysIn.value.split(/\r?\n/).map((s) => s.trim()).filter((s) => DATE_RE.test(s)));
    const isBusiness = (d, hol) => d.getDay() !== 0 && d.getDay() !== 6 && !hol.has(iso(d));

    const count = () => {
      const s = parse(startIn.value), e = parse(endIn.value);
      if (isNaN(s) || isNaN(e)) { out.innerHTML = '<p class="tn-empty">Pick both dates.</p>'; return; }
      const hol = holidaysOf();
      const includeEnd = countIncl.value === 'yes';
      const sign = e >= s ? 1 : -1;
      const from = sign > 0 ? s : e, to = sign > 0 ? e : s;
      let business = 0, weekends = 0, holidays = 0, total = 0;
      const cur = new Date(from);
      while (cur <= to) {
        const inc = includeEnd || cur.getTime() !== to.getTime();
        if (inc) {
          total++;
          if (cur.getDay() === 0 || cur.getDay() === 6) weekends++;
          else if (hol.has(iso(cur))) holidays++;
          else business++;
        }
        cur.setDate(cur.getDate() + 1);
      }
      const note = sign < 0 ? ' (end date is before the start date)' : '';
      out.innerHTML = `<table class="tn-table"><tbody>
        <tr><th>Business days</th><td><strong>${business * sign}</strong>${note}</td></tr>
        <tr><th>Calendar days counted</th><td>${total}</td></tr>
        <tr><th>Weekend days</th><td>${weekends}</td></tr>
        <tr><th>Holidays skipped</th><td>${holidays}</td></tr>
      </tbody></table>`;
    };

    const addBiz = () => {
      const s = parse(addStart.value);
      const n = Math.floor(Number(addDays.value));
      if (isNaN(s) || !Number.isFinite(n) || n < 1) { out2.innerHTML = '<p class="tn-empty">Enter a date and a positive number of business days.</p>'; return; }
      const hol = holidaysOf();
      const cur = new Date(s);
      let left = n, guard = 0;
      while (left > 0 && guard++ < 100000) {
        cur.setDate(cur.getDate() + 1);
        if (isBusiness(cur, hol)) left--;
      }
      out2.innerHTML = `<table class="tn-table"><tbody>
        <tr><th>${n} business day${n === 1 ? '' : 's'} after ${esc(addStart.value)}</th><td><strong>${esc(iso(cur))} (${cur.toLocaleDateString('en-GB', { weekday: 'long' })})</strong></td></tr>
      </tbody></table>`;
    };

    [startIn, endIn, holidaysIn, countIncl].forEach((el) => { el.addEventListener('input', count); el.addEventListener('change', count); });
    [addStart, addDays, holidaysIn].forEach((el) => el.addEventListener('input', addBiz));

    mount.append(
      ui.row(ui.field('Start date', startIn), ui.field('End date', endIn), ui.field('Count end date', countIncl)),
      ui.field('Skip these holidays (optional)', holidaysIn, 'Saturdays and Sundays are skipped automatically.'),
      out,
      h('h3', { text: 'Add business days to a date' }),
      ui.row(ui.field('Start date', addStart), ui.field('Business days to add', addDays)),
      out2
    );
    count();
    addBiz();
  });
})();
