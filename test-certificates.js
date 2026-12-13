// Self-check for scripts/certificates.js rules (AGENTS.md: logic not reachable end-to-end without WordPress).
// Run: node test-certificates.js
const assert = require('assert');
const { check, newId, parseLearners } = require('./scripts/certificates.js');
const live = { title: 'Business English Training for Companies', format: 'live-online', paid: true, start: '2026-03-02', end: '2026-11-27', hoursUE: 40, topics: ['Meetings'] };
const free = { ...live, format: 'self-study', paid: false };

check(live, [{ name: 'Anna Example', result: 'B2' }]);                 // live + result: ok
check(free, [{ name: 'Ben Example', result: '' }]);                     // free self-study, completion only: ok
assert.throws(() => check({ ...free, paid: true }, []), /FernUSG/);     // paid self-paced: refused
assert.throws(() => check({ ...free, paid: undefined }, []), /FernUSG/); // must say paid:false explicitly
assert.throws(() => check(free, [{ name: 'Ben', result: 'B1' }]), /completion only/);
assert.throws(() => check(live, [{ name: 'Ann', result: 'B2+' }]), /CEFR/);
for (const w of ['Business English Diploma', 'telc B2 course', 'Accredited course', 'Cambridge prep', 'staatlich anerkannt'])
  assert.throws(() => check({ ...live, title: w }, []), /Wording/, w);
assert.throws(() => check({ ...live, format: 'video' }, []), /format/);
assert.match(newId(2026), /^EOT-26-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/);
assert.notStrictEqual(newId(2026), newId(2026));
assert.deepStrictEqual(parseLearners('Anna Example;B2\r\n\nBen Example\n'), [{ name: 'Anna Example', result: 'B2' }, { name: 'Ben Example', result: '' }]);
console.log('test-certificates: all checks passed');
