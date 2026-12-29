/*
 * build-topic-pages.js — generate German SEO topic landing pages under themen/
 * from data/topics.json + data/exercises.json. Also writes sitemap.xml
 * (robots.txt and the per-section sitemaps come from build-sitemap-index.js). Output is plain static HTML (no runtime dependency).
 * Run: node scripts/build-topic-pages.js
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const S = require('./schema');
const { pageImages, NO_PROMOTE } = require('./page-image');
const { pageHash, datesFor } = require('./page-hash');
const BYLINE = 'Geschrieben und unterrichtet von <a href="https://englishonline.training/about/">Shaun Trezise</a> — TEFL-zertifizierter Englischlehrer in Berlin, 10+ Jahre Erfahrung.';
const ROOT = path.join(__dirname, '..');
const BASE = 'https://activities.englishonline.training';

const topics = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'topics.json'), 'utf8'));
const exercises = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'exercises.json'), 'utf8'));
// Read, never written here: build-lastmod.js owns the store and runs last.
// datesFor() gives the answer it will store, so the JSON-LD and the sitemap agree.
const LASTMOD = (() => {
  try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'lastmod.json'), 'utf8')); }
  catch (err) { return {}; }
})();

// Topics whose template H2s name the topic ("Passiv: Beispiele"); see that file.
const TOPIC_HEADINGS = require('./topic-headings');

// `named` on a pilot topic, `generic` everywhere else.
function topicHeading(t, generic, named) {
  return TOPIC_HEADINGS.has(t.slug) ? t.de.replace(/ \(.*/, '') + ': ' + named : generic;
}

function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

const YEAR_LABEL = { 7: 'Klasse 7', 8: 'Klasse 8', 9: 'Klasse 9', 10: 'Klasse 10', msa: 'MSA', abitur: 'Abitur', ielts: 'IELTS Academic', uni: 'Universität', it: 'IT English', business: 'Business English', grammar: 'Grammatik-Übungen', esl: 'ESL Grammar (English)', quiz: 'Quiz', level: 'Einstufungstest', other: 'Weitere' };
const YEAR_ORDER = [7, 8, 9, 10, 'msa', 'abitur', 'ielts', 'uni', 'it', 'business', 'grammar', 'esl', 'quiz', 'level', 'other'];

function exercisesForTopic(slug) {
  return exercises.filter(e => (e.topics || []).indexOf(slug) !== -1);
}

// The exercise count is the one number the lede and the meta description share.
// topics.json writes it as {count}; a topic with no tagged exercise fails the build
// instead of printing "0 kostenlose Übungen".
function topicCount(t) {
  const n = exercisesForTopic(t.slug).length;
  if (!n) throw new Error('themen/' + t.slug + '.html: no exercise is tagged to this topic (see TOPIC_OVERRIDES in build-exercise-data.js)');
  return n;
}
function topicDescription(t) {
  return (t.metaDescription || '').replace(/\{count\}/g, String(topicCount(t)));
}

function weiterUebenHtml(t) {
  const list = exercisesForTopic(t.slug);
  if (!list.length) return '';
  const byYear = {};
  list.forEach(e => { (byYear[e.year] = byYear[e.year] || []).push(e); });
  let html = '<section class="card"><h2>' + esc(topicHeading(t, 'Weiterüben — alle Übungen zum Thema', 'alle Übungen zum Weiterüben')) + '</h2>';
  YEAR_ORDER.forEach(y => {
    const items = byYear[y];
    if (!items) return;
    html += '<h3 class="wy-year">' + esc(YEAR_LABEL[y] || y) + '</h3><ul class="wy-list">';
    items.forEach(e => {
      html += '<li><a href="../' + esc(e.file) + '">' + esc(e.title) + '</a>'
            + (e.blurb ? '<span class="wy-blurb">' + esc(e.blurb) + '</span>' : '') + '</li>';
    });
    html += '</ul>';
  });
  html += '</section>';
  return html;
}

// Tags out, repeated until stable; esc() then escapes whatever is left for the attribute.
function plainText(s) {
  let prev, out = String(s == null ? '' : s);
  do { prev = out; out = out.replace(/<[^<>]*>/g, ''); } while (out !== prev);
  return out;
}

