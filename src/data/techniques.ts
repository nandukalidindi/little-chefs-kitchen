export type Technique = {
  id: string;
  title: string;
  short: string;
  steps: string[];
  video: { title: string; href: string };
};

/** Reusable first-timer cards. Video links were checked against YouTube oEmbed. */
export const TECHNIQUES: Record<string, Technique> = {
  "dice-onion": {
    id: "dice-onion",
    title: "How to dice an onion",
    short: "dice an onion",
    steps: [
      "Cut off the stem end (the pointy top). Leave the root on so the layers stay together.",
      "Cut the onion in half through the root. Peel off the papery skin.",
      "Lay a half flat. Make sideways slices about 1 cm apart, stopping just before the root. 1 cm is about the size of a pea.",
      "Turn the knife and slice across those cuts, again about 1 cm apart. The pieces should fall into a little pile of even cubes.",
      "Throw away the root. If a piece is bigger than a pea, cut it once more.",
    ],
    video: { title: "Basic Knife Skills (onion and garlic)", href: "https://www.youtube.com/watch?v=G-Fg7l7G1zw" },
  },
  "mince-garlic": {
    id: "mince-garlic",
    title: "How to mince garlic",
    short: "mince garlic",
    steps: [
      "Set a clove on the board. Lay the flat of the knife on it and press with your palm until the skin splits. Peel the skin off.",
      "Slice the clove into thin coins, then turn the pile and slice across into tiny bits, smaller than a grain of rice.",
      "Rest the knife tip on the board and rock the blade over the pile a few times. Scrape it back into a mound and rock again.",
      "Done when you see no chunks you could pick up with your fingers.",
    ],
    video: { title: "Basic Knife Skills (onion and garlic)", href: "https://www.youtube.com/watch?v=G-Fg7l7G1zw" },
  },
  "grate-ginger": {
    id: "grate-ginger",
    title: "How to peel and grate ginger",
    short: "peel and grate ginger",
    steps: [
      "Scrape the brown skin off with the edge of a spoon. The spoon follows the knobs better than a peeler.",
      "If a piece is very fibrous, snap it off and use a smoother knob.",
      "Rub the peeled ginger on the small holes of a box grater, or scrape it with a spoon. You want a wet, fine pulp, not matchsticks.",
      "A 1-inch piece (about the length of your thumb tip) gives roughly 1 tablespoon once grated.",
    ],
    video: { title: "How to prep ginger and other vegetables", href: "https://www.youtube.com/watch?v=p28wMbunulQ" },
  },
  "cube-sweet-potato": {
    id: "cube-sweet-potato",
    title: "How to cube a sweet potato",
    short: "cube a sweet potato",
    steps: [
      "Scrub the potato. Cut a thin slice off one side so it sits flat and does not roll.",
      "Peel with a vegetable peeler if the recipe says peeled. For small cubes the skin can stay on if it is clean.",
      "Cut the potato into slabs about 1 cm thick. Stack a slab and cut it into 1 cm sticks, then cut across into cubes. 1 cm is about the size of a pea.",
      "Aim for pieces that match. Big pieces stay hard while small ones turn to mush.",
    ],
    video: { title: "Knife skills: chop, dice, mince", href: "https://www.youtube.com/watch?v=ImdEC1d7JlE" },
  },
  "cut-raw-chicken": {
    id: "cut-raw-chicken",
    title: "How to cut raw chicken and clean up",
    short: "cut raw chicken safely",
    steps: [
      "Keep raw chicken on its own board, away from bread, fruit, and anything she will eat raw.",
      "Pat the meat dry. Cut with kitchen shears or a sharp knife into the size the recipe asks for. Wash the knife before it touches anything else.",
      "Chicken is done only when it is white all the way through and the thickest piece reads 165°F (74°C). Pink juice means it needs more time.",
      "Wash the board, knife, and your hands with hot soapy water before you touch the next ingredient. A splash of raw chicken juice is enough to make someone sick.",
    ],
    video: { title: "Food safety: how to handle and cut raw poultry", href: "https://www.youtube.com/watch?v=omSpe7LAolE" },
  },
  "knead-dough": {
    id: "knead-dough",
    title: "How to knead dough",
    short: "knead dough",
    steps: [
      "Stir flour and water until there is no dry flour left. The dough should feel soft, like an earlobe, not stiff like clay.",
      "Dust the counter with a little flour. Fold the dough toward you, then push it away with the heel of your hand.",
      "Turn it a quarter turn and repeat. If it sticks to your hands, dust with a teaspoon of flour. If it cracks, wet your hand and knead the water in.",
      "Two to three minutes is enough for paratha dough. It is ready when the surface looks smooth and a poke springs back slowly.",
    ],
    video: { title: "How to knead bread dough", href: "https://www.youtube.com/watch?v=BJiucv88flM" },
  },
  "roll-paratha": {
    id: "roll-paratha",
    title: "How to stuff and roll a paratha",
    short: "roll a paratha",
    steps: [
      "Dust the board. Press a dough ball flat, then roll it into a circle about the size of a small plate, thicker in the middle than at the edge.",
      "Put a spoon of cooled filling in the center. Leave a finger-width of bare dough around the edge.",
      "Pull the edges up and pinch them closed over the filling. Pinch hard so there is no hole. Set the seam down.",
      "Roll gently from the center out, turning the bread a little each time. Stop when it is about as thick as your little finger. If filling peeks out, pinch the hole and dust with flour.",
    ],
    video: { title: "How to roll a paratha", href: "https://www.youtube.com/watch?v=byCex39XnN0" },
  },
  "flip-pancake": {
    id: "flip-pancake",
    title: "How to flip a pancake",
    short: "flip a pancake",
    steps: [
      "Wait until the top is covered in bubbles and several bubbles have popped and left little holes. The edge should look set, not wet and shiny.",
      "Slide a plastic spatula under the pancake from the side, all the way to the middle. If it sticks, it needs another 30 seconds.",
      "Lift it just off the pan and turn your wrist so it lands uncooked-side down. Flip away from you so oil does not splash toward you.",
      "Do not press it with the spatula. Pressing pushes the air out and makes it tough. Cook until the second side is golden and the center springs back when you tap it.",
    ],
    video: { title: "How to flip a pancake", href: "https://www.youtube.com/watch?v=IBA8lKA3ArE" },
  },
  "temper-spices": {
    id: "temper-spices",
    title: "How to temper spices",
    short: "temper spices",
    steps: [
      "Have the seeds, dal, and curry leaves measured and next to the stove. This step moves fast.",
      "Heat the oil in a small pan on medium. Medium looks like the oil shimmering, not smoking. If it smokes, take the pan off for 20 seconds.",
      "Add mustard seeds. They are ready when they pop and jump, about 20–30 sec. If they turn black, the oil was too hot: start again with fresh seeds.",
      "Add the dals and ginger next. Stir. Pull the pan off the heat as soon as the dal turns pale gold, then add curry leaves. They spit, so stand back. Pour the whole lot into the dish.",
    ],
    video: { title: "Temper spices without burning them", href: "https://www.youtube.com/watch?v=QY9svs0mCj4" },
  },
};

export function techniqueById(id: string | undefined) {
  if (!id) return undefined;
  return TECHNIQUES[id];
}
