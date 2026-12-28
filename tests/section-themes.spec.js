// Each section has its own colour and name (film.css + the BAR block from build-head.js).
// Hubs and themen/ get theirs on main only (build.js resets them on a branch), so this checks pages a branch keeps.
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');

const SECTIONS = [
  ['10g-green-scotland.html', 'School', 'rgb(255, 154, 74)', '10g-activities.html'],
  ['ielts-reading-true-false-not-given.html', 'IELTS', 'rgb(76, 201, 196)', 'ielts-activities.html'],
  ['uni-hedging-language.html', 'Academic', 'rgb(255, 221, 60)', 'uni-activities.html'],
  ['be-professional-emails.html', 'Business', 'rgb(154, 170, 255)', 'business-activities.html'],
];

for (const colorScheme of ['light', 'dark']) {
  test.describe(colorScheme, () => {
    test.use({ colorScheme, viewport: { width: 360, height: 740 } });
    for (const [file, name, colour, hub] of SECTIONS) {
      test(`${file} is ${name}`, async ({ page }) => {
        await page.goto('/' + file);
        const tab = page.locator('.sec-tab');
        await expect(tab).toHaveText(name);
        await expect(tab).toHaveAttribute('href', hub);
        await expect(tab).toHaveCSS('background-color', colour);
        await expect(page.locator('.welcome-hero')).toHaveCSS('background-color', colour);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
      });
    }
  });
}

test('a page in no section keeps a link back in its phone header', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/esl-articles.html');
  await expect(page.locator('.app-header .header-logo:visible').first()).toBeVisible();
});

test('the 404 page is styled at any depth', async ({ page }) => {
  await page.route('**/themen/nope.html', (r) => r.fulfill({ contentType: 'text/html', body: fs.readFileSync(path.join(ROOT, '404.html'), 'utf8') }));
  await page.goto('/themen/nope.html');
  await expect(page.locator('.site-header')).toHaveCSS('background-color', 'rgb(201, 211, 209)');
  expect(await page.locator('.bar .sec-link').evaluateAll((a) => a.map((x) => new URL(x.href).pathname)))
    .toEqual(['/', '/ielts-activities.html', '/uni-activities.html', '/business-activities.html']);
});

test('timed tests keep their own look; university and IELTS bars have no German', () => {
  const pages = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).map((f) => [f, fs.readFileSync(path.join(ROOT, f), 'utf8')]);
  const exams = pages.filter(([, h]) => /<script[^>]+src=["']exam\.js/.test(h));
  expect(exams.length).toBeGreaterThan(10);
  expect(exams.filter(([, h]) => h.includes('film.css')).map(([f]) => f)).toEqual([]);
  const bar = (h) => (h.match(/<!-- BAR:START[\s\S]*?BAR:END -->/) || [''])[0];
  expect(pages.filter(([f, h]) => /^(uni|ielts)-/.test(f) && /Für Eltern/.test(bar(h))).map(([f]) => f)).toEqual([]);
});
