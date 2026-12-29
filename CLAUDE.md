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
4. **Coding rules:** all code follows `AGENTS.md` (Ponytail): reuse before writing, the shortest correct
   diff, a `ponytail:` comment naming any known ceiling, one runnable check for non-trivial logic.

@AGENTS.md

## Which file wins
- Safety, privacy, approvals: **this file**.
- Engineering practice: `AGENTS.md`.
- Style of AI-generated work: `STYLE.md` (when STYLE.md and habit disagree, STYLE.md wins).
- Implementation detail: the matching file in `docs/claude-reference/`.
- Cloud sessions also get git instructions from the session (which branch to use); they never allow
  pushing to `main`.
- On a direct conflict, this file wins.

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
5. **Never work in the main clone** (`~/Claude Files/Code/vocab-games`) (Shaun, 2026-11-15):
   - Work in your own worktree on a new branch from `origin/main`. Never switch, create or commit on a
     branch in the main clone: another session's uncommitted work may be there (on 2026-11-12 two
     sessions switched it between their branches twice in an hour).
   - A session the desktop app or `/coordinate` starts already has a worktree. Any other desktop
     session enters one with the app's `EnterWorktree`. Cloud sessions use their own fresh clone.
   - Do not create git worktrees or new clones by hand.
   - A read-only look at main needs no branch: `git fetch`, then `git show origin/main:<path>`.
   - Do not use the old clone at `Claude Files/vocab-games`; it can be far behind.
   - **One exception: keep it current.** Desktop sessions load `.claude/` (agents, skills, hooks, settings)
     from the main clone, not from their worktree. It stays on `main` with no local edits. After merging a
     PR that changes `.claude/`, run `git -C ~/"Claude Files/Code/vocab-games" pull --ff-only`. If it is not on
     `main`, has local edits or the pull fails, change nothing and tell Shaun.
6. **Pushing to `main` publishes to students immediately.** Commit on your own branch after the checks
   in "Definition of done". Push a branch only to share work (cloud: the branch the session names).
   Never push to `main`. Open a PR only when Shaun asks (`/kimi fix` opens its own labelled PR).
   Claude may merge a PR when Shaun asks for that PR to be merged and its CI checks are green (Shaun, 2026-12-22).
   Without being asked, only the monthly item-fixes task may set auto-merge, on a PR labelled `low-risk` that
   only widens answer keys; `scripts/check-low-risk.js` blocks anything else (2026-12-21).
7. **Don't change production email routing, Make scenarios or live WordPress pages without asking**
   (see Known traps). WordPress work the connector can do, featured images included, is Claude's job: get Shaun's
   OK if it is needed, then do it and verify it. Never list it as his step or ask him to paste it in. If auto mode
   blocks an approved edit, ask for his OK in that session, then retry (Shaun, 2026-12-29).
   After an exercise PR merges, check its hub card and set the counts on page 1763 from
   `data/wordpress-1763.json`, in the same session. Shaun has approved this count update in advance (2026-12-29).
8. **List what a rewrite loses before Shaun approves it.** For any WordPress edit or rebuilt page,
   first line: "nothing lost", or name each missing element of the old version (exercise links,
   tables, forms, quizzes, schema, internal links, CTAs, noindex state).
9. **Ask before deleting, unpublishing, stubbing or noindexing any live page** (Shaun, 2026-11-30).
   A page with ≥ 600 words or any click in the last 90 days: never, unless Shaun names that page.
10. **"Printable" means black and white.** When Shaun asks for printable material, use black on white
    only: no colour, no grey fills, no `print-color-adjust: exact`; tell boxes apart with solid, dashed or
    dotted borders. Use the PRINTABLE block in `.claude/skills/eduki-worksheet/assets/worksheet-template.html`
    and `.claude/skills/eduki-worksheet/scripts/check-worksheet.sh <file> --bw`. Otherwise colour is fine.
    A new online print page gets the "sections never split" test from `tests/10c-canada-vocab-test-print.spec.js`.
11. **Every new or rewritten SEO-driven page names the one money page it feeds** (`/business-english/`,
    a Payhip pack, an eduki listing) and links to it. Lesson pages exempt (Shaun, 2026-11-30).
