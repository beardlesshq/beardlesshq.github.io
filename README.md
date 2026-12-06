# beardless.io

Site for beardless hq: technology advisory and dark factory, Stockholm, Sweden.

## Stack

- [Astro](https://astro.build/), static output, CSS inlined into each page
- Works without JavaScript. The one bundled script runs the cookie banner and, only after opt-in, PostHog
- Consent: [vanilla-cookieconsent](https://github.com/orestbida/cookieconsent) (MIT)
- Analytics: PostHog EU, project "beardless.io", loaded only after consent
- GitHub Pages + GitHub Actions for deployment
- Google Fonts: Familjen Grotesk 600, IBM Plex Mono 400/500

## Development

```
npm install
npm run dev        # http://localhost:4321
npm run build      # production build to dist/
npm run check:nojs # only /_astro/ module scripts, nothing inline
```

Node 22.23.4 or newer.

## Deploy

Push to `main`. GitHub Actions builds with Astro and deploys `dist/` to GitHub Pages.

## Structure

```
astro.config.mjs
src/
  layouts/Base.astro   # head (tokens, base CSS, share meta), header, footer
  pages/index.astro    # hero, ventures, advisory, contact
  pages/404.astro
  data/site.ts         # title, description, company, utm, posthog
  data/ventures.ts     # ventures section (add one here to ship it)
  data/advisory.ts     # advisory focus areas
  lib/venture-url.ts   # utm tags on venture links
  scripts/consent.ts   # cookie banner, starts/stops analytics
  scripts/analytics.ts # posthog, imported only after consent
  styles/consent.css   # banner themed with the beardless tokens
public/
  CNAME, favicon.svg, og.png, apple-touch-icon.png, brand/, robots.txt, humans.txt
scripts/
  og.mjs, og/og.html   # renders og.png and apple-touch-icon.png
  check-nojs.mjs
```

Regenerate the share image after changing `scripts/og/og.html`:

```
NODE_PATH=$(npm root -g) node scripts/og.mjs
```