function practiceItemsHtml(items) {
  let rows = '';
  items.forEach(it => {
    const opts = it.options.map(o => '<option value="' + esc(o) + '">' + esc(o) + '</option>').join('');
    // Without a name a screen reader announces only "combo box". The question,
    // with the gap shown as "…", tells the student which sentence this is.
    const label = 'Antwort wählen: ' + plainText(it.q).replace('___', '…');
    const sel = '<select class="pw-sel" aria-label="' + esc(label) + '"><option value="">…</option>' + opts + '</select>';
    const q = esc(it.q);
    // A question without a ___ used to render with no <select> at all: its
    // options were dropped silently, pwCheck skipped it (`if(!sel)return`) so it
    // never counted toward the score, and its data-why was never shown — a
    // question the student could look at but not answer. 14 items across seven
    // topic pages were live in that state, all of them judgement prompts
    // ("✗ oder ✓? …", "Choose the correct sentence.") that read perfectly well
    // with the control at the end. Append it rather than drop it, so authoring
    // an item without a gap can never silently lose content again.
    const body = q.indexOf('___') !== -1 ? q.replace('___', sel) : q + ' ' + sel;
    rows += '<div class="pw-item" data-answer="' + esc(it.answer) + '" data-why="' + esc(it.why) + '">'
      + '<div class="pw-q">' + body + '</div>'
      + '<div class="pw-fb"></div></div>';
  });
  return rows;
}

function practiceHtml(t) {
  // Preferred: several graded sets. Falls back to a single flat list.
  const groups = (t.practiceGroups && t.practiceGroups.length)
    ? t.practiceGroups
    : ((t.practice && t.practice.length)
        ? [{ title: 'Schnell üben', intro: 'Wähle für jede Lücke die richtige Form und klicke auf <em>Prüfen</em>.', items: t.practice }]
        : []);
  if (!groups.length) return '';
  let html = '';
  groups.forEach(g => {
    if (!g.items || !g.items.length) return;
    html += '<section class="card pw-widget"' + (g.id ? ' id="' + esc(g.id) + '"' : '') + '><h2>' + esc(g.title || topicHeading(t, 'Übung', 'Übung')) + '</h2>'
      + '<p class="pw-intro">' + (g.intro || 'Wähle für jede Lücke die richtige Form und klicke auf <em>Prüfen</em>.') + '</p>'
      + practiceItemsHtml(g.items)
      + '<button type="button" class="btn" onclick="pwCheck(this)">Prüfen</button>'
      + '<div class="pw-score"></div></section>';
  });
  return html;
}

/**
 * The slugs a topic links to under "Verwandte Themen".
 *
 * `related` is authored one way round, so a newly added topic points at its
 * neighbours and nothing points back. Five of the six topics added on
 * 2026-09-05 had zero inbound links from sibling pages as a result, leaving
 * themen/index.html as their only one — which is what Search Console reported
 * as "Referring page: None detected" on themen/past-progressive.html.
 *
 * Union the authored list with the inbound ones, so every relationship is a
 * link in both directions. Authored entries stay first, so the page's own
 * editorial ordering still leads. Deliberately uncapped: a cap would stop the
 * most-referenced topics (present-tenses is named by nine others) from linking
 * out to the newest ones, which is exactly the link the new pages need.
 */
function relatedSlugs(t) {
  const out = (t.related || []).slice();
  topics.forEach(o => {
    if (o.slug !== t.slug && (o.related || []).includes(t.slug) && out.indexOf(o.slug) === -1) {
      out.push(o.slug);
    }
  });
  return out;
}

function relatedHtml(t) {
  const rel = relatedSlugs(t).map(s => topics.find(x => x.slug === s)).filter(Boolean);
  if (!rel.length) return '';
  let html = '<section class="card"><h2>' + esc(topicHeading(t, 'Verwandte Themen', 'verwandte Themen')) + '</h2><ul class="rel-list">';
  rel.forEach(r => { html += '<li><a href="' + esc(r.slug) + '.html">' + esc(r.de) + '</a></li>'; });
  html += '</ul></section>';
  return html;
}

