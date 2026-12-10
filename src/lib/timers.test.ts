import { describe, expect, it } from "vitest";
import { RECIPES } from "../data/recipes";
import { formatClock, parseTimers } from "./timers";

const recipe = (id: string) => RECIPES.find((item) => item.id === id)!;

describe("parseTimers", () => {
  it("reads ranges, seconds, and per-side times", () => {
    expect(parseTimers(recipe("pancakes").steps[0]!.d)).toEqual([{ label: "20–30 sec", seconds: 30 }]);
    expect(parseTimers(recipe("patties").steps.find((step) => step.t === "Pan-fry")!.d)[0]).toEqual({
      label: "4–5 min a side",
      seconds: 5 * 60,
    });
    expect(parseTimers(recipe("popsicles").steps.find((step) => step.t === "Freeze")!.d)[0]?.seconds).toBe(4 * 3600);
  });

  it("ignores oven temperatures", () => {
    const oven = recipe("salmon").steps.find((step) => step.t === "Or oven or pan")!.d;
    expect(parseTimers(oven).map((timer) => timer.seconds)).toEqual([12 * 60, 8 * 60]);
    const bake = recipe("tots").steps.find((step) => step.t === "Bake")!.d;
    expect(parseTimers(bake).map((timer) => timer.seconds)).toEqual([18 * 60, 10 * 60]);
    expect(parseTimers(bake).some((timer) => timer.seconds === 400 * 60)).toBe(false);
  });

  it("does not treat a rinse count as a timer", () => {
    const soak = recipe("chilla").steps[0]!.d;
    expect(parseTimers(soak)).toEqual([{ label: "3–4 h", seconds: 4 * 3600 }]);
  });

  it("formats a clock", () => {
    expect(formatClock(90)).toBe("1:30");
    expect(formatClock(4 * 3600)).toBe("4:00:00");
    expect(formatClock(0)).toBe("0:00");
  });
});
