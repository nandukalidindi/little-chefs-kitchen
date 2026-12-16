import { ADDED_GUIDES } from "./added";
import { CHICKEN_BREAKFAST } from "./chickenBreakfast";
import { CHICKEN_MAINS } from "./chickenMains";
import { OTHER_GUIDES } from "./other";
import type { Guide } from "./types";

export type { Guide } from "./types";

export const GUIDES: Record<string, Guide> = {
  ...OTHER_GUIDES,
  ...CHICKEN_MAINS,
  ...CHICKEN_BREAKFAST,
  ...ADDED_GUIDES,
};
