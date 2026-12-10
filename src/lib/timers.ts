export type StepTimer = { label: string; seconds: number };

const UNIT: Record<string, number> = {
  sec: 1,
  secs: 1,
  second: 1,
  seconds: 1,
  min: 60,
  mins: 60,
  minute: 60,
  minutes: 60,
  h: 3600,
  hr: 3600,
  hrs: 3600,
  hour: 3600,
  hours: 3600,
};

const TIME =
  /(\d+)\s*[–—-]\s*(\d+)\s*(seconds?|secs?|sec|minutes?|mins?|min|hours?|hrs?|h)\b|(\d+)\s*(seconds?|secs?|sec|minutes?|mins?|min|hours?|hrs?|h)\b/gi;

/** Pull every cook time out of a step. Ranges count down from the longer end. */
export function parseTimers(text: string): StepTimer[] {
  const out: StepTimer[] = [];
  const seen = new Set<string>();
  const re = new RegExp(TIME.source, "gi");
  let match: RegExpExecArray | null;
  while ((match = re.exec(text))) {
    const end = re.lastIndex;
    const perSide = /^\s*a side\b/i.test(text.slice(end));
    const unit = (match[3] ?? match[5] ?? "").toLowerCase();
    const amount = match[1] ? Math.max(Number(match[1]), Number(match[2])) : Number(match[4]);
    const seconds = amount * (UNIT[unit] ?? 60);
    const core = text.slice(match.index, end).replace(/\s+/g, " ").trim();
    const label = perSide ? `${core} a side` : core;
    if (!seconds || seen.has(label)) continue;
    seen.add(label);
    out.push({ label, seconds });
  }
  return out;
}

export function formatClock(totalSeconds: number): string {
  const seconds = Math.max(0, totalSeconds);
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  if (h > 0) return `${h}:${pad(m)}:${pad(s)}`;
  return `${m}:${pad(s)}`;
}
