# EnglishOnline.training — Project Guide

This file is loaded in every session, so it holds **rules and pointers only**. Reference material lives in
`docs/claude-reference/`; "Where things live" (bottom) says which file to read for a task.
**If two instructions conflict, one looks stale, or you are unsure: stop and ask Shaun. Don't pick one silently.**

## What this project is
Static HTML exercise pages for English learners, hosted on GitHub Pages and linked from a WordPress
site. Pages are standalone HTML sharing `exercise.js` and `style.css`; generated files (hubs, indices,
sitemap, `<head>`) come from `node scripts/build.js`. Setup: `npm install` (Playwright tests).

**Live URL:** `https://activities.englishonline.training/` (fallback `https://englishonlinetraining.github.io/vocab-games/`)  
**WordPress site:** `englishonline.training` (blog ID `65893384`, Simple plan — no SFTP)  
**GitHub repo:** `https://github.com/EnglishOnlineTraining/vocab-games`  
**Teacher email:** `learn@englishonline.training`

## Session start
1. `git fetch`. Check you are not in the main clone (rule 5).
2. Read the reference file(s) for your task in "Where things live".
3. Task vague? Check `docs/backlog.md`, then ask.

## Coding rules
**Coding rules:** all code follows `AGENTS.md` (Ponytail): reuse before writing, the shortest correct diff,
a `ponytail:` comment naming any known ceiling, one runnable check for non-trivial logic.

@AGENTS.md

## Which file wins
- Safety, privacy, approvals: **this file**.
- Engineering practice: `AGENTS.md`.
- Style of AI-generated work: `STYLE.md` (when STYLE.md and habit disagree, STYLE.md wins).
- Implementation detail: the matching file in `docs/claude-reference/`.
- Cloud sessions also get git instructions from the session (which branch to use); they never allow
  pushing to `main`.
- On a direct conflict, this file wins.

---

## Rules that keep getting missed

Other files cite these by number: **never renumber them**; add new rules at the end.

1. **Student data stays out of Claude files.** Never write a student's name, or anything that
   identifies a student, into `CLAUDE.md`, memory, skills, `docs/`, commit messages, PR text,
   code comments, tests or fixtures (use invented names). Say "a student with dyslexia", not who.
   Submissions, marking output and feedback PDFs contain names, so they go in `CLAUDE OUTPUTS` on
   the Mac, or the session scratchpad in a cloud session (sent to Shaun with the file tool) —
   **never in this repo**, which publishes to GitHub Pages.
2. **Learning needs are told per session, not remembered.** When Shaun says a student has dyslexia,
   don't assess spelling in that student's work for that session. With LRS NTA, spelling is not
   assessed. The Class Test Marker artifact has a dyslexia toggle for this, and every timed test has
   a dyslexia box the student ticks (`exam.js`). Don't save who it applies to.
3. **Public contact email: `learn@englishonline.training`** (replaced `englishonlinetraining@pm.me`,
   2026-10-16). MailerLite emails send from it (domain verified 2026-10-15); use no other
   sender. The school address (`@docemus.de`) is private: never on the website, public pages,
   outreach or marketplace listings. Personal addresses neither.
4. **No public copy names Klett** (Shaun, 2026-11-30; picture/photo source credits are the one exception, 2026-12-01: exercise pages, outreach, listings, descriptions,
   social posts). Describe content as aligned to the German school curriculum and used or tested in
   real classrooms. Internal files (the topic pools, `docs/`) may keep the textbook names.
   Exception (Shaun, 2026-12-01): a photo or image source credit keeps the textbook name
   (e.g. "Photo source: Klett, *Orange Line 4*, Unit 1"); text and task credits do not.
5. **Never work in the main clone** (`~/Documents/GitHub/vocab-games`) (Shaun, 2026-11-15):
   - Work in your own worktree on a new branch from `origin/main`. Never switch, create or commit on a
     branch in the main clone: another session's uncommitted work may be there (on 2026-11-12 two
     sessions switched it between their branches twice in an hour).
   - A session the desktop app or `/coordinate` starts already has a worktree. Any other desktop
     session enters one with the app's `EnterWorktree`. Cloud sessions use their own fresh clone.
   - Do not create git worktrees or new clones by hand.
   - A read-only look at main needs no branch: `git fetch`, then `git show origin/main:<path>`.
   - Do not use the old clone at `Claude Files/vocab-games`; it can be far behind.
6. **Pushing to `main` publishes to students immediately.** Commit on your own branch after the checks
   in "Definition of done". Push a branch only to share work (cloud: the branch the session names).
   Never push to `main`. Open a PR only when Shaun asks (`/kimi fix` opens its own labelled PR).
   Merging is Shaun's alone.
