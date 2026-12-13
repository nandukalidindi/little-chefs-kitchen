import type { Guide } from "./types";

const serve = "Serve it to a 17-month-old";

export const OTHER_GUIDES: Record<string, Guide> = {
  pancakes: {
    equipment: ["A blender", "A nonstick skillet", "A plastic spatula", "A ¼-cup measure"],
    prep: [
      "Wash the spinach and slice the bananas.",
      "Measure the flour and keep it out of the blender until the green mix is smooth.",
      "Set the pan on medium and have the oil next to the stove.",
    ],
    total: "About 25 min",
    handsOn: "About 20 min",
    mistakes: [
      "Green flecks left in the batter: blend another 10 sec. The spinach should disappear.",
      "Pancakes are raw in the middle and dark outside: the pan is high. Medium is a gentle sizzle, not smoke. Make the next ones smaller.",
      "They tear when you flip: the top was still wet. Wait until bubbles pop and leave holes.",
    ],
    steps: [
      {
        t: "Blend everything except the flour",
        d: "Put the spinach, sliced bananas, eggs, milk, vanilla, flaxseed, baking powder, and cinnamon in the blender. Leave the flour out. Blend on high 20–30 sec until the mix is smooth and you cannot see spinach flecks.",
      },
      {
        t: "Stir in the flour",
        d: "Add 1 cup whole wheat flour. Pulse two or three times, or stir, until the flour just disappears. A few lumps are fine. If you blend it smooth and long, the pancakes turn tough.",
      },
      {
        t: "Cook the first side",
        d: "Rub a little coconut oil or unsalted butter in a skillet on medium. Medium looks like the fat shimmering, not smoking. Pour small rounds, about 8 cm across. Cook 3–4 min. They are ready to flip when bubbles cover the top, several bubbles have popped, and the edge looks set.",
      },
      {
        t: "Flip and finish",
        technique: "flip-pancake",
        d: "Slide a plastic spatula under the middle and flip away from you. Cook about 3 min more. The second side should be golden and the center should spring back when you tap it. Do not press the pancake down.",
      },
      {
        t: serve,
        d: "Cool until warm. Cut into strips or small squares, about the width of your finger. Offer mashed berries or plain yogurt to dip. Skip syrup. No honey and no whole nuts.",
      },
    ],
  },
  oatcups: {
    equipment: ["A mini muffin tin or silicone molds", "A bowl", "Oven at 375°F (190°C)"],
    prep: [
      "Grease the molds. Snip the raisins into bits smaller than a pea. Whole raisins are sticky and easy to choke on.",
      "Warm the milk until it is hot to the touch, not boiling. Boiling milk can make the oats gummy.",
      "Leave out the optional honey. Maple syrup is optional too. She does not need the sweetener.",
    ],
    total: "About 30 min",
    handsOn: "About 10 min",
    mistakes: [
      "Cups fall apart: the milk was not hot enough to soften the oats, or you skipped the 5 min sit. Let the next batch sit until the oats look swollen.",
      "Raisins are still whole: snip them with scissors before they go in the bowl.",
      "They are hard the next day: warm one for 10 sec and check it is soft before you hand it over.",
    ],
    steps: [
      {
        t: "Heat the oven and grease the molds",
        d: "Heat the oven to 375°F (190°C). Grease a mini muffin tin or silicone molds so the cups come out in one piece.",
      },
      {
        t: "Mix and soak",
        d: "Stir the ground oats, chia, cinnamon, vanilla, and snipped raisins in a bowl. Skip the honey. Stir in ¾ cup hot milk. Let it sit 5 min. The oats should look swollen and the mix should be thick, like porridge, not watery.",
      },
      {
        t: "Fill and bake",
        d: "Spoon about 1 tbsp into each cup. Bake 10–14 min, until the edges are golden and the center looks set, not wet. A cup should not jiggle when you nudge the tin.",
      },
      {
        t: serve,
        d: "Cool in the pan 5–10 min, then on a rack until warm. Break one open and check there is no whole raisin. Offer a small piece. No honey.",
      },
    ],
  },
  eggmuffins: {
    equipment: ["A 12-cup mini muffin tin", "A bowl", "Oven at 350°F (175°C)"],
    prep: [
      "Grate the onion and the squash on the small holes so there are no chunks.",
      "Drain the cottage cheese so the muffins are not watery.",
      "Oil the tin well. Egg sticks.",
    ],
    total: "About 35 min",
    handsOn: "About 10 min",
    mistakes: [
      "A wet middle: bake another 2–3 min. Done means the center is firm when you press it.",
      "They stick: oil the rim as well as the cup, and run a knife around before you lift.",
      "Big pieces of squash: grate finer. A strand longer than a pea is too much for her.",
    ],
    steps: [
      {
        t: "Heat the oven and grease the tin",
        d: "Heat the oven to 350°F (175°C). Grease 12 mini muffin cups, sides and bottom, until they look shiny.",
      },
      {
        t: "Stir the eggs and the cheese",
        d: "Stir the grated onion, grated squash, beaten eggs, drained cottage cheese, cheddar, and Parmesan in a bowl until the color looks even. No extra salt.",
      },
      {
        t: "Fill and bake until firm",
        d: "Spoon the mix into the cups, about to the brim. Bake 18–20 min. They are done when the edges are golden and the center is firm, not wobbly. Press one gently. It should spring back.",
      },
      {
        t: serve,
        d: "Rest 5 min in the pan. Run a knife around each muffin. Cool until warm. Halve or quarter each one and look at the center. It should be fully set, with no wet egg. No honey.",
      },
    ],
  },
  ragidosa: {
    equipment: ["A bowl and a whisk", "A flat tawa or nonstick skillet", "A ladle", "A spatula"],
    prep: [
      "Leave the chillies out of her batter. Use a pinch of salt, not the full teaspoon, in the batter she will eat.",
      "Chop the onion into pieces smaller than a pea. Grate the carrot and the ginger.",
      "The pan must be very hot before you pour. A cold pan makes a soggy dosa.",
    ],
    total: "About 30 min",
    handsOn: "About 25 min",
    mistakes: [
      "The batter is lumpy: whisk harder, or blend it for 10 sec. Lumps cook into hard bits.",
      "The dosa tears when you lift it: the batter was too thin or you poured too wide. Add a spoon of rice flour and pour a smaller circle.",
      "It is brown in 30 seconds: the pan is too hot. Lift it off for 20 sec, then roast the next one more slowly.",
    ],
    steps: [
      {
        t: "Whisk a lump-free batter",
        technique: "grate-ginger",
        d: "Whisk the rice flour, ragi flour, rava, cumin, a pinch of salt for her batch, and 3 cups water until you see no lumps. It should look like thin cream.",
      },
      {
        t: "Stir in the vegetables",
        technique: "dice-onion",
        d: "Stir in the onion chopped smaller than a pea, the grated carrot, the grated ginger, curry leaves, and coriander. Leave out the chillies for her. The bits of vegetable should be small enough to chew.",
      },
      {
        t: "Thin it until it pours",
        d: "Add about 1 cup more water, a splash at a time, until the batter pours in a ribbon. For her, stop a little thicker than a crepe batter so the dosa stays soft.",
      },
      {
        t: "Pour and roast",
        d: "Heat a tawa until a drop of water skitters and vanishes. Pour a ladle of batter and spread it in a circle with the back of the ladle. Drizzle 1 tsp oil around the edge. Roast about 2 min, until the underside has light brown spots and the top looks dry. You do not have to flip a thin dosa. If you want it softer, cover the pan for 30 sec.",
      },
      {
        t: serve,
        d: "Cool until warm. Tear into strips she can hold. A slightly thicker dosa is easier to chew than a paper-crisp one. No whole nuts and no chilli.",
      },
    ],
  },
  upma: {
    equipment: ["A wide pan with a lid", "A small tempering pan, or the same pan in two stages", "A whisk or a wooden spoon"],
    prep: [
      "Leave out the cashews, or grind them to a powder. Whole nuts are a choking hazard. Skip the green chilli.",
      "Soak the chana dal and urad dal 10 min so they soften.",
      "Chop the onion into 1 cm pieces and mince the ginger.",
    ],
    total: "About 30 min",
    handsOn: "About 25 min",
    mistakes: [
      "The rava turns into lumps: you poured it in too fast. Rain it in a little at a time and stir in one direction.",
      "Mustard seeds burned: the oil was smoking. Start again. They should pop and stay brown, not black.",
      "It is stiff after it sits: stir in a spoon of hot water before you serve her.",
    ],
    steps: [
      {
        t: "Dry-roast the rava",
        d: "Put 1 cup rava in a dry pan on medium. Medium looks like a gentle heat you can hold your hand over for a second. Stir 5–6 min until it smells toasty and turns a shade darker. Tip it into a bowl.",
      },
      {
        t: "Temper the seeds",
        technique: "temper-spices",
        d: "Heat 1½ tbsp oil on medium until it shimmers. Add 1 tsp mustard seeds. When they pop, about 20–30 sec, add a pinch of hing, the soaked dals, and the minced ginger. Skip the cashews for her, or use them ground fine. Stir 1 min. The dal should look pale gold, not dark brown.",
      },
      {
        t: "Soften the onion and peas",
        technique: "dice-onion",
        d: "Add the onion, cut into 1 cm pieces, and the curry leaves. Skip the green chilli. Cook 2–3 min until the onion is soft and see-through. Add the peas and cook 2 min more.",
      },
      {
        t: "Boil, then rain in the rava",
        d: "Add 3 cups water, a small pinch of salt for her, the cilantro, and the lemon juice. Bring it to a boil, big bubbles. Turn the heat to low and rain in the roasted rava a little at a time, stirring one way, so lumps do not form. It should look like thick porridge.",
      },
      {
        t: "Steam it under a lid",
        d: "Cover the pan and cook on low 2 min. Turn the heat off, stir in 1 tsp ghee, cover 1 min more, then fluff with a fork. The rava should look soft and separate into a moist crumble, not a dry brick and not a soup.",
      },
      {
        t: "Serve it to a 17-month-old",
        d: "Cool until warm. Mash any pea that does not squash between your fingers. No whole cashews, no chilli, and only a light hand with the salt.",
      },
    ],
  },
  chilla: {
    equipment: ["A blender", "A nonstick skillet", "A ladle", "A spatula"],
    prep: [
      "Rinse and soak the dal 3–4 h or overnight. A short soak stays gritty.",
      "Skip the green chilli for her batter. Use a pinch of salt, not the full teaspoon.",
      "Chop the onion and cilantro small, and grate the carrot.",
    ],
    total: "About 30 min after the soak",
    handsOn: "About 20 min",
    mistakes: [
      "The batter is as thick as dough: add water 1 tbsp at a time until it pours like a pancake batter.",
      "The chilla is raw in the center: you had the heat too high. Cook on medium until the surface looks dry, then flip.",
      "It sticks: the pan was not hot enough, or you skipped the oil. Wait until a drop of water skitters.",
    ],
    steps: [
      {
        t: "Soak the dal",
        d: "Rinse 1 cup yellow moong dal 2–3 times, until the water is mostly clear. Soak 3–4 h or overnight. Drain it. The dal should break easily if you pinch a grain.",
      },
      {
        t: "Grind a thick batter",
        technique: "grate-ginger",
        d: "Blend the dal with the cumin, a pinch of salt, the ginger, and ½ cup water plus a few extra spoons. Skip the chilli for her. Stop when the batter is thick and pourable, like pancake batter, with no whole grains left.",
      },
      {
        t: "Stir in the vegetables",
        technique: "dice-onion",
        d: "Stir in the onion chopped small, the cilantro, the grated carrot, the ajwain, and the turmeric. The vegetables should be in tiny pieces, not chunks.",
      },
      {
        t: "Spread and cook both sides",
        d: "Heat a nonstick pan on medium until a drop of water skitters. Oil it lightly. Pour a small ladle in the center and spread it outward into a circle about 15 cm, not a huge one. Oil the edges. Cook until the underside is lightly golden and the top looks set, then flip and press gently until the second side has golden spots and the center is cooked through, not doughy.",
      },
      {
        t: serve,
        d: "Cool until warm. Cut into strips she can grab. Make hers small and a little thicker so they stay soft. No chilli and no whole nuts.",
      },
    ],
  },
  khichdi: {
    equipment: ["A pressure cooker or a heavy lidded pot", "A small tempering pan", "A spoon"],
    prep: [
      "Rinse the rice and moong dal together.",
      "Leave the green chilli out. Take her portion out before you add the extra salt.",
      "Chop the tomato into small pieces and mince the ginger.",
    ],
    total: "About 45 min",
    handsOn: "About 20 min",
    mistakes: [
      "The grains are still separate and firm: it needs more water and more time. Khichdi for her should mash with a spoon.",
      "The tempering burned: mustard should pop, not turn black. If it smokes, start that spoon of spices again.",
      "Whole peas: mash them in her bowl.",
    ],
    steps: [
      {
        t: "Soak the rice and dal",
        d: "Rinse ½ cup rice and ½ cup moong dal together until the water runs mostly clear. Soak 20 min, then drain. Soaking helps them cook to a mush.",
      },
      {
        t: "Cook until it is mushy",
        d: "Put the rice and dal in a pressure cooker with 3½–4 cups water, ¼ tsp turmeric, and a pinch of hing. Skip the salt for her, or use a tiny pinch. Cook until the grains are very soft and mash easily. In a regular pot, cover and simmer 25–30 min, stirring now and then, and add water if it sticks. It should look like soft porridge, not separate grains.",
      },
      {
        t: "Temper the seeds",
        technique: "temper-spices",
        d: "Heat 1 tsp ghee and 1 tsp oil on medium until they shimmer. Add ½ tsp cumin and ½ tsp mustard seeds. They are ready when they sizzle and the mustard pops, about 20–30 sec.",
      },
      {
        t: "Add ginger, tomato, and peas",
        technique: "grate-ginger",
        d: "Add the minced ginger. Skip the chilli. Stir 30 sec. Add the chopped tomato and the peas and cook 2 min, until the tomato looks soft and saucy.",
      },
      {
        t: serve,
        d: "Stir the tempering into the rice and dal. Finish with a little ghee. Take her bowl before you add more salt. Cool until warm. Mash the peas. It should squash easily on a spoon. No whole nuts.",
      },
    ],
  },
  palak: {
    equipment: ["A pot, for blanching", "A blender", "A skillet", "A bowl of ice water"],
    prep: [
      "Wash the spinach. Cube the paneer into small strips, not big cubes.",
      "Skip the green chilli and the red chilli powder. Cut the salt.",
      "Soak the cashews 5 min if you are using them. They get blended, so they are not whole.",
    ],
    total: "About 40 min",
    handsOn: "About 30 min",
    mistakes: [
      "The spinach tastes grassy: it needed the full 2–3 min in boiling water, then the ice bath.",
      "The sauce is grainy: blend longer, until you cannot see tomato skin or cashew bits.",
      "Paneer cubes are too big: cut them into strips about the size of your little finger, then in half.",
    ],
    steps: [
      {
        t: "Blanch the spinach",
        d: "Boil a pot of water. Add the spinach and cook 2–3 min until it is bright and wilted. Lift it into a bowl of ice water so it stays green. Squeeze out the water with your hands.",
      },
      {
        t: "Blend a smooth purée",
        technique: "grate-ginger",
        d: "Blend the spinach with the tomato, 3 whole garlic cloves, the ginger, and the soaked cashews if you are using them. Skip the chilli. Blend until it is completely smooth. Scrape the sides and blend again if you see flecks.",
      },
      {
        t: "Soften the onion",
        technique: "dice-onion",
        d: "Heat 1½ tbsp oil on medium. Medium looks like a soft shimmer. Add 2 chopped garlic cloves and stir 30 sec, until you can smell them and they are pale gold, not brown. Add the onion, diced into 1 cm pieces. Cook 2–3 min until it is soft and see-through.",
      },
      {
        t: "Simmer the purée",
        d: "Pour in the purée and ½ cup water. Cover and cook 10 min, stirring so the bottom does not catch. The sauce should look thick and the raw spinach smell should be gone. Stir in the garam masala and turmeric. Skip the chilli powder. Use less than ¾ tsp salt. Cook 1 min.",
      },
      {
        t: serve,
        d: "Stir in the cream and the paneer strips. Simmer 3 min. Off the heat, add the crushed kasuri methi and a squeeze of lemon. Cool until warm. The paneer should be in small strips she can gum. Cashews are blended, not whole. No chilli.",
      },
    ],
  },
  curdrice: {
    equipment: ["A pot or pressure cooker", "A large bowl", "A small tempering pan"],
    prep: [
      "Cook the rice until it is very soft, then cool it completely before the yogurt goes in. Hot rice makes the yogurt split.",
      "Leave out the green and red chillies.",
      "Grate the carrot fine.",
    ],
    total: "About 40 min, plus cooling",
    handsOn: "About 20 min",
    mistakes: [
      "The yogurt looks grainy and split: the rice was still hot. Cool it until it is room temperature, then mix.",
      "Curry leaves in her bowl: pick them out. They are tough.",
      "It is fridge-cold and hard to eat: let her bowl sit out until it is cool, not icy.",
    ],
    steps: [
      {
        t: "Cook the rice very soft",
        d: "Pressure-cook 1 cup rice with 3 cups water and a pinch of salt until it is very soft, or simmer it covered until a grain mashes. Let the pressure drop on its own. The rice should be tender, not fluffy and separate.",
      },
      {
        t: "Mash and cool",
        d: "Tip the rice into a bowl, mash it lightly with a spoon, and spread it so it cools completely. It should feel room temperature, not warm, before you add yogurt.",
      },
      {
        t: "Stir in the yogurt",
        d: "Whisk the yogurt until it is smooth. Mix it into the rice with the milk, grated carrot, and cilantro. Skip the green chilli. It should look creamy, not dry and not soupy.",
      },
      {
        t: "Temper and pour it over",
        technique: "temper-spices",
        d: "Heat 1½ tbsp oil on medium until it shimmers. Add the mustard seeds and wait until they pop. Add the urad dal and stir until it is pale gold. Add the ginger and curry leaves. Skip the dried red chillies for her. Pour this over the rice and mix. Pick the curry leaves out of her bowl.",
      },
      {
        t: serve,
        d: "Serve cool, not fridge-cold. Skip pomegranate arils. The rice should be soft enough to eat with a spoon, with no whole chilli and no tough leaves.",
      },
    ],
  },
  meatballs: {
    equipment: ["A rimmed sheet pan", "Parchment or nonstick spray", "A thermometer", "Oven at 400°F (200°C)"],
    prep: [
      "Shred the sweet potato on the small holes so there are no hard strands.",
      "Plain breadcrumbs and a pinch of oregano keep the salt down if the Italian crumbs taste salty.",
      "Line the pan so they do not stick.",
    ],
    total: "About 35 min",
    handsOn: "About 12 min",
    mistakes: [
      "They fall apart: the mix was dry. Wet your hands and press each ball so it holds.",
      "Pink in the center: give them 3–4 min more. Turkey is done at 165°F (74°C) and the juices run clear.",
      "A whole meatball is too big: quarter it before it goes on her plate.",
    ],
    steps: [
      {
        t: "Heat the oven",
        d: "Heat the oven to 400°F (200°C). Line a rimmed sheet and coat it with nonstick spray or a little oil.",
      },
      {
        t: "Mix with clean hands",
        d: "Combine the ground turkey, breadcrumbs, shredded sweet potato, Parmesan, and egg with your hands until the color looks even. Do not squeeze it into a paste. Wash your hands after.",
      },
      {
        t: "Roll small balls",
        d: "Scoop 1-tbsp portions and roll them into balls about the size of a walnut. Set them so they are not touching. The same size means they finish together.",
      },
      {
        t: "Bake until cooked through",
        d: "Bake 18–20 min, until they are golden and the center of one reads 165°F (74°C) with no pink. If you are unsure, cut one open. The middle should be the same color as the outside.",
      },
      {
        t: serve,
        d: "Cool until warm. Quarter each meatball and check the center again. The pieces should be soft, not dry. Plain, or with a little marinara that is not too salty. This is turkey, not chicken. No honey and no whole nuts.",
      },
    ],
  },
  salmon: {
    equipment: ["An air fryer, or an oven, or a skillet", "A bowl", "Tongs"],
    prep: [
      "Feel every piece for pin bones and pull them out with clean fingers or tweezers.",
      "Skip the cayenne. Use a tiny pinch of the salt, or salt the adult pieces only.",
      "Cut the salmon into 1-inch pieces so they cook evenly.",
    ],
    total: "About 15 min",
    handsOn: "About 8 min",
    mistakes: [
      "The fish is dry and chalky: it went past done. Salmon is ready when it flakes and the center is just opaque, not translucent and not falling into dust.",
      "A pin bone: run a finger over her piece before you serve it. Pull any bone you feel.",
      "Cayenne on her piece: season hers with garlic powder, paprika, and oregano only.",
    ],
    steps: [
      {
        t: "Season the pieces",
        d: "Cut the salmon into 1-inch pieces and feel for pin bones. Toss with 1 tbsp olive oil, garlic powder, paprika, and oregano. Skip the cayenne for her. Use little or none of the salt on her pieces.",
      },
      {
        t: "Air fry, or use the oven or a pan",
        d: "Air fryer: heat to 400°F, spray the rack, and cook about 6 min, shaking halfway. Oven: bake at 400°F for 10–12 min. Pan: cook on medium-low 6–8 min, turning once. Medium-low looks like a quiet shimmer, not a hard sizzle. It is done when the fish flakes and the center is opaque.",
      },
      {
        t: serve,
        d: "Cool until warm. Flake her piece into smaller bits and feel once more for bones. A soft flake is the right texture. Lemon is optional. No whole nuts.",
      },
    ],
  },
  quinoa: {
    equipment: ["A large skillet", "A spatula", "Cooked quinoa, cooled"],
    prep: [
      "Mince the garlic. Shred the carrots fine.",
      "Leave the nuts off, or grind them to a powder. Smash the edamame.",
      "Sauce the adults' plates. Teriyaki is salty. She gets a few drops, or none.",
    ],
    total: "About 25 min",
    handsOn: "About 20 min",
    mistakes: [
      "The egg scrambles into the quinoa too soon: push the quinoa aside and let the egg set before you stir it through.",
      "Edamame are still round and firm: smash them with a fork so they are not a choking hazard.",
      "The pan tastes very salty: you sauced the whole skillet. Toss hers plain and sauce the rest.",
    ],
    steps: [
      {
        t: "Cook the garlic",
        technique: "mince-garlic",
        d: "Heat 1 tbsp sesame oil in a large skillet on medium. Medium looks like a soft shimmer. Cook the minced garlic 2–3 min until it smells sweet and looks pale gold, not brown.",
      },
      {
        t: "Softening the carrots and edamame",
        d: "Add the edamame and shredded carrots. Cook 4–6 min, stirring, until the carrots are soft and a shred mashes. Smash the edamame with the spatula so they are flat, not whole beans.",
      },
      {
        t: "Heat the quinoa and scramble the egg",
        d: "Stir in 3 cups cooked quinoa and cook 4–5 min until it is hot. Push it to one side. Pour in the beaten eggs and let them set 3–4 min, then stir them through in soft curds. If you stir too early you get wet egg streaks.",
      },
      {
        t: serve,
        d: "Take her portion out before you add the teriyaki, or give her only a few drops. Leave off the nuts, or use them ground to a powder. Cool until warm. No whole nuts and no honey.",
      },
    ],
  },
  risotto: {
    equipment: ["A sheet pan", "A blender", "Oven at 375°F (190°C)"],
    prep: [
      "Dice the squash and the onion into 2 cm pieces so they roast evenly.",
      "Use low-sodium broth. Skip the extra salt for her portion.",
      "Have the rice already cooked.",
    ],
    total: "About 45 min",
    handsOn: "About 15 min",
    mistakes: [
      "The squash is browned but firm: it needs more time. A knife should slide in with no resistance.",
      "The sauce is as thin as soup: you added too much broth. Simmer it 2 min, or blend in another spoon of squash.",
      "Onion pieces are still sharp: dice them smaller next time, about 1 cm, so they disappear into the sauce.",
    ],
    steps: [
      {
        t: "Roast the squash and onion",
        technique: "dice-onion",
        d: "Heat the oven to 375°F (190°C). Toss 4 cups of squash, diced about 2 cm, and ½ cup onion, diced about 1 cm, with 1 tbsp oil. Use a tiny pinch of the salt, or salt the adult portions later. Roast 25–30 min, until the squash is very soft and a knife slides through a cube.",
      },
      {
        t: "Blend a creamy sauce",
        d: "Blend the roasted vegetables with ½ cup reduced-sodium broth until the sauce is thick and smooth, with no onion bits. Scrape the jar and blend again if you see pieces.",
      },
      {
        t: serve,
        d: "Stir the sauce into 2 cups warm cooked short-grain brown rice. Cool until warm. Parmesan is optional and salty, so skip it on her spoon. The rice should be soft enough to eat from a preloaded spoon. No honey.",
      },
    ],
  },
  riceballs: {
    equipment: ["A heat-safe bowl", "A fork", "Damp hands"],
    prep: [
      "Use fully cooked rice. Shred the chicken finer than a pea. It should already be cooked to 165°F.",
      "Skip chilli powder. Use soy or teriyaki sparingly. Both are salty.",
      "Soften the carrots. Hard shreds do not belong in a ball she will gum.",
    ],
    total: "About 10 min",
    handsOn: "About 10 min",
    mistakes: [
      "The balls fall apart: the rice was cold and dry, or you did not squeeze. Warm the rice and press firmly in your palm.",
      "A ball is the size of a golf ball: use a 1-tbsp scoop and then break hers in half.",
      "Whole avocado chunks: mash it smooth before you mix.",
    ],
    steps: [
      {
        t: "Warm the rice",
        d: "Put 1 cup cooked rice in a heat-safe bowl and warm it 30–60 sec until it is soft and a little sticky. Cold rice will not hold a ball.",
      },
      {
        t: "Mix a soft mash",
        d: "Add the softened carrot, the chicken shredded finer than a pea, and the avocado or cheddar. Mash the avocado smooth. Pick one mild flavour: oregano and garlic powder, or a tiny drop of the soy version. Skip chilli powder. Mix with a fork.",
      },
      {
        t: serve,
        d: "Scoop 1 tbsp and squeeze it in your palm so it holds. Cool until warm. Break her ball in half and check the carrot and chicken are soft and small. Dips on the side. No whole nuts and no honey.",
      },
    ],
  },
  patties: {
    equipment: ["A box grater and a clean towel", "A skillet", "A thermometer", "Damp hands"],
    prep: [
      "Grate the carrot and zucchini. Wring the zucchini dry or the patties steam and fall apart.",
      "Mince the garlic. Skip the black pepper for her. Go easy on the salt.",
      "Raw chicken stays in the bowl until the patties are in the pan. Then wash your hands.",
    ],
    total: "About 25 min",
    handsOn: "About 20 min",
    mistakes: [
      "Patties fall apart: the zucchini was wet. Squeeze it harder, and wait until the first side is golden before you flip.",
      "Pink in the center: cook longer on medium. Done is 165°F (74°C) and white all the way through.",
      "They are huge: keep them about 2 inches wide and ½ inch thick so the middle cooks before the outside burns.",
    ],
    steps: [
      {
        t: "Grate and squeeze",
        technique: "mince-garlic",
        d: "Grate the carrot and the zucchini on the large holes. Put the zucchini in a clean towel and wring it until it stops dripping. Mince the garlic smaller than a grain of rice.",
      },
      {
        t: "Mix and shape",
        technique: "cut-raw-chicken",
        d: "Stir the chicken mince, carrot, zucchini, cheddar, breadcrumbs, egg, garlic, and parsley. Skip the pepper for her and use less than ½ tsp salt. Wet your hands and form patties about 2 inches wide and ½ inch thick. Wash your hands.",
      },
      {
        t: "Pan-fry both sides",
        d: "Heat 2 tbsp olive oil on medium. Medium looks like a soft shimmer. Cook in batches 4–5 min a side, until both sides are golden and the center reads 165°F (74°C) and is white all the way through. Do not crowd the pan.",
      },
      {
        t: serve,
        d: "Rest on a paper towel 2 min. Cool until warm. Cut her patty into strips or quarters and check the center. Soft and fully cooked, not rubbery. No honey and no whole nuts.",
      },
    ],
  },
  tots: {
    equipment: ["A box grater and a towel", "A sheet pan and parchment", "Oven at 400°F (200°C)"],
    prep: [
      "Grate the zucchini and wring it very dry. Measure 1 cup of the squeezed zucchini, not 1 cup of wet shreds.",
      "Line the pan so the tots lift off cleanly.",
    ],
    total: "About 30 min",
    handsOn: "About 12 min",
    mistakes: [
      "They spread into puddles: the zucchini was wet. Squeeze again and press the tots more firmly.",
      "Pale and soft at 18 min: bake another 3–4 min until the outside is golden and a tot feels firm.",
      "A whole tot is long: halve it lengthwise for her.",
    ],
    steps: [
      {
        t: "Heat the oven and squeeze the zucchini",
        d: "Heat the oven to 400°F (200°C). Line a sheet with parchment. Grate 1 medium zucchini into a towel and wring out as much liquid as you can. You want 1 cup of dry shreds.",
      },
      {
        t: "Mix and shape",
        d: "Stir the dry zucchini with the egg, breadcrumbs, flour, cheddar, Italian seasoning, and ¼ tsp salt until it holds together. Press tablespoon portions into short tot shapes. If the mix sticks to your hands, wet them.",
      },
      {
        t: "Bake until golden",
        d: "Bake 16–18 min, until the tots are golden and firm. Or air-fry 10 min at 400°F. A tot is done when the outside is crisp-looking and the inside is soft, not wet.",
      },
      {
        t: serve,
        d: "Cool until warm. Halve each tot lengthwise. The inside should be soft. They are a good food for her to hold. No honey.",
      },
    ],
  },
  fritters: {
    equipment: ["A pot, for the broccoli", "A food processor or a knife", "A skillet"],
    prep: [
      "Cut the broccoli into florets. The stem can go in if you peel the tough skin.",
      "Make the small 2-tbsp size for her.",
      "Have a plain yogurt dip ready. Skip anything spicy.",
    ],
    total: "About 20 min",
    handsOn: "About 15 min",
    mistakes: [
      "The mix is wet and will not hold: you did not drain and pat the broccoli. Press it in a towel, then process again.",
      "The center is raw: the fritter was too thick. Press it flat, about 1 cm, and cook until the middle looks set.",
      "They are greasy: the oil was deep. A thin coat on medium is enough.",
    ],
    steps: [
      {
        t: "Softening the broccoli",
        d: "Put the florets in a bowl and cover them with boiling water. Leave them 5 min. Drain and pat them dry. They should be bright and a little tender, not mushy and not crunchy.",
      },
      {
        t: "Blitz a batter",
        d: "Process the broccoli with the eggs, mozzarella, breadcrumbs, cumin, oregano, and ¼ tsp salt until it looks like a coarse batter, with no big trees left. Stop before it is a smooth paste.",
      },
      {
        t: "Fry small flat cakes",
        d: "Coat a skillet with 2 tbsp olive oil on medium. Medium looks like a gentle shimmer. Spoon 2 tbsp batter for her size, press it flat, and cook 2–3 min a side until both sides are golden and the center is set, not wet.",
      },
      {
        t: serve,
        d: "Cool until warm. Cut into strips. A plain yogurt dip works well. Check there is no hard floret in the middle. No honey and no whole nuts.",
      },
    ],
  },
  tikki: {
    equipment: ["Oven at 425°F (220°C), or a pot for boiling", "A skillet", "A potato masher"],
    prep: [
      "Skip the green chillies. Halve the salt.",
      "Roast or boil the sweet potatoes until a knife slides in. Undercooked potato makes a gritty tikki.",
      "Shape a few smaller, thinner tikkis for her.",
    ],
    total: "About 70 min",
    handsOn: "About 20 min",
    mistakes: [
      "The mash is wet and will not hold: the potatoes were boiled and watery. Roast them instead, or cook the mash in the pan 2 min to dry it.",
      "Oats are dust: you pulsed too long. A few pulses only, so you can still see flakes.",
      "Dark outside, raw inside: the oil was too hot. Medium, about 4 min a side, on a thinner patty.",
    ],
    steps: [
      {
        t: "Roast the sweet potatoes",
        technique: "cube-sweet-potato",
        d: "Heat the oven to 425°F (220°C). Oil and prick 2 large sweet potatoes. Roast about 40 min, until a knife slides into the center with no resistance. Or peel, cube, and boil until a cube mashes. Cool enough to handle, then peel and mash smooth.",
      },
      {
        t: "Pulse the oats and mix",
        technique: "grate-ginger",
        d: "Pulse 1 cup rolled oats a few times so some flakes remain. Stir them into the mash with the ginger, cilantro, coriander, cumin, garam masala, and amchur. Skip the green chillies. Use ½ tsp salt instead of 1 tsp. Stir in the panko.",
      },
      {
        t: "Shape and pan-fry",
        d: "For her, press smaller thinner patties, not the full lemon-size ones. Heat 4 tbsp oil on medium. Medium looks like a steady shimmer. Cook about 4 min a side until both sides are golden and the center is hot and soft, not doughy.",
      },
      {
        t: serve,
        d: "Cool until warm. Cut her tikki into wedges about the width of your finger. It should squash, not feel gritty. No chilli and no whole nuts.",
      },
    ],
  },
  ragimuffins: {
    equipment: ["A muffin tray and liners", "Two bowls", "Oven at 375°F (190°C)", "A toothpick"],
    prep: [
      "Mash the banana until no chunks remain.",
      "Use mini chocolate chips rather than chunks. Never add whole walnuts.",
      "Jaggery is still sugar. These stay a treat.",
    ],
    total: "About 40 min",
    handsOn: "About 15 min",
    mistakes: [
      "A sunken middle: the batter was overmixed, or the oven door opened early. Stir until the flour just disappears, then stop.",
      "Chocolate pieces are big: chop them smaller than a pea, or use mini chips.",
      "The toothpick comes out wet: bake another 2–3 min.",
    ],
    steps: [
      {
        t: "Heat the oven and sift the dry mix",
        d: "Heat the oven to 375°F (190°C). Line a muffin tray. Sift the atta, ragi flour, baking powder, and salt twice so there are no lumps of ragi.",
      },
      {
        t: "Mix the wet ingredients",
        d: "Whisk the mashed banana, oil, vanilla, and jaggery until the jaggery dissolves and you cannot see grains. The banana should be a smooth mash.",
      },
      {
        t: "Combine, fill, and bake",
        d: "Stir in half the dry mix, then the milk, then the rest, until just combined. A few streaks of flour are better than a tough muffin. Fold in chocolate that is smaller than a pea. Fill the liners two-thirds full. Bake 18–20 min. A toothpick should come out clean, with no wet batter.",
      },
      {
        t: serve,
        d: "Cool on a rack until warm, not hot. Break one open and check the chocolate is in tiny pieces. Offer a small piece. These are a treat because of the jaggery. No whole walnuts and no honey.",
      },
    ],
  },
  bark: {
    equipment: ["A rimmed baking sheet", "Parchment", "A bowl", "Freezer space"],
    prep: [
      "Line the tray so the bark lifts off.",
      "Slice the strawberries thin. Leave the honey out.",
      "Mint leaves come off her piece. They are a choking hazard if left whole.",
    ],
    total: "About 3 hours, mostly freezing",
    handsOn: "About 10 min",
    mistakes: [
      "It will not snap: it needs longer in the freezer, until a corner is solid.",
      "Big berry chunks: slice them thin before they go on, and cut her piece small.",
      "Honey in the mix: stir it into the adults' portion only, or leave it out.",
    ],
    steps: [
      {
        t: "Line the tray and sweeten the yogurt",
        d: "Line a rimmed sheet with parchment. Stir 2 cups Greek yogurt with the vanilla. Leave the honey out of the portion she will eat. The mix should be thick and smooth.",
      },
      {
        t: "Spread and top",
        d: "Pour the yogurt into the tray in an even layer, about 1 cm thick. Slice the strawberries thin and scatter them with the raspberries. Use a few white chocolate drops, not a handful of large ones. Leave the mint off her corner.",
      },
      {
        t: serve,
        d: "Freeze until firm, about 3 hours. Snap or cut small pieces. Serve them while she is seated, and only a piece or two at a time so the cold does not numb her mouth. Berries should be thin and soft, not whole. No honey on her piece.",
      },
    ],
  },
  popsicles: {
    equipment: ["A blender", "Ice-pop molds or sleeves", "Freezer space"],
    prep: [
      "Slice the peaches and take out any pit fragments.",
      "Skip the honey. Use the yogurt option if you want them creamier.",
      "She eats these seated, not walking.",
    ],
    total: "About 4 hours, mostly freezing",
    handsOn: "About 8 min",
    mistakes: [
      "The blend is chunky: blend longer and scrape the sides. A chunk of peach in a pop is hard to bite.",
      "They will not release: run the mold under warm water for 5 sec, then pull.",
      "Honey went in: these are optional. Leave it out for her.",
    ],
    steps: [
      {
        t: "Blend until very smooth",
        d: "Blend 4 cups sliced peaches with 2 tbsp apple juice, or with whole-milk yogurt for a creamier pop. Skip the honey and the maple syrup. Blend until you cannot see pieces of peach. Taste a spoon of the mix yourself. It should be smooth.",
      },
      {
        t: "Fill and freeze",
        d: "Pour into molds or sleeves, leaving a little room at the top. Freeze at least 4 hours, or overnight, until a pop is solid in the center.",
      },
      {
        t: serve,
        d: "Sit with her while she has a pop. Let it soften a minute so it is not rock hard. If a piece breaks off, take it and offer a smaller lick. No honey.",
      },
    ],
  },
};
