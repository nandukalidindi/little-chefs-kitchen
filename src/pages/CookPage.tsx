import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Confetti } from "../components/Confetti";
import { StepPhoto, TechniqueButton } from "../components/StepMedia";
import { stepPhotoPath } from "../data/stepPhotos";
import { getRecipe } from "../data/recipes";
import { tap } from "../lib/haptic";
import { formatClock, parseTimers } from "../lib/timers";

type RunningTimer = {
  label: string;
  total: number;
  endsAt: number | null;
  remaining: number;
  done: boolean;
};

function useWakeLock() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    let lock: WakeLockSentinel | null = null;
    let cancelled = false;
    const request = async () => {
      if (cancelled || !("wakeLock" in navigator)) return;
      try {
        lock = await navigator.wakeLock.request("screen");
        setOn(true);
        lock.addEventListener("release", () => {
          if (!cancelled) setOn(false);
        });
      } catch {
        if (!cancelled) setOn(false);
      }
    };
    void request();
    const onVisible = () => {
      if (document.visibilityState === "visible") void request();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVisible);
      void lock?.release();
    };
  }, []);
  return on;
}

export function CookPage() {
  const { id = "" } = useParams();
  const recipe = useMemo(() => getRecipe(id), [id]);
  const navigate = useNavigate();
  const awake = useWakeLock();
  const [index, setIndex] = useState(0);
  const [timer, setTimer] = useState<RunningTimer | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [drag, setDrag] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const startX = useRef<number | null>(null);

  useEffect(() => {
    setIndex(0);
    setTimer(null);
  }, [id]);

  useEffect(() => {
    document.title = recipe ? `Cook · ${recipe.name}` : "Cook mode";
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [recipe]);

  useEffect(() => {
    if (!timer?.endsAt) return;
    const endsAt = timer.endsAt;
    const tick = window.setInterval(() => {
      const nextNow = Date.now();
      setNow(nextNow);
      if (endsAt - nextNow <= 0) {
        setTimer((current) => (current && current.endsAt === endsAt ? { ...current, endsAt: null, remaining: 0, done: true } : current));
        navigator.vibrate?.([200, 90, 200, 90, 280]);
      }
    }, 200);
    return () => window.clearInterval(tick);
  }, [timer?.endsAt]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") setIndex((current) => Math.min((recipe?.steps.length ?? 1) - 1, current + 1));
      if (event.key === "ArrowLeft") setIndex((current) => Math.max(0, current - 1));
      if (event.key === "Escape") navigate(`/recipe/${id}`);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [id, navigate, recipe?.steps.length]);

  if (!recipe) {
    return (
      <div className="cook">
        <div className="cook-inner">
          <h1 className="display">Missing recipe.</h1>
          <Link to="/" className="btn btn-primary">
            Home
          </Link>
        </div>
      </div>
    );
  }

  const step = recipe.steps[index] ?? recipe.steps[0];
  const timers = parseTimers(step?.d ?? "");
  const remaining = timer ? (timer.endsAt ? Math.max(0, Math.ceil((timer.endsAt - now) / 1000)) : timer.remaining) : 0;
  const atStart = index === 0;
  const atEnd = index === recipe.steps.length - 1;

  function go(next: number) {
    const clamped = Math.max(0, Math.min(recipe!.steps.length - 1, next));
    if (clamped !== index) tap(10);
    setIndex(clamped);
    setDrag(0);
  }

  function finish() {
    tap([16, 40, 20, 40, 28]);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      navigate(`/recipe/${recipe!.id}`);
      return;
    }
    setCelebrate(true);
    window.setTimeout(() => navigate(`/recipe/${recipe!.id}`), 900);
  }

  function startTimer(label: string, seconds: number) {
    setTimer({ label, total: seconds, endsAt: Date.now() + seconds * 1000, remaining: seconds, done: false });
    setNow(Date.now());
  }

  return (
    <div className="cook">
      <Confetti show={celebrate} />
      <div className="cook-inner">
        <div className="cook-bar">
          <button type="button" className="icon-btn" style={{ color: "var(--ink)", background: "var(--glass)" }} aria-label="Close cook mode" onClick={() => navigate(`/recipe/${recipe.id}`)}>
            <X />
          </button>
          <p>
            <span className="kicker">
              Step {index + 1} of {recipe.steps.length}
            </span>
            <strong className="clamp-2">{recipe.name}</strong>
          </p>
          <span className="awake">{awake ? "Stays on" : "May dim"}</span>
        </div>
        <div className="cook-progress" aria-hidden>
          <span style={{ width: `${((index + 1) / recipe.steps.length) * 100}%` }} />
        </div>

        <div
          className="cook-stage"
          onPointerDown={(event) => {
            if ((event.target as HTMLElement).closest("button, a")) return;
            startX.current = event.clientX;
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (startX.current == null) return;
            setDrag(event.clientX - startX.current);
          }}
          onPointerUp={(event) => {
            if (startX.current == null) return;
            const dx = event.clientX - startX.current;
            startX.current = null;
            setDrag(0);
            if (dx <= -48) go(index + 1);
            else if (dx >= 48) go(index - 1);
          }}
          onPointerCancel={() => {
            startX.current = null;
            setDrag(0);
          }}
        >
          <article
            className={stepPhotoPath(recipe.id, index) ? "cook-card has-photo" : "cook-card"}
            style={{ transform: `translateX(${Math.max(-72, Math.min(72, drag))}px)`, transition: drag ? "none" : "transform 0.2s ease" }}
            aria-live="polite"
          >
            <StepPhoto recipeId={recipe.id} index={index} alt={`${recipe.name}: ${step?.t ?? "step"}`} eager frame="cook" />
            <p className="kicker">{index === 0 ? "One step at a time" : "Swipe when you're ready"}</p>
            <h1>{step?.t}</h1>
            <p className="body">{step?.d}</p>
            <TechniqueButton id={step?.technique} />
            {timers.length > 0 ? (
              <div className="timer-row">
                {timers.map((item) => (
                  <button key={item.label} type="button" className="btn btn-ghost" onClick={() => startTimer(item.label, item.seconds)}>
                    I'll time {item.label}
                  </button>
                ))}
              </div>
            ) : null}
          </article>
        </div>

        {timer ? (
          <div className={timer.done ? "timer is-done" : "timer"} role="timer" aria-live="assertive">
            <div className="timer-top">
              <div>
                <strong>{timer.done ? "Timer's done" : formatClock(remaining)}</strong>
                <span>{timer.label}</span>
              </div>
              <div className="timer-actions">
                {!timer.done ? (
                  timer.endsAt ? (
                    <button
                      type="button"
                      onClick={() => setTimer({ ...timer, endsAt: null, remaining, done: false })}
                    >
                      Pause
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setTimer({ ...timer, endsAt: Date.now() + remaining * 1000, done: false })}
                    >
                      Resume
                    </button>
                  )
                ) : null}
                <button type="button" onClick={() => setTimer(null)}>
                  {timer.done ? "Dismiss" : "Stop"}
                </button>
              </div>
            </div>
            <div className="timer-track" aria-hidden>
              <span style={{ width: `${timer.total ? (remaining / timer.total) * 100 : 0}%` }} />
            </div>
          </div>
        ) : null}

        <div className="cook-nav">
          <button type="button" className="btn btn-ghost" disabled={atStart} onClick={() => go(index - 1)}>
            <ChevronLeft size={18} aria-hidden /> Previous
          </button>
          {atEnd ? (
            <button type="button" className="btn btn-primary" onClick={finish}>
              Nice one, chef!
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={() => go(index + 1)}>
              Next <ChevronRight size={18} aria-hidden />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
