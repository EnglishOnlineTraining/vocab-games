/*
 * vocab-srs.js — shared engine for the spaced-repetition vocabulary practice
 * pages (uni-c1/c2 and the 10g pages that load it). Each page defines
 * PAGE_UNIT, SHEET_URL and WORDS ([word, meaning] pairs) in an inline script
 * (optional RESULTS_URL: see sendProgress; optional third item per word: an example
 * sentence, shown in the word list, after each answer and in the Word file),
 * then loads this file after exercise.js (uses its esc, normAns, g, set,
 * isTestMode, eolDyslexiaOn, eolSayBtn) and spelling.js (eolSpellingClose).
 * The page markup (#scr-start, #scr-round, #scr-end) is the same on every page. Tested by tests/uni-vocab-practice.spec.js.
 */
(function() {
  var st = document.createElement('style');
  st.textContent = [
    '.mc-opts{display:grid;gap:.6rem;margin-top:1rem}',
    '.mc-opt{text-align:left;padding:.85rem 1rem;border:2px solid var(--border);border-radius:10px;background:var(--card);color:var(--text);font:inherit;font-size:1rem;cursor:pointer}',
    '.mc-opt:hover:not(:disabled){border-color:var(--teal)}',
    '.mc-opt.right{border-color:var(--green);color:var(--green-text);font-weight:700}',
    '.mc-opt.wrong{border-color:var(--red);color:var(--red-text);text-decoration:line-through}',
    '.def-box{font-size:1.15rem;line-height:1.5;padding:1rem 1.1rem;background:var(--info);border-radius:10px}',
    '.round-meta{display:flex;justify-content:space-between;font-size:.85rem;color:var(--muted);margin-bottom:.6rem}',
    '.meter{height:8px;background:var(--border);border-radius:4px;overflow:hidden;margin-bottom:1rem}',
    '.meter > div{height:100%;background:var(--teal);width:0;transition:width .3s}',
    '.levels{display:grid;grid-template-columns:repeat(4,1fr);gap:.5rem;text-align:center}',
    '.levels div{background:var(--inset);border:1px solid var(--border);border-radius:10px;padding:.6rem .3rem;font-size:.8rem;color:var(--muted)}',
    '.levels strong{display:block;font-size:1.4rem;color:var(--text)}',
    '.wl{width:100%;border-collapse:collapse;font-size:.92rem}',
    '.wl td{padding:.45rem .4rem;border-bottom:1px solid var(--border);vertical-align:top}',
    '.wl td:first-child{font-weight:700;white-space:nowrap}',
    '.wl-ex,.fb-ex{color:var(--muted);font-size:.88rem}',
    '.fb-ex{display:block;font-weight:400;margin-top:.3rem}',
    '.wl td:last-child{font-size:.75rem;color:var(--muted);white-space:nowrap;text-align:right}',
    '.res-list{list-style:none;padding:0;margin:.5rem 0 0}',
    '.res-list li{padding:.35rem 0;border-bottom:1px solid var(--border)}',
    '.match{display:grid;grid-template-columns:1fr 2fr;gap:.6rem;margin-top:1rem}',
    '.match-col{display:grid;gap:.5rem;align-content:start}',
    '.match-opt{padding:.6rem .8rem;font-size:.95rem}',
    // Words are bold tinted tags, meanings are plain full-width cards, a solved pair is one joined row.
    '.match-h{font-size:.95rem;font-weight:700;margin:0}',
    '#match-w .match-opt{background:var(--info);font-weight:700}',
    '.match-opt[aria-pressed="true"],#match-w .match-opt[aria-pressed="true"]{background:var(--text);border-color:var(--text);color:var(--card)}',
    '.match-opt.paired{display:none}',
    // Phones keep :hover on the last spot tapped, which looks like a hint on the next card.
    '@media (hover:none){.mc-opt.match-opt:hover:not(:disabled):not([aria-pressed="true"]):not(.wrong){border-color:var(--border)}}',
    '#match-done{margin-top:1.2rem;padding-top:.9rem;border-top:1px solid var(--border)}',
    '#match-done ul{list-style:none;margin:.5rem 0 0;padding:0;display:grid;gap:.5rem}',
    '#match-done li{display:grid;grid-template-columns:1fr 2fr;gap:.2rem .8rem;padding:.6rem .8rem;border-left:4px solid var(--green);background:var(--inset)}',
    '#match-done strong{color:var(--green-text)}',
    '.gap-hint{display:block;font-size:.88rem;color:var(--muted);margin-top:.5rem}',
    '.sent-box{margin-top:1rem;padding-top:.8rem;border-top:1px solid var(--border)}',
    '.sent-box textarea{width:100%;margin-bottom:.5rem}',
    '#sent-fb{min-height:1.2rem;font-weight:600;margin-bottom:.4rem}#sent-fb.err{color:var(--red-text)}',
    '#streak{color:var(--gold-text,var(--text));font-weight:700}',
    '.wl-mine{color:var(--teal);font-size:.88rem}',
    '#fb{min-height:1.6rem;margin-top:.8rem;font-weight:600}',
    '#fb.ok{color:var(--green-text)}#fb.err{color:var(--red-text)}',
    '@media (max-width:480px){.levels{grid-template-columns:repeat(2,1fr)}#match-done li{grid-template-columns:1fr}.match{grid-template-columns:1fr;gap:1.2rem}#match-w{display:flex;flex-wrap:wrap}#match-w .match-h{flex-basis:100%}.wl td:first-child{white-space:normal}}'
  ].join('\n');
  document.head.appendChild(st);
})();

