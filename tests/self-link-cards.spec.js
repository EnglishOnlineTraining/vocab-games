// A card must open another page. The Commercial Real Estate glossary's "Property Management Vocabulary" card opened itself (2026-12-22).
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

test('no activity card links to its own page', () => {
  const root = path.join(__dirname, '..');
  const bad = fs.readdirSync(root).filter((f) => f.endsWith('.html')
    && fs.readFileSync(path.join(root, f), 'utf8').includes(`class="activity-card" href="${f}"`));
  expect(bad).toEqual([]);
});
