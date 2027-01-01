/* Health & fitness calculators */
(function () {
  const { h, ui, registerEngine } = Nivra;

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
      for (const f of fields) {
        if (f.visible) {
          const wrap = inputs[f.id].closest('.tn-field');
          if (wrap) wrap.style.display = f.visible(values) ? '' : 'none';
        }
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

  /* ---------- 1. Water intake ---------- */
  registerEngine('waterIntake', (mount) => {
    calcForm(mount, [
      { id: 'weight', label: 'Weight', value: 70, hint: 'In kilograms or pounds, matching the unit below.' },
      { id: 'unit', label: 'Unit', type: 'select', options: [['kg', 'Kilograms (kg)'], ['lb', 'Pounds (lb)']], value: 'kg' },
      { id: 'activity', label: 'Exercise (minutes per day)', value: 30 },
      { id: 'climate', label: 'Climate', type: 'select', options: [['cold', 'Cold'], ['temperate', 'Temperate'], ['hot', 'Hot']], value: 'temperate' }
    ], (v) => {
      if (!Number.isFinite(v.weight) || !Number.isFinite(v.activity) || v.weight <= 0 || v.activity < 0) return null;
      const kg = v.unit === 'lb' ? v.weight * 0.45359237 : v.weight;
      const mult = v.climate === 'cold' ? 0.95 : v.climate === 'hot' ? 1.15 : 1;
      const ml = (kg * 35 + (v.activity / 30) * 350) * mult;
      return {
        main: `${(ml / 1000).toFixed(2)} L per day`,
        sub: `${(ml / 250).toFixed(2)} cups of 250 ml`,
        rows: [
          ['Millilitres per day', `${Math.round(ml)} ml`],
          ['Cups (250 ml)', (ml / 250).toFixed(2)],
          ['Glasses (240 ml / 8 oz)', (ml / 240).toFixed(2)],
          ['Litres per day', (ml / 1000).toFixed(2)]
        ],
        note: 'Baseline 35 ml per kg of body weight, plus 350 ml for every 30 minutes of exercise, adjusted by 0.95 in cold, 1.00 in temperate and 1.15 in hot climates.'
      };
    });
  });

  /* ---------- 2. Sleep cycles ---------- */
  registerEngine('sleepCycle', (mount) => {
    calcForm(mount, [
      { id: 'mode', label: 'Mode', type: 'select', options: [['wake', 'I want to wake up at'], ['bed', 'I am going to bed at']], value: 'wake' },
      { id: 'time', label: 'Time', type: 'time', value: '07:00', hint: 'Set your wake-up time or bedtime, matching the mode.' }
    ], (v) => {
      if (!v.time || !/^\d{2}:\d{2}/.test(v.time)) return null;
      const [hh, mm] = v.time.split(':').map(Number);
      if (!Number.isFinite(hh) || !Number.isFinite(mm) || hh > 23 || mm > 59) return null;
      const base = hh * 60 + mm;
      const wake = v.mode === 'wake';
      const at = (cycles) => {
        const offset = 15 + cycles * 90;
        const mins = (((wake ? base - offset : base + offset) % 1440) + 1440) % 1440;
        return `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;
      };
      const t6 = at(6), t5 = at(5), t4 = at(4);
      return {
        main: `${wake ? 'Bed at' : 'Wake up at'} ${t5}`,
        sub: '5 sleep cycles · 7 h 30 min of sleep',
        rows: [
          ['6 cycles (9 h sleep)', t6],
          ['5 cycles (7 h 30 min sleep)', t5],
          ['4 cycles (6 h sleep)', t4]
        ],
        note: 'Each cycle lasts 90 minutes and you need about 15 minutes to fall asleep. Times wrap across midnight automatically.'
      };
    });
  });

  /* ---------- 3. Heart rate zones ---------- */
  registerEngine('heartRateZones', (mount) => {
    calcForm(mount, [
      { id: 'age', label: 'Age (years)', value: 30 },
      { id: 'rest', label: 'Resting heart rate (bpm, optional)', value: '', placeholder: 'e.g. 60' },
      { id: 'method', label: 'Method', type: 'select', options: [['karvonen', 'Karvonen (needs resting HR)'], ['percent', '% of maximum HR']], value: 'karvonen' }
    ], (v) => {
      if (!Number.isFinite(v.age) || v.age < 1 || v.age > 120) return null;
      if (Number.isFinite(v.rest) && (v.rest < 25 || v.rest > 130)) return null;
      const max = 208 - 0.7 * v.age;
      const useKarv = v.method === 'karvonen' && Number.isFinite(v.rest);
      const at = (p) => (useKarv ? v.rest + (max - v.rest) * p : max * p);
      const bands = [[0.5, 0.6], [0.6, 0.7], [0.7, 0.8], [0.8, 0.9], [0.9, 1]];
      const labels = ['Zone 1 (50–60%)', 'Zone 2 (60–70%)', 'Zone 3 (70–80%)', 'Zone 4 (80–90%)', 'Zone 5 (90–100%)'];
      const rows = [['Method', useKarv ? `Karvonen (resting ${Math.round(v.rest)} bpm)` : '% of maximum HR']];
      bands.forEach(([a, b], i) => rows.push([labels[i], `${Math.round(at(a))}–${Math.round(at(b))} bpm`]));
      return {
        main: `${Math.round(max)} bpm`,
        sub: 'Estimated maximum heart rate (Tanaka)',
        rows,
        note: v.method === 'karvonen' && !Number.isFinite(v.rest)
          ? 'Resting heart rate is blank, so zones fall back to the % of maximum HR method.'
          : 'Tanaka formula: 208 − 0.7 × age. Zones use the 50–60–70–80–90–100% bands.'
      };
    });
  });

  /* ---------- 4. Body fat (US Navy) ---------- */
  registerEngine('bodyFat', (mount) => {
    calcForm(mount, [
      { id: 'units', label: 'Units', type: 'select', options: [['metric', 'Metric (cm / kg)'], ['imperial', 'Imperial (in / lb)']], value: 'metric' },
      { id: 'sex', label: 'Sex', type: 'select', options: [['male', 'Male'], ['female', 'Female']], value: 'male' },
      { id: 'height', label: 'Height', value: 175, hint: 'Centimetres in metric mode, inches in imperial mode.' },
      { id: 'weight', label: 'Weight', value: 75, hint: 'Kilograms in metric mode, pounds in imperial mode.' },
      { id: 'neck', label: 'Neck', value: 38 },
      { id: 'waist', label: 'Waist', value: 85 },
      { id: 'hip', label: 'Hip', value: 95, hint: 'Women only — ignored for men.', visible: (v) => v.sex === 'female' }
    ], (v) => {
      const metric = v.units === 'metric';
      if (!Number.isFinite(v.height) || !Number.isFinite(v.weight) || !Number.isFinite(v.neck) || !Number.isFinite(v.waist)) return null;
      if (v.height <= 0 || v.weight <= 0 || v.neck <= 0 || v.waist <= 0) return null;
      const male = v.sex === 'male';
      let bf;
      if (male) {
        const diff = v.waist - v.neck;
        if (diff <= 0) return null;
        bf = metric
          ? 495 / (1.0324 - 0.19077 * Math.log10(diff) + 0.15456 * Math.log10(v.height)) - 450
          : 86.010 * Math.log10(diff) - 70.041 * Math.log10(v.height) + 36.76;
      } else {
        if (!Number.isFinite(v.hip) || v.hip <= 0) return null;
        const sum = v.waist + v.hip - v.neck;
        if (sum <= 0) return null;
        bf = metric
          ? 495 / (1.29579 - 0.35004 * Math.log10(sum) + 0.22100 * Math.log10(v.height)) - 450
          : 163.205 * Math.log10(sum) - 97.684 * Math.log10(v.height) - 78.387;
      }
      if (!Number.isFinite(bf)) return null;
      const category = male
        ? (bf < 6 ? 'Essential fat' : bf < 14 ? 'Athletic' : bf < 18 ? 'Fitness' : bf < 25 ? 'Average' : 'Obese')
        : (bf < 14 ? 'Essential fat' : bf < 21 ? 'Athletic' : bf < 25 ? 'Fitness' : bf < 32 ? 'Average' : 'Obese');
      const unit = metric ? 'kg' : 'lb';
      const fat = v.weight * bf / 100;
      return {
        main: `${bf.toFixed(1)}%`,
        sub: `${category} (ACE)`,
        rows: [
          ['Category', category],
          ['Fat mass', `${fat.toFixed(1)} ${unit}`],
          ['Lean body mass', `${(v.weight - fat).toFixed(1)} ${unit}`],
          ['Equation', metric ? 'US Navy (metric, cm)' : 'US Navy (imperial, inches)']
        ],
        note: 'Estimated from neck, waist' + (male ? '' : ', hip') + ' and height. Measure relaxed at the widest point without pulling the tape tight.'
      };
    });
  });

  /* ---------- 5. Running pace ---------- */
  registerEngine('runPace', (mount) => {
    const PRESETS = { '5k': 5, '10k': 10, half: 21.0975, marathon: 42.195 };
    const clock = (sec) => {
      const s = Math.round(sec);
      const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
      return h ? `${h}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}` : `${m}:${String(r).padStart(2, '0')}`;
    };
    calcForm(mount, [
      { id: 'preset', label: 'Distance', type: 'select', options: [['5k', '5K (5 km)'], ['10k', '10K (10 km)'], ['half', 'Half marathon (21.0975 km)'], ['marathon', 'Marathon (42.195 km)'], ['custom', 'Custom distance']], value: '5k' },
      { id: 'custom', label: 'Custom distance', value: '', placeholder: 'e.g. 10', visible: (v) => v.preset === 'custom' },
      { id: 'unit', label: 'Custom distance unit', type: 'select', options: [['km', 'Kilometers (km)'], ['mi', 'Miles (mi)']], value: 'km' },
      { id: 'hours', label: 'Hours', value: 0 },
      { id: 'minutes', label: 'Minutes', value: 25 },
      { id: 'seconds', label: 'Seconds', value: 0 }
    ], (v) => {
      let distKm;
      if (v.preset === 'custom') {
        if (!Number.isFinite(v.custom) || v.custom <= 0) return null;
        distKm = v.unit === 'mi' ? v.custom * 1.609344 : v.custom;
      } else {
        distKm = PRESETS[v.preset];
      }
      if (!Number.isFinite(distKm) || distKm <= 0) return null;
      if (![v.hours, v.minutes, v.seconds].every(Number.isFinite)) return null;
      if (v.hours < 0 || v.minutes < 0 || v.seconds < 0) return null;
      const total = v.hours * 3600 + v.minutes * 60 + v.seconds;
      if (total <= 0) return null;
      const perKm = total / distKm;
      const perMile = perKm * 1.609344;
      const speed = distKm * 3600 / total;
      return {
        main: `${clock(perKm)} /km`,
        sub: `${clock(perMile)} /mi`,
        rows: [
          ['Pace per km', clock(perKm)],
          ['Pace per mile', clock(perMile)],
          ['Speed', `${speed.toFixed(2)} km/h`],
          ['Total distance', `${distKm.toFixed(2)} km`]
        ],
        note: 'Pace is rounded to the nearest second. One mile equals 1.609344 km.'
      };
    });
  });

  /* ---------- 6. Ideal weight ---------- */
  registerEngine('idealWeight', (mount) => {
    calcForm(mount, [
      { id: 'unit', label: 'Height unit', type: 'select', options: [['cm', 'Centimeters (cm)'], ['ftin', 'Feet and inches (ft/in)']], value: 'cm' },
      { id: 'height', label: 'Height (cm)', value: 175, placeholder: 'e.g. 175', visible: (v) => v.unit === 'cm' },
      { id: 'feet', label: 'Height (ft)', value: 5, visible: (v) => v.unit === 'ftin' },
      { id: 'inches', label: 'Height (in)', value: 9, visible: (v) => v.unit === 'ftin' },
      { id: 'sex', label: 'Sex', type: 'select', options: [['male', 'Male'], ['female', 'Female']], value: 'male' }
    ], (v) => {
      const imperial = v.unit === 'ftin';
      let cm;
      if (imperial) {
        if (!Number.isFinite(v.feet) || !Number.isFinite(v.inches) || v.feet < 0 || v.inches < 0) return null;
        cm = (v.feet * 12 + v.inches) * 2.54;
      } else {
        if (!Number.isFinite(v.height)) return null;
        cm = v.height;
      }
      if (cm <= 0) return null;
      const inches = cm / 2.54;
      const over = inches - 60;
      const male = v.sex === 'male';
      const rob = (male ? 52 : 49) + (male ? 1.9 : 1.7) * over;
      const mil = (male ? 56.2 : 53.1) + (male ? 1.41 : 1.36) * over;
      const dev = (male ? 50 : 45.5) + 2.3 * over;
      const ham = (male ? 48 : 45.5) + (male ? 2.7 : 2.2) * over;
      const m = cm / 100;
      const lo = 18.5 * m * m, hi = 24.9 * m * m;
      const u = imperial ? 'lb' : 'kg';
      const fmt = (kg) => (imperial ? kg * 2.2046226218 : kg).toFixed(1);
      return {
        main: `${fmt(lo)}–${fmt(hi)} ${u}`,
        sub: 'Healthy BMI weight range (18.5–24.9)',
        rows: [
          ['Robinson formula', `${fmt(rob)} ${u}`],
          ['Miller formula', `${fmt(mil)} ${u}`],
          ['Devine formula', `${fmt(dev)} ${u}`],
          ['Hamwi formula', `${fmt(ham)} ${u}`],
          ['Healthy BMI range', `${fmt(lo)}–${fmt(hi)} ${u}`]
        ],
        note: 'The four ideal-weight equations add a fixed number of kilograms per inch above or below 5 ft (152.4 cm). The healthy range is BMI 18.5–24.9 × height in metres squared.'
      };
    });
  });

  /* ---------- 7. One rep max ---------- */
  registerEngine('oneRepMax', (mount) => {
    calcForm(mount, [
      { id: 'weight', label: 'Weight lifted', value: 80 },
      { id: 'reps', label: 'Reps', value: 5 },
      { id: 'unit', label: 'Unit', type: 'select', options: [['kg', 'Kilograms (kg)'], ['lb', 'Pounds (lb)']], value: 'kg' }
    ], (v) => {
      if (!Number.isFinite(v.weight) || !Number.isFinite(v.reps) || v.weight <= 0) return null;
      if (v.reps < 1 || v.reps > 20) {
        return {
          main: '—',
          sub: 'Reps must be between 1 and 20',
          note: 'The Epley and Brzycki equations are only validated for 1 to 20 repetitions. Enter a rep count in that range.'
        };
      }
      const epley = v.weight * (1 + v.reps / 30);
      const brzycki = v.weight * 36 / (37 - v.reps);
      const u = v.unit;
      const rows = [['Brzycki 1RM', `${brzycki.toFixed(1)} ${u}`]];
      for (const p of [95, 90, 85, 80, 75, 70]) {
        const load = epley * p / 100;
        const reps = Math.round(30 * (1 / (p / 100) - 1));
        rows.push([`${p}% of 1RM`, `${load.toFixed(1)} ${u} (~${reps} reps)`]);
      }
      return {
        main: `${epley.toFixed(1)} ${u}`,
        sub: 'Estimated one-rep max (Epley)',
        rows,
        note: 'Epley: weight × (1 + reps ÷ 30). Brzycki: weight × 36 ÷ (37 − reps). The percentage table uses the Epley 1RM.'
      };
    });
  });
})();
