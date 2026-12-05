// Visual QA: full-page screenshots of key routes, two widths, both themes, into qa/.
// Usage: npm run build && npm start  (port 3100), then: node scripts/qa-shots.mjs [filter]
import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';

const BASE = process.env.QA_BASE ?? 'http://localhost:3100';
const OUT = process.env.QA_OUT ?? 'qa';
const filter = process.argv[2];

const routes = ['/en', '/ar', '/en/projects', '/ar/projects/tawsil', '/en/projects/optical-store-erp', '/en/projects/login-ui', '/ar/projects/amar-cars', '/en/projects/barber-co-app'];
const widths = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
];
const themes = ['dark', 'light'];

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const problems = [];

for (const route of routes) {
  for (const w of widths) {
    for (const theme of themes) {
      const file = `${OUT}/${route.slice(1).replaceAll('/', '_')}__${w.name}__${theme}.png`;
      if (filter && !file.includes(filter)) continue;
      const ctx = await browser.newContext({ viewport: { width: w.width, height: w.height }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
      await ctx.addInitScript((t) => localStorage.setItem('tm-theme', t), theme);
      const page = await ctx.newPage();
      page.on('console', (m) => m.type() === 'error' && problems.push(`${route} ${w.name} ${theme}: console error: ${m.text()}`));
      page.on('response', (r) => r.status() >= 400 && problems.push(`${route} ${w.name} ${theme}: HTTP ${r.status()} ${r.url()}`));
      page.on('pageerror', (e) => problems.push(`${route} ${w.name} ${theme}: page error: ${e.message}`));
      await page.goto(BASE + route, { waitUntil: 'load' });
      await page.waitForTimeout(800);
      // Scroll through the page so lazy images and in-view reveals load.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 500) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 140));
        }
        window.scrollTo(0, 0);
      });
      // Wait for every <img> to finish loading before capturing.
      await page.evaluate(() =>
        Promise.race([
          Promise.all(Array.from(document.images).map((img) => (img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; })))),
          new Promise((r) => setTimeout(r, 6000)),
        ]),
      );
      await page.waitForTimeout(600);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (overflow > 0) problems.push(`${route} ${w.name} ${theme}: horizontal overflow ${overflow}px`);
      await page.screenshot({ path: file, fullPage: true });
      console.log('saved', file);
      await ctx.close();
    }
  }
}

await browser.close();
if (problems.length) {
  console.log('\nPROBLEMS:\n' + problems.join('\n'));
} else {
  console.log('\nNo console errors or horizontal overflow detected.');
}
