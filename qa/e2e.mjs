// End-to-end QA against the local preview (npm run preview) or any base URL.
// Usage: node qa/e2e.mjs [baseUrl]
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';

const BASE = (process.argv[2] || 'http://localhost:4321').replace(/\/$/, '');
const OUT = new URL('./output/', import.meta.url).pathname;
fs.mkdirSync(OUT, { recursive: true });
const pages = ['/', '/projects/', '/journey/', '/skills/', '/about/', '/resume/', '/contact/',
  '/projects/cmos-full-adder-design/', '/projects/systolic-sram-bank-mapping/', '/projects/assce-rtl-to-gds/',
  '/projects/waferiq/', '/projects/opamp-agc-study/', '/404.html'];
const viewports = { desktop: { width: 1366, height: 900 }, mobile: { width: 375, height: 812 }, tablet: { width: 768, height: 1024 } };
const results = []; let failures = 0;
const fail = (m) => { failures++; results.push('FAIL ' + m); };
const ok = (m) => results.push('ok   ' + m);

const browser = await chromium.launch();
for (const [vpName, vp] of Object.entries(viewports)) {
  const ctx = await browser.newContext({ viewport: vp, isMobile: vpName === 'mobile', hasTouch: vpName !== 'desktop' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  for (const p of pages) {
    const res = await page.goto(BASE + p, { waitUntil: 'networkidle' });
    if (!res || (res.status() >= 400 && p !== '/404.html')) fail(`${vpName} ${p} HTTP ${res?.status()}`);
    // load every lazy image, then check none are broken
    await page.evaluate(async () => { for (const i of document.images) { i.loading = 'eager'; } window.scrollTo(0, document.body.scrollHeight); });
    await page.waitForTimeout(400);
    const broken = await page.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src));
    broken.length ? fail(`${vpName} ${p} broken images ${broken}`) : null;
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    overflow > 1 ? fail(`${vpName} ${p} horizontal overflow ${overflow}px`) : null;
    const h1 = await page.locator('h1').count();
    h1 !== 1 ? fail(`${vpName} ${p} has ${h1} h1`) : null;
    const missingAlt = await page.evaluate(() => [...document.images].filter((i) => !i.hasAttribute('alt')).length);
    missingAlt ? fail(`${vpName} ${p} ${missingAlt} images without alt`) : null;
    if (vpName === 'desktop') {
      const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice']).analyze();
      axe.violations.length
        ? fail(`axe ${p}: ${axe.violations.map((v) => `${v.id}(${v.nodes.length})`).join(', ')}`)
        : ok(`axe ${p}: no violations`);
    }
    if (['/', '/projects/', '/projects/assce-rtl-to-gds/', '/journey/', '/resume/', '/skills/', '/about/', '/projects/cmos-full-adder-design/'].includes(p)) {
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
        await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
        window.scrollTo(0, 0);
      });
      const name = (p === '/' ? 'home' : p.replace(/\//g, '_').replace(/^_|_$/g, ''));
      await page.screenshot({ path: `${OUT}${vpName}-${name}.png`, fullPage: true });
    }
  }
  errors.length ? fail(`${vpName} console/page errors: ${[...new Set(errors)].join(' | ')}`) : ok(`${vpName}: no console errors on ${pages.length} pages`);

  // Navigation
  await page.goto(BASE + '/');
  if (vpName === 'mobile') {
    await page.click('.menu-btn');
    (await page.isVisible('#site-nav')) ? ok('mobile menu opens') : fail('mobile menu does not open');
    await page.keyboard.press('Escape');
    (await page.isVisible('#site-nav')) ? fail('mobile menu does not close on Escape') : ok('mobile menu closes on Escape');
    await page.click('.menu-btn');
  }
  await page.click('#site-nav a[href$="/projects/"]');
  page.url().endsWith('/projects/') ? ok(`${vpName} nav → projects`) : fail(`${vpName} nav to projects`);

  // Filters
  const total = await page.locator('.list .entry').count();
  for (const f of ['vlsi', 'digital', 'hardware', 'software']) {
    const btn = page.locator(`.filters button[data-filter="${f}"]`);
    if (!(await btn.count())) continue;
    await btn.click();
    const visible = await page.locator('.list .entry:not([hidden])').count();
    const expected = await page.evaluate((f) => [...document.querySelectorAll('.list .entry')].filter((e) => e.dataset.categories.split(' ').includes(f)).length, f);
    visible === expected && visible > 0 && (await btn.getAttribute('aria-pressed')) === 'true'
      ? ok(`${vpName} filter ${f}: ${visible}/${total}`) : fail(`${vpName} filter ${f}: visible ${visible} expected ${expected}`);
  }
  await page.click('.filters button[data-filter="all"]');
  (await page.locator('.list .entry:not([hidden])').count()) === total ? ok(`${vpName} filter all restores ${total}`) : fail('filter all');

  // Lightbox (keyboard)
  await page.goto(BASE + '/projects/cmos-full-adder-design/');
  await page.locator('.case-body img').first().focus();
  await page.keyboard.press('Enter');
  (await page.locator('dialog.lightbox[open]').count()) ? ok(`${vpName} lightbox opens with Enter`) : fail('lightbox open');
  await page.keyboard.press('Escape');
  (await page.locator('dialog.lightbox[open]').count()) ? fail('lightbox close') : ok(`${vpName} lightbox closes with Escape`);
  await ctx.close();
}

// Resume downloads
const ctx = await browser.newContext({ acceptDownloads: true });
const page = await ctx.newPage();
await page.goto(BASE + '/resume/');
for (const link of await page.locator('a[download]').all()) {
  const href = await link.getAttribute('href');
  const [dl] = await Promise.all([page.waitForEvent('download'), link.click()]);
  const path = await dl.path(); const buf = fs.readFileSync(path);
  buf.subarray(0, 5).toString() === '%PDF-' && buf.length > 10000 ? ok(`download ${href} (${buf.length} bytes, valid PDF)`) : fail(`download ${href}`);
}
await browser.close();
fs.writeFileSync(`${OUT}e2e-report.txt`, results.join('\n') + `\n\nfailures: ${failures}\n`);
console.log(results.join('\n') + `\n\nfailures: ${failures}`);
process.exit(failures ? 1 : 0);
