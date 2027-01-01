(function (global) {
  const data = global.ToolkitSmithData;
  if (!data) return;
  const T = (slug, title, cat, engine, params, desc, keywords) => ({ slug, title, cat, engine, params: params || {}, desc, keywords: keywords || '' });
  data.categories.push({
    id: 'cooking',
    slug: 'cooking-tools',
    name: 'Cooking & Kitchen',
    icon: 'cooking',
    blurb: 'Scale recipes, convert cups to grams, translate oven temperatures and gas marks, resize baking pans and get coffee and dough ratios right.'
  });
  data.tools.push(
    T('recipe-scaler', 'Recipe Scaler', 'cooking', 'recipeScaler', {},
      'Scale an ingredient list up or down for any number of servings, keeping decimals tidy and leaving lines without a leading quantity untouched. Runs in your browser.',
      'recipe scaler, scale recipe, servings calculator, recipe converter'),
    T('cooking-converter', 'Cooking Unit Converter', 'cooking', 'cookingConverter', {},
      'Convert cups, spoons, millilitres, grams and ounces for 12 common kitchen ingredients using real cup densities. Everything runs in your browser.',
      'cups to grams, cooking converter, grams per cup, tablespoons to grams'),
    T('oven-temperature-converter', 'Oven Temperature Converter', 'cooking', 'ovenTemp', {},
      'Convert oven temperatures between conventional °C, fan °C, °F and gas marks, with a full reference table for every value. Works offline in the browser.',
      'oven temperature converter, celsius to fahrenheit oven, gas mark converter, fan oven'),
    T('baking-pan-converter', 'Baking Pan Converter', 'cooking', 'bakingPan', {},
      'Compare two baking pans by area, get the batter scale factor and a depth warning, with presets for round, square, rectangular and loaf tins. Runs in the browser.',
      'baking pan converter, cake tin sizes, pan size calculator, batter scale factor'),
    T('coffee-ratio-calculator', 'Coffee Ratio Calculator', 'cooking', 'coffeeRatio', {},
      'Find coffee grams, water grams, total brew weight and cups from a brew ratio, with espresso, strong, standard, mild and cold brew presets. Runs in your browser.',
      'coffee ratio calculator, coffee to water ratio, pour over ratio, cold brew ratio'),
    T('dough-hydration-calculator', 'Dough Hydration Calculator', 'cooking', 'doughHydration', {},
      'Turn flour weight and baker\'s percentages into water, salt, yeast and total dough weight, with an optional preferment split. Everything runs in your browser.',
      'dough hydration calculator, bakers percentage, bread calculator, preferment')
  );
})(typeof window !== 'undefined' ? window : globalThis);
