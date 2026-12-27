# englishonline.training — content and WordPress backlog

_Site content, WordPress pages and posts, email capture, exam-material facts and the IELTS section.
Owners: **CC** = Claude Code (repo + WordPress.com MCP, site 65893384); **Shaun** = decision or
wp-admin. Every live WordPress edit needs Shaun's OK (`CLAUDE.md` rule 7); WordPress traps are in
`docs/claude-reference/traps.md`. Other areas have their own files; `docs/backlog.md` is the index (rules for every backlog are there). **Last reviewed 2026-12-24.**_

_Condensed 2026-11-15. Folded in: `docs/wordpress-todo.md` (now deleted). Moved out: the stale copy
of SEO Tiers 9–13 (their four facts not already in `seo-backlog.md` went there) and the repo-health
backlog (now in `engineering-backlog.md`). Tier numbers are kept: skills and docs cite them. Full
old text: `git show dda0f4a1:docs/eol-backlog-plan.md` and `…:docs/wordpress-todo.md`._

## Open

| # | Item | Owner | Status | Next action | Waits on | Section |
|---|---|---|---|---|---|---|
| 9 | Plan upgrade (301s, no ads, plugins): deferred until daily users grow | Shaun | Parked | Revisit when daily users grow (Shaun to set a date) | Shaun | Decisions |
| 14 | **GA4 clean-up:** star `payhip_click` as a key event once it first fires (link live, PR #562). The rest is done (2026-12-21, per dashboard) | Shaun | Blocked: Shaun [S] | Star it in GA4 admin | First `payhip_click` event | Analytics |
| 18 | **Separate the offers** (School, IELTS, Business, Academic): `docs/offer-separation-proposal.md` | Shaun | Blocked: Shaun [S] | Structure decided and `/about/` wording live 2026-12-27; approve the rest (menu, pages, theme) | Shaun | WordPress |

## Decisions that stand

_Reviewed 2026-12-04 — all still current._

- **No Calendly; every funnel ends in email or MailerLite** (Shaun, 2026-11-16): booking and enquiry
  paths go to `learn@englishonline.training` (contact or enquiry form) or a MailerLite form. No scheduling tools.
- **Business English is a corporate funnel** (Shaun, 2026-08-07): no 1:1 coaching, no Calendly for
  BE. `/business-english/` (1965) is the money page and stays a light funnel; no new service landing
  pages (closed 2026-10-28).
- **MailerLite is the email platform.** Pages use `signup.js` (site-styled form, one MailerLite form
  and group per audience; table in its header). Corporate enquiries: 1965's Jetpack form sends to
  `learn@`, with an optional opt-in box (form `202582978405074821`, group "Corporate enquiries");
  enquiries are not tagged automatically. `active: false` on embedded forms means nothing.
- **Email is required only to submit writing tasks** (IT, 2026-08-07); other `it-*` pages keep it
  optional. IELTS pages ask for email and opt-in, never a name.
- **No 301s while the plan upgrade is deferred**; stub + noindex is the house pattern. Wp-admin's
  Redirection rules exist (e.g. `/contact/` → `/business-english/`) but only Shaun can edit them.
- **A page with a card in a year hub gets no WP 1763 row of its own** (e.g. California).
  1763 counts: ground truth is the card count in each `*-activities.html`; check whenever exercises
  are added (`data/wordpress-1763.json` is written by `main`'s bot).
- **IELTS section rules:** points and a percentage, never a German Note; a band only on the
  full-length Reading test, labelled "estimated band" from ielts.org's published averages. Detail:
  `.claude/skills/ielts-exercise-draft/SKILL.md`.
- **`/faq/` (351) follows `/about/` and `/business-english/`.** Rewritten 2026-10-23 from those two
  pages (no lesson prices, booking or cancellation terms); update it when the offer or prices change.
- **Won't fix:** dark mode on the 9 light-only pages (legible at 13.6:1); old-domain images (WP.com
  CDN behaviour); a fact-check of the ~20 old 2014–2023 drafts.
- **Unlinked by design:** `uni-pm-vocabulary`, `uni-writing-task` (invigilated assessments),
  `uni-presentation-task` (logistics screen), `year-7-class-wall` (one class's tool).

## Recently done (content)

✅ 2026-12-24 — #16 `lp-msa-writing-post`: Berlin's written MSA English exam tests writing (AV Prüfungen Nr. 17; Brandenburg's does not); post 3319 scheduled for 2027-02-02 10:54 with featured image 3321, Shaun OK (PR #586). (WordPress)
✅ 2026-12-21 — #1 `englishonlinetraining@pm.me` retired everywhere it showed, homepage node checked live (PR #568); the rest of Tier 8 A2 stays open in `seo-backlog.md`. (Contact address)
✅ 2026-12-06 — #6b post 2489 AFB column softened, checked live 2026-12-23 (PR #511). (Exam material)
✅ 2026-12-21 — #11b outside Calendly links (per dashboard, 2026-12-21). (Decisions)
✅ 2026-12-18 — #13 November report items (a)–(e): titles and meta, 1167 PDF and H2s, 2023 posts, duplicates (PR #508), `/book-a-lesson/` (curl 2026-12-24; per dashboard 2026-12-21). (WordPress)
✅ 2026-12-21 — #15 ESL double opt-in form (PR #513) and Shaun's live test signup (PR #560; per dashboard). (Email capture)
✅ 2026-12-04 — #3 MailerLite delivery automations: all 8 forms test-signed-up and confirmed; Lead Magnet Delivery now branches on a `freebie` field set at signup, with re-entry (PRs #500, #501); ESL welcome added and sent to the 3 ESL subscribers (PRs #502, #503). The ESL double opt-in question is Open #15. (Email capture)
✅ 2026-12-01 — #12 Klett named on four public pages: text/task credits and meta reworded; the photo-source credit on `8c-taxi-ride-nyc.html` kept by Shaun's decision (#477, rule 4). (Decisions)
✅ 2026-12-01 — #10 Page 380's title non-breaking space: dropped by Shaun. (WordPress)
✅ 2026-12-01 — #7 Yearly review date for the Abitur-pack statistics: every October, next 1 Oct 2027 (last refreshed 2026-10-13; Pew/Gallup cycle). (Exam material)
✅ 2026-11-29 — #8 Post 2370 newsletter line live with Shaun's OK (proposal `post-2370-newsletter-line.md`, PR 388). (WordPress)
✅ 2026-11-17 — #6a Abitur fact-check leftovers (PR #397): AMA 66% / 38% confirmed (ama-assn.org returns 403 to automated fetches, so Shaun can read the PDF once by hand); no primary source assigns an AFB to an operator (IQB Grundstock 2027, KMK 2012); no repo page states an AFB level. Open part: #6b. (Exam material)
✅ 2026-11-16 — #11a Calendly retired: switched off by Shaun; privacy policy (page 346) Calendly section removed, sections renumbered 1–13, Stand November 2026. GA4 (19 Oct – 15 Nov) had logged 54 event-type opens, 15 scheduling-page opens and 1 booking, reached through outside links (no WordPress page or repo file embeds it; `/book-a-lesson/`, page 168, books by message since 2026-11-15). Open part: #11b. Tier B8 in `seo-backlog.md` is out of date (the page is live). (Decisions)
✅ 2026-11-15 — #5 Berlin in-house section or a price on `/business-english/` (1965): decided, left closed (the page says on-site in Berlin). (Decisions)
✅ 2026-11-15 (#375) — #2 `uni-al-munir-relationships.html` audio placeholder: listening step dropped. (Tier 6)
✅ 2026-11-15 (#377) — #4 Results-screen signup beyond `msa-c-`: Abitur static box on pack pages; Year 9/10 skipped by Shaun 2026-12-01 (Abitur box stays). (Email capture)

## Record by tier (condensed)

### Tiers 0–3 — content rescue and clean-ups (2026-08) · done
- **0:** the 4 Crowdsignal quizzes and page 460's IELTS terms archived in `docs/archive/`.
- **1:** the 8 `/welcome/` children reparented to top level (2026-08-06); old → new URLs in git.
  `/book-a-lesson/` (168) is a draft on purpose (404 intended).
- **2:** quizzes rebuilt natively (`quiz-grammar-*`), `be-property-management`,
  `ielts-vocabulary-glossary` (WP 460 repointed), `it-writing-task.html` (a pool of five production
  tasks; the other `it-*` pages stay recognition-only).
- **3:** `/willkommen/` slug fixed (`/wilkommen/` is stub 2272, kept on purpose); `pipeline.js`
  node-shape validation (2026-09-14).
- **3.5:** content-audit reconciliation done (off-brand and thin posts drafted; "Blog Posts" 70 fixed;
  307 and 915 unpublished; email cluster merged into 1061; 365 stubbed to 380; old 460 branch retired).
- **3.6:** all 18 `themen/` pages exist and WP 1763 links all of them (2026-11-02).

### Tier 4 — strategic decisions (2026-08-07) · done
1965 rebuilt for corporate buyers (logo wall above the fold, needs-analysis process, working
contact form); teacher-notes posts 2063–2066 published; Vocabulary Games (1757) folded into
`/activities/`; 939's individual booking replaced with a link to 1965. See "Decisions that stand".

### Tier 5 — manual WordPress UI · Shaun
Theme replaced by EOT Modern (Claude-maintained since 2026-09-25); one menu; nav menu 416 trashed
(2026-10-29). **Open:** plan upgrade (Open #9).

### Tier 6 — internal-linking audit (2026-08-08) · done
Buckets A (1966 form and subscribe block, 915 unpublished, 168's dead links, 80's empty WhatsApp
button), B (lead magnets linked; 1582 and 1715 now linked) and C (1019, 1133, 651, 1393, 939, 1757)
are all fixed and verified (last 2026-10-29). The al-munir audio placeholder (Open #2), the
only `PASTE_*`/`TODO` placeholder across all framework pages, went when the listening step was
dropped (2026-11-15, #375).

### Tiers 7–13 — SEO / GEO
In `docs/seo-backlog.md`. Tier 9 item 9 (the preview test named in five pages' `PREVIEW` comments)
is there too.

### Tier 14 — IELTS Academic section (2026-10-13) · done
Hub, glossary, all six exercise briefs (B1–B6, #164–#170 and 2026-10-18), the full-length Reading
test with an estimated band (2026-10-19), email + opt-in submissions to an "IELTS" tab and the
"EOL – IELTS" group (redeployed 2026-10-15), WP 1763 card, German FAQ on the hub. New pages on
request via `ielts-exercise-draft`.

### Email capture · mostly done
Own `signup.js` forms on all lead magnets (2026-10-15, #145); MSA practise results carry a signup
(#211); corporate opt-in on 1965 (2026-10-29). **Open:** none from the signup tests (Open #3 done 2026-12-04; ESL double opt-in #15 done). The old homepage hero
button ("Let's start a conversation") went with the `pub/ixion` theme. Hero button to a MailerLite form: proposal 2026-11-23 (PR #430), `docs/wp-hero-button-proposal.md`; switch on Welcome Sequence — Website Subscribers first.

**Live signup tests, 2026-12-04 (Open #3): all 8 forms submitted with Shaun's OK (option 1).** Test address `learn@englishonline.training`. Checked first, read-only:
all four automations that deliver on signup are already **active**, not inactive as Open #3 says (Welcome Sequence — Website Subscribers,
Lead Magnet Delivery — all groups, IT English — Exercise of the Month; the IT form-completed draft is off). Each triggers on joining a
group, so a confirmed test signup would send a real delivery email. Stopped first, then Shaun approved running with the automations on. All forms use double opt-in,
so a submit alone only sends MailerLite's confirmation email; the group join (and the delivery email) happens when the link is clicked.
`learn@` was not yet a subscriber.

**Result:** each form returned `success:true` (endpoint of `signup.js`). One subscriber, source `webform`, status **unconfirmed**, no fields set (as designed: email only), now in all 8 groups (Corporate enquiries, MSA, Abitur, Business English, Teachers, General, IT English, Website Subscribers). `sent` is 0: no delivery email fired before confirmation. ~~**Not verified yet:** the confirmation emails and the delivery emails, which need a click on the confirmation link in the `learn@` inbox (Titan).~~ Superseded 2026-12-04: confirmations clicked, delivery checked, lead magnets now branch on `freebie` with re-entry (PRs #500, #501). Nothing deleted.

| Form (ID) | Embedded on | Group | Opt-in | Delivery email on confirm | Tested |
|---|---|---|---|---|---|
| Website Signup — Eltern-Ratgeber (192174133676607103) | WordPress parent guide page | Website Subscribers | double | Welcome Sequence (active, 3 emails sent so far) | ✅ signup, group |
| EOL Task Capture — MSA (194481680761750752) | `msa-c-*`, `lead-msa-checkliste.html` | EOL – MSA | double | Lead Magnet Delivery (active) | ✅ signup, group |
| EOL Task Capture — Abitur (194481679194129434) | `lead-abitur-textanalyse.html`, pack pages | EOL – Abitur | double | Lead Magnet Delivery (active) | ✅ signup, group |
| EOL Task Capture — Business English (194481682855757151) | `lead-business-email-phrasebank.html` | EOL – Business English | double | Lead Magnet Delivery (active) | ✅ signup, group |
| EOL Task Capture — Teachers (194481686730245820) | `lead-teachers-three-tasks.html` | EOL – Teachers | double | Lead Magnet Delivery (active) | ✅ signup, group |
| General (200478242193278763) | `lead-story-structures.html` | General | double | Lead Magnet Delivery (active) | ✅ signup, group |
| EOL Task Capture — IT English (201429308373206244) | `it-activities.html`, `it-*.html` | EOL – IT English | double | IT English — Exercise of the Month (active) | ✅ signup, group |
| EOL Task Capture — Corporate enquiries (202582978405074821) | WP `/business-english/` (1965) | Corporate enquiries | double | none found | ✅ signup, group |

No popup forms exist. ~~Next (Shaun): open the confirmation emails in `learn@`, click each link, then check the delivery email arrives per form.~~ Done 2026-12-04 (see Recently done, #3).

**ESL double opt-in, 2026-12-06 (PR #513):** ESL pages now join through form 206105745812358613 (double opt-in, `freebie = esl`), so the welcome fires after confirmation. The one soft bounce: all three ESL subscribers show active, group bounced count 0, no bounce flag.

**ESL welcome email, 2026-12-04.** Lead Magnet Delivery — all groups (201426472817133336) now also triggers on joining
EOL – ESL (205724954905281784). The ESL group is filled by the MailerLite connector (source `api`, no `freebie`, no double
opt-in record); no repo code adds to it. The old last "no" branch was the General email, so a no-`freebie` ESL subscriber
would have got it: a new check sits in front of it (member of EOL – ESL **and** `freebie` not provided → "Free English
grammar practice, as you asked", English, from learn@, no frequency promise). Otherwise → General, as before. The five
`freebie` branches are unchanged. Dry run clean (13 steps). **Re-triggered 2026-12-04 (11:17–11:18 UTC):** the 3 existing ESL subscribers were removed and re-added one at a time.
MailerLite activity shows exactly 3 sends of "Free English grammar practice, as you asked", 3 delivered, **1 soft bounce**
(not identified here; a soft bounce is a temporary failure, so check it again later). No other email's count changed.
Needs a decision: ESL joins are by API with no double opt-in record, so any future ESL join sends this welcome with no
confirmation step (Shaun; engineering-backlog item 25).

### Exam material (Abitur) · mostly done
`abitur-englisch-2027.html` checked against the Berlin Prüfungsschwerpunkte, Fachbrief 9 and the
Brandenburg calendar (#112); invented statistics in 14 packs replaced with sourced ones, refreshed to
Pew 2024 and Gallup 2026 (2026-10-13); all 12 Aims, Nations and Media pack texts re-checked and the
false "Adapted from" bylines corrected (#364). Open #6b done.

### Contact address switch (2026-10-16) · mostly done
`learn@` receives mail; every repo page, `scripts/schema.js`, the generators, 1965, 1966, 1996 and
2224 use it (#168 and later). Open #1 done. MailerLite reply-to can't be set through the
connector: open each email → Settings → Reply-to → `learn@englishonline.training`, and check
Settings → Account → default sender. The IT drip already uses `learn@`.
