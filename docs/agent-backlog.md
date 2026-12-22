# Agent Backlog

Agents for this repo, ranked by payoff. `docs/agent-use-cases.md` has the full descriptions;
`docs/backlog.md` is the index of all backlogs and holds the rules for every backlog. Condensed 2026-11-15. **Last reviewed 2026-12-04.**

## Running

| # | Agent | Notes |
|---|-------|-------|
| 11 | Item analysis (quality loop) | Built (#178); weekly `item-analysis.yml` plus manual `--csv` runs; fixes land as PRs (e.g. #242, #366). Spec: [`agent-item-analysis-spec.md`](agent-item-analysis-spec.md) (summary below). Open questions: items #13–#15. **Last run:** 2026-11-30, scheduled workflow, success (47s); weekly runs 16 and 23 Nov also green |
| 9 | TED scout | Built 2026-12-22 as the `ted-scout` skill (report only, `docs/ted-scout/YYYY-MM.md`); themes in `docs/abitur-themes.md`. **On request only** (Shaun, 2026-12-22: no scheduled report). First report: `docs/ted-scout/2026-12.md`. Details: `agent-use-cases.md` #9 |
| 12 | Social posts (weekly loop) | Set up 2026-11-24. Monday 08:00 scheduled task `social-weekly` follows the `social-posts` skill: checks last week's sends, learns from Shaun's edits, reads GA4 UTM results, opens one PR of next week's posts (Facebook 3, LinkedIn 2, X 2), plus manual drafts Shaun pastes: one German XING post and, when one fits, a LinkedIn group post (`_social/manual/`). Merging = approval; Make (scenario 8779277) starts `social-post.yml` hourly 07–21. Log: `_social/results.md`. Setup and tokens: `docs/social-media-setup.md`. **Last run:** Monday 2026-11-30, PR #460 (posts for the week of 2026-12-01); posts recorded as sent 2026-12-01 to 2026-12-03. `_social/results.md` notes an `ADMIN_PAT` checkout failure from 2026-11-29: confirm it was renewed |

## Not started

| # | Agent | What it does | Route | Blocked by |
|---|-------|-------------|-------|------------|
| 13 | Item analysis: how to tell external rows from school rows in source A (Excel export) | `eolEmailPayload()` replaces `name`/`cls` with `email` for learners who give an email; check a real export to see whether that marks external rows reliably | Shaun exports a CSV, CC checks | Shaun (a real export) |
| 14 | Item analysis: "too easy" gaps, report only or draft fixes? | Default is report only. Change if Shaun wants fixes drafted | Decision | Shaun decides |
| 15 | Item analysis: Abitur essays, parse marks from the `Feedback` column | Shaun's marking column is free text. If it starts with a mark, the script could count marks per pack; check a real export | Shaun exports a CSV, CC checks | Shaun (a real export) |

## Done

#2 pre-publish gate (#87, 2026-10-04) · #6 listing builder (`listing-builder` skill, 2026-10-13) ·
#7 newsletter writer (monthly Routine, drafts only, 2026-10-13) · #10 curriculum watcher
(`curriculum-watch.yml`, 2026-10-13).

## Declined

#4 weekly prep runner (Shaun, 2026-11-09).

---

## #11 Item analysis (summary)

The quality loop for the activities subdomain: per-gap counts come from Make/Excel exports (source A, `--csv`) and Apps Script (source B, `--sheets`); `scripts/item-analysis.js` flags too-easy, too-hard and ambiguous gaps, Claude drafts fixes in one PR, and `data/item-changes.json` checks each fix on later answers.
Full spec (data sources, output shapes, privacy, loop, done-when): [`agent-item-analysis-spec.md`](agent-item-analysis-spec.md).
Open questions are items #13–#15 above.
