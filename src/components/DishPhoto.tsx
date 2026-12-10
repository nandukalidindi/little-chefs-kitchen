import { PHOTOS } from "../generated/photos";

type Props = {
  id: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  contain?: boolean;
};

function withBase(src: string) {
  const base = import.meta.env.BASE_URL || "/";
  const prefix = base.endsWith("/") ? base.slice(0, -1) : base;
  return `${prefix}${src}`;
}

export function photoMeta(id: string) {
  return PHOTOS[id];
}

export function photoSrc(id: string) {
  const photo = PHOTOS[id];
  return photo ? withBase(photo.src) : undefined;
}

export function DishPhoto({ id, alt, sizes = "100vw", priority = false, contain = false }: Props) {
  const photo = PHOTOS[id];
  if (!photo) return null;
  const srcSet = photo.srcSet.replace(/(^|,\s*)(\/img\/)/g, (_match, lead: string, path: string) => `${lead}${withBase(path)}`);
  return (
    <img
      src={withBase(photo.src)}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={photo.width}
      height={photo.height}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={contain ? "contain" : undefined}
      style={{ background: photo.color }}
    />
  );
}
