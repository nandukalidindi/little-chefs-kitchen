import type { CSSProperties } from "react";

const COLORS = ["#ffb089", "#ffe7a3", "#b7e0c8", "#e4d7f5", "#ffd3c2", "#f3b6c8"];

export function Confetti({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <div className="confetti" aria-hidden>
      {COLORS.flatMap((color, colorIndex) =>
        Array.from({ length: 4 }, (_, piece) => {
          const i = colorIndex * 4 + piece;
          return <span key={i} style={{ "--i": i, background: color } as CSSProperties} />;
        }),
      )}
    </div>
  );
}
