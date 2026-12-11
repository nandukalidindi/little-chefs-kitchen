import { ChevronDown, Search, X } from "lucide-react";
import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { Mascot } from "../components/Mascot";
import { RecipeCard } from "../components/RecipeCard";
import { DishPhoto } from "../components/DishPhoto";
import { RECIPES, getRecipe } from "../data/recipes";
import { DAY_META, todayDayId } from "../data/week";
import { categoryList, cuisineList, filterRecipes, filtersAreActive } from "../lib/filters";
import { SLOT_LABEL } from "../lib/grocery";
import { useFilters } from "../state/Filters";
import { useKitchen } from "../state/Kitchen";
import type { SlotId } from "../types";

const FOCUS_ORDER: SlotId[] = ["meal", "breakfast", "snack"];

const CAT_EMOJI: Record<string, string> = {
  Breakfast: "🌅",
  Mains: "🥣",
  Snacks: "🍓",
  Treats: "🍪",
};

export function HomePage() {
  const { filters, setFilters, reset } = useFilters();
  const { store } = useKitchen();
  const day = todayDayId();
  const plan = store.planner[day];
  const focusSlot = FOCUS_ORDER.find((slot) => plan[slot]);
  const focus = focusSlot ? getRecipe(plan[focusSlot] ?? "") : undefined;

  const list = useMemo(() => filterRecipes(RECIPES, filters), [filters]);
  const categories = categoryList();
  const cuisines = cuisineList();

  useEffect(() => {
    document.title = "Little Chef's Kitchen";
  }, []);

  return (
    <div className="page">
      <header className="px-4 pt-safe">
        <div className="hero-row">
          <div>
            <p className="eyebrow">Hi, chef</p>
            <h1 className="display">
              What's for
              <br />
              <em>her today?</em>
            </h1>
          </div>
          <Mascot />
        </div>
        <p className="lede">Soft meals she can hold. Take your time.</p>
      </header>

      {focus && focusSlot ? (
        <Link to={`/recipe/${focus.id}`} state={{ from: "/" }} className="today">
          <DishPhoto id={focus.id} alt="" sizes="(max-width: 480px) 92vw, 440px" priority />
          <div className="today-copy">
            <p className="kicker light">
              {DAY_META[day].name} · {SLOT_LABEL[focusSlot]}
            </p>
            <h2>{focus.name}</h2>
            <p>
              {focus.mins} min · {focus.cuisine}
            </p>
          </div>
        </Link>
      ) : null}

      <label className="search">
        <Search size={18} aria-hidden />
        <input
          value={filters.q}
          onChange={(event) => setFilters({ q: event.target.value })}
          placeholder="A dish, or what's in the fridge"
          aria-label="Search a dish or ingredient"
          enterKeyHint="search"
        />
        {filters.q ? (
          <button type="button" className="icon-hit" aria-label="Clear search" onClick={() => setFilters({ q: "" })}>
            <X size={18} />
          </button>
        ) : null}
      </label>

      <div className="scroller" role="toolbar" aria-label="Category">
        <button type="button" className="chip" aria-pressed={filters.cat === "All"} onClick={() => setFilters({ cat: "All" })}>
          <span className="cat-emoji" aria-hidden>
            ✨
          </span>
          All {RECIPES.length}
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className="chip"
            aria-pressed={filters.cat === cat}
            onClick={() => setFilters({ cat: cat })}
          >
            <span className="cat-emoji" aria-hidden>
              {CAT_EMOJI[cat] ?? "🍽️"}
            </span>
            {cat} {RECIPES.filter((recipe) => recipe.cat === cat).length}
          </button>
        ))}
        <button type="button" className="chip" aria-pressed={filters.quick} onClick={() => setFilters({ quick: !filters.quick })}>
          30 min or less
        </button>
        <button type="button" className="chip" aria-pressed={filters.chicken} onClick={() => setFilters({ chicken: !filters.chicken })}>
          Chicken only
        </button>
      </div>

      <div className="wrap-row">
        <label className="select-wrap">
          <span className="sr-only">Cuisine</span>
          <select value={filters.cuisine} aria-label="Cuisine" onChange={(event) => setFilters({ cuisine: event.target.value })}>
            <option value="All">All cuisines</option>
            {cuisines.map((cuisine) => (
              <option key={cuisine} value={cuisine}>
                {cuisine}
              </option>
            ))}
          </select>
          <ChevronDown size={16} aria-hidden />
        </label>
      </div>

      <p className="meta" style={{ padding: "0.8rem 1rem 0" }}>
        {list.length} {list.length === 1 ? "recipe" : "recipes"}
        {filtersAreActive(filters) ? " match" : ""}
      </p>

      {list.length > 0 ? (
        <div className="grid-cards">
          {list.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h2 className="display" style={{ fontSize: "1.8rem" }}>
            Hmm, nothing fits.
          </h2>
          <p>Try another ingredient, or clear the filters. No rush.</p>
          <button type="button" className="btn btn-primary" style={{ marginTop: "0.8rem" }} onClick={reset}>
            Show all recipes
          </button>
        </div>
      )}

      <p className="footnote">
        Found by Grok Bot on Dec 7, 2026. Recipes and photos from Yummy Toddler Food, Cook with Manali, Hebbars Kitchen and My Kids Lick
        the Bowl; toddler tips added by Grok Bot.
      </p>
    </div>
  );
}
