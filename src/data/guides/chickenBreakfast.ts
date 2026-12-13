import type { Guide } from "./types";

export const CHICKEN_BREAKFAST: Record<string, Guide> = {
  chxmuffins: {
    equipment: [
      "12-cup mini muffin tin",
      "Pastry brush or a bit of paper towel, for oil",
      "Mixing bowl and a fork",
      "Oven, heated to 375°F (190°C)",
    ],
    prep: [
      "Oil every cup of the tin, including the rim. Egg sticks hard if you skip a cup.",
      "Shred the chicken finer than a pea before it goes near the eggs. It should already be cooked to 165°F (74°C).",
      "Dice the pepper into pieces about the size of a pea (1 cm). Chop the spinach into ribbons, then across into bits.",
    ],
    total: "About 30 min",
    handsOn: "About 10 min",
    mistakes: [
      "Muffins stuck in the tin: you missed a spot of oil. Run a small knife around the edge, then twist the muffin. Oil more generously next time.",
      "Watery centers: the tin was too full, or the oven was still cold. Bake another 2–3 min. A set center does not jiggle when you shake the tin.",
      "Chicken still in long shreds: pull them apart with two forks until nothing is longer than a pea. Long shreds are hard for her to chew.",
    ],
    steps: [
      {
        t: "Heat the oven and grease the tin",
        d: "Turn the oven to 375°F (190°C). While it heats, brush every cup of a 12-cup mini muffin tin with oil, sides and bottom. The oil should look shiny, not pooled. A cold oven makes the outsides brown before the egg sets.",
      },
      {
        t: "Shred the chicken finer than a pea",
        technique: "cut-raw-chicken",
        d: "Use chicken that is already cooked to 165°F (74°C) and white all the way through. Pull it into shreds with two forks, then keep pulling until every piece is smaller than a pea. If you are cooking the chicken from raw first, cut it on its own board and wash that board before you touch the eggs. No salt.",
      },
      {
        t: "Stir the egg mixture",
        d: "Crack 6 eggs into a bowl and beat them with a fork until the yolks and whites are one color, about 20–30 sec. Stir in the chicken, the pea-sized pepper, the spinach, the cheddar, and 2 tbsp flour. The batter looks yellow with green and red flecks. No salt and no honey.",
      },
      {
        t: "Fill and bake",
        d: "Spoon the batter into the cups, almost to the brim. Bake 14–16 min. They are done when the tops are golden at the edges, the centers do not wobble, and a piece of chicken in the middle is steaming hot. If the center still looks wet, give them 2 min more.",
      },
      {
        t: "Serve it to a 17-month-old",
        d: "Rest the tin 5 min, then run a knife around each muffin. Cool until you can hold a piece comfortably on your lip, warm and not hot. Cut her muffin into small soft pieces. Squash a piece of pepper and a shred of chicken between your fingers. If either one fights back, cut smaller or cook the muffins a little longer. No honey.",
      },
    ],
  },
  keemapara: {
    equipment: [
      "A 10-inch skillet with a lid, for the filling",
      "A mixing bowl, for the dough",
      "A rolling pin and a lightly floured board",
      "A flat tawa or a heavy skillet",
      "A food thermometer",
    ],
    prep: [
      "Chop the tomato into pieces smaller than a pea. Grate the carrot on the small holes.",
      "Measure the spices before you turn on the heat. This filling moves quickly.",
      "Plan to cool the filling completely before it touches the dough. Hot filling makes the bread tear.",
    ],
    total: "About 55 min, including the dough rest and cooling",
    handsOn: "About 25 min",
    mistakes: [
      "Filling is watery and the bread tears: cook it another 1–2 min, stirring, until it looks moist but no liquid pools. Then cool it.",
      "Paratha is raw in the middle and dark outside: the tawa is too hot. Medium looks like a drop of water sizzling gently, not dancing and vanishing. Turn it down and cook the next one longer.",
      "Dough springs back and will not roll: it needs the 15 min rest. Cover it with a damp cloth and wait.",
    ],
    steps: [
      {
        t: "Cook the keema until it is white through",
        technique: "cut-raw-chicken",
        d: "Warm 1 tsp oil in a skillet on medium. Medium looks like a soft shimmer, not smoke. Add the chopped tomato, ¼ tsp turmeric, and ½ tsp coriander. Stir 1 min until the tomato softens and smells sweet. Add 250 g minced chicken, the grated carrot, and the peas. Break the chicken up with a spoon. Cook 6–8 min, stirring, until there is no pink anywhere and the thickest bit reads 165°F (74°C). The filling should look moist, not soupy. No salt and no chilli. Spread it on a plate and cool it completely. Wash the board and spoon before you make the dough.",
      },
      {
        t: "Knead a soft dough and let it rest",
        technique: "knead-dough",
        d: "Put 1 cup atta in a bowl. Add water a spoon at a time and mix until it comes together. Knead 2–3 min until the dough is soft and smooth, like an earlobe. Cover with a damp cloth and rest 15 min. If it cracks while you knead, wet your hand and knead that water in.",
      },
      {
        t: "Stuff six small breads",
        technique: "roll-paratha",
        d: "Divide the dough into 6 balls. Roll one into a small circle, thicker in the middle. Add a spoon of cooled keema, leaving a finger-width of bare dough at the edge. Pinch the edges closed with no hole, set the seam down, and roll gently until the bread is about as thick as your little finger. Keep the other balls covered so they do not dry out.",
      },
      {
        t: "Griddle until both sides have brown spots",
        d: "Heat a tawa on medium. A drop of water should sizzle and vanish in a couple of seconds, not instantly. Cook one paratha 2–3 min a side with a few drops of oil. It is done when both sides have light brown spots and the center feels hot and soft, not doughy. If the spots turn black in the first minute, the pan is high: slide it off the heat for 20 sec.",
      },
      {
        t: "Serve it to a 17-month-old",
        d: "Cool until warm, not steaming. Tear her piece into soft bits about the size of a pea. Squash a pea between your fingers. If it is still firm, it is not soft enough for her. Serve with plain yogurt. The linked video uses more spice and salt. This version leaves those out. No honey and no whole nuts.",
      },
    ],
  },
  chxhash: {
    equipment: ["A 10-inch skillet with a lid", "A cutting board and a sharp knife", "A fork, for the mash test"],
    prep: [
      "Peel the sweet potato and cut it into even 1 cm cubes before the pan goes on.",
      "Shred the chicken finer than a pea. It must already be cooked to 165°F (74°C).",
      "Chop the spinach into small bits so it wilts into the hash instead of staying in leaves.",
    ],
    total: "About 22 min",
    handsOn: "About 12 min",
    mistakes: [
      "Potato is browned but still hard in the middle: the pan was uncovered or the heat was high. Add 2 tbsp water, cover, and cook on low until a cube mashes.",
      "Hash is dry and sticking: add a splash of water and stir. Low heat with the lid on steams the potato. High heat only browns it.",
      "A cube will not squash: mash that piece with a fork before it goes on her plate.",
    ],
    steps: [
      {
        t: "Cut the sweet potato into pea-sized cubes",
        technique: "cube-sweet-potato",
        d: "Peel 1 medium sweet potato. Cut a flat side so it does not roll, then cut slabs, sticks, and cubes about 1 cm across, the size of a pea. Try to keep them the same size so they finish together.",
      },
      {
        t: "Steam the cubes until they mash",
        d: "Warm 1 tsp oil in a skillet on medium. Medium looks like a gentle shimmer. Add the cubes and 2 tbsp water, cover, and cook 8–10 min. Stir once halfway. They are done when a cube mashes easily with a fork and the edges look soft, not crisp. If the pan goes dry, add another splash of water. If they brown hard in the first 2 min, the heat is high: turn it to low.",
      },
      {
        t: "Warm the chicken and wilt the spinach",
        d: "Stir in 1 cup of chicken that is already cooked to 165°F (74°C) and shredded finer than a pea, then the spinach. Cook uncovered 2–3 min until the spinach is dark and soft and the chicken is steaming hot. No salt. Skip pepper on her portion.",
      },
      {
        t: "Serve it to a 17-month-old",
        d: "Rest until warm, not hot. Mash any cube that does not squash between your fingers. Pieces on her plate should be smaller than her fingertip and soft all the way through. No honey and no whole nuts.",
      },
    ],
  },
  congee: {
    equipment: ["A wide heavy pot with a lid", "A whisk or a fork", "A food thermometer", "Tongs, for lifting the chicken"],
    prep: [
      "Rinse the rice in a bowl until the water is mostly clear. Drain it.",
      "Pat the chicken thighs dry. Leave them whole for now so they are easy to lift out.",
      "Peel a coin of ginger if you are using it. You will take it out at the end.",
    ],
    total: "About 55 min",
    handsOn: "About 10 min, plus a stir every 10 min",
    mistakes: [
      "Rice is stuck in a brown layer on the bottom: the heat was too high or you skipped a stir. Scrape up what you can, add a splash of water, and keep the bubbles tiny.",
      "Porridge is as thick as mashed potato: whisk in hot water a spoon at a time until it is about as thick as yogurt.",
      "Chicken shreds are long: keep pulling with two forks until nothing is longer than a grain of rice. Long pieces are a choking risk in a soft porridge.",
    ],
    steps: [
      {
        t: "Rinse the rice",
        d: "Put ½ cup jasmine rice in a bowl, cover it with water, and swish with your fingers. Pour off the cloudy water. Repeat once or twice until the water is only a little cloudy. Drain well. Rinsing keeps the porridge from turning gluey too fast.",
      },
      {
        t: "Start the pot",
        technique: "cut-raw-chicken",
        d: "Put the rice, 5 cups water, 2 boneless skinless chicken thighs (about 200 g), and 1 thin slice of ginger in a wide pot. The chicken should be in one layer, covered by the water. Bring it to a boil on high. A boil is big bubbles that do not stop when you stir. Then turn the heat down. Wash your hands and the board after touching the raw chicken.",
      },
      {
        t: "Simmer until the rice breaks down",
        d: "Keep a gentle simmer 45–50 min. A simmer is small bubbles that break the surface slowly, not a rolling boil. Stir every 10 min, scraping the bottom, so it does not stick. It is ready when the rice grains have burst and the pot looks like thick cream. The chicken should read 165°F (74°C) in the thickest part and be white all the way through.",
      },
      {
        t: "Shred the chicken and whisk the porridge",
        d: "Lift out the chicken. Discard the ginger slice. Shred the meat very fine with two forks, smaller than a grain of rice, and stir it back in. Whisk for about 1 min so the rice breaks into a silky porridge. If it is thicker than yogurt, loosen it with hot water. No salt and no soy sauce. The linked video salts the porridge. Leave salt out of her bowl.",
      },
      {
        t: "Serve it to a 17-month-old",
        d: "Cool until warm. Offer it on a spoon. Drag a spoon through her bowl and look for firm bits of chicken. If you find one, shred it smaller. The texture should be smooth enough that nothing needs chewing in a big piece. No honey.",
      },
    ],
  },
  omrolls: {
    equipment: ["A small nonstick skillet, about 8 inches", "A fork and a bowl", "A spatula", "A cutting board that is clean, not the one that touched raw chicken"],
    prep: [
      "Shred the chicken finer than a pea. It must already be cooked to 165°F (74°C).",
      "Chop the spinach into small bits so it cooks in the thin egg.",
      "Have the pan, oil, and a plate ready. A thin omelette sets in about 2 min and you cannot walk away.",
    ],
    total: "About 13 min",
    handsOn: "About 10 min",
    mistakes: [
      "The egg scrambles instead of making a round: the pan was too hot. Low heat looks like the oil barely moving. Pour the next one into a cooler pan.",
      "The roll cracks: you waited until it was crisp. Slide it out while it is still flexible and pale gold, then roll.",
      "A wet shiny patch in the middle: that egg is not set. Put it back on low heat for 30 sec. She should not get runny egg.",
    ],
    steps: [
      {
        t: "Beat the eggs with the chicken and spinach",
        d: "Whisk 3 eggs and 1 tbsp milk until the color is even, about 20–30 sec. Stir in ⅓ cup chicken shredded finer than a pea and ½ cup finely chopped spinach. The chicken should already be white all the way through and cooked to 165°F (74°C). No salt.",
      },
      {
        t: "Cook one thin round",
        d: "Warm a third of the 1 tsp oil in a small nonstick pan on low. Low means the oil loosens and shines but does not ripple hard. Pour in a third of the eggs and tilt the pan so the egg covers the bottom in a thin round. Cook about 2 min. It is done when the top looks matte, not shiny or wet, and the edge lifts with a spatula.",
      },
      {
        t: "Roll it while it is still flexible",
        d: "Slide the round onto a clean board. While it is still bendy, roll it into a tight log with the seam down. Let that log cool 2 min so the center is not steamy. Repeat with the rest of the egg, adding a little oil each time.",
      },
      {
        t: "Slice into coins",
        d: "Cut the cooled log into rounds about the thickness of your finger. If a coin looks bigger than a bottle cap, cut it in half. Look at the spiral. You should see set egg, not a wet line.",
      },
      {
        t: "Serve it to a 17-month-old",
        d: "The egg should be fully set, with no wet center, and cool enough that you can hold a coin on your lip. Offer a few pieces at a time. No honey and no whole nuts.",
      },
    ],
  },
  chxapple: {
    equipment: ["A box grater and a clean cloth", "A mixing bowl", "A skillet", "A food thermometer", "Damp hands, for shaping"],
    prep: [
      "Peel the apple, grate it on the large holes, then squeeze it hard in a cloth. Wet apple makes the patties fall apart.",
      "Set out the oats and sage before you touch the raw chicken.",
      "Plan a clean-up: raw chicken stays in one bowl, and you wash your hands before you touch the plate of cooked patties.",
    ],
    total: "About 20 min",
    handsOn: "About 15 min",
    mistakes: [
      "Patties crumble when you flip them: the apple was still wet, or you flipped before the first side set. Squeeze the apple harder next time, and wait until the edge looks opaque before you turn them.",
      "Brown outside, pink inside: the heat was high or the patty was too thick. Keep them about ½ inch thick and finish on medium until the center reads 165°F (74°C).",
      "They feel dry for her: thigh meat should stay moist. Offer a smaller crumb with a spoon of yogurt. Do not keep frying a patty that is already at 165°F.",
    ],
    steps: [
      {
        t: "Grate the apple and mix the meat",
        technique: "cut-raw-chicken",
        d: "Peel ½ small apple, grate it, and squeeze it in a cloth until it stops dripping. Stir 250 g ground chicken thigh, the apple, 2 tbsp quick oats, and ¼ tsp sage just until combined. Stop when you no longer see streaks of apple. Overmixing makes the patties tough. No salt, no honey, and no maple syrup. Wash your hands.",
      },
      {
        t: "Shape eight small patties",
        d: "Wet your hands so the meat does not stick. Divide the mix into 8 even mounds and flatten each one to about ½ inch thick, a bit wider than a bottle cap. The same thickness means they finish together. Set them on a clean plate.",
      },
      {
        t: "Brown the first side",
        d: "Warm 1 tsp oil in a skillet on medium. Medium looks like a soft shimmer, not smoke. Lay the patties in without crowding. Cook 4–5 min without moving them. The edge turns from pink to opaque and the bottom is golden. If they blacken in the first minute, the heat is high: take the pan off for 20 sec.",
      },
      {
        t: "Flip and cook to 165°F",
        d: "Turn each patty and cook 4–5 min a side more. They are done when both sides are golden and the center of a patty reads 165°F (74°C) and is white all the way through, with no pink. Rest them 3 min so the juices settle.",
      },
      {
        t: "Serve it to a 17-month-old",
        d: "Break her portion into moist crumbs about the size of a pea. A crumb should squash, not feel dry or rubbery. If it feels firm, offer a smaller piece with a sip of milk or a spoon of yogurt. Thigh meat stays softer than breast. No whole nuts and no honey.",
      },
    ],
  },
};
