// A hand edit to index.html (title, H1, ...) must survive `node scripts/build.js` on a branch,
// while its generated blocks stay at the merge-base. ponytail: edits the working tree and restores it with git.
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const { execFileSync, spawnSync } = require('child_process');
const ROOT = require('path').resolve(__dirname, '..');
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8' });

test('branch build keeps a hand-edited index.html title and H1', () => {
  test.setTimeout(180000);
  test.skip(git('rev-parse', '--abbrev-ref', 'HEAD').trim() === 'main', 'branch-only behaviour');
  expect(git('status', '--porcelain', 'index.html')).toBe('');
  const file = `${ROOT}/index.html`;
  try {
    fs.writeFileSync(file, fs.readFileSync(file, 'utf8')
      .replace(/<title>[^<]*<\/title>/, '<title>Hand edit marker</title>')
      .replace(/(<h1>)[^<]*/, '$1Hand edit H1'));
    const r = spawnSync('node', ['scripts/build.js'], { cwd: ROOT, encoding: 'utf8' });
    expect(r.status).toBe(0);
    const out = fs.readFileSync(file, 'utf8');
    expect(out).toContain('<title>Hand edit marker</title>');
    expect(out).toContain('<h1>Hand edit H1');
    const base = git('merge-base', 'HEAD', 'origin/main').trim();
    const blocks = (t) => (t.match(/<!-- (\w+):START[\s\S]*?<!-- \1:END -->/g) || []).join('\n');
    expect(blocks(out)).toBe(blocks(git('show', `${base}:index.html`)));
  } finally {
    git('checkout', '--', 'index.html');
  }
});
