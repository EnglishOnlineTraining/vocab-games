# docemus · EnglishOnline.training — Project Guide

This file is loaded in every session, so it holds **rules and pointers only**. Reference material
lives in `docs/claude-reference/` — read the file named in "Where things live" when the task needs it.

## What this project is
Static HTML exercise pages for English learners, hosted on GitHub Pages and linked from a WordPress
site. Pages are standalone HTML sharing `exercise.js` and `style.css`; generated files (hubs, indices,
sitemap, `<head>`) come from `node scripts/build.js` — see "Adding a new exercise".

**Live URL:** `https://activities.englishonline.training/` (fallback `https://englishonlinetraining.github.io/vocab-games/`)  
**WordPress site:** `englishonline.training` (blog ID `65893384`, Simple plan — no SFTP)  
**GitHub repo:** `https://github.com/EnglishOnlineTraining/vocab-games`  
**Teacher email:** `learn@englishonline.training`

## Coding rules — Ponytail (`AGENTS.md`)
All code in this repo follows `AGENTS.md`: reuse before writing, the shortest diff that is
correct, a `ponytail:` comment naming any known ceiling, and one runnable check left behind for
non-trivial logic — an E2E spec in `tests/` by preference. Imported here so every session loads it:

@AGENTS.md

---

## Rules that keep getting missed

1. **Student data stays out of Claude files.** Never write a student's name, or anything that
   identifies a student, into `CLAUDE.md`, memory, skills, `docs/`, commit messages, PR text or
   code comments. Say "a student with dyslexia", not who. Submissions, marking output and
   feedback PDFs contain names, so they go in `CLAUDE OUTPUTS` — **never in this repo**, which
   publishes to GitHub Pages.
2. **Learning needs are told per session, not remembered.** When Shaun says a student has dyslexia,
   don't assess spelling in that student's work for that session. The Class Test Marker artifact has
   a dyslexia toggle for this, and every timed test has a dyslexia box the student ticks (`exam.js`).
   Don't save who it applies to.
3. **Public contact email: `learn@englishonline.training`** (replaced `englishonlinetraining@pm.me`,
   2026-10-16). MailerLite emails send from it (domain verified 2026-10-15); use no other
   sender. The school address (`@docemus.de`) is private: never on the website, public pages,
   outreach or marketplace listings. Personal addresses neither.
4. **Outreach, listings and descriptions never name Klett.** Describe content as aligned to the
   German school curriculum and used or tested in real classrooms. Internal files (the topic
   pools) may keep the textbook names.
5. **Work in your own worktree on a new branch from `origin/main`. Never switch, create or commit on a
   branch in the main clone (`~/Documents/GitHub/vocab-games`)** (Shaun, 2026-11-15): another session's
   uncommitted work may be there, and on 2026-11-12 two sessions switched it between their branches twice in
   an hour. A session the desktop app or `/coordinate` starts already has a worktree. Any other session
   enters one with the app's `EnterWorktree`. Do not create git worktrees or new clones by hand. A read-only
   look at main needs no branch: use `git show origin/main:<path>`. Run `git fetch` first. Do not use the old
   clone at `Claude Files/vocab-games`; it can be far behind.
6. **Pushing to `main` publishes to students immediately.** Check the changed pages, and don't
   push or merge without being asked.
7. **Don't change production email routing or edit live WordPress pages without asking** (see
   Known traps).
8. **List what a rewrite loses before Shaun approves it.** For any WordPress edit or rebuilt page,
   first line: "nothing lost", or name each missing element of the old version (exercise links,
   tables, forms, quizzes, schema, internal links, CTAs, noindex state).
9. **Never delete, unpublish, stub or noindex a page with ≥ 600 words or any click in the last
   90 days** unless Shaun names that page.

10. **"Printable" means black and white.** When Shaun asks for printable material, use black on white
    only: no colour, no grey fills, no `print-color-adjust: exact`; tell boxes apart with solid, dashed or
    dotted borders. Use the template's PRINTABLE block and `check-worksheet.sh <file> --bw`. Otherwise
    colour is fine.
11. **Every page brief carries a commercial-intent tag:** the one money page it feeds (`/business-english/`,
    a Payhip pack, an eduki listing), linked from the new page. Backlog Tier 12.1 in `docs/seo-backlog.md`.
