// @ts-check
const { test, expect } = require('@playwright/test');

// Eight buttons and a long text pushed the first exercise to 1,941px on a phone (2027-01-01).
test.use({ viewport: { width: 390, height: 844 } });
test('the Business page shows its exercises before the extra links and the long text', async ({ page }) => {
  await page.goto('/business-activities.html');
  const top = (sel) => page.locator(sel).first().evaluate((e) => e.getBoundingClientRect().top + window.scrollY);
  const first = await top('.activity-card');
  expect(first).toBeLessThan(844);
  expect(await top('a.cta-button[href="lead-story-structures.html"]')).toBeGreaterThan(first);
  expect(await top('main .prose')).toBeGreaterThan(first);
  await expect(page.locator('main a.cta-button')).toHaveCount(8);
});

// The same problem on four more hubs: the first exercise was 1,297 to 2,677px down on a phone.
for (const hub of ['uni', 'msa', 'it', 'abitur']) {
  test(`${hub}-activities shows its exercises before the long text`, async ({ page }) => {
    await page.goto(`/${hub}-activities.html`);
    const top = (sel) => page.locator(sel).first().evaluate((e) => e.getBoundingClientRect().top + window.scrollY);
    const first = await top('.activity-card');
    expect(first).toBeLessThan(['msa', 'abitur'].includes(hub) ? 1000 : 844);   // these two keep their free checklist button above the list
    expect(await top('main .prose h3, main .prose ul')).toBeGreaterThan(first);
  });
}
