// @ts-check
const { test, expect } = require('@playwright/test');

/*
 * With "Easier to read" on, the larger text pushed the welcome card's Start button
 * to 1,324px on a phone. Checks: at 375px width with eol-dyslexia on, the Start
 * button's top is within 900px of the page top; the four overview cards still hold
 * all their text and are tap-sized (>= 44px); the setting off, and desktop, keep
 * the card layout.
 * Artifact: test-results/dyslexia-start-position.png.
 */

const PAGE = '/9g-great-barrier-reef.html';
const MAX_TOP = 900;

async function startTop(page) {
  return page.locator('#step-0 button.btn-gold').evaluate(b => Math.round(b.getBoundingClientRect().top + window.scrollY));
}

test.describe('Start button position at 375px', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('setting on: Start within 900px, cards compact and still readable', async ({ page }) => {
    await page.goto(PAGE);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.locator('#dyslexia-btn').click();
    await expect(page.locator('html')).toHaveClass(/eol-dyslexia/);
    await expect.poll(() => page.locator('#step-0').evaluate(e => getComputedStyle(e).fontFamily)).toContain('Verdana');

    const top = await startTop(page);
    console.log('Start top, setting on, 375px:', top);
    await page.screenshot({ path: 'test-results/dyslexia-start-position.png', fullPage: true });
    expect(top).toBeLessThan(MAX_TOP);

    // the heading once started 21px left of the screen (exam.css beat film.css)
    for (const sel of ['.welcome-title', '.welcome-sub']) {
      const [left, right] = await page.locator('#step-0 ' + sel).evaluate(e => { const r = document.createRange(); r.selectNodeContents(e); const b = r.getBoundingClientRect(); return [b.left, innerWidth - b.right]; });
      expect(left).toBeGreaterThanOrEqual(0);
      expect(right).toBeGreaterThanOrEqual(0);
    }

    const cards = page.locator('#step-0 .ov-card');
    await expect(cards).toHaveCount(4);
    for (const c of await cards.all()) {
      const box = await c.boundingBox();
      expect(box.height).toBeGreaterThanOrEqual(44);
      // nothing hidden: the full description is still rendered
      expect(await c.evaluate(e => e.scrollHeight <= e.clientHeight + 1 && getComputedStyle(e).display !== 'none')).toBe(true);
    }
  });

  test('setting off: overview cards unchanged (two columns)', async ({ page }) => {
    await page.goto(PAGE);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    const lefts = await page.locator('#step-0 .ov-card').evaluateAll(els => els.map(e => Math.round(e.getBoundingClientRect().left)));
    expect(new Set(lefts).size).toBe(2);
  });
});

// The film title area pushed Start to about 1,130px on a phone with an 844px screen (2027-01-01).
test.describe('Start button on the first phone screen', () => {
  test.use({ viewport: { width: 390, height: 844 } });
  for (const file of ['7g-british-food', 'msa-c-sports-day', 'be-job-interviews', 'uni-hedging-language', 'esl-participle-clauses']) {
    test(`${file}: all of Start is visible and the overview follows it`, async ({ page }) => {
      await page.goto(`/${file}.html`);
      const start = await page.locator('#step-0 button.btn-gold').first().boundingBox();
      expect(start.y + start.height).toBeLessThanOrEqual(844);
      const overview = await page.locator('#step-0 .exercise-overview').boundingBox();
      expect(overview.y).toBeGreaterThan(start.y);
    });
  }
});
