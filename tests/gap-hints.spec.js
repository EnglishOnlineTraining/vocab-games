// Help under a wrong gap (eolShowHint): a hint first, then an example of the rule,
// and the answer with the reason only from the third wrong try.
const { test, expect } = require('@playwright/test');

const open = async (page, url, step) => {
  await page.goto(url);
  await page.evaluate((n) => showStep(n), step);
};

test('a wrong gap gets a hint, then an example, then the answer', async ({ page }) => {
  await open(page, '/10c-pair-of-jeans.html', 2);
  const gap = page.locator('#exB-g1'), box = page.locator('#exB-g1-hint');
  await gap.selectOption('cycled');
  await page.locator('#exB-g2').selectOption('remembered');
  const check = () => page.evaluate(() => checkExB());

  await check();
  await expect(box).toContainText('Hint 1:');
  await expect(box).not.toContainText('was cycling');
  await expect(box).not.toContainText('Example:');
  await expect(gap).toHaveAttribute('aria-describedby', 'exB-g1-hint');
  await expect(page.locator('#exB-g2-hint')).toHaveCount(0);   // right: no help
  await expect(page.locator('#exB-g3-hint')).toHaveCount(0);   // empty: no help

  await check();
  await expect(box).toContainText('Example:');
  await expect(box).not.toContainText('was cycling');

  await check();
  await expect(box).toContainText('Answer 1: was cycling');
  await expect(box).toContainText('Why:');

  await gap.selectOption('was cycling');
  await check();
  await expect(box).toHaveCount(0);
  await expect(gap).not.toHaveAttribute('aria-describedby', /./);
});

test('the hint fits the option that was chosen', async ({ page }) => {
  await open(page, '/10c-pair-of-jeans.html', 2);
  await page.locator('#exB-g1').selectOption('cycles');
  await page.evaluate(() => checkExB());
  await expect(page.locator('#exB-g1-hint')).toContainText('for now or for habits');
});

test('a typed gap gets a hint too', async ({ page }) => {
  await open(page, '/8c-nyc-first-day.html', 6);
  await page.locator('#exF-g1').fill('haved');
  await page.evaluate(() => checkExF());
  await expect(page.locator('#exF-g1-hint')).toContainText('Hint 1:');
});

test('a section without hints stays as it was', async ({ page }) => {
  await open(page, '/10c-pair-of-jeans.html', 1);
  const gap = page.locator('#step-1 select').first();
  await gap.selectOption({ index: 1 });
  await page.evaluate(() => checkExA());
  await expect(page.locator('#step-1 .gap-hint')).toHaveCount(0);
});

test('in a long text the hint stands right after its gap, not at the end', async ({ page }) => {
  await open(page, '/9g-australia-passive-forms.html', 2);
  for (const k of [1, 2, 3, 4, 5, 6, 7]) await page.locator(`#exB-g${k}`).fill('zzz');
  await page.evaluate(() => checkExB());
  for (const k of [1, 7]) {
    const gap = await page.locator(`#exB-g${k}`).boundingBox(), hint = await page.locator(`#exB-g${k}-hint`).boundingBox();
    expect((hint?.y ?? 9999) - ((gap?.y ?? 0) + (gap?.height ?? 0)), `gap ${k}`).toBeLessThan(60);
  }
});
