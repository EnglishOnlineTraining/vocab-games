# AI Authoring Contract (STYLE.md)

> Canonical contract for ALL AI-generated code and content in this repo
> (englishonline.training — static HTML exercise pages).
> Kimi (author-model) and Claude (reviewer-model) must follow this file exactly.
> When this file conflicts with a model's habit, **THIS FILE WINS**.
> If a change genuinely cannot follow this file, the PR must explain why under "Deviations".

## 1. Hard rules (never violate)

- **Never** commit secrets, credentials, or `.env` files. Webhook URLs and the Apps
  Script URL are documented in `docs/claude-reference/submission-routing.md`, `TEACHER_EMAIL`
  in `CLAUDE.md` — use them exactly, never invent or modify endpoints.
- **Never** push directly to `main`. AI work = branch → PR → green CI → Claude review →
  merge by Shaun, or by Claude when Shaun asks. One exception: an item-fixes PR labelled
  `low-risk` may auto-merge without a review (`CLAUDE.md` rule 6).
- **English-only task content.** Gymnasium pages (`7g/8g/9g/10g`) never contain German;
  Oberschule pages contain German only when the issue explicitly asks. University (`uni-`)
  pages contain no German at all. (Exempt by design:
  the German site chrome injected by `exercise.js`, the `themen/` pages, the ten `gr-*`
  pages, and the official grade scale `Note 1 (Sehr gut) …`.)
- **Minimal diff.** Touch only what the task requires. Do not reformat untouched code,
  do not regenerate unrelated pages, do not "improve" files the issue didn't name.
- **Never** edit `exercise.js`, `style.css`, `scripts/**`, or the workflow files as part
  of an exercise task — only when the issue explicitly targets them.
- **Never** add dependencies. `package.json` is for the Playwright tests only;
  every page is a standalone HTML file.
- **Never** change submission behaviour: `SHEET_URL` routing per year group, the Make
  webhook URLs, `TEACHER_EMAIL`, grading tables, and `isTestMode()` are off-limits.
- New student-facing pages follow `_template.html` + `exercise.js` conventions exactly —
  no new frameworks, no inline plumbing, no hand-rolled CSS components.

## 2. Page conventions (match these, don't invent)

### 2.1 Config block — every exercise page

```js
var UNIT          = '<prefix>-<topic-slug>';  // kebab-case, must equal the filename slug
var TOTAL_STEPS   = N;                        // number of exercise sections + 1
var SHEET_URL     = '<year-correct webhook>'; // Y7/Y8 → Year-7 Make webhook; Y9/Y10/MSA → Year-9 (see docs/claude-reference/submission-routing.md)
var TEACHER_EMAIL = 'learn@englishonline.training';
```

`TOTAL_STEPS` must equal the submit section's `id` number. Wrong `TOTAL_STEPS` breaks
step navigation, the progress bar, and the submit screen.

### 2.2 State and wiring

- `state = { name, cls, exA…exN, scores: {} }` — one property per exercise section.
- `validateStep / saveStep / restoreStep / buildSummary / buildEmailBody / buildPayload`
  must cover exactly the same fields — nothing missing, nothing extra.
- Every `checkDropdowns()` / `checkDropdownsMulti()` call passes a **unique scoreKey**
  as the 5th argument (e.g. `'exA'`). Calls with 4 arguments silently lose grading.
- Free-text sections (writing) get no scoreKey; the score card must say the writing is
  teacher-graded.

### 2.3 Content rules

- **Dropdowns:** 3 options per gap; the correct answer's position varies across gaps —
  not the same slot every time.
- **Exactly one right answer.** Every wrong option must be wrong in this sentence and
  this text, not just different from the key ("train" next to "subway" is also right).
  Read each distractor into the gap before keeping it.
- **Question order:** gap and matching questions never follow the order of the word list or
  info box above them. (Reading questions still follow the order of the text.)
- **Reading texts:** bold the target structure on its first 2–3 occurrences and nothing
  else. Keep texts within the CEFR length band (A2 80–120 words, B1 120–180, B1/B2
  150–200, B2/C1 180–250).
- **Answer keys** in `checkExX()` must match an existing `<option value="…">` exactly,
  character for character.
- **Explanations:** every graded gap gets a `{ label, correct, why }` entry in
  `data/explanations.json` keyed by the page's real `UNIT`. English, one sentence
  (≤ ~20 words): the grammar rule, or a brief text reference for comprehension gaps.
