#!/usr/bin/env node
/**
 * build-head.js — normalise the <head> (and the no-JS fallback) of every page.
 *
 * Every page in this repo is hand-written or generated from a different script,
 * so the <head> drifted: no favicon anywhere, theme-color on 14 of 222 pages,
 * Open Graph tags on 10, and nothing at all telling a phone browser which colour
 * scheme we support or that we honour the OS text-size setting. This script owns
 * that shared block so it is identical everywhere and self-correcting.
 *
 * What it manages, per page:
 *   - a HEAD:START/HEAD:END block just before </head> containing
 *     colour-scheme + theme-color, the OS text-scaling opt-in, the icon set,
 *     the web manifest, and Open Graph / Twitter tags derived from the page's
 *     own <title>, <meta description> and <link rel=canonical>;
 *   - a NOSCRIPT:START/NOSCRIPT:END banner right after <body> on pages whose
 *     content is hidden until JavaScript runs (they render blank otherwise);
 *   - a JSON-LD graph inside the HEAD block (scripts/schema.js builds the nodes);
 *   - an OVERVIEW:START/OVERVIEW:END "Auf einen Blick / At a glance" box on the
 *     welcome screen of every exercise page;
 *   - a COUNT:START/COUNT:END line under a hub page's subtitle stating how
 *     many exercises that hub lists, counted from data/exercises.json
 *   - an EXPLAIN:START/EXPLAIN:END block before </body> carrying THIS page's
 *     answer explanations, so exercise.js no longer downloads all of them.
 *
 * The last two are here rather than in a generator of their own because this
 * script already runs last, is idempotent, and already parses the title,
 * description, canonical and lang each of them needs. A separate node would only
 * add another `outputs: ['*.html']` barrier to declare.
 *
 * It only ever rewrites its own blocks plus the duplicate tags it supersedes, so
 * it is idempotent and safe to re-run. It must run LAST in the generator chain
 * (after build-hub / build-topic-pages / build-review-pages), because those
 * scripts rewrite whole files and would drop the block.
 *
 * Run: node scripts/build-head.js  [--check]
 *   --check  exit 1 if anything would change (used to verify a clean tree)
 */

const fs = require('fs');
const path = require('path');
const S = require('./schema');
const { pageCard } = require('./page-image');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://activities.englishonline.training';
const THEME = '#1a3a5c';
// Google Tag Manager loads only after opt-in: consent.js shows the banner and
// injects GTM-5HXNNPCS once the visitor accepts (TTDSG §25). It used to load
// unconditionally from an inline snippet here, plus a <noscript> iframe after
// <body> that reached Google with no way to ask; both are gone. The GTM block
// name stays in page-hash.js's GENERATED_BLOCKS so old copies are stripped.
const CHECK = process.argv.includes('--check');

const { unitOf } = require('./extract-graded');
const { GENERATED_BLOCKS, pageHash, datesFor } = require('./page-hash');
const NOINDEX = require('./noindex').loadNoindex();
const TK = require('./title-keyword');
const { classAttr } = require('./html-class');
const { sectionFor } = require('./build-sitemap-index');

