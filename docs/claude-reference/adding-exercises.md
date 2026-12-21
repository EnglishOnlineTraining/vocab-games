# Adding a new exercise — checklist

> Moved out of `CLAUDE.md` on 2026-11-30 ("Adding a new exercise — checklist") so the always-loaded
> file stays small. Steps unchanged except step 8, which now points at `CLAUDE.md` rule 6.

1. **Read `STYLE.md` §2.5 "Lessons from item analysis" first**: rules learned from real submissions.
   `node scripts/verify-exercise.js <file>` enforces the ones a script can check.
   **Copy `_template.html`**, name it `<prefix>-<topic>.html`, fill in every `TODO`.
2. **Set `UNIT`** to a unique kebab-case string matching the filename, and **`SHEET_URL`** to the correct
   webhook for its prefix (`submission-routing.md`).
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
7. **Update WordPress page 1763** through the API only, **only once the page is on `main`** (its counts come
   from `data/wordpress-1763.json`, which the bot writes then), and spot-check its "(N exercises)" counts.
8. **Commit** on your branch. Pushing and merging follow `CLAUDE.md` rule 6: `main` is what GitHub Pages
   serves. Never put student data in the commit.
