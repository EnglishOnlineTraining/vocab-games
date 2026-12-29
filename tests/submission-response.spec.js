const { test, expect } = require('@playwright/test');

const ORIGIN = `http://eol.test:${process.env.TEST_PORT || 8791}`;

test.use({
  launchOptions: { args: ['--proxy-server=direct://', '--host-resolver-rules=MAP eol.test 127.0.0.1, MAP hook.eu1.make.com ~NOTFOUND, MAP script.google.com ~NOTFOUND, MAP assets.mailerlite.com ~NOTFOUND'] },
});

async function mockSubmissions(page, status = 500) {
  const state = { status, requests: [] };
  await page.route((url) => ['hook.eu1.make.com', 'script.google.com'].includes(url.hostname), async (route) => {
    state.requests.push(route.request().postData());
    await route.fulfill({
      status: state.status,
      headers: { 'Access-Control-Allow-Origin': '*' },
      body: state.status === 200 ? 'OK' : 'Unavailable',
    });
  });
  return state;
}

test('exercise.js: failure preserves the draft and only a 200 confirms and clears it', async ({ page }) => {
  const mock = await mockSubmissions(page);
  await page.goto(ORIGIN + '/8c-five-teenagers.html');
  await page.fill('#inp-name', 'Test Student');
  await page.fill('#inp-class', '8C');
  await page.locator('button:has-text("Start Exercises")').click();
  await page.evaluate(() => {
    state.exC.text = 'This draft must survive a failed submission.';
    eolDraftSave();
    showStep(TOTAL_STEPS);
    submitToSheet();
  });

  await expect(page.locator('#submit-fallback')).toBeVisible();
  await expect(page.locator('#submit-success')).toBeHidden();
  await expect(page.locator('#submit-btn')).toBeEnabled();
  await expect.poll(() => mock.requests.length).toBe(1);
  const draft = await page.evaluate(() => JSON.parse(localStorage.getItem(EOL_DRAFT_KEY)));
  expect(draft.state.exC.text).toBe('This draft must survive a failed submission.');
  await page.screenshot({ path: 'test-results/submission-response-failure.png', fullPage: true });

  mock.status = 200;
  await page.evaluate(() => submitToSheet());
  await expect(page.locator('#submit-success')).toBeVisible();
  await expect.poll(() => mock.requests.length).toBe(2);
  expect(await page.evaluate(() => localStorage.getItem(EOL_DRAFT_KEY))).toBeNull();
  await page.screenshot({ path: 'test-results/submission-response-success.png', fullPage: true });
});

