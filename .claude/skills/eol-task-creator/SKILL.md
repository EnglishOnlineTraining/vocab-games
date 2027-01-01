---
name: eol-task-creator
description: >
  Create interactive English exercise pages for englishonline.training from images or screenshots
  provided by Shaun, then publish them live via GitHub and WordPress. Use this skill whenever Shaun
  provides a photo, screenshot, or scan of exercise materials and wants them turned into a working
  online task — even if he just says "make this live", "turn this into a task", "add this to the
  site", or "create a task from this". Also triggers when he asks to update or fix an existing
  task page.
---

# EOL Task Creator

Turn exercise materials (images, screenshots, scans) into interactive HTML tasks and publish them live to englishonline.training.

HTML files live on **GitHub Pages** (`EnglishOnlineTraining/vocab-games` repo, served at `activities.englishonline.training`). WordPress only maintains the Activities hub page (ID `1763`), which links to those GitHub URLs.

---

## Vocabulary practice pages: always the spaced-repetition structure (Shaun, 2026-12-14)

If the task is a page for students to **learn or practise a word list** (any level: school
years, MSA, uni, Business, IT), do not build it with this skill's exercise format. Build a
spaced-repetition practice page with the repo skill `eol-vocab-practice-creator` (Kind B,
shared engine `vocab-srs.js`). Every such page gets, with nothing to switch on:
Choose → Match → Fill the gap (from the list's example sentences) → Write, 5 own sentences
per session (with Skip), extra reviews for tricky words, and a streak and best score.
Give each word a short English meaning (no German on Gymnasium and uni pages) and the book's
example sentence where there is one. A vocabulary *section* inside a normal lesson page stays
part of that lesson.

## Workflow

### Step 1 — Read the image

Extract from every image or screenshot:

- **Exercise type(s)**: free-write, gap-fill, sentence transformation, reading comprehension, matching, etc.
- **Content**: exact text, vocabulary, questions, answer options
- **Structure**: how many exercises, what order
- **Labels**: what the original material says (e.g., "Exercise A – Reading")

Ask Shaun before proceeding if anything is unclear (cut-off answers, unreadable handwriting, ambiguous instructions).

---

### Step 2 — Confirm metadata

Before writing code, confirm with Shaun:

| Field | Example |
|---|---|
| Filename (UNIT slug) | `9g-new-topic` |
| Year group | Year 7, 8, 9 or 10 |
| School type | Gymnasium or Oberschule |
| Title shown to students | `New Topic – 9g` |
| Emoji for welcome screen | 📝 |
| Subtitle (one line) | *Practice key vocabulary in context.* |

**Filename:** kebab-case, with year prefix (e.g., `7c-robert-the-bruce`, `9g-california-hazards`). This becomes the `UNIT` value and determines the Google Sheet tab.

---

### Step 3 — Build the HTML

Read `_template.html` (repo root) and replace every `TODO`.

**Key values to fill:**

- `<title>` — title + ` | englishonline.training`
- `UNIT` — filename slug, e.g. `'9g-new-topic'`
- `SHEET_URL` — pick by year (see Submission URLs below)
- `TOTAL_STEPS` — number of exercises + 1 (for the submit step)
- Welcome: emoji, title, subtitle, overview cards (steps 2+ get `class="locked"`)
- Each exercise: label, title, instructions, content
- `validateStep()` — return false if required fields are empty
- `saveStep()` / `restoreStep()` — read/write every field
- `buildSummary()` — one row per question
- `buildEmailBody()` — one section per exercise

**HTML patterns:**

#### Free-write / open answer
```html
<div class="form-group">
  <label class="form-label" for="exA-q1">1. [Question]</label>
  <textarea class="form-textarea" id="exA-q1" placeholder="Write your answer here..." rows="4"></textarea>
</div>
```

#### Gap-fill with dropdown
```html
<div class="gap-text">
  The <select class="gap-select" id="exB-g1"><option value="">—</option><option>option A</option><option>option B</option></select>
  is connected to the server.
</div>
```

#### Sentence transformation
```html
<div class="transform-item">
  <div class="transform-num">1</div>
  <div class="transform-original">Original sentence.</div>
  <div class="form-group" style="margin-bottom:0">
    <label class="form-label" for="exC-t1">Rewrite using [KEY WORD]:</label>
    <input class="form-input" type="text" id="exC-t1" placeholder="Your answer...">
  </div>
  <div class="transform-hint">Hint text if needed.</div>
</div>
```

#### Word bank
```html
<div class="word-bank">
  <strong>Word Bank</strong>
  <span>word1</span> <span>word2</span> <span>word3</span>
</div>
```

#### Reading text
```html
<div class="card">
  <div class="card-title">Read the text</div>
  <div class="reading-text">
    <p>Paragraph one...</p>
    <p>Paragraph two...</p>
  </div>
</div>
```

---

### Step 4 — Apply learning design

While building, apply these rules. They're based on evidence (retrieval practice, spacing, multimedia). Treat them as requirements. If one can't be met, tell Shaun why. This is a short copy: if it differs from `docs/learning-design-checks.md`, that file is right.

**1. Start with retrieval.** The first exercise begins with an optional recall prompt *before* any new text: "Write two things you already know about volcanoes." Include it in save/restore/payload, but NOT in validation or scoring. Recall strengthens memory.

**2. Add one spaced-recall item.** In a dropdown exercise, include 1–2 items from an earlier unit (not the current one). Skip this only if it's the first exercise.

**3. State the outcome as an action.** The welcome subtitle must start with "By the end of this exercise, you can..." followed by a concrete, checkable action. Not "practise comparatives" or "learn about the Northeast"—those name the topic, not the outcome. Example: "By the end of this exercise, you can compare your town to a big city using six comparatives and superlatives." If the subtitle doesn't start with that phrase, rewrite it before moving on.

**4. One target per section.** Each exercise drills a single grammar or vocabulary point. Split it if it tests two things.

**5. Bold the target language.** In reading texts, bold the target structure on its first two or three occurrences. Bold nothing else.

**6. No repetition.** Instructions appear once: either in the subtitle or in the labels, never both. In a listening *task*, show the transcript only after the task. A Listen button next to a reading text is not repetition: keep the text on the screen.

**7. Concrete writing prompts.** Free-write asks for a specific situation and audience: "Write to your exchange partner explaining why you missed the trip"—not "Write about X."

**8. Specific error messages.** `validateStep()` says which field is missing, not "please complete all fields." The submit screen shows which items were wrong.

**9. Accessible by design.** Every input has a bound `<label>`. The page works on portrait-orientation phones. No colour-only cues (pair colour with text or an icon).

**Working from source material:** the images fix the content, so never invent items that contradict them. Rules 1, 2, and 7 add material—apply them where the source leaves room. Tell Shaun if you skipped one and why.

---

### Step 5 — Self-review

Before presenting the file, check:

- [ ] No `TODO` comments left
- [ ] `UNIT` matches the filename slug exactly
- [ ] `SHEET_URL` matches the routing table below (Make webhook for Years 7–10/MSA; Apps Script for Business/University/IT)
- [ ] `TOTAL_STEPS` matches actual step count
- [ ] Every field has matching save/restore/validate/summary/email entries
- [ ] Checked against STYLE.md §2.5, "Lessons from item analysis" (payload keys equal scoreKeys; typed keys accept every correct word order)
- [ ] Overview cards match actual exercises; steps 2+ are `locked`
- [ ] `TEACHER_EMAIL` unchanged from template
- [ ] Step 1 has unscored retrieval prompt
- [ ] Welcome subtitle starts with "By the end of this exercise, you can..."; target language is bolded in any reading
- [ ] Step 1 has a visible retrieval-prompt textarea before the reading text (search for it—don't assume)
- [ ] Instructions appear once only; validation messages name the missing field
- [ ] Every input has a bound `<label>`; no colour-only cues

---

### Step 6 — Regenerate, verify, then present the file

Save the page into the **repo root** as `[unit-slug].html`. Do not use an absolute
path — this skill runs both on Shaun's Mac and in Claude Code web/remote sessions,
which have no `/mnt/user-data/` or `/Users/strezise/`.

**a. Regenerate.** Run `node scripts/build.js`. This is what adds the page to
`data/exercises.json`, the filterable index on `activities.html`, the year hub and
`sitemap.xml`. Skipping it leaves the site silently behind the file list.

**b. Verify it in a browser.** The build only proves the page parses and got
indexed — it cannot tell whether the page works. A page can pass the whole build
and still render no questions and grade every student zero. So:

```bash
python3 -m http.server 8765          # then use the container IP, not localhost
hostname -I                          # e.g. http://192.0.2.2:8765/<file>.html
```

Serve on the container IP: `isTestMode()` makes submission a no-op on localhost, so
a localhost run proves nothing about submission. Drive it with Playwright, block the
webhook with `page.route(...)` so no test data reaches the live endpoint, and assert:

- the welcome gate refuses an empty name/class
- each exercise step actually renders its inputs
- answering everything correctly scores **full marks**, not zero
- deliberately wrong answers score less
- no `pageerror` fires on any path

Answering everything correctly and scoring zero is the signature of a gap-id
mismatch: `checkDropdowns` builds ids as `prefix + key` and silently skips any it
cannot find, then reports "All 0 correct! Well done."

**c. Present.** Show Shaun the file using whatever this environment provides
(`SendUserFile` in Claude Code, `present_files` in the desktop app); if neither
exists, give him the path. Summarise in one line: number of exercises, types, and
the `UNIT` value.

---

### Step 7 — Tell Shaun what he needs to do

These steps are Shaun's responsibility:

1. **Commit and push** to `main` on `EnglishOnlineTraining/vocab-games` — GitHub Pages
   deploys automatically, and the auto-rebuild workflow re-runs the generators if the
   regeneration in Step 6 was missed
2. **Backend: usually nothing to do.**
   - **Years 7–10 and MSA (Make):** no configuration at all. The scenario writes every
     submission to one flat table keyed on `unit`.
   - **Business / University / IT (Apps Script):** the universal handler auto-creates a
     tab from `unit` and auto-adds columns, so no redeploy is needed either. Only touch
     `routeSubmission()` if this exercise genuinely needs a bespoke column layout.

   The old instruction here — add an `else if` to `routeSubmission()` and redeploy for
   every new exercise — was wrong twice over: year groups do not use Apps Script at all,
   and the Apps Script that remains has been universal since the handler was rewritten.

---

### Step 8 — Update WordPress page 1763

WordPress page `1763` (`englishonline.training/activities/`) carries one **card per
category** with an exercise count — it does **not** carry a card per exercise. A new
exercise therefore changes exactly one number, and nothing in the repo can push it: GitHub
Actions holds no WordPress credentials, so this step is yours to run.

**`node scripts/build.js` computes the answer.** It writes `data/wordpress-1763.json`, the
desired count for every counted card, straight from `data/exercises.json`. Your
job is to make the live page match that file. Do not count anything by hand.

1. Read the desired state: `cat data/wordpress-1763.json`.
2. Fetch the live page **with `context: "edit"`** — `pages.get` with `id: 1763`. Without
   that flag the API returns rendered HTML and writing it back destroys dynamic blocks.
3. Since its rebuild, 1763 is a single `wp:html` block: the counts are
   `<span>N exercises</span>` on the class and University/Business/IT/ESL cards, and
   `N exercises →` on the MSA, Abitur and IELTS cards, and `Grammar practice: N exercises →`
   on the `grammar-activities.html` link under the grammar topics. For each card whose count differs,
   replace **just that count string**, inside the specific card's `<a href=…>` — several
   cards can show the same number, so never replace by the number alone. Compare **every**
   count, not only the one you changed: on 2026-10-19 IELTS still read 7 against a real 9.
   Change nothing else; the page also holds the grammar topic chips and the quiz and
   vocabulary links, none of which this file describes.
4. Write it back with `pages.update`, sending `content` plus `id` only.
5. **Verify**: re-fetch with `context: "edit"` and diff against what you intended to send.
   `page-sections.list` is useless on 1763 — it errors with "classic/freeform" *before* any
   write, because the live content is a single `wp:html` block.

**Never open 1763 in the WordPress block editor.** Its `_crdt_document` still holds an
ancient snapshot (Year 7 "6 exercises", no Y8/Y10/Abitur/MSA sections) and opening it risks
restoring that over the live page. An API write does not update the CRDT, so the editor
stays exactly as dangerous. Full background: the "Known traps" section at the top of
CLAUDE.md.

Then tell Shaun the live URL.

---

## Submission URLs

Years 7–10 submit to **Make.com webhooks, not Google Sheets**. The Apps Script URLs
that used to be listed here were retired in the Make migration; a page pointing at
them posts into an orphaned sheet nobody reads. Submissions must check `response.ok`
and show the fallback on HTTP or network errors.

| Prefixes | Webhook |
|---|---|
| `7c-` `7g-` `7a-` `8c-` `8g-` | `https://hook.eu1.make.com/1gx46wea33yguetah95oy4j8asbyafqm` |
| `9c-` `9g-` `10c-` `10g-` `msa-c-` | `https://hook.eu1.make.com/c7l77qol3rrinfo0qjjol38uy1flvkhj` |

Year 8 shares the Year 7 webhook and Year 10 shares the Year 9 webhook: each
scenario writes to one flat table with no per-unit branching, so the `Unit` and
`Class` columns separate them. Business English, University and IT English use the
Apps Script URL instead — see "Submission routing" in CLAUDE.md.

**`_template.html` still defaults to the old Apps Script URL.** Replace it. Copying
the template without changing `SHEET_URL` is the exact failure this section exists
to prevent — check it against the table above before delivering.

---

## Constants

```
TEACHER_EMAIL = 'learn@englishonline.training'
GitHub repo:   EnglishOnlineTraining/vocab-games
GitHub Pages:  englishonlinetraining.github.io/vocab-games
WordPress ID:  1763 (Activities page)
```