12. **Publishing cap: 2 new indexable SEO-driven pages a week across both sites, no batches.** Lesson pages
    are exempt (Shaun, 2026-10-15). Backlog Tier 12.2 in `docs/seo-backlog.md`.
13. **Printed exams: the task box goes at the start**, before the text. **LRS papers** (Shaun, 2026-11-30):
    a number on every text line, portrait, 60–70 characters per line (BDA guidance), sans-serif ≥ 12 pt,
    1.5 line spacing. LRS line breaks differ from the standard paper, so the marking guide gives both line
    references. With LRS NTA, spelling is not assessed.

---

## The nine learning-design rules — apply to ALL learning material (Shaun, 2026-11-30)

The heart of every project: online pages, worksheets, eduki and 4teachers material, slides.
Detail and the self-review checklist: **`docs/learning-design-checks.md`** — read it before building.

1. Open with retrieval, not new input.
2. Include one spaced-recall item from earlier material.
3. State the outcome as an action ("By the end, you can …").
4. One target point per section.
5. Signal the target language: bold its first 2–3 uses, nothing else.
6. Cut redundancy: each instruction appears once.
7. Anchor free writing in a concrete scenario (situation, audience, purpose).
8. Make feedback specific: show which items were wrong and why.
9. Accessible by default.

**Printed material:** apply the idea of each rule on paper (e.g. a short recall question first, a marking
guide or model answer as the feedback). Where a rule doesn't fit the format (e.g. a fixed textbook task), say
which one and why in your summary; never skip one silently.

**Exception: exams.** The nine rules don't apply to exams (online or printed); they follow their own
format and rule 13.

---

## AI authoring workflow — Kimi authors, Claude reviews (added 2026-09-22)

`/kimi fix <task>` on an **issue** → Kimi (author-model) drafts a patch, validates it
against this repo's own build graph, and opens a PR labelled `ai-authored`.
PRs are reviewed against `STYLE.md` by a Claude Code subagent when Shaun asks (the
`/claude review` comment workflow was retired 2026-10-16). Humans merge.

- **`STYLE.md` (repo root) is the canonical contract for ALL AI-generated work in this
  repo.** When STYLE.md and habit disagree, STYLE.md wins; deviations belong in the PR's
  "Deviations" section.
- Setup, guardrails and manual steps (secrets, WordPress label updates): **`docs/ai-workflow.md`**.

---

## Language rule — English-only task content (Shaun, 2026-09-03)

**Gymnasium work never contains German. Oberschule work contains German only when
Shaun specifically asks for it.** This covers everything a student is asked to work
with: word lists, definitions, glossaries, task instructions, answer options,
explanations. A German gloss lets a student match two strings and move on without
processing the English, which is the one thing these pages exist to make them do —
so define an English word with simpler English words instead of translating it.

Applies whatever language the source material is in. Klett word lists are
English–German; read the German to be sure which sense is meant, then write the
English definition for that sense and drop the German.

**University (`uni-`) pages contain no German at all** (Shaun, 2026-10-27): not in the task, the
site chrome, the score card or the backup email. The level is too high for glosses, and many
university learners don't speak German. Like `ielts-`, they are English-only pages
(`eolEnglishOnly()` / `englishOnly()` / consent.js `EN`, kept in step by
`scripts/check-english-only.js`), and they send no German `Note`.

**Not covered by this rule** (deliberate, and documented elsewhere in this file):
the site chrome `exercise.js` and `build-head.js` inject site-wide (breadcrumb,
footer, practise button, rubric, the German half of the no-JS banner,
`og:image:alt`, the German names in the JSON-LD), the `themen/` topic pages, and
the ten `gr-*` pages — those target German search traffic and are marked `lang="de"`.
The **grade scale is also exempt**: `Note 1 (Sehr gut)` … is the official German
scale, it lives in `exercise.js`, and `scripts/check-grade-table.js` fails the build
if a page's copy diverges.

Audited 2026-09-03: the only page in the corpus that broke this was
`9g-summer-revision.html` (a German glossary under a reading text), now English.
`7c-dictionary-skills.html`, `msa-c-american-dream.html` and
`msa-c-speaking-discussion.html` still carry German — all Oberschule, and in the
dictionary-skills page the German *is* the exercise. Ask before changing those.

---

## Verify before calling a task done

