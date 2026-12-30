/*
 * test-social-scorecard.js — self-check for scripts/social-scorecard.js. Run with: node test-social-scorecard.js
 * Ways it could mislead: numbers given to the wrong post, a rate from posts with no view count,
 * a small sample shown as proof, bad CSV numbers accepted.
 */
const assert = require('assert');
const { parseCsv, toCsv, matchFacebook, scorecard } = require('./scripts/social-scorecard.js');

const head = 'network,file,impressions,engagements\n';
const rows = parseCsv(head + 'linkedin,a.txt,100,4\nlinkedin,b.txt,,2\n');
assert.strictEqual(toCsv(rows), head + 'linkedin,a.txt,100,4\nlinkedin,b.txt,,2\n');
assert.throws(() => parseCsv(head + 'linkedin,a.txt,1.5k,4'));
assert.throws(() => parseCsv('wrong header\n'));

const posts = [{ file: 'a.txt', text: 'Hello', link: 'https://e.com' }, { file: 'b.txt', text: 'Bye', link: 'https://e.com' },
  { file: 'c.txt', text: 'Deck', slides: 'd' }];
const count = n => ({ summary: { total_count: n } });
const fb = matchFacebook(
  [{ id: '1_2', message: 'Edited later', reactions: count(3), comments: count(1), shares: { count: 2 } }, { id: '1_3', message: 'Hello\n\nmore', reactions: count(1) }],
  posts, { 'a.txt': { facebook: 'posted 2026-12-01' }, 'b.txt': { facebook: 'missed 2026-12-02' }, 'c.txt': { facebook: 'posted 2027-01-06 1_2' } });
assert.deepStrictEqual(fb.map(r => [r.file, r.engagements]), [['a.txt', 1], ['c.txt', 6]]);

const card = scorecard([...rows, ...fb], posts, '2027-01-10');
assert(card.includes('| linkedin | link | 2 | 3 | 4.0% | too few posts |'), card);
assert(card.includes('| facebook | slides | 1 | 6 | no data | too few posts |'), card);
console.log('✓ test-social-scorecard.js: all scorecard checks passed');
