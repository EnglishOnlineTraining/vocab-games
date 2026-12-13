#!/usr/bin/env node
// Certificate generator. Rules: CLAUDE.md "Certificates and legal limits"; why: docs/legal/certificates.md.
//
//   node scripts/certificates.js <course.json> <learners.csv> <out-dir>
//
// course.json: {"title","format":"live-online|in-person|self-study","paid":true|false,
//               "start":"YYYY-MM-DD","end":"YYYY-MM-DD","hoursUE":40,"topics":["…"],"issued":"YYYY-MM-DD"?}
// learners.csv: one learner per line, "Name" or "Name;B2" (result only for live courses).
// Output: one PDF per learner + records.json for `wp eot-cert import` (wordpress/eot-certificates).
// No payment logic here, by design.
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const REPO = path.resolve(__dirname, '..');
const VERIFY = 'https://englishonline.training/verify/?id=';
const FORMATS = {
  'live-online': 'live online / Live-Online',
  'in-person': 'in person / Präsenz',
  'self-study': 'self-study / Selbstlernkurs',
};
// UWG §5: words that suggest a state, university or exam qualification.
const BANNED = /\b(diplom\w*|diploma|staatlich anerkannt|officially recogni[sz]ed|accredited|akkreditiert|official certificate|telc|cambridge|goethe|ihk|zfu|ielts|toeic|toefl)\b/i;

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const de = iso => { const [y, m, d] = iso.split('-'); return `${d}.${m}.${y}`; };

// ponytail: 8 random chars from a 32-letter alphabet (40 bits, no bias); guessing a valid ID is impractical
// for a few hundred records. Upgrade path: longer IDs, no format change needed in the plugin.
const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function newId(year) {
  const b = crypto.randomBytes(8);
  const s = [...b].map(x => ALPHA[x % ALPHA.length]).join('');
  return `EOT-${String(year).slice(2)}-${s.slice(0, 4)}-${s.slice(4)}`;
}

// Throws on anything the rules forbid. Exported for test-certificates.js.
function check(course, learners) {
  if (!FORMATS[course.format]) throw new Error(`format must be one of: ${Object.keys(FORMATS).join(', ')}`);
  if (course.format === 'self-study' && course.paid !== false)
    throw new Error('Paid self-paced course: no certificate until Shaun decides (FernUSG/ZFU). Set "paid": false only for free courses.');
  for (const k of ['title', 'start', 'end']) if (!course[k]) throw new Error(`course.${k} is missing`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(course.start) || !/^\d{4}-\d{2}-\d{2}$/.test(course.end)) throw new Error('dates must be YYYY-MM-DD');
  if (!(course.hoursUE > 0)) throw new Error('course.hoursUE must be a number of 45-minute units');
  const text = [course.title, ...(course.topics || [])].join(' ');
  const bad = text.match(BANNED);
  if (bad) throw new Error(`Wording not allowed on a certificate: "${bad[0]}"`);
  for (const l of learners) {
    if (!l.name) throw new Error('empty learner name');
    if (l.result && course.format === 'self-study')
      throw new Error('Free self-study certificates confirm completion only: no result line (Shaun, 2026-12-13).');
    if (l.result && !/^(A1|A2|B1|B2|C1|C2)$/.test(l.result)) throw new Error(`result must be a CEFR level, got "${l.result}"`);
  }
}

function fill(tpl, course, l, id, issued, qr, logo) {
  const result = l.result
    ? `<br><b>Result / Ergebnis:</b> Level ${l.result} (internal assessment by englishonline.training) · Niveau ${l.result} (interne Einstufung durch englishonline.training)`
    : '';
  const v = {
    ID: id, NAME: esc(l.name), COURSE: esc(course.title), FORMAT: FORMATS[course.format],
    DATES: `${de(course.start)} – ${de(course.end)}`, HOURS: esc(course.hoursUE), RESULT: result,
    TOPICS: esc((course.topics || []).join(' · ')), ISSUED: de(issued),
    VERIFY_URL: esc(VERIFY.replace('https://', '') + id), QR: qr, LOGO: logo,
  };
  return tpl.replace(/\{\{(\w+)\}\}/g, (_, k) => (k in v ? v[k] : _));
}

function parseLearners(csv) {
  // ponytail: "Name;Level" per line, no quoting. Names never contain ";".
  return csv.split(/\r?\n/).map(s => s.trim()).filter(Boolean)
    .map(s => { const [name, result] = s.split(';').map(x => (x || '').trim()); return { name, result: result || '' }; });
}

async function main([coursePath, csvPath, outDir]) {
  if (!outDir) { console.error('usage: node scripts/certificates.js <course.json> <learners.csv> <out-dir>'); process.exit(2); }
  const out = path.resolve(outDir);
  // CLAUDE.md rule 1: certificates hold names, and this repo is public.
  if (out === REPO || out.startsWith(REPO + path.sep)) throw new Error('out-dir must be outside the repo (names are personal data)');
  const course = JSON.parse(fs.readFileSync(coursePath, 'utf8'));
  const learners = parseLearners(fs.readFileSync(csvPath, 'utf8'));
  check(course, learners);

  const QRCode = require('qrcode');
  const { chromium } = require('@playwright/test');
  const tpl = fs.readFileSync(path.join(REPO, 'certificates/template.html'), 'utf8');
  const logo = 'data:image/png;base64,' + fs.readFileSync(path.join(REPO, 'certificates/logo.png')).toString('base64');
  const issued = course.issued || new Date().toISOString().slice(0, 10);
  fs.mkdirSync(out, { recursive: true });

  const browser = await chromium.launch();
  const page = await browser.newPage();
  const records = [];
  for (const l of learners) {
    const id = newId(issued.slice(0, 4));
    const qr = await QRCode.toDataURL(VERIFY + id, { margin: 0, width: 400, errorCorrectionLevel: 'M' });
    await page.setContent(fill(tpl, course, l, id, issued, qr, logo), { waitUntil: 'load' });
    await page.pdf({ path: path.join(out, `${id}.pdf`), format: 'A4', landscape: true, printBackground: true });
    // Minimal data for the verify page: name, course, dates, issue date, status.
    records.push({ id, name: l.name, course: course.title, start: course.start, end: course.end, issued, status: 'valid' });
    console.log(`${id}  ${l.name}`);
  }
  await browser.close();
  fs.writeFileSync(path.join(out, 'records.json'), JSON.stringify(records, null, 2) + '\n');
  console.log(`\n${records.length} PDF(s) + records.json in ${out}\nImport: wp eot-cert import records.json`);
}

module.exports = { check, newId, parseLearners, fill, BANNED };
if (require.main === module) main(process.argv.slice(2)).catch(e => { console.error('Error: ' + e.message); process.exit(1); });
