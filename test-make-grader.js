/*
 * test-make-grader.js — proves make-grader.js agrees with what the pages actually
 * mark, for every unit in data/answer-keys/.
 *
 * The bug this guards against scored a 100%-correct submission as 0/N in production.
 * So the central case here is exactly that: build a perfect submission from the
 * answer key, flatten it the way submitToSheet() does for a Make target, and require
 * full marks. Then the same for an all-blank paper, a partially-wrong paper, and the
 * delimiter safety the unflat() parser depends on.
 *
 *   node test-make-grader.js
 */
const fs = require('fs');
const path = require('path');
const { unflat, gradeSubmission, BLANK, BLANK_LEGACY } = require('./make-grader.js');

const DIR = path.join(__dirname, 'data', 'answer-keys');
const units = fs.readdirSync(DIR).filter(f => f.endsWith('.json') && f !== 'index.json').sort();

/* verbatim from exercise.js */
function eolFlat(o) {
  if (o == null) return '';
  if (typeof o !== 'object') return String(o);
  return Object.keys(o).map(k => k + ': ' + (o[k] === '' || o[k] == null ? BLANK : o[k])).join(' | ');
}
function eolFlattenForMake(payload) {
  const out = {};
  for (const k in payload) {
    const v = payload[k];
    out[k] = (v && typeof v === 'object' && !(v instanceof Array)) ? eolFlat(v) : v;
  }
  return out;
}

function submissionFor(key, pick) {
  const raw = { unit: key.unit, name: 'Test', cls: 'ZZ-TEST' };
  for (const [sk, sec] of Object.entries(key.sections)) {
    const o = {};
    for (const [g, gap] of Object.entries(sec.gaps)) o[g] = pick(gap, g, sk);
    raw[sec.field || sk] = Object.assign(raw[sec.field || sk] || {}, o);
  }
  return eolFlattenForMake(raw);
}

let fail = 0, gaps = 0, delim = 0;
const check = (cond, msg) => { if (!cond) { console.error('  FAIL ' + msg); fail++; } };

for (const f of units) {
  const key = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));

  // 1. A perfect paper must score full marks. This is the regression that mattered.
  const perfect = gradeSubmission(submissionFor(key, g => g.correct), key);
  check(perfect.correct === perfect.total && perfect.total > 0,
        key.unit + ': perfect paper scored ' + perfect.correct + '/' + perfect.total);
  check(perfect.wrong.length === 0, key.unit + ': perfect paper listed wrong answers');
  gaps += perfect.total;

  // 2. Every accepted alternative on a multi-answer gap must also score.
  const lastAccept = gradeSubmission(submissionFor(key, g => g.accept[g.accept.length - 1]), key);
  check(lastAccept.correct === lastAccept.total,
        key.unit + ': last accepted value scored ' + lastAccept.correct + '/' + lastAccept.total);

  // 3. An untouched paper scores zero, and every gap is reported as unanswered
  //    rather than as an answer of whatever the placeholder happens to be.
  const blank = gradeSubmission(submissionFor(key, () => ''), key);
  check(blank.correct === 0, key.unit + ': blank paper scored ' + blank.correct);
  check(blank.wrong.length === blank.total && blank.wrong.every(w => w.includes('gave (blank)')),
        key.unit + ': blank gaps not all reported as unanswered');

  // 3b. Rows written before the marker changed carry the em dash. Those must read as
  //     unanswered too — except on a gap where the em dash is a legal answer.
  const legacyRow = gradeSubmission(submissionFor(key, () => BLANK_LEGACY), key);
  const emDashGaps = Object.values(key.sections)
    .reduce((n, sec) => n + Object.values(sec.gaps).filter(g => g.accept.includes(BLANK_LEGACY)).length, 0);
  check(legacyRow.correct === emDashGaps,
        key.unit + ': legacy em-dash row scored ' + legacyRow.correct + ', expected ' + emDashGaps);

  // 4. The parser's delimiters must not occur inside any answer value.
  for (const sec of Object.values(key.sections)) {
    for (const gap of Object.values(sec.gaps)) {
      for (const a of gap.accept) {
        if (/ \| |: /.test(String(a))) { delim++; console.error('  FAIL delimiter in answer: ' + key.unit + ' ' + a); fail++; }
      }
    }
  }
}

// 5. One wrong answer must be reported as wrong, and the rest still right.
//    Gap ids repeat across sections (every section has a g1), so this has to target
//    one section *and* one id, not the id alone.
const sample = JSON.parse(fs.readFileSync(path.join(DIR, units[0]), 'utf8'));
const firstSk = Object.keys(sample.sections)[0];
const firstGap = Object.keys(sample.sections[firstSk].gaps)[0];
const oneWrong = gradeSubmission(
  submissionFor(sample, (g, id, sk) => (sk === firstSk && id === firstGap ? 'ZZ_NOT_AN_OPTION' : g.correct)), sample);
