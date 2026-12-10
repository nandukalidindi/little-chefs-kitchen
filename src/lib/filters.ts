import { RECIPES } from "../data/recipes";
import type { Filters, Recipe } from "../types";

const PREFERRED_CATS = ["Breakfast", "Mains", "Snacks", "Treats"];
const PREFERRED_CUISINES = ["Indian", "American", "Italian", "Mexican-inspired", "Asian-inspired", "New Zealand"];

export const DEFAULT_FILTERS: Filters = {
  q: "",
  cat: "All",
  cuisine: "All",
  quick: false,
  chicken: false,
};

/** Same rule as the original page: the name or an ingredient mentions chicken. */
export function isChicken(recipe: Recipe): boolean {
  return `${recipe.name} ${recipe.ing.join(" ")}`.toLowerCase().includes("chicken");
}

export function filterRecipes(recipes: readonly Recipe[], filters: Filters): Recipe[] {
  const term = filters.q.trim().toLowerCase();
  return recipes.filter((recipe) => {
    if (filters.cat !== "All" && recipe.cat !== filters.cat) return false;
    if (filters.cuisine !== "All" && recipe.cuisine !== filters.cuisine) return false;
    if (filters.quick && recipe.mins > 30) return false;
    if (filters.chicken && !isChicken(recipe)) return false;
    if (!term) return true;
    const hay = `${recipe.name} ${recipe.cuisine} ${recipe.ing.join(" ")}`.toLowerCase();
    return hay.includes(term);
  });
}

export function filtersAreActive(filters: Filters): boolean {
  return (
    filters.q.trim() !== "" ||
    filters.cat !== "All" ||
    filters.cuisine !== "All" ||
    filters.quick ||
    filters.chicken
  );
}

export function categoryList(recipes: readonly Recipe[] = RECIPES): string[] {
  const found = new Set(recipes.map((recipe) => recipe.cat));
  const head = PREFERRED_CATS.filter((cat) => found.has(cat));
  const rest = [...found].filter((cat) => !PREFERRED_CATS.includes(cat)).sort();
  return [...head, ...rest];
}

export function cuisineList(recipes: readonly Recipe[] = RECIPES): string[] {
  const found = new Set(recipes.map((recipe) => recipe.cuisine));
  const head = PREFERRED_CUISINES.filter((cuisine) => found.has(cuisine));
  const rest = [...found].filter((cuisine) => !PREFERRED_CUISINES.includes(cuisine)).sort();
  return [...head, ...rest];
}
