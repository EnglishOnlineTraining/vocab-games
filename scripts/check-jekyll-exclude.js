#!/usr/bin/env node
/* check-jekyll-exclude.js — fail if a served page loads or links a path that
   _config.yml's `exclude:` list keeps off the live host (it would 404 there).
   Looks at fetch('…'), src="…" and href="…" in served *.html/*.js (not scripts/,
   tests/, docs/, .claude/, node_modules/); comments are ignored.
   ponytail: only those three forms; a path built in code (fetch(base + name)) is
   not seen. The other half (excluded files really 404 live) needs a curl after
   deploy: the local test server ignores Jekyll. */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const SKIP = new Set(['scripts', 'tests', 'docs', '.claude', '.git', '.github', 'node_modules']);

const cfg = fs.readFileSync(path.join(ROOT, '_config.yml'), 'utf8');
const block = cfg.split(/^exclude:\s*$/m)[1] || '';
const excludes = block.split('\n').map((l) => l.match(/^\s+-\s+(\S+)/)).filter(Boolean).map((m) => m[1]);
if (!excludes.length) { console.error('✗ no exclude: list found in _config.yml'); process.exit(1); }
const res = excludes.map((e) => new RegExp('^' + e.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^/]*') + '(/|$)'));

function walk(dir, out) {
  for (const n of fs.readdirSync(dir, { withFileTypes: true })) {
    if (n.isDirectory()) { if (!SKIP.has(n.name) && !n.name.startsWith('_')) walk(path.join(dir, n.name), out); }
    else if (/\.(html|js)$/.test(n.name)) out.push(path.join(dir, n.name));
  }
  return out;
}

// One pattern per call, repeated until stable, so a removal can't splice a new comment together.
const strip = (s, re, to) => { let p; do { p = s; s = s.replace(re, to); } while (s !== p); return s; };

const bad = [];
for (const f of walk(ROOT, [])) {
  const rel = path.relative(ROOT, f);
  if (res.some((re) => re.test(rel))) continue; // an excluded file is not served
  let s = fs.readFileSync(f, 'utf8');
  s = strip(s, /<!--[\s\S]*?-->/g, '');
  s = strip(s, /\/\*[\s\S]*?\*\//g, '');
  if (f.endsWith('.js')) s = strip(s, /(^|[^:'"\w])\/\/[^\n]*/g, '$1');
  const refs = [...s.matchAll(/(?:fetch\(\s*|\bsrc\s*=\s*|\bhref\s*=\s*)(['"])([^'"]+)\1/g)].map((m) => m[2]);
  for (const r of refs) {
    if (/^([a-z][a-z0-9+.-]*:|\/\/|#|mailto)/i.test(r)) continue;
    const p = r.replace(/[?#].*$/, '').replace(/^\.?\//, '');
    if (p && res.some((re) => re.test(p))) bad.push(rel + ' → ' + r);
  }
}
if (bad.length) {
  console.error('✗ served pages load or link paths that _config.yml excludes:\n  ' + bad.join('\n  '));
  process.exit(1);
}
console.log('check-jekyll-exclude: ' + excludes.length + ' excludes, no served page loads one.');
