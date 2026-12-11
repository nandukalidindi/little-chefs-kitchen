import { Frown, Heart, Meh } from "lucide-react";
import { tap } from "../lib/haptic";
import type { Rating } from "../types";

export const RATING_LABEL: Record<Rating, string> = {
  loved: "She loved it",
  meh: "Meh",
  no: "Didn't eat it",
};

const OPTIONS: { id: Rating; label: string; Icon: typeof Heart }[] = [
  { id: "loved", label: RATING_LABEL.loved, Icon: Heart },
  { id: "meh", label: RATING_LABEL.meh, Icon: Meh },
  { id: "no", label: RATING_LABEL.no, Icon: Frown },
];

export function RatingBar({ value, onChange }: { value: Rating | null; onChange: (rating: Rating) => void }) {
  return (
    <div className="ratings" role="group" aria-label="How did she like it?">
      {OPTIONS.map((option) => (
        <button
          key={option.id}
          type="button"
          className="rate"
          aria-pressed={value === option.id}
          onClick={() => {
            tap(option.id === "loved" ? [12, 30, 14] : 10);
            onChange(option.id);
          }}
        >
          <option.Icon size={18} aria-hidden />
          {option.label}
        </button>
      ))}
    </div>
  );
}
