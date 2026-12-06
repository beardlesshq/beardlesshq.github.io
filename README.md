# beardless.io

Site for beardless hq: technology advisory and dark factory, Stockholm, Sweden.

## Stack

- [Hugo](https://gohugo.io/) — static site generator
- Zero JavaScript, inline CSS
- GitHub Pages + GitHub Actions for deployment
- Google Fonts: Familjen Grotesk 600, IBM Plex Mono 400/500

## Development

```
hugo server
```

Open http://localhost:1313

## Deploy

Push to `main`. GitHub Actions builds with Hugo and deploys to GitHub Pages automatically.

## Structure

```
hugo.toml          # Site config
layouts/
  index.html       # Homepage template
  404.html         # 404 page
  partials/        # head (tokens, base CSS), header, footer
data/
  ventures.toml    # Ventures section
  advisory.toml    # Advisory focus areas
content/
  _index.md        # Homepage content
static/
  CNAME            # Custom domain
  brand/           # Logo SVGs
  favicon.svg
  robots.txt
  humans.txt
```
