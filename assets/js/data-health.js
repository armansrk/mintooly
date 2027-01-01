(function (global) {
  const data = global.ToolkitSmithData;
  if (!data) return;
  const T = (slug, title, cat, engine, params, desc, keywords) => ({ slug, title, cat, engine, params: params || {}, desc, keywords: keywords || '' });
  data.categories.push({ id: 'health', slug: 'health-fitness-tools', name: 'Health & Fitness', icon: 'health', blurb: 'Water intake, sleep cycles, heart-rate zones, body fat, running pace, ideal weight and one-rep max — estimated in your browser.' });
  data.tools.push(
    T('water-intake-calculator', 'Water Intake Calculator', 'health', 'waterIntake', {},
      'Estimate your daily water intake from body weight, exercise minutes and climate, with litres, cups and glasses shown at once. Runs in your browser.',
      'water intake calculator, daily water intake, hydration calculator'),
    T('sleep-calculator', 'Sleep Cycle Calculator', 'health', 'sleepCycle', {},
      'Find the best bedtime or wake-up time from 90-minute sleep cycles, with recommended times that wrap cleanly across midnight. Runs in your browser.',
      'sleep cycle calculator, sleep calculator, bedtime calculator'),
    T('heart-rate-zones-calculator', 'Heart Rate Zones Calculator', 'health', 'heartRateZones', {},
      'Estimate maximum heart rate and five training zones with the Tanaka formula and either the Karvonen or % of maximum method. Runs in your browser.',
      'heart rate zones calculator, karvonen, maximum heart rate'),
    T('body-fat-calculator', 'Body Fat Calculator (US Navy)', 'health', 'bodyFat', {},
      'Estimate body fat percentage with the US Navy circumference method in metric or imperial units, plus fat mass, lean mass and ACE category. Runs in your browser.',
      'body fat calculator, us navy body fat, body fat percentage'),
    T('pace-calculator', 'Running Pace Calculator', 'health', 'runPace', {},
      'Convert a running time and distance into pace per kilometre, pace per mile and speed in km/h, with 5K to marathon presets. Runs in your browser.',
      'running pace calculator, marathon pace, pace per km'),
    T('ideal-weight-calculator', 'Ideal Weight Calculator', 'health', 'idealWeight', {},
      'Compare ideal body weight from the Robinson, Miller, Devine and Hamwi formulas and the healthy BMI range for your height. Runs in your browser.',
      'ideal weight calculator, robinson formula, devine formula'),
    T('one-rep-max-calculator', 'One Rep Max Calculator', 'health', 'oneRepMax', {},
      'Estimate your one-rep maximum from a weight and rep count with the Epley and Brzycki formulas, plus a load table from 95% to 70%. Runs in your browser.',
      'one rep max calculator, epley, brzycki, 1rm calculator')
  );
})(typeof window !== 'undefined' ? window : globalThis);
