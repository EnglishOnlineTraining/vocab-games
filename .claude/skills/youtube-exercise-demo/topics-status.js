#!/usr/bin/env node
// Says what to record next, and fails when topics.md breaks the rule "one full video + three Shorts
// per topic, the full video before Short 2" (Shaun, 2026-12-30). Usage: node topics-status.js [topics.md]
// A started topic carries "full: no|YYYY-MM-DD, shorts: N/3". No marker = nothing made yet.
// ponytail: trusts what is typed in topics.md; it cannot see YouTube.
const fs = require('fs');
const path = require('path');
const text = fs.readFileSync(process.argv[2] || path.join(__dirname, 'topics.md'), 'utf8');
const topics = [], errors = [];
for (const line of text.split('\n')) {
  const m = line.match(/^- \[([ x])\] ([\w-]+)/);
  if (!m) continue;
  const mark = line.match(/full: (no|\d{4}-\d\d-\d\d), shorts: ([0-3])\/3/);
  if (!mark && (m[1] === 'x' || /full:|shorts:/.test(line))) errors.push(`${m[2]}: needs "full: no|YYYY-MM-DD, shorts: N/3"`);
  const t = { unit: m[2], full: !!mark && mark[1] !== 'no', shorts: mark ? +mark[2] : 0 };
  t.done = t.full && t.shorts === 3;
  topics.push(t);
  if (mark && (m[1] === 'x') !== t.done) errors.push(`${t.unit}: tick it when, and only when, the full video and all three Shorts are made`);
  if (!t.full && t.shorts > 1) errors.push(`${t.unit}: ${t.shorts} Shorts but no full video`);
}
if (!topics.length) errors.push('no topics found');
const need = (t) => (t.full ? `Short ${t.shorts + 1} of 3` : 'the full video');
// Exam pages first (performance.md). Abitur, MSA and class pages need Shaun's OK, so they are never "Next".
const started = topics.filter((t) => !t.done && (t.full || t.shorts));
const askFirst = (t) => /^(abitur|msa|\d+[cg])-/.test(t.unit);
const open = [...started, ...topics.filter((t) => !t.done && !started.includes(t))].filter((t) => !askFirst(t));
const next = started.find((t) => t.unit.startsWith('ielts-')) || open[0];
console.log('Started, not complete:');
for (const t of started) console.log(`  ${t.unit}: needs ${need(t)}${askFirst(t) ? ' (ask Shaun first)' : ''}`);
if (next) console.log(`Next: ${next.unit}, ${need(next)}`);
if (errors.length) { console.error('topics.md problems:\n  ' + errors.join('\n  ')); process.exit(1); }
