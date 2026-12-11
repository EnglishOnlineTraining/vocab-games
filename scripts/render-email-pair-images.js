// Renders the side-by-side "Weak" vs "Better" images for post 1167 (good-vs-bad email pairs).
// Run: node scripts/render-email-pair-images.js  -> blog/good-vs-bad-email-*.png (1200px wide)
// ponytail: email text is hand-condensed copies of the post; if the post changes, edit PAIRS here and re-run.
const { chromium } = require('@playwright/test');
const path = require('path');

const PAIRS = [
  { file: 'good-vs-bad-email-1-meeting-request', title: 'Asking for a meeting',
    weak: ['Subject: Meeting', 'Hey,', 'Can we meet tomorrow to discuss the project? Let me know when you are free.', 'Thanks'],
    good: ['Subject: Meeting request: Q1 budget presentation', 'Dear Mr Smith,', 'Could we meet on <b>Thursday, 25 March, at 10:00</b> to discuss the Q1 budget presentation? The documents are attached.', 'If this time does not work, please suggest another one.', 'Best regards'],
    fixes: ['Subject says the topic', 'Greeting with a name', 'Exact day and time'] },
  { file: 'good-vs-bad-email-2-report-request', title: 'Asking for a report',
    weak: ['Subject: Urgent', 'Hey,', 'Can you send me the report ASAP?', 'Thanks'],
    good: ['Subject: Q1 sales report needed by tomorrow at noon', 'Dear [Recipient’s Name],', 'Could you please send me the <b>Q1 sales report</b> you prepared last month? I need it for a meeting with senior management, so <b>tomorrow at noon</b> would be ideal.', 'If anything is unclear, just let me know.', 'Thanks very much'],
    fixes: ['Subject names report and deadline', 'Says which report and why', 'Real deadline, not “ASAP”'] },
  { file: 'good-vs-bad-email-3-answering-a-complaint', title: 'Answering a complaint',
    weak: ['Subject: RE: Order', 'Hi,', 'The delay is not our fault, the courier was late. It will arrive next week.'],
    good: ['Subject: Your order #4821: new delivery date', 'Dear Ms. Patel,', 'Thank you for letting us know, and <b>I am sorry</b> that your order has not arrived on time.', 'The parcel was delayed at the courier’s depot. It will be delivered on <b>Tuesday, 13 October, before 6 pm</b> (tracking number DX-55710).', 'We have refunded your delivery charge. […]', 'Kind regards'],
    fixes: ['Thanks and apologises', 'One-sentence explanation, no blame', 'Exact date and tracking number'] },
  { file: 'good-vs-bad-email-4-extension-request', title: 'A student asking a teacher for more time',
    weak: ['Subject: (no subject)', 'hi, i cant do the essay by friday, can i send it later?? thx'],
    good: ['Subject: Extension request: media essay due on Friday', 'Dear Ms Weber,', 'I am writing to ask for a short extension for my essay, which is due this Friday. I was ill for three days this week.', 'Could I hand it in on <b>Monday</b> instead? I have already written the introduction and can send it now. […]', 'Kind regards'],
    fixes: ['Subject says what and when', 'Name, reason and a new date', 'Capitals and full words'] },
];

const esc = s => s;
const col = (cls, label, lines) => `<div class="col ${cls}"><div class="tag">${label}</div><div class="mail">${lines.map((l, i) => `<p${i === 0 ? ' class="subj"' : ''}>${esc(l)}</p>`).join('')}</div></div>`;
const html = p => `<!doctype html><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}
body{width:1200px;padding:40px;background:#fff;font:30px/1.4 Arial,Helvetica,sans-serif;color:#1a1a1a}
h1{font-size:40px;margin-bottom:28px}
.row{display:flex;gap:32px;align-items:stretch}
.col{flex:1;border:6px solid;border-radius:16px;padding:24px}
.weak{border-color:#c0392b;background:#fdf1ef}.good{border-color:#1e8449;background:#eef8f1}
.tag{font-weight:700;font-size:34px;margin-bottom:16px}.weak .tag{color:#a93226}.good .tag{color:#196f3d}
.mail p{margin-bottom:14px}.subj{font-weight:700}.mail b{background:#fff3b0;padding:0 4px}
.fixes{margin-top:28px;border-top:4px solid #1a1a1a;padding-top:18px;font-size:30px}
.fixes b{font-size:32px}.fixes span{display:block;margin-top:8px}.fixes span:before{content:"✓ ";color:#196f3d;font-weight:700}
</style><h1>${p.title}</h1><div class="row">${col('weak', '✗ Weak', p.weak)}${col('good', '✓ Better', p.good)}</div>
<div class="fixes"><b>What changed</b>${p.fixes.map(f => `<span>${f}</span>`).join('')}</div>`;

(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1200, height: 800 } });
  for (const p of PAIRS) {
    await pg.setContent(html(p));
    await pg.screenshot({ path: path.join(__dirname, '..', 'blog', p.file + '.png'), fullPage: true });
  }
  await b.close();
})();
