import { suggestedPlanner } from "../data/week";
import { DAY_IDS, SLOT_IDS, type Planner, type Rating, type RecipeMemory, type Store } from "../types";

export const STORAGE_KEY = "little-chef-kitchen:v1";

export function blankMemory(): RecipeMemory {
  return { favorite: false, rating: null, notes: "", made: [] };
}

export function freshStore(): Store {
  return {
    version: 1,
    recipes: {},
    planner: suggestedPlanner(),
    groceryChecked: {},
    lastSurprise: null,
  };
}

function asRating(value: unknown): Rating | null {
  return value === "loved" || value === "meh" || value === "no" ? value : null;
}

function normalizePlanner(input: unknown): Planner {
  const planner = suggestedPlanner();
  if (!input || typeof input !== "object") return planner;
  const raw = input as Record<string, unknown>;
  for (const day of DAY_IDS) {
    const value = raw[day];
    if (!value || typeof value !== "object") continue;
    const row = value as Record<string, unknown>;
    for (const slot of SLOT_IDS) {
      const id = row[slot];
      if (id === null) planner[day][slot] = null;
      else if (typeof id === "string" && id.length > 0 && id.length < 80) planner[day][slot] = id;
    }
  }
  return planner;
}

/** Rebuild a store from saved JSON, dropping anything that isn't a known field. */
export function normalizeStore(input: unknown): Store {
  const base = freshStore();
  if (!input || typeof input !== "object") return base;
  const raw = input as Record<string, unknown>;
  const recipesIn = raw.recipes && typeof raw.recipes === "object" ? (raw.recipes as Record<string, unknown>) : {};
  const recipes: Store["recipes"] = {};
  for (const [id, value] of Object.entries(recipesIn)) {
    if (!/^[\w-]{1,80}$/.test(id) || !value || typeof value !== "object") continue;
    const row = value as Record<string, unknown>;
    const made = Array.isArray(row.made)
      ? row.made.flatMap((entry) => {
          if (!entry || typeof entry !== "object") return [];
          const at = (entry as { at?: unknown }).at;
          return typeof at === "string" && at.length < 40 ? [{ at }] : [];
        })
      : [];
    recipes[id] = {
      favorite: row.favorite === true,
      rating: asRating(row.rating),
      notes: typeof row.notes === "string" ? row.notes.slice(0, 5000) : "",
      made,
    };
  }

  const groceryChecked: Record<string, boolean> = {};
  if (raw.groceryChecked && typeof raw.groceryChecked === "object" && !Array.isArray(raw.groceryChecked)) {
    for (const [key, value] of Object.entries(raw.groceryChecked as Record<string, unknown>)) {
      if (value === true && key.length > 0 && key.length < 500) groceryChecked[key] = true;
    }
  }

  return {
    version: 1,
    recipes,
    planner: normalizePlanner(raw.planner),
    groceryChecked,
    lastSurprise: typeof raw.lastSurprise === "string" && raw.lastSurprise.length < 80 ? raw.lastSurprise : null,
  };
}

export type BackupResult = { ok: true; store: Store } | { ok: false; error: string };

export function parseBackup(input: unknown): BackupResult {
  if (!input || typeof input !== "object") {
    return { ok: false, error: "That file isn't a Little Chef backup." };
  }
  const raw = input as Record<string, unknown>;
  const body = raw.recipes
    ? raw
    : raw.store && typeof raw.store === "object"
      ? (raw.store as Record<string, unknown>)
      : null;
  if (!body || typeof body.recipes !== "object" || body.recipes === null) {
    return { ok: false, error: "That file doesn't look like a Little Chef backup." };
  }
  return { ok: true, store: normalizeStore(body) };
}

export function loadStore(): Store {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshStore();
    return normalizeStore(JSON.parse(raw));
  } catch {
    return freshStore();
  }
}

export function saveStore(store: Store) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    /* Private mode or a full disk. The session still works. */
  }
}

export function exportPayload(store: Store) {
  return {
    app: "little-chefs-kitchen",
    version: 1 as const,
    exportedAt: new Date().toISOString(),
    recipes: store.recipes,
    planner: store.planner,
    groceryChecked: store.groceryChecked,
    lastSurprise: store.lastSurprise,
  };
}
