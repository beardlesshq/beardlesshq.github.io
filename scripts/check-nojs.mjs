// the site must work without JavaScript. the only script allowed is astro's
// bundled module (consent banner, analytics after opt-in). no inline scripts.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = 'dist';
const pages = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html')) pages.push(p);
  }
})(root);

let bad = 0;
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  for (const [tag] of html.matchAll(/<script\b[^>]*>/g)) {
    const ok = /type="module"/.test(tag) && /src="\/_astro\/[^"]+\.js"/.test(tag);
    if (!ok) {
      console.error(`${page}: unexpected script: ${tag}`);
      bad++;
    }
  }
  if (/<script\b[^>]*>[^<]+<\/script>/.test(html)) {
    console.error(`${page}: inline script content`);
    bad++;
  }
  if (/\son[a-z]+="/i.test(html)) {
    console.error(`${page}: inline event handler`);
    bad++;
  }
}
if (bad) process.exit(1);
console.log(`ok: ${pages.length} pages, only /_astro/ module scripts`);
