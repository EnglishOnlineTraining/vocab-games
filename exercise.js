/*
 * exercise.js — shared framework for englishonline.training exercises
 *
 * Each exercise HTML file defines in an inline <script>:
 *   CONFIG:  UNIT, TOTAL_STEPS, SHEET_URL, TEACHER_EMAIL
 *   STATE:   state (name, cls, exA…, scores), maxStepReached
 *   FUNCS:   validateStep(n), saveStep(n), restoreStep(n),
 *            buildSummary(), buildEmailBody(), buildPayload()
 *   CHECKS:  one checkExX() per step that has dropdown gaps
 *   INIT:    document.addEventListener('DOMContentLoaded', ...)
 */

function isTestMode() {
  return window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
}

/* Stop browser auto-translate on English pages. Chrome has misread short
   dropdown options as Czech and "translated" let → years; options carry no
   value attribute, so the translated text was also what got marked. */
if (document.documentElement && /^en\b/i.test(document.documentElement.lang)) {
  document.documentElement.setAttribute('translate', 'no');
}

/* ============================================================
   PRACTISE-ONLY MODE (no submission)
   A public visitor can do any exercise without entering a name.
   Shaun's classes still submit exactly as before.
     ?mode=practise  — skip the gate entirely
     ?mode=class     — force the name/class gate (hide practise option)
   Everything here is gated behind practiseMode, so the normal
   submission flow is untouched.
============================================================ */
var practiseMode = false;

function eolUrlMode() {
  try { return (new URLSearchParams(window.location.search)).get('mode') || ''; }
  catch (e) { return ''; }
}

/* Pages for an international audience get English-only chrome and no German
   school grade (an IELTS result is a band, not a Note). University learners
   often speak no German, so uni- pages count too (Shaun, 2026-10-27). Kept in
   step with englishOnly() in scripts/schema.js, which does the same for
   generated blocks. */
function eolEnglishOnly() {
  try { return /^(ielts|uni)-/.test(eolPageFile()); } catch (e) { return false; }
}

/* The hub an English-only page links back to: [href, label]. */
function eolEnglishHub() {
  try { if (/^uni-/.test(eolPageFile())) return ['uni-activities.html', 'University English']; } catch (e) {}
  return ['ielts-activities.html', 'IELTS'];
}

function startPractise() {
  practiseMode = true;
  state.name = eolEnglishOnly() ? 'Practice mode' : 'Übungsmodus';
  state.cls  = '';
  var err = document.getElementById('welcome-error');
  if (err) err.classList.remove('show');
  eolRelabelForPractise();
  eolMarkStarted();
  showStep(1);
}

/* Relabel the last exercise's "Review & Submit" button — no submission in practise mode. */
function eolRelabelForPractise() {
  var lastEx = TOTAL_STEPS - 1;
  var btn = document.querySelector('#step-' + lastEx + ' [onclick*="nextStep(' + lastEx + ')"]');
  if (btn) btn.innerHTML = (eolEnglishOnly() ? 'Show results' : 'Ergebnis anzeigen') + ' &rarr;';
}

/* Inject the "just practise" button into the welcome gate and honour ?mode=. */
function eolInitPractise() {
  var mode = eolUrlMode();
  var startBtn = document.querySelector('#step-0 [onclick*="startExercises"]');
  if (startBtn && mode !== 'class' && !document.getElementById('practise-btn')) {
    var b = document.createElement('button');
    b.id = 'practise-btn';
    b.className = 'btn btn-outline btn-block';
    b.style.marginTop = '.6rem';
    b.innerHTML = eolEnglishOnly()
      ? 'Just practise — nothing is sent'
      : '<span lang="de">Nur üben — ohne Abgabe</span><span style="opacity:.75;font-size:.85em">Just practise</span>';
    if (!eolEnglishOnly()) { b.style.flexDirection = 'column'; b.style.gap = '.1rem'; }   // German over English, never a mid-phrase wrap
    b.setAttribute('type', 'button');
    b.setAttribute('onclick', 'startPractise()');
    startBtn.parentNode.insertBefore(b, startBtn.nextSibling);
  }
  if (mode === 'practise') { setTimeout(startPractise, 0); }   // after the page's own DOMContentLoaded
}
document.addEventListener('DOMContentLoaded', eolInitPractise);

/* ── Easier-to-read display (the dyslexia option on practice pages) ──
   An "Easier to read" button in the header. Any student can switch it on; it is
   saved on this device (eol_dyslexia) and stays on for every practice page. It
   loads exam.css, the timed tests' display, and sets html.eol-dyslexia.
   vocab-srs.js reads eolDyslexiaOn() to accept small spelling slips in its typing
   round. Nothing is sent from here. Timed tests have their own box (exam.js),
   because there it changes the marking the teacher sees. */
function eolDyslexiaOn() { return document.documentElement.classList.contains('eol-dyslexia'); }

function eolDyslexia(on) {
  if (on && !document.getElementById('eol-dyslexia-css')) {
    var l = document.createElement('link');
    l.id = 'eol-dyslexia-css'; l.rel = 'stylesheet'; l.href = 'exam.css';
    document.head.appendChild(l);
  }
  document.documentElement.classList.toggle('eol-dyslexia', on);
  var b = document.getElementById('dyslexia-btn');
  if (b) b.setAttribute('aria-pressed', String(on));
  try { if (on) localStorage.setItem('eol_dyslexia', '1'); else localStorage.removeItem('eol_dyslexia'); } catch (e) {}
}

// At parse time, not on DOMContentLoaded, so a saved choice shows as early as it can.
// ponytail: the stylesheet still loads after the page, so a slow connection can show
// the normal display for a moment. Upgrade path: a <link> in build-head.js.
try { if (localStorage.getItem('eol_dyslexia') === '1') eolDyslexia(true); } catch (e) {}

document.addEventListener('DOMContentLoaded', function() {
  var inner = document.querySelector('.app-header .header-inner');
  if (!inner || document.getElementById('dyslexia-btn')) return;
  var b = document.createElement('button');
  b.type = 'button'; b.id = 'dyslexia-btn'; b.className = 'dyslexia-btn';
  b.setAttribute('aria-label', 'Easier to read: dyslexia-friendly text');
  b.setAttribute('aria-pressed', String(eolDyslexiaOn()));
  b.innerHTML = 'Aa<span> Easier to read</span>';
  b.onclick = function() { eolDyslexia(!eolDyslexiaOn()); };
  inner.insertBefore(b, document.getElementById('header-meta'));
});

/* Turn the submit step into a results screen when practising. Called from showStep. */
function eolPractiseResults() {
  var step = document.getElementById('step-' + TOTAL_STEPS);
  if (!step) return;
  eolSaveProgress();
  eolDraftClear();   // finished: nothing left to resume
  var submitBtn = document.getElementById('submit-btn');
  if (submitBtn && submitBtn.closest) {
    var card = submitBtn.closest('.card');
    if (card) card.style.display = 'none';
    // The feedback email box goes with it: nothing is sent, so it would only sit there unused.
    var emailCard = card && card.previousElementSibling;
    if (emailCard && emailCard.matches('.card') && emailCard.querySelector('input[type="email"]')) emailCard.style.display = 'none';
  }
  var head = step.querySelector('.ex-title');
  var en = eolEnglishOnly();
  if (head) head.textContent = en ? 'Exercise complete!' : 'Übung abgeschlossen!';
  var sub = step.querySelector('.ex-subtitle');
  // Pages with integrity counts send anonymous practise statistics (opt-out below),
  // so "nothing is sent" would be untrue there; nothing reaches the teacher.
  if (sub) sub.textContent = en ? 'Practice mode — your results. Nothing has been sent.'
    : !eolIntReady() || eolIntLevel() === 'off' ? 'Übungsmodus — deine Ergebnisse. Nichts wird abgeschickt.'
    : 'Übungsmodus — deine Ergebnisse. Nichts geht an deine Lehrkraft.';
  renderScore();
  var panel = document.getElementById('practise-results');
  if (panel) panel.remove();
  panel = document.createElement('div');
  panel.id = 'practise-results';
  panel.innerHTML = eolPractisePanelHtml();
  var inner = step.querySelector('.step-inner') || step;
  inner.appendChild(panel);   // at the end, below summary + explanations
  eolPractiseSignup(inner);
}

/* Unit-prefix → MailerLite form ID (same IDs as signup.js's header). Each prefix's
   audience already has its group, so no new group is created. */
var EOL_SIGNUP_FORMS = { 'msa-c-': '194481680761750752' };

/* Opt-in newsletter box under the practise results. It is added by this function, not
   the page, so every unit with a prefix above gets it. Pages that already carry a
   .eol-signup box (msa-c-american-dream) keep their own. Moved to the end on each call,
   so it stays below the results panel when the learner comes back to step 4. */
function eolPractiseSignup(inner) {
  var box = document.getElementById('eol-signup-card');
  if (box) { inner.appendChild(box); return; }
  var formId = '';
  for (var p in EOL_SIGNUP_FORMS) if (String(UNIT).indexOf(p) === 0) formId = EOL_SIGNUP_FORMS[p];
  if (!formId || document.querySelector('.eol-signup')) return;
  box = document.createElement('div');
  box.id = 'eol-signup-card';
  box.className = 'card';
  box.style.marginTop = '1.25rem';
  box.innerHTML = '<h3 style="color:var(--blue);font-size:1.05rem;margin-bottom:.4rem;text-align:center">Gratis MSA-Prüfungs-Checkliste</h3>'
    + '<p style="font-size:.88rem;color:var(--muted);text-align:center;margin-bottom:1rem">Trag dich ein, und wir schicken dir eine kostenlose MSA-Prüfungs-Checkliste per E-Mail. Freiwillig — du kannst diesen Schritt überspringen.</p>'
    + '<div class="eol-signup" data-ml-form="' + formId + '" data-lang="de"></div>';
  inner.appendChild(box);
  var script = document.createElement('script');
  script.src = 'signup.js';   // renders every .eol-signup box on the page, so it runs after the box exists
  document.body.appendChild(script);
}

function eolPractisePanelHtml() {
  var keys = Object.keys(state.scores || {});
  var row = function(label, correct, total) {
    return '<div style="display:flex;justify-content:space-between;padding:.4rem 0;border-top:1px solid var(--border)">'
      + '<span>' + esc(label) + '</span><strong>' + fmtPts(correct) + ' / ' + total + '</strong></div>';
  };
  var rows;
  if (typeof SCORE_GROUPS !== 'undefined' && SCORE_GROUPS.length) {
    /* A page may name its own groups, e.g. [['Passage 1', ['exA','exA2']], …]. */
    rows = SCORE_GROUPS.map(function(grp) {
      var c = 0, t = 0;
      grp[1].forEach(function(k) { var s = state.scores[k]; if (s) { c += s.correct; t += s.total; } });
      return row(grp[0], c, t);
    }).join('');
  } else {
    rows = keys.map(function(k) {
      var s = state.scores[k];
      return row('Exercise ' + k.replace(/^ex/i, ''), s.correct, s.total);
    }).join('');
  }
  var en = eolEnglishOnly();
  var breakdown = rows
    ? '<div class="card"><div class="card-title">' + (en ? 'Your points per exercise' : 'Deine Punkte pro Übung') + '</div>' + rows + '</div>'
    : '';
  var selfcheck = eolRubricHtml();   // practise mode only — never sent anywhere
  var buttons = '<div class="card" style="text-align:center">'
    + '<button class="btn btn-gold" type="button" style="width:100%;max-width:360px;justify-content:center" onclick="eolPractiseRetry()">'
    + (en ? '↻ Try again' : '↻ Nochmal üben · Try again') + '</button>'
    + '<div style="margin-top:.7rem">'
    + (en ? '<a class="btn btn-outline btn-sm" href="' + eolEnglishHub()[0] + '">← All ' + eolEnglishHub()[1] + ' exercises</a>'
          : '<a class="btn btn-outline btn-sm" href="activities.html">← Alle Übungen</a>')
    + '</div></div>';
  return breakdown + selfcheck + buttons + eolBaselineHtml();
}

function eolPractiseRetry() {
  window.location.href = window.location.pathname + '?mode=practise';
}

/* ============================================================
   PROGRESS TRACKING (localStorage, zero per-page edits)
   Records exercise starts/completions in eol_progress and
   maintains a day-streak in eol_streak. Hooked from
   startExercises(), startPractise(), submitToSheet() and
   eolPractiseResults(). Dashboard reads the same keys.
============================================================ */
var eolExerciseStartTime = 0;

