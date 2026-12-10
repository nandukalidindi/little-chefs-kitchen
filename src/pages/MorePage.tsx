import { ChevronRight } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { RecipeCard } from "../components/RecipeCard";
import { RATING_LABEL } from "../components/RatingBar";
import { getRecipe } from "../data/recipes";
import { useKitchen } from "../state/Kitchen";
import type { Rating } from "../types";

function formatWhen(iso: string) {
  return new Intl.DateTimeFormat("en", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

function dayLabel(iso: string) {
  return new Intl.DateTimeFormat("en", { weekday: "long", month: "short", day: "numeric" }).format(new Date(iso));
}

export function MorePage() {
  const { favorites, history, notes, store, removeMade } = useKitchen();

  useEffect(() => {
    document.title = "More · Little Chef";
  }, []);

  const rated = (["loved", "meh", "no"] as const).map((rating) => ({
    rating,
    recipes: Object.entries(store.recipes)
      .filter(([, memory]) => memory.rating === rating)
      .map(([id]) => getRecipe(id))
      .filter((recipe): recipe is NonNullable<typeof recipe> => Boolean(recipe)),
  }));

  let lastDay = "";

  return (
    <div className="page">
      <header className="px-4 pt-safe">
        <p className="eyebrow">Favorites & more</p>
        <h1 className="display">
          Her little <em>record</em>
        </h1>
        <p className="lede">Hearts, ratings, notes, and the meals you've already made. All of it stays on this phone.</p>
      </header>

      <section className="panel">
        <p className="kicker">Add to your home screen</p>
        <p>
          In Safari, tap Share, then <strong>Add to Home Screen</strong>. It opens full screen and keeps working offline, photos included.
        </p>
      </section>

      <section className="stack">
        <div className="section-head">
          <h2>Favorites</h2>
        </div>
        {favorites.length === 0 ? (
          <p className="meta">Hearts you tap on a recipe land here.</p>
        ) : (
          <div className="grid-cards" style={{ padding: 0 }}>
            {favorites.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </section>

      <section className="stack">
        <h2>How it went</h2>
        {rated.every((group) => group.recipes.length === 0) ? (
          <p className="meta">After a meal, mark it loved, meh, or didn't eat it.</p>
        ) : (
          rated.map((group) =>
            group.recipes.length ? (
              <div key={group.rating}>
                <h3 className="h-sub">
                  {RATING_LABEL[group.rating as Rating]} · {group.recipes.length}
                </h3>
                {group.recipes.map((recipe) => (
                  <Link key={recipe.id} to={`/recipe/${recipe.id}`} state={{ from: "/more" }} className="history-row">
                    <strong>{recipe.name}</strong>
                  </Link>
                ))}
              </div>
            ) : null,
          )
        )}
      </section>

      {notes.length > 0 ? (
        <section className="stack">
          <h2>Notes</h2>
          {notes.map((note) => (
            <Link key={note.id} to={`/recipe/${note.id}`} state={{ from: "/more" }} className="note">
              <strong>{note.name}</strong>
              <p>{note.notes}</p>
            </Link>
          ))}
        </section>
      ) : null}

      <section className="stack">
        <h2>Made it</h2>
        {history.length === 0 ? (
          <p className="meta">Tap “We made this” on a recipe and it shows up here.</p>
        ) : (
          history.map((entry) => {
            const label = dayLabel(entry.at);
            const showDay = label !== lastDay;
            lastDay = label;
            return (
              <div key={`${entry.id}-${entry.at}`}>
                {showDay ? <h3 className="h-sub">{label}</h3> : null}
                <div className="history-row">
                  <Link to={`/recipe/${entry.id}`} state={{ from: "/more" }}>
                    <strong>{entry.name}</strong>
                    <span className="meta">{formatWhen(entry.at)}</span>
                  </Link>
                  <button type="button" className="text-link" onClick={() => removeMade(entry.id, entry.at)}>
                    Remove
                  </button>
                </div>
              </div>
            );
          })
        )}
      </section>

      <div className="stack">
        <Link to="/settings" className="link-row">
          Backup, import, and reset
          <ChevronRight size={18} aria-hidden />
        </Link>
        <p className="footnote" style={{ padding: "0.2rem 0 0" }}>
          Found by Grok Bot on Dec 7, 2026. Recipes and photos from Yummy Toddler Food, Cook with Manali, Hebbars Kitchen and My Kids Lick
          the Bowl; toddler tips added by Grok Bot.
        </p>
      </div>
    </div>
  );
}