State a brief success criterion per step before doing it, and check it before moving on —
"add scoring" becomes "pass a `scoreKey`, confirm `#score-display` renders, confirm the payload
carries `score`/`grade`"; "fix the bug" becomes "reproduce it, then confirm the fix removes it."
Weak criteria ("make it work") lead to false-done reports; a stated check makes verification
happen instead of being assumed. Run `node scripts/build.js` and `node test-scoring.js` /
`node scripts/validate-explanations.js` where relevant, and for UI changes, load the page over
HTTP and click through it. Browser checks are the Playwright specs in `tests/` (`npm test`; see
`docs/claude-reference/build-and-sitemaps.md`). Before a PR, `npm run check` runs `build.js --check` (which includes those
checks) and the Playwright suite: commit first, since `--check` fails on uncommitted generated files.

---

## Known traps — read before editing live WordPress, Make, or testing submissions

Each has cost real time or broken live pages. Full detail: `docs/claude-reference/traps.md`.

- **WP pages 1763 (`/activities/`) and 1997 (`/it-english/`) have stale block-editor state.** Never
  open them in the block editor. Edit through the API (`pages.update`). Never send back `content`
  fetched without `context: "edit"` — it returns rendered HTML and destroys dynamic blocks (a
  contact form was flattened this way twice). Verify after every write. Button counts on 1763 drift;
  spot-check them against the real numbers.
- **`isTestMode()` makes submissions silently no-op on localhost.** A submission test on `localhost`
  proves nothing — serve it from a non-localhost host.
- **`nextStep()` overwrites any message `validateStep()` sets** in `#step<n>-error`. Give a custom
  message its own element id.
- **Six live `uni-*` pages submit to a personal Proton address, not the canonical teacher email.**
  Open discrepancy — don't "fix" it without asking.
- **On a branch, `build.js` leaves the shared aggregates (sitemaps, hubs, `exercises.json`) at the
  merge-base; `main`'s bot rebuilds them after the merge.** So a new page is missing from the local
  hub: that is expected, don't "fix" it or commit `--full` output. After merging `main` into a
  branch, still run `node scripts/build.js` and commit. Details: `build-and-sitemaps.md`.
- **The Make webhook payload arrives as ONE field called `payload`.** Read "The webhook payload
  arrives as ONE field…" in `submission-routing.md` before touching either Make scenario; getting it
  wrong silently wrote blank rows and dropped most submissions from June to 2026-09-04.

---

## Classes, year groups and routing at a glance

**Current classes (Shaun, 2026-10-02, for about the next 9 months): 8C, 9G, 9C, 10G, 10C.** New
exercise drafting is for these five only. Existing pages for any other class stay live; don't
build new ones unless Shaun asks.

| Prefix | Level | Current class? | Webhook |
|---|---|---|---|
| `8c-` | Y8 Oberschule, ~A2 | **yes (8C)** | Year 7 |
| `9g-` | Y9 Gymnasium | **yes (9G)** | Year 9 |
| `9c-` | Y9 Oberschule | **yes (9C)** | Year 9 |
| `10g-` | Y10 Gymnasium, ~B2/C1 | **yes (10G)** | Year 9 |
| `10c-` | Y10 Oberschule, ~B1/B2 | **yes (10C)** | Year 9 |
| `7g-` `7c-` (`7a-` → treat as `7g-`), `8g-` | Y7, Y8 Gymnasium | no, existing pages only | Year 7 |
| `msa-c-` | MSA exam practice | not a current class; pages stay live | Year 9 |
| `abitur-` | Abitur writing packs | not a current class; pages stay live | Abitur (own) |
| `be-` `uni-` `it-` | Business, University, IT English | not a current class; pages stay live | Apps Script |

`topic-pool.json` has `9g` (built pages registered, plus open ideas drawn from the Green Line 5
contents pages; CEFR ~B1/B2, confirmed by Shaun 2026-10-06) and `9c` (built pages registered, plus open ideas from the Orange Line 5 contents
pages; CEFR ~A2/B1, confirmed by Shaun 2026-10-06).
Textbook pools and CEFR detail: `docs/claude-reference/years-and-topics.md`. The scheduled
`daily-exercise-draft` rotation is **retired** (Shaun, 2026-10-06): no scheduled task or routine runs it,
and pages are drafted on request only. The skill itself still exists.

