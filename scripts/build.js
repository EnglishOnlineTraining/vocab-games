#!/usr/bin/env node
/*
 * build.js — run the generator graph declared in scripts/pipeline.js.
 *
 *   node scripts/build.js                 validators, then every generator in
 *                                         topological order
 *   node scripts/build.js --explain       print the graph and run the static
 *                                         checks; do not execute anything
 *   node scripts/build.js --check         build, then fail if the tree is dirty
 *                                         or docs/build-graph.mmd is stale
 *   node scripts/build.js --write-graph   refresh docs/build-graph.mmd
 *   node scripts/build.js --full          on a branch, keep the SHARED aggregates
 *                                         (pipeline.js) too; the default off main
 *                                         resets them to the merge-base
 *   node scripts/build.js hub head        run these nodes and everything
 *                                         downstream of them
 *
 * Execution is SEQUENTIAL. An earlier draft ran independent nodes concurrently;
 * it was dropped because the saving was a couple of seconds and a runtime guard
 * comparing only `outputs` would still miss read/write races — build-review-pages
 * reads *.html while build-head writes it. Overlap is handled statically instead,
 * by the two checks below, which is where the value was all along.
 */

const fs = require('fs');
const path = require('path');
const { execFileSync, spawnSync } = require('child_process');
const { NODES, VALIDATORS, CHECKERS, MANUAL, SHARED } = require('./pipeline.js');

const ROOT = path.join(__dirname, '..');
const GRAPH_FILE = path.join(ROOT, 'docs', 'build-graph.mmd');

// ---- glob helpers -------------------------------------------------------
// `*` matches within one path segment only; there is no `**`. That keeps
// `*.html` root-only, which is what the generators actually do.
function toRe(glob) {
  const rx = glob.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^/]*');
  return new RegExp('^' + rx + '$');
}
function filesUnder(dir, prefix) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? filesUnder(path.join(dir, d.name), prefix + d.name + '/') : [prefix + d.name]
  );
}
let ALL_FILES = null;
function allFiles() {
  if (!ALL_FILES) {
    ALL_FILES = filesUnder(ROOT, '').filter((f) => !f.startsWith('.git/') && !f.startsWith('node_modules/'));
  }
  return ALL_FILES;
}
function expand(globs) {
  const res = (globs || []).map(toRe);
  return new Set(allFiles().filter((f) => res.some((re) => re.test(f))));
}

// Do two glob sets have a file in common? Answered two ways, OR'd together:
// a pattern-level witness test (independent of what is on disk, so it still
// works for a generator whose output does not exist yet) and an intersection
// of what they actually match right now.
function witnessOverlap(a, b) {
  const sentinel = 'Zq7';
  return toRe(a).test(b.replace(/\*/g, sentinel)) || toRe(b).test(a.replace(/\*/g, sentinel));
}
function overlaps(globsA, globsB) {
  for (const a of globsA || []) {
    for (const b of globsB || []) if (witnessOverlap(a, b)) return true;
  }
  const setB = expand(globsB);
  for (const f of expand(globsA)) if (setB.has(f)) return true;
  return false;
}

// ---- graph --------------------------------------------------------------
const byId = new Map(NODES.map((n) => [n.id, n]));
const parentsOf = (n) => [].concat(n.needs || [], n.after || []);

function assertKnownIds() {
  for (const n of NODES) {
    for (const p of parentsOf(n)) {
      if (!byId.has(p)) throw new Error(`node "${n.id}" references unknown node "${p}"`);
    }
  }
}