- **Learning design** (all nine checks in `docs/learning-design-checks.md` apply):
  optional retrieval prompt before new input (never validated, never scored);
  1–2 spaced-recall items from an earlier *built* unit in the same category;
  welcome line states a concrete action ("By the end of this exercise, you can …");
  one target point per section; instructions stated once; free writing anchored in a
  scenario with audience and purpose; specific feedback; accessible by default
  (bound `<label>` on every free-text input, no colour-only cues, no time limits).

### 2.4 Topic registry

- Textbook-driven categories (8g/8c/9g-ad-hoc/10g/10c) build from `topic-pool.json`.
  After building, flip the entry to `"status": "built"` with its `"file"`.
- `node topic-pool.js --check` must pass before committing.

### 2.5 Lessons from item analysis

Rules learned from real submissions (agent #11, `docs/agent-item-analysis-spec.md`). When a fix in
`data/item-changes.json` is confirmed "kept", its lesson is added here, so new pages start
without the problem. Check every new graded page against this list.
A lesson that a script can check gets its check in the same PR: a rule in
`scripts/verify-exercise.js` and a case in `test-lesson-checks.js`. Its bullet ends
"Checked by: …", or "Not checkable: <why>" so the next reader knows it relies on review.
A " (provisional)" verdict (10–14 answers since the fix) never adds a lesson on its own.

- **Send each section under the name it is scored by** (2026-10-17). The payload key for
  a section must equal its `scoreKey`: `exB: eolFlat(state.exB)` with `checkDropdowns(…, 'exB')`.
  Thirteen pages sent `ex2` for `exB`, and their answers were read as blank when re-graded
  or analysed. `build-answer-keys.js` now copes with a mismatch, and `node test-make-grader.js`
  fails if a key reads a field the page never sends, but keep the names equal so the key,
  `data/explanations.json` and the Excel row all use one name.
  Checked by: `verify-exercise.js` (every `checkDropdowns()` call passes its scoreKey).
- **Typed transformation keys accept every correct word order** (2026-10-17). When the
  source sentence has a time phrase ("Next year, …", "Yesterday, …", "in 2008"), accept it at
  the start (with and without the comma) and at the end. When the source names an agent,
  accept the answer with and without "by …". When a verb takes two objects, accept both
  passives ("Young artists were given a grant" / "A grant was given to young artists").
  Students wrote these, and the key marked 0 % of them right. Put the same list in the
  page key and in `data/explanations.json` (section `typed: true`), or the review page
  disagrees with the Check button.
  Checked by: `verify-exercise.js` (a time phrase at either end, fronted with and without
  the comma). The "by …" agent and the second passive are not checkable: review them.

### 2.6 Design rules (Shaun, 2027-01-01)

For new pages and for any change to how a page looks. They do not ask for a rewrite of old pages.
Timed tests and printable pages are exempt: they have their own styles and rules.

1. **Start on the first phone screen.** All of the Start button is visible at 390 × 844 px.
2. **One main button per screen.** Style the other buttons more quietly (`btn-outline`).
3. **Tap targets.** Buttons, menus and answer options are at least 44 px high; small text links at least 24 px.
4. **Check three views:** 390 px wide, 1280 px wide, and 390 px with text at 200 %. Nothing scrolls sideways.
5. **Spacing in new styles:** only 4, 8, 12, 16, 24, 32, 48 and 64 px.
6. **Large titles:** line height 1.15 or more, so German umlauts do not touch the line above.
7. **List pages:** the first exercise comes before extra links and long text.
8. **Colours and fonts come from `film.css`** (sections and colours: `docs/claude-reference/exercise-framework.md`
   §5e-0). Use movement only when it explains something.

## 3. Definition of done

- [ ] `node scripts/verify-exercise.js <new-file>.html` — all checks pass
- [ ] `node scripts/validate-explanations.js` — 0 errors for touched units
- [ ] `node scripts/build.js` — full graph green; running it twice changes nothing
      (generated hubs, `data/exercises.json`, sitemap, review pages are build output,
      produced by the graph — never hand-edited)
- [ ] Hubs, counts and WordPress label data come from the build, not from counting by hand
- [ ] PR contains: Summary / Test plan / Deviations (or "None")

## 4. What AI must never touch

- **WordPress** (page 1763 and friends): Kimi never edits it. Claude follows `CLAUDE.md`
  rule 7 and Known traps (`data/wordpress-1763.json` is the source of truth for the
  numbers).
- **Live webhook/Make scenario settings** — code-side constants only.
- **`_crdt_document` / WP block-editor state** — see CLAUDE.md "Known traps".
