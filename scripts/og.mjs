// Renders from scripts/og/og.html and the mark:
//   public/og.png                        1200x630  share image (open graph, twitter)
//   public/apple-touch-icon.png          180x180   touch icon
//   public/brand/beardless-avatar.png    1024x1024 github org and social avatars
//   public/brand/github-social-preview.png 1280x640 repository social preview
//   public/brand/social-portrait.png     1080x1350 feed image (linkedin, instagram)
// Run when the headline or brand changes: node scripts/og.mjs (needs playwright).
import { createRequire } from 'node:module';
// playwright is not a dependency: use a global install (npm i -g playwright)
const { chromium } = createRequire(import.meta.url)('playwright');
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const browser = await chromium.launch();

const og = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await og.goto(`file://${root}scripts/og/og.html`, { waitUntil: 'networkidle' });
await og.evaluate(() => document.fonts.ready);
await og.screenshot({ path: `${root}public/og.png` });

const gh = await browser.newPage({ viewport: { width: 1280, height: 640 }, deviceScaleFactor: 1 });
await gh.goto(`file://${root}scripts/og/og.html`, { waitUntil: 'networkidle' });
await gh.evaluate(() => document.fonts.ready);
await gh.screenshot({ path: `${root}public/brand/github-social-preview.png` });

const feed = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
await feed.goto(`file://${root}scripts/og/og.html`, { waitUntil: 'networkidle' });
await feed.evaluate(() => document.fonts.ready);
await feed.screenshot({ path: `${root}public/brand/social-portrait.png` });

const markSvg = readFileSync(`${root}public/brand/beardless-mark-dark.svg`, 'utf8');
// the mark on natt, at 71% of the tile (clear space survives a rounded crop)
async function tile(size, path) {
  const m = Math.round(size * 0.711);
  const page = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
  await page.setContent(
    `<body style="margin:0;width:${size}px;height:${size}px;background:#0a0a08;display:grid;place-items:center">` +
      markSvg.replace('width="64" height="64"', `width="${m}" height="${m}"`) + '</body>',
  );
  await page.screenshot({ path });
}
await tile(180, `${root}public/apple-touch-icon.png`);
await tile(1024, `${root}public/brand/beardless-avatar.png`);

await browser.close();
console.log('wrote og.png, apple-touch-icon.png, brand/beardless-avatar.png, brand/github-social-preview.png, brand/social-portrait.png');
