// build.js --check names an uncommitted edit instead of calling it "out of date".
// ponytail: edits a committed source in place, then restores with git only the files this test dirtied
// (the source and the outputs --check rewrites). A file already dirty before the test is never restored.
// Ceiling: --check itself still rewrites 10g-scottish-history.html and its answer key, so uncommitted
// edits to those two files are lost; commit them before running this spec.
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const { execFileSync, spawnSync } = require('child_process');
const ROOT = require('path').resolve(__dirname, '..');

test('--check on an uncommitted source edit says to commit first', () => {
  test.setTimeout(180000);
  const src = `${ROOT}/data/explanations.json`;
  const sh = (c, a) => spawnSync(c, a, { cwd: ROOT, encoding: 'utf8' });
  expect(execFileSync('git', ['status', '--porcelain', 'data/explanations.json'], { cwd: ROOT, encoding: 'utf8' })).toBe('');
  const dirty = () => sh('git', ['diff', '--name-only']).stdout.split('\n').filter(Boolean);
  const before = new Set(dirty());
  try {
    fs.writeFileSync(src, fs.readFileSync(src, 'utf8').replace('The text says clann', 'The text says  clann'));
    const r = sh('node', ['scripts/build.js', '--check']);
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('uncommitted changes');
    expect(r.stderr).not.toContain('out of date');
  } finally {
    const ours = dirty().filter(f => !before.has(f));
    if (ours.length) sh('git', ['checkout', '--', ...ours]);
  }
});