const explanations = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/explanations.json'), 'utf8'));
const VIDEOS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/videos.json'), 'utf8'));
const exercises = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/exercises.json'), 'utf8'));
// Read, never written here: build-lastmod.js owns the store and runs after this.
// datesFor() gives the answer it will store, so the JSON-LD and the sitemap agree.
const LASTMOD = (() => {
  try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'data/lastmod.json'), 'utf8')); }
  catch (err) { return {}; }
})();
// build-lastmod.js only dates sitemap URLs. A page outside the sitemap (the
// noindex list) gets no stored date, so printing one would mean printing today
// on every build. Root-level pages only: themen/ carries its own JSON-LD.
const IN_SITEMAP = new Set(
  Array.from(fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8').matchAll(/<loc>[^<]*\/([^/<]+\.html)<\/loc>/g), (m) => m[1])
);
const topics = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/topics.json'), 'utf8'));
const EX_BY_FILE = Object.fromEntries(exercises.map((e) => [e.file.toLowerCase(), e]));
const TOPIC_BY_SLUG = Object.fromEntries(topics.map((t) => [t.slug, t]));

// Reverse index for the Related Exercises block: topic slug -> exercises tagged with it.
const TOPIC_EX = {};
exercises.forEach((e) => (e.topics || []).forEach((t) => (TOPIC_EX[t] = TOPIC_EX[t] || []).push(e)));

// Pages that render blank without JavaScript: everything on the shared framework
// (.step is display:none until showStep runs) plus the standalone interactive
// pages, which hide .screen / .exercise / .game-panel the same way.
const HIDDEN_RULE = /\.(?:step|screen|exercise|game-panel)\b[^{}]*\{([^{}]*)\}/g;

/**
 * Does this page hide its content until JavaScript runs?
 *
 * Matching the declaration inside the rule in one pass needs `[^{}]*display:`,
 * where the star and the literal can both match the same characters — the
 * ambiguity that makes a regex backtrack quadratically on hostile input. So the
 * rule body is captured with an unambiguous pattern and tested on its own.
 */
function rendersBlankWithoutJs(html) {
  HIDDEN_RULE.lastIndex = 0;
  let m;
  while ((m = HIDDEN_RULE.exec(html)) !== null) {
    if (/display:[ \t]*none/.test(m[1])) return true;
  }
  return false;
}

function esc(s) {
  return String(s).replace(/&(?![a-zA-Z#0-9]+;)/g, '&amp;').replace(/"/g, '&quot;');
}

/**
 * Escape for text content rather than an attribute value: `<` must go, but a
 * double quote is ordinary punctuation here and turning it into &quot; would
 * only make the source harder to read.
 */
function escText(s) {
  return String(s).replace(/&(?![a-zA-Z#0-9]+;)/g, '&amp;').replace(/</g, '&lt;');
}

function firstMatch(html, re, group = 1) {
  const m = html.match(re);
  return m ? m[group].trim() : '';
}

/** Tags this script owns — stripped wherever they appear so we never duplicate. */
const SUPERSEDED = [
  /[ \t]*<meta\s+name=["'](?:theme-color|color-scheme|text-scale|twitter:[a-z:]+)["'][^>]*>[ \t]*\r?\n?/gi,
  /[ \t]*<meta\s+(?:property|name)=["']og:[a-z:_]+["'][^>]*>[ \t]*\r?\n?/gi,
  /[ \t]*<link\s+rel=["'](?:icon|shortcut icon|apple-touch-icon|manifest)["'][^>]*>[ \t]*\r?\n?/gi,
];

// --- skip link + main landmark (for pages not served by exercise.js) --------
// exercise.js already injects a skip link and marks the active .step as the main
// landmark on the 167 framework pages. The rest — Abitur packs, lead magnets, the
// standalone uni tasks, the themen/ topic pages — had neither, so a keyboard user
// had to tab through the whole header on every visit.
// Same look as the one exercise.js injects on framework pages, so the site has
// one skip link, not two designs.
const SKIP_STYLE = `<style id="eol-skip-style">.eol-skip{position:absolute;left:.5rem;top:-3rem;z-index:1000;` +
  `background:var(--gold,#c9a227);color:#1a1a1a;font-weight:700;padding:.5rem 1rem;border-radius:8px;` +
  `text-decoration:none;transition:top .2s;font-family:'Segoe UI',system-ui,sans-serif}` +
  `.eol-skip:focus{top:.5rem}@media(prefers-reduced-motion:reduce){.eol-skip{transition:none}}</style>`;

// Header, breadcrumb and footer links are 15–16px tall on a phone, under the
// 24px minimum of WCAG 2.2 SC 2.5.8. Padding plus an equal negative margin
// grows the tap area without moving anything (inline links ignore vertical
// margin, and their padding never moved the layout). Single-row header links
// get more; footer and breadcrumb rows sit ~23px apart, so .35rem keeps
// neighbouring tap areas from overlapping much.
const TAP_STYLE = `<style id="eol-tap-style">` +
  `.top-bar a,.header-nav a,.app-header a,nav.breadcrumb a{padding-block:.6rem;margin-block:-.6rem}` +
  `.eol-crumb a,.eol-crumbs a,.eol-footer a,.site-footer a{padding-block:.35rem;margin-block:-.35rem}` +
  // Hubs (pages with a .cards-grid): footer links to 44px; intro links get a little
  // padding only. Inline links in a sentence are exempt from WCAG 2.5.8, and lines sit
  // ~25px apart, so more padding would overlap neighbouring lines. ponytail: upgrade
  // path is list-style links with real spacing.
  `main:has(.cards-grid) .prose a{padding-block:.2rem;margin-block:-.2rem}` +
  `body:has(.cards-grid) .site-footer a{padding-block:.95rem;margin-block:-.95rem}</style>`;

const SKIP_LINK = `<!-- SKIP:START — generated by scripts/build-head.js, do not edit by hand -->
<a class="eol-skip" href="#main">Skip to content</a>
<!-- SKIP:END -->
`;

const WHITESPACE = /\s/;

/**
 * Give the page a main landmark with id="main", if one can be identified with
 * confidence. Returns the updated html, or null when there is no obvious target
 * (those pages are reported so they can be handled by hand).
 */
function ensureMainLandmark(html) {
  if (/\bid=["']main["']/.test(html)) return html;

  const mainTag = html.match(/<main\b([^>]*)>/i);
  if (mainTag) return html.replace(mainTag[0], `<main id="main"${mainTag[1]}>`);

  // No <main> element: promote the first content wrapper after the header to a
  // main landmark by role. Same approach exercise.js takes with .step, and it
  // avoids rewriting a </div> whose match we cannot see from a regex.
  //
  // Walked rather than matched in one pass: expressing "whitespace and comments,
  // then the wrapper" as a regex needs a quantified group inside a quantifier
  // ((?:<!--...-->\s*)*), which backtracks badly on input that nearly matches.
  // Scanning forward is linear and easier to read besides.
  const anchor = html.match(/<\/header>|<body[^>]*>/i);
  if (!anchor) return null;

  let i = anchor.index + anchor[0].length;
  for (;;) {
    while (i < html.length && WHITESPACE.test(html[i])) i++;
    if (!html.startsWith('<!--', i)) break;
    const end = html.indexOf('-->', i);
    if (end === -1) return null;          // unterminated comment: give up
    i = end + 3;
  }

  const wrapper = html.slice(i).match(/^<div class="(?:wrap|container)[^"]*">/i);
  if (!wrapper) return null;
  return html.slice(0, i) + wrapper[0].replace('<div ', '<div id="main" role="main" ') +
    html.slice(i + wrapper[0].length);
}

// --- film.css: the site's look, one theme per section ------------------------
// The section comes from the same table the sitemaps use, so a new page is themed by its name.
// Pages in no section (start page, search, ESL, quizzes) keep film.css's grey sheet.
function filmSection(file) {
  const s = sectionFor(file);
  if (s === 'adult') return /^uni-/.test(file) ? 'academic' : 'business';
  return { school: 'school', de: 'school', ielts: 'ielts' }[s] || '';
}
// The practice framework, the hubs and the topic pages. Never a test (exam.js, or listed on
// teacher-tests.html) or a teacher's tool. ponytail: the Abitur packs and lead magnets have their
// own one-off CSS and keep it; add them here once film.css covers their classes.
const NO_FILM = new Set(['teacher-tests.html', 'notengrenzen.html', 'hansapark-ride-checklist.html']);
function hasFilm(file, html) {
  if (NO_FILM.has(file) || /<script[^>]+src=["']exam\.js/.test(html)) return false;
  // teacher-tests.html also links to the hubs, which are public.
  if (TEACHER_ONLY.has(file.toLowerCase()) && !EX_BY_FILE[file.toLowerCase()] && !/^(?:index|activities|[a-z0-9-]+-activities)\.html$/.test(file)) return false;
  return file.startsWith('themen/') || /<header class="site-header"/.test(html) ||
    /<script[^>]+src=["']exercise\.js/.test(html);
}
const FILM_NAMES = { school: 'School', ielts: 'IELTS', academic: 'Academic', business: 'Business' };
const FILM_HUBS = { school: './', ielts: 'ielts-activities.html', academic: 'uni-activities.html', business: 'business-activities.html' };
const FILM_TINTS = { school: 'tS', ielts: 'tI', academic: 'tA', business: 'tB' };
function filmHead(file, rel) {
  const s = filmSection(file);
  return [`<link rel="preload" href="${rel}fonts/schibsted-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>`,
    `<link rel="stylesheet" href="${rel}film.css">`]
    .concat(s ? `<style id="eol-section">:root{--sec:"${FILM_NAMES[s]}";--f:var(--${s});--tint:var(--${FILM_TINTS[s]});--cut:var(--${s}-cut)}</style>` : []);
}
const FILM_LOGO = '<svg viewBox="0 0 30 26" aria-hidden="true"><rect x="1" y="1" width="18" height="18" rx="2" fill="#ff9a4a"/><rect x="11" y="7" width="18" height="18" rx="2" fill="#4cc9c4"/><path d="M11 7h8v12h-8z" fill="#4c7a38"/></svg>';
const barWrap = (markup) => `<!-- BAR:START — generated by scripts/build-head.js, do not edit by hand -->\n${markup}\n<!-- BAR:END -->\n`;
/** Exercises get their section's name in their own header; every other page gets the site bar. */
function insertBar(file, html) {
  const s = filmSection(file);
  const rel = file === '404.html' ? '/' : file.includes('/') ? '../' : '';   // the 404 page is served at any path
  const inner = html.match(/<div class="header-inner"[^>]*>/i);
  if (inner && /<header class="app-header"/.test(html)) {
    const hub = S.hubFor(file) || (s && FILM_HUBS[s]);
    return s ? insertAt(html, inner.index + inner[0].length, barWrap(`<a class="sec-tab" href="${hub}">${FILM_NAMES[s]}</a>`)) : html;
  }
  const links = Object.keys(FILM_NAMES).map((k) =>
    `<a class="sec-link" href="${rel}${FILM_HUBS[k]}"${k === s ? ' aria-current="true"' : ''}>${FILM_NAMES[k]}</a>`);
  // University and IELTS pages carry no German (CLAUDE.md, Language rule).
  const parents = S.englishOnly(file) ? '>Parents' : ' lang="de">Für Eltern';
  // After a hub's own skip link, which must stay the first stop for the keyboard.
  return html.replace(/<body[^>]*>\n?(?:\s*<a class="skip-link"[^>]*>[^<]*<\/a>\n?)?/i, (m) => m + barWrap(`<nav class="bar" aria-label="Main">
  <a class="logo" href="https://englishonline.training" aria-label="englishonline.training">${FILM_LOGO}<span>englishonline.training</span></a>
  <div>${links.join('')}<a href="https://englishonline.training/fuer-eltern/"${parents}</a><a href="https://englishonline.training/about/">About</a></div>
</nav>`));
}

/** Does this page's CSS actually implement a dark scheme? */
function supportsDark(file, html) {
  if (hasFilm(file, html)) return true;
  if (/prefers-color-scheme/.test(html)) return true;
  // style.css redefines the whole token set under prefers-color-scheme: dark;
  // themen.css does not.
  return /<link[^>]+href=["'](?:\.\.\/)?style\.css["']/.test(html);
}

// --- structured data ------------------------------------------------------
// Which hubs are genuinely a course of study rather than a list of links. The
// key is the hub filename; `list` says which exercises belong to it.
const COURSE_HUBS = {
  'msa-activities.html': {
    name: 'MSA Englisch — Prüfungsvorbereitung (Mittlerer Schulabschluss)',
    description: 'Kostenloses Prüfungstraining für die MSA-Englischprüfung: Hörverstehen, Leseverstehen '
      + 'und Schreiben in vollständigen Übungseinheiten mit sofortiger Auswertung und Note für '
      + 'Berlin und Brandenburg.',
    teaches: ['English listening comprehension', 'English reading comprehension', 'English writing'],
    level: 'B1',
    audience: { framework: 'Mittlerer Schulabschluss (Berlin/Brandenburg)', target: 'MSA Englisch' },
  },
  'abitur-activities.html': {
    name: 'Abitur Englisch — schriftliche Prüfung üben',
    description: 'Kostenlose interaktive Übungspakete für die schriftliche Englisch-Abiturprüfung: '
      + 'Text Analysis, Argumentative Writing, Writing Summaries und Mediation (Sprachmittlung).',
    teaches: ['Text analysis', 'Argumentative writing', 'Summary writing', 'Mediation (Sprachmittlung)'],
    level: 'B2–C1',
    audience: { framework: 'Abitur (Berlin/Brandenburg)', target: 'Abitur Englisch' },
  },
  'grammar-activities.html': {
    name: 'Englische Grammatik — Themen üben',
    description: 'Kostenlose Grammatikübungen zu einzelnen englischen Grammatikthemen, mit Erklärung '
      + 'und sofortiger Auswertung.',
    teaches: ['English grammar'],
  },
};

/**
 * What a hub page's ItemList should contain — which is what the page itself
 * links to, no more.
 *
 * `activities.html` really does list all 182 exercises, so it gets all 182.
 * `index.html` does not: it is a landing page of per-category blocks, so it gets
 * the collections it links to. Listing every exercise there added 33 KB of
 * JSON-LD to a 47 KB page describing links the reader cannot see, which is the
 * kind of markup that reads as padding.
 */
function hubItems(file) {
  if (file === 'activities.html') {
    return exercises.map((e) => ({ file: e.file, name: e.title }));
  }
  if (file === 'index.html') {
    return HUB_FILES.map((f) => ({ file: f, name: hubTitle(f) }));
  }
  // The ESL grammar hub also lists the gr-* pages (see build-category-hubs.js).
  const alsoHub = file === 'esl-grammar-activities.html' ? 'grammar-activities.html' : null;
  return exercises
    .filter((e) => S.hubFor(e.file) === file || (alsoHub && S.hubFor(e.file) === alsoHub))
    .map((e) => ({ file: e.file, name: e.title }));
}

/** The hubs that actually have exercises filed under them, in listing order. */
const HUB_FILES = Array.from(new Set(exercises.map((e) => S.hubFor(e.file)).filter(Boolean)))
  .filter((f) => fs.existsSync(path.join(ROOT, f)))
  .sort();

const HUB_TITLES = {};
function hubTitle(f) {
  if (!(f in HUB_TITLES)) {
    const html = fs.readFileSync(path.join(ROOT, f), 'utf8');
    HUB_TITLES[f] = pageMeta(html).title || f;
  }
  return HUB_TITLES[f];
}

/**
 * The JSON-LD graph for one page.
 *
 * themen/ pages are skipped: build-topic-pages.js already emits their
 * LearningResource and FAQPage, and a second block would describe the same page
 * twice under different ids.
 */
function schemaBlock(file, meta, html) {
  if (file.startsWith('themen/')) return '';
  if (!meta.canonical || /TODO/i.test(meta.canonical)) return '';

  const nodes = [];
  const isIndex = file === 'index.html' || file === 'activities.html';

  // The full Person/Organization definitions live on the two index pages; every
  // other page carries a stub so its own @id references still resolve.
  if (isIndex) {
    nodes.push(S.organizationNode(), S.personNode(), S.websiteNode());
  } else {
    nodes.push(S.orgStub(), S.personStub(), S.websiteNode());
  }

  const ex = EX_BY_FILE[file.toLowerCase()];
  const isHub = /(?:^|-)activities\.html$/.test(file) || file === 'index.html';

  if (isHub) {
    nodes.push(...S.hubPage(file, meta, hubItems(file), { course: COURSE_HUBS[file] }));
  } else if (ex) {
    const hub = S.hubFor(file);
    const dates = IN_SITEMAP.has(file) ? datesFor(LASTMOD[file], pageHash(html)) : null;
    nodes.push(S.learningResource(file, meta, ex, TOPIC_BY_SLUG, hub ? hubTitle(hub) : '', dates));
  } else {
    nodes.push(S.webPage(file, meta));
  }

  if (file !== 'index.html') nodes.push(S.breadcrumb(file, meta.title, meta.canonical));

  if (VIDEOS[file] && ex) nodes.push(S.videoObject(meta.canonical, VIDEOS[file]));

  const faq = PAGE_FAQ[file];
  if (faq) nodes.push(S.faqPage(meta.canonical, faq));

  return S.serialise(nodes);
}

// Hand-written FAQs for the two pages whose whole job is to answer these
// questions. Keep the wording identical to what the page shows a reader —
// schema that says something the page does not is a policy violation, not a
// clever shortcut.
const PAGE_FAQ = require('./page-faq');

/** Title, description, canonical and lang, as the page itself declares them. */
function pageMeta(html) {
  const lang = firstMatch(html, /<html[^>]*\blang=["']([^"']+)["']/i) || 'en';
  const rawTitle = firstMatch(html, /<title>([\s\S]*?)<\/title>/i);
  const title = rawTitle.replace(/\s*[|·—-]\s*(?:EnglishOnline\.training|englishonline\.training)\s*$/i, '').trim();
  // Match the closing quote by backreference: descriptions contain apostrophes
  // ("New York's boroughs"), which a [^"']* class would cut the value short at.
  const desc = firstMatch(html, /<meta\s+name=["']description["']\s+content=(["'])([\s\S]*?)\1/i, 2);
  const canonical = firstMatch(html, /<link\s+rel=["']canonical["']\s+href=(["'])([\s\S]*?)\1/i, 2);
  return { lang, title, desc, canonical };
}

function headBlock(file, html, withSkipStyle, withOverviewStyle, withTipStyle, withRelatedStyle, withCrumbStyle) {
  const rel = file.includes('/') ? '../' : '';
  const { lang, title, desc, canonical } = pageMeta(html);

  const lines = [
    '<!-- HEAD:START — generated by scripts/build-head.js, do not edit by hand -->',
    `<script src="${rel}consent.js" defer></script>`,
    // Declared per page from what the CSS actually implements: style.css and most
    // standalone pages carry a prefers-color-scheme:dark block, but 21 pages
    // (themen/, the lead magnets, the uni task pages) are light-only. Claiming
    // "light dark" on those would let the browser darken form controls and
    // scrollbars against a background that stays white.
    `<meta name="color-scheme" content="${supportsDark(file, html) ? 'light dark' : 'light'}">`,
    ...(hasFilm(file, html)
      ? ['<meta name="theme-color" content="#0b0d10" media="(prefers-color-scheme: dark)">', '<meta name="theme-color" content="#fcfefd">']
      : [`<meta name="theme-color" content="${THEME}">`]),
    // Opt in to the OS/browser text-size setting on mobile (rem/em scale, px does not).
    '<meta name="text-scale" content="scale">',
    `<link rel="icon" href="${rel}favicon.ico" sizes="32x32">`,
    `<link rel="icon" href="${rel}icon.svg" type="image/svg+xml">`,
    `<link rel="apple-touch-icon" href="${rel}apple-touch-icon.png">`,
    `<link rel="manifest" href="${rel}site.webmanifest">`,
    // The themen/ pages are explanatory articles; everything else is a page/app.
    `<meta property="og:type" content="${file.startsWith('themen/') ? 'article' : 'website'}">`,
    '<meta property="og:site_name" content="EnglishOnline.training">',
    `<meta property="og:locale" content="${lang.toLowerCase().startsWith('de') ? 'de_DE' : 'en_GB'}">`,
  ];
  // Live for students, kept out of search (data/noindex.json). `follow` so links
  // from these pages still pass to the pages that should rank instead.
  if (NOINDEX.has(file)) lines.push('<meta name="robots" content="noindex,follow">');
  if (title) lines.push(`<meta property="og:title" content="${esc(title)}">`);
  if (desc) lines.push(`<meta property="og:description" content="${esc(desc)}">`);
  if (canonical && !/TODO/i.test(canonical)) lines.push(`<meta property="og:url" content="${esc(canonical)}">`);
  const card = pageCard(file, html);
  lines.push(
    // 1200x630 branded card (scripts/build-og-card.js) — the square icon was too
    // small and the wrong ratio, so shares showed a blurry crop of the favicon.
    `<meta property="og:image" content="${SITE}/${card ? card.file : 'og-card.png'}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    card
      ? `<meta property="og:image:alt" content="${esc(card.alt)}">`
      : S.englishOnly(file)
      ? '<meta property="og:image:alt" content="englishonline.training — free interactive English exercises with instant feedback">'
      : '<meta property="og:image:alt" content="englishonline.training — kostenlose interaktive Englisch-Übungen für Klasse 7–10, MSA, Abitur, Universität, Business und IT English">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:site" content="@engontraining">'
  );
  lines.push(TAP_STYLE);
  // ✓ badges, class-card counts and the homepage "Continue" card (progress-ui.js).
  if (/^(?:index|activities|[a-z0-9-]+-activities)\.html$/.test(file)) lines.push(`<script src="${rel}progress-ui.js" defer></script>`);
  if (withSkipStyle) lines.push(SKIP_STYLE);
  if (withOverviewStyle) lines.push(QO_STYLE);
  if (withRelatedStyle) lines.push(RELATED_STYLE);
  if (withCrumbStyle) lines.push(CRUMB_STYLE);
  if (withTipStyle) lines.push(TIP_STYLE);
  if (PAGE_FAQ[file]) lines.push(FAQ_STYLE);
  // Pages outside the exercise.js framework that mark answers only with a
  // colour class get the ✓/✗ marks and live regions from a11y-lite.js.
  if (needsA11yLite(html)) lines.push(`<script src="${rel}a11y-lite.js" defer></script>`);
  // The dyslexia option's spelling check, shared by timed tests, the SRS practice pages and typed vocabulary gaps.
  if (/<script[^>]+src=["'](?:\.\.\/)?(?:exam|vocab-srs)\.js|\beolSpellingSlip\(/.test(html)) lines.push(`<script src="${rel}spelling.js" defer></script>`);
  // After every other stylesheet and generated <style>, so it wins.
  if (hasFilm(file, html)) lines.push(...filmHead(file, file === '404.html' ? '/' : rel));
  const schema = schemaBlock(file, { lang, title, desc, canonical, image: card && { url: `${SITE}/${card.file}`, alt: card.alt } }, html);
  if (schema) lines.push(schema);
  lines.push(
    '<!-- HEAD:END -->'
  );
  return lines.join('\n') + '\n';
}

// --- Visible breadcrumb -----------------------------------------------------
//
// Every content page printed a BreadcrumbList (Start › Übungen › year hub ›
// page) in its JSON-LD but showed the reader only "← Activities". So the year
// hubs the schema names as each page's parent got almost no links from their
// own exercises (8c: 2 of 12, 9c: 2 of 16), and the site root got one. This
// prints the same trail, from the same S.breadcrumbTrail(), right under the
// header, so the markup describes links that really are on the page.
//
// Not on: index.html (it is the root), the hubs (they carry their own
// nav.breadcrumb), themen/ (build-topic-pages.js owns those), and anything on
// the teacher-only test index — a test must not offer a way out mid-sitting or
// link a student onward to the hubs. Same look as the runtime trail exercise.js
// used to inject (.eol-crumbs), which now stands down when this one is present.
const CRUMB_STYLE = `<style id="eol-crumb-style">
.eol-crumb{max-width:760px;margin:0 auto;padding:.5rem 1rem;font-size:.76rem;color:var(--muted,#6b7a8d)}
.eol-crumb ol{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:.1rem 0}
.eol-crumb li+li::before{content:"\\203A";opacity:.5;margin:0 .35rem}
.eol-crumb a{color:var(--teal,#2b7a78);text-decoration:none}
.eol-crumb a:hover{text-decoration:underline}
</style>`;

// Everything teacher-tests.html links to — the unlisted tests (see CLAUDE.md,
// "Tests are unlisted"). Read from the page itself so the list cannot drift.
const TEACHER_ONLY = new Set(
  [...fs.readFileSync(path.join(ROOT, 'teacher-tests.html'), 'utf8').matchAll(/href=["']([^"'#?:]+\.html)["']/g)]
    .map((m) => m[1].toLowerCase())
);

function crumbBlock(file, meta) {
  const f = file.toLowerCase();
  if (f === 'index.html' || f === 'teacher-tests.html' || f.startsWith('themen/')) return '';
  if (/(?:^|-)activities\.html$/.test(f)) return '';
  // A public exercise also listed on teacher-tests.html (a practice page) keeps its crumb.
  if (TEACHER_ONLY.has(f) && !EX_BY_FILE[f]) return '';
  if (!meta.canonical || /TODO/i.test(meta.canonical) || !meta.title) return '';

  const trail = S.breadcrumbTrail(file, meta.title, meta.canonical);
  const local = (url) => {
    const p = url.slice(SITE.length + 1);
    return p === '' ? './' : p;
  };
  const items = trail.map((c, i) => (i === trail.length - 1
    ? `<li aria-current="page">${escText(c.name).replace(/Englisch Klasse \d+/, '<span lang="de">$&</span>')}</li>`
    : `<li><a href="${esc(local(c.url))}"${/^(Übungen|Jahrgang|Grammatik|Einstufungstest)|Prüfungs/.test(c.name) ? ' lang="de"' : ''}>${escText(c.name)}</a></li>`));
  return `<!-- CRUMB:START — generated by scripts/build-head.js, do not edit by hand -->
<nav class="eol-crumb" aria-label="Breadcrumb"><ol>${items.join('')}</ol></nav>
<!-- CRUMB:END -->
`;
}

/** Just below the page header; on a page with none, at the top of the main landmark. */
function insertCrumb(html, block) {
  const body = html.search(/<body[^>]*>/i);
  if (body === -1) return null;
  const re = /<\/header>|<main\b[^>]*>|<div\b[^>]*\bid=["']main["'][^>]*>/gi;
  re.lastIndex = body;
  const m = re.exec(html);
  if (!m) return null;
  return insertAt(html, m.index + m[0].length, block);
}

// --- Quick Overview ("Auf einen Blick / At a glance") ----------------------
//
// A short, factual summary at the top of every exercise page, in German and
// English. It exists because the page previously said what the *exercises* are
// ("Ex A – Reading") but never the things a reader — or an answer engine — asks
// first: what level is this, which grammar point does it drill, does it cost
// anything.
//
// Three constraints, each of which has a way to go wrong quietly:
//
//   1. **It is static HTML, not injected by exercise.js.** The crawlers this is
//      for (GPTBot, ClaudeBot, PerplexityBot) do not run JavaScript, so a
//      runtime-injected box would be invisible to exactly its audience. This
//      works because #step-0 carries `class="step active"` in the source and
//      `.step.active { display:block }`, so the welcome screen renders without
//      JS. It disappears on its own once the student starts, because step-0
//      loses `.active`.
//
//   2. **No `ex-title` or `card-title` class may appear in here.**
//      build-exercise-data.js builds each entry's `blurb` by scraping
//      `h2.ex-title` with a `div.card-title` fallback — reusing either class
//      would feed this generator's output back into its own input on the next
//      run. Everything is namespaced `.qo-`.
//
//   3. **The CSS ships inside the block.** 17 framework pages load exercise.js
//      but not style.css, so a rule added to style.css would silently not apply
//      to them. Same reason SKIP_STYLE is inline. Tokens are read with
//      var(--x, fallback) and there is an explicit dark-mode rule.
const QO_STYLE = `<style id="eol-qo-style">
.qo-box{background:var(--card,#fff);border:1.5px solid var(--border,#dce3ec);border-left:4px solid var(--gold,#c9a227);border-radius:10px;padding:1rem 1.2rem;margin:0 0 1.5rem;font-size:.9rem;color:var(--text,#1d2b3a)}
.qo-box h2{font-size:.95rem;font-weight:700;margin:0 0 .6rem;color:var(--blue,#1a3a5c)}
.qo-box h2 .qo-en{font-weight:600;color:var(--muted,#6b7a8d)}
.qo-lede{margin:0 0 .75rem;line-height:1.5}
.qo-facts{display:grid;grid-template-columns:auto 1fr;gap:.3rem .9rem;margin:0}
.qo-facts dt{font-weight:600;color:var(--blue,#1a3a5c)}
.qo-facts dt .qo-en{font-weight:400;color:var(--muted,#6b7a8d)}
.qo-facts dd{margin:0}
@media (max-width:420px){.qo-facts{grid-template-columns:1fr;gap:.1rem}.qo-facts dd{margin:0 0 .4rem}}
@media (prefers-color-scheme:dark){
.qo-box{background:var(--card,#1c2733);border-color:var(--border,#2f3d4d);color:var(--text,#e6edf5)}
.qo-box h2{color:var(--gold-lt,#f5e6b0)}
.qo-facts dt{color:var(--gold-lt,#f5e6b0)}
.qo-box h2 .qo-en,.qo-facts dt .qo-en{color:var(--muted,#9fb0c3)}
}
</style>`;

// --- Exam Tip boxes --------------------------------------------------------
//
// One tactical, exam-technique tip per exercise family, inserted once inside
// the first exercise/step — not the welcome screen, because a tip is only
// useful once the student is actually doing the task. Deliberately distinct
// from the `<details class="guide">` reference blocks already on the Abitur
// packs: those are rules and vocabulary to look up mid-task; this is a single
// piece of exam-day strategy a student reads once, on the way in.
//
// Keyed by filename prefix rather than per-page, because the families that
// share a prefix (the 20 msa-c-* units, the 4 packs per Abitur task type)
// share one exam format and one genuine piece of advice — writing 24 near-
// duplicate tips would be padding, not content.
const TIP_STYLE = `<style id="eol-tip-style">
.exam-tip{background:var(--card,#fff);border:1px solid var(--border,#dce3ec);border-left:4px solid var(--accent,var(--gold,#c9a227));border-radius:8px;padding:.7rem 1rem;margin:0 0 1.2rem;font-size:.88rem;line-height:1.5;color:var(--text,#1d2b3a)}
.exam-tip-label{font-weight:700;color:var(--accent-dark,var(--blue,#1a3a5c));margin-right:.3rem}
.exam-tip-label .exam-tip-en{font-weight:600;color:var(--muted,#6b7a8d)}
@media (prefers-color-scheme:dark){
.exam-tip{background:var(--card,#1c2733);border-color:var(--border,#2f3d4d);color:var(--text,#e6edf5)}
.exam-tip-label{color:var(--accent-dark,var(--gold-lt,#f5e6b0))}
.exam-tip-label .exam-tip-en{color:var(--muted,#9fb0c3)}
}
</style>`;

const TIP_FAMILIES = [
  {
    match: /^msa-c-/,
    // First `.ex-subtitle` in the doc is always Exercise A's, in `#step-1`.
    anchor: /<p class="ex-subtitle">[\s\S]*?<\/p>/,
    text: 'In the real exam you hear each recording exactly twice — use the first '
      + 'play to get the general gist, then the second to fill in exact details, '
      + 'rather than trying to catch everything at once.',
  },
  {
    match: /^abitur-mediation-/,
    // First `.instructions` in the doc is always ex1's — the packs have no
    // step-gating, so `.exercise.active` (ex1) is simply the first one written.
    anchor: /<p class="instructions">[\s\S]*?<\/p>/,
    text: 'Skim the whole German text and note what the task actually needs before '
      + 'you write a single English sentence — mediation loses points for '
      + 'including content irrelevant to the target reader, not for leaving it out.',
  },
  {
    match: /^abitur-text-analysis-/,
    anchor: /<p class="instructions">[\s\S]*?<\/p>/,
    text: 'Never name a device without saying what it does to the reader in that '
      + 'sentence — "the text uses a metaphor" earns nothing on its own; naming '
      + 'the effect on the audience is what the mark scheme actually rewards.',
  },
  {
    match: /^abitur-argumentative-writing-/,
    anchor: /<p class="instructions">[\s\S]*?<\/p>/,
    text: 'List your "for" and "against" points before you decide your own '
      + 'opinion — starting from a conclusion tends to produce a one-sided essay, '
      + 'which examiners mark down as unbalanced.',
  },
  {
    match: /^abitur-writing-summaries-/,
    anchor: /<p class="instructions">[\s\S]*?<\/p>/,
    text: 'Check every sentence you write for a reporting verb like "explains", '
      + '"argues" or "shows" — a summary sentence with none is usually the '
      + 'original text lightly reworded, which loses marks.',
  },
];

function tipFamilyFor(file) {
  const base = file.includes('/') ? file.split('/').pop() : file;
  return TIP_FAMILIES.find((f) => f.match.test(base)) || null;
}

/** The Exam Tip block for one page, or null when it has no family / no anchor. */
function tipBlock(file, html, lang) {
  const family = tipFamilyFor(file);
  if (!family) return null;
  const anchorMatch = html.match(family.anchor);
  if (!anchorMatch) return null;

  const de = (lang || 'en').toLowerCase().startsWith('de');
  const label = de ? `Prüfungstipp <span class="exam-tip-en">/ Exam tip</span>` : 'Exam tip';
  const markup = `<!-- TIP:START — generated by scripts/build-head.js, do not edit by hand -->
<div class="exam-tip"><span class="exam-tip-label">${label}:</span> <span class="exam-tip-text">${escText(family.text)}</span></div>
<!-- TIP:END -->
`;
  return { at: anchorMatch.index + anchorMatch[0].length, markup };
}

/** "Grammatik / Grammar" style bilingual label. */
function biLabel(de, en) {
  return `${escText(de)} <span class="qo-en" lang="en">/ ${escText(en)}</span>`;
}

/**
 * The overview block for one exercise page, or '' when the page is not one of
 * the 166 with a welcome hero (hubs, Abitur packs, lead magnets, standalone
 * tools).
 */
function overviewBlock(file, meta, html) {
  const ex = EX_BY_FILE[file.toLowerCase()];
  if (!ex) return '';

  const en = S.englishOnly(file);
  const bi = (de, enLabel) => (en ? escText(enLabel) : biLabel(de, enLabel));
  const rows = [];
  const level = S.levelFor(file);
  if (level) rows.push([bi('Niveau', 'Level'), escText(level + (en ? ' (CEFR)' : ' (GER/CEFR)'))]);

  rows.push([bi('Für', 'For'), escText(S.crumbLabel(file))]);

  const topicNames = (ex.topics || []).map((s) => (en ? ((TOPIC_BY_SLUG[s] || {}).en || s) : S.topicLabel(s, TOPIC_BY_SLUG)));
  if (topicNames.length) rows.push([bi('Grammatik', 'Grammar'), escText(topicNames.join(', '))]);

  const skills = (ex.skills || []).map((s) => S.SKILL_LABELS[s]).filter(Boolean);
  if (skills.length) {
    rows.push([
      bi('Fertigkeiten', 'Skills'),
      skills.map(([de, enLabel]) => bi(de, enLabel)).join(', '),
    ]);
  }

  // `blurb` is the page's exercise headings joined with " · ". For the Abitur
  // packs it is a single task-type label instead ("Mediation"), because those
  // pages have no .ex-title headings to scrape — so the count comes from their
  // markup and the label is a focus, not a list of one.
  const parts = (ex.blurb || '').split(' · ').map((s) => s.trim()).filter(Boolean);
  if (parts.length > 1) {
    rows.push([bi('Aufgaben', 'Tasks'), String(parts.length) + ' — ' + escText(parts.join(' · '))]);
  } else {
    if (parts.length === 1) rows.push([bi('Schwerpunkt', 'Focus'), escText(parts[0])]);
    // `class="exercise active"` on the first one, so match the class loosely.
    const n = (html.match(/<div\b(?=[^>]*\bclass="exercise\b)(?=[^>]*\bid="ex\d+")[^>]*>/gi) || []).length;
    if (n) rows.push([bi('Aufgaben', 'Tasks'), String(n)]);
  }

  rows.push([bi('Kosten', 'Cost'), bi('kostenlos, ohne Anmeldung', 'free, no sign-up')]);

  return `<!-- OVERVIEW:START — generated by scripts/build-head.js, do not edit by hand -->
<div class="qo-box" role="note" aria-labelledby="qo-heading">
  <h2 id="qo-heading"${en ? '>At a glance' : ' lang="de">Auf einen Blick <span class="qo-en" lang="en">/ At a glance</span>'}</h2>
  ${meta.desc ? `<p class="qo-lede">${escText(meta.desc)}</p>` : ''}
  <dl class="qo-facts"${en ? '' : ' lang="de"'}>
${rows.map(([dt, dd]) => `    <dt>${dt}</dt><dd>${dd}</dd>`).join('\n')}
  </dl>
</div>
<!-- OVERVIEW:END -->
`;
}

// --- Related Exercises cross-links -----------------------------------------
//
// "What to try next": up to 3 easier + 3 harder exercises sharing a tagged
// grammar topic, plus a link to that topic's page on themen/ if it has one.
// Entirely generated from data/exercises.json + data/topics.json's existing
// related[] — no per-page authoring, so it stays accurate as exercises are
// added. Lives right after the overview box for the same reason the overview
// box does: #step-0 is the only part of these pages a non-JS crawler ever
// sees, so this is also the only place the links are guaranteed crawlable.
//
// "Easier"/"harder" is necessarily a rough proxy — CEFR bands the corpus
// actually uses are too coarse to rank within a topic, so this ranks by the
// year-group ladder the school years already imply, with the post-school
// tracks (business/IT/university/Abitur) placed above it and MSA (a Year 10
// oberschule-level exam) placed alongside Years 9-10. `grammar`/`quiz` pages
// (the gr-*/quiz-* standalone pages) have no real level, so they default to
// the middle of the ladder rather than skewing the split either way.
const TOPIC_DIFFICULTY_RANK = {
  7: 1, 8: 2, 9: 3, 10: 4, msa: 4, business: 5, it: 5, uni: 5, abitur: 6, ielts: 6,
};
function difficultyRank(entry) {
  const base = TOPIC_DIFFICULTY_RANK[entry.year] !== undefined ? TOPIC_DIFFICULTY_RANK[entry.year] : 3;
  // Gymnasium runs roughly one CEFR half-step ahead of Oberschule in the same
  // year (CLAUDE.md: 8g ~B1 vs 8c ~A2, 10g ~B2/C1 vs 10c ~B1/B2), so it breaks
  // ties within a year instead of leaving same-year pages unordered.
  return base + (entry.schoolType === 'gymnasium' ? 0.5 : 0);
}

const RELATED_STYLE = `<style id="eol-related-style">
.related-ex{margin:1.5rem 0 0;padding:1rem 1.2rem;background:var(--card,#fff);border:1.5px solid var(--border,#dce3ec);border-radius:10px;font-size:.88rem;color:var(--text,#1d2b3a)}
.related-ex h2{font-size:.95rem;font-weight:700;margin:0 0 .75rem;color:var(--blue,#1a3a5c)}
.related-ex h2 .related-ex-en{font-weight:600;color:var(--muted,#6b7a8d)}
.related-ex-grid{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
.related-ex-col h3{font-size:.78rem;font-weight:700;text-transform:uppercase;letter-spacing:.03em;color:var(--muted,#6b7a8d);margin:0 0 .4rem}
.related-ex-col h3 .related-ex-en{font-weight:600}
.related-ex-col ul{margin:0;padding-left:1.1rem}
.related-ex-col li{margin:0 0 .3rem}
.related-ex-topic{margin:.9rem 0 0;padding-top:.75rem;border-top:1px dashed var(--border,#dce3ec)}
@media(max-width:480px){.related-ex-grid{grid-template-columns:1fr}}
@media (prefers-color-scheme:dark){
.related-ex{background:var(--card,#1c2733);border-color:var(--border,#2f3d4d);color:var(--text,#e6edf5)}
.related-ex h2{color:var(--gold-lt,#f5e6b0)}
.related-ex-topic{border-top-color:var(--border,#2f3d4d)}
}
</style>`;

// Words that say nothing about what a page is about, so two files sharing them
// are not related. The year/school prefix is dropped separately.
const SLUG_NOISE = new Set(['and', 'the', 'of', 'a', 'an', 'in', 'to', 'for', 'with', 'vs', 'review']);
function slugWords(file) {
  return file.toLowerCase().replace(/\.html$/, '').replace(/^\d{1,2}[a-z]{1,2}-/, '')
    .split('-').filter((w) => w && !SLUG_NOISE.has(w));
}

/**
 * Keep-practising links for a page with no grammar topic — the reading,
 * vocabulary, writing, Abitur, MSA, Business, IT and University pages. Without
 * this they were dead ends: nothing on the page but a link back to the index.
 *
 * Candidates are the other exercises in the same course (same `year` and
 * school type, which is what its hub lists), ranked by how many words their
 * filenames share with this one. That is what groups an Abitur pack with the
 * same theme under the other task types and the same task type under the other
 * themes, and a Year 9 Australia page with the other Australia pages. Ties go to
 * the newer page (first-publication date in data/lastmod.json), then file name.
 */
function relatedItem(rel, c) {
  // The gr-* pages have German titles ("… – Interaktive Übung"); same test as deTitle() in build-hub.js.
  const de = c.lang === 'de' && /[äöüß]/i.test(c.title || '') ? ' lang="de"' : '';
  return `      <li><a href="${rel}${esc(c.file)}"${de}>${escText(c.title)}</a></li>`;
}

function siblingBlock(file, ex) {
  const mine = new Set(slugWords(file));
  const picks = exercises
    .filter((c) => c.file.toLowerCase() !== file.toLowerCase()
      && String(c.year) === String(ex.year) && c.schoolType === ex.schoolType)
    .map((c) => ({ c, score: slugWords(c.file).filter((w) => mine.has(w)).length, pub: (LASTMOD[c.file] || {}).p || '' }))
    .sort((a, b) => b.score - a.score || b.pub.localeCompare(a.pub) || a.c.file.localeCompare(b.c.file))
    .slice(0, 4)
    .map((x) => x.c);
  if (!picks.length) return '';

  const rel = file.includes('/') ? '../' : '';
  const en = S.englishOnly(file);
  return `<!-- RELATED:START — generated by scripts/build-head.js, do not edit by hand -->
<div class="related-ex" role="note" aria-labelledby="related-ex-heading">
  <h2 id="related-ex-heading">${en ? 'Keep practising' : '<span lang="de">Weiterüben</span> <span class="related-ex-en">/ Keep practising</span>'}</h2>
  <div class="related-ex-col">
    <h3>${en ? 'More from this course' : '<span lang="de">Mehr in diesem Kurs</span> <span class="related-ex-en">/ More from this course</span>'}</h3>
    <ul>
${picks.map((c) => relatedItem(rel, c)).join('\n')}
    </ul>
  </div>
</div>
<!-- RELATED:END -->
`;
}

// Every vocabulary practice page points to the blog post on how to learn words (Shaun, 2026-12-22).
// ponytail: matched by filename (*-vocab-practice.html, *-vocab.html). The glossaries, vocab-games.html
// and the literary-device pages have no RELATED block, so their link is written in the page by hand.
const VOCAB_POST = 'https://englishonline.training/blog-posts/how-to-learn-english-vocabulary/';
function relatedBlock(file) {
  const block = relatedLinks(file);
  if (!/-vocab(-practice)?\.html$/.test(file)) return block;
  const label = S.englishOnly(file) ? 'Study tips' : '<span lang="de">Lerntipps</span> <span class="related-ex-en">/ Study tips</span>';
  return block.replace('</div>\n<!-- RELATED:END', () => `  <p class="related-ex-topic">${label}: <a href="${VOCAB_POST}">How to learn English vocabulary</a></p>\n</div>\n<!-- RELATED:END`);
}

function relatedLinks(file) {
  const ex = EX_BY_FILE[file.toLowerCase()];
  if (!ex) return '';
  if (!ex.topics || !ex.topics.length) return siblingBlock(file, ex);

  const seen = new Set([file.toLowerCase()]);
  const candidates = [];
  ex.topics.forEach((t) => {
    (TOPIC_EX[t] || []).forEach((c) => {
      const k = c.file.toLowerCase();
      if (!seen.has(k)) { seen.add(k); candidates.push(c); }
    });
  });

  const myRank = difficultyRank(ex);
  const easier = [];
  const harder = [];
  candidates.forEach((c) => {
    const r = difficultyRank(c);
    if (r < myRank) easier.push(c);
    else if (r > myRank) harder.push(c);
    // Same rank as this page: file it wherever the split needs it most, so a
    // topic whose exercises cluster at one level still fills both columns.
    else (easier.length <= harder.length ? easier : harder).push(c);
  });
  easier.sort((a, b) => difficultyRank(b) - difficultyRank(a));
  harder.sort((a, b) => difficultyRank(a) - difficultyRank(b));
  const easierPick = easier.slice(0, 3);
  const harderPick = harder.slice(0, 3);

  const primarySlug = ex.topics[0];
  const primaryTopic = TOPIC_BY_SLUG[primarySlug];
  // The themen/ topic pages are German, so English-only pages don't link to them.
  const en = S.englishOnly(file);
  const topicTarget = en ? null : (primaryTopic || null);

  if (!easierPick.length && !harderPick.length && !topicTarget) return '';

  const rel = file.includes('/') ? '../' : '';
  const item = (c) => relatedItem(rel, c);
  const cols = [];
  if (easierPick.length) {
    cols.push(`    <div class="related-ex-col">
      <h3>${en ? 'Warm-up' : '<span lang="de">Zum Aufwärmen</span> <span class="related-ex-en">/ Warm-up</span>'}</h3>
      <ul>
${easierPick.map(item).join('\n')}
      </ul>
    </div>`);
  }
  if (harderPick.length) {
    cols.push(`    <div class="related-ex-col">
      <h3>${en ? 'Next challenge' : '<span lang="de">Nächste Herausforderung</span> <span class="related-ex-en">/ Next challenge</span>'}</h3>
      <ul>
${harderPick.map(item).join('\n')}
      </ul>
    </div>`);
  }

  const topicHtml = topicTarget
    ? `  <p class="related-ex-topic"><span lang="de">Grammatik nachlesen</span> <span class="related-ex-en">/ Review the grammar</span>: `
      + `<a href="${rel}themen/${esc(primarySlug)}.html"><span lang="de">${escText(topicTarget.de)}</span> <span class="related-ex-en">/ ${escText(topicTarget.en)}</span></a></p>\n`
    : '';

  return `<!-- RELATED:START — generated by scripts/build-head.js, do not edit by hand -->
<div class="related-ex" role="note" aria-labelledby="related-ex-heading">
  <h2 id="related-ex-heading">${en ? 'Keep practising' : '<span lang="de">Weiterüben</span> <span class="related-ex-en">/ Keep practising</span>'}</h2>
${cols.length ? `  <div class="related-ex-grid">\n${cols.join('\n')}\n  </div>\n` : ''}${topicHtml}</div>
<!-- RELATED:END -->
`;
}

// --- visible FAQ ----------------------------------------------------------
// Rendered from the same scripts/page-faq.js data that feeds the FAQPage JSON-LD
// above, so the two can never disagree. Injected before </main> on the pages
// listed there; every other page is untouched.
const FAQ_STYLE = `<style id="eol-faq-style">
.eol-faq{margin:2.5rem 0 0}
.eol-faq h2{font-size:1.15rem;color:var(--blue,#1a3a5c);margin:0 0 1rem}
.eol-faq dt{font-weight:700;color:var(--blue,#1a3a5c);margin-top:1rem}
.eol-faq dt:first-of-type{margin-top:0}
.eol-faq dd{margin:.3rem 0 0;padding-bottom:.9rem;border-bottom:1px dashed var(--border,#dce3ec);line-height:1.6}
.eol-faq dd:last-child{border-bottom:none}
@media (prefers-color-scheme:dark){
.eol-faq h2,.eol-faq dt{color:var(--gold-lt,#f5e6b0)}
.eol-faq dd{border-bottom-color:var(--border,#2f3d4d)}
}
</style>`;

/**
 * business-activities.html and it-activities.html are English-language pages
 * (their exercises, titles and existing prose are all English) — a German
 * lang="de" wrapper and "Häufige Fragen" heading around English Q&A would be
 * wrong on both counts. The section's language follows the page's own
 * <html lang>, not a hardcoded assumption.
 */
function faqSection(file, lang) {
  const faq = PAGE_FAQ[file];
  if (!faq) return '';
  const de = (lang || 'en').toLowerCase().startsWith('de');
  const heading = de ? 'Häufige Fragen' : 'Frequently Asked Questions';
  return `<!-- FAQ:START — generated by scripts/build-head.js from scripts/page-faq.js, do not edit by hand -->
<section class="eol-faq" lang="${de ? 'de' : 'en'}" aria-labelledby="faq-heading">
  <h2 id="faq-heading">${heading}</h2>
  <dl>
${faq.map((f) => {
    // An entry in another language than the page (the German IELTS FAQs) says so.
    const l = f.lang && f.lang !== (de ? 'de' : 'en') ? ` lang="${f.lang}"` : '';
    return `    <dt${l}>${escText(f.q)}</dt>\n    <dd${l}>${escText(f.a)}</dd>`;
  }).join('\n')}
  </dl>
</section>
<!-- FAQ:END -->
`;
}

/**
 * This page's own answer explanations, inlined as the EXPLAIN global.
 *
 * Why inline rather than fetch: exercise.js used to pull the whole of
 * data/explanations.json on every page — 540 KB to use a median 3 KB entry,
 * ~99.4% waste on every load, on phones and school wifi. eolExplainForPage()
 * already prefers an inline EXPLAIN over the fetched file (it is how the
 * generated *-review.html pages work), so inlining needs no new runtime path.
 *
 * Pages with no entry get `{}` rather than nothing: that is what tells
 * exercise.js there is nothing to fetch, so the 540 KB request disappears
 * site-wide instead of only on pages that happen to have explanations. An empty
 * object is truthy, so eolExplainForPage returns it and renders no rows —
 * exactly what the fetch path did for an unknown unit.
 *
 * `<` is escaped because a `</script` sequence anywhere in the data would end
 * the element early — the browser's HTML parser does not care that it is inside
 * a JS string literal.
 *
 * Returns null for a page that already declares its own EXPLAIN (the review
 * pages, which carry generated inline data of their own); a second `var EXPLAIN`
 * would shadow theirs and blank the page's explanations.
 */
function explainBlock(html) {
  const unit = unitOf(html);
  const data = (unit && explanations[unit]) || {};
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return `<!-- EXPLAIN:START — generated by scripts/build-head.js from data/explanations.json, do not edit by hand -->
<script>var EXPLAIN = ${json};</script>
<!-- EXPLAIN:END -->
`;
}

/* A page that declares EXPLAIN outside our own block owns its data already. */
function hasOwnExplain(html) {
  return /var\s+EXPLAIN\s*=/.test(stripBlock(html, 'EXPLAIN'));
}

const NOSCRIPT = `<!-- NOSCRIPT:START — generated by scripts/build-head.js, do not edit by hand -->
<noscript>
  <div style="background:#fdf3d8;border-bottom:2px solid #c9a227;color:#1d2b3a;padding:.9rem 1rem;font:1rem/1.5 'Segoe UI',system-ui,sans-serif;text-align:center">
    <strong lang="de">Diese Übung braucht JavaScript.</strong>
    <span lang="de">Die Aufgaben werden per JavaScript geladen. Bitte aktiviere JavaScript in deinem Browser, sonst kannst du die Übungen nicht machen.</span>
    <br>
    <strong>This exercise needs JavaScript.</strong>
    <span>The exercises run on JavaScript. Please switch it on in your browser, otherwise you cannot do the exercises.</span>
  </div>
</noscript>
<!-- NOSCRIPT:END -->
`;

const NOSCRIPT_EN = NOSCRIPT
  .replace(/\n    <strong lang="de">[^\n]*\n    <span lang="de">[^\n]*\n    <br>/, '');

/**
 * The "N exercises" line under a hub page's subtitle.
 *
 * Counted from data/exercises.json via hubItems(), which is the same source the
 * JSON-LD ItemList uses — so the number a reader sees and the number a crawler
 * reads can never disagree. This exists because they did: 10c said 7 when it had
 * 14, 9g said 17 when it had 16, and uni said 11 when it had 15, each wrong in
 * the page text and in the meta description feeding the search snippet. Hand-typed
 * counts go stale the moment an exercise is added; a generated one cannot.
 *
 * activities.html is excluded — build-hub.js already writes its live #hub-count,
 * which changes as the filters narrow and is not a static total.
 */
function countBlock(file, lang) {
  if (!/-activities\.html$/.test(file)) return '';
  const n = hubItems(file).length;
  if (!n) return '';
  // msa- and grammar-activities are lang="de" and target German search traffic
  // (see the language rule in CLAUDE.md — site chrome follows the page's own
  // language), so they get "Übungen", not "exercises".
  const word = /^de/i.test(lang || '') ? (n === 1 ? 'Übung' : 'Übungen') : (n === 1 ? 'exercise' : 'exercises');
  return `<!-- COUNT:START — generated by scripts/build-head.js, do not edit by hand -->
  <p class="page-count" style="font-size:.85rem;font-weight:600;color:var(--muted);margin:-1.15rem 0 1.5rem">${n} ${word}</p>
<!-- COUNT:END -->
`;
}

/**
 * Insert the count directly after the hub's `<p class="page-subtitle">…</p>`.
 * Returns null when the page has no subtitle, which is the signal to skip it.
 */
function insertAfterSubtitle(html, block) {
  const m = html.match(new RegExp('<p\\b[^>]*' + classAttr('page-subtitle') + '[^>]*>[\\s\\S]*?</p\\s*>', 'i'));
  if (!m) return null;
  return insertAt(html, m.index + m[0].length, block);
}

function stripBlock(html, name) {
  return html.replace(new RegExp(`[ \\t]*<!-- ${name}:START[\\s\\S]*?${name}:END -->\\n?`, 'g'), '');
}

/**
 * Insert the overview block directly after the `.welcome-hero` div.
 *
 * The closing tag is found by counting nested <div>s rather than by matching
 * `</div>` — the hero contains a `.welcome-flag` and, on 22 pages, a level-badge
 * wrapper, so the first `</div>` is not the one we want. Returns null when the
 * page has no hero, which is the signal to skip it.
 *
 * **Insertion must be the exact inverse of stripBlock(), or the file grows.**
 * stripBlock eats the block plus one trailing newline and nothing else, so the
 * block is planted immediately after an existing newline and carries its own
 * trailing one — add a leading '\n' here and every rebuild leaves one more blank
 * line behind, which is precisely what happened while this was being written.
 */
function insertAt(html, at, block) {
  if (html[at] === '\n') at += 1;                // land on the next line, not mid-line
  return html.slice(0, at) + block + html.slice(at);
}

function insertAfterWelcomeHero(html, block) {
  const open = html.match(/<div class="welcome-hero"[^>]*>/i);
  if (!open) {
    // The 16 Abitur packs have their own architecture and no welcome screen —
    // their h1 is in the header and the content starts straight in .wrap. Land
    // the box at the top of the main landmark instead, which is the same place
    // on screen.
    const wrap = html.match(/<div\b(?=[^>]*\bid="main")(?=[^>]*\bclass="wrap")[^>]*>/i);
    if (!wrap) return null;
    return insertAt(html, wrap.index + wrap[0].length, block);
  }

  let depth = 1;
  const TAG = /<div\b[^>]*>|<\/div>/gi;
  TAG.lastIndex = open.index + open[0].length;
  let m;
  while ((m = TAG.exec(html)) !== null) {
    depth += m[0][1] === '/' ? -1 : 1;
    if (depth === 0) return insertAt(html, m.index + m[0].length, block);
  }
  return null;                                   // unbalanced markup: leave it alone
}

/**
 * Insert a block as the last thing in the welcome step (#step-0 .step-inner),
 * after the name form and Start button, so a student reaches Start without
 * scrolling past "At a glance" and "Keep practising". Lands at the start of the
 * line holding the closing </div>, the same inverse-of-stripBlock rule as
 * insertAt(). Null when the page has no such step (Abitur packs): the caller
 * then falls back to insertAfterWelcomeHero().
 */
function insertAtEndOfWelcome(html, block) {
  const open = html.match(/<section id="step-0"[^>]*>\s*<div class="step-inner">/i);
  if (!open) return null;
  let depth = 1;
  const TAG = /<div\b[^>]*>|<\/div>/gi;
  TAG.lastIndex = open.index + open[0].length;
  let m;
  while ((m = TAG.exec(html)) !== null) {
    depth += m[0][1] === '/' ? -1 : 1;
    if (depth === 0) {
      const at = html.lastIndexOf('\n', m.index) + 1;
      return html.slice(0, at) + block + html.slice(at);
    }
  }
  return null;
}

/**
 * The page's YouTube video (data/videos.json), behind a play button. Nothing
 * loads from YouTube until the visitor presses play, so the page sets no YouTube
 * cookies and stays fast; the player then comes from youtube-nocookie.com.
 * The same entry feeds the VideoObject in the HEAD block, so the two can't disagree.
 * ponytail: the player keeps playing (sound only) if the student presses Start
 * while it runs, because #step-0 is only hidden. Fine for a short demo; if it
 * annoys, remove the iframe when #step-0 loses .active.
 */
function videoBlock(file) {
  const v = VIDEOS[file];
  if (!v || !EX_BY_FILE[file.toLowerCase()]) return '';
  const en = S.englishOnly(file);
  const len = `${Math.floor(v.seconds / 60)}:${String(v.seconds % 60).padStart(2, '0')}`;
  return `<!-- VIDEO:START — generated by scripts/build-head.js from data/videos.json, do not edit by hand -->
<div class="eol-video" id="eol-video">
  <h2>${en ? 'Watch how it works' : 'So funktioniert es <span lang="en">/ Watch how it works</span>'} (${len})</h2>
  <button type="button" class="eol-video-play" data-yt="${esc(v.youtubeId)}" data-title="${esc(v.name)}">&#9654; ${en ? 'Play the video' : 'Video abspielen'}</button>
  <p class="eol-video-note">${en ? 'The video loads from YouTube when you press play.' : 'Das Video lädt erst von YouTube, wenn du auf Abspielen drückst.'}</p>
  <style>
  .eol-video{margin:1.5rem 0 0;padding:1rem 1.2rem;background:var(--card,#fff);border:1.5px solid var(--border,#dce3ec);border-radius:10px;color:var(--text,#1d2b3a)}
  .eol-video h2{font-size:.95rem;font-weight:700;margin:0 0 .75rem;color:var(--text,#1d2b3a)}
  .eol-video-play{display:block;width:min(100%,315px);aspect-ratio:9/16;margin:0 auto;border:0;border-radius:10px;background:#1a3a5c;color:#fff;font:inherit;font-size:1.1rem;font-weight:700;cursor:pointer}
  .eol-video-play:hover,.eol-video-play:focus-visible{background:#24507d;outline:3px solid #f0b429;outline-offset:2px}
  .eol-video iframe{display:block;width:min(100%,315px);aspect-ratio:9/16;height:auto;margin:0 auto;border:0;border-radius:10px}
  .eol-video-note{font-size:.8rem;color:var(--muted,#5b6878);margin:.6rem 0 0;text-align:center}
  @media (prefers-color-scheme:dark){.eol-video{background:var(--card,#1c2633);border-color:var(--border,#334155);color:var(--text,#e2e8f0)}.eol-video-note{color:var(--muted,#a3b1c2)}}
  </style>
  <script>document.querySelector('#eol-video .eol-video-play').addEventListener('click',function(){var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+this.dataset.yt+'?autoplay=1&rel=0';f.title=this.dataset.title;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;this.replaceWith(f);f.focus();});</script>
</div>
<!-- VIDEO:END -->
`;
}

// --- "What you will do" intro on the start screen ----------------------------
//
// Root-cause fix 5 (docs/gsc-review-2026-11-24-root-cause.md): the welcome screen
// was a name form over a thousand hidden words. This block sits right under the
// hero and says, in 100-150 words, what the page asks the student to do. Every
// word comes from the page itself: the welcome line, each exercise's title and
// first instruction sentence, the opening of the first reading text, and the
// number of answers that have an explanation in data/explanations.json. Nothing
// is invented, so a page with little text gets a shorter block (it is listed in
// the build output). Static HTML, English only (it is the same on every school
// and adult track, so no German can reach a Gymnasium or uni page).
// ponytail: regex parsing of our own markup, like the rest of this file. Ceiling:
// a page whose exercise headings don't use h2.ex-title gets no task list; the
// upgrade path is a real HTML parser.
const INTRO_MAX = 146;   // body words; the 4-word heading brings the block to <= 150
const INTRO_TARGET = 122;
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”',
  ndash: '–', mdash: '—', hellip: '…', middot: '·', rarr: '→', euro: '€', auml: 'ä', ouml: 'ö', uuml: 'ü', szlig: 'ß' };
function plainText(h) {
  return h.replace(/<(script|style|select)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ' ')
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&([a-z]+);/gi, (m, n) => (ENT[n] !== undefined ? ENT[n] : m))
    .replace(/\s+/g, ' ').trim();
}
const GERMAN = /\b(?:der|die|das|und|ist|nicht|Sie|du|ein|eine|mit|für|wähle|lies|Lies|schreib|Aufgabe|Übung)\b|[äöüß]/;
const wordCount = (t) => (t.trim() ? t.trim().split(/\s+/).length : 0);
function sentences(t) { return t ? t.split(/(?<=[.!?])\s+(?=[A-Z“"‘'])/) : []; }
function cutWords(t, n) { const w = t.split(/\s+/); return w.length <= n ? t : w.slice(0, n).join(' ').replace(/[,;:.\s]+$/, '') + '…'; }

function introBlock(file, html) {
  if (!EX_BY_FILE[file.toLowerCase()] || !/<section id="step-0"/i.test(html)) return null;
  // Not exercise pages: generated review hubs, the placement test, the German gr-* explainers.
  if (/^(?:gr-|quiz-|level-test)|-review\.html$/.test(file)) return null;
  const aim = plainText(firstMatch(html, /<p\b[^>]*class="welcome-sub"[^>]*>([\s\S]*?)<\/p>/i));
  const tasks = [];
  let lastStep = 0;
  const secRe = /<section id="step-(\d+)"[^>]*>([\s\S]*?)(?=<section id="step-\d+"|<\/main>|$)/gi;
  let sm;
  while ((sm = secRe.exec(html)) !== null) {
    // The it-* pages head each exercise with a .card-title carrying a .section-badge, and give the task in .section-instructions.
    const title = plainText(firstMatch(sm[2], /<h2\b[^>]*class="[^"]*\bex-title\b[^"]*"[^>]*>([\s\S]*?)<\/h2>/i)
      || firstMatch(sm[2], /<div\b[^>]*class="card-title"[^>]*>\s*<span\b[^>]*class="section-badge"[^>]*>[^<]*<\/span>([\s\S]*?)<\/div>/i));
    if (!title || sm[1] === '0') continue;
    lastStep = Math.max(lastStep, Number(sm[1]));
    const sub = plainText(firstMatch(sm[2], /<p\b[^>]*class="[^"]*\bex-subtitle\b[^"]*"[^>]*>([\s\S]*?)<\/p>/i)
      || firstMatch(sm[2], /<div\b[^>]*class="section-instructions"[^>]*>([\s\S]*?)<\/div>/i));
    tasks.push({ step: Number(sm[1]), title, subs: sentences(sub) });
  }
  tasks.splice(tasks.findIndex((t) => t.step === lastStep), 1);        // the last step is the submit screen
  tasks.forEach((t, i) => { t.label = 'Exercise ' + String.fromCharCode(65 + i); });
  if (!tasks.length) return null;
  if (GERMAN.test([aim, ...tasks.map((t) => t.title + ' ' + t.subs.join(' '))].join(' '))) return null;   // a page with German task text keeps no English intro

  // A page that already shows a reading preview (hand-written READING-PREVIEW) keeps that as its excerpt.
  let excerpt = '';
  if (!/READING-PREVIEW|<!-- PREVIEW/.test(html)) {
    // First reading paragraph with no gap in it (a gap would leave a stray number or blank in the quote).
    const rt = html.match(/<div\b[^>]*class="[^"]*\breading-text\b[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
    const para = rt && (rt[1].match(/<p\b[^>]*>[\s\S]*?<\/p>/gi) || []).find((x) => !/<select|<input|<textarea|_{2,}/i.test(x) && wordCount(plainText(x)) >= 15);
    if (para) excerpt = plainText(para.replace(/^(<p\b[^>]*>\s*)<(b|strong)\b[^>]*>\s*[A-Z]\s*<\/\2>/i, '$1'));   // drop a paragraph label ("A")
  }
  const unit = path.basename(file, '.html');
  const nExpl = Object.values(explanations[unit] || {}).reduce((n, sec) => n + Object.keys(sec.gaps || {}).length, 0);

  // Base: aim, task titles, explanation count. Then add, while they fit: each exercise's
  // first instruction sentence, the opening of the first text, then second and third
  // instruction sentences until the block reaches the target length.
  const taskText = (t, k) => `${t.label}: ${t.title}${/[.!?]$/.test(t.title) ? '' : '.'}` + (k ? ' ' + t.subs.slice(0, k).join(' ') : '');
  const lvl = tasks.map(() => 0);
  let useExcerpt = 0;
  const explTxt = nExpl ? `After you submit, ${nExpl === 1 ? 'the answer comes' : 'each of the ' + nExpl + ' marked answers comes'} with a short explanation in your results.` : '';
  const parts = () => [aim, ...tasks.map((t, i) => taskText(t, lvl[i])), useExcerpt ? 'The first text begins: “' + cutWords(excerpt, useExcerpt) + '”' : '', explTxt].filter(Boolean);
  const count = () => wordCount(parts().join(' '));
  let shownTasks = tasks.length;
  while (count() > INTRO_MAX && shownTasks > 1) { tasks.length = --shownTasks; }       // too many exercises: list the first ones
  if (count() > INTRO_MAX) return null;                                              // aim alone too long: skip, not trim mid-sentence
  const raise = (k) => {                                                              // one more sentence for each exercise that has it, while it fits and we are short
    for (let i = 0; i < tasks.length && count() < INTRO_TARGET; i++) {
      if (tasks[i].subs.length < k || lvl[i] >= k) continue;
      lvl[i] = k;
      if (count() > INTRO_MAX) lvl[i] = k - 1;
    }
  };
  raise(1);
  if (excerpt && count() < INTRO_TARGET) {
    for (const n of [45, 36, 30, 24, 18, 15]) { useExcerpt = n; if (count() <= INTRO_MAX) break; useExcerpt = 0; }
  }
  raise(2);
  raise(3);
  const words = count() + 4;                                                          // + the heading, "What you will do"
  const lang = pageMeta(html).lang;
  const li = tasks.map((t, i) => `    <li>${escText(taskText(t, lvl[i]))}</li>`).join('\n');
  const excerptHtml = useExcerpt ? `  <p>The first text begins: &ldquo;${escText(cutWords(excerpt, useExcerpt))}&rdquo;</p>\n` : '';
  return { words, markup: `<!-- INTRO:START — generated by scripts/build-head.js, do not edit by hand -->
<div class="card eol-intro" role="region" aria-labelledby="eol-intro-h" data-words="${words}"${/^en/i.test(lang || 'en') ? '' : ' lang="en"'}>
  <style>.eol-intro h2{font-size:1.05rem;margin:0 0 .6rem}.eol-intro p{margin:.5rem 0}.eol-intro ol{margin:.5rem 0;padding-left:1.4rem}.eol-intro li{margin:.35rem 0}</style>
  <h2 id="eol-intro-h">What you will do</h2>
${aim ? `  <p>${escText(aim)}</p>\n` : ''}  <ol>
${li}
  </ol>
${excerptHtml}${explTxt ? `  <p>${escText(explTxt)}</p>\n` : ''}</div>
<!-- INTRO:END -->
` };
}

function needsA11yLite(html) {
  if (/<script[^>]+src=["']\.{0,2}\/?exercise\.js/.test(html)) return false;
  return /classList\.add\(\s*['"](?:correct|wrong|right|pw-right|pw-wrong)['"]/.test(html);
}

function processFile(file) {
  const abs = path.join(ROOT, file);
  const original = fs.readFileSync(abs, 'utf8');
  // A forwarding page (an old address kept for saved links) is not a site page: leave it bare.
  if (/<meta\s+http-equiv=["']refresh["']/i.test(original)) return { file, skipped: 'redirect' };
  let html = GENERATED_BLOCKS.reduce(stripBlock, original);
  // Strip the title keyword first so everything derived from the title (og:title,
  // JSON-LD, breadcrumbs) uses the plain unit name; it goes back on before writing.
  const keyword = TK.keywordFor(file, html, NOINDEX);
  if (keyword) html = html.replace(/<title>([\s\S]*?)<\/title>/i, (_, t) => `<title>${TK.stripKeyword(t.trim())}</title>`);

  const headEnd = html.search(/<\/head>/i);
  if (headEnd === -1) return { file, skipped: 'no <head>' };

  // Strip the tags this script now owns, but only inside <head> — the body may
  // legitimately contain e.g. an <img> we must not touch.
  let head = html.slice(0, headEnd);
  let rest = html.slice(headEnd);
  for (const re of SUPERSEDED) head = head.replace(re, '');

  // A viewport meta is not optional; one page never had one.
  if (!/<meta\s+name=["']viewport["']/i.test(head)) {
    head = head.replace(/(<meta\s+charset=[^>]*>[ \t]*\r?\n?)/i,
      '$1<meta name="viewport" content="width=device-width, initial-scale=1.0">\n');
  }

  html = head + rest;

  // exercise.js injects its own skip link; only the other pages need one here.
  const framework = /<script[^>]+src=["']\.{0,2}\/?exercise\.js/.test(html);
  let wantsSkip = !framework && !/class=["']skip-link["']/.test(html);
  let noLandmark = false;
  if (wantsSkip) {
    const withMain = ensureMainLandmark(html);
    if (withMain) html = withMain;
    else { wantsSkip = false; noLandmark = true; }
  }

  // The overview goes in before the head block is built, so headBlock knows
  // whether this page needs the .qo-* styles. Its own markup carries no styles,
  // so it cannot affect supportsDark() or rendersBlankWithoutJs() below.
  const meta = pageMeta(html);
  const overview = overviewBlock(file, meta, html);
  const related = relatedBlock(file);
  let hasOverview = false;
  let hasRelated = false;
  const intro = introBlock(file, html);
  // The intro goes at the end of the welcome step, after the Start card, ahead of "At a glance": above the
  // form it pushed Start to 2089px on a phone with "Easier to read" on, and tests/dyslexia-start-position.spec.js
  // holds it under 900px. ponytail: moving it above the form is a one-line change here plus that spec's limit.
  const heroBlock = videoBlock(file) + (intro ? intro.markup : '') + (overview || '') + (related || '');
  if (heroBlock) {
    const withBox = insertAtEndOfWelcome(html, heroBlock) || insertAfterWelcomeHero(html, heroBlock);
    if (withBox) { html = withBox; hasOverview = !!overview; hasRelated = !!related; if (intro) introStats.push({ file, words: intro.words }); }
  }

  // The Abitur pages already print their own crumb nav; a second trail
  // would say the same thing twice.
  const crumb = /<nav\b[^>]*(?:aria-label=["']Breadcrumb["']|class=["'][^"']*crumb)/i.test(html) ? '' : crumbBlock(file, meta);
  let hasCrumb = false;
  if (crumb) {
    const withCrumb = insertCrumb(html, crumb);
    if (withCrumb) { html = withCrumb; hasCrumb = true; }
  }

  const tip = tipBlock(file, html, meta.lang);
  let hasTip = false;
  if (tip) { html = insertAt(html, tip.at, tip.markup); hasTip = true; }

  const count = countBlock(file, meta.lang);
  let staleDesc = '';
  if (count) {
    const withCount = insertAfterSubtitle(html, count);
    if (withCount) html = withCount;
    // The tagline and meta description are hand-written prose. If either states a
    // number, it should be this one — warn rather than rewrite, because only a
    // human can tell "14 tasks" from "14 countries".
    const n = hubItems(file).length;
    const stated = (meta.desc || '').match(/(\d+)\s+(?:tasks|exercises|Prüfungseinheiten|Übungen|Aufgaben)\b/);
    if (stated && Number(stated[1]) !== n) staleDesc = `meta description says ${stated[1]}, hub lists ${n}`;
  }

  const faq = faqSection(file, meta.lang);
  if (faq && /<\/main>/i.test(html)) {
    html = html.replace(/<\/main>/i, faq + '</main>');
  }

  html = html.replace(/<\/head>/i, headBlock(file, html, wantsSkip, hasOverview, hasTip, hasRelated, hasCrumb) + '</head>');
  if (hasFilm(file, html)) html = insertBar(file, html);
  if (wantsSkip) html = html.replace(/(<body[^>]*>\n?)/i, (m) => m + SKIP_LINK);

  const needsNoscript = framework || rendersBlankWithoutJs(html);
  if (needsNoscript) {
    html = html.replace(/(<body[^>]*>\n?)/i, (m) => m + (S.englishOnly(file) ? NOSCRIPT_EN : NOSCRIPT));
  }

  // Only the framework pages read EXPLAIN; the standalone pages have no
  // results screen to render it on.
  let hasExplain = false;
  if (framework && !hasOwnExplain(html) && /<\/body>/i.test(html)) {
    html = html.replace(/<\/body>/i, explainBlock(html) + '</body>');
    hasExplain = true;
  }

  html = TK.applyKeyword(html, keyword);

  if (!CHECK && html !== original) fs.writeFileSync(abs, html);
  return { file, changed: html !== original, noscript: needsNoscript, skip: wantsSkip, noLandmark, explain: hasExplain, staleDesc };
}

const files = [
  ...fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')),
  ...(fs.existsSync(path.join(ROOT, 'themen'))
    ? fs.readdirSync(path.join(ROOT, 'themen')).filter((f) => f.endsWith('.html')).map((f) => 'themen/' + f)
    : []),
].sort();

const introStats = [];
const results = files.map(processFile);
const changed = results.filter((r) => r.changed);
const skipped = results.filter((r) => r.skipped);
const withNoscript = results.filter((r) => r.noscript);
const withSkip = results.filter((r) => r.skip);
const withExplain = results.filter((r) => r.explain);
const noLandmark = results.filter((r) => r.noLandmark);

console.log(`build-head: ${files.length} pages scanned, ${changed.length} ${CHECK ? 'would change' : 'updated'}, ` +
  `${withNoscript.length} carry the no-JS banner, ${withSkip.length} got a skip link, ` +
  `${withExplain.length} carry inline explanations.`);
results.filter((r) => r.staleDesc).forEach((r) => console.log(`  ⚠️  ${r.file}: ${r.staleDesc}`));
const shortIntro = introStats.filter((r) => r.words < 100);
console.log(`build-head: ${introStats.length} start screens carry the "What you will do" intro; ${shortIntro.length} are under 100 words (page has little own text).`);
if (process.env.INTRO_LIST) shortIntro.forEach((r) => console.log(`  short intro (${r.words}): ${r.file}`));
noLandmark.forEach((r) => console.log(`  no obvious main landmark, skip link not added: ${r.file}`));
skipped.forEach((r) => console.log(`  skipped ${r.file}: ${r.skipped}`));

if (CHECK && changed.length) {
  changed.slice(0, 20).forEach((r) => console.log('  stale: ' + r.file));
  process.exitCode = 1;
}
