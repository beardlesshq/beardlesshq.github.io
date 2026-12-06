# CLAUDE.md

## Project

beardless.io — site for beardless hq, a technology advisory and dark factory in Stockholm. The dark factory is a lights-out line of agents that ships our own ventures, shown in the ventures section. Deployed to GitHub Pages at beardless.io.

## Stack

- Hugo static site generator (hugo.toml for config)
- Zero JavaScript. All CSS is inlined in the layout templates (shared tokens and base in `layouts/partials/head.html`).
- Fonts: Familjen Grotesk 600 (brand/headings), IBM Plex Mono 400/500 (details, body, labels) via Google Fonts. Both SIL OFL 1.1.
- GitHub Actions builds and deploys on push to main

## Design principles

- Source of truth: the "beardless" design system artifact (tokens, logo, components). Keep the site's CSS in step with it.
- Nordic minimalist, lights out. Edgy, not posh.
- All text lowercase. Brand is "beardless hq"; wordmark is "beardless." with the signal square as its full stop.
- Palette: natt #0a0a08 (ground), kol #131311 (surface), skiffer #262521 (rule), grus #5a5550 (strong rule, never text), tenn #8f8980 (muted text), snö #e8e4df (text), lav #c9f04c (signal).
- The signal colour has one meaning: something is on/live. One lit thing per view; never decorative.
- Rules, not boxes; square corners; no shadows or gradients. Typography and whitespace do the work.
- No JS unless absolutely necessary. HTMX is acceptable if interactivity is needed later.

## Key files

- `layouts/index.html` — homepage (hero, ventures, advisory, contact)
- `layouts/404.html` — 404 page, same visual language
- `layouts/partials/` — head (tokens + base CSS), header, footer
- `data/ventures.toml` — ventures shown in the ventures section (add one here to ship it). Links get UTM tags via `partials/venture-url.html` and `venture_utm` in hugo.toml (utm_content = card or footer)
- `data/advisory.toml` — advisory focus areas
- `static/brand/` — logo SVGs (mark and wordmark: dark, light, mono); `static/favicon.svg`
- `hugo.toml` — site config, params (description, email)
- `static/CNAME` — custom domain mapping
- `.github/workflows/static.yml` — build and deploy pipeline

## Commands

- `hugo server` — local dev server with live reload
- `hugo --minify` — production build to public/

## Rules

- Keep it minimal. Don't add complexity unless explicitly asked.
- public/ is build output, gitignored. Never commit into it.
- Always test with `hugo --minify` before pushing.
- When changing templates, verify both desktop and mobile viewports.
