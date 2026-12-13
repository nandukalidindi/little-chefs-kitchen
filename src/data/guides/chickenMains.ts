import type { Guide } from "./types";

export const CHICKEN_MAINS: Record<string, Guide> = {
  nuggets: {
    equipment: ["Rimmed baking sheet and a wire rack", "Three shallow bowls", "Kitchen shears or a sharp knife", "Oven at 425°F (220°C)", "A thermometer"],
    prep: [
      "Cut the chicken into even bite-size pieces before you touch the flour. About 2 cm, the size of a large grape.",
      "Set up flour, beaten egg, and panko in that order, left to right.",
      "Keep the raw-chicken board away from the rack. Wash your hands after coating.",
    ],
    total: "About 30 min",
    handsOn: "About 15 min",
    mistakes: [
      "Coating falls off: you skipped the flour, or the pieces were wet. Pat the chicken dry, then flour, egg, crumbs, and press the crumbs on.",
      "Pale and soft after 15 min: the oven was not fully hot, or the rack was crowded. Give them 2–3 min more. Done means 165°F (74°C) and no pink.",
      "Very brown but pink inside: the pieces were uneven. Cut big ones in half and return them to the oven.",
    ],
    steps: [
      {
        t: "Heat the oven and cut the chicken",
        technique: "cut-raw-chicken",
        d: "Heat the oven to 425°F (220°C). Grease a wire rack and set it on a rimmed sheet. Pat 1 lb chicken breast or tenders dry. Cut into even pieces about the size of a large grape, so they finish together. Kitchen shears are easier than a knife. Wash the shears, the board, and your hands before you do anything else.",
      },
      {
        t: "Set up the three bowls",
        d: "Bowl one: ⅓ cup flour. Bowl two: 1 egg beaten until it is one color. Bowl three: 1¼ cups panko stirred with ¼ tsp salt. The salt stays in the crumbs. You will not add more later for her.",
      },
      {
        t: "Coat each piece",
        d: "One piece at a time: roll it in flour and tap off the extra, dip it in egg and let the extra drip, then press it into the panko so the crumbs stick. Set it on the rack. Do not let coated pieces touch. Wash your hands when the raw chicken is done.",
      },
      {
        t: "Bake until white all the way through",
        d: "Bake 14–15 min. They are done when the coating is golden and the thickest piece reads 165°F (74°C) and is white in the center, with clear juices. If you cut one and see pink, put them back for 2–3 min.",
      },
      {
        t: "Serve it to a 17-month-old",
        d: "Cool until warm. Cut her pieces into thin strips across the grain, then into bits smaller than her fingertip. Check there is no pink inside. A yogurt dip is easier than a thick sauce. No honey and no whole nuts.",
      },
    ],
  },
  butter: {
    equipment: ["An Instant Pot, or a heavy lidded pot if you do not have one", "A grater", "Kitchen shears", "A thermometer"],
    prep: [
      "Grate the ginger and mince the garlic before you open the chicken.",
      "Trim the fat off the thighs. Leave them whole so they are easy to lift out.",
      "Measure the garam masala. Leave the salt out of her batch.",
    ],
    total: "About 40 min",
    handsOn: "About 15 min",
    mistakes: [
      "The pot will not come to pressure: the sealing ring is missing, or the valve is set to vent. Lock the lid and set the valve to sealing.",
      "Sauce is thin: simmer it on sauté for 3–4 min after you add the butter, stirring, until it coats a spoon.",
      "Chicken is in long shreds: keep snipping with shears until every piece is smaller than a pea.",
    ],
    steps: [
      {
        t: "Stir the sauce in the pot",
        technique: "grate-ginger",
        d: "Put the can of crushed tomatoes, the grated ginger, the minced garlic, and 1 tsp garam masala in the Instant Pot. Skip the salt for her. Stir until the spices disappear into the tomatoes. If you are using garlic powder, 1 tsp is the same job as 2 cloves.",
      },
      {
        t: "Nestle in the chicken and pressure cook",
        technique: "cut-raw-chicken",
        d: "Set 1 lb boneless skinless chicken thighs into the sauce in one layer. Lock the lid, valve to sealing, and cook on high pressure 10 min. The float valve pops up when pressure starts. Wash your hands after touching the raw chicken. No Instant Pot: cover and simmer on low for 20–25 min, until the thighs read 165°F (74°C).",
      },
      {
        t: "Let the pressure come down",
        d: "Press cancel. Leave the pot alone for a natural release of 10 min. The pin drops slowly. Then turn the valve to vent and release whatever pressure is left. Stand back. Steam burns. Open the lid away from your face.",
      },
      {
        t: "Shred, then stir in the butter and cream",
        d: "Lift the thighs out. They should be white all the way through and read 165°F (74°C). Snip them with kitchen shears into pieces smaller than a pea, or shred with two forks. Stir 2 tbsp butter and ¼ cup cream into the sauce until the butter disappears, then return the chicken.",
      },
      {
        t: "Serve it to a 17-month-old",
        d: "Spoon a little sauce and chicken over fully cooked rice. Cool until warm. Cut cucumber into thin spears, not round coins. Leave the salt out of her bowl. No honey.",
      },
    ],
  },
  curry: {
    equipment: ["A blender", "A large lidded pan, about 12 inches", "A knife and a grater", "A thermometer"],
    prep: [
      "Dice the onion into 1 cm pieces. Cube the pumpkin the same size. Grate the carrot. Chop the cauliflower into small florets, about 2 cm.",
      "Dice the chicken into pieces about 2 cm, on its own board.",
      "Shake the kids' spice mix in a jar first if you are making it. It has no chilli.",
    ],
    total: "About 40 min",
    handsOn: "About 25 min",
    mistakes: [
      "The coconut blend is chunky: blend longer, scraping the sides, until you see no cauliflower bits.",
      "Onion is brown and hard: the pan was too hot. Soft and see-through is the goal, with only a little gold at the edges. Add a splash of water and keep stirring on medium.",
      "Chicken is still pink at 10 min: the pieces were large or the lid was off. Cover and simmer until the thickest piece reads 165°F (74°C).",
    ],
    steps: [
      {
        t: "Cut everything before the pan is hot",
        technique: "dice-onion",
        d: "Dice 1 onion into pea-sized pieces, about 1 cm. Cube the pumpkin the same size. Grate the carrot. Chop the cauliflower small. Dice 600 g chicken breast into pieces about 2 cm on a separate board. Wash that board and your hands before you go back to the vegetables.",
      },
      {
        t: "Blend the cauliflower with the coconut milk",
        d: "Put the cauliflower and the can of coconut milk in a blender. Blend until it is completely smooth and pale, with no green flecks. This is the sauce. Set it aside.",
      },
      {
        t: "Softening the onion, then the spice",
        technique: "cut-raw-chicken",
        d: "Heat 2 tbsp oil in a large lidded pan on medium. Medium looks like a gentle shimmer. Cook the onion, stirring every minute, until it is soft and see-through with just-golden edges, about 5–7 min. Stir in 3 tbsp tomato paste and 2–3 tbsp of the kids' curry mix. Cook 1–2 min until it smells fragrant, not raw. If it sticks, add a spoon of water.",
      },
      {
        t: "Simmer the chicken and the vegetables",
        d: "Stir the pumpkin and carrot so they are coated. Add the coconut blend, 1 cup stock or water, and the chicken. Cover and simmer about 10 min. A simmer is small bubbles, not a hard boil. It is done when the pumpkin mashes with a spoon and the thickest piece of chicken is white all the way through and reads 165°F (74°C).",
      },
      {
        t: "Wilt the spinach",
        d: "Stir in 2 handfuls of spinach, 1 tbsp vinegar, and 1 tbsp soy sauce. Soy is salty, so use the smallest splash for the pot if this is mostly for her. Simmer uncovered 1–2 min until the spinach is dark and soft.",
      },
      {
        t: "Serve it to a 17-month-old",
        d: "Cool until warm. Cut any chicken that is still bigger than a pea. Mash the pumpkin into the rice on her plate. The spice mix has no chilli. No honey and no whole nuts.",
      },
    ],
  },
  soup: {
    equipment: ["A medium pot with a lid", "A knife", "A spoon for stirring the pasta"],
    prep: [
      "Dice the carrots into 1 cm cubes, or use frozen diced carrots.",
      "Shred the chicken finer than a pea. It should already be fully cooked.",
      "Measure the pasta. Star pasta or orzo is the right size. Long noodles are not.",
    ],
    total: "About 25 min",
    handsOn: "About 15 min",
    mistakes: [
      "Pasta is stuck together: you did not stir in the first minute. Stir as soon as it goes in, then once more halfway.",
      "Carrots are still firm: they need more time under the lid before you add the broth. A carrot cube should mash with a spoon.",
      "Soup is too thick after it sits: pasta drinks the broth. Add a splash of broth when you reheat.",
    ],
    steps: [
      {
        t: "Soften the carrots",
        d: "Warm 1 tbsp olive oil in a medium pot on medium. Medium looks like a soft shimmer. Add 2 cups of carrot diced into 1 cm cubes and stir so they are coated. Cover and cook 4 min. They should look brighter and a little softer. If they brown, the heat is high: turn it down and add a spoon of water.",
      },
      {
        t: "Add the broth and bring it up",
        d: "Pour in 6 cups reduced-sodium broth. Turn the heat to high until you see a boil, big bubbles that keep coming. Then drop it to a simmer, small lazy bubbles.",
      },
      {
        t: "Cook the star pasta",
        d: "Stir in 2 cups star pasta or orzo. Cook 5–6 min, stirring once at the start so it does not clump. It is done when a star is soft all the way through, not chalky in the center. Turn the heat off.",
      },
      {
        t: "Stir in the chicken",
        d: "Add 1 cup chicken shredded finer than a pea. It should already be cooked to 165°F (74°C). The hot soup warms it. Do not boil it again or the chicken turns stringy. Go easy on the ½ tsp salt for her bowl. Parmesan, parsley, or a squeeze of lemon is optional.",
      },
      {
        t: "Serve it to a 17-month-old",
        d: "Cool her bowl until warm, not hot. A carrot cube should be fork-soft and mashable. Check there are no long shreds of chicken. Add a splash of broth if her spoon stands up in the bowl. No honey.",
      },
    ],
  },
  pasta: {
    equipment: ["A large pot", "A blender", "A slotted spoon or tongs", "A colander"],
    prep: [
      "Chop the cauliflower into small florets, about 2 cm, stem discarded.",
      "Shred or finely dice the chicken. It should already be fully cooked.",
      "Warm the milk a little so the cheese blends smooth. Hot boiling milk can seize the cheese.",
    ],
    total: "About 30 min",
    handsOn: "About 20 min",
    mistakes: [
      "Sauce is grainy: the cheese was blended with cold milk, or you blended too long after it was hot. Blend until you cannot see cheese shreds, then stop.",
      "Cauliflower is still firm: it will not blend smooth. Boil it until a fork slides in with no resistance, 8–10 min.",
      "Pasta is a solid block the next day: stir in a splash of milk when you reheat.",
    ],
    steps: [
      {
        t: "Boil the cauliflower until it is soft",
        d: "Bring a large pot of water to a boil, big bubbles that do not stop. Add the cauliflower florets and cook 8–10 min. A floret is done when a fork slides through it and it starts to fall apart. Lift it out with a slotted spoon. Keep the water for the pasta.",
      },
      {
        t: "Blend a smooth cheese sauce",
        d: "Put the cauliflower in a blender with ⅔ cup slightly warm milk, 1 cup shredded cheddar, 2 tbsp butter, and ¼ tsp garlic powder. Skip the optional salt. The cheese is already salty. Blend until the sauce is completely smooth and pale orange, with no white flecks. Scrape the sides and blend 10 sec more if you see any.",
      },
      {
        t: "Cook small pasta and warm the chicken",
        d: "Boil 1 lb small pasta, elbows or another mini shape, in the same water for the time on the packet, until a piece is soft with no hard center. Drain it and return it to the pot with 2 cups chicken that is already cooked to 165°F (74°C) and diced or shredded finer than a pea.",
      },
      {
        t: "Stir the sauce through",
        d: "Pour in enough sauce to coat every piece. Stir on low for about 1 min until the chicken is steaming hot. The pasta should look creamy, not sitting in a puddle and not dry.",
      },
      {
        t: "Serve it to a 17-month-old",
        d: "Cool until warm. Use the small shapes only. Cut any chicken that is still bigger than a pea. Skip extra salt. No honey and no whole nuts.",
      },
    ],
  },
  pesto: {
    equipment: ["A large skillet with a lid", "A thermometer", "A fork, for shredding"],
    prep: [
      "If you are using vegetables instead of cauliflower rice, dice them into 1 cm pieces.",
      "Pat the chicken dry. Thighs or tenders both work.",
      "Check the pesto for whole pine nuts or walnut pieces. Chop any you find into tiny bits, or leave them out of her portion.",
    ],
    total: "About 35 min",
    handsOn: "About 15 min",
    mistakes: [
      "Rice is crunchy and the pan is dry: the lid was ajar or the heat was too high. Add ¼ cup water, cover, and cook on low another 5 min.",
      "Chicken is brown outside and pink inside: it was crowded, so it steamed. Next time leave space, and always check 165°F (74°C) in the thickest piece.",
      "The whole skillet tastes very salty: pesto and stock both have salt. Use 2 tbsp pesto, not a heavy hand, and skip extra salt for her.",
    ],
    steps: [
      {
        t: "Soften the vegetables",
        d: "Warm 1 tbsp butter and 1 tbsp olive oil in a large skillet on medium. Medium looks like a gentle shimmer. Add 2 cups cauliflower rice, or 1 cm dice of onion, pepper, carrot, or cauliflower. Add ¼ tsp salt only if this is not mostly for her. Cook 2 min, stirring, until the vegetables look softer and a little shiny.",
      },
      {
        t: "Sear the chicken",
        technique: "cut-raw-chicken",
        d: "Push the vegetables to the side. Lay in 1 lb chicken thighs or tenders in one layer. Cook 2 min, flip, and cook 2 min more. The outside should look opaque, not browned black. It will finish cooking with the rice. Wash your hands after touching it raw.",
      },
      {
        t: "Add the rice and stock and cover",
        d: "Stir in 2 cups instant brown rice and 2½ cups reduced-sodium chicken stock. Bring it to a boil, big bubbles, then turn it to low so you see only a few small bubbles. Cover and cook 12–15 min until the liquid is absorbed and the rice is tender. The thickest piece of chicken should read 165°F (74°C) and be white all the way through.",
      },
      {
        t: "Let it stand, then add pesto",
        d: "Turn the heat off. Leave the lid on 5–10 min so the rice finishes steaming. Spoon 2–3 tbsp pesto over the top. Pesto is salty, so a small dollop on her piece is enough. Parmesan is optional.",
      },
      {
        t: "Serve it to a 17-month-old",
        d: "Pull her chicken into shreds smaller than a pea. Cool until warm. Look through her scoop for a whole pine nut or a hard bit of rice. Soft rice and tiny chicken only. No honey.",
      },
    ],
  },
  tacos: {
    equipment: ["A skillet", "A knife or a food processor", "A thermometer", "Soft tortillas, not hard shells"],
    prep: [
      "Mince the pepper and onion into pieces about the size of a grain of rice. Mince the garlic even smaller.",
      "Have the tomato paste and spices measured.",
      "Skip the ½ tsp salt for her portion, or salt the adults' plates after you take hers out.",
    ],
    total: "About 25 min",
    handsOn: "About 20 min",
    mistakes: [
      "Chicken is in big clumps: press with the spoon as it cooks until it looks crumbly, like fine mince. Big clumps stay pink inside.",
      "Vegetables are still crunchy: they needed the full 6 min before the chicken went in. Soft and sweet is the goal.",
      "Hard taco shells: do not use them for her. Cut a soft tortilla into strips.",
    ],
    steps: [
      {
        t: "Mince the pepper, onion, and garlic",
        technique: "dice-onion",
        d: "Cut the bell pepper and the small onion into pieces about the size of a grain of rice. Mince 2 garlic cloves even smaller. A few pulses in a food processor does the same job. Stop before it turns to paste.",
      },
      {
        t: "Soften the vegetables",
        technique: "mince-garlic",
        d: "Warm a spoon of oil or butter in a skillet on medium. Medium looks like a soft shimmer. Cook the pepper, onion, and garlic 6 min, stirring now and then. They are done when the onion is soft and see-through and the pepper has lost its raw crunch.",
      },
      {
        t: "Cook the chicken through",
        technique: "cut-raw-chicken",
        d: "Add 1 lb ground chicken, 2 tbsp tomato paste, 1 tbsp cumin, and 1 tsp oregano. Leave the salt out for her. Break the meat up with a spoon. Cook 8–10 min, stirring, until it is browned, crumbly, and white all the way through, and the thickest crumb reads 165°F (74°C). The vegetables should be totally soft. Wash your hands after handling the raw chicken.",
      },
      {
        t: "Serve it to a 17-month-old",
        d: "Cool until warm. Mash any chunk bigger than a pea. Cut a soft warm tortilla into strips she can hold. Skip spicy toppings and hard shells. No honey and no whole nuts.",
      },
    ],
  },
};
