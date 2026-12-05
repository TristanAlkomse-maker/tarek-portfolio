// Accessibility smoke test with axe-core (WCAG 2.1 A/AA) on key routes, both themes.
// Usage: server on :3100, then node scripts/a11y.mjs
import { chromium } from 'playwright-core';
import { readFile } from 'node:fs/promises';

const BASE = process.env.QA_BASE ?? 'http://localhost:3100';
const axe = await readFile(new URL('../node_modules/axe-core/axe.min.js', import.meta.url), 'utf8');
const routes = ['/en', '/ar', '/en/projects', '/ar/projects', '/en/projects/tawsil', '/ar/projects/optical-store-erp'];
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
let total = 0;
for (const theme of ['dark', 'light']) {
  for (const route of routes) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    await ctx.addInitScript((t) => localStorage.setItem('tm-theme', t), theme);
    const page = await ctx.newPage();
    await page.goto(BASE + route, { waitUntil: 'load' });
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 50)); }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(400);
    await page.addScriptTag({ content: axe });
    const res = await page.evaluate(() => window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] } }));
    for (const v of res.violations) {
      total++;
      console.log(`[${theme}] ${route}: ${v.id} (${v.impact}) x${v.nodes.length}: ${v.help}`);
      for (const n of v.nodes.slice(0, 3)) console.log('    ', n.target.join(' '), n.any[0]?.message ?? '');
    }
    await ctx.close();
  }
}
await browser.close();
console.log(total ? `\n${total} violation groups` : 'No axe violations.');
