import { useState } from "react";
import { STEP_PHOTOS, stepPhotoPath, techniquePhotoPath } from "../data/stepPhotos";
import { techniqueById, type Technique } from "../data/techniques";

function withBase(src: string) {
  const base = import.meta.env.BASE_URL || "/";
  const prefix = base.endsWith("/") ? base.slice(0, -1) : base;
  return `${prefix}${src}`;
}

export function StepPhoto({
  recipeId,
  index,
  alt,
  eager = false,
  frame = "card",
}: {
  recipeId: string;
  index: number;
  alt: string;
  eager?: boolean;
  frame?: "card" | "cook";
}) {
  const path = stepPhotoPath(recipeId, index);
  if (!path) return null;
  return (
    <img
      className={frame === "cook" ? "cook-photo" : "step-photo"}
      src={withBase(path)}
      alt={alt}
      width={800}
      height={600}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

export function TechniqueButton({ id }: { id?: string }) {
  const technique = techniqueById(id);
  const [open, setOpen] = useState(false);
  if (!technique) return null;
  return (
    <>
      <button type="button" className="tech-link" onClick={() => setOpen(true)}>
        How to {technique.short}
      </button>
      {open ? <TechniqueSheet technique={technique} onClose={() => setOpen(false)} /> : null}
    </>
  );
}

function TechniqueSheet({ technique, onClose }: { technique: Technique; onClose: () => void }) {
  return (
    <div className="sheet-back" role="presentation" onClick={onClose}>
      <div
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tech-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sheet-bar">
          <h2 id="tech-title">{technique.title}</h2>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Close
          </button>
        </div>
        <img
          className="step-photo"
          src={withBase(techniquePhotoPath(technique.id))}
          alt={technique.title}
          width={800}
          height={600}
          decoding="async"
        />
        <ol className="tech-steps">
          {technique.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <a className="tech-video" href={technique.video.href} target="_blank" rel="noreferrer">
          Watch: {technique.video.title}
        </a>
      </div>
    </div>
  );
}

export function recipeMediaUrls(recipeId: string, techniqueIds: string[], dishSrc?: string) {
  const urls: string[] = [];
  if (dishSrc) urls.push(dishSrc);
  const count = STEP_PHOTOS[recipeId] ?? 0;
  for (let index = 0; index < count; index += 1) {
    const path = stepPhotoPath(recipeId, index);
    if (path) urls.push(withBase(path));
  }
  for (const id of techniqueIds) urls.push(withBase(techniquePhotoPath(id)));
  return urls;
}
