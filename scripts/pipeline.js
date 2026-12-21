/*
 * pipeline.js — the build graph, declared.
 *
 * WHY THIS EXISTS
 * The generators used to be a loop written down as a comment: CLAUDE.md and
 * .github/workflows/rebuild-indices.yml each hard-coded an order, and the rule
 * that build-head must run last lived only in prose. Two consequences, both of
 * which had already happened by the time this was written:
 *
 *   - build-quizzes.js and build-review-pages.js were left out of CI entirely,
 *     even though their output feeds build-exercise-data.js. Five review pages
 *     drifted behind the corpus without anything noticing.
 *   - nothing could check the ordering rule, so nothing did.
 *
 * Declaring nodes with their real inputs/outputs makes both mechanical: edges
 * are validated against the files they claim to carry, and a missing barrier
 * becomes a build failure instead of a lost comment. See scripts/build.js.
 *
 * EDGE TYPES
 *   needs — a data or write-after-write edge. Valid only if the parent's
 *           outputs overlap this node's inputs; build.js rejects one that
 *           doesn't, which is the "fake edge" test.
 *   after — a pure ordering barrier, no overlap required, so the overlap rule
 *           can never delete it. Nothing uses it today: every edge below is a
 *           real data or write-after-write dependency. It exists so a future
 *           ordering-only edge can be declared without weakening `needs`.
 *
 * Globs are matched by build.js's tiny matcher: `*` matches within one path
 * segment, so `*.html` is root-only and `themen/*.html` must be named
 * separately. That is deliberate — build-head.js walks both, build-hub.js
 * neither.
 */