function eolToday() {
  var d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function eolMarkStarted() {
  if (typeof UNIT === 'undefined') return;
  eolExerciseStartTime = Date.now();
  if (eolIntReady()) eolIntStart();
  try {
    var data = JSON.parse(localStorage.getItem('eol_progress') || '{}');
    if (!data[UNIT]) {
      data[UNIT] = { started: true, date: new Date().toISOString() };
      localStorage.setItem('eol_progress', JSON.stringify(data));
    }
  } catch (e) { /* localStorage unavailable */ }
}

function eolSaveProgress() {
  if (typeof UNIT === 'undefined') return;
  eolFinished = true;   // stops the autosave writing back the draft the finish just cleared
  try {
    var data = JSON.parse(localStorage.getItem('eol_progress') || '{}');
    var sc = (typeof totalScore === 'function') ? totalScore() : { earned: 0, possible: 0 };
    var elapsed = eolExerciseStartTime ? Math.floor((Date.now() - eolExerciseStartTime) / 1000) : 0;
    var prev = data[UNIT] || {};
    data[UNIT] = {
      completed: true,
      score: sc.earned,
      total: sc.possible,
      date: new Date().toISOString(),
      timeSpent: elapsed + (prev.timeSpent || 0),
      practise: practiseMode
    };
    localStorage.setItem('eol_progress', JSON.stringify(data));
    eolUpdateStreak();
  } catch (e) { /* localStorage unavailable */ }
}

function eolUpdateStreak() {
  try {
    var today = eolToday();
    var streak = JSON.parse(localStorage.getItem('eol_streak') || '{"count":0,"lastDate":""}');
    if (streak.lastDate === today) return;
    var yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    var yStr = yesterday.getFullYear() + '-' + String(yesterday.getMonth() + 1).padStart(2, '0') + '-' + String(yesterday.getDate()).padStart(2, '0');
    streak.count = (streak.lastDate === yStr) ? streak.count + 1 : 1;
    streak.lastDate = today;
    localStorage.setItem('eol_streak', JSON.stringify(streak));
  } catch (e) { /* localStorage unavailable */ }
}

/* ============================================================
   AUTOSAVE (localStorage, zero per-page edits)
   Persists the page's `state` object, `maxStepReached` and the
   current step to localStorage after every step change and on a
   periodic timer. On reload, a resume banner lets the student
   pick up where they left off. Cleared on successful submit.
============================================================ */
var EOL_DRAFT_KEY = '';
var _eolDraftTimer = 0;
var eolFinished = false;   // set by eolSaveProgress() on submit or practise results

function eolDraftInit() {
  if (typeof UNIT === 'undefined') return;
  EOL_DRAFT_KEY = 'eol_draft_' + UNIT;
  eolDraftOfferResume();
  _eolDraftTimer = setInterval(eolDraftSave, 30000);
  document.addEventListener('change', eolDraftSave);
}

function eolDraftSave(step) {
  if (eolFinished || !EOL_DRAFT_KEY || !state || !state.name) return;
  try {
    var cur = document.querySelector('.step.active');
    var curStep = typeof step === 'number' ? step : cur ? parseInt(cur.id.replace('step-', ''), 10) : 0;
    var draft = {
      v: 2,
      state: state,
      maxStep: maxStepReached,
      curStep: curStep,
      total: TOTAL_STEPS,   // lets the homepage tell "Exercise B" from "ready to submit"
      practise: practiseMode,   // a practise draft must resume in practise mode, never offer Submit
      int: eolIntReady() ? eolIntSnapshot() : undefined,
      ts: Date.now()
    };
    localStorage.setItem(EOL_DRAFT_KEY, JSON.stringify(draft));
  } catch (e) {}
}

function eolDraftLoad() {
  try {
    var raw = localStorage.getItem(EOL_DRAFT_KEY);
    if (!raw) return null;
    var d = JSON.parse(raw);
    if (!d || d.v !== 2 || !d.state || !d.state.name) return null;
    if (Date.now() - d.ts > 48 * 60 * 60 * 1000) { localStorage.removeItem(EOL_DRAFT_KEY); return null; }
    return d;
  } catch (e) { return null; }
}

function eolDraftClear() {
  try { localStorage.removeItem(EOL_DRAFT_KEY); } catch (e) {}
}

function eolDraftOfferResume() {
  var d = eolDraftLoad();
  if (!d) return;
  var banner = document.createElement('div');
  banner.id = 'eol-resume-banner';
  banner.style.cssText = 'background:var(--callout,#f5e6b0);border:2px solid var(--gold,#c9a227);border-radius:6px;padding:1rem 1.2rem;margin:1rem auto;max-width:560px;text-align:center;font-family:var(--font,"Segoe UI",system-ui,sans-serif)';
  banner.innerHTML = '<p style="font-weight:700;margin:0 0 .4rem;font-size:.95rem">'
    + 'Unfinished work found</p>'
    + '<p style="font-size:.85rem;color:var(--muted,#6b7a8d);margin:0 0 .8rem">'
    + esc(d.state.name) + ' — ' + esc(d.state.cls || '') + ' — saved '
    + new Date(d.ts).toLocaleString('en-GB', { day:'numeric', month:'short', hour:'2-digit', minute:'2-digit' })
    + '</p>'
    + '<button class="btn btn-gold btn-sm" id="eol-resume-yes" style="margin-right:.5rem">Resume</button>'
    + '<button class="btn btn-outline btn-sm" id="eol-resume-no">Start fresh</button>';
  var welcome = document.getElementById('step-0');
  if (welcome) {
    var inner = welcome.querySelector('.step-inner');
    if (inner) inner.insertBefore(banner, inner.children[1] || null);
  }
  document.getElementById('eol-resume-yes').onclick = function() {
    banner.remove();
    state = d.state;
    if (d.practise) { practiseMode = true; eolRelabelForPractise(); }
    if (eolIntReady()) eolIntRestore(d.int);
    if (typeof maxStepReached !== 'undefined') maxStepReached = d.maxStep || 0;
    state.name && (function() {
      var nameEl = document.getElementById('inp-name');
      var clsEl = document.getElementById('inp-class');
      var emailEl = document.getElementById('inp-email');
      var optEl = document.getElementById('inp-newsletter');
      if (emailEl && state.email) emailEl.value = state.email;
      if (optEl) optEl.checked = !!state.newsletter;
      if (nameEl) nameEl.value = state.name;
      if (clsEl) clsEl.value = state.cls || '';
    })();
    eolMarkStarted();
    var target = d.curStep || 1;
    if (target > 0 && target <= TOTAL_STEPS) {
      showStep(target);
    } else {
      showStep(1);
    }
  };
  document.getElementById('eol-resume-no').onclick = function() {
    banner.remove();
    eolDraftClear();
  };
}

document.addEventListener('DOMContentLoaded', eolDraftInit);

/* Live writing checklist: any <textarea data-min-words="N"> gets a line under it with
   its word count against N, paragraphs and linking words. Instant, in the browser,
   nothing sent. ponytail: linking words are a fixed list matched as whole words, so it
   counts uses, not whether they are used well; the teacher feedback covers that. */
var EOL_LINKERS = /\b(however|therefore|moreover|furthermore|in addition|for example|for instance|as a result|on the other hand|in contrast|consequently|although|while|whereas|firstly|secondly|finally|in conclusion|overall|because|since|such as)\b/gi;
function eolWritingCheck(ta) {
  var min = +ta.getAttribute('data-min-words'), v = ta.value.trim();
  var words = v ? v.split(/\s+/).length : 0;
  var paras = v ? v.split(/\n\s*\n/).filter(function(p) { return p.trim(); }).length : 0;
  var links = (v.match(EOL_LINKERS) || []).length;
  return (words >= min ? '✓ ' : '') + words + ' / ' + min + ' words · ' + paras
    + (paras === 1 ? ' paragraph' : ' paragraphs') + ' · ' + links + (links === 1 ? ' linking word' : ' linking words');
}
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('textarea[data-min-words]').forEach(function(ta) {
    var out = document.createElement('p');
    out.className = 'form-hint eol-wcheck';
    out.setAttribute('aria-live', 'polite');
    ta.insertAdjacentElement('afterend', out);
    var upd = function() { out.textContent = eolWritingCheck(ta); };
    ta.addEventListener('input', upd);
    ta.addEventListener('focus', upd);
    setTimeout(upd, 0);   // after a saved draft is restored
  });
});

/* ============================================================
   WRITING RUBRIC — PRACTISE MODE ONLY
   Class submissions are marked by the teacher, so the rubric is
   deliberately confined to practise mode: it is rendered only from
   eolPractiseResults(), never added to buildPayload(), and therefore
   never reaches the Make webhook / Excel. A public visitor working
   without a teacher gets criteria to judge their own writing against;
   a class submitting for marking sees exactly what it saw before.

   The band is derived from the filename prefix, so no page needs an
   edit. A page may override with `var WRITING_RUBRIC = [...]`.
============================================================ */
var EOL_RUBRIC_BANDS = {
  a2: { label: 'A2', rows: [
    ['Aufgabe erfüllt',   'Ich habe alle Punkte der Aufgabe bearbeitet und genug Sätze geschrieben.'],
    ['Satzbau',           'Meine Sätze haben ein Subjekt und ein Verb und sind nicht zu lang.'],
    ['Wortschatz',        'Ich habe die Wörter aus dieser Übung benutzt.'],
    ['Verbindungen',      'Ich habe and, but, because oder so benutzt.'],
    ['Genauigkeit',       'Ich habe Zeitform, 3rd-person -s und Rechtschreibung geprüft.']
  ]},
  b1: { label: 'B1', rows: [
    ['Aufgabe erfüllt',   'Ich habe alle Inhaltspunkte behandelt und die geforderte Länge erreicht.'],
    ['Aufbau',            'Mein Text hat einen klaren Anfang, Hauptteil und Schluss.'],
    ['Wortschatz',        'Ich habe abwechslungsreiche Wörter statt immer derselben benutzt.'],
    ['Verknüpfung',       'Ich habe however, therefore, although … benutzt, um Sätze zu verbinden.'],
    ['Genauigkeit',       'Zeiten, Wortstellung und Rechtschreibung habe ich noch einmal geprüft.']
  ]},
  b2: { label: 'B2/C1', rows: [
    ['Aufgabe & Position','Meine Aussage bzw. Position ist klar und wird durchgehend verfolgt.'],
    ['Argumentation',     'Ich stütze jeden Punkt mit einem Beispiel oder Beleg.'],
    ['Aufbau & Kohäsion', 'Absätze sind sinnvoll gegliedert und logisch verbunden.'],
    ['Register & Bandbreite','Wortwahl und Stil passen zur Textsorte und wiederholen sich nicht.'],
    ['Genauigkeit',       'Komplexe Strukturen sind korrekt; ich habe auf typische Fehler geprüft.']
  ]},
  pro: { label: 'Professional', rows: [
    ['Purpose',           'The reader knows what I want and what to do next.'],
    ['Structure',         'The text is organised so a busy reader can skim it.'],
    ['Terminology',       'I used the field-specific vocabulary from this unit correctly.'],
    ['Register',          'The tone fits the audience (colleague, client, manager).'],
    ['Accuracy',          'I checked grammar, spelling and any names or figures.']
  ]}
};

/* Which band this page's writing task should be judged against. */
function eolRubricBand() {
  var f = eolPageFile();
  if (/^(uni|be|it)-/.test(f)) return EOL_RUBRIC_BANDS.pro;
  if (/^(10g|abitur|ielts)-/.test(f)) return EOL_RUBRIC_BANDS.b2;
  if (/^(7c|8c)-/.test(f)) return EOL_RUBRIC_BANDS.a2;
  return EOL_RUBRIC_BANDS.b1;
}

/* Word counts for what the student actually wrote, per writing box. */
function eolWritingCounts() {
  var out = [];
  document.querySelectorAll('.step textarea').forEach(function(t) {
    if (t.id === 'copy-block') return;
    var v = (t.value || '').trim();
    out.push({ id: t.id, words: v ? v.split(/\s+/).length : 0 });
  });
  return out;
}

/* A real writing task: a textarea other than the copy-to-clipboard block every page
   carries and the optional, unmarked warm-up box (exA-recall). Without this filter the
   copy block alone made pages with no writing task show a writing self-check. */
function eolHasWritingTask() {
  var boxes = document.querySelectorAll('.step textarea');
  for (var i = 0; i < boxes.length; i++) {
    if (boxes[i].id !== 'copy-block' && !/-recall$/.test(boxes[i].id)) return true;
  }
  return false;
}

function eolRubricHtml() {
  if (!eolHasWritingTask()) return '';
  var rows = (typeof WRITING_RUBRIC !== 'undefined' && WRITING_RUBRIC.length)
    ? WRITING_RUBRIC : eolRubricBand().rows;
  var counts = eolWritingCounts().filter(function(c) { return c.words > 0; });
  var total = counts.reduce(function(a, c) { return a + c.words; }, 0);

  if (eolEnglishOnly()) return eolRubricHtmlEn(rows, total);
  var html = '<div class="card eol-rubric" lang="de">'
    + '<div class="card-title">Schreibaufgabe — selbst bewerten</div>'
    + '<p class="eol-rubric-intro">Das ist <strong>keine Note</strong>. Im Übungsmodus korrigiert niemand deinen Text — '
    + 'geh die Punkte durch und entscheide selbst, was schon gut ist und was du noch verbessern kannst.'
    + (total ? ' Du hast <strong>' + total + ' Wörter</strong> geschrieben.' : '')
    + '</p>'
    + '<table class="eol-rubric-table"><caption class="eol-sr-only">Kriterien zur Selbstbewertung deines Textes</caption>'
    + '<thead><tr><th scope="col">Kriterium</th><th scope="col">Das prüfe ich</th>'
    + '<th scope="col" class="eol-rubric-rate">Noch nicht</th><th scope="col" class="eol-rubric-rate">Fast</th>'
    + '<th scope="col" class="eol-rubric-rate">Ja</th></tr></thead><tbody>';
  rows.forEach(function(r, i) {
    var name = 'eol-rub-' + i;
    html += '<tr><th scope="row">' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td>';
    ['Noch nicht', 'Fast', 'Ja'].forEach(function(lvl, j) {
      var id = name + '-' + j;
      html += '<td class="eol-rubric-rate">'
        + '<input type="radio" name="' + name + '" id="' + id + '">'
        + '<label for="' + id + '"><span class="eol-sr-only">' + esc(r[0]) + ': ' + lvl + '</span></label></td>';
    });
    html += '</tr>';
  });
  html += '</tbody></table>'
    + '<p class="eol-rubric-foot">Ein Kriterium bei „Noch nicht“? Überarbeite genau diesen Punkt und übe die Aufgabe noch einmal.</p>'
    + '</div>';
  return html;
}

/* English version of the self-check for eolEnglishOnly() pages. */
function eolRubricHtmlEn(rows, total) {
  var levels = ['Not yet', 'Almost', 'Yes'];
  var html = '<div class="card eol-rubric">'
    + '<div class="card-title">Check your own writing</div>'
    + '<p class="eol-rubric-intro">This is <strong>not a ' + (/^ielts-/.test(eolPageFile()) ? 'band score' : 'mark') + '</strong> — nobody marks your text in practice mode. '
    + 'Go through each point and decide what is already good and what you can still improve.'
    + (total ? ' You wrote <strong>' + total + ' words</strong>.' : '')
    + '</p>'
    + '<table class="eol-rubric-table"><caption class="eol-sr-only">Self-check criteria for your writing</caption>'
    + '<thead><tr><th scope="col">Criterion</th><th scope="col">What I check</th>'
    + levels.map(function(l) { return '<th scope="col" class="eol-rubric-rate">' + l + '</th>'; }).join('')
    + '</tr></thead><tbody>';
  rows.forEach(function(r, i) {
    var name = 'eol-rub-' + i;
    html += '<tr><th scope="row">' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td>';
    levels.forEach(function(lvl, j) {
      var id = name + '-' + j;
      html += '<td class="eol-rubric-rate">'
        + '<input type="radio" name="' + name + '" id="' + id + '">'
        + '<label for="' + id + '"><span class="eol-sr-only">' + esc(r[0]) + ': ' + lvl + '</span></label></td>';
    });
    html += '</tr>';
  });
  return html + '</tbody></table>'
    + '<p class="eol-rubric-foot">A point at “Not yet”? Rewrite just that part and try the task again.</p>'
    + '</div>';
}

function showToast(message, duration) {
  duration = duration || 2500;
  var toast = document.createElement('div');
  toast.textContent = message;
  toast.style.cssText = 'position:fixed;bottom:1.5rem;left:50%;transform:translateX(-50%);background:#141414;color:#fff;padding:.75rem 1.5rem;border-radius:8px;font-size:.9rem;font-family:inherit;z-index:9999;pointer-events:none;opacity:1;transition:opacity .3s;box-shadow:0 2px 8px rgba(0,0,0,.3)';
  document.body.appendChild(toast);
  setTimeout(function() {
    toast.style.opacity = '0';
    setTimeout(function() { toast.remove(); }, 300);
  }, duration);
}

function eolSkipModal(onConfirm) {
  if (document.getElementById('eol-skip-overlay')) return;
  var overlay = document.createElement('div');
  overlay.id = 'eol-skip-overlay';
  overlay.className = 'eol-skip-overlay';
  var box = document.createElement('div');
  box.className = 'eol-skip-box';
  box.innerHTML = '<div style="font-size:2rem;margin-bottom:.5rem">⚠️</div>'
    + '<p class="eol-skip-title">You haven&rsquo;t finished yet</p>'
    + '<p class="eol-skip-body">Some answers are still blank or very short.<br>You can come back and finish later.</p>'
    + '<div class="eol-skip-actions">'
    + '<button type="button" class="btn btn-primary" id="eol-skip-go" style="width:100%;justify-content:center">Continue anyway →</button>'
    + '<button type="button" class="btn btn-outline" id="eol-skip-back" style="width:100%;justify-content:center">Go back and finish</button>'
    + '</div>';
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  function close() { overlay.remove(); }
  overlay.addEventListener('click', function(e) { if (e.target === overlay) close(); });
  document.getElementById('eol-skip-back').addEventListener('click', close);
  document.getElementById('eol-skip-go').addEventListener('click', function() { close(); onConfirm(); });
  document.getElementById('eol-skip-back').focus();
}

function showStep(n) {
  eolPauseText();   // a text read aloud stops when the learner leaves the step
  document.querySelectorAll('.step').forEach(function(s) { s.classList.remove('active'); });
  document.getElementById('step-' + n).classList.add('active');
  document.getElementById('progress-fill').style.width = Math.round(n / TOTAL_STEPS * 100) + '%';
  window.scrollTo({ top: 0, behavior: 'smooth' });
  restoreStep(n);
  if (n > maxStepReached) maxStepReached = n;
  renderStepNav(n);
  eolDraftSave(n);
  var meta = document.getElementById('header-meta');
  if (n === 0) { meta.style.display = 'none'; return; }
  meta.style.display = 'block';
  var en = eolEnglishOnly();
  document.getElementById('header-name').textContent = practiseMode
    ? (en ? 'Practice mode' : 'Übungsmodus') : (state.name + (state.cls ? ' — ' + state.cls : ''));
  document.getElementById('header-step').textContent = n < TOTAL_STEPS
    ? 'Exercise ' + String.fromCharCode(64 + n) + ' of ' + (TOTAL_STEPS - 1)
    : (practiseMode ? (en ? 'Results' : 'Ergebnis') : 'Submit');
  if (n === TOTAL_STEPS) eolApplyExplanations();
  if (practiseMode && n === TOTAL_STEPS) eolPractiseResults();
}

function renderStepNav(current) {
  var nav = document.getElementById('step-nav');
  if (!nav) return;
  if (current === 0) { nav.classList.remove('show'); nav.innerHTML = ''; return; }
  var html = '';
  for (var i = 1; i < TOTAL_STEPS; i++) {
    var cls = 'step-nav-btn';
    if (i === current) cls += ' current';
    else if (i <= maxStepReached) cls += ' visited';
    else cls += ' locked';
    var action = '';
    if (i === current) action = 'aria-current="step" disabled';
    else if (i <= maxStepReached) action = 'onclick="goToStep(' + i + ')"';
    else action = 'onclick="skipToStep(' + i + ')"';
    html += '<button class="' + cls + '" ' + action + '>Ex ' + String.fromCharCode(64 + i) + '</button>';
  }
  var submitCls = 'step-nav-btn' + (current === TOTAL_STEPS ? ' current' : (maxStepReached >= TOTAL_STEPS ? ' visited' : ' locked'));
  html += '<button class="' + submitCls + '" ' + (current === TOTAL_STEPS ? 'aria-current="step" ' : '')
    + (maxStepReached >= TOTAL_STEPS && current !== TOTAL_STEPS ? 'onclick="goToStep(' + TOTAL_STEPS + ')"' : 'disabled')
    + '>Submit</button>';
  nav.innerHTML = html;
  if (!nav.getAttribute('aria-label')) nav.setAttribute('aria-label', 'Exercise steps');
  nav.classList.add('show');
}

