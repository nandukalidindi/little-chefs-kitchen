# Little Chef's Kitchen

A personal, installable cookbook for a 17-month-old. It is a phone-first static web app: search and filters, a recipe page with a servings scaler and video, a spin-the-kitchen surprise, cook mode with timers, favorites and notes, and an editable week that builds a grocery list.

Everything personal stays in the browser. There is no account and no server.

Recipe wording, amounts, and links are the published sources (Yummy Toddler Food, Cook with Manali, Hebbars Kitchen, My Kids Lick the Bowl). Toddler tips were written for a 17-month-old. Photos belong to those same sources.

## Run locally

You need Node 20 or newer.

```bash
npm install
npm run dev
```

Vite prints a local URL. For a phone-shaped window, use the browser's device mode at about 390px wide.

`npm run dev` resizes the photos first, then starts the app. `npm test` checks the servings scaler, the cook-mode timers, and that every recipe still has its photo and source link. `npm run build` makes the static site in `dist/`, and `npm run preview` serves that build, including the offline cache.

## Add a recipe

Two things, and nothing else:

1. Append one object to the `RECIPES` array in `src/data/recipes.ts`. Copy a nearby recipe and keep the same fields.
2. Add a photo named after the recipe id: `photos/<id>.jpg`. PNG and WebP work too.

Restart the dev server (or run `npm run photos`). It writes responsive WebP files and a small manifest the app imports. The id in the data and the photo filename have to match.

Fields, all of them as published, not paraphrased:

| Field | What it is |
| --- | --- |
| `id` | Short key, also the photo filename |
| `name`, `cat`, `cuisine` | Card title, category, cuisine |
| `prep`, `cook`, `mins`, `serves` | Times and yield. `mins` is what “30 min or less” uses |
| `why` | Why a toddler likes it |
| `photo` | Photo credit |
| `ing` | Ingredient lines, amounts included |
| `steps` | `{ t, d }` title and detail |
| `tip` | The 17-month safety note |
| `allergens` | Optional. Common allergens in this version |
| `store`, `swap` | Storage and the variation |
| `src`, `site` | Source URL and site name |
| `video` | Optional `{ title, href, site }`. YouTube links embed. `.mp4` links use a video player |
| `extra` | Optional extra links |

A new category or cuisine shows up in the filters on its own. “Chicken only” matches the name or any ingredient line that mentions chicken.

The suggested week lives in `src/data/week.ts`. The planner on a phone starts from that week, then remembers edits.

## What is saved on the phone

Favorites, the loved / meh / didn't-eat rating, notes, “we made this” history, the edited week, and grocery checks are stored in `localStorage` under `little-chef-kitchen:v1`.

Open **More → Backup, import, and reset** to download that data as JSON or replace it from a file. Do that before clearing Safari data or moving phones. Resetting the week puts the suggested rotation back and clears grocery checks. Erasing notes does not change the week.

## Deploy

The app is the `dist/` folder. No backend, and the running site does not call Cursor or Origin. Favorites, notes, and the week stay in the phone.

**GitHub Pages is the free home for this app.** `.github/workflows/pages.yml` builds on every push to `main` and publishes `dist`. It sets `VITE_BASE` from the repository name, so a project site at `https://<user>.github.io/<repo>/` loads its scripts and photos from the right path. The `404.html` copy lets an address like `/recipe/khichdi` open the app.

Free GitHub Pages publishes public repositories. A private repository needs a paid GitHub plan before Pages will serve it. The cookbook source, including the recipe photos, is world-readable on a public repository. Notes and ratings are not in the repository.

Create an empty public repository (no README), push this project to its `main` branch, then in the repository settings set Pages to **GitHub Actions**. The first push runs the workflow and prints the site URL.

Other free static hosts work from the same `dist` folder. Build command: `npm run build`. Publish directory: `dist`.

- `netlify.toml` and `public/_redirects` for Netlify and Cloudflare Pages
- `vercel.json` for Vercel

**Netlify.** Import the repo, or drag `dist` onto [Netlify Drop](https://app.netlify.com/drop).

**Vercel.** Import the repo. Framework preset Vite.

**Cloudflare Pages.** Build `npm run build`, output `dist`.

The service worker and “Add to Home Screen” need HTTPS. `localhost` is the only exception, and only on the computer where the dev server is running.

## Install on iPhone

1. Deploy the site, or open it from a Mac on the same Wi-Fi only if you have another way to serve HTTPS. Safari on the phone will not install a page that is plain HTTP.
2. Open the URL in **Safari**. Chrome on iOS cannot add a home-screen web app.
3. Tap the **Share** button.
4. Tap **Add to Home Screen**, then Add.
5. Open **Little Chef** from the home screen. It launches full screen, with the status bar over the page.

The first visit has to be online so Safari can store the app shell and the photos. After that, recipes, photos, the planner, and notes work with no connection. YouTube and blog videos still need a network.

Light and dark follow the phone's appearance setting.

## Layout

```
src/data/recipes.ts     the book
src/data/week.ts        suggested week
photos/<id>.jpg         one photo per recipe
src/pages               Home, recipe, surprise, cook, planner, more, settings
src/lib                 scaler, timers, filters, grocery list, storage
public/                 icons, manifest inputs
scripts/optimize-photos.mjs
scripts/make-icons.mjs
```

Cook mode keeps the screen awake where the Wake Lock API exists, and turns times in a step (“3–4 min”, “20–30 sec”, “4–5 min a side”) into a countdown. A range starts from the longer end.

Each recipe opens as a first-timer walkthrough: equipment, what to prep, small steps with heat and doneness cues, a technique card where a skill is new, and a last step for serving a 17-month-old. Step photos live in `public/steps/` and are cached when you open a recipe, or when you tap “Save this recipe for offline.” They are not part of the install cache, so the app stays light.
