import { describe, expect, it } from "vitest";
import { RECIPES } from "../data/recipes";
import { scaleIngredient } from "./scale";

describe("scaleIngredient", () => {
  it("returns the published line unchanged at 1×", () => {
    for (const recipe of RECIPES) {
      expect(scaleIngredient(recipe.serves, 1)).toBe(recipe.serves);
      for (const item of recipe.ing) expect(scaleIngredient(item, 1)).toBe(item);
    }
  });

  it("doubles quantities and leaves soak times alone", () => {
    expect(scaleIngredient("2 cups lightly packed baby spinach", 2)).toBe("4 cups lightly packed baby spinach");
    expect(scaleIngredient("¾ cup milk", 2)).toBe("1½ cup milk");
    expect(scaleIngredient("1½ tsp baking powder", 2)).toBe("3 tsp baking powder");
    expect(scaleIngredient("½ cup + 4–5 tbsp water, to grind", 2)).toBe("1 cup + 8–10 tbsp water, to grind");
    expect(scaleIngredient("¾–1 tsp garam masala", 2)).toBe("1½–2 tsp garam masala");
    expect(scaleIngredient("¼–½ cup teriyaki sauce", 2)).toBe("½–1 cup teriyaki sauce");
    expect(scaleIngredient("⅛ tsp ajwain", 2)).toBe("¼ tsp ajwain");
    expect(scaleIngredient("1 tsp chana dal, soaked 10 min", 2)).toBe("2 tsp chana dal, soaked 10 min");
    expect(scaleIngredient("3 raw cashews, soaked 5 min (optional)", 2)).toBe("6 raw cashews, soaked 5 min (optional)");
    expect(scaleIngredient("14.5 oz can fire-roasted crushed tomatoes (without chili peppers)", 2)).toBe(
      "29 oz can fire-roasted crushed tomatoes (without chili peppers)",
    );
    expect(scaleIngredient("1 tbsp grated fresh ginger (from about a 1¼-inch piece)", 2)).toBe(
      "2 tbsp grated fresh ginger (from about a 2½-inch piece)",
    );
  });

  it("scales down to familiar fractions", () => {
    expect(scaleIngredient("1½ tsp baking powder", 0.5)).toBe("¾ tsp baking powder");
    expect(scaleIngredient("3 cups water", 1.5)).toBe("4½ cups water");
    expect(scaleIngredient("4", 0.5)).toBe("2");
  });
});
