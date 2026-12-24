# Engineering backlog — code, tooling, DX and AX

_Code, build, tests, CI and how humans and agents work in the repo. Content and WordPress work is in
`docs/eol-backlog-plan.md`, SEO in `docs/seo-backlog.md`; `docs/backlog.md` is the index._

_Condensed 2026-11-15. Folded in: the repo-health backlog from `docs/eol-backlog-plan.md` (items
1–20, 2026-08-27 to 2026-11-15). Item numbers in the DX/AX table are kept (cited from PRs). Full old
text: `git show dda0f4a1:docs/engineering-backlog.md` and `…:docs/eol-backlog-plan.md`._

## Open

| # | Item | Evidence | Change | Waits on |
|---|---|---|---|---|
| 20 | **GA4 key events in 343028725:** `mailerlite_click` and `file_download` are key events (per dashboard, 2026-12-21; code #505). Only `payhip_click` is left | Report of 1 Dec 2026 | Star it once it first fires (link live, PR #562) | Shaun |
| 25 | ✅ ESL part 2026-12-06 (PR #513: form on `esl-*`, freebie=esl, double opt-in). **Email signup on activities pages is manual and uneven** (ESL welcome added 2026-12-04, #502) | ESL opt-ins are added by a Claude session through the connector (source `api`, no `freebie`, no double opt-in); only `msa-c-` pages have an in-page signup; IELTS adds by the feedback step; the ESL branch needs a "member of EOL – ESL and `freebie` empty" check | (1) A MailerLite form on `esl-*` pages, like the lead-magnet forms (`signup.js`, `EOL_SIGNUP_FORMS` in `exercise.js`), so ticking the box adds the learner; (2) one signup path for ESL, IELTS, business and IT results screens; (3) have `signup.js` set `freebie = esl` so the branch is a plain `is_equal`; (4) design the ESL email in the editor to allow a preheader | ✅ 2026-12-23 (PR #513): Shaun answered yes, double opt-in for ESL |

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

- ✅ 2026-12-03 — #3 build prints known warnings as one count (#499).
- ✅ 2026-12-01 — #4 two sessions in the main clone: rule 5 (#376) and `TEST_PORT` (#398).
- ✅ 2026-11-15 — #6 merged branches and worktrees pruned; auto-delete on merge on.
- ✅ 2026-12-01 — #8 main-site `/llms.txt` lists `learn@`, no pm.me.
- ✅ 2026-12-02 — #10 permission allowlist for routine checks (#480).
- ✅ 2026-11-23 — #13 LAN-address preview documented (`traps.md` trap 2).
- ✅ 2026-11-29 — #14 internal files on GitHub Pages (#459).
- ✅ 2026-11-29 — #15 no-JS banner reworded (#459).
- ✅ 2026-12-22 — #16 `fact-check-blogs` test run, no skill change needed (per dashboard).
- ✅ 2026-11-17 — #17 duplicate "… 2.*" files fail the check (#399).
- ✅ 2026-12-03 — #18 `sitemap-index.xml` submitted in Search Console (Shaun; #510).
- ✅ 2026-12-21 — #19 binned GA4 property 348756192 left to delete itself (per dashboard).
- ✅ 2026-12-21 — #21 `ads_conversion_Book_appointment_1` unmarked as a key event (per dashboard).
- ✅ 2026-12-21 — #22 "Internal Traffic" filter set to Active (per dashboard).
- ✅ 2026-12-04 — #23 Ahrefs alerts switched to Germany.
- ✅ 2026-12-03 — #24 `build-check.spec.js` no longer wipes uncommitted work (#498).
- ✅ 2026-12-21 — #26 first monthly report closed on the dashboard (#522). Sections 2 and 3 of `docs/website-report-2026-12.md` (GA4 audience, acquisition, outcomes) still say "Not exported".
- ✅ 2026-12-22 — #27 classroom grades on the VV 6-grade scale (#571).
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