function contentHtml(t) {
  const hasContent = t.intro || (t.rules && t.rules.length);
  if (!hasContent) {
    return '<section class="card">\n<!-- CONTENT: needs Shaun — Erklärungstext (~200–300 Wörter), Regeln und Beispiele für „' + esc(t.de) + '“ hier ergänzen. -->\n'
      + '<p class="todo-note">Die ausführliche Erklärung zu diesem Thema wird gerade erstellt. '
      + 'Unten findest du bereits alle passenden Übungen.</p></section>';
  }
  let html = '';
  if (t.intro) html += '<section class="card"><h2>' + esc(t.introH2 || (t.de.replace(/ \(.*/, '') + ' – kurz erklärt')) + '</h2><p>' + t.intro + '</p></section>';
  if (t.rules && t.rules.length) {
    html += '<section class="card rules-box"><h2>' + esc(t.rulesH2 || topicHeading(t, 'Die wichtigsten Regeln', 'die wichtigsten Regeln')) + '</h2><ul class="rules">';
    t.rules.forEach(r => html += '<li>' + r + '</li>');
    html += '</ul></section>';
  }
  if (t.examples && t.examples.length) {
    html += '<section class="card"><h2>' + esc(t.examplesH2 || topicHeading(t, 'Beispiele', 'Beispiele')) + '</h2><ul class="examples">';
    t.examples.forEach(e => html += '<li>' + e + '</li>');
    html += '</ul></section>';
  }
  // Extra explanation sections: { h2, body?, list?, listClass?, table?: { head[], rows[][] } }
  if (t.sections && t.sections.length) {
    t.sections.forEach(sec => {
      html += '<section class="card' + (sec.highlight ? ' rules-box' : '') + '"><h2>' + esc(sec.h2) + '</h2>';
      if (sec.body) html += '<p>' + sec.body + '</p>';
      if (sec.figure) html += '<figure class="topic-fig"><img src="' + esc(sec.figure.src) + '" width="' + sec.figure.width + '" height="' + sec.figure.height
        + '" alt="' + esc(sec.figure.alt) + '" loading="lazy" decoding="async"><figcaption>' + sec.figure.caption + '</figcaption></figure>';
      if (sec.list && sec.list.length) {
        html += '<ul class="' + (sec.listClass || 'rules') + '">';
        sec.list.forEach(li => html += '<li>' + li + '</li>');
        html += '</ul>';
      }
      if (sec.table) {
        html += '<div class="topic-table-wrap"><table class="topic-table"><thead><tr>'
          + sec.table.head.map(h => '<th>' + esc(h) + '</th>').join('') + '</tr></thead><tbody>'
          + sec.table.rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('')
          + '</tbody></table></div>';
      }
      html += '</section>';
    });
  }
  return html;
}

function faqHtml(t) {
  if (!t.faq || !t.faq.length) return '';
  let html = '<section class="card faq-box"><h2>' + esc(topicHeading(t, 'Häufige Fragen', 'häufige Fragen')) + '</h2><dl class="faq">';
  t.faq.forEach(f => {
    html += '<dt>' + esc(f.q) + '</dt><dd>' + f.a + '</dd>';
  });
  html += '</dl></section>';
  return html;
}

function stripTags(x) {
  let s = String(x == null ? '' : x), prev;
  do { prev = s; s = s.replace(/<[^>]*>/g, ''); } while (s !== prev);   // until no tag is left, nested ones included
  return s;
}

function faqJsonLd(t) {
  if (!t.faq || !t.faq.length) return '';
  const obj = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': t.faq.map(f => ({
      '@type': 'Question',
      'name': stripTags(f.q),
      'acceptedAnswer': { '@type': 'Answer', 'text': stripTags(f.a) }
    }))
  };
  return '<script type="application/ld+json">' + JSON.stringify(obj) + '</script>\n';
}

// Titles and headings render as "Deutsch (English)". That English gloss only earns
// its place when it actually differs from the German label. Several topics use the
// English grammar term as their German label too — "Present Perfect", "Past Perfect",
// "Simple Past", "Present Tenses" — which produced "Present Perfect (Present Perfect)"
// in the <title>, <h1>, og:title and JSON-LD name. And if-saetze carries its own
// parenthetical ("If-Sätze (Conditionals)"), which produced two in a row.
function topicLabel(t) {
  const de = String(t.de || '').trim();
  const en = String(t.en || '').trim();
  if (!en) return de;
  if (de.toLowerCase() === en.toLowerCase()) return de;  // same term, maybe different case
  if (de.indexOf('(') !== -1) return de;                 // de already glosses itself
  return de + ' (' + en + ')';
}

