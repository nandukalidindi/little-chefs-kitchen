import type { ExternalLink } from "../types";

function youtubeId(href: string): string | null {
  try {
    const url = new URL(href);
    if (url.hostname.includes("youtu.be")) {
      const id = url.pathname.split("/").filter(Boolean)[0];
      return id || null;
    }
    const watch = url.searchParams.get("v");
    if (watch) return watch;
  } catch {
    /* Relative or odd links fall through. */
  }
  const match = href.match(/(?:v=|youtu\.be\/)([\w-]{6,})/);
  return match?.[1] ?? null;
}

export function VideoEmbed({ video, poster }: { video: ExternalLink; poster?: string }) {
  const id = youtubeId(video.href);
  if (id) {
    return (
      <div className="video">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }

  if (/\.mp4(\?|$)/i.test(video.href)) {
    return (
      <video className="video-file" controls playsInline preload="metadata" poster={poster} src={video.href}>
        <a href={video.href}>{video.title}</a>
      </video>
    );
  }

  return (
    <a className="text-link" href={video.href} target="_blank" rel="noreferrer">
      {video.title}
    </a>
  );
}
