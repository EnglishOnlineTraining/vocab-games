# Engineering backlog — code, tooling, DX and AX

_Code, build, tests, CI and how humans and agents work in the repo. Content and WordPress work is in
`docs/eol-backlog-plan.md`, SEO in `docs/seo-backlog.md`; `docs/backlog.md` is the index._

_Condensed 2026-11-15. Folded in: the repo-health backlog from `docs/eol-backlog-plan.md` (items
1–20, 2026-08-27 to 2026-11-15). Item numbers in the DX/AX table are kept (cited from PRs). Full old
text: `git show dda0f4a1:docs/engineering-backlog.md` and `…:docs/eol-backlog-plan.md`._

## Open

| # | Item | Evidence | Change | Waits on |
|---|---|---|---|---|
| 3 | ✅ 2026-12-03 (#499) **A failed build step hides its cause** (part done in #359: `run()` names the step and exits 1) | `--check` prints 486 lines on success, 36 the same warning; an uncommitted edit reads "Generated files are out of date" | Print known warnings as a count; say "uncommitted changes" when that is the cause | CC |
| 4 | ✅ 2026-12-01 **Two sessions in the main clone change each other's branch** (rule 5 #376, `TEST_PORT` #398) | Seen 2026-11-12: the clone switched between sessions' branches twice in an hour, with uncommitted files. `playwright.config.js` fixes port 8791 | Rule 5 in `CLAUDE.md`: read-only sessions use `git show origin/main:<path>`; never `git switch` a dirty clone or another session's branch. Test port from an env var, default 8791 | Rule 5 reworded 2026-11-15 (PR #376); port env var done 2026-11-17 (`TEST_PORT`, default 8791; PR #398) |
| 6 | ✅ 2026-11-15 **Merged branches and worktrees pile up** (auto-delete on merge turned on, 202 refs pruned; setting re-checked 2026-11-23, 16 remote branches left) | 282 remote branches (116 merged), 27 of 37 worktrees on deleted branches, `.claude/worktrees` 882 MB | Turn on "Automatically delete head branches" (Shaun), then one prune pass under the `AGENTS.md` Housekeeping rule | Shaun first |
| 8 | ✅ 2026-12-01 **Main-site `/llms.txt` gave the retired pm.me contact** (live file now lists `learn@englishonline.training`, no pm.me; checked 2026-12-01) | rule 3 says `learn@` only | One line in the theme's `llms.txt`, shipped with the next theme zip | Shaun uploads |
| 10 | ✅ 2026-12-02 (EnglishOnlineTraining/vocab-games#480) **No permission allowlist for routine checks** | `.claude/settings.json` holds plugin config only | Allow `node scripts/build.js --check`, `--explain`, `node scripts/verify-exercise.js *`, `node test-*.js`, `npx playwright test *` (friction inferred, not measured) | CC |
| 13 | ✅ 2026-11-23 **Local preview serves where submissions do nothing** (`ipconfig getifaddr en0` is already in `traps.md` trap 2) | `.claude/launch.json` serves `localhost:3721`; `isTestMode()` no-ops there | Document the macOS LAN-address one-liner in `traps.md` next to trap 2 | CC |
| 14 | ✅ 2026-11-29 (#459) **GitHub Pages serves internal files** | `/CLAUDE.md`, `/docs/…`, `/fetch_gsc.py`, `/competitor-feature-ideas.md` return 200; three loose files are referenced nowhere | Leave (the repo is public) or move the three loose files under `docs/` | Shaun decides |
| 15 | ✅ 2026-11-29 (#459) **No-JS banner says "the tasks stay empty"** | curl of `10c-canada-environment.html` returns the text, 24 selects and the buttons | Reword in `build-head.js`; template-wide, so after the activities template pause is decided (`seo-backlog.md` 19.1) | After 19.1 |
| 16 | **Test the `fact-check-blogs` skill** | Written 2026-10-06, used on live work, never run through the skill-creator test loop | 2–3 test prompts, then description optimisation | CC |
| 17 | ✅ 2026-11-17 (#399) **Duplicate "… 2.*" files from Documents sync** (done 2026-11-17, #399) | 24 appeared in a worktree on 2026-10-16 (e.g. `scripts/build-head 2.js`); the build treated one as a page. Nothing tracked on `origin/main` matches on 2026-11-17 | Done: `scripts/check-syntax.js` (run by `build.js --check`) fails on a tracked `name 2.ext` file; untracked copies are already ignored by `.gitignore` | — |
| 18 | ✅ **Submit `sitemap-index.xml` in Search Console** (done by Shaun, dashboard 2026-12-03; ticked 2026-12-06, PR #510) | Split is live (six section sitemaps since 2026-10-13, #139; `sitemap-index.xml` returns 200, checked 2026-11-23) | Only Shaun's Search Console submission is left, then read indexing per section | Shaun |
| 19 | **GA4 property clean-up (2026-12-01 report)**: 343028725 is the live property; 348756192 is in the Bin and is deleted 35 days after binning | Report of 1 Dec 2026 | Let it go, or restore it if binning was a mistake | Shaun decides |
| 20 | **GA4 key events in 343028725** (code done, PR #505 merged; only Shaun's "star as key events" step is open (2026-12-06, PR #510)): ✅ 2026-12-04 `file_download` marked as a key event (Shaun); `payhip_click` and `mailerlite_click` now sent (code, #505); still open: Shaun marks both once they show in GA | Report of 1 Dec 2026 | Shaun marks in GA admin; CC checks where the two events are sent (gtag config / property ID in the site code and WordPress) and fixes the target Code (2026-12-04): nothing in the repo ever sent either event; `consent.js` now sends both as gtag events to the activities stream `G-433XX61W7J` after consent (Payhip link click, MailerLite link or `.eol-signup` button click); check `tests/ga4-click-events.spec.js`. Not covered: the WordPress site (own stream `G-F3E7NK2FVQ`) sends neither. Shaun stars `payhip_click`, `mailerlite_click` once they show | Shaun, CC |
| 21 | **Is `ads_conversion_Book_appointment_1` still wanted?** The booking page now returns a 404 (see `seo-backlog.md` Tier 29.6) | Report of 1 Dec 2026 | Keep or remove the conversion; do not change before the `/book-a-lesson/` redirect is decided | Shaun |
| 22 | **"Internal Traffic" data filter is still on Testing** | Report of 1 Dec 2026; today's home IP was 176.0.73.6 | Set the filter to Active; first check the "Shaun home" IP rule from home (the IP is dynamic) | Shaun |
| 23 | ✅ 2026-12-04 (Shaun switched the alerts to Germany) Optional: **Ahrefs keyword alert is set to US** | Report of 1 Dec 2026 | Change the country to Germany, or add a Germany alert | Shaun |
| 24 | ✅ 2026-12-03 **`build-check.spec.js` ran `git checkout -- .` and wiped uncommitted work** | The spec's `finally` restored the whole tree | Restore only files the test dirtied; ceiling: `--check` still rewrites `10g-scottish-history.html` and its answer key, so commit those before running the spec | CC |
| 25 | ✅ ESL part 2026-12-06 (PR #513: form on `esl-*`, freebie=esl, double opt-in). **Email signup on activities pages is manual and uneven** (ESL welcome added 2026-12-04, #502) | ESL opt-ins are added by a Claude session through the connector (source `api`, no `freebie`, no double opt-in); only `msa-c-` pages have an in-page signup; IELTS adds by the feedback step; the ESL branch needs a "member of EOL – ESL and `freebie` empty" check | (1) A MailerLite form on `esl-*` pages, like the lead-magnet forms (`signup.js`, `EOL_SIGNUP_FORMS` in `exercise.js`), so ticking the box adds the learner; (2) one signup path for ESL, IELTS, business and IT results screens; (3) have `signup.js` set `freebie = esl` so the branch is a plain `is_equal`; (4) design the ESL email in the editor to allow a preheader | Shaun: double opt-in for ESL, yes or no (the privacy policy promises it for IELTS) |
| 26 | **Complete the first monthly website report** (`docs/website-report-2026-12.md`; reusable format in `docs/website-report-template.md`) | Search and AI exports are merged, but no consolidated GA4 views/users/sessions report exists. Activities GA4 began on 2026-11-24; consent undercounts; #20–22 remain open | Shaun finishes #19–22 and sets/checks 14-month event-data retention. CC with GA4/GTM access verifies `page_view` on both hosts, adds and tests WordPress Payhip/MailerLite GTM triggers, then fills the baseline's audience, acquisition and outcome tables. Check the dynamic home IP whenever the internal-traffic filter is reviewed. Missing data stays "Not exported", never zero | Shaun admin; CC GA4/GTM access |
| 27 | **Classroom grade scale: switch to the VV 6-grade scale** (Shaun, 2026-12-12: 6 grades are correct; 5 grades kept for now on purpose, to motivate students) | `exercise.js` `lookupGrade()` stops at Note 5; `GRADE_LABELS` say "Genügend" / "Nicht genügend" where VV says "Ausreichend" / "Mangelhaft" / "Ungenügend" (Note 6 at ≤ 15 %). MSA pages already use VV via `lookupMsaGrade` | Add Note 6 and the VV labels to `GRADE_TABLE` / `GRADE_LABELS` / `lookupGrade` in `exercise.js`, the copy in `exam.js` and any inlined copies (`scripts/check-grade-table.js` finds them); update the comment in `scripts/grade-submission.js` and `exercise-framework.md`. Grades on every live Y7–10 page and timed test change; decide whether past recorded grades are recalculated | Shaun decides when |

## Decisions and constraints (don't re-propose)

- **Dependency-free repo** (Shaun, 2026-08-27): no ESLint, Prettier or Jest. Checks are plain Node in
  the build graph (`scripts/pipeline.js`): `check-syntax.js`, `check-undefined-calls.js` (covers
  `no-undef`), and the rest. Playwright is the one dev dependency (E2E, pinned in #360).
- **`exercise.js` stays synchronous and global.** Pages redefine shared functions after the include
  and rely on load order; ES modules, `defer`, a component library or Web Components would break that.
- **The build is sequential on purpose.** Caching outputs reintroduces the read/write race between
  `build-review-pages` and `build-head`; fix the race before any cache.
- **No minification** (Pages gzips; keeps files hand-editable). **No feature flags or A/B tests.**
- **No generated CHANGELOG** (`CLAUDE.md` and PRs are the record). **No PR template** for the build
  reminder (the auto-rebuild bot self-corrects).
- **`main` requires the `check` job** (ruleset, 2026-10-17; bypass: repo admin). If the rebuild bot
  ever has drift to push, the push is rejected: fix with a PR of the rebuilt files.
- **Analytics on school pages:** GTM loads only after opt-in (#90); anything new that tracks needs
  the privacy policy updated first (DSGVO).
- **Not filed:** linking `data/exercises.json` from `llms.txt` (`seo-backlog.md`: no more `llms.txt` work).

## Checked and fine (don't re-add)

- Always-loaded context is small (`CLAUDE.md` + `AGENTS.md` ≈ 2,700 words).
- `verify-exercise.js` errors give line numbers and expected vs found.
- All root `test-*.js` files run in the build and in CI; `npm run check` is the one "am I done?" command (#355).
- Generated-file conflicts are rare (2 of 40 merged PRs); the `SHARED` reset works.
- Activities `robots.txt`, `sitemap-index.xml`, `llms.txt` and hub/exercise JSON-LD.
- `dark-mode.spec.js` is 343 of 523 tests; leave it until CI time grows.
- Generator HTML regexes audited against all 331 pages (#363); the known ceilings carry `ponytail:` notes.

## Done (one line each)

- **DX/AX review 2026-11-12:** #1 `audit-skills.js` in the PR gate (#357); #2 `npm run check` (#355);
  #5 docs that misled agents (#354); #7 "Open now" tables and the Tiers 7–8 move (#362); #11 Playwright
  pinned (#360); #12 style-reviewer agent (#361).
  #9 `PreToolUse` hook `.claude/hooks/wp-trap-guard.js` asks before a WordPress write names page 1763 or 1997 (2026-11-15, #371; check: `node scripts/test-wp-trap-guard.js`).
- **Repo-health (2026-08-27 →):** grade-boundary tests (#78); `validate-data.js` (#79); spreadsheet
  formula injection, Apps Script (#80) and Make → Excel (#167, #181, `tests/make-formula-guard.spec.js`);
  a11y on non-framework pages (#89, #83); `CONTRIBUTING.md` (#88); internal link checker (#81);
  `.comic-img` overflow class of bug (#82); the two `grammar-hardest` quiz questions (#76, #358);
  `topic-pool.json` 9c/9g; `themen/` plural `introH2` fallback (#77); Abitur packs in
  `verify-exercise.js` (#110); stranded 10g work ported (`15086b1`); Wikimedia image self-hosted
  (2026-10-13); generator regex audit (#363).
- **Earlier list (2026-10-05):** select-name check (#83), `test-scoring.js` edge cases (#84), `why`
  required on explanations (#75), Apps Script exposure documented (#80), per-section sitemaps (#139).
