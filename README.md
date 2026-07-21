# DesiFit Log

A personal fitness tracker built with Next.js. Log gym workouts (including
running and swimming), Indian meals, daily weight, and fitness goals — all
saved automatically in your browser, organized by day and viewable month by
month.

## Features

- **Workout log** — pick from strength training, cardio machines, running
  (by pace), swimming (by stroke), walking/steps, yoga, and sports. Calories
  burned are calculated from standard MET values and your body weight.
- **Food log** — pick from ~70 common Indian dishes and drinks across
  breakfast, rice & breads, dals & curries, snacks, sweets, beverages, fruits,
  and dairy/protein. Log by meal (breakfast/lunch/snack/dinner) and servings.
- **Goals** — set a goal type (lose/maintain/gain), target weight, daily
  calorie target, and weekly workout target. Includes a maintenance-calorie
  estimate (Mifflin-St Jeor) to help you pick a sensible target.
- **Weight tracker** — log your weight daily and see a trend line.
- **Dashboard** — a balance-beam visual comparing calories eaten vs. burned,
  plus progress toward your weekly workout goal and weight target.
- **History** — a monthly calendar showing net calories per day (surplus vs.
  deficit), monthly averages, and all weight entries for the month.
- **Export / Import** — download a full JSON backup any time, and restore it
  later or on another device/browser.

## Running it locally

You'll need [Node.js](https://nodejs.org) 18 or later installed.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Where your data lives

Everything is stored in your browser's `localStorage` — there's no backend
or database, so it's completely free to run and nothing you log ever leaves
your device. The trade-off: data is per-browser, so it won't sync between
your phone and laptop automatically, and clearing site data/cache will erase
it. Use the **Export** button regularly (e.g. weekly) to download a backup,
and **Import** to restore it in another browser or after clearing data.

If you'd like cross-device sync later, the cleanest upgrade path is to add a
free-tier database (see below) and swap the functions in `lib/storage.js`
for API calls — the rest of the app doesn't need to change.

## Deploying on Vercel (free)

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, and click
   **Add New → Project**.
3. Import your repository. Vercel auto-detects Next.js — no configuration
   needed.
4. Click **Deploy**. You'll get a free `*.vercel.app` URL in about a minute.

Vercel's free "Hobby" tier is enough for a personal project like this.

## Other free hosting options

If you want alternatives to Vercel, all of these have free tiers that work
well with Next.js:

- **Netlify** — similar to Vercel, connects to GitHub, auto-detects Next.js.
- **Cloudflare Pages** — very generous free tier, fast global CDN.
- **Render** — free web service tier (may sleep after inactivity on the free
  plan).
- **GitHub Pages** — works if you export the app as a fully static site
  (`next export`), but note the Import/Export buttons and date picker still
  work fine since everything here is client-side already.

If you later want real cross-device sync, free-tier backends that pair well
with Next.js include **Supabase** (Postgres + auth, generous free tier) and
**Firebase** (Firestore + auth, free "Spark" plan).

## Notes on the calorie numbers

Exercise calories use MET (Metabolic Equivalent of Task) values from the
standard Compendium of Physical Activities, combined with your logged
weight: `calories = MET × weight(kg) × hours`. Step-based estimates use a
simpler per-step approximation. Food calories are averages for common
serving sizes and will vary with the actual recipe and portion. Treat all
numbers as a helpful estimate for tracking trends, not a lab-precise
measurement.
