import { DAY_META } from "../data/week";
import { getRecipe } from "../data/recipes";
import type { DayId, Planner, SlotId } from "../types";
import { DAY_IDS, SLOT_IDS } from "../types";

export const SLOT_LABEL: Record<SlotId, string> = {
  breakfast: "Breakfast",
  meal: "Lunch or dinner",
  snack: "Snack or treat",
};

export const SLOT_SHORT: Record<SlotId, string> = {
  breakfast: "Breakfast",
  meal: "Lunch or dinner",
  snack: "Snack",
};

const AISLES: { id: string; label: string; test: RegExp }[] = [
  { id: "jars", label: "Cans & jars", test: /coconut milk|broth|stock|tomato paste|\bpesto\b|soy sauce|vinegar|teriyaki|salsa|marinara/i },
  {
    id: "pantry",
    label: "Pantry",
    test: /\b(powder|masala|turmeric|cumin|cinnamon|oregano|paprika|baking|flax|chia|jaggery|honey|maple|chocolate|vanilla|salt|oil|ghee|hing|ajwain|amchur|mustard seeds|cayenne|sesame)\b/i,
  },
  {
    id: "produce",
    label: "Produce",
    test: /spinach|banana|onion|carrot|zucchini|broccoli|cauliflower|tomato|peas?\b|cilantro|ginger|garlic|chil(?:i|li)|curry leaves|lemon|lime|peach|strawberr|raspberr|\bmint\b|pumpkin|squash|bell pepper|edamame|avocado|cucumber|mango|\bapple\b|raisin|potato|parsley|dill/i,
  },
  {
    id: "protein",
    label: "Dairy, eggs & protein",
    test: /chicken|turkey|salmon|\beggs?\b|paneer|yogurt|yoghurt|cheese|cheddar|parmesan|cream|butter|ghee|cottage|\bmilk\b|moong dal|\bdal\b/i,
  },
  { id: "grains", label: "Grains & bread", test: /flour|\boats?\b|rice|pasta|panko|breadcrumb|rava|sooji|quinoa|tortilla|ragi|atta|stelline|semolina/i },
];

export function aisleFor(text: string): { id: string; label: string } {
  for (const aisle of AISLES) {
    if (aisle.test.test(text)) return { id: aisle.id, label: aisle.label };
  }
  return { id: "pantry", label: "Pantry" };
}

export type GroceryMeal = { day: DayId; slot: SlotId; recipeId: string; recipeName: string; label: string };

export type GroceryItem = {
  key: string;
  text: string;
  aisleId: string;
  aisle: string;
  meals: GroceryMeal[];
};

/**
 * One combined list for the week. Identical ingredient lines collapse into
 * a single checkbox. Text is the published line, never rewritten.
 */
export function buildGrocery(planner: Planner): GroceryItem[] {
  const byText = new Map<string, GroceryItem>();
  for (const day of DAY_IDS) {
    for (const slot of SLOT_IDS) {
      const recipeId = planner[day][slot];
      if (!recipeId) continue;
      const recipe = getRecipe(recipeId);
      if (!recipe) continue;
      for (const text of recipe.ing) {
        const aisle = aisleFor(text);
        const meal: GroceryMeal = {
          day,
          slot,
          recipeId,
          recipeName: recipe.name,
          label: `${DAY_META[day].lead} ${SLOT_LABEL[slot].toLowerCase()} · ${recipe.name}`,
        };
        const existing = byText.get(text);
        if (existing) {
          existing.meals.push(meal);
        } else {
          byText.set(text, { key: text, text, aisleId: aisle.id, aisle: aisle.label, meals: [meal] });
        }
      }
    }
  }

  const order = ["produce", "protein", "grains", "jars", "pantry"];
  return [...byText.values()].sort((a, b) => {
    const aisle = order.indexOf(a.aisleId) - order.indexOf(b.aisleId);
    if (aisle !== 0) return aisle;
    return a.text.localeCompare(b.text);
  });
}