function topicTitle(t) {
  // An authored seoTitle wins: Bing/Search Console data showed the generated
  // "Deutsch (English) — Übungen & Erklärung" missing the words people search for.
  if (t.seoTitle) return t.seoTitle;
  const label = topicLabel(t);
  const full = label + ' — Übungen & Erklärung';
  if (full.length <= 60) return full;
  return label + ' — Übungen';
}

// The English sub-label on a themen/index.html card, or '' when it would just
// repeat the German one.
function topicSubLabel(t) {
  const de = String(t.de || '').trim();
  const en = String(t.en || '').trim();
  if (!en || de.toLowerCase() === en.toLowerCase()) return '';
  return en;
}

/**
 * The topic page's LearningResource.
 *
 * build-head.js deliberately emits no schema for themen/ pages — this is the one
 * that describes them. The author/publisher/provider @ids come from
 * scripts/schema.js so these pages hang off the same Person and Organization as
 * the rest of the site rather than naming a second, unconnected organisation.
 */
function jsonLd(t, url, dates) {
  const obj = {
    '@context': 'https://schema.org',
    '@graph': [
      S.orgStub(),
      S.personStub(),
      {
        '@type': 'LearningResource',
        '@id': url + '#resource',
        'name': topicLabel(t) + ' — Erklärung und kostenlose Übungen',
        'description': topicDescription(t),
        'inLanguage': 'de',
        'isAccessibleForFree': true,
        'learningResourceType': ['Erklärung', 'Übung'],
        'educationalUse': 'practice',
        'teaches': t.en,
        'url': url,
        'author': { '@id': S.PERSON_ID },
        'publisher': { '@id': S.ORG_ID },
        'provider': { '@id': S.ORG_ID },
      },
    ],
  };
  // From data/lastmod.json via page-hash.js: the same dates the sitemap carries.
  const node = obj['@graph'][2];
  if (dates && dates.p) node.datePublished = dates.p;
  if (dates && dates.d) node.dateModified = dates.d;
  // Marked so page-hash.js leaves it out of the hash: a hash that covered the
  // date would change every time the date did.
  return '<!-- TOPICLD:START -->\n<script type="application/ld+json">' + JSON.stringify(obj) + '</script>\n<!-- TOPICLD:END -->';
}

function pageHtml(t, dates) {
  const url = BASE + '/themen/' + t.slug + '.html';
  const h1 = topicLabel(t) + ' — Erklärung und kostenlose Übungen';
  const count = topicCount(t);
  return '<!DOCTYPE html>\n<html lang="de">\n<head>\n'
    + '<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n'
    + '<title>' + esc(topicTitle(t)) + '</title>\n'
    + '<meta name="description" content="' + esc(topicDescription(t)) + '">\n'
    + '<link rel="canonical" href="' + url + '">\n'
    // No og: tags here: build-head.js deletes them and writes its own set from
    // <title>, the description and the canonical. Leaving them out also keeps
    // this render identical to the finished page outside the generated blocks,
    // which is what lets the date below be computed before build-head runs.
    + jsonLd(t, url, dates) + '\n'
    + faqJsonLd(t)
    + '<link rel="stylesheet" href="themen.css">\n</head>\n<body>\n'
    + '<header class="th-header"><div class="th-inner">'
    + '<a class="th-logo" href="https://englishonline.training">englishonline.training</a>'
    + '<a class="th-back" href="../activities.html">Alle Übungen →</a></div></header>\n'
    + '<main id="main" class="wrap">\n'
    + '<nav class="crumbs"><a href="../activities.html">Übungen</a> › <span>Grammatik</span> › ' + esc(t.de) + '</nav>\n'
    + '<h1>' + esc(h1) + '</h1>\n'
    + '<p class="lede">Erklärung, Beispiele und <strong>' + count + ' kostenlose Übungen</strong> zum Thema '
    + esc(t.de) + ' — ohne Anmeldung, direkt im Browser.</p>\n'
    + contentHtml(t)
    + practiceHtml(t)
    + faqHtml(t)
    + weiterUebenHtml(t)
    + relatedHtml(t)
    + '<footer class="th-footer">© EnglishOnline.Training · '
    + '<a href="https://englishonline.training/impressum/">Impressum</a> · '
    + '<a href="https://englishonline.training/privacy-policy/">Datenschutz</a>'
    + '<br>' + BYLINE + '</footer>\n'
    + '</main>\n'
    + '<script>\n' + PW_JS + '\n</script>\n</body>\n</html>\n';
}