// assertKnownIds() catches a needs/after edge pointing at an id that doesn't
// exist, but nothing checked a node's OWN shape — a typo'd key (`output`
// instead of `outputs`) or the wrong type (a string where an array is
// expected) was silently read back as `undefined` by parentsOf()/overlaps()
// and treated as "declares nothing", rather than failing the build. This runs
// before topoSort()/staticChecks() so a malformed entry fails immediately,
// naming the bad key, the same way a bad edge already does.
function isNonEmptyString(v) {
  return typeof v === 'string' && v.length > 0;
}
function isStringArray(v) {
  return Array.isArray(v) && v.every((s) => typeof s === 'string');
}
// `arrayFields` are the keys that must be string arrays when present — only
// NODES declares inputs/outputs/needs/after; VALIDATORS/CHECKERS/MANUAL are
// plain { id, run } leaves.
function assertShape(list, listName, arrayFields) {
  const seen = new Set();
  for (const entry of list) {
    if (!entry || typeof entry !== 'object') {
      throw new Error(`${listName}: entry ${JSON.stringify(entry)} is not an object`);
    }
    if (!isNonEmptyString(entry.id)) {
      throw new Error(`${listName}: entry ${JSON.stringify(entry)} has no non-empty string "id"`);
    }
    if (seen.has(entry.id)) {
      throw new Error(`${listName}: duplicate id "${entry.id}" — byId lookups would silently keep only one`);
    }
    seen.add(entry.id);
    if (!isNonEmptyString(entry.run)) {
      throw new Error(`${listName}: node "${entry.id}" has no non-empty string "run"`);
    }
    for (const field of arrayFields) {
      if (field in entry && !isStringArray(entry[field])) {
        throw new Error(
          `${listName}: node "${entry.id}" has a non-string-array "${field}": ${JSON.stringify(entry[field])}`
        );
      }
    }
  }
}
function assertNodeShapes() {
  assertShape(NODES, 'NODES', ['inputs', 'outputs', 'needs', 'after']);
  assertShape(VALIDATORS, 'VALIDATORS', []);
  assertShape(CHECKERS, 'CHECKERS', []);
  assertShape(MANUAL, 'MANUAL', []);
}

function topoSort() {
  const done = new Set();
  const order = [];
  const visiting = new Set();
  function visit(n) {
    if (done.has(n.id)) return;
    if (visiting.has(n.id)) throw new Error(`cycle in the build graph at "${n.id}"`);
    visiting.add(n.id);
    parentsOf(n).forEach((p) => visit(byId.get(p)));
    visiting.delete(n.id);
    done.add(n.id);
    order.push(n);
  }
  NODES.forEach(visit);
  return order;
}

function reaches(fromId, toId) {
  // is there a path from `fromId` to `toId` following needs/after edges upward?
  const seen = new Set();
  const stack = [toId];
  while (stack.length) {
    const cur = stack.pop();
    if (cur === fromId) return true;
    if (seen.has(cur)) continue;
    seen.add(cur);
    parentsOf(byId.get(cur)).forEach((p) => stack.push(p));
  }
  return false;
}

// ---- the two static checks ---------------------------------------------
function staticChecks() {
  const errors = [];

  // 1. Fake-edge check: a `needs` must be justified by the data it claims to
  //    carry. `after` is exempt by definition — that is the whole point of the
  //    second edge type.
  for (const n of NODES) {
    for (const p of n.needs || []) {
      if (!overlaps(byId.get(p).outputs, n.inputs)) {
        errors.push(
          `fake edge: "${n.id}" needs "${p}", but nothing "${p}" writes ` +
            `(${(byId.get(p).outputs || []).join(', ')}) is read by "${n.id}" ` +
            `(${(n.inputs || []).join(', ')}). Delete the edge or fix the globs.`
        );
      }
    }
  }

  // 2. Missing-barrier check: two nodes that write the same file must be
  //    ordered relative to each other, or the later one silently clobbers the
  //    earlier. This is the check that catches a dropped barrier — check 1
  //    only ever inspects edges somebody remembered to declare.
  for (let i = 0; i < NODES.length; i++) {
    for (let j = i + 1; j < NODES.length; j++) {
      const a = NODES[i];
      const b = NODES[j];
      if (!overlaps(a.outputs, b.outputs)) continue;
      if (reaches(a.id, b.id) || reaches(b.id, a.id)) continue;
      errors.push(
        `missing barrier: "${a.id}" and "${b.id}" both write files matching ` +
          `${(a.outputs || []).join(', ')} / ${(b.outputs || []).join(', ')}, ` +
          `but neither runs before the other. Add a needs/after edge.`
      );
    }
  }

  return errors;
}

