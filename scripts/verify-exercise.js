#!/usr/bin/env node
/*
 * verify-exercise.js — mechanical self-review for ONE freshly-authored exercise
 * page. Not part of the build graph (scripts/pipeline.js) — this checks a
 * single file the daily-exercise-draft / esl-grammar-exercise-draft skills
 * just wrote, not the 220+ legacy pages in the repo, many of which predate
 * these conventions and would need extensive allowlisting to pass. Invoke it
 * ad hoc from those skills' self-review step.
 *
 * Catches the defects both skills' self-review sections used to ask a model
 * to verify by eye:
 *   - a leftover TODO placeholder
 *   - TOTAL_STEPS not matching the highest id="step-N" in the file
 *   - a checkDropdowns()/checkDropdownsMulti() call missing its 5th argument
 *     (scoreKey) — the exact defect that shipped live on ten pages, see
 *     CLAUDE.md's "Ten pages were silently not grading" note
 *   - UNIT not matching the filename slug
 *   - state missing its scores: {} property
 *   - a menu section whose right answer is always in the same slot
 *   - SHEET_URL still the template's stale default, a placeholder, or not
 *     the webhook its prefix routes to (CLAUDE.md "Classes … and routing")
 *
 * Abitur writing packs are built from their own template, not exercise.js:
 * no steps, no state object, no dropdowns, and the webhook lives in
 * WEBHOOK_URL. For a page like that only the checks that apply run — no TODO,
 * UNIT, the Abitur webhook, and the canonical TEACHER_EMAIL — so a new pack
 * no longer fails 3 of 6 checks for not being something it never was.
 *
 * Reuses matchBracket/splitArgs/unitOf from extract-graded.js rather than
 * reinventing bracket-aware parsing — checkDropdowns() calls and the state
 * object literal are routinely written across several lines in this repo, so
 * a per-line regex would silently miss defects in exactly that style.
 *
 * Usage:  node scripts/verify-exercise.js <file.html>
 * Exit codes: 0 = all checks passed, 1 = one or more checks failed,
 *             2 = usage error (missing/unreadable file argument)
 */
const fs = require('fs');
const path = require('path');
const { matchBracket, splitArgs, unitOf, gradedCalls, gapDetail } = require('./extract-graded.js');

const ROOT = path.join(__dirname, '..');

function lineOf(src, idx) { return src.slice(0, idx).split('\n').length; }

function checkTodo(src) {
  const lines = [];
  const re = /TODO/g;
  let m;
  while ((m = re.exec(src))) lines.push(lineOf(src, m.index));
  return { ok: lines.length === 0, lines: lines };
}

function checkTotalSteps(src) {
  const declared = (src.match(/var\s+TOTAL_STEPS\s*=\s*(\d+)/) || [])[1];
  const ids = [];
  const re = /id="step-(\d+)"/g;
  let m;
  while ((m = re.exec(src))) ids.push(Number(m[1]));
  const highest = ids.length ? Math.max.apply(null, ids) : null;
  return {
    ok: declared != null && highest != null && Number(declared) === highest,
    declared: declared == null ? null : Number(declared),
    highest: highest,
  };
}