const PW_JS = `function pwCheck(btn){var root=(btn&&btn.closest)?btn.closest('.pw-widget'):document;var items=root.querySelectorAll('.pw-item');var ok=0,tot=0;items.forEach(function(it){var sel=it.querySelector('.pw-sel');var fb=it.querySelector('.pw-fb');if(!sel)return;tot++;var v=sel.value;var ans=it.getAttribute('data-answer');sel.classList.remove('pw-right','pw-wrong');if(v===ans){sel.classList.add('pw-right');ok++;fb.textContent='';fb.className='pw-fb';}else{sel.classList.add('pw-wrong');fb.textContent=(v?'':'')+it.getAttribute('data-why');fb.className='pw-fb show';}});var sc=root.querySelector('.pw-score');if(sc)sc.textContent=ok+' / '+tot+' richtig';}`;

// ---- CSS (written once to themen/themen.css) ----
const THEMEN_CSS = `*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{--blue:#1a3a5c;--gold:#c9a227;--gold-lt:#f5e6b0;--teal:#2b7a78;--red:#c0392b;--green:#27ae60;--bg:#f7f9fc;--card:#fff;--text:#1d2b3a;--muted:#6b7a8d;--border:#dce3ec;--radius:12px;--shadow:0 2px 16px rgba(26,58,92,.1);--font:'Segoe UI',system-ui,sans-serif}
body{font-family:var(--font);background:var(--bg);color:var(--text);line-height:1.6;padding-bottom:3rem}
.th-header{background:var(--blue);color:#fff;position:sticky;top:0;z-index:50;box-shadow:0 2px 8px rgba(0,0,0,.2)}
.th-inner{max-width:820px;margin:0 auto;display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.75rem 1.25rem}
.th-logo{color:var(--gold);font-weight:700;font-size:.85rem;text-decoration:none}
.th-back{color:#fff;opacity:.85;font-size:.8rem;text-decoration:none}
.wrap{max-width:820px;margin:0 auto;padding:1.5rem 1rem 0}
.crumbs{font-size:.8rem;color:var(--muted);margin-bottom:.9rem}
.crumbs a{color:var(--teal);text-decoration:none}
h1{color:var(--blue);font-size:1.6rem;line-height:1.25;margin-bottom:.5rem}
.lede{color:var(--muted);font-size:1rem;margin-bottom:1.5rem}
.card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);box-shadow:var(--shadow);padding:1.2rem 1.4rem;margin-bottom:1.25rem}
.card h2{color:var(--blue);font-size:1.15rem;margin-bottom:.7rem}
.card p{margin-bottom:.4rem}
.rules-box{background:#eef4fb;border-left:4px solid var(--teal)}
.topic-fig{margin:.6rem 0 1rem}.topic-fig img{display:block;width:100%;max-width:640px;height:auto;margin:0 auto;border-radius:8px}.topic-fig figcaption{font-size:.8rem;color:var(--muted);margin-top:.4rem;text-align:center}
.topic-table-wrap{overflow-x:auto}
.topic-table{width:100%;border-collapse:collapse;font-size:.92rem}
.topic-table th,.topic-table td{text-align:left;padding:.45rem .6rem;border-bottom:1px solid var(--border);vertical-align:top}
.topic-table th{color:var(--blue);background:#eef4fb}
.rules,.examples{list-style:none}
.rules li,.examples li{padding:.4rem 0 .4rem 1.4rem;position:relative;border-top:1px dashed var(--border)}
.rules li:first-child,.examples li:first-child{border-top:none}
.rules li::before{content:"▸";position:absolute;left:.1rem;color:var(--gold);font-weight:700}
.examples li::before{content:"›";position:absolute;left:.2rem;color:var(--teal);font-weight:700}
.todo-note{color:var(--muted);font-style:italic}
.pw-widget .pw-intro{font-size:.9rem;color:var(--muted);margin-bottom:.9rem}
.pw-item{padding:.6rem 0;border-top:1px solid var(--border)}
.pw-item:first-of-type{border-top:none}
.pw-q{font-size:.98rem;line-height:2.1}
.pw-sel{font-family:inherit;font-size:.95rem;padding:.2rem .4rem;border:1.5px solid var(--border);border-radius:6px;background:#fff;margin:0 .2rem;max-width:100%}
.pw-sel.pw-right{border-color:var(--green);background:#eafaf0}
.pw-sel.pw-wrong{border-color:var(--red);background:#fdeeec}
.pw-fb{display:none;font-size:.85rem;color:var(--muted);margin-top:.25rem}
.pw-fb.show{display:block}
.btn{display:inline-block;background:var(--gold);color:var(--blue);font-weight:700;border:none;border-radius:8px;padding:.6rem 1.4rem;font-size:.95rem;font-family:inherit;cursor:pointer;margin-top:.9rem}
.pw-score{margin-top:.7rem;font-weight:700;color:var(--blue)}
.wy-year{color:var(--blue);font-size:.95rem;margin:.9rem 0 .3rem}
.wy-list{list-style:none}
.wy-list li{padding:.4rem 0;border-top:1px dashed var(--border)}
.wy-list li:first-child{border-top:none}
.wy-list a{color:var(--teal);font-weight:600;text-decoration:none}
.wy-blurb{display:block;font-size:.78rem;color:var(--muted)}
.rel-list{list-style:none;display:flex;flex-wrap:wrap;gap:.5rem}
.rel-list a{display:inline-block;background:var(--gold-lt);color:var(--blue);padding:.35rem .8rem;border-radius:20px;text-decoration:none;font-size:.85rem;font-weight:600}
.faq dt{color:var(--blue);font-weight:700;margin-top:.9rem}
.faq dt:first-child{margin-top:0}
.faq dd{margin:.2rem 0 .5rem;padding-bottom:.5rem;border-bottom:1px dashed var(--border)}
.faq dd:last-child{border-bottom:none}
.th-footer{text-align:center;font-size:.75rem;color:var(--muted);padding:1.5rem 0 0}
.th-footer a{color:var(--teal)}
.ti-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:.9rem}
.ti-card{display:flex;flex-direction:column;gap:.15rem;background:var(--card);border:1px solid var(--border);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem 1.15rem;text-decoration:none;transition:transform .12s,box-shadow .12s}
.ti-card:hover{transform:translateY(-2px);box-shadow:0 4px 20px rgba(26,58,92,.16)}
.ti-de{color:var(--blue);font-weight:700;font-size:1rem}
.ti-en{color:var(--muted);font-size:.8rem}
.ti-count{color:var(--teal);font-size:.78rem;font-weight:600;margin-top:.3rem}`;

