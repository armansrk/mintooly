/* Finance & crypto calculators */
(function () {
  const { h, ui, registerEngine } = Nivra;

  const money = (n) => (Number.isFinite(n) ? n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—');
  const num = (n, digits = 2) => (Number.isFinite(n) ? n.toLocaleString('en-US', { maximumFractionDigits: digits }) : '—');
  const pct = (n, digits = 2) => (Number.isFinite(n) ? `${n.toFixed(digits)}%` : '—');
  const signed = (n, digits = 2) => (Number.isFinite(n) ? `${n >= 0 ? '+' : ''}${n.toFixed(digits)}%` : '—');
  const valid = (...nums) => nums.every((n) => Number.isFinite(n));

  function tableFor(rows) {
    const table = h('table', { class: 'tn-table' });
    const body = h('tbody');
    for (const [label, val] of rows) body.append(h('tr', null, h('th', { text: label }), h('td', { text: val })));
    table.append(body);
    return table;
  }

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
      row.append(ui.field(f.label, el, f.hint));
    }
    const out = h('div', { class: 'tn-result-box' });
    const run = () => {
      const values = {};
      for (const f of fields) {
        const el = inputs[f.id];
        values[f.id] = f.type === 'select' ? el.value : (el.value === '' ? NaN : parseFloat(el.value));
      }
      let res;
      try { res = compute(values); } catch (err) { res = null; }
      out.innerHTML = '';
      if (!res) { out.append(h('p', { class: 'tn-empty', text: 'Fill in the fields to see the result.' })); return; }
      out.append(h('strong', { class: 'tn-result-main', text: res.main }));
      if (res.sub) out.append(h('span', { class: 'tn-result-sub', text: res.sub }));
      if (res.rows) out.append(tableFor(res.rows));
      if (res.note) out.append(h('p', { class: 'tn-result-note', text: res.note }));
    };
    Object.values(inputs).forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
    mount.append(row, out);
    run();
  }

  const parsePrices = (text) => String(text).split(/[\s,;]+/).map((t) => parseFloat(t)).filter((n) => Number.isFinite(n) && n > 0);

  const wilderRsi = (prices, period) => {
    const changes = [];
    for (let i = 1; i < prices.length; i++) changes.push(prices[i] - prices[i - 1]);
    let gains = 0, losses = 0;
    for (let i = 0; i < period; i++) { const c = changes[i]; if (c > 0) gains += c; else losses -= c; }
    let avgGain = gains / period, avgLoss = losses / period;
    for (let i = period; i < changes.length; i++) {
      const c = changes[i];
      avgGain = (avgGain * (period - 1) + (c > 0 ? c : 0)) / period;
      avgLoss = (avgLoss * (period - 1) + (c < 0 ? -c : 0)) / period;
    }
    if (avgLoss === 0) return avgGain === 0 ? 50 : 100;
    return 100 - 100 / (1 + avgGain / avgLoss);
  };

  const movingAverageSeries = (prices, period, type) => {
    const series = [];
    if (type === 'ema') {
      let seed = 0;
      for (let i = 0; i < period; i++) seed += prices[i];
      let prev = seed / period;
      const k = 2 / (period + 1);
      series.push({ index: period - 1, value: prev });
      for (let i = period; i < prices.length; i++) {
        prev = prev + k * (prices[i] - prev);
        series.push({ index: i, value: prev });
      }
      return series;
    }
    let sum = 0;
    for (let i = 0; i < prices.length; i++) {
      sum += prices[i];
      if (i >= period) sum -= prices[i - period];
      if (i >= period - 1) series.push({ index: i, value: sum / period });
    }
    return series;
  };

  registerEngine('inflationCalculator', (mount) => {
    calcForm(mount, [
      { id: 'amount', label: 'Amount', value: 1000 },
      { id: 'rate', label: 'Annual inflation rate (%)', value: 3 },
      { id: 'years', label: 'Years', value: 10 }
    ], (v) => {
      if (!valid(v.amount, v.rate, v.years) || v.rate <= -100) return null;
      const factor = Math.pow(1 + v.rate / 100, v.years);
      return {
        main: money(v.amount * factor),
        sub: v.years >= 0
          ? `Equivalent value in ${num(v.years, 2)} years at ${num(v.rate, 2)}% inflation`
          : `Equivalent value ${num(-v.years, 2)} years ago at ${num(v.rate, 2)}% inflation`,
        rows: [
          ['Total change', pct((factor - 1) * 100)],
          ['Purchasing-power loss', pct((1 - 1 / factor) * 100)],
          ['Amount today', money(v.amount)]
        ],
        note: 'Value = amount × (1 + inflation rate)^years. A negative purchasing-power loss means the past amount had more buying power than the same figure today.'
      };
    });
  });

  registerEngine('cryptoProfit', (mount) => {
    calcForm(mount, [
      { id: 'qty', label: 'Quantity (coins)', value: 0.5 },
      { id: 'buy', label: 'Buy price', value: 30000 },
      { id: 'sell', label: 'Sell price', value: 42000 },
      { id: 'buyFee', label: 'Buy fee (%)', value: 0.1 },
      { id: 'sellFee', label: 'Sell fee (%)', value: 0.1 }
    ], (v) => {
      if (!valid(v.qty, v.buy, v.sell, v.buyFee, v.sellFee)) return null;
      if (v.qty <= 0 || v.buy <= 0 || v.sell <= 0 || v.buyFee < 0 || v.sellFee < 0 || v.sellFee >= 100) return null;
      const cost = v.qty * v.buy;
      const buyFee = cost * v.buyFee / 100;
      const proceeds = v.qty * v.sell;
      const sellFee = proceeds * v.sellFee / 100;
      const net = proceeds - sellFee - cost - buyFee;
      const invested = cost + buyFee;
      return {
        main: money(net),
        sub: 'Net profit after buy and sell fees',
        rows: [
          ['Cost incl. buy fee', money(invested)],
          ['Proceeds after sell fee', money(proceeds - sellFee)],
          ['Total fees', money(buyFee + sellFee)],
          ['ROI', pct(net / invested * 100)],
          ['Break-even sell price', money(v.buy * (1 + v.buyFee / 100) / (1 - v.sellFee / 100))]
        ],
        note: 'Net profit = sell proceeds − sell fee − purchase cost − buy fee. The break-even sell price is the price at which that profit is zero.'
      };
    });
  });

  registerEngine('positionSize', (mount) => {
    calcForm(mount, [
      { id: 'balance', label: 'Account balance', value: 10000 },
      { id: 'risk', label: 'Risk per trade (%)', value: 1 },
      { id: 'entry', label: 'Entry price', value: 100 },
      { id: 'stop', label: 'Stop-loss price', value: 95 },
      { id: 'leverage', label: 'Leverage (optional)', value: 1 }
    ], (v) => {
      const lev = Number.isNaN(v.leverage) ? 1 : v.leverage;
      if (!valid(v.balance, v.risk, v.entry, v.stop, lev)) return null;
      if (v.balance <= 0 || v.risk <= 0 || v.risk > 100 || v.entry <= 0 || v.stop <= 0 || v.stop === v.entry || lev < 1) return null;
      const riskAmount = v.balance * v.risk / 100;
      const perUnit = Math.abs(v.entry - v.stop);
      const units = riskAmount / perUnit;
      const value = units * v.entry;
      return {
        main: `${num(units, 4)} units`,
        sub: `${v.stop < v.entry ? 'Long' : 'Short'} position at ${money(v.entry)} entry`,
        rows: [
          ['Risk amount', money(riskAmount)],
          ['Position value', money(value)],
          ['Margin required', money(value / lev)],
          ['Distance to stop', pct(perUnit / v.entry * 100)],
          ['Risk per unit', num(perUnit, 4)]
        ],
        note: 'Units = risk amount ÷ |entry − stop|. Margin required = position value ÷ leverage.'
      };
    });
  });

  registerEngine('rsiCalc', (mount) => {
    const pricesEl = ui.textarea({ rows: 5, value: '42.10, 43.55, 44.20, 43.80, 45.10, 46.35, 45.90, 47.25, 48.40, 47.95, 49.10, 50.35, 51.20, 50.80, 52.10, 51.75' });
    const periodEl = ui.input({ type: 'number', step: '1', value: 14 });
    const out = h('div', { class: 'tn-result-box' });
    const empty = (msg) => { out.innerHTML = ''; out.append(h('p', { class: 'tn-empty', text: msg })); };
    const run = () => {
      const prices = parsePrices(pricesEl.value);
      const period = parseInt(periodEl.value, 10);
      if (!Number.isInteger(period) || period < 1) { empty('Fill in the fields to see the result.'); return; }
      if (prices.length < period + 1) { empty(`Enter at least ${period + 1} prices (period + 1) to calculate RSI.`); return; }
      const rsi = wilderRsi(prices, period);
      const zone = rsi > 70 ? 'Overbought' : rsi < 30 ? 'Oversold' : 'Neutral';
      out.innerHTML = '';
      out.append(
        h('strong', { class: 'tn-result-main', text: rsi.toFixed(2) }),
        h('span', { class: 'tn-result-sub', text: zone }),
        tableFor([['Signal zone', zone], ['Prices used', String(prices.length)], ['Period', String(period)]]),
        h('p', { class: 'tn-result-note', text: `Wilder smoothing over ${period} periods: RSI = 100 − 100 ÷ (1 + average gain ÷ average loss). Above 70 is overbought, below 30 is oversold.` })
      );
    };
    pricesEl.addEventListener('input', run);
    periodEl.addEventListener('input', run);
    mount.append(
      ui.field('Prices', pricesEl, 'Closing prices separated by commas, spaces or new lines'),
      ui.row(ui.field('Period', periodEl)),
      out
    );
    run();
  });

  registerEngine('movingAverage', (mount) => {
    const pricesEl = ui.textarea({ rows: 5, value: '10, 12, 11, 13, 15, 14, 16, 18, 17, 19, 21, 20' });
    const periodEl = ui.input({ type: 'number', step: '1', value: 5 });
    const typeEl = ui.select([['sma', 'SMA (Simple)'], ['ema', 'EMA (Exponential)']]);
    const out = h('div', { class: 'tn-result-box' });
    const empty = (msg) => { out.innerHTML = ''; out.append(h('p', { class: 'tn-empty', text: msg })); };
    const run = () => {
      const prices = parsePrices(pricesEl.value);
      const period = parseInt(periodEl.value, 10);
      const type = typeEl.value;
      const label = type === 'ema' ? 'EMA' : 'SMA';
      if (!Number.isInteger(period) || period < 1) { empty('Fill in the fields to see the result.'); return; }
      if (prices.length < period) { empty(`Enter at least ${period} prices for a ${period}-period ${label}.`); return; }
      const series = movingAverageSeries(prices, period, type);
      const latest = series[series.length - 1].value;
      const last = prices[prices.length - 1];
      const change = (last - latest) / latest * 100;
      const rows = [
        ['Latest price', num(last, 4)],
        ['Latest value', num(latest, 4)],
        ['Change vs MA', signed(change)]
      ];
      for (const pt of series.slice(-10)) rows.push([`#${pt.index + 1}`, num(pt.value, 4)]);
      out.innerHTML = '';
      out.append(
        h('strong', { class: 'tn-result-main', text: num(latest, 4) }),
        h('span', { class: 'tn-result-sub', text: `Latest price is ${pct(Math.abs(change))} ${change >= 0 ? 'above' : 'below'} the ${period}-period ${label}` }),
        tableFor(rows),
        h('p', { class: 'tn-result-note', text: type === 'ema' ? `The EMA is seeded with the first ${period}-period SMA and smoothed with 2 ÷ (period + 1).` : 'The SMA is the arithmetic mean of the last N prices.' })
      );
    };
    pricesEl.addEventListener('input', run);
    periodEl.addEventListener('input', run);
    typeEl.addEventListener('change', run);
    mount.append(
      ui.field('Prices', pricesEl, 'Closing prices separated by commas, spaces or new lines'),
      ui.row(ui.field('Period', periodEl), ui.field('Type', typeEl)),
      out
    );
    run();
  });

  registerEngine('liquidationPrice', (mount) => {
    calcForm(mount, [
      { id: 'side', label: 'Side', type: 'select', options: [['long', 'Long'], ['short', 'Short']], value: 'long' },
      { id: 'entry', label: 'Entry price', value: 50000 },
      { id: 'leverage', label: 'Leverage', value: 10 },
      { id: 'mm', label: 'Maintenance margin (%)', value: 0.5 }
    ], (v) => {
      if (!valid(v.entry, v.leverage, v.mm)) return null;
      if (v.entry <= 0 || v.leverage < 1 || v.mm < 0 || v.mm >= 100) return null;
      const mm = v.mm / 100;
      const long = v.side === 'long';
      const liq = long ? v.entry * (1 - 1 / v.leverage + mm) : v.entry * (1 + 1 / v.leverage - mm);
      if (!(liq > 0)) return null;
      return {
        main: money(liq),
        sub: `${long ? 'Long' : 'Short'} liquidation price at ${num(v.leverage, 2)}× leverage`,
        rows: [
          ['Distance to liquidation', pct(Math.abs(v.entry - liq) / v.entry * 100)],
          ['Initial margin per unit', money(v.entry / v.leverage)],
          ['Position value per unit', money(v.entry)],
          ['Maintenance margin', `${num(v.mm, 2)}%`]
        ],
        note: 'Isolated-margin formula — long: entry × (1 − 1/leverage + maintenance margin); short: entry × (1 + 1/leverage − maintenance margin). Fees and funding are ignored.'
      };
    });
  });

  registerEngine('dividendYield', (mount) => {
    calcForm(mount, [
      { id: 'price', label: 'Share price', value: 100 },
      { id: 'dividend', label: 'Annual dividend per share', value: 4 },
      { id: 'shares', label: 'Number of shares', value: 50 },
      { id: 'cost', label: 'Purchase price (optional)', value: 80 }
    ], (v) => {
      if (!valid(v.price, v.dividend, v.shares)) return null;
      if (v.price <= 0 || v.dividend < 0 || v.shares <= 0) return null;
      const hasCost = Number.isFinite(v.cost);
      if (hasCost && v.cost <= 0) return null;
      const annual = v.dividend * v.shares;
      const rows = [
        ['Annual income', money(annual)],
        ['Quarterly income', money(annual / 4)],
        ['Monthly income', money(annual / 12)]
      ];
      if (hasCost) {
        rows.push(['Cost basis', money(v.cost * v.shares)]);
        rows.push(['Yield on cost', pct(v.dividend / v.cost * 100)]);
      }
      return {
        main: pct(v.dividend / v.price * 100),
        sub: 'Dividend yield at the current share price',
        rows,
        note: hasCost
          ? 'Dividend yield = annual dividend per share ÷ share price. Yield on cost uses the price you paid instead of today’s price.'
          : 'Dividend yield = annual dividend per share ÷ share price. Add a purchase price to see your yield on cost.'
      };
    });
  });
})();
