// @ts-check
const { test, expect } = require('@playwright/test');

/*
 * E2E for the spaced-repetition vocabulary practice pages (both share
 * vocab-srs.js, so each runs the same flow). Plays two whole
 * sessions and checks what the page promises: a missed word comes back later in
 * the same round, the end screen names exactly the missed words, progress
 * survives a reload, and the next session starts with the missed words.
 * Artifact: test-results/<page>-end.png for each page in PAGES (end screens).
 */

const PAGES = ['be-company-roles-vocab-practice', 'be-digital-marketing-vocab-practice', 'be-employment-vocab-practice', 'be-leadership-vocab-practice', 'be-marketing-strategy-vocab-practice', 'be-pricing-products-vocab-practice', 'be-recruitment-vocab-practice', 'be-sales-vocab-practice', 'be-staff-performance-vocab-practice', 'be-project-planning-vocab-practice', 'be-project-control-vocab-practice', 'be-consulting-strategy-vocab-practice', 'be-consulting-meetings-vocab-practice', 'be-consulting-projects-vocab-practice', 'uni-c1-vocab-practice', 'uni-c2-vocab-practice', '10g-south-africa-vocab-practice', '10g-crossing-borders-vocab-practice'];

// The form a student might type: the last "/" alternative, the abbreviation
// in brackets, then case, hyphen and apostrophe changes. All must count.
function typedForm(word) {
  const alt = word.split(' / ').pop();
  const abbr = (alt.match(/\(([^)]+)\)$/) || [])[1];
  return (abbr || alt).toUpperCase().replace(/-/g, ' ').replace(/[\u2019']/g, '');
}

// Answers the current card. wrong=true picks a wrong option / types nonsense.
// A match board is solved pair by pair (wrong=true makes one wrong pair first);
// an own-sentence box is skipped. Returns the word (or the board's words).
async function answerCard(page, wrong) {
  if (await page.locator('#match').isVisible()) {
    const board = await page.evaluate(() => S.boards[0].slice());
    if (wrong) {
      await page.click(`#match-w [data-w="${board[0]}"]`);
      await page.click(`#match-d [data-w="${board[1]}"]`);
    }
    for (const w of board) {
      await page.click(`#match-w [data-w="${w}"]`);
      await page.click(`#match-d [data-w="${w}"]`);
    }
    await page.click('#next-btn');
    return board;
  }
  const word = await page.evaluate(() => S.queue[0]);
  if (await page.locator('#mc').isVisible()) {
    const opts = page.locator('.mc-opt');
    const n = await opts.count();
    for (let i = 0; i < n; i++) {
      const w = await opts.nth(i).getAttribute('data-w');
      if ((w === word) !== wrong) { await opts.nth(i).click(); break; }
    }
  } else {
    await page.fill('#typed', wrong ? 'not the word' : typedForm(word));
    await page.click('#check-btn');
  }
  if (await page.locator('#sentence').isVisible()) await page.click('#skip-btn');
  await page.click('#next-btn');
  return word;
}

for (const unit of PAGES) test(unit + ': word list is complete and unambiguous', async ({ page }) => {
  await page.goto('/' + unit + '.html');
  const r = await page.evaluate(() => ({
    n: WORDS.length,
    defs: new Set(WORDS.map(w => w[1])).size,
    words: new Set(WORDS.map(w => w[0])).size,
    selfAccepted: WORDS.every(w => accepted(w[0]).includes(clean(w[0]))
      && accepted(w[0]).includes(clean(w[0].replace(/^to /, '')))),
  }));
  expect(r.n).toBeGreaterThan(10);   // a full first session, and new words left for the second
  expect(r).toEqual({ n: r.n, defs: r.n, words: r.n, selfAccepted: true });
});

for (const unit of PAGES) test(unit + ': two sessions, requeue, focus words, saved progress', async ({ page }) => {
  const logs = [];
  page.on('console', m => logs.push(m.text()));
  await page.route('**/script.google.com/**', r => r.abort());
  await page.route('**/hook.eu1.make.com/**', r => r.abort());
  await page.goto('/' + unit + '.html');
  await page.evaluate(() => localStorage.clear());
  await page.reload();

  await page.click('text=Start a 10-word session');
  // New words come at random, not in (alphabetical) list order.
  const first10 = await page.evaluate(() => S.words.slice());
  const listOrder = await page.evaluate(() => WORDS.slice(0, 10).map(w => w[0]));
  expect(new Set(first10).size).toBe(10);
  expect(first10.slice().sort()).not.toEqual(listOrder.slice().sort());

  // Round 1: miss the first card, then it must come back within 4 cards.
  const missed1 = await answerCard(page, true);
  const seen = [];
  while (await page.locator('#round-badge').textContent() === 'Round 1 — Choose') seen.push(await answerCard(page, false));
  expect(seen.length).toBe(10);                       // 9 others + the missed one again
  expect(seen.indexOf(missed1)).toBeLessThanOrEqual(3);

  // Then Match (and Fill the gap where there are examples), all right first time.
  await expect(page.locator('#round-badge')).toHaveText('Round 2 — Match');
  while ((await page.locator('#round-badge').textContent()) !== 'Round ' + (await page.evaluate(() => S.rounds.length)) + ' — Write') await answerCard(page, false);

  // Write round: miss the first card, answer the rest.
  const missed2 = await answerCard(page, true);
  while (await page.locator('#scr-round').evaluate(e => e.classList.contains('active'))) await answerCard(page, false);

  // Whole-entry match: a plain includes() let "Project" match inside a missed
  // "Project manager" and failed at random, depending on which words were drawn.
  const focus = ', ' + await page.locator('#focus-words strong').textContent() + ', ';
  const expected = [...new Set([missed1, missed2])];
  for (const w of first10) expect(focus.includes(', ' + w + ', '), w).toBe(expected.includes(w));
  await page.screenshot({ path: 'test-results/' + unit + '-end.png', fullPage: true });

  // Send progress (test mode on localhost logs the payload instead of posting).
  await page.fill('#inp-name', 'Test Student');
  await page.click('#send-btn');
  await expect(page.locator('#send-btn')).toHaveText('Sent ✓');
  const payloadLog = logs.find(l => l.startsWith('TEST MODE - payload'));
  expect(payloadLog).toBeTruthy();
  expect(payloadLog).not.toContain('undefined');

  // Progress survives a reload; missed words are due now, the rest tomorrow.
  await page.reload();
  const saved = await page.evaluate(() => ({ p: JSON.parse(localStorage.getItem(STORE_KEY)), t: today() }));
  expect(saved.p.sessions).toBe(1);
  for (const w of first10) {
    expect(saved.p.w[w].lvl).toBe(1);
    expect(saved.p.w[w].due).toBe(expected.includes(w) ? saved.t : saved.t + 1);
  }
  const total = await page.evaluate(() => WORDS.length);
  await expect(page.locator('#levels')).toContainText((total - 10) + 'new');

  // Session 2: the missed words first, then new words not met yet.
  await page.click('text=Start a 10-word session');
  const next = await page.evaluate(() => S.words);
  expect(next.slice(0, expected.length).sort()).toEqual(expected.slice().sort());
  const freshCount = Math.min(10 - expected.length, total - 10);   // a short list runs out of new words
  for (const w of next.slice(expected.length, expected.length + freshCount)) expect(first10).not.toContain(w);
});

for (const unit of PAGES) test(unit + ': word list downloads as a Word file with every word', async ({ page }) => {
  await page.goto('/' + unit + '.html');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#download-btn')]);
  expect(dl.suggestedFilename()).toBe(unit.replace(/^uni-/, '').replace(/-practice$/, '') + '-word-list.docx');
  const path = 'test-results/' + dl.suggestedFilename();
  await dl.saveAs(path);
  // Unzip document.xml with the system unzip (proves the zip is valid) and
  // check every word and meaning is in the table.
  const xml = require('child_process').execFileSync('unzip', ['-p', path, 'word/document.xml']).toString();
  const xmlEsc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const words = await page.evaluate(() => WORDS);
  expect(words.filter(([w, d]) => !xml.includes('<w:t xml:space="preserve">' + xmlEsc(w) + '</w:t>')
    || !xml.includes('<w:t xml:space="preserve">' + xmlEsc(d) + '</w:t>'))).toEqual([]);
  // Optional example sentences (third item) are in the file too.
  expect(words.filter(([, , ex]) => ex && !xml.includes('<w:t xml:space="preserve">' + xmlEsc(ex) + '</w:t>'))).toEqual([]);
  require('child_process').execFileSync('unzip', ['-tq', path]);
});

test('example sentences show in the word list and after each answer', async ({ page }) => {
  await page.goto('/10g-crossing-borders-vocab-practice.html');
  const ex = await page.evaluate(() => WORDS.filter(w => w[2]).length);
  await expect(page.locator('#wordlist .wl-ex')).toHaveCount(ex);
  await page.click('text=Start a 10-word session');
  const def = await page.locator('#def').textContent();
  const w = await page.evaluate(d => WORDS.find(x => x[1] === d), def);
  await page.evaluate(word => Array.from(document.querySelectorAll('.mc-opt')).find(b => b.getAttribute('data-w') === word).click(), w[0]);
  await expect(page.locator('#fb .fb-ex')).toHaveText(w[2]);
});

test('match round: a wrong pair is a miss and resets the streak', async ({ page }) => {
  await page.goto('/uni-c1-vocab-practice.html');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.click('text=Start a 10-word session');
  for (let i = 0; i < 10; i++) await answerCard(page, false);   // Choose, all right
  await expect(page.locator('#streak')).toHaveText('🔥 10 in a row');
  await expect(page.locator('#round-badge')).toHaveText('Round 2 — Match');
  await expect(page.locator('#match-w .match-opt')).toHaveCount(5);
  const board = await answerCard(page, true);
  expect(await page.evaluate(() => Object.keys(S.missed.match))).toEqual([board[0]]);
  expect(await page.evaluate(() => S.best)).toBe(10);
  await answerCard(page, false);                                 // second board of 5
  // uni lists have no example sentences, so no gap round: Write is round 3.
  await expect(page.locator('#round-badge')).toHaveText('Round 3 — Write');
});

test('match round: a solved pair leaves the board and is listed with its meaning', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/uni-c1-vocab-practice.html');
  await page.evaluate(() => { startSession(); S.ri = 1; startRound(); });
  await expect(page.locator('#match .match-h')).toHaveText(['Words', 'Meanings']);
  const board = await page.evaluate(() => S.boards[0].slice());
  // Keyboard only: focus must stay on the board after a pair is solved.
  await page.locator(`#match-w [data-w="${board[0]}"]`).press('Enter');
  await page.locator(`#match-d [data-w="${board[0]}"]`).press('Enter');
  await expect(page.locator('.match-opt:visible')).toHaveCount(8);
  await expect(page.locator('.match-opt:focus')).toHaveCount(1);
  const def = await page.evaluate(w => DEF[w], board[0]);
  await expect(page.locator('#match-done li')).toHaveText(['✓ ' + board[0] + def]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  for (const w of board.slice(1)) { await page.click(`#match-w [data-w="${w}"]`); await page.click(`#match-d [data-w="${w}"]`); }
  await expect(page.locator('#match')).toBeHidden();
  await expect(page.locator('#match-done li')).toHaveCount(5);
  await page.click('#next-btn');
  await expect(page.locator('#match-done')).toBeHidden();
  await expect(page.locator('.match-opt:visible')).toHaveCount(10);
});

test('gap round uses the example sentence and takes the form in it', async ({ page }) => {
  await page.goto('/10g-crossing-borders-vocab-practice.html');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.click('text=Start a 10-word session');
  await page.evaluate(() => { S.ri = S.rounds.indexOf('gap'); startRound(); });
  const g = await page.evaluate(() => S.gaps[S.queue[0]]);
  await expect(page.locator('#def')).toContainText(g.text);
  expect(g.text).toContain('_____');
  await page.fill('#typed', g.form.toUpperCase());
  await page.click('#check-btn');
  await expect(page.locator('#fb')).toHaveClass('ok');
  // Example notes that are not sentences ("Lat. curiosus") get no gap card.
  expect(await page.evaluate(() => [gapFor('curious'), gapFor('local'), gapFor('to enrol').form])).toEqual([null, null, 'enrolled']);
});

// Shaun, 2026-12-22: "increases" was marked wrong in a sentence where it was correct English.
test('Crossing Borders gaps: a time signal fixes the form, and both spellings of enquire count', async ({ page }) => {
  await page.goto('/10g-crossing-borders-vocab-practice.html');
  expect(await page.evaluate(() => gapFor('to increase').text)).toMatch(/^Last year .*_____/);
  await page.click('text=Start a 10-word session');
  const word = 'to enquire / to inquire';
  for (const typed of ['enquire', 'inquire']) {
    await page.evaluate((w) => { S.gaps[w] = gapFor(w); S.words = [w]; S.ri = S.rounds.indexOf('gap'); startRound(); }, word);
    await page.fill('#typed', typed);
    await page.click('#check-btn');
    await expect(page.locator('#fb')).toHaveClass('ok');
  }
  await page.evaluate((w) => askSentence(w), word);
  await page.fill('#own-sent', 'I inquired about the price of the room.');
  await page.click('#sent-btn');
  await expect(page.locator('#sentence')).toBeHidden();
});

test('own sentence: checked, saved on the device, shown in the word list', async ({ page }) => {
  await page.goto('/10g-crossing-borders-vocab-practice.html');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.click('text=Start a 10-word session');
  await page.evaluate(() => { S.ri = S.rounds.indexOf('write'); startRound(); S.sentenceFor = [S.queue[0]]; });
  expect(await page.evaluate(() => SENTENCES)).toBe(5);
  const word = await page.evaluate(() => S.queue[0]);
  await page.fill('#typed', typedForm(word));
  await page.click('#check-btn');
  await expect(page.locator('#sentence')).toBeVisible();
  await expect(page.locator('#next-btn')).toBeHidden();
  await page.fill('#own-sent', 'This is too short');
  await page.click('#sent-btn');
  await expect(page.locator('#sent-fb')).toContainText('Use');
  const mine = 'Last year my cousin and I talked about ' + word.replace(/^to /, '') + ' for a long time.';
  await page.fill('#own-sent', mine);
  await page.click('#sent-btn');
  await expect(page.locator('#next-btn')).toBeVisible();
  expect(await page.evaluate(w => JSON.parse(localStorage.getItem(STORE_KEY)).w[w].mine, word)).toBe(mine);
  await page.evaluate(() => show('scr-start'));
  await expect(page.locator('#wordlist .wl-mine')).toHaveText('Your sentence: ' + mine);
});

test('tricky words: missed in two sessions, two extra next-day reviews, then the normal cycle', async ({ page }) => {
  await page.goto('/uni-c1-vocab-practice.html');
  const lv = await page.evaluate(() => {
    var w = WORDS[0][0], out = [];
    function run(miss) {
      S = { words: [w], rounds: ['choose', 'match', 'write'], gaps: {}, missed: { choose: {}, match: {}, write: {} }, spelt: {}, sentenceFor: [], sentences: 0, best: 0 };
      if (miss) S.missed.write[w] = true;
      finishSession();
      var s = prog.w[w]; out.push([s.lvl, s.due - today(), s.extra || 0]);
    }
    prog = { sessions: 0, w: {} };
    run(true); run(false); run(true); run(false); run(false); run(false);
    return out;
  });
  expect(lv).toEqual([[1, 0, 0], [2, 3, 0], [1, 0, 2], [1, 1, 1], [1, 1, 0], [2, 3, 0]]);
});
