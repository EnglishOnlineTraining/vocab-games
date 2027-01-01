# UX backlog

_How students, teachers and parents use both sites. `docs/backlog.md` is the index. Started
2026-10-24 from two outside UX reviews; every claim checked at 375–390px and 1280px. One PR per step. **Last reviewed 2026-12-23.** Rules for every backlog: `docs/backlog.md`.
Condensed 2026-11-15: sections A–C are done (full tables: `git show dda0f4a1:docs/ux-backlog.md`)._

## Open (review of 2026-11-12, both sites, live at 375px)

| P | Item | Evidence | Change | Acceptance criteria | Owner | Target date | Status | Waits on |
|---|---|---|---|---|---|---|---|---|
| watch | WP `/activities/` showed "Confirm you are human" (403) once, in an automated browser | Not reproduced by a person | Raise with WordPress.com only if the trigger fires | Revisit if a student/parent reports the 403, or if it recurs in two automated runs | CC | n/a (reactive) | Parked | none |

## Decided

- Cookie banner stays as it is (2026-10-24). One header style across the sites: declined (2026-10-24).
- Hubs group exercises by **country** (two groups on the all-USA 8C/8G hubs: "New York City" and
  "Around the USA"); Year 7 by place. New exercises land in "More practice" until filed. Group
  names live in `data/hub-cards.json` (`heading.text`); Claude drafts, Shaun reviews.
- **Name and class typed again for every exercise: no prefill** (Shaun, 2026-11-17). `exercise.js` keeps not saving `inp-name` / `inp-class`; closed, no acceptance criteria.
- Keep "takes about six minutes" in the homepage About text. The MailerLite `preview.mailerlite.io`
  contact links are intended (Shaun).
- Not taken from the reviews: a React/Zod progress rewrite, softer grade framing (the Note scale is
  fixed), "6-minute" level-test copy, a desktop column (already centred).
- 3 standalone class tests (`9g-class-test-9ab`, `9ab-` / `10a-grammar-literary-review-test`) keep
  their own CSS; the 17 older exercise pages now load `style.css` (2026-10-25).

## Done

- **P1. Start is on the first phone screen again (2027-01-01):** the film title area had pushed it to about 1,130px on a 844px screen. Smaller title area, and the exercise overview now follows the name form on phones (`film.css`). Test: `tests/dyslexia-start-position.spec.js`. Pages with an extra card before the form still start lower.
- **P2. WordPress hero buttons to the activities site (checked live 2026-12-23):** the homepage hero buttons "Free exercises →" and "Browse exercises →" link to `https://activities.englishonline.training/`; the menu keeps `/activities/`. The date and approval of the change are not recorded in this file (proposal: PR #430, `docs/wp-hero-button-proposal.md`).
- **P1. "Search all exercises" lands on the search box (e31acfa6, 2026-11-30):** `index.html` links `activities.html#hub-q`; it was 971px down under three promo cards (page 36,549px).
- **P2. Jump links on class hubs (#459, 2026-11-30):** chip row under the count, one per heading, built in `build-category-hubs.js`; none on ungrouped hubs.
- **P2. Small tap targets on hubs (#459, 2026-11-30):** intro grammar links, "Cookie-Einstellungen" and "Datenschutz" now use the #225 padding rule; no link under 24px on a hub at 375px.
- **P3. "Easier to read" pushes Start down (#471, 2026-12-02):** Start now at 875px on the reef page (checked 2026-11-29: not a small fix, Start at 1,324px because the overview cards are 462px and the hero 371px; needed a redesign of the overview rows).
- **P1. Own 404 page (#394, 2026-11-16):** `404.html` at the root: "Page not found", links to the home page and `activities.html`, `noindex`, shared `style.css`, not in any sitemap. Scope cut: no Search box and no class links (the task named only the home and hub links). Build-generated head uses relative paths; see the PR.
- **B. Polish (#225, 2026-10-25):** chrome links ≥ 24px (WCAG 2.2 SC 2.5.8), no focus ring on the step heading,
  practise button text on two clean lines.
- **A1. Class hubs (#226, 2026-10-25):** country groups, emoji icons only, textbook tags replaced, two-line clamp
  instead of a 107-character cut, cards before the intro text.
- **A2. Exercise page (#227, 2026-10-25):** "At a glance" and "Keep practising" moved below Start (Start
  ~1,850px → ~800–870px at 390px); smaller hero, Ex cards two across on phones.
- **A3. Progress (#228, 2026-10-25):** ✓ on hub cards, "3/12 done" on homepage class cards, "Continue where you
  left off", reset on the dashboard; `tests/progress-visibility.spec.js`. Also fixed: autosave
  re-offering "Unfinished work" after a finished exercise.
- **C. Homepage (#229, 2026-10-25):** level-test button under Search, the "Also:" line, one "Exam practice" block.