12. **Publishing cap: 2 new indexable SEO-driven pages a week across both sites, no batches.** Lesson pages
    are exempt (Shaun, 2026-10-15): never block or delay one on indexing grounds.
13. **Printed exams: the task box goes at the start**, before the text. **LRS papers** (Shaun, 2026-11-30):
    a number on every text line, portrait, 60–70 characters per line (BDA guidance), sans-serif ≥ 12 pt,
    1.5 line spacing. LRS line breaks differ from the standard paper, so the marking guide gives both line
    references. Spelling: rule 2.
14. **Time up = immediate automatic submission, on every online test** (Shaun, 2026-12-07). Whatever is on
    the page is sent at once. No submit gate (word count, required headings or words, a "not finished"
    warning, a confirm) may stop the time-up hand-in. On the Submit button, word count, required words
    and unfinished sections may only warn: after one warning the student can always hand in, or go on to the
    next task. A minimum-time lock may stay (Shaun, 2026-12-29). On
    2026-12-07 the uni writing tasks blocked it and live students' work was not sent. A new timed page
    must be added to `TIMED` in `tests/exam-pages.spec.js` (the test fails until it is).
15. **Delegate broad repo searches to Explore and required checks to test-runner. Do single-file lookups directly.**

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

## Language rule — English-only task content (Shaun, 2026-09-03)

**Gymnasium work never contains German. Oberschule work contains German only when
Shaun specifically asks for it.** This covers everything a student is asked to work with: word lists,
definitions, glossaries, task instructions, answer options, explanations. Define an English word with
simpler English words instead of translating it, whatever language the source material is in.

**University (`uni-`) pages contain no German at all** (Shaun, 2026-10-27): not in the task, the
site chrome, the score card, the backup email or a `Note`. Like `ielts-`, they are English-only pages.

Reasons, the checker, the **deliberate exceptions** (site chrome, `themen/`, the `gr-*` pages, the German
grade scale), the 2026-09-03 audit and the three Oberschule pages that still carry German (ask before
changing them): `docs/claude-reference/exercise-framework.md`.

## AI authoring workflow — Kimi authors, Claude reviews (added 2026-09-22)

`/kimi fix <task>` on an issue → Kimi drafts a patch and opens a PR labelled `ai-authored`. A Claude Code
subagent reviews it against `STYLE.md` when Shaun asks. Merging: rule 6. Setup and guardrails:
`docs/ai-workflow.md`.

## Definition of done

State a success criterion per step before doing it, and check it before moving on; weak criteria
("make it work") lead to false-done reports. Examples: `docs/claude-reference/build-and-sitemaps.md`.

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

## Known traps

Each has cost real time or broken live pages. Full detail and the longer wording: `docs/claude-reference/traps.md`.

- **WP pages 1763 (`/activities/`) and 1997 (`/it-english/`):** never open them in the block editor; edit
  through the API (`pages.update`), never send back `content` fetched without `context: "edit"`, verify every write.
- **`isTestMode()` makes submissions silently no-op on localhost:** test submissions from a non-localhost host.
- **`nextStep()` overwrites any message `validateStep()` sets** in `#step<n>-error`: use your own element id.
- **A new graded page repeats a mistake real students already hit** unless you read `STYLE.md` §2.5 first and
  pass `node scripts/verify-exercise.js <file>`, which enforces the lessons a script can check.
- **`_template.html`'s default `SHEET_URL` is right only for `be-`, `it-`, `esl-`, `ielts-`:** other prefixes
  need their own webhook (`submission-routing.md`); `uni-` uses the university sheet.
- **On a branch, `build.js` leaves shared aggregates at the merge-base:** a new page missing from the local hub
  is expected; don't commit `--full` output; after merging `main`, rerun `node scripts/build.js` and commit.
- **The Make webhook payload arrives as ONE field called `payload`:** read `submission-routing.md` before
  touching either Make scenario (blank rows and dropped submissions, June to 2026-09-04).

## Certificates and legal limits (Shaun, 2026-12-13)

Applies to all course work. Why, and what is allowed: `docs/legal/certificates.md`. Audit: `docs/legal/fernusg-audit.md`.

