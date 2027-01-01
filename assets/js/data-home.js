(function (global) {
  const data = global.ToolkitSmithData;
  if (!data) return;
  const T = (slug, title, cat, engine, params, desc, keywords) => ({ slug, title, cat, engine, params: params || {}, desc, keywords: keywords || '' });
  data.categories.push({
    id: 'home',
    slug: 'home-diy-tools',
    name: 'Home & DIY',
    icon: 'home',
    blurb: 'Paint, tile, concrete, wallpaper, room area and flooring quantities with a waste allowance, rounded up to whole packs.'
  });
  data.tools.push(
    T('paint-calculator', 'Paint Calculator', 'home', 'paintCalc', {},
      'Work out paintable wall area, litres of paint and how many tins to buy from room size, doors, windows, coats, coverage and tin size — in your browser.',
      'paint calculator, paint coverage, wall area, litres of paint, tins of paint, painting estimate'),
    T('tile-calculator', 'Tile Calculator', 'home', 'tileCalc', {},
      'Estimate tiles and boxes from floor area, tile size, waste percentage and tiles per box, with counts rounded up to whole boxes — in your browser.',
      'tile calculator, how many tiles, tiles per box, tile waste, flooring tiles, tile estimator'),
    T('concrete-calculator', 'Concrete Calculator', 'home', 'concreteCalc', {},
      'Calculate concrete volume for a slab or footing in m³ or yd³, then get 25 kg premix bags or cement, sand and gravel for a 1:2:4 mix — in your browser.',
      'concrete calculator, concrete volume, premix bags, cement sand gravel, slab concrete, footing concrete'),
    T('wallpaper-calculator', 'Wallpaper Calculator', 'home', 'wallpaperCalc', {},
      'Work out wallpaper strips and rolls from wall width, room height, strip width, roll length and pattern repeat, with drops rounded to full repeats.',
      'wallpaper calculator, wallpaper rolls, wallpaper strips, pattern repeat, how much wallpaper'),
    T('room-area-calculator', 'Room Area Calculator', 'home', 'roomArea', {},
      'Find the area in m² and ft² and the perimeter of a rectangular, triangular, circular or trapezoidal room, with a 10% waste hint — in your browser.',
      'room area calculator, floor area, room perimeter, square metres, square feet, trapezoid area'),
    T('flooring-calculator', 'Flooring Calculator', 'home', 'flooringCalc', {},
      'Estimate floor packs and planks from room size, waste percentage, pack coverage and plank size, plus optional cost per pack — in your browser.',
      'flooring calculator, laminate packs, plank calculator, floor waste, pack coverage, flooring cost')
  );
})(typeof window !== 'undefined' ? window : globalThis);
