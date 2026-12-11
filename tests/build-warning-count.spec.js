// A plain `node scripts/build.js` prints known `⚠ WARN [` lines as one count, not a list.
// ponytail: runs the whole build once (~1 min); the count itself is not pinned, only that it is a count.
const { test, expect } = require('@playwright/test');
const { spawnSync } = require('child_process');
const ROOT = require('path').resolve(__dirname, '..');

test('build prints known warnings as a count', () => {
  test.setTimeout(300000);
  const r = spawnSync('node', ['scripts/build.js'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 28 });
  expect(r.status).toBe(0);
  expect(r.stdout + r.stderr).not.toMatch(/^⚠ WARN \[/m);
  expect(r.stdout).toMatch(/^⚠ \d+ known warnings not listed/m);
});
