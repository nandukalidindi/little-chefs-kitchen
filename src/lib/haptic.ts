/** A short tap when the phone supports vibration. Silent everywhere else. */
export function tap(pattern: number | number[] = 14) {
  try {
    navigator.vibrate?.(pattern);
  } catch {
    /* some browsers throw if vibration is blocked */
  }
}
