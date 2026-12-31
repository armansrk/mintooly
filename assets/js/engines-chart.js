/* Technical Analysis Chart engine — custom canvas renderer with live crypto data,
   multi-source fallback, CSV/JSON import and an offline demo series. No third-party widgets. */
(function () {
  'use strict';
  const N = window.Nivra;
  if (!N) return;
  const { h, registerEngine } = N;

  const SYMBOLS = [
    { sym: 'BTCUSDT', base: 'BTC', name: 'Bitcoin', cg: 'bitcoin', demo: 92000, demoVol: 900 },
    { sym: 'ETHUSDT', base: 'ETH', name: 'Ethereum', cg: 'ethereum', demo: 3200, demoVol: 5200 },
    { sym: 'BNBUSDT', base: 'BNB', name: 'BNB', cg: 'binancecoin', demo: 650, demoVol: 18000 },
    { sym: 'SOLUSDT', base: 'SOL', name: 'Solana', cg: 'solana', demo: 160, demoVol: 40000 },
    { sym: 'XRPUSDT', base: 'XRP', name: 'XRP', cg: 'ripple', demo: 2.2, demoVol: 5000000 },
    { sym: 'ADAUSDT', base: 'ADA', name: 'Cardano', cg: 'cardano', demo: 0.85, demoVol: 8000000 },
    { sym: 'DOGEUSDT', base: 'DOGE', name: 'Dogecoin', cg: 'dogecoin', demo: 0.32, demoVol: 40000000 },
    { sym: 'LINKUSDT', base: 'LINK', name: 'Chainlink', cg: 'chainlink', demo: 21, demoVol: 800000 },
    { sym: 'AVAXUSDT', base: 'AVAX', name: 'Avalanche', cg: 'avalanche-2', demo: 35, demoVol: 600000 },
    { sym: 'DOTUSDT', base: 'DOT', name: 'Polkadot', cg: 'polkadot', demo: 6.4, demoVol: 3000000 },
    { sym: 'LTCUSDT', base: 'LTC', name: 'Litecoin', cg: 'litecoin', demo: 95, demoVol: 90000 },
    { sym: 'TONUSDT', base: 'TON', name: 'Toncoin', cg: 'the-open-network', demo: 5.2, demoVol: 1200000 }
  ];

  const TFS = [
    { id: '1m', label: '1m', binance: '1m', kucoin: '1min', ms: 60000, cgDays: 1, vol: 0.0014 },
    { id: '5m', label: '5m', binance: '5m', kucoin: '5min', ms: 300000, cgDays: 1, vol: 0.0028 },
    { id: '15m', label: '15m', binance: '15m', kucoin: '15min', ms: 900000, cgDays: 1, vol: 0.0046 },
    { id: '1h', label: '1H', binance: '1h', kucoin: '1hour', ms: 3600000, cgDays: 7, vol: 0.0085 },
    { id: '4h', label: '4H', binance: '4h', kucoin: '4hour', ms: 14400000, cgDays: 30, vol: 0.016 },
    { id: '1d', label: '1D', binance: '1d', kucoin: '1day', ms: 86400000, cgDays: 365, vol: 0.028 }
  ];

  const STORE = {
    watch: 'ts-tac-watchlist-v1',
    drawings: 'ts-tac-drawings-v1',
    cache: 'ts-tac-cache-v1'
  };

  const DEFAULT_WATCH = ['BTCUSDT', 'ETHUSDT', 'SOLUSDT', 'BNBUSDT', 'XRPUSDT'];
  const MAX_CANDLES = 500;

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const pad2 = (n) => String(n).padStart(2, '0');
  const symMeta = (sym) => SYMBOLS.find((s) => s.sym === sym);
  const tfMeta = (id) => TFS.find((t) => t.id === id) || TFS[3];

  function decimalsFor(v) {
    const a = Math.abs(v);
    if (a >= 1000) return 2;
    if (a >= 1) return 3;
    if (a >= 0.01) return 5;
    return 8;
  }
  function fmtPrice(v) {
    if (!Number.isFinite(v)) return '—';
    const d = decimalsFor(v);
    return v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  }
  function fmtCompact(v) {
    if (!Number.isFinite(v)) return '—';
    const a = Math.abs(v);
    if (a >= 1e9) return (v / 1e9).toFixed(2) + 'B';
    if (a >= 1e6) return (v / 1e6).toFixed(2) + 'M';
    if (a >= 1e3) return (v / 1e3).toFixed(2) + 'K';
    return String(+v.toFixed(4));
  }
  function fmtVolume(v) {
    if (!Number.isFinite(v) || v <= 0) return '—';
    return fmtCompact(v);
  }
  function fmtFullTime(ts) {
    const d = new Date(ts);
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  }
  function fmtAxisTime(ts, tfId) {
    const d = new Date(ts);
    if (tfId === '1d') return `${d.toLocaleString('en-US', { month: 'short' })} ${d.getDate()}`;
    if (tfId === '4h' || tfId === '1h') return `${d.toLocaleString('en-US', { month: 'short' })} ${d.getDate()} ${pad2(d.getHours())}:00`;
    return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  }
  function fmtPct(v) {
    if (!Number.isFinite(v)) return '—';
    return (v >= 0 ? '+' : '') + v.toFixed(2) + '%';
  }

  /* ============================ Indicators ============================ */
  function sma(vals, period) {
    const out = new Array(vals.length).fill(null);
    let sum = 0;
    for (let i = 0; i < vals.length; i++) {
      sum += vals[i];
      if (i >= period) sum -= vals[i - period];
      if (i >= period - 1) out[i] = sum / period;
    }
    return out;
  }
  function ema(vals, period) {
    const out = new Array(vals.length).fill(null);
    if (vals.length < period) return out;
    const k = 2 / (period + 1);
    let seed = 0;
    for (let i = 0; i < period; i++) seed += vals[i];
    let e = seed / period;
    out[period - 1] = e;
    for (let i = period; i < vals.length; i++) {
      e = vals[i] * k + e * (1 - k);
      out[i] = e;
    }
    return out;
  }
  function rsi(vals, period) {
    const out = new Array(vals.length).fill(null);
    if (vals.length <= period) return out;
    let gain = 0, loss = 0;
    for (let i = 1; i <= period; i++) {
      const d = vals[i] - vals[i - 1];
      if (d >= 0) gain += d; else loss -= d;
    }
    let ag = gain / period, al = loss / period;
    out[period] = al === 0 ? 100 : 100 - 100 / (1 + ag / al);
    for (let i = period + 1; i < vals.length; i++) {
      const d = vals[i] - vals[i - 1];
      const g = d > 0 ? d : 0, l = d < 0 ? -d : 0;
      ag = (ag * (period - 1) + g) / period;
      al = (al * (period - 1) + l) / period;
      out[i] = al === 0 ? 100 : 100 - 100 / (1 + ag / al);
    }
    return out;
  }
  function macdCalc(vals, fast, slow, sig) {
    const f = ema(vals, fast), s = ema(vals, slow);
    const macd = vals.map((_, i) => (f[i] != null && s[i] != null ? f[i] - s[i] : null));
    const first = macd.findIndex((v) => v != null);
    const signal = new Array(vals.length).fill(null);
    if (first >= 0) {
      const sub = macd.slice(first);
      const k = 2 / (sig + 1);
      let e = null;
      for (let j = 0; j < sub.length; j++) {
        if (j < sig - 1) continue;
        if (e === null) {
          let sm = 0;
          for (let q = j - sig + 1; q <= j; q++) sm += sub[q];
          e = sm / sig;
        } else {
          e = sub[j] * k + e * (1 - k);
        }
        signal[first + j] = e;
      }
    }
    const hist = macd.map((v, i) => (v != null && signal[i] != null ? v - signal[i] : null));
    return { macd, signal, hist };
  }
  function bollinger(vals, period, mult) {
    const mid = sma(vals, period);
    const upper = new Array(vals.length).fill(null);
    const lower = new Array(vals.length).fill(null);
    for (let i = period - 1; i < vals.length; i++) {
      let sum = 0;
      for (let j = i - period + 1; j <= i; j++) sum += vals[j];
      const mean = sum / period;
      let variance = 0;
      for (let j = i - period + 1; j <= i; j++) variance += (vals[j] - mean) * (vals[j] - mean);
      const sd = Math.sqrt(variance / period);
      upper[i] = mean + mult * sd;
      lower[i] = mean - mult * sd;
    }
    return { mid, upper, lower };
  }

  function pivotLevels(candles, price) {
    const n = candles.length;
    const from = Math.max(2, n - 140);
    const highs = [], lows = [];
    for (let i = from; i < n - 2; i++) {
      const c = candles[i];
      if (c.h > candles[i - 1].h && c.h >= candles[i - 2].h && c.h >= candles[i + 1].h && c.h >= candles[i + 2].h) highs.push(c.h);
      if (c.l < candles[i - 1].l && c.l <= candles[i - 2].l && c.l <= candles[i + 1].l && c.l <= candles[i + 2].l) lows.push(c.l);
    }
    const recent = candles.slice(Math.max(0, n - 140));
    const recentHigh = Math.max(...recent.map((c) => c.h));
    const recentLow = Math.min(...recent.map((c) => c.l));
    const above = highs.filter((v) => v > price * 1.0005).sort((a, b) => a - b);
    const below = lows.filter((v) => v < price * 0.9995).sort((a, b) => b - a);
    let resistance = above[0];
    if (resistance == null) resistance = recentHigh > price * 1.0005 ? recentHigh : price * 1.02;
    let support = below[0];
    if (support == null) support = recentLow < price * 0.9995 ? recentLow : price * 0.98;
    return { support, resistance };
  }

  function computeCalcs(candles) {
    const closes = candles.map((c) => c.c);
    const last = candles[candles.length - 1];
    const levels = pivotLevels(candles, last.c);
    return {
      closes,
      sma20: sma(closes, 20),
      ema50: ema(closes, 50),
      rsi14: rsi(closes, 14),
      macd: macdCalc(closes, 12, 26, 9),
      bb: bollinger(closes, 20, 2),
      levels
    };
  }

  function buildAnalysis(candles, calcs) {
    const n = candles.length;
    const last = candles[n - 1];
    const price = last.c;
    const sma20 = calcs.sma20;
    const ema50 = calcs.ema50;
    const rsiArr = calcs.rsi14;
    const mac = calcs.macd;
    const smaNow = sma20[n - 1];
    const smaPrev = n > 6 ? sma20[n - 6] : null;
    const emaNow = ema50[n - 1];
    const emaPrev = n > 6 ? ema50[n - 6] : null;
    const rsiNow = rsiArr[n - 1];
    const histNow = mac.hist[n - 1];
    const histPrev = n > 2 ? mac.hist[n - 2] : null;

    let trend = 'sideways';
    let trendScore = 0;
    if (smaNow != null) trendScore += price > smaNow ? 1 : -1;
    if (smaNow != null && smaPrev != null) trendScore += smaNow > smaPrev ? 1 : -1;
    if (emaNow != null) trendScore += price > emaNow ? 1 : -1;
    if (emaNow != null && emaPrev != null) trendScore += emaNow > emaPrev ? 1 : -1;
    if (trendScore >= 2) trend = 'up';
    else if (trendScore <= -2) trend = 'down';

    const lookback = Math.min(n - 1, 10);
    const change10 = lookback > 0 ? ((price - candles[n - 1 - lookback].c) / candles[n - 1 - lookback].c) * 100 : 0;

    const rsiText = rsiNow == null ? 'not enough data yet' : `${rsiNow.toFixed(1)} (${rsiNow >= 70 ? 'overbought' : rsiNow <= 30 ? 'oversold' : 'neutral'})`;
    const smaText = smaNow == null ? 'n/a' : `${fmtPrice(smaNow)} (price ${price >= smaNow ? 'above' : 'below'})`;
    const macdState = histNow == null ? 'n/a' : histNow >= 0 ? (histPrev != null && histNow < histPrev ? 'positive but fading' : 'positive (bullish momentum)') : (histPrev != null && histNow > histPrev ? 'negative but improving' : 'negative (bearish momentum)');
    const resistPct = ((calcs.levels.resistance - price) / price) * 100;
    const supportPct = ((price - calcs.levels.support) / price) * 100;

    const trendLabel = trend === 'up' ? 'Short-term uptrend' : trend === 'down' ? 'Short-term downtrend' : 'Sideways / range-bound';
    const summary = `${trendLabel}: price is ${fmtPct(change10)} over the last ${lookback} candles. RSI(14) reads ${rsiText}, MACD momentum is ${macdState}. Nearest resistance is ${fmtPrice(calcs.levels.resistance)} (${Math.abs(resistPct).toFixed(2)}% above) and nearest support is ${fmtPrice(calcs.levels.support)} (${Math.abs(supportPct).toFixed(2)}% below).`;

    const points = [
      `Trend: ${trendLabel} — price ${smaNow != null ? (price >= smaNow ? 'above' : 'below') : 'n/a'} the 20-period SMA (${smaText}).`,
      `Momentum: RSI(14) = ${rsiText}; MACD histogram ${histNow == null ? 'n/a' : fmtPrice(histNow)} (${macdState}).`,
      `Levels: support around ${fmtPrice(calcs.levels.support)}, resistance around ${fmtPrice(calcs.levels.resistance)}.`,
      `Last candle: open ${fmtPrice(last.o)}, high ${fmtPrice(last.h)}, low ${fmtPrice(last.l)}, close ${fmtPrice(last.c)}, volume ${fmtVolume(last.v)}.`
    ];
    return { trend, summary, points, rsi: rsiNow, levels: calcs.levels };
  }

  /* ============================ Data parsing ============================ */
  function validCandle(c) {
    return c && Number.isFinite(c.t) && Number.isFinite(c.o) && Number.isFinite(c.h) && Number.isFinite(c.l) && Number.isFinite(c.c) && c.h >= c.l && c.o > 0 && c.c > 0;
  }
  function normalizeCandles(list) {
    const map = new Map();
    for (const c of list) {
      if (!validCandle(c)) continue;
      const v = Number.isFinite(c.v) && c.v >= 0 ? c.v : 0;
      map.set(c.t, { t: c.t, o: c.o, h: c.h, l: c.l, c: c.c, v });
    }
    return [...map.values()].sort((a, b) => a.t - b.t).slice(-MAX_CANDLES);
  }
  function parseTime(v) {
    if (v == null || v === '') return NaN;
    if (typeof v === 'number') return v >= 1e12 ? v : v >= 1e9 ? v * 1000 : NaN;
    const s = String(v).trim();
    if (/^\d{10}$/.test(s)) return +s * 1000;
    if (/^\d{13}$/.test(s)) return +s;
    if (/^\d+(\.\d+)?$/.test(s)) {
      const num = +s;
      return num >= 1e12 ? num : num >= 1e9 ? num * 1000 : NaN;
    }
    const iso = s.replace(' ', 'T');
    let t = Date.parse(iso);
    if (!Number.isFinite(t)) t = Date.parse(s);
    if (!Number.isFinite(t)) t = Date.parse(s.replace(/\//g, '-'));
    return t;
  }
  function parseNumber(v) {
    if (typeof v === 'number') return v;
    if (v == null) return NaN;
    const s = String(v).trim().replace(/,/g, '').replace(/%$/, '');
    if (!s) return NaN;
    return Number(s);
  }
  function splitLine(line, delim) {
    if (delim === ',') {
      const out = [];
      let cur = '', q = false;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '"') { q = !q; continue; }
        if (ch === delim && !q) { out.push(cur); cur = ''; } else cur += ch;
      }
      out.push(cur);
      return out;
    }
    return line.split(delim);
  }
  function detectDelimiter(line) {
    const c = (line.match(/,/g) || []).length;
    const s = (line.match(/;/g) || []).length;
    const t = (line.match(/\t/g) || []).length;
    if (t >= c && t >= s) return '\t';
    if (s > c) return ';';
    return ',';
  }
  function parseCsvText(text) {
    const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (lines.length < 2) throw new Error('Need at least two data rows: a header (optional) and OHLC values.');
    const delim = detectDelimiter(lines[0]);
    let rows = lines.map((l) => splitLine(l, delim).map((x) => x.trim()));
    const first = rows[0].map((x) => x.toLowerCase());
    const find = (...names) => first.findIndex((x) => names.includes(x));
    const looksHeader = first.some((x) => ['date', 'time', 'timestamp', 'datetime', 'open'].includes(x.replace(/\s+/g, ''))) && first.some((x) => ['close', 'o', 'c'].includes(x));
    let cols = { t: 0, o: 1, h: 2, l: 3, c: 4, v: 5 };
    if (looksHeader) {
      const clean = (s) => s.replace(/\s+/g, '').replace(/[()]/g, '');
      const f = rows[0].map((x) => clean(x.toLowerCase()));
      cols = {
        t: f.findIndex((x) => ['date', 'time', 'timestamp', 'datetime', 'opentime', 'unix', 't'].includes(x) || x.indexOf('date') === 0 || x.indexOf('time') === 0),
        o: f.findIndex((x) => ['open', 'o'].includes(x)),
        h: f.findIndex((x) => ['high', 'h'].includes(x)),
        l: f.findIndex((x) => ['low', 'l'].includes(x)),
        c: f.findIndex((x) => ['close', 'c', 'adjclose', 'price'].includes(x)),
        v: f.findIndex((x) => ['volume', 'vol', 'v', 'basevolume'].includes(x))
      };
      rows = rows.slice(1);
    }
    if (cols.t < 0 || cols.o < 0 || cols.h < 0 || cols.l < 0 || cols.c < 0) {
      throw new Error('Could not detect OHLC columns. Use a header like: date,open,high,low,close,volume.');
    }
    const out = [];
    for (const r of rows) {
      const t = parseTime(r[cols.t]);
      const o = parseNumber(r[cols.o]), hi = parseNumber(r[cols.h]), lo = parseNumber(r[cols.l]), c = parseNumber(r[cols.c]);
      const v = cols.v >= 0 ? parseNumber(r[cols.v]) : 0;
      if (!Number.isFinite(t) || !Number.isFinite(o) || !Number.isFinite(hi) || !Number.isFinite(lo) || !Number.isFinite(c)) continue;
      out.push({ t, o, h: hi, l: lo, c, v: Number.isFinite(v) ? v : 0 });
    }
    const clean = normalizeCandles(out);
    if (clean.length < 2) throw new Error('No valid OHLC rows found. Expected columns: date, open, high, low, close, volume.');
    return clean;
  }
  function normalizeJsonSeries(data) {
    let arr = data;
    if (arr && !Array.isArray(arr)) {
      arr = arr.data || arr.candles || arr.ohlc || arr.result || arr.klines || arr.values || null;
    }
    if (!Array.isArray(arr)) throw new Error('JSON must be an array of candles (or an object containing one).');
    const out = [];
    for (const row of arr) {
      if (Array.isArray(row)) {
        const [t, o, hi, lo, c, v] = row;
        out.push({ t: parseTime(t), o: parseNumber(o), h: parseNumber(hi), l: parseNumber(lo), c: parseNumber(c), v: parseNumber(v) });
      } else if (row && typeof row === 'object') {
        const t = parseTime(row.t != null ? row.t : row.time != null ? row.time : row.date != null ? row.date : row.timestamp);
        const o = parseNumber(row.o != null ? row.o : row.open);
        const hi = parseNumber(row.h != null ? row.h : row.high);
        const lo = parseNumber(row.l != null ? row.l : row.low);
        const c = parseNumber(row.c != null ? row.c : row.close);
        const v = parseNumber(row.v != null ? row.v : row.volume != null ? row.volume : 0);
        out.push({ t, o, h: hi, l: lo, c, v });
      }
    }
    const clean = normalizeCandles(out);
    if (clean.length < 2) throw new Error('No valid OHLC rows found in the JSON data.');
    return clean;
  }
  function parseImportText(text) {
    const trimmed = String(text || '').trim();
    if (!trimmed) throw new Error('Paste CSV or JSON data first, or choose a file.');
    if (trimmed[0] === '[' || trimmed[0] === '{') {
      try { return normalizeJsonSeries(JSON.parse(trimmed)); } catch (err) {
        if (/JSON/i.test(err.message) || /OHLC/.test(err.message)) throw err;
      }
    }
    return parseCsvText(trimmed);
  }
  function candlesToCsv(candles) {
    const lines = ['time,open,high,low,close,volume'];
    for (const c of candles) lines.push([new Date(c.t).toISOString(), c.o, c.h, c.l, c.c, c.v].join(','));
    return lines.join('\n');
  }

  /* ============================ Live data ============================ */
  function getJson(url, timeout) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeout || 8000);
    return fetch(url, { signal: ctrl.signal, cache: 'no-store' })
      .then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .finally(() => clearTimeout(timer));
  }
  async function fetchBinance(sym, tf) {
    const url = `https://api.binance.com/api/v3/klines?symbol=${encodeURIComponent(sym)}&interval=${tf.binance}&limit=${MAX_CANDLES}`;
    const data = await getJson(url, 7000);
    if (!Array.isArray(data) || data.length < 2) throw new Error('no candles');
    return normalizeCandles(data.map((r) => ({ t: +r[0], o: +r[1], h: +r[2], l: +r[3], c: +r[4], v: +r[5] })));
  }
  async function fetchKucoin(sym, tf) {
    const now = Date.now();
    const startAt = Math.floor((now - tf.ms * MAX_CANDLES) / 1000);
    const url = `https://api.kucoin.com/api/v1/market/candles?type=${tf.kucoin}&symbol=${encodeURIComponent(sym.replace('USDT', '-USDT'))}&startAt=${startAt}&endAt=${Math.floor(now / 1000)}`;
    const j = await getJson(url, 7000);
    if (!j || String(j.code) !== '200000' || !Array.isArray(j.data) || j.data.length < 2) throw new Error('no candles');
    return normalizeCandles(j.data.map((r) => ({ t: +r[0] * 1000, o: +r[1], c: +r[2], h: +r[3], l: +r[4], v: +r[5] })));
  }
  async function fetchCoinGecko(sym, tf) {
    const meta = symMeta(sym);
    if (!meta) throw new Error('unsupported symbol');
    const url = `https://api.coingecko.com/api/v3/coins/${meta.cg}/ohlc?vs_currency=usd&days=${tf.cgDays}`;
    const data = await getJson(url, 7000);
    if (!Array.isArray(data) || data.length < 2) throw new Error('no candles');
    return normalizeCandles(data.map((r) => ({ t: +r[0], o: +r[1], h: +r[2], l: +r[3], c: +r[4], v: 0 })));
  }
  async function loadLive(sym, tf) {
    const providers = [
      fetchBinance(sym, tf).then((candles) => ({ candles, source: 'Binance' })),
      fetchKucoin(sym, tf).then((candles) => ({ candles, source: 'KuCoin' })),
      fetchCoinGecko(sym, tf).then((candles) => ({ candles, source: 'CoinGecko' }))
    ];
    try {
      return await Promise.any(providers);
    } catch (err) {
      throw new Error('All live providers failed');
    }
  }
  async function quotesBinance(symbols) {
    const q = encodeURIComponent(JSON.stringify(symbols));
    const data = await getJson('https://api.binance.com/api/v3/ticker/24hr?symbols=' + q, 6000);
    if (!Array.isArray(data) || !data.length) throw new Error('empty');
    const out = {};
    data.forEach((d) => { if (d && d.symbol) out[d.symbol] = { price: +d.lastPrice, change: +d.priceChangePercent }; });
    if (!Object.keys(out).length) throw new Error('empty');
    return out;
  }
  async function quotesCoinGecko(symbols) {
    const metas = symbols.map(symMeta).filter(Boolean);
    if (!metas.length) throw new Error('empty');
    const url = `https://api.coingecko.com/api/v3/simple/price?ids=${metas.map((m) => m.cg).join(',')}&vs_currencies=usd&include_24hr_change=true`;
    const data = await getJson(url, 6000);
    const out = {};
    metas.forEach((m) => {
      const d = data[m.cg];
      if (d && Number.isFinite(+d.usd)) out[m.sym] = { price: +d.usd, change: +d.usd_24h_change || 0 };
    });
    if (!Object.keys(out).length) throw new Error('empty');
    return out;
  }
  async function loadQuotes(symbols) {
    if (!symbols.length) return null;
    try {
      return await Promise.any([quotesBinance(symbols), quotesCoinGecko(symbols)]);
    } catch (err) {
      return null;
    }
  }

  /* ============================ Demo & cache ============================ */
  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function demoCandles(sym, tf) {
    const rng = mulberry32(hashStr(sym + ':' + tf.id));
    const meta = symMeta(sym) || { demo: 100, demoVol: 1000 };
    const n = 320;
    const step = tf.ms;
    const now = Math.floor(Date.now() / step) * step;
    const start = now - step * (n - 1);
    let price = meta.demo * (0.82 + rng() * 0.36);
    let trend = (rng() - 0.5) * tf.vol * 0.5;
    const out = [];
    for (let i = 0; i < n; i++) {
      if (i % 36 === 0) trend = (rng() - 0.5) * tf.vol * 0.8;
      const drift = trend + (rng() - 0.5) * tf.vol;
      const open = price;
      const close = Math.max(open * (1 + drift), 0.000001);
      const hi = Math.max(open, close) * (1 + rng() * tf.vol * 0.7);
      const lo = Math.min(open, close) * (1 - rng() * tf.vol * 0.7);
      const vol = Math.round(meta.demoVol * (0.4 + rng() * 1.6) * (1 + Math.abs(drift) / (tf.vol || 0.01)));
      const round = meta.demo >= 100 ? 2 : meta.demo >= 1 ? 4 : 6;
      out.push({
        t: start + i * step,
        o: +open.toFixed(round), h: +hi.toFixed(round), l: +lo.toFixed(round), c: +close.toFixed(round), v: vol
      });
      price = close;
    }
    return out;
  }
  function readStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) { return fallback; }
  }
  function writeStore(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (err) { /* storage unavailable */ }
  }

  /* ============================ Engine ============================ */
  registerEngine('chart', (mount) => {
    const esc = N.escapeHtml;
    const themeColors = () => {
      const rootTheme = document.documentElement.dataset.theme;
      const dark = rootTheme ? rootTheme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
      return dark
        ? { bg: '#0F1512', grid: 'rgba(255,255,255,.075)', text: '#DCE8DF', muted: '#8FA298', up: '#2EE6A8', down: '#FF6B6B', line: '#EEF3EF', cross: 'rgba(238,243,239,.45)', tagBg: '#243028', tagText: '#F2F7F3', sma: '#F5B841', ema: '#5AA9FF', bb: '#B98CFF', volUp: 'rgba(46,230,168,.32)', volDown: 'rgba(255,107,107,.32)', sr: 'rgba(238,243,239,.65)' }
        : { bg: '#FFFFFF', grid: 'rgba(12,20,16,.08)', text: '#16231B', muted: '#5B6A61', up: '#0E9F6E', down: '#E02424', line: '#0C1410', cross: 'rgba(12,20,16,.4)', tagBg: '#0C1410', tagText: '#FFFFFF', sma: '#B7791F', ema: '#2563EB', bb: '#7C3AED', volUp: 'rgba(14,159,110,.3)', volDown: 'rgba(224,36,36,.28)', sr: 'rgba(12,20,16,.55)' };
    };

    /* ---------------- style ---------------- */
    if (!document.getElementById('tac-style')) {
      const link = document.createElement('link');
      link.id = 'tac-style';
      link.rel = 'stylesheet';
      link.href = '../../assets/chart.css';
      document.head.append(link);
    }

    /* ---------------- state ---------------- */
    const savedWatch = readStore(STORE.watch, null);
    const watchlist = Array.isArray(savedWatch) && savedWatch.length ? savedWatch.filter((s) => symMeta(s)) : DEFAULT_WATCH.slice();
    if (!watchlist.length) watchlist.push(...DEFAULT_WATCH);

    const state = {
      symbol: 'BTCUSDT',
      tf: '1h',
      csvMode: false,
      candles: [],
      source: { kind: 'demo', label: 'Simulated demo data' },
      calcs: null,
      analysis: null,
      ind: { sma: true, vol: true, rsi: false, macd: false, ema: false, bb: false, sr: false },
      view: { count: 140, offset: 0 },
      drawMode: 'cursor',
      drawings: [],
      selected: null,
      hover: null,
      geom: null,
      quotes: {},
      loading: false
    };
    let loadToken = 0;
    let drag = null;
    let pointerMap = new Map();
    let pinch = null;

    /* ---------------- DOM ---------------- */
    const wrap = h('div', { class: 'tac', dataset: { source: 'demo' } });
    const symbolSelect = h('select', { class: 'tac-select', id: 'tac-symbol', 'aria-label': 'Symbol' });
    SYMBOLS.forEach((s) => symbolSelect.append(h('option', { value: s.sym, text: `${s.base}/USDT · ${s.name}` })));
    const csvOpt = h('option', { value: 'CSV', text: 'CSV / imported data' });
    csvOpt.hidden = true;
    symbolSelect.append(csvOpt);

    const tfsEl = h('div', { class: 'tac-bar-group', role: 'group', 'aria-label': 'Timeframe', id: 'tac-tfs' });
    const tfButtons = TFS.map((tf) => {
      const b = h('button', { class: 'tac-btn tac-tf', type: 'button', 'aria-pressed': tf.id === state.tf ? 'true' : 'false', text: tf.label, title: `Timeframe ${tf.label}` });
      b.addEventListener('click', () => {
        if (state.csvMode) {
          state.tf = tf.id;
          renderTfButtons();
          draw();
          refreshLegend();
          return;
        }
        selectSymbol(state.symbol, tf.id);
      });
      tfsEl.append(b);
      return b;
    });
    const renderTfButtons = () => tfButtons.forEach((b, i) => b.setAttribute('aria-pressed', TFS[i].id === state.tf ? 'true' : 'false'));

    const srcEl = h('span', { class: 'tac-src', id: 'tac-source', role: 'status', 'aria-live': 'polite', dataset: { kind: 'demo' }, text: 'Loading…' });
    const refreshBtn = h('button', { class: 'tac-btn', type: 'button', id: 'tac-refresh', text: '↻ Refresh', title: 'Reload live market data' });

    const bar = h('div', { class: 'tac-bar' }, h('div', { class: 'tac-bar-group tac-symbol-group' }, symbolSelect), tfsEl, h('div', { class: 'tac-bar-spacer' }), srcEl, refreshBtn);

    const watchListEl = h('ul', { class: 'tac-watch-list', id: 'tac-watch-list' });
    const quoteNote = h('span', { class: 'tac-muted', id: 'tac-quote-note', text: '' });
    const watchAdd = h('select', { class: 'tac-select', id: 'tac-watch-add', 'aria-label': 'Add symbol to watchlist' });
    const watchAddBtn = h('button', { class: 'tac-btn', type: 'button', id: 'tac-watch-btn', text: 'Add' });
    const watchEl = h('aside', { class: 'tac-watch', 'aria-label': 'Watchlist' },
      h('div', { class: 'tac-watch-head' }, h('strong', { text: 'Watchlist' }), quoteNote),
      watchListEl,
      h('div', { class: 'tac-watch-add' }, watchAdd, watchAddBtn));

    const indicators = [
      ['sma', 'SMA', 'Simple moving average (20)'],
      ['ema', 'EMA', 'Exponential moving average (50)'],
      ['bb', 'BB', 'Bollinger Bands (20, 2)'],
      ['vol', 'Volume', 'Volume bars'],
      ['rsi', 'RSI', 'Relative Strength Index (14)'],
      ['macd', 'MACD', 'MACD (12, 26, 9)'],
      ['sr', 'S/R', 'Automatic support and resistance levels']
    ];
    const indEl = h('div', { class: 'tac-tgroup', role: 'group', 'aria-label': 'Indicators', id: 'tac-ind' });
    const indButtons = {};
    indicators.forEach(([key, label, title]) => {
      const b = h('button', { class: 'tac-btn', type: 'button', 'aria-pressed': state.ind[key] ? 'true' : 'false', text: label, title });
      b.addEventListener('click', () => {
        state.ind[key] = !state.ind[key];
        b.setAttribute('aria-pressed', state.ind[key] ? 'true' : 'false');
        draw();
        refreshLegend();
      });
      indButtons[key] = b;
      indEl.append(b);
    });

    const drawTools = [
      ['cursor', 'Cursor', 'Pan and select drawings'],
      ['trend', 'Trend', 'Draw a trend line (click, drag)'],
      ['hline', 'Level', 'Draw a horizontal price level'],
      ['fib', 'Fib', 'Draw a Fibonacci retracement']
    ];
    const drawEl = h('div', { class: 'tac-tgroup', role: 'group', 'aria-label': 'Drawing tools', id: 'tac-draw' });
    const drawButtons = {};
    drawTools.forEach(([key, label, title]) => {
      const b = h('button', { class: 'tac-btn', type: 'button', 'aria-pressed': key === 'cursor' ? 'true' : 'false', text: label, title });
      b.addEventListener('click', () => setDrawMode(key));
      drawButtons[key] = b;
      drawEl.append(b);
    });
    const delBtn = h('button', { class: 'tac-btn', type: 'button', id: 'tac-del', text: 'Delete', title: 'Delete selected drawing (Del)' });
    const clearBtn = h('button', { class: 'tac-btn', type: 'button', id: 'tac-clear', text: 'Clear', title: 'Clear all drawings for this symbol and timeframe' });
    delBtn.addEventListener('click', deleteSelected);
    clearBtn.addEventListener('click', clearDrawings);
    drawEl.append(delBtn, clearBtn);

    const exportBtn = h('button', { class: 'tac-btn', type: 'button', id: 'tac-export', text: 'Export CSV', title: 'Download the displayed candles as CSV' });
    const resetBtn = h('button', { class: 'tac-btn', type: 'button', id: 'tac-reset', text: 'Reset view', title: 'Reset zoom and pan' });
    const toolsEl = h('div', { class: 'tac-tools' }, indEl, drawEl, h('div', { class: 'tac-tgroup' }, exportBtn, resetBtn));

    const canvas = h('canvas', { id: 'tac-canvas', tabindex: '0', role: 'img', 'aria-label': 'Candlestick chart with volume and indicators. Use left and right arrow keys to pan, plus and minus to zoom.' });
    const ctx = canvas.getContext('2d');
    const tipEl = h('div', { class: 'tac-tip', id: 'tac-tip', hidden: true });
    const chartEl = h('div', { class: 'tac-chart', id: 'tac-chart' }, canvas, tipEl);
    const noticeEl = h('div', { class: 'tac-notice', id: 'tac-notice', hidden: true });
    const legendEl = h('div', { class: 'tac-legend', id: 'tac-legend', 'aria-live': 'off' });
    const analysisEl = h('div', { class: 'tac-analysis', id: 'tac-analysis' });

    const fileInput = h('input', { type: 'file', id: 'tac-file', accept: '.csv,.tsv,.txt,.json,text/csv,application/json', 'aria-label': 'Upload CSV or JSON file' });
    const loadFileBtn = h('button', { class: 'tac-btn', type: 'button', id: 'tac-load-file', text: 'Load file' });
    const csvArea = h('textarea', { class: 'tac-textarea', id: 'tac-csv', rows: 5, spellcheck: 'false', placeholder: 'date,open,high,low,close,volume\n2026-01-02,100,104,99,103,12000\n2026-01-03,103,106,101,105,15000' });
    const loadCsvBtn = h('button', { class: 'tac-btn primary', type: 'button', id: 'tac-load-csv', text: 'Load pasted data' });
    const clearCsvBtn = h('button', { class: 'tac-btn', type: 'button', id: 'tac-clear-csv', text: 'Back to live demo' });
    const csvMsg = h('p', { class: 'tac-msg', id: 'tac-csv-msg', role: 'status', 'aria-live': 'polite' });
    const importEl = h('details', { class: 'tac-import', id: 'tac-import' },
      h('summary', { text: 'Import CSV / JSON data' }),
      h('p', { class: 'tac-help', html: 'Paste rows with <code>date, open, high, low, close, volume</code> (comma, semicolon, tab or pipe separated), or upload a CSV/JSON file. Timestamps can be dates, ISO datetimes or Unix seconds/milliseconds; the header row is optional. Everything is parsed in your browser.' }),
      h('div', { class: 'tac-import-row' }, fileInput, loadFileBtn),
      csvArea,
      h('div', { class: 'tac-import-actions' }, loadCsvBtn, clearCsvBtn),
      csvMsg);

    const mainEl = h('div', { class: 'tac-main' }, toolsEl, chartEl, noticeEl, legendEl, analysisEl, importEl);
    wrap.append(bar, h('div', { class: 'tac-layout' }, watchEl, mainEl));
    mount.append(wrap);

    /* ---------------- helpers ---------------- */
    function setDrawMode(mode) {
      state.drawMode = mode;
      Object.entries(drawButtons).forEach(([k, b]) => b.setAttribute('aria-pressed', k === mode ? 'true' : 'false'));
      canvas.style.cursor = mode === 'cursor' ? 'crosshair' : 'cell';
      N.toast(mode === 'cursor' ? 'Cursor tool — drag the chart to pan' : `Draw: ${mode === 'trend' ? 'trend line' : mode === 'hline' ? 'price level' : 'Fibonacci'} — click and drag on the chart`);
    }
    function dkey() { return (state.csvMode ? 'CSV' : state.symbol) + ':' + state.tf; }
    function loadDrawings() {
      const all = readStore(STORE.drawings, {});
      state.drawings = Array.isArray(all[dkey()]) ? all[dkey()] : [];
      state.selected = null;
      syncDrawingCount();
    }
    function persistDrawings() {
      const all = readStore(STORE.drawings, {});
      all[dkey()] = state.drawings;
      writeStore(STORE.drawings, all);
      syncDrawingCount();
    }
    function syncDrawingCount() {
      wrap.dataset.drawings = String(state.drawings.length);
      wrap.dataset.drawMode = state.drawMode;
    }
    function deleteSelected() {
      if (state.selected == null) { N.toast('Select a drawing first'); return; }
      state.drawings = state.drawings.filter((d) => d.id !== state.selected);
      state.selected = null;
      persistDrawings();
      draw();
    }
    function clearDrawings() {
      if (!state.drawings.length) return;
      state.drawings = [];
      state.selected = null;
      persistDrawings();
      draw();
      N.toast('Drawings cleared for this chart');
    }
    function setSource(kind, label, notice) {
      state.source = { kind, label };
      srcEl.dataset.kind = kind;
      srcEl.textContent = label;
      wrap.dataset.source = kind;
      noticeEl.hidden = !notice;
      noticeEl.textContent = notice || '';
    }
    function showCsvMessage(text, cls) {
      csvMsg.textContent = text || '';
      csvMsg.className = 'tac-msg' + (cls ? ' ' + cls : '');
    }

    /* ---------------- watchlist ---------------- */
    function renderWatchlist() {
      watchListEl.innerHTML = '';
      watchlist.forEach((sym) => {
        const meta = symMeta(sym);
        if (!meta) return;
        const q = state.quotes[sym];
        const li = h('li', { class: 'tac-wrow', 'aria-current': !state.csvMode && state.symbol === sym ? 'true' : 'false', tabindex: '0', role: 'button', 'aria-label': `Open ${meta.base}/USDT chart` });
        li.append(h('span', { class: 'tac-wsym' }, h('strong', { text: meta.base }), h('small', { text: meta.name })));
        const px = h('span', { class: 'tac-wpx' });
        px.append(h('b', { text: q ? fmtPrice(q.price) : '—' }));
        const ch = h('em', { text: q ? fmtPct(q.change) : '' });
        if (q) ch.className = q.change >= 0 ? 'up' : 'down';
        px.append(ch);
        li.append(px);
        if (watchlist.length > 1) {
          const del = h('button', { class: 'tac-wdel', type: 'button', 'aria-label': `Remove ${meta.base} from watchlist`, title: 'Remove from watchlist', text: '×' });
          del.addEventListener('click', (e) => {
            e.stopPropagation();
            const idx = watchlist.indexOf(sym);
            if (idx >= 0) watchlist.splice(idx, 1);
            writeStore(STORE.watch, watchlist);
            renderWatchlist();
            if (!state.csvMode && state.symbol === sym && watchlist.length) selectSymbol(watchlist[0], state.tf);
          });
          li.append(del);
        }
        const open = () => { if (!state.csvMode && state.symbol === sym) return; selectSymbol(sym, state.tf); };
        li.addEventListener('click', open);
        li.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
        watchListEl.append(li);
      });
      watchAdd.innerHTML = '';
      const remaining = SYMBOLS.filter((s) => !watchlist.includes(s.sym));
      if (!remaining.length) {
        watchAdd.append(h('option', { value: '', text: 'All symbols added' }));
        watchAddBtn.disabled = true;
      } else {
        watchAddBtn.disabled = false;
        remaining.forEach((s) => watchAdd.append(h('option', { value: s.sym, text: `${s.base} · ${s.name}` })));
      }
      wrap.dataset.watchCount = String(watchlist.length);
    }
    watchAddBtn.addEventListener('click', () => {
      const sym = watchAdd.value;
      if (!sym || watchlist.includes(sym)) return;
      watchlist.push(sym);
      writeStore(STORE.watch, watchlist);
      renderWatchlist();
      updateQuotes();
    });
    async function updateQuotes() {
      const q = await loadQuotes(watchlist);
      if (q) {
        state.quotes = Object.assign({}, state.quotes, q);
        quoteNote.textContent = '';
        renderWatchlist();
      } else {
        quoteNote.textContent = 'offline';
      }
    }

    /* ---------------- data presentation ---------------- */
    function applyData(candles, meta, opts) {
      const keepView = opts && opts.keepView;
      const prevLen = state.candles.length;
      state.candles = candles;
      state.calcs = computeCalcs(candles);
      state.analysis = buildAnalysis(candles, state.calcs);
      if (!keepView) {
        state.view.count = Math.min(140, Math.max(20, candles.length));
        state.view.offset = 0;
      } else if (candles.length !== prevLen) {
        state.view.offset = 0;
      }
      setSource(meta.kind, meta.label, meta.notice);
      wrap.dataset.candles = String(candles.length);
      wrap.dataset.ready = '1';
      loadDrawings();
      draw();
      renderAnalysis();
      refreshLegend();
      wrap.dataset.trend = state.analysis.trend;
      wrap.dataset.rsi = state.analysis.rsi != null ? state.analysis.rsi.toFixed(2) : '';
    }

    function renderAnalysis() {
      const a = state.analysis;
      if (!a) { analysisEl.innerHTML = ''; return; }
      const badge = a.trend === 'up' ? 'Uptrend' : a.trend === 'down' ? 'Downtrend' : 'Sideways';
      analysisEl.innerHTML = `
        <div class="tac-an-head"><strong>Auto analysis</strong><span class="tac-badge" id="tac-trend-badge" data-trend="${a.trend}">${badge}</span></div>
        <p id="tac-summary">${esc(a.summary)}</p>
        <ul id="tac-points">${a.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        <p class="tac-disclaimer">Educational information generated from the displayed candles only — not investment advice. Markets are volatile; always do your own research.</p>`;
      wrap.dataset.support = Number.isFinite(a.levels.support) ? a.levels.support.toFixed(4) : '';
      wrap.dataset.resistance = Number.isFinite(a.levels.resistance) ? a.levels.resistance.toFixed(4) : '';
    }

    function legendHtml(i) {
      const c = state.candles[i];
      if (!c) return '';
      const calcs = state.calcs;
      const parts = [];
      parts.push(`<span><b>O</b> ${fmtPrice(c.o)} <b>H</b> ${fmtPrice(c.h)} <b>L</b> ${fmtPrice(c.l)} <b>C</b> ${fmtPrice(c.c)}</span>`);
      if (state.ind.sma && calcs.sma20[i] != null) parts.push(`<span><i class="sw" style="background:#F5B841"></i>SMA(20) <b>${fmtPrice(calcs.sma20[i])}</b></span>`);
      if (state.ind.ema && calcs.ema50[i] != null) parts.push(`<span><i class="sw" style="background:#5AA9FF"></i>EMA(50) <b>${fmtPrice(calcs.ema50[i])}</b></span>`);
      if (state.ind.bb && calcs.bb.upper[i] != null) parts.push(`<span><i class="sw" style="background:#B98CFF"></i>BB(20) <b>${fmtPrice(calcs.bb.lower[i])} – ${fmtPrice(calcs.bb.upper[i])}</b></span>`);
      if (state.ind.rsi && calcs.rsi14[i] != null) parts.push(`<span><i class="sw" style="background:#B98CFF"></i>RSI(14) <b>${calcs.rsi14[i].toFixed(1)}</b></span>`);
      if (state.ind.macd && calcs.macd.macd[i] != null) parts.push(`<span><i class="sw" style="background:#5AA9FF"></i>MACD <b>${calcs.macd.macd[i].toFixed(4)}</b> signal <b>${calcs.macd.signal[i] != null ? calcs.macd.signal[i].toFixed(4) : '—'}</b> hist <b>${calcs.macd.hist[i] != null ? calcs.macd.hist[i].toFixed(4) : '—'}</b></span>`);
      if (state.ind.vol && c.v > 0) parts.push(`<span>Vol <b>${fmtVolume(c.v)}</b></span>`);
      return parts.join('');
    }
    function refreshLegend() {
      const n = state.candles.length;
      if (!n) { legendEl.innerHTML = ''; return; }
      const idx = state.hover && state.hover.idx != null ? clamp(state.hover.idx, 0, n - 1) : n - 1;
      legendEl.innerHTML = legendHtml(idx);
      const calcs = state.calcs;
      const j = n - 1;
      wrap.dataset.sma = state.ind.sma && calcs.sma20[j] != null ? calcs.sma20[j].toFixed(4) : '';
      wrap.dataset.ema = state.ind.ema && calcs.ema50[j] != null ? calcs.ema50[j].toFixed(4) : '';
      wrap.dataset.macd = state.ind.macd && calcs.macd.macd[j] != null ? calcs.macd.macd[j].toFixed(4) : '';
      wrap.dataset.rsiLegend = calcs.rsi14[j] != null ? calcs.rsi14[j].toFixed(2) : '';
      wrap.dataset.bb = state.ind.bb && calcs.bb.upper[j] != null ? calcs.bb.upper[j].toFixed(4) : '';
      wrap.dataset.lastClose = state.candles[j].c;
    }

    /* ---------------- chart drawing ---------------- */
    function visibleRange(n) {
      const count = clamp(state.view.count, 10, Math.max(10, n));
      let start = n - count - state.view.offset;
      let end = start + count;
      if (start < 0) { start = 0; end = Math.min(n, count); }
      if (end > n) end = n;
      return { start, end };
    }
    function timeToIndex(t) {
      const c = state.candles;
      let lo = 0, hi = c.length - 1, best = 0, bestD = Infinity;
      while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        const d = Math.abs(c[mid].t - t);
        if (d < bestD) { bestD = d; best = mid; }
        if (c[mid].t < t) lo = mid + 1; else if (c[mid].t > t) hi = mid - 1; else return mid;
      }
      return best;
    }
    function roundRect(ctx2, x, y, w, hh, r) {
      const rr = Math.min(r, Math.abs(w) / 2, Math.abs(hh) / 2);
      ctx2.beginPath();
      ctx2.moveTo(x + rr, y);
      ctx2.arcTo(x + w, y, x + w, y + hh, rr);
      ctx2.arcTo(x + w, y + hh, x, y + hh, rr);
      ctx2.arcTo(x, y + hh, x, y, rr);
      ctx2.arcTo(x, y, x + w, y, rr);
      ctx2.closePath();
    }
    function niceStep(range, target) {
      const raw = range / target;
      const pow = Math.pow(10, Math.floor(Math.log10(raw || 1)));
      const n = raw / pow;
      const step = n >= 5 ? 10 : n >= 2 ? 5 : n >= 1 ? 2 : 1;
      return step * pow;
    }

    function draw() {
      const box = chartEl.getBoundingClientRect();
      const W = Math.max(280, Math.round(box.width));
      const H = Math.max(240, Math.round(box.height));
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const C = themeColors();
      ctx.fillStyle = C.bg;
      ctx.fillRect(0, 0, W, H);
      const candles = state.candles;
      const n = candles.length;
      if (!n || !state.calcs) {
        ctx.fillStyle = C.muted;
        ctx.font = '13px ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('No data yet — loading market data…', W / 2, H / 2);
        state.geom = null;
        return;
      }
      const { start, end } = visibleRange(n);
      const viewCount = end - start;
      const axisW = W < 480 ? 56 : 64;
      const timeH = 22;
      const plotX = 6, plotW = W - axisW - plotX, plotX2 = plotX + plotW;
      const plotTop = 6, plotBottom = H - timeH, plotH = plotBottom - plotTop;

      const rsiOn = state.ind.rsi, macdOn = state.ind.macd;
      const gap = 8;
      const rsiH = rsiOn ? Math.round(Math.min(84, plotH * 0.2)) : 0;
      const macdH = macdOn ? Math.round(Math.min(92, plotH * 0.22)) : 0;
      const mainH = plotH - rsiH - macdH - (rsiOn ? gap : 0) - (macdOn ? gap : 0);
      const mainTop = plotTop, mainBottom = mainTop + mainH;
      const rsiTop = mainBottom + (rsiOn ? gap : 0);
      const macdTop = mainBottom + (rsiOn ? rsiH + gap : 0) + (macdOn ? gap : 0);

      const calcs = state.calcs;
      const extraSeries = [];
      if (state.ind.sma) extraSeries.push(calcs.sma20);
      if (state.ind.ema) extraSeries.push(calcs.ema50);
      if (state.ind.bb) extraSeries.push(calcs.bb.upper, calcs.bb.lower);
      if (state.ind.sr) extraSeries.push([calcs.levels.support, calcs.levels.resistance]);

      let minP = Infinity, maxP = -Infinity;
      for (let i = start; i < end; i++) {
        const c = candles[i];
        if (c.l < minP) minP = c.l;
        if (c.h > maxP) maxP = c.h;
      }
      for (const arr of extraSeries) {
        for (let i = start; i < end; i++) {
          const v = arr[i];
          if (v != null && Number.isFinite(v)) {
            if (v < minP) minP = v;
            if (v > maxP) maxP = v;
          }
        }
      }
      if (!Number.isFinite(minP) || !Number.isFinite(maxP)) { minP = 0; maxP = 1; }
      const spanPad = (maxP - minP) * 0.08 || maxP * 0.02 || 1;
      minP -= spanPad; maxP += spanPad;
      const cw = plotW / Math.max(1, viewCount);
      const xOf = (i) => plotX + (i - start + 0.5) * cw;
      const yOf = (p) => mainTop + ((maxP - p) / (maxP - minP)) * mainH;

      state.geom = { plotX, plotW, plotX2, plotTop, plotBottom, mainTop, mainH, mainBottom, minP, maxP, start, end, cw, W, H };

      ctx.font = '11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
      ctx.textBaseline = 'middle';

      /* grid + price axis */
      ctx.lineWidth = 1;
      ctx.strokeStyle = C.grid;
      const step = niceStep(maxP - minP, 5);
      const firstTick = Math.ceil(minP / step) * step;
      ctx.fillStyle = C.muted;
      ctx.textAlign = 'left';
      for (let p = firstTick; p <= maxP; p += step) {
        const y = Math.round(yOf(p)) + 0.5;
        ctx.beginPath();
        ctx.moveTo(plotX, y); ctx.lineTo(plotX2, y);
        ctx.stroke();
        ctx.fillText(fmtPrice(p), plotX2 + 6, y);
      }

      /* vertical time grid */
      const tickEvery = Math.max(1, Math.round(viewCount / (W < 520 ? 4 : 7)));
      ctx.textAlign = 'center';
      for (let i = start; i < end; i++) {
        if ((i - start) % tickEvery !== 0) continue;
        const x = Math.round(xOf(i)) + 0.5;
        ctx.beginPath();
        ctx.moveTo(x, plotTop); ctx.lineTo(x, plotBottom);
        ctx.stroke();
        ctx.fillStyle = C.muted;
        ctx.fillText(fmtAxisTime(candles[i].t, state.tf), clamp(x, plotX + 24, plotX2 - 24), plotBottom + timeH / 2 + 1);
      }

      ctx.save();
      ctx.beginPath();
      ctx.rect(plotX, plotTop, plotW, plotH);
      ctx.clip();

      /* volume bars */
      if (state.ind.vol) {
        let maxV = 0;
        for (let i = start; i < end; i++) if (candles[i].v > maxV) maxV = candles[i].v;
        if (maxV > 0) {
          const volMaxH = mainH * 0.2;
          const bw = Math.max(1, Math.min(cw * 0.62, 12));
          for (let i = start; i < end; i++) {
            const c = candles[i];
            if (!(c.v > 0)) continue;
            const bh = Math.max(1, (c.v / maxV) * volMaxH);
            ctx.fillStyle = c.c >= c.o ? C.volUp : C.volDown;
            ctx.fillRect(xOf(i) - bw / 2, mainBottom - bh, bw, bh);
          }
        }
      }

      /* bollinger fill + lines */
      if (state.ind.bb) {
        ctx.beginPath();
        let started = false;
        for (let i = start; i < end; i++) {
          const v = calcs.bb.upper[i];
          if (v == null) continue;
          if (!started) { ctx.moveTo(xOf(i), yOf(v)); started = true; } else ctx.lineTo(xOf(i), yOf(v));
        }
        for (let i = end - 1; i >= start; i--) {
          const v = calcs.bb.lower[i];
          if (v != null) ctx.lineTo(xOf(i), yOf(v));
        }
        if (started) {
          ctx.closePath();
          ctx.fillStyle = 'rgba(185,140,255,.08)';
          ctx.fill();
        }
      }

      /* candles */
      const bodyW = Math.max(1, Math.min(cw * 0.68, 14));
      for (let i = start; i < end; i++) {
        const c = candles[i];
        const up = c.c >= c.o;
        const col = up ? C.up : C.down;
        const x = Math.round(xOf(i)) + 0.5;
        ctx.strokeStyle = col;
        ctx.fillStyle = col;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, yOf(c.h));
        ctx.lineTo(x, yOf(c.l));
        ctx.stroke();
        const yO = yOf(c.o), yC = yOf(c.c);
        const top = Math.min(yO, yC);
        const bh = Math.max(1, Math.abs(yC - yO));
        if (up) {
          ctx.fillRect(x - bodyW / 2, top, bodyW, bh);
        } else {
          ctx.fillRect(x - bodyW / 2, top, bodyW, bh);
        }
      }

      /* indicator lines */
      const polyline = (arr, color, width, dash) => {
        ctx.beginPath();
        let started = false;
        for (let i = start; i < end; i++) {
          const v = arr[i];
          if (v == null || !Number.isFinite(v)) { started = false; continue; }
          const x = xOf(i), y = yOf(v);
          if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = width || 1.5;
        ctx.setLineDash(dash || []);
        ctx.stroke();
        ctx.setLineDash([]);
      };
      if (state.ind.bb) {
        polyline(calcs.bb.upper, C.bb, 1.2, [4, 3]);
        polyline(calcs.bb.lower, C.bb, 1.2, [4, 3]);
        polyline(calcs.bb.mid, C.bb, 1, [2, 4]);
      }
      if (state.ind.sma) polyline(calcs.sma20, C.sma, 1.6);
      if (state.ind.ema) polyline(calcs.ema50, C.ema, 1.6);

      /* support / resistance */
      if (state.ind.sr) {
        const { support, resistance } = calcs.levels;
        const drawLevel = (price, label, color) => {
          const y = Math.round(yOf(price)) + 0.5;
          ctx.strokeStyle = color;
          ctx.setLineDash([6, 4]);
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(plotX, y); ctx.lineTo(plotX2, y); ctx.stroke();
          ctx.setLineDash([]);
          ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
          const text = `${label} ${fmtPrice(price)}`;
          const tw = ctx.measureText(text).width + 10;
          ctx.fillStyle = color;
          ctx.fillRect(plotX + 4, y - 15, tw, 14);
          ctx.fillStyle = C.bg;
          ctx.textAlign = 'left';
          ctx.fillText(text, plotX + 9, y - 8);
          ctx.font = '11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
        };
        if (Number.isFinite(resistance)) drawLevel(resistance, 'Resistance', C.down);
        if (Number.isFinite(support)) drawLevel(support, 'Support', C.up);
      }

      /* last price line */
      const lastC = candles[n - 1];
      const lastY = clamp(yOf(lastC.c), mainTop, mainBottom);
      ctx.strokeStyle = lastC.c >= lastC.o ? C.up : C.down;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(plotX, lastY); ctx.lineTo(plotX2, lastY); ctx.stroke();
      ctx.setLineDash([]);

      /* drawings */
      drawDrawings(ctx, C, xOf, yOf, start, end);

      /* RSI pane */
      if (rsiOn) {
        const top = rsiTop, hgt = rsiH;
        const yR = (v) => top + ((100 - v) / 100) * hgt;
        ctx.strokeStyle = C.grid;
        ctx.lineWidth = 1;
        [30, 50, 70].forEach((lvl) => {
          const y = Math.round(yR(lvl)) + 0.5;
          ctx.strokeStyle = lvl === 50 ? C.grid : C.grid;
          ctx.setLineDash(lvl === 50 ? [] : [4, 4]);
          ctx.beginPath(); ctx.moveTo(plotX, y); ctx.lineTo(plotX2, y); ctx.stroke();
        });
        ctx.setLineDash([]);
        ctx.beginPath();
        let started = false;
        for (let i = start; i < end; i++) {
          const v = calcs.rsi14[i];
          if (v == null) { started = false; continue; }
          const x = xOf(i), y = yR(clamp(v, 0, 100));
          if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = C.bb;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = C.muted;
        ctx.textAlign = 'left';
        ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
        ctx.fillText('RSI 14 · 70 / 30', plotX + 6, top + 9);
        const rv = calcs.rsi14[n - 1];
        if (rv != null) {
          ctx.textAlign = 'left';
          ctx.fillStyle = C.muted;
          ctx.fillText(rv.toFixed(1), plotX2 + 6, top + Math.min(hgt / 2, Math.max(8, yR(rv))));
        }
      }

      /* MACD pane */
      if (macdOn) {
        const top = macdTop, hgt = macdH;
        let maxAbs = 0;
        for (let i = start; i < end; i++) {
          const m = calcs.macd.macd[i], sg = calcs.macd.signal[i], hs = calcs.macd.hist[i];
          [m, sg, hs].forEach((v) => { if (v != null) maxAbs = Math.max(maxAbs, Math.abs(v)); });
        }
        if (maxAbs <= 0) maxAbs = 1;
        const yM = (v) => top + (0.5 - (v / maxAbs) * 0.46) * hgt;
        const zeroY = Math.round(yM(0)) + 0.5;
        ctx.strokeStyle = C.grid;
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(plotX, zeroY); ctx.lineTo(plotX2, zeroY); ctx.stroke();
        const bw = Math.max(1, Math.min(cw * 0.5, 8));
        for (let i = start; i < end; i++) {
          const hval = calcs.macd.hist[i];
          if (hval == null) continue;
          const y = yM(hval);
          ctx.fillStyle = hval >= 0 ? C.volUp : C.volDown;
          ctx.fillRect(xOf(i) - bw / 2, Math.min(zeroY, y), bw, Math.max(1, Math.abs(y - zeroY)));
        }
        const drawLine = (arr, color) => {
          ctx.beginPath();
          let started = false;
          for (let i = start; i < end; i++) {
            const v = arr[i];
            if (v == null) { started = false; continue; }
            const x = xOf(i), y = yM(v);
            if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = color;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        };
        drawLine(calcs.macd.macd, C.ema);
        drawLine(calcs.macd.signal, C.sma);
        ctx.fillStyle = C.muted;
        ctx.textAlign = 'left';
        ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
        ctx.fillText('MACD 12, 26, 9', plotX + 6, top + 9);
      }

      /* crosshair */
      if (state.hover && state.hover.inside) {
        const hx = xOf(clamp(state.hover.idx, start, end - 1));
        const hy = clamp(state.hover.y, mainTop, mainBottom);
        ctx.strokeStyle = C.cross;
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(Math.round(hx) + 0.5, plotTop); ctx.lineTo(Math.round(hx) + 0.5, plotBottom); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(plotX, Math.round(hy) + 0.5); ctx.lineTo(plotX2, Math.round(hy) + 0.5); ctx.stroke();
        ctx.setLineDash([]);
        wrap.dataset.hover = String(state.hover.idx);
      } else if (wrap.dataset.hover) {
        delete wrap.dataset.hover;
      }

      ctx.restore();

      /* axis price tags (after clip) */
      const lastTag = fmtPrice(lastC.c);
      ctx.font = '11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
      const tagW = axisW - 4;
      const tagH = 16;
      const tagY = clamp(lastY - tagH / 2, mainTop, mainBottom - tagH);
      ctx.fillStyle = lastC.c >= lastC.o ? C.up : C.down;
      roundRect(ctx, plotX2 + 3, tagY, tagW, tagH, 4);
      ctx.fill();
      ctx.fillStyle = '#04130D';
      ctx.textAlign = 'left';
      ctx.fillText(lastTag, plotX2 + 7, tagY + tagH / 2 + 0.5);

      if (state.hover && state.hover.inside) {
        const hp = minP + ((mainBottom - clamp(state.hover.y, mainTop, mainBottom)) / mainH) * (maxP - minP);
        ctx.fillStyle = C.tagBg;
        const htagY = clamp(state.hover.y - tagH / 2, mainTop, mainBottom - tagH);
        roundRect(ctx, plotX2 + 3, htagY, tagW, tagH, 4);
        ctx.fill();
        ctx.fillStyle = C.tagText;
        ctx.fillText(fmtPrice(hp), plotX2 + 7, htagY + tagH / 2 + 0.5);
        const hTime = fmtAxisTime(candles[clamp(state.hover.idx, 0, n - 1)].t, state.tf);
        const tw = ctx.measureText(hTime).width + 12;
        const tx = clamp(xOf(clamp(state.hover.idx, start, end - 1)) - tw / 2, plotX, plotX2 - tw);
        ctx.fillStyle = C.tagBg;
        roundRect(ctx, tx, plotBottom + 1, tw, timeH - 3, 4);
        ctx.fill();
        ctx.fillStyle = C.tagText;
        ctx.textAlign = 'center';
        ctx.fillText(hTime, tx + tw / 2, plotBottom + timeH / 2);
      }

      canvas.dataset.rendered = 'true';
      canvas.dataset.candles = String(n);
      canvas.dataset.visible = `${start}-${end}`;
    }

    function drawDrawings(ctx2, C, xOf, yOf, start, end) {
      const list = state.drawings.slice();
      if (drag && drag.kind === 'new' && drag.preview) list.push(drag.preview);
      const FIB = [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1];
      for (const d of list) {
        const selected = d.id != null && d.id === state.selected;
        const col = selected ? C.line : (d.color || '#7C9CFF');
        const xA = xOf(timeToIndex(d.a.t));
        const yA = yOf(d.a.p);
        const xB = d.b ? xOf(timeToIndex(d.b.t)) : xA;
        const yB = d.b ? yOf(d.b.p) : yA;
        ctx2.save();
        if (d.type === 'trend') {
          ctx2.strokeStyle = col;
          ctx2.lineWidth = selected ? 2.4 : 1.7;
          ctx2.beginPath(); ctx2.moveTo(xA, yA); ctx2.lineTo(xB, yB); ctx2.stroke();
          if (selected) {
            [ [xA, yA], [xB, yB] ].forEach(([px, py]) => {
              ctx2.fillStyle = C.bg; ctx2.strokeStyle = col; ctx2.lineWidth = 2;
              ctx2.beginPath(); ctx2.arc(px, py, 4.5, 0, Math.PI * 2); ctx2.fill(); ctx2.stroke();
            });
          }
        } else if (d.type === 'hline') {
          const y = yOf(d.a.p);
          ctx2.strokeStyle = selected ? C.line : col;
          ctx2.lineWidth = selected ? 2.2 : 1.6;
          ctx2.setLineDash([8, 4]);
          ctx2.beginPath(); ctx2.moveTo(xA !== null ? Math.min(xA, xOf(state.geom.start)) : 0, y); ctx2.lineTo(xOf(state.geom.end - 1), y); ctx2.stroke();
          ctx2.setLineDash([]);
          const text = fmtPrice(d.a.p);
          const tw = ctx2.measureText(text).width + 10;
          ctx2.fillStyle = selected ? C.line : col;
          ctx2.fillRect(xOf(state.geom.end - 1) - tw - 4, y - 15, tw, 14);
          ctx2.fillStyle = C.bg;
          ctx2.textAlign = 'left';
          ctx2.fillText(text, xOf(state.geom.end - 1) - tw + 1, y - 8);
          if (selected) {
            ctx2.fillStyle = C.bg; ctx2.strokeStyle = col; ctx2.lineWidth = 2;
            ctx2.beginPath(); ctx2.arc(xA, y, 4.5, 0, Math.PI * 2); ctx2.fill(); ctx2.stroke();
          }
        } else if (d.type === 'fib') {
          const lo = Math.min(xA, xB), hiC = Math.max(xA, xB);
          ctx2.font = '10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
          ctx2.strokeStyle = selected ? C.line : col;
          ctx2.lineWidth = 1;
          FIB.forEach((lvl, idx) => {
            const p = d.a.p + (d.b.p - d.a.p) * lvl;
            const y = yOf(p);
            ctx2.strokeStyle = selected ? C.line : idx === 0 || idx === FIB.length - 1 ? col : 'rgba(124,156,255,.75)';
            ctx2.setLineDash(idx === 0 || idx === FIB.length - 1 ? [] : [4, 3]);
            ctx2.beginPath(); ctx2.moveTo(lo, y); ctx2.lineTo(hiC, y); ctx2.stroke();
            ctx2.setLineDash([]);
            ctx2.fillStyle = selected ? C.line : col;
            ctx2.textAlign = 'left';
            const label = `${lvl} (${fmtPrice(p)})`;
            const tx = lo + 4;
            ctx2.fillStyle = C.bg;
            ctx2.fillRect(tx - 2, y - 7, ctx2.measureText(label).width + 6, 12);
            ctx2.fillStyle = selected ? C.line : col;
            ctx2.fillText(label, tx + 1, y);
          });
          ctx2.strokeStyle = selected ? C.line : 'rgba(124,156,255,.6)';
          ctx2.setLineDash([3, 3]);
          ctx2.beginPath(); ctx2.moveTo(xA, yA); ctx2.lineTo(xB, yB); ctx2.stroke();
          ctx2.setLineDash([]);
          if (selected) {
            [ [xA, yA], [xB, yB] ].forEach(([px, py]) => {
              ctx2.fillStyle = C.bg; ctx2.strokeStyle = col; ctx2.lineWidth = 2;
              ctx2.beginPath(); ctx2.arc(px, py, 4.5, 0, Math.PI * 2); ctx2.fill(); ctx2.stroke();
            });
          }
        }
        ctx2.restore();
      }
    }

    /* ---------------- pointer interaction ---------------- */
    const localPoint = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const priceFromY = (y) => {
      const g = state.geom;
      return g.minP + ((g.mainBottom - clamp(y, g.mainTop, g.mainBottom)) / g.mainH) * (g.maxP - g.minP);
    };
    const anchorFromPoint = (pt) => {
      const g = state.geom;
      const n = state.candles.length;
      const idxF = g.start + (pt.x - g.plotX) / g.cw - 0.5;
      const idx = clamp(Math.round(idxF), 0, n - 1);
      return { t: state.candles[idx].t, p: priceFromY(pt.y) };
    };
    const distToSegment = (px, py, x1, y1, x2, y2) => {
      const dx = x2 - x1, dy = y2 - y1;
      const len2 = dx * dx + dy * dy;
      let t = len2 ? ((px - x1) * dx + (py - y1) * dy) / len2 : 0;
      t = clamp(t, 0, 1);
      const cx = x1 + t * dx, cy = y1 + t * dy;
      return Math.hypot(px - cx, py - cy);
    };
    const hitTest = (pt) => {
      const g = state.geom;
      if (!g) return null;
      for (let k = state.drawings.length - 1; k >= 0; k--) {
        const d = state.drawings[k];
        const xA = g.plotX + (timeToIndex(d.a.t) - g.start + 0.5) * g.cw;
        const yA = g.mainTop + ((g.maxP - d.a.p) / (g.maxP - g.minP)) * g.mainH;
        if (Math.hypot(pt.x - xA, pt.y - yA) <= 8) return { d, handle: 'a' };
        if (d.b) {
          const xB = g.plotX + (timeToIndex(d.b.t) - g.start + 0.5) * g.cw;
          const yB = g.mainTop + ((g.maxP - d.b.p) / (g.maxP - g.minP)) * g.mainH;
          if (Math.hypot(pt.x - xB, pt.y - yB) <= 8) return { d, handle: 'b' };
        }
        if (d.type === 'hline') {
          if (Math.abs(pt.y - yA) <= 6 && pt.x >= g.plotX && pt.x <= g.plotX2) return { d, handle: 'line', y0: yA };
        } else if (d.type === 'trend' && d.b) {
          const xB = g.plotX + (timeToIndex(d.b.t) - g.start + 0.5) * g.cw;
          const yB = g.mainTop + ((g.maxP - d.b.p) / (g.maxP - g.minP)) * g.mainH;
          if (distToSegment(pt.x, pt.y, xA, yA, xB, yB) <= 6) return { d, handle: 'line' };
        } else if (d.type === 'fib' && d.b) {
          const xB = g.plotX + (timeToIndex(d.b.t) - g.start + 0.5) * g.cw;
          const yB = g.mainTop + ((g.maxP - d.b.p) / (g.maxP - g.minP)) * g.mainH;
          if (distToSegment(pt.x, pt.y, xA, yA, xB, yB) <= 8) return { d, handle: 'line' };
        }
      }
      return null;
    };
    const setHover = (pt) => {
      const g = state.geom;
      if (!g || !state.candles.length) return;
      const inside = pt.x >= g.plotX && pt.x <= g.plotX2 && pt.y >= g.plotTop && pt.y <= g.plotBottom;
      if (!inside) { state.hover = null; tipEl.hidden = true; draw(); refreshLegend(); return; }
      const n = state.candles.length;
      const idx = clamp(Math.floor(g.start + (pt.x - g.plotX) / g.cw), 0, n - 1);
      state.hover = { x: pt.x, y: pt.y, idx, inside: true };
      const c = state.candles[idx];
      const prev = idx > 0 ? state.candles[idx - 1].c : c.o;
      const chg = ((c.c - prev) / prev) * 100;
      tipEl.hidden = false;
      tipEl.innerHTML = `<div><b>${fmtFullTime(c.t)}</b></div>
        <div>O <b>${fmtPrice(c.o)}</b> · H <b>${fmtPrice(c.h)}</b></div>
        <div>L <b>${fmtPrice(c.l)}</b> · C <b>${fmtPrice(c.c)}</b></div>
        <div>Chg <b class="${chg >= 0 ? 'up' : 'down'}">${fmtPct(chg)}</b> · Vol <b>${fmtVolume(c.v)}</b></div>`;
      const box = chartEl.getBoundingClientRect();
      const tipW = 168, tipH = 82;
      let tx = pt.x + 14, ty = pt.y + 14;
      if (tx + tipW > box.width) tx = pt.x - tipW - 12;
      if (ty + tipH > box.height) ty = pt.y - tipH - 12;
      tipEl.style.left = Math.max(6, tx) + 'px';
      tipEl.style.top = Math.max(6, ty) + 'px';
      draw();
      refreshLegend();
    };

    canvas.addEventListener('pointerdown', (e) => {
      if (!state.geom || !state.candles.length) return;
      canvas.focus({ preventScroll: true });
      pointerMap.set(e.pointerId, localPoint(e));
      if (pointerMap.size === 2) {
        const pts = [...pointerMap.values()];
        pinch = { dist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y), count: state.view.count };
        drag = null;
        return;
      }
      const pt = localPoint(e);
      canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
      if (state.drawMode !== 'cursor') {
        const a = anchorFromPoint(pt);
        const color = state.drawMode === 'trend' ? '#7C9CFF' : state.drawMode === 'hline' ? '#F5B841' : '#B98CFF';
        const preview = state.drawMode === 'hline'
          ? { id: null, type: 'hline', a, b: null, color }
          : { id: null, type: state.drawMode, a, b: { t: a.t, p: a.p }, color };
        drag = { kind: 'new', start: pt, preview, id: state.drawMode + '-' + Date.now().toString(36) + '-' + Math.floor(Math.random() * 1e4) };
        draw();
        return;
      }
      const hit = hitTest(pt);
      if (hit) {
        state.selected = hit.d.id;
        drag = { kind: 'handle', d: hit.d, handle: hit.handle, start: pt, origA: Object.assign({}, hit.d.a), origB: hit.d.b ? Object.assign({}, hit.d.b) : null, origYOffset: hit.y0 != null ? pt.y - hit.y0 : null };
        draw();
        return;
      }
      state.selected = null;
      drag = { kind: 'pan', start: pt, startOffset: state.view.offset };
      canvas.style.cursor = 'grabbing';
      draw();
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!state.geom) return;
      const pt = localPoint(e);
      if (pointerMap.has(e.pointerId)) pointerMap.set(e.pointerId, pt);
      if (pointerMap.size === 2 && pinch) {
        const pts = [...pointerMap.values()];
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        const n = state.candles.length;
        const newCount = clamp(Math.round(pinch.count * (pinch.dist / Math.max(10, dist))), 12, Math.min(MAX_CANDLES, n));
        const midX = (pts[0].x + pts[1].x) / 2;
        zipZoom(pt ? midX : pt, newCount);
        pinch.count = newCount;
        pinch.dist = dist;
        return;
      }
      if (!drag) { setHover(pt); return; }
      if (drag.kind === 'pan') {
        const g = state.geom;
        const n = state.candles.length;
        const dx = pt.x - drag.start.x;
        const delta = Math.round(dx / g.cw);
        const maxOff = Math.max(0, n - state.view.count);
        state.view.offset = clamp(drag.startOffset + delta, 0, maxOff);
        draw();
        refreshLegend();
      } else if (drag.kind === 'new') {
        const a = anchorFromPoint(pt);
        if (drag.preview.type === 'hline') {
          drag.preview.a = a;
        } else {
          drag.preview.b = a;
        }
        draw();
      } else if (drag.kind === 'handle') {
        const d = drag.d;
        const g = state.geom;
        if (drag.handle === 'a') {
          d.a = anchorFromPoint(pt);
          if (d.type === 'hline' && drag.origB) d.b = null;
        } else if (drag.handle === 'b') {
          d.b = anchorFromPoint(pt);
        } else if (drag.handle === 'line') {
          const idxDelta = Math.round((pt.x - drag.start.x) / g.cw);
          const priceDelta = priceFromY(pt.y) - priceFromY(drag.start.y);
          const n = state.candles.length;
          const shift = (anchor) => {
            const idx = clamp(timeToIndex(anchor.t) + idxDelta, 0, n - 1);
            return { t: state.candles[idx].t, p: anchor.p + priceDelta };
          };
          d.a = shift(drag.origA);
          if (drag.origB) d.b = shift(drag.origB);
        }
        draw();
      }
    });
    const endPointer = (e) => {
      pointerMap.delete(e.pointerId);
      if (pointerMap.size < 2) { pinch = null; }
      if (!drag) return;
      const pt = localPoint(e);
      if (drag.kind === 'new') {
        const preview = drag.preview;
        const moved = Math.hypot(pt.x - drag.start.x, pt.y - drag.start.y);
        if (preview.type === 'hline' || moved > 5) {
          if (preview.type !== 'hline') preview.b = anchorFromPoint(pt);
          preview.id = drag.id;
          state.drawings.push(preview);
          state.selected = preview.id;
          persistDrawings();
          setDrawMode('cursor');
        } else {
          draw();
        }
      } else if (drag.kind === 'handle') {
        persistDrawings();
      } else if (drag.kind === 'pan') {
        canvas.style.cursor = 'crosshair';
      }
      drag = null;
      draw();
    };
    canvas.addEventListener('pointerup', endPointer);
    canvas.addEventListener('pointercancel', endPointer);
    canvas.addEventListener('pointerleave', () => {
      if (!drag) { state.hover = null; tipEl.hidden = true; draw(); refreshLegend(); }
    });
    canvas.addEventListener('wheel', (e) => {
      if (!state.geom || !state.candles.length) return;
      e.preventDefault();
      const pt = localPoint(e);
      const g = state.geom;
      const n = state.candles.length;
      const frac = clamp((pt.x - g.plotX) / g.plotW, 0, 1);
      const cursorIdx = g.start + frac * (g.end - g.start);
      const factor = e.deltaY > 0 ? 1.16 : 1 / 1.16;
      const newCount = clamp(Math.round(state.view.count * factor), 12, Math.min(MAX_CANDLES, n));
      const newStart = clamp(Math.round(cursorIdx - frac * newCount), 0, Math.max(0, n - newCount));
      state.view.count = newCount;
      state.view.offset = Math.max(0, n - newCount - newStart);
      draw();
      refreshLegend();
    }, { passive: false });
    function zipZoom(x, newCount) {
      const g = state.geom;
      if (!g) return;
      const n = state.candles.length;
      const frac = clamp((x - g.plotX) / g.plotW, 0, 1);
      const cursorIdx = g.start + frac * (g.end - g.start);
      const newStart = clamp(Math.round(cursorIdx - frac * newCount), 0, Math.max(0, n - newCount));
      state.view.count = newCount;
      state.view.offset = Math.max(0, n - newCount - newStart);
      draw();
      refreshLegend();
    }
    canvas.addEventListener('dblclick', () => resetView());
    canvas.addEventListener('keydown', (e) => {
      if (!state.candles.length) return;
      const n = state.candles.length;
      const pan = (dir) => {
        const step = Math.max(1, Math.round(state.view.count * 0.1));
        const maxOff = Math.max(0, n - state.view.count);
        state.view.offset = clamp(state.view.offset + dir * step, 0, maxOff);
        draw(); refreshLegend();
      };
      const zoom = (dir) => {
        const newCount = clamp(Math.round(state.view.count * (dir > 0 ? 0.85 : 1.18)), 12, Math.min(MAX_CANDLES, n));
        zipZoom(state.geom.plotX + state.geom.plotW / 2, newCount);
      };
      if (e.key === 'ArrowLeft') { e.preventDefault(); pan(1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); pan(-1); }
      else if (e.key === '+' || e.key === '=') { e.preventDefault(); zoom(1); }
      else if (e.key === '-' || e.key === '_') { e.preventDefault(); zoom(-1); }
      else if (e.key === 'Home') { e.preventDefault(); resetView(); }
      else if (e.key === 'Escape') { setDrawMode('cursor'); drag = null; draw(); }
      else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); deleteSelected(); }
    });
    function resetView() {
      const n = state.candles.length;
      state.view.count = Math.min(140, Math.max(20, n));
      state.view.offset = 0;
      draw();
      refreshLegend();
    }

    /* ---------------- action wiring ---------------- */
    exportBtn.addEventListener('click', () => {
      if (!state.candles.length) { N.toast('No data to export'); return; }
      const name = (state.csvMode ? 'imported' : state.symbol.toLowerCase()) + '-' + state.tf + '.csv';
      N.downloadText(candlesToCsv(state.candles), name, 'text/csv;charset=utf-8');
      N.toast('CSV exported');
    });
    resetBtn.addEventListener('click', resetView);
    refreshBtn.addEventListener('click', () => {
      if (state.csvMode) {
        showCsvMessage('CSV data is static — select a symbol above to reload live market data.', '');
        return;
      }
      selectSymbol(state.symbol, state.tf, { force: true });
    });
    symbolSelect.addEventListener('change', () => {
      const val = symbolSelect.value;
      if (val === 'CSV') {
        if (state.csvMode) return;
        symbolSelect.value = state.csvMode ? 'CSV' : state.symbol;
        return;
      }
      if (val && symMeta(val)) selectSymbol(val, state.tf);
    });

    loadCsvBtn.addEventListener('click', () => {
      try {
        const candles = parseImportText(csvArea.value);
        loadCsvData(candles);
      } catch (err) {
        showCsvMessage(err && err.message ? err.message : 'Could not read that data.', 'error');
      }
    });
    clearCsvBtn.addEventListener('click', () => {
      if (!state.csvMode) {
        csvArea.value = '';
        showCsvMessage('', '');
        return;
      }
      csvOpt.hidden = true;
      symbolSelect.value = state.symbol;
      csvArea.value = '';
      showCsvMessage('', '');
      selectSymbol(watchlist[0] || 'BTCUSDT', state.tf);
    });
    loadFileBtn.addEventListener('click', () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) { showCsvMessage('Choose a CSV or JSON file first.', 'error'); return; }
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const candles = parseImportText(String(reader.result || ''));
          csvArea.value = String(reader.result || '').slice(0, 20000);
          loadCsvData(candles);
        } catch (err) {
          showCsvMessage(err && err.message ? err.message : 'Could not read that file.', 'error');
        }
      };
      reader.onerror = () => showCsvMessage('The file could not be read.', 'error');
      reader.readAsText(file);
    });
    fileInput.addEventListener('change', () => {
      if (fileInput.files && fileInput.files[0]) loadFileBtn.focus();
    });

    function loadCsvData(candles) {
      loadToken++;
      state.csvMode = true;
      csvOpt.hidden = false;
      symbolSelect.value = 'CSV';
      state.tf = state.tf || '1h';
      applyData(candles, { kind: 'csv', label: `CSV data · ${candles.length} candles`, notice: '' });
      showCsvMessage(`Loaded ${candles.length} candles from your data. Drag to pan, scroll or pinch to zoom.`, 'ok');
      importEl.open = false;
      N.toast(`CSV loaded — ${candles.length} candles`);
    }

    async function selectSymbol(sym, tfId, opts) {
      if (!symMeta(sym)) return;
      state.symbol = sym;
      state.tf = tfId;
      state.csvMode = false;
      csvOpt.hidden = true;
      symbolSelect.value = sym;
      renderTfButtons();
      renderWatchlist();
      const tf = tfMeta(tfId);
      const token = ++loadToken;
      const force = opts && opts.force;
      const cached = force ? null : readCached(sym, tfId);
      if (cached) {
        applyData(cached.candles, { kind: 'cache', label: 'Cached data · checking live…', notice: '' });
      } else {
        applyData(demoCandles(sym, tf), { kind: 'demo', label: 'Simulated data · loading live…', notice: '' });
      }
      try {
        const res = await loadLive(sym, tf);
        if (token !== loadToken) return;
        applyData(res.candles, { kind: 'live', label: `${res.source} · live`, notice: '' });
        writeCached(sym, tfId, { candles: res.candles, source: res.source });
      } catch (err) {
        if (token !== loadToken) return;
        if (cached) {
          setSource('cache', `Offline · cached ${cached.source || 'data'}`, 'Live providers could not be reached right now, so cached data is shown. It may be out of date.');
          wrap.dataset.source = 'cache';
        } else {
          setSource('demo', 'Simulated data · APIs unavailable', 'Live market data could not be reached from this network (Binance, KuCoin and CoinGecko were tried). You are seeing simulated demo candles, not real prices. Import a CSV/JSON file for real analysis.');
          wrap.dataset.source = 'demo';
        }
      }
    }

    function readCached(sym, tfId) {
      try {
        const all = readStore(STORE.cache, {});
        const e = all[sym + ':' + tfId];
        if (e && Array.isArray(e.candles) && e.candles.length >= 2) {
          return { candles: e.candles, source: e.source || '' };
        }
      } catch (err) { /* ignore */ }
      return null;
    }
    function writeCached(sym, tfId, data) {
      try {
        const all = readStore(STORE.cache, {});
        all[sym + ':' + tfId] = { candles: data.candles.slice(-300), source: data.source, savedAt: Date.now() };
        const keys = Object.keys(all).sort((a, b) => (all[b].savedAt || 0) - (all[a].savedAt || 0));
        keys.slice(6).forEach((k) => delete all[k]);
        writeStore(STORE.cache, all);
      } catch (err) { /* storage full */ }
    }

    let refreshTimer = null;
    async function silentRefresh() {
      if (state.csvMode || state.loading || document.visibilityState === 'hidden') return;
      const sym = state.symbol, tfId = state.tf;
      const token = loadToken;
      try {
        const res = await loadLive(sym, tfMeta(tfId));
        if (token !== loadToken || state.csvMode || state.symbol !== sym || state.tf !== tfId) return;
        applyData(res.candles, { kind: 'live', label: `${res.source} · live`, notice: '' }, { keepView: true });
        writeCached(sym, tfId, { candles: res.candles, source: res.source });
      } catch (err) { /* keep current data */ }
    }

    /* ---------------- observers + init ---------------- */
    if (window.ResizeObserver) {
      let raf = 0;
      new ResizeObserver(() => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => draw());
      }).observe(chartEl);
    } else {
      window.addEventListener('resize', draw);
    }
    try {
      new MutationObserver(() => draw()).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    } catch (err) { /* ignore */ }

    renderWatchlist();
    selectSymbol(state.symbol, state.tf);
    updateQuotes();
    refreshTimer = setInterval(() => { silentRefresh(); }, 45000);
    let quoteTicks = 0;
    setInterval(() => { quoteTicks++; if (document.visibilityState !== 'hidden' && quoteTicks % 2 === 0) updateQuotes(); }, 30000);

    mount.__chartCleanup = () => { if (refreshTimer) clearInterval(refreshTimer); };
  });
})();
