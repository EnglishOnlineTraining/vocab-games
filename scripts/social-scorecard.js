#!/usr/bin/env node
// Which kind of post gets reactions? Writes _social/scorecard.md from _social/metrics.csv.
// Run by .github/workflows/social-scorecard.yml on Sunday evening, before Monday's social-posts run.
//
//   node scripts/social-scorecard.js   with FB_PAGE_ID and FB_PAGE_TOKEN set, first refreshes Facebook's rows
//
// metrics.csv: network,file,impressions,engagements (one row per sent post; impressions may be empty).
// Facebook rows are filled in by this script. LinkedIn and X rows are added by the weekly run from
// Shaun's exports: LinkedIn's API gives no numbers for a personal profile, and reading X costs credits.
// Self-check: node test-social-scorecard.js

const fs = require('fs');
const path = require('path');
const { loadPosts } = require('./social-post.js');

const ROOT = path.join(__dirname, '..', '_social');
const HEAD = 'network,file,impressions,engagements';
const MIN_POSTS = 4; // fewer posts than this in a format says nothing yet

const format = p => p.slides ? 'slides' : p.link ? 'link' : 'text only';
const median = a => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

function parseCsv(src) {
  const [head, ...lines] = src.trim().split(/\r?\n/);
  if (head !== HEAD) throw new Error(`metrics.csv: first line must be "${HEAD}"`);
  return lines.filter(Boolean).map(l => {
    const [network, file, imp, eng] = l.split(',');
    if (!/^\d*$/.test(imp) || !/^\d+$/.test(eng || '')) throw new Error(`metrics.csv: bad numbers in "${l}"`);
    return { network, file, impressions: imp === '' ? null : +imp, engagements: +eng };
  });
}
const toCsv = rows => [HEAD, ...rows.map(r => [r.network, r.file, r.impressions ?? '', r.engagements])].join('\n') + '\n';

// Facebook posts sent before ids were recorded (Dec 2026) are matched by their text.
function matchFacebook(items, posts, posted) {
  return posts.filter(p => (posted[p.file]?.facebook || '').startsWith('posted')).flatMap(p => {
    const id = posted[p.file].facebook.split(' ')[2];
    const hit = items.find(i => i.id === id) || (!id && items.find(i => (i.message || '').trim().startsWith(p.text)));
    if (!hit) return [];
    const n = k => hit[k]?.summary?.total_count || 0;
    return [{ network: 'facebook', file: p.file, impressions: null, engagements: n('reactions') + n('comments') + (hit.shares?.count || 0) }];
  });
}

function scorecard(rows, posts, date) {
  const byFile = new Map(posts.map(p => [p.file, p]));
  const known = rows.filter(r => byFile.has(r.file));
  const groups = new Map();
  for (const r of known) {
    const key = `${r.network} | ${format(byFile.get(r.file))}`;
    groups.set(key, [...(groups.get(key) || []), r]);
  }
  const table = [...groups].sort(([a], [b]) => a.localeCompare(b)).map(([key, g]) => {
    const seen = g.filter(r => r.impressions), views = seen.reduce((s, r) => s + r.impressions, 0);
    const rate = views ? (100 * seen.reduce((s, r) => s + r.engagements, 0) / views).toFixed(1) + '%' : 'no data';
    return `| ${key} | ${g.length} | ${median(g.map(r => r.engagements))} | ${rate} | ${g.length < MIN_POSTS ? 'too few posts' : 'yes'} |`;
  });
  const top = [...known].sort((a, b) => b.engagements - a.engagements).filter(r => r.engagements).slice(0, 5)
    .map(r => `- ${r.engagements}: ${r.file} (${r.network}, ${format(byFile.get(r.file))})`);
  return `# Social scorecard

Made by \`scripts/social-scorecard.js\` on ${date}. Don't edit: change \`metrics.csv\` instead.
Engagements = reactions + comments + shares. Compare formats within one network, never across networks.

| Network | Format | Posts | Median engagements | Engagements per view | Enough to compare? |
|---|---|---|---|---|---|
${table.join('\n') || '| none yet | | | | | |'}

## Most engagements

${top.join('\n') || 'No engagements recorded yet.'}
`;
}

async function fetchFacebook(env, fetch) {
  const fields = 'id,message,shares,reactions.limit(0).summary(total_count),comments.limit(0).summary(total_count)';
  let url = `https://graph.facebook.com/v23.0/${env.FB_PAGE_ID}/posts?limit=100&fields=${encodeURIComponent(fields)}`;
  // ponytail: newest 100 Page posts, about 6 months at the current pace; older rows keep their last numbers.
  const res = await fetch(url, { headers: { Authorization: `Bearer ${env.FB_PAGE_TOKEN}` } });
  const body = await res.json();
  if (!res.ok) throw new Error(`Facebook: HTTP ${res.status} ${body.error?.message || ''}`);
  return body.data;
}

async function main() {
  const csv = path.join(ROOT, 'metrics.csv'), posts = loadPosts();
  let rows = parseCsv(fs.readFileSync(csv, 'utf8')), failed = false;
  if (process.env.FB_PAGE_TOKEN && process.env.FB_PAGE_ID) {
    try {
      const posted = JSON.parse(fs.readFileSync(path.join(ROOT, 'posted.json'), 'utf8'));
      const fresh = matchFacebook(await fetchFacebook(process.env, fetch), posts, posted);
      const files = new Set(fresh.map(r => r.file));
      rows = [...rows.filter(r => r.network !== 'facebook' || !files.has(r.file)), ...fresh];
      fs.writeFileSync(csv, toCsv(rows));
      console.log(`✓ ${fresh.length} Facebook posts refreshed`);
    } catch (e) { failed = true; console.error('✗ ' + e.message); } // still write the card from the last numbers
  }
  fs.writeFileSync(path.join(ROOT, 'scorecard.md'), scorecard(rows, posts, new Date().toISOString().slice(0, 10)));
  if (failed) process.exitCode = 1;
}

if (require.main === module) main().catch(e => { console.error('✗ ' + e.message); process.exit(1); });
module.exports = { parseCsv, toCsv, matchFacebook, scorecard };