// Nodes are listed in a readable order; build.js topologically sorts them, so
// this order carries no meaning and reordering the array changes nothing.
const NODES = [
  {
    id: 'quizzes',
    run: 'scripts/build-quizzes.js',
    inputs: ['data/quizzes.json'],
    outputs: ['quiz-*.html'],
  },
  {
    id: 'review',
    run: 'scripts/build-review-pages.js',
    inputs: ['data/explanations.json', '*.html'],
    outputs: ['*-review.html'],
  },
  {
    id: 'exercise-data',
    run: 'scripts/build-exercise-data.js',
    // Scans every page in the repo root, so it must follow anything that
    // writes one — the quiz and review pages are 16 of the 182 entries it
    // produces.
    needs: ['quizzes', 'review'],
    inputs: ['*.html'],
    outputs: ['data/exercises.json'],
  },
  {
    id: 'answer-keys',
    run: 'scripts/build-answer-keys.js',
    // Scans every page for its checkDropdowns calls, so like `exercise-data` it must
    // follow anything that writes one — the generated quiz and review pages are
    // graded pages too, and 12 of the 171 units it emits are review pages.
    //
    // No edge to `head`: build-head.js only rewrites the HEAD:*/NOSCRIPT:*/SKIP:*
    // blocks, which contain no graded call, and this node's output overlaps nothing,
    // so the missing-barrier check has nothing to enforce either way.
    needs: ['quizzes', 'review'],
    inputs: ['*.html', 'data/explanations.json'],
    outputs: ['data/answer-keys/*.json'],
  },
  {
    id: 'hub',
    run: 'scripts/build-hub.js',
    needs: ['exercise-data'],
    inputs: ['data/exercises.json', 'data/topics.json'],
    outputs: ['activities.html', 'index.html'],
  },
  {
    id: 'category-hubs',
    run: 'scripts/build-category-hubs.js',
    needs: ['exercise-data'],
    // The per-category hubs (`*-activities.html`) were the last hand-maintained
    // link in the chain: a new exercise reached the registry, the filter index,
    // the sitemap and the hub's own JSON-LD automatically, but its visible card
    // did not. That is how 9g-australia-passive-forms.html ended up listed in
    // 9g-activities.html's ItemList with no card a student could click.
    //
    // It reads *.html because a card for an exercise nobody has written one for
    // is derived from that exercise's own page (its emoji and description).
    inputs: ['data/exercises.json', 'data/hub-cards.json', '*.html'],
    outputs: ['*-activities.html', 'data/hub-cards.json'],
  },
  {
    id: 'wordpress-hub',
    run: 'scripts/build-wordpress-hub.js',
    needs: ['exercise-data'],
    // The desired button labels for WordPress page 1763. This node writes a data
    // file and nothing else: CI has no WordPress credentials and the WP MCP is a
    // session tool, so the graph owns the answer and a session applies it. That
    // is the whole point — the counts drift when nobody computes them (six of
    // fourteen were wrong on 2026-09-09, Year 10 Gymnasium by seven).
    inputs: ['data/exercises.json'],
    outputs: ['data/wordpress-1763.json'],
  },
  {
    id: 'topic-pages',
    run: 'scripts/build-topic-pages.js',
    // Reads the same file as `hub` and writes a disjoint set. There is no edge
    // between the two: running them in sequence was a comment's idea, not a
    // dependency.
    needs: ['exercise-data'],
    // data/lastmod.json is read for the JSON-LD dates, the same way `head`
    // reads it: the committed store, with page-hash.js giving the answer
    // `lastmod` will store. The dated block is left out of the hash.
    inputs: ['data/exercises.json', 'data/topics.json', 'data/noindex.json', 'data/lastmod.json'],
    outputs: ['themen/*.html', 'themen/themen.css', 'sitemap.xml'],
  },
  {
    id: 'head',
    run: 'scripts/build-head.js',
    // The barrier. Every generator above rewrites whole files and drops the
    // HEAD:*/NOSCRIPT:* blocks, so this has to restore them afterwards. These
    // are genuine write-after-write edges, not ordering hints: build-head.js
    // walks root *.html AND themen/*.html (see scripts/build-head.js:250-252),
    // so its globs overlap every one of these nodes' outputs.
    //
    // It also reads data/exercises.json now — the JSON-LD it emits and the
    // "Auf einen Blick" box both describe the exercise the page is, and that
    // description lives in the registry, not in the markup. Hence the extra
    // edge to `exercise-data`: a data edge, not an ordering hint.
    //
    // data/explanations.json is an input for the same reason: the EXPLAIN block
    // inlines each page's own entry so exercise.js stops downloading all of
    // them. Nothing in the graph writes that file (it is hand-authored, via the
    // add-explanations skill), so it needs no edge — only the input.
    needs: ['hub', 'category-hubs', 'topic-pages', 'quizzes', 'review', 'exercise-data'],
    // data/lastmod.json and sitemap.xml are read for the JSON-LD dates. lastmod
    // writes both after this runs; head reads the committed store and computes
    // the same answer with page-hash.js, so the order is safe — see that file.
    inputs: ['*.html', 'themen/*.html', 'data/exercises.json', 'data/topics.json',
             'data/explanations.json', 'data/noindex.json', 'data/lastmod.json', 'sitemap.xml'],
    outputs: ['*.html', 'themen/*.html'],
  },
  {
    id: 'lastmod',
    run: 'scripts/build-lastmod.js',
    // Must run after every page writer (only sitemap-index, which writes no
    // page, comes later), and that is the whole reason it is a node rather than a few
    // lines inside build-topic-pages.js. It stamps <lastmod> by hashing each
    // page's final content, so it has to run after every generator that
    // rewrites one — build-head.js rewrites all of them, and runs after
    // topic-pages. A hash taken any earlier goes stale the moment head touches
    // the file, and the dates churn on the next build.
    //
    // Both edges are real data edges, not ordering hints: `head` writes the
    // *.html this hashes, and `topic-pages` writes the sitemap.xml it reads and
    // rewrites. The `topic-pages` edge is declared for that data dependency, not
    // to satisfy the missing-barrier check — both nodes write sitemap.xml, but
    // the ordering that check wants already holds transitively through `head`.
    needs: ['head', 'topic-pages'],
    inputs: ['*.html', 'themen/*.html', 'sitemap.xml', 'data/lastmod.json'],
    outputs: ['sitemap.xml', 'data/lastmod.json'],
  },
  {
    id: 'sitemap-index',
    run: 'scripts/build-sitemap-index.js',
    // Splits the finished sitemap.xml into one child per section (school, adult,
    // ielts, esl, de, general) under sitemap-index.xml, so Search Console can
    // report indexing per section. A real data edge: it copies the <lastmod>
    // dates `lastmod` stamps, so it must read sitemap.xml after that node.
    // It is also the only writer of robots.txt, which points at the index.
    needs: ['lastmod'],
    inputs: ['sitemap.xml'],
    outputs: ['sitemap-*.xml', 'robots.txt'],
  },
];

