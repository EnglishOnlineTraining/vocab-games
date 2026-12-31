// Records a demo walkthrough of an abitur- exercise page as a vertical 1080×1920 MP4
// Short. The abitur pages (abitur-<skill>-<topic>.html) have no step sections and no
// answer-key JSON: answers live in inline JS (ex1Data/buildMC/ex4Items). Flow: Ex1
// matching selects, Ex2/Ex3 clickable MC, Ex4 click-to-order, Ex5 essayText + rubric
// self-check + model answer, ending on the final score screen.
// Usage: node record-abitur.js <unit> [out dir] [writing.json] [--keep-frames]
//   writing.json: { "hook": "…", "essayText": "150–200 word model analysis" }
const { spawn, execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const REPO = path.resolve(__dirname, '../../..');
const { chromium } = require(require.resolve('playwright', { paths: [REPO] }));
const keepFrames = process.argv.includes('--keep-frames');
const [unit, outArg, writingArg] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (!unit) { console.error('Usage: node record-abitur.js <unit> [out dir] [writing.json] [--keep-frames]'); process.exit(1); }
const out = outArg || path.join(os.homedir(), 'Movies/eol-demos', unit);
const writing = writingArg ? JSON.parse(fs.readFileSync(writingArg, 'utf8')) : {};
const hook = typeof writing.hook === 'string' ? writing.hook : null;
const essay = typeof writing.essayText === 'string' ? writing.essayText : null;
const PORT = 8795;
const MIN_STEP_MS = 4000;
const SHORT_MAX_MS = 175000;

const CURSOR = () => addEventListener('DOMContentLoaded', () => {
  const d = document.createElement('div');
  d.style.cssText = 'position:fixed;z-index:99999;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:rgba(220,60,60,.55);border:2px solid #fff;pointer-events:none;transition:transform .1s;left:-50px;top:-50px';
  document.body.appendChild(d);
  addEventListener('mousemove', (e) => { d.style.left = e.clientX + 'px'; d.style.top = e.clientY + 'px'; });
  addEventListener('mousedown', () => { d.style.transform = 'scale(.7)'; });
  addEventListener('mouseup', () => { d.style.transform = ''; });
});

const server = spawn('python3', ['-m', 'http.server', String(PORT)], { cwd: REPO, stdio: 'ignore' });
server.unref();
process.on('exit', () => server.kill());

(async () => {
  await new Promise((r) => setTimeout(r, 800));
  const browser = await chromium.launch();
  const page = await (await browser.newContext({ viewport: { width: 720, height: 1280 }, deviceScaleFactor: 1.5 })).newPage();
  await page.addInitScript(CURSOR);
  await page.addInitScript(() => { try { localStorage.setItem('eol_consent', 'denied'); } catch (e) {} });
  await page.route('**/script.google.com/**', (r) => r.abort());
  await page.route('**/hook.eu1.make.com/**', (r) => r.abort()); // teacher webhook, never submit
  const pause = (ms) => page.waitForTimeout(ms);

  const showHook = (text) => page.evaluate((t) => {
    const d = document.createElement('div');
    d.id = 'eol-hook';
    d.style.cssText = 'position:fixed;inset:0;z-index:99998;background:#1a1a2e;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;padding:70px 50px;text-align:center;font-family:system-ui,sans-serif';
    const q = document.createElement('div');
    q.style.cssText = 'font-size:46px;font-weight:800;line-height:1.25';
    q.textContent = t;
    const sub = document.createElement('div');
    sub.style.cssText = 'font-size:24px;font-weight:600;opacity:.75';
    sub.textContent = 'So funktioniert es ▼';
    d.append(q, sub);
    document.body.appendChild(d);
  }, text);
  const hideHook = () => page.evaluate(() => document.getElementById('eol-hook')?.remove());
  const caption = (text) => page.evaluate((t) => {
    let d = document.getElementById('eol-caption');
    if (!d) {
      d = document.createElement('div');
      d.id = 'eol-caption';
      d.style.cssText = 'position:fixed;left:24px;right:24px;bottom:200px;z-index:99998;background:rgba(0,0,0,.78);color:#fff;padding:14px 20px;border-radius:14px;text-align:center;font:600 26px/1.35 system-ui,sans-serif;pointer-events:none';
      document.body.appendChild(d);
    }
    d.style.display = t ? 'block' : 'none';
    d.textContent = t || '';
  }, text);

  // ponytail: same screenshot-loop approach as record-demo.js — recordVideo is broken on
  // this macOS. See record-demo.js for the full note.
  const frames = path.join(out, 'frames');
  fs.rmSync(frames, { recursive: true, force: true });
  fs.mkdirSync(frames, { recursive: true });
  const times = [];
  let recording = true;
  const t0 = Date.now();
  const capture = (async () => {
    while (recording) {
      const before = Date.now();
      const shot = await page.screenshot({ type: 'jpeg', quality: 90 }).catch(() => null);
      if (!shot) { await new Promise((r) => setTimeout(r, 50)); continue; }
      const at = Math.round((before + Date.now()) / 2) - t0;
      const name = String(times.length).padStart(6, '0') + '.jpg';
      fs.writeFileSync(path.join(frames, name), shot);
      times.push(`${name} ${times.length ? at : 0}`);
    }
  })();

  const glide = async (loc) => {
    await loc.scrollIntoViewIfNeeded();
    await pause(250);
    const b = await loc.boundingBox();
    if (b) await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 15 });
  };
  const click = async (loc) => { await glide(loc); await pause(200); await loc.click(); };

  await page.goto(`http://localhost:${PORT}/${unit}.html`);
  if (hook) { await showHook(hook); await pause(2600); await hideHook(); }
  else { console.warn('No "hook" in writing.json: a Short without a 2-second hook gets swiped past.'); await pause(2500); }

  const timeline = [];
  const exTitle = async (n) => {
    const t = await page.locator(`#ex${n} h2`).first().textContent().catch(() => `Exercise ${n}`);
    const title = t.trim().replace(/^Exercise \d+ · /, '');
    timeline.push({ ms: Date.now() - t0, step: n, title });
    await caption(title);
  };
  const next = async (n) => { await click(page.locator(`#next${n}`)); await pause(1000); };
  const holdStep = async (start) => { const left = MIN_STEP_MS - (Date.now() - start); if (left > 0) await pause(left); };

  // Ex 1: matching selects. Answers come from the page's own ex1Data. One wrong on
  // purpose so Check paints it red — that replaces the explanation ending (abitur pages
  // have none).
  let stepStart = Date.now();
  await exTitle(1);
  const ex1 = await page.evaluate(() => ex1Data.map((d) => ({ id: 'sel_' + d.id, answer: d.answer })));
  const wrongSel = ex1[Math.min(2, ex1.length - 1)].id; // q3 when there are 5 rows
  for (const g of ex1) {
    const sel = page.locator('#' + g.id);
    await glide(sel);
    const val = g.id === wrongSel
      ? await sel.evaluate((s, k) => [...s.options].map((o) => o.value).find((v) => v && v !== k), g.answer)
      : g.answer;
    await sel.selectOption(val);
    await pause(400);
  }
  await caption('One of these is wrong on purpose…');
  await click(page.locator('#ex1 button:has-text("Check Answers")'));
  await pause(2500);
  await holdStep(stepStart);
  await next(1);

  // Ex 2 + 3: clickable MC. Click the correct option in every block.
  for (const [n, listId, dataVar] of [[2, 'mcList2', 'ex2Data'], [3, 'mcList3', 'ex3Data']]) {
    stepStart = Date.now();
    await exTitle(n);
    // const globals aren't properties of window, so reference them directly.
    const blocks = await page.evaluate((v) => (v === 'ex2Data' ? ex2Data : ex3Data).map((item) => item.correct), dataVar);
    for (let qi = 0; qi < blocks.length; qi++) {
      await click(page.locator(`#${listId}_q${qi} .mc-opt[data-oi="${blocks[qi]}"]`));
      await pause(300);
    }
    await caption('Checking the answers');
    await click(page.locator(`#ex${n} button:has-text("Check Answers")`));
    await pause(2500);
    await holdStep(stepStart);
    await next(n);
  }

  // Ex 4: click the pool items in the correct order (ids 0..4 are the correct sequence).
  stepStart = Date.now();
  await exTitle(4);
  for (let id = 0; id < 5; id++) {
    await click(page.locator(`#orderPool4 .order-item[data-id="${id}"]`));
    await pause(300);
  }
  await caption('Checking the answers');
  await click(page.locator('#ex4 button:has-text("Check Answers")'));
  await pause(2500);
  await holdStep(stepStart);
  await next(4);

  // Ex 5: essay, rubric self-check, model answer, final score.
  stepStart = Date.now();
  await exTitle(5);
  if (!essay) throw new Error('No "essayText" in writing.json: Ex 5 needs a 150–200 word model analysis.');
  const box = page.locator('#essayText');
  await click(box);
  await box.pressSequentially(essay, { delay: 25, timeout: 90000 });
  await pause(800);
  await caption('Checking my writing against the rubric');
  const submit = page.locator('#ex5 button:has-text("Check my writing")');
  await click(submit);
  await pause(1200);
  if (await page.locator('#ex5warn:visible').count()) { await click(submit); await pause(1200); }
  for (let i = 0; i < 10; i++) { await click(page.locator(`#rub5_${i}`)); await pause(200); }
  await click(page.locator('#modelBtn'));
  await pause(2500);
  await caption('Your score');
  await click(page.locator('#finalBtn'));
  await pause(2500);
  await holdStep(stepStart);

  // Final screen, then the CTA for sound-off viewers.
  timeline.push({ ms: Date.now() - t0, step: 6, title: 'Your score' });
  await page.evaluate(() => scrollTo({ top: 0 }));
  await glide(page.locator('#scoreGrid')).catch(() => {});
  await pause(3000);
  await caption(`Try it free → activities.englishonline.training/${unit}.html`);
  await pause(2600);
  await caption('');

  recording = false;
  await capture;
  const end = Date.now() - t0;
  await browser.close();
  fs.writeFileSync(path.join(frames, 'times.txt'), times.join('\n'));
  const file = path.join(out, unit + '-short.mp4');
  execFileSync('swift', ['-suppress-warnings', path.join(__dirname, 'frames2mp4.swift'), frames, file], { stdio: 'inherit' });
  if (!keepFrames) fs.rmSync(frames, { recursive: true, force: true });

  timeline[0].ms = 0;
  if (end > SHORT_MAX_MS) console.warn(`Video is ${Math.round(end / 1000)} s: over the 3-minute Shorts limit — stop and tell Shaun; this recorder has no horizontal mode.`);
  fs.writeFileSync(path.join(out, 'timeline.json'), JSON.stringify({ unit, vertical: true, durationMs: end, wrongGap: wrongSel, explanationShown: false, timeline }, null, 2));
  console.log(`Vertical Short: ${Math.round(end / 1000)} s, ${file}`);
})().catch((e) => { console.error(e.message); process.exit(1); });
