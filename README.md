# Local Nature

Recent iNaturalist observation photos, filterable by category, native/introduced status,
confirmation level and radius. A static React app (Vite) that talks to
`api.inaturalist.org` straight from the browser, so it needs no backend and can be
hosted on GitHub Pages.

## Run it locally

```
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173/).
`npm run build` writes the production site to `dist/`, and `npm run preview` serves that build.

## Pages

Routes use the part after `#` so GitHub Pages can serve them without rewrite rules.

| Page | URL | Notes |
| --- | --- | --- |
| Home | `/#/` | Recent observations near Richmond, VA, or near you after "Use my location" |
| Profile | `/#/profile?user=NAME` | One iNaturalist user's recent observations |
| Create | `/#/create` | Pick a username and colors, then jump to the profile page |

Theme params work on Home and Profile:

```
/#/profile?user=NAME&primary=1b2a41&secondary=f2b705&font=ffffff
```

- `primary`: page background
- `secondary`: accent color (borders, buttons, focus outlines)
- `font`: text color (optional; black or white is picked for contrast if omitted)

Colors are hex, with or without the `#`.

## Deploy to GitHub Pages

1. Create a GitHub repository and push this project to the `main` branch.
2. In the repo, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow manually from the **Actions** tab).
   `.github/workflows/deploy.yml` builds the site and publishes it.
4. The site appears at `https://<your-username>.github.io/<repo-name>/`.

`vite.config.js` uses `base: "./"`, so you don't need to put the repo name in the config.

## Notes

- Requests are cached in memory for 10 minutes per visitor. iNaturalist asks API users to
  stay under roughly 100 requests a minute, which normal use is well below.
- Browsers don't let pages set a `User-Agent` header, so the app can't send one.
- iNaturalist's `native` / `introduced` filters only match species with recorded
  establishment data for the area, so "Native only" can return fewer than 20 results.

## Layout

```
src/
  api.js               iNaturalist client + in-memory cache
  colors.js, theme.js  color parsing, contrast, and the ?primary/secondary/font theme hook
  useObservations.js   data-loading hook (cancels stale requests)
  constants.js         filter options
  components/          Banner, FilterSelects, ObservationGrid
  pages/               Home, Profile, Create
  styles.css           all styles
```
