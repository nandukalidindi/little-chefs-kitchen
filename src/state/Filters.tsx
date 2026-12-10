import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { DEFAULT_FILTERS } from "../lib/filters";
import type { Filters } from "../types";

const KEY = "little-chef-filters";

type FiltersApi = {
  filters: Filters;
  setFilters: (patch: Partial<Filters>) => void;
  reset: () => void;
};

const FiltersContext = createContext<FiltersApi | null>(null);

function load(): Filters {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return DEFAULT_FILTERS;
    return { ...DEFAULT_FILTERS, ...(JSON.parse(raw) as Partial<Filters>) };
  } catch {
    return DEFAULT_FILTERS;
  }
}

export function FiltersProvider({ children }: { children: ReactNode }) {
  const [filters, set] = useState<Filters>(load);

  useEffect(() => {
    sessionStorage.setItem(KEY, JSON.stringify(filters));
  }, [filters]);

  const api = useMemo<FiltersApi>(
    () => ({
      filters,
      setFilters: (patch) => set((current) => ({ ...current, ...patch })),
      reset: () => set(DEFAULT_FILTERS),
    }),
    [filters],
  );

  return <FiltersContext.Provider value={api}>{children}</FiltersContext.Provider>;
}

export function useFilters() {
  const value = useContext(FiltersContext);
  if (!value) throw new Error("useFilters must be used inside FiltersProvider");
  return value;
}
