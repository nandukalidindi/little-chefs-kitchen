import { Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { DishPhoto } from "../components/DishPhoto";
import { RECIPES } from "../data/recipes";
import { filterRecipes, filtersAreActive } from "../lib/filters";
import { pickSurprise } from "../lib/surprise";
import { useFilters } from "../state/Filters";
import { useKitchen } from "../state/Kitchen";
import type { Recipe } from "../types";

export function SurprisePage() {
  const { filters } = useFilters();
  const { store, setLastSurprise } = useKitchen();
  const location = useLocation();
  const pool = filterRecipes(RECIPES, filters);
  const usingAll = pool.length === 0;
  const choices = usingAll ? RECIPES : pool;
  const [phase, setPhase] = useState<"idle" | "spin" | "done">("idle");
  const [shown, setShown] = useState<Recipe | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    document.title = "Surprise me · Little Chef";
    return () => timers.current.forEach((id) => window.clearTimeout(id));
  }, []);

  function spin() {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    const winner = pickSurprise(choices, store.lastSurprise);
    setLastSurprise(winner.id);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setShown(winner);
      setPhase("done");
      return;
    }
    const frames: Recipe[] = [];
    for (let i = 0; i < 12; i += 1) frames.push(choices[Math.floor(Math.random() * choices.length)] ?? winner);
    frames.push(winner);
    setPhase("spin");
    let elapsed = 0;
    frames.forEach((recipe, index) => {
      elapsed += 36 + index * index * 3.1;
      const timeout = window.setTimeout(() => {
        setShown(recipe);
        if (index === frames.length - 1) setPhase("done");
      }, elapsed);
      timers.current.push(timeout);
    });
  }

  const caption =
    pool.length === 0
      ? "Nothing matches those filters, so this spins the whole book."
      : filtersAreActive(filters)
        ? `Picks from the ${choices.length} ${choices.length === 1 ? "recipe" : "recipes"} matching your filters.`
        : `Picks from all ${RECIPES.length} recipes.`;

  return (
    <div className="page">
      <header className="px-4 pt-safe" style={{ textAlign: "center" }}>
        <p className="eyebrow">Can't decide?</p>
        <h1 className="display">
          Spin the <em>kitchen</em>
        </h1>
        <p className="lede">{caption}</p>
      </header>

      <div className={phase === "spin" ? "plate is-spinning" : phase === "done" ? "plate is-done" : "plate"} aria-hidden={phase === "spin"}>
        <div className="plate-ring" />
        <div className="plate-photo">
          {shown ? (
            <DishPhoto id={shown.id} alt="" sizes="240px" priority />
          ) : (
            <strong>
              <Sparkles style={{ margin: "0 auto 0.3rem" }} />
              <br />
              Spin
            </strong>
          )}
        </div>
      </div>

      <p className="display" style={{ fontSize: "1.85rem", textAlign: "center", padding: "0.2rem 1.2rem 0", minHeight: "4.6rem" }} aria-live="polite">
        {phase === "spin" ? "Spinning…" : shown ? shown.name : "One tap. Dinner is chosen."}
      </p>

      <div className="stack">
        {phase !== "spin" ? (
          <button type="button" className="btn btn-primary btn-block" onClick={spin}>
            <Sparkles size={18} aria-hidden />
            {phase === "done" ? "Shuffle again" : "Surprise me"}
          </button>
        ) : (
          <button type="button" className="btn btn-ghost btn-block" disabled>
            Spinning…
          </button>
        )}
        {phase === "done" && shown ? (
          <Link to={`/recipe/${shown.id}`} state={{ from: location.pathname }} className="btn btn-ghost btn-block">
            Open recipe
          </Link>
        ) : null}
        <Link to="/" className="text-link" style={{ textAlign: "center" }}>
          Change filters on Home
        </Link>
      </div>
    </div>
  );
}
