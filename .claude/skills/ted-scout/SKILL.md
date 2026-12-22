---
name: ted-scout
description: Find TED talks that fit the four Abitur 2027 English themes (Q1–Q4), check each talk's licence and write a short report for Shaun. Use when Shaun asks for TED talks, talk ideas for an Abitur theme or "the TED scout". Report only: it never edits pages.
---

# TED scout

Finds TED talks for the Abitur themes and checks that the site may use them. Output is one report
file. Shaun decides what, if anything, gets built from it. Runs on request only; never schedule it
(Shaun, 2026-12-22).

## Inputs

- Themes: `docs/abitur-themes.md` (Q1–Q4, with focus). Use only the themes listed there.
- Earlier reports: `docs/ted-scout/*.md`. Skip any talk already listed in one of them.
- Talks already used on the site: `git grep -l "ted.com" origin/main -- '*.html'`. Skip those too.

## Steps

1. **Search.** For each theme, search ted.com for talks that fit the theme *and* its focus (for
   example, Q1 "Aims and ambitions" with social change in the USA). Find up to 3 candidates per
   theme. Prefer talks from the last 10 years.
2. **Open each talk page on ted.com.** Search results are not evidence. Note the title, speaker,
   year, length and URL as the page shows them.
3. **Check the licence for each talk.**
   - A talk on ted.com is CC BY-NC-ND 4.0 (TED Talks Usage Policy). Talk pages do not show a licence
     line themselves; the policy is the source. Re-read the policy page once per
     run, because the terms can change:
     https://www.ted.com/about/programs-initiatives/ted-talks/ted-talks-usage-policy
   - **TED-Ed** videos (youtube.com/TEDEducation) are under YouTube's terms, not Creative Commons:
     mark them "Link only".
   - **TEDx** talks: the policy page sets no separate terms. Mark them "Check by hand".
   - If the talk page or the policy cannot be opened, mark the talk "Not checked". Never guess.
4. **Fit for students.** Rate each talk "B2" or "C1" (CEFR level, by the talk's speed and vocabulary)
   and give one sentence on how it fits the theme and its focus. Leave out talks over 18 minutes. Flag a speaker who is now a leading politician, so Shaun can judge
   suitability.
5. **Write the report** to `docs/ted-scout/`, one file per month named for the run (e.g. `2027-03.md`), using the format below.
6. **Commit it on your own branch** (CLAUDE.md rule 6). Do not open a PR unless Shaun asks.

## What the licence allows (state this in every report)

- Free pages may embed a talk with the **TED player only**, with credit to TED and a visible link to
  ted.com. Playing a talk in class from ted.com or TED's YouTube channel is fine.
- **No clips, edits, dubbing or own translations** (NoDerivatives). Link the full talk.
- **No use in anything paid** (Payhip, eduki, paid courses): NonCommercial. That needs a TED
  licence (fee). Flag any idea that would put a talk into a paid product.
- Transcripts may sit next to the video under the same licence, unchanged.

## Report format

```markdown
# TED scout, <Month YYYY>

Themes from docs/abitur-themes.md. Licence terms re-read on <date>.

## Q1 Aims and ambitions (focus: …)

| Talk | Speaker, year | Length | Level | Fit | Licence |
|---|---|---|---|---|---|
| [Title](https://www.ted.com/talks/…) | Name, 2021 | 12 min | B2 | One sentence | CC BY-NC-ND 4.0 |

…one section per theme…

## Not checked
Anything you could not open, and why.
```

## Boundaries

- Report only: no page, WordPress or shop edits.
- No talk goes into a paid product (see above).
- No student data in the report (CLAUDE.md rule 1).
