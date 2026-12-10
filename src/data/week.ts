import type { DayId, Planner } from "../types";

/**
 * The original week, word for word. Sunday's note names three dishes for
 * the following week; those are not assigned to a slot.
 */
export const WEEK_ROTATION: { lead: string; day: DayId; title: string; detail: string }[] = [
  { lead: "Mon", day: "mon", title: "Ragi Dosa · Instant Pot Butter Chicken", detail: "Snack: Zucchini Tots" },
  { lead: "Tue", day: "tue", title: "Banana Spinach Pancakes · Veggie Chicken Patties", detail: "Snack: Peach Popsicle" },
  { lead: "Wed", day: "wed", title: "Vegetable Rava Upma · Palak Paneer", detail: "Snack: Broccoli Fritters" },
  { lead: "Thu", day: "thu", title: "Mini Egg Muffins · Chicken and Stars Soup", detail: "Snack: Baked Oatmeal Cups" },
  { lead: "Fri", day: "fri", title: "Moong Dal Chilla · Ground Chicken Taco Meat", detail: "Snack: Chicken Rice Balls" },
  { lead: "Sat", day: "sat", title: "Baked Oatmeal Cups · Creamy Chicken Pasta", detail: "Treat: Frozen Yogurt Bark" },
  {
    lead: "Sun",
    day: "sun",
    title: "Ragi Banana Muffin · Chicken Cauliflower Curry",
    detail: "Next week: Pesto Chicken and Rice, Moong Dal Khichdi, Salmon Bites",
  },
];

/** Editable planner seed. Slot ids point at RECIPES ids. */
export const SUGGESTED_WEEK: Planner = {
  mon: { breakfast: "ragidosa", meal: "butter", snack: "tots" },
  tue: { breakfast: "pancakes", meal: "patties", snack: "popsicles" },
  wed: { breakfast: "upma", meal: "palak", snack: "fritters" },
  thu: { breakfast: "eggmuffins", meal: "soup", snack: "oatcups" },
  fri: { breakfast: "chilla", meal: "tacos", snack: "riceballs" },
  sat: { breakfast: "oatcups", meal: "pasta", snack: "bark" },
  sun: { breakfast: "ragimuffins", meal: "curry", snack: null },
};

/** Named in Sunday's "next week" note. */
export const UP_NEXT = ["pesto", "khichdi", "salmon"] as const;

export const DAY_META: Record<DayId, { lead: string; name: string }> = {
  mon: { lead: "Mon", name: "Monday" },
  tue: { lead: "Tue", name: "Tuesday" },
  wed: { lead: "Wed", name: "Wednesday" },
  thu: { lead: "Thu", name: "Thursday" },
  fri: { lead: "Fri", name: "Friday" },
  sat: { lead: "Sat", name: "Saturday" },
  sun: { lead: "Sun", name: "Sunday" },
};

const BY_GET_DAY: DayId[] = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

export function todayDayId(date = new Date()): DayId {
  return BY_GET_DAY[date.getDay()] ?? "mon";
}

export function suggestedPlanner(): Planner {
  return {
    mon: { ...SUGGESTED_WEEK.mon },
    tue: { ...SUGGESTED_WEEK.tue },
    wed: { ...SUGGESTED_WEEK.wed },
    thu: { ...SUGGESTED_WEEK.thu },
    fri: { ...SUGGESTED_WEEK.fri },
    sat: { ...SUGGESTED_WEEK.sat },
    sun: { ...SUGGESTED_WEEK.sun },
  };
}
