// E2E check for ielts-speaking-part2-cue-card.html: every Check button, a deliberate wrong
// answer per section with its explanation, the score card (points, no Note), the talk timers,
// no sideways scroll at 375px, a clean console, and the email-only submission payload.
const { test, expect } = require('@playwright/test');

const PAGE = '/ielts-speaking-part2-cue-card.html';
const KEY = require('../data/explanations.json')['ielts-speaking-part2-cue-card'];
const TEXT = 'I would show a visitor the old harbour. It is ten minutes from the station, and in summer there is a market there every Saturday. I usually go early, before it gets crowded, because I like watching the boats come in.';

function watchConsole(page, errors) {
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
}
async function answer(page, ex, wrong) {
  for (const [gap, item] of Object.entries(KEY[ex].gaps)) {
    await page.selectOption(`#${ex}-${gap}`, wrong && wrong.gap === gap ? wrong.value : item.correct);
  }
}
async function expectNoSidewaysScroll(page) {
  const width = await page.evaluate(() =>
    Math.max(document.documentElement.scrollWidth, document.body.scrollWidth));
  expect(width).toBeLessThanOrEqual(375);
}

test('practise mode: checks, timers, explanations, score card, 375px, clean console', async ({ page }) => {
  const errors = [];
  watchConsole(page, errors);
  await page.clock.install();
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto(`${PAGE}?mode=practise`);

  await expect(page.locator('#exA-g1')).toBeVisible();
  await answer(page, 'exA', { gap: 'g3', value: 'What I enjoyed most' });
  await page.locator('#step-1 button:has-text("Check")').click();
  await expect(page.locator('#step1-fb')).toContainText('6 / 7 correct');
  await expectNoSidewaysScroll(page);
  await page.locator('#step-1 button:has-text("Continue")').click();

  await answer(page, 'exB', { gap: 'g2', value: 'So I go there two times every month.' });
  await page.locator('#step-2 button:has-text("Check")').click();
  await expect(page.locator('#step2-fb')).toContainText('5 / 6 correct');
  await expectNoSidewaysScroll(page);
  await page.locator('#step-2 button:has-text("Continue")').click();

  await answer(page, 'exC', { gap: 'g4', value: 'I was ill, so I stayed at home.' });
  await page.locator('#step-3 button:has-text("Check")').click();
  await expect(page.locator('#step3-fb')).toContainText('6 / 7 correct');
  await expectNoSidewaysScroll(page);
  await page.locator('#step-3 button:has-text("Continue")').click();

  // Timers: one minute runs out; starting the talk clears the other message
  await page.locator('button:has-text("Start 1 minute")').click();
  await page.clock.runFor(61000);
  await expect(page.locator('#prep-time')).toHaveText('0:00');
  await expect(page.locator('#prep-msg')).toContainText('Time is up');
  await page.locator('button:has-text("Start 2 minutes")').click();
  await page.clock.runFor(30000);
  await expect(page.locator('#talk-time')).toHaveText('1:30');
  await expect(page.locator('#prep-msg')).toHaveText('');
  await expectNoSidewaysScroll(page);

  await page.fill('#exD-text', TEXT);
  await page.locator('#step-4 button.btn-primary').click();
  const score = page.locator('#score-display');
  await expect(score).toContainText('17 / 20 points (85%)');
  await expect(score).not.toContainText('Note');
  await expect(page.locator('body')).toContainText('Spoken style and length');
  const expl = page.locator('#explanations');
  await expect(expl).toContainText('the ones to review (3)');
  await expect(expl).toContainText('what was difficult about it');
  await expect(expl).toContainText('only repeats “twice a month”');
  await expect(expl).toContainText('not about being ill');
  await expectNoSidewaysScroll(page);
  expect(errors).toEqual([]);
});

test('email mode: payload carries email, notes and text, never a name', async ({ page }) => {
  const errors = [];
  watchConsole(page, errors);
  await page.goto(PAGE);
  await expect(page.locator('#inp-name')).toHaveCount(0);
  await expect(page.locator('#inp-newsletter')).not.toBeChecked();
  await page.fill('#inp-email', 'learner@example.com');
  await page.locator('button:has-text("Start Exercises")').click();
  for (const [n, ex] of [[1, 'exA'], [2, 'exB'], [3, 'exC']]) {
    await answer(page, ex);
    await page.locator(`#step-${n} button:has-text("Continue")`).click();
  }
  await page.fill('#exD-notes', 'harbour / market / boats');
  await page.fill('#exD-text', TEXT);
  await page.locator('#step-4 button.btn-primary').click();
  const payloadPromise = new Promise((resolve) => {
    page.on('console', async (m) => {
      if (m.text().includes('TEST MODE - Submission payload')) resolve(await m.args()[1].jsonValue());
    });
  });
  await page.locator('#submit-btn').click();
  const payload = await payloadPromise;
  expect(payload.unit).toBe('ielts-speaking-part2-cue-card');
  expect(payload.email).toBe('learner@example.com');
  expect(payload.name || '').toBe('');
  expect(payload.cls || '').toBe('');
  expect(payload.exD).toEqual({ notes: 'harbour / market / boats', text: TEXT });
  expect(payload.score).toBe('20 / 20');
  expect(payload.grade || '').toBe('');
  expect(errors).toEqual([]);
});
