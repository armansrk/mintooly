export default {
  'inflation-calculator': {
    intro:
      'This calculator compounds an amount forward or backward using a constant annual inflation rate. It multiplies the amount by (1 + rate ÷ 100) raised to the number of years, so 1000 at 3% for 10 years becomes 1000 × 1.03^10 = 1,343.92. A positive number of years answers “what will this much money buy later?”, while a negative number of years divides by the same factor and answers “what was the equivalent amount in the past?”. The result panel leads with the equivalent value, then shows the total percentage change and the purchasing-power loss, which is 1 − 1 ÷ factor expressed as a percentage: the share of today’s buying power that inflation removes over the period. The rate is a single constant figure, so the tool assumes steady inflation rather than year-by-year changes.',
    bullets: [
      'Equivalent value = amount × (1 + annual rate ÷ 100)^years, with the years field accepting negative numbers for past values.',
      'Total change shows the factor as a percentage, for example 1.03^10 becomes +34.39%.',
      'Purchasing-power loss reports 1 − 1 ÷ factor as a percentage, so you see how much the same nominal sum loses in real terms.',
      'Defaults are 1000, 3% and 10 years, so the page opens with a worked example instead of empty fields.',
      'A rate of −100% or below is rejected because the compounding base would be zero or negative.',
    ],
    steps: [
      'Type the starting amount into Amount; the default is 1000 and no currency symbol is assumed.',
      'Enter the average yearly rate in Annual inflation rate (%), for example 3 for three percent.',
      'Type the number of Years; enter a negative value such as -10 to work out the equivalent amount ten years ago.',
      'Read the large figure: it is the equivalent future or past value.',
      'Check Total change for the overall percentage movement and Purchasing-power loss for the real-terms erosion.',
      'Adjust the rate or the years to compare scenarios — every field recalculates the panel as you type.',
    ],
    example:
      'With the defaults — 1000, a 3% annual rate and 10 years — the panel returns 1,343.92 as the equivalent value. Total change is 34.39% and the purchasing-power loss is 25.59%, which means 1000 today buys only what 744.09 bought a decade earlier. Typing -10 into Years flips the calculation: the equivalent past value becomes 744.09, the total change is -25.59% and the purchasing-power loss shows -34.39% because the older amount had more buying power. Raising the rate to 5% over the same ten years pushes the equivalent value to 1,628.89.',
    tips: [
      'Inflation rates are annual, so a 2% monthly figure must be converted to roughly 26.8% before it is entered here.',
      'Use the negative years feature to check what a historic salary or price would be worth in today’s money.',
      'For long horizons, try two rates (for example 2% and 5%) to see the realistic range instead of a single point estimate.',
      'Purchasing-power loss is the more honest number for savings: nominal growth can look positive while real value still falls.',
    ],
    privacy: [
      'Every calculation happens in the page itself, so the amount, rate and years you type never leave the device.',
      'Nothing is stored between visits; reloading the page returns the fields to 1000, 3 and 10.',
      'The page keeps working with the network disconnected once the app shell has been cached.',
      'The output is a pure mathematical estimate and does not connect to any bank, index or inflation feed.',
    ],
    faqs: [
      ['How is the equivalent value calculated?', 'The amount is multiplied by (1 + rate ÷ 100) raised to the number of years. For 1000, 3% and 10 years that is 1000 × 1.03^10 = 1,343.916, shown as 1,343.92. Negative years divide by the same factor instead of multiplying.'],
      ['What does purchasing-power loss mean?', 'It is 1 − 1 ÷ factor, shown as a percentage. At 3% for 10 years the factor is 1.3439, so the loss is 25.59%: goods that cost 100.00 today would cost 134.39 in ten years, and 100.00 in ten years buys only 74.41 worth of today’s goods.'],
      ['Why is the loss negative when I enter negative years?', 'A negative loss is a gain. Going backwards in time the factor is below 1, so the past amount bought more than the same figure today; the calculator keeps the sign so the direction of the change stays visible.'],
      ['Can I use a different currency or a monthly rate?', 'Yes to the currency — the tool treats amounts as plain numbers and never adds a symbol. For rates, enter the annual figure only; convert a monthly rate with (1 + monthly)^12 − 1 before typing it in.'],
      ['Does this include taxes, wages or changes in the basket of goods?', 'No. It applies a single constant compound rate to one amount. Real inflation varies month to month and different households buy different baskets, so treat the result as a scenario, not a forecast.'],
    ],
  },

  'crypto-profit-calculator': {
    intro:
      'This calculator turns a coin quantity, buy price, sell price and two percentage fees into the net profit of a completed crypto trade. It first works out the purchase cost (quantity × buy price) and the buy fee on top of it, then the sell proceeds (quantity × sell price) and the sell fee deducted from them. Net profit is sell proceeds minus sell fee minus purchase cost minus buy fee, and ROI divides that figure by the total amount invested including the buy fee. The break-even sell price solves proceeds × (1 − sell fee) = cost × (1 + buy fee), which reduces to buy price × (1 + buy fee ÷ 100) ÷ (1 − sell fee ÷ 100). Everything updates while you type and the result shows what you actually keep after exchange fees, rather than the headline gain.',
    bullets: [
      'Net profit subtracts both fees, so a trade that looks profitable before fees can show a loss here.',
      'ROI is measured against the total invested amount, purchase cost plus the buy fee.',
      'The break-even sell price tells you the exact price at which the trade closes flat.',
      'Buy and sell fees are entered as percentages of the trade value, the way most exchanges quote them.',
      'Default values describe a 0.5 BTC trade bought at 30,000 and sold at 42,000 with 0.1% fees on each side.',
    ],
    steps: [
      'Enter how many coins you traded in Quantity (coins); fractional amounts like 0.5 are fine.',
      'Type the price you paid per coin in Buy price and the price you sold at in Sell price.',
      'Enter the exchange fee for each side in Buy fee (%) and Sell fee (%).',
      'Read the large figure: that is net profit after both fees.',
      'Check the rows for cost including the buy fee, proceeds after the sell fee, total fees, ROI and the break-even sell price.',
      'Change the sell price to see how far the trade can fall before it stops being profitable.',
    ],
    example:
      'Buying 0.5 BTC at 30,000 costs 15,000.00, and a 0.1% buy fee adds 15.00 for a total of 15,015.00 invested. Selling at 42,000 gives 21,000.00 before the sell fee and 20,979.00 after the 21.00 fee. Net profit is 20,979.00 − 15,015.00 = 5,964.00, which is 39.72% ROI on the invested amount, and the two fees total 36.00. The break-even sell price is 30,060.06, which is where the fee-adjusted sale exactly covers the fee-adjusted purchase.',
    tips: [
      'Include every fee you pay, not just the trading fee: some exchanges charge a separate withdrawal or funding fee that you can fold into the sell fee percentage.',
      'Use the break-even price as a sanity check before entering a trade; a tiny fee difference can move it noticeably.',
      'If you bought in several lots, run the calculator once per lot with its own buy price.',
      'ROI uses the invested amount, not the final proceeds, so it stays comparable across different position sizes.',
    ],
    privacy: [
      'The quantity, prices and fees are processed by JavaScript in the tab and are never sent to an exchange or server.',
      'No wallet address, API key or order history is requested, so there is nothing sensitive to leak.',
      'Reloading the page resets the fields to the example values; nothing is saved in storage.',
      'Works offline once loaded, which makes it safe to use on an air-gapped machine.',
    ],
    faqs: [
      ['How are fees applied — to the quantity or to the value?', 'Fees are taken as a percentage of the trade value on each side. The buy fee is cost × fee ÷ 100 and the sell fee is proceeds × fee ÷ 100, which matches the standard percentage fee most exchanges charge.'],
      ['Why is ROI slightly lower than (sell − buy) ÷ buy?', 'Because ROI is divided by the total invested amount, purchase cost plus the buy fee, and net profit already has both fees removed. On the default trade the simple gain is 40.00% while the ROI after fees is 39.72%.'],
      ['How is the break-even sell price derived?', 'Set proceeds × (1 − sell fee) equal to cost × (1 + buy fee) and solve for price: buy price × (1 + buy fee ÷ 100) ÷ (1 − sell fee ÷ 100). For 30,000 with 0.1% on each side that is 30,060.06.'],
      ['Can it handle a losing trade?', 'Yes. When the sell price is below break-even the net profit is shown negative and ROI becomes negative too, which is exactly the information you need to size a stop.'],
      ['Does it account for taxes or network gas fees?', 'No. Only the two percentage fees you enter are applied. Taxes and fixed network fees vary by jurisdiction and chain, so add them to the fee fields or subtract them from the profit yourself.'],
    ],
  },

  'position-size-calculator': {
    intro:
      'Position sizing answers one question: given how much of an account you are willing to lose on a single trade, how many units should you buy? The calculator multiplies the account balance by the risk percentage to get the risk amount, then divides it by the distance between the entry price and the stop-loss price to get the position size in units. The position value is units × entry price, and dividing that by leverage gives the margin the broker or exchange will lock. The direction is inferred from the levels: a stop below the entry is a long trade, a stop above the entry is a short, and entering the same price for both is rejected because the risk per unit would be zero. The distance to the stop is also reported as a percentage of the entry price.',
    bullets: [
      'Risk amount = account balance × risk per trade ÷ 100, the maximum you plan to lose if the stop is hit.',
      'Position size in units = risk amount ÷ |entry price − stop-loss price|.',
      'Direction is detected automatically: a stop below entry sizes a long, a stop above entry sizes a short.',
      'Leverage only changes the margin required, not the risk per trade or the number of units.',
      'A stop-loss price equal to the entry price is rejected instead of returning an infinite position size.',
    ],
    steps: [
      'Enter your total trading capital in Account balance.',
      'Set the percentage you are prepared to lose on this one trade in Risk per trade (%) — one to two percent is a common convention.',
      'Type the Entry price and the Stop-loss price; the side is worked out from which one is higher.',
      'Leave Leverage at 1 for a cash trade, or enter the leverage offered on the instrument to see the margin.',
      'Read the large figure for the number of units, then check Risk amount, Position value, Margin required and Distance to stop.',
      'Adjust the stop to see how a tighter stop increases the position size while keeping the same risk in money terms.',
    ],
    example:
      'An account of 10,000 risking 1% per trade gives a risk amount of 100.00. With an entry at 100 and a stop at 95 the risk per unit is 5, so the position size is 20 units, worth 2,000.00, and the distance to the stop is 5.00%. At 1× leverage the full 2,000.00 must be posted as margin. The same account risking 2% on a short with an entry of 250 and a stop at 280 would size 1,000.00 ÷ 30 = 33.3333 units, worth 8,333.33 with 2,777.78 of margin at 3× leverage and a 12.00% distance to the stop.',
    tips: [
      'Decide the stop level from the chart first and let the calculator tell you the size, rather than picking a size and placing the stop to fit.',
      'Remember the risk amount ignores slippage and gaps: a stop that fills worse than planned will lose more than the figure shown.',
      'Leverage raises margin efficiency and liquidation risk at the same time, so check the position against a liquidation calculator as well.',
      'For an account in one currency and an instrument priced in another, convert the entry and stop to account currency first.',
    ],
    privacy: [
      'The balance, entry and stop values are computed in the browser and never uploaded to a server.',
      'No broker connection or account login is involved; the tool cannot place or read any orders.',
      'Closing the tab discards everything you typed, leaving no stored history.',
      'Works offline after the first load, so it is usable during a market session without a connection.',
    ],
    faqs: [
      ['Why does leverage not change the position size?', 'Because the size comes from the risk you accept and the distance to the stop. Leverage only reduces how much cash the exchange locks as margin: the margin row is position value divided by leverage, while the risk amount stays the same.'],
      ['How do I know if I am going long or short?', 'The tool decides automatically. If the stop is below the entry it sizes a long position, if the stop is above the entry it sizes a short, and the subtitle states which side it detected.'],
      ['What happens if the stop equals the entry?', 'The distance between the two prices would be zero, so the calculation is skipped and the result panel shows the fill-in prompt. Move the stop away from the entry to get a result.'],
      ['Is the risk per trade limited?', 'Values between above zero and 100% are accepted. Anything above zero is usable, but risk per trade is normally kept at one to two percent of the account, and the tool leaves that judgement to you.'],
      ['Does it include fees and funding?', 'No. The risk amount covers only the price move from entry to stop. Fees, spread and funding add to the real loss, so keep a small buffer or add them to the per-unit risk by moving the stop slightly further away.'],
    ],
  },

  'rsi-calculator': {
    intro:
      'This tool computes Wilder’s Relative Strength Index from any list of prices you paste in. It first turns the list into price changes, averages the gains and losses over the first period as a simple mean, then applies Wilder’s smoothing — each new average is (previous × (period − 1) + today’s value) ÷ period — until it reaches the end of the list. RSI = 100 − 100 ÷ (1 + average gain ÷ average loss), so a run with no losses gives 100 and a run with no gains gives 0. The latest value is shown to two decimals with its zone: above 70 overbought, below 30 oversold, otherwise neutral. The panel also reports how many prices were used and the period, and it refuses to guess when there are fewer than period + 1 valid prices.',
    bullets: [
      'Uses Wilder’s smoothing exactly as defined in the original RSI, not a simple moving average of gains and losses.',
      'Reads prices separated by commas, spaces, semicolons or new lines, and ignores anything that is not a positive number.',
      'Shows the latest RSI to two decimals together with its signal zone: overbought above 70, oversold below 30, neutral in between.',
      'Reports the number of prices used and the period so you can confirm the sample was long enough.',
      'Displays a clear message when fewer than period + 1 valid prices are supplied.',
    ],
    steps: [
      'Paste your closing prices into the Prices box, separated by commas or line breaks; the sample series loads by default.',
      'Set the lookback in Period — 14 is the standard setting and the default.',
      'Read the large figure: it is the latest RSI value rounded to two decimals.',
      'Check the zone directly underneath: Overbought above 70, Oversold below 30, Neutral otherwise.',
      'Glance at the Prices used and Period rows to confirm the calculation covered as much data as you intended.',
      'Change the period or edit the series to see how the reading reacts, for example a 3-period RSI for short-term swings.',
    ],
    example:
      'The default series holds 16 closing prices from 42.10 up to 51.75. With the period set to 14 the smoothed average gain and loss produce an RSI of 84.92, which sits above 70, so the zone reads Overbought and the panel notes 16 prices used and a period of 14. Shortening the period to 3 on the same data gives 74.38. Pasting a steadily falling series such as 10, 9.5, 9, 8.6, 8.1, 7.8, 7.2, 6.9, 6.5, 6.1, 5.8, 5.4, 5.1, 4.9, 4.6 produces 0.00 and the Oversold zone.',
    tips: [
      'Wilder’s RSI needs at least period + 1 prices; 14-period RSI on two weeks of daily closes is the minimum useful sample.',
      'The first readings after a short series are dominated by the seed average, so lengthen the history before trusting the level.',
      'In strong uptrends RSI can stay above 70 for a long time; treat the zone as a state, not an automatic sell signal.',
      'Use closing prices on a consistent timeframe — mixing intraday and daily closes distorts the average gain and loss.',
    ],
    privacy: [
      'The price list is parsed and averaged inside the browser tab; no data is sent anywhere.',
      'Nothing is logged or stored, so pasted market data and strategy notes stay private to the page.',
      'The page is served as a static file and keeps working with the connection switched off.',
      'No chart library or external script is loaded, which keeps the tab fast and independent of third parties.',
    ],
    faqs: [
      ['Why do I get a message about the number of prices?', 'RSI needs one more price than the period to produce a single value, because the first period changes seed the average. With a period of 14 you need at least 15 prices; the message states the exact minimum for the period you entered.'],
      ['Which smoothing does this use?', 'Wilder’s smoothing. The first average gain and average loss are simple means of the first period changes, and every later average is (previous × (period − 1) + current change) ÷ period, which is the original 1978 definition.'],
      ['Why is my RSI different from another website?', 'Differences usually come from the data source: some sites use a simple moving average instead of Wilder’s smoothing, some use intraday closes or a different session boundary. With the same closes and the same period this tool reproduces the standard Wilder value.'],
      ['What do the zones mean?', 'The zone is computed from the latest RSI only: above 70 is labelled Overbought, below 30 Oversold, and everything else Neutral. Exactly 70 or 30 counts as Neutral because the thresholds are strict inequalities.'],
      ['Does it work offline and keep my prices?', 'Yes it works offline once loaded. Your list is never uploaded and is not saved, so reloading the page brings back the default sample series.'],
    ],
  },

  'moving-average-calculator': {
    intro:
      'This calculator builds a moving average from a pasted list of prices and reports its latest value. A simple moving average (SMA) is the arithmetic mean of the last N prices. An exponential moving average (EMA) starts from the same N-period SMA as its seed and then applies a smoothing factor of 2 ÷ (N + 1) so each new price carries more weight than older ones: EMA = previous EMA + k × (price − previous EMA). The panel leads with the latest moving-average value, shows how far the last price sits above or below it as a percentage, and then lists the ten most recent values in the series labelled by their position in the price list. Both modes share the same period field, so switching between SMA and EMA shows how the two lines differ at the right edge of the data.',
    bullets: [
      'Supports SMA and EMA with the same period, so you can compare the two on identical data in one click.',
      'The EMA is seeded with the first N-period SMA, the convention most charting platforms use.',
      'Shows the latest moving-average value, the latest price, and the percentage gap between them.',
      'Lists up to the last ten points of the moving-average series, labelled by the price index they correspond to.',
      'Reads prices separated by commas, spaces, semicolons or line breaks and ignores non-numeric tokens.',
    ],
    steps: [
      'Paste your price series into the Prices box; the default list of twelve values loads with the page.',
      'Set the averaging window in Period — five is the default and matches a one-week view on daily data.',
      'Choose Type: SMA (Simple) or EMA (Exponential).',
      'Read the large figure for the latest moving-average value.',
      'Check the subtitle to see whether the last price is above or below the average and by what percentage.',
      'Scan the table rows for the latest price, the change versus the average, and the last ten series values.',
    ],
    example:
      'With the default twelve prices 10, 12, 11, 13, 15, 14, 16, 18, 17, 19, 21, 20 and a 5-period SMA, the latest value is 19, because the last five prices average (18 + 17 + 19 + 21 + 20) ÷ 5. The latest price of 20 sits 5.26% above that average, so the subtitle reports the price above the smooth line. Switching the type to EMA for the same period gives 18.8384 as the latest value and a gap of 6.17% above. Setting the period to 3 on the SMA produces 20 as the final value, since the last three prices average 20.',
    tips: [
      'An EMA reacts faster than an SMA of the same length, so expect a larger gap when price is trending.',
      'Keep the period shorter than the number of prices you paste; the tool reports the minimum required instead of returning a partial average.',
      'Use the last-ten-values list to see the slope: a rising series matters more than a single flat reading.',
      'The percentage gap is a quick overextension check, but it depends on volatility, so compare it with recent gaps rather than a fixed threshold.',
    ],
    privacy: [
      'Prices are processed entirely in the browser; no series, result or query string is sent to a server.',
      'The fields reset to the sample data on reload and nothing is stored in local storage or cookies.',
      'The page works offline after the first visit because the app shell is cached locally.',
      'There are no analytics or third-party widgets inside the calculator area.',
    ],
    faqs: [
      ['What is the difference between SMA and EMA here?', 'The SMA gives every price in the window equal weight. The EMA starts from the same N-period SMA but then applies a 2 ÷ (N + 1) smoothing factor, so recent prices pull the line further. On the default data a 5-period SMA ends at 19 while the EMA ends at 18.8384.'],
      ['How is the EMA seeded?', 'The first EMA value is the simple average of the first N prices. Every later value is previous EMA + 2 ÷ (N + 1) × (price − previous EMA), which matches the standard charting convention.'],
      ['Why does the series start later than the price list?', 'A moving average cannot exist until the window is full. With a 5-period average the first value corresponds to the fifth price, so the series is shorter than the input by the period minus one.'],
      ['What is the “Change vs MA” row?', 'It is (latest price − latest average) ÷ latest average expressed as a percentage, positive when price trades above the average and negative when it trades below.'],
      ['Can I calculate a weighted moving average?', 'No. Only the simple and exponential variants are offered, because those are the two most charting software uses and the ones this page can keep instant without extra inputs.'],
    ],
  },

  'liquidation-price-calculator': {
    intro:
      'This calculator estimates the price at which an isolated-margin futures position is liquidated, ignoring fees and funding. It uses the standard formula: for a long, entry × (1 − 1 ÷ leverage + maintenance margin); for a short, entry × (1 + 1 ÷ leverage − maintenance margin), where the maintenance margin is entered as a percentage and converted to a fraction. The result panel shows that price, the distance from the entry to liquidation as a percentage of the entry, the initial margin locked for one unit (entry price ÷ leverage) and the position value of one unit. The tool is a planning estimate: exchanges use tiered maintenance margins that change with position size and add funding and fees, so the exchange’s own number may differ by a small amount.',
    bullets: [
      'Long and short use mirror-image formulas, so switching the side moves the liquidation price to the other side of the entry.',
      'Maintenance margin is entered as a percentage (0.5 means 0.5%), not as a fraction.',
      'Distance to liquidation shows how far the market must move before the position is closed.',
      'Initial margin is reported per unit, so multiply it by your quantity to get the margin you need.',
      'Fees and funding are deliberately excluded to keep the estimate transparent and reproducible.',
    ],
    steps: [
      'Choose Side: Long if you bought expecting the price to rise, Short if you sold expecting it to fall.',
      'Enter the Entry price of the position.',
      'Set the Leverage the exchange gives you, for example 10 for ten times.',
      'Type the Maintenance margin (%) from the exchange’s tier table; 0.5 is the default.',
      'Read the large figure for the liquidation price, then check the distance to liquidation and the margin rows.',
      'Switch the side or change leverage to see how sensitive the liquidation level is before committing real margin.',
    ],
    example:
      'A long position entered at 50,000 with 10× leverage and a 0.5% maintenance margin liquidates at 50,000 × (1 − 0.1 + 0.005) = 45,250.00. That is 9.50% below the entry, with an initial margin of 5,000.00 per unit. Flipping the side to Short gives 50,000 × (1 + 0.1 − 0.005) = 54,750.00, also 9.50% away from the entry. With 2,000 entered at 20× leverage and the same 0.5% maintenance margin the long liquidation price falls to 1,910.00, only 4.50% below the entry, and the initial margin per unit drops to 100.00.',
    tips: [
      'Higher leverage moves the liquidation price closer in the same proportion, so compare the distance row rather than the leverage badge.',
      'Add a small buffer for fees and funding: the exchange’s real liquidation level will be slightly nearer than this estimate.',
      'Check the maintenance margin tier for your position size — larger positions on many exchanges require a higher rate.',
      'Cross margin pools the whole balance, so a liquidation price like this one applies to isolated margin setups.',
    ],
    privacy: [
      'The entry price, leverage and margin rate are computed in the browser and never sent to an exchange.',
      'No account, API key or position data is requested, so the tool cannot see or change live trades.',
      'Nothing is saved between visits; the fields return to the example values on reload.',
      'Works offline after the first load, so the estimate is available whenever the market moves.',
    ],
    faqs: [
      ['Which formula does the calculator use?', 'For a long: entry × (1 − 1 ÷ leverage + maintenance margin fraction). For a short: entry × (1 + 1 ÷ leverage − maintenance margin fraction). The maintenance margin percentage is divided by 100 before use.'],
      ['Why is my exchange’s liquidation price slightly different?', 'Exchanges include trading fees, funding payments and tiered maintenance margins, and some use mark price rather than last price. This calculator deliberately ignores fees and funding so you can see the pure leverage effect.'],
      ['Is the initial margin for my whole position?', 'The row shows the margin for one unit. Multiply it by the number of coins or contracts in your position, or note that initial margin equals position value divided by leverage.'],
      ['What happens at high leverage?', 'At leverage equal to 1 ÷ maintenance margin the formula returns a liquidation price of zero for a long, which is not a realistic level. The calculator still requires leverage of at least 1 and rejects a liquidation price at or below zero.'],
      ['Does this work for cross margin?', 'No. Cross margin draws on the entire account balance, so the liquidation price depends on every open position. The formula here describes an isolated-margin position.'],
    ],
  },

  'dividend-yield-calculator': {
    intro:
      'This calculator converts a share price, an annual dividend per share and a number of shares into the income an investor actually receives. Dividend yield is the annual dividend per share divided by the current share price; annual income is the dividend multiplied by the share count; quarterly and monthly figures simply divide that annual amount by four and by twelve. When a purchase price is supplied, the tool also shows the cost basis (purchase price × shares) and the yield on cost, which divides the same dividend by what you originally paid rather than by today’s price. That second number is the reason long-term holders keep the field filled in: a rising share price lowers the current yield even though the income on the original investment has not changed.',
    bullets: [
      'Dividend yield = annual dividend per share ÷ current share price × 100.',
      'Annual income = dividend per share × number of shares, with quarterly and monthly income spread evenly.',
      'Yield on cost uses the optional purchase price and shows the return on what you actually paid.',
      'Cost basis reports the total you invested so the yield-on-cost figure has a visible base.',
      'Leave the purchase price blank to hide the cost rows and focus on the current yield.',
    ],
    steps: [
      'Type the current price of one share into Share price.',
      'Enter the yearly dividend per share in Annual dividend per share — if the company pays quarterly, add the four payments together first.',
      'Put the number of shares you hold or plan to buy into Number of shares.',
      'Optionally enter what you paid per share in Purchase price (optional) to unlock the cost-based rows.',
      'Read the large figure for the dividend yield at the current price and check the income rows below it.',
      'Compare the yield with the yield on cost to see how your entry price has changed the return.',
    ],
    example:
      'A stock trading at 100 that pays 4 per share yields 4.00%. Holding 50 shares produces 200.00 of annual income, which splits into 50.00 per quarter and 16.67 per month. If those shares were bought at 80 the cost basis is 4,000.00 and the yield on cost is 5.00%, even though the yield at today’s price stays 4.00%. A second example: a 50 stock paying 1.20 on 200 shares shows a 2.40% yield, 240.00 a year, 60.00 a quarter and 20.00 a month, with a 4.00% yield on cost at a 30 purchase price.',
    tips: [
      'Use the trailing twelve months of dividends for a realistic current yield, and a forward estimate if you want to project next year’s income.',
      'Compare yield with payout ratio and earnings growth: a very high yield can signal a dividend that is about to be cut.',
      'Enter the purchase price per share, not the total cost — the cost basis row multiplies it by the share count for you.',
      'Remember that dividends are taxed at source in many countries, so the cash you keep is usually below the gross income shown here.',
    ],
    privacy: [
      'The share price, dividend and share count are calculated inside the browser tab and never transmitted.',
      'No brokerage account, ticker lookup or market feed is connected; every number is the one you type.',
      'Nothing is stored, so the fields reset to the example values when the page is reloaded.',
      'The calculator keeps working offline once loaded, which makes it usable without a live connection.',
    ],
    faqs: [
      ['How is dividend yield different from yield on cost?', 'Dividend yield divides the annual dividend by the current market price. Yield on cost divides the same dividend by the price you originally paid, so it stays fixed as long as the dividend does, even when the share price changes.'],
      ['Should I use quarterly or annual dividends?', 'Enter the total paid over twelve months. If a company pays 1.00 each quarter, type 4.00 as the annual dividend, and the tool splits the annual income into quarters for you.'],
      ['Why is the monthly income lower than the annual figure divided by twelve?', 'It is not — monthly income is exactly annual income divided by twelve, rounded to two decimals for display. Small rounding differences can appear when you add the monthly rows back up.'],
      ['What happens if I leave the purchase price empty?', 'The cost basis and yield on cost rows are hidden and the note reminds you that a purchase price unlocks them. The current yield and income rows are unaffected.'],
      ['Does it include dividend taxes or reinvestment?', 'No. The figures are gross income before tax and assume the dividend per share stays constant. Reinvesting dividends and dividend growth are outside this simple yield calculation.'],
    ],
  },
};
