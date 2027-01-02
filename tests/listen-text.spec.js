// @ts-check
const { test, expect } = require('@playwright/test');

const { problems, listenTexts, hash } = require('../scripts/listen-texts.js');
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');

/*
 * E2E for "Listen to the text" (eolListenText in exercise.js) on a page with
 * <div class="reading-text" data-listen>. First the recording, then the device's own
 * voice, which takes over when the recording does not load. Speech is stubbed: the test
 * ends each sentence itself with __end(), so it controls where the voice is in the text.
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
  await page.route('**/audio/listen/*', r => r.abort());          // no recording: the device's voice reads
  await stubSpeech(page, voices);
  await page.goto('/9c-plastic-pollution.html?mode=practise');
  await expect(page.locator('#step-1')).toHaveClass(/active/);
}
const spoken = page => page.evaluate(() => window.__spoken);
const starts = page => expect.poll(async () => (await spoken(page)).length).toBe(1);

/* Keeps every Audio the page makes, so a test can look at it. */
async function openRecording(page, file = '9c-plastic-pollution') {
  await stubSpeech(page, GB);
  // The test server cannot send a part of a file, so the browser could not jump. GitHub Pages can.
  await page.route('**/audio/listen/*', r => {
    const all = fs.readFileSync(path.join(ROOT, new URL(r.request().url()).pathname));
    const from = Number((/bytes=(\d+)/.exec(r.request().headers().range || '') || [0, 0])[1]);
    return r.fulfill({ status: 206, body: all.subarray(from), contentType: 'audio/mpeg',
      headers: { 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${from}-${all.length - 1}/${all.length}` } });
  });
  await page.addInitScript(() => {
    const A = window.Audio;
    window.__audio = [];
    window.Audio = function(src) { const a = new A(src); a.muted = true; window.__audio.push(a); return a; };
  });
  await page.goto('/' + file + '.html?mode=practise');
}
const sound = (page, n = 0) => page.evaluate(i => { const a = window.__audio[i]; return { src: a.src, at: a.currentTime, paused: a.paused, long: a.duration }; }, n);

test('recording: nothing loads before the tap, then listen, pause, go on, start again', async ({ page }) => {
  const loaded = [];
  page.on('request', r => { if (r.url().includes('/audio/')) loaded.push(r.url()); });
  await openRecording(page);
  const main = page.locator('.listen-text .btn').first();
  await expect(main).toHaveText(/Listen to the text/);
  expect(loaded).toHaveLength(0);
  await main.focus();
  await page.keyboard.press('Enter');
  await expect(main).toHaveText(/Pause/);
  await expect.poll(async () => (await sound(page)).at).toBeGreaterThan(0);
  expect((await sound(page)).src).toMatch(/audio\/listen\/9c-plastic-pollution-1\.mp3$/);
  await page.evaluate(() => { window.__audio[0].currentTime = 30; });
  await page.keyboard.press('Enter');
  await expect(main).toHaveText(/Go on listening/);
  let s = await sound(page);
  expect(s.paused).toBe(true);
  expect(s.at).toBeGreaterThan(27);                               // two seconds back, to find the sentence again
  expect(s.at).toBeLessThan(29.5);
  await page.keyboard.press('Enter');
  await expect.poll(async () => (await sound(page)).at).toBeGreaterThan(s.at);
  await page.keyboard.press('Enter');
  await page.getByRole('button', { name: 'Start again' }).click();
  await expect(main).toHaveText(/Pause/);
  await expect(main).toBeFocused();
  s = await sound(page);
  expect(s.paused).toBe(false);
  expect(s.at).toBeLessThan(5);
  await page.evaluate(() => { const a = window.__audio[0]; a.currentTime = a.duration - 0.2; });
  await expect(main).toHaveText(/Listen to the text/);            // the end: ready to start again
  expect(await spoken(page)).toHaveLength(0);                     // the device's voice never spoke
  expect(await page.evaluate(() => window.__audio.length)).toBe(1);
});

test('recording: leaving the step pauses it, and a second text pauses the first', async ({ page }) => {
  await openRecording(page, 'be-property-management');
  const bars = page.locator('.listen-text');
  const click = n => page.evaluate(i => document.querySelectorAll('.listen-text')[i].children[0].click(), n);
  await click(0);
  await click(1);
  await expect.poll(async () => (await sound(page, 1)).at).toBeGreaterThan(0);
  expect((await sound(page, 1)).src).toMatch(/be-property-management-2\.mp3$/);
  expect((await sound(page, 0)).paused).toBe(true);
  await expect(bars.nth(1).locator('.btn').first()).toHaveText(/Pause/);
  await page.evaluate(() => showStep(1));
  expect((await sound(page, 1)).paused).toBe(true);
  await expect(bars.nth(1).locator('.btn').first()).toHaveText(/Go on listening/);
});

test('every text has a recording that still fits it', () => {
  execFileSync('node', ['scripts/listen-texts.js'], { cwd: ROOT });
  const html = '<div class="reading-text" data-listen><div><p>One &amp; <b>two</b>.</p></div><p>Three.</p></div><p>No.</p>';
  expect(listenTexts(html)).toEqual([['One & two.', 'Three.']]);
  const t = { id: 'a-1', hash: hash(['New text.']) };
  expect(problems([t], { 'a-1': t.hash }, ['a-1.mp3'])).toEqual([]);
  expect(problems([t], { 'a-1': hash(['Old text.']) }, ['a-1.mp3'])).toHaveLength(1);
  expect(problems([t], {}, ['b-1.mp3'])).toHaveLength(2);
});

test('reads the whole text in order, then offers it again', async ({ page }) => {
  await openText(page, GB);
  await page.getByRole('button', { name: 'Listen to the text' }).click();
  await expect(page.getByRole('button', { name: 'Pause' })).toBeVisible();
  await starts(page);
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
  await starts(page);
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
  await starts(page);
  await page.evaluate(() => showStep(2));
  await page.waitForTimeout(50);
  expect(await spoken(page)).toHaveLength(1);
  await expect(page.locator('.listen-text .btn').first()).toHaveText(/Go on listening/);
});

test('no recording and no English voice: it says so, and the text is still there', async ({ page }) => {
  await openText(page, [{ lang: 'de-DE', name: 'DE' }]);
  const main = page.locator('.listen-text .btn').first();
  await main.click();
  await expect(main).toHaveText('The sound did not load. Try again');
  expect(await spoken(page)).toHaveLength(0);
  await expect(page.locator('.reading-text[data-listen]')).toBeVisible();
  await page.unroute('**/audio/listen/*');
  await main.click();                                             // back online: the recording plays
  await expect(main).toHaveText(/Pause/);
  await page.waitForTimeout(300);
  await expect(main).toHaveText(/Pause/);
});

test('phone: big targets, nothing scrolls sideways, and the button stays in view', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openText(page, GB);
  await page.getByRole('button', { name: 'Listen to the text' }).click();
  await starts(page);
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

test('device voice, two texts on one page: starting the second pauses the first', async ({ page }) => {
  await page.route('**/audio/listen/*', r => r.abort());
  await stubSpeech(page, GB);
  await page.goto('/be-property-management.html?mode=practise');
  const bars = page.locator('.listen-text');
  expect(await bars.count()).toBe(2);
  const click = n => page.evaluate(i => document.querySelectorAll('.listen-text')[i].children[0].click(), n);
  await click(0);
  await starts(page);
  await click(1);
  await expect.poll(async () => (await spoken(page)).length).toBe(2);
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
