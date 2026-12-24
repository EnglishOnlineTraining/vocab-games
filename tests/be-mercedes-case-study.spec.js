// E2E for be-mercedes-change-turnaround: every step, the score, the payload and phone width.
// Artifact: test-results/be-mercedes-results.png (results screen with one wrong answer).
const { test, expect } = require('@playwright/test');

const STORY = 'word '.repeat(65).trim();

test('be-mercedes: full run scores 22 of 23, sends the answers and fits a phone', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/be-mercedes-change-turnaround.html');
  await page.fill('#inp-name', 'Test Learner');
  await page.fill('#inp-class', 'BE-1');
  await page.click('button[onclick="startExercises()"]');

  for (const [ex, n] of [['exA', 1], ['exB', 2], ['exC', 3], ['exD', 4]]) {
    await expect(page.locator('#step-' + n)).toHaveClass(/active/);
    const gaps = await page.evaluate((x) => Object.entries(EXPLAIN[x].gaps).map(([k, v]) => [k, v.correct]), ex);
    for (const [k, correct] of gaps) {
      const wrong = ex === 'exA' && k === 'g1';
      await page.selectOption(`#${ex}-${k}`, wrong ? 'True' : correct);
    }
    await page.locator(`#step-${n} button:has-text("Check")`).click();
    await expect(page.locator(`#step${n}-fb`)).toContainText(ex === 'exA' ? '4 / 5 correct' : `All ${gaps.length} correct`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.click(`button[onclick="nextStep(${n})"]`);
  }

  await page.fill('#exE-story', STORY);
  await expect(page.locator('#exE-count')).toContainText('65 words ✓');
  await page.click('button[onclick="nextStep(5)"]');
  await expect(page.locator('#step-6')).toHaveClass(/active/);
  await expect(page.locator('#step-6')).toContainText('The text names batteries and alternators');
  await page.screenshot({ path: 'test-results/be-mercedes-results.png', fullPage: true });

  const p = await page.evaluate(() => buildPayload());
  expect(p.unit).toBe('be-mercedes-change-turnaround');
  expect(p.score).toBe('22 / 23');
  expect(p.exE.story).toBe(STORY);
  expect(errors).toEqual([]);
});
