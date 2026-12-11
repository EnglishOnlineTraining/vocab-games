# Core update read-out, page by page (Tier 28.4, P2 #23) — 2026-12-11

Analysis only. Nothing was edited live. Rule 9: no page is proposed for deletion, redirect or noindex.

## Method and limits
- **Update:** Google core update rolled out 10–24 Nov 2026 (Tier 28); a December update was announced.
- **Windows (Google, main property, page rows; 14 days each):** *pre* = 27 Oct–9 Nov, *post* = 12–25 Nov
  (`docs/gsc-data/2026-12-06/main-page-core-{pre,post}-*.csv`). Cross-check: the 28-day pair
  (10 Oct–6 Nov vs 7 Nov–4 Dec). The post window ends on the last rollout day, so a later settle is possible.
- **"Clearly lost"** = at least 3 clicks lost **and** impressions down ≥ 15% or position worse by ≥ 0.5
  in the core windows, **or** position worse by ≥ 5 with ≥ 25% fewer impressions (clicks can be 1–5 per
  page here, so click counts alone are noise). Everything else is "watch" or "no loss".
- **Bing** has no before/after per page: its page report is one aggregate (about 3 months), so it
  can only confirm a page still ranks. Its daily file for the activities site gives a site-level comparison.
- **Activities host in Google:** 1 click / 32 impressions in the previous 28 days and 0 / 0 in the last 28 days
  (the property carries almost no data), so no per-page before/after exists there. Its pages show up in
  Bing and in the main property's page rows only.

## Site level
| Source | Pre (27 Oct–9 Nov) | Core (10–24 Nov) / post | Later (25 Nov–4 Dec) |
|---|---|---|---|
| Google main, clicks / impressions | 66 / 3,343 | 74 / 4,547 (daily file, 10–24 Nov); post window 73 / 4,444 | 170 / 4,330 (10 days) |
| Bing activities site, clicks / impressions | 24 / 1,020 | 24 / 1,329 | 18 / 1,036 (to 4 Dec, 9 days listed) |

- The 170 later clicks include one spike post, `/2026/11/24/advent-english-lesson-ideas/`
  (103 clicks); without it ≈ 67 in 10 days, in line with the earlier rate.
- **The site did not lose visibility in the update.** Impressions rose (+33–36%); the average position
  got worse (13.6 → 16.2, from the 2 Dec pre-read) because new impressions came from queries at positions
  30–60, not because ranked pages fell. Few pages lost anything; the losses below are small in absolute terms.

## Pages that clearly lost (Google, core windows)
| Page | Pre → post (clicks / impr / pos) | 28-day pair | Reading |
|---|---|---|---|
| `/2023/05/09/english-for-commercial-real-estate/` (1506) | 7 / 131 / 33.5 → 1 / 42 / 34.8 | 8 / 239 / 31.6 → 4 / 109 / 36.7 | **Loss.** Impressions −68% and clicks −6. A 2023 post at position ~34 that gets clicks from a niche query set; lost impressions in both pairs. |
| `/2026/07/07/wie-schreibt-man-eine-gute-zusammenfassung-…-abitur/` (2032) | 5 / 638 / 10.4 → 1 / 609 / 13.1 | 8 / 802 / 10.1 → 7 / 1,800 / 11.1 | **Loss in position (−2.7) and clicks (−4)**, impressions flat in the core windows, and doubled over 28 days. Confounder: 2032 was edited on 5 Nov (inside the pre window, see seo-backlog 12.3). |
| `/2026/10/08/abitur-englisch-2027-aenderungen/` (2520) | 6 / 307 / 6.1 → 2 / 256 / 6.7 | 8 / 481 / 6.1 → 4 / 454 / 6.7 | **Loss, CTR only:** clicks −4, impressions −17%, position −0.6. Not a ranking collapse: a snippet problem. |
| `/2026/07/09/kommentar-auf-englisch-schreiben-…-abitur/` | 5 / 64 / 6.1 → 1 / 53 / 6.0 | 3 / 91 / 7.0 → 6 / 118 / 6.3 | **Not a loss** on 28 days (up); the core-window drop is 4 clicks on 64 impressions, so noise. Watch. |
| `/2026/08/08/msa-english-practice-exam-familiarity/` (2066) | 1 / 47 / 5.7 → 1 / 27 / 12.6 | 5 / 130 / 7.3 → 1 / 55 / 10.5 | **Position loss** (−6.9 core, −3.2 over 28 days) and impressions −43%/−58%. Only 1 click either side, but it is the clearest ranking drop on the list. |
| `/welcome/blog-posts/pros-cons-of-learning-english-online-…` (842) | 0 / 102 / 7.3 → 0 / 57 / 11.6 | 1 / 147 → 1 / 100 (pos ≈ 10) | **Position loss** (−4.3), impressions −44%. No clicks to lose. SEO title/meta changed 5 Dec, after the window. |