// ---- write pages ----
const outDir = path.join(ROOT, 'themen');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'themen.css'), THEMEN_CSS);
let written = 0;
topics.forEach(t => {
  // The hash ignores the dated JSON-LD block, so hash a dateless render first.
  // build-head.js adds only blocks page-hash.js strips, so this is the hash
  // build-lastmod.js will take of the finished file.
  const rel = 'themen/' + t.slug + '.html';
  const dates = datesFor(LASTMOD[rel], pageHash(pageHtml(t, null)));
  fs.writeFileSync(path.join(outDir, t.slug + '.html'), pageHtml(t, dates));
  written++;
});

// ---- topic index page (themen/index.html) ----

/**
 * The topic index page's schema: CollectionPage + ItemList of every topic page.
 * build-head.js skips themen/ entirely (see jsonLd() above), so this is the only
 * place this page's structured data is emitted. Reuses S.hubPage() — the same
 * helper activities.html and the exam hubs use — rather than a bespoke node, and
 * no `Course`: this is a topic browser, not a curriculum, matching the existing
 * rule that Course is reserved for the exam hubs and the grammar hub.
 */
function indexJsonLd(url, title, desc) {
  const items = topics.map(t => ({ name: topicLabel(t), file: 'themen/' + t.slug + '.html' }));
  // hubPage()'s CollectionPage references WEBSITE_ID via isPartOf — build-head.js
  // normally defines that on every page it processes, but it skips themen/*
  // entirely, so this page's own graph has to carry the full node itself.
  const nodes = [S.orgStub(), S.personStub(), S.websiteNode(), ...S.hubPage('themen/index.html', { title, desc, canonical: url, lang: 'de' }, items)];
  return S.serialise(nodes);
}