function checkDropdownArgs(src) {
  const calls = [];
  const re = /checkDropdowns(Multi)?\s*\(/g;
  let m;
  while ((m = re.exec(src))) {
    const paren = src.indexOf('(', m.index);
    const endP = matchBracket(src, paren);
    if (endP < 0) {
      calls.push({ line: lineOf(src, m.index), ok: false, argCount: 0, note: 'unterminated call' });
      continue;
    }
    const args = splitArgs(src.slice(paren + 1, endP));
    calls.push({ line: lineOf(src, m.index), ok: args.length >= 5, argCount: args.length });
  }
  return { calls: calls, ok: calls.every(function (c) { return c.ok; }) };
}

function checkUnit(src, file) {
  const unit = unitOf(src);
  const slug = path.basename(file, '.html');
  return { ok: unit === slug, unit: unit, slug: slug };
}

function checkStateScores(src) {
  const m = /\bvar\s+state\s*=\s*\{/.exec(src);
  if (!m) return { ok: false, note: 'no `var state = {…}` literal found' };
  const openIdx = m.index + m[0].length - 1;
  const endIdx = matchBracket(src, openIdx);
  if (endIdx < 0) return { ok: false, note: 'unterminated state object literal' };
  const block = src.slice(openIdx, endIdx + 1);
  return { ok: /\bscores\s*:/.test(block), note: null };
}

// Where each prefix's submissions must go (CLAUDE.md, "Webhooks"). Business,
// University, IT, ESL and IELTS use an Apps Script; more than one is in use, so any
// /exec URL passes for those except the template's own default.
const HOOK_Y7 = 'https://hook.eu1.make.com/1gx46wea33yguetah95oy4j8asbyafqm';
const HOOK_Y9 = 'https://hook.eu1.make.com/c7l77qol3rrinfo0qjjol38uy1flvkhj';
const HOOK_ABITUR = 'https://hook.eu1.make.com/wdia5iljcraay8rfqijkacgb5i9jjfod';
const TEACHER = 'learn@englishonline.training';
// University English pages post to the university sheet (Shaun, 2026-10-20). The roleplay
// page runs its own Apps Script and stays as it is unless Shaun says otherwise.
const UNI_SHEET = 'https://script.google.com/macros/s/AKfycbwwbV6ufw7QX8meNGyOwiVdkqNpQ8yckdXmsbFqysJwWqAfCWaR_eC9RH41LaqmYyZOeA/exec';
const UNI_OWN_SCRIPT = ['uni-roleplay-building-relationships.html'];
// The old Year 9 Apps Script (the "year 9" sheet) — _template.html's default until
// 2026-10-16. Nothing should post there any more.
const TEMPLATE_DEFAULT = 'AKfycbw2eqOCB6XKREIOXuqn2fCL067CdMm20MmiTFMt9GmRUEn12vLl8gJbHL1UfbKmCP7W';

function checkSheetUrl(src, file) {
  const url = (src.match(/var\s+SHEET_URL\s*=\s*['"]([^'"]*)['"]/) || [])[1];
  if (!url) return { ok: false, detail: 'no SHEET_URL found' };
  if (url.indexOf(TEMPLATE_DEFAULT) !== -1) return { ok: false, detail: 'still the old Year 9 Apps Script URL (_template.html\'s former default) — replace it' };
  if (/PASTE|TODO|HERE/.test(url)) return { ok: false, detail: 'placeholder: ' + url };
  const f = path.basename(file).toLowerCase();
  let want = null;
  if (/^(7[gca]|8[gc])-/.test(f)) want = HOOK_Y7;
  else if (/^(9[gc]|10[gc]|msa)-/.test(f)) want = HOOK_Y9;
  else if (/^uni-/.test(f) && UNI_OWN_SCRIPT.indexOf(f) === -1) want = UNI_SHEET;
  if (want) return { ok: url === want, detail: url === want ? null : 'expected ' + want + ' for this prefix, found ' + url };
  if (/^(be|uni|it|esl|ielts|gr)-/.test(f)) {
    const ok = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url);
    return { ok: ok, detail: ok ? null : 'expected a Google Apps Script /exec URL, found ' + url };
  }
  return { ok: true, detail: 'no routing rule for this prefix — check by hand' };
}

// An Abitur pack: its own template, no exercise.js, submits via WEBHOOK_URL.
function isPack(src) {
  return !/<script[^>]+src=["'][./]*exercise\.js/.test(src) && /var\s+WEBHOOK_URL\s*=/.test(src);
}

function checkPackWebhook(src, file) {
  const url = (src.match(/var\s+WEBHOOK_URL\s*=\s*['"]([^'"]*)['"]/) || [])[1];
  if (!/^abitur-/.test(path.basename(file).toLowerCase())) {
    return { ok: true, detail: 'no routing rule for this prefix — check by hand (' + url + ')' };
  }
  return { ok: url === HOOK_ABITUR, detail: url === HOOK_ABITUR ? null : 'expected ' + HOOK_ABITUR + ', found ' + url };
}

function checkTeacherEmail(src) {
  const email = (src.match(/var\s+TEACHER_EMAIL\s*=\s*['"]([^'"]*)['"]/) || [])[1];
  if (!email) return { ok: false, detail: 'no TEACHER_EMAIL found' };
  return { ok: email === TEACHER, detail: email === TEACHER ? null : 'expected ' + TEACHER + ', found ' + email };
}

/* STYLE.md §2.5 lesson as a check (2026-12-21): "Typed transformation keys accept every
   correct word order". For each typed gap in data/explanations.json, an accepted answer
   that starts or ends with a time phrase must also be accepted with that phrase at the
   other end, and the fronted form with and without its comma (normAns in exercise.js
   keeps inner commas, so the two are different answers).
   ponytail: a fixed list of time-phrase shapes, and "by …" agents are not checked; a
   phrase outside the list passes unchecked. Add a shape when a report shows one. */
const UNITS = '(?:week|month|year|night|weekend|summer|winter|spring|autumn|term|time|monday|tuesday|wednesday|thursday|friday|saturday|sunday)';
const TIME = '(?:yesterday|today|tomorrow|tonight|last ' + UNITS + '|next ' + UNITS + '|this ' + UNITS + '|every ' + UNITS + '|on \\w+days?|in \\d{4}|in the (?:morning|afternoon|evening)|at the weekend|\\w+ (?:days?|weeks?|months?|years?) ago)';
function checkTimeOrder(sections) {
  const norm = a => String(a).toLowerCase().replace(/[.!?]+$/, '').replace(/\s+/g, ' ').trim();
  const front = new RegExp('^(' + TIME + '),? (.+)$'), end = new RegExp('^(.+) (' + TIME + ')$');
  const missing = [];
  Object.keys(sections || {}).forEach(function (sk) {
    const sec = sections[sk];
    if (!sec.typed) return;
    Object.keys(sec.gaps || {}).forEach(function (gk) {
      const acc = (sec.gaps[gk].accept || [sec.gaps[gk].correct]).map(norm);
      const has = a => acc.indexOf(a) !== -1;
      acc.forEach(function (a) {
        let m = a.match(front), t, core;
        if (m) { t = m[1]; core = m[2]; } else if ((m = a.match(end))) { core = m[1]; t = m[2]; } else return;
        [core + ' ' + t, t + ', ' + core, t + ' ' + core].forEach(function (want) {
          if (!has(want)) missing.push(sk + '.' + gk + ': "' + want + '"');
        });
      });
    });
  });
  return Array.from(new Set(missing));
}

// Sections where the key sits in the same menu slot in every gap, so a learner can
// score full marks without reading (61 live sections had this, 2027-01-02).
// ponytail: sections under 4 gaps are skipped, as one slot can come up by chance there.
function fixedAnswerSlots(src) {
  return gradedCalls(src).filter(function (c) {
    const slots = c.ids.map(function (g) { return gapDetail(src, c, g); })
      .filter(function (d) { return d && d.opts.length; })
      .map(function (d) { return d.opts.indexOf([].concat(d.answer)[0]); });
    return slots.length > 3 && new Set(slots).size === 1;
  }).map(function (c) { return c.scoreKey; });
}

function main() {
  const args = process.argv.slice(2);
  if (args.length !== 1) {
    console.error('usage: node scripts/verify-exercise.js <file.html>');
    process.exit(2);
  }
  const file = args[0];
  const abs = path.isAbsolute(file) ? file : path.join(process.cwd(), file);
  if (!fs.existsSync(abs)) {
    console.error('verify-exercise: cannot read ' + file);
    process.exit(2);
  }
  const src = fs.readFileSync(abs, 'utf8');
  const rel = path.relative(ROOT, abs);
  const results = [];

  const todo = checkTodo(src);
  results.push({ name: 'no leftover TODO', ok: todo.ok,
    detail: todo.ok ? null : 'TODO found at line(s) ' + todo.lines.join(', ') });

  if (isPack(src)) {
    const unit = checkUnit(src, file);
    results.push({ name: 'UNIT matches filename slug', ok: unit.ok,
      detail: unit.ok ? "UNIT = '" + unit.unit + "'"
        : 'UNIT = ' + (unit.unit ? "'" + unit.unit + "'" : '(not found)') + ", filename slug = '" + unit.slug + "'" });
    const hook = checkPackWebhook(src, file);
    results.push({ name: 'WEBHOOK_URL routes to the Abitur webhook', ok: hook.ok, detail: hook.detail });
    const mail = checkTeacherEmail(src);
    results.push({ name: 'TEACHER_EMAIL is the public teacher address', ok: mail.ok, detail: mail.detail });
    return report(rel, results, ' (Abitur pack template: step, state and dropdown checks do not apply)');
  }

  // A spaced-repetition vocab page: vocab-srs.js runs it, so there are no steps,
  // no state object and no dropdowns. It names its unit PAGE_UNIT (not UNIT, which
  // would switch on exercise.js's draft-resume prompt).
  if (/<script[^>]+src=["'][./]*vocab-srs\.js/.test(src)) {
    const pu = (src.match(/var\s+PAGE_UNIT\s*=\s*['"]([^'"]*)['"]/) || [])[1];
    const slug = path.basename(file, '.html');
    results.push({ name: 'PAGE_UNIT matches filename slug', ok: pu === slug,
      detail: 'PAGE_UNIT = ' + (pu ? "'" + pu + "'" : '(not found)') + ", filename slug = '" + slug + "'" });
    results.push({ name: 'WORDS list declared', ok: /var\s+WORDS\s*=\s*\[/.test(src), detail: null });
    const hook = checkSheetUrl(src, file);
    results.push({ name: 'SHEET_URL routes to the right webhook', ok: hook.ok, detail: hook.detail });
    return report(rel, results, ' (vocab-srs.js page: step, state and dropdown checks do not apply)');
  }

  const steps = checkTotalSteps(src);
  results.push({ name: 'TOTAL_STEPS matches highest id="step-N"', ok: steps.ok,
    detail: 'TOTAL_STEPS = ' + (steps.declared == null ? '(not found)' : steps.declared) +
      ', highest step id = ' + (steps.highest == null ? '(none found)' : steps.highest) });

  const dd = checkDropdownArgs(src);
  const bad = dd.calls.filter(function (c) { return !c.ok; });
  results.push({
    name: 'every checkDropdowns()/checkDropdownsMulti() call has 5 arguments',
    ok: dd.calls.length === 0 ? true : dd.ok,
    detail: dd.calls.length === 0
      ? 'no checkDropdowns() calls found'
      : bad.length
        ? bad.map(function (c) { return 'line ' + c.line + ': only ' + c.argCount + ' argument(s), missing scoreKey'; }).join('; ')
        : dd.calls.length + ' call(s), all pass 5 arguments',
  });

  const fixed = fixedAnswerSlots(src);
  results.push({ name: "the right answer's position varies in every menu section (STYLE.md §2.3)", ok: !fixed.length,
    detail: fixed.length ? 'always in the same place: ' + fixed.join(', ') : null });

  const unit = checkUnit(src, file);
  results.push({ name: 'UNIT matches filename slug', ok: unit.ok,
    detail: unit.ok ? "UNIT = '" + unit.unit + "'"
      : 'UNIT = ' + (unit.unit ? "'" + unit.unit + "'" : '(not found)') + ", filename slug = '" + unit.slug + "'" });

  const scores = checkStateScores(src);
  results.push({ name: 'state declares scores: {}', ok: scores.ok,
    detail: scores.ok ? null : (scores.note || 'no `scores:` key found in the state object literal') });

  const hook = checkSheetUrl(src, file);
  results.push({ name: 'SHEET_URL routes to the right webhook', ok: hook.ok, detail: hook.detail });

  const expl = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'explanations.json'), 'utf8'))[path.basename(file, '.html')];
  const order = checkTimeOrder(expl);
  results.push({ name: 'typed keys accept the time phrase at either end (STYLE.md §2.5)', ok: !order.length,
    detail: order.length ? 'add to accept and the page key: ' + order.slice(0, 5).join('; ') + (order.length > 5 ? ' … +' + (order.length - 5) : '') : null });

  report(rel, results, '');
}

function report(rel, results, note) {
  console.log('verify-exercise: ' + rel + note + '\n');
  results.forEach(function (r) { console.log('  ' + (r.ok ? '✓' : '✗') + ' ' + r.name + (r.detail ? '  —  ' + r.detail : '')); });
  const passed = results.filter(function (r) { return r.ok; }).length;
  console.log('\nverify-exercise: ' + passed + '/' + results.length + ' checks passed' +
    (passed === results.length ? '' : ' — fix the ✗ items above before publishing'));
  process.exit(passed === results.length ? 0 : 1);
}

if (require.main === module) main();
module.exports = { checkTimeOrder };
