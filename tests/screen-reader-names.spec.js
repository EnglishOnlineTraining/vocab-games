// E2E: what a screen reader needs on every page. Every answer field says which question it
// belongs to (a placeholder is only a hint: "Write a full sentence…" names nothing), and every
// page has an h1. Pages are found automatically, so a new one is covered the day it is added.
// ponytail: fields a page builds after an answer or a start button are not reached here.
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PAGES = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html') && !f.startsWith('_') &&
  !/http-equiv=["']refresh["']/i.test(fs.readFileSync(path.join(ROOT, f), 'utf8')));
const GROUPS = 8; // so workers share the load

test.describe.configure({ mode: 'parallel' });

for (let g = 0; g < GROUPS; g++) {
  test(`fields are named and pages have an h1 (${g + 1}/${GROUPS})`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.route((url) => url.hostname !== 'localhost', (route) => route.abort());
    const problems = [];
    for (const file of PAGES.filter((_, i) => i % GROUPS === g)) {
      await page.goto('/' + file);
      await page.addStyleTag({ content: '.step,.screen,.game-panel{display:block!important}' });
      problems.push(...await page.evaluate(async (f) => {
        // exercise.js names fields a page builds after DOMContentLoaded in its next animation
        // frame; ours is queued after that one, so the names are there when it fires.
        await new Promise((done) => requestAnimationFrame(done));
        const bad = [...document.querySelectorAll('input:not([type=hidden],[type=button],[type=submit],[type=reset]),textarea,select')]
          .filter((e) => e.getClientRects().length && !e.closest('[aria-hidden=true]') &&
            !(e.getAttribute('aria-label') || '').trim() && !e.getAttribute('aria-labelledby') && !e.title &&
            ![...e.labels].some((l) => l.textContent.trim()))
          .map((e) => `${f} #${e.id || e.name || e.className}: no name`);
        if (!document.querySelector('h1')) bad.push(`${f}: no h1`);
        return bad;
      }, file));
    }
    expect(problems).toEqual([]);
  });
}

test('a text box is named after its own question', async ({ page }) => {
  await page.goto('/9g-canada-conditionals.html');
  await expect(page.locator('#exC-t1')).toHaveAttribute('aria-label', /If it rains tomorrow, we/);
  await expect(page.locator('#exC-t2')).toHaveAttribute('aria-label', /If I had more money/);
  await expect(page.locator('#exC-t2')).not.toHaveAttribute('aria-label', /rains/);
  await page.goto('/be-meetings-schedules.html'); // typed gap in the middle of a sentence
  await expect(page.locator('#exA-q2')).toHaveAttribute('aria-label', /blank/);
  await page.goto('/7c-holidays.html'); // table: row and column
  await expect(page.locator('#t-abby-why')).toHaveAttribute('aria-label', /Why\?.*Abby/);
});

test('the matching game works with the keyboard and says the result', async ({ page }) => {
  await page.goto('/vocab-games.html');
  const pair = await page.evaluate(() => matchPairs[0]);
  const word = page.locator('#match-words').getByRole('button', { name: pair.word, exact: true });
  const def = page.locator('#match-defs').getByRole('button', { name: pair.def, exact: true });
  await word.focus();
  await page.keyboard.press('Enter');
  await expect(word).toHaveAttribute('aria-pressed', 'true');
  await def.focus();
  await page.keyboard.press('Space');
  await expect(page.locator('#match-score')).toHaveText('1');
  await expect(page.locator('#match-status')).toContainText('Correct');
});