function indexHtml() {
  const url = BASE + '/themen/';
  const title = 'Englische Grammatik — Themen & kostenlose Übungen';
  const desc = 'Englische Grammatik nach Thema üben: Passiv, if-Sätze, Relativsätze, Zeiten und mehr — mit Erklärung und kostenlosen Übungen.';
  const cards = topics.map(t => {
    const n = exercisesForTopic(t.slug).length;
    return '<a class="ti-card" href="' + esc(t.slug) + '.html"><span class="ti-de">' + esc(t.de) + '</span>'
      + (topicSubLabel(t) ? '<span class="ti-en">' + esc(topicSubLabel(t)) + '</span>' : '')
      + '<span class="ti-count">' + n + ' Übung' + (n === 1 ? '' : 'en') + '</span></a>';
  }).join('');
  return '<!DOCTYPE html>\n<html lang="de">\n<head>\n<meta charset="UTF-8">\n'
    + '<meta name="viewport" content="width=device-width, initial-scale=1.0">\n'
    + '<title>' + esc(title) + '</title>\n'
    + '<meta name="description" content="' + esc(desc) + '">\n'
    + '<link rel="canonical" href="' + url + '">\n'
    + '<meta property="og:locale" content="de_DE">\n'
    + indexJsonLd(url, title, desc) + '\n'
    + '<link rel="stylesheet" href="themen.css">\n</head>\n<body>\n'
    + '<header class="th-header"><div class="th-inner">'
    + '<a class="th-logo" href="https://englishonline.training">englishonline.training</a>'
    + '<a class="th-back" href="../activities.html">Alle Übungen →</a></div></header>\n'
    + '<main class="wrap">\n<nav class="crumbs"><a href="../activities.html">Übungen</a> › Grammatik-Themen</nav>\n'
    + '<h1>Englische Grammatik nach Thema üben</h1>\n'
    + '<p class="lede">Wähle ein Grammatikthema — jede Seite erklärt die Regeln und verlinkt alle passenden kostenlosen Übungen.</p>\n'
    + '<div class="ti-grid">' + cards + '</div>\n'
    + '<footer class="th-footer">© EnglishOnline.Training · '
    + '<a href="https://englishonline.training/impressum/">Impressum</a> · '
    + '<a href="https://englishonline.training/privacy-policy/">Datenschutz</a>'
    + '<br>' + BYLINE + '</footer>\n'
    + '</main>\n</body>\n</html>\n';
}
fs.writeFileSync(path.join(outDir, 'index.html'), indexHtml());

// ---- sitemap.xml ----
const urls = [];
// The root landing page is served by index.html but is indexed — and canonicalised
// in index.html itself — as the bare "/" URL, so the sitemap must declare "/" too.
// Listing it as "/index.html" split the homepage across two URLs.
urls.push(BASE + '/');
urls.push(BASE + '/activities.html');
fs.readdirSync(ROOT).filter(f => /activities\.html$/.test(f)).forEach(f => urls.push(BASE + '/' + f));
// Pages in data/noindex.json stay live for students but carry noindex (set by
// build-head.js), so they must not be in the sitemap: a sitemap URL says "index
// this", the meta tag says "don't". The gr-* pages used to be dropped here by
// filename prefix; the list now covers them and the other excluded pages.
const NOINDEX = require('./noindex').loadNoindex();
exercises.filter(e => !NOINDEX.has(e.file)).forEach(e => urls.push(BASE + '/' + e.file));