Watch only (small drops, nothing to act on): `what-is-dogme-teaching-in-esl` (pos 10.7 → 14.2, 25 → 21 impr),
`and-but-therefore-english-writing` (7.3 → 9.7), `2026/10/18/interactive-exercises-classroom-screens`
(7.0 → 25.5, 17 → 2 impr), `three-act-structure-case-study` (6.6 → 11.0), `it-english` (position improved 29.9 → 13.9).

## Pages that gained (so the update was not site-wide damage)
`/2026/11/11/mediation-englisch-abitur-verstehen/` (0 → 5 clicks, 474 impr, pos 6.4; new post, the 301 target of
the `-2` URL); homepage (57 → 310 impr); `/willkommen/wie-kann-ich-englisch-lernen/` (57 → 218 impr, pos 58);
`/good-vs-bad-when-writing-emails-in-english/` (252 → 392 impr; 10 → 11 clicks; pos 7.7 → 8.4);
`/common-business-english-verbs/` (246 → 317 impr, 7 → 8 clicks, pos 5.6 → 6.4); `/activities/` (31 → 66 impr, 1 → 4 clicks);
`/using-past-progressive/` (168 → 283 impr, pos 34 → 28, 0 clicks); `/2026/11/05/msa-englisch-uebungen-pruefung/`
(17 → 52 impr, pos 14.4 → 7.4).
Not affected: PDF `useful-vocabulary-for-property-management.pdf` (7 → 6 clicks).

## Activities site (no before/after available)
- Google: nothing to compare (above). Bing site-level: impressions 1,020 (pre) → 1,329 (10–24 Nov) → 1,036
  (25 Nov–4 Dec); clicks 24 → 24 → 18. No sign of a drop caused by the update; the rise inside the rollout fell back.
- Bing totals (aggregate, not a before/after): `themen/linking-words.html` 1,333 impr / 20 clicks / pos 6.8;
  `themen/simple-past.html` 699 / 5 / 7.4; `themen/passiv.html` 419 / 9 / 7.6; `abitur-operatoren.html` 272 / 20 / 6.0.
  These are the same pages cited most in Bing AI answers (`docs/bing-pull-2026-12-06.md`). Nothing to rewrite on this evidence.
- To get a real before/after for activities pages, the next pull needs Bing page rows by date range
  (Webmaster Tools lets the export be filtered by date); note for Tier 26.

## Proposed rewrites (none applied; each needs Shaun's OK, rule 7; run the freeze check first)
Principle (Tier 28): rewrite intent and the answer above the fold; keep the URL and all existing content (rule 8:
"nothing lost" must be stated before any live change); do not change the visible date unless the content changed
substantially.

