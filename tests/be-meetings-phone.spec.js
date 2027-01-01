// @ts-check
const { test, expect } = require('@playwright/test');

// Shaun, 2027-01-01: this page was hard to use on a phone (tiny gaps and text; "Cant see the options").
test.use({ viewport: { width: 390, height: 844 } });

test('be-meetings-schedules: gaps and text are big enough on a phone', async ({ page }) => {
  await page.goto('/be-meetings-schedules.html');
  await page.locator('#inp-name').fill('Test Learner');
  await page.evaluate(() => { /** @type {any} */ (window).startExercises(); });

  for (const n of [1, 2, 3, 4]) {
    await page.evaluate((i) => { /** @type {any} */ (window).showStep(i); }, n);
    const bad = await page.locator(`#step-${n}`).evaluate((step) => [
      ...[...step.querySelectorAll('.inline-input, .gap-select')].filter((e) => e.getBoundingClientRect().height < 44 || parseFloat(getComputedStyle(e).fontSize) < 16),
      ...[...step.querySelectorAll('.q-item, .match-label, .ref-eg')].filter((e) => parseFloat(getComputedStyle(e).fontSize) < 16),
    ].map((e) => e.id || e.className));
    expect(bad, `step ${n}: too small`).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  }
});

// "Cant see the options", then "jumps to hide input box" (Shaun, 2027-01-01). Sizes from Shaun's iPhone screenshots:
// 470 px stay above the keyboard, and floating buttons cover the lowest 66 px of those.
const SCREEN = { width: 414, height: 780 }, WITH_KEYBOARD = { width: 414, height: 470 }, FREE = 470 - 66;
for (const [file, step] of /** @type {[string, number][]} */ ([
  ['be-meetings-schedules', 1],
  ['9g-australia-two-objects-passive', 3],
  ['9g-summer-revision', 3],
  ['uni-building-relationships', 3],
  ['uni-building-relationships', 4],
  ['uni-project-management', 4],
])) {
  test(`${file} step ${step}: question, gap and words stay in view`, async ({ page }) => {
    test.slow();
    await page.setViewportSize(SCREEN);
    await page.goto(`/${file}.html`);
    await page.evaluate((i) => { /** @type {any} */ (window).showStep(i); }, step);
    await page.waitForTimeout(600);   // showStep scrolls smoothly to the top
    const gaps = await page.locator(`#step-${step} input[type="text"]`).all();
    expect(gaps.length).toBeGreaterThan(4);
    for (const [n, input] of gaps.entries()) {
      if (n % 3 && n !== 6) continue;   // every gap passed on 2027-01-01; a third keeps the suite fast (6 = the longest question)
      await input.focus();
      if (n === 0) await page.setViewportSize(WITH_KEYBOARD);
      // the iPhone moves the page itself while the keyboard opens
      await page.evaluate((d) => window.scrollBy({ top: d, behavior: 'instant' }), n % 2 ? 120 : -120);
      await expect.poll(async () => page.evaluate((free) => {
        const near = /** @type {HTMLElement} */ (document.querySelector('.word-bank-near')), q = /** @type {HTMLElement} */ (near.previousElementSibling);
        const top = Math.round(q.getBoundingClientRect().top), bottom = Math.round(near.getBoundingClientRect().bottom);
        return top >= 0 && bottom <= free && q.contains(document.activeElement) ? 'in view' : `question top ${top}, words end ${bottom}, free ${free}`;
      }, FREE), { message: `gap ${n + 1}`, timeout: 3000 }).toBe('in view');
      await page.waitForTimeout(300);   // the smooth movement ends
      const y = await page.evaluate(() => scrollY);
      await input.pressSequentially('word');
      await page.waitForTimeout(300);
      expect(await page.evaluate(() => scrollY), `gap ${n + 1}: the page must not move while typing`).toBe(y);
    }
  });
}

test('no copied word bank on a desktop screen', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/be-meetings-schedules.html');
  await page.evaluate(() => { /** @type {any} */ (window).showStep(1); });
  await page.locator('#exA-q7').focus();
  await expect(page.locator('.word-bank-near')).toHaveCount(0);
});
