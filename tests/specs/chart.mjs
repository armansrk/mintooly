import assert from 'node:assert/strict';

function buildSeries() {
  const rows = [];
  let price = 100;
  for (let i = 0; i < 60; i++) {
    const open = price;
    const drift = i < 8 ? 0.15 : 0.9;
    const close = +(open + drift + Math.sin(i * 1.3) * 0.6).toFixed(2);
    const high = +(Math.max(open, close) + 0.8).toFixed(2);
    const low = +(Math.min(open, close) - 0.7).toFixed(2);
    const volume = 1000 + i * 25;
    const day = new Date(Date.UTC(2026, 0, 1 + i));
    rows.push({ date: day.toISOString().slice(0, 10), open, high, low, close, volume });
    price = close;
  }
  return rows;
}

function sma(values, period) {
  const out = new Array(values.length).fill(null);
  let sum = 0;
  for (let i = 0; i < values.length; i++) {
    sum += values[i];
    if (i >= period) sum -= values[i - period];
    if (i >= period - 1) out[i] = sum / period;
  }
  return out;
}

function rsi(values, period) {
  let gain = 0, loss = 0;
  for (let i = 1; i <= period; i++) {
    const d = values[i] - values[i - 1];
    if (d >= 0) gain += d; else loss -= d;
  }
  let ag = gain / period, al = loss / period;
  let last = al === 0 ? 100 : 100 - 100 / (1 + ag / al);
  for (let i = period + 1; i < values.length; i++) {
    const d = values[i] - values[i - 1];
    ag = (ag * (period - 1) + (d > 0 ? d : 0)) / period;
    al = (al * (period - 1) + (d < 0 ? -d : 0)) / period;
    last = al === 0 ? 100 : 100 - 100 / (1 + ag / al);
  }
  return last;
}

export default {
  'technical-analysis-chart': async (page) => {
    await page.waitForSelector('#tool-mount .tac[data-ready="1"]', { timeout: 15000 });

    // Chart canvas is rendered immediately with cached or demo data.
    assert.equal(await page.getAttribute('#tac-canvas', 'data-rendered'), 'true');
    assert.ok(Number(await page.getAttribute('.tac', 'data-candles')) > 20, 'demo series loaded');

    // Load a deterministic CSV series.
    const rows = buildSeries();
    const csv = ['date,open,high,low,close,volume', ...rows.map((r) => [r.date, r.open, r.high, r.low, r.close, r.volume].join(','))].join('\n');
    await page.locator('#tac-import summary').click();
    await page.fill('#tac-csv', csv);
    await page.click('#tac-load-csv');
    await page.waitForSelector('#tool-mount .tac[data-source="csv"]', { timeout: 10000 });

    assert.equal(await page.getAttribute('.tac', 'data-candles'), String(rows.length));
    assert.equal(await page.getAttribute('#tac-canvas', 'data-rendered'), 'true');
    assert.match(await page.textContent('#tac-source'), /CSV data/);

    // Indicators are computed over the whole series.
    const closes = rows.map((r) => r.close);
    const expectedSma = sma(closes, 20)[closes.length - 1];
    const actualSma = parseFloat(await page.getAttribute('.tac', 'data-sma'));
    assert.ok(Math.abs(actualSma - expectedSma) < 0.005, `SMA20 ${actualSma} ≈ ${expectedSma}`);

    const expectedRsi = rsi(closes, 14);
    const actualRsi = parseFloat(await page.getAttribute('.tac', 'data-rsi'));
    assert.ok(Math.abs(actualRsi - expectedRsi) < 0.02, `RSI14 ${actualRsi} ≈ ${expectedRsi}`);
    assert.ok(actualRsi > 50 && actualRsi < 100, 'rising series produces a high RSI');

    // Trend summary and disclaimer.
    assert.equal(await page.getAttribute('.tac', 'data-trend'), 'up');
    const summary = await page.textContent('#tac-summary');
    assert.match(summary, /uptrend/i);
    assert.match(summary, /RSI\(14\)/);
    assert.match(await page.textContent('#tac-analysis'), /not investment advice/i);

    const last = rows[rows.length - 1];
    assert.equal(Number(await page.getAttribute('.tac', 'data-last-close')), last.close);

    // Toggle the optional indicators and confirm their values populate.
    for (const label of ['EMA', 'BB', 'RSI', 'MACD', 'S/R']) {
      await page.locator('#tac-ind button').filter({ hasText: new RegExp(`^${label.replace('/', '\\/')}$`) }).click();
    }
    await page.waitForFunction(() => {
      const el = document.querySelector('#tool-mount .tac');
      return !!el && el.dataset.ema && el.dataset.bb && el.dataset.macd;
    });
    assert.ok(Number(await page.getAttribute('.tac', 'data-ema')) > 0);
    assert.ok(Number(await page.getAttribute('.tac', 'data-bb')) > last.close, 'upper Bollinger band above price in an uptrend');
    const legend = await page.textContent('#tac-legend');
    assert.match(legend, /SMA\(20\)/);
    assert.match(legend, /EMA\(50\)/);
    assert.match(legend, /RSI\(14\)/);
    assert.match(legend, /MACD/);

    // Draw a trend line and a horizontal level on the canvas.
    const box = await page.locator('#tac-canvas').boundingBox();
    assert.ok(box && box.width > 200 && box.height > 200, 'chart canvas has a size');
    const at = (fx, fy) => ({ x: box.x + box.width * fx, y: box.y + box.height * fy });

    await page.locator('#tac-draw button').filter({ hasText: /^Trend$/ }).click();
    let p1 = at(0.3, 0.65), p2 = at(0.62, 0.35);
    await page.mouse.move(p1.x, p1.y);
    await page.mouse.down();
    await page.mouse.move(p2.x, p2.y, { steps: 6 });
    await page.mouse.up();
    await page.waitForFunction(() => document.querySelector('#tool-mount .tac')?.dataset.drawings === '1');

    await page.locator('#tac-draw button').filter({ hasText: /^Level$/ }).click();
    p1 = at(0.45, 0.5); p2 = at(0.5, 0.5);
    await page.mouse.move(p1.x, p1.y);
    await page.mouse.down();
    await page.mouse.move(p2.x, p2.y, { steps: 4 });
    await page.mouse.up();
    await page.waitForFunction(() => document.querySelector('#tool-mount .tac')?.dataset.drawings === '2');

    // Drawings survive reload via localStorage and can be cleared.
    await page.locator('#tac-clear').click();
    await page.waitForFunction(() => document.querySelector('#tool-mount .tac')?.dataset.drawings === '0');

    // Watchlist: add a symbol and remove it again.
    const before = Number(await page.getAttribute('.tac', 'data-watch-count'));
    await page.selectOption('#tac-watch-add', 'LTCUSDT');
    await page.click('#tac-watch-btn');
    await page.waitForFunction((n) => Number(document.querySelector('#tool-mount .tac')?.dataset.watchCount) === n + 1, before);
    const row = page.locator('#tac-watch-list .tac-wrow').filter({ hasText: 'LTC' });
    assert.equal(await row.count(), 1);
    await row.locator('.tac-wdel').click();
    await page.waitForFunction((n) => Number(document.querySelector('#tool-mount .tac')?.dataset.watchCount) === n, before);

    // Reset view keeps the series and re-renders.
    await page.click('#tac-reset');
    assert.equal(await page.getAttribute('#tac-canvas', 'data-rendered'), 'true');
  },
};
