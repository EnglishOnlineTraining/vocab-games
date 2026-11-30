// E2E for 8c-new-york-past-simple: answer keys, wrong-answer explanations, the practise run through every
// step, the test-mode payload (unit, score, grade) and phone width.
// Artifact: test-results/8c-new-york-past-simple-results.png (practise results screen).
const { test, expect } = require('@playwright/test');

const KEYS = {
  "exA": [
    "Leipzig",
    "Central Park",
    "the Statue of Liberty",
    "she had never been on a big boat",
    "a museum",
    "the show had already started"
  ],
  "exB": [
    "stopped",
    "studied",
    "planned",
    "arrived",
    "carried",
    "danced",
    "tried",
    "wanted"
  ],
  "exC": [
    "wore",
    "forgot",
    "caught",
    "heard",
    "sent",
    "told",
    "won",
    "fell"
  ],
  "exD": [
    "brought",
    "knew",
    "said",
    "sold",
    "stood",
    "flew",
    "paid",
    "kept"
  ],
  "exE": [
    "was",
    "were",
    "Were",
    "wasn't",
    "were",
    "was",
    "Was",
    "were"
  ],
  "exF": [
    "didn't cross",
    "didn't have",
    "didn't use",
    "didn't understand",
    "didn't stay",
    "didn't spend",
    "wasn't",
    "didn't"
  ],
  "exG": [
    "Did",
    "did",
    "did the class",
    "did you get",
    "Was",
    "lose",
    "did",
    "did"
  ],
  "exH": [
    "We visited the museum yesterday.",
    "She didn't go to the show.",
    "Did you see the Statue of Liberty?",
    "Ben bought a cap.",
    "Where did you go on Friday?",
    "The shop was closed at six."
  ],
  "exI": [
    "We visited the museum on Monday.",
    "Ben didn't like the subway.",
    "Did you take photos in the park?",
    "The shop opened at nine.",
    "Mia was nervous on the ferry.",
    "We didn't see the Empire State Building."
  ],
  "exJ": [
    "had already left",
    "had never flown",
    "had forgotten",
    "had already eaten",
    "hadn't had",
    "had written"
  ],
  "exK": [
    "flew",
    "had already stopped",
    "took",
    "had left",
    "ate",
    "had already gone"
  ],
  "exL": [
    "bigger",
    "faster",
    "taking",
    "meeting"
  ]
};
const DROPDOWN = ["exA","exB","exC","exE","exF","exG","exH","exJ","exK","exL"];
const TOTAL = 82;

test('8c-new-york-past-simple: practise run, explanations, payload, phone width', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.route('**/hook.eu1.make.com/**', (r) => r.abort());

  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/8c-new-york-past-simple.html?mode=practise');

  const exs = Object.keys(KEYS);
  for (let n = 1; n <= exs.length; n++) {
    const ex = exs[n - 1];
    await expect(page.locator('#step-' + n)).toHaveClass(/active/);
    // Fill every gap right, except gap 1 deliberately wrong.
    await page.evaluate(([ex, keys]) => keys.forEach((k, i) => {
      const s = document.getElementById(ex + '-g' + (i + 1));
      const wrong = s.options ? [...s.options].map((o) => o.value).filter((v) => v && v !== k)[0] : 'wrong answer';
      s.value = i === 0 ? wrong : k;
    }), [ex, KEYS[ex]]);
    await page.locator('#step-' + n + ' button:has-text("Check")').click();
    await expect(page.locator('#step' + n + '-fb')).toContainText('correct');
    // Fix every gap except Exercise A's first: that one stays wrong for the results screen.
    if (ex !== 'exA') {
      await page.evaluate(([ex, k]) => { document.getElementById(ex + '-g1').value = k; }, [ex, KEYS[ex][0]]);
      await page.locator('#step-' + n + ' button:has-text("Check")').click();
    }
    await page.locator('#step-' + n + ' button[onclick="nextStep(' + n + ')"]').click();
  }

  const w = exs.length + 1;
  await page.fill('#exM-text', "Dear Grandma, we are in New York! On Monday we visited the Statue of Liberty and I took lots of photos. We ate pizza in Brooklyn and I bought a cap. I didn't like the crowds in Times Square. The show had already started when we arrived at the theatre, so we waited outside. What did you do this week? Love, Mia");
  await page.locator('#step-' + w + ' button[onclick="nextStep(' + w + ')"]').click();
  await expect(page.locator('#step-' + (w + 1))).toHaveClass(/active/);
  // The wrong gap's reason from data/explanations.json appears on the results screen.
  const why = await page.evaluate(() => EXPLAIN.exA.gaps.g1.why);
  await expect(page.locator('#step-' + (w + 1))).toContainText(why.slice(0, 30));
  await page.screenshot({ path: 'test-results/8c-new-york-past-simple-results.png' });

  // No sideways scroll at 375 px on any step.
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test('8c-new-york-past-simple: every answer key is one of the options and positions vary', async ({ page }) => {
  await page.goto('/8c-new-york-past-simple.html');
  const r = await page.evaluate(([KEYS, DROPDOWN]) => Object.entries(KEYS).filter(([ex]) => DROPDOWN.includes(ex)).map(([ex, keys]) => ({
    ex,
    allValid: keys.every((k, i) => [...document.getElementById(ex + '-g' + (i + 1)).options].some((o) => o.value === k)),
    positions: new Set(keys.map((k, i) => [...document.getElementById(ex + '-g' + (i + 1)).options].findIndex((o) => o.value === k))).size,
  })), [KEYS, DROPDOWN]);
  for (const x of r) { expect(x.allValid, x.ex).toBe(true); expect(x.positions, x.ex).toBeGreaterThan(1); }
});

test('8c-new-york-past-simple: test-mode payload carries unit, score and grade', async ({ page }) => {
  await page.goto('/8c-new-york-past-simple.html');
  await page.fill('#inp-name', 'Test Learner');
  await page.fill('#inp-class', 'zz');
  await page.locator('button:has-text("Start Exercises")').click();
  const payload = new Promise((resolve) => page.on('console', async (m) => {
    if (m.text().includes('TEST MODE - Submission payload')) resolve(await m.args()[1].jsonValue());
  }));
  await page.evaluate((KEYS) => {
    for (const [ex, keys] of Object.entries(KEYS)) {
      keys.forEach((k, i) => { document.getElementById(ex + '-g' + (i + 1)).value = k; });
      window['check' + ex.replace('ex', 'Ex')]();
    }
    submitToSheet();
  }, KEYS);
  const p = await payload;
  expect(p.unit).toBe('8c-new-york-past-simple');
  for (const ex of [...Object.keys(KEYS), 'exM']) expect(p, ex).toHaveProperty(ex);
  expect(p.score).toBe(TOTAL + ' / ' + TOTAL);
  expect(p.grade).toMatch(/^Note 1/);
});