1. **`/2023/05/09/english-for-commercial-real-estate/` (1506).** Queries that earned its clicks are specific (commercial
   real estate vocabulary, PDF). Rewrite: lead with the answer (a 10-term mini glossary above the fold), link
   straight to the CRE vocabulary page and PDF (link already drafted in `docs/wp-activities-links-draft.md` §9; add it
   first), title "English for Commercial Real Estate: 10 Key Terms and a Free PDF". Nothing removed.
2. **`/2026/07/07/wie-schreibt-man-eine-gute-zusammenfassung-…` (2032).** Title/meta went live 5 Dec (after the window),
   so wait for the next data before rewriting again (rule: no third edit inside a freeze-like window). If the
   position stays > 12 by 20 Dec: add a 3-sentence answer at the top ("So schreibst du eine Zusammenfassung: Einleitung
   mit Basissatz, Hauptteil in Präsens, kein Zitat, keine Wertung") and a model summary box. Nothing removed.
3. **`/2026/10/08/abitur-englisch-2027-aenderungen/` (2520).** Position is stable at 6.7; the loss is CTR. Apply the
   snippet drafted in `docs/wp-pending-edits-2026-12-05-snippets.md` (title leading with "Abitur Englisch 2027:" and
   the changed items, meta naming the 3 concrete changes). Not frozen; was not re-checked live.
4. **`/2026/08/08/msa-english-practice-exam-familiarity/` (2066).** Real position drop. Rewrite the first 100 words to
   answer "what is in the MSA English exam" (parts, minutes, marks) and link to the MSA units directly; keep the
   "Post 5 of 5" series links. Check first whether the repoint pass (`docs/repoint-pass-2026-11.md`) already changed it.
5. **`/welcome/blog-posts/pros-cons-of-learning-english-online…` (842).** Already has a drafted update
   (`docs/wp-drafts/`, PR #514, Shaun chose update): give it the decision job (which format for whom), distinct from
   post 1214. Apply that draft instead of a new one.

Not proposed: the "watch" pages (no evidence beyond ≤ 4 impressions of change).

## `/writing-emails-in-english/` (1061): YouTube separated from search
- **Google search sends no clicks** in any window: 0 clicks, 70 → 128 impressions in the core windows
  (pos 48.3 → 44.3); 28 days: 192 impr / pos 33.3 → 224 / pos 43.8. Top queries are 4–17 impressions each
  ("how to write an email in english" 17 at pos 50.7, "…professionally" 12 at pos 54). So **every visit the page
  gets beyond Bing is not from Google search**.
- **Bing:** 78 impressions / 4 clicks (5.1%, pos 7.5) in the aggregate; a few clicks, not a trend.
- **YouTube:** the Search Console and Bing files cannot show it. WordPress.com Stats, read 2026-12-11 for the last 45 days, lists
  every referrer site-wide (not truncated): Search Engines 282 (Google 191, Bing 57), activities site 52,
  `learn.xamk.fi` 22, Facebook 14, Direct 11, and nothing from YouTube. All-time views of the page: 615; no UTM-tagged views.
  Conclusion: in the last 45 days YouTube is not sending measurable visits; the memory note that YouTube may inflate
  this page does not show in the data. Caveat: Stats gives no per-page referrers, and YouTube app clicks can be
  reported as Direct (11 site-wide).
- **Reading for the per-page analysis:** the page's problem is search ranking (pos 44 for the head phrase, falling from ~22
  on 6 Oct), not traffic mix. The next step (per-page analysis and the draft in `docs/draft-writing-emails-page-1061.md`)
  can use Google impressions as clean search evidence. The zero-click cut list should leave this page's cut-list
  proposal for after that analysis.

## What this unblocks
The zero-click cut-list proposal and the per-page analysis of `/writing-emails-in-english/` can start; both
should use the "clearly lost" list and the YouTube finding above.

## Open items for Shaun
- Whether to apply rewrites 1, 3, 4 (each is a live WordPress edit).
- Whether to keep the YouTube caveat in memory, now that Stats shows no YouTube referrals in 45 days.
