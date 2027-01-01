(function (global) {
  const data = global.ToolkitSmithData;
  if (!data) return;
  const T = (slug, title, cat, engine, params, desc, keywords) => ({ slug, title, cat, engine, params: params || {}, desc, keywords: keywords || '' });
  data.categories.push({
    id: 'finance',
    slug: 'finance-tools',
    name: 'Finance & Crypto',
    icon: 'finance',
    blurb: 'Inflation, crypto profit and loss, position sizing, RSI, moving averages and liquidation prices — checked in your browser.'
  });
  data.tools.push(
    T('inflation-calculator', 'Inflation Calculator', 'finance', 'inflationCalculator', {},
      'See what an amount becomes after years of inflation, with the total change and purchasing-power loss. Negative years give the equivalent past value. Runs in your browser.',
      'inflation calculator, purchasing power, future value, inflation rate'),
    T('crypto-profit-calculator', 'Crypto Profit Calculator', 'finance', 'cryptoProfit', {},
      'Work out crypto net profit after buy and sell fees, ROI, total fees paid and the break-even sell price. Everything is calculated in your browser.',
      'crypto profit calculator, bitcoin profit, ROI, trading fees, break-even price'),
    T('position-size-calculator', 'Position Size Calculator', 'finance', 'positionSize', {},
      'Size a long or short trade from your account balance, risk percentage, entry price and stop-loss, with position value and required margin. Runs in your browser.',
      'position size calculator, risk per trade, stop loss, trading position, leverage'),
    T('rsi-calculator', 'RSI Calculator', 'finance', 'rsiCalc', {},
      'Calculate Wilder’s Relative Strength Index from a list of prices and see whether the latest reading is overbought, oversold or neutral. Runs in your browser.',
      'rsi calculator, relative strength index, wilder rsi, overbought oversold, momentum indicator'),
    T('moving-average-calculator', 'Moving Average Calculator', 'finance', 'movingAverage', {},
      'Compute the latest SMA or EMA from a list of prices, see how far the latest price sits from it and list the recent values. Runs in your browser.',
      'moving average calculator, sma, ema, simple moving average, exponential moving average'),
    T('liquidation-price-calculator', 'Futures Liquidation Price Calculator', 'finance', 'liquidationPrice', {},
      'Estimate the isolated-margin liquidation price for a long or short futures position, plus distance to liquidation and initial margin. Runs in your browser.',
      'liquidation price calculator, futures liquidation, leverage, isolated margin, maintenance margin'),
    T('dividend-yield-calculator', 'Dividend Yield Calculator', 'finance', 'dividendYield', {},
      'Calculate dividend yield, annual, quarterly and monthly income and yield on cost from share price, dividend per share and share count. Runs in your browser.',
      'dividend yield calculator, dividend income, yield on cost, annual dividend, stocks')
  );
})(typeof window !== 'undefined' ? window : globalThis);
