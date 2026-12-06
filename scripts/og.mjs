// Renders the share image (public/og.png, 1200x630) and the touch icon
// (public/apple-touch-icon.png, 180x180) from scripts/og/og.html and the mark.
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

const mark = readFileSync(`${root}public/brand/beardless-mark-dark.svg`, 'utf8').replace(
  'width="64" height="64"',
  'width="128" height="128"',
);
const icon = await browser.newPage({ viewport: { width: 180, height: 180 }, deviceScaleFactor: 1 });
await icon.setContent(
  `<body style="margin:0;width:180px;height:180px;background:#0a0a08;display:grid;place-items:center">${mark}</body>`,
);
await icon.screenshot({ path: `${root}public/apple-touch-icon.png` });

await browser.close();
console.log('wrote public/og.png and public/apple-touch-icon.png');