// ---- mermaid ------------------------------------------------------------
function mermaid() {
  // Mermaid flowchart ids are safest without hyphens — `exercise-data --> hub`
  // can confuse the arrow parser. The label keeps the real id.
  const mid = (id) => id.replace(/-/g, '_');
  const lines = [
    '%% GENERATED by scripts/build.js --write-graph — do not edit by hand.',
    '%% Run `node scripts/build.js --write-graph` after changing scripts/pipeline.js.',
    'graph TD',
  ];
  for (const n of NODES) lines.push(`  ${mid(n.id)}["${n.id}<br/><small>${n.run}</small>"]`);
  for (const n of NODES) {
    (n.needs || []).forEach((p) => lines.push(`  ${mid(p)} --> ${mid(n.id)}`));
    (n.after || []).forEach((p) => lines.push(`  ${mid(p)} -.->|after| ${mid(n.id)}`));
  }
  return lines.join('\n') + '\n';
}

// ---- running ------------------------------------------------------------
// --check stays quiet on success: step output is held back and shown only for
// the step that fails. BUILD_VERBOSE=1 restores the full stream.
// A plain build counts the known per-item `⚠ WARN [` lines instead of listing them, so a new
// kind of warning stands out; BUILD_VERBOSE=1 lists them all.
let quiet = false, stepsRun = 0, warnCount = 0;
const WARN_LINE = /^⚠ WARN \[/;
const countWarn = (text) => text.split('\n').filter((l) => !(WARN_LINE.test(l) && ++warnCount)).join('\n');
function run(script) {
  if (!quiet) process.stdout.write(`\n▸ ${script}\n`);
  stepsRun++;
  const r = spawnSync(process.execPath, [path.join(ROOT, script)], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 28 });
  const show = quiet || process.env.BUILD_VERBOSE ? (t) => t : countWarn;
  if (r.status === 0) {
    if (!quiet) { process.stdout.write(show(r.stdout)); process.stderr.write(show(r.stderr)); }
    return;
  }
  if (quiet) process.stdout.write(`\n▸ ${script}\n`);
  process.stdout.write(r.stdout); process.stderr.write(r.stderr);
  // The step already printed its own errors above; name it instead of dumping a stack trace.
  console.error(`\n✗ ${script} failed (exit ${r.status}). Read the lines above this one, then re-run: node ${script}`);
  process.exit(1);
}

// Only files the graph claims to produce count as "stale". Scoping this to the
// declared outputs (rather than `git status` over the whole tree) keeps --check
// answering the question it is asked: are the GENERATED files up to date? An
// unrelated work-in-progress edit is not a stale index, and failing on it would
// make the gate untrustworthy in exactly the situations people run it.
function dirtyAmong(key) {
  const out = execFileSync('git', ['status', '--porcelain'], { cwd: ROOT, encoding: 'utf8' });
  const globs = NODES.flatMap((n) => n[key] || []).map(toRe);
  return out
    .split('\n')
    .filter(Boolean)
    .filter((line) => {
      const file = line.slice(3).replace(/^"|"$/g, '');
      return (key === 'outputs' && file === 'docs/build-graph.mmd') || globs.some((re) => re.test(file));
    })
    .join('\n');
}
const generatedDirty = () => dirtyAmong('outputs');

