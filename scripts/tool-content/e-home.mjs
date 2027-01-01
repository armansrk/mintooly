export default {
  "paint-calculator": {
    intro:
      "This calculator turns a room's measurements into a paint order. It takes the room length, width and wall height in metres or feet, multiplies the room perimeter by the wall height to get the gross wall area, and subtracts 2 m² for each door and 1.5 m² for each window. The remaining paintable area is multiplied by the number of coats, divided by the coverage printed on the tin (m² per litre) to give the litres needed, and finally divided by the tin size and rounded up to whole tins. The formula treats the room as a rectangular box: 2 × (length + width) × height is the four walls, with no ceiling or floor included. Every figure updates as you type and nothing is uploaded.",
    bullets: [
      "Wall area is perimeter × height — 2 × (length + width) × height — so a 4 × 5 m room with 2.5 m walls gives 45 m² before deductions.",
      "Each door removes 2 m² and each window 1.5 m²; the deduction is shown on its own row so you can check it.",
      "Coverage is the m² per litre printed on the tin — 10 m²/L in the default, change it to match your product.",
      "Tins are rounded up: 8.30 litres of paint needs two 5 L tins, not one and a bit.",
      "The unit selector reads length, width and height as feet, multiplies them by 0.3048 and reports the result in m² and litres.",
    ],
    steps: [
      "Choose Metres or Feet in the Units selector, then enter the room length, width and wall height.",
      "Set how many doors and windows you will paint around — their areas are subtracted automatically.",
      "Type the number of coats; two is typical when changing colour.",
      "Enter the coverage in m² per litre from the paint tin and pick the tin size you can buy.",
      "Read the paintable wall area, total area for all coats, litres needed and the number of tins.",
      "Adjust coverage or tin size to compare products; the result updates on every keystroke.",
    ],
    example:
      "Take a 4 m × 5 m room with 2.5 m walls, one door and one window, painted in two coats with a paint that covers 10 m² per litre and sold in 5 L tins. The wall area is 2 × (4 + 5) × 2.5 = 45 m²; the door and window remove 2 + 1.5 = 3.5 m², leaving 41.50 m² of paintable wall. Two coats need 83.00 m² of paint, which at 10 m² per litre is 8.30 litres — so the calculator tells you to buy 2 tins. Lowering the coverage to 8 m² per litre raises the need to 10.38 litres and three tins.",
    tips: [
      "For an irregular room, measure the total wall run and enter half of it as Room length with Room width set to 0; the formula then uses exactly the run you measured.",
      "Coverage on the tin is measured on smooth, sealed plaster at ideal temperature; rough or new plaster can soak up 10–20% more paint.",
      "Buy all tins in one batch so the colour matches, and keep the leftover from the rounded-up tin for touch-ups.",
      "A primer or mist coat on bare plaster is not included — calculate it as a separate job with a different coverage.",
    ],
    privacy: [
      "Every dimension stays in the page; the arithmetic runs in your browser and no request carries your room sizes or paint choice.",
      "Nothing is saved between visits: reloading resets the fields to the 4 × 5 m example.",
      "The page is cached by the service worker, so it keeps working when the connection drops.",
      "There is no account, cookie or history; the tins figure exists only on screen.",
    ],
    faqs: [
      [
        "Why does the calculator subtract 2 m² per door and 1.5 m² per window?",
        "Those are the usual trade allowances for a standard internal door and a medium window. If your openings are larger, approximate them by adjusting the counts — for example a 0.9 × 2.1 m door is about 1.9 m², close enough to the default — or reduce the wall area yourself.",
      ],
      [
        "Should I include the ceiling?",
        "No. The formula covers walls only: 2 × (length + width) × height is the four walls without a ceiling. To paint the ceiling, add length × width to the total area or run the same job twice.",
      ],
      [
        "How many coats should I enter?",
        "Two coats is the normal recommendation for a colour change or new plaster; one coat is enough to refresh the same colour, and three may be needed when covering a dark wall with a pale one.",
      ],
      [
        "Does it work in feet?",
        "Yes. Choose Feet in the Units selector and type all three dimensions in feet; they are converted at 1 ft = 0.3048 m before the area is calculated. Results are always shown in square metres and litres.",
      ],
      [
        "What if my tin says 12 m² per litre?",
        "Type 12 into the Coverage field. The calculator divides the total area for all coats by whatever coverage you enter, so the litres and tins follow your product's label.",
      ],
    ],
  },

  "tile-calculator": {
    intro:
      "This tile calculator estimates how many tiles and boxes a floor or wall needs. Enter the covered area's length and width in metres, pick a standard tile size from the list or choose Custom and type the width and height in centimetres, then set a waste percentage and how many tiles are in a box. The area is divided by the size of one tile to get the exact count, the waste allowance is added on top, and the result is rounded up to whole tiles. The tile count is then divided by the tiles per box and rounded up again, because shops sell boxes rather than single tiles. Presets run from 10 × 10 cm mosaic to 60 × 60 cm porcelain, and the result recalculates as you type.",
    bullets: [
      "Area is length × width in metres; each tile covers (width cm ÷ 100) × (height cm ÷ 100) m².",
      "Tiles are rounded up after adding waste: a 12 m² floor with 30 × 30 cm tiles needs 147 tiles at 10% waste, not 134.",
      "Boxes are rounded up from the tile count and tiles per box, so 147 tiles at 10 per box become 15 boxes.",
      "Choosing a preset fills in the tile width and height; typing your own dimensions switches the list to Custom.",
      "A waste allowance of 10% suits a straight lay; diagonal or herringbone layouts usually need 15%.",
    ],
    steps: [
      "Measure the floor or wall and enter its length and width in metres.",
      "Pick a tile size from the list, or choose Custom size and type the width and height in centimetres.",
      "Set the waste percentage — 10% for a straight layout, 15% for diagonal or many cuts.",
      "Enter how many tiles come in one box; the default is 10.",
      "Read the tiles needed and boxes needed, with the area before and after waste in the rows.",
      "Change the tile size to compare options — the count and boxes update instantly.",
    ],
    example:
      "A 4 m × 3 m floor is 12.00 m². With 30 × 30 cm tiles (0.09 m² each) the raw count is 133.33 tiles; adding 10% waste gives 146.67, which rounds up to 147 tiles and 15 boxes of ten. Switching to 60 × 60 cm tiles (0.36 m² each) drops the count to 59 tiles after waste, so with 4 tiles per box the calculator asks for 15 boxes — the same box count because larger boxes hold fewer tiles. A custom 45 × 45 cm tile on a 3 × 3 m area needs 49 tiles after 10% waste.",
    tips: [
      "For walls, calculate each wall separately if they have different heights, and add the results.",
      "Keep one spare box from the same batch: dyes change between production runs, so a chipped tile later is hard to match.",
      "Subtract the area of a bath or fixed cabinet only if you are not tiling underneath it; small cuts around pipes are already covered by the waste allowance.",
      "Compare products by boxes needed as well as price per tile: a cheaper larger tile can need a different number of boxes.",
    ],
    privacy: [
      "Area and tile dimensions are used only for the arithmetic in the tab; nothing is sent to a server.",
      "No inputs are stored; reloading the page restores the 4 × 3 m example.",
      "The tool is cached by the service worker and keeps calculating with the network disconnected.",
      "Without cookies or accounts, there is no record of the room or tile size you typed.",
    ],
    faqs: [
      [
        "How is the tile count rounded?",
        "The calculator divides the covered area by the area of a single tile, multiplies by 1 + waste%, and rounds up to the next whole tile. Boxes are then calculated from that rounded tile count.",
      ],
      [
        "Why include waste?",
        "Tiles are cut at edges, corners and doorways, and a cracked tile during cutting wastes another one. Ten percent is normal for a straight layout; use 15% for diagonal or herringbone patterns.",
      ],
      [
        "Does it allow custom tile sizes?",
        "Yes. Choose Custom size and type any positive width and height in centimetres, for example 45 and 45 for a non-standard tile; the preset list switches to Custom automatically when you edit the dimensions.",
      ],
      [
        "What about grout?",
        "Grout is not included. It is sold by weight and depends on joint width and tile thickness, so buy it from the tile's data sheet once you know the area.",
      ],
      [
        "Can I use it for wall tiles?",
        "Yes — the maths is the same. Measure the wall area, enter it in length and width, and keep in mind that wall tiles often come 10 per box on 30 × 60 cm sizes.",
      ],
    ],
  },

  "concrete-calculator": {
    intro:
      "This concrete calculator works out how much concrete a slab or strip footing needs and converts that volume into bags or raw materials. Enter the length, width and depth of the pour, choose metres or feet, and set a waste percentage for spillage and uneven ground. In metric the result is in cubic metres; in imperial the volume is also shown in cubic yards. For premixed concrete, the wet volume plus waste is divided by 0.012 m³ — the yield of one 25 kg bag — and rounded up. For a 1:2:4 site mix, the wet volume is multiplied by 1.54 to get dry volume, split into one part cement, two parts sand and four parts gravel, with cement converted to kilogrammes at 1,440 kg/m³ and rounded to 50 kg bags.",
    bullets: [
      "Volume is length × width × depth in the chosen unit, with feet converted at 0.3048 m per foot and cubic yards at 27 ft³.",
      "The waste percentage is applied to the wet volume before bag counts are worked out — the default 5% covers spillage and a slightly uneven sub-base.",
      "Premix bags are 25 kg and yield about 0.012 m³ each; the count is always rounded up.",
      "The 1:2:4 mix uses a dry-volume factor of 1.54 and a cement density of 1,440 kg/m³ to give cement, sand and gravel.",
      "Slab and footing share the same three fields: for a footing, Length is the run of the trench, Width is the trench width and Depth is its depth.",
    ],
    steps: [
      "Choose Slab or Footing, then enter the length, width and depth (thickness) of the pour.",
      "Select metres for a metric estimate in cubic metres or feet for an imperial estimate in cubic yards.",
      "Set the waste percentage — 5% is typical for a slab cast on a flat base.",
      "Pick Premix 25 kg bags for ready-mixed bags, or 1:2:4 mix for cement, sand and gravel.",
      "Read the volume, the volume with waste, and either the bag count or the three material quantities.",
      "Switch the mix to compare a bagged product with a site mix; the numbers update immediately.",
    ],
    example:
      "A 4 m × 3 m slab that is 0.1 m thick is 4 × 3 × 0.1 = 1.20 m³. With 5% waste the volume becomes 1.26 m³, and dividing by 0.012 m³ per bag gives 105 bags of 25 kg premix. Choosing the 1:2:4 mix instead multiplies the same 1.26 m³ by 1.54 for a dry volume of 1.94 m³, giving 399.17 kg of cement (8 bags of 50 kg), 0.55 m³ of sand and 1.11 m³ of gravel. The same maths in imperial: a 9 ft × 9 ft slab 1 ft thick is 81 ft³ = 3.00 yd³ or 2.29 m³, and with 0% waste needs 192 bags of premix.",
    tips: [
      "Measure depth in the same unit as length and width: 10 cm is 0.1 m, not 10.",
      "Order premix bags in whole numbers and keep two spares; a bag that has hardened in the shed is useless.",
      "1:2:4 is a general-purpose mix; use a richer mix for structural work and follow the engineer's specification.",
      "For irregular shapes, split the pour into rectangles, calculate each one and add the volumes before rounding up.",
    ],
    privacy: [
      "Your measurements stay in the page: the volume and bag arithmetic runs in JavaScript on your own computer.",
      "No data is sent to a server or stored; closing the tab clears every field.",
      "Cached by the service worker, the page works on site with no signal.",
      "The estimate is arithmetic only — check with your supplier if their bag yield differs from 0.012 m³.",
    ],
    faqs: [
      [
        "Why do I get a different bag count from the bag's label?",
        "Yields printed on premix bags vary between brands, roughly 0.011–0.013 m³ at the recommended water content. The calculator uses 0.012 m³ per 25 kg bag; if your label says something else, divide the volume with waste by that figure to get the bag count.",
      ],
      [
        "What is the 1.54 factor?",
        "Loose sand and gravel contain air gaps, so the dry materials take more space than the wet concrete they make. Multiplying the wet volume by 1.54 gives the dry volume of loose materials you need to buy.",
      ],
      [
        "How much does cement weigh per cubic metre?",
        "1,440 kg/m³ is the standard bulk density of cement powder. The calculator converts the cement volume to kilogrammes and then to 50 kg bags, rounding up.",
      ],
      [
        "Does it handle footings?",
        "Yes — choose Footing in the Shape list; the formula length × width × depth is the same. For a strip footing enter the trench run as Length, the trench width as Width and the trench depth as Depth.",
      ],
      [
        "Why is cubic yards shown for imperial?",
        "When the dimension fields are in feet, the result also shows cubic yards because that is how ready-mix concrete is ordered in the US and UK. The cubic metre equivalent is listed underneath for comparison.",
      ],
    ],
  },

  "wallpaper-calculator": {
    intro:
      "This wallpaper calculator works out how many strips and rolls a wall or room needs. Enter the total width to cover (a single wall, or the room perimeter for a whole room), the room height, the strip width, the roll length and the pattern repeat printed on the wallpaper. The number of strips is the wall width divided by the strip width, rounded up. Each drop is the room height rounded up to a whole pattern repeat so neighbouring strips can be matched, and each roll supplies as many drops as fit in its length. Rolls are then rounded up from strips divided by strips per roll, and the leftover strips are reported so you know what is spare.",
    bullets: [
      "Strips needed = wall width ÷ (strip width ÷ 100), rounded up; a 10 m wall in 53 cm paper needs 19 strips.",
      "Drop per strip = room height rounded up to the next full pattern repeat, or just the room height when the repeat is 0.",
      "Strips per roll = roll length ÷ drop, rounded down: a 10 m roll gives four 2.5 m drops.",
      "Rolls needed = strips needed ÷ strips per roll, rounded up, with the spare strips and their length shown.",
      "Standard UK and EU paper is 53 cm wide on 10 m rolls; wide vinyl and non-woven papers are often 70 cm or 106 cm.",
    ],
    steps: [
      "Enter the wall width in metres, or the room perimeter if you are papering all four walls.",
      "Type the room height from floor to ceiling.",
      "Set the strip width and roll length from the wallpaper label (53 cm and 10 m are typical).",
      "Enter the pattern repeat in centimetres — 0 for plain or free-match paper.",
      "Read the strips needed, drop per strip, strips per roll, rolls needed and the leftover amount.",
      "Change the repeat or roll length to compare papers; the result updates as you type.",
    ],
    example:
      "A 10 m wall with 2.5 m ceilings, 53 cm strips and 10 m rolls needs ceil(10 ÷ 0.53) = 19 strips. With no pattern repeat each drop is 2.50 m, a roll gives floor(10 ÷ 2.5) = 4 strips, and 19 ÷ 4 rounds up to 5 rolls — 20 strips, leaving 1 strip (2.50 m) spare. With a 32 cm pattern repeat the drop becomes the next full repeat above 2.6 m, which is 9 × 0.32 = 2.88 m; a roll then gives only 3 strips, so the same wall needs 7 rolls and leaves 2 strips (5.76 m) over.",
    tips: [
      "Walls with doors and windows still usually need a full strip each side, so measure them as solid when adding up the width.",
      "Check the batch number on every roll — rolls from different batches can differ slightly in colour.",
      "For a whole room add the four wall widths to get the perimeter, then subtract about 0.6 m per door if you want a tighter estimate.",
      "Cut drops from the roll in order and label each strip with its wall position when the pattern is large.",
    ],
    privacy: [
      "Wall sizes and roll dimensions are processed in the browser; no request sends them anywhere.",
      "Fields reset to the 10 m wall example when the page is reloaded — nothing is kept.",
      "The service worker caches the page, so it keeps working in a room with no signal.",
      "No account or cookie stores which wallpaper you are planning.",
    ],
    faqs: [
      [
        "How is the pattern repeat applied?",
        "The drop length is the room height rounded up to the next multiple of the repeat. A 2.6 m height with a 32 cm repeat becomes 9 × 0.32 = 2.88 m, so each strip is cut longer than the wall and trimmed at the ceiling and skirting.",
      ],
      [
        "Should I use the room perimeter?",
        "Yes for whole-room jobs: add the four wall widths and enter the total in Wall width. The calculator then treats the room as one continuous run, which is what wallpapering a room effectively is.",
      ],
      [
        "What if my paper is a free match?",
        "Enter 0 in Pattern repeat. With no repeat, strips can be cut to exactly the room height and no trimming allowance is added.",
      ],
      [
        "Does it include a trimming allowance?",
        "No — each drop is cut to the room height or the rounded repeat length. If you trim at the ceiling and skirting line by hand, add 5–10 cm to your cutting length, or simply enter a slightly taller room height.",
      ],
      [
        "Why does a 32 cm repeat change the roll count so much?",
        "Because the usable drop grows from 2.50 m to 2.88 m and only three drops fit a 10 m roll instead of four. Fewer drops per roll means more rolls for the same number of strips.",
      ],
    ],
  },

  "room-area-calculator": {
    intro:
      "This room area calculator finds the floor area and perimeter of four common room shapes: rectangle, triangle, circle and trapezoid. Choose a shape and fill in its dimensions in metres; the result is shown in square metres and square feet, with the perimeter (or circumference for a circle) in metres and feet. Rectangles use length × width, triangles use Heron's formula on all three sides so the area and perimeter are exact for any triangle, circles use πr² and 2πr, and trapezoids use (side A + side B) ÷ 2 × height with the perimeter calculated for an isosceles shape. A note adds 10% for cutting waste and gives the area of flooring or paint you would buy.",
    bullets: [
      "Rectangle area = length × width; perimeter = 2 × (length + width).",
      "Triangle area is computed from all three sides with Heron's formula, and the three sides must satisfy the triangle inequality.",
      "Circle results use the radius: πr² for the area and 2πr for the circumference.",
      "Trapezoid area = (side A + side B) ÷ 2 × height; the perimeter assumes both sloping sides are equal.",
      "Areas are converted at 1 m² = 10.7639 ft² and lengths at 1 m = 3.28084 ft.",
    ],
    steps: [
      "Choose the room shape: Rectangle, Triangle, Circle or Trapezoid.",
      "Enter the dimensions in metres — the fields change to match the shape.",
      "Read the area in square metres and square feet above the table.",
      "Check the perimeter or circumference row for skirting, borders or trim.",
      "Use the 10% note as the quantity to buy for flooring or paint.",
      "Switch shapes or edit a value; the result recalculates straight away.",
    ],
    example:
      "A rectangular room 4 m by 5 m has an area of 20.00 m² (215.28 ft²) and a perimeter of 18.00 m — enough skirting for the four walls. Adding 10% for cutting waste gives 22.00 m² of flooring to buy. The same tool on a circular room of radius 3 m returns 28.27 m² (304.34 ft²) and a circumference of 18.85 m, while a triangular room with sides 3, 4 and 5 m gives exactly 6.00 m² and 12.00 m of perimeter — the classic right-angled triangle.",
    tips: [
      "Measure from wall to wall at floor level for the area and add 10% waste for plank or tile cutting.",
      "For rooms that are not a single shape, split them into rectangles, calculate each and add the areas.",
      "For skirting, use the perimeter row and subtract door openings that reach the floor.",
      "The trapezoid perimeter assumes equal sloping sides; for an irregular four-sided room, measure the walls individually.",
    ],
    privacy: [
      "Dimensions are read and calculated entirely in the browser tab; nothing is uploaded.",
      "Reloading resets the fields to the 4 × 5 m example — no history is kept.",
      "The page is cached for offline use, so room measurements never need a connection.",
      "There is no account, so the result exists only on this screen until you close the tab.",
    ],
    faqs: [
      [
        "How do I calculate the area of an irregular room?",
        "Split it into shapes the calculator knows — most rooms break into rectangles and a triangle — work out each one, and add the areas together.",
      ],
      [
        "Why do I need all three sides for a triangle?",
        "A base and height are enough for the area, but the perimeter needs the other two sides. Heron's formula uses all three sides, and the calculator rejects lengths that cannot form a triangle such as 1, 2 and 10.",
      ],
      [
        "Is the perimeter of a trapezoid exact?",
        "Only when the two sloping sides are equal. Given side A, side B and the height, each sloping side is the square root of height² + ((B − A) ÷ 2)². For a general trapezoid, measure the sloping sides yourself.",
      ],
      [
        "Why show square feet as well as square metres?",
        "One square metre is 10.7639 square feet, and many flooring and paint products are sold in imperial units. Both totals are shown so the figure can be used directly with either catalogue.",
      ],
      [
        "Does a circle need the diameter?",
        "Enter the radius — half the diameter. The area is πr² and the circumference is 2πr, so a 6 m diameter room uses a radius of 3 m.",
      ],
    ],
  },

  "flooring-calculator": {
    intro:
      "This flooring calculator estimates how many packs and planks a room needs. Enter the room length and width in metres, a waste percentage (8% by default), the coverage of one pack in square metres and the size of a plank in centimetres. The room area is multiplied by one plus the waste percentage, then divided by pack coverage and rounded up to whole packs; the same area is divided by the area of one plank and rounded up to get the plank count. If you enter a price per pack, the total cost is shown as packs × price; leave the price at 0 and the cost row is omitted. All results are plain numbers, so any currency works.",
    bullets: [
      "Room area = length × width; area incl. waste = area × (1 + waste% ÷ 100).",
      "Packs needed = area incl. waste ÷ pack coverage, rounded up — 21.60 m² at 2.20 m² per pack is 10 packs.",
      "Planks needed = area incl. waste ÷ plank area (length cm × width cm ÷ 10,000), rounded up.",
      "The cost row appears only when a price per pack above zero is entered; it is rounded to two decimals.",
      "The default plank is 120 × 20 cm (0.24 m²), typical of laminate and click vinyl planks.",
    ],
    steps: [
      "Enter the room length and width in metres.",
      "Set the waste percentage — 8% covers cutting at the walls, 10–15% for diagonal or herringbone layouts.",
      "Type the pack coverage printed on the label and the plank size in centimetres.",
      "Optionally enter a price per pack to see the total cost.",
      "Read the room area, area with waste, packs needed and planks needed.",
      "Try a different plank size or pack coverage to compare products.",
    ],
    example:
      "A 4 m × 5 m room has an area of 20.00 m². Adding 8% waste gives 21.60 m², which at 2.20 m² per pack needs ceil(9.82) = 10 packs. With 120 × 20 cm planks — 0.24 m² each — the plank count is ceil(21.60 ÷ 0.24) = 90 planks. Entering a price of 35 per pack adds a Cost row of 350.00; leaving the price at 0 hides that row. A 5 m × 6 m room at 10% waste with 24 per pack gives 15 packs, 138 planks and a cost of 360.00.",
    tips: [
      "Round room dimensions up to the nearest few centimetres — an under-measure cut by a saw is far cheaper than a short board.",
      "Keep one spare pack for future repairs; dye lots differ between production runs.",
      "The plank count is a guide: the waste percentage covers cuts, not a specific stagger pattern.",
      "Compare products by packs and price per pack, not the headline price per square metre alone.",
    ],
    privacy: [
      "Room sizes, plank size and price stay in the browser tab; the arithmetic never leaves the device.",
      "No input is stored between visits — reloading returns to the 4 × 5 m example.",
      "The page is cached by the service worker and continues to work offline in a shop with no signal.",
      "There is no sign-up, cookie or history of the estimates you make.",
    ],
    faqs: [
      [
        "Why is the cost row missing?",
        "The Cost row only appears when Price per pack is greater than 0. The default 0 hides it so the calculator can be used for quantities alone without showing a misleading zero cost.",
      ],
      [
        "Should I add 10% instead of 8%?",
        "8% suits a straightforward plank layout with few cuts. Diagonal, herringbone or rooms with many doorways are safer at 10–15%.",
      ],
      [
        "Why does the plank count differ from packs × planks per pack?",
        "The plank count is rounded up independently from the area with waste, while packs are rounded up from pack coverage. When actually ordering by the box, compare the two and pick the higher figure.",
      ],
      [
        "Can I use feet?",
        "The fields are in metres. If you measured in feet, multiply each dimension by 0.3048 first, or convert with the site's length converter and then enter the metre values.",
      ],
      [
        "Does the calculator work offline?",
        "Yes. Once the page has loaded, a service worker serves it from the device, so the estimates keep working with no network connection — useful in a showroom or on site.",
      ],
    ],
  },
};
