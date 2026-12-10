const FRAC = "½⅓⅔¼¾⅛⅜⅝⅞";

const FRAC_VALUE: Record<string, number> = {
  "½": 1 / 2,
  "⅓": 1 / 3,
  "⅔": 2 / 3,
  "¼": 1 / 4,
  "¾": 3 / 4,
  "⅛": 1 / 8,
  "⅜": 3 / 8,
  "⅝": 5 / 8,
  "⅞": 7 / 8,
};

const GLYPH: Record<string, string> = {
  "1/8": "⅛",
  "1/4": "¼",
  "1/3": "⅓",
  "3/8": "⅜",
  "1/2": "½",
  "5/8": "⅝",
  "2/3": "⅔",
  "3/4": "¾",
  "7/8": "⅞",
};

const TOKEN = String.raw`(?:\d+\s+\d+\/\d+|\d+\/\d+|\d+[${FRAC}]|[${FRAC}]|\d+(?:\.\d+)?)`;
const TIME_OR_TEMP = /^\s*(?:seconds?|secs?|sec|minutes?|mins?|min|hours?|hrs?|h)\b|^\s*°/i;

function parseToken(token: string): number {
  const mixedAscii = token.match(/^(\d+)\s+(\d+)\/(\d+)$/);
  if (mixedAscii) return Number(mixedAscii[1]) + Number(mixedAscii[2]) / Number(mixedAscii[3]);
  const ascii = token.match(/^(\d+)\/(\d+)$/);
  if (ascii) return Number(ascii[1]) / Number(ascii[2]);
  const mixed = token.match(new RegExp(`^(\\d+)([${FRAC}])$`, "u"));
  if (mixed) return Number(mixed[1]) + (FRAC_VALUE[mixed[2]] ?? 0);
  if (FRAC_VALUE[token] != null) return FRAC_VALUE[token];
  return Number(token);
}

function formatQty(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return "0";
  const whole = Math.floor(value + 1e-8);
  let frac = value - whole;
  if (frac < 0) frac = 0;
  if (frac < 0.001) return String(whole);

  const options: [number, number][] = [
    [1, 8],
    [1, 6],
    [1, 5],
    [1, 4],
    [1, 3],
    [3, 8],
    [2, 5],
    [1, 2],
    [3, 5],
    [5, 8],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 6],
    [7, 8],
  ];

  let best: { distance: number; num: number; den: number } | null = null;
  for (const [num, den] of options) {
    const distance = Math.abs(frac - num / den);
    if (!best || distance < best.distance) best = { distance, num, den };
  }

  if (best && best.distance <= 0.02) {
    const glyph = GLYPH[`${best.num}/${best.den}`];
    if (glyph) return whole ? `${whole}${glyph}` : glyph;
    const text = `${best.num}/${best.den}`;
    return whole ? `${whole} ${text}` : text;
  }

  const rounded = Math.round(value * 100) / 100;
  if (Math.abs(rounded - Math.round(rounded)) < 1e-8) return String(Math.round(rounded));
  return String(rounded);
}

/**
 * Multiply quantities in an ingredient or serving line.
 * A factor of 1 returns the original string unchanged.
 * Numbers that are times ("soaked 10 min") or temperatures are left alone.
 */
export function scaleIngredient(text: string, factor: number): string {
  if (factor === 1) return text;
  const range = new RegExp(`(${TOKEN})(?:\\s*([\\u2013\\u2014-])\\s*(${TOKEN}))?`, "gu");
  return text.replace(range, (match, left: string, dash: string | undefined, right: string | undefined, offset: number) => {
    const after = text.slice(offset + match.length);
    if (TIME_OR_TEMP.test(after)) return match;
    const scaledLeft = formatQty(parseToken(left) * factor);
    if (!right || !dash) return scaledLeft;
    return `${scaledLeft}${dash}${formatQty(parseToken(right) * factor)}`;
  });
}

export function formatFactor(factor: number): string {
  if (factor === 0.5) return "½";
  if (factor === 1.5) return "1½";
  return String(factor);
}
