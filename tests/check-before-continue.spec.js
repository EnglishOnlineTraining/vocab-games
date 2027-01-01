// @ts-check
const { test, expect } = require('@playwright/test');

// "Continue" was the strongest button before anything was checked (2027-01-01).
// Until the answers are checked it is an outline; afterwards it is the filled main button.
const CLEAR = 'rgba(0, 0, 0, 0)';
for (const file of ['7g-present-perfect-1', '10c-canada-sport-hobbies']) {
  test(`${file}: Check is the main button, then Continue`, async ({ page }) => {
    await page.goto(`/${file}.html`);
    await page.evaluate(() => { document.querySelectorAll('.step').forEach((s) => s.classList.toggle('active', s.id === 'step-1')); });
    const step = page.locator('#step-1');
    const next = step.locator('.btn[onclick^="nextStep"]');
    await expect(next).toHaveCSS('background-color', CLEAR);
    await expect(step.locator('.btn[onclick^="checkEx"]')).not.toHaveCSS('background-color', CLEAR);
    for (const s of await step.locator('select').all()) await s.selectOption({ index: 1 });
    await step.locator('.btn[onclick^="checkEx"]').click();
    await expect(next).not.toHaveCSS('background-color', CLEAR);
  });
}
