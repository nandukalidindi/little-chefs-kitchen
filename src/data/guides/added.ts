import type { Guide } from "./types";

/**
 * Recipes added from the 18-recipe toddler list, after dedupe.
 * Amounts follow that list, rewritten for a first cook and for 18 months to 2 years.
 */
export const ADDED_GUIDES: Record<string, Guide> = {
  berrtoast: {
    equipment: [
      "A bread knife and a cutting board",
      "A shallow bowl and a fork",
      "A small saucepan",
      "A nonstick skillet",
      "A potato masher or a fork",
    ],
    prep: [
      "Trim any firm crusts so every stick is soft all the way through.",
      "Slice the strawberries. Leave the blueberries whole for now — you will flatten them in the pan.",
      "Have the egg, milk, and butter beside the stove. This cooks quickly once the pan is hot.",
    ],
    total: "About 15 min",
    handsOn: "About 15 min",
    mistakes: [
      "The sticks are soggy and fall apart: you soaked them. Dip each stick, lift it, and let the extra drip off. A thin coat is enough.",
      "The outside is brown and the egg is still wet: the pan is too hot. Medium-low looks like butter foaming gently, not browning in seconds. Turn it down and cook the next side longer.",
      "Whole blueberries are still round in the sauce: smash them until they are flat discs. A round berry is a choking shape until age 4.",
    ],
    steps: [
      {
        t: "Cut the bread into sticks",
        d: "Take 2 slices of soft whole-wheat or brioche. If a crust feels firm between your fingers, trim it off. Cut each slice into 3 finger-width sticks, about 1 inch (2.5 cm) wide. You want a piece she can hold, not a coin and not a pointy triangle.",
      },
      {
        t: "Whisk a thin egg dip",
        d: "Crack 1 egg into a shallow bowl. Add 3 tbsp milk, ¼ tsp cinnamon, and a tiny drop of vanilla if you like. Whisk 20–30 sec until the yolk and white are one color, with no clear streaks. No salt and no sugar. Dip a stick, turn it once, and lift it straight out. The surface looks wet. The middle of the bread should still feel like bread, not a sponge.",
      },
      {
        t: "Mash a berry sauce",
        d: "Put ½ cup mixed berries and 1 tbsp water in a small pan on medium-low. Cook 2–3 min, until the berries slump and look juicy. Take the pan off the heat. Mash with a fork. Flatten every blueberry into a disc — a quarter that is still round is not flat enough. Slice strawberries into thin pieces, not rounds. Let the sauce cool until it is warm, not steaming.",
      },
      {
        t: "Cook until the egg is fully set",
        d: "Melt 1 tsp butter or ghee in a nonstick skillet on medium-low. Lay the dipped sticks in a single layer. Cook about 2 min, until the underside is golden. Flip and cook about 2 min more. Done looks golden on both sides, and a nick in the middle shows egg that is set and dry, not glossy or wet. If the middle still looks wet, give it another minute on low.",
      },
      {
        t: "Serve it to a 17-month-old",
        d: "Rest the sticks 2–3 min. They should feel warm on your lip, not hot. Serve the sticks for her to hold, with the cooled berry sauce for dipping. Check the sauce again for any berry that is still a round ball, and smash it. Skip syrup — the berries are sweet enough. No honey.",
      },
    ],
  },
  oatcakes: {
    equipment: [
      "A blender",
      "A nonstick skillet",
      "A 2-tbsp measure or a small spoon",
      "A fork, for smashing blueberries",
      "A thin spatula",
    ],
    prep: [
      "Use a banana with brown spots. A pale banana makes the cakes dry and less sweet.",
      "Smash the blueberries flat before they go into the batter.",
      "Set the pan on medium-low before you pour. These scorch if the pan is hot.",
    ],
    total: "About 20 min",
    handsOn: "About 15 min",
    mistakes: [
      "The batter is thin and the cakes spread into a puddle: it did not rest. Wait the full 5 min so the oats drink up the liquid. If it is still pourable, stir in another spoon of ground oats.",
      "The cakes tear when you flip them: the first side is not set. Wait until the edge looks matte and bubbles sit on the surface, then slide the spatula all the way under.",
      "A blueberry is still a whole round: press it flat with the fork before you serve. Round berries are a choking shape.",
    ],
    steps: [
      {
        t: "Blend a thick batter",
        d: "Put 1 ripe banana, 1 egg, ½ cup rolled oats (ground fine in the blender first), 2 tbsp milk or plain yogurt, ¼ tsp cinnamon, and ¼ tsp baking powder in the blender. Blend until the oats disappear and the batter is smooth. Let it sit 5 min. It should thicken to a slow ribbon, not a juice. No salt and no sugar.",
      },
      {
        t: "Fold in smashed blueberries",
        d: "Press ¼ cup blueberries with a fork until each one is a flat disc, or mash them lightly so no whole rounds remain. Fold them into the batter with a spoon. A few purple streaks are fine. Whole berries are not.",
      },
      {
        t: "Cook the first side",
        technique: "flip-pancake",
        d: "Lightly grease a nonstick pan with butter or oil and set it on medium-low. Spoon 2-tbsp rounds, leaving space between them. Cook about 2 min. Ready to flip looks like small bubbles across the top and an edge that has turned matte. The underside is pale gold, not dark brown.",
      },
      {
        t: "Flip and cook until set",
        d: "Slide the spatula under the whole cake and flip in one motion. Cook 1–2 min more. Done means the center springs back when you touch it and a break shows no wet batter. If the middle is still glossy, cover the pan and give it another minute on low.",
      },
      {
        t: "Serve it to a 17-month-old",
        d: "Cool until warm on your lip. Offer a mini pancake whole if it is small and soft, or cut it into finger strips. Plain yogurt is a good dip. Extra banana goes beside it in lengthwise strips, not coins. No syrup and no honey. Squash a berry piece — it should flatten with almost no pressure.",
      },
    ],
  },
  eggstrips: {
    equipment: [
      "A small nonstick skillet",
      "A bowl and a fork",
      "A silicone spatula",
      "A toaster",
    ],
    prep: [
      "Shred the cheddar before you turn on the heat. Cheese added late melts into the eggs instead of browning.",
      "Toast the bread lightly so it stays soft. A hard crust is the part to trim.",
      "Cut the banana into lengthwise strips, not rounds.",
    ],
    total: "About 10 min",
    handsOn: "About 10 min",
    mistakes: [
      "The eggs are brown and rubbery: the pan was too hot. Low heat looks like butter melting slowly and foaming, not sizzling hard. Start again on lower heat if these have browned.",
      "There is still wet, glossy egg: they came off the heat too soon. Put them back on the lowest heat and stir until no liquid egg remains. Fully set is the safe point for her.",
      "The banana is in coins: cut those lengthwise into strips. Round slices are a choking shape.",
    ],
    steps: [
      {
        t: "Whisk the eggs",
        d: "Crack 1 or 2 eggs into a bowl. Add 1 tbsp milk. Whisk until the yolks and whites are one pale color, about 20 sec, with no clear white left. Stir in nothing salty. No salt.",
      },
      {
        t: "Scramble on low heat",
        d: "Melt 1 tsp butter in a nonstick pan on low. Pour in the eggs. Let the bottom just set, then push the set egg aside with a spatula so the liquid runs onto the pan. Keep doing that slowly. The curds should look soft and custardy, not brown. This takes about 2–3 min.",
      },
      {
        t: "Fold in the cheddar off the heat",
        d: "When the eggs are almost set but a little glossy, take the pan off the burner. Fold in 2 tbsp shredded cheddar. The heat of the eggs melts the cheese. If any liquid egg remains, return the pan to the lowest heat for 30–60 sec and stir until the egg is fully set, with no wet shine and no browning.",
      },
      {
        t: "Serve it to a 17-month-old",
        d: "Tip the eggs onto a plate and cool 1 min. Tear or cut them into finger-length strips. Cut 1 slice of soft toast into fingers and trim any hard crust. Cut ½ ripe banana into lengthwise strips. Everything should feel warm on your lip, not hot. A spoon of plain yogurt on the side is optional. If you add berries, smash blueberries flat. No honey.",
      },
    ],
  },
  frittata: {
    equipment: [
      "A 10-inch nonstick skillet with a lid",
      "A bowl and a fork",
      "A spatula",
      "A knife, for cutting fingers",
    ],
    prep: [
      "Peel the potatoes and slice them very thin, about the thickness of a coin, then you will cook them until they are not crisp.",
      "Chop the spinach fine if you are using it.",
      "Have a plate ready. The frittata rests before you cut it.",
    ],
    total: "About 35 min",
    handsOn: "About 20 min",
    mistakes: [
      "The potato is still firm in the middle of a strip: it was not cooked through before the egg went in. A strip should squash between your finger and thumb. If it does not, cover and cook longer on the lowest heat.",
      "The center is still liquid: the heat was too high and you uncovered it. Put the lid back on, turn the heat to low, and wait. Set egg does not jiggle like a wave when you shake the pan.",
      "You cut wedges: wedges have a point and a thick end. Cut finger-length strips instead, about 1 inch wide.",
    ],
    steps: [
      {
        t: "Cook the potatoes until completely soft",
        d: "Warm 2 tbsp olive oil in a nonstick skillet on low. Add 2 medium potatoes, peeled and sliced very thin. Cover and cook 12–15 min, turning now and then, until a slice mashes easily between your fingers and there are no crisp edges. If they start to brown, the heat is too high — turn it down and add a spoon of water. Drain off extra oil so the egg is not greasy.",
      },
      {
        t: "Whisk the eggs",
        d: "Whisk 4 eggs and 2 tbsp milk until one color. Stir in ¼ cup shredded cheddar if you like, ¼ cup finely chopped spinach if you like, and a pinch of garlic powder. No salt and no chilli.",
      },
      {
        t: "Set the egg on the lowest heat",
        d: "Pour the eggs over the potatoes and tilt the pan so the egg runs between the slices. Cover and cook on the lowest heat 8–10 min. Done looks just set in the center: the surface is matte, a knife comes out without liquid egg, and the pan does not slosh. If you would rather bake it, pour everything into a lined 8-inch pan and bake at 350°F (175°C) for 18–20 min, until the center is set the same way.",
      },
      {
        t: "Rest and cut fingers",
        d: "Turn the heat off and rest 5 min. Slide or turn the frittata onto a board. Cut 8 finger-length strips, about 1 inch (2.5 cm) wide. Not wedges. A strip should squash between your finger and thumb. If the potato fights back, it needs more cooking.",
      },
      {
        t: "Serve it to a 17-month-old",
        d: "Cool a strip until it is warm on your lip, not hot. The egg must be fully set, with no wet center. If you serve cherry tomatoes, quarter them lengthwise into long pieces — a half cut crosswise is still round enough to choke. Soft fruit beside it is fine. No honey.",
      },
    ],
  },
  miniidli: {
    equipment: [
      "A small pot with a lid",
      "A whisk or a stick blender",
      "A mini idli stand, or a small greased bowl that fits in a steamer",
      "A steamer or a pot with a rack and a lid",
    ],
    prep: [
      "Use idli batter you already trust. It is salted. Do not add more salt to her idlis or her dip.",
      "Dice the carrot or pumpkin smaller than a pea. Chop the tomato.",
      "Leave the sambar powder in the jar. Most blends hide chilli and salt. Her dip is turmeric and cumin only.",
    ],
    total: "About 35 min once the batter is ready",
    handsOn: "About 20 min",
    mistakes: [
      "The dip tastes hot: sambar powder went in. Cook a fresh batch with only turmeric and cumin. Adults can add chilli to their own bowls after hers is served.",
      "The idli is gummy in the center: the steamer was not at a full steam, or you opened the lid. Steam 2 min more. A toothpick in the center should come out clean, and the idli should bounce back when pressed.",
      "A curry leaf is still in her dip: fish it out. A whole leaf is hard and easy to choke on.",
    ],
    steps: [
      {
        t: "Cook the dal until it mashes",
        d: "Rinse ⅓ cup toor dal. Put it in a pot with 1 small chopped tomato, ¼ cup finely diced carrot or pumpkin, ¼ tsp turmeric, and 1½ cups water. Simmer, covered, 15–20 min, until a dal grain mashes to paste with no firm center. Add a splash of water if it sticks. No salt and no chilli.",
      },
      {
        t: "Make a thick, mild dip",
        technique: "temper-spices",
        d: "Whisk or blend the pot until smooth. Stir in ½ tsp cumin. Simmer 3 min. It should sit like a thick dip, not a soup. If you want the temper, warm 1 tsp ghee, add a pinch of mustard seeds and a few curry leaves for 30 sec until they pop, then stir that in. Lift out every curry leaf before her bowl is filled. Adults can add sambar powder or chilli to their own dip after.",
      },
      {
        t: "Fill the moulds",
        d: "Grease mini idli moulds with ghee or oil, including the rims. Spoon in 1½ cups idli batter so each cup is about ¾ full. Do not add salt. If you have no moulds, grease a small heatproof bowl and steam one thicker idli, then cut it.",
      },
      {
        t: "Steam until a toothpick is clean",
        d: "Steam over boiling water 7–8 min. Do not open the lid in the first 6 min. Done means a toothpick in the center comes out clean and the top springs back. Rest 3 min, then unmould. Halve any idli bigger than a thumb. The inside should be pillowy and moist, not wet batter.",
      },
      {
        t: "Serve it to a 17-month-old",
        d: "Cool the idlis and the dip until warm on your lip, not hot. Put the dip in a small bowl so she can dip, rather than pouring it over. A little ghee on the idli keeps it soft. Check again for curry leaves. No chilli in her portion.",
      },
    ],
  },
  salcakes: {
    equipment: [
      "A fork, for flaking and for checking bones",
      "A mixing bowl",
      "A lined baking tray",
      "An oven at 400°F (200°C)",
    ],
    prep: [
      "Cook the salmon first until it is opaque and flakes, about 145°F (63°C) in the thickest part. Cool it.",
      "Run your fingers through every flake and pull out bones and skin. One thin bone is enough to hurt.",
      "Mash the sweet potato until no firm lumps remain. Chop the spinach very fine.",
    ],
    total: "About 35 min",
    handsOn: "About 15 min",
    mistakes: [
      "You find a bone after shaping: stop and flake the whole batch again under a bright light. Do not serve a cake you have not checked.",
      "The mix will not hold: it is too wet. Stir in a spoon of breadcrumbs or ground oats at a time until a damp handful keeps a soft, flat shape.",
      "The outside is hard: the oven ran long or the cakes were thin and dry. They should be lightly golden and soft inside. Next time, check at 12 min.",
    ],
    steps: [
      {
        t: "Flake the salmon and hunt for bones",
        d: "Take 6 oz (170 g) cooked salmon. It should already be opaque and flaking, with no translucent center. Discard skin. Pull the fish into flakes with a fork, then pinch through every flake. Remove every bone, even the hair-thin ones. Set the flakes aside.",
      },
      {
        t: "Mix a soft base",
        d: "Stir 1 cup mashed cooked sweet potato, 1 beaten egg, ¼ cup finely chopped spinach, 1 tsp lemon juice, ¼ tsp sweet paprika, and a pinch of garlic powder. No salt. Fold in the salmon so some flakes still show. Stir in ⅓ cup fine breadcrumbs or ground oats, plus a spoon more if the mix slumps. It should hold a soft shape.",
      },
      {
        t: "Shape ten flat cakes",
        d: "Heat the oven to 400°F (200°C). Line a tray with parchment and oil it lightly. With damp hands, form 10 small cakes and flatten them to about ½ inch (1 cm). Flat cooks through and is easier to break than a ball.",
      },
      {
        t: "Bake until set and flaky",
        d: "Bake 12–15 min, flipping once at the halfway point. Done looks lightly golden, feels set, and breaks to show salmon that is opaque and flaky, not glassy. The center should be hot. Soft inside is what you want. Crisp and dry is too far.",
      },
      {
        t: "Serve it to a 17-month-old",
        d: "Cool until warm on your lip. Break each cake in half so the round shape is gone. Offer yogurt with a drop of lemon as a dip, and soft broccoli or peas you have mashed lightly so none are whole and firm. Fish is an allergen — this is a known fish if she already eats salmon.",
      },
    ],
  },
  eggrice: {
    equipment: [
      "A wide nonstick pan",
      "A bowl and a fork",
      "A spatula",
    ],
    prep: [
      "Use rice that was cooked earlier, cooled quickly, and kept in the fridge. Fresh hot rice turns mushy, and rice left out on the counter is not safe to fry.",
      "Cook the peas and carrot until a pea mashes. Dice the carrot smaller than a pea.",
      "Skip soy sauce for her bowl. It is mostly salt.",
    ],
    total: "About 20 min",
    handsOn: "About 15 min",
    mistakes: [
      "The egg is still wet: put it back on low heat until no liquid egg remains, then cut it small.",
      "The peas are whole and firm: mash each one with the back of the spoon. A whole round pea is a choking shape.",
      "The rice smells sharp or was left out overnight: throw it out. Only reheat rice once, until it is steaming hot all the way through, then cool her bowl to warm.",
    ],
    steps: [
      {
        t: "Scramble the eggs until set",
        d: "Heat half of 1 tbsp ghee in a wide pan on medium. Pour in 2 beaten eggs. Scramble into soft ribbons, about 1–2 min, until fully set with no wet shine. Tip them onto a plate and cut into pieces smaller than a pea.",
      },
      {
        t: "Soften the rice and vegetables",
        d: "Add the rest of the ghee to the pan. Add 1½ cups cooked cooled rice, ½ cup peas and finely diced carrot that are already soft, and a pinch of garlic powder. Stir 3–4 min until the rice is hot through and still soft, not toasted or crisp. No soy sauce and no salt.",
      },
      {
        t: "Fold the egg back in and mash the peas",
        d: "Return the egg to the pan. If you use spring onion, cut it into tiny pieces, not long strings. Mash the peas with the back of the spoon until none stay whole and firm. The rice should look moist. Add a spoon of water if it is dry.",
      },
      {
        t: "Serve it to a 17-month-old",
        d: "Cool until warm on your lip. Serve in a small bowl with a spoon. Soft fruit or plain yogurt can sit beside it. Skip soy sauce. If this rice was already reheated once, do not heat it again. No honey.",
      },
    ],
  },
  pinwheels: {
    equipment: [
      "A lined baking tray",
      "A knife",
      "An oven at 400°F (200°C)",
    ],
    prep: [
      "Thaw the puff pastry in the fridge until it bends without cracking. Pastry that is warm sticks and tears.",
      "Chop the spinach very fine and squeeze it dry if it was frozen. Wet spinach makes the spiral soggy.",
      "Grate the carrot on the small holes.",
    ],
    total: "About 35 min",
    handsOn: "About 15 min",
    mistakes: [
      "The pastry baked into hard shards: it went too long or the oven was too hot. For her, tear off any piece that does not squash, and discard the hard flakes. Next time, pull the tray at the earlier end of the time, when the pastry is golden but still bends.",
      "The spiral unwound: the roll was loose. Roll again more tightly before baking, or press the seam onto the tray.",
      "Cheese leaked and burned: the cups were overfilled. A thin, even layer is enough.",
    ],
    steps: [
      {
        t: "Spread the cream cheese",
        d: "Heat the oven to 400°F (200°C). Line a tray with parchment. Unroll 1 sheet of thawed puff pastry. Spread 3 tbsp softened cream cheese all the way to the edges in a thin layer. No salt.",
      },
      {
        t: "Scatter the filling and roll",
        d: "Scatter ¾ cup finely chopped spinach, ¼ cup finely grated carrot, and ½ cup shredded mozzarella or mild cheddar in an even layer. Roll up tightly from a long side. If the roll feels soft and slumps, chill it 10 min.",
      },
      {
        t: "Slice and brush",
        d: "Cut the log into 8 rounds. Lay them cut-side up on the tray. Brush with 1 tbsp melted butter. Skip the egg wash so the only egg is whatever is already in the pastry.",
      },
      {
        t: "Bake until golden but still soft",
        d: "Bake 16–20 min. Start checking at 16. Done looks puffed and pale gold, and a piece of pastry bends rather than shattering. If the edges are dark and rigid, they are too crisp for her. Cool on the tray until just warm.",
      },
      {
        t: "Serve it to a 17-month-old",
        d: "Tear her piece into small bites. Squash each bite. Keep the soft pastry and the melted cheese. Put hard, flaky shards aside — those are a choking risk. If you serve cherry tomatoes, quarter them lengthwise. Best the day they are baked. No honey.",
      },
    ],
  },
  beanpasta: {
    equipment: [
      "A pot, for the pasta",
      "A blender",
      "A colander",
    ],
    prep: [
      "Rinse the white beans. You will blend them smooth, so no whole bean should survive.",
      "Chop the broccoli into pieces smaller than a pea, including the stems if they are tender.",
      "Grate the cheddar before the pasta is done so the sauce does not sit and thicken.",
    ],
    total: "About 25 min",
    handsOn: "About 15 min",
    mistakes: [
      "You can see pieces of bean skin: blend longer, and scrape the blender. The sauce should be one color with no lumps.",
      "The pasta is firm in the center: cook it past the package time until a piece mashes easily. Toddlers need very soft pasta.",
      "The sauce is thick and gluey: loosen it with the reserved pasta water, a spoon at a time, until it coats and still looks glossy.",
    ],
    steps: [
      {
        t: "Cook the pasta and broccoli very soft",
        d: "Boil 1 cup small pasta (mini shells, stars, or elbows) until it is softer than you would eat it, usually a few minutes past the package time. For the last 3–4 min, add 1 cup finely chopped broccoli. Save ½ cup of the cloudy pasta water, then drain. A piece of pasta and a floret should both mash between your fingers.",
      },
      {
        t: "Blend the beans smooth",
        d: "Blend ½ cup rinsed canned white beans, ½ cup milk, 1 tbsp cream cheese or butter, and a pinch of garlic powder until completely smooth. No skins, no lumps. No salt.",
      },
      {
        t: "Melt the cheddar in",
        d: "Pour the bean sauce into the pasta pot on low heat. Stir in ½ cup shredded cheddar until it melts and the sauce looks smooth. If it tightens, add a spoon of pasta water.",
      },
      {
        t: "Fold the pasta in",
        d: "Add the pasta and broccoli. Stir until everything is coated and glossy. Loosen with more pasta water if a spoon stands up in it. Cut any broccoli that is still in a big piece.",
      },
      {
        t: "Serve it to a 17-month-old",
        d: "Cool until warm on your lip. Her bowl stays plain — a squeeze of lemon is for adult plates. Soft peas, mashed, or lengthwise-quartered tomatoes can sit beside it. No honey.",
      },
    ],
  },
  quesadilla: {
    equipment: [
      "A fork or a masher",
      "A nonstick skillet",
      "A knife, for strips",
    ],
    prep: [
      "The sweet potato should already be cooked until it mashes with no firm bits.",
      "Rinse the black beans. Mash them before they touch the tortilla.",
      "Use a soft flour tortilla. A stiff or toasted tortilla gets too hard.",
    ],
    total: "About 20 min",
    handsOn: "About 15 min",
    mistakes: [
      "A whole bean is still in the filling: mash again. A whole bean is round and firm.",
      "The tortilla is crisp and shatters: the pan was too hot or it cooked too long. Medium-low and 2–3 min a side should leave it soft-golden and bendy. If it shatters, do not serve those pieces.",
      "You cut triangles: the point is an awkward bite. Cut 4 strips with flat ends.",
    ],
    steps: [
      {
        t: "Mash the filling",
        technique: "cube-sweet-potato",
        d: "Mash ⅓ cup cooked sweet potato with ¼ cup rinsed black beans, ¼ tsp cumin, and a pinch of garlic powder until you cannot find a whole bean or a lump. Stir and look. No salt.",
      },
      {
        t: "Fill and fold",
        d: "Spread the mash over half of 1 soft flour tortilla. Scatter ¼ cup shredded cheddar or Monterey Jack. Fold the empty half over and press gently.",
      },
      {
        t: "Cook until the cheese melts and the tortilla still bends",
        d: "Warm a lightly greased pan on medium-low. Cook the quesadilla 2–3 min a side. Done means the cheese is melted and the tortilla is soft-golden. It should bend, not crack. Rest 2 min.",
      },
      {
        t: "Serve it to a 17-month-old",
        d: "Cut into 4 strips, not wedges. Cool until warm on your lip. Mashed avocado or plain yogurt is a good dip. Check one more time that no whole bean slipped through. No honey.",
      },
    ],
  },
  oatbars: {
    equipment: [
      "An 8×8-inch pan and parchment",
      "A mixing bowl",
      "A fork",
      "An oven at 350°F (175°C)",
    ],
    prep: [
      "Mash the bananas until smooth. Brown spots mean they are sweet enough without sugar.",
      "Smash the blueberries flat before they go into the bowl.",
      "Line the pan so the bars lift out in one piece after they cool.",
    ],
    total: "About 35 min, plus cooling",
    handsOn: "About 10 min",
    mistakes: [
      "The bars crumble when you cut them: they were still warm. Cool completely in the pan first.",
      "A blueberry is still round: press it flat. Whole blueberries are a choking shape until age 4.",
      "The center is wet and the edges are dark: the oven was hot. Bake at 350°F and start checking at 25 min. Set looks matte in the center and pale gold at the edges.",
    ],
    steps: [
      {
        t: "Mix the wet ingredients",
        d: "Heat the oven to 350°F (175°C). Line an 8×8-inch pan with parchment. Mash 2 ripe bananas. Stir in ½ cup plain Greek yogurt, ¼ cup milk, and 1 tsp vanilla if you like. No sugar and no honey.",
      },
      {
        t: "Stir in the oats and smashed berries",
        d: "Add 1½ cups rolled oats (grind half of them fine first), 1 tsp baking powder, and ½ tsp cinnamon. Stir until no dry oats remain. Flatten ¾ cup blueberries into discs or mash them lightly, then fold them in. No whole rounds.",
      },
      {
        t: "Press and bake until set",
        d: "Spread the batter in the pan and press it flat with the back of a spoon. Bake 25–28 min. Done looks set in the center and lightly golden at the edges. A crumb from the middle should not look doughy. If it does, bake 3 min more.",
      },
      {
        t: "Serve it to a 17-month-old",
        d: "Cool completely in the pan, then cut 9 bars and cut each bar into fingers. Squash a crumb — it should give. Check for any berry that puffed back into a round and press it flat. No added sugar and no honey.",
      },
    ],
  },
};
