// payhip_click and mailerlite_click go to GA4 property 343028725 (stream G-433XX61W7J), after consent only.
const { test, expect } = require('@playwright/test');

const PAGE = '/abitur-writing-summaries-aims-ambitions.html';
const GA_ID = 'G-433XX61W7J';

async function open(page, consent) {
  await page.route(/googletagmanager\.com|clarity\.ms|mailerlite\.com|payhip\.com/, (r) => r.abort());
  if (consent) await page.addInitScript(() => localStorage.setItem('eol_consent', 'granted-clarity'));
  await page.goto(PAGE);
  await page.evaluate(() => {
    document.body.insertAdjacentHTML('beforeend',
      '<a id="pay" href="https://payhip.com/b/wXjUl" target="_blank">p</a>'
      + '<a id="ml" href="https://assets.mailerlite.com/x" target="_blank">m</a>');
    document.addEventListener('click', (e) => e.preventDefault()); // no navigation; runs after consent.js's capture listener
  });
}
const events = (page) => page.evaluate(() => (window.dataLayer || [])
  .filter((x) => x && x[0] === 'event').map((x) => ({ name: x[1], send_to: x[2].send_to })));

test('payhip link click sends payhip_click to the activities stream', async ({ page }) => {
  await open(page, true);
  await page.click('#pay');
  expect(await events(page)).toEqual([{ name: 'payhip_click', send_to: GA_ID }]);
});

test('MailerLite link and signup button send mailerlite_click', async ({ page }) => {
  await open(page, true);
  await page.click('#ml');
  await page.click('.eol-signup button[type=submit]');
  expect(await events(page)).toEqual([
    { name: 'mailerlite_click', send_to: GA_ID },
    { name: 'mailerlite_click', send_to: GA_ID },
  ]);
});

test('no consent: no event is recorded', async ({ page }) => {
  await open(page, false);
  await page.click('#pay');
  expect(await events(page)).toEqual([]);
});
