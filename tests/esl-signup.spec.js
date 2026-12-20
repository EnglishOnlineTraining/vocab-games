// E2E: esl-* pages carry exactly one signup path, the double opt-in MailerLite form (no checkbox, no API join).
const { test, expect } = require('@playwright/test');
const pages = ['articles', 'countable-uncountable', 'participle-clauses', 'present-simple-continuous', 'pronouns', 'question-formation'];
for (const p of pages) {
  test(`esl-${p} has one MailerLite signup form`, async ({ page }) => {
    await page.goto(`esl-${p}.html`);
    await expect(page.locator('.eol-signup form[action*="206105745812358613/subscribe"]')).toHaveCount(1);
    await expect(page.locator('input[name="fields[freebie]"][value="esl"]')).toHaveCount(1);
    await expect(page.locator('#inp-fb-newsletter')).toHaveCount(0);
    // The signup sits after the Submit card, so students see it once they are done (Shaun, 2026-12-20).
    const after = await page.evaluate(() => !!(document.getElementById('submit-btn').compareDocumentPosition(
      document.querySelector('.eol-signup')) & Node.DOCUMENT_POSITION_FOLLOWING));
    expect(after).toBe(true);
  });
}
