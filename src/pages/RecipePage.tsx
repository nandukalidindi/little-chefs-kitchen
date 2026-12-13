import { ChevronLeft, Heart, Shuffle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { DishPhoto, photoMeta, photoSrc } from "../components/DishPhoto";
import { recipeMediaUrls, StepPhoto, TechniqueButton } from "../components/StepMedia";
import { cacheUrls, type SaveResult } from "../lib/offline";
import { RatingBar } from "../components/RatingBar";
import { VideoEmbed } from "../components/VideoEmbed";
import { getRecipe, RECIPES } from "../data/recipes";
import { filterRecipes } from "../lib/filters";
import { formatFactor, scaleIngredient } from "../lib/scale";
import { tap } from "../lib/haptic";
import { pickSurprise } from "../lib/surprise";
import { useFilters } from "../state/Filters";
import { useKitchen } from "../state/Kitchen";

const FACTORS = [0.5, 1, 1.5, 2, 3, 4];

function backTarget(state: unknown) {
  if (state && typeof state === "object" && "from" in state) {
    const from = (state as { from?: unknown }).from;
    if (typeof from === "string" && from.startsWith("/")) return from;
  }
  return "/";
}

export function RecipePage() {
  const { id = "" } = useParams();
  const recipe = useMemo(() => getRecipe(id), [id]);
  const navigate = useNavigate();
  const location = useLocation();
  const { filters } = useFilters();
  const kitchen = useKitchen();
  const [factor, setFactor] = useState(1);
  const [madeAt, setMadeAt] = useState<string | null>(null);
  const [offline, setOffline] = useState<SaveResult | null>(null);

  useEffect(() => {
    setFactor(1);
    setMadeAt(null);
    setOffline(null);
  }, [id]);

  useEffect(() => {
    const current = getRecipe(id);
    if (!current) return;
    const techniques = current.steps.map((step) => step.technique).filter((item): item is string => Boolean(item));
    void cacheUrls(recipeMediaUrls(current.id, techniques, photoSrc(current.id)));
  }, [id]);

  useEffect(() => {
    document.title = recipe ? `${recipe.name} · Little Chef` : "Recipe · Little Chef";
  }, [recipe]);

  if (!recipe) {
    return (
      <div className="page stack pt-safe">
        <h1 className="display">That recipe isn't in the book.</h1>
        <Link to="/" className="btn btn-primary">
          All recipes
        </Link>
      </div>
    );
  }

  const saved = kitchen.memory(recipe.id);
  const factorIndex = Math.max(0, FACTORS.indexOf(factor));
  const makes = factor === 1 ? recipe.serves : scaleIngredient(recipe.serves, factor);
  const credit =
    recipe.site === recipe.photo ? recipe.site : `${recipe.site}; photo ${recipe.photo}`;

  function shuffle() {
    const pool = filterRecipes(RECIPES, filters);
    const next = pickSurprise(pool, recipe?.id ?? kitchen.store.lastSurprise);
    kitchen.setLastSurprise(next.id);
    tap([12, 30, 12]);
    navigate(`/recipe/${next.id}`, { replace: true, state: location.state });
  }

  return (
    <div className="page">
      <div className="detail-media" style={{ background: photoMeta(recipe.id)?.color ?? "#1c1410" }}>
        <DishPhoto id={recipe.id} alt={recipe.name} sizes="(max-width: 480px) 100vw, 480px" priority contain />
        <div className="detail-shade" />
        <div className="detail-top">
          <button type="button" className="icon-btn" aria-label="Back" onClick={() => navigate(backTarget(location.state))}>
            <ChevronLeft />
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-pressed={saved.favorite}
            aria-label={saved.favorite ? "Remove from favorites" : "Save to favorites"}
            onClick={() => {
              tap(saved.favorite ? 8 : [10, 30, 12]);
              kitchen.toggleFavorite(recipe.id);
            }}
          >
            <Heart fill={saved.favorite ? "currentColor" : "none"} />
          </button>
        </div>
        <div className="detail-title">
          <p className="kicker light">
            {recipe.cat} · {recipe.cuisine}
          </p>
          <h1>{recipe.name}</h1>
        </div>
      </div>

      <div className="stack">
        <div className="facts">
          <div>
            <strong>{recipe.prep}</strong>
            <span>Prep</span>
          </div>
          <div>
            <strong>{recipe.cook}</strong>
            <span>{recipe.cook.toLowerCase().includes("freeze") ? "Freeze" : "Cook"}</span>
          </div>
          <div>
            <strong>{recipe.serves}</strong>
            <span>Makes</span>
          </div>
        </div>

        <p className="why">{recipe.why}</p>

        <aside className="tip">
          <p className="tip-kicker">For her plate · 17 months</p>
          <p>{recipe.tip}</p>
        </aside>

        {recipe.allergens ? (
          <div className="keep">
            <span>Allergens</span>
            <p>{recipe.allergens}</p>
          </div>
        ) : null}

        <section>
          <div className="section-head">
            <div>
              <h2>Ingredients</h2>
              <p>{factor === 1 ? "Amounts as written" : `Scaled ×${formatFactor(factor)} · makes ${makes}`}</p>
            </div>
            <div className="stepper" aria-label="Servings">
              <button type="button" aria-label="Fewer servings" disabled={factorIndex <= 0} onClick={() => setFactor(FACTORS[factorIndex - 1] ?? 1)}>
                −
              </button>
              <span>{factor === 1 ? "1×" : `×${formatFactor(factor)}`}</span>
              <button
                type="button"
                aria-label="More servings"
                disabled={factorIndex >= FACTORS.length - 1}
                onClick={() => setFactor(FACTORS[factorIndex + 1] ?? factor)}
              >
                +
              </button>
            </div>
          </div>
          <ul className="ingredients">
            {recipe.ing.map((item, index) => (
              <li key={`${recipe.id}-${index}`}>{factor === 1 ? item : scaleIngredient(item, factor)}</li>
            ))}
          </ul>
        </section>

        {recipe.guide ? (
          <section>
            <div className="section-head">
            <div>
              <h2>Before you start</h2>
              <p>
                {recipe.guide.total} total · {recipe.guide.handsOn} hands-on
              </p>
            </div>
          </div>
            <div className="keep">
              <span>Equipment</span>
              <ul className="plain-list">
                {recipe.guide.equipment.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="keep">
              <span>Do this first</span>
              <ul className="plain-list">
                {recipe.guide.prep.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              className="btn btn-ghost save-offline"
              onClick={() => {
                const techniques = recipe.steps.map((step) => step.technique).filter((item): item is string => Boolean(item));
                void cacheUrls(recipeMediaUrls(recipe.id, techniques, photoSrc(recipe.id))).then(setOffline);
              }}
            >
              {offline === "saved" ? "Saved for offline" : offline === "partial" ? "Saved what we could" : "Save this recipe for offline"}
            </button>
          </section>
        ) : null}

        <section>
          <h2>Method</h2>
          <ol className="steps">
            {recipe.steps.map((step, index) => (
              <li key={`${step.t}-${index}`}>
                <StepPhoto recipeId={recipe.id} index={index} alt={`${recipe.name}: ${step.t}`} />
                <h3>{step.t}</h3>
                <p>{step.d}</p>
                <TechniqueButton id={step.technique} />
              </li>
            ))}
          </ol>
        </section>

        {recipe.guide ? (
          <section>
            <h2>If this happens</h2>
            <ul className="steps">
              {recipe.guide.mistakes.map((item) => (
                <li key={item}>
                  <p>{item}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <div className="keep">
          <span>Storage</span>
          <p>{recipe.store}</p>
        </div>
        <div className="keep">
          <span>Try next</span>
          <p>{recipe.swap}</p>
        </div>

        {recipe.video ? (
          <section>
            <h2>Watch</h2>
            <p className="meta" style={{ margin: "0.2rem 0 0.55rem" }}>
              {recipe.video.title}
            </p>
            <VideoEmbed video={recipe.video} poster={photoSrc(recipe.id)} />
          </section>
        ) : null}

        <p>
          <a className="text-link" href={recipe.src} target="_blank" rel="noreferrer">
            Full recipe on {recipe.site}
          </a>
        </p>
        {recipe.extra?.map((link) => (
          <p key={link.href}>
            <a className="text-link" href={link.href} target="_blank" rel="noreferrer">
              {link.title}
            </a>
          </p>
        ))}

        <section>
          <h2>Little one approved?</h2>
          <div style={{ height: "0.55rem" }} />
          <RatingBar value={saved.rating} onChange={(rating) => kitchen.setRating(recipe.id, rating)} />
        </section>

        <section>
          <button
            type="button"
            className="btn btn-ghost btn-block"
            onClick={() => setMadeAt(kitchen.markMade(recipe.id))}
          >
            We made this{saved.made.length ? ` · ${saved.made.length} times` : ""}
          </button>
          {madeAt ? (
            <button
              type="button"
              className="text-link"
              style={{ marginTop: "0.45rem", background: "none", border: 0 }}
              onClick={() => {
                kitchen.removeMade(recipe.id, madeAt);
                setMadeAt(null);
              }}
            >
              Undo that
            </button>
          ) : null}
        </section>

        <section>
          <h2>Notes</h2>
          <textarea
            className="notes"
            style={{ marginTop: "0.45rem" }}
            value={saved.notes}
            placeholder="A note for next time. What she actually ate, what you'd change…"
            aria-label={`Notes for ${recipe.name}`}
            onChange={(event) => kitchen.setNotes(recipe.id, event.target.value)}
          />
        </section>

        <p className="footnote" style={{ padding: 0 }}>
          Found by Grok Bot on Dec 7, 2026. Recipe and photo from {credit}. Toddler tips added by Grok Bot.
        </p>
        <div style={{ height: "4.5rem" }} />
      </div>

      <div className="action-bar">
        <button type="button" className="btn btn-ghost" onClick={shuffle}>
          <Shuffle size={18} aria-hidden />
          Another idea
        </button>
        <Link to={`/recipe/${recipe.id}/cook`} className="btn btn-primary">
          Let's cook
        </Link>
      </div>
    </div>
  );
}