7. **Don't change production email routing, Make scenarios or live WordPress pages without asking**
   (see Known traps).
8. **List what a rewrite loses before Shaun approves it.** For any WordPress edit or rebuilt page,
   first line: "nothing lost", or name each missing element of the old version (exercise links,
   tables, forms, quizzes, schema, internal links, CTAs, noindex state).
9. **Ask before deleting, unpublishing, stubbing or noindexing any live page** (Shaun, 2026-11-30).
   A page with ≥ 600 words or any click in the last 90 days: never, unless Shaun names that page.
10. **"Printable" means black and white.** When Shaun asks for printable material, use black on white
    only: no colour, no grey fills, no `print-color-adjust: exact`; tell boxes apart with solid, dashed or
    dotted borders. Use the PRINTABLE block in `.claude/skills/eduki-worksheet/assets/worksheet-template.html`
    and `.claude/skills/eduki-worksheet/scripts/check-worksheet.sh <file> --bw`. Otherwise colour is fine.
11. **Every new SEO-driven page brief carries a commercial-intent tag** (lesson pages exempt, Shaun,
    2026-11-30): the one money page it feeds (`/business-english/`, a Payhip pack, an eduki listing),
    linked from the new page. Backlog Tier 12.1 in `docs/seo-backlog.md`.
12. **Publishing cap: 2 new indexable SEO-driven pages a week across both sites, no batches.** Lesson pages
    are exempt (Shaun, 2026-10-15). Backlog Tier 12.2 in `docs/seo-backlog.md`.
13. **Printed exams: the task box goes at the start**, before the text. **LRS papers** (Shaun, 2026-11-30):
    a number on every text line, portrait, 60–70 characters per line (BDA guidance), sans-serif ≥ 12 pt,
    1.5 line spacing. LRS line breaks differ from the standard paper, so the marking guide gives both line
    references. Spelling: rule 2.

---

## The nine learning-design rules — apply to ALL learning material (Shaun, 2026-11-30)

The heart of every project: online pages, worksheets, eduki and 4teachers material, slides.
Detail and the self-review checklist: **`docs/learning-design-checks.md`** — read it before building.
Pages, skills and docs cite these by number ("learning-design check 1"): **never renumber them**.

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

**Deliberate exceptions** (site chrome, `themen/`, the `gr-*` pages, the German grade scale) and the
2026-09-03 audit: `docs/claude-reference/exercise-framework.md`. Three Oberschule pages still carry German
(`7c-dictionary-skills.html`, `msa-c-american-dream.html`, `msa-c-speaking-discussion.html`): ask before
changing them.

---

## AI authoring workflow — Kimi authors, Claude reviews (added 2026-09-22)

`/kimi fix <task>` on an issue → Kimi drafts a patch and opens a PR labelled `ai-authored`. A Claude Code
subagent reviews it against `STYLE.md` when Shaun asks. Humans merge. Setup and guardrails:
`docs/ai-workflow.md`.

---

## Definition of done

State a success criterion per step before doing it, and check it before moving on: "add scoring" becomes
"pass a `scoreKey`, confirm `#score-display` renders, confirm the payload carries `score`/`grade`"; "fix the
bug" becomes "reproduce it, then confirm the fix removes it." Weak criteria ("make it work") lead to
false-done reports. Test detail: `docs/claude-reference/build-and-sitemaps.md`.

| Change | Check |
|---|---|
| Any page or generated file | `node scripts/build.js` |
| A new or changed exercise page | `node scripts/verify-exercise.js <file>` |
| Scoring | `node test-scoring.js` |
| Explanations | `node scripts/validate-explanations.js` |
| UI | load the page over HTTP and click through it; Playwright specs in `tests/` (`npm test`) |
| Printable worksheet | `.claude/skills/eduki-worksheet/scripts/check-worksheet.sh <file> --bw` |
| Submission behaviour | test from a non-localhost host (Known traps) |
| Before a PR | commit first, then `npm run check` (`--check` fails on uncommitted generated files) |

**Never call a task done if a required check was skipped, failed or could not run.** Say which, and why.
Report the checks you ran, their results, and anything not tested.

---

## Known traps

Each has cost real time or broken live pages. Full detail: `docs/claude-reference/traps.md`.

- **WP pages 1763 (`/activities/`) and 1997 (`/it-english/`):** never open them in the block editor; edit
  through the API (`pages.update`). Never send back `content` fetched without `context: "edit"`. Verify after
  every write; spot-check 1763's button counts.
- **`isTestMode()` makes submissions silently no-op on localhost.** A submission test on `localhost`
  proves nothing — serve it from a non-localhost host.