var STORE_KEY = 'eol_srs_' + PAGE_UNIT;
var PER_SESSION = 10;
var DAYS = [0, 1, 3, 7, 14, 30];   // days until the next review, by level 1–5
var KNOWN = 4;                     // level 4+ counts as "known"

var DEF = {}, EX = {};
WORDS.forEach(function(w) { DEF[w[0]] = w[1]; if (w[2]) EX[w[0]] = w[2]; });

/* ── Saved progress: { sessions, w: { word: { lvl, due } } } ──
   ponytail: localStorage only, so progress lives on one device and browser and is
   lost if the student clears site data. "Send my progress" gives the teacher a copy;
   upgrade path is a server-side store keyed by name if that is ever not enough. */
var prog = { sessions: 0, w: {} };
try {
  prog = JSON.parse(localStorage.getItem(STORE_KEY)) || prog;
  if ('name' in prog || 'cls' in prog) {
    delete prog.name; delete prog.cls;
    save();
  }
} catch (e) {}
function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(prog)); } catch (e) {} }
function today() { var d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 60000) / 864e5); }
function st(word) { return prog.w[word] || { lvl: 0, due: 0 }; }

function shuffle(a) {
  a = a.slice();
  for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}

/* Which 10 words: due reviews first (weakest first), then new words in random
   order (the lists are alphabetical, so list order gave a session of A–B words),
   then — if a student keeps going — the words due soonest. */
function pickWords() {
  var t = today(), words = WORDS.map(function(w) { return w[0]; });
  var seen = words.filter(function(w) { return st(w).lvl > 0; });
  var due = seen.filter(function(w) { return st(w).due <= t; })   // tricky words first, then weakest
    .sort(function(a, b) { return (st(b).extra || 0) - (st(a).extra || 0) || st(a).lvl - st(b).lvl || st(a).due - st(b).due; });
  var fresh = shuffle(words.filter(function(w) { return st(w).lvl === 0; }));
  var later = seen.filter(function(w) { return st(w).due > t; })
    .sort(function(a, b) { return st(a).due - st(b).due; });
  return due.concat(fresh, later).slice(0, PER_SESSION);
}

function counts() {
  var c = { fresh: 0, learning: 0, familiar: 0, known: 0, due: 0, tricky: 0 }, t = today();
  WORDS.forEach(function(w) {
    var s = st(w[0]);
    if (s.lvl === 0) c.fresh++;
    else if (s.lvl === 1) c.learning++;
    else if (s.lvl < KNOWN) c.familiar++;
    else c.known++;
    if (s.lvl > 0 && s.due <= t) c.due++;
    if (s.extra) c.tricky++;
  });
  return c;
}

function renderLevels(id) {
  var c = counts();
  document.getElementById(id).innerHTML =
    '<div><strong>' + c.fresh + '</strong>new</div>' +
    '<div><strong>' + c.learning + '</strong>learning</div>' +
    '<div><strong>' + c.familiar + '</strong>getting there</div>' +
    '<div><strong>' + c.known + '</strong>known</div>';
  return c;
}

function renderStart() {
  var c = renderLevels('levels');
  document.getElementById('due-line').textContent = prog.sessions === 0
    ? 'You have not started yet. Each session takes 10 words from the list at random.'
    : c.due + ' word' + (c.due === 1 ? ' is' : 's are') + ' due for review today. Sessions done: ' + prog.sessions + '.'
      + (c.tricky ? ' Tricky words (extra practice): ' + c.tricky + '.' : '')
      + (prog.best ? ' Your best: ' + prog.best.score + '% and ' + prog.best.streak + ' in a row.' : '');
  var label = ['new', 'learning', 'getting there', 'getting there', 'known', 'known'];
  document.getElementById('wordlist').innerHTML = WORDS.map(function(w) {
    var s = st(w[0]);
    return '<tr><td>' + esc(w[0]) + ' ' + eolSayBtn(w[0]) + '</td><td>' + esc(w[1]) + (w[2] ? '<br><em class="wl-ex">' + esc(w[2]) + '</em>' : '')
      + (s.mine ? '<br><span class="wl-mine">Your sentence: ' + esc(s.mine) + '</span>' : '') + '</td><td>' + label[s.lvl] + (s.extra ? '<br>tricky' : '') + '</td></tr>';
  }).join('');
}

