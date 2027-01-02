// @ts-check
const { test, expect } = require('@playwright/test');

/*
 * E2E for "Listen to the text" (eolListenText in exercise.js) on a page with
 * <div class="reading-text" data-listen>. Speech is stubbed: the test ends each
 * sentence itself with __end(), so it controls where the voice is in the text.
 */

function stubSpeech(page, voices) {
  return page.addInitScript(vs => {
    window.__spoken = [];
    window.SpeechSynthesisUtterance = function(text) { this.text = text; };
    let now = null;
    window.__end = () => { const u = now; now = null; u.onend(); };
    Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: {
      getVoices: () => vs,
      // Real browsers report a cancelled sentence late, as an error or as an end.
      cancel() { const u = now; now = null; if (u) setTimeout(() => { u.onerror(); u.onend(); }, 0); },
      speak(u) { now = u; window.__spoken.push(u.text); },
      addEventListener() {},
    } });
  }, voices);
}
const GB = [{ lang: 'de-DE', name: 'DE' }, { lang: 'en-GB', name: 'GB' }];

async function openText(page, voices) {
  await stubSpeech(page, voices);
  await page.goto('/9c-plastic-pollution.html?mode=practise');
  await expect(page.locator('#step-1')).toHaveClass(/active/);
}
const spoken = page => page.evaluate(() => window.__spoken);

test('reads the whole text in order, then offers it again', async ({ page }) => {
  await openText(page, GB);
  await page.getByRole('button', { name: 'Listen to the text' }).click();
  await expect(page.getByRole('button', { name: 'Pause' })).toBeVisible();
  await page.evaluate(() => { while (document.querySelector('.listen-text .btn').textContent.includes('Pause')) window.__end(); });
  const text = await page.locator('.reading-text[data-listen]').evaluate(b => [...b.querySelectorAll('p')].map(p => p.textContent.replace(/\s+/g, ' ').trim()).join(' '));
  const heard = await spoken(page);
  expect(heard.join(' ')).toBe(text);
  expect(heard.every(s => s.length < 250)).toBe(true);           // short pieces: Chrome stops long ones
  expect(heard.some(s => s.includes('1.8 trillion'))).toBe(true); // a decimal point is not a sentence end
  await expect(page.getByRole('button', { name: 'Listen to the text' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Start again' })).toBeHidden();
});

test('keyboard: pause, go on from the same sentence, start again', async ({ page }) => {
  await openText(page, GB);
  const main = page.locator('.listen-text .btn').first();
  await main.focus();
  await page.keyboard.press('Enter');
  await page.evaluate(() => window.__end());
  await page.keyboard.press('Enter');
  await expect(main).toHaveText(/Go on listening/);
  await page.waitForTimeout(50);                                  // late events must not restart it
  expect(await spoken(page)).toHaveLength(2);
  await page.keyboard.press('Enter');
  const s = await spoken(page);
  expect(s).toHaveLength(3);
  expect(s[2]).toBe(s[1]);
  await page.waitForTimeout(50);
  await expect(main).toHaveText(/Pause/);
  await page.getByRole('button', { name: 'Start again' }).click();
  await page.waitForTimeout(50);
  const t = await spoken(page);
  expect(t).toHaveLength(4);
  expect(t[3]).toBe(t[0]);
  await expect(main).toBeFocused();
});

test('leaving the step stops the voice', async ({ page }) => {
  await openText(page, GB);
  await page.getByRole('button', { name: 'Listen to the text' }).click();
  await page.evaluate(() => showStep(2));
  await page.waitForTimeout(50);
  expect(await spoken(page)).toHaveLength(1);
  await expect(page.locator('.listen-text .btn').first()).toHaveText(/Go on listening/);
});

test('no English voice: the button hides, and the text is still there', async ({ page }) => {
  await openText(page, [{ lang: 'de-DE', name: 'DE' }]);
  await expect(page.locator('.listen-text')).toBeHidden({ timeout: 5000 });
  await expect(page.locator('.reading-text[data-listen]')).toBeVisible();
});

test('phone: big targets, nothing scrolls sideways, and the button stays in view', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openText(page, GB);
  await page.getByRole('button', { name: 'Listen to the text' }).click();
  await page.evaluate(() => window.__end());
  const main = page.locator('.listen-text .btn').first();
  expect((await main.boundingBox()).height).toBeGreaterThanOrEqual(44);
  await page.locator('.reading-text p').nth(3).evaluate(p => p.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(main).toBeInViewport({ ratio: 1 });
  // Not hidden behind the sticky header.
  expect(await main.evaluate(b => { const r = b.getBoundingClientRect(); return b === document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); })).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({ path: 'test-results/listen-text-phone.png' });
});

test('two texts on one page: starting the second pauses the first', async ({ page }) => {
  await stubSpeech(page, GB);
  await page.goto('/be-property-management.html?mode=practise');
  const bars = page.locator('.listen-text');
  expect(await bars.count()).toBe(2);
  const click = n => page.evaluate(i => document.querySelectorAll('.listen-text')[i].children[0].click(), n);
  await click(0);
  await click(1);
  await page.waitForTimeout(50);                                  // late events of the first must not stop the second
  await expect(bars.nth(0).locator('.btn').first()).toHaveText(/Go on listening/);
  await expect(bars.nth(1).locator('.btn').first()).toHaveText(/Pause/);
  await page.evaluate(() => window.__end());
  expect(await spoken(page)).toHaveLength(3);
});

test('tests of reading have no button', async ({ page }) => {
  await stubSpeech(page, GB);
  for (const f of ['ielts-reading-practice-test', 'ielts-reading-true-false-not-given', 'msa-sample-test', '9g-class-test-9ab']) {
    await page.goto('/' + f + '.html');
    await expect(page.locator('.listen-text')).toHaveCount(0);
  }
});