// Validators: leaf nodes with no outputs. All three read authored, committed
// state — none reads a generator's product — so they run before the build and
// fail fast. Checked rather than assumed:
//   test-scoring.js          reads exercise.js only
//   topic-pool.js            reads topic-pool.json + the repo file listing
//   esl-grammar-pool.js      reads esl-grammar-pool.json + the repo file listing
//                            (separate registry from topic-pool.json — see
//                            esl-grammar-exercise-draft skill)
//   validate-explanations.js reads data/explanations.json + root *.html,
//                            matching pages by `var UNIT`
//   test-payload-flatten.js  reads exercise.js only. It pins the shape the Make
//                            webhook receives, including the (blank) marker for an
//                            unanswered gap — the thing make-grader.js parses back.
//   test-wrong-summary.js    reads exercise.js only. Pins eolWrongSummary(), the
//                            wrong-answer list every submission now carries so the
//                            Make scenarios need no grading module of their own.
//   test-search-opportunities.js reads scripts/search-opportunities.js only. Pins
//                            the Search Console import (CSV parsing, leaks, gaps).
//   test-ielts-email.js      reads exercise.js + apps-script.gs. Pins the IELTS
//                            email path: no name or class sent, one IELTS tab.
//   test-sitemap-index.js    reads scripts/build-sitemap-index.js only (pure
//                            functions; no generated file). Pins the sections.
//   test-title-keyword.js    reads scripts/title-keyword.js only (pure functions).
//                            Pins the once-only "– Englisch Klasse N" title ending.
//   test-lesson-checks.js    reads scripts/verify-exercise.js only. Pins the STYLE.md
//                            §2.5 lessons that are enforced as checks.
const VALIDATORS = [
  { id: 'validate-explanations', run: 'scripts/validate-explanations.js' },
  { id: 'validate-data', run: 'scripts/validate-data.js' },
  { id: 'test-scoring', run: 'test-scoring.js' },
  { id: 'test-grades', run: 'test-grades.js' },
  { id: 'test-payload-flatten', run: 'test-payload-flatten.js' },
  { id: 'test-wrong-summary', run: 'test-wrong-summary.js' },
  { id: 'test-search-opportunities', run: 'test-search-opportunities.js' },
  { id: 'test-ielts-email', run: 'test-ielts-email.js' },
  { id: 'topic-pool', run: 'topic-pool.js' },
  { id: 'esl-grammar-pool', run: 'esl-grammar-pool.js' },
  { id: 'test-sitemap-index', run: 'test-sitemap-index.js' },
  { id: 'test-title-keyword', run: 'test-title-keyword.js' },
  { id: 'test-lesson-checks', run: 'test-lesson-checks.js' },
];