function goToStep(n) {
  if (n > maxStepReached) return;
  var current = document.querySelector('.step.active');
  if (current) { var curN = parseInt(current.id.replace('step-', ''), 10); saveStep(curN); }
  if (n === TOTAL_STEPS) { eolAutoScoreUnchecked(); buildSummary(); }
  showStep(n);
}

function prevStep(n) { saveStep(n); clearErr(n); showStep(n - 1); }

function nextStep(n) {
  if (!validateStep(n)) {
    eolSkipModal(function() {
      clearErr(n);
      saveStep(n);
      if (n === TOTAL_STEPS - 1) { eolAutoScoreUnchecked(); buildSummary(); }
      showStep(n + 1);
    });
    return;
  }
  clearErr(n);
  saveStep(n);
  if (n === TOTAL_STEPS - 1) { eolAutoScoreUnchecked(); buildSummary(); }
  showStep(n + 1);
}

function skipToStep(n) {
  eolSkipModal(function() {
    var current = document.querySelector('.step.active');
    if (current) { var curN = parseInt(current.id.replace('step-', ''), 10); saveStep(curN); }
    if (n === TOTAL_STEPS) { eolAutoScoreUnchecked(); buildSummary(); }
    showStep(n);
  });
}

function clearErr(n) {
  var err = document.getElementById('step' + n + '-error');
  if (err) err.classList.remove('show');
}

/* Pages with an #inp-email field (the IELTS section) ask for an email address and
   an unticked newsletter opt-in instead of a name and class: the privacy policy
   promises those learners that no name is sent. state.name holds the address so
   the draft, resume and summary code keeps working; eolEmailPayload() makes sure
   neither name nor class leaves the page. */
function eolStartWithEmail(err) {
  var email = g('inp-email');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    err.textContent = 'Please enter a valid email address. Your feedback is sent to it.';
    err.classList.add('show');
    return;
  }
  var opt = document.getElementById('inp-newsletter');
  err.classList.remove('show');
  state.email = email;
  state.newsletter = !!(opt && opt.checked);
  state.name = email;
  state.cls  = 'Self-study';
  eolMarkStarted();
  showStep(1);
}

function eolEmailPayload(payload) {
  if (!state || !state.email) return payload;
  delete payload.name;
  delete payload.cls;
  payload.email = state.email;
  payload.newsletter = state.newsletter ? 'yes' : 'no';
  return payload;
}

/* The newsletter box on #inp-email pages: a ticked box posts the address to the "EOL Task
   Capture — IELTS" MailerLite form (double opt-in), once the work itself is accepted.
   ponytail: same endpoint and fields as signup.js, which can only render its own form with a
   second email field; share the request if a third page type needs it. */
var EOL_NEWSLETTER_URL = 'https://assets.mailerlite.com/jsonp/2491182/forms/208118258688067008/subscribe';

function eolNewsletterSignup() {
  if (!state.email || !state.newsletter) return;
  var msg = document.createElement('p');
  msg.id = 'eol-newsletter-status';
  msg.setAttribute('role', 'status');
  msg.style.cssText = 'font-size:.85rem;margin-top:.6rem';
  document.getElementById('submit-success').appendChild(msg);
  var data = new FormData();
  data.append('fields[email]', state.email);
  data.append('ml-submit', '1');
  data.append('anticsrf', 'true');
  fetch(EOL_NEWSLETTER_URL, { method: 'POST', body: data })
    .then(function(r) { return r.json().then(function(j) { return r.ok && !!j && j.success === true; }); })
    .catch(function() { return false; })
    .then(function(ok) {
      msg.textContent = ok
        ? 'Newsletter: please click the link in the email we just sent you.'
        : 'The newsletter sign-up did not work. Your answers were sent.';
    });
}

function startExercises() {
  var err = document.getElementById('welcome-error');
  if (document.getElementById('inp-email')) return eolStartWithEmail(err);
  var name = g('inp-name'), cls = g('inp-class');
  if (!name || !cls) {
    err.textContent = 'Please enter both your name and your class.';
    err.classList.add('show');
    return;
  }
  err.classList.remove('show');
  state.name = name;
  state.cls  = cls;
  eolMarkStarted();
  showStep(1);
}

