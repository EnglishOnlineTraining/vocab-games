#!/usr/bin/env node
/*
 * check-low-risk.js — the gate for a pull request labelled `low-risk`, which GitHub may
 * merge without Shaun (auto-merge once "Check generated files" passes). Such a PR may only
 * WIDEN answer keys: accept more correct answers for gaps that already exist, and log the
 * change in data/item-changes.json. Anything else fails, and the PR then waits for a human.
 *
 * Allowed:
 *   - data/explanations.json: per gap, `accept` gains answers and loses none, and its `why`
 *     line may be reworded to explain them; nothing else changes (no gap, section or unit
 *     added or removed, no label or `correct` edited).
 *   - root *.html pages: only the KEY / KEY_* / ANSWERS* literals and the generated
 *     `var EXPLAIN = …` and JSON-LD lines change; each key keeps every answer it had.
 *   - data/answer-keys/*.json and data/lastmod.json: generated; build.js --check pins them.
 *   - data/item-changes.json: earlier entries unchanged, new entries appended.
 * ponytail: page keys are read by evaluating their literal (PR code already runs in CI
 *   through build.js); a key written as anything but a literal fails the gate, which is
 *   the safe side.
 *
 * Usage: node scripts/check-low-risk.js <base-ref>     exit 0 = low risk, 1 = not
 */
const { execFileSync } = require('child_process');
const { matchBracket } = require('./extract-graded.js');

const KEY_RE = /var\s+(KEY(?:_\w+)?|ANSWERS\w*)\s*=\s*/g;

function superset(oldV, newV, where, errs) {
  const arr = v => (Array.isArray(v) ? v : [v]);
  if (oldV && typeof oldV === 'object' && !Array.isArray(oldV)) {
    if (!newV || typeof newV !== 'object' || Array.isArray(newV)) return errs.push(where + ': shape changed');
    for (const k of Object.keys(oldV)) {
      if (!(k in newV)) errs.push(where + '.' + k + ': removed');
      else superset(oldV[k], newV[k], where + '.' + k, errs);
    }
    for (const k of Object.keys(newV)) if (!(k in oldV)) errs.push(where + '.' + k + ': added');
    return;
  }
  const n = arr(newV);
  for (const a of arr(oldV)) if (n.indexOf(a) === -1) errs.push(where + ': no longer accepts "' + a + '"');
}

// The page with its key literals and the generated EXPLAIN line cut out, plus the keys.
function splitPage(src) {
  const keys = {};
  let rest = '', last = 0, m;
  KEY_RE.lastIndex = 0;
  while ((m = KEY_RE.exec(src))) {
    const open = m.index + m[0].length, close = matchBracket(src, open);
    if (close < 0) throw new Error(m[1] + ' is not a literal');
    keys[m[1]] = new Function('return ' + src.slice(open, close + 1))();
    rest += src.slice(last, open);
    last = KEY_RE.lastIndex = close + 1;
  }
  rest += src.slice(last);
  return { keys, rest: rest.replace(/^.*var EXPLAIN = .*$/m, '').replace(/^<script type="application\/ld\+json">.*$/gm, '') };
}

function checkFile(file, oldSrc, newSrc) {
  const errs = [];
  if (oldSrc == null || newSrc == null) return [file + ': added or deleted'];
  if (file === 'data/explanations.json') {
    const o = JSON.parse(oldSrc), n = JSON.parse(newSrc);
    const strip = x => JSON.stringify(x, (k, v) => (k === 'accept' || k === 'why' ? undefined : v));
    if (strip(o) !== strip(n)) errs.push(file + ': changes more than accept lists and why lines');
    for (const u of Object.keys(o)) for (const s of Object.keys(o[u] || {})) for (const g of Object.keys((o[u][s] || {}).gaps || {})) {
      const og = o[u][s].gaps[g], ng = (((n[u] || {})[s] || {}).gaps || {})[g] || {};
      superset(og.accept || [og.correct], ng.accept || [ng.correct], file + ' ' + u + '.' + s + '.' + g, errs);
    }
  } else if (file === 'data/item-changes.json') {
    const o = JSON.parse(oldSrc), n = JSON.parse(newSrc);
    if (JSON.stringify(n.slice(0, o.length)) !== JSON.stringify(o)) errs.push(file + ': an earlier entry changed');
  } else if (/^data\/answer-keys\/[^/]+\.json$/.test(file) || file === 'data/lastmod.json') {
    // generated from the page; build.js --check fails if it does not match
  } else if (/^[^/]+\.html$/.test(file)) {
    let o, n;
    try { o = splitPage(oldSrc); n = splitPage(newSrc); } catch (e) { return [file + ': ' + e.message]; }
    if (o.rest !== n.rest) errs.push(file + ': changes outside the answer key');
    superset(o.keys, n.keys, file, errs);
  } else errs.push(file + ': not a file a low-risk PR may change');
  return errs;
}

function main() {
  const base = process.argv[2];
  if (!base) { console.error('usage: node scripts/check-low-risk.js <base-ref>'); process.exit(2); }
  const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 64 << 20 });
  const show = (ref, f) => { try { return git('show', ref + ':' + f); } catch (e) { return null; } };
  const mb = git('merge-base', base, 'HEAD').trim();
  const files = git('diff', '--name-only', mb, 'HEAD').split('\n').filter(Boolean);
  const errs = files.flatMap(f => checkFile(f, show(mb, f), show('HEAD', f)));
  if (!files.length) errs.push('no changes');
  if (errs.length) {
    console.error('Not low risk, so this PR needs a human review:\n  ' + errs.join('\n  '));
    process.exit(1);
  }
  console.log('check-low-risk: ' + files.length + ' file(s), only widened answer keys');
}

if (require.main === module) main();
module.exports = { checkFile };