### Wording (UWG §5, misleading advertising)
- Allowed titles: "Certificate of Completion", "Teilnahmebescheinigung", "Zertifikat" (not a protected word).
- NEVER use: "Diplom", "Diploma", "staatlich anerkannt", "officially recognised", "accredited",
  "official certificate", or any wording that suggests a state or university qualification.
- CEFR levels: only as "Level B2 (internal assessment by englishonline.training)". Never suggest
  equivalence to telc, Cambridge, IELTS, TOEIC or other official exams.
- Never use logos or names of telc, Cambridge, Goethe, IHK, ZFU or similar.
- Every certificate states who issued it: Shaun Trezise / englishonline.training, Koloniestr., Berlin.

### Distance-learning law (FernUSG) — current status
- A course needs ZFU approval BEFORE sale if ALL three apply:
  1. it is paid (by anyone, consumer or company),
  2. it is mainly self-paced/asynchronous (pre-made pages, videos, recordings),
  3. learning progress is checked (marked tasks, graded submissions, auto-grader feedback, tests,
     teacher feedback).
- Without approval the contract is void and buyers can reclaim all fees.
- Purely LIVE online teaching (real-time, learners can speak) is NOT distance learning. Recording live
  sessions and giving access CAN make it distance learning.
- Free content is outside the FernUSG (no payment).
- ZFU fee: 150% of the sale price per course, minimum €1,050.
- Reform: a draft law would repeal the FernUSG from 1 July 2027. NOT passed. Until it passes, treat the
  rules above as in force.

### Hard rules for code
- Do NOT build any payment, checkout or Payhip link for a course or certificate that meets all three
  FernUSG points above. Flag it instead.
- Do NOT add recordings of live sessions to any paid live course.
- Sold/shared artifacts still contain no submission endpoints (existing rule).
- Certificates only for live courses (corporate/in-company, live online) and free self-study courses.
  No paid self-paced certificate until Shaun decides (ZFU or wait for reform).
- Certificate records hold names: never in this repo (rule 1; the repo is public).

## Current state — check the date before relying on it

- **Current classes: 8C, 9G, 9C, 10G, 10C.** Last confirmed 2026-10-02; reconfirm with Shaun after
  2027-07-01, or when asked for another class. New exercise drafting is for these five only. Existing pages
  for any other class stay live; don't build new ones unless Shaun asks. Prefix table:
  `years-and-topics.md`.
- **The scheduled `daily-exercise-draft` rotation is retired** (Shaun, 2026-10-06): pages are drafted on
  request only. The `daily-exercise-draft` skill can still be used on request.
- **Six live `uni-*` pages submit to a personal Proton address, not the teacher email** (confirmed
  2026-08-29). Open discrepancy — don't "fix" it without asking. List: `traps.md` #4.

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
| `docs/claude-reference/worktrees.md` | Rule 5 detail: worktrees, the main clone, read-only look at main |
| `docs/claude-reference/state-machines.md` | Changing a page lifecycle: steps, submit, practise results, drafts, a timed test's start/stop (`examPhase`) |
| `docs/learning-design-checks.md` | The nine learning-design rules in detail, with the self-review checklist |
| `STYLE.md` | The style contract for AI-generated work |
| `.claude/skills/eduki-worksheet/` | Printable worksheets: the template's PRINTABLE block, `scripts/check-worksheet.sh` |
| `apps-script.gs` | The Apps Script handler (code is not duplicated in this file) |
| `style.css` | CSS design tokens (not duplicated in this file) |
| `docs/backlog.md` | "What's open", or adding any backlog item: it names the one file per area (SEO, content/WordPress, engineering, UX, agents) and lists the top items |
| `docs/seo-backlog.md` | Any SEO, GEO, AI-search or Search Console work — new SEO backlog items go here, not in `eol-backlog-plan.md` |
| `topic-pool.json`, `docs/ai-workflow.md` | Topic status; the Kimi/Claude workflow |
| `docs/legal/certificates.md`, `docs/legal/fernusg-audit.md` | Certificates, CEFR claims on certificates, paid self-paced courses, FernUSG/ZFU |
