// E2E check for exam.js checkDevTools(): a sidebar or zoom the student already had at the
// start never flags; the page shrinking by 160 px+ during the test does; neither counts as a
// typing anomaly. The window sizes are faked, since a test browser has no docked dev tools.
const { test, expect } = require('@playwright/test');

test('dev tools flag only on a change during the test, never as an anomaly', async ({ page }) => {
  await page.goto('/uni-writing-task.html');
  const r = await page.evaluate(() => {
    const win = { ow: 1600, iw: 1300, oh: 1000, ih: 900, dpr: 1 };   // a 300 px sidebar from the start
    for (const [k, v] of [['outerWidth', 'ow'], ['innerWidth', 'iw'], ['outerHeight', 'oh'], ['innerHeight', 'ih'], ['devicePixelRatio', 'dpr']]) {
      Object.defineProperty(window, k, { get: () => win[v], configurable: true });
    }
    const out = {};
    examStart(() => {});
    const before = anomalyN;   // a test browser reports navigator.webdriver, which counts once
    checkDevTools();
    out.sidebar = devToolsFlagged;
    win.dpr = 1.25; win.iw = 1040; checkDevTools(); checkDevTools();   // zoom in: new baseline
    out.zoom = devToolsFlagged;
    win.iw = 800; checkDevTools();                                       // page shrinks by 240 px
    out.docked = devToolsFlagged;
    out.anomalies = anomalyN - before;
    examStop();
    return out;
  });
  expect(r).toEqual({ sidebar: false, zoom: false, docked: true, anomalies: 0 });
});
