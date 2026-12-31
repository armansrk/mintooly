export default {
  'technical-analysis-chart': {
    intro:
      'Technical Analysis Chart turns a browser tab into a candlestick charting desk without installing a trading platform or embedding a third-party widget. The chart is rendered on a single HTML canvas by ToolkitSmith’s own code: candlesticks, volume bars, moving averages, Bollinger Bands, RSI, MACD, support and resistance levels, trend lines, horizontal price levels and Fibonacci retracements. Data comes from three public crypto APIs tried in order (Binance, KuCoin, then CoinGecko), so if one is blocked or rate-limited the next source takes over. When every live source is unreachable — for example on a filtered network — the chart falls back to a clearly labelled simulated series and you can import your own CSV or JSON file for real OHLC data. An automatic summary under the chart reads the visible candles and describes the short-term trend, RSI, MACD momentum and the nearest support and resistance levels in plain English.',
    bullets: [
      'Custom canvas candlestick chart with six timeframes (1m, 5m, 15m, 1H, 4H, 1D), mouse or touch pan, wheel or pinch zoom and a crosshair with an OHLCV tooltip.',
      'Indicators: SMA(20), EMA(50), Bollinger Bands(20, 2), Volume, RSI(14), MACD(12, 26, 9) and automatic support/resistance levels, each toggled from the toolbar.',
      'Drawing tools: trend lines, horizontal price levels and Fibonacci retracements (0, 0.236, 0.382, 0.5, 0.618, 0.786, 1) stored per symbol and timeframe in your browser.',
      'Live data with multi-source fallback: Binance → KuCoin → CoinGecko; the source badge always tells you what you are looking at, and an offline cache keeps the last series.',
      'Watchlist of several symbols with 24-hour price and change, plus CSV/JSON import (file or paste) for stocks, indices, Forex or any OHLC data you have.',
      'Auto analysis panel with trend, RSI, MACD, support and resistance — clearly labelled as educational information, not investment advice.',
    ],
    steps: [
      'Pick a symbol from the watchlist or the Symbol menu, then choose a timeframe with the 1m, 5m, 15m, 1H, 4H or 1D buttons. The chart draws immediately with cached or simulated data while the live request runs.',
      'Check the source badge at the top right: “Binance · live”, “KuCoin · live” or “CoinGecko · live” means real prices; “Simulated data” means every live API was unreachable.',
      'Turn indicators on or off with the SMA, EMA, BB, Volume, RSI, MACD and S/R buttons. Values for the latest candle appear in the legend under the chart, and follow the crosshair as you move over candles.',
      'Drag the chart to pan, scroll or pinch to zoom, and press Reset view (or double-click) to return to the latest candles. The crosshair shows the date, open, high, low, close, change and volume for the candle under the pointer.',
      'To draw, choose Trend, Level or Fib and drag on the chart. Click a drawing to select it, drag its handles to adjust, and press Delete (or the Delete button) to remove it; Clear removes every drawing on the current symbol and timeframe.',
      'Have your own data? Open “Import CSV / JSON data”, paste rows such as date,open,high,low,close,volume or upload a file, then press Load pasted data. Use Export CSV to download the candles currently on screen.',
    ],
    example:
      'A trader wants to check a swing setup on the 4H Bitcoin chart without opening an exchange account. The page opens, draws immediately from cached or demo candles, and a moment later the badge switches to Binance · live. They toggle SMA and RSI, see RSI near 62 in the legend, draw a trend line from the last higher low and a Fibonacci retracement across the previous impulse move. The auto-analysis box reads “Short-term uptrend… nearest resistance 101,240 (1.8% above) and nearest support 97,850 (1.6% below)”. Finally they open the CSV importer to plot a stock exported from their broker with the same indicators and drawing tools — nothing leaves the browser.',
    tips: [
      'Indicators use the classic defaults: SMA 20, EMA 50, Bollinger 20 with 2 standard deviations, RSI 14 and MACD 12/26/9. A single candle’s value is less useful than its direction: watch whether RSI is rising or falling and whether the MACD histogram is growing or shrinking.',
      'RSI above 70 is conventionally called overbought and below 30 oversold, but strong trends can keep RSI pinned for a long time — combine it with price structure instead of trading the level alone.',
      'Support and resistance lines come from recent swing pivots (fractal highs and lows). Fewer than five visible pivots or a very short series makes the automatic levels less reliable.',
      'For imported CSV data, use consistent candle spacing and timestamps. Rows are sorted by time and duplicates keep the last value, so exports from different sessions can be merged safely.',
      'The demo series is deterministic pseudo-random data for previewing the interface only. Never base a decision on simulated candles.',
    ],
    privacy: [
      'All charting, indicator maths, drawing and CSV parsing run in your browser. Your CSV/JSON files are read locally with FileReader and never uploaded.',
      'Live prices are requested directly from public market-data APIs (Binance, KuCoin, CoinGecko) from your browser; ToolkitSmith does not proxy or store them.',
      'Watchlist, drawings and a small price cache are stored in localStorage on your device only. Clear the drawings with the Clear button or delete site data to remove them.',
      'The technical analysis summary is generated locally by fixed rules and is not personalised advice. It may be wrong or out of date.',
    ],
    faqs: [
      [
        'Is this chart built with TradingView or another third-party widget?',
        'No. The chart is drawn from scratch on an HTML canvas by ToolkitSmith’s own JavaScript — no iframe, no embedded widget and no third-party chart library or watermark. That keeps the page fast, private and free of external branding.',
      ],
      [
        'The live chart says “Simulated data” — why?',
        'The tool tries Binance, then KuCoin, then CoinGecko directly from your browser. If all three are blocked by your network, rate-limited or offline, it shows a deterministic simulated series so every feature remains testable, and labels it clearly. You can still import a CSV or JSON file of real prices, or retry with the Refresh button.',
      ],
      [
        'Which symbols and timeframes are available live?',
        'Live mode covers twelve popular crypto pairs against USDT — BTC, ETH, BNB, SOL, XRP, ADA, DOGE, LINK, AVAX, DOT, LTC and TON — on 1m, 5m, 15m, 1H, 4H and 1D timeframes. Any other market can be charted by importing CSV or JSON data.',
      ],
      [
        'What format should my CSV use?',
        'One candle per row with a date/time column and open, high, low, close and (optionally) volume: for example date,open,high,low,close,volume. Comma, semicolon, tab and pipe separators are detected automatically, the header row is optional, and timestamps can be ISO dates or Unix seconds/milliseconds. JSON arrays of objects or arrays with the same fields work too.',
      ],
      [
        'Are the indicators calculated on the visible candles only?',
        'No. Indicators are computed over the whole loaded series (up to 500 candles) so values stay accurate at the left edge of the view. Zooming or panning only changes which part you see, not the indicator values.',
      ],
      [
        'Is the automatic analysis investment advice?',
        'No. It is a plain-English summary of simple technical readings — trend versus the 20-period SMA, RSI(14), the MACD histogram and the nearest support and resistance pivots — produced by fixed rules. It is for education only and does not account for news, fundamentals or your circumstances.',
      ],
      [
        'Does the tool work offline?',
        'After the first visit the page shell and chart engine are cached by the service worker, so the chart opens offline with the simulated series, your saved drawings and imported data. Live prices naturally require an internet connection to the public APIs.',
      ],
    ],
  },
};
