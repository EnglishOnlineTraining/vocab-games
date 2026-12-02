// Visible author line (SEO backlog 28.2): exercise pages show the byline, and it matches the JSON-LD author.
const { test, expect } = require('@playwright/test');

for (const file of ['/9g-australia-outback.html', '/uni-ai-ethics.html']) {
  test(`byline matches schema author: ${file}`, async ({ page }) => {
    const res = await page.goto(file);
    test.skip(!res || res.status() !== 200, 'sample page missing');
    const by = page.locator('#eol-byline');
    await expect(by).toContainText('By Shaun Trezise, English teacher in Berlin');
    await expect(by.locator('a')).toHaveAttribute('href', 'https://englishonline.training/about/');
    const ld = await page.$$eval('script[type="application/ld+json"]', n => n.map(x => x.textContent).join('\n'));
    expect(ld).toContain('"name":"Shaun Trezise"');
    expect(ld).toMatch(/"@type":"Person","@id":"[^"]*#shaun"/);
  });
}

test('no byline on a timed test', async ({ page }) => {
  await page.goto('/10c-canada-vocab-test.html');
  await expect(page.locator('#eol-byline')).toHaveCount(0);
});
