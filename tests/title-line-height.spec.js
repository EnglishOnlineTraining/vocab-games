// @ts-check
const { test, expect } = require('@playwright/test');

// German titles: at a line height of 1.04 the dots of "Ü" ran into the "g" above (2027-01-01).
test.use({ viewport: { width: 390, height: 844 } });
for (const [file, sel] of [['themen/if-saetze', 'main.wrap > h1'], ['7g-activities', '.site-header h1'], ['gr-if-saetze', '.welcome-hero h1']]) {
  test(`${file}: title lines are at least 1.15 apart`, async ({ page }) => {
    await page.goto(`/${file}.html`);
    const ratio = await page.locator(sel).evaluate((e) => { const s = getComputedStyle(e); return parseFloat(s.lineHeight) / parseFloat(s.fontSize); });
    expect(ratio).toBeGreaterThanOrEqual(1.149);
  });
}
