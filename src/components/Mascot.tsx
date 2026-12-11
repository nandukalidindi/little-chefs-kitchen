/** A tiny peach with a chef hat. Decorative, so it stays out of the accessibility tree. */
export function Mascot({ className = "mascot" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 80" aria-hidden>
      <ellipse cx="40" cy="70" rx="16" ry="4" fill="#e7cbb8" opacity="0.7" />
      <path d="M28 22c2-8 8-12 12-12s10 4 12 12c6 1 10 6 10 12 0 2-4 3-8 2" fill="#fff7ef" />
      <circle cx="40" cy="44" r="22" fill="#ffb089" />
      <circle cx="32" cy="42" r="2.2" fill="#5a3a30" />
      <circle cx="48" cy="42" r="2.2" fill="#5a3a30" />
      <path d="M33 50c2.4 3 6 4.2 7.2 4.2S45 53 47.4 50" fill="none" stroke="#5a3a30" strokeWidth="2" strokeLinecap="round" />
      <circle cx="27" cy="48" r="3" fill="#ff8f78" opacity="0.7" />
      <circle cx="53" cy="48" r="3" fill="#ff8f78" opacity="0.7" />
      <path d="M40 28c1.2 6 4 8 8 8-4 1.2-6.8 4-8 8-1.2-4-4-6.8-8-8 4-1 6.8-4 8-8z" fill="#fff" />
    </svg>
  );
}
