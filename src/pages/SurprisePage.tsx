import { Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { DishPhoto } from "../components/DishPhoto";
import { Mascot } from "../components/Mascot";
import { RECIPES } from "../data/recipes";
import { tap } from "../lib/haptic";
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
      tap([12, 40, 16]);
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
        if (index === frames.length - 1) {
          setPhase("done");
          tap([12, 40, 16]);
        }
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
        <p className="eyebrow">Need a nudge?</p>
        <h1 className="display">
          Let's <em>pick one</em>
        </h1>
        <p className="lede">{caption}</p>
      </header>

      <div className={phase === "done" ? "machine is-done" : "machine"} aria-hidden={phase === "spin"}>
        <div className="machine-window">
          {phase === "spin" && shown ? (
            <div className="reel is-rolling" key={shown.id + phase}>
              <strong>{shown.name}</strong>
            </div>
          ) : shown ? (
            <DishPhoto id={shown.id} alt="" sizes="320px" priority />
          ) : (
            <div className="machine-idle">
              <Mascot />
            </div>
          )}
        </div>
      </div>

      <p className="display" style={{ fontSize: "1.7rem", textAlign: "center", padding: "0.7rem 1.2rem 0", minHeight: "4.6rem" }} aria-live="polite">
        {phase === "spin" ? "Spinning the wheel…" : shown ? shown.name : "One tap. I'll choose."}
      </p>

      <div className="stack">
        {phase !== "spin" ? (
          <button type="button" className="btn btn-primary btn-block" onClick={spin}>
            <Sparkles size={18} aria-hidden />
            {phase === "done" ? "Spin again" : "Spin the wheel"}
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
