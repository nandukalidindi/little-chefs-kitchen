import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { GUIDES } from "../data/guides";
import { STEP_PHOTOS } from "../data/stepPhotos";
import { TECHNIQUES } from "../data/techniques";
import { getRecipe, RECIPES } from "../data/recipes";
import { SUGGESTED_WEEK, UP_NEXT, WEEK_ROTATION } from "../data/week";
import { PHOTOS } from "../generated/photos";
import { filterRecipes, isChicken } from "./filters";
import { buildGrocery } from "./grocery";
import { pickSurprise } from "./surprise";
import { freshStore, parseBackup, STORAGE_KEY } from "./storage";
import { APP_VERSION } from "../version";
import { DAY_IDS, SLOT_IDS } from "../types";

const ORIGINAL = [
  "pancakes", "oatcups", "eggmuffins", "ragidosa", "upma", "chilla", "khichdi", "palak", "curdrice",
  "meatballs", "salmon", "quinoa", "risotto", "nuggets", "butter", "curry", "soup", "pasta", "pesto",
  "tacos", "riceballs", "patties", "tots", "fritters", "tikki", "ragimuffins", "bark", "popsicles",
];

describe("the book", () => {
  it("keeps the original 28 recipes, links, and photos", () => {
    expect(new Set(RECIPES.map((recipe) => recipe.id)).size).toBe(RECIPES.length);
    for (const id of ORIGINAL) {
      const recipe = RECIPES.find((item) => item.id === id);
      expect(recipe, id).toBeTruthy();
      expect(recipe?.src.startsWith("https://")).toBe(true);
      expect(recipe?.ing.length).toBeGreaterThan(0);
      expect(recipe?.steps.length).toBeGreaterThan(0);
      expect(recipe?.tip.length).toBeGreaterThan(0);
      expect(existsSync(`photos/${id}.jpg`) || existsSync(`photos/${id}.png`) || existsSync(`photos/${id}.webp`)).toBe(true);
      expect(PHOTOS[id]?.src).toContain(`/img/${id}-`);
    }
    expect(RECIPES.find((recipe) => recipe.id === "pancakes")?.ing[0]).toBe("2 cups lightly packed baby spinach");
    expect(RECIPES.find((recipe) => recipe.id === "pancakes")?.src).toBe("https://www.yummytoddlerfood.com/banana-spinach-pancakes/");
    expect(RECIPES.find((recipe) => recipe.id === "khichdi")?.video?.href).toBe("https://www.youtube.com/watch?v=P4i9jKiJZTk");
    expect(RECIPES.find((recipe) => recipe.id === "eggmuffins")?.video?.href).toBe("https://content.jwplatform.com/videos/ga5HAkeE.mp4");
    expect(RECIPES.find((recipe) => recipe.id === "curry")?.extra?.[0]?.href).toBe("https://mykidslickthebowl.com/curry-spice-mix-kids/");
  });

  it("filters like the original page", () => {
    expect(isChicken(RECIPES.find((recipe) => recipe.id === "nuggets")!)).toBe(true);
    expect(isChicken(RECIPES.find((recipe) => recipe.id === "meatballs")!)).toBe(false);
    const quick = filterRecipes(RECIPES, { q: "", cat: "All", cuisine: "All", quick: true, chicken: false });
    expect(quick.some((recipe) => recipe.id === "salmon")).toBe(true);
    expect(quick.some((recipe) => recipe.id === "tikki")).toBe(false);
    const paneer = filterRecipes(RECIPES, { q: "paneer", cat: "All", cuisine: "All", quick: false, chicken: false });
    expect(paneer.map((recipe) => recipe.id)).toContain("palak");
    const indian = filterRecipes(RECIPES, { q: "", cat: "All", cuisine: "Indian", quick: false, chicken: false });
    expect(indian.every((recipe) => recipe.cuisine === "Indian")).toBe(true);
    const chickenBreakfast = [
      "chxmuffins",
      "keemapara",
      "chxhash",
      "congee",
      "omrolls",
      "chxapple",
    ];
    const matches = filterRecipes(RECIPES, { q: "", cat: "Breakfast", cuisine: "All", quick: false, chicken: true });
    for (const id of chickenBreakfast) {
      const recipe = matches.find((item) => item.id === id);
      expect(recipe, id).toBeTruthy();
      expect(recipe?.cat).toBe("Breakfast");
      expect(recipe?.allergens?.length).toBeGreaterThan(0);
      expect(PHOTOS[id]?.src).toContain(`/img/${id}-`);
      expect(pickSurprise(matches, "pancakes").id).not.toBe("pancakes");
    }
  });

  it("seeds the week from the written rotation and builds one grocery list", () => {
    expect(WEEK_ROTATION).toHaveLength(7);
    expect(WEEK_ROTATION[6]?.detail).toBe("Next week: Pesto Chicken and Rice, Moong Dal Khichdi, Salmon Bites");
    for (const day of DAY_IDS) {
      for (const slot of SLOT_IDS) {
        const id = SUGGESTED_WEEK[day][slot];
        if (id) expect(RECIPES.some((recipe) => recipe.id === id)).toBe(true);
      }
    }
    for (const id of UP_NEXT) expect(RECIPES.some((recipe) => recipe.id === id)).toBe(true);

    const planner = freshStore().planner;
    const list = buildGrocery(planner);
    const oats = list.find((item) => item.text.startsWith("½ cup rolled oats"));
    expect(oats?.meals.map((meal) => meal.day).sort()).toEqual(["sat", "thu"]);
    expect(list.find((item) => item.text === "2 cups lightly packed baby spinach")?.text).toBe("2 cups lightly packed baby spinach");
  });

  it("does not repeat the recipe you just landed on", () => {
    const a = RECIPES[0]!;
    const b = RECIPES[1]!;
    expect(pickSurprise([a, b], a.id, () => 0).id).toBe(b.id);
    expect(pickSurprise([a], a.id, () => 0).id).toBe(a.id);
    expect(pickSurprise([], null, () => 0).id).toBe(RECIPES[0]?.id);
  });

  it("imports a backup and rejects a random file", () => {
    const store = freshStore();
    store.recipes.pancakes = { favorite: true, rating: "loved", notes: "extra banana", made: [{ at: "2026-12-10T12:00:00.000Z" }] };
    store.planner.sun.snack = null;
    const parsed = parseBackup({
      app: "little-chefs-kitchen",
      version: 1,
      recipes: store.recipes,
      planner: store.planner,
      groceryChecked: store.groceryChecked,
      lastSurprise: store.lastSurprise,
    });
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.store.recipes.pancakes?.notes).toBe("extra banana");
      expect(parsed.store.planner.sun.snack).toBeNull();
      expect(parsed.store.planner.mon.breakfast).toBe("ragidosa");
    }
    expect(parseBackup({ hello: "no" }).ok).toBe(false);
    expect(parseBackup("nope").ok).toBe(false);
  });

  it("walks a first-timer through every recipe without changing the ingredient list", () => {
    expect(Object.keys(GUIDES).sort()).toEqual(RECIPES.map((recipe) => recipe.id).sort());
    for (const recipe of RECIPES) {
      const full = getRecipe(recipe.id);
      expect(full?.guide?.equipment.length).toBeGreaterThan(0);
      expect(full?.guide?.prep.length).toBeGreaterThan(0);
      expect(full?.guide?.mistakes.length).toBeGreaterThan(0);
      expect(full?.steps.at(-1)?.t).toBe("Serve it to a 17-month-old");
      expect(full?.ing).toEqual(recipe.ing);
      expect(full?.src).toBe(recipe.src);
      for (const step of full?.steps ?? []) {
        if (step.technique) expect(TECHNIQUES[step.technique], step.technique).toBeTruthy();
      }
    }
    expect(Object.keys(STEP_PHOTOS).sort()).toEqual(RECIPES.map((recipe) => recipe.id).sort());
    for (const recipe of RECIPES) {
      const full = getRecipe(recipe.id)!;
      expect(STEP_PHOTOS[recipe.id], recipe.id).toBe(full.steps.length);
      for (let n = 1; n <= full.steps.length; n += 1) {
        expect(existsSync(`public/steps/${recipe.id}/${n}.webp`), `${recipe.id}/${n}`).toBe(true);
      }
    }
    for (const id of Object.keys(TECHNIQUES)) {
      expect(existsSync(`public/steps/techniques/${id}.webp`), id).toBe(true);
    }
  });

  it("keeps saved kitchen data and can tell a stuck page to refresh", () => {
    expect(STORAGE_KEY).toBe("little-chef-kitchen:v1");
    expect(APP_VERSION).toMatch(/^\d+\.\d+\.\d+$/);
    expect(RECIPES.length).toBeGreaterThan(34);
    const client = readFileSync("src/lib/updates.ts", "utf8");
    const worker = readFileSync("public/sw-reload.js", "utf8");
    expect(client).toContain("LITTLE_CHEF_PING");
    expect(worker).toContain("LITTLE_CHEF_PING");
    expect(client).not.toMatch(/localStorage\.(get|set|remove|clear)/);
    expect(worker).not.toMatch(/localStorage\.(get|set|remove|clear)/);
  });
});
