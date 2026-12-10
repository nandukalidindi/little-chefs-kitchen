import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { RECIPES, getRecipe } from "../data/recipes";
import { suggestedPlanner } from "../data/week";
import {
  blankMemory,
  exportPayload,
  loadStore,
  parseBackup,
  saveStore,
  type BackupResult,
} from "../lib/storage";
import type { DayId, Rating, RecipeMemory, SlotId, Store } from "../types";

type HistoryRow = { id: string; at: string; name: string };

type KitchenApi = {
  store: Store;
  memory: (id: string) => RecipeMemory;
  favorites: typeof RECIPES;
  history: HistoryRow[];
  notes: { id: string; name: string; notes: string }[];
  toggleFavorite: (id: string) => void;
  setRating: (id: string, rating: Rating) => void;
  setNotes: (id: string, notes: string) => void;
  markMade: (id: string) => string;
  removeMade: (id: string, at: string) => void;
  setSlot: (day: DayId, slot: SlotId, recipeId: string | null) => void;
  resetPlanner: () => void;
  clearPlanner: () => void;
  toggleGrocery: (key: string) => void;
  clearGrocery: () => void;
  setLastSurprise: (id: string | null) => void;
  exportBackup: () => ReturnType<typeof exportPayload>;
  importBackup: (input: unknown) => string | null;
  erasePersonal: () => void;
};

const KitchenContext = createContext<KitchenApi | null>(null);

function patchMemory(store: Store, id: string, patch: (memory: RecipeMemory) => RecipeMemory): Store {
  const current = store.recipes[id] ?? blankMemory();
  return { ...store, recipes: { ...store.recipes, [id]: patch(current) } };
}

export function KitchenProvider({ children }: { children: ReactNode }) {
  const [store, setStore] = useState<Store>(loadStore);

  useEffect(() => {
    saveStore(store);
  }, [store]);

  const api = useMemo<KitchenApi>(() => {
    const favorites = RECIPES.filter((recipe) => store.recipes[recipe.id]?.favorite);
    const history: HistoryRow[] = [];
    const notes: KitchenApi["notes"] = [];
    for (const [id, memory] of Object.entries(store.recipes)) {
      const name = getRecipe(id)?.name ?? id;
      if (memory.notes.trim()) notes.push({ id, name, notes: memory.notes });
      for (const made of memory.made) history.push({ id, at: made.at, name });
    }
    history.sort((a, b) => (a.at < b.at ? 1 : a.at > b.at ? -1 : 0));

    return {
      store,
      memory: (id) => store.recipes[id] ?? blankMemory(),
      favorites,
      history,
      notes,
      toggleFavorite: (id) => setStore((current) => patchMemory(current, id, (memory) => ({ ...memory, favorite: !memory.favorite }))),
      setRating: (id, rating) =>
        setStore((current) =>
          patchMemory(current, id, (memory) => ({ ...memory, rating: memory.rating === rating ? null : rating })),
        ),
      setNotes: (id, notes) => setStore((current) => patchMemory(current, id, (memory) => ({ ...memory, notes }))),
      markMade: (id) => {
        const at = new Date().toISOString();
        setStore((current) => patchMemory(current, id, (memory) => ({ ...memory, made: [...memory.made, { at }] })));
        return at;
      },
      removeMade: (id, at) =>
        setStore((current) => patchMemory(current, id, (memory) => ({ ...memory, made: memory.made.filter((entry) => entry.at !== at) }))),
      setSlot: (day, slot, recipeId) =>
        setStore((current) => ({
          ...current,
          planner: { ...current.planner, [day]: { ...current.planner[day], [slot]: recipeId } },
        })),
      resetPlanner: () => setStore((current) => ({ ...current, planner: suggestedPlanner(), groceryChecked: {} })),
      clearPlanner: () =>
        setStore((current) => ({
          ...current,
          groceryChecked: {},
          planner: {
            mon: { breakfast: null, meal: null, snack: null },
            tue: { breakfast: null, meal: null, snack: null },
            wed: { breakfast: null, meal: null, snack: null },
            thu: { breakfast: null, meal: null, snack: null },
            fri: { breakfast: null, meal: null, snack: null },
            sat: { breakfast: null, meal: null, snack: null },
            sun: { breakfast: null, meal: null, snack: null },
          },
        })),
      toggleGrocery: (key) =>
        setStore((current) => {
          const groceryChecked = { ...current.groceryChecked };
          if (groceryChecked[key]) delete groceryChecked[key];
          else groceryChecked[key] = true;
          return { ...current, groceryChecked };
        }),
      clearGrocery: () => setStore((current) => ({ ...current, groceryChecked: {} })),
      setLastSurprise: (id) => setStore((current) => ({ ...current, lastSurprise: id })),
      exportBackup: () => exportPayload(store),
      importBackup: (input) => {
        const parsed: BackupResult = parseBackup(input);
        if (!parsed.ok) return parsed.error;
        setStore(parsed.store);
        return null;
      },
      erasePersonal: () => setStore((current) => ({ ...current, recipes: {}, groceryChecked: {} })),
    };
  }, [store]);

  return <KitchenContext.Provider value={api}>{children}</KitchenContext.Provider>;
}

export function useKitchen() {
  const value = useContext(KitchenContext);
  if (!value) throw new Error("useKitchen must be used inside KitchenProvider");
  return value;
}
