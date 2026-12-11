import { Check, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { DishPhoto } from "../components/DishPhoto";
import { RECIPES, getRecipe } from "../data/recipes";
import { DAY_META, UP_NEXT, WEEK_ROTATION, todayDayId } from "../data/week";
import { SLOT_LABEL, buildGrocery } from "../lib/grocery";
import { useKitchen } from "../state/Kitchen";
import { DAY_IDS, type DayId, type SlotId } from "../types";

const SLOTS: SlotId[] = ["breakfast", "meal", "snack"];

export function PlannerPage() {
  const kitchen = useKitchen();
  const [day, setDay] = useState<DayId>(todayDayId());
  const [panel, setPanel] = useState<"meals" | "grocery">("meals");
  const [editing, setEditing] = useState<SlotId | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    document.title = "Planner · Little Chef";
  }, []);

  useEffect(() => {
    if (!editing) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setEditing(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [editing]);

  const items = useMemo(() => buildGrocery(kitchen.store.planner), [kitchen.store.planner]);
  const checked = items.filter((item) => kitchen.store.groceryChecked[item.key]).length;
  const groups = useMemo(() => {
    const term = query.trim().toLowerCase();
    const order = ["Breakfast", "Mains", "Snacks", "Treats"];
    const cats = [...new Set([...order, ...RECIPES.map((recipe) => recipe.cat)])];
    return cats
      .map((cat) => ({
        cat,
        recipes: RECIPES.filter((recipe) => {
          if (recipe.cat !== cat) return false;
          if (!term) return true;
          return `${recipe.name} ${recipe.ing.join(" ")}`.toLowerCase().includes(term);
        }),
      }))
      .filter((group) => group.recipes.length > 0);
  }, [query]);

  const aisles = [...new Set(items.map((item) => item.aisle))];
  const sundayNote = WEEK_ROTATION.find((entry) => entry.day === "sun")?.detail;

  return (
    <div className="page">
      <header className="px-4 pt-safe">
        <p className="eyebrow">A gentle week</p>
        <h1 className="display">
          Plan her <em>week</em>
        </h1>
        <p className="lede">Breakfast, lunch or dinner, and a snack. Tap a meal if you want to swap it.</p>
      </header>

      <div className="days" role="tablist" aria-label="Days">
        {DAY_IDS.map((id) => (
          <button key={id} type="button" className="day" aria-pressed={day === id} aria-label={DAY_META[id].name} onClick={() => setDay(id)}>
            {DAY_META[id].lead}
          </button>
        ))}
      </div>

      <div className="seg" role="tablist" aria-label="Planner sections">
        <button type="button" aria-pressed={panel === "meals"} onClick={() => setPanel("meals")}>
          Meals
        </button>
        <button type="button" aria-pressed={panel === "grocery"} onClick={() => setPanel("grocery")}>
          Grocery{items.length ? ` · ${items.length}` : ""}
        </button>
      </div>

      {panel === "meals" ? (
        <>
          <div className="slots">
            {SLOTS.map((slot) => {
              const recipeId = kitchen.store.planner[day][slot];
              const recipe = recipeId ? getRecipe(recipeId) : undefined;
              return (
                <button key={slot} type="button" className="slot" onClick={() => { setQuery(""); setEditing(slot); }}>
                  {recipe ? (
                    <span className="slot-photo">
                      <DishPhoto id={recipe.id} alt="" sizes="72px" />
                    </span>
                  ) : (
                    <span className="slot-photo empty">+</span>
                  )}
                  <span style={{ minWidth: 0 }}>
                    <span className="kicker">{SLOT_LABEL[slot]}</span>
                    <strong className="clamp-2">{recipe ? recipe.name : recipeId ? "Missing recipe" : "Add a recipe"}</strong>
                    <span className="meta">{recipe ? `${recipe.mins} min · ${recipe.cuisine}` : "Tap to choose"}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <section className="panel">
            <p className="kicker">On deck</p>
            <p>{sundayNote}</p>
            <div className="wrap-row" style={{ padding: "0.7rem 0 0" }}>
              {UP_NEXT.map((id) => {
                const recipe = getRecipe(id);
                if (!recipe) return null;
                return (
                  <Link key={id} to={`/recipe/${id}`} state={{ from: "/planner" }} className="text-chip">
                    {recipe.name}
                  </Link>
                );
              })}
            </div>
          </section>

          <div className="wrap-row">
            <button type="button" className="btn btn-ghost" onClick={kitchen.resetPlanner}>
              Reset suggested week
            </button>
            <button type="button" className="btn btn-ghost" onClick={kitchen.clearPlanner}>
              Clear meals
            </button>
          </div>
        </>
      ) : (
        <div className="stack">
          <div className="section-head">
            <div>
              <h2>Grocery</h2>
              <p>
                {items.length === 0
                  ? "Add a meal and its ingredients land here."
                  : `${checked} of ${items.length} checked · amounts as written`}
              </p>
            </div>
            {checked > 0 ? (
              <button type="button" className="text-link" onClick={kitchen.clearGrocery}>
                Clear checks
              </button>
            ) : null}
          </div>
          {aisles.map((aisle) => (
            <section key={aisle}>
              <h3 className="h-sub">{aisle}</h3>
              <div className="g-list">
                {items
                  .filter((item) => item.aisle === aisle)
                  .map((item) => {
                    const on = Boolean(kitchen.store.groceryChecked[item.key]);
                    return (
                      <button
                        key={item.key}
                        type="button"
                        className={on ? "g-item is-checked" : "g-item"}
                        role="checkbox"
                        aria-checked={on}
                        onClick={() => kitchen.toggleGrocery(item.key)}
                      >
                        <span className="box" aria-hidden />
                        <span>
                          <span className="g-text">{item.text}</span>
                          <span className="g-meta">{item.meals.map((meal) => meal.label).join(" · ")}</span>
                        </span>
                      </button>
                    );
                  })}
              </div>
            </section>
          ))}
        </div>
      )}

      {editing ? (
        <div className="sheet-back" onClick={() => setEditing(null)}>
          <div
            className="sheet"
            role="dialog"
            aria-modal="true"
            aria-label={`${DAY_META[day].name} ${SLOT_LABEL[editing]}`}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sheet-head">
              <h2>
                {DAY_META[day].lead} · {SLOT_LABEL[editing]}
              </h2>
              <button type="button" className="icon-hit" aria-label="Close" onClick={() => setEditing(null)}>
                <X />
              </button>
            </div>
            <label className="search" style={{ margin: "0 0 0.6rem" }}>
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search recipes"
                aria-label="Search recipes"
              />
            </label>
            <button
              type="button"
              className="btn btn-ghost btn-block"
              onClick={() => {
                kitchen.setSlot(day, editing, null);
                setEditing(null);
              }}
            >
              Clear this meal
            </button>
            {groups.map((group) => (
              <section key={group.cat}>
                <h3 className="h-sub">{group.cat}</h3>
                {group.recipes.map((recipe) => {
                  const selected = kitchen.store.planner[day][editing] === recipe.id;
                  return (
                    <button
                      key={recipe.id}
                      type="button"
                      className={selected ? "pick is-on" : "pick"}
                      onClick={() => {
                        kitchen.setSlot(day, editing, recipe.id);
                        setEditing(null);
                      }}
                    >
                      <span className="pick-photo">
                        <DishPhoto id={recipe.id} alt="" sizes="72px" />
                      </span>
                      <span style={{ minWidth: 0, flex: 1 }}>
                        <strong className="clamp-2">{recipe.name}</strong>
                        <span className="meta">
                          {recipe.mins} min · {recipe.cuisine}
                        </span>
                      </span>
                      {selected ? <Check aria-hidden /> : null}
                    </button>
                  );
                })}
              </section>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
