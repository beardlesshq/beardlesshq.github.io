# CLAUDE.md

## Project

beardless.io — site for beardless hq, a technology advisory and dark factory in Stockholm. The dark factory is a lights-out line of agents that ships our own ventures, shown in the ventures section. Deployed to GitHub Pages at beardless.io.

## Stack

- Astro, static output (`astro.config.mjs`). CSS is inlined into every page (`build.inlineStylesheets: 'always'`); shared tokens and base CSS live in `src/layouts/Base.astro`.
- The site must work fully with JavaScript off. One bundled module script (`src/scripts/consent.ts`) runs the cookie banner; its CSS is injected by the script, so no-JS visitors get neither. No inline scripts, no inline handlers (`npm run check:nojs` enforces this).
- Consent: vanilla-cookieconsent (MIT), categories necessary and analytics.
- Analytics: PostHog EU, project "beardless.io" (id 385379). posthog-js is dynamically imported only after analytics consent. Bare minimum: page views, page leaves and `venture_click` and `contact_click` events. No autocapture, recordings, surveys or flags.
- Cookies and storage are structured and start with `_bless`: the consent cookie is `_bless_consent`. PostHog keeps nothing in cookies (localStorage key `ph_bless`, cleared on withdrawal). Nothing is stored or sent before consent.
- Fonts: Familjen Grotesk 600 (brand/headings), IBM Plex Mono 400/500 (details, body, labels), self-hosted in `public/fonts/` (latin and latin-ext WOFF2 subsets from Google Fonts, `@font-face` in `src/layouts/Base.astro`, the heading and body latin files preloaded). Both SIL OFL 1.1, licences next to the files. No request leaves the site for fonts.
- GitHub Actions builds and deploys on push to main

## Design principles

- Source of truth: the "beardless" design system artifact (tokens, logo, components). Keep the site's CSS in step with it.
- Nordic minimalist, lights out. Edgy, not posh.
- All text lowercase. Brand is "beardless hq"; wordmark is "beardless." with the signal square as its full stop.
- Palette: natt #0a0a08 (ground), kol #131311 (surface), skiffer #262521 (rule), grus #5a5550 (strong rule, never text), tenn #8f8980 (muted text), snö #e8e4df (text), lav #c9f04c (signal).
- The signal colour has one meaning: something is on/live. One lit thing per view; never decorative.
- Rules, not boxes; square corners; no shadows or gradients. Typography and whitespace do the work.
- JS only as progressive enhancement; nothing may depend on it. HTMX is acceptable if interactivity is needed later.

## Key files

- `src/pages/index.astro` — homepage (hero, ventures, advisory, contact)
- `src/pages/404.astro` — 404 page, same visual language
- `src/layouts/Base.astro` — head (tokens, base CSS, Open Graph and Twitter share meta), header, footer
- `src/data/ventures.ts` — ventures shown in the ventures section (add one here to ship it). Links get UTM tags via `src/lib/venture-url.ts` and `ventureUtm` in `src/data/site.ts` (utm_content = card or footer)
- `src/data/advisory.ts` — advisory focus areas
- `src/data/site.ts` — title, description, email, company details, PostHog key and host
- `src/scripts/consent.ts`, `src/scripts/analytics.ts`, `src/styles/consent.css` — consent banner and PostHog
- `public/` — static files copied as-is: `CNAME`, `favicon.svg`, `og.png`, `apple-touch-icon.png`, `fonts/` (WOFF2 and OFL licences), `robots.txt`, `sitemap.xml` (hand-written: add any new indexable page to it), `brand/` logo SVGs
- `scripts/og.mjs` + `scripts/og/og.html` — renders the share image and touch icon with Playwright
- `.github/workflows/static.yml` — build and deploy; `validate.yml` — HTML validation and the no-inline-JS check

## Commands

- `npm run dev` — local dev server with live reload
- `npm run build` — production build to dist/
- `npm run check:nojs` — fail on any script that is not an `/_astro/` module or is inline
- `NODE_PATH=$(npm root -g) node scripts/og.mjs` — regenerate `public/og.png` and `public/apple-touch-icon.png`

## Rules

- Keep it minimal. Don't add complexity unless explicitly asked.
- dist/ is build output, gitignored. Never commit into it. public/ is source (static files).
- Always test with `npm run build` and `npm run check:nojs` before pushing.
- Any new cookie or storage key starts with `_bless` (third-party libraries that force their own prefix keep to localStorage).
- When changing templates, verify both desktop and mobile viewports.