// Standalone public pages that don't load exercise.js and aren't *-activities.html
// hubs, so the exercises.json scan in build-exercise-data.js never sees them.
// Deliberately NOT included: private/session-bound pages not meant for public
// search discovery — year-7-class-wall.html (live in-class real-time tool),
// 9g-class-test-9ab.html (graded test for one specific class), uni-writing-task.html
// and uni-pm-vocabulary.html (timed, invigilated exams for enrolled students).
const EXTRA_PUBLIC_PAGES = [
  'vocab-games.html',
  'business.html',
  // German landing pages for the four Abitur task types. Not *-activities.html
  // hubs and none load exercise.js, so neither loop above would find them.
  'abitur-mediation.html',
  'abitur-text-analysis.html',
  'abitur-argumentative-writing.html',
  'abitur-writing-summaries.html',
  // German hub page for the 2027 Berlin/Brandenburg Prüfungsschwerpunkte —
  // links all 16 Abitur packs by theme. Same architecture as the task-type
  // landing pages above (no exercise.js, not a *-activities.html hub).
  'abitur-englisch-2027.html',
  // German explainer for the revised KMK Operatoren list valid from the 2027
  // exam year — same no-exercise.js landing architecture as the pages above.
  'abitur-operatoren.html',
  // German MSA 2027 page (dates, exam format, links into the msa-c-* units) —
  // same architecture; the generic exercise loop only sees exercise.js pages.
  'msa-englisch-2027.html',
  'ielts-vocabulary-glossary.html',
  // English glossary landing page for the 2023 property-management PDF, the
  // top-clicked URL on the main site in Search Console (docs/gsc-review-2026-10-06.md).
  'property-management-vocabulary.html',
  // Glossary landing pages for the 2023 commercial-real-estate and ESG PDFs (same architecture).
  'commercial-real-estate-vocabulary.html',
  'esg-vocabulary.html',
  'project-management-vocabulary.html',
  // Landing page for the 2023 useful-phrases PDF (ranks on its own in Search Console; same architecture).
  'useful-phrases-for-business-emails.html',
  // uni-presentation-task.html used to be listed here. It is now carried in
  // data/exercises.json via the STANDALONE map in build-exercise-data.js, so the
  // exercises loop above emits it and a second entry here would be redundant.
  'klasse7-mini.html',
  'lead-abitur-textanalyse.html',
  'lead-business-email-phrasebank.html',
  'lead-msa-checkliste.html',
  'lead-story-structures.html',
  'lead-teachers-three-tasks.html',
  // Printable teacher handouts: standalone pages, no exercise.js.
  'handout-if-clauses-polite-requests.html',
];
EXTRA_PUBLIC_PAGES.forEach(f => { if (!NOINDEX.has(f) && fs.existsSync(path.join(ROOT, f))) urls.push(BASE + '/' + f); });

urls.push(BASE + '/themen/');
topics.forEach(t => urls.push(BASE + '/themen/' + t.slug + '.html'));
const uniq = Array.from(new Set(urls));

function urlToFile(u) {
  const rel = u.replace(BASE, '').replace(/^\//, '');
  if (rel === '' || rel === '/') return 'index.html';
  if (rel === 'themen/') return 'themen/index.html';
  return rel;
}

function gitLastmod(file) {
  try {
    const out = execFileSync('git', ['log', '--format=%aI', '-1', '--', file], { cwd: ROOT, encoding: 'utf8', stdio: ['pipe','pipe','pipe'] }).trim();
    return out ? out.slice(0, 10) : '';
  } catch { return ''; }
}

// <image:image> for each content <img> on the page, so image search finds the page's real pictures.
function sitemapImages(f) {
  if (!/\.html$/.test(f) || NO_PROMOTE.has(f) || !fs.existsSync(path.join(ROOT, f))) return '';
  return pageImages(fs.readFileSync(path.join(ROOT, f), 'utf8'))
    .map(i => '<image:image><image:loc>' + BASE + '/' + i.src + '</image:loc></image:image>').join('');
}

const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'
  + uniq.map(u => {
    const f = urlToFile(u);
    const mod = gitLastmod(f);
    return '  <url><loc>' + u + '</loc>' + (mod ? '<lastmod>' + mod + '</lastmod>' : '') + sitemapImages(f) + '</url>';
  }).join('\n') + '\n</urlset>\n';
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemap);

console.log('Wrote', written, 'topic pages to themen/ + themen.css');
console.log('Wrote sitemap.xml (' + uniq.length + ' urls)');
