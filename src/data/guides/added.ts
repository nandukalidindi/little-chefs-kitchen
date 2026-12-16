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
};