// ---- branch mode --------------------------------------------------------
// Off main, put the SHARED aggregates (pipeline.js) back to the merge-base so a
// PR never carries them; main's rebuild bot owns them. Returns the base, or
// null when this is a full build.
function git(...args) {
  return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
}
function branchBase() {
  if (flags.has('--full')) return null;
  try {
    if (git('rev-parse', '--abbrev-ref', 'HEAD').trim() === 'main') return null;
    return git('merge-base', 'HEAD', 'origin/main').trim();
  } catch (e) {
    console.warn('\n⚠ no origin/main to compare with — building everything (as on main).');
    return null;
  }
}
// index.html, activities.html and the *-activities.html hubs mix generated blocks (<!-- NAME:START ... NAME:END -->)
// with hand-written copy (title, meta, H1, subtitle, intro prose, filter script). Reset only the blocks to the
// base; keep the branch's own file elsewhere, so a hand edit can land in a PR. ponytail: blocks
// are matched by name and must not nest; a block missing at base is left as built.
const keepsCopy = (f) => f === 'index.html' || /^([\w-]+-)?activities\.html$/.test(f);
const BLOCK = /<!-- (\w+):START[\s\S]*?<!-- \1:END -->/g;
function keepHandEdits(abs, baseText) {
  const atBase = Object.fromEntries((baseText.match(BLOCK) || []).map((b) => [b.match(/^<!-- (\w+):/)[1], b]));
  let mine = fs.readFileSync(abs, 'utf8');
  // The site bar needs film.css, which sits in the HEAD block: no bar while HEAD is still the old one.
  if (!atBase.BAR) mine = mine.replace(/<!-- BAR:START[\s\S]*?<!-- BAR:END -->\n?/, '');
  fs.writeFileSync(abs, mine.replace(BLOCK, (b, n) => atBase[n] || b));
}
function restoreShared(base) {
  const res = SHARED.map(toRe);
  const atBase = git('ls-tree', '-r', '--name-only', base).split('\n').filter(Boolean);
  const files = new Set([...atBase, ...filesUnder(ROOT, '')].filter((f) => res.some((re) => re.test(f))));
  const baseFile = (f) => execFileSync('git', ['show', `${base}:${f}`], { cwd: ROOT, maxBuffer: 1 << 28 });
  files.forEach((f) => {
    const abs = path.join(ROOT, f);
    if (keepsCopy(f) && atBase.includes(f)) keepHandEdits(abs, baseFile(f).toString('utf8'));
    else if (atBase.includes(f)) fs.writeFileSync(abs, baseFile(f));
    else fs.rmSync(abs, { force: true });
  });
  const json = (f, from) => JSON.parse(from ? baseFile(f) : fs.readFileSync(path.join(ROOT, f), 'utf8'));
  const write = (f, v) => fs.writeFileSync(path.join(ROOT, f), JSON.stringify(v, null, 2) + '\n');

  const LM = 'data/lastmod.json';
  const lm = json(LM), lmBase = json(LM, true);
  Object.keys(lm).filter((k) => res.some((re) => re.test(k))).forEach((k) => {
    if (k in lmBase) lm[k] = lmBase[k]; else delete lm[k];
  });
  write(LM, lm);

  // ponytail: a card is "derived" if base's hub-cards.json has no entry with its
  // href (not "if the page is new": main can hold a page whose card the bot has
  // not written yet). A hand-written card for such a page is dropped too; main
  // derives one from the page.
  const HC = 'data/hub-cards.json';
  const baseHrefs = new Set(JSON.stringify(json(HC, true)).match(/"href":"[^"]*"/g) || []);
  const isNew = (x) => x && typeof x.href === 'string' && /^[^:]+\.html(#|$)/.test(x.href) &&
    !baseHrefs.has(JSON.stringify({ href: x.href }).slice(1, -1));
  const strip = (v) => Array.isArray(v)
    ? v.filter((x) => !isNew(x)).map(strip)
    : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, strip(x)])) : v;
  write(HC, strip(json(HC)));
  if (!quiet) console.log(`\n↺ branch build: shared aggregates kept at ${base.slice(0, 8)} (main rebuilds them after merge)`);
}

// ---- main ---------------------------------------------------------------
const argv = process.argv.slice(2);
const flags = new Set(argv.filter((a) => a.startsWith('--')));
const wanted = argv.filter((a) => !a.startsWith('--'));

// Taken before anything runs: tells "you have uncommitted edits" apart from "a generated file is stale".
const uncommittedBefore = flags.has('--check') ? [dirtyAmong('inputs'), dirtyAmong('outputs')].filter(Boolean).join('\n') : '';
quiet = flags.has('--check') && !process.env.BUILD_VERBOSE;