check(oneWrong.correct === oneWrong.total - 1, 'one-wrong case scored ' + oneWrong.correct + '/' + oneWrong.total);
check(oneWrong.wrong.length === 1 && oneWrong.wrong[0].includes('ZZ_NOT_AN_OPTION'),
      'one-wrong case did not name the wrong answer');

// 6. An unflattened payload (the Apps Script shape) must still grade.
const objPayload = { unit: sample.unit };
for (const [sk, sec] of Object.entries(sample.sections)) {
  objPayload[sk] = {};
  for (const [g, gap] of Object.entries(sec.gaps)) objPayload[sk][g] = gap.correct;
}
const asObject = gradeSubmission(objPayload, sample);
check(asObject.correct === asObject.total, 'unflattened payload scored ' + asObject.correct + '/' + asObject.total);

// 7. The legacy em-dash blank marker must still read as blank on old rows — except
//    where the em dash is itself a legal answer, which is the collision that forced
//    the marker change. esl-articles keys five gaps to '—' meaning "no article".
const legacy = JSON.parse(fs.readFileSync(path.join(DIR, 'esl-articles.json'), 'utf8'));
const legacyPerfect = gradeSubmission(submissionFor(legacy, g => g.correct), legacy);
check(legacyPerfect.correct === legacyPerfect.total,
      'esl-articles perfect paper scored ' + legacyPerfect.correct + '/' + legacyPerfect.total
      + ' — the em-dash answer is being read as blank');
const legacyBlank = gradeSubmission(submissionFor(legacy, g => (g.accept.includes('—') ? '' : g.correct)), legacy);
check(legacyBlank.correct === legacyBlank.total - 5,
      'esl-articles with the five em-dash gaps blank scored ' + legacyBlank.correct + '/' + legacyBlank.total);

// 7b. Every section must be read from a field the page really sends. The cases above
//     build their payload from the key, so a key named exB for a page that sends ex2
//     passed them all while every live submission graded 0 (7g-tudor-past-perfect,
//     found by item analysis 2026-10-17).
const X = require('./scripts/extract-graded.js');
const pageOf = {};
for (const f of fs.readdirSync(__dirname).filter(f => f.endsWith('.html') && !f.startsWith('_'))) {
  const src = fs.readFileSync(path.join(__dirname, f), 'utf8'), u = X.unitOf(src);
  if (u && !pageOf[u]) pageOf[u] = src;
}
for (const f of units) {
  const key = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')), src = pageOf[key.unit];
  if (!src) continue;
  for (const [sk, sec] of Object.entries(key.sections)) {
    const field = sec.field || sk;
    // The payload literal assigns the field a value (`ex2: eolFlat(state.exB)`,
    // `exA: answersOf(…)`). The state setup line `exB: {}` does not count: it matched
    // on 8 pages that send exB's answers as ex2.
    check(new RegExp('\\b' + field + '\\s*:\\s*(?!\\{)[\\w(]').test(src),
          key.unit + ': key section ' + sk + ' reads field ' + field + ', which the page never sends');
  }
}

// 7c. A page that sends the visible option text (optText in its payload: the it-* pages)
//     while its option values are a/b/c must still grade: the right option's text scores,
//     every other option's text does not. Item analysis read 0 % on all 20 gaps of
//     it-working-in-it although learners had answered well (found 2026-12-30).
let textUnits = 0;
for (const f of units) {
  const key = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')), src = pageOf[key.unit];
  if (!src || !/function optText\(/.test(src)) continue;
  textUnits++;
  const pairs = (id, sk) => X.gapDetail(src, { prefix: key.sections[sk].prefix, answers: {} }, id).pairs;
  const right = gradeSubmission(submissionFor(key, (g, id, sk) => pairs(id, sk).find(p => p.value === g.correct).text), key);
  check(right.correct === right.total, key.unit + ': right option texts scored ' + right.correct + '/' + right.total);
  for (const i of [0, 1]) {
    const wrong = gradeSubmission(submissionFor(key, (g, id, sk) => pairs(id, sk).filter(p => p.value !== g.correct)[i].text), key);
    check(wrong.correct === 0, key.unit + ': wrong option texts scored ' + wrong.correct + '/' + wrong.total);
  }
}
check(textUnits > 0, 'no page sends option text: case 7c tests nothing');

// 8. An unknown unit must degrade to a message, not throw.
check(gradeSubmission({ unit: 'nope' }, null).text.startsWith('No answer key'), 'unknown unit not handled');

console.log((fail ? 'FAILED — ' + fail + ' problem(s)' : 'PASS')
  + ': ' + units.length + ' units, ' + gaps + ' gaps graded, ' + delim + ' delimiter collisions');
process.exit(fail ? 1 : 0);
