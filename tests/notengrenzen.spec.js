// E2E: the teacher tool notengrenzen.html shows the right ranges, stops at the ends of the
// table, rejects other input, and installs as itself (not as the exercise index).
const { test, expect } = require('@playwright/test');

test('notengrenzen: ranges, limits, bad input and home-screen manifest', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/notengrenzen.html');
  const points = page.locator('#rows td'), max = page.locator('#max');

  await expect(points).toHaveText(['58–60', '48–57', '36–47', '27–35', '10–26', '0–9']);
  await page.click('[data-by="-1"]');
  await expect(max).toHaveValue('59');
  await expect(points).toHaveText(['57–59', '48–56', '36–47', '27–35', '10–26', '0–9']);

  await max.fill('10');
  await expect(points).toHaveText(['10', '8–9', '6–7', '5', '2–4', '0–1']);
  await expect(page.locator('[data-by="-1"]')).toBeDisabled();
  await max.fill('95');
  await page.click('[data-by="10"]');
  await expect(max).toHaveValue('100');
  await expect(points).toHaveText(['96–100', '80–95', '60–79', '45–59', '16–44', '0–15']);

  for (const bad of ['9', '101', '45.5']) {
    await max.fill(bad);
    await expect(page.locator('#error')).toContainText('10 bis 100');
    await expect(page.locator('#result')).toBeHidden();
  }

  const href = await page.locator('link[rel="manifest"]').getAttribute('href');
  expect((await (await page.request.get('/' + href)).json()).start_url).toBe('notengrenzen.html');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  expect(errors).toEqual([]);
});
