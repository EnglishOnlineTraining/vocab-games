# Homepage roles: englishonline.training vs activities.englishonline.training

**Status:** proposal v2, 2026-12-01; **approved 2026-12-02** (Shaun: all three decisions as recommended,
see the end). Nothing is live yet: WordPress edits are Shaun's, and the `index.html` change has to land
on `main` directly, because a branch build resets `index.html` (it is in `pipeline.js` `SHARED`).
**Source:** `docs/seo-backlog.md` Tier 8 A4 ("Two homepages compete for one query"); v1 of this file
(2026-10-29, PR #268, Shaun: "Needs more work"); `docs/wp-hero-button-proposal.md` (PR #430). The
activities template pause (Tier 19.1) ended 2026-11-29, so the repo half can ship.

## What changed since v1

- **The WP homepage still competes, harder than before.** Its `<title>` is now "Free English Practice for
  Schools, plus Business English | EnglishOnline.training" (81 characters). Title, H1 ("Free English
  practice for German schools.") and meta all lead with the activities homepage's phrase.
- **`/book-a-lesson/` is live** (200, title "Book Business English Training"). v1's decision 2 ("it 404s")
  is settled: it is the booking page for team training.
- **PR #430 recommends keeping "Start practising →" as the WP hero's primary button**, pointed at the
  activities host, and sending the "Für Eltern" box to the parent guide. v1 put "Get in touch" first. v2
  follows #430: most WP homepage visitors want exercises, and Shaun doesn't take on private tutoring
  (memory: tutor impressions are welcome, but they aren't a lessons funnel).
- **Search Console now works** (Tier 26), so v2 uses measured data, not v1's guesses.

## Evidence

| Fact | Source |
|---|---|
| Activities host on Google, 28 days to 2026-11-21: **1 impression, 0 clicks**, on its home page | `gsc-review-2026-11-24-per-page.md` §1 |
| WP homepage, same window: **320 impressions at position 37**, brand terms and "english learn online" | same, "Not proposed" |
| WP homepage, 3 months to 4 Nov: 219 impressions, position 38.7 | `seo-backlog.md` Tier 19 |
| Activities homepage and every hub: "Crawled – not indexed"; home page last fetched 22 Sep | `gsc-review-2026-11-24-index-recheck.md` |
| No technical fault: own canonical, 0 duplicate titles, no robots header. Cause: host-level judgment, no outside links, near-zero crawl demand | `gsc-review-2026-11-24-root-cause.md` |
| On Bing, 4 of the top 10 pages by clicks are on `activities.` | `seo-backlog.md` Tier 26 |
| Tutor-type queries brought the WP homepage 911 impressions at position 9.2 (Jul–Oct) | `gsc-review-2026-10-06.md` §5 |

**What this means.** The split won't get the activities homepage indexed on its own: the root cause is
host-level, and the fix for that is Tier 19 (outside links, crawl demand). What the split does is stop the
strongest page on the domain from telling Google that *it* is the free-exercise page, so that when Google
does crawl the activities host, the home page has a job nobody else claims. Expect no measurable change
on the activities side until the host is indexed; measure the WP side (brand and teacher queries, CTR).

Live pages fetched with curl on 2026-12-01: both homepages, WP `/activities/` (1763),
`/english-for-students/`, `/book-a-lesson/`.

## 1. The two jobs

| | **englishonline.training/** (WordPress) | **activities.englishonline.training/** |
|---|---|---|
| **One job** | Say who is behind the site and send each visitor to the right door: learners to the exercises, parents to the guide, teams to training. The only homepage that sells. | Get a learner to the right exercise in two clicks: class, then exercise. Never sells. |
| **Audience** | Parents; adult learners and professionals; HR/L&D buyers; people searching the brand or Shaun's name | Students in Years 7–10 (Gymnasium, Oberschule), MSA and Abitur classes; IELTS, university, IT, Business and ESL learners |
| **Primary query** | Brand: "englishonline.training", "english online training" (it already ranks for these). Secondary: "english teacher berlin" (the tutor signal Shaun wants kept) | "free English exercises online" / "Englisch Übungen Klasse 7–10" (intent group; volume not checked) |
| **Main CTA** | Hero primary button **"Free exercises →"** to the activities homepage (traffic job, #430). Money CTA: **"Business English for teams →"** to `/business-english/` | **"Find your class"** cards to the year hubs (unchanged) |
| **Money page (rule 11)** | `/business-english/` (books via `/book-a-lesson/`) | Payhip packs at `/english-for-students/#packs` (five €5 MSA/Abitur packs and one free pack), one link in "About these exercises" |
| **Not its job** | Ranking for "free English exercises" or any year/exam query | Selling lessons or training; ranking for a single year or exam (the hubs own those) |

The hubs keep their own queries (titles from #86 and #132). Neither homepage competes with them.
"englisch lernen" and similar stay unowned (positions 60–95, `gsc-review-2026-10-06.md` §6).

## 2. What moves off each homepage, and where it goes

**Off the WP homepage:**

| What | Goes to |
|---|---|
| "Free English Practice for Schools" in the `<title>`, "Free English practice for German schools" in H1 and meta | The activities homepage's title and H1 |
| Eyebrow "Years 7–10 · MSA · Abitur" | Activities H1 |
| "What students get" checklist (4 exercise features) | Already on the activities homepage (hero line and hub cards); on WP it shrinks to one sentence in the hero |
| "Start practising →" and "Browse free exercises" to WP `/activities/` (1763) | Same buttons, now to `https://activities.englishonline.training/` |
| "Send me a message" (Für Eltern box) and "Get in touch →" to the **MSA** MailerLite form | Für Eltern box → parent guide `/fuer-eltern/#ratgeber` (#430 option A); "Get in touch →" → `/book-a-lesson/` for teams, or `mailto:learn@englishonline.training` |

**Off the activities homepage:** almost nothing; it already does its job. Two changes:

| What | Goes to |
|---|---|
| The exact phrase "Free English Exercises for Years 7–10, MSA & Abitur" as title and H1 | A new title with the German query (below). The phrase stays in WP 1763's title until decision 3 |
| The bare anchor "← englishonline.training" in the top bar | Same URL, anchor that says what is there |

## 3. Internal links between the two

| From | To | Anchor | Where | Status |
|---|---|---|---|---|
| WP homepage | activities homepage | "Free exercises →" | hero, primary button | change (now 1763) |
| WP homepage | activities homepage | "Browse free exercises" | page foot | change (now 1763) |
| WP homepage | `level-test.html` | "Take the level test →" | level-test box | keep |
| WP homepage | WP 1763 | "Browse exercises →" | School card | keep: 1763 keeps one homepage link |
| WP header and footer | WP 1763 | "Online Activities", "Activity Directory" | site chrome | keep |
| Activities homepage | WP homepage | "← Guides and training: englishonline.training" | top bar | change anchor |
| Activities homepage | `/english-for-students/#packs` | "MSA and Abitur practice packs" | "About these exercises" | add (money link) |
| Activities homepage | WP `/about/` | "Shaun Trezise" | About section | keep |

The WP homepage will then give the activities host two direct links (now: one, to the level test). The
root-cause doc names links from strong pages as a lever for crawl priority.

## 4. Concrete edits

### 4a. WP homepage (Shaun's; through the API with `context: "edit"`, or Jetpack SEO fields)

| Element | Current (live 2026-12-01) | Proposed |
|---|---|---|
| `<title>` (81 → 65 chars) | Free English Practice for Schools, plus Business English \| EnglishOnline.training | **EnglishOnline.training: Berlin English Teacher, School & Business** |
| Meta description (156 → 153) | Free English practice for German schools, written by a Berlin English teacher, plus Business English training for teams. For students, parents and companies. | **Shaun Trezise, a native-speaker English teacher in Berlin: free exercises for German schools, guides for parents and Business English training for teams.** |
| Eyebrow | (above H1) Years 7–10 · MSA · Abitur | **Students · Parents · Teams** |
| H1 | Free English practice for German schools. | **English for school and work, from a Berlin teacher** |
| Hero copy | "Interactive exercises for Gymnasium and Oberschule students … Instant feedback, a grade from 1 to 5, and no sign-up." | "I'm Shaun, a native-speaker English teacher in Berlin. I write free exercises for Gymnasium and Oberschule, guides for parents, and I train teams who use English at work." |
| Hero buttons | "Start practising →" to 1763 | Primary **"Free exercises →"** to the activities homepage. Secondary **"Business English for teams →"** to `/business-english/` |
| Für Eltern box | "Send me a message" → MSA form | #430 option A: "Free parent guide →" to `/fuer-eltern/#ratgeber`. **Blocked** until the Website Subscribers welcome sequence is on (#430 "Needs first") |
| "What students get" | 4-point checklist | Remove; its points live on the activities homepage |
| "What are you learning for?" cards | as now | Keep. Business card: add "Training for teams" so it names the offer, not only exercises |
| "Hi, I'm Shaun" | as now | Keep unchanged |
| "Want extra help…" + "Get in touch →" | MSA form | `/book-a-lesson/` if the heading becomes "Training for your team?"; otherwise `mailto:learn@englishonline.training` |
| "Browse free exercises" | to 1763 | to the activities homepage |

WP settings (Tier 8 A2, unchanged from v1): Site Title, tagline and Jetpack business email, so the
`Organization` and `WebSite` nodes describe the teacher and the business. The Site Title changes every WP
`<title>` that uses it; check a few after the switch.

### 4b. Activities homepage (repo follow-up PR: `index.html`, `scripts/schema.js`)

| Element | Current | Proposed |
|---|---|---|
| `<title>`, `og:title` (51 → 60) | Free English Exercises for Years 7–10, MSA & Abitur | **Free English Exercises Online – Englisch Übungen Klasse 7–10** (the "EN – DE query" pattern of the hub titles) |
| Meta description (129 → 152) | Free English exercises for school and university learners: pick a year group or subject to start practising, no sign-up required. | **Free interactive English exercises for Gymnasium and Oberschule, Years 7–10, with MSA, Abitur and IELTS practice. Instant feedback, a grade, no sign-up.** |
| H1 | Free English exercises for Years 7–10, MSA & Abitur | **Free English exercises by class: Years 7–10, MSA, Abitur and more** |
| Top bar | ← englishonline.training | **← Guides and training: englishonline.training** |
| About these exercises | (no money link) | Add one sentence: "Printable **MSA and Abitur practice packs** are on englishonline.training." → `/english-for-students/#packs` |
| Sections, generated `ROOT` block | as now | Unchanged |
| `schema.js` `CollectionPage.name` | "…MSA &amp; Abitur" (literal `&amp;` in JSON-LD) | Follows the new `<title>`; fix the `&amp;` decoding in the same PR (the IELTS hub item has it too) |
| `schema.js` `organizationNode().alternateName` | 'Improve your English skills', 'Learn English in Berlin' | Drop the first **only after** the WP Site Title changes (A2) |

Checks for that PR: `node scripts/build.js`, load the page over HTTP, `npm test`.

## 5. What each rewrite loses (rule 8)

**WP homepage:**
- **Lost:** the phrase "Free English Practice for Schools" from the title, and "Free English practice for
  German schools" from H1 and meta (the point of the change; the activities homepage keeps it); the eyebrow
  "Years 7–10 · MSA · Abitur"; the "What students get" checklist (its four points are on the activities
  homepage); "Send me a message" and both links to the MSA MailerLite form; two of WP 1763's three
  homepage links ("Start practising", "Browse free exercises").
- **Kept:** the level test box, all four audience cards and their links, "Kostenloser Ratgeber für Eltern",
  "Hi, I'm Shaun" with credentials and client names, Recent posts, "More posts", the "Want extra help…"
  section, site chrome. No forms, tables, quizzes or schema on the page change. Stays indexed.
- **Words lost from the title:** "Schools", "Business English", "Free English Practice". "Business English"
  stays in the meta and the hero button.

**Activities homepage:**
- **Lost:** the exact phrase "Free English Exercises for Years 7–10, MSA & Abitur" as title, H1 and
  `og:title`; the word "university" from the meta description (the "University, work & beyond" section
  stays). Nothing else: no section, card or link is removed, and the generated block is untouched.

**WP 1763:** nothing, unless decision 3 retitles it (then: its current title phrase).

## 6. Rollout order

1. Shaun decides the three questions below.
2. **Activities homepage (4b):** reversible, measurable on its own. `index.html` is a shared aggregate, so
   a branch can't carry it (the last hand edit, `e31acfa6`, went to `main` the same way). The `<title>`,
   meta, H1, top-bar and packs-link edit is a ready patch; `og:title` and the `CollectionPage` name follow
   from the `<title>` when the bot rebuilds. The `&amp;` decoding fix and the `alternateName` change are a
   separate `schema.js` PR.
3. **WP homepage title and meta (4a):** Jetpack SEO fields. Record the homepage's queries in Search
   Console the day before.
4. **WP homepage body (4a):** API with `context: "edit"`. The Für Eltern box waits for the welcome
   sequence (#430). Verify live afterwards.
5. **WP settings (A2)** when Shaun is ready; then drop the `alternateName` in `schema.js`.
6. **Measure 4–6 weeks after step 4** (Tier 12.6): WP homepage brand and teacher-query impressions and
   CTR; activities homepage coverage state and impressions once the host is indexed.

## Decisions (Shaun, 2026-12-02: yes to all three, as recommended)


1. **WP homepage lead (title and H1).** Recommended: "Berlin English teacher, school and business", which
   drops the free-exercise phrase and keeps the tutor signal. Alternative: keep "Free English practice" and
   accept that the two homepages compete.
2. **WP hero primary button.** Recommended: "Free exercises →" to the activities homepage (as #430), with
   "Business English for teams →" second. Alternative: Business English first, exercises second.
3. **WP `/activities/` (1763) title.** Recommended: retitle to "English Exercise Directory –
   EnglishOnline.training" (51 chars) so it stops repeating the activities homepage; H1 and links
   unchanged, API edit only (traps.md). Alternative: leave it.
