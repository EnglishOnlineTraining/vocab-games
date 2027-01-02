// E2E for 9c-school-band-tenses: answer keys, hints after a miss, the "look twice" line that names
// missed points in Exercise C, results explanations, the test-mode payload and phone width.
const { test, expect } = require('@playwright/test');

const KEYS = {
  exA: ['has played', 'did you buy', 'started', 'has written', 'for', 'Have', 'played', 'left'],
  exB: ['written', 'broken', 'sung', 'gone', 'taken', 'given'],
  exC: ['did you start', 'met', 'have given', 'Have', 'sang', 'since', 'have never stood', 'bought', 'rains', 'had'],
};
const WRITING = 'Hi Ella! I have been in a football team since 2023. I started four years ago because my cousin asked me. Last year I played in a big final and we won. I have never tried a band, but I have sung in a choir. You should try football because you meet new friends.';
const fill = (page, ex, wrongGap) => page.evaluate(([ex, keys, wrongGap]) => keys.forEach((k, i) => {
  const s = document.getElementById(ex + '-g' + (i + 1));
  s.value = i + 1 === wrongGap ? [...s.options].map((o) => o.value).filter((v) => v && v !== k)[0] : k;
}), [ex, KEYS[ex], wrongGap]);

test('9c-school-band-tenses: hint, missed point comes back, explanations, phone width', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.route('**/hook.eu1.make.com/**', (r) => r.abort());
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/9c-school-band-tenses.html?mode=practise');
  const narrow = async () => expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  await fill(page, 'exA', 2);
  await page.locator('#step-1 button:has-text("Check")').click();
  await expect(page.locator('#exA-g2-hint')).toContainText('a time that is over');
  await narrow();
  await page.locator('#step-1 button[onclick="nextStep(1)"]').click();

  await fill(page, 'exB');
  await page.locator('#step-2 button:has-text("Check")').click();
  await expect(page.locator('#step2-fb')).toContainText('All 6 correct');
  await narrow();
  await page.locator('#step-2 button[onclick="nextStep(2)"]').click();

  await expect(page.locator('#exC-again')).toHaveText('Look twice here: questions with “when” (gap 1).');
  await fill(page, 'exC');
  await page.locator('#step-3 button:has-text("Check")').click();
  await expect(page.locator('#step3-fb')).toContainText('All 10 correct');
  await narrow();
  await page.locator('#step-3 button[onclick="nextStep(3)"]').click();

  await page.fill('#exD-text', WRITING);
  await page.locator('#step-4 button[onclick="nextStep(4)"]').click();
  await expect(page.locator('#step-5')).toHaveClass(/active/);
  await expect(page.locator('#step-5')).toContainText('asks for a finished time');
  await narrow();
  expect(errors).toEqual([]);
});

test('9c-school-band-tenses: key positions vary, full-score payload, no "look twice" line', async ({ page }) => {
  await page.goto('/9c-school-band-tenses.html');
  await page.fill('#inp-name', 'Test Learner');
  await page.fill('#inp-class', 'zz');
  await page.locator('button:has-text("Start Exercises")').click();
  const payload = new Promise((resolve) => page.on('console', async (m) => {
    if (m.text().includes('TEST MODE - Submission payload')) resolve(await m.args()[1].jsonValue());
  }));
  const positions = await page.evaluate((KEYS) => {
    const pos = Object.entries(KEYS).map(([ex, keys]) => {
      const seen = keys.map((k, i) => {
        const s = document.getElementById(ex + '-g' + (i + 1));
        s.value = k;
        return [...s.options].findIndex((o) => o.value === k);
      });
      window['check' + ex.replace('ex', 'Ex')]();
      return new Set(seen).size;
    });
    showStep(3);
    return pos;
  }, KEYS);
  expect(positions).toEqual([3, 3, 3]);
  await expect(page.locator('#exC-again')).toBeHidden();
  await page.evaluate((t) => { document.getElementById('exD-text').value = t; submitToSheet(); }, WRITING);
  const p = await payload;
  expect(p.unit).toBe('9c-school-band-tenses');
  expect(p).toHaveProperty('exD');
  expect(p.score).toBe('24 / 24');
  expect(p.grade).toMatch(/^Note 1/);
});
