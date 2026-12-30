#!/usr/bin/env node
/**
 * build-social-slides.js — render a slide deck for Facebook and LinkedIn.
 *
 * Source: _social/slides/<name>/slides.txt. Slides are separated by a line "---". In a slide:
 *   # heading      the big line (every slide has one)
 *   > phrase       example English, in a white box
 *   + phrase       a better version, in a green box with a tick
 *   other lines    normal text
 * Output, next to the source and committed: 1.png, 2.png … (Facebook) and slides.pdf (LinkedIn), 1080x1350.
 *
 * Run: node scripts/build-social-slides.js <name>    (needs npm install; same browser as the tests)
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');
const { deckTexts } = require('./social-post.js');

const name = process.argv[2] || '';
const dir = path.join(__dirname, '..', '_social', 'slides', name);
if (!name || !fs.existsSync(path.join(dir, 'slides.txt'))) {
  console.error('Usage: node scripts/build-social-slides.js <name>, with _social/slides/<name>/slides.txt in place');
  process.exit(1);
}
const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const line = l => l.startsWith('# ') ? `<h1>${esc(l.slice(2))}</h1>`
  : l.startsWith('> ') ? `<q>${esc(l.slice(2))}</q>`
  : l.startsWith('+ ') ? `<q class="good">✓ ${esc(l.slice(2))}</q>`
  : l.trim() ? `<p>${esc(l)}</p>` : '';
const slides = deckTexts(fs.readFileSync(path.join(dir, 'slides.txt'), 'utf8'));
const font = fs.readFileSync(path.join(__dirname, '..', 'fonts', 'schibsted-grotesk-latin-wght-normal.woff2')).toString('base64');
const logo = '<svg width="53" height="46" viewBox="0 0 30 26"><rect x="1" y="1" width="18" height="18" rx="2" fill="#ff9a4a" stroke="#141414" stroke-width=".8"/><rect x="11" y="7" width="18" height="18" rx="2" fill="#4cc9c4" stroke="#141414" stroke-width=".8"/><path d="M11 7h8v12h-8z" fill="#4c7a38"/></svg>';
// Colours and logo as in scripts/og-section.html. Text is black on light colours; nothing is under 34px.
const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>${esc(name)}</title><style>
@font-face{font-family:"Schibsted Grotesk";font-weight:400 900;src:url(data:font/woff2;base64,${font}) format("woff2")}
@page{size:1080px 1350px;margin:0}
*{box-sizing:border-box;margin:0}
body{font:500 50px/1.35 "Schibsted Grotesk";color:#141414;-webkit-print-color-adjust:exact}
section{width:1080px;height:1350px;padding:70px;display:flex;flex-direction:column;break-after:page;overflow:hidden}
section:last-child{break-after:auto}
section:nth-child(even){background:#fcfefd}
section:nth-child(odd){background:#9aaaff}
section:last-child{background:#4cc9c4}
main{flex:1;display:flex;flex-direction:column;justify-content:center;gap:44px}
h1{font-weight:900;font-size:92px;line-height:1;letter-spacing:-.03em;word-spacing:.08em;text-wrap:balance}
section:first-child h1{font-size:136px;line-height:.93}
q{quotes:none;background:#fff;border:4px solid #141414;border-radius:14px;padding:38px 42px;font-weight:700;font-size:58px;line-height:1.25}
q.good{background:#d9f5df}
footer{display:flex;align-items:center;gap:16px;font-weight:800;font-size:34px}
footer span:last-child{margin-left:auto}
</style>${slides.map((s, i) => `<section><main>${s.split('\n').map(line).join('')}</main><footer>${logo}<span>englishonline.training</span><span>${i + 1} / ${slides.length}</span></footer></section>`).join('')}</html>`;

(async () => {
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  const tooLong = await page.$$eval('main', ms => ms.flatMap((m, i) => m.scrollHeight > m.clientHeight || m.scrollWidth > m.clientWidth ? [i + 1] : []));
  if (tooLong.length) { console.error(`✗ too much text on slide ${tooLong.join(', ')}: shorten it`); await browser.close(); process.exit(1); }
  for (const f of fs.readdirSync(dir)) if (/^\d+\.png$/.test(f)) fs.rmSync(path.join(dir, f));
  for (const [i, s] of (await page.$$('section')).entries()) await s.screenshot({ path: path.join(dir, `${i + 1}.png`) });
  await page.pdf({ path: path.join(dir, 'slides.pdf'), preferCSSPageSize: true, printBackground: true });
  await browser.close();
  console.log(`✓ ${slides.length} slides written to _social/slides/${name}/`);
})();