**Webhooks** (used as `SHEET_URL`; the scenarios do no per-unit routing, so the `Unit` column tells rows apart):
```
Year 7 / Y8   https://hook.eu1.make.com/1gx46wea33yguetah95oy4j8asbyafqm
Year 9 / Y10 / MSA   https://hook.eu1.make.com/c7l77qol3rrinfo0qjjol38uy1flvkhj
Abitur   https://hook.eu1.make.com/wdia5iljcraay8rfqijkacgb5i9jjfod
```
Business / IT / ESL / IELTS use the **online** Apps Script sheet. **Every `uni-` page uses the university
sheet** (Shaun's names; both in `submission-routing.md`; `verify-exercise.js` fails a `uni-` page that doesn't).
**`_template.html`'s default `SHEET_URL` is the Online sheet, right only for `be-`, `it-`, `esl-` and `ielts-` pages — for any other prefix replace it with the webhook above.** `verify-exercise.js` checks this by prefix.

---

## Adding a new exercise — checklist

1. **Copy `_template.html`**, name it `<prefix>-<topic>.html`, fill in every `TODO`.
2. **Set `UNIT`** to a unique kebab-case string matching the filename, and **`SHEET_URL`** to the correct
   webhook above.
3. **Pass a `scoreKey`** to each `checkDropdowns()` call you want graded (`'exA'`, `'exB'`…). Skip for
   pure free-text pages. Step navigation, copy/paste blocking and the score card are in `exercise.js`.
4. **For `8g/8c/9g/9c/10g/10c`, add or update the entry in `topic-pool.json`** (`status: "built"`, with its
   `file`). The build fails without it. Check `node topic-pool.js <category>`.
5. **Fill in `<meta name="description">` and `<link rel="canonical">`** (placeholders in the template; the
   canonical must match the filename exactly).
6. **Run `node scripts/build.js`** before committing. It regenerates `data/exercises.json`, the filterable
   index, hubs, `<head>` and `sitemap.xml`; the order lives in `scripts/pipeline.js`. On a branch the
   index, hubs and sitemaps are checked but not kept: `main`'s bot writes them after the merge. Also run
   `node scripts/verify-exercise.js <file>`.
7. **Update WordPress page 1763** through the API only, once the page is on `main` (its counts come
   from `data/wordpress-1763.json`, which the bot writes then), and spot-check its "(N exercises)" counts.
8. **Commit and push.** `main` is what GitHub Pages serves. Never put student data in the commit.

---

## Where things live

Old section names still appear in skills and code comments; this table maps them.

| Read this | When the task touches |
|---|---|
| `docs/claude-reference/traps.md` | "Known traps": WordPress page state, `isTestMode`, `nextStep`, personal-address pages |
| `docs/claude-reference/years-and-topics.md` | Year 7/9 status, "Year 8 & Year 10", CEFR levels, textbook "Topic pools" |
| `docs/claude-reference/submission-routing.md` | "Submission routing", Make scenarios, MSA grading, Abitur webhook, Apps Script URLs |
| `docs/claude-reference/exercise-framework.md` | "Standard features", Score + Note, "Review-page explanations", practise mode, accessibility, writing rubric, spaced-review pages, shared `<head>`, hub cards, WordPress hub, build graph, `exercise.js`, structured data |
| `docs/claude-reference/build-and-sitemaps.md` | Generated files and what to edit instead, the `<!-- NAME:START -->` blocks in pages, merging `main` into a branch, sitemaps and `robots.txt`, `build.js --check` / `--write-graph` |
| `docs/claude-reference/hubs-seo-and-tests.md` | "Class review tests", unlisted tests, timed tests' shared files (`exam.js`, `exam.css`, `class-test.css`, `vocab-test.css`) and dyslexia box, breadcrumb/footer, filterable index, `index.html`, `themen/`, auto-rebuild, `data/noindex.json`, internal links, IndexNow (not Google), marking handouts |
| `docs/claude-reference/state-machines.md` | Changing a page lifecycle: steps, submit, practise results, drafts, a timed test's start/stop (`examPhase`) |
| `apps-script.gs` | The Apps Script handler (code is not duplicated in this file) |
| `style.css` | CSS design tokens (not duplicated in this file) |
| `docs/backlog.md` | "What's open", or adding any backlog item: it names the one file per area (SEO, content/WordPress, engineering, UX, agents) and lists the top items |
| `docs/seo-backlog.md` | Any SEO, GEO, AI-search or Search Console work — new SEO backlog items go here, not in `eol-backlog-plan.md` |
| `topic-pool.json`, `STYLE.md`, `docs/ai-workflow.md` | Topic status, the AI-authoring style contract, the Kimi/Claude workflow |
