import { Heart, Play } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import type { Recipe } from "../types";
import { useKitchen } from "../state/Kitchen";
import { DishPhoto } from "./DishPhoto";
import { tap } from "../lib/haptic";
import { RATING_LABEL } from "./RatingBar";

const CAT_EMOJI: Record<string, string> = {
  Breakfast: "🌅",
  Mains: "🥣",
  Snacks: "🍓",
  Treats: "🍪",
};

export function RecipeCard({ recipe }: { recipe: Recipe }) {
  const { memory, toggleFavorite } = useKitchen();
  const saved = memory(recipe.id);
  const location = useLocation();

  return (
    <article className="card">
      <Link to={`/recipe/${recipe.id}`} state={{ from: location.pathname }} className="card-link">
        <div className="card-photo">
          <DishPhoto id={recipe.id} alt="" sizes="(max-width: 480px) 46vw, 220px" />
        </div>
        <div className="card-body">
          <p className="kicker">
            <span className="cat-emoji" aria-hidden>
              {CAT_EMOJI[recipe.cat] ?? "🍽️"}
            </span>
            {recipe.cat} · {recipe.cuisine}
          </p>
          <h2 className="clamp-2">{recipe.name}</h2>
          <p className="meta">
            {recipe.mins} min
            {recipe.video ? (
              <>
                {" "}
                · <Play size={11} aria-hidden style={{ display: "inline", verticalAlign: "-1px" }} /> video
              </>
            ) : null}
          </p>
          {saved.rating ? <p className="rate-chip">{RATING_LABEL[saved.rating]}</p> : null}
        </div>
      </Link>
      <button
        type="button"
        className={saved.favorite ? "heart is-on" : "heart"}
        aria-pressed={saved.favorite}
        aria-label={saved.favorite ? `Remove ${recipe.name} from favorites` : `Save ${recipe.name}`}
        onClick={() => {
          tap(saved.favorite ? 8 : [10, 30, 12]);
          toggleFavorite(recipe.id);
        }}
      >
        <Heart size={16} fill={saved.favorite ? "currentColor" : "none"} />
      </button>
    </article>
  );
}