function show(id) {
  ['scr-start', 'scr-round', 'scr-end'].forEach(function(s) { document.getElementById(s).classList.toggle('active', s === id); });
  if (id === 'scr-start') renderStart();
  window.scrollTo(0, 0);
}

/* ── A session ──
   Rounds (Shaun, 2026-12-13): Choose → Match → Fill the gap (only words whose
   example sentence contains the word) → Write. After SENTENCES words are typed
   right in Write, the student writes an own sentence with each (or skips).
   Staggered repetition inside a round: a missed word goes back into the queue
   REQUEUE_GAP cards later, so the student meets it again after a short break,
   and the round only ends when every word has been answered correctly. */
var REQUEUE_GAP = 3;
var SENTENCES = 5;      // own sentences per session (Shaun: 5, with a Skip button)
var MATCH_SIZE = 5;     // pairs on one matching board
var ROUND_NAME = { choose: 'Choose', match: 'Match', gap: 'Fill the gap', write: 'Write' };
var ROUND_HELP = {
  choose: 'Choose the word that matches the meaning.',
  match: 'Tap a word, then tap its meaning.',
  gap: 'Type the missing word. Change its form if the sentence needs it.',
  write: 'Type the word that matches the meaning.'
};
var S = null;

/* The word as a pattern that also finds simple forms in a sentence: "to enrol"
   finds "enrolled", "to go abroad" finds "goes abroad".
   ponytail: regular endings only; irregular forms (take → took) are not found,
   so that word simply has no gap card. */
function formPattern(word) {
  var base = word.split(' / ')[0].replace(/\s*\([^)]*\)$/, '').replace(/^to /i, '').replace(/\s+\b(?:sth|sb)\b\.?/gi, '').trim();
  var parts = base.split(/[\s-]+/).map(function(t) { return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + "(?:s|es|d|ed|ing|ies|[a-z]ed|[a-z]ing|ly)?"; });
  return new RegExp('\\b' + parts.join('[\\s-]+') + '\\b', 'i');
}

