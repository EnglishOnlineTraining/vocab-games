# Backlog index — start here

_One page for "what's open" across the project. Each area has one file; this page names them, says
where a new item goes, and lists the top items across all of them. If a row here and its file
disagree, the file wins: fix the row. Last reviewed 2026-12-04; last reorganised 2026-11-15 (files merged:
`seo-todo.md`, `seo-titles-plan.md` → `seo-backlog.md`; `wordpress-todo.md` → `eol-backlog-plan.md`;
repo-health → `engineering-backlog.md`)._

## Where things go

| File | Holds | New items go here when they are about… |
|---|---|---|
| [`seo-backlog.md`](seo-backlog.md) | SEO, GEO, AI search, Search Console, Bing, IndexNow; the dated calendar of re-measures and the blog queue | rankings, titles/meta for search, indexing, citations, link building |
| [`eol-backlog-plan.md`](eol-backlog-plan.md) | Content and WordPress: pages and posts, email capture (MailerLite), exam-material facts, IELTS section, contact address | what a page says, a WordPress page or post, sign-ups, the offer |
| [`engineering-backlog.md`](engineering-backlog.md) | Code, build, tests, CI, DX for humans and agents | scripts, `exercise.js`, the build graph, tooling, repo housekeeping |
| [`ux-backlog.md`](ux-backlog.md) | How students, teachers and parents use the sites | layout, navigation, tap targets, progress, hubs |
| [`agent-backlog.md`](agent-backlog.md) | Agents and routines (item analysis summary; spec in [`agent-item-analysis-spec.md`](agent-item-analysis-spec.md)) | an automated loop or a scheduled agent |

Exercise topics are in `topic-pool.json` and `esl-grammar-pool.json`, not in a backlog. Plans and
reviews (`gsc-review-*.md`, `repoint-pass-2026-11.md`, `themen-ai-audit-2026-11.md`,
`business-email-pairs.md`, `homepage-roles-proposal.md`) are evidence for backlog items, not lists.

## Top items across all areas (last reviewed 2026-12-04)

| # | Item | Waits on | Where |
|---|---|---|---|
| 1 | Links into the activities site from WordPress posts that already rank (main lever for indexing: 17 of 255 pages indexed); batch 2 awaits OKs | Shaun OKs per row | SEO P1 #1 |
| 2 | Retire `englishonlinetraining@pm.me`: only the WordPress Organization node is left | Shaun | SEO P1 #4 (Tier 8 A2), Content Open #1 |
| 3 | Snippet rewrites: 2032 and 965 title/meta live since 5 Dec; 1659 still to apply (2026-12-06, PR #PRNUM) | Shaun OKs 1659 | SEO P1 #6 |
| 4 | Core-update read-out, page by page (due 2 Dec); the AI-features setting is done by Shaun (2026-12-06, PR #PRNUM) | CC | SEO P2 #23 (Tier 28) |
| 5 | November report, WordPress items (titles/meta, redirects, bad-email PDF) | Shaun OKs each edit, CC drafts | Content Open #13 |
| 6 | ESL double opt-in decision: ESL joins are by API with no confirmation step, and the ESL welcome now fires on join | Shaun | Content Open #15 |
| 7 | WordPress hero buttons to the class picker | Shaun approves (rule 7) | UX Open (P2) |

**Blocked / waiting on Shaun:** SEO P1 #2, #4, P2 #10, #12, #14, #16, #18, #20, #23 (#19b closed 2026-12-06); Content #1, #6b, #11b, #13, #14, #15; UX hero buttons; Agents #9, #13, #14, #15; Engineering #19–#22 (#18 done 2026-12-03; #20 waits only on Shaun's key-event step).

**Recently done (last 7 days):** 2026-11-29 template pause ended, no-JS banner and hub tap targets/jump links shipped (#459); 2026-11-30 "Search all exercises" lands on the search box; 2026-12-01 Klett removed from four public pages (#477), `/wilkommen/` live with its 301, Abitur-pack review date set; 2026-12-02 visible author line on exercise pages (#485), "Easier to read" keeps Start within reach (#471); 2026-12-03 first video on the IELTS true/false/not-given page (#497); 2026-12-04 MailerLite signup tests, `freebie` delivery split and ESL welcome (#500–#503), `file_download` key event and Ahrefs alerts to Germany (Shaun).

Dated checks (24 Nov, 3–5 Dec, the blog queue to 3 Jan) are in the calendar at the top of `seo-backlog.md`.

### Last reviewed, by file

| File | Last reviewed |
|---|---|
| `seo-backlog.md` | 2026-12-04 |
| `eol-backlog-plan.md` | 2026-12-04 |
| `ux-backlog.md` | 2026-12-04 |
| `agent-backlog.md` | 2026-12-04 |
| `engineering-backlog.md` | not reviewed in this pass (two GA4 rows ticked 2026-12-04) |

## Rules for every backlog

- One item, one home. Point to it from elsewhere; don't copy it.
- Mark done items as one line with the PR or date; the history lives in git, not in the file.
- Keep tier and item numbers: code comments, skills and other docs cite them.
- No student names or identifying detail in any backlog (`CLAUDE.md` rule 1).
- **Status sync.** When you mark an item done, move it to the file's done section, `grep` `docs/` for
  its ID and update every cross-reference (the index top table, other files' "waits on" columns), and
  set the re-measure date if one applies.
- **No ✅ in an open table.** Partial work is split (`6a` done, `6b` open), never marked done with a
  trailing "open for …" sentence.
- **Every open item has Owner, Status and Next action.** Status values: `Open` · `Blocked: Shaun` ·
  `In progress` · `Verify` · `Parked` (with a revisit date). Tag items blocked on Shaun `[S]`.
- **Last reviewed date in each file header.**
- **Superseded rules are struck and dated** (`~~old~~ — superseded by …, YYYY-MM-DD`); never leave two
  contradictory lines.
- **Parked and P3 items carry a revisit-by date.**

Templates. Open item: `| # | Item | Owner | Status | Next action | Waits on | Tier/Ref |`. Done line:
`✅ YYYY-MM-DD — short description (PR #, tier/ref).`
