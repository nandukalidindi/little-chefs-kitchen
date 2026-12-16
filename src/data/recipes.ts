import { GUIDES } from "./guides";
import type { Recipe } from "../types";

/**
 * The recipe book.
 *
 * To add a recipe: append one object to this array and add a photo at
 * photos/<id>.jpg (png and webp work too). Restart the dev server so the
 * photo is resized. Keep amounts, sources, and links as published.
 * Beginner methods live in guides.ts and are merged by getRecipe.
 */
export const RECIPES: Recipe[] = [
  {
    "id": "pancakes",
    "name": "Banana Spinach Pancakes",
    "cat": "Breakfast",
    "cuisine": "American",
    "prep": "5 min",
    "cook": "15 min",
    "mins": 20,
    "serves": "4",
    "why": "Bright green, naturally sweet from banana, and soft enough to tear and dip.",
    "photo": "Yummy Toddler Food",
    "ing": [
      "2 cups lightly packed baby spinach",
      "2 small very ripe bananas (about 1 cup sliced)",
      "2 large eggs",
      "¾ cup milk",
      "1 tsp vanilla extract",
      "1 tbsp ground flaxseed",
      "1½ tsp baking powder",
      "1 tsp cinnamon",
      "1 cup whole wheat flour",
      "Coconut oil or unsalted butter, for the pan"
    ],
    "steps": [
      {
        "t": "Blend",
        "d": "Everything except the flour goes in the blender; blend on high 20–30 sec until no spinach flecks show."
      },
      {
        "t": "Add the flour",
        "d": "Stir or pulse in the flour until just combined; don’t over-mix."
      },
      {
        "t": "Cook side one",
        "d": "Oil a pan over medium heat, pour small rounds and cook 3–4 min, until bubbles form and the top is mostly set."
      },
      {
        "t": "Flip",
        "d": "Cook 3 min more, until cooked through."
      },
      {
        "t": "Serve",
        "d": "Warm with fruit; keep a batch warm in a 275°F oven while you finish."
      }
    ],
    "tip": "Cut into strips or small squares. Serve with mashed berries or plain yogurt to dip instead of syrup.",
    "store": "Fridge 3 days; freeze with parchment between layers, reheat in the toaster.",
    "swap": "Add a handful of blueberries to the batter, or swap spinach for kale.",
    "src": "https://www.yummytoddlerfood.com/banana-spinach-pancakes/",
    "site": "Yummy Toddler Food",
    "video": {
      "title": "Banana Spinach Pancakes (video)",
      "href": "https://www.youtube.com/watch?v=lrhlzc026Kc",
      "site": "YouTube · Yummy Toddler Food"
    }
  },
  {
    "id": "oatcups",
    "name": "Baked Oatmeal Cups",
    "cat": "Breakfast",
    "cuisine": "American",
    "prep": "10 min",
    "cook": "10 min",
    "mins": 20,
    "serves": "12 cups",
    "why": "Porridge she can hold: chewy, cinnamon-sweet bites she feeds herself.",
    "photo": "Yummy Toddler Food",
    "ing": [
      "½ cup rolled oats, ground (or quick oats)",
      "1 tbsp chia seeds",
      "¼ tsp cinnamon",
      "½ tsp vanilla extract",
      "2 tbsp raisins or other dried fruit, snipped small",
      "1 tsp maple syrup or honey (optional)",
      "¾ cup milk, warmed until hot (not boiling)"
    ],
    "steps": [
      {
        "t": "Heat the oven",
        "d": "375°F; grease silicone molds or a mini muffin tin."
      },
      {
        "t": "Mix the dry",
        "d": "Oats, chia, cinnamon, vanilla, raisins and sweetener into a bowl."
      },
      {
        "t": "Soak",
        "d": "Stir in the hot milk and let it sit 5 min."
      },
      {
        "t": "Fill and bake",
        "d": "About 1 tbsp per cup; bake 10–14 min, until set and golden at the edges."
      },
      {
        "t": "Cool",
        "d": "5–10 min in the pan, then on a rack. Serve warm or chilled."
      }
    ],
    "tip": "Snip raisins into small bits; whole ones are sticky and easy to choke on. Honey is fine now that she’s over 12 months.",
    "store": "Fridge up to 5 days; freezes well, thaw overnight.",
    "swap": "Stir in mashed banana or diced soft pear instead of raisins.",
    "src": "https://www.yummytoddlerfood.com/baked-oatmeal-cups/",
    "site": "Yummy Toddler Food",
    "video": {
      "title": "Baked Oatmeal Cups (video)",
      "href": "https://www.youtube.com/watch?v=-vBZ5rTMHKc",
      "site": "YouTube · Yummy Toddler Food"
    }
  },
  {
    "id": "eggmuffins",
    "name": "Mini Egg Muffins with Cheese & Veggies",
    "cat": "Breakfast",
    "cuisine": "American",
    "prep": "10 min",
    "cook": "16 min",
    "mins": 26,
    "serves": "12 mini",
    "why": "Fluffy, cheesy and bite-size, with veggies hidden in plain sight.",
    "photo": "Yummy Toddler Food",
    "ing": [
      "1 tbsp onion, grated (or ¼ tsp onion powder)",
      "½ cup butternut squash, finely grated (or broccoli, carrot or spinach)",
      "2 eggs, lightly beaten",
      "½ cup cottage cheese, drained",
      "¼ cup shredded cheddar",
      "2 tbsp grated Parmesan"
    ],
    "steps": [
      {
        "t": "Prep the tin",
        "d": "Oven to 350°F; grease 12 mini muffin cups very well."
      },
      {
        "t": "Mix",
        "d": "Stir everything together in a bowl."
      },
      {
        "t": "Fill",
        "d": "Spoon into the cups, about to the brim."
      },
      {
        "t": "Bake",
        "d": "18–20 min, until firm and golden at the edges."
      },
      {
        "t": "Rest",
        "d": "5 min in the pan; run a knife around to release."
      }
    ],
    "tip": "Halve or quarter each muffin and check the centre is fully set.",
    "store": "Fridge 3–4 days; freeze and microwave briefly to reheat.",
    "swap": "Use leftover roasted veg, or add a pinch of mild paprika.",
    "src": "https://www.yummytoddlerfood.com/egg-and-cheese-mini-muffins/",
    "site": "Yummy Toddler Food",
    "video": {
      "title": "Mini Egg Muffins (recipe video)",
      "href": "https://content.jwplatform.com/videos/ga5HAkeE.mp4",
      "site": "Yummy Toddler Food video"
    }
  },
  {
    "id": "ragidosa",
    "name": "Instant Ragi Dosa",
    "cat": "Breakfast",
    "cuisine": "Indian",
    "prep": "5 min",
    "cook": "20 min",
    "mins": 25,
    "serves": "15 dosas",
    "why": "Lacy, crisp-edged and fun to tear; ragi brings iron and calcium.",
    "photo": "Hebbars Kitchen",
    "ing": [
      "1 cup rice flour",
      "½ cup ragi (finger millet) flour",
      "¼ cup coarse rava (semolina)",
      "1 tsp cumin",
      "1 tsp salt",
      "3 cups water, plus about 1 cup to thin",
      "½ onion, finely chopped",
      "½ carrot, grated",
      "2 chillies, finely chopped",
      "A few curry leaves, chopped",
      "2 tbsp coriander, finely chopped",
      "1 inch ginger, grated",
      "Oil, for roasting"
    ],
    "steps": [
      {
        "t": "Whisk the batter",
        "d": "Rice flour, ragi flour, rava, cumin, salt and 3 cups water, with no lumps."
      },
      {
        "t": "Add the veg",
        "d": "Onion, carrot, chillies, curry leaves, coriander and ginger."
      },
      {
        "t": "Thin it",
        "d": "Add about 1 cup more water for a thin, pourable batter."
      },
      {
        "t": "Pour",
        "d": "Pour onto a very hot pan."
      },
      {
        "t": "Roast",
        "d": "Drizzle 1 tsp oil and roast about 2 min, until crisp."
      }
    ],
    "tip": "Leave out the chillies and use a pinch of salt for her batch. A slightly thicker batter gives a softer dosa that’s easier to chew; tear into strips.",
    "store": "Best fresh; batter keeps a day in the fridge.",
    "swap": "Serve with mild coconut chutney or plain yogurt to dip.",
    "src": "https://hebbarskitchen.com/instant-ragi-dosa-recipe-finger-millet/",
    "site": "Hebbars Kitchen",
    "video": {
      "title": "Instant Ragi Dosa (video)",
      "href": "https://www.youtube.com/watch?v=I6DgNRcVN84",
      "site": "YouTube · Hebbars Kitchen"
    }
  },
  {
    "id": "upma",
    "name": "Vegetable Rava Upma",
    "cat": "Breakfast",
    "cuisine": "Indian",
    "prep": "5 min",
    "cook": "20 min",
    "mins": 25,
    "serves": "3",
    "why": "Soft, fluffy, buttery semolina with peas: easy to scoop and to pinch.",
    "photo": "Cook with Manali",
    "ing": [
      "1 cup sooji/rava (182 g)",
      "1½ tbsp oil or ghee",
      "1 tsp mustard seeds",
      "Generous pinch of hing",
      "7–8 raw cashews, broken",
      "1 tsp chana dal, soaked 10 min",
      "1 tsp urad dal, soaked 10 min",
      "1 tsp chopped ginger",
      "1 small red onion, chopped (70 g)",
      "1 green chili, chopped",
      "12 curry leaves",
      "3 tbsp green peas (frozen)",
      "3 cups water",
      "¾ tsp salt",
      "1 tbsp chopped cilantro",
      "1 tsp lemon juice",
      "1 tsp ghee",
      "Lemon wedges, to serve"
    ],
    "steps": [
      {
        "t": "Roast the rava",
        "d": "Dry-roast on medium 5–6 min, stirring, until fragrant. Set aside."
      },
      {
        "t": "Temper",
        "d": "Heat oil, pop mustard seeds, then add hing, cashews, both dals and ginger for 1 min."
      },
      {
        "t": "Onion and peas",
        "d": "Add onion, chili and curry leaves for 2–3 min, then peas for 2 min."
      },
      {
        "t": "Boil the water",
        "d": "Add 3 cups water, salt, cilantro and lemon juice; bring to a boil."
      },
      {
        "t": "Add rava slowly",
        "d": "Rain it in a little at a time, stirring one way to avoid lumps."
      },
      {
        "t": "Steam",
        "d": "Cover on low 2 min; off the heat, stir in ghee, cover 1 min, then fluff."
      }
    ],
    "tip": "Leave out the cashews (whole nuts are a choking hazard) or grind them fine, skip the green chili, and salt her portion lightly.",
    "store": "Fridge 2 days; sprinkle with water and warm to soften.",
    "swap": "Add grated carrot or finely chopped beans with the peas.",
    "src": "https://www.cookwithmanali.com/upma/",
    "site": "Cook with Manali",
    "video": {
      "title": "Upma (recipe video)",
      "href": "https://content.jwplatform.com/videos/vufjuiPn.mp4",
      "site": "Cook with Manali video"
    }
  },
  {
    "id": "chilla",
    "name": "Moong Dal Chilla",
    "cat": "Breakfast",
    "cuisine": "Indian",
    "prep": "15 min + 4 h soak",
    "cook": "15 min",
    "mins": 30,
    "serves": "8 chillas",
    "why": "Savory protein crepes, soft in the middle, perfect rolled or cut into strips.",
    "photo": "Cook with Manali",
    "ing": [
      "1 cup yellow moong dal (200 g)",
      "1 tsp cumin seeds",
      "1–2 green chilies",
      "½ inch ginger",
      "¾–1 tsp salt",
      "½ cup + 4–5 tbsp water, to grind",
      "⅓ cup red onion, finely chopped",
      "¼ cup cilantro, finely chopped",
      "¼ cup carrots, grated",
      "⅛ tsp ajwain",
      "⅛ tsp turmeric",
      "Oil, about 1–1½ tsp per chilla"
    ],
    "steps": [
      {
        "t": "Soak",
        "d": "Rinse the dal 2–3 times and soak 3–4 h or overnight; drain."
      },
      {
        "t": "Grind",
        "d": "Blend with cumin, chili, ginger, salt and the water to a thick, pourable batter."
      },
      {
        "t": "Add the veg",
        "d": "Stir in onion, cilantro, carrot, ajwain and turmeric."
      },
      {
        "t": "Spread",
        "d": "On a hot oiled pan, pour a ladle in the centre and spread outward in circles to 6–7 inches; oil the edges."
      },
      {
        "t": "Cook both sides",
        "d": "Until lightly golden, flip and press until cooked through."
      }
    ],
    "tip": "Skip the chili and use a pinch of salt for her batter. Make them small and thin, then cut into strips she can grab.",
    "store": "Batter keeps 1–2 days in the fridge; cooked chillas 1 day.",
    "swap": "Fill with grated paneer or spinach and roll up.",
    "src": "https://www.cookwithmanali.com/moong-dal-chilla/",
    "site": "Cook with Manali"
  },
  {
    "id": "khichdi",
    "name": "Moong Dal Khichdi",
    "cat": "Mains",
    "cuisine": "Indian",
    "prep": "20 min",
    "cook": "20 min",
    "mins": 40,
    "serves": "3",
    "why": "The ultimate comfort bowl: mushy rice and dal with ghee and gentle spice.",
    "photo": "Cook with Manali",
    "ing": [
      "½ cup rice",
      "½ cup moong dal (dhuli)",
      "¼ tsp turmeric",
      "1 tsp salt",
      "⅛ tsp hing",
      "1 tsp ghee",
      "1 tsp oil",
      "½ tsp cumin seeds",
      "½ tsp mustard seeds",
      "1 tsp ginger, finely chopped",
      "1 green chili, finely chopped",
      "1 large tomato, chopped",
      "¼ cup green peas",
      "Salt, to taste"
    ],
    "steps": [
      {
        "t": "Soak",
        "d": "Rice and dal together in water for 20 min; drain."
      },
      {
        "t": "Pressure cook",
        "d": "With 3½–4 cups water, salt, turmeric and hing, until very soft and mushy."
      },
      {
        "t": "Temper",
        "d": "Heat ghee and oil; add cumin and mustard seeds until they sizzle and pop."
      },
      {
        "t": "Aromatics",
        "d": "Ginger and chili for 30 sec, then tomato and peas for 2 min."
      },
      {
        "t": "Combine",
        "d": "Stir in the rice and dal, adjust salt, finish with cilantro and a little ghee."
      }
    ],
    "tip": "Leave out the chili and take her portion out before adding salt. Mash the peas and let it cool to warm.",
    "store": "Fridge 2 days; add hot water when reheating, it thickens.",
    "swap": "Add diced carrot, pumpkin or spinach to the cooker.",
    "src": "https://www.cookwithmanali.com/moong-dal-khichdi/",
    "site": "Cook with Manali",
    "video": {
      "title": "Moong dal khichdi, two ways (similar recipe)",
      "href": "https://www.youtube.com/watch?v=P4i9jKiJZTk",
      "site": "YouTube · Hebbars Kitchen"
    }
  },
  {
    "id": "palak",
    "name": "Palak Paneer",
    "cat": "Mains",
    "cuisine": "Indian",
    "prep": "15 min",
    "cook": "25 min",
    "mins": 40,
    "serves": "4",
    "why": "Creamy green sauce with soft paneer cubes she can pick up.",
    "photo": "Cook with Manali",
    "ing": [
      "350 g spinach",
      "1 medium tomato",
      "5 large garlic cloves (3 whole, 2 chopped)",
      "1 inch ginger",
      "1 green chili",
      "3 raw cashews, soaked 5 min (optional)",
      "1½ tbsp oil",
      "1 large onion, finely chopped",
      "½ cup water",
      "¾–1 tsp garam masala",
      "¼ tsp turmeric",
      "¼ tsp red chili powder",
      "¾ tsp salt",
      "2–3 tbsp heavy cream",
      "225 g paneer, cubed",
      "½ tbsp kasuri methi, crushed",
      "Lemon juice, to taste"
    ],
    "steps": [
      {
        "t": "Blanch",
        "d": "Spinach in salted boiling water 2–3 min, then into ice water."
      },
      {
        "t": "Purée",
        "d": "Drained spinach with tomato, 3 garlic cloves, ginger, chili (and cashews) until smooth."
      },
      {
        "t": "Sauté",
        "d": "Chopped garlic in oil, then the onion 2–3 min until soft."
      },
      {
        "t": "Simmer",
        "d": "Add the purée and ½ cup water; cover and cook 10 min, stirring."
      },
      {
        "t": "Spice",
        "d": "Garam masala, turmeric, chili powder and salt for 1 min."
      },
      {
        "t": "Finish",
        "d": "Cream and paneer, simmer 3 min; off heat add kasuri methi and lemon."
      }
    ],
    "tip": "Skip the green chili and red chili powder, and cut the salt. The soaked cashews are blended, so they’re safe. Cut paneer into small strips.",
    "store": "Fridge 3 days; freezes well without the paneer.",
    "swap": "Serve over soft rice or with torn roti to scoop.",
    "src": "https://www.cookwithmanali.com/palak-paneer/",
    "site": "Cook with Manali",
    "video": {
      "title": "Palak Paneer (recipe video)",
      "href": "https://content.jwplatform.com/videos/WUJiA36J.mp4",
      "site": "Cook with Manali video"
    }
  },
  {
    "id": "curdrice",
    "name": "Curd Rice",
    "cat": "Mains",
    "cuisine": "Indian",
    "prep": "15 min",
    "cook": "10 min",
    "mins": 25,
    "serves": "4",
    "why": "Cool, creamy and tangy: the South Indian bowl toddlers ask for again.",
    "photo": "Cook with Manali",
    "ing": [
      "1 cup rice (200 g)",
      "3 cups water",
      "½ tsp salt",
      "1½–2 cups plain yogurt, whisked",
      "½ cup milk",
      "⅓ cup grated carrot",
      "1–2 tbsp chopped cilantro",
      "1–2 green chilies, finely chopped",
      "1½ tbsp oil",
      "1 tsp mustard seeds",
      "1 tsp urad dal",
      "1 tsp ginger, finely chopped",
      "8–10 curry leaves",
      "2 dried red chilies"
    ],
    "steps": [
      {
        "t": "Cook the rice",
        "d": "Pressure cook with water and salt until very soft; let pressure drop."
      },
      {
        "t": "Mash and cool",
        "d": "Mash lightly and cool completely in a bowl."
      },
      {
        "t": "Add the curd",
        "d": "Mix in yogurt and milk, then carrot, cilantro and chili."
      },
      {
        "t": "Temper",
        "d": "Heat oil, pop mustard seeds, add urad dal until golden, then ginger, curry leaves and red chilies until crisp."
      },
      {
        "t": "Finish",
        "d": "Pour the tempering over the rice, mix, and chill a few hours."
      }
    ],
    "tip": "Leave out the green and red chilies, and pick out the curry leaves from her bowl. Serve cool, not fridge-cold, and skip pomegranate arils.",
    "store": "Fridge 1–2 days; stir in a splash of milk as it firms up.",
    "swap": "Stir in grated cucumber or mashed banana for a sweet version.",
    "src": "https://www.cookwithmanali.com/curd-rice/",
    "site": "Cook with Manali"
  },
  {
    "id": "meatballs",
    "name": "Turkey Sweet Potato Meatballs",
    "cat": "Mains",
    "cuisine": "Italian",
    "prep": "10 min",
    "cook": "24 min",
    "mins": 34,
    "serves": "24 meatballs",
    "why": "Tender, slightly sweet and just right for little fingers to dunk in sauce.",
    "photo": "Yummy Toddler Food",
    "ing": [
      "1 lb ground turkey",
      "½ cup Italian-flavored breadcrumbs",
      "½ cup shredded sweet potato",
      "½ cup shredded or grated Parmesan",
      "1 egg"
    ],
    "steps": [
      {
        "t": "Prep the pan",
        "d": "Oven to 400°F; line a rimmed sheet and coat with nonstick spray."
      },
      {
        "t": "Mix",
        "d": "Combine everything with clean hands."
      },
      {
        "t": "Roll",
        "d": "Scoop 1-tbsp portions and roll into balls."
      },
      {
        "t": "Bake",
        "d": "18–20 min, until golden and cooked through."
      },
      {
        "t": "Serve",
        "d": "Warm, plain or in marinara."
      }
    ],
    "tip": "Quarter each meatball and check it’s cooked through. Plain breadcrumbs with a pinch of oregano keep the salt down.",
    "store": "Fridge 3–4 days; freeze on a tray, then bag.",
    "swap": "Use ground chicken, or simmer in a no-salt tomato sauce.",
    "src": "https://www.yummytoddlerfood.com/turkey-sweet-potato-meatballs/",
    "site": "Yummy Toddler Food",
    "video": {
      "title": "Turkey Sweet Potato Baby Meatballs (video)",
      "href": "https://www.youtube.com/watch?v=63HZ446jvpo",
      "site": "YouTube · Yummy Toddler Food"
    }
  },
  {
    "id": "salmon",
    "name": "Salmon Bites",
    "cat": "Mains",
    "cuisine": "American",
    "prep": "5 min",
    "cook": "5 min",
    "mins": 10,
    "serves": "4",
    "why": "Ten-minute, flaky, lightly spiced bites full of omega-3s.",
    "photo": "Yummy Toddler Food",
    "ing": [
      "16 oz wild salmon, in 1-inch pieces",
      "1 tbsp olive oil",
      "½ tsp garlic powder",
      "½ tsp paprika",
      "½ tsp oregano",
      "½ tsp cayenne pepper (optional)",
      "¼ tsp salt",
      "⅛ tsp black pepper",
      "Lemon, parsley or dips (optional)"
    ],
    "steps": [
      {
        "t": "Season",
        "d": "Toss the salmon with the oil and spices in a bowl."
      },
      {
        "t": "Heat the air fryer",
        "d": "400°F; spray the rack with oil."
      },
      {
        "t": "Cook",
        "d": "About 6 min, shaking halfway."
      },
      {
        "t": "Or oven or pan",
        "d": "Bake at 400°F for 10–12 min, or pan-fry 6–8 min on medium-low, turning once."
      },
      {
        "t": "Serve",
        "d": "Warm with lemon or a dip."
      }
    ],
    "tip": "Skip the cayenne. Feel each piece for pin bones and flake it into smaller pieces for her.",
    "store": "Fridge 2 days; good cold, flaked into rice.",
    "swap": "Dip in plain yogurt with dill.",
    "src": "https://www.yummytoddlerfood.com/salmon-bites/",
    "site": "Yummy Toddler Food",
    "video": {
      "title": "Salmon Bites: air fryer, oven, stovetop (video)",
      "href": "https://www.youtube.com/watch?v=IhFYK1i-vQc",
      "site": "YouTube · Yummy Toddler Food"
    }
  },
  {
    "id": "quinoa",
    "name": "Quinoa Fried Rice",
    "cat": "Mains",
    "cuisine": "Asian-inspired",
    "prep": "10 min",
    "cook": "15 min",
    "mins": 25,
    "serves": "6",
    "why": "A colourful skillet of soft quinoa, egg and veg she can rake up with a spoon.",
    "photo": "Yummy Toddler Food",
    "ing": [
      "1 tbsp toasted sesame oil",
      "2 garlic cloves, minced",
      "1½ cups frozen shelled edamame",
      "1 cup shredded carrots",
      "3 cups cooked quinoa",
      "2 eggs, lightly beaten (optional)",
      "¼–½ cup teriyaki sauce",
      "½ cup roasted cashews or peanuts, finely minced (optional)",
      "Green onion, cilantro, lime (optional)"
    ],
    "steps": [
      {
        "t": "Garlic",
        "d": "Heat sesame oil in a large skillet on medium-high; cook garlic 2–3 min."
      },
      {
        "t": "Veg",
        "d": "Add edamame and carrots; cook 4–6 min until the carrots are soft."
      },
      {
        "t": "Quinoa",
        "d": "Stir in quinoa and cook 4–5 min, until hot."
      },
      {
        "t": "Egg",
        "d": "Push aside, scramble the eggs in the space 3–4 min."
      },
      {
        "t": "Sauce",
        "d": "Drizzle teriyaki over, stir and taste."
      }
    ],
    "tip": "Teriyaki is salty: sauce the adults’ plates and give her a few drops. Leave off the nuts, or grind to a powder. Smash the edamame.",
    "store": "Fridge 3–4 days.",
    "swap": "Use leftover rice, and add peas or diced tofu.",
    "src": "https://www.yummytoddlerfood.com/shortcut-quinoa-fried-rice/",
    "site": "Yummy Toddler Food"
  },
  {
    "id": "risotto",
    "name": "Butternut Squash Risotto",
    "cat": "Mains",
    "cuisine": "Italian",
    "prep": "15 min",
    "cook": "25 min",
    "mins": 40,
    "serves": "4–6",
    "why": "Sunny orange, velvety and mildly sweet, with Parmesan on top.",
    "photo": "Yummy Toddler Food",
    "ing": [
      "4 cups diced butternut squash",
      "½ cup diced onion",
      "1 tbsp olive oil",
      "½ tsp salt",
      "2 cups cooked short grain brown rice",
      "½ cup reduced-sodium broth",
      "Parmesan (optional)"
    ],
    "steps": [
      {
        "t": "Roast",
        "d": "Squash and onion with oil and salt at 375°F for 25–30 min, until very soft."
      },
      {
        "t": "Purée",
        "d": "Blend with the broth to a thick, creamy sauce."
      },
      {
        "t": "Combine",
        "d": "Stir into the warm rice; top with Parmesan."
      }
    ],
    "tip": "Use low-sodium broth and skip the extra salt for her portion. It’s naturally soft, so serve on a preloaded spoon.",
    "store": "Fridge 3–4 days; the sauce freezes well on its own.",
    "swap": "Stir in shredded chicken or peas for more protein.",
    "src": "https://www.yummytoddlerfood.com/shortcut-butternut-squash-risotto/",
    "site": "Yummy Toddler Food"
  },
  {
    "id": "nuggets",
    "name": "Crispy Baked Chicken Nuggets",
    "cat": "Mains",
    "cuisine": "American",
    "prep": "15 min",
    "cook": "14 min",
    "mins": 29,
    "serves": "4",
    "why": "Crunchy outside, tender inside, made for dipping.",
    "photo": "Yummy Toddler Food",
    "ing": [
      "1 lb chicken breast or tenders",
      "1 egg, lightly beaten",
      "⅓ cup all-purpose flour",
      "1¼ cups panko",
      "¼ tsp salt"
    ],
    "steps": [
      {
        "t": "Heat the oven",
        "d": "425°F with a greased wire rack on a rimmed sheet."
      },
      {
        "t": "Cut",
        "d": "Chicken into even bite-size pieces (kitchen shears work well)."
      },
      {
        "t": "Set up",
        "d": "Flour, egg, and panko mixed with salt in three shallow bowls."
      },
      {
        "t": "Coat and bake",
        "d": "Flour, egg, then crumbs; bake 14–15 min until fully cooked."
      },
      {
        "t": "Serve",
        "d": "Warm or room temperature with a dip."
      }
    ],
    "tip": "Cut into thin strips across the grain so they’re easy to chew, and check there’s no pink inside.",
    "store": "Fridge 3 days; freeze baked and reheat in the oven to keep them crisp.",
    "swap": "Mix a little grated Parmesan into the panko.",
    "src": "https://www.yummytoddlerfood.com/baked-chicken-nuggets/",
    "site": "Yummy Toddler Food"
  },
  {
    "id": "butter",
    "name": "Instant Pot Butter Chicken",
    "cat": "Mains",
    "cuisine": "Indian",
    "prep": "5 min",
    "cook": "10 min + release",
    "mins": 25,
    "serves": "6",
    "why": "Mellow, creamy tomato sauce and fall-apart chicken over rice: the gentlest way into Indian curry.",
    "photo": "Yummy Toddler Food",
    "ing": [
      "14.5 oz can fire-roasted crushed tomatoes (without chili peppers)",
      "1 tbsp grated fresh ginger (from about a 1¼-inch piece)",
      "2 garlic cloves, minced (or 1 tsp garlic powder)",
      "1 tsp garam masala",
      "1 tsp kosher salt (optional)",
      "1 lb boneless skinless chicken thighs, trimmed",
      "2 tbsp unsalted butter, cut into cubes",
      "¼ cup heavy cream",
      "2 cups fully cooked rice",
      "Lime juice, chopped cilantro and/or naan, to serve (optional)"
    ],
    "steps": [
      {
        "t": "Stir the sauce",
        "d": "Tomatoes, ginger, garlic, garam masala and salt (if using) in the Instant Pot."
      },
      {
        "t": "Add the chicken",
        "d": "Nestle the thighs into the tomato mixture, lock the lid and cook on high pressure 10 min."
      },
      {
        "t": "Release",
        "d": "Press cancel, natural release 10 min, then quick-release any pressure left."
      },
      {
        "t": "Shred",
        "d": "Lift out the chicken and chip it with kitchen scissors or shred with two forks."
      },
      {
        "t": "Enrich",
        "d": "Stir the butter and cream into the sauce, then return the chicken."
      },
      {
        "t": "Serve",
        "d": "Over rice, with plain yogurt, thin cucumber, lime, cilantro or naan."
      }
    ],
    "tip": "Leave the salt out for her and shred the chicken small. Cut cucumber into thin spears, not coins. Cool to warm before serving.",
    "store": "Fridge 3 days; freezes well in portions.",
    "swap": "Stir through cooked peas, or serve with soft naan strips for scooping.",
    "src": "https://www.yummytoddlerfood.com/easy-instant-pot-butter-chicken/",
    "site": "Yummy Toddler Food",
    "video": {
      "title": "Instant Pot Butter Chicken (video)",
      "href": "https://www.youtube.com/watch?v=YepxVn_Ogwo",
      "site": "YouTube · Yummy Toddler Food"
    }
  },
  {
    "id": "curry",
    "name": "Chicken Cauliflower Curry",
    "cat": "Mains",
    "cuisine": "Indian",
    "prep": "15 min",
    "cook": "25 min",
    "mins": 40,
    "serves": "4 large",
    "why": "Mild, creamy and veggie-loaded: pumpkin, carrot and blended cauliflower in a coconut sauce.",
    "photo": "My Kids Lick the Bowl",
    "ing": [
      "600 g chicken breast (1 lb), diced",
      "2 tbsp oil",
      "1 brown onion, finely diced",
      "2–3 tbsp curry spice mix for kids (recipe below)",
      "3 tbsp tomato paste (50 g)",
      "1½ cups cubed pumpkin (200 g)",
      "1 cup grated carrot (200 g)",
      "1½ cups cauliflower florets (150 g)",
      "1 can coconut milk (400 ml)",
      "1 cup chicken stock or water",
      "1 tbsp vinegar",
      "1 tbsp soy sauce",
      "2 handfuls baby spinach",
      "Curry spice mix for kids: 6 tbsp ground coriander, 3 tbsp cumin powder, 3 tbsp turmeric, 2 tbsp yellow mustard seeds, 1 tbsp garlic powder, 1 tbsp ground ginger, 1 tbsp sweet paprika; shake together in an airtight jar"
    ],
    "steps": [
      {
        "t": "Prep",
        "d": "Dice the chicken and onion, grate the carrot, cube the pumpkin, roughly chop the cauliflower."
      },
      {
        "t": "Cauliflower coconut milk",
        "d": "Blend the cauliflower with the coconut milk until completely smooth."
      },
      {
        "t": "Soften the onion",
        "d": "Heat oil in a large lidded pan; cook the onion until soft and just golden."
      },
      {
        "t": "Spice",
        "d": "Stir in tomato paste and curry spice mix; cook 1–2 min until fragrant."
      },
      {
        "t": "Veg",
        "d": "Stir in the pumpkin and carrot to coat in the spices."
      },
      {
        "t": "Simmer",
        "d": "Add the cauliflower-coconut blend, stock and chicken; cover and simmer about 10 min, until the chicken is cooked and the veg tender."
      },
      {
        "t": "Finish",
        "d": "Stir in spinach, vinegar and soy sauce; simmer uncovered 1–2 min to wilt. Serve with rice."
      }
    ],
    "tip": "The spice mix has no chilli. Soy sauce is salty, so use the smallest amount for her portion. Cut chicken small and mash the pumpkin into the rice.",
    "store": "Fridge 3 days; freezes well.",
    "swap": "Swap pumpkin for sweet potato, or serve over soft rice with plain yogurt.",
    "src": "https://mykidslickthebowl.com/chicken-curry-kids/",
    "site": "My Kids Lick the Bowl",
    "video": {
      "title": "Chicken Cauliflower Curry (recipe video)",
      "href": "https://content.jwplatform.com/videos/dLv5KW9y.mp4",
      "site": "My Kids Lick the Bowl video"
    },
    "extra": [
      {
        "title": "Curry spice mix for kids",
        "href": "https://mykidslickthebowl.com/curry-spice-mix-kids/",
        "site": "My Kids Lick the Bowl"
      }
    ]
  },
  {
    "id": "soup",
    "name": "Chicken and Stars Soup",
    "cat": "Mains",
    "cuisine": "American",
    "prep": "10 min",
    "cook": "20 min",
    "mins": 30,
    "serves": "4–6",
    "why": "Tiny star pasta, sweet carrots and tender chicken in a warm, soothing broth.",
    "photo": "Yummy Toddler Food",
    "ing": [
      "1 tbsp olive oil",
      "2 cups diced carrots (fresh or frozen)",
      "6 cups reduced-sodium vegetable broth (or chicken broth)",
      "2 cups star pasta (stelline or pastina, or orzo)",
      "1 cup shredded fully cooked chicken (rotisserie is great)",
      "½ tsp salt",
      "Parmesan, minced parsley, lemon juice (optional)"
    ],
    "steps": [
      {
        "t": "Warm the oil",
        "d": "In a medium pot over medium heat."
      },
      {
        "t": "Carrots",
        "d": "Add and stir to coat, then cover and cook 4 min."
      },
      {
        "t": "Broth",
        "d": "Add the broth, bring to a boil on high, then drop to a simmer."
      },
      {
        "t": "Pasta",
        "d": "Cook 5–6 min until tender; turn off the heat."
      },
      {
        "t": "Chicken",
        "d": "Stir in the shredded chicken."
      },
      {
        "t": "Season",
        "d": "Salt to taste and top with Parmesan, parsley or lemon. Add more broth for a brothier soup."
      }
    ],
    "tip": "Use reduced-sodium broth and go easy on the salt for her bowl. Make sure carrots are fork-soft, shred the chicken fine, and serve warm, not hot.",
    "store": "Fridge 3 days; the pasta soaks up broth, so add a splash when reheating.",
    "swap": "Add peas or diced zucchini in the last few minutes.",
    "src": "https://www.yummytoddlerfood.com/chicken-and-stars-soup/",
    "site": "Yummy Toddler Food",
    "video": {
      "title": "Chicken and Stars Soup (video)",
      "href": "https://www.youtube.com/watch?v=Qndha-oemuY",
      "site": "YouTube · Yummy Toddler Food"
    }
  },
  {
    "id": "pasta",
    "name": "Creamy Chicken Pasta",
    "cat": "Mains",
    "cuisine": "American",
    "prep": "10 min",
    "cook": "20 min",
    "mins": 30,
    "serves": "8",
    "why": "Silky cheddar sauce with cauliflower blended in, so the veg is invisible.",
    "photo": "Yummy Toddler Food",
    "ing": [
      "1 small head cauliflower, stem discarded, chopped small (about 4 cups florets)",
      "⅔ cup milk, warmed slightly",
      "1 cup shredded cheddar",
      "2 tbsp butter",
      "¼ tsp salt (optional)",
      "¼ tsp garlic powder",
      "1 lb pasta (elbow or other mini shape)",
      "2 cups fully cooked diced or shredded chicken"
    ],
    "steps": [
      {
        "t": "Cook the cauliflower",
        "d": "In a large pot of boiling water 8–10 min, until soft when poked."
      },
      {
        "t": "Blend the sauce",
        "d": "Lift the cauliflower into a blender with milk, cheese, butter, salt and garlic powder; blend smooth."
      },
      {
        "t": "Cook the pasta",
        "d": "In the same water per the package; drain and return to the pot with the chicken."
      },
      {
        "t": "Sauce it",
        "d": "Stir in as much sauce as you like to coat everything. Serve warm."
      }
    ],
    "tip": "Skip the optional salt, as the cheese is salty already. Use small pasta shapes and finely dice or shred the chicken.",
    "store": "Fridge 3 days; add a splash of milk when reheating. Freezes in portions.",
    "swap": "Serve the chicken on the side if she prefers foods separate.",
    "src": "https://www.yummytoddlerfood.com/creamy-chicken-pasta/",
    "site": "Yummy Toddler Food",
    "video": {
      "title": "Creamy Chicken Pasta (video)",
      "href": "https://www.youtube.com/watch?v=sKv1J41C2D0",
      "site": "YouTube · Yummy Toddler Food"
    }
  },
  {
    "id": "pesto",
    "name": "One-Pot Pesto Chicken and Rice",
    "cat": "Mains",
    "cuisine": "Italian",
    "prep": "5 min",
    "cook": "16 min",
    "mins": 21,
    "serves": "4",
    "why": "Everything cooks in one skillet: juicy chicken, veg-flecked rice and a dollop of pesto.",
    "photo": "Yummy Toddler Food",
    "ing": [
      "1 tbsp butter",
      "1 tbsp olive oil",
      "2 cups cauliflower rice (or finely diced or shredded onion, bell pepper, carrots and/or cauliflower rice)",
      "¼ tsp salt",
      "1 lb chicken thighs or tenders (about 5–6)",
      "2 cups instant brown rice",
      "2½ cups reduced-sodium chicken stock",
      "2–3 tbsp pesto",
      "Parmesan (optional)"
    ],
    "steps": [
      {
        "t": "Veg",
        "d": "Warm butter and oil in a large skillet on medium; add the vegetables and salt and cook 2 min, stirring."
      },
      {
        "t": "Sear the chicken",
        "d": "Spread in a layer, cook 2 min, flip, and cook 2 min more."
      },
      {
        "t": "Rice and stock",
        "d": "Add the rice and stock, bring to a boil, then a low simmer; cover and cook 12–15 min until the liquid is absorbed."
      },
      {
        "t": "Stand",
        "d": "Off the heat, covered, 5–10 min."
      },
      {
        "t": "Pesto",
        "d": "Top each piece of chicken with a dollop of pesto, and Parmesan if you like."
      }
    ],
    "tip": "Pull the chicken into small shreds for her, and stir in the pesto sparingly (it is salty). Check no whole pine nuts are in a chunky pesto.",
    "store": "Fridge up to 3 days (per the source); warm to serve.",
    "swap": "Use a mix of shredded carrot and zucchini as the veg.",
    "src": "https://www.yummytoddlerfood.com/one-pan-pesto-chicken-and-brown-rice-family-dinner/",
    "site": "Yummy Toddler Food"
  },
  {
    "id": "tacos",
    "name": "Ground Chicken Taco Meat",
    "cat": "Mains",
    "cuisine": "Mexican-inspired",
    "prep": "10 min",
    "cook": "15 min",
    "mins": 25,
    "serves": "6",
    "why": "Soft, mild, veggie-packed mince she can scoop with a spoon or roll in a warm tortilla.",
    "photo": "Yummy Toddler Food",
    "ing": [
      "1 bell pepper, minced",
      "1 small onion, minced",
      "2 cloves garlic",
      "1 lb ground chicken",
      "2 tbsp tomato paste",
      "1 tbsp cumin",
      "1 tsp oregano",
      "½ tsp salt",
      "Oil or butter, for the pan",
      "Warm tortillas and toppings, to serve"
    ],
    "steps": [
      {
        "t": "Mince the veg",
        "d": "Chop finely, or grind briefly in a food processor."
      },
      {
        "t": "Soften",
        "d": "Warm the oil or butter on medium; cook the pepper mixture 6 min, stirring now and then."
      },
      {
        "t": "Add the chicken",
        "d": "Add chicken, tomato paste and spices; break up and cook 8–10 min until browned and cooked through and the veg is totally soft."
      },
      {
        "t": "Serve",
        "d": "In or with warm tortillas and toppings, in burritos, or over rice."
      }
    ],
    "tip": "Use soft tortillas cut into strips, never hard shells. Add the salt to the adults’ portion only, and skip spicy toppings. Mash any larger chunks of chicken.",
    "store": "Fridge 3 days; freezes well flat in a bag.",
    "swap": "Stir into cooked rice, or fold into a cheese quesadilla.",
    "src": "https://www.yummytoddlerfood.com/ground-chicken-tacos/",
    "site": "Yummy Toddler Food"
  },
  {
    "id": "riceballs",
    "name": "Chicken Rice Balls",
    "cat": "Snacks",
    "cuisine": "American",
    "prep": "10 min",
    "cook": "1 min",
    "mins": 11,
    "serves": "3 (about 10 balls)",
    "why": "Rice that finally stays on the spoon: little squeezable balls with chicken and veg.",
    "photo": "Yummy Toddler Food",
    "ing": [
      "1 cup fully cooked rice (any type)",
      "¼ cup softened shredded carrots",
      "¼ cup shredded cooked chicken",
      "¼ cup avocado (or shredded cheddar)",
      "Italian flavour: ½ tsp each dried oregano and garlic powder; dip in warm marinara",
      "Mexican flavour: ½ tsp each ground cumin, dried oregano and chili powder; dip in sour cream, salsa or guac",
      "Asian flavour: ½ tsp each toasted sesame oil and reduced-sodium soy sauce, ¼ tsp ground ginger; teriyaki and sesame seeds to top"
    ],
    "steps": [
      {
        "t": "Warm the rice",
        "d": "In a heat-safe bowl for 30–60 sec, until warmed through."
      },
      {
        "t": "Mix",
        "d": "Add the other ingredients and one flavour set if you like; mix with a fork, lightly mashing the avocado or cheese."
      },
      {
        "t": "Shape",
        "d": "Scoop with a mini ice cream scoop or 1-tbsp measure and squeeze in your palm so they hold."
      },
      {
        "t": "Serve",
        "d": "Top with sesame seeds if you like, with dips on the side."
      }
    ],
    "tip": "Skip the chili powder for her, and use the soy and teriyaki flavours sparingly (salt). Soften the carrots and shred the chicken fine.",
    "store": "Fridge 2 days; best fresh.",
    "swap": "Try the Italian flavour first, with marinara to dip.",
    "src": "https://www.yummytoddlerfood.com/chicken-rice-balls/",
    "site": "Yummy Toddler Food"
  },
  {
    "id": "patties",
    "name": "Veggie Chicken Patties",
    "cat": "Snacks",
    "cuisine": "New Zealand",
    "prep": "15 min",
    "cook": "20 min",
    "mins": 35,
    "serves": "10 patties",
    "why": "Golden mini patties with carrot, zucchini and cheddar, made for little hands.",
    "photo": "My Kids Lick the Bowl",
    "ing": [
      "450 g chicken mince (1 lb)",
      "1 medium carrot, grated",
      "1 small zucchini, grated and squeezed dry",
      "½ cup grated cheddar",
      "¼ cup breadcrumbs",
      "1 large egg",
      "2 cloves garlic, minced",
      "2 tbsp fresh parsley (1 tsp if dried)",
      "½ tsp salt",
      "Ground black pepper, to taste",
      "2 tbsp olive oil"
    ],
    "steps": [
      {
        "t": "Grate",
        "d": "Grate the carrot and zucchini; wring the zucchini in a clean towel to remove moisture."
      },
      {
        "t": "Mix",
        "d": "Combine chicken, carrot, zucchini, cheese, breadcrumbs, egg, garlic, parsley, salt and pepper."
      },
      {
        "t": "Shape",
        "d": "With damp hands, form small patties about 2 inches wide and ½ inch thick."
      },
      {
        "t": "Pan-fry",
        "d": "Heat the oil on medium; cook in batches 4–5 min a side until golden and cooked through."
      },
      {
        "t": "Drain and serve",
        "d": "On paper towel, then warm with a dip or alongside vegetables."
      }
    ],
    "tip": "Cut each patty into strips or quarters and check the centre is cooked through. Skip the black pepper for her.",
    "store": "Fridge 3 days; freezer-friendly per the source.",
    "swap": "Tuck into a small soft bun as a mini burger.",
    "src": "https://mykidslickthebowl.com/chicken-rissoles/",
    "site": "My Kids Lick the Bowl",
    "video": {
      "title": "Chicken Patties (recipe video)",
      "href": "https://content.jwplatform.com/videos/kJJFZiB2.mp4",
      "site": "My Kids Lick the Bowl video"
    }
  },
  {
    "id": "tots",
    "name": "Zucchini Tots",
    "cat": "Snacks",
    "cuisine": "American",
    "prep": "10 min",
    "cook": "16 min",
    "mins": 26,
    "serves": "4–6",
    "why": "Cheesy, golden little tots that make zucchini disappear.",
    "photo": "Yummy Toddler Food",
    "ing": [
      "1 medium zucchini",
      "1 large egg",
      "½ cup plain breadcrumbs",
      "¼ cup all-purpose flour",
      "¼ cup shredded cheddar",
      "1 tsp Italian seasoning",
      "¼ tsp salt"
    ],
    "steps": [
      {
        "t": "Heat the oven",
        "d": "400°F; line a sheet with parchment."
      },
      {
        "t": "Grate and squeeze",
        "d": "Grate into a towel and wring out as much liquid as you can."
      },
      {
        "t": "Mix",
        "d": "1 cup of the dry zucchini with everything else."
      },
      {
        "t": "Shape",
        "d": "Press tablespoon portions into tot shapes."
      },
      {
        "t": "Bake",
        "d": "16–18 min, until golden and firm (or air-fry 10 min at 400°F)."
      }
    ],
    "tip": "Halve each tot lengthwise for her. They’re soft inside, a good self-feeding food.",
    "store": "Fridge 3–4 days; freeze and reheat in the oven.",
    "swap": "Half zucchini, half grated carrot.",
    "src": "https://www.yummytoddlerfood.com/favorite-zucchini-tots/",
    "site": "Yummy Toddler Food",
    "video": {
      "title": "Favorite Zucchini Tots (video)",
      "href": "https://www.youtube.com/watch?v=wIxIEs5ZoPs",
      "site": "YouTube · Yummy Toddler Food"
    }
  },
  {
    "id": "fritters",
    "name": "Broccoli Fritters",
    "cat": "Snacks",
    "cuisine": "American",
    "prep": "10 min",
    "cook": "6 min",
    "mins": 16,
    "serves": "4",
    "why": "Soft, cheesy patties that turn a whole head of broccoli into finger food.",
    "photo": "Yummy Toddler Food",
    "ing": [
      "3 cups broccoli florets (about 1 head)",
      "2 eggs",
      "½ cup shredded mozzarella",
      "¼ cup breadcrumbs (or flour)",
      "1 tsp cumin",
      "½ tsp dried oregano",
      "¼ tsp salt",
      "2 tbsp olive oil"
    ],
    "steps": [
      {
        "t": "Soften",
        "d": "Cover the broccoli with boiling water 5 min; drain and pat dry."
      },
      {
        "t": "Blitz",
        "d": "Process with everything but the oil into a batter."
      },
      {
        "t": "Fry",
        "d": "Oil a skillet on medium; ¼ cup batter each (2 tbsp for small), pressed flat, 2–3 min a side."
      },
      {
        "t": "Serve",
        "d": "Warm with dips."
      }
    ],
    "tip": "Make the small 2-tbsp size and cut into strips. A plain yogurt dip works well.",
    "store": "Fridge 3 days; freeze with parchment between.",
    "swap": "Use cauliflower or half spinach.",
    "src": "https://www.yummytoddlerfood.com/broccoli-fritters/",
    "site": "Yummy Toddler Food",
    "video": {
      "title": "Quick Broccoli Fritters (video)",
      "href": "https://www.youtube.com/watch?v=r6AFtKfCw68",
      "site": "YouTube · Yummy Toddler Food"
    }
  },
  {
    "id": "tikki",
    "name": "Sweet Potato Oats Tikki",
    "cat": "Snacks",
    "cuisine": "Indian",
    "prep": "10 min",
    "cook": "50 min",
    "mins": 60,
    "serves": "9 tikkis",
    "why": "Crisp outside, soft and sweet inside, with gentle Indian spices.",
    "photo": "Cook with Manali",
    "ing": [
      "2 large sweet potatoes (about 625 g)",
      "1 cup rolled oats (100 g)",
      "1–2 green chilies, chopped",
      "1 tsp chopped ginger",
      "3 tbsp chopped cilantro",
      "½ tsp coriander powder",
      "½ tsp cumin powder",
      "½ tsp garam masala",
      "½ tsp amchur",
      "1 tsp salt",
      "1 cup panko",
      "4 tbsp oil, for frying"
    ],
    "steps": [
      {
        "t": "Roast",
        "d": "Oil and prick the sweet potatoes; roast at 425°F about 40 min, until a knife slides in (or boil)."
      },
      {
        "t": "Mash",
        "d": "Peel and mash smooth."
      },
      {
        "t": "Pulse the oats",
        "d": "A few pulses only, so they keep some texture."
      },
      {
        "t": "Mix",
        "d": "Oats, chili, ginger, cilantro, spices and salt into the mash, then the panko."
      },
      {
        "t": "Shape",
        "d": "Lemon-size portions (about 77 g), pressed into patties."
      },
      {
        "t": "Pan-fry",
        "d": "In hot oil on medium, about 4 min a side, until golden."
      }
    ],
    "tip": "Skip the green chilies and halve the salt. Shape a few smaller, thinner tikkis for her and cut into wedges.",
    "store": "Fridge 3 days; freeze shaped, uncooked, then pan-fry.",
    "swap": "Add mashed peas or crumbled paneer.",
    "src": "https://www.cookwithmanali.com/sweet-potato-oats-tikki/",
    "site": "Cook with Manali",
    "video": {
      "title": "Sweet Potato Oats Tikki (video)",
      "href": "https://www.youtube.com/watch?v=gPk5xymyQ5M",
      "site": "YouTube · Cook With Manali"
    }
  },
  {
    "id": "ragimuffins",
    "name": "Ragi Banana Muffins",
    "cat": "Treats",
    "cuisine": "Indian",
    "prep": "15 min",
    "cook": "18 min",
    "mins": 33,
    "serves": "11 muffins",
    "why": "Chocolatey-brown, soft and banana-sweet, made with ragi and atta.",
    "photo": "Cook with Manali",
    "ing": [
      "¾ cup atta (97 g)",
      "¾ cup ragi flour (105 g)",
      "1½ tsp baking powder",
      "¼ tsp salt",
      "1 cup mashed banana (228 g, 2 large)",
      "1 tsp vanilla extract",
      "¼ cup oil (60 ml)",
      "½ cup jaggery powder (70 g)",
      "½ cup milk (120 ml)",
      "½ cup chocolate chunks"
    ],
    "steps": [
      {
        "t": "Prep",
        "d": "Line a muffin tray; oven to 375°F. Sift atta, ragi, baking powder and salt twice."
      },
      {
        "t": "Wet mix",
        "d": "Whisk banana, oil, vanilla and jaggery until the jaggery dissolves."
      },
      {
        "t": "Combine",
        "d": "Half the dry, then the milk, then the rest; mix until just combined."
      },
      {
        "t": "Fill",
        "d": "Fold in the chocolate; fill liners two-thirds full."
      },
      {
        "t": "Bake",
        "d": "18–20 min, until a toothpick comes out clean. Cool on a rack."
      }
    ],
    "tip": "Jaggery is still sugar, so keep these a treat. Use mini chocolate chips rather than chunks, and never add whole walnuts for her.",
    "store": "Room temp 2 days, fridge 5; freezes well.",
    "swap": "Swap chocolate for chopped soft dates.",
    "src": "https://www.cookwithmanali.com/ragi-banana-muffins/",
    "site": "Cook with Manali"
  },
  {
    "id": "bark",
    "name": "Frozen Yogurt Bark",
    "cat": "Treats",
    "cuisine": "New Zealand",
    "prep": "5 min",
    "cook": "3 h freeze",
    "mins": 5,
    "serves": "6",
    "why": "Cold, creamy and studded with berries, like ice cream she can hold.",
    "photo": "My Kids Lick the Bowl",
    "ing": [
      "2 cups Greek yogurt",
      "1 tsp vanilla extract",
      "¼ cup honey",
      "Handful of strawberries",
      "Handful of raspberries",
      "2 tbsp white chocolate drops",
      "1 tbsp mint leaves"
    ],
    "steps": [
      {
        "t": "Line a tray",
        "d": "A rimmed baking sheet, lined."
      },
      {
        "t": "Sweeten",
        "d": "Stir yogurt, vanilla and honey together."
      },
      {
        "t": "Spread",
        "d": "Pour into the tray in an even layer."
      },
      {
        "t": "Top",
        "d": "Scatter berries, chocolate and mint."
      },
      {
        "t": "Freeze and snap",
        "d": "Freeze until firm, then snap or cut (a pizza cutter works)."
      }
    ],
    "tip": "Honey is fine after 12 months. Slice strawberries thin, and serve small pieces while she’s seated.",
    "store": "Freezer, in a bag, up to 2 months.",
    "swap": "Mango and blueberry, or swirl in a little mashed banana.",
    "src": "https://mykidslickthebowl.com/yogurt-bark/",
    "site": "My Kids Lick the Bowl",
    "video": {
      "title": "Frozen Yogurt Bark (recipe video)",
      "href": "https://content.jwplatform.com/videos/BR4NP4Gy.mp4",
      "site": "My Kids Lick the Bowl video"
    }
  },
  {
    "id": "popsicles",
    "name": "Peach Popsicles",
    "cat": "Treats",
    "cuisine": "American",
    "prep": "5 min",
    "cook": "4 h freeze",
    "mins": 5,
    "serves": "8",
    "why": "Three ingredients, pure fruit, and soothing on teething gums.",
    "photo": "Yummy Toddler Food",
    "ing": [
      "4 cups sliced peaches, fresh or thawed",
      "2 tbsp apple juice (or coconut milk solids or whole-milk yogurt)",
      "2 tsp honey or maple syrup (optional)"
    ],
    "steps": [
      {
        "t": "Blend",
        "d": "Everything until very smooth; taste and adjust."
      },
      {
        "t": "Fill",
        "d": "Pour into ice pop sleeves or molds."
      },
      {
        "t": "Freeze",
        "d": "At least 4 h or overnight."
      }
    ],
    "tip": "Use yogurt instead of juice for a creamier pop, and serve seated.",
    "store": "Freezer up to 2 months.",
    "swap": "Mango and banana, or strawberry with yogurt.",
    "src": "https://www.yummytoddlerfood.com/peach-popsicles/",
    "site": "Yummy Toddler Food"
  },
  {
    "id": "chxmuffins",
    "name": "Chicken and Veggie Egg Muffins",
    "cat": "Breakfast",
    "cuisine": "American",
    "prep": "10 min",
    "cook": "16 min",
    "mins": 26,
    "serves": "12 mini muffins",
    "why": "Soft egg cups she can hold, with chicken and vegetables already in tiny pieces.",
    "photo": "Little Chef's Kitchen",
    "ing": [
      "1 cup finely shredded cooked chicken",
      "6 large eggs",
      "½ cup finely diced red bell pepper",
      "½ cup finely chopped baby spinach",
      "¼ cup shredded mild cheddar",
      "2 tbsp all-purpose flour",
      "Oil, for the tin"
    ],
    "steps": [
      {
        "t": "Heat the oven",
        "d": "Heat the oven to 375°F (190°C). Grease a 12-cup mini muffin tin well."
      },
      {
        "t": "Use cooked chicken",
        "d": "The chicken should already be cooked to 165°F (74°C) and cooled enough to handle. Shred it finer than a pea. Skip this if you are using leftover roast chicken."
      },
      {
        "t": "Stir",
        "d": "Beat the eggs, then stir in the chicken, pepper, spinach, cheddar, and flour. No salt."
      },
      {
        "t": "Bake",
        "d": "Spoon into the tin and bake 14–16 min, until the centers are set and a piece of chicken is steaming hot."
      },
      {
        "t": "Cool",
        "d": "Rest in the tin 5 min, then loosen the edges. Cool until warm, not hot, before she eats."
      }
    ],
    "tip": "Cut each muffin into small soft pieces. The pepper and chicken should squash between your fingers. No honey.",
    "allergens": "Egg, milk, and wheat. Leave out the cheddar if milk is new for her.",
    "store": "Fridge, covered, up to 3 days. Freeze up to 2 months. Thaw in the fridge and warm until steaming, then cool to warm before serving.",
    "swap": "Swap the pepper for finely grated carrot or cooked broccoli cut very small.",
    "src": "https://www.yummytoddlerfood.com/easy-sausage-egg-muffins/",
    "site": "Yummy Toddler Food"
  },
  {
    "id": "keemapara",
    "name": "Soft Chicken Keema Paratha",
    "cat": "Breakfast",
    "cuisine": "Indian",
    "prep": "20 min",
    "cook": "25 min",
    "mins": 45,
    "serves": "6 small parathas",
    "why": "A soft bread with a moist chicken filling, familiar if she already likes dal and rice.",
    "photo": "Little Chef's Kitchen",
    "ing": [
      "250 g minced chicken",
      "¼ cup finely grated carrot",
      "¼ cup frozen peas",
      "1 small tomato, finely chopped",
      "¼ tsp ground turmeric",
      "½ tsp ground coriander",
      "1 tsp oil, plus more for the tawa",
      "1 cup whole wheat atta",
      "Water, to knead",
      "Plain whole-milk yogurt, to serve"
    ],
    "steps": [
      {
        "t": "Cook the keema",
        "d": "Warm the oil, add the tomato, turmeric, and coriander, then the minced chicken, carrot, and peas. Stir and cook 6–8 min, breaking it up, until the chicken reads 165°F (74°C) and the filling is moist but not watery. No salt and no chilli. Cool completely."
      },
      {
        "t": "Rest the dough",
        "d": "Knead the atta with water into a soft dough. Cover and rest 15 min."
      },
      {
        "t": "Stuff",
        "d": "Divide the dough into 6 balls. Roll each into a small circle, add a spoon of cooled keema, seal, and roll gently so the bread stays soft rather than thin and crisp."
      },
      {
        "t": "Griddle",
        "d": "Cook on a medium tawa 2–3 min a side, with a few drops of oil, until both sides have light brown spots and the center is hot."
      }
    ],
    "tip": "Tear into soft pea-size bits and check the peas are squishable. Serve with yogurt. The linked video uses more spice and salt; this version leaves those out.",
    "allergens": "Wheat. Milk if you add yogurt. No nuts.",
    "store": "Filling keeps in the fridge 2 days, or freeze the cooled keema up to 1 month. Cooked parathas keep in the fridge 2 days. Warm until steaming, then cool before serving. Do not refreeze once thawed.",
    "swap": "Stir the same keema into the ragi dosa batter in this book instead of stuffing a paratha.",
    "src": "https://www.yummytummyaarthi.com/chicken-keema-paratha-recipe-stuffed/",
    "site": "Yummy Tummy Aarthi",
    "video": {
      "title": "Chicken keema paratha",
      "href": "https://www.youtube.com/watch?v=1JTzqZukLVE",
      "site": "YouTube"
    }
  },
  {
    "id": "chxhash",
    "name": "Chicken Sweet Potato Breakfast Hash",
    "cat": "Breakfast",
    "cuisine": "American",
    "prep": "10 min",
    "cook": "12 min",
    "mins": 22,
    "serves": "2 toddler bowls plus a parent plate",
    "why": "Sweet, soft potato with chicken she can pinch up.",
    "photo": "Little Chef's Kitchen",
    "ing": [
      "1 medium sweet potato, peeled and cut into ¼-inch cubes",
      "1 cup finely shredded cooked chicken",
      "½ cup finely chopped baby spinach",
      "1 tsp oil",
      "2 tbsp water"
    ],
    "steps": [
      {
        "t": "Soften the potato",
        "d": "Warm the oil in a skillet. Add the sweet potato and water, cover, and cook 8–10 min, stirring once, until a cube mashes easily. Add a splash more water if the pan dries."
      },
      {
        "t": "Warm the chicken",
        "d": "Stir in chicken that is already cooked to 165°F (74°C), then the spinach. Cook uncovered 2–3 min until the spinach wilts and the chicken is steaming hot. No salt."
      },
      {
        "t": "Cool",
        "d": "Rest until warm. Mash any cube that does not squash easily."
      }
    ],
    "tip": "Pieces should be smaller than her fingertip and soft all the way through. Skip pepper on her portion.",
    "allergens": "None of the major allergens in the hash itself.",
    "store": "Fridge up to 3 days. Freeze in small portions up to 1 month. Reheat until steaming, then cool and mash again if it firms up.",
    "swap": "Use cooked carrot cubes when you are out of sweet potato.",
    "src": "https://nicababy.com/en/recipes/savory-sweet-potato-and-chicken-hash",
    "site": "Nica Baby"
  },
  {
    "id": "congee",
    "name": "Silky Chicken Congee",
    "cat": "Breakfast",
    "cuisine": "Chinese",
    "prep": "5 min",
    "cook": "50 min",
    "mins": 55,
    "serves": "4 small bowls",
    "why": "A warm rice porridge she can spoon, with chicken cooked until it shreds.",
    "photo": "Little Chef's Kitchen",
    "ing": [
      "½ cup jasmine rice, rinsed",
      "5 cups water",
      "2 boneless skinless chicken thighs (about 200 g)",
      "1 thin slice fresh ginger (optional)"
    ],
    "steps": [
      {
        "t": "Simmer",
        "d": "Put the rice, water, chicken, and ginger in a pot. Bring to a boil, then keep at a gentle simmer 45–50 min, stirring every 10 min so it does not stick."
      },
      {
        "t": "Shred",
        "d": "Lift out the chicken. It should read 165°F (74°C). Discard the ginger. Shred the meat very fine and stir it back in."
      },
      {
        "t": "Soften the rice",
        "d": "Whisk for about 1 min so the rice breaks into a creamy porridge. Loosen with hot water if it is thicker than yogurt. No salt and no soy sauce."
      }
    ],
    "tip": "Cool until warm and check there are no firm bits of chicken. Offer it on a spoon. The linked video salts the porridge; leave salt out of her bowl.",
    "allergens": "None of the major allergens. It is rice and chicken.",
    "store": "Fridge up to 3 days. It thickens as it cools, so loosen with water when you reheat. Freeze up to 1 month. Reheat until steaming, stir, and cool. Do not reheat a portion twice.",
    "swap": "Stir in a spoon of finely chopped spinach for the last 3 min.",
    "src": "https://littlelifewithlala.com/chicken-congee-for-babies/",
    "site": "Little Life with Lala",
    "video": {
      "title": "Chicken rice porridge",
      "href": "https://www.youtube.com/watch?v=v7oaJncAZvg",
      "site": "YouTube"
    }
  },
  {
    "id": "omrolls",
    "name": "Chicken and Spinach Omelette Rolls",
    "cat": "Breakfast",
    "cuisine": "American",
    "prep": "5 min",
    "cook": "8 min",
    "mins": 13,
    "serves": "3 rolls",
    "why": "A thin egg roll she can hold, with spinach and chicken in the spiral.",
    "photo": "Little Chef's Kitchen",
    "ing": [
      "3 large eggs",
      "1 tbsp milk",
      "⅓ cup finely shredded cooked chicken",
      "½ cup finely chopped baby spinach",
      "1 tsp oil"
    ],
    "steps": [
      {
        "t": "Beat",
        "d": "Whisk the eggs and milk. Stir in the chicken and spinach. The chicken should already be cooked to 165°F (74°C)."
      },
      {
        "t": "Cook a thin round",
        "d": "Warm a third of the oil in a small nonstick pan over low heat. Pour in a third of the eggs and tilt the pan. Cook about 2 min, until the top looks matte and set."
      },
      {
        "t": "Roll and cool",
        "d": "Slide it out, roll into a log while it is flexible, and let it cool 2 min so the center is not steamy. Repeat with the rest."
      },
      {
        "t": "Slice",
        "d": "Cut into small coins. Halve any coin that feels large for her."
      }
    ],
    "tip": "The egg should be fully set, with no wet center, and cool enough to hold. No honey.",
    "allergens": "Egg and milk.",
    "store": "Fridge up to 2 days. Freeze the cooled rolls up to 1 month and thaw in the fridge. Warm gently until just hot, then cool before slicing.",
    "swap": "Use finely chopped cooked broccoli instead of spinach.",
    "src": "https://www.yummytoddlerfood.com/easy-baby-omelette/",
    "site": "Yummy Toddler Food"
  },
  {
    "id": "chxapple",
    "name": "Chicken and Apple Breakfast Patties",
    "cat": "Breakfast",
    "cuisine": "American",
    "prep": "10 min",
    "cook": "10 min",
    "mins": 20,
    "serves": "8 small patties",
    "why": "Mildly sweet, soft chicken cakes with apple, and no sausage casing to chew.",
    "photo": "Little Chef's Kitchen",
    "ing": [
      "250 g ground chicken thigh",
      "½ small apple, peeled, grated, and squeezed dry",
      "2 tbsp quick oats",
      "¼ tsp dried sage",
      "1 tsp oil"
    ],
    "steps": [
      {
        "t": "Mix",
        "d": "Stir the chicken, apple, oats, and sage just until combined. No salt, no honey, and no maple syrup."
      },
      {
        "t": "Shape",
        "d": "With damp hands, form 8 small patties about ½ inch thick."
      },
      {
        "t": "Brown",
        "d": "Warm the oil over medium heat. Cook 4–5 min a side, until both sides are golden and the center of a patty reads 165°F (74°C)."
      },
      {
        "t": "Rest",
        "d": "Rest 3 min. Break her portion into moist pea-size crumbs."
      }
    ],
    "tip": "Thigh meat stays softer than breast. If a crumb feels dry or firm, offer a smaller piece with a sip of milk or a spoon of yogurt. No whole nuts.",
    "allergens": "Oats, which contain gluten unless the package says certified gluten-free. No egg, milk, nuts, or honey in the patties.",
    "store": "Fridge up to 3 days. Freeze cooled patties up to 2 months. Reheat until the center is 165°F (74°C), then cool and crumble again.",
    "swap": "A spoon of finely grated cooked carrot instead of apple.",
    "src": "https://mybabynutri.com/recipes/chicken-apple-sausage-fingers/",
    "site": "myBabyNUTRI",
    "extra": [
      {
        "title": "How to cut no-sugar breakfast sausage for little ones",
        "href": "https://babyledbliss.com/no-sugar-apple-breakfast-sausage/",
        "site": "Baby Led Bliss"
      }
    ]
  },
  {
    "id": "berrtoast",
    "name": "Berry French Toast Sticks",
    "cat": "Breakfast",
    "cuisine": "American",
    "prep": "5 min",
    "cook": "10 min",
    "mins": 15,
    "serves": "6 sticks",
    "why": "Soft French toast she can hold, with a warm berry dip instead of syrup.",
    "photo": "Little Chef's Kitchen",
    "ing": [
      "2 slices soft whole-wheat or brioche bread",
      "1 egg",
      "3 tbsp milk",
      "¼ tsp cinnamon",
      "1 tiny drop vanilla (optional)",
      "1 tsp butter or ghee",
      "½ cup mixed berries",
      "1 tbsp water"
    ],
    "steps": [
      {
        "t": "Cut sticks",
        "d": "Trim firm crusts. Cut each slice into 3 finger-width sticks."
      },
      {
        "t": "Dip",
        "d": "Whisk the egg, milk, cinnamon, and vanilla. Dip each stick and lift it out. Do not soak."
      },
      {
        "t": "Mash the berries",
        "d": "Warm the berries and water 2–3 min, then mash. Flatten every blueberry into a disc."
      },
      {
        "t": "Cook",
        "d": "Cook in the butter on medium-low, about 2 min a side, until golden and the egg is fully set."
      }
    ],
    "tip": "Cool 2–3 min. Serve sticks with the berry dip. No syrup, no honey, and no whole round berries.",
    "allergens": "Egg, milk, and wheat.",
    "store": "Best fresh. Fridge up to 2 days. Re-warm in a dry pan until hot, then cool to warm.",
    "swap": "All strawberries, sliced thin, if you have no blueberries.",
    "src": "https://www.yummytoddlerfood.com/easy-french-toast-sticks/",
    "site": "Yummy Toddler Food",
    "extra": [
      {
        "title": "How to serve blueberries",
        "href": "https://solidstarts.com/foods/blueberries/",
        "site": "Solid Starts"
      },
      {
        "title": "Choking hazards",
        "href": "https://www.cdc.gov/infant-toddler-nutrition/foods-and-drinks/choking-hazards.html",
        "site": "CDC"
      }
    ]
  },
  {
    "id": "oatcakes",
    "name": "Banana–Blueberry Oat Pancakes",
    "cat": "Breakfast",
    "cuisine": "American",
    "prep": "8 min",
    "cook": "12 min",
    "mins": 20,
    "serves": "8 mini pancakes",
    "why": "Naturally sweet oat cakes that hold together, with blueberries smashed flat.",
    "photo": "Little Chef's Kitchen",
    "ing": [
      "1 ripe banana",
      "1 egg",
      "½ cup rolled oats, finely ground",
      "2 tbsp milk or plain yogurt",
      "¼ tsp cinnamon",
      "¼ tsp baking powder",
      "¼ cup blueberries",
      "Butter or oil, for the pan"
    ],
    "steps": [
      {
        "t": "Blend",
        "d": "Blend the banana, egg, oats, milk, cinnamon, and baking powder until smooth. Rest 5 min."
      },
      {
        "t": "Add berries",
        "d": "Smash the blueberries into flat discs and fold them in. No whole rounds."
      },
      {
        "t": "Cook",
        "d": "Spoon 2-tbsp rounds onto a greased pan over medium-low. Cook about 2 min, flip, then 1–2 min more until set."
      }
    ],
    "tip": "Cool slightly. Serve whole if small and soft, or cut into strips. Yogurt for dipping. No syrup and no honey.",
    "allergens": "Egg and milk. Oats contain gluten unless the package says certified gluten-free.",
    "store": "Freeze in one layer, then bag, up to 2 months. Toast or microwave from frozen until hot, then cool.",
    "swap": "Mashed raspberries instead of blueberries.",
    "src": "https://feedingtinybellies.com/blueberry-oat-pancakes/",
    "site": "Feeding Tiny Bellies",
    "extra": [
      {
        "title": "How to serve blueberries",
        "href": "https://solidstarts.com/foods/blueberries/",
        "site": "Solid Starts"
      }
    ]
  },
  {
    "id": "eggstrips",
    "name": "Cheesy Scrambled Egg Strips with Toast",
    "cat": "Breakfast",
    "cuisine": "American",
    "prep": "3 min",
    "cook": "7 min",
    "mins": 10,
    "serves": "1 toddler",
    "why": "Soft eggs and cheddar, cut into strips, for a low-appetite morning.",
    "photo": "Little Chef's Kitchen",
    "ing": [
      "1–2 eggs",
      "1 tbsp milk",
      "2 tbsp shredded cheddar",
      "1 tsp butter",
      "1 slice soft bread",
      "½ ripe banana"
    ],
    "steps": [
      {
        "t": "Whisk",
        "d": "Whisk the eggs and milk until the yolks and whites are one color."
      },
      {
        "t": "Scramble low",
        "d": "Melt the butter on low. Stir the eggs into soft folds for about 2–3 min."
      },
      {
        "t": "Melt the cheese",
        "d": "Take the pan off the heat, fold in the cheddar, and finish until the egg is fully set with no wet shine."
      }
    ],
    "tip": "Tear the eggs into finger strips. Toast fingers, banana in lengthwise strips. Warm, not hot. No honey.",
    "allergens": "Egg, milk, and wheat.",
    "store": "Best eaten straight away. Fridge leftovers up to 1 day. Re-warm gently until hot, then cool.",
    "swap": "Skip the banana and serve soft pear strips instead.",
    "src": "https://solidstarts.com/foods/egg/",
    "site": "Solid Starts",
    "extra": [
      {
        "title": "How to serve bread",
        "href": "https://solidstarts.com/foods/bread/",
        "site": "Solid Starts"
      }
    ]
  },
  {
    "id": "frittata",
    "name": "Potato and Egg Frittata Fingers",
    "cat": "Breakfast",
    "cuisine": "Spanish",
    "prep": "10 min",
    "cook": "25 min",
    "mins": 35,
    "serves": "8 fingers",
    "why": "A soft potato frittata cut into fingers she can hold, warm or at room temperature.",
    "photo": "Little Chef's Kitchen",
    "ing": [
      "2 medium potatoes, peeled and sliced very thin",
      "2 tbsp olive oil",
      "4 eggs",
      "2 tbsp milk",
      "¼ cup shredded cheddar (optional)",
      "¼ cup finely chopped spinach (optional)",
      "1 pinch garlic powder"
    ],
    "steps": [
      {
        "t": "Soften the potatoes",
        "d": "Cook the slices in the oil, covered, on low heat 12–15 min, until completely soft. Drain extra oil."
      },
      {
        "t": "Add the eggs",
        "d": "Whisk the eggs, milk, cheese, spinach, and garlic powder. Pour over the potatoes."
      },
      {
        "t": "Set and slice",
        "d": "Cover and cook on the lowest heat 8–10 min until the center is just set. Rest 5 min and cut into 8 fingers."
      }
    ],
    "tip": "A strip should squash between your fingers. Egg fully set. Quarter cherry tomatoes lengthwise if you serve them. No honey.",
    "allergens": "Egg and milk.",
    "store": "Fridge up to 3 days. Freeze up to 2 months with parchment between strips. Re-warm gently so the egg stays tender.",
    "swap": "Finely grated zucchini, squeezed dry, instead of spinach.",
    "src": "https://solidstarts.com/foods/potato/",
    "site": "Solid Starts",
    "extra": [
      {
        "title": "How to serve egg",
        "href": "https://solidstarts.com/foods/egg/",
        "site": "Solid Starts"
      },
      {
        "title": "Choking prevention",
        "href": "https://www.healthychildren.org/English/health-issues/injuries-emergencies/Pages/Choking-Prevention.aspx",
        "site": "AAP HealthyChildren"
      }
    ]
  },
  {
    "id": "miniidli",
    "name": "Mini Idli with Mild Sambar Dip",
    "cat": "Mains",
    "cuisine": "Indian",
    "prep": "10 min",
    "cook": "25 min",
    "mins": 35,
    "serves": "12 mini idli",
    "why": "Soft steamed cakes with a mild dip she can control, instead of sambar poured over.",
    "photo": "Little Chef's Kitchen",
    "ing": [
      "1½ cups idli batter",
      "Ghee or oil, for the moulds",
      "⅓ cup toor dal, rinsed",
      "1 small tomato, chopped",
      "¼ cup finely diced carrot or pumpkin",
      "¼ tsp turmeric",
      "½ tsp cumin",
      "1 tsp ghee",
      "1 pinch mustard seeds (optional)",
      "A few curry leaves, removed before serving (optional)"
    ],
    "steps": [
      {
        "t": "Simmer the dip",
        "d": "Cook the dal, tomato, vegetables, and turmeric in 1½ cups water 15–20 min, until completely soft. Blend smooth and stir in the cumin. No chilli and no sambar powder."
      },
      {
        "t": "Steam the idlis",
        "d": "Grease mini moulds, fill with batter, and steam 7–8 min until a toothpick comes out clean."
      },
      {
        "t": "Cool and halve",
        "d": "Rest 3 min, unmould, and halve any larger idli. Fish out every curry leaf."
      }
    ],
    "tip": "Warm, not hot. Dip on the side. The batter is already salted, so add none. No chilli in her portion.",
    "allergens": "Milk if the ghee is made from butter. Lentils and rice are not top allergens; offer them on their own if she has not had them.",
    "store": "Idlis keep 2 days in the fridge. Re-steam 2 min. The dip freezes well up to 2 months.",
    "swap": "Pumpkin instead of carrot in the dip.",
    "src": "https://www.indianhealthyrecipes.com/idli-sambar-recipe-tiffin-sambar/",
    "site": "Indian Healthy Recipes",
    "extra": [
      {
        "title": "Foods to avoid giving to young children",
        "href": "https://www.nhs.uk/conditions/baby/weaning-and-feeding/foods-to-avoid-giving-babies-and-young-children/",
        "site": "NHS"
      }
    ]
  },
  {
    "id": "salcakes",
    "name": "Salmon, Sweet Potato and Spinach Cakes",
    "cat": "Mains",
    "cuisine": "American",
    "prep": "15 min",
    "cook": "15 min",
    "mins": 35,
    "serves": "10 small cakes",
    "why": "Soft salmon cakes held together with sweet potato, broken in half so the round shape is gone.",
    "photo": "Little Chef's Kitchen",
    "ing": [
      "6 oz (170 g) cooked salmon, skin and bones removed",
      "1 cup mashed cooked sweet potato",
      "1 egg, beaten",
      "¼ cup finely chopped spinach",
      "⅓ cup fine breadcrumbs or ground oats",
      "1 tsp lemon juice",
      "¼ tsp sweet paprika",
      "1 pinch garlic powder",
      "Oil, for the tray"
    ],
    "steps": [
      {
        "t": "Check for bones",
        "d": "Flake the salmon and pinch through every flake. Remove skin and every bone."
      },
      {
        "t": "Mix and shape",
        "d": "Stir the sweet potato, egg, spinach, lemon, and spices. Fold in the salmon and enough crumbs to hold a soft shape. Form 10 flat cakes."
      },
      {
        "t": "Bake",
        "d": "Bake at 400°F (200°C) for 12–15 min, flipping once, until set, lightly golden, and flaky inside."
      }
    ],
    "tip": "Cool well and break each cake in half. Yogurt dip and mashed peas or soft broccoli beside it.",
    "allergens": "Fish and egg. Breadcrumbs are wheat; oats contain gluten unless certified gluten-free.",
    "store": "Freeze cooked cakes up to 2 months. Reheat at 350°F (175°C) until hot through, then cool to warm.",
    "swap": "Mashed white potato if you are out of sweet potato.",
    "src": "https://feedingtinybellies.com/salmon-cakes/",
    "site": "Feeding Tiny Bellies",
    "extra": [
      {
        "title": "How to serve salmon",
        "href": "https://solidstarts.com/foods/salmon/",
        "site": "Solid Starts"
      }
    ]
  },
  {
    "id": "eggrice",
    "name": "Veggie Egg Fried Rice",
    "cat": "Mains",
    "cuisine": "American",
    "prep": "5 min",
    "cook": "15 min",
    "mins": 20,
    "serves": "4 toddler portions",
    "why": "Leftover rice with fully set egg and soft peas and carrot, scooped from a bowl.",
    "photo": "Little Chef's Kitchen",
    "ing": [
      "1½ cups cooked rice, cooled",
      "2 eggs, beaten",
      "½ cup peas and finely diced carrot, cooked soft",
      "1 tbsp ghee",
      "1 pinch garlic powder",
      "1 tbsp finely chopped spring onion (optional)"
    ],
    "steps": [
      {
        "t": "Set the eggs",
        "d": "Scramble the eggs in half the ghee until fully set. Cut them into small pieces."
      },
      {
        "t": "Heat the rice",
        "d": "Stir-fry the rice, peas, carrot, and garlic powder in the rest of the ghee 3–4 min, until hot and still soft."
      },
      {
        "t": "Mash the peas",
        "d": "Fold the egg back in. Mash the peas so none stay whole. Skip soy sauce."
      }
    ],
    "tip": "Cool to warm and serve with a spoon. Reheat rice only once, until steaming. No soy sauce in her bowl.",
    "allergens": "Egg. Ghee may contain milk.",
    "store": "Fridge up to 2 days. Reheat until steaming hot throughout, then cool. Do not reheat rice twice.",
    "swap": "Finely chopped cooked green beans instead of peas.",
    "src": "https://solidstarts.com/foods/rice/",
    "site": "Solid Starts",
    "extra": [
      {
        "title": "How to serve egg",
        "href": "https://solidstarts.com/foods/egg/",
        "site": "Solid Starts"
      }
    ]
  },
  {
    "id": "pinwheels",
    "name": "Spinach and Cheese Pinwheels",
    "cat": "Mains",
    "cuisine": "American",
    "prep": "15 min",
    "cook": "20 min",
    "mins": 35,
    "serves": "8 pinwheels",
    "why": "A spinach and cheese spiral, torn into soft bites with the hard pastry flakes set aside.",
    "photo": "Little Chef's Kitchen",
    "ing": [
      "1 sheet puff pastry, thawed",
      "3 tbsp cream cheese, softened",
      "¾ cup finely chopped spinach, squeezed dry",
      "¼ cup finely grated carrot",
      "½ cup shredded mozzarella or mild cheddar",
      "1 tbsp melted butter"
    ],
    "steps": [
      {
        "t": "Fill and roll",
        "d": "Spread the cream cheese on the pastry. Scatter the spinach, carrot, and cheese. Roll tightly from a long side."
      },
      {
        "t": "Slice and bake",
        "d": "Cut 8 rounds, brush with butter, and bake at 400°F (200°C) for 16–20 min, until golden but still soft enough to bend."
      },
      {
        "t": "Tear",
        "d": "Cool until just warm. Tear into small pieces and discard any hard flaky shards."
      }
    ],
    "tip": "Only the soft pastry and melted cheese go on her plate. Quarter cherry tomatoes lengthwise if you serve them.",
    "allergens": "Wheat and milk. Store-bought pastry sometimes contains egg; read the package.",
    "store": "Best the day they are baked. Fridge up to 3 days. Warm 5 min in a hot oven, then tear and check for hard shards again.",
    "swap": "Finely chopped cooked broccoli instead of spinach.",
    "src": "https://solidstarts.com/foods/spinach/",
    "site": "Solid Starts",
    "extra": [
      {
        "title": "Choking hazards",
        "href": "https://www.cdc.gov/infant-toddler-nutrition/foods-and-drinks/choking-hazards.html",
        "site": "CDC"
      }
    ]
  },
  {
    "id": "beanpasta",
    "name": "Cheesy Broccoli Pasta with White Beans",
    "cat": "Mains",
    "cuisine": "American",
    "prep": "5 min",
    "cook": "20 min",
    "mins": 25,
    "serves": "4 toddler portions",
    "why": "Very soft pasta in a cheese sauce that hides blended white beans.",
    "photo": "Little Chef's Kitchen",
    "ing": [
      "1 cup small pasta",
      "1 cup small broccoli florets, finely chopped",
      "½ cup canned white beans, rinsed",
      "½ cup milk",
      "½ cup shredded cheddar",
      "1 tbsp cream cheese or butter",
      "1 pinch garlic powder"
    ],
    "steps": [
      {
        "t": "Boil",
        "d": "Cook the pasta until very soft, adding the broccoli for the last 3–4 min. Save ½ cup pasta water."
      },
      {
        "t": "Blend",
        "d": "Blend the beans, milk, cream cheese, and garlic powder until completely smooth."
      },
      {
        "t": "Sauce",
        "d": "Warm the sauce, melt in the cheddar, and fold in the pasta. Loosen with pasta water."
      }
    ],
    "tip": "Cool to warm. Cut any large broccoli smaller. Her bowl stays plain, without lemon.",
    "allergens": "Milk and wheat. Beans are not a top allergen; introduce them alone if she has not had them.",
    "store": "Fridge up to 3 days. Reheat with a splash of milk until hot, then cool to warm.",
    "swap": "Cannellini or butter beans, still blended smooth.",
    "src": "https://solidstarts.com/foods/broccoli/",
    "site": "Solid Starts",
    "extra": [
      {
        "title": "Feeding a one-year-old",
        "href": "https://www.healthychildren.org/English/ages-stages/toddler/nutrition/Pages/Feeding-and-Nutrition-Your-One-Year-Old.aspx",
        "site": "AAP HealthyChildren"
      }
    ]
  },
  {
    "id": "quesadilla",
    "name": "Sweet Potato and Black Bean Quesadilla Strips",
    "cat": "Mains",
    "cuisine": "Mexican",
    "prep": "10 min",
    "cook": "6 min",
    "mins": 20,
    "serves": "4 strips",
    "why": "A soft tortilla strip with mashed sweet potato and beans, and no pointy wedge.",
    "photo": "Little Chef's Kitchen",
    "ing": [
      "1 soft flour tortilla",
      "⅓ cup mashed cooked sweet potato",
      "¼ cup black beans, rinsed",
      "¼ cup shredded cheddar or Monterey Jack",
      "¼ tsp cumin",
      "1 pinch garlic powder",
      "Butter or oil, for the pan"
    ],
    "steps": [
      {
        "t": "Mash",
        "d": "Mash the sweet potato, beans, cumin, and garlic powder until no whole bean remains."
      },
      {
        "t": "Cook",
        "d": "Spread on half the tortilla, add the cheese, fold, and cook on medium-low 2–3 min a side until the cheese melts and the tortilla still bends."
      },
      {
        "t": "Cut strips",
        "d": "Rest 2 min and cut into 4 strips."
      }
    ],
    "tip": "Strips, not wedges. Soft-golden, not crisp. Mashed avocado or yogurt for dipping.",
    "allergens": "Wheat and milk.",
    "store": "The filling keeps 3–4 days in the fridge. Cook the quesadilla fresh.",
    "swap": "Mashed pinto beans instead of black beans.",
    "src": "https://solidstarts.com/foods/sweet-potato/",
    "site": "Solid Starts",
    "extra": [
      {
        "title": "Choking hazards",
        "href": "https://www.cdc.gov/infant-toddler-nutrition/foods-and-drinks/choking-hazards.html",
        "site": "CDC"
      }
    ]
  },
  {
    "id": "oatbars",
    "name": "Blueberry Banana Oat Bars",
    "cat": "Snacks",
    "cuisine": "American",
    "prep": "10 min",
    "cook": "28 min",
    "mins": 38,
    "serves": "9 bars",
    "why": "A soft oat bar with no added sugar, and blueberries smashed flat.",
    "photo": "Little Chef's Kitchen",
    "ing": [
      "2 ripe bananas, mashed",
      "½ cup plain Greek yogurt",
      "¼ cup milk",
      "1 tsp vanilla (optional)",
      "1½ cups rolled oats, half ground fine",
      "1 tsp baking powder",
      "½ tsp cinnamon",
      "¾ cup blueberries"
    ],
    "steps": [
      {
        "t": "Mix",
        "d": "Stir the bananas, yogurt, milk, and vanilla. Add the oats, baking powder, and cinnamon."
      },
      {
        "t": "Add berries",
        "d": "Flatten or mash the blueberries and fold them in. Press into a lined 8×8-inch pan."
      },
      {
        "t": "Bake",
        "d": "Bake at 350°F (175°C) for 25–28 min, until set and lightly golden at the edges. Cool completely, then cut into fingers."
      }
    ],
    "tip": "No added sugar and no honey. Every blueberry should be a flat disc, not a whole round.",
    "allergens": "Milk. Oats contain gluten unless the package says certified gluten-free.",
    "store": "Fridge up to 4 days, or freeze up to 2 months with parchment between bars.",
    "swap": "Mashed raspberries instead of blueberries.",
    "src": "https://www.yummytoddlerfood.com/baked-oatmeal-cups/",
    "site": "Yummy Toddler Food",
    "extra": [
      {
        "title": "How to serve blueberries",
        "href": "https://solidstarts.com/foods/blueberries/",
        "site": "Solid Starts"
      },
      {
        "title": "How to serve banana",
        "href": "https://solidstarts.com/foods/banana/",
        "site": "Solid Starts"
      }
    ]
  }
];

export function getRecipe(id: string): Recipe | undefined {
  const recipe = RECIPES.find((item) => item.id === id);
  if (!recipe) return undefined;
  const guide = GUIDES[id];
  if (!guide) return recipe;
  return {
    ...recipe,
    steps: guide.steps,
    guide: {
      equipment: guide.equipment,
      prep: guide.prep,
      total: guide.total,
      handsOn: guide.handsOn,
      mistakes: guide.mistakes,
    },
  };
}
