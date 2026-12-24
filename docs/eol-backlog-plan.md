# englishonline.training — content and WordPress backlog

_Site content, WordPress pages and posts, email capture, exam-material facts and the IELTS section.
Owners: **CC** = Claude Code (repo + WordPress.com MCP, site 65893384); **Shaun** = decision or
wp-admin. Every live WordPress edit needs Shaun's OK (`CLAUDE.md` rule 7); WordPress traps are in
`docs/claude-reference/traps.md`. Other areas have their own files; `docs/backlog.md` is the index (rules for every backlog are there). **Last reviewed 2026-12-23.**_

_Condensed 2026-11-15. Folded in: `docs/wordpress-todo.md` (now deleted). Moved out: the stale copy
of SEO Tiers 9–13 (their four facts not already in `seo-backlog.md` went there) and the repo-health
backlog (now in `engineering-backlog.md`). Tier numbers are kept: skills and docs cite them. Full
old text: `git show dda0f4a1:docs/eol-backlog-plan.md` and `…:docs/wordpress-todo.md`._

## Open

| # | Item | Owner | Status | Next action | Waits on | Section |
|---|---|---|---|---|---|---|
| 1 | ✅ **Organization node `pm.me` (last remnant): retire `englishonlinetraining@pm.me` everywhere it still shows** (rule 3). Done: MailerLite reply-to and Apps Script result emails switched to `learn@` 2026-11-29; privacy policy (page 346) 2026-11-16; main-site `/llms.txt` (checked live 2026-12-01). **Done, checked live 2026-12-21 (PR #568): the homepage Organization node has no `pm.me`.** The rest of Tier 8 A2 (`@type`, description, phone, street) stays open in `seo-backlog.md` | Shaun | ✅ 2026-12-21 (checked live) | None | Shaun | Contact address |
| 6b | ✅ 2026-12-06 (PR #511): post 2489 column softened to "Task words you often meet at this level" plus a note under the table. **Checked live 2026-12-21 (PR #568): the page reads "often meet at this level" and has no AFB column.** Was: post 2489 AFB column decision. Soften to "typical level" or drop the per-operator AFB column (Shaun; edit via API, `context: "edit"`). The edit is in the 5 Dec pending WP edits (`wp-pending-edits-2026-11-23.md`) | Shaun | ✅ 2026-12-06 (PR #511); checked live 2026-12-23: the table header is "Task words you often meet at this level", no AFB column | None | None | Exam material |
| 9 | Plan upgrade (301s, no ads, plugins): deferred until daily users grow | Shaun | Parked | Revisit when daily users grow (Shaun to set a date) | Shaun | Decisions |
| 11b | **Open:** find and repoint outside Calendly links (profiles, email signature, directory listings) to `/book-a-lesson/` or a MailerLite form (Shaun); GA Acquisition filtered to page path `sptrezise` shows the sources | Shaun | Blocked: Shaun [S] | Check GA Acquisition filtered to `sptrezise`; repoint each outside link | Shaun | Decisions |
| 13 | **November 2026 website report, WordPress items** (1 Dec 2026; detail and numbers in `seo-backlog.md` Tier 29): (a) rewrite title and meta of the Zusammenfassung post (2032, after the 12-05 freeze) and of `mediation-englisch-abitur-verstehen`, `abitur-englisch-2027-aenderungen` (2520), `afb-123-explained`, `englisch-aufsatz-fehler-vermeiden`; (b) good-vs-bad emails page (1167, frozen to 12-05): add a "bad email examples" PDF and use the new keyword phrases in H2s and FAQ; (c) two 2023 posts with impressions and no clicks (`/willkommen/vor-und-nachteile-…`, `/welcome/blog-posts/pros-cons…`): update or redirect (rule 9); (d) check the three `-2` / undated duplicates and add a 301 or canonical; (e) 301 `/book-a-lesson/` and `/welcome/book-a-lesson/` (both 404 in the report) to a live corporate-training or contact page. **Conflict to check:** row 11 says page 168 `/book-a-lesson/` is live; the report says it returns 404. **Checked live 2026-12-23 (partly done):** `/book-a-lesson/` returns 200, so the conflict is settled; `/welcome/book-a-lesson/` 301s to it (e, done); `/welcome/blog-posts/pros-cons…` 301s to a live post (c, redirect done); the 2032 title is live (a, 2032 only); the bad-email PDF link on 1167 returns 200 (b). Not checked: the other (a) titles, (c) `/willkommen/…`, (d). Row stays open for those. | Shaun, CC | Blocked: Shaun [S] | CC drafts each edit, Shaun OKs it; settle the 168 `/book-a-lesson/` live-vs-404 conflict first | Shaun OKs each edit, CC drafts | WordPress |
| 14 | **GA4 clean-up and key events** (1 Dec 2026; detail in `engineering-backlog.md` items 19–23): binned property 348756192, key events for `payhip_click` and `mailerlite_click` in 343028725 (done 2026-12-04: `file_download` is now a key event), the Ads booking conversion, the Internal Traffic filter (done 2026-12-04: the Ahrefs alert country is now Germany) | Shaun | Blocked: Shaun [S] | Mark `payhip_click` and `mailerlite_click` as key events; then the remaining items in engineering #19–22 | Shaun | Analytics |
| ~~15~~ | ~~ESL double opt-in decision~~ ✅ 2026-12-06 (PR #513): form EOL Task Capture — ESL (206105745812358613, double opt-in) on the six `esl-*` pages; API-join path removed. Merge, then do one real test signup | Shaun | Email capture |
| 16 | `lp-msa-writing-post`: 2026-12-24, Berlin's written MSA English exam tests writing (AV Prüfungen Nr. 17; Brandenburg's does not), so post 3319 is saved as a WordPress draft (PR #586) | Shaun | Blocked: Shaun [S] | Shaun OKed 24 Dec: free MSA link, desk image (media 3321), 2027-02-02 10:54. Auto mode blocked scheduling: set the image and schedule in wp-admin, or allow the post update | Shaun | WordPress |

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
(#211); corporate opt-in on 1965 (2026-10-29). **Open:** none from the signup tests (Open #3 done 2026-12-04); ESL double opt-in is Open #15. The old homepage hero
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
false "Adapted from" bylines corrected (#364). **Open:** Open #6b.

### Contact address switch (2026-10-16) · mostly done
`learn@` receives mail; every repo page, `scripts/schema.js`, the generators, 1965, 1966, 1996 and
2224 use it (#168 and later). **Open:** Open #1. MailerLite reply-to can't be set through the
connector: open each email → Settings → Reply-to → `learn@englishonline.training`, and check
Settings → Account → default sender. The IT drip already uses `learn@`.
