// E2E check for ielts-listening-form-completion.html: the recordings load and play, the call
// plays once until a full form is checked, transcripts open after a check, every Check button,
// a wrong answer per section with its explanation, points without a Note, no sideways scroll at
// 375px, a clean console, and the email-only submission payload.
const { test, expect } = require('@playwright/test');

const PAGE = '/ielts-listening-form-completion.html';
const KEY = require('../data/explanations.json')['ielts-listening-form-completion'];
const TEXT = 'Hi Sam, the first answer is often a trap. In one recording a man asks for four tickets, but then he says his brother can’t come, so he needs three. Keep listening until the speakers agree, and write your answer lightly until then. If you miss one, leave it and go on.';

function watchConsole(page, errors) {
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
}
async function answer(page, ex, wrong) {
  for (const [gap, item] of Object.entries(KEY[ex].gaps)) {
    const value = wrong && wrong.gap === gap ? wrong.value : item.correct;
    if (KEY[ex].typed) await page.fill(`#${ex}-${gap}`, value);
    else await page.selectOption(`#${ex}-${gap}`, value);
  }
}
async function expectNoSidewaysScroll(page) {
  const width = await page.evaluate(() =>
    Math.max(document.documentElement.scrollWidth, document.body.scrollWidth));
  expect(width).toBeLessThanOrEqual(375);
}

test('every recording exists and has a length', async ({ page }) => {
  await page.goto(PAGE);
  const lengths = await page.evaluate(() => Promise.all(
    [...document.querySelectorAll('.audio-clip')].map((b) => new Promise((resolve) => {
      const a = new Audio(b.dataset.src);
      a.onloadedmetadata = () => resolve(a.duration);
      a.onerror = () => resolve(0);
    }))));
  expect(lengths).toHaveLength(14);
  expect(lengths[0]).toBeGreaterThan(120);
  lengths.forEach((s) => expect(s).toBeGreaterThan(2));
});

test('practise mode: players, checks, transcripts, explanations, score card, 375px', async ({ page }) => {
  const errors = [];
  watchConsole(page, errors);
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto(`${PAGE}?mode=practise`);

  // The call: one play, no stop button, locked until a full form is checked
  const call = page.locator('#call-player button');
  await expect(call).toHaveText('▶ Play');
  await call.click();
  await expect(call).toBeDisabled();
  await expect(page.locator('#call-player .audio-msg')).toHaveText('Playing…');
  await page.locator('#step-1 button:has-text("Check")').click();
  await expect(page.locator('#step1-script')).toBeHidden();
  await answer(page, 'exA', { gap: 'g9', value: 'Thursday' });
  await page.locator('#step-1 button:has-text("Check")').click();
  await expect(page.locator('#step1-fb')).toContainText('9 / 10 correct');
  await expect(page.locator('#step1-script')).toBeVisible();
  await expect(call).toBeEnabled();
  await page.locator('#step1-script summary').click();
  await expect(page.locator('#step1-script')).toContainText('It’s the one next to the bakery.');
  await expectNoSidewaysScroll(page);
  await page.locator('#step-1 button:has-text("Continue")').click();

  // Clips replay freely, and a second clip stops the first
  const clips = page.locator('#step-2 .audio-clip button');
  await clips.nth(0).click();
  await expect(clips.nth(0)).toHaveText('■ Stop');
  await clips.nth(1).click();
  await expect(clips.nth(0)).toHaveText(/Play/);
  await expect(clips.nth(1)).toHaveText('■ Stop');
  await clips.nth(1).click();
  await expect(clips.nth(1)).toHaveText(/Play/);
  await answer(page, 'exB', { gap: 'g5', value: 'Perry' });
  await page.locator('#step-2 button:has-text("Check")').click();
  await expect(page.locator('#step2-fb')).toContainText('7 / 8 correct');
  await expect(page.locator('#step2-script')).toBeVisible();
  await expectNoSidewaysScroll(page);
  await page.locator('#step-2 button:has-text("Continue")').click();

  await answer(page, 'exC', { gap: 'g3', value: 'four' });
  await page.locator('#step-3 button:has-text("Check")').click();
  await expect(page.locator('#step3-fb')).toContainText('6 / 7 correct');
  await expectNoSidewaysScroll(page);
  await page.locator('#step-3 button:has-text("Continue")').click();

  await page.fill('#exD-text', TEXT);
  await page.locator('#step-4 button.btn-primary').click();
  const score = page.locator('#score-display');
  await expect(score).toContainText('22 / 25 points (88%)');
  await expect(score).not.toContainText('Note');
  await expect(page.locator('body')).toContainText('It sounds like a message to a friend');
  const expl = page.locator('#explanations');
  await expect(expl).toContainText('the ones to review (3)');
  await expect(expl).toContainText('he has lectures');
  await expect(expl).toContainText('so the spelling decides');
  await expect(expl).toContainText('my brother can’t come now');
  await expectNoSidewaysScroll(page);
  expect(errors).toEqual([]);
});

test('leaving a step stops its recording; a failed recording can be tried again', async ({ page }) => {
  await page.route('**/b1.mp3', (r) => r.abort());
  await page.goto(`${PAGE}?mode=practise`);
  await answer(page, 'exA');
  await page.locator('#call-player button').click();
  await expect(page.locator('#call-player .audio-msg')).toHaveText('Playing…');
  await page.locator('#step-1 button:has-text("Continue")').click();
  await expect(page.locator('#call-player .audio-msg')).not.toHaveText('Playing…');
  const first = page.locator('#step-2 .audio-clip').first();
  await first.locator('button').click();
  await expect(first).toContainText('did not load');
  await expect(first.locator('button')).toBeEnabled();
});

test('email mode: payload carries email and answers, never a name', async ({ page }) => {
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
  await page.fill('#exD-text', TEXT);
  await page.locator('#step-4 button.btn-primary').click();
  const payloadPromise = new Promise((resolve) => {
    page.on('console', async (m) => {
      if (m.text().includes('TEST MODE - Submission payload')) resolve(await m.args()[1].jsonValue());
    });
  });
  await page.locator('#submit-btn').click();
  const payload = await payloadPromise;
  expect(payload.unit).toBe('ielts-listening-form-completion');
  expect(payload.email).toBe('learner@example.com');
  expect(payload.name || '').toBe('');
  expect(payload.cls || '').toBe('');
  expect(Object.keys(payload.exA).filter((k) => /^g/.test(k))).toHaveLength(10);
  expect(Object.keys(payload.exB)).toHaveLength(8);
  expect(payload.exD).toEqual({ text: TEXT });
  expect(payload.score).toBe('25 / 25');
  expect(payload.grade || '').toBe('');
  expect(errors).toEqual([]);
});