for (const status of [500, 200]) {
  test(`Abitur standalone submission handles a ${status} response`, async ({ page }) => {
    const mock = await mockSubmissions(page, status);
    await page.goto('/abitur-mediation-media-impact.html');
    await page.evaluate(() => {
      document.getElementById('studentName').value = 'Test Student';
      document.getElementById('studentClass').value = 'Q1';
      document.getElementById('essayText').value = 'A draft that must not be lost.';
      document.getElementById('finalScore').style.display = 'block';   // as the page's own results step does
      submitToTeacher();
    });

    await expect.poll(() => mock.requests.length).toBe(1);
    if (status === 500) {
      await expect(page.locator('#submitFallback')).toBeVisible();
      await expect(page.locator('#submitSuccess')).toBeHidden();
      await expect(page.locator('#submitBtn')).toBeEnabled();
      await expect(page.locator('#essayText')).toHaveValue('A draft that must not be lost.');
    } else {
      await expect(page.locator('#submitSuccess')).toBeVisible();
      await expect(page.locator('#submitBtn')).toBeHidden();
    }
  });

  test(`grammar standalone submission handles a ${status} response`, async ({ page }) => {
    const mock = await mockSubmissions(page, status);
    await page.goto(ORIGIN + '/gr-present-perfect.html');
    await page.evaluate(() => {
      document.getElementById('inp-email').value = 'student@example.test';
      document.getElementById('exD-text').value = 'This writing stays on the page after an error.';
      showStep(TOTAL_STEPS);
      submitToSheet();
    });

    await expect.poll(() => mock.requests.length).toBe(1);
    if (status === 500) {
      await expect(page.locator('#submit-fallback')).toBeVisible();
      await expect(page.locator('#submit-success')).toBeHidden();
      await expect(page.locator('#submit-btn')).toBeEnabled();
      await expect(page.locator('#exD-text')).toHaveValue('This writing stays on the page after an error.');
    } else {
      await expect(page.locator('#submit-success')).toBeVisible();
    }
  });

  test(`Business needs analysis handles a ${status} response without losing its draft`, async ({ page }) => {
    const mock = await mockSubmissions(page, status);
    await page.goto('/business-needs-analysis.html');
    await page.evaluate(() => {
      state = { name: 'Test Student', writing: 'Keep this draft.' };
      persist();
      document.getElementById('consent').checked = true;
      submitForm();
    });

    await expect.poll(() => mock.requests.length).toBe(1);
    // Read the draft only after the page has reacted: the request is counted when it is sent,
    // before the response handler clears or keeps the draft.
    if (status === 500) {
      await expect(page.locator('#submitMessage')).toContainText('Sending failed');
      const draft = await page.evaluate(() => localStorage.getItem(STORE_KEY));
      expect(JSON.parse(draft).writing).toBe('Keep this draft.');
      await expect(page.locator('#nextBtn')).toBeEnabled();
    } else {
      await expect(page.locator('#submitMessage')).toContainText('Your answers have been sent');
      expect(await page.evaluate(() => localStorage.getItem(STORE_KEY))).toBeNull();
    }
  });

  test(`level test feedback request handles a ${status} response`, async ({ page }) => {
    const mock = await mockSubmissions(page, status);
    await page.goto(ORIGIN + '/level-test.html');
    await page.evaluate(() => buildSummary());
    await page.evaluate(() => {
      document.getElementById('result-email').value = 'student@example.test';
      requestFeedback();
    });

    await expect.poll(() => mock.requests.length).toBe(1);
    if (status === 500) {
      await expect(page.locator('#email-feedback')).toContainText('could not be sent');
      await expect(page.locator('#email-send')).toBeEnabled();
      expect(await page.evaluate(() => emailSentTo)).toBe('');
    } else {
      await expect(page.locator('#email-feedback')).toContainText('Request sent');
      await expect(page.locator('#email-send')).toBeDisabled();
    }
  });

  test(`vocab-srs progress handles a ${status} response`, async ({ page }) => {
    const mock = await mockSubmissions(page, status);
    await page.goto(ORIGIN + '/10g-south-africa-vocab-practice.html');
    await page.evaluate(() => {
      startSession(); finishSession();   // the send button only appears on the end screen
      document.getElementById('inp-name').value = 'Test Student';
      sendProgress();
    });

    await expect.poll(() => mock.requests.length).toBe(1);
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem(STORE_KEY) || '{}').name)).toBeUndefined();
    if (status === 500) {
      await expect(page.locator('#send-fb')).toContainText('That did not send');
      await expect(page.locator('#send-btn')).toBeEnabled();
    } else {
      await expect(page.locator('#send-fb')).toContainText('Your teacher has your progress');
      await expect(page.locator('#send-btn')).toHaveText('Sent ✓');
    }
  });

  test(`vocab-srs split send (RESULTS_URL) handles a ${status} response`, async ({ page }) => {
    const mock = await mockSubmissions(page, status);
    await page.goto(ORIGIN + '/10g-crossing-borders-vocab-practice.html');
    await page.evaluate(() => {
      startSession(); finishSession();
      document.getElementById('inp-name').value = 'Test Student';
      document.getElementById('inp-class').value = '10G';
      sendProgress();
    });

    await expect.poll(() => mock.requests.length).toBe(2);
    const sent = mock.requests.map(b => JSON.parse(new URLSearchParams(b).get('payload')));
    const make = sent.find(x => 'name' in x), sheet = sent.find(x => !('name' in x));
    // Make/Excel: name and overview only. Google Sheet: full results, no name.
    expect(Object.keys(make).sort()).toEqual(['cls', 'known', 'name', 'score', 'session', 'unit']);
    expect(make.score).toMatch(/^\d+ \/ \d+$/);   // first try, all rounds (Choose, Match, Fill the gap, Write)
    expect(sheet.practised).toBeTruthy();
    expect(JSON.stringify(sheet)).not.toContain('Test Student');
    if (status === 500) {
      await expect(page.locator('#send-fb')).toContainText('That did not send');
      await expect(page.locator('#send-btn')).toBeEnabled();
    } else {
      await expect(page.locator('#send-btn')).toHaveText('Sent ✓');
    }
  });

  test(`exam.js submission fallback handles a ${status} response`, async ({ page }) => {
    const mock = await mockSubmissions(page, status);
    await page.goto('/9ab-grammar-literary-review-test.html');
    await page.evaluate(() => { show('s-review'); doSubmit(); });

    await expect.poll(() => mock.requests.length).toBe(1);
    if (status === 500) {
      await expect(page.locator('#submit-fallback')).toBeVisible();
      await expect(page.locator('#s-done')).not.toHaveClass(/active/);
      await expect(page.locator('#submit-btn')).toBeEnabled();
    } else {
      await expect(page.locator('#s-done')).toHaveClass(/active/);
      await expect(page.locator('#submit-fallback')).toBeHidden();
    }
  });

  test(`university standalone submission handles a ${status} response`, async ({ page }) => {
    const mock = await mockSubmissions(page, status);
    await page.goto('/uni-pm-vocabulary.html');
    await page.evaluate(() => doSubmit(false, true));

    await expect.poll(() => mock.requests.length).toBe(1);
    await expect(page.locator('#s-done')).toHaveClass(/active/);
    if (status === 500) {
      await expect(page.locator('#done-title')).toHaveText('Submission failed');
      await expect(page.locator('#done-message')).toContainText('has not been sent');
    } else {
      await expect(page.locator('#done-title')).toHaveText('Submitted successfully!');
      await expect(page.locator('#done-message')).toContainText('has been sent');
    }
  });
}