assertNodeShapes();
assertKnownIds();
const order = topoSort();

const errors = staticChecks();
if (errors.length) {
  console.error('Build graph is invalid:\n');
  errors.forEach((e) => console.error('  ✗ ' + e));
  console.error('');
  process.exit(1);
}

if (flags.has('--explain')) {
  console.log('Build graph (topological order):\n');
  order.forEach((n, i) => {
    const needs = (n.needs || []).map((p) => p).join(', ') || '—';
    const after = (n.after || []).length ? `  after: ${n.after.join(', ')}` : '';
    console.log(`  ${i + 1}. ${n.id.padEnd(14)} ${n.run}`);
    console.log(`     needs: ${needs}${after}`);
    console.log(`     in:    ${(n.inputs || []).join(', ')}`);
    console.log(`     out:   ${(n.outputs || []).join(', ')}`);
  });
  console.log('\nValidators (run first, all read authored state):');
  VALIDATORS.forEach((v) => console.log(`  - ${v.id.padEnd(22)} ${v.run}`));
  console.log('\nPost-build checks (read the generated tree):');
  CHECKERS.forEach((c) => console.log(`  - ${c.id.padEnd(22)} ${c.run}`));
  console.log('\n✓ both static checks pass (fake edges, missing barriers)');
  process.exit(0);
}

if (flags.has('--write-graph')) {
  fs.mkdirSync(path.dirname(GRAPH_FILE), { recursive: true });
  fs.writeFileSync(GRAPH_FILE, mermaid());
  console.log('Wrote docs/build-graph.mmd');
  process.exit(0);
}

// Which nodes to run: everything, or the named ones plus their descendants.
let toRun = order;
if (wanted.length) {
  wanted.forEach((w) => {
    if (!byId.has(w)) {
      console.error(`Unknown node "${w}". Known: ${NODES.map((n) => n.id).join(', ')}`);
      process.exit(1);
    }
  });
  toRun = order.filter((n) => wanted.some((w) => w === n.id || reaches(w, n.id)));
}

if (!wanted.length) {
  if (!quiet) console.log('Validating inputs…');
  VALIDATORS.forEach((v) => run(v.run));
}

if (!quiet) console.log(`\nBuilding ${toRun.length} node(s): ${toRun.map((n) => n.id).join(' → ')}`);
toRun.forEach((n) => run(n.run));

// Post-build checks read the generated tree, so they only make sense once the
// whole graph has run — a partial `build.js <node>` run would fail them for
// reasons that are not errors.
if (!wanted.length) {
  if (!quiet) console.log('\nChecking output…');
  CHECKERS.forEach((c) => run(c.run));
}

const base = branchBase();
if (base) restoreShared(base);
if (warnCount) console.log(`\n⚠ ${warnCount} known warnings not listed (BUILD_VERBOSE=1 lists them)`);

if (flags.has('--check')) {
  const expected = mermaid();
  const actual = fs.existsSync(GRAPH_FILE) ? fs.readFileSync(GRAPH_FILE, 'utf8') : '';
  if (actual !== expected) {
    console.error('\n✗ docs/build-graph.mmd is stale. Run: node scripts/build.js --write-graph');
    process.exit(1);
  }
  const dirty = generatedDirty();
  if (dirty && uncommittedBefore) {
    console.error('\n✗ The working tree has uncommitted changes to generated files or their sources, so --check cannot tell whether they are up to date. Commit first (`node scripts/build.js`, then commit), then re-run:\n');
    console.error(uncommittedBefore);
    process.exit(1);
  }
  if (dirty) {
    console.error('\n✗ Generated files are out of date. Run `node scripts/build.js` and commit:\n');
    console.error(dirty);
    process.exit(1);
  }
  console.log(`${quiet ? '' : '\n'}✓ generated files are up to date (${stepsRun} build/check steps passed; BUILD_VERBOSE=1 for full output)`);
}
