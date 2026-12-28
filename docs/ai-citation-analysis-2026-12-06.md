# What Bing AI cites, and what to target (2026-12-06)

Analysis only: no page changed. Sources: Bing Webmaster export of 2026-12-06 (PR #516, `docs/bing-data/2026-12-06/`)
and Google Search Console pull of 2026-12-06 (PR #512, `docs/gsc-data/2026-12-06/`), both read from their PR
branches. Feeds backlog Tier 11 (AI Overview targeting).

**Read this first.** Bing AI Performance is Bing/Copilot citations, not Google AI Overviews. The windows differ:
Bing AI = 26 Aug to 4 Dec (daily file); Bing page traffic = its own default window (not stated in the export);
GSC = 7 Nov to 4 Dec (28 days). Bing "citation share" is used as labelled in the export; its exact definition is
not given, so it is read only as a relative signal. The Bing grounding list is capped (38 rows main, 13 activities),
so a page can have citations with no query shown (noted below). Bing and Google positions often differ a lot.

## 1. What Bing AI cites

Daily AI citations run from 18 (26 Aug) to 411 (3 Dec); the last three days show 261 to 411 with 16 to 21 pages cited.

**Main site, top cited pages** (citations, 26 Aug to 4 Dec)

| Page | Citations | Bing impr | Bing clicks | Bing pos |
|---|---|---|---|---|
| 2023 "breaking the mould" presentations post (WP 1659) | 2,739 | 502 | 1 | 4.0 |
| `/2026/07/07/wie-schreibt-man-eine-gute-zusammenfassung…` | 588 | 50 | 0 | 5.4 |
| `/good-vs-bad-when-writing-emails-in-english/` | 461 | 239 | 8 | 5.0 |
| `/common-business-english-verbs/` | 303 | 232 | 14 | 4.6 |
| `/2026/07/09/kommentar-auf-englisch-schreiben…` | 115 (+22 on its comment-page URL) | 159 | 6 | 6.1 |
| `/using-past-progressive/` | 75 | 79 | 0 | 6.6 |
| `/writing-emails-in-english/` | 51 | 78 | 4 | 7.5 |

**Activities site, top cited pages:** `themen/linking-words.html` 617, `themen/simple-past.html` 513,
`themen/passiv.html` 504, `themen/present-perfect.html` 162, `abitur-operatoren.html` 160, `themen/future-tenses.html` 108.
(The main-site report also lists these pages under the activities host, with slightly lower counts; the two reports overlap, so do not add them.)

**Grounding queries, by page** (citations; share as labelled)

- Post 1659: "public speaking alternatives" 967 (39%), then 14 variants ("popular", "facts about", "modern", "benefits of", "famous",
  "ideas for", "classic", "best", "types of"…), 29 to 175 each, shares 26 to 70%. Together about 2,400.
- Summary post: "wie schreibt man eine summary in englisch" 155 (29%), "wie schreibe ich eine summary in englisch" 36, "englisch summary schreiben" 15.
- Kommentar post: "comment englisch aufbau" 28 (29%).
- Linking words: "linking words" 244 (**1.71%**, a very contested query), "linking words englisch liste" 32 (36%), "linking words beispiele" 19, "was sind linking words" 5.
- Passiv: "passiv englisch übungen" 113 (12%), "englisch passiv übungen" 98 (16%), "passive voice übungen" 42, "…alle zeiten" 20 (27%).
- Simple past: "simple past englisch übungen" 86 (32%), "simple past im englischen" 12.
- Present perfect: "present perfect erklärung" 140 (29%).
- Online vs classroom course page: "Vor- und Nachteile Onlinekurs Präsenzkurs Englisch lernen" 20 (14%).
- **No grounding query is listed for** the good-vs-bad email page (461 citations), common business verbs (303) or past progressive (75).

**Many citations, little click traffic (Bing page-traffic tab)**

| Page | Citations | Bing impr / clicks / CTR |
|---|---|---|
| Post 1659 | 2,739 | 502 / 1 / 0.2% |
| `themen/linking-words.html` | 617 | 1,333 / 20 / 1.5% |
| `themen/simple-past.html` | 513 | 699 / 5 / 0.7% |
| Summary post | 588 | 50 / 0 / 0% |
| `themen/present-perfect.html` | 162 | 8 to 24 / 1 / n.a. |
| `themen/reported-speech.html` | 79 | 130 to 176 / 1 / 0.6% |
| `/using-past-progressive/` | 75 | 79 / 0 / 0% |

Pages that convert citations to clicks: `abitur-operatoren.html` (272 impr, 20 clicks, 7.4%), common business verbs (6.0%), `themen/passiv.html` (2.2%).

**Topic bands (Bing):** Grammar & Language Structure 100 to 500M volume against 10 to 50K sites (best ratio); Public Speaking & Presentations
5 to 10M against 10 to 50K sites (earned by post 1659 only); Education and Dictionaries are crowded (100 to 500K sites).
The activities "top opportunity queries" tab is generic grammar demand (wh questions, future tense, relative pronouns exercises, present perfect passive, much and many)
with citation bands, not our citations; it is a topic list, not evidence for a page.

## 2. Overlap with Google (GSC, 7 Nov to 4 Dec)

| Query or page | GSC impr | Clicks | CTR | Position |
|---|---|---|---|---|
| Post 1659 / "public speaking alternatives" | no row | 0 | n.a. | n.a. |
| `themen/*`, `abitur-operatoren.html` (all activities pages) | no row; activities property total 0 impr, main-page file has no activities host | 0 | n.a. | n.a. |
| Summary post (page) | 1,800 | 7 | 0.39% | 11.1 (previous 28 days: 802 / 8 / pos 10.1) |
| Summary post queries: "englisch zusammenfassung" 19 impr pos 16.4; "inhaltsangabe englisch" 19 pos 13.3; "in welcher zeitform schreibt man eine summary" 14 pos 10.3; "englisch summary" 10 pos 28.7 | | 0 | 0% | |
| Kommentar post | 118 | 6 | 5.1% | 6.3 |
| `/good-vs-bad-when-writing-emails-in-english/` | 793 | 19 | 2.4% | 8.5 |
| ↳ "good vs bad email examples" | 485 (16 months) | 21 | 4.3% | 3.4 |
| ↳ "bad email examples" | 1,005 (16 months) | 12 | 1.2% | 13.5 |
| ↳ "examples of bad emails" | 584 (16 months) | 7 | 1.2% | 15.3 |
| `/common-business-english-verbs/` | 665 | 20 | 3.0% | 7.4 (↳ "business english verbs" 268 / 51 / 19% / pos 3.1, 16 months) |
| `/using-past-progressive/` | 521 | 2 | 0.4% | 29.7 |
| `/writing-emails-in-english/` | 224 | 0 | 0% | 43.8 |

What this says:

- **The two sites with the most Bing citations have almost no Google footprint.** Post 1659 and every `themen/` page show nothing in Google's
  page or query exports, while Bing gives `themen/linking-words.html` 1,333 impressions at position 6.8. Either Google barely shows them, or the export
  hides them (GSC query and page rows undercount, Tier 26.2). Check this in the Search Console UI before assuming it; do not read it as "Google ignores them" yet.
- **Where both engines show a page, Google rank is worse than Bing's** (summary post 11.1 vs 5.4; past progressive 29.7 vs 6.6), so a Bing win does not transfer.
- **Email pages:** `/writing-emails-in-english/` is linked from YouTube, so its Bing clicks (4) and any visit gain are not clean search evidence
  (memory: YouTube links skew page stats). Its Google data is 0 clicks at position 43.8. The good-vs-bad page is not linked from YouTube as far as recorded, so its numbers can be read as search.

## 3. Target list

W = WordPress (live edit; needs Shaun's OK under rule 8). R = activities site (repo change). No money-page link is added to any R page; W pages that are
blog posts carry one link to `/business-english/` (rule 11) only where it fits the reader.

1. **"public speaking alternatives"** → post 1659 (**W**). 967 citations (39% share), post total 2,739, Bing pos 4.0, 502 impr, 1 click; no Google row.
   Change: answer-first lead, a plain list of the alternatives in the first screen (the 14 variants are list, types, best, famous, ideas, benefits); one link to `/business-english/` presentations.
   SEO title already changed 2026-12-06 to keep the phrase.
   **Status: applied live 2026-12-14** (Shaun approved; drafted 2026-12-11, PR #530, `docs/wp-drafts/post-1659-public-speaking-alternatives-2026-12.md`).
2. **"wie schreibt man eine summary in englisch"** → summary post (**W**). 155 + 36 + 15 citations (29 to 33%), page 588; Google 1,800 impr, 7 clicks, pos 11.1.
   Change: lead with the steps in 5 lines (intro sentence, main points, present tense, own words, no opinion) and an H2 "In welcher Zeitform schreibt man eine Summary?" (14 impr, pos 10.3).
   **Status: live** (seen in the live content 2026-12-28; last modified 2026-12-18; drafted 2026-12-11, PR #530, `docs/wp-drafts/post-2032-summary-zusammenfassung-2026-12.md`).
3. **"linking words"** and **"linking words englisch liste"** → `themen/linking-words.html` (**R**). 244 citations at 1.71% share (contested), but the list variant 32 at 36%; Bing 1,333 impr, 20 clicks, pos 6.8.
   Change: lead with a grouped list (contrast, cause, addition, time) and a "Beispiele" section for "linking words beispiele" (19); target the list variant, not the head term.
4. ✅ 2026-12-11 (PR #531) **"simple past englisch übungen"** → `themen/simple-past.html` (**R**). 86 citations (32% share), page 513; Bing 699 impr, 5 clicks, 0.7% CTR, pos 7.4.
   Change: title and meta name "Übungen"; link the page's practice exercise from the first screen.
5. ✅ 2026-12-11 (PR #531) **"passiv englisch übungen"** (+ "alle zeiten") → `themen/passiv.html` (**R**). 113 + 98 + 42 + 20 citations (12 to 27% share); Bing 419 impr, 9 clicks, pos 7.6.
   Change: add a section "Passiv in allen Zeiten" (table) and link the exercises; low share means room to gain.
6. ✅ 2026-12-11 (PR #531) **"present perfect erklärung"** → `themen/present-perfect.html` (**R**). 140 citations (29%), page 162; Bing only 8 to 24 impr, 1 click.
   Change: put a four-line explanation (form, use, signal words) in the first screen so the page is the source the AI quotes; add a link to the exercises.
7. **"bad email examples"** → `/good-vs-bad-when-writing-emails-in-english/` (**W**, WP 1167). Page cited 461 times (no grounding query listed); Google "bad email examples" 1,005 impr, 12 clicks, pos 13.5, while "good vs bad email examples" is at pos 3.4.
   Change: first H2 "Bad email examples" (already proposed in `wp-pending-edits-2026-12-05-per-page.md`); this item adds the AI evidence. Confirm the live title first (Tier 28 note).
   **Status: live** (seen in the live content 2026-12-28; last modified 2026-12-18; drafted 2026-12-11, PR #530, `docs/wp-drafts/page-1167-bad-email-examples-2026-12.md`).
8. **"comment englisch aufbau"** → kommentar post (**W**). 28 citations (29%), page 115; Google 118 impr, 6 clicks, pos 6.3; Bing pos 6.1.
   Change: a short "Aufbau eines Kommentars" list (5 parts) directly under the intro.
   **Status: drafted, awaiting Shaun's OK** (2026-12-11, PR #530, `docs/wp-drafts/post-2038-kommentar-aufbau-2026-12.md`). Nothing live.

Not targeted: `/writing-emails-in-english/` (YouTube-skewed, no grounding query); `/using-past-progressive/` (no grounding query, Google pos 29.7);
`/common-business-english-verbs/` (already clicks well); any head term in the Bing "opportunity queries" tab.

**Money-page gap (rule 11).** Not one of the 38 grounding queries is about a service or `/business-english/`. The Tier 11 candidate queries (Business English Training
für Unternehmen, Firmenschulung Berlin, MSA/Abitur Brandenburg) have no Bing AI citation or Google AIO capture. AI citations land on informational pages, so these 8 changes
build reach, not sales, unless each W page links onward.

## 4. Tier 11 decision

**Bing grounding data is a usable stand-in for part of Tier 11, not for the Google AI Overview capture.** It tells us which queries and pages an AI answer engine
retrieves from us (query, page, citation count, share), updates daily and costs nothing, so the "pick queries, improve a page" half can start now
from the 8 targets above. It does not show an Overview, who else is cited, or Google behaviour, and Google shows almost nothing for the pages Bing cites most.
Options: (A) unpark Tier 11 re-scoped to "Bing grounding queries, improve the page, re-export monthly" and keep the Google capture parked (recommended, cheapest, starts now);
(B) also add a hand check of 10 target queries in Google AI Mode each month (backlog Tier 10 item 7; no cost, slow); (C) buy a SERP API or Ahrefs plan for true capture (cost; not needed yet).
Still missing for a real Google read: the Search Console Generative AI report baseline (13.1, no API) and a check of why the activities pages have no Google rows.

**Decision (Shaun, 2026-12-06): A + B.** Tier 11 is unparked and re-scoped to "Bing grounding queries → improve the page → re-export monthly",
plus Shaun's monthly hand check of the target queries in Google AI Mode (Tier 10 item 7). Google AIO capture via a SERP API (C) stays parked.
Shaun picked all 8 targets for edits: the activities pages go in a repo PR; the WordPress pages (1659, summary, Kommentar, 1167) are drafted for his OK.
Those edits run as separate sessions, not in this PR. (The hand check covers the 8 targets plus 2 more queries to be chosen from the grounding list, to make 10.)
