// E2E for 9c-australia-jobs-modals-revision: answer keys, wrong-answer explanations on the
// practise results screen, phone width, and the test-mode payload (unit, score, grade).
const { test, expect } = require('@playwright/test');

const UNIT = '9c-australia-jobs-modals-revision';
const K = {
 "exA": [
  "Queensland",
  "three months",
  "18",
  "visa",
  "perfect",
  "tent",
  "hat",
  "19",
  "Germany",
  "drive",
  "1 December",
  "call"
 ],
 "exB": [
  "can",
  "may",
  "couldn't",
  "may",
  "can",
  "can't",
  "can't",
  "can't",
  "will be able to",
  "could",
  "may",
  "can"
 ],
 "exC": [
  "must",
  "mustn't",
  "don't have to",
  "have to",
  "have to",
  "must",
  "needn't",
  "mustn't",
  "have to",
  "doesn't have to",
  "needn't",
  "mustn't"
 ],
 "exD": [
  "should",
  "shouldn't",
  "ought to",
  "shouldn't",
  "should",
  "shouldn't",
  "ought to",
  "should",
  "shouldn't",
  "should",
  "ought not to",
  "should"
 ],
 "exE": [
  "wasn't allowed to",
  "had to",
  "was able to",
  "were allowed to",
  "didn't have to",
  "will be able to",
  "was able to",
  "had to",
  "were allowed to",
  "wasn't allowed to",
  "able",
  "will be allowed to"
 ],
 "exF": [
  "Shall",
  "Could",
  "Would",
  "May",
  "Would",
  "Could",
  "Shall",
  "Could",
  "Can",
  "Could",
  "Would",
  "May"
 ],
 "exG": [
  "must",
  "don't have to",
  "was able to",
  "Could",
  "should",
  "May",
  "mustn't",
  "couldn't",
  "will be allowed to",
  "should",
  "worked",
  "has been"
 ]
};
const SECTIONS = Object.keys(K);
const WRITING = 'Dear Mr Hill, I would like to apply for the job as a hotel helper. I can speak English and German and I can swim well. Two years ago I could not cook, but now I can make simple meals. I have to start on 1 January because my visa starts then. I must also bring my passport. I should always arrive early and I should ask when I do not understand. Could you tell me the working hours, please? May I ask how much the job pays? I look forward to hearing from you. Yours sincerely, Sam Brown';

test(`${UNIT}: practise run, explanations, phone width`, async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.route('**/hook.eu1.make.com/**', (r) => r.abort());
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto(`/${UNIT}.html?mode=practise`);

  for (const [i, ex] of SECTIONS.entries()) {
    const n = i + 1;
    await expect(page.locator('#step-' + n)).toHaveClass(/active/);
    // Every gap right except gap 1, which stays wrong for the results screen.
    await page.evaluate(([ex, keys]) => keys.forEach((k, j) => {
      const s = document.getElementById(ex + '-g' + (j + 1));
      s.value = j === 0 ? [...s.options].map((o) => o.value).find((v) => v && v !== k) : k;
    }), [ex, K[ex]]);
    await page.locator(`#step-${n} button:has-text("Check")`).click();
    await expect(page.locator('#step' + n + '-fb')).toContainText('correct');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), ex).toBe(true);
    await page.locator(`#step-${n} button[onclick="nextStep(${n})"]`).click();
  }
  await page.fill('#exH-text', WRITING);
  await page.locator('#step-8 button[onclick="nextStep(8)"]').click();
  await expect(page.locator('#step-9')).toHaveClass(/active/);
  for (const ex of SECTIONS) {
    const why = await page.evaluate((ex) => EXPLAIN[ex].gaps.g1.why, ex);
    await expect(page.locator('#step-9'), ex).toContainText(why.slice(0, 30));
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test(`${UNIT}: every key is an option and positions vary`, async ({ page }) => {
  await page.goto(`/${UNIT}.html`);
  const r = await page.evaluate(([K, SECTIONS]) => SECTIONS.map((ex) => ({
    ex,
    allValid: K[ex].every((k, i) => [...document.getElementById(ex + '-g' + (i + 1)).options].some((o) => o.value === k)),
    positions: new Set(K[ex].map((k, i) => [...document.getElementById(ex + '-g' + (i + 1)).options].findIndex((o) => o.value === k))).size,
  })), [K, SECTIONS]);
  for (const x of r) { expect(x.allValid, x.ex).toBe(true); expect(x.positions, x.ex).toBeGreaterThan(1); }
});

test(`${UNIT}: test-mode payload carries unit, score and grade`, async ({ page }) => {
  await page.goto(`/${UNIT}.html`);
  await page.fill('#inp-name', 'Test Learner');
  await page.fill('#inp-class', 'zz');
  await page.locator('button:has-text("Start Exercises")').click();
  const payload = new Promise((resolve) => page.on('console', async (m) => {
    if (m.text().includes('TEST MODE - Submission payload')) resolve(await m.args()[1].jsonValue());
  }));
  await page.evaluate(([K, SECTIONS]) => {
    for (const ex of SECTIONS) {
      K[ex].forEach((k, i) => { document.getElementById(ex + '-g' + (i + 1)).value = k; });
      window['check' + ex.replace('ex', 'Ex')]();
    }
    submitToSheet();
  }, [K, SECTIONS]);
  const p = await payload;
  const total = SECTIONS.reduce((t, ex) => t + K[ex].length, 0);
  expect(p.unit).toBe(UNIT);
  for (const ex of [...SECTIONS, 'exH']) expect(p, ex).toHaveProperty(ex);
  expect(p.score).toBe(`${total} / ${total}`);
  expect(p.grade).toMatch(/^Note 1/);
});
