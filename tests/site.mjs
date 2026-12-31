// Opens every built page at desktop and phone size and fails on errors, broken links,
// sideways scrolling or accessibility violations. Run after `npm run build`.
import { chromium } from 'playwright-core';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import { createRequire } from 'node:module';

const root = join(import.meta.dirname, '..', 'out');
const axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain', '.xml': 'text/xml' };
const problems = [];

const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = join(root, path.endsWith('/') ? `${path}index.html` : path);
  if (!file.startsWith(root) || !existsSync(file) || statSync(file).isDirectory()) {
    res.writeHead(404, { 'content-type': 'text/html' });
    return res.end(readFileSync(join(root, '404.html')));
  }
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise((ready) => server.listen(0, ready));
const base = `http://localhost:${server.address().port}`;

const cases = readdirSync(join(root, 'projects')).filter((d) => existsSync(join(root, 'projects', d, 'index.html')));
const site = 'https://iooanalytics.com';
const sitemap = readFileSync(join(root, 'sitemap.xml'), 'utf8');
const pages = ['/', '/about/', '/resume/', '/projects/', '/contact/', '/forecasts/', ...cases.map((d) => `/projects/${d}/`)];
const links = new Set();
const titles = new Set();

/** Search engines need one canonical address and a unique title per page. The policy must stop injected scripts. */
async function checkHead(page, path, report) {
  const head = await page.evaluate(() => ({
    title: document.title,
    description: document.querySelector('meta[name=description]')?.content,
    canonical: [...document.querySelectorAll('link[rel=canonical]')].map((l) => l.href),
    robots: document.querySelector('meta[name=robots]')?.content ?? '',
    data: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent),
    policy: document.querySelector('meta[http-equiv=Content-Security-Policy]')?.content ?? '',
  }));
  if (titles.has(head.title)) report(`title "${head.title}" is used twice`);
  titles.add(head.title);
  if (!head.description) report('no description');
  if (head.canonical.join() !== site + path) report(`canonical is ${head.canonical.join() || 'missing'}`);
  if (/noindex/.test(head.robots)) report('page is hidden from search engines');
  if (!sitemap.includes(`<loc>${site}${path}</loc>`)) report('page is missing from sitemap.xml');
  head.data.forEach((d) => JSON.parse(d));
  if (!/script-src 'self' 'sha256-/.test(head.policy)) report('no security policy');
}
mkdirSync('test-results', { recursive: true });

const browser = await chromium.launch({ channel: 'chrome' });
for (const [size, width, height] of [['desktop', 1440, 900], ['laptop', 1120, 800], ['tablet', 820, 1100], ['phone', 375, 812]]) {
  const page = await browser.newPage({ viewport: { width, height } });
  let current = '';
  const report = (text) => problems.push(`${size} ${current}: ${text}`);
  page.on('console', (m) => m.type() === 'error' && report(m.text()));
  page.on('pageerror', (e) => report(e.message));
  page.on('response', (r) => r.status() >= 400 && report(`${r.status()} ${r.url()}`));
  for (current of pages) {
    await page.goto(base + current, { waitUntil: 'networkidle' });
    if (size === 'desktop') await checkHead(page, current, report);
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 300) {
        scrollTo({ top: y, behavior: 'instant' });
        await new Promise((r) => setTimeout(r, 80));
      }
      scrollTo({ top: 0, behavior: 'instant' });
    });
    await page.waitForTimeout(1300);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (overflow > 0) report(`page is ${overflow}px too wide`);
    await page.evaluate(axe);
    const violations = await page.evaluate(() => window.axe.run({ runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'] }).then((r) => r.violations.map((v) => `${v.id} at ${v.nodes.map((n) => n.target).join(', ')}`)));
    violations.forEach(report);
    for (const href of await page.$$eval('a[href]', (a) => a.map((x) => x.href))) if (href.startsWith(base)) links.add(href.split('#')[0]);
    await page.screenshot({ path: `test-results/${size}${current.replaceAll('/', '_')}.png`, fullPage: true });
  }
  await page.close();
}
for (const link of links) {
  const { status } = await fetch(link);
  if (status !== 200) problems.push(`broken link ${link} (${status})`);
}
const page = await browser.newPage();
await page.goto(`${base}/projects/`, { waitUntil: 'networkidle' });
const before = await page.textContent('.count');
await page.click('.tabs button:has-text("Forecasting")');
if (before === (await page.textContent('.count'))) problems.push('project filter does not change the count');
await page.goto(base, { waitUntil: 'networkidle' });
await page.click('[role=tab]:nth-child(2)');
await page.keyboard.press('ArrowRight');
if (!(await page.getAttribute('[role=tab]:nth-child(3)', 'aria-selected').then((v) => v === 'true'))) problems.push('dashboard tabs ignore the arrow keys');

await page.goto(`${base}/forecasts/`, { waitUntil: 'networkidle' });
await page.click('.first-version summary');
const firstStock = await page.textContent('.first-version [aria-live] .stats');
await page.click('.first-version .tabs button:nth-child(2)');
if (firstStock === (await page.textContent('.first-version [aria-live] .stats'))) problems.push('choosing a stock does not change the figures');
await page.focus('#returns-chart .plot');
if (!(await page.isVisible('.tooltip'))) problems.push('the forecast chart does not show values on keyboard focus');
await page.locator('#returns-chart').screenshot({ path: 'test-results/forecast-tooltip.png' });
if (await page.locator('#calendar').count()) {
  const cash = await page.textContent('#accounts .stats');
  await page.click('#accounts .tabs button:nth-child(2)');
  if (cash === (await page.textContent('#accounts .stats'))) problems.push('choosing an account does not change the figures');
  if (await page.isEnabled('.calendar-bar button:first-child')) {
    const month = await page.textContent('.calendar-bar p');
    await page.click('.calendar-bar button:first-child');
    if (month === (await page.textContent('.calendar-bar p'))) problems.push('the calendar does not change month');
  }
}

await page.setViewportSize({ width: 375, height: 812 });
await page.click('.profile-toggle');
if (!(await page.isVisible('#profile-more'))) problems.push('the phone contact button does not open the details');

// Last, because the blocked script logs an error on purpose.
const ran = await page.evaluate(() => {
  const s = document.createElement('script');
  s.textContent = 'window.injected = true';
  document.head.append(s);
  return window.injected === true;
});
if (ran) problems.push('the security policy lets an injected script run');
if (/^Disallow: \/\s*$/m.test(readFileSync(join(root, 'robots.txt'), 'utf8'))) problems.push('robots.txt blocks the whole site');

await browser.close();
server.close();
console.log(`${pages.length} pages at 4 sizes, ${links.size} internal links`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('All checks passed');
