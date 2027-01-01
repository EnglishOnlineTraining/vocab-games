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

// The word list must be visible while typing, with the keyboard open. Pages with a word bank and typed gaps.
for (const [file, step, gap] of [
  ['be-meetings-schedules', 1, 'exA-q7'],
  ['be-meetings-schedules', 1, 'exA-q12'],
  ['9g-australia-two-objects-passive', 3, 'exC-g3'],
  ['uni-building-relationships', 3, 'exC3b'],
  ['uni-project-management', 4, 'exD-w5'],
]) {
  test(`${file} ${gap}: word bank is next to the gap while typing`, async ({ page }) => {
    await page.goto(`/${file}.html`);
    await page.evaluate((i) => { /** @type {any} */ (window).showStep(i); }, step);
    await page.waitForTimeout(400);   // showStep scrolls smoothly to the top
    const input = page.locator(`#${gap}`);
    await input.focus();
    await page.setViewportSize({ width: 390, height: 440 });   // the keyboard opens
    const near = page.locator('.word-bank-near');
    await expect(near).toHaveCount(1);
    await expect(near).toBeInViewport({ ratio: 1 });
    await expect(input).toBeInViewport({ ratio: 1 });
    await input.pressSequentially('word');
    await expect(input).toHaveValue('word');
  });
}

test('no copied word bank on a desktop screen', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/be-meetings-schedules.html');
  await page.evaluate(() => { /** @type {any} */ (window).showStep(1); });
  await page.locator('#exA-q7').focus();
  await expect(page.locator('.word-bank-near')).toHaveCount(0);
});
