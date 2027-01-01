export default {
  "water-intake-calculator": {
    intro:
      "This calculator estimates a daily water target from three inputs: body weight, exercise minutes and climate. It starts with a baseline of 35 millilitres per kilogram of body weight, adds 350 millilitres for every 30 minutes of daily exercise, then multiplies the total by 0.95 in cold climates, 1.00 in temperate climates and 1.15 in hot climates. Weight can be entered in kilograms or pounds; pounds are converted using 0.45359237 kg per pound before the baseline is applied. The headline figure is litres per day rounded to two decimals, followed by the same volume in 250 ml cups and a table showing millilitres, cups, 240 ml glasses and litres. The estimate covers typical healthy adults and does not model food, pregnancy or medical conditions.",
    bullets: [
      "Weight is accepted in kilograms or pounds and converted to kilograms before the 35 ml/kg baseline is applied.",
      "Exercise adds 350 ml for every 30 minutes per day, so 45 minutes adds 525 ml and 60 minutes adds 700 ml.",
      "Climate scales the whole result by 0.95 in cold weather, 1.00 in temperate weather and 1.15 in hot weather.",
      "Outputs litres per day to two decimals, 250 ml cups, 240 ml (8 oz) glasses and millilitres.",
      "Recalculates instantly on every keystroke; a blank or zero weight shows the fill-in prompt instead of a number.",
    ],
    steps: [
      "Enter your body weight in the Weight field.",
      "Choose Kilograms (kg) or Pounds (lb) in the Unit list so it matches the number you typed.",
      "Type the minutes per day you usually exercise; enter 0 on rest days or if you are inactive.",
      "Select Cold, Temperate or Hot in the Climate list.",
      "Read the headline litres per day, then check the cups and glasses rows for practical measures.",
      "Change the exercise minutes or climate to see how the target moves; nothing needs saving.",
    ],
    example:
      "A 70 kg person who exercises for 30 minutes a day in a temperate climate enters 70, Kilograms, 30 and Temperate. The baseline is 70 × 35 = 2,450 ml, the half hour of exercise adds 350 ml, and the total is 2,800 ml — 2.80 L per day, shown as 11.20 cups of 250 ml and 11.67 glasses of 240 ml. The same person in a hot climate would see 2,800 × 1.15 = 3,220 ml, or 3.22 L. Switching to pounds and entering 154 lb with 60 minutes of exercise in hot weather produces 3,617 ml (3.62 L), 14.47 cups and 15.07 glasses.",
    tips: [
      "Spread the total across the day; sipping 200–300 ml at a time is easier on the stomach than drinking a litre at once.",
      "Tea, coffee, milk, soup and water-rich foods all contribute fluid, so treat the number as a soft target rather than a strict quota.",
      "When you sweat heavily in the heat, replace some plain water with an electrolyte drink; this calculator does not add sodium for you.",
      "Pregnancy, heart failure and kidney disease change safe fluid limits, so ask a clinician before treating this figure as a target.",
    ],
    privacy: [
      "Weight, exercise minutes and climate stay in the tab: the calculation is plain JavaScript and makes no network request.",
      "Nothing is stored between visits, so reloading resets the form to 70 kg, 30 minutes and a temperate climate.",
      "The calculator is bundled into the static page and keeps working offline once loaded.",
      "No account, cookie or analytics event receives the values you enter.",
    ],
    faqs: [
      [
        "Why 35 ml per kilogram?",
        "It is a widely used adult rule of thumb that covers breathing, sweating and urine losses for a typical person at rest. At 70 kg it produces 2,450 ml before exercise, which sits close to the 2–2.5 litres many health agencies recommend for moderately active adults.",
      ],
      [
        "How should I count exercise minutes?",
        "Count only the minutes that raise your breathing rate or make you sweat. A 30-minute run adds 350 ml; a 45-minute session adds 525 ml. If your week varies, enter a typical day rather than your longest workout.",
      ],
      [
        "Does the climate multiplier really matter?",
        "It is a simple adjustment, not a physiological model. Hot weather raises the target by 15% and cold weather lowers it by 5%, which reflects roughly how much extra fluid is lost through sweat and exhaled moisture in each setting.",
      ],
      [
        "What if I enter pounds by mistake?",
        "The Unit list decides how the number is read. Typing 154 with Kilograms selected is interpreted as 154 kg and returns about 5.4 L, so check the selector before trusting the output.",
      ],
      [
        "Should I drink exactly the litres shown?",
        "No. Treat it as a planning estimate. Thirst and pale-yellow urine are simple day-to-day checks, and any medical fluid restriction overrides a general target like this one.",
      ],
    ],
  },

  "sleep-calculator": {
    intro:
      "This sleep calculator works both ways around 90-minute sleep cycles to suggest bedtimes or wake-up times. Pick a mode — I want to wake up at, or I am going to bed at — and set a time. The calculator assumes it takes 15 minutes to fall asleep, so it adds that to a bedtime before counting cycles, or subtracts it and the cycle length from a wake-up time. Waking at the end of a completed cycle usually feels easier than being pulled out of deep sleep. The main line shows the five-cycle option, 7 hours 30 minutes of sleep, and the table lists 6, 5 and 4 cycles as exact HH:MM clock times. The arithmetic wraps past midnight in both directions, so a 23:15 bedtime is shown correctly for a 07:00 alarm.",
    bullets: [
      "Two modes: choose a wake-up time to get bedtimes, or choose a bedtime to get wake-up times.",
      "Assumes 15 minutes to fall asleep and 90 minutes per complete sleep cycle.",
      "Headline recommendation is 5 cycles (7 h 30 min); the table lists 6 (9 h), 5 (7 h 30 min) and 4 (6 h) cycles.",
      "Clock arithmetic wraps across midnight both ways, so a 06:30 alarm yields a 22:45 bedtime the previous evening.",
      "Recalculates as soon as the mode or time changes; an empty time shows the fill-in prompt.",
    ],
    steps: [
      "Pick I want to wake up at or I am going to bed at in the Mode list.",
      "Set the alarm time or bedtime in the Time field using 24-hour HH:MM.",
      "Read the large line: it is the recommended opposite time for 5 complete cycles.",
      "Check the table for the 6-cycle and 4-cycle alternatives if you want more or less sleep.",
      "Switch modes to plan either direction from the same clock time.",
      "Shift the time by a few minutes to see how the recommendations move.",
    ],
    example:
      "Wanting to wake at 07:00, the five-cycle bedtime is 23:15 — 07:00 minus 15 minutes to fall asleep and five 90-minute cycles, which is 465 minutes. The table shows 21:45 for six cycles and 00:45 for four cycles. Going to bed at 23:00 instead suggests waking at 06:45 after five cycles, 08:15 after six and 05:15 after four. A 06:30 alarm gives a 22:45 bedtime for five cycles and 00:15 for four cycles, because the subtraction wraps backwards over midnight.",
    tips: [
      "Treat the five-cycle line as the default; choose six cycles when you feel sleep-deprived and four when time is short.",
      "Keep your wake-up time steady on weekends where you can — a consistent schedule matters more than one perfect bedtime.",
      "The 15-minute sleep-onset allowance is an average; if you usually take longer, start your wind-down earlier by that difference.",
      "Bright screens and caffeine close to bedtime tend to lengthen the time to fall asleep, shifting the whole schedule later.",
    ],
    privacy: [
      "The mode and time you enter are read only by the page's own JavaScript — no server receives your schedule.",
      "Your bedtime is not saved, so closing the tab leaves no record behind.",
      "The page works offline because there is no remote clock service or quiz involved.",
      "No cookies or identifying data are attached to the time you type.",
    ],
    faqs: [
      [
        "Why 90-minute cycles?",
        "Adult sleep alternates between non-REM and REM stages in cycles that typically last about 90 minutes, first in deep slow-wave sleep and later in longer REM periods. Waking near the end of a cycle tends to feel more refreshed than waking in the middle of deep sleep.",
      ],
      [
        "Why add 15 minutes?",
        "Falling asleep is not instant. The average healthy adult takes roughly 10–20 minutes to drift off after lights out, so the calculator assumes 15 minutes of sleep onset before the first cycle begins.",
      ],
      [
        "Is this the same as counting 8 hours back?",
        "No. Counting hours ignores cycle boundaries: 7.5 hours is five full cycles, while 8 hours lands in the middle of the sixth. The table lets you aim for a cycle boundary instead.",
      ],
      [
        "What if a baby or a shift wakes me mid-cycle?",
        "No calculator can predict that. Use the table as a starting point and add a nap when broken nights stack up.",
      ],
      [
        "Does it work with a 24-hour clock?",
        "Yes. The Time field uses HH:MM in 24-hour format, and the result times do the same; they wrap automatically past midnight.",
      ],
    ],
  },

  "heart-rate-zones-calculator": {
    intro:
      "This tool estimates maximum heart rate and the five standard training zones from your age. Maximum heart rate comes from the Tanaka equation, 208 − 0.7 × age, which fits adults better than the older 220 − age rule. The zones are the familiar bands: Zone 1 at 50–60%, Zone 2 at 60–70%, Zone 3 at 70–80%, Zone 4 at 80–90% and Zone 5 at 90–100%. Two methods turn those percentages into beats per minute. The % of maximum HR method multiplies max HR directly. The Karvonen method uses your resting heart rate and the heart-rate reserve — resting + (max − resting) × percentage — which produces narrower, more personal bands. Leave resting heart rate blank and the calculator falls back to % of maximum HR automatically.",
    bullets: [
      "Tanaka maximum heart rate: 208 − 0.7 × age.",
      "Zones: Z1 50–60%, Z2 60–70%, Z3 70–80%, Z4 80–90%, Z5 90–100% of maximum or reserve.",
      "Karvonen formula: resting HR + (max HR − resting HR) × zone percentage.",
      "A blank resting heart rate switches the result to the % of maximum HR method and says so in the note.",
      "Shows estimated max HR and all five zones in bpm in a table that updates as you type.",
    ],
    steps: [
      "Enter your age in years in the Age field.",
      "Optionally enter your resting heart rate, measured after waking and before getting up.",
      "Choose Karvonen to use that resting value, or % of maximum HR to ignore it.",
      "Read the large number: your estimated maximum heart rate in bpm.",
      "Use the five zone rows as bpm targets for easy, aerobic, tempo and interval sessions.",
      "Change the method or resting value to compare the two zone sets.",
    ],
    example:
      "For a 30-year-old, the Tanaka estimate is 208 − 0.7 × 30 = 187 bpm. With no resting heart rate entered, the zones are 94–112, 112–131, 131–150, 150–168 and 168–187 bpm for Zones 1 to 5. A 40-year-old with a resting heart rate of 60 bpm using Karvonen gets a maximum of 180 bpm and a reserve of 120 bpm, so Zone 1 is 120–132 bpm and Zone 5 is 168–180 bpm. The Karvonen bands are narrower and shifted upward because they start from resting heart rate rather than zero.",
    tips: [
      "Measure resting heart rate first thing in the morning, before coffee or phone checks, on three days and average the readings.",
      "Use Zone 2 for most easy volume, Zone 3 for steady aerobic work and Zones 4–5 for intervals and races.",
      "The Tanaka formula is a population estimate; beta blockers and some medical conditions lower heart rate, so check with a clinician if you take them.",
      "Edges are rounded to whole bpm, so a figure like 112 bpm marks the top of Zone 1 and the bottom of Zone 2.",
    ],
    privacy: [
      "Age and resting heart rate are processed locally in the browser and never uploaded.",
      "No history of your zones is kept; each visit starts from the default age of 30.",
      "The calculator loads with the page and continues to work with the network off.",
      "There is no sign-up, tracking or third-party call tied to the values you enter.",
    ],
    faqs: [
      [
        "Why Tanaka instead of 220 minus age?",
        "The 220 − age rule was derived from small early samples and tends to overestimate maximum heart rate in older adults. Tanaka's equation, built from a larger meta-analysis, is more accurate on average and is the formula this page uses.",
      ],
      [
        "When should I use Karvonen?",
        "Use Karvonen whenever you have a reliable resting heart rate. It anchors zones to your heart-rate reserve, so a fitter person with a low resting pulse gets wider, higher zones than the % of maximum method gives.",
      ],
      [
        "Why do two adjacent zones share a boundary number?",
        "Each zone boundary is rounded to the nearest beat. The top of Zone 1 and the bottom of Zone 2 can therefore both read 112 bpm; treat that shared value as the transition point.",
      ],
      [
        "Is resting heart rate optional?",
        "Yes. Leave it blank and the calculator uses % of maximum HR. The note under the table tells you when that fallback has happened.",
      ],
      [
        "Can these zones replace a lab test?",
        "No. They are population estimates for planning training intensity; a field test or laboratory test gives your personal thresholds more accurately.",
      ],
    ],
  },

  "body-fat-calculator": {
    intro:
      "This calculator estimates body fat percentage with the US Navy circumference method, which uses a tape measure at the neck and waist — and hip for women — plus height and sex. In metric mode all measurements are in centimetres and the published log10 equations are applied directly; in imperial mode the inches version of the same Navy equations is used, so both systems return the same estimate for equivalent measurements. Men need the difference between waist and neck, while women include hip circumference in the sum. The result is body fat to one decimal place, an ACE category band, fat mass, lean body mass and a note naming the equation used. Weight is only needed to translate the percentage into kilograms or pounds of fat and lean tissue. Treat the output as a screening estimate, not a DEXA scan.",
    bullets: [
      "Metric equations use centimetres and log10; imperial equations use the published inch coefficients.",
      "Men need neck and waist; women also need hip — the Hip field appears only when Female is selected.",
      "Returns body fat % to one decimal, an ACE band, fat mass and lean body mass.",
      "Fat mass = weight × body fat %; lean mass = weight − fat mass, in kg or lb matching the Units list.",
      "Recalculates live; impossible geometry such as a waist smaller than the neck shows the fill-in prompt.",
    ],
    steps: [
      "Choose Metric (cm / kg) or Imperial (in / lb) in Units.",
      "Select your sex; the Hip field appears only for women.",
      "Enter height, weight, neck and waist using the units shown in the hints.",
      "Women: add the hip measurement at the widest point.",
      "Read the body fat percentage and ACE category, then the fat and lean mass rows.",
      "Switch units to check the same measurement in the other system.",
    ],
    example:
      "A man who is 175 cm tall, weighs 75 kg, has a 38 cm neck and an 85 cm waist enters those values in metric mode. The Navy equation returns 16.9% body fat — the Fitness band — which is 12.7 kg of fat and 62.3 kg of lean mass. A woman measuring 165 cm, 60 kg, 32 cm neck, 72 cm waist and 96 cm hip gets 26.4%, the Average band, with 15.8 kg of fat and 44.2 kg of lean mass. An imperial example — 70 in tall, 170 lb, 15 in neck and 34 in waist — returns 17.5%, matching the metric equation within rounding.",
    tips: [
      "Measure waist at the navel, neck at its narrowest point just below the larynx, and hips at the widest point, keeping the tape level and relaxed.",
      "Take each measurement twice and average; a 1 cm error at the waist moves the estimate by roughly half a percentage point.",
      "Measure at the same time of day and similar hydration so results weeks apart are comparable.",
      "Athletes can read high because the formula cannot tell muscle from fat; follow the trend over time rather than any single value.",
    ],
    privacy: [
      "Body measurements are calculated in the tab by JavaScript; they are never transmitted to a server.",
      "Nothing is written to storage, so reopening the page shows the default measurements again.",
      "The site is static and cached, so the calculator works offline.",
      "No analytics event, cookie or account receives your measurements.",
    ],
    faqs: [
      [
        "How accurate is the US Navy method?",
        "Studies compare it with DEXA scans and typically find an average error of about 3–4 percentage points for generally built adults. It is much better than guessing and good for tracking direction, but not a substitute for clinical measurement.",
      ],
      [
        "Why does the hip field disappear for men?",
        "The male Navy equation uses neck and waist only, while the female equation adds hip circumference. Keeping the field hidden for men prevents a value that would be ignored anyway.",
      ],
      [
        "Why do I need to enter weight?",
        "The body fat percentage itself does not need weight, but fat mass and lean mass do: fat mass is weight × body fat % and lean mass is the remainder. Enter weight in the same unit system as the rest of the form.",
      ],
      [
        "Do metric and imperial give the same answer?",
        "Yes, when the measurements are converted correctly. The inch equations are the algebraic equivalent of the centimetre equations, so 34 in waist and 85 cm waist produce the same estimate.",
      ],
      [
        "What are the ACE category cut-offs?",
        "For men: essential 2–5%, athletic 6–13%, fitness 14–17%, average 18–24%, obese 25% and above. For women: essential 10–13%, athletic 14–20%, fitness 21–24%, average 25–31%, obese 32% and above.",
      ],
    ],
  },

  "pace-calculator": {
    intro:
      "This running pace calculator turns a distance and a finish time into pace per kilometre, pace per mile and speed in kilometres per hour. Pick a preset — 5K, 10K, half marathon (21.0975 km) or marathon (42.195 km) — or choose Custom distance and enter any distance in kilometres or miles. Enter the time in hours, minutes and seconds. Pace per kilometre is total time divided by distance; pace per mile multiplies that by 1.609344 km per mile; speed is distance divided by time in hours. Paces show as m:ss, or h:mm:ss when they pass an hour, and are rounded to the nearest second. The calculation assumes an even effort over the whole distance, which makes it a planning and goal-checking tool rather than a prediction of any individual race.",
    bullets: [
      "Presets for 5K, 10K, half marathon (21.0975 km) and marathon (42.195 km), plus a custom distance.",
      "Pace per km = total time ÷ distance; pace per mile = pace per km × 1.609344.",
      "Speed in km/h = distance ÷ time in hours.",
      "Times format as m:ss under an hour and h:mm:ss from an hour upward; paces round to the nearest second.",
      "Recalculates as you type; zero distance or zero total time shows the fill-in prompt.",
    ],
    steps: [
      "Choose a distance from the Distance list, or pick Custom distance to type your own.",
      "For a custom distance, enter the value and select Kilometers or Miles.",
      "Enter hours, minutes and seconds for your finish time.",
      "Read the headline pace per kilometre and the sub-line pace per mile.",
      "Check the rows for speed in km/h and total distance in kilometres.",
      "Change the time by a few seconds to see how much it moves the pace.",
    ],
    example:
      "A 25:00 5K gives 5:00 per kilometre and 8:03 per mile, with an average speed of 12.00 km/h over 5.00 km. A half marathon in 1:45:00 works out at 4:59/km and 8:01/mi at 12.06 km/h. For a 10-mile run in 1:30:00, choose Custom distance, enter 10, pick Miles and type 1 h 30 min 0 s: the distance is 16.09 km, the pace is 5:36/km and 9:00/mi, and the speed is 10.73 km/h.",
    tips: [
      "Build workouts from pace rather than a stopwatch: a 25:00 5K goal means 5:00 per kilometre throughout.",
      "A mile is 1.609 km, so pace per mile is about 61% higher than pace per kilometre — use the row that matches your watch.",
      "Treadmill speed in km/h should match the Speed row; 12.00 km/h is 5:00 per kilometre.",
      "A negative split — second half slightly faster — usually beats starting too quickly, so treat the computed pace as a ceiling for the first kilometre.",
    ],
    privacy: [
      "Distance and finish time stay in your browser; no request sends your training data anywhere.",
      "Results are not stored, so reloading returns to the 5K, 25:00 default.",
      "The calculator is part of the static site and keeps working without a connection.",
      "No profile, login or ad targeting is tied to the numbers you enter.",
    ],
    faqs: [
      [
        "How do I calculate pace myself?",
        "Divide the total time in seconds by the distance in kilometres. For a marathon in 3:30:00, 12,600 seconds ÷ 42.195 km = 298.6 seconds, which rounds to 4:59 per kilometre.",
      ],
      [
        "Why is mile pace different?",
        "One mile is exactly 1.609344 km, so a mile takes 1.609344 times as long as a kilometre at the same speed. The calculator multiplies the kilometre pace by that factor before rounding.",
      ],
      [
        "Can I enter a distance in miles?",
        "Yes. Choose Custom distance, enter the number and set Custom distance unit to Miles. Presets are always in kilometres, and the Total distance row is always shown in kilometres.",
      ],
      [
        "Does rounding change the speed?",
        "Paces are rounded to the nearest second for display, but the speed is computed from the unrounded pace and the exact distance, so it matches the time you entered.",
      ],
      [
        "Why does my watch show a slightly different pace?",
        "Watches average GPS distance over a course that may be measured slightly long or short, and they smooth instantaneous pace. This calculator uses the exact distance you enter and an even effort.",
      ],
    ],
  },

  "ideal-weight-calculator": {
    intro:
      "This calculator compares four classic ideal body weight equations — Robinson (1983), Miller (1983), Devine (1974) and Hamwi (1964) — and adds the healthy weight range for your height from BMI 18.5 to 24.9. Each equation gives a base weight at 5 feet (152.4 cm) for men or women and adds a fixed number of kilograms per inch above that height, subtracting the same increment below it. Enter your height in centimetres, or switch Height unit to Feet and inches; results appear in kilograms for centimetre input and in pounds for feet-and-inches input. The headline is the healthy BMI range, and the table lists the four formula estimates plus that range so you can compare them side by side. The formulas were designed for adults and for clinical dosing as well as general guidance.",
    bullets: [
      "Robinson: 52 kg for men or 49 kg for women at 5 ft, plus 1.9 or 1.7 kg per inch.",
      "Miller: 56.2 or 53.1 kg plus 1.41 or 1.36 kg per inch; Devine: 50 or 45.5 kg plus 2.3 kg per inch.",
      "Hamwi: 48 or 45.5 kg plus 2.7 or 2.2 kg per inch.",
      "Healthy BMI range uses 18.5–24.9 × height in metres squared.",
      "Centimetre input reports kilograms; feet-and-inches input reports pounds using 2.2046226218 lb per kg.",
    ],
    steps: [
      "Choose Centimeters or Feet and inches in Height unit.",
      "Enter your height — one field in cm, or separate feet and inches.",
      "Select Male or Female in Sex; each formula has sex-specific constants.",
      "Read the headline healthy BMI range for your height.",
      "Compare the four formula rows for the ideal-weight estimates.",
      "Switch units to see the same numbers in pounds.",
    ],
    example:
      "For a 175 cm man, the four equations give 68.9 kg (Robinson), 68.7 kg (Miller), 70.5 kg (Devine) and 72.0 kg (Hamwi). The healthy BMI range at 1.75 m is 56.7–76.3 kg, so the formula estimates sit near the upper half of that range. For a 160 cm woman the estimates are 54.1, 57.2, 52.4 and 52.1 kg against a healthy range of 47.4–63.7 kg. A 5 ft 9 in woman gets 141.8, 144.1, 145.9 and 144.0 lb, with a healthy range of 125.3–168.6 lb.",
    tips: [
      "Compare all four numbers rather than trusting a single formula; the spread shows how much the choice of equation matters.",
      "At the same height, Devine gives the highest estimate for men and Miller the lowest for women near average heights.",
      "The healthy BMI range is a population screen; very muscular people can sit above it without carrying excess fat.",
      "Match the unit system: centimetres return kilograms, feet and inches return pounds, because the output unit follows the height input.",
    ],
    privacy: [
      "Height and sex are used only inside the page's JavaScript and are never sent to a server.",
      "Nothing is saved between visits; reloading restores the 175 cm male defaults.",
      "The page works offline once loaded, since no formula needs a remote service.",
      "There are no accounts, cookies or third-party calls connected to the input values.",
    ],
    faqs: [
      [
        "Which formula is most accurate?",
        "None is universally best. Devine was created for drug dosing, Robinson and Miller for insurance and clinical tables, and Hamwi for diabetes meal planning; for most adults the four agree within a few kilograms, so read them as a range.",
      ],
      [
        "Why do the formulas differ?",
        "Each was fitted to different populations and measured slightly different things, such as healthiest insured lives or clinical norms. Their constants at 5 feet and per-inch increments therefore vary.",
      ],
      [
        "What if I am shorter than 5 feet?",
        "The same per-inch increment is subtracted below 5 ft, following the usual published convention. For very short or very tall heights the linear equations are less reliable, so the BMI range is a useful cross-check.",
      ],
      [
        "Why is the healthy BMI range so wide?",
        "BMI 18.5–24.9 spans a broad band of healthy weights on purpose. At 1.75 m it covers roughly 19.7 kg, which reflects how much muscle, frame size and build vary between healthy people of the same height.",
      ],
      [
        "Is ideal weight different for athletes?",
        "Yes. Equations based on height alone do not know muscle mass, so trained athletes often weigh more than the estimate while carrying little fat. Use body composition measures such as body fat percentage alongside this table.",
      ],
    ],
  },

  "one-rep-max-calculator": {
    intro:
      "This one-rep max calculator estimates the heaviest weight you could lift once from a set you have already completed. Enter the weight lifted and the number of repetitions (between 1 and 20) and choose kilograms or pounds. The headline result uses the Epley formula, weight × (1 + reps ÷ 30); the Brzycki formula, weight × 36 ÷ (37 − reps), appears in the table as a second estimate. A percentage table then converts the Epley 1RM into loads for 95%, 90%, 85%, 80%, 75% and 70% of your maximum, with an approximate rep count derived from the same equation — 95% of 1RM corresponds to about 2 reps, for example. Reps below 1 or above 20 are rejected with a note, because both equations lose accuracy far outside the 1–10 rep range.",
    bullets: [
      "Epley 1RM = weight × (1 + reps ÷ 30).",
      "Brzycki 1RM = weight × 36 ÷ (37 − reps), shown alongside as a second estimate.",
      "Load table at 95 / 90 / 85 / 80 / 75 / 70% of the Epley 1RM with estimated reps.",
      "Accepts kg or lb and keeps the unit on every row.",
      "Reps outside 1–20 show a note instead of a result; a blank weight shows the fill-in prompt.",
    ],
    steps: [
      "Enter the weight you lifted in Weight lifted.",
      "Choose Kilograms (kg) or Pounds (lb) in Unit.",
      "Enter the number of clean repetitions you completed in Reps (1–20).",
      "Read the estimated 1RM at the top and the Brzycki value in the first row.",
      "Use the percentage rows to pick training loads for back-off sets.",
      "Change reps to see how the estimate and the percentage table move.",
    ],
    example:
      "Lifting 80 kg for 5 reps gives an Epley 1RM of 80 × (1 + 5 ÷ 30) = 93.3 kg, with the Brzycki estimate at 90.0 kg. The table shows 95% = 88.7 kg (about 2 reps), 90% = 84.0 kg (~3 reps), 85% = 79.3 kg (~5 reps), 80% = 74.7 kg (~8 reps), 75% = 70.0 kg (~10 reps) and 70% = 65.3 kg (~13 reps). In pounds, 225 lb for 3 reps gives 247.5 lb on Epley and 238.2 lb on Brzycki.",
    tips: [
      "Use a set of 3–6 reps for the most reliable estimate; very high reps amplify fatigue and form breakdown.",
      "Treat the number as an estimate, not a weekly test — a true 1RM attempt is a maximal effort that needs a warm-up and a spotter.",
      "When planning a heavy attempt, use the lower of the Epley and Brzycki values as a safety margin.",
      "Percentage tables are most reliable for compound barbell lifts; machines and accessory exercises vary more between people.",
    ],
    privacy: [
      "Weight and reps are computed in the tab and never leave the device.",
      "No training history is stored; each reload starts again with 80 kg and 5 reps.",
      "The page is static and keeps working offline after the first load.",
      "No account, cookie or analytics event sees the numbers you enter.",
    ],
    faqs: [
      [
        "Which formula should I trust?",
        "Both are estimates. Epley tends to give slightly higher numbers at moderate rep ranges while Brzycki falls faster as reps increase, so showing both gives you a realistic band rather than a single false-precision figure.",
      ],
      [
        "Why are reps below 1 or above 20 rejected?",
        "The equations are fitted to sets in roughly the 1–10 rep range. Beyond 20 reps muscular endurance dominates and the estimate drifts high, while zero or negative reps are meaningless.",
      ],
      [
        "How do I use the percentage table?",
        "Multiply your 1RM by the percentage to get a working weight, then expect roughly the rep count shown. For a 93.3 kg max, 80% is 74.7 kg, which the Epley curve associates with about 8 reps.",
      ],
      [
        "Does it work in pounds?",
        "Yes. Select Pounds (lb) and every result and row is shown in pounds; the formulas are unit-agnostic, so the numbers match a kilogram calculation converted properly.",
      ],
      [
        "Can I use it for women and beginners?",
        "Yes. The equations are not sex-specific or experience-specific; they simply describe the relationship between load and repetitions. Beginners should still build technique before testing heavy singles.",
      ],
    ],
  },
};
