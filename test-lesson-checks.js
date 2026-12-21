#!/usr/bin/env node
/* Pins the STYLE.md §2.5 lessons that are enforced as checks in scripts/verify-exercise.js.
   Each new lesson that can be checked adds its check there and a case here. */
const assert = require('assert');
const { checkTimeOrder } = require('./scripts/verify-exercise.js');

const sec = accept => ({ exC: { typed: true, gaps: { g1: { correct: accept[0], accept } } } });
// Word order (2026-10-17): a time phrase at either end, fronted with and without comma.
assert.deepStrictEqual(checkTimeOrder(sec(['We were told the story yesterday',
  'Yesterday, we were told the story', 'Yesterday we were told the story'])), []);
assert.deepStrictEqual(checkTimeOrder(sec(['We were told the story yesterday'])),
  ['exC.g1: "yesterday, we were told the story"', 'exC.g1: "yesterday we were told the story"']);
assert.deepStrictEqual(checkTimeOrder(sec(['In 2008, an apology was offered'])).length, 2);
// Not a time phrase, and not a typed section: nothing to check.
assert.deepStrictEqual(checkTimeOrder(sec(['He was last seen near the river'])), []);
assert.deepStrictEqual(checkTimeOrder({ exA: { gaps: { g1: { correct: 'next year', accept: ['x next year'] } } } }), []);
console.log('test-lesson-checks: ok');

// Low-risk gate (scripts/check-low-risk.js): only widened keys may auto-merge.
const { checkFile } = require('./scripts/check-low-risk.js');
const page = key => '<p>x</p>\n<script>\nvar KEY_C = ' + key + ';\nfunction f(){}\n</script>\n';
const ex = (accept, label) => JSON.stringify({ u: { exC: { typed: true, gaps: { g1: { label: label || 'L', correct: 'a', accept, why: 'w' } } } } });
assert.deepStrictEqual(checkFile('u.html', page("{ g1: ['a'] }"), page("{ g1: ['a', 'b'] }")), []);
assert.strictEqual(checkFile('u.html', page("{ g1: ['a', 'b'] }"), page("{ g1: ['a'] }")).length, 1);       // narrowed
assert.strictEqual(checkFile('u.html', page("{ g1: ['a'] }"), page("{ g1: ['a'] }").replace('f(){}', 'f(){x()}')).length, 1); // code
assert.deepStrictEqual(checkFile('data/explanations.json', ex(['a']), ex(['a', 'b'])), []);
assert.strictEqual(checkFile('data/explanations.json', ex(['a']), ex(['a'], 'M')).length, 1);                  // label edited
assert.strictEqual(checkFile('exercise.js', 'a', 'b').length, 1);
assert.deepStrictEqual(checkFile('data/item-changes.json', '[{"a":1}]', '[{"a":1},{"b":2}]'), []);
assert.strictEqual(checkFile('data/item-changes.json', '[{"a":1}]', '[{"a":2}]').length, 1);
console.log('test-lesson-checks: low-risk gate ok');
