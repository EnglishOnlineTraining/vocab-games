// @ts-check
const { test, expect } = require('@playwright/test');

// Typed vocabulary gaps accept a small spelling slip when "Easier to read" is on (Shaun, 2027-01-02).
// Another form of the word, a grammar gap, and every gap with the option off stay strict.
const open = async (page, file, step, on) => {
  await page.goto('/' + file);
  await page.evaluate(([n, easy]) => {
    document.getElementById('eol-consent')?.remove();
    const w = /** @type {any} */ (window);
    w.eolDyslexia(easy); w.showStep(n);
  }, [step, on]);
};

test('9G summer revision: a slip is right, and the page shows the spelling', async ({ page }) => {
  for (const on of [true, false]) {
    await open(page, '9g-summer-revision.html', 3, on);
    await page.fill('#exC-b4', 'drougt');
    await page.fill('#exC-b7', 'erosoin');
    await page.fill('#exC-b3', 'dry');
    await page.evaluate(() => /** @type {any} */ (window).checkGapfill());
    await expect(page.locator('#exC-b4')).toHaveClass(on ? /gap-correct/ : /gap-wrong/);
    await expect(page.locator('#exC-b7')).toHaveClass(on ? /gap-correct/ : /gap-wrong/);
    await expect(page.locator('#exC-b3')).toHaveClass(/gap-wrong/);
    const fb = page.locator('#exC-b-result');
    if (on) await expect(fb).toContainText('check the spelling: drought, erosion');
    else await expect(fb).not.toContainText('spelling');
  }
});

test('meetings page: a slip is right, another form of the verb is wrong', async ({ page }) => {
  for (const on of [true, false]) {
    await open(page, 'be-meetings-schedules.html', 1, on);
    await page.fill('#exA-q2', 'restrucure');   // slip
    await page.fill('#exA-q4', 'reduce');       // wrong form: reduced
    await page.fill('#exA-q7', 'replaced');     // wrong form: replace
    await page.evaluate(() => { const w = /** @type {any} */ (window); w.saveStep(1); w.checkAnswers(); });
    await expect(page.locator('#summary-container .score-banner strong')).toHaveText(new RegExp('^' + (on ? 1 : 0) + ' / '));
    await expect(page.locator('#summary-container').getByText('Right word. Check the spelling: restructure')).toHaveCount(on ? 1 : 0);
  }
});

test('relationships page: verbs take a slip, the tense exercise does not', async ({ page }) => {
  await open(page, 'uni-building-relationships.html', 4, true);
  await page.fill('#exD2', 'strenghten');
  await page.fill('#exD1', 'built');            // grammar: build
  await page.fill('#exD4', 'fosters');          // grammar: foster
  await page.evaluate(() => /** @type {any} */ (window).checkStep(4));
  await expect(page.locator('#exD2')).toHaveClass(/is-correct/);
  await expect(page.locator('#exD1')).toHaveClass(/is-wrong/);
  await expect(page.locator('#exD4')).toHaveClass(/is-wrong/);
  await page.evaluate(() => /** @type {any} */ (window).showStep(3));
  await page.fill('#exC5', 'workt out');
  await page.evaluate(() => /** @type {any} */ (window).checkStep(3));
  await expect(page.locator('#exC5')).toHaveClass(/is-wrong/);
});

test('a typed grammar gap stays strict with the option on', async ({ page }) => {
  await open(page, '8c-nyc-first-day.html', 6, true);
  await page.evaluate(() => {
    const e = /** @type {HTMLInputElement} */ (document.getElementById('exF-g3')); e.value = 'thougt';
    /** @type {any} */ (window).checkExF();
  });
  await expect(page.locator('#exF-g3')).toHaveClass(/gap-wrong/);
});