- **`nextStep()` overwrites any message `validateStep()` sets** in `#step<n>-error`. Give a custom
  message its own element id.
- **`_template.html`'s default `SHEET_URL` is the Online sheet, right only for `be-`, `it-`, `esl-` and
  `ielts-` pages.** Every other prefix needs its own webhook (`submission-routing.md`); every `uni-` page
  uses the university sheet. `verify-exercise.js` checks this by prefix.
- **On a branch, `build.js` leaves the shared aggregates (sitemaps, hubs, `exercises.json`) at the
  merge-base; `main`'s bot rebuilds them after the merge.** So a new page is missing from the local
  hub: that is expected, don't "fix" it or commit `--full` output. After merging `main` into a
  branch, still run `node scripts/build.js` and commit. Details: `build-and-sitemaps.md`.
- **The Make webhook payload arrives as ONE field called `payload`.** Read "The webhook payload
  arrives as ONE field…" in `submission-routing.md` before touching either Make scenario; getting it
  wrong silently wrote blank rows and dropped most submissions from June to 2026-09-04.

---

## Current state — check the date before relying on it

- **Current classes: 8C, 9G, 9C, 10G, 10C.** Last confirmed 2026-10-02; reconfirm with Shaun after
  2027-07-01, or when asked for another class. New exercise drafting is for these five only. Existing pages
  for any other class stay live; don't build new ones unless Shaun asks. Prefix table:
  `years-and-topics.md`.
- **The scheduled `daily-exercise-draft` rotation is retired** (Shaun, 2026-10-06): pages are drafted on
  request only. The `daily-exercise-draft` skill can still be used on request.
- **Six live `uni-*` pages submit to a personal Proton address, not the teacher email** (confirmed
  2026-08-29). Open discrepancy — don't "fix" it without asking. List: `traps.md` #4.

---

## Where things live

If a skill, script or comment points to a `CLAUDE.md` section that is no longer here, the right-hand
column names it and the left-hand column says which file now holds it.

| Read this | When the task touches |
|---|---|
| `docs/claude-reference/adding-exercises.md` | A new exercise page; old "Adding a new exercise — checklist" |
| `docs/claude-reference/traps.md` | "Known traps" in full: WordPress page state, `isTestMode`, `nextStep`, personal-address pages |
| `docs/claude-reference/years-and-topics.md` | Old "Classes, year groups and routing at a glance" / year/school/textbook table, prefixes, Year 7/9 status, "Year 8 & Year 10", CEFR levels, textbook "Topic pools" |
| `docs/claude-reference/submission-routing.md` | Old "Webhooks" (SHEET_URL by prefix), "Submission routing", Make scenarios, MSA grading, Abitur webhook, Apps Script URLs |
| `docs/claude-reference/exercise-framework.md` | German exceptions to the Language rule, "Standard features", Score + Note, "Review-page explanations", practise mode, accessibility, writing rubric, spaced-review pages, shared `<head>`, hub cards, WordPress hub, build graph, `exercise.js`, structured data |
| `docs/claude-reference/build-and-sitemaps.md` | Generated files and what to edit instead, the `<!-- NAME:START -->` blocks in pages, merging `main` into a branch, sitemaps and `robots.txt`, `build.js --check` / `--write-graph` |
| `docs/claude-reference/hubs-seo-and-tests.md` | "Class review tests", unlisted tests, timed tests' shared files (`exam.js`, `exam.css`, `class-test.css`, `vocab-test.css`) and dyslexia box, breadcrumb/footer, filterable index, `index.html`, `themen/`, auto-rebuild, `data/noindex.json`, internal links, IndexNow (not Google), marking handouts |
| `docs/claude-reference/state-machines.md` | Changing a page lifecycle: steps, submit, practise results, drafts, a timed test's start/stop (`examPhase`) |
| `docs/learning-design-checks.md` | The nine learning-design rules in detail, with the self-review checklist |
| `STYLE.md` | The style contract for AI-generated work |
| `.claude/skills/eduki-worksheet/` | Printable worksheets: the template's PRINTABLE block, `scripts/check-worksheet.sh` |
| `apps-script.gs` | The Apps Script handler (code is not duplicated in this file) |
| `style.css` | CSS design tokens (not duplicated in this file) |
| `docs/backlog.md` | "What's open", or adding any backlog item: it names the one file per area (SEO, content/WordPress, engineering, UX, agents) and lists the top items |
| `docs/seo-backlog.md` | Any SEO, GEO, AI-search or Search Console work — new SEO backlog items go here, not in `eol-backlog-plan.md` |
| `topic-pool.json`, `docs/ai-workflow.md` | Topic status; the Kimi/Claude workflow |