function g(id)      { var el = document.getElementById(id); return el ? el.value.trim() : ''; }
function set(id, v) { var el = document.getElementById(id); if (el && v !== undefined) el.value = v; }
function val(id)    { return g(id).length > 0; }
function esc(str)   { var d = document.createElement('div'); d.textContent = String(str == null ? '' : str); return d.innerHTML; }
function normAns(s) {
  return String(s == null ? '' : s)
    .replace(/[‘’ʼ´`]/g, "'")
    .toLowerCase()
    .replace(/[.,!?;:]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/* Flatten an answers object into "k: v | k: v" for email bodies. */
/* Flatten an answer object to "k: v | k: v" — the readable form the Excel answer
   columns carry, and what Make writes into a text cell.

   The blank marker is '(blank)', matching flatten() in apps-script.gs. It used to be
   the em dash, which collided with a real answer value: esl-articles keys five gaps
   to '—' meaning "no article", so "chose no article" and "left it blank" were the
   same string — indistinguishable in Excel, and ungradable by make-grader.js. No
   answer value anywhere in the corpus is '(blank)', so this marker cannot collide.
   (The three self-contained class-test pages carry their own eolFlat copies and
   still emit the em dash; they are not auto-graded against data/answer-keys/.) */
function eolFlat(o) {
  if (o == null) return '';
  if (typeof o !== 'object') return String(o);
  return Object.keys(o).map(function(k) {
    return k + ': ' + (o[k] === '' || o[k] == null ? '(blank)' : o[k]);
  }).join(' | ');
}

/*
 * checkDropdowns(ids, prefix, answers, fbId, scoreKey)
 *   ids      — array of gap key strings, e.g. ['g1','g2','g3']
 *   prefix   — element id prefix,         e.g. 'exA-'
 *   answers  — object of correct values,  e.g. {g1:'capital', g2:'born'}
 *   fbId     — id of the feedback div,    e.g. 'step1-fb'
 *   scoreKey — unique key for this check, e.g. 'exA'
 *
 * Scoring uses graded attempts (see recordGap): a gap scores 1 point if
 * correct on the 1st check, ½ on the 2nd, ¼ on the 3rd, 0 after that. A
 * check only counts as an attempt when the gap has a non-blank value, and
 * once a gap is answered correctly its points are locked. Re-checking still
 * recolours the gaps so students can learn from mistakes.
 */

/* Points awarded for a correct answer on attempt n: 1st=1, 2nd=½, 3rd=¼, later=0. */
function attemptPoints(n) { return n <= 1 ? 1 : n === 2 ? 0.5 : n === 3 ? 0.25 : 0; }

/* The visible text of a <select> option, for the teacher's wrong-answer line. Pages
   with option values a/b/c (the it-, esl-, be- quizzes) otherwise send "gave c,
   expected b". Anything that is not a select, or a value with no option, comes back
   unchanged. first_<scoreKey> keeps the raw value: item-analysis.js grades it against
   data/answer-keys, which hold the option values. */
function eolOptText(el, v) {
  if (!el || !el.options || v == null) return v;
  for (var i = 0; i < el.options.length; i++) {
    if (el.options[i].value === v) return el.options[i].text.trim() || v;
  }
  return v;
}

/*
 * Record one check of a single gap for graded-attempt scoring.
 * A gap is tracked in state.attempts[scoreKey][k] as { n, earned, done }.
 * Only non-blank checks reach here (callers skip empty gaps), so each call
 * is a real attempt. Once the gap is correct (done) it is frozen: further
 * checks neither add attempts nor change its earned points.
 */
function recordGap(scoreKey, k, ok, given, expected, shown) {
  if (!scoreKey) return;
  if (!state.attempts) state.attempts = {};
  var tries = state.attempts[scoreKey] = state.attempts[scoreKey] || {};
  var gap = tries[k] || (tries[k] = { n: 0, earned: 0, done: false });
  if (gap.done) { eolShowHint(scoreKey, k, ok, gap.n + 1, given); return; }
  gap.n += 1;
  if (gap.n === 1) gap.first = given;   // sent as first_<scoreKey>, see eolFirstTries
  if (ok) { gap.earned = attemptPoints(gap.n); gap.done = true; gap.given = null; }
  // Keep the latest wrong answer and what was expected, so the submission can carry
  // a ready-made wrong-answer list for the teacher (eolWrongSummary). The page is
  // the only place that reliably knows both, which is why this is not recomputed
  // server-side — see the note on eolWrongSummary.
  else { gap.given = shown != null ? shown : given; gap.expected = expected; }
  eolShowHint(scoreKey, k, ok, gap.n, given);
}

/*
 * Help under a wrong gap: a hint about the rule on the 1st wrong try, an example of
 * the rule as well on the 2nd, the answer and the reason from the 3rd (points are
 * then 0, see attemptPoints). Only gaps with a `hint` in data/explanations.json get it:
 *   { exB: { example: '…', gaps: { g1: { hint: '…' | { 'an option value': '…', '*': '…' } } } } }
 */
function eolShowHint(scoreKey, k, ok, tries, given) {
  var sec = (eolExplainForPage() || {})[scoreKey];
  var d = sec && sec.gaps && sec.gaps[k];
  if (!d || !d.hint || typeof document === 'undefined') return;
  var el = document.getElementById((sec.prefix != null ? sec.prefix : scoreKey + '-') + k);
  if (!el || !el.closest) return;
  var id = el.id + '-hint', box = document.getElementById(id);
  if (ok) {
    if (box) box.remove();
    el.removeAttribute('aria-describedby');
    return;
  }
  if (!box) {
    box = document.createElement('div');
    box.className = 'gap-hint';
    box.id = id;
    var host = el.closest('p, li, .form-group, tr') || el.parentNode;
    if (host.tagName === 'TR') host.cells[host.cells.length - 1].appendChild(box);
    else if (host.querySelectorAll('.gap-input, .gap-select').length > 2) {   // a long text: right after the gap and its "(verb)"
      var at = el;
      while (at.nextElementSibling && at.nextElementSibling.matches('.gap-cue, .eol-gap-mark')) at = at.nextElementSibling;
      at.parentNode.insertBefore(box, at.nextSibling);
    } else {   // two gaps in one paragraph: keep their hints in gap order
      while (host.nextElementSibling && host.nextElementSibling.className === 'gap-hint') host = host.nextElementSibling;
      host.parentNode.insertBefore(box, host.nextSibling);
    }
    el.setAttribute('aria-describedby', id);
  }
  box.textContent = '';
  var num = String(k).replace(/\D/g, '');
  var line = function(label, text) {
    var p = document.createElement('span'), b = document.createElement('b');
    b.textContent = label + ': ';
    p.appendChild(b); p.appendChild(document.createTextNode(text));
    box.appendChild(p);
  };
  if (tries > 2) { line('Answer ' + num, d.correct); line('Why', d.why); return; }
  line('Hint ' + num, typeof d.hint === 'string' ? d.hint : (d.hint[given] || d.hint['*']));
  if (tries > 1 && sec.example) line('Example', sec.example);
}

/*
 * The gaps the student still has wrong, as one readable line for the teacher.
 *
 * This is computed here, by the same code that marked the student, so the list can
 * never disagree with the score they were shown. An earlier design re-graded the
 * submission inside the Make scenario by fetching an answer key; that module failed
 * for reasons that resisted diagnosis (a 404 key, a literal em dash and a function
 * declaration were each ruled out by experiment on 2026-09-08), and every failure
 * was silently masked by its Resume handler. Sending the answer removes the whole
 * class of problem, and one operation per submission with it.
 */
function eolWrongSummary() {
  var attempts = state.attempts || {};
  var scores = state.scores || {};
  var lines = [], graded = 0, unanswered = 0;
  Object.keys(scores).forEach(function(sk) { graded += scores[sk].total || 0; });
  Object.keys(attempts).forEach(function(sk) {
    var tries = attempts[sk];
    Object.keys(tries).forEach(function(k) {
      var gap = tries[k];
      if (gap.done) return;
      lines.push(sk + ' ' + k + ': gave ' + (gap.given || '(blank)')
                 + ', expected ' + (gap.expected == null ? '?' : gap.expected));
    });
  });
  if (!graded) return '';                       // page has no auto-graded sections
  Object.keys(scores).forEach(function(sk) {
    var tries = attempts[sk] || {};
    unanswered += (scores[sk].total || 0) - Object.keys(tries).length;
  });
  if (!lines.length && !unanswered) {
    // "All correct." next to a score of 12/22 reads as a contradiction. Both are
    // true — the score is attempt-weighted, this list is the final state — but the
    // teacher sees them side by side in one Excel row, so say which it is.
    var retried = 0;
    Object.keys(attempts).forEach(function(sk) {
      var t = attempts[sk];
      Object.keys(t).forEach(function(k) { if (t[k].done && t[k].n > 1) retried++; });
    });
    if (!retried) return 'All correct.';
    return 'All correct — ' + retried + ' of ' + graded + ' gap'
      + (graded === 1 ? '' : 's') + ' took more than one try.';
  }
  return lines.join(' | ') + (unanswered ? (lines.length ? ' | ' : '') + unanswered + ' not answered' : '');
}

/*
 * Each gap's first answer, as { first_<scoreKey>: { gap: answer } }, for item analysis
 * (agent #11, docs/agent-item-analysis-spec.md). The submitted answers are mostly the ones a
 * student corrected after Check showed red, so they make every gap look easy; the
 * first answer is what the student actually knew. A gap never checked has no entry.
 */
function eolFirstTries() {
  var out = {}, attempts = state.attempts || {};
  Object.keys(attempts).forEach(function(sk) {
    Object.keys(attempts[sk]).forEach(function(k) {
      var f = attempts[sk][k].first;
      if (f != null) (out['first_' + sk] = out['first_' + sk] || {})[k] = f;
    });
  });
  return out;
}

/* Sum the locked-in points recorded for a scoreKey (may be fractional). */
function recordedPoints(scoreKey) {
  var tries = state.attempts && state.attempts[scoreKey];
  if (!tries) return 0;
  var sum = 0;
  Object.keys(tries).forEach(function(k) { sum += tries[k].earned; });
  return sum;
}

/* Trim a possibly-fractional point total to a tidy string (e.g. 3.25, 5). */
function fmtPts(x) { return (Math.round(x * 100) / 100).toString(); }

/*
 * Score any auto-gradable section the student never pressed Check on.
 *
 * Scores only existed as a side effect of checkDropdowns(), so a student who
 * worked through the whole exercise and submitted without ever pressing Check
 * arrived as "(no auto-graded sections)" — 22 answered gaps, no score, nothing
 * for the teacher to mark against. That is what happened to a real 8c
 * submission; re-graded from the raw answers it was 12/22.
 *
 * The answers are read from this page's own EXPLAIN block (the same key that
 * feeds the inline explanations), NOT by calling the page's checkEx* functions:
 * those are named inconsistently across the corpus, some take arguments, and
 * some pages define unrelated check* globals — checkDevTools() among them —
 * that must never be fired off a scan.
 *
 * This can only raise a score, never lower one: sections the student did check
 * are skipped outright, and an unchecked section contributes 0 today. Gaps are
 * fed through recordGap() like any other attempt, so an unchecked-but-correct
 * gap scores as a first attempt — full marks — which is what it is.
 *
 * Silent by design: no gap colouring, no feedback text. The student is on their
 * way out of the exercise, not being taught here.
 */
function eolAutoScoreUnchecked() {
  var key = eolExplainForPage();
  if (!key) return;                              // unit has no answer key on the page
  if (!state.scores) state.scores = {};
  Object.keys(key).forEach(function(sk) {
    if (state.scores[sk]) return;                // already checked — leave it alone
    var section = key[sk] || {};
    var gaps = section.gaps || {};
    var ids = Object.keys(gaps);
    if (!ids.length) return;
    var prefix = section.prefix != null ? section.prefix : (sk + '-');
    var seen = 0;
    ids.forEach(function(k) {
      var el = document.getElementById(prefix + k);
      if (!el) return;                           // not a gap on this page
      seen++;
      var given = String(el.value == null ? '' : el.value).trim();
      if (!given) return;                        // blank counts as unanswered, as when checking
      var accept = gaps[k].accept || [gaps[k].correct];
      var ok = section.typed
        ? accept.some(function(a) { return normAns(given) === normAns(a); })
        : accept.some(function(a) { return given === String(a).trim(); });
      recordGap(sk, k, ok, given, eolOptText(el, gaps[k].correct), eolOptText(el, given));
    });
    if (seen) state.scores[sk] = { correct: recordedPoints(sk), total: ids.length };
  });
}

function checkDropdowns(ids, prefix, answers, fbId, scoreKey) {
  var correct = 0, wrong = 0, empty = 0;
  ids.forEach(function(k) {
    var sel = document.getElementById(prefix + k);
    if (!sel) return;
    sel.className = sel.className.replace(/\s*(gap-correct|gap-wrong)/g, '');
    eolClearGapMark(sel);
    if (!sel.value) { empty++; return; }
    var ok = sel.value === answers[k];
    if (ok) { sel.className += ' gap-correct'; correct++; }
    else    { sel.className += ' gap-wrong';   wrong++;   }
    eolMarkGap(sel, ok);
    recordGap(scoreKey, k, ok, sel.value, eolOptText(sel, answers[k]), eolOptText(sel, sel.value));
  });
  var total = ids.length;
  var recorded = correct;
  if (scoreKey) {
    recorded = recordedPoints(scoreKey);
    if (!state.scores) state.scores = {};   // older pages declare state without it
    state.scores[scoreKey] = { correct: recorded, total: total };
  }
  var scoreNote = (scoreKey && recorded !== correct)
    ? ' Recorded so far: ' + fmtPts(recorded) + ' / ' + total + ' points (1st try = 1, 2nd = ½, 3rd = ¼).'
    : '';
  var fb = document.getElementById(fbId);
  fb.style.display = 'block';
  if (empty === total) {
    fb.className = 'feedback err show';
    fb.textContent = 'Please answer the gaps first.';
  } else if (wrong === 0 && empty === 0) {
    fb.className = 'feedback ok show';
    fb.textContent = '\u2713 All ' + correct + ' correct! Well done.' + scoreNote;
  } else {
    fb.className = 'feedback warn show';
    fb.textContent = correct + ' / ' + total + ' correct'
      + (wrong ? ' \u2014 check the red gaps' : '')
      + (empty ? ' (' + empty + ' still blank)' : '') + '.' + scoreNote;
  }
}

/*
 * checkDropdownsMulti(ids, prefix, answers, fbId, scoreKey)
 *   Same contract as checkDropdowns, but answers[k] may be either a single
 *   string OR an array of acceptable values \u2014 any one of which scores the gap
 *   correct. Use for exercises with more than one defensible answer (e.g.
 *   relative pronouns: who / that both fine; object pronouns optional).
 *   First-answer scoring and the state.scores/state.firstTry wiring are
 *   identical to checkDropdowns, so renderScore() works unchanged.
 */
function checkDropdownsMulti(ids, prefix, answers, fbId, scoreKey) {
  var correct = 0, wrong = 0, empty = 0;
  ids.forEach(function(k) {
    var sel = document.getElementById(prefix + k);
    if (!sel) return;
    sel.className = sel.className.replace(/\s*(gap-correct|gap-wrong)/g, '');
    eolClearGapMark(sel);
    if (!sel.value) { empty++; return; }
    var acc = answers[k];
    if (!Array.isArray(acc)) acc = [acc];
    var ok = acc.indexOf(sel.value) !== -1;
    if (ok) { sel.className += ' gap-correct'; correct++; }
    else    { sel.className += ' gap-wrong';   wrong++;   }
    eolMarkGap(sel, ok);
    recordGap(scoreKey, k, ok, sel.value, acc.map(function(a) { return eolOptText(sel, a); }).join(' / '), eolOptText(sel, sel.value));
  });
  var total = ids.length;
  var recorded = correct;
  if (scoreKey) {
    recorded = recordedPoints(scoreKey);
    if (!state.scores) state.scores = {};   // older pages declare state without it
    state.scores[scoreKey] = { correct: recorded, total: total };
  }
  var scoreNote = (scoreKey && recorded !== correct)
    ? ' Recorded so far: ' + fmtPts(recorded) + ' / ' + total + ' points (1st try = 1, 2nd = ½, 3rd = ¼).'
    : '';
  var fb = document.getElementById(fbId);
  fb.style.display = 'block';
  if (empty === total) {
    fb.className = 'feedback err show';
    fb.textContent = 'Please answer the gaps first.';
  } else if (wrong === 0 && empty === 0) {
    fb.className = 'feedback ok show';
    fb.textContent = '\u2713 All ' + correct + ' correct! Well done.' + scoreNote;
  } else {
    fb.className = 'feedback warn show';
    fb.textContent = correct + ' / ' + total + ' correct'
      + (wrong ? ' \u2014 check the red gaps' : '')
      + (empty ? ' (' + empty + ' still blank)' : '') + '.' + scoreNote;
  }
}

var GRADE_TABLE = [
  [100,96,80,60,45,16],[99,96,80,60,45,16],[98,95,79,59,45,16],[97,94,78,59,44,16],
  [96,93,77,58,44,16],[95,92,76,57,43,16],[94,91,76,57,43,16],[93,90,75,56,42,15],
  [92,89,74,56,42,15],[91,88,73,55,41,15],[90,87,72,54,41,15],[89,86,72,54,41,15],
  [88,85,71,53,40,15],[87,84,70,53,40,14],[86,83,69,52,39,14],[85,82,68,51,39,14],
  [84,81,68,51,38,14],[83,80,67,50,38,14],[82,79,66,50,37,14],[81,78,65,49,37,13],
  [80,77,64,48,36,13],[79,76,64,48,36,13],[78,75,63,47,36,13],[77,74,62,47,35,13],
  [76,73,61,46,35,13],[75,72,60,45,34,12],[74,72,60,45,34,12],[73,71,59,44,33,12],
  [72,70,58,44,33,12],[71,69,57,43,32,12],[70,68,56,42,32,12],[69,67,56,42,32,12],
  [68,66,55,41,31,11],[67,65,54,41,31,11],[66,64,53,40,30,11],[65,63,52,39,30,11],
  [64,62,52,39,29,11],[63,61,51,38,29,11],[62,60,50,38,28,10],[61,59,49,37,28,10],
  [60,58,48,36,27,10],[59,57,48,36,27,10],[58,56,47,35,27,10],[57,55,46,35,26,10],
  [56,54,45,34,26,9],[55,53,44,33,25,9],[54,52,44,33,25,9],[53,51,43,32,24,9],
  [52,50,42,32,24,9],[51,49,41,31,23,9],[50,48,40,30,23,8],[49,48,40,30,23,8],
  [48,47,39,29,22,8],[47,46,38,29,22,8],[46,45,37,28,21,8],[45,44,36,27,21,8],
  [44,43,36,27,20,8],[43,42,35,26,20,7],[42,41,34,26,19,7],[41,40,33,25,19,7],
  [40,39,32,24,18,7],[39,38,32,24,18,7],[38,37,31,23,18,7],[37,36,30,23,17,6],
  [36,35,29,22,17,6],[35,34,28,21,16,6],[34,33,28,21,16,6],[33,32,27,20,15,6],
  [32,31,26,20,15,6],[31,30,25,19,14,5],[30,29,24,18,14,5],[29,28,24,18,14,5],
  [28,27,23,17,13,5],[27,26,22,17,13,5],[26,25,21,16,12,5],[25,24,20,15,12,4],
  [24,24,20,15,11,4],[23,23,19,14,11,4],[22,22,18,14,10,4],[21,21,17,13,10,4],
  [20,20,16,12,9,4],[19,19,16,12,9,4],[18,18,15,11,9,3],[17,17,14,11,8,3],
  [16,16,13,10,8,3],[15,15,12,9,7,3],[14,14,12,9,7,3],[13,13,11,8,6,3],
  [12,12,10,8,6,2],[11,11,9,7,5,2],[10,10,8,6,5,2]
];
var GRADE_LABELS = ['Sehr gut', 'Gut', 'Befriedigend', 'Ausreichend', 'Mangelhaft', 'Ungenügend'];

function totalScore() {
  var earned = 0, possible = 0;
  var scores = state.scores || {};   // pages with no graded sections may omit it
  Object.keys(scores).forEach(function(k) {
    earned   += scores[k].correct;
    possible += scores[k].total;
  });
  return { earned: earned, possible: possible };
}

function lookupGrade(earned, possible) {
  if (!possible) return null;
  var score, maxPts;
  if (possible < 10) {
    maxPts = 10;
    score = Math.round((earned / possible) * 10);
  } else if (possible > 100) {
    maxPts = 100;
    score = Math.round((earned / possible) * 100);
  } else {
    maxPts = possible;
    score = earned;
  }
  score = Math.max(0, Math.min(maxPts, score));
  var row = GRADE_TABLE.filter(function(r) { return r[0] === maxPts; })[0];
  if (!row) return null;
  for (var i = 1; i <= 5; i++) {
    if (score >= row[i]) return { note: i, label: GRADE_LABELS[i - 1] };
  }
  return { note: 6, label: GRADE_LABELS[5] };   // below the Note 5 column (VV: under ~16 %)
}

/*
 * MSA (Mittlerer Schulabschluss) grading. Pages opt in with
 * `var GRADE_SYSTEM = 'msa';` — everything else keeps the classroom table.
 * The two states no longer share a table, so the score card shows both:
 *
 * - Brandenburg (P10, since 2025/26): the Sek I key of the VV-Leistungsbewertung
 *   Nr. 6 (3) — Note 1 ab 96 %, 2 ab 80 %, 3 ab 60 %, 4 ab 45 %, 5 ab 16 %
 *   (Fachbrief Englisch Nr. 10). This is the main grade: lookupMsaGrade feeds
 *   the score card, the submission payload and the email.
 * - Berlin (MSA): the 75-point Bewertungstabelle Englisch — Note 1 ab 70,
 *   2 ab 63, 3 ab 55, 4 ab 45, 5 ab 23. A page's points are scaled onto 75.
 */
var MSA_GRADE_LABELS = ['Sehr gut', 'Gut', 'Befriedigend', 'Ausreichend', 'Mangelhaft', 'Ungenügend'];
var MSA_BB_THRESHOLDS = [96, 80, 60, 45, 16];       // min percent for Note 1,2,3,4,5; below 16 % → Note 6
var MSA_BE_MAX_POINTS = 75;
var MSA_BE_THRESHOLDS = [70, 63, 55, 45, 23];       // min points (of 75) for Note 1,2,3,4,5; below 23 → Note 6

function msaNote(value, thresholds) {
  for (var i = 0; i < thresholds.length; i++) {
    if (value >= thresholds[i]) return { note: i + 1, label: MSA_GRADE_LABELS[i] };
  }
  return { note: 6, label: MSA_GRADE_LABELS[5] };
}

// Brandenburg — the main MSA grade.
function lookupMsaGrade(earned, possible) {
  if (!possible) return null;
  // Rounded to 0.01 % so 48/50 is exactly 96, not 95.999…
  var pct = Math.round((earned / possible) * 10000) / 100;
  return msaNote(Math.max(0, Math.min(100, pct)), MSA_BB_THRESHOLDS);
}

function lookupMsaGradeBerlin(earned, possible) {
  if (!possible) return null;
  var pts = Math.round((earned / possible) * MSA_BE_MAX_POINTS);
  return msaNote(Math.max(0, Math.min(MSA_BE_MAX_POINTS, pts)), MSA_BE_THRESHOLDS);
}

/* Pick the grade table the current page asked for (MSA vs classroom). */
function currentGradeLookup(earned, possible) {
  return (typeof GRADE_SYSTEM !== 'undefined' && GRADE_SYSTEM === 'msa')
    ? lookupMsaGrade(earned, possible)
    : lookupGrade(earned, possible);
}

/* ============================================================
   IELTS READING PRACTICE TEST — estimated band
   Only for a full 40-question page that sets IELTS_BAND_ESTIMATE = true.
   ielts.org publishes just four reference points for Academic Reading:
   on average 15/40 = band 5, 23/40 = band 6, 30/40 = band 7, 35/40 = band 8,
   and says the exact marks "will vary slightly from test version to test
   version" (ielts.org, "IELTS scoring in detail", checked 2026-10-19). So the
   card gives a range between those points, never a single official-looking
   band, and links to the source.
============================================================ */
var EOL_IELTS_SCORING_URL = 'https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail';

function eolIeltsReadingBand(raw) {
  if (raw >= 35) return 'about 8 or higher';
  if (raw >= 30) return 'about 7–7.5';
  if (raw >= 23) return 'about 6–6.5';
  if (raw >= 15) return 'about 5–5.5';
  return 'below 5';
}

function eolIeltsBandCard(raw) {
  var marks = Math.floor(raw);   // one attempt per question, so marks are whole numbers
  return '<div class="card" style="text-align:center;background:var(--gold-lt);border:1.5px solid var(--gold)">'
    + '<div style="font-size:.78rem;text-transform:uppercase;letter-spacing:.05em;color:var(--blue);font-weight:700;margin-bottom:.3rem">Your score</div>'
    + '<div style="font-size:1.5rem;font-weight:800;color:var(--blue)">' + marks + ' / 40 marks</div>'
    + '<div style="font-size:1.05rem;font-weight:700;color:var(--blue);margin-top:.3rem">Estimated band: ' + eolIeltsReadingBand(marks) + '</div>'
    + '<div style="font-size:.78rem;color:var(--muted);margin-top:.5rem;line-height:1.5">Each question is worth 1 mark, as in the exam. '
    + 'ielts.org gives these averages for Academic Reading: 15 marks &asymp; band 5, 23 &asymp; band 6, 30 &asymp; band 7 and 35 &asymp; band 8, '
    + 'and the exact marks vary slightly between test versions. This is a practice test, not an official one, so treat the band as a rough guide only. '
    + '<a href="' + EOL_IELTS_SCORING_URL + '" target="_blank" rel="noopener">Source: ielts.org</a></div>'
    + '</div>';
}

function renderScore() {
  // Render review-page explanations here too: some pages override showStep
  // (bypassing that hook) but still call the shared renderScore from buildSummary.
  // Idempotent, so double-rendering with the showStep hook is harmless.
  eolApplyExplanations();
  var box = document.getElementById('score-display');
  if (!box) return;   // pages without a score card (older/free-text) simply skip it
  var sc = totalScore();
  if (!sc.possible) { box.style.display = 'none'; return; }
  var grade = currentGradeLookup(sc.earned, sc.possible);
  var isMsa = typeof GRADE_SYSTEM !== 'undefined' && GRADE_SYSTEM === 'msa';
  var gradeHtml = '';
  if (grade && isMsa) {
    var be = lookupMsaGradeBerlin(sc.earned, sc.possible);
    gradeHtml = '<div style="font-size:1rem;color:var(--blue);margin-top:.2rem">Brandenburg: Note ' + grade.note + ' (' + grade.label + ')'
      + ' · Berlin: Note ' + be.note + ' (' + be.label + ')</div>';
  } else if (grade) {
    gradeHtml = '<div style="font-size:1rem;color:var(--blue);margin-top:.2rem">Note ' + grade.note + ' (' + grade.label + ')</div>';
  }
  box.style.display = 'block';
  if (eolEnglishOnly() && typeof IELTS_BAND_ESTIMATE !== 'undefined' && IELTS_BAND_ESTIMATE && sc.possible === 40) {
    box.innerHTML = eolIeltsBandCard(sc.earned);
    return;
  }
  if (eolEnglishOnly()) {
    box.innerHTML = '<div class="card" style="text-align:center;background:var(--gold-lt);border:1.5px solid var(--gold)">'
      + '<div style="font-size:.78rem;text-transform:uppercase;letter-spacing:.05em;color:var(--blue);font-weight:700;margin-bottom:.3rem">Your score (auto-marked questions)</div>'
      + '<div style="font-size:1.5rem;font-weight:800;color:var(--blue)">' + fmtPts(sc.earned) + ' / ' + sc.possible + ' points'
      + ' <span style="font-size:1rem;font-weight:700">(' + Math.round(sc.earned / sc.possible * 100) + '%)</span></div>'
      + '<div style="font-size:.78rem;color:var(--muted);margin-top:.4rem">Each question scores 1 point if you get it right first time, ½ on the second try and ¼ on the third. '
      + (/^ielts-/.test(eolPageFile()) ? 'IELTS reports results as bands from 1 to 9, worked out from a full test, so a short exercise like this one cannot give you a band — use the score to see which question types need more practice.' : 'Use the score to see which parts need more practice.')
      + (practiseMode ? '' : ' Your writing is not included in this score.')
      + '</div></div>';
    return;
  }
  box.innerHTML = '<div class="card" style="text-align:center;background:var(--gold-lt);border:1.5px solid var(--gold)">'
    + '<div style="font-size:.78rem;text-transform:uppercase;letter-spacing:.05em;color:var(--blue);font-weight:700;margin-bottom:.3rem">Your score (auto-graded sections)</div>'
    + '<div style="font-size:1.5rem;font-weight:800;color:var(--blue)">' + fmtPts(sc.earned) + ' / ' + sc.possible + ' points</div>'
    + gradeHtml
    + '<div style="font-size:.78rem;color:var(--muted);margin-top:.4rem">Each gap scores 1 point if you get it right first time, ½ on the second try and ¼ on the third — so it pays to check carefully. This score is also sent to your teacher. Open-ended writing answers are graded by your teacher separately.</div>'
    + '</div>';
}

/* ============================================================
   WORDS TO FOCUS ON — vocabulary practice pages

   The payoff of a vocabulary practice page is not the score, it is
   telling the student which words to go away and learn. The
   graded-attempt scorer already records every check in
   state.attempts[scoreKey][gapKey] as { n, earned, done }, so the weak
   words can be read straight back out of it — a page needs no extra
   bookkeeping, only a map saying which word each gap tested:

     var FOCUS_LABELS = { 'exB.g1': 'to struggle', 'exC.g1': 'to attend', … };
     renderFocusWords('focus-words', FOCUS_LABELS);   // from buildSummary()

   A word normally appears in more than one exercise (its meaning, then
   its use in a sentence). It is reported once, at its worst result, so a
   word recognised in isolation but missed in context still surfaces.
   A gap that was never checked counts as unpractised rather than known —
   silence is not evidence of knowledge, and saying "nothing to focus on"
   to a student who never pressed Check would be a lie.
============================================================ */
function eolFocusWords(labels) {
  var byWord = {};
  Object.keys(labels || {}).forEach(function(ref) {
    var dot = ref.indexOf('.');
    var tries = state.attempts && state.attempts[ref.slice(0, dot)];
    var rec = tries && tries[ref.slice(dot + 1)];
    var word = labels[ref];
    var w = byWord[word] || (byWord[word] = { word: word, tries: 0, missed: false, checked: false });
    if (!rec) return;
    w.checked = true;
    if (rec.n > w.tries) w.tries = rec.n;
    if (!rec.done) w.missed = true;
  });
  var out = { missed: [], shaky: [], solid: [], unpractised: [] };
  Object.keys(byWord).forEach(function(k) {
    var w = byWord[k];
    if (!w.checked)      out.unpractised.push(w);
    else if (w.missed)   out.missed.push(w);
    else if (w.tries > 1) out.shaky.push(w);
    else                 out.solid.push(w);
  });
  return out;
}

/* Styles ship with the function rather than in style.css, because a number
   of framework pages never load style.css — same reason the chrome and a11y
   styles are injected. Status is carried by words, not colour alone. */
function eolFocusStyle() {
  if (document.getElementById('eol-focus-style')) return;
  var st = document.createElement('style');
  st.id = 'eol-focus-style';
  st.textContent = '.fw-list{list-style:none;padding:0;margin:.5rem 0 0}'
    + '.fw-list li{padding:.4rem 0;border-bottom:1px solid var(--border,#dce3ec);font-size:.92rem;'
    + 'display:flex;flex-wrap:wrap;gap:.5rem;align-items:baseline}'
    + '.fw-list li:last-child{border-bottom:none}'
    + '.fw-word{font-weight:700;color:var(--text,#1d2b3a)}'
    + '.fw-why{font-size:.82rem;color:var(--muted,#6b7a8d)}'
    + '.fw-note{font-size:.88rem;color:var(--muted,#6b7a8d);margin:.5rem 0 0;line-height:1.5}'
    + '@media (prefers-color-scheme:dark){.fw-word{color:var(--text,#e6edf5)}'
    + '.fw-list li{border-color:var(--border,#2f3d4d)}}';
  document.head.appendChild(st);
}

function eolFocusRow(w) {
  var why = w.missed ? 'not right yet' : 'took ' + w.tries + ' tries';
  return '<li><span class="fw-word">' + esc(w.word) + '</span>'
    + '<span class="fw-why">' + why + '</span></li>';
}

function renderFocusWords(containerId, labels) {
  var box = document.getElementById(containerId);
  if (!box) return;                       // page didn't ask for the panel
  var f = eolFocusWords(labels);
  var checked = f.missed.length + f.shaky.length + f.solid.length;
  if (!checked && !f.unpractised.length) { box.style.display = 'none'; return; }
  eolFocusStyle();
  box.style.display = 'block';

  var html = '<div class="card"><div class="card-title">Words to focus on</div>';
  if (!checked) {
    html += '<p class="fw-note">You did not check any answers, so there is nothing to report yet. '
         +  'Go back through the exercises and press <strong>Check</strong> — then this list tells you '
         +  'exactly which words to revise.</p>';
  } else {
    var focus = f.missed.concat(f.shaky);
    if (focus.length) {
      html += '<p class="fw-note">These ' + focus.length + ' word' + (focus.length === 1 ? '' : 's')
           +  ' gave you trouble. Learn these first — the rest you already know.</p>'
           +  '<ul class="fw-list">' + focus.map(eolFocusRow).join('') + '</ul>';
    } else {
      html += '<p class="fw-note">Every word you checked was right first time. '
           +  'Nothing to focus on — well done.</p>';
    }
    if (f.solid.length) {
      html += '<p class="fw-note">Right first time: ' + f.solid.length + ' word'
           +  (f.solid.length === 1 ? '' : 's') + '.</p>';
    }
    if (f.unpractised.length) {
      html += '<p class="fw-note">You did not check ' + f.unpractised.length + ' word'
           +  (f.unpractised.length === 1 ? '' : 's') + ', so they are not counted here either way.</p>';
    }
  }
  box.innerHTML = html + '</div>';
}

/* ============================================================
   REVIEW-PAGE EXPLANATIONS
   A page defines an EXPLAIN map and calls, from buildSummary():
     renderExplanations('explanations', collectExplanations());
   items: [{ label, correct, student, why, ok }] — only items with a
   `why` are shown. Wrong items are listed by default; a toggle reveals
   the full list. Fully optional: pages without an #explanations
   container or without EXPLAIN are unaffected.
============================================================ */
function eolExplRow(it) {
  return '<div class="expl-row ' + (it.ok ? 'expl-ok' : 'expl-wrong') + '">'
    + '<div class="expl-q">' + esc(it.label) + '</div>'
    + '<div class="expl-a"><span class="expl-correct">' + esc(it.correct) + '</span>'
    + (it.ok ? '' : ' <span class="expl-your">— you chose: ' + esc(it.student || '—') + '</span>') + '</div>'
    + (it.why ? '<div class="expl-why">' + esc(it.why) + '</div>' : '') + '</div>';
}

/* Create an #explanations container if a page doesn't already have one, so
   explanations can be added purely via data/explanations.json (no HTML edit). */
function eolMakeExplContainer(id) {
  var anchor = document.getElementById('summary-container') || document.getElementById('score-display');
  var div = document.createElement('div');
  div.id = id;
  div.style.display = 'none';
  if (anchor && anchor.parentNode) { anchor.parentNode.insertBefore(div, anchor.nextSibling); return div; }
  var last = document.getElementById('step-' + (typeof TOTAL_STEPS !== 'undefined' ? TOTAL_STEPS : ''));
  var inner = last && (last.querySelector('.step-inner') || last);
  if (inner) { inner.appendChild(div); return div; }
  return null;
}

function renderExplanations(containerId, items) {
  items = (items || []).filter(function(it) { return it; });
  var box = document.getElementById(containerId);
  if (!box) {
    if (!items.length) return;
    box = eolMakeExplContainer(containerId);
    if (!box) return;
  }
  if (!items.length) { box.style.display = 'none'; return; }
  var wrong = items.filter(function(it) { return !it.ok; });
  var hasWhy = items.some(function(it) { return it.why; });
  var title = hasWhy ? 'Explanations' : 'Answers';
  box.style.display = 'block';
  var head = wrong.length
    ? '<div class="card"><div class="card-title">' + title + ' — the ones to review (' + wrong.length + ')</div>'
        + wrong.map(eolExplRow).join('') + '</div>'
    : '<div class="card"><div class="card-title">' + title + '</div>'
        + '<p style="font-size:.92rem;color:var(--green-text,#1d7a42);margin:0">Everything correct — nothing to review.</p></div>';
  var toggle = '<div style="text-align:center;margin:.1rem 0 .7rem">'
    + '<button type="button" class="btn btn-outline btn-sm" onclick="eolToggleAllExpl(this)">Show all ' + title.toLowerCase() + '</button></div>';
  var all = '<div class="card" id="expl-all" style="display:none"><div class="card-title">All ' + title.toLowerCase() + '</div>'
    + items.map(eolExplRow).join('') + '</div>';
  box.innerHTML = head + toggle + all;
}

function eolToggleAllExpl(btn) {
  var el = document.getElementById('expl-all');
  if (!el) return;
  var show = el.style.display === 'none';
  el.style.display = show ? 'block' : 'none';
  btn.textContent = show ? 'Hide all explanations' : 'Show all explanations';
}

/*
 * Build the explanation items from a page's global EXPLAIN, read straight
 * off the DOM selects so it works regardless of the page's state keys.
 *   EXPLAIN = { exA: { prefix:'exA-', gaps: { g1:{label,correct,why,accept?}, … } }, … }
 * The framework calls this automatically on the summary step (see showStep),
 * so a page only needs an EXPLAIN global and a <div id="explanations">.
 */
/* All units' explanations, fetched once from data/explanations.json (below). */
var EOL_EXPLAIN_ALL = null;
/* Per-unit answer key fetched from data/answer-keys/<UNIT>.json as a last
   resort — gives right/wrong feedback even without authored `why` text. */
var EOL_ANSWER_KEY = null;

function eolHasKeys(obj) { return obj && typeof obj === 'object' && Object.keys(obj).length > 0; }

/* The explanation data for THIS page: a populated inline `EXPLAIN` global wins
   (back-compat / override), then the shared explanations data file, then the
   answer key (no `why` text, but correct/accept/label still drive feedback). */
function eolExplainForPage() {
  if (typeof EXPLAIN !== 'undefined' && eolHasKeys(EXPLAIN)) return EXPLAIN;
  if (EOL_EXPLAIN_ALL && typeof UNIT !== 'undefined' && eolHasKeys(EOL_EXPLAIN_ALL[UNIT])) return EOL_EXPLAIN_ALL[UNIT];
  if (eolHasKeys(EOL_ANSWER_KEY)) return EOL_ANSWER_KEY;
  return null;
}

function eolApplyExplanations() {
  renderExplanations('explanations', eolCollectExplanations());
}

function eolCollectExplanations() {
  var data = eolExplainForPage();
  if (!data) return [];
  var items = [];
  Object.keys(data).forEach(function(sk) {
    var sec = data[sk];
    var prefix = (sec.prefix != null) ? sec.prefix : (sk + '-');   // respect an explicit '' prefix
    var gaps = sec.gaps || sec;
    Object.keys(gaps).forEach(function(g) {
      if (g === 'prefix' || g === 'gaps' || g === 'typed' || g === 'multi') return;
      var d = gaps[g];
      var el = document.getElementById(prefix + g);
      var student = el ? (el.value || '') : ((state[sk] && state[sk][g]) || '');
      var accept = d.accept || [d.correct];
      var ok = sec.typed
        ? accept.some(function(a) { return normAns(student) === normAns(a); })
        : accept.indexOf(student) !== -1;
      items.push({ label: d.label, correct: d.correct, student: student, why: d.why, ok: ok });
    });
  });
  return items;
}

/*
 * The Make → Excel scenarios write each answer section into one cell, and Make
 * renders a collection into a text field as JSON — so an object answer lands as
 * {"g1":"canada","g2":"grey"}. Flattening to "g1: canada | g2: grey" here
 * restores the readable format the Excel tables carried until 2026-06-23.
 *
 * Deliberately scoped to Make targets only. The Apps Script backend (Business /
 * University / IT) does its own flatten() server-side and keeps receiving
 * objects, so those sheets are byte-identical to before.
 */
function eolIsMakeTarget(url) {
  try { return new URL(url).hostname === 'hook.eu1.make.com'; } catch (e) { return false; }
}

/*
 * Spreadsheet formula injection, Make → Excel half (apps-script.gs safeCell() covers
 * the Sheets half server-side). A string starting with = + - @ (or a tab/CR) would
 * land in the Excel table as a live formula, so prefix it with an apostrophe, which
 * Excel stores as a text marker and does not display.
 * ponytail: only top-level values are guarded, because flattened objects start
 * with their key ("text: …"). 23 pages post to Make without exercise.js (the 18
 * abitur-* packs, 9g-class-test-9ab, 9g/9c-australia-vocab-test,
 * 9ab/10a-grammar-literary-review-test); each inlines this same rule as a
 * JSON.stringify replacer. Ceiling: a change here must be copied there too.
 * tests/make-formula-guard.spec.js covers this function and one of those pages.
 */
function eolSafeCell(v) {
  return (typeof v === 'string' && /^[=+\-@\t\r]/.test(v)) ? "'" + v : v;
}

function eolFlattenForMake(payload) {
  var out = {}, k, v;
  for (k in payload) {
    if (!Object.prototype.hasOwnProperty.call(payload, k)) continue;
    v = payload[k];
    out[k] = eolSafeCell((v && typeof v === 'object' && !(v instanceof Array)) ? eolFlat(v) : v);
  }
  return out;
}

/* Put the submit card at the top of the final step, above the score, answers and
   explanations, so nobody has to scroll past them to find it. Moved here rather than in
   each page's HTML so every framework page gets it. An email box directly above the
   card moves with it: the button reads that box. */
document.addEventListener('DOMContentLoaded', function() {
  var btn = document.getElementById('submit-btn');
  var card = btn && btn.closest('.card');
  var anchor = document.getElementById('score-display') || document.getElementById('summary-container');
  if (!card || !anchor) return;
  var parent = card.parentNode;
  while (anchor && anchor.parentNode !== parent) anchor = anchor.parentNode;   // 10c-london-slang wraps them in a card
  if (!anchor) return;
  var emailCard = card.previousElementSibling;
  if (emailCard && emailCard.matches('.card') && emailCard.querySelector('input[type="email"]')) parent.insertBefore(emailCard, anchor);
  parent.insertBefore(card, anchor);
});

var EOL_SID = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

function submitToSheet() {
  buildSummary();
  var btn = document.getElementById('submit-btn');
  btn.disabled = true;
  btn.textContent = 'Sending...';
  var payload = buildPayload();
  // Added centrally so all framework pages carry it without a per-page edit. It is a
  // string, so eolFlattenForMake passes it through untouched.
  var wrongList = eolWrongSummary();
  if (wrongList && payload.wrong == null) payload.wrong = wrongList;
  var firsts = eolFirstTries();
  Object.keys(firsts).forEach(function(k) { if (payload[k] == null) payload[k] = firsts[k]; });
  // Integrity counts: numbers and one short string, so they also pass through unchanged.
  if (eolIntSendsToTeacher()) {
    var intFields = eolIntFields();
    for (var ik in intFields) payload[ik] = intFields[ik];
  }
  payload = eolEmailPayload(payload);
  if (eolIsMakeTarget(SHEET_URL)) payload = eolFlattenForMake(payload);
  // One id per page load, kept across retries. A slow or dropped Apps Script reply
  // after the row was written showed "Submission failed", and students sent the same
  // row up to 6 times (2026-11-03). apps-script.gs skips an sid it has already written.
  // Make targets dedupe on their own (submission-routing.md), so they get none.
  if (!eolIsMakeTarget(SHEET_URL)) payload.sid = EOL_SID;

  if (isTestMode()) {
    console.log('📝 TEST MODE - Submission payload:', payload);
    console.log('Sheet/Webhook URL:', SHEET_URL);
    setTimeout(function() {
      btn.style.display = 'none';
      showToast('Test submission logged to console');
      document.getElementById('submit-success').style.display = 'block';
      document.getElementById('submit-fallback').style.display = 'block';
      eolDraftClear();
    }, 600);
    return;
  }

  fetch(SHEET_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'payload=' + encodeURIComponent(JSON.stringify(payload))
  }).then(function(response) {
    if (!response.ok) throw new Error('Submission failed with HTTP ' + response.status);
    btn.style.display = 'none';
    showToast('Submitted to teacher!');
    document.getElementById('submit-success').style.display = 'block';
    document.getElementById('submit-fallback').style.display = 'block';
    eolSaveProgress();
    eolDraftClear();
    eolNewsletterSignup();
  }).catch(function() {
    btn.disabled = false;
    btn.textContent = 'Submit to Teacher';
    showToast('⚠️ Submission failed - check connection');
    document.getElementById('submit-fallback').style.display = 'block';
  });
}

function submitByEmail() {
  var a = document.createElement('a');
  a.href = 'mailto:' + TEACHER_EMAIL
    + '?subject=' + encodeURIComponent(UNIT + ' - ' + state.name + ' - ' + state.cls)
    + '&body='    + encodeURIComponent(buildEmailBody());
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  setTimeout(function() { document.body.removeChild(a); }, 100);
}

function copyAnswers() {
  var body = buildEmailBody();
  navigator.clipboard.writeText(body)
    .then(function() { alert('Answers copied! Paste them into an email to your teacher.'); })
    .catch(function() { prompt('Copy this text:', body); });
}

/*
 * initListening(elementId, script, opts)
 *   Renders a play-limited listening player into #elementId and speaks the
 *   script aloud via the browser's speech synthesis — no readable transcript.
 *   script  — array of segments: { voice:'female'|'male', rate:0.95, text:'…' }
 *   opts    — { maxPlays: 2 }  (default 2, like the MSA exam: heard twice)
 *
 * The audio is generated on the student's device, so nothing needs hosting.
 * If the browser has no speech synthesis, a clear fallback message is shown
 * instead of a silent, broken player.
 */
function eolPickVoice(kind) {
  var voices = window.speechSynthesis.getVoices() || [];
  var en = voices.filter(function(v) { return /^en(-|_|$)/i.test(v.lang); });
  if (!en.length) en = voices;
  if (!en.length) return null;
  var wantFemale = kind !== 'male';
  var hint = wantFemale ? /female|zira|samantha|susan|karen|serena|fiona|moira|tessa|hazel|amelia/i
                        : /male|david|daniel|george|fred|alex|arthur|oliver/i;
  var match = en.filter(function(v) { return hint.test(v.name); })[0];
  return match || en[0];
}

/* ── Listen to a word ──
   A 🔊 button with data-say="text" speaks that text with the device's own voice
   (British English if the device has one). One click handler on the document
   serves every button, including ones vocab-srs.js adds later. exercise.js adds
   a button to each word in a static word list (td.wl-en); vocab-srs.js adds them
   to its word list and to the feedback after each answer.
   ponytail: some devices have speech synthesis but no voices (Firefox on Linux).
   The buttons are hidden if no voice has loaded 2 s after the page, and shown
   again if one arrives later. */
function eolCanSpeak() { return ('speechSynthesis' in window) && (typeof SpeechSynthesisUtterance !== 'undefined'); }

function eolSayBtn(text) {
  if (!eolCanSpeak()) return '';
  var t = esc(text).replace(/"/g, '&quot;');   // esc() leaves quotes; this goes in attributes
  return '<button type="button" class="say-btn" data-say="' + t + '" aria-label="Listen: ' + t + '">🔊</button>';
}

function eolUtterance(text) {
  // "On the Beach / On the Bench": a pause, not "slash".
  var u = new SpeechSynthesisUtterance(String(text).replace(/\s+\/\s+/g, ', '));
  u.lang = 'en-GB';
  u.rate = 0.9;
  var gb = (window.speechSynthesis.getVoices() || []).filter(function(v) { return /^en[-_]GB/i.test(v.lang); })[0];
  var v = gb || eolPickVoice();
  if (v) u.voice = v;
  return u;
}

function eolSpeak(text) {
  if (!eolCanSpeak()) return;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(eolUtterance(text));
}

document.addEventListener('click', function(e) {
  var b = e.target && e.target.closest && e.target.closest('[data-say]');
  if (b) eolSpeak(b.getAttribute('data-say'));
});

document.addEventListener('DOMContentLoaded', function() {
  if (!eolCanSpeak()) return;
  Array.prototype.forEach.call(document.querySelectorAll('td.wl-en'), function(td) {
    if (!td.querySelector('.say-btn')) td.insertAdjacentHTML('beforeend', ' ' + eolSayBtn(td.textContent.trim()));
  });
  var html = document.documentElement;
  function check() {
    var voices = window.speechSynthesis.getVoices() || [];
    html.classList.toggle('no-voices', !voices.length);
  }
  setTimeout(check, 2000);
  if (window.speechSynthesis.addEventListener) window.speechSynthesis.addEventListener('voiceschanged', check);
});

/* ── Listen to a whole text ──
   <div class="reading-text" data-listen> gets a "Listen to the text" button above it.
   Opt-in per page, and only for practice texts: where reading itself is tested, the
   sound would change the task. One button: listen, pause, go on. Nothing is sent or stored.
   It plays audio/listen/<page>-N.mp3 (N = 1 for the first text on the page), made by
   scripts/build-listen-audio.py. The file loads only after a tap. If it does not load, the
   device's own voice reads instead, one sentence at a time, because Chrome can stop a long
   text after about 15 s, and speechSynthesis.pause() does not work on Android.
   ponytail: for that voice, sentences end at . ! or ? plus a space, so "Dr. Smith" gets a
   short extra pause. Upgrade path: Intl.Segmenter. */
var eolPauseText = function() {};   // the text being read, if any, puts its pause here

function eolListenText(box, n) {
  var parts = [], i = 0, run = 0, playing = false, current = null, audio = null, ownVoice = false;
  Array.prototype.forEach.call(box.querySelectorAll('p'), function(p) {
    parts = parts.concat(p.textContent.replace(/\s+/g, ' ').trim().replace(/([.!?]["\u201d\u2019]?) /g, '$1\n').split('\n').filter(Boolean));
  });
  if (!parts.length) return;
  var page = location.pathname.split('/').pop().replace(/\.html$/, '');
  var bar = document.createElement('div');
  bar.className = 'listen-text';
  bar.innerHTML = '<button type="button" class="btn btn-outline">🔊 Listen to the text</button>'
    + '<button type="button" class="btn btn-outline" hidden>Start again</button>';
  box.parentNode.insertBefore(bar, box);
  var main = bar.children[0], again = bar.children[1];

  function label(text) { main.textContent = text; again.hidden = ownVoice ? i === 0 : !audio || !audio.currentTime; }
  function pause() {
    if (!playing) return;
    run++; playing = false; current = null;   // run: late events are ignored
    if (ownVoice) window.speechSynthesis.cancel();
    else { audio.pause(); audio.currentTime = Math.max(0, audio.currentTime - 2); }   // go on a few words earlier
    label('▶ Go on listening');
  }
  function finish() { playing = false; current = null; i = 0; if (audio) audio.currentTime = 0; label('🔊 Listen to the text'); }
  function next(r) {
    if (r !== run) return;
    if (i >= parts.length) { finish(); return; }
    current = eolUtterance(parts[i]);   // kept in a variable: Chrome can lose onend otherwise
    current.onend = function() { if (r === run) { i++; next(r); } };
    current.onerror = function() { if (r === run) pause(); };
    window.speechSynthesis.speak(current);
  }
  function failed(r) {
    if (r !== run || !playing) return;
    if (audio.currentTime) { pause(); return; }   // the connection broke in the middle: the next tap goes on
    // A German voice would make an English text useless. No list of voices yet: try.
    var voices = eolCanSpeak() ? window.speechSynthesis.getVoices() || [] : null;
    ownVoice = !!voices && (!voices.length || voices.some(function(v) { return /^en(-|_|$)/i.test(v.lang); }));
    r = ++run;                      // the file tells us twice that it failed: once is enough
    if (ownVoice) { next(r); return; }
    playing = false;
    label('The sound did not load. Try again');
  }
  function play(fromStart) {
    eolPauseText();                 // another text on the page may be speaking: pause it properly
    eolPauseText = pause;
    var header = document.querySelector('.app-header');
    bar.style.top = (header ? header.offsetHeight : 0) + 'px';   // stays in view under the sticky header
    var r = ++run;
    playing = true;
    if (ownVoice) {
      if (fromStart) i = 0;
      window.speechSynthesis.cancel();
      next(r);
    } else {
      var at = fromStart || !audio ? 0 : audio.currentTime;
      if (!audio || audio.error) audio = new Audio('audio/listen/' + page + '-' + (n + 1) + '.mp3');
      if (audio.currentTime !== at) audio.currentTime = at;
      audio.onended = function() { if (r === run) finish(); };
      audio.onerror = function() { failed(r); };
      // Without an error on the file, the browser itself said no: show "Go on", not a wrong "Pause".
      var started = audio.play();
      if (started) started.catch(function() { if (audio.error) failed(r); else if (r === run) pause(); });
    }
    label('⏸ Pause');
  }
  main.onclick = function() { if (playing) pause(); else play(); };
  again.onclick = function() { pause(); play(true); main.focus(); };
}

document.addEventListener('DOMContentLoaded', function() {
  Array.prototype.forEach.call(document.querySelectorAll('.reading-text[data-listen]'), eolListenText);
  window.addEventListener('pagehide', function() { eolPauseText(); });
});

function initListening(elementId, script, opts) {
  opts = opts || {};
  var maxPlays = opts.maxPlays || 2;
  var el = document.getElementById(elementId);
  if (!el) return;

  var supported = ('speechSynthesis' in window) && (typeof SpeechSynthesisUtterance !== 'undefined');
  if (!supported) {
    el.innerHTML = '<div class="listen-player"><div class="listen-title">Listening</div>'
      + '<p class="listen-status" style="color:var(--red-text,#c0392b)">Sorry, your browser can\'t play this listening audio. '
      + 'Please try a different browser (e.g. Chrome, Edge or Safari) or ask your teacher.</p></div>';
    return;
  }

  var playsUsed = 0, playing = false;
  el.innerHTML = '<div class="listen-player">'
    + '<div class="listen-title">Listening</div>'
    + '<button type="button" class="btn btn-gold listen-play" id="' + elementId + '-play">▶ Play recording</button>'
    + '<div class="listen-status" id="' + elementId + '-status" aria-live="polite"></div>'
    + '<div class="listen-plays" id="' + elementId + '-plays"></div>'
    + '</div>';
  var btn    = document.getElementById(elementId + '-play');
  var status = document.getElementById(elementId + '-status');
  var plays  = document.getElementById(elementId + '-plays');

  function render() {
    var left = maxPlays - playsUsed;
    plays.textContent = playing ? '' : (left > 0
      ? 'You can play the recording ' + left + ' more time' + (left === 1 ? '' : 's') + '.'
      : 'No plays remaining — answer the questions from what you heard.');
    btn.disabled = playing || left <= 0;
    btn.textContent = playing ? '▶ Playing…' : (playsUsed === 0 ? '▶ Play recording' : '▶ Play again');
  }

  function speak() {
    if (playing || playsUsed >= maxPlays) return;
    playing = true; playsUsed++;
    status.textContent = 'Playing…';
    render();
    window.speechSynthesis.cancel();
    var i = 0;
    (function next() {
      if (i >= script.length) {
        playing = false;
        status.textContent = 'Finished.';
        render();
        return;
      }
      var seg = script[i++];
      var u = new SpeechSynthesisUtterance(seg.text);
      u.rate = seg.rate || 1;
      u.lang = 'en-GB';
      var v = eolPickVoice(seg.voice);
      if (v) u.voice = v;
      u.onend = next;
      u.onerror = next;
      window.speechSynthesis.speak(u);
    })();
  }

  btn.addEventListener('click', speak);
  // Voices can load asynchronously; refresh the (already-correct) UI when they arrive.
  if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
    window.speechSynthesis.onvoiceschanged = function() { /* voices now available for eolPickVoice */ };
  }
  render();
}

/* ============================================================
   INTEGRITY SIGNALS (docs/integrity-signals-spec.md)
   Counts how free text was produced, so the teacher can follow up in
   class. The counters themselves live in integrity.js (shared with the
   standalone class tests); this part decides who gets them. Counts only: no content, no per-key timestamps, no device data.
   Never changes a score or grade.
     Level by filename prefix: 'standard' for Shaun's class pages,
     'off' for public pages. A page can override with
     var INTEGRITY_LEVEL = 'standard' | 'off';
     School pages send counts only when the class field matches
     EOL_INT_CLASSES; uni- pages always send.
     Practise mode sends anonymous counts to the practise-baseline tab
     (opt-out on the results screen), never to the teacher.
============================================================ */
var EOL_INT_CLASSES = ['8C', '9G', '9C', '10G', '10C'];   // update each school year
var EOL_BASELINE_URL = 'https://script.google.com/macros/s/AKfycbxFKA1KdGkMZTdf0PrFITnpOiUdI2v2--PRlNTYBlBg1ZJ0k7rZm8T4aCzu6IQ-c2ye1A/exec';
var EOL_BASELINE_OPTOUT_KEY = 'eol_baseline_optout';
/* integrity.js holds the counters; it loads before this file on every framework
   page. Checked so a page or tool that loads exercise.js alone still works. */
function eolIntReady() { return typeof eolInt !== 'undefined'; }

/* "9g", "9 G", "Klasse 10c" all match; anything else does not. */
function eolIntClassMatches(cls) {
  var m = String(cls || '').toUpperCase().match(/(\d{1,2})\s*([A-Z])/);
  return !!m && EOL_INT_CLASSES.indexOf(m[1] + m[2]) !== -1;
}

function eolIntSendsToTeacher() {
  if (!eolIntReady() || practiseMode || eolIntLevel() === 'off') return false;
  if (/^uni-/.test(String(UNIT))) return true;
  return eolIntClassMatches(state && state.cls);
}

/* One line under the submit button on pages that send counts. */
function eolIntNotice() {
  var btn = document.getElementById('submit-btn');
  if (!btn || !eolIntReady() || eolIntLevel() === 'off' || document.getElementById('eol-int-notice')) return;
  var p = document.createElement('p');
  p.id = 'eol-int-notice';
  p.style.cssText = 'font-size:.78rem;color:var(--muted,#6b7a8d);margin:.5rem 0 0;text-align:center';
  p.textContent = 'Typing counts (time, keystrokes, deletions, blocked pastes) are sent with your answers. Never your keystrokes themselves.';
  btn.parentNode.insertBefore(p, btn.nextSibling);
}
document.addEventListener('DOMContentLoaded', eolIntNotice);

/* ----- Practise baseline: anonymous counts for setting thresholds ----- */
function eolBaselineOptedOut() {
  try { return localStorage.getItem(EOL_BASELINE_OPTOUT_KEY) === '1'; }
  catch (e) { return true; }   // cannot remember a choice, so send nothing
}

function eolBaselineHtml() {
  if (!eolIntReady() || eolIntLevel() === 'off') return '';
  return '<p id="eol-baseline-note" style="font-size:.78rem;color:var(--muted,#6b7a8d);text-align:center;margin:.8rem 0">'
    + 'Anonymous usage statistics (no name, no answers) help improve these exercises. '
    + '<label style="white-space:nowrap"><input type="checkbox" id="eol-baseline-optout"'
    + (eolBaselineOptedOut() ? ' checked' : '') + ' onchange="eolBaselineSetOptOut(this.checked)"> Don\'t send</label></p>';
}

function eolBaselineSetOptOut(on) {
  try { localStorage.setItem(EOL_BASELINE_OPTOUT_KEY, on ? '1' : '0'); } catch (e) {}
}

var _eolBaselineSent = false;
function eolBaselineSend() {
  if (_eolBaselineSent || !practiseMode || !eolIntReady() || eolIntLevel() === 'off') return;
  if (!document.getElementById('practise-results') || eolBaselineOptedOut()) return;
  _eolBaselineSent = true;
  var sc = (typeof totalScore === 'function') ? totalScore() : { earned: 0, possible: 0 };
  var p = eolIntFields();
  p.unit = 'practise-baseline';   // routes to its own tab in the Apps Script sheet
  p.page = UNIT;
  p.score = sc.earned;
  p.total = sc.possible;
  if (isTestMode()) { console.log('📊 TEST MODE - Practise baseline:', p); return; }
  try {
    navigator.sendBeacon(EOL_BASELINE_URL, new URLSearchParams({ payload: JSON.stringify(p) }));
  } catch (e) {}
}
/* Sent when the learner leaves the results screen (closing, navigating or switching
   tab all hide the page), so the opt-out box is seen first. */
document.addEventListener('visibilitychange', function() {
  if (document.visibilityState === 'hidden') eolBaselineSend();
});

document.addEventListener('paste', function(e) {
  var t = e.target;
  if (t.id === 'copy-block') return;
  if (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA') {
    e.preventDefault();
    var msg = document.createElement('div');
    msg.textContent = 'Pasting is not allowed';
    msg.style.cssText = 'position:fixed;bottom:1.5rem;left:50%;transform:translateX(-50%);background:#141414;color:#fff;padding:.55rem 1.2rem;border-radius:8px;font-size:.85rem;font-family:inherit;z-index:9999;pointer-events:none;opacity:1;transition:opacity .4s';
    document.body.appendChild(msg);
    setTimeout(function() {
      msg.style.opacity = '0';
      setTimeout(function() { msg.remove(); }, 400);
    }, 2000);
  }
});

document.addEventListener('copy', function(e) {
  if (e.target.id === 'copy-block') return;
  e.preventDefault();
  var msg = document.createElement('div');
  msg.textContent = 'Copying is not allowed';
  msg.style.cssText = 'position:fixed;bottom:1.5rem;left:50%;transform:translateX(-50%);background:#141414;color:#fff;padding:.55rem 1.2rem;border-radius:8px;font-size:.85rem;font-family:inherit;z-index:9999;pointer-events:none;opacity:1;transition:opacity .4s';
  document.body.appendChild(msg);
  setTimeout(function() {
    msg.style.opacity = '0';
    setTimeout(function() { msg.remove(); }, 400);
  }, 2000);
});

/* ============================================================
   ACCESSIBILITY LAYER
   Applied to every framework page from the shared file, so no page
   needs an edit. Covers the four things this corpus actually got
   wrong, all of them WCAG 2.2 A/AA items:

     1. 2,200+ gap dropdowns had no accessible name — a screen reader
        announced "combo box, — choose —" with no clue which gap it was.
        eolLabelGaps() names each one from the sentence around it, and
        eolFieldLabel() does the same for unlabelled text boxes.  (4.1.2)
     2. Right/wrong was signalled by colour alone (gap-correct /
        gap-wrong). eolMarkGap() adds a ✓/✗ glyph and aria-invalid, so
        the result survives colourblindness and greyscale.  (1.4.1)
     3. Check feedback was written into a div nothing was listening to.
        The feedback boxes become polite live regions.  (4.1.3)
     4. No skip link, no main landmark, and focus stayed at the top of
        the document when the step changed.  (2.4.1, 2.4.3)

   The German chrome also gets lang="de" inside these lang="en" pages,
   so a screen reader stops reading German with English phonemes. (3.1.2)
============================================================ */

/* "5. The reporter said that it 5 [menu]": the sentence already starts with the gap number,
   so the second one only gets in the way of reading. Hide it. A gap whose number differs from
   the sentence number, or that stands in running text, keeps its number. */
document.addEventListener('DOMContentLoaded', function() {
  Array.prototype.forEach.call(document.querySelectorAll('p > .gap-num, li > .gap-num'), function(el) {
    var n = el.textContent.replace(/\D/g, '');
    var lead = /^\s*(\d+)\s*[.)]/.exec(el.parentNode.textContent);
    // el itself may be the leading number ("(1) Dear ..."): then it is the only one, keep it
    if (n && lead && lead[1] === n && el.previousSibling && /\d/.test(
        Array.prototype.slice.call(el.parentNode.childNodes, 0, Array.prototype.indexOf.call(el.parentNode.childNodes, el))
          .map(function(x) { return x.textContent; }).join(''))) el.hidden = true;
  });
});

/* Build an accessible name for one gap from the words around it. */
function eolGapLabel(sel, idx, total) {
  var parent = sel.parentNode;
  var before = '', after = '', seen = false, num = '';
  if (parent) {
    for (var i = 0; i < parent.childNodes.length; i++) {
      var n = parent.childNodes[i];
      if (n === sel) { seen = true; continue; }
      if (n.nodeType === 1 && n.classList && n.classList.contains('gap-num')) {
        if (!seen) num = (n.textContent || '').trim();
        continue;                                  // the printed gap number, not prose
      }
      var t = (n.nodeType === 1 && n.tagName === 'SELECT')
        ? ' blank '                                // another gap in the same sentence
        : (n.textContent || '');
      t = t.replace(/\s+/g, ' ');
      if (!seen) before += t; else after += t;
    }
  }
  before = before.replace(/\s+/g, ' ').trim();
  after  = after.replace(/\s+/g, ' ').trim();
  if (before.length > 60) before = '…' + before.slice(-60);
  if (after.length  > 30) after  = after.slice(0, 30) + '…';
  var where = 'Gap ' + (num || (idx + 1)) + ' of ' + total;
  var ctx = (before || after) ? (': ' + before + ' blank ' + after).replace(/\s+/g, ' ') : '';
  return (where + ctx).trim();
}

/* Build an accessible name for one text box: the question printed before it (since the
   previous answer field), plus the rest of the sentence when the box sits inside one.
   A placeholder ("Write a full sentence…") does not say which question it is.
   ponytail: reads the nearest text before the box. A page whose question comes after the
   box, or far above it, needs its own <label> or aria-label, which always wins. */
function eolFieldLabel(el) {
  var FIELD = 'input,textarea,select';
  function words(n) {
    if (n.nodeType === 3) return n.textContent;
    if (n.nodeType !== 1 || n.matches('script,style,option,button,.feedback,.gap-num,.eol-gap-mark')) return '';
    if (n.matches(FIELD)) return '\u0000';             // where another field sits
    return ' ' + Array.prototype.map.call(n.childNodes, words).join('') + ' ';
  }
  function side(from, step) {
    var t = '';
    for (var n = from[step]; n; n = n[step]) t = step === 'previousSibling' ? words(n) + t : t + words(n);
    return t;
  }
  function tidy(t) { return t.replace(/\s+/g, ' ').trim(); }
  var before = '', after = '', box = el;
  if (el.tagName !== 'TEXTAREA') after = side(el, 'nextSibling').split('\u0000')[0];
  while (box.parentElement && box.parentElement !== document.body && !/[a-z]/i.test(before)) {
    var all = side(box, 'previousSibling');
    before = all.split('\u0000').pop();
    // Two boxes for one question: the second has no text of its own, so it shares the
    // question and its placeholder ("Example 2") tells them apart.
    if (!/[a-z]/i.test(before) && /[a-z]/i.test(all)) before = all.replace(/\u0000/g, ' ') + ' ' + (el.placeholder || '');
    // The sentence starts with the gap ("___ is very hot."): nothing before it to look for.
    if (box === el && !/[a-z]/i.test(before) && /^\s*[a-z]/.test(after)) break;
    if (box.classList.contains('step')) break;
    box = box.parentElement;
  }
  before = tidy(before); after = tidy(after);
  var cell = el.closest('td'), table = el.closest('table');
  var head = cell && table.tHead && table.tHead.rows[0].cells[cell.cellIndex];
  if (head) before = tidy(head.textContent) + ' ' + before;
  if (before.length > 200) before = '…' + before.slice(-200);
  if (after.length > 80) after = after.slice(0, 80) + '…';
  return tidy(before + (after ? ' blank ' + after : ''));
}

/* Name every gap and text box on the page. Safe to run repeatedly. */
function eolLabelGaps(root) {
  var scope = root || document;
  var sels = scope.querySelectorAll ? scope.querySelectorAll('select') : [];
  var groups = {};
  sels.forEach(function(sel) {
    var step = sel.closest ? sel.closest('.step') : null;
    var key = step ? step.id : '_';
    (groups[key] = groups[key] || []).push(sel);
  });
  Object.keys(groups).forEach(function(key) {
    var list = groups[key];
    list.forEach(function(sel, i) {
      if (sel.getAttribute('data-eol-labelled') === '1') return;
      if (!sel.getAttribute('aria-label') && !(sel.labels && sel.labels.length)) {
        sel.setAttribute('aria-label', eolGapLabel(sel, i, list.length));
      }
      sel.setAttribute('data-eol-labelled', '1');
    });
  });
  if (!scope.querySelectorAll) return;
  scope.querySelectorAll('textarea,input:not([type]),input[type=text]').forEach(function(el) {
    if (el.getAttribute('data-eol-labelled') === '1') return;
    if (!el.getAttribute('aria-label') && !el.getAttribute('aria-labelledby') && !el.title &&
        !(el.labels && el.labels.length) && !el.closest('[aria-hidden=true]')) {
      var name = el.id === 'copy-block' ? 'Your answers, to copy' : eolFieldLabel(el);
      if (name) el.setAttribute('aria-label', name);
    }
    el.setAttribute('data-eol-labelled', '1');
  });
}

/* Non-colour correctness cue + screen-reader state for one gap.
   Guarded: the scoring self-check drives checkDropdowns with plain
   object stubs, and a page may hand us something equally minimal. */
function eolMarkGap(sel, ok) {
  if (!sel || typeof sel.setAttribute !== 'function') return;
  sel.setAttribute('aria-invalid', ok ? 'false' : 'true');
  var mark = sel.nextElementSibling;
  if (!mark || !mark.classList || !mark.classList.contains('eol-gap-mark')) {
    if (!sel.parentNode || typeof sel.parentNode.insertBefore !== 'function') return;
    mark = document.createElement('span');
    mark.className = 'eol-gap-mark';
    sel.parentNode.insertBefore(mark, sel.nextSibling);
  }
  mark.className = 'eol-gap-mark ' + (ok ? 'is-ok' : 'is-wrong');
  mark.textContent = ok ? '✓' : '✗';
  var base = (sel.getAttribute('aria-label') || '').replace(/ — (correct|incorrect)$/, '');
  sel.setAttribute('aria-label', base + ' — ' + (ok ? 'correct' : 'incorrect'));
}

/* Clear the marks on a gap before it is re-checked. */
function eolClearGapMark(sel) {
  if (!sel || typeof sel.removeAttribute !== 'function') return;
  sel.removeAttribute('aria-invalid');
  var mark = sel.nextElementSibling;
  if (mark && mark.classList && mark.classList.contains('eol-gap-mark')) mark.remove();
  var base = (sel.getAttribute('aria-label') || '').replace(/ — (correct|incorrect)$/, '');
  if (base) sel.setAttribute('aria-label', base);
}

/* Make every feedback box announce itself when its text changes. */
function eolLiveRegions() {
  document.querySelectorAll('.feedback').forEach(function(el) {
    if (!el.getAttribute('role')) el.setAttribute('role', 'status');
    if (!el.getAttribute('aria-live')) el.setAttribute('aria-live', 'polite');
  });
  var score = document.getElementById('score-display');
  if (score && !score.getAttribute('aria-live')) {
    score.setAttribute('role', 'status');
    score.setAttribute('aria-live', 'polite');
  }
}

/* Mark the visible step as the main landmark and move focus to it. */
var eolFocusArmed = false;   // stays false until the first real step change
function eolSyncActiveStep() {
  var active = document.querySelector('.step.active');
  if (!active) return;
  if (active.id === 'eol-current-main') return;
  document.querySelectorAll('[data-eol-main="1"]').forEach(function(s) {
    s.removeAttribute('role'); s.removeAttribute('tabindex'); s.removeAttribute('data-eol-main');
  });
  active.setAttribute('role', 'main');
  active.setAttribute('tabindex', '-1');
  active.setAttribute('data-eol-main', '1');
  // The skip link used to point at #eol-skip-target, an id that exists on no
  // page — it only ever worked through its click handler. Aim it at the step
  // that is actually on screen so the href resolves on its own.
  var skipLink = document.getElementById('eol-skip');
  if (skipLink && active.id) skipLink.href = '#' + active.id;
  eolLabelGaps(active);
  eolLiveRegions();
  var track = document.querySelector('.progress-track');
  var fill = document.getElementById('progress-fill');
  if (track && fill) {
    track.setAttribute('role', 'progressbar');
    track.setAttribute('aria-label', 'Fortschritt / progress');
    track.setAttribute('aria-valuemin', '0');
    track.setAttribute('aria-valuemax', '100');
    track.setAttribute('aria-valuenow', String(parseInt(fill.style.width, 10) || 0));
  }
  if (eolFocusArmed) {
    var h = active.querySelector('.ex-title, .welcome-title, h1, h2');
    var target = h || active;
    if (h) h.setAttribute('tabindex', '-1');
    try { target.focus({ preventScroll: true }); } catch (e) { try { target.focus(); } catch (e2) {} }
  }
  eolFocusArmed = true;
}

var eolRelabelQueued = false;
function eolQueueRelabel() {
  if (eolRelabelQueued) return;
  eolRelabelQueued = true;
  var run = function() { eolRelabelQueued = false; eolLabelGaps(document); eolLiveRegions(); };
  if (window.requestAnimationFrame) window.requestAnimationFrame(run); else setTimeout(run, 0);
}

function eolInitA11y() {
  eolLabelGaps(document);
  eolLiveRegions();
  eolSyncActiveStep();
  if (!window.MutationObserver) return;
  // Steps are swapped by toggling .active — and several pages override
  // showStep(), so hook the DOM rather than the function.
  var obs = new MutationObserver(function() { eolSyncActiveStep(); });
  document.querySelectorAll('.step').forEach(function(s) {
    obs.observe(s, { attributes: true, attributeFilter: ['class'] });
  });
  // Some pages build their gaps at runtime with innerHTML (e.g.
  // california-exercises' renderGapText), so those selects do not exist
  // during this init pass. Watch for inserted nodes and name them too.
  // eolLabelGaps skips anything already carrying data-eol-labelled, so the
  // ✓/✗ marks this layer inserts cannot start a feedback loop.
  new MutationObserver(eolQueueRelabel)
    .observe(document.body, { childList: true, subtree: true });
}
document.addEventListener('DOMContentLoaded', eolInitA11y);

/* ============================================================
   SITE CHROME — breadcrumb + unified footer (Phase 1.3)
   Injected on every framework page via exercise.js; zero per-page
   edits. Self-contained styles (fall back if a page lacks style.css)
   so it renders consistently across all ~128 exercise pages.
============================================================ */
function eolPageFile() { return (location.pathname.split('/').pop() || '').toLowerCase(); }

function eolCrumbLabel() {
  var f = eolPageFile();
  var m = f.match(/^(\d{1,2})([gc])-/);
  if (m) return 'Jahrgang ' + m[1] + ' · ' + (m[2] === 'g' ? 'Gymnasium' : 'Oberschule');
  if (/^7a-/.test(f)) return 'Jahrgang 7 · Gymnasium';
  if (/^msa-/.test(f)) return 'MSA · Prüfungstraining';
  if (/^uni-/.test(f)) return 'University English';
  if (/^it-/.test(f))  return 'IT English';
  if (/^be-/.test(f))  return 'Business English';
  if (/^ielts-/.test(f)) return 'IELTS Academic';
  // Without this the three gr-* pages fell through to the default and rendered
  // "Übungen › Übungen › …". Kept in step with crumbLabel() in scripts/schema.js,
  // which builds the BreadcrumbList markup from the same prefixes.
  if (/^gr-/.test(f))  return 'Grammatik';
  if (/^quiz-/.test(f)) return 'Quiz';
  return 'Übungen';
}

function eolPageTitle() {
  var el = document.querySelector('.welcome-title') || document.querySelector('h1');
  var t = el ? el.textContent.trim() : '';
  if (!t) t = (document.title || '').replace(/\s*[|·–—-]\s*englishonline\.training.*$/i, '').trim();
  return t;
}

function eolInjectChrome() {
  if (document.getElementById('eol-chrome-style')) return;
  var st = document.createElement('style');
  st.id = 'eol-chrome-style';
  st.textContent =
    '.eol-crumbs{max-width:760px;margin:0 auto;padding:.5rem 1rem;font-size:.76rem;color:var(--muted,#6b7a8d)}'
    + '.eol-crumbs a{color:var(--teal,#2b7a78);text-decoration:none}'
    + '.eol-crumbs a:hover{text-decoration:underline}'
    + '.eol-crumbs .sep{opacity:.5;margin:0 .35rem}'
    + '.eol-footer{margin-top:2.75rem;padding:1.6rem 1rem;border-top:1px solid var(--border,#dce3ec);text-align:center;font-size:.8rem;color:var(--muted,#6b7a8d)}'
    + '.eol-footer nav{display:flex;flex-wrap:wrap;justify-content:center;gap:.5rem 1.1rem;margin-bottom:.7rem}'
    + '.eol-footer a{color:var(--teal,#2b7a78);text-decoration:none;font-weight:600}'
    + '.eol-footer a:hover{text-decoration:underline}'
    + '.eol-footer .legal{opacity:.85;font-weight:400}'
    + '.eol-footer .eol-byline{margin:0 0 .7rem}'
    /* --- accessibility + rubric (self-contained: 15 framework pages never load style.css) --- */
    + '.eol-sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;'
      + 'clip:rect(0 0 0 0);white-space:nowrap;border:0}'
    + '.eol-skip{position:absolute;left:.5rem;top:0;transform:translateY(-110%);z-index:1000;background:var(--gold,#c9a227);'
      + 'color:#1a1a1a;font-weight:700;padding:.5rem 1rem;border-radius:8px;text-decoration:none;transition:top .2s}'
    + '.eol-skip:focus{top:.5rem;transform:none}'
    + '.eol-gap-mark{display:inline-block;margin-left:.25rem;font-weight:800;line-height:1}'
    + '.eol-gap-mark.is-ok{color:var(--green,#27ae60)}'
    + '.eol-gap-mark.is-wrong{color:var(--red,#c0392b)}'
    + ':focus-visible{outline:3px solid var(--blue-mid,#1a6eb5);outline-offset:2px}'
    + '.step:focus{outline:none}'
    + '.eol-rubric-intro{font-size:.88rem;color:var(--muted,#6b7a8d);margin:.2rem 0 .8rem;line-height:1.6}'
    + '.eol-rubric-table{width:100%;border-collapse:collapse;font-size:.86rem}'
    + '.eol-rubric-table th,.eol-rubric-table td{border-top:1px solid var(--border,#dce3ec);padding:.5rem .4rem;text-align:left;vertical-align:top}'
    + '.eol-rubric-table thead th{font-size:.72rem;text-transform:uppercase;letter-spacing:.04em;'
      + 'color:var(--muted,#6b7a8d);border-top:0}'
    + '.eol-rubric-table tbody th{font-weight:700;color:var(--blue,#1a3a5c);white-space:nowrap}'
    + '.eol-rubric-rate{text-align:center;width:4.2rem}'
    + '.eol-rubric-rate input{width:1.1rem;height:1.1rem;cursor:pointer}'
    + '.eol-rubric-rate label{display:block;cursor:pointer}'
    + '.eol-rubric-foot{font-size:.82rem;color:var(--muted,#6b7a8d);margin-top:.8rem}'
    + '@media(max-width:560px){.eol-rubric-table tbody td:not(.eol-rubric-rate){display:block}'
      + '.eol-rubric-table{font-size:.8rem;table-layout:fixed}.eol-rubric-rate{width:3.2rem}'
      + '.eol-rubric-table tbody th{white-space:normal}'
      + '.eol-rubric-table th,.eol-rubric-table td{overflow-wrap:break-word}}'
    + '@media(prefers-reduced-motion:reduce){.eol-skip{transition:none}}'
    + '.eol-skip-overlay{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:10000;'
      + 'display:flex;align-items:center;justify-content:center;padding:1rem}'
    + '.eol-skip-box{background:var(--card,#fff);border-radius:12px;padding:1.5rem 1.75rem;max-width:380px;'
      + 'width:100%;box-shadow:0 8px 32px rgba(0,0,0,.25);text-align:center;'
      + 'font-family:var(--font,"Segoe UI",system-ui,sans-serif)}'
    + '.eol-skip-title{font-size:1rem;color:var(--text,#1d2b3a);margin:0 0 .5rem;font-weight:700}'
    + '.eol-skip-body{font-size:.88rem;color:var(--muted,#6b7a8d);margin:0 0 1.25rem;line-height:1.5}'
    + '.eol-skip-actions{display:flex;flex-direction:column;gap:.5rem}';
  document.head.appendChild(st);

  if (!document.getElementById('eol-skip')) {
    var skip = document.createElement('a');
    skip.id = 'eol-skip';
    skip.className = 'eol-skip';
    skip.href = '#step-0';   // kept in sync with the active step by eolSyncActiveStep
    if (eolEnglishOnly()) {
      skip.textContent = 'Skip to content';
    } else {
      skip.textContent = 'Zum Inhalt springen';
      skip.setAttribute('lang', 'de');
    }
    skip.addEventListener('click', function(e) {
      var active = document.querySelector('.step.active');
      if (!active) return;                 // no active step: let the href do its job
      e.preventDefault();
      active.setAttribute('tabindex', '-1');
      active.focus();
    });
    document.body.insertBefore(skip, document.body.firstChild);
  }

  var header = document.querySelector('header.app-header');
  var title = eolPageTitle();
  // build-head.js now prints a static, fully linked trail (nav.eol-crumb) on
  // every page it can; this runtime one is only the fallback for a page without.
  if (header && !document.getElementById('eol-crumbs') && !document.querySelector('nav.eol-crumb')) {
    var nav = document.createElement('nav');
    nav.id = 'eol-crumbs';
    nav.className = 'eol-crumbs';
    nav.setAttribute('aria-label', 'Breadcrumb');
    nav.setAttribute('lang', 'de');   // German chrome inside a lang="en" page
    nav.innerHTML = '<a href="activities.html">Übungen</a><span class="sep">›</span>'
      + '<span>' + esc(eolCrumbLabel()) + '</span>'
      + (title ? '<span class="sep">›</span><span>' + esc(title) + '</span>' : '');
    header.parentNode.insertBefore(nav, header.nextSibling);
  }

  if (!document.getElementById('eol-footer')) {
    var f = document.createElement('footer');
    f.id = 'eol-footer';
    f.className = 'eol-footer';
    // Visible author line (SEO backlog 28.2): same name and About URL as the Person node in scripts/schema.js.
    var by = '<p class="eol-byline" id="eol-byline">By <a href="https://englishonline.training/about/">Shaun Trezise</a>, English teacher in Berlin</p>';
    if (eolEnglishOnly()) {
      f.innerHTML = by +
        '<nav aria-label="Pages">'
        + '<a href="' + eolEnglishHub()[0] + '">' + eolEnglishHub()[1] + ' practice</a>'
        + '<a href="activities.html">All exercises</a>'
        + '<a href="esl-grammar-activities.html">ESL grammar</a>'
        + '<a href="mailto:learn@englishonline.training">Contact</a>'
        + '</nav>'
        + '<div class="legal">© EnglishOnline.Training · '
        + '<a href="https://englishonline.training">Main website</a> · '
        + '<a href="https://englishonline.training/impressum/">Legal notice</a> · '
        + '<a href="https://englishonline.training/privacy-policy/">Privacy</a></div>';
      document.body.appendChild(f);
      return;
    }
    f.setAttribute('lang', 'de');   // German chrome inside a lang="en" page
    f.innerHTML = by.replace('By <a','<span lang="en">By <a').replace('Berlin</p>','Berlin</span></p>') +
      '<nav aria-label="Seiten">'
      + '<a href="activities.html">Alle Übungen</a>'
      + '<a href="grammar-activities.html">Grammatik-Übungen</a>'
      + '<a href="themen/index.html">Grammatik-Themen</a>'
      + '<a href="uni-activities.html">Universität</a>'
      + '<a href="business-activities.html">Business</a>'
      + '<a href="it-activities.html">IT</a>'
      + '<a href="mailto:learn@englishonline.training">Kontakt</a>'
      + '</nav>'
      + '<div class="legal">© EnglishOnline.Training · '
      + '<a href="https://englishonline.training">Zur Website</a> · '
      + '<a href="https://englishonline.training/impressum/">Impressum</a> · '
      + '<a href="https://englishonline.training/privacy-policy/">Datenschutz</a></div>';
    document.body.appendChild(f);
  }
}
document.addEventListener('DOMContentLoaded', eolInjectChrome);

/* Fallback loader for the shared data file.
   Normally this never runs: build-head.js inlines each page's own explanations
   as an EXPLAIN global (a few KB), so there is nothing to fetch. It stays for a
   page that has not been through the generator yet — without it such a page
   would silently lose its explanations. Fetching the whole file is a last
   resort: it is ~540 KB to serve a median 3 KB entry, which is why the block
   exists. Fetch also fails under file://, another reason the inline block is
   the real path. If the data arrives after the student is already on the
   results screen, re-render. */
document.addEventListener('DOMContentLoaded', function() {
  if (typeof fetch !== 'function') return;
  function reRenderIfOnSummary() {
    var lastId = 'step-' + (typeof TOTAL_STEPS !== 'undefined' ? TOTAL_STEPS : -1);
    var last = document.getElementById(lastId);
    if (last && last.classList.contains('active')) eolApplyExplanations();
  }
  if (typeof EXPLAIN === 'undefined' || !eolHasKeys(typeof EXPLAIN !== 'undefined' ? EXPLAIN : null)) {
    fetch('data/explanations.json')
      .then(function(r) { return r && r.ok ? r.json() : null; })
      .then(function(data) {
        if (!data) return;
        EOL_EXPLAIN_ALL = data;
        if (eolExplainForPage()) reRenderIfOnSummary();
      })
      .catch(function() {});
  }
  if (typeof UNIT !== 'undefined' && UNIT) {
    fetch('data/answer-keys/' + encodeURIComponent(UNIT) + '.json')
      .then(function(r) { return r && r.ok ? r.json() : null; })
      .then(function(data) {
        if (!data || !data.sections) return;
        EOL_ANSWER_KEY = data.sections;
        if (eolExplainForPage() === EOL_ANSWER_KEY) reRenderIfOnSummary();
      })
      .catch(function() {});
  }
});

/* ── Word bank next to a typed gap (phones) ──
   On a phone the word bank scrolls away, and the iPhone keyboard also pushes sticky headers out of view.
   So a compact copy sits directly under the question being answered. The original stays where it is. */
document.addEventListener('focusin', function(e) {
  var inp = e.target, GAPS = 'input[type="text"]';
  if (!inp.matches(GAPS) || !window.matchMedia('(max-width:640px)').matches) return;
  var step = inp.closest('.step'), bank = step && step.querySelector('.word-bank:not(.word-bank-near)');
  if (!bank || bank.contains(inp)) return;
  var block = inp;   // climb to the whole question: the largest box with no other question and no word bank in it
  while (block.parentNode !== step && !block.parentNode.contains(bank) &&
         (block === inp || /^(inline|contents)/.test(getComputedStyle(block).display) ||
          block.parentNode.querySelectorAll(GAPS).length === block.querySelectorAll(GAPS).length)) block = block.parentNode;
  var near = bank.cloneNode(true), old = document.querySelector('.word-bank-near');
  if (old) old.remove();
  near.classList.add('word-bank-near');
  near.setAttribute('aria-hidden', 'true');   // screen readers already have the original
  near.removeAttribute('id');
  near.querySelectorAll('[id]').forEach(function(x) { x.removeAttribute('id'); });
  block.after(near);
  eolCalm = { block: block, inp: inp };
  eolCalmScroll('instant');
  eolCalmWait(500);
});

// One calm movement: the question always goes to the top of the visible area, its words directly below.
// The iPhone also scrolls by itself while the keyboard opens. Never scroll during that (Shaun, 2027-01-01: the
// two movements added up and hid the gap). Wait until the screen is still, then correct only if something is hidden.
var eolCalm = null, eolCalmTimer;
function eolCalmScroll(behavior) {
  var v = window.visualViewport, top = v ? v.offsetTop : 0, gap = eolCalm.inp.getBoundingClientRect();
  var start = Math.max(eolCalm.block.getBoundingClientRect().top, gap.top - 220);   // a very long question: keep the gap in view
  window.scrollBy({ top: start - top - 8, behavior: behavior });
}
function eolCalmWait(ms) {
  clearTimeout(eolCalmTimer);
  eolCalmTimer = setTimeout(function() {
    var c = eolCalm, near = document.querySelector('.word-bank-near');
    if (!c || !near || document.activeElement !== c.inp) return;
    var v = window.visualViewport, top = v ? v.offsetTop : 0, bottom = top + (v ? v.height : innerHeight) - 66;   // 66: the iPhone's floating keyboard buttons
    if (c.block.getBoundingClientRect().top < top || near.getBoundingClientRect().bottom > bottom) {
      eolCalmScroll(window.matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth');
    }
    eolCalm = null;   // once per gap: after this the page moves only when the student moves it
  }, ms);
}
if (window.visualViewport) ['resize', 'scroll'].forEach(function(t) {
  visualViewport.addEventListener(t, function() { if (eolCalm) eolCalmWait(200); });
});
document.addEventListener('touchmove', function() { eolCalm = null; }, { passive: true });

/* ── Show the text next to the questions (access part 9e: nothing to remember) ──
   A long reading text scrolls away while the student answers, so they had to scroll up, reread and then find
   their question again. When the text is out of view, a "Show the text" button opens it in the upper half of the
   screen; the questions stay usable below. Nothing opens or moves by itself.
   ponytail: "the text" is every .reading-text in the step without answer fields, or the step before if this step
   asks about a text. Upgrade path: a data attribute on the page. */
document.addEventListener('DOMContentLoaded', function() {
  if (/practice-test/.test(typeof UNIT === 'undefined' ? '' : UNIT)) return;   // test conditions stay as they are
  var FIELDS = 'select,input:not([type=hidden]),textarea';
  function texts(step) {
    var all = step ? Array.prototype.filter.call(step.querySelectorAll('.reading-text'), function(t) {
      return !t.querySelector(FIELDS) && !t.closest('details,[hidden]') && !t.parentNode.closest('.reading-text');
    }) : [];
    return all.reduce(function(n, t) { return n + t.textContent.trim().split(/\s+/).length; }, 0) < 120 ? [] : all;
  }
  Array.prototype.forEach.call(document.querySelectorAll('.step'), function(step, i, steps) {
    if (!i) return;
    var fields = step.querySelectorAll(FIELDS), src = texts(step), own = src.length > 0;
    if (!fields.length) return;
    if (!own) {
      var sub = step.querySelector('.ex-subtitle');
      if (!sub || !/\b(text|article|dialogue|story|passage)\b/i.test(sub.textContent) || steps[i - 1].querySelector(FIELDS)) return;
      src = texts(steps[i - 1]);
      if (!src.length) return;
    } else if (!(src[src.length - 1].compareDocumentPosition(fields[fields.length - 1]) & Node.DOCUMENT_POSITION_FOLLOWING)) return;   // no question after the text

    var btn = document.createElement('button'), panel = document.createElement('div');
    btn.type = 'button'; btn.className = 'btn show-text-btn'; btn.textContent = 'Show the text'; btn.hidden = own;
    panel.className = 'show-text'; panel.hidden = true;
    panel.innerHTML = '<div class="show-text-bar"><strong>Text</strong><button type="button" class="btn btn-outline">Hide the text</button></div>'
      + '<div class="show-text-body" tabindex="0" role="region" aria-label="Text"></div>';
    step.appendChild(btn); step.appendChild(panel);
    var body = panel.lastChild, away = !own;
    function open(on) {
      if (on && !body.firstChild) src.forEach(function(t) {
        var c = t.cloneNode(true);
        c.removeAttribute('id'); c.removeAttribute('data-listen');
        Array.prototype.forEach.call(c.querySelectorAll('[id]'), function(x) { x.removeAttribute('id'); });
        body.appendChild(c);
      });
      var h = panel.offsetHeight;
      panel.hidden = !on; btn.hidden = on || !away;
      // What was at the top of the screen stays visible, directly under the panel; closing puts it back.
      window.scrollBy({ top: h - panel.offsetHeight, behavior: 'instant' });
      (on ? body : btn).focus({ preventScroll: true });
    }
    btn.onclick = function() { open(true); };
    panel.querySelector('button').onclick = function() { open(false); };
    panel.addEventListener('keydown', function(e) { if (e.key === 'Escape') open(false); });
    if (own) window.addEventListener('scroll', function() {
      var r = src[src.length - 1].getBoundingClientRect();
      away = r.height > 0 && r.bottom < window.innerHeight * 0.45;
      btn.hidden = !away || !panel.hidden;
    }, { passive: true });
  });
});