// The IELTS newsletter tick box signs the learner up through the MailerLite form (double
// opt-in). Only a ticked box may send the address, and only after the work itself is in.
for (const c of [
  { name: 'ticked: signs up once, after the work is accepted', ticked: true, signup: { success: true }, says: 'click the link' },
  { name: 'ticked, sign-up refused: says so, the work still counts', ticked: true, signup: { success: false }, says: 'did not work' },
  { name: 'not ticked: nothing goes to MailerLite', ticked: false },
]) {
  test(`IELTS newsletter box ${c.name}`, async ({ page }) => {
    const mock = await mockSubmissions(page, 500);
    const signups = [];
    await page.route((url) => url.hostname === 'assets.mailerlite.com', async (route) => {
      signups.push({ url: route.request().url(), body: route.request().postData() });
      await route.fulfill({ status: 200, headers: { 'Access-Control-Allow-Origin': '*' }, contentType: 'application/json', body: JSON.stringify(c.signup) });
    });
    await page.goto(ORIGIN + '/ielts-writing-task2-opinion-essay.html');
    await page.fill('#inp-email', 'student@example.test');
    if (c.ticked) await page.check('#inp-newsletter');
    await page.evaluate(() => { startExercises(); showStep(TOTAL_STEPS); submitToSheet(); });
    await expect(page.locator('#submit-fallback')).toBeVisible();
    expect(signups).toHaveLength(0);   // the work was not accepted yet

    mock.status = 200;
    await page.evaluate(() => submitToSheet());
    await expect(page.locator('#submit-success')).toBeVisible();
    if (c.ticked) {
      await expect(page.locator('#eol-newsletter-status')).toContainText(c.says);
      expect(signups).toHaveLength(1);
      expect(signups[0].url).toContain('/forms/208118258688067008/subscribe');
      expect(signups[0].body).toContain('student@example.test');
    } else {
      await expect(page.locator('#eol-newsletter-status')).toHaveCount(0);
      expect(signups).toHaveLength(0);
    }
  });
}

// Oct 2026: the script rejected requests ("malformed answers") but answered 200,
// so the page told people their email was on its way.
test('level test: a 200 that says "Not sent" is shown as a failure', async ({ page }) => {
  await page.route((url) => url.hostname === 'script.google.com', (route) => route.fulfill({
    status: 200, headers: { 'Access-Control-Allow-Origin': '*' }, body: 'Not sent: no — malformed answers' }));
  await page.goto(ORIGIN + '/level-test.html');
  await page.evaluate(() => {
    buildSummary();
    document.getElementById('result-email').value = 'student@example.test';
    requestFeedback();
  });
  await expect(page.locator('#email-feedback')).toContainText('could not be sent');
  await expect(page.locator('#email-send')).toBeEnabled();
});

test('level test script says OK only when it sent the email', async () => {
  const fs = require('fs'), vm = require('vm'), path = require('path');
  const rows = [], mails = [], props = {};
  const ctx = {
    MailApp: { sendEmail: m => mails.push(m) },
    ContentService: { MimeType: {}, createTextOutput: t => ({ setMimeType: () => t }) },
    SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSheetByName: () => ({ appendRow: r => rows.push(r) }) }) },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: k => props[k], setProperty: (k, v) => { props[k] = v; } }) },
    Utilities: { formatDate: () => '2026-10-06' },
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'level-test-apps-script.gs'), 'utf8'), ctx);
  const post = answers => ctx.doPost({ parameter: { payload: JSON.stringify(
    { unit: 'level-test', email: 'student@example.test', level: 'B1', answers }) } });
  expect(post([['a1_01', 'goes'], ['r_a1_1_1', 'I don’t know']])).toBe('OK');
  expect(post([['not_in_pool', 'goes']])).toContain('Not sent');
  expect(mails).toHaveLength(1);
  expect(rows).toHaveLength(2);
});
