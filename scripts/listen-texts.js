#!/usr/bin/env node
/*
 * The texts behind the "Listen to the text" button, and the check that each
 * recording in audio/listen/ still says what the page says.
 *
 *   node scripts/listen-texts.js           check: exits 1 if a recording is missing, old or unused
 *   node scripts/listen-texts.js --json    print every text (build-listen-audio.py reads this)
 *
 * A text is every <p> inside <div class="reading-text" data-listen>: the same
 * paragraphs that eolListenText() in exercise.js reads. Nth text on a page = <page>-N.mp3.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const ROOT = path.join(__dirname, '..');
const DIR = path.join(ROOT, 'audio', 'listen');
const LIST = path.join(ROOT, 'data', 'listen-audio.json');

const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—',
  lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', hellip: '…', middot: '·', bull: '•', euro: '€', pound: '£',
  times: '×', deg: '°' };
const ACCENT = { acute: '\u0301', grave: '\u0300', uml: '\u0308', circ: '\u0302', tilde: '\u0303', cedil: '\u0327' };
function decode(s) {
  return s.replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => {
    if (e[0] === '#') return String.fromCodePoint(/^#x/i.test(e) ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    const a = /^([a-z])(acute|grave|uml|circ|tilde|cedil)$/i.exec(e);
    if (a) return (a[1] + ACCENT[a[2]]).normalize('NFC');
    if (!(e in NAMED)) throw new Error('Unknown entity ' + m + ': add it to NAMED in listen-texts.js');
    return NAMED[e];
  });
}

/** The paragraphs of every data-listen box in the page, as plain text. */
function listenTexts(html) {
  html = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '');
  const out = [];
  const open = /<div\b[^>]*\bdata-listen\b[^>]*>/g;
  let m;
  while ((m = open.exec(html))) {
    const tag = /<(\/?)div\b[^>]*>/g;
    tag.lastIndex = open.lastIndex;
    let depth = 1, t, end = html.length;
    while (depth && (t = tag.exec(html))) { depth += t[1] ? -1 : 1; end = t.index; }
    const ps = html.slice(open.lastIndex, end).match(/<p\b[^>]*>[\s\S]*?<\/p>/g) || [];
    out.push(ps.map(p => decode(p.replace(/<br\s*\/?>/gi, '\u0001').replace(/<[^>]+>/g, ''))
      .replace(/\s+/g, ' ').replace(/ ?\u0001 ?/g, '\n').trim()).filter(Boolean));
  }
  return out;
}

const hash = paras => crypto.createHash('sha1').update(paras.join('\n')).digest('hex').slice(0, 12);

function all() {
  const out = [];
  for (const f of fs.readdirSync(ROOT).filter(f => f.endsWith('.html')).sort()) {
    const html = fs.readFileSync(path.join(ROOT, f), 'utf8');
    if (!html.includes('data-listen')) continue;
    listenTexts(html).forEach((paras, i) => out.push({ id: f.slice(0, -5) + '-' + (i + 1), hash: hash(paras), paras }));
  }
  return out;
}

/** What is wrong, as plain sentences. Empty = every recording fits its text. */
function problems(texts, list, files) {
  const bad = [];
  const ids = new Set(texts.map(t => t.id));
  for (const t of texts) {
    if (!files.includes(t.id + '.mp3')) bad.push(t.id + ': no recording');
    else if (list[t.id] !== t.hash) bad.push(t.id + ': the text changed after the recording was made');
  }
  for (const f of files) if (!ids.has(f.replace(/\.mp3$/, ''))) bad.push(f + ': no page uses this recording');
  return bad;
}

module.exports = { listenTexts, hash, problems };

if (require.main === module) {
  const texts = all();
  if (process.argv.includes('--json')) {
    console.log(JSON.stringify(texts));          // no process.exit() after it: that cuts a long pipe
  } else {
    const list = fs.existsSync(LIST) ? JSON.parse(fs.readFileSync(LIST, 'utf8')) : {};
    const files = fs.existsSync(DIR) ? fs.readdirSync(DIR) : [];
    const bad = problems(texts, list, files);
    bad.forEach(b => console.error('✗ ' + b));
    if (bad.length) {
      console.error('Make the recordings again: scripts/build-listen-audio.py (see the top of that file).');
      process.exitCode = 1;
    } else console.log('Listen recordings: ' + texts.length + ' texts, all up to date.');
  }
}
