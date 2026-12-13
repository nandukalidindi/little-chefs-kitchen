export const DAY_IDS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
export type DayId = (typeof DAY_IDS)[number];

export const SLOT_IDS = ["breakfast", "meal", "snack"] as const;
export type SlotId = (typeof SLOT_IDS)[number];

export type DayPlan = Record<SlotId, string | null>;
export type Planner = Record<DayId, DayPlan>;

export type Step = {
  t: string;
  d: string;
  /** Id of a reusable technique card, when this step uses a skill a first-timer may not know. */
  technique?: string;
};

export type RecipeGuide = {
  equipment: string[];
  prep: string[];
  total: string;
  handsOn: string;
  mistakes: string[];
};

export type ExternalLink = { title: string; href: string; site: string };

export type Recipe = {
  id: string;
  name: string;
  cat: string;
  cuisine: string;
  prep: string;
  cook: string;
  mins: number;
  serves: string;
  why: string;
  /** Who took the photo, as recorded with the collection. */
  photo: string;
  ing: string[];
  steps: Step[];
  /** How to serve it safely at 17 months. */
  tip: string;
  /** Common allergens in this version. Omitted on the original book. */
  allergens?: string;
  store: string;
  swap: string;
  src: string;
  site: string;
  video?: ExternalLink;
  extra?: ExternalLink[];
  /** Beginner walkthrough. Present when the method has been expanded. */
  guide?: RecipeGuide;
};

export type Rating = "loved" | "meh" | "no";

export type MadeEntry = { at: string };

export type RecipeMemory = {
  favorite: boolean;
  rating: Rating | null;
  notes: string;
  made: MadeEntry[];
};

export type Store = {
  version: 1;
  recipes: Record<string, RecipeMemory>;
  planner: Planner;
  groceryChecked: Record<string, boolean>;
  lastSurprise: string | null;
};

export type Filters = {
  q: string;
  cat: string;
  cuisine: string;
  quick: boolean;
  chicken: boolean;
};
