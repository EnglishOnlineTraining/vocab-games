# WordPress cut list, proposal (Tier 12 B item 7) — 2026-12-11

Proposal only. Nothing was changed on WordPress. Shaun said on 2026-10-05 that old posts are improved, not
cut, so every row leans to rewrite, merge or keep. **No row is a stub.**

## Method and limits (read first)
- **Scope:** published posts on englishonline.training (site 65893384), published before 2026-09-11 (over 3 months
  ago), with **0 clicks and under 50 impressions**. 33 posts were checked; 17 qualify.
- **Data window is 56 days, not 90.** The Search Console connector timed out and the Ahrefs route is not on the
  plan, so the numbers come from the Google exports already in the repo
  (`docs/gsc-data/2026-12-06/main-page-2026-10-10_2026-11-06.csv` plus `…2026-11-07_2026-12-04.csv`, 10 Oct–4 Dec).
  A post with a click only in the missing 5 Sep–9 Oct stretch would be misfiled as zero-click. **Re-run the
  numbers on a true 90-day window before any row is applied.**
- **Word counts** are the visible post text from the live page (approximate; theme text may add a few words).
- **Rule 9:** 600 words or more, or any click, means "keep or rewrite only". Marked **K/R** below. Posts with a
  click in the window are not in the table at all.
- Not in the table because they fail the filter: 2207, 2067, 2050, 2042, 2217, 2065 (1–6 clicks each) and 2031 (0
  clicks, but exactly 50 impressions), 1631 (69 impr), 1599 (54), 1372 (66).
- Pages in the core update read-out's rewrite list (1506, 2032, 2520, 2066, 842) are not repeated here; none
  of them is zero-click. Post 1214 is related to 842 and is cross-referenced below.
- The read-out says to leave `/writing-emails-in-english/` (1061) until its own per-page analysis; rows 523 and
  1238 merge toward it, so they wait for that analysis.

## The table
Clicks / impressions are for 10 Oct–4 Dec 2026 (Google). URL base: `https://englishonline.training/`.

| Post ID | URL (path) | Words | Clicks / impr | Rule 9 | Recommendation | Reason |
|---|---|---|---|---|---|---|
| 2064 | `2026/08/08/english-for-vocational-it-trainees/` | 1,559 | 0 / 0 | K/R | **Rewrite** | Teacher-facing English post on the same topic as 2048 and no impressions at all; retitle for the query and link it to `/it-english/`. |
| 2048 | `2026/07/18/englisch-in-der-it-ausbildung-was-azubis-wirklich-konnen-mussen/` | 600 | 0 / 24 | K/R | **Rewrite** | German-language IT-trainee post with a little demand; make it the one that feeds `/it-english/` (rule 11) and link 2064 from it. |
| 2063 | `2026/08/07/when-homework-stops-proving-anything/` | 1,643 | 0 / 4 | K/R | **Keep** | Teacher thought-leadership, 4 months old, not written for search volume; recheck after the next 90-day pull. |
| 2062 | `2026/07/30/what-counts-as-the-students-own-work/` | 1,589 | 0 / 16 | K/R | **Keep** | Same series and audience as 2063; keep, and add a link between the two. |
| 2035 | `2026/07/09/abitur-englisch-so-sehen-die-interaktiven-ubungspakete-aus-mit-beispielaufgaben/` | 768 | 0 / 18 | K/R | **Rewrite** | Overlaps 2217 and 2050 (Abitur exercise round-ups, which do get clicks); give it a distinct job (sample tasks) and link it to those two. |
| 1659 | `2023/11/01/breaking-the-mould-exploring-alternatives-to-traditional-presentations/` | 932 | 0 / 0 | K/R | **Keep** | Long, on-brand and harmless; no impressions in 56 days. Revisit at the next pull; rewrite the title and opening only if it stays at 0. |
| 516 | `2022/12/14/talking-english-to-an-ai/` | 968 | 0 / 0 | K/R | **Rewrite** | 2022 post on a topic that has since moved a lot; update the examples and add a link to the AI-practice material. |
| 267 | `2021/01/13/learn-english-tips/` | 881 | 0 / 0 | K/R | **Rewrite** | Generic 2021 tips post with no impressions; add a direct answer at the top and link to `/willkommen/wie-kann-ich-englisch-lernen/` (which gained impressions). |
| 1214 | `2023/04/05/learning-english-online/` | 795 | 0 / 6 | K/R | **Rewrite** | Same topic as page 842 (pros-cons of learning online), which the read-out gives the "decision" job; give 1214 the "online vs in class" comparison job so they stop overlapping. Do it after rewrite 5 of the read-out. |
| 32 | `2016/04/13/present-simple-or-progressive/` | 660 | 0 / 48 | K/R | **Rewrite** | 2016 grammar post with 48 impressions; add a clear rule at the top and link to the matching grammar page on the activities site. |
| 1323 | `2023/04/26/how-can-i-help-my-career-by-improving-my-english-skills/` | 566 | 0 / 1 | — | **Merge** into `/willkommen/wie-kann-ich-englisch-lernen/` | Thin, 1 impression; the useful career points fit that page, which is gaining impressions. Merge means a 301, so needs Shaun's OK (rule 9 applies only if the page had ≥ 600 words or a click; it has neither). |
| 601 | `2023/01/02/how-to-speak-english-fluently/` | 547 | 0 / 0 | — | **Merge** into `/willkommen/wie-kann-ich-englisch-lernen/` | No impressions; the same question is answered better on the target page. |
| 574 | `2022/12/29/what-are-some-reasons-to-learn-a-new-language-in-the-new-year/` | 386 | 0 / 0 | — | **Rewrite** | Seasonal; refresh and republish-date it before 1 January so the New Year searches can reach it. If it stays at 0 after January, merge into `/willkommen/wie-kann-ich-englisch-lernen/`. |
| 1238 | `2023/04/12/useful-phrases-for-business-emails/` | 239 | 0 / 24 | — | **Merge** into `/writing-emails-in-english/` (1061) | Short and overlaps 523 and 1061; wait for the 1061 analysis, then fold the phrase list into 1061. |
| 523 | `2022/12/16/10-tips-for-writing-business-emails-in-english/` | 213 | 0 / 0 | — | **Merge** into `/writing-emails-in-english/` (1061) | Short, no impressions, same subject as 1238 and 1061; merge the two together after the 1061 analysis. |
| 365 | `2022/11/13/why-learn-with-english-online-training/` | 201 | 0 / 2 | — | **Keep** | A brand and trust post, not written for search; short but harmless. |
| 261 | `2020/12/17/companies-i-have-worked-with/` | 395 | 0 / 0 | — | **Keep** | Social-proof page, not a search page; keep as it is. |

Counts: rewrite 8 (2064, 2048, 2035, 516, 267, 1214, 32, 574); merge 4 (1323, 601, 1238, 523);
keep 5 (2063, 2062, 1659, 365, 261); stub 0. Ten rows are K/R (rule 9), none of them proposed for any redirect.

## What each row needs from Shaun
- **Merges (1323, 601, 1238, 523)** are the only rows that remove a URL (a 301). Each needs his OK; 1238 and 523
  also wait for the 1061 analysis.
- **Rewrites** are live WordPress edits (rule 7) and need rule 8's "nothing lost" statement first, plus the freeze
  check, before anything is applied.
- Next step if he agrees: re-pull a true 90-day window (the Search Console connector, once it reconnects), then
  confirm the list is unchanged.