// Checks that run AFTER the build, because they read what the generators wrote
// rather than what a human authored. Keeping them out of VALIDATORS is the whole
// point: run before the build, validate-schema.js would be inspecting the
// previous run's output and would pass on a tree it had never seen.
//   check-syntax.js          parse-checks every *.js plus every inline <script>
//                            in the pages. It belongs here rather than in
//                            VALIDATORS because build-head.js now GENERATES an
//                            inline <script> (the EXPLAIN block) — run before
//                            the build it would be parsing the previous run's
//                            output, exactly the trap described above.
//   check-undefined-calls.js a page must not call a function that exists
//                            nowhere: check-syntax only parses, so
//                            10c-london-slang shipped calling submitAnswers()
//                            and showMsg(), neither defined (fixed in #95).
//                            Post-build for the same reason as check-syntax:
//                            it reads the generated inline <script>s too.
//   check-grade-table.js     exercise.js owns the single shared Punktetabelle,
//                            but a self-contained timed test (the
//                            uni-pm-vocabulary.html pattern) cannot load it and
//                            must inline a copy to grade at all. Edit the shared
//                            table and those copies would silently keep grading
//                            on the old thresholds, with nothing on screen
//                            looking wrong. This fails the build on that drift.
//   test-make-grader.js      reads data/answer-keys/, which build-answer-keys.js
//                            has just written — so it is a post-build check for the
//                            same reason validate-schema.js is. It grades a
//                            100%-correct submission for every unit and requires
//                            full marks: the exact regression that shipped on
//                            2026-09-07, when the live grader scored every paper
//                            0/N and the AI told the teacher so.
//   test-item-analysis.js    reads data/answer-keys/ (one real key) plus
//                            apps-script.gs. Pins agent #11's item analysis:
//                            the Node and Apps Script counts agree, and no name,
//                            class, email or one-off typed answer reaches output.
const CHECKERS = [
  { id: 'validate-schema', run: 'scripts/validate-schema.js' },
  { id: 'check-exercises-data', run: 'scripts/check-exercises-data.js' },
  { id: 'check-syntax', run: 'scripts/check-syntax.js' },
  { id: 'check-undefined-calls', run: 'scripts/check-undefined-calls.js' },
  { id: 'check-select-labels', run: 'scripts/check-select-labels.js' },
  // Tier 10 pilot: every H2/H3 on the topics in topic-headings.js names the
  // topic, so a chunk AI search lifts out of the page still says what it is.
  { id: 'check-topic-headings', run: 'scripts/check-topic-headings.js' },
  // themen/ ledes and descriptions state the count of exercises the page really lists (Tier 19b item 1).
  { id: 'check-topic-counts', run: 'scripts/check-topic-counts.js' },
  { id: 'check-links', run: 'scripts/check-links.js' },
  // Every <img> carries alt, width and height (layout shift, accessibility, image search).
  { id: 'check-images', run: 'scripts/check-images.js' },
  { id: 'check-grade-table', run: 'scripts/check-grade-table.js' },
  // _config.yml's Jekyll exclude list must not name anything a served page loads or links.
  { id: 'check-jekyll-exclude', run: 'scripts/check-jekyll-exclude.js' },
  // Indexable pages keep <meta name="description"> at ≤ 160 characters (Tier 15).
  { id: 'check-meta-descriptions', run: 'scripts/check-meta-descriptions.js' },
  // The IELTS pages' English-only test is written out in schema.js, exercise.js
  // and consent.js; this fails the build if the three patterns drift apart.
  { id: 'check-english-only', run: 'scripts/check-english-only.js' },
  // A vocab test must not print a word it also asks the student to produce.
  // Both live pages did: 9c's instructions said "type the term" while "term"
  // was in its bank, and 9g's heading reads "G'day Australia!" while "G'day"
  // was in its bank. Each page declares the offenders in UI_WORDS and keeps
  // them out of Sections B and C; this fails the build on an undeclared one.
  { id: 'check-test-leaks', run: 'scripts/check-test-leaks.js' },
  // A choice must be undoable until Check: the Abitur click-to-order widget
  // locked each card on first click with no way back (fixed 2026-10-16).
  { id: 'check-reversible-choices', run: 'scripts/check-reversible-choices.js' },
  { id: 'test-make-grader', run: 'test-make-grader.js' },
  { id: 'test-item-analysis', run: 'test-item-analysis.js' },
  // Every file a skill names must exist (a missing one was only caught after merge
  // by the Site Watchdog, 13 Nov, fixed in #349). Exits 1 on any MISS.
  { id: 'audit-skills', run: 'scripts/audit-skills.js' },
];

// Generators deliberately left outside the graph. Their inputs change roughly
// never, build-og-card needs Playwright (not a repo dependency), and both
// commit their output — so they are documented as manual rather than pretended
// into the automation.
const MANUAL = [
  { id: 'icons', run: 'scripts/build-icons.js' },
  { id: 'og-card', run: 'scripts/build-og-card.js' },
  // Same reasoning: source images change roughly never, it needs Chromium's
  // canvas encoder, and the .webp it writes is committed alongside the .png.
  { id: 'optimise-images', run: 'scripts/optimise-images.js' },
  // Not a generator at all: it turns one sitting's marks into printable
  // feedback sheets. It writes nothing into the site, takes a student-data
  // file that must never be committed, and needs Playwright for the PDF.
  { id: 'marking-handout', run: 'scripts/marking-handout.js' },
];

// Aggregate outputs: files every page-adding PR used to rewrite, so any two open
// PRs conflicted in them (15 open PRs on 2026-10-30, conflicts daily). Off main,
// build.js builds and checks the full tree, then puts these back to the
// branch's merge-base, so a PR never carries them. rebuild-indices.yml rebuilds
// them on main after every merge (`build.js --full`).
//
// Two files are part-authored, so build.js restores only their aggregate part:
//   data/lastmod.json   — entries for the pages below go back to the base value;
//                         the PR's own pages keep theirs, or their dates would
//                         move to "today" every time CI runs.
//   data/hub-cards.json — cards the build derived for pages new on the branch
//                         are dropped (main derives them again); hand edits to
//                         existing cards stay in the PR.
const SHARED = [
  'sitemap.xml', 'sitemap-*.xml', 'robots.txt',
  'data/exercises.json', 'data/wordpress-1763.json',
  'data/answer-keys/index.json', 'data/answer-keys/*-review.json',
  'activities.html', 'index.html', '*-activities.html', '*-review.html',
  'themen/*.html',
];

module.exports = { NODES, VALIDATORS, CHECKERS, MANUAL, SHARED };
