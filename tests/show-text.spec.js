// @ts-check
const { test, expect } = require('@playwright/test');

// On 127 pages a long text scrolled away while the student answered questions about it (2027-01-01).
const open = async (page, file, step) => {
  await page.goto(`/${file}.html`);
  await page.evaluate((n) => { document.getElementById('eol-consent')?.remove(); /** @type {any} */ (window).showStep(n); }, step);
  await page.waitForTimeout(700);   // showStep scrolls smoothly to the top
};
for (const [name, size] of /** @type {[string, {width: number, height: number}][]} */ ([['phone', { width: 390, height: 780 }], ['computer', { width: 1280, height: 800 }]])) {
  test(`the text opens above the question and closes again (${name})`, async ({ page }) => {
    await page.setViewportSize(size);
    await open(page, '9g-great-barrier-reef', 1);
    const btn = page.locator('#step-1 .show-text-btn'), panel = page.locator('#step-1 .show-text');
    await expect(btn).toBeHidden();   // the text itself is in view
    const field = page.locator('#step-1').locator('input, textarea').nth(2);
    await field.evaluate((e) => window.scrollTo({ top: e.getBoundingClientRect().top + scrollY - 200, behavior: 'instant' }));
    await expect(btn).toBeVisible();
    const y = await page.evaluate(() => scrollY);
    await btn.click();
    await expect(panel).toContainText('The Great Barrier Reef stretches');
    await expect(field).toBeInViewport({ ratio: 1 });
    await field.fill('I can write while I read.');   // the question stays usable under the text
    await panel.getByRole('button', { name: 'Hide the text' }).click();
    await expect(panel).toBeHidden();
    expect(await page.evaluate(() => scrollY)).toBe(y);
    await btn.click();
    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
    await expect(btn).toBeFocused();
  });
}
test('the text is at hand when it was on the step before', async ({ page }) => {
  await open(page, '9c-plastic-pollution', 2);
  await page.locator('#step-2 .show-text-btn').click();
  await expect(page.locator('#step-2 .show-text')).toContainText('plastic waste');
  await expect(page.locator('#step-2 .listen-text')).toHaveCount(0);
});
test('no button in the full IELTS practice test', async ({ page }) => {
  await open(page, 'ielts-reading-practice-test', 1);
  await expect(page.locator('.show-text-btn')).toHaveCount(0);
});
