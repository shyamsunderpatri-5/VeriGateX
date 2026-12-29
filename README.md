# VeriGate website

One-page site for **VeriGate**, an open-source proof tool for access-control code.
The main action is a blind 7-question approval test.

- Stack: Vite + React + TypeScript + Tailwind CSS.
- Static site. No backend, no database, no login, no cookies, no analytics.
- All graphics are inline SVG. Fonts are Overpass and Overpass Mono, self-hosted with `@fontsource`.
- Repo of the prototype: <https://github.com/shyamsunderpatri-5/verigate-prototype> (MIT licence).

## Run it

You need Node.js 20 or newer.

```bash
cd verigate-site
npm install
npm run dev       # local dev server (Vite prints the local URL)
npm test          # Vitest: quiz logic tests
npm run build     # type check + production build into dist/
npm run preview   # serve the production build locally
```

## Where to edit text

Everything you may want to change is in **`src/content.ts`**:

- `SITE_URL`: the public site URL. See the next section.
- `HERO`, `TEST`, `QUESTIONS`, `RESULTS`, `RULES`, `WHY`, `HOW`, `NUMBERS`, `LIMITS`, `INSTALL`, `NEXT`, `FOOTER`: all page text and quiz data.
- `SHARE`: share text for X and LinkedIn.

Small text format rules in `content.ts`:

- Text between backticks, like `` `spec.yaml` ``, shows as inline code.
- Text between double asterisks, like `**bold**`, shows bold.

Quiz logic is in `src/quiz.ts`. Tests are in `src/quiz.test.ts`.

## Set the site URL (do this before you deploy)

`SITE_URL` in `src/content.ts` is a placeholder for now:

```ts
export const SITE_URL = "https://verigate-site.pages.dev";
```

Change it to your real URL. Use no trailing slash. If the site is in a subpath, include that path, for example `https://your-name.github.io/verigate-site`.

This one constant is used for:

- the share links on the result screen,
- the canonical link, Open Graph tags and X card tags in `index.html` (filled in at build time by a small plugin in `vite.config.ts`).

The share image is `public/og-image.png` (1200 x 630). Its design source is `scripts/og.html`.

## Deploy free

Do not deploy from this project until you set `SITE_URL` with your real address.

### Vercel

1. Push this `verigate-site` folder to a Git repo.
2. In Vercel, choose **New Project** and import the repo.
3. Set **Root Directory** to `verigate-site` (if the repo root is one level up).
4. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
5. Deploy. No environment variables are needed.

### Netlify

1. Push this `verigate-site` folder to a Git repo.
2. In Netlify, choose **Add new site** > **Import an existing project**.
3. Base directory: `verigate-site` (if needed).
4. Build command: `npm run build`. Publish directory: `dist`.
5. Deploy. No environment variables are needed.

### GitHub Pages

1. Push the project to a GitHub repo.
2. In `vite.config.ts`, add the `base` setting for a project page. Use the repo name with slashes:

   ```ts
   export default defineConfig({
     base: "/your-repo-name/",
     plugins: [/* keep the existing plugins */],
   });
   ```

   If the site is served from the root of a `your-name.github.io` repo, use `base: "/"` (the default).
3. Set `SITE_URL` in `src/content.ts` to the full Pages URL, for example `https://your-name.github.io/your-repo-name`.
4. Run `npm run build`, then publish the `dist` folder with GitHub Pages (for example with the `actions/deploy-pages` workflow or the `gh-pages` package).
5. `public/favicon.svg` and `public/og-image.png` are copied into `dist` automatically.

The page uses no client-side routes, so no rewrite rules are needed on any host.

## What is in this folder

```text
index.html              page shell, meta tags, Open Graph and X card tags
public/favicon.svg      barrier favicon
public/og-image.png     1200 x 630 share image
scripts/og.html         design source for the share image (not built)
src/content.ts          all page text and quiz data
src/quiz.ts             shuffle, result picker, share text, copy text
src/quiz.test.ts        Vitest tests for the quiz logic
src/components/         page sections and inline SVG graphics
src/index.css           Tailwind import, theme colours, fonts, motion rules
vite.config.ts          Vite plugins and site URL injection
vitest.config.ts        test config
```

## Notes

- Motion: the hero barrier lifts once on load. In the test, the barrier moves with each answer. `prefers-reduced-motion` turns this motion off.
- Keyboard: in the test, press `A` for ALLOW and `D` for DENY.
- No cookies, no analytics, no storage. Answers stay in memory and are gone when you reload.
- Do not use a real access-control system with the Phase 1 prototype. See the "What it cannot do" section of the site.