/* A gap card needs a real sentence (4+ words, ends . ! ?) that contains the word. */
function gapFor(word) {
  var ex = EX[word];
  // Not a dictionary note such as "local (adj.): …".
  if (!ex || !/[.!?]["”’]?$/.test(ex.trim()) || ex.split(/\s+/).length < 4 || /\((?:adj|adv|n|v)\.\)/.test(ex)) return null;
  var m = ex.match(formPattern(word));
  return m ? { text: ex.slice(0, m.index) + '_____' + ex.slice(m.index + m[0].length), form: m[0] } : null;
}

function startSession() {
  var words = pickWords(), gaps = {};
  words.forEach(function(w) { var gp = gapFor(w); if (gp) gaps[w] = gp; });
  var rounds = ['choose', 'match'].concat(Object.keys(gaps).length ? ['gap'] : [], ['write']);
  S = { words: words, rounds: rounds, ri: 0, gaps: gaps, missed: {}, spelt: {}, cleared: 0, answered: false,
        sentenceFor: shuffle(words).slice(0, SENTENCES), sentences: 0, streak: 0, best: 0 };
  rounds.forEach(function(r) { S.missed[r] = {}; });
  show('scr-round');
  startRound();
}

function roundWords() { return S.rounds[S.ri] === 'gap' ? S.words.filter(function(w) { return S.gaps[w]; }) : S.words; }

function startRound() {
  S.cleared = 0;
  S.queue = shuffle(roundWords());
  if (S.rounds[S.ri] === 'match') S.boards = chunk(S.queue, MATCH_SIZE);
  showCard();
}

function chunk(a, n) { var out = []; for (var i = 0; i < a.length; i += n) out.push(a.slice(i, i + n)); return out; }

/* The engine adds the match board and the sentence box itself, so the page
   markup stays the same on every page, old and new. */
function ensureExtras() {
  if (document.getElementById('match')) return;
  document.getElementById('mc').insertAdjacentHTML('afterend',
    '<div id="match" class="match" style="display:none"><div class="match-col" id="match-w"></div><div class="match-col" id="match-d"></div></div>'
    + '<div id="match-done" style="display:none"><p class="match-h">Matched pairs</p><ul></ul></div>');
  document.getElementById('fb').insertAdjacentHTML('afterend',
    '<form id="sentence" class="sent-box" style="display:none" onsubmit="checkSentence();return false">'
    + '<label class="form-label" for="own-sent" id="own-sent-label"></label>'
    + '<textarea class="form-input" id="own-sent" rows="2" autocomplete="off"></textarea>'
    + '<div id="sent-fb" role="status" aria-live="polite"></div>'
    + '<button class="btn btn-gold" type="submit" id="sent-btn">Save my sentence</button> '
    + '<button class="btn btn-outline" type="button" id="skip-btn" onclick="skipSentence()">Skip</button></form>');
  document.getElementById('round-count').insertAdjacentHTML('afterend', '<span id="streak" aria-live="off"></span>');
}

function showMeta() {
  var n = roundWords().length;
  document.getElementById('round-count').textContent = S.cleared + ' / ' + n + ' right';
  document.getElementById('round-meter').style.width = (100 * S.cleared / n) + '%';
  document.getElementById('streak').textContent = S.streak > 1 ? '🔥 ' + S.streak + ' in a row' : '';
}

function showCard() {
  ensureExtras();
  var r = S.rounds[S.ri], word = S.queue[0], typing = r === 'gap' || r === 'write';
  S.answered = false;
  document.getElementById('round-badge').textContent = 'Round ' + (S.ri + 1) + ' — ' + ROUND_NAME[r];
  document.getElementById('round-help').textContent = ROUND_HELP[r];
  showMeta();
  var def = document.getElementById('def');
  def.style.display = r === 'match' ? 'none' : '';
  if (r === 'gap') def.innerHTML = esc(S.gaps[word].text) + '<span class="gap-hint">Meaning: ' + esc(DEF[word]) + '</span>';
  else def.textContent = DEF[word];
  document.getElementById('fb').textContent = '';
  document.getElementById('fb').className = '';
  document.getElementById('next-btn').style.display = 'none';
  document.getElementById('sentence').style.display = 'none';
  document.getElementById('mc').style.display = r === 'choose' ? '' : 'none';
  document.getElementById('match').style.display = r === 'match' ? '' : 'none';
  document.getElementById('match-done').style.display = 'none';
  document.getElementById('typing').style.display = typing ? '' : 'none';

  if (r === 'match') return showBoard();
  if (typing) {
    var inp = document.getElementById('typed');
    inp.value = ''; inp.disabled = false;
    document.getElementById('check-btn').disabled = false;
    inp.focus();
  } else {
    // ponytail: distractors are random words from the whole list, not chosen for similarity.
    var others = shuffle(WORDS.map(function(w) { return w[0]; }).filter(function(w) { return w !== word; })).slice(0, 3);
    document.getElementById('mc').innerHTML = shuffle(others.concat(word)).map(function(w) {
      return '<button type="button" class="mc-opt" data-w="' + esc(w) + '">' + esc(w) + '</button>';
    }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('.mc-opt'), function(b) {
      b.onclick = function() { answer(b.getAttribute('data-w') === word, b); };
    });
  }
}

/* Streak: right first time in a row, across all rounds. */
function tally(ok) {
  S.streak = ok ? S.streak + 1 : 0;
  S.best = Math.max(S.best, S.streak);
  showMeta();
}

/* ── Match round: one board of up to MATCH_SIZE words and their meanings.
   Tap a word, then a meaning (or the other way round). A wrong pair counts as a
   miss for the word that was tapped first. ── */
function showBoard() {
  var board = S.boards[0];
  S.pick = null;
  function btn(w, side, text) { return '<button type="button" class="mc-opt match-opt" data-w="' + esc(w) + '" data-side="' + side + '" aria-pressed="false">' + esc(text) + '</button>'; }
  document.querySelector('#match-done ul').innerHTML = '';
  document.getElementById('match').style.display = '';
  document.getElementById('match-w').innerHTML = '<p class="match-h">Words</p>' + shuffle(board).map(function(w) { return btn(w, 'w', w); }).join('');
  document.getElementById('match-d').innerHTML = '<p class="match-h">Meanings</p>' + shuffle(board).map(function(w) { return btn(w, 'd', DEF[w]); }).join('');
  Array.prototype.forEach.call(document.querySelectorAll('.match-opt'), function(b) { b.onclick = function() { matchTap(b); }; });
}

function matchTap(b) {
  var fb = document.getElementById('fb');
  if (!S.pick || S.pick.getAttribute('data-side') === b.getAttribute('data-side')) {
    if (S.pick) S.pick.setAttribute('aria-pressed', 'false');
    S.pick = b; b.setAttribute('aria-pressed', 'true');
    return;
  }
  var first = S.pick, w = first.getAttribute('data-w');
  first.setAttribute('aria-pressed', 'false');
  S.pick = null;
  var firstTry = !S.missed.match[w];
  if (b.getAttribute('data-w') === w) {
    [first, b].forEach(function(x) { x.classList.add('paired'); x.disabled = true; });
    document.getElementById('match-done').style.display = '';
    document.querySelector('#match-done ul').insertAdjacentHTML('beforeend', '<li><strong>✓ ' + esc(w) + '</strong><span>' + esc(DEF[w]) + '</span></li>');
    S.cleared++;
    tally(firstTry);
    fb.className = 'ok'; fb.innerHTML = '✓ ' + esc(w) + ' ' + eolSayBtn(w);
    var left = document.querySelector('.match-opt:not(:disabled)');
    if (left) left.focus({ preventScroll: true });   // the solved buttons are hidden, so keep the keyboard on the board
    else {
      document.getElementById('match').style.display = 'none';
      S.boards.shift();
      document.getElementById('next-btn').style.display = '';
      document.getElementById('next-btn').focus();
    }
  } else {
    S.missed.match[w] = true;
    if (firstTry) tally(false);
    [first, b].forEach(function(x) { x.classList.add('wrong'); setTimeout(function() { x.classList.remove('wrong'); }, 600); });
    fb.className = 'err'; fb.textContent = '✗ Not a pair. Try again.';
  }
}

function answer(ok, btn, given, slip) {
  if (S.answered) return;
  S.answered = true;
  var r = S.rounds[S.ri], word = S.queue[0], fb = document.getElementById('fb');
  if (r === 'choose') {
    Array.prototype.forEach.call(document.querySelectorAll('.mc-opt'), function(b) {
      b.disabled = true;
      if (b.getAttribute('data-w') === word) b.classList.add('right');
    });
    if (!ok) btn.classList.add('wrong');
  } else {
    document.getElementById('typed').disabled = true;
    document.getElementById('check-btn').disabled = true;
  }
  S.queue.shift();
  var right = r === 'gap' ? S.gaps[word].form : word;
  if (!S.missed[r][word]) tally(ok && !slip);
  if (ok) {
    S.cleared++;
    if (slip) S.spelt[word] = true;
    fb.className = 'ok';
    fb.textContent = slip ? '✓ Right word. Check the spelling: ' + right : '✓ Right: ' + right;
  } else {
    S.missed[r][word] = true;
    S.queue.splice(Math.min(REQUEUE_GAP, S.queue.length), 0, word);
    fb.className = 'err';
    fb.textContent = '✗ ' + (given ? 'You wrote “' + given + '”. ' : '') + 'The answer is: ' + right + '. It will come back in a moment.';
  }
  showMeta();
  fb.insertAdjacentHTML('beforeend', ' ' + eolSayBtn(word));   // hear it once answered, never before
  if (EX[word]) fb.insertAdjacentHTML('beforeend', '<em class="fb-ex">' + esc(EX[word]) + '</em>');
  if (r === 'write' && ok && S.sentenceFor.indexOf(word) !== -1) return askSentence(word);
  document.getElementById('next-btn').style.display = '';
  document.getElementById('next-btn').focus();
}

/* ── Own sentence (deep encoding): after a correct Write answer for one of the
   SENTENCES words. Kept only in this browser (shown in the word list), never sent.
   ponytail: the check is mechanical (has the word, 5+ words, not the example);
   it cannot judge whether the sentence makes sense. ── */
function askSentence(word) {
  S.sentWord = word;
  document.getElementById('own-sent-label').textContent = 'Now use “' + word + '” in a sentence of your own (about your life, your town or your plans).';
  document.getElementById('own-sent').value = '';
  document.getElementById('sent-fb').textContent = '';
  document.getElementById('sentence').style.display = '';
  document.getElementById('own-sent').focus();
}

function checkSentence() {
  var word = S.sentWord, txt = document.getElementById('own-sent').value.trim(), fb = document.getElementById('sent-fb');
  var msg = !word.split(' / ').some(function(t) { return formPattern(t).test(txt); }) ? 'Use “' + word + '” in your sentence.'
    : txt.split(/\s+/).length < 5 ? 'Write a full sentence: at least 5 words.'
    : EX[word] && clean(txt) === clean(EX[word]) ? 'Write your own sentence, not the example.' : '';
  if (msg) { fb.className = 'err'; fb.textContent = msg; return; }
  var s = st(word); s.mine = txt; prog.w[word] = s; save();
  S.sentences++;
  endSentence('✓ Saved. You can see it in your word list.');
}

function skipSentence() { endSentence(''); }

function endSentence(msg) {
  document.getElementById('sentence').style.display = 'none';
  if (msg) document.getElementById('fb').insertAdjacentHTML('beforeend', '<span class="fb-ex">' + esc(msg) + '</span>');
  document.getElementById('next-btn').style.display = '';
  document.getElementById('next-btn').focus();
}

/* Ignore case, spacing, hyphens, apostrophes and punctuation:
   "on time completion rate" and "birds eye view" count. */
function clean(s) { return normAns(s).replace(/'/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }

/* Every typed form that counts as right. "On the Beach / On the Bench" takes
   either half or both; "Corporate Social Responsibility (CSR)" takes the full
   name, the abbreviation alone, or both; "to ban" takes "ban" too. */
function accepted(word) {
  var out = [word];
  word.split(' / ').forEach(function(t) {
    var m = t.match(/^(.*?)\s*\(([^)]+)\)$/);
    if (m) out.push(m[1], m[2], t); else out.push(t);
  });
  // "to set up" also takes "set up": students often leave out the infinitive "to".
  return out.concat(out.map(function(t) { return t.replace(/^to /i, ''); })).map(clean);
}

/* With the easier-to-read option on (exercise.js), a small spelling slip
   (eolSpellingClose, spelling.js) counts as right: the student sees the correct
   spelling, and the word keeps its level: it neither goes back to level 1 nor
   moves up (finishSession). In a gap card the form in the sentence counts, and
   so does the dictionary form. */
function checkTyped() {
  var given = document.getElementById('typed').value;
  if (!given.trim() || S.answered) return;
  var word = S.queue[0], c = clean(given), ok = accepted(word);
  if (S.rounds[S.ri] === 'gap') ok = ok.concat(clean(S.gaps[word].form));
  if (ok.indexOf(c) !== -1) return answer(true, null, given.trim());
  var slip = eolDyslexiaOn() && ok.some(function(t) { return eolSpellingClose(c, t); });
  answer(slip, null, given.trim(), slip);
}

function nextCard() {
  if (S.rounds[S.ri] === 'match' && S.boards.length) return showCard();
  if (S.rounds[S.ri] !== 'match' && S.queue.length) return showCard();
  if (++S.ri < S.rounds.length) return startRound();
  finishSession();
}

/* Right first time in each round (choose/match/gap/write), and in all rounds together. */
function firstTry(r) { var n = r === 'gap' ? Object.keys(S.gaps).length : S.words.length; return n - Object.keys(S.missed[r] || {}).length; }
function sessionScore() {
  var right = 0, total = 0;
  S.rounds.forEach(function(r) { right += firstTry(r); total += r === 'gap' ? Object.keys(S.gaps).length : S.words.length; });
  return { right: right, total: total, pct: Math.round(100 * right / total) };
}

/* Across sessions: right first time in EVERY round moves a word up a level and
   pushes its next review further away; any slip sends it back to level 1, due
   again in the very next session. A spelling slip accepted with the
   easier-to-read option on keeps the word's level (at least 1): known in
   meaning, not yet in spelling.
   Tricky words (Shaun, 2026-12-13): a word missed in HARD_AFTER different sessions
   gets EXTRA more short reviews (next day, at level 1) before it climbs back into
   the 1-3-7-14-30 day cycle. */
var HARD_AFTER = 2, EXTRA = 2;
function finishSession() {
  var t = today(), slipped = [];
  S.words.forEach(function(w) {
    var s = st(w), miss = S.rounds.some(function(r) { return S.missed[r][w]; });
    var n = { misses: (s.misses || 0) + (miss ? 1 : 0), extra: s.extra || 0 };
    if (s.mine) n.mine = s.mine;
    if (miss) { slipped.push(w); n.lvl = 1; n.due = t; if (n.misses >= HARD_AFTER) n.extra = EXTRA; }
    else if (S.spelt[w]) { n.lvl = Math.max(s.lvl, 1); n.due = t + DAYS[n.lvl]; }
    else if (n.extra > 0) { n.extra--; n.lvl = 1; n.due = t + DAYS[1]; }
    else { n.lvl = Math.min(s.lvl + 1, DAYS.length - 1); n.due = t + DAYS[n.lvl]; }
    if (!n.misses) delete n.misses;
    if (!n.extra) delete n.extra;
    prog.w[w] = n;
  });
  prog.sessions++;
  var sc = sessionScore(), old = prog.best || { score: 0, streak: 0 };
  S.record = { score: sc.pct > old.score && prog.sessions > 1, streak: S.best > old.streak && prog.sessions > 1 };
  prog.best = { score: Math.max(old.score, sc.pct), streak: Math.max(old.streak, S.best) };
  save();
  S.slipped = slipped;

  document.getElementById('end-score').innerHTML = 'Right first time: ' + S.rounds.map(function(r) {
    return '<strong>' + firstTry(r) + ' / ' + (r === 'gap' ? Object.keys(S.gaps).length : S.words.length) + '</strong> in ' + ROUND_NAME[r];
  }).join(', ') + '.<br>Score: <strong>' + sc.pct + '%</strong>' + (S.record.score ? ' 🏆 new best!' : ' (your best: ' + prog.best.score + '%)')
    + ' · Longest run: <strong>' + S.best + ' in a row</strong>' + (S.record.streak ? ' 🏆 new best!' : ' (your best: ' + prog.best.streak + ')') + '.';
  document.getElementById('end-words').innerHTML = S.words.map(function(w) {
    var s = prog.w[w], when = s.due === t ? 'next session' : 'in ' + (s.due - t) + ' day' + (s.due - t === 1 ? '' : 's');
    return '<li>' + (slipped.indexOf(w) === -1 ? '✓ ' : '✗ ') + '<strong>' + esc(w) + '</strong>' + (S.spelt[w] ? ' (check the spelling)' : '') + ' — comes back ' + when + (s.extra ? ' (tricky word: extra practice)' : '') + '</li>';
  }).join('');
  document.getElementById('focus-words').innerHTML = slipped.length
    ? 'You missed these at least once. They come back in your next session: <strong>' + slipped.map(esc).join(', ') + '</strong>'
    : 'Nothing to focus on — you got every word right first time in every round.';
  renderLevels('levels-end');
  document.getElementById('send-btn').disabled = false;
  document.getElementById('send-btn').textContent = 'Send my progress';
  document.getElementById('send-fb').textContent = '';
  show('scr-end');
}

function sendProgress() {
  var fb = document.getElementById('send-fb'), btn = document.getElementById('send-btn');
  var name = g('inp-name'), cls = g('inp-class');
  if (!name) { fb.className = 'feedback err'; fb.textContent = 'Please enter your name first.'; return; }
  var c = counts();
  var payload = {
    name: name, cls: cls, unit: PAGE_UNIT,
    session: prog.sessions,
    practised: S.words.join(', '),
    round1: firstTry('choose') + ' / ' + S.words.length,
    round2: firstTry('write') + ' / ' + S.words.length + (eolDyslexiaOn() ? ' (easier-to-read option on: small spelling slips accepted)' : ''),
    match: firstTry('match') + ' / ' + S.words.length,
    gap: S.rounds.indexOf('gap') === -1 ? 'none' : firstTry('gap') + ' / ' + Object.keys(S.gaps).length,
    streak: S.best,
    sentences: S.sentences + ' / ' + S.sentenceFor.length,
    focus: S.slipped.join(', ') || 'none',
    known: c.known + ' / ' + WORDS.length,
    notStarted: c.fresh
  };
  /* A page that sets RESULTS_URL splits the send (Shaun, 2026-12-13): SHEET_URL gets
     only name, class, unit and an overview score; RESULTS_URL gets the full results
     with no name. Without RESULTS_URL everything goes to SHEET_URL as before. */
  var sends = [[SHEET_URL, payload]];
  if (typeof RESULTS_URL !== 'undefined') {
    var sc = sessionScore();
    var results = Object.assign({}, payload); delete results.name;
    sends = [
      [SHEET_URL, { name: name, cls: cls, unit: PAGE_UNIT, session: payload.session, score: sc.right + ' / ' + sc.total, known: payload.known }],
      [RESULTS_URL, results]
    ];
  }
  btn.disabled = true; btn.textContent = 'Sending...';
  function done() { btn.textContent = 'Sent ✓'; fb.className = 'feedback ok'; fb.textContent = 'Your teacher has your progress for this session.'; }
  if (isTestMode()) { sends.forEach(function(x) { console.log('TEST MODE - payload:', x[0], x[1]); }); return done(); }
  Promise.all(sends.map(function(x) {
    return fetch(x[0], {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'payload=' + encodeURIComponent(JSON.stringify(x[1]))
    }).then(function(response) {
      if (!response.ok) throw new Error('Submission failed with HTTP ' + response.status);
    });
  })).then(done).catch(function() {
    btn.disabled = false; btn.textContent = 'Send my progress';
    fb.className = 'feedback err'; fb.textContent = 'That did not send. Check your connection and try again.';
  });
}

/* The whole list as a Word document (.docx), for revising on paper or offline.
   A .docx is a zip of three XML files; zipStore() writes it uncompressed, so no
   library is needed. Opens in Word, Pages, LibreOffice, Google Docs and phone
   previews. */
function xmlEsc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

var DOCX_FONT = '<w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/>';

function docxCell(text, bold) {
  return '<w:tc><w:p><w:r><w:rPr>' + DOCX_FONT + (bold ? '<w:b/>' : '') + '<w:sz w:val="20"/></w:rPr>'
    + '<w:t xml:space="preserve">' + xmlEsc(text) + '</w:t></w:r></w:p></w:tc>';
}

function downloadWordList() {
  var W = 'http://schemas.openxmlformats.org/';
  var title = document.querySelector('.welcome-title').textContent + ': word list';
  var border = ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(function(b) {
    return '<w:' + b + ' w:val="single" w:sz="4" w:space="0" w:color="999999"/>';
  }).join('');
  var hasEx = Object.keys(EX).length > 0;
  var rows = '<w:tr>' + docxCell('Word', true) + docxCell('Meaning', true) + (hasEx ? docxCell('Example', true) : '') + '</w:tr>'
    + WORDS.map(function(w) { return '<w:tr>' + docxCell(w[0], true) + docxCell(w[1], false) + (hasEx ? docxCell(w[2] || '', false) : '') + '</w:tr>'; }).join('');
  var files = {
    '[Content_Types].xml': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="' + W + 'package/2006/content-types">'
      + '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
      + '<Default Extension="xml" ContentType="application/xml"/>'
      + '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
    '_rels/.rels': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="' + W + 'package/2006/relationships">'
      + '<Relationship Id="rId1" Type="' + W + 'officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
    'word/document.xml': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="' + W + 'wordprocessingml/2006/main"><w:body>'
      + '<w:p><w:r><w:rPr>' + DOCX_FONT + '<w:b/><w:sz w:val="32"/></w:rPr><w:t>' + xmlEsc(title) + '</w:t></w:r></w:p>'
      + '<w:tbl><w:tblPr><w:tblW w:w="5000" w:type="pct"/><w:tblBorders>' + border + '</w:tblBorders>'
      + '<w:tblCellMar><w:top w:w="60" w:type="dxa"/><w:left w:w="100" w:type="dxa"/><w:bottom w:w="60" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tblCellMar></w:tblPr>'
      + (hasEx ? '<w:tblGrid><w:gridCol w:w="2200"/><w:gridCol w:w="3400"/><w:gridCol w:w="3400"/></w:tblGrid>' : '<w:tblGrid><w:gridCol w:w="3000"/><w:gridCol w:w="6000"/></w:tblGrid>') + rows + '</w:tbl>'
      + '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="0" w:footer="0" w:gutter="0"/></w:sectPr>'
      + '</w:body></w:document>'
  };
  var a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([zipStore(files)], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }));
  a.download = PAGE_UNIT.replace(/^uni-/, '').replace(/-practice$/, '') + '-word-list.docx';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(function() { URL.revokeObjectURL(a.href); }, 1000);
}

/* Minimal zip writer: stored (method 0) entries, CRC-32, one central directory.
   ponytail: no compression, so the file is ~3x bigger than Word's own (about
   30 KB here). Fine for a word list; use a zip library if it ever holds images. */
function zipStore(files) {
  var enc = new TextEncoder(), parts = [], central = [], offset = 0, n = 0;
  var crcTable = [];
  for (var i = 0; i < 256; i++) { var c = i; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; crcTable[i] = c >>> 0; }
  function crc32(b) { var c = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) c = crcTable[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function header(sig, fields) {   // fields: [value, bytes] pairs, little-endian
    var len = 4 + fields.reduce(function(t, f) { return t + f[1]; }, 0), v = new DataView(new ArrayBuffer(len)), p = 4;
    v.setUint32(0, sig, true);
    fields.forEach(function(f) { if (f[1] === 2) v.setUint16(p, f[0], true); else v.setUint32(p, f[0], true); p += f[1]; });
    return new Uint8Array(v.buffer);
  }
  Object.keys(files).forEach(function(name) {
    var nm = enc.encode(name), data = enc.encode(files[name]), crc = crc32(data);
    var common = [[20, 2], [0x0800, 2], [0, 2], [0, 2], [33, 2], [crc, 4], [data.length, 4], [data.length, 4], [nm.length, 2], [0, 2]];
    var local = header(0x04034b50, common);
    parts.push(local, nm, data);
    central.push(header(0x02014b50, [[20, 2]].concat(common, [[0, 2], [0, 2], [0, 2], [0, 4], [offset, 4]])), nm);
    offset += local.length + nm.length + data.length;
    n++;
  });
  var cdSize = central.reduce(function(t, b) { return t + b.length; }, 0);
  return new Blob(parts.concat(central, [header(0x06054b50, [[0, 2], [0, 2], [n, 2], [n, 2], [cdSize, 4], [offset, 4], [0, 2]])]));
}

function resetProgress() {
  if (!confirm('Delete all your saved progress for this word list?')) return;
  prog = { sessions: 0, w: {} };
  save();
  renderStart();
}

document.addEventListener('DOMContentLoaded', renderStart);
