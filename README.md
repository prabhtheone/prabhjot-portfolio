# Prabhjot Singh: The Living Sketchbook
React 18 + TypeScript + Vite portfolio. The fountain-pen scroll engine is in `src/lib/inkEngine.ts` (plain DOM/canvas, no animation library). Projects/OmniRoute and the guestbook are React components; the remaining approved sections are kept as HTML fragments in `src/sections/*.html` so the design is unchanged.

## Structure
`src/App.tsx` composes everything; `src/sections/` (fragments + `Work.tsx`, `Trace.tsx`); `src/data/projects.ts` (projects and the four OmniRoute PRs); `src/lib/` (`inkEngine.ts`, `supabase.ts`); `src/styles/main.css`; `public/` (images, favicon, `CNAME`, `robots.txt`, `sitemap.xml`, `og-image.png`); `supabase/`; `.github/workflows/deploy.yml`.

## Run on macOS
Needs Node 20+ (`brew install node`).
```
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run preview  # serve the built site
```

## Guestbook (Supabase)
Follow `supabase/README.md`. Variables: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (see `.env.example`). Without them the guestbook runs in a labelled local preview mode.

## Deploy to GitHub Pages at prabhtheone.me
1. `git init && git add . && git commit -m "Portfolio" && git branch -M main`
2. Create an empty repo on GitHub, then `git remote add origin <url> && git push -u origin main`
3. Repo Settings > Pages > Source: **GitHub Actions**. Add the two Supabase secrets (Settings > Secrets and variables > Actions).
4. Pushing to `main` runs the workflow. `public/CNAME` already contains `prabhtheone.me`.
5. Settings > Pages > Custom domain: `prabhtheone.me`; after DNS checks pass, tick **Enforce HTTPS** (certificate can take up to about an hour).
DNS: keep your four Namecheap A records for `@` and the `www` CNAME as they are.

## Troubleshooting
Blank page: run `npm run build` and read the error. Fonts missing: Google Fonts needs internet. Guestbook says "preview mode": env variables are missing or the dev server was not restarted. "Could not be sent": check that `schema.sql` ran. Domain not working: DNS can take hours to propagate; check Settings > Pages.
