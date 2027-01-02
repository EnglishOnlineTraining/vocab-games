// @ts-check
const { test, expect } = require('@playwright/test');

// Access floor (2027-01-01): on a phone, fields and menus are at least 44px high, text in them at least 16px
// (smaller makes an iPhone zoom in), and nothing runs off the screen when the text is set to 200%.
test.use({ viewport: { width: 390, height: 844 } });

/** Runs fn on every step while it is the visible one. */
const eachStep = (/** @type {import('@playwright/test').Page} */ page, /** @type {string} */ what) => page.evaluate((what) => {
  document.getElementById('eol-consent')?.remove();
  const steps = [...document.querySelectorAll('.step')], bad = [];
  if (what === 'wide') document.documentElement.style.fontSize = '200%';
  for (const s of steps) {
    steps.forEach((x) => x.classList.toggle('active', x === s));
    if (what === 'wide') { if (document.documentElement.scrollWidth > 391) bad.push(`${s.id}: ${document.documentElement.scrollWidth}px wide`); continue; }
    for (const e of s.querySelectorAll('select, input[type=text], .btn')) {
      const h = e.getBoundingClientRect().height, f = parseFloat(getComputedStyle(e).fontSize);
      if (h && (h < 43.5 || (!e.matches('.btn') && f < 16))) bad.push(`${s.id} ${e.id || e.className}: ${h}px high, ${f}px text`);
    }
    for (const e of s.querySelectorAll('.chat-msg, .mc-option, .exam-tip, .rev-src')) {
      if (e.getBoundingClientRect().height && parseFloat(getComputedStyle(e).fontSize) < 16) bad.push(`${s.id} ${e.className}: small text`);
    }
  }
  return bad;
}, what);

for (const file of ['7c-holidays', '8c-new-york-past-simple', '9g-australia-passive-forms', '9c-review', 'msa-c-american-dream', 'uni-project-management']) {
  test(`${file}: fields and text are big enough on a phone`, async ({ page }) => {
    await page.goto(`/${file}.html`);
    expect(await eachStep(page, 'small')).toEqual([]);
  });
}
for (const file of ['10c-canada-environment', '10g-arguing-convincingly', 'esl-articles', 'ielts-writing-task1-describing-trends']) {
  test(`${file}: no sideways scroll at 200% text`, async ({ page }) => {
    await page.goto(`/${file}.html`);
    expect(await eachStep(page, 'wide')).toEqual([]);
  });
}
