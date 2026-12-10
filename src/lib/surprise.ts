import { RECIPES } from "../data/recipes";
import type { Recipe } from "../types";

/**
 * Pick from `pool`, or from the whole book when the pool is empty.
 * Skips `excludeId` unless it is the only choice, so a shuffle never
 * repeats the recipe you just saw.
 */
export function pickSurprise(
  pool: readonly Recipe[],
  excludeId: string | null,
  rng: () => number = Math.random,
): Recipe {
  const base = pool.length > 0 ? pool : RECIPES;
  const others = excludeId ? base.filter((recipe) => recipe.id !== excludeId) : base;
  const from = others.length > 0 ? others : base;
  const index = Math.min(from.length - 1, Math.max(0, Math.floor(rng() * from.length)));
  return from[index] ?? RECIPES[0];
}
