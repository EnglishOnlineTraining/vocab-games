# englishonline.training — SEO / GEO backlog

_All SEO, AI-search and Search Console work for both sites. **New SEO items go in this file only**,
as a new tier at the end, plus a line in "Priorities". Owners: **CC** = Claude Code (repo build +
WordPress.com MCP); **Shaun** = decision, WP-admin or console UI. "Rule N" = `CLAUDE.md` rule N.
Tier numbers are cited from code comments and other docs, so they never change. Other areas
(content and WordPress, engineering, UX, agents) have their own files; `docs/backlog.md` is the
index and holds the cross-area top items and the rules for every backlog. **Last reviewed 2026-12-24; Tier 34 and its priority rows added 2027-01-01.**_

_Condensed 2026-11-15: done items keep one line each; the full history (dated re-checks, evidence
tables, run notes) is in git at commit `1c68c944` (`git show 1c68c944:docs/seo-backlog.md`).
`docs/seo-todo.md` and `docs/seo-titles-plan.md` were folded in as Tier 17b the same day (full
text: `git show dda0f4a1:docs/seo-todo.md`, `…:docs/seo-titles-plan.md`)._

**Where things stand (2026-11-15).** Google indexes **17 of 255** activities pages (48 on 10-06);
the cause is authority and links, not a page fault (Tiers 9.8, 19). The main domain is growing:
211 clicks / 12.9k impressions in 3 months to 4 Nov, driven by the Abitur guides. Bing cites us in AI
answers ~100 times a day and rising (Tier 10.7); the Abitur pages turn visibility into clicks best,
the `themen/` grammar pages are seen and cited most but clicked least (Tier 21 run 1).

---

## Priorities

Ranked by expected value for effort. The tier entry holds the detail; if a row and its tier
disagree, the tier wins. Every live WordPress edit needs Shaun's OK (rule 7).

### Calendar (dated checks)

Update this table whenever a re-measure date is set, moved, or met. Status: `Pending` · `Folded` (into a later pull) · `Done`.

| Date | What | Tier | Status |
|---|---|---|---|
| ~~2026-11-21~~ | Folded into the Tier 26 December pull (2026-12-01): Bing keyword and page export vs the 17 Oct baseline CTR: simple past 0.8%, linking words 0.9%, passive 0%, good vs bad email 0% | 17b | Folded |
| ~~2026-11-23~~ | Folded into the Tier 26 December pull (2026-12-01): re-export the Bing AI-topics opportunity queries; compare bands | 15b.8 | Folded |
| 2026-11-24 | Preview test: recheck the 10 pages *or* accept the 11-10 result and remove the `PREVIEW` blocks (Shaun) | 9.9 | Done: blocks removed 2026-12-18 |
| 2026-12-03 | Internal-link pass, run 2 (reminder fires) | 20 | Done: all rows live 18 and 20 Dec (per dashboard, 2026-12-20); next run 3 Jan |
| 2026-12-04 | Re-measure 2032 and 2038 after link-pass run 1 | 20 | Folded into the January Search Console pull (per dashboard, 2026-12-22) |
| 2026-12-05 | Freeze on 1061, 1167, 2032, 2038, 2039, 2066, 965 ends; repoint pass and snippet rewrites can go live after a fresh export | 12.3, 12.8, 19 | Done: freeze over; snippets live; repoint pass folded into the January Search Console pull (Shaun, 20 Dec) |
| 2026-12-05 | `themen/` title test: batch 1 vs control in the monthly Bing AI export (batch 2 ~12-12) | 10.7, `docs/themen-ai-audit-2026-11.md` | Done 2026-12-23: retitled pages ~8x citations, pages not retitled +20%; gate met, rollout is Shaun's call |
| 2026-12-04 – 12-18 | Blog loop: re-measure 965 (12-04), 1506 (12-09), 1036 (12-18); seasonal New Year post due by 12-11 (needs a free slot) | 27 | Done: 18 Dec blog review (27.3); New Year post 3122 published 17 Dec (27.2) |
| Early Dec | Monthly pull (Google done 2026-12-06, PR #512; Bing 2026-12-06, PR #516): Search Console and Bing clicks/impressions through the `search-console` tool (Tier 26); Bing exports still for AI Performance, positions and IndexNow; plus the long-query pull (26.7) and the free-report gaps (26.8: Generative AI report baseline, Bing Keyword Research, Trends, PageSpeed, Rich Results) | 10.7, 18.7, 21, 26 | Done; 26.7 pulled, 26.8 folded into the January pull |
| 26 Nov – 3 Jan | Blog queue goes live: 2703 (26 Nov), 2765 (29 Nov), 2799 (2 Dec), 2800 (5 Dec), 2837 (8 Dec), 2838 (11 Dec), 2839 (14 Dec), 2849 (17 Dec, held), 2854 (20 Dec), 2855 (29 Dec), 2856 (3 Jan). Spot-check each live | 15b.6, 22 | Pending |
| 2027-01-06 | Check that Google has indexed page 860 (indexing requested 2026-12-30) | 33 | Pending |
| 2027-01-10 | Easter English lesson for teachers falls due in the blog loop (drafted by the 13 Jan run) | 33 | Pending |
| 2027-01-16 and 01-29 | Six-week holds end: past progressive (16 Jan); 2032, 1167, 2559 (29 Jan) | 33 | Pending |
| 2027-02-08 – 02-14 | Two free publishing slots (rule 12): "Sprachniveau Englisch Abitur" post and, if the results check passes, one "Englisch Abitur 2027 + state" test page | 34 | Pending |
| 2027-02-16 | St Patrick's Day English lesson live by this date (the day is 17 March) | 34 | Pending |
| 2027-04-05 | Read-out of the Tier 34 pages, 8 weeks after publishing | 34 | Pending |

### P1 — highest value, do next

_2026-11-19 drafts (read-only, nothing applied; PR #419): WP→activities links run 2 → `docs/wp-activities-links-run2.md` (23 rows); backlink candidates (19.3) → `docs/backlink-candidates-2026-11.md`; snippet drafts for posts 2520 and 1659 → `docs/snippet-drafts-2026-11.md`; Organization node, title/H1 and slug clashes → `docs/wp-fixes-2026-11-19.md`._

`[QW]` = Claude-Code-only work (drafts, audits, tool checks): no Shaun step needed to start. `[S]` = blocked on Shaun.

| # | Item | Status | Next action | Waits on | Tier |
|---|---|---|---|---|---|
| 1 | `[QW]` **Links into the activities site from WordPress posts that already rank** (~20 targets: `themen/`, ESL, IELTS, business). The main domain holds the authority; this is the lever CC can draft. 15 Nov round (20 links, 11 posts) done; batch 2 drafted | ✅ 2026-12-18: batch 2 applied (per dashboard, 2026-12-18; run 2 rows done 20 Dec) | Monthly pass continues (Tier 20, next 3 Jan) | Shaun OKs per row | 19.2, 20 |
| 2 | **More links from other sites to `activities.`** (4teachers, LinkedIn, Bildungsserver exist; check which pages they hit, then add more; candidate list in 19.3) | Blocked: Shaun [S] | Pick targets from `docs/backlink-candidates-2026-11.md` | Shaun | 19.3 |
| 4 | **WordPress Organization node still shows the retired `englishonlinetraining@pm.me`** (rule 3), the old name and `?isSelfProfile=true` on LinkedIn. Find where the node is set and enter the `scripts/schema.js` values | Partly done: ✅ 2026-12-20 name, description and LinkedIn `sameAs` live (curl 2026-12-24); email already `learn@`. Open: `@type` is still `Organization`, no phone or street on the homepage node | Decide whether type, phone and street are still wanted | Shaun | 8 A2, 19b.4 |
| 5 | `[QW]` **Keep the Abitur cluster growing**: it is the best-clicked and most-cited group. Next: vocabulary guides for the other three themes; more MSA pages from queries that land | Open | Shaun picks from the ranked list (Tier 17.4); CC drafts | Shaun picks, CC drafts | 17.4, 22 |
| 26 | `[QW]` **New post: "Sprachniveau Englisch Abitur"** (German; students and parents). Over 100 searches a month in Germany for each of two word orders, difficulty "Easy" (Ahrefs free tool, Oct 2026); no page of ours covers it | Open | CC drafts; publish in the week of 8 Feb | Shaun: OK, money page | 34.1 |
| 6 | `[QW]` **Snippet and repoint rewrites after the freeze** (12-05; **drafted 2026-11-23, PR #428**: `docs/wp-pending-edits-2026-12-05-snippets.md` for 2032, 965, 1659): Zusammenfassung 2032 (pos 9.8), Abitur 2027 Änderungen 2520 (6.1, not frozen: can go now), business verbs 965, the presentation-alternatives post 1659 (Bing: 142 impr, 1 click). Run the fresh export through `search-opportunities.js --csv` first | ✅ Done: 2032 and 965 title/meta 2026-12-05 (PR #510); 1659 title 12-06, content 12-14 (PR #545); 2520 live (curl 12-24); 2032 lead, facts and CTA 12-18 | Repoint pass is in the January Search Console pull (12.8) | None | 12.8, 19, 21 |

### P2 — worth doing, waits on a decision

| # | Item | Status | Next action | Waits on | Tier |
|---|---|---|---|---|---|
| 9 | `/writing-emails-in-english/` (1061): 419–575 impr at pos ~22, falling. Tier 21 per-page analysis after 12-05 | ✅ 2026-12-18: new title, meta, tables and FAQ live (curl 12-24) | Re-measure mid-January | None | 19, 21 |
| 10 | Business-email pairs beyond 1167: follow-up pair built as WP draft 2934 | ✅ 2934 scheduled for 2027-01-18 (WordPress status `future`, checked 12-24) | Once live, link it from 1167 and 1061 | None | 17.2 |
| 12 | Fix the property-management PDF: five wrong definitions and an old address (keep filename and URL) | ✅ 2026-12-23: the PDF linked from `property-management-vocabulary.html` has the same md5 as `docs/wp-downloads/property-vocabulary.pdf` (PR #559, merged 2026-12-20) | None | None | 9.4 |
| 14 | WordPress title suffix pattern (B10); exercise titles are done (#132) | ✅ 2026-12-18: brand suffix dropped on 14 pages and 10 posts (per dashboard) | None | None | 8 B10 |
| 16 | LinkedIn articles (`docs/linkedin/`): texts ready (PR #583, 2026-12-23), Shaun posts on 21 Jan and 4 Feb; re-run the item-1 questions 8 weeks later | Blocked: Shaun [S] | Shaun posts on 21 Jan and 4 Feb 2027, then re-run the questions 8 weeks later | Shaun | 16 |
| 18 | `9g-australia-vocab-practice` description names the textbook (rule 4); it also ranks for the unit's searches. Ask before changing | ✅ 2026-12-23 (curl): the live meta description names no textbook | None | None | 8 |
| 19b | ✅ Closed (2026-12-06, PR #510): curl 2026-12-06 resolves 200 on `/2026/10/18/interactive-exercises-classroom-screens/`. One Redirection 301 `/interactive-exercises-in-class-screens/` → `/2026/10/18/interactive-exercises-classroom-screens/` (Shaun in wp-admin). The 2026-12-01 curl shows it already 301s to the post, so check the live URL before adding the rule. Detail: `docs/wp-fixes-2026-11-19.md` §2 | ✅ 2026-12-23 (curl): `/interactive-exercises-in-class-screens/` 301s to its post, which returns 200; the rule is not needed | None | None | 24.1 |
| 20 | `/wilkommen/vor-und-nachteile-…-unterricht/` 404s (15 impr); the live `/willkommen/` page needs the redirect, or accept | ✅ 2026-12-23 (curl; redirect applied per PR #511): the `/wilkommen/…` URL 301s to `/willkommen/`, which returns 200 | None | None | 24.2 |
| 21 | `[QW]` Ideas from an outside SEO plan (2026-11-18): read the 9.9 preview test at 8–12 weeks, audit how the 155 discovered pages are linked, add OER directories and the repo link to the outside-link work | Open | CC audits how the 155 discovered pages are linked; preview-test read-out is Shaun's (9.9) | Shaun, CC | 25 |
| 22 | `[QW]` Use the `search-console` tool for the December pull; check whether a newer version fixes Bing positions (they read 0) | Google and Bing pulls done 2026-12-06 (PRs #512, #516); Bing-positions fix unchecked | Run the December pull on the Mac; check the tool version for the Bing-positions fix | Shaun, Mac | 26 |
| 23 | ✅ Core update read-out (done 2026-12-11, PR #529, `docs/core-update-readout-2026-12.md`; page by page, rewrite not delete); AI-features inclusion setting (done, 28.1); visible author line on exercise pages (done 2026-12-02, PR #485) | Done | None | None | 28 |
| 24 | `[QW]` November report follow-ups: snippet rewrites for the low-CTR pages, "bad email examples" PDF, 2023-post redirects, duplicate-URL and 404 redirects, activities site audit items | ✅ Done: snippets 12-05 and 12-18, bad-email PDF, 2023 posts (860, 842) live 12-18 (curl 12-24) | Re-measure CTR after 3 Jan | None | 29 |
| 25 | `[QW]` **Brave Search URL submissions, batch 2** (first 5 hubs sent by Shaun 2026-12-05). Brave is an independent index used by AI assistants; Claude has no referrals yet | ✅ 2026-12-22: Shaun submitted the 9 URLs and checked `site:` (per dashboard, 2026-12-22) | None | None | 31 |
| 27 | `[QW]` **Test one "Englisch Abitur 2027 + state" page.** The 2026 versions for Bayern, NRW, BW and Niedersachsen each showed over 100 searches a month (Oct 2026). Who ranks is not checked yet | Open | CC checks the Google results for the four states, then proposes one or none | Shaun picks the state | 34.2 |
| 28 | **St Patrick's Day English lesson** for teachers (lesson page, outside the rule 12 cap) | Open | CC drafts; live by 16 Feb | Shaun: OK | 34.3 |

### P3 — parked (low value now, or blocked)

_Reviewed 2026-12-04 — items still valid unless struck. Revisit-by dates are proposals; move them when a trigger arrives._

| Item | Status | Revisit by |
|---|---|---|
| **AI Overview targeting** (Tier 11): blocked on a Google capture source (Ahrefs "Insufficient plan"). 2026-12-06 (PR #517): **unparked, re-scoped** to Bing grounding queries → improve the page → re-export monthly, plus Shaun's monthly hand check in Google AI Mode; SERP-API capture stays parked | Unparked (re-scoped) | monthly |
| **ChatGPT referrals vs sign-ups** (13.4) | Parked | 2027-02-01 |
| **Unlinked mentions and old-domain links** (12.13) | Parked | 2027-02-01 |
| **Video layer** (12.16): 3 Shorts and further topics (first video done, see Recently done; second Short, `esl-question-formation`, public 2026-12-22, per dashboard) | Parked | 2027-01-31 |
| **Google Business Profiles**: two old ones (12.11) | ✅ Skipped by Shaun, 2026-11-29 (per dashboard) | none |
| **Own-data asset** from grader errors: needs school OK and a DSGVO check (12.12) | Parked | 2027-06-01 |
| **Industry-vocabulary pages** beyond property/CRE/ESG: Shaun names which qualify (12.10, 17.3) | Project management page live (PR #557, 17.3); more may follow, one every two weeks at most | 2027-03-01 |
| **IELTS hub article** on the main site; "ielts" CTR 0.7% (17.6) | Parked | 2027-03-01 |
| **Cut list** of zero-click WordPress posts (12.7). Old posts are improved, not cut (Shaun, 2026-10-05). ✅ 7 of 8 rewrites live 12-20, last two items closed 12-22 (per dashboard). The 4 merge rows (1323, 601, 1238, 523) still return 200 | Parked indefinitely | none |
| **Good-vs-bad email page (1167):** side-by-side image per pair with alt text, and a printable | ✅ Images with alt text live (per dashboard 12-18; curl 12-24); PDF linked (29.2) | none |
| **Bing URL lists**: tag-page meta fallback, multiple-H1/alt flags, the 33 crawled-not-indexed activities pages (18.2, 18.3, 18.7). 18.3 and 18.7 are folded into the Tier 26 December pull | Parked (folded). ✅ 18.3 alt text done 2026-12-20 (36 images, per dashboard) | 2026-12-31 |
| **Homepage split** (8 A4, `docs/homepage-roles-proposal.md`): unmeasured until the hubs are indexed. Decide with it whether the activities homepage goes German (Tier 32.1) | WordPress side live 2026-12-20; measure on the date | 2027-03-01 |
| **Under-16 consent wording**: specialist advice if analytics numbers matter (8) | Parked indefinitely | none |
| **Optional noindex of textbook-unit pages** reached by direct link only; Shaun names pages (19.5) | ✅ 8 low-value pages noindexed 2026-12-21 (PR #566) | 2027-03-01 |

### Recently done (SEO)

✅ 2026-12-03 — Video layer, first video (12.16): click-to-load YouTube + VideoObject on the IELTS true/false/not-given page (PR #497).
✅ 2026-12-01 — P2 #19a bare slugs land on their posts (curl); image-slug clashes fixed in the theme 2026-11-19 (1.3.13), re-checked 2026-11-23, PR #419 (Tier 24.1). Open part: P2 #19b.
✅ 2026-12-01 — P2 #15 main-site page fixes (Tier 19b.3, 19b.5, 19b.7), checked live: homepage title and H1 agree; `/english-for-students/` and `/fuer-eltern/` both carry `FAQPage` and no star (curl 2026-12-04); no empty `alt` on the content page.
✅ 2026-12-01 — P3 self-qualify step on 1965 (12.9): `/business-english-fit-check/` live and linked from `/business-english/`.
✅ 2026-12-01 — P3 honest roundup page (12.14): WP draft 2921 scheduled for 2027-01-09 10:54, checked.
✅ 2026-12-01 — P2 #13 (Tier 9.3) `/wilkommen/` is live and `/welcome/about-me/wilkommen/` 301s to it. Tutor-search impressions stay welcome.
✅ 2026-12-01 — P2 #8 (Tier 17.1) `/welcome/` copies of the Business English Skills article (1019) 301 to `/essential-business-english-skills-to-acquire-today/` (curl, both `/welcome/…` and `/welcome/blog-posts/…`).
✅ 2026-11-29 — P1 #3 (Tier 19.1) template pause on the activities site ended by Shaun; held-back fixes shipped in PR #459.
✅ 2026-11-15 — P2 #7 (Tier 19) page 842 republished (live 2026-12-01 at `/blog-posts/pros-cons-of-learning-english-online-compared-to-traditional-classes/`; `/?p=842` 301s there).

---

## Standing rules

Apply to every item. Most come from earlier tiers; the tier is named so the reasoning can be found.

- **Live WordPress edits:** Shaun approves each (rule 7); list what a rewrite loses first (rule 8);
  never delete, stub or noindex a page with ≥ 600 words or a click in 90 days (rule 9). Edit with
  content fetched using `context: "edit"`, re-read after every write. Pages 1763 and 1997: API only.
- **Money page and publishing rate (12.1, 12.2):** `CLAUDE.md` rules 11 and 12.
- **No new `themen/` pages while indexing is poor (9.5).** Add sections to existing ones.
- **Tutor-search impressions are welcome** (Shaun, 2026-10-16). Never strip signals (schema,
  `LocalBusiness`, address, wording) to shed them, on either host. #149 did and was reverted.
- **Freeze (12.3).** 1061, 1167, 2032, 2038, 2039, 2066, 965 are measure-only until **2026-12-05**
  except for factual errors. It has been broken twice (2038 modified 10-23, 2032 on 11-05): don't add a third.
- **Diagnose before fixing a click drop (12.6).** Lost position → better page. Same position, lower
  CTR → better title, or an AI Overview now sits above. Never the same fix for both.
- **Template pause on the activities site (19.1)** ended 2026-11-29 (Shaun); before that, batch any
  site-wide template change and prefer per-page edits (e.g. `seoTitle` in `data/topics.json`).
- **Roll-out gate (10.7).** Heading and opener changes beyond the pilot pages wait for 4–6 weeks
  of AI-answer data (from 2026-11-06).
- **Query scope (15b, 21.4).** English grammar and English for work, asked in English or German.
  Drop other languages' grammar, Spanish-language queries and brand confusion ("msa" = MSA
  University in Egypt). Check the Google top 3 before acting on a Bing-only query (21.1).
- **Exam claims.** Quote the IQB Grundstock (2027) and Fachbrief Englisch Nr. 9 directly; never
  state weighting, length or which task types appear without a primary source (Tier 22).
- **IndexNow.** Activities pushes skip when more than 50 pages change (`MAX_CHANGED_PAGES`, 18.4);
  on WordPress, batch metadata edits into one session (18.6). Google ignores IndexNow.
- **Where to run.** Search Console and Bing work runs on the Mac, through the `search-console`
  tool (Tier 26). Cloud sessions can't reach either: the tool's keys live on the Mac, and the
  Ahrefs connector returns "Insufficient plan".
- **Duplicates.** Stub + `jetpack_seo_noindex` is the house pattern; a 301 needs Shaun in wp-admin.
- **Superseded rules.** When a rule is superseded (e.g. a pause ends), strike it and date the supersession; don't leave two contradictory lines.

## Facts learned (non-obvious, keep)

- **WordPress (Simple plan).** Per-page noindex works via `jetpack_seo_noindex`.
  `jetpack_seo_html_title` replaces the whole `<title>`, suffix included; Bing flags titles
  somewhere between 66 and 76 characters. JSON-LD can only go inside post content (a `core/html`
  block, as on `/faq/` 351, `/about/` 2224, posts 807 and 1097); no `<head>` injection. Theme
  files (e.g. `/llms.txt`) are wp-admin edits only. WP.com may refuse SVG uploads: use PNG.
- **Organization node.** Not derived from Site Title or any setting the MCP exposes; its source
  (Jetpack, Customizer or a snippet plugin) is still unknown. Post bylines emit a second Person
  (`/author/shauntrezise/#person`, "Shaun"); `/about/` and the activities host share `#shaun`.
- **Jetpack quirks.** `/blog-posts/` reuses the front-page meta description. The image sitemap
  lists a noindexed page if media are attached to it (fix: detach). The 9 `/testimonial/*/` pages
  are a Jetpack post type `pages.list` doesn't return; all noindexed, linked from 1965 and `/about/`.
  Shaun's plugin "EOT SEO Noindex Helper" covers archives, author, date and the share card only.
- **Crawler 403 is not a block.** A crawler user agent sent with curl gets WordPress.com's
  challenge page; a fake Googlebot does too. Don't report it or contact support (8 A1, 19b.8).
- **Search Console.** Three properties (domain, main URL-prefix, activities domain); alerts arrive
  once per property. Request-indexing quota is per site per day. Most queries are hidden, so use
  page totals as baselines (20 run 1).
- **Why activities pages aren't indexed.** No technical fault: self-canonical, fetch OK, sitemap
  clean. `themen/` pages are not duplicates (2–17% shared 8-grams). Dropped pages are *longer* than
  indexed ones. Survivors have search-shaped titles ("English for Property Management: Vocabulary
  & Reading"); textbook-unit titles and card-list hubs were dropped. Making the reading text visible
  on load did not help (9.9). Zero links from other sites until recently.
- **Build.** `data/lastmod.json` dates come from a body-only hash (`scripts/page-hash.js`); never
  reseed it. Meta descriptions over 160 fail the build (`check-meta-descriptions.js`).
- **Bing exports.** Columns `Keyword`/`Page`, `Impressions`, `Clicks`, `CTR` (`"1.32%"`),
  `Avg. Position`, all quoted, BOM at the start, commas inside some keywords. Bing indexes ~2–3
  pages a day per site regardless of how many are submitted (18.7).
- **Tool limits (Tier 26).** Google query totals undercount (most queries are hidden): use dimension `date` or `page` for totals. Bing positions read 0; Bing has no `sc-domain:` property (use the URL-prefix site). Detail: Tier 26.2.
- **Old posts.** The 2016–2023 posts stay indexed and get improved, not cut (Shaun, 2026-10-05).
- **Scheduling.** The WordPress site clock is a fixed UTC+2, so 10:54 on the site is 09:54 in
  Berlin in winter. Attachment pages (`/img_3015/` etc.) now 301 to the file (checked 11-15).
- **Bing hides most queries** behind a page: the 17 Oct keyword report showed ~35 of the simple
  past page's 129 impressions. Long prompt-style queries come from Copilot and win no clicks.

## Not adopted (with reasons)

- **Paid links, PBNs, "€10 citations", link swaps, cold-email machines:** Google spam policy; UWG §7 (12, 13).
- **Networks of AI-written sites; fully automated edit-and-publish loops:** break rules 7–9 and the
  scaled-content policy; repeat the 1167 mistake (13, 21).
- **Reddit, subreddits, LinkedIn for school/ESL/IELTS, company-page push:** the audience isn't there (12, 16).
- **ChatSEO subscription; more `llms.txt` work:** existing tools cover it; Google needs no special files (12).
- **`Speakable` schema:** coincided with the activities deindexing; removed, don't re-add (7, 15a).
- **Self-serving `Review` markup:** earns no star snippets (8 B9).
- **5 new service landing pages (P3.1) and Course schema on an "8-week plan" (P3.2):** would
  compete with `/business-english/` (1965); the plan page was cut deliberately (7). **Course half reversed 2026-11-15** (Shaun):
  draft page 2933 with `Course` JSON-LD exists, unpublished; the 5 landing pages stay not adopted.
- **New `themen/` pages for wh-questions, pronouns, much/many:** the ESL pages cover them (15b).
- **Image-SEO registries, custom image sitemap, `primaryImageOfPage`, stock heroes, SVG `srcset`** (14).
- **Overview box on hubs; replacing em dashes and arrows:** by design (15a.2, 15a.4).
- **Rewriting `themen/` pages on indexing evidence alone; regex hardening in generators** (9.8, 8).

---

## Tier record (condensed)

### Tier 7 — Main-site GEO, P3 (2026-08-22)
1. Done 08-22: `FAQPage` on `/faq/` (351), English half only.
2. Done 08-22: `Person` + credentials on `/about/` (2224), same `@id` as the activities host; its
   `speakable` removed 10-23.
3. Done 10-28: testimonials settled (9 pages, noindexed, linked; see Tier 8 B9).
4. Folded into Tier 11.5 / 12.9 (improve 1965, no new service pages). See "Not adopted".
5. Dropped (the 1763/1997 trap is in `CLAUDE.md`).

### Tier 8 — SEO/GEO review of both sites (2026-10-03)
Crawl of every sitemap URL on both hosts. Activities host is technically clean; the work is on WordPress.
- **Done:** PRs #72–#90, #93–#96 (titles on hubs, checks, consent-gated GTM, VOICE.md, IndexNow
  backfill); EOT Modern 1.3.8 (German `lang`/`og:locale`, content H1 → H2, consent banner,
  self-hosted font, `/llms.txt`); privacy policy (D15) live; stubs noindexed (B7, B8); 2261 drafted
  10-29; old-post improvements on 14 posts (10-05/06); post 32 rewritten 10-28; Wikimedia image
  self-hosted 10-13; `gr-*` pages post to the online sheet (#162).
- **A1. AI crawlers:** not blocked; `robots.txt` allows all. Closed 11-06 (see Facts learned).
- **A2. Organization node contradicts `scripts/schema.js` · Shaun · partly done (P1 #4).** Live 11-06:
  name "English Online Training", email `englishonlinetraining@pm.me`, phone `017631304449`, street
  "Koloniestr.", `sameAs` LinkedIn (with `?isSelfProfile=true`) + Facebook; `WebSite` name and
  `og:site_name` "Improve your English skills". **Targets:** type EducationalOrganization +
  LocalBusiness; name "EnglishOnline.training"; description "Online English teaching and free
  interactive practice material for German school students, university students and
  professionals."; email `learn@englishonline.training`; phone `+49 176 3130 4449`; street
  "Koloniestrasse"; display name (Users → Profile) "Shaun Trezise". Site Title change is Shaun's
  call (it changes every `<title>`). If no setting exposes the node, it needs a code change.
  **Partly done, checked live 2026-12-21 (PR #568):** email is `learn@englishonline.training`, `sameAs` has LinkedIn without `isSelfProfile`, no `pm.me`. `@type` is still `Organization`, and the description, phone and street are not re-checked: still open.
  **2026-12-20:** name, description and `sameAs` patched (per dashboard; curl 12-24). Still open: `@type`, phone, street.
- **A3. German posts marked English:** done (1.3.8, verified 10-21).
- **A4. Two homepages compete for one query · Shaun · approved 2026-12-02, proposal v2 (PR #473).** Activities
  homepage rebuilt 10-09 (#116). `docs/homepage-roles-proposal.md` v2: WP = who is behind the site and
  the only page that sells (brand + "english teacher berlin", money page `/business-english/`);
  activities = class picker ("free English exercises" / "Englisch Übungen Klasse 7–10", money link to the
  Payhip packs). Shaun approved all three decisions (WP title/H1 teacher-led; hero "Free exercises →"
  first; retitle 1763) on 12-02. Open: WP edits (Shaun), `index.html` patch (must land on `main`: branch
  builds reset it), `schema.js` `&amp;` fix.
  ✅ **2026-12-20:** WordPress side live (H1 and hero buttons, theme 1.3.22; 1763 retitled). Measure 2027-03-01.
- **A5. Search terms in titles:** done. Hubs in #86; exercises get "– Englisch Klasse N" (#132,
  merged 2026-11-12). Measure at the December re-pull.
- **B6 `/wilkommen/`:** leave (2272 is the 301 target of the old URL).
- **B9 testimonials:** done (noindexed, linked).
- **B10. Title suffix · ✅ done 2026-12-18 (P2 #14, per dashboard).** Lengths fixed (all ≤ 65). 22 of 78 titles end
  `| English Online Training`, 3 `– Improve your English skills`, 53 neither.
- **B11. Small fixes:** done except `/blog-posts/` sharing the homepage description (Jetpack
  behaviour; accept unless a setting turns up).
- **B8 404s found:** `/book-a-lesson/` (intended draft, out of the sitemap) and
  `/california-interactive-exercises/` (404, no longer in `sitemap-1.xml`, checked 11-15). Closed.
- **C12–C14:** done or false positive (C14: the crawler regex stopped at an apostrophe).
- **D15 tracking and privacy policy:** done (GTM consent-gated #90; GA after opt-in; policy names
  every tracker).
- **Still open, Shaun:** under-16 consent wording (P3). **Done 2026-11-23 (PR #426):** the
  `9g-australia-vocab-practice` description no longer names the textbook (P2 #18; "Australia unit"
  wording). **Done 2026-12-03 (verified on main; fixed in #477):** the description of
  `9g-australia-vocab-test.html` no longer names the textbook (Klett removed from four public pages). The Make → Excel formula-injection half is tracked in
  `docs/engineering-backlog.md`.

### Tier 9 — Search Console follow-up (2026-10-06)
Baseline and reasoning: `docs/gsc-review-2026-10-06.md`.
1. Done 10-06: snippet rewrites on 1061, 2032, 2038, 2039, 2066, 965 (now frozen, 12.3).
2. Done 10-06: 1167 restored and rewritten as good-vs-bad email pairs (it was noindexed without
   Shaun asking: the origin of rules 8 and 9).
3. **Tutoring impressions · Done 2026-12-01 — resolved by the `/wilkommen/` 301 (see P2 #13).**
   Was: `/welcome/about-me/wilkommen/` ranked ~7.5 for
   "english tutor", "english teacher berlin" (628 impr / 3 months); it landed on stub 2272. Shaun
   doesn't tutor, but the impressions are welcome (Standing rules).
4. **PDF landing pages.** Done: property management (#105), ESG and commercial real estate (#313), `useful-phrases-for-business-emails` (2026-11-17, PR #403).
   Done 2026-11-15 (PR #381): the three PDFs rebuilt from the HTML glossaries (five wrong
   property definitions fixed, old `shaun@` address gone, `learn@` only); Shaun uploads them over
   media 1358, 1369, 1514 (same URLs).
5. **Get the activities site indexed.** Hub intros done; 62 low-value pages noindexed; hubs and
   sitemap resubmitted 10-07; seven `themen/` pages re-requested 10-15. The lever left is links
   (P1 #1, #2). Lesson pages are not held back (Standing rules).
   ✅ `sitemap-index.xml` submitted in Search Console, done by Shaun (dashboard 2026-12-03; ticked 2026-12-06, PR #510); still to do: read page indexing per section.
6. Done 10-07: grammar explainers 807 (simple past) and 1097 (past progressive) rewritten with FAQ + `FAQPage`.
7. **Re-measure monthly** with `node scripts/search-opportunities.js --csv <export>`, diagnosing per
   12.6. 11-06 run: hubs not recovered (Tier 19).
8. Done 10-08: Search Console alerts read; no page-level fault (see Facts learned). The one real
   fix, the activities homepage, went live 10-09.
9. **Preview test (5 test + 5 control pages, live 10-12, #126) · Shaun decides.** Checked 11-10:
   0 of 5 test and 0 of 5 control indexed, all recrawled once on 13 Oct. By the decision rule the
   preview is not the cause (or, if the 13 Oct crawls don't count, inconclusive: recheck from 11-24).
   **Recheck 2026-11-23 (PR #429): recommendation in doc** (`docs/gsc-review-2026-11-24-index-recheck.md`): still 0/5 and 0/5, no recrawl since 13 Oct; remove the blocks on or after 7 Dec. Hubs: 0 of 17 indexed.
   **Done 2026-12-18 (Shaun approved): `PREVIEW:START/END` blocks removed from `10c-canada-schools`, `10c-canada-environment`,
   `10g-growing-up-black`, `10g-cultural-diversity`, `8c-going-west`.** The five other pages with a preview (`10g-green-scotland`, `10g-social-media`, `10g-slavery-civil-war`, `be-management-approaches`, `be-property-management`) use `READING-PREVIEW` blocks, the separate 11-23 fix: left in place.

### Tier 10 — AI search: chunk-ready headings and sub-queries (2026-10-07)
Treat as good practice (the Vertex-signals link to AI Mode is unconfirmed).
1–5. Done (#109, #274): topic-named headings on the pilot pages, heading lint, sub-query maps
   (`docs/topic-subquery-maps.md`), `dateModified` on all topics, direct-answer openers on all 14
   long openers. ✅ 2026-12-23: headings rolled out to all 18 topics (Shaun, after the title test).
6. Done: the heading rule is in `.claude/skills/eol-blog-writer/SKILL.md`.
7. **AI answer tracking · Shaun, monthly.** Log 5–10 target queries (AI Overview/Mode shown? we
   cited? which section? who wins?) in `docs/gsc-review-*.md`, and export Bing Webmaster → AI
   Performance (overview, pages, grounding queries, topics) for the `englishonline.training`
   property (covers both hosts).
   - Run 1, 2026-11-07 (`docs/gsc-review-2026-11-07-ai-answers.md`): ~80 citations a day, mostly
     `themen/` and Abitur; ChatGPT recommended `8g-new-york.html` once a student named the unit.
   - Run 2, 2026-11-15 (16 Oct – 12 Nov): citations a day by week 72, 60, 77, **101**; cited pages
     a day 8.7 → 11.3, citations per page flat (~8–9), so growth comes from more pages being cited.
     Peak 12 Nov: 155 citations, 17 pages. School-week pattern: Mon 100, Thu 112, Fri–Sun ~55.
     Topics: Grammar & Language Structure 100–500M volume vs 10K–50K sites (best ratio); Education
     and Dictionaries & Thesaurus 100–500M vs 100K–500K (crowded); Public Speaking & Presentations
     5–10M vs 10K–50K (earned by post 1659). No Abitur topic (likely under Education).
   - Run 3, 2026-12-21 (`docs/ai-answer-log-2026-12-21.md`): ChatGPT, 6 questions. Named first in
     3 of 6 chains, each only after a follow-up: Abitur comment writing, Klasse 9 Gymnasium Berlin
     with Green Line, and "independent Business English trainer with online activities" (Shaun).

### Tier 11 — AI Overview targeting (2026-10-07) · parked
2026-12-06 (PR #517, `docs/ai-citation-analysis-2026-12-06.md`) · **unparked, re-scoped (Shaun: A + B)**: Bing grounding queries → improve the page → re-export monthly, plus Shaun's monthly hand check of the 10 target queries in Google AI Mode (Tier 10 item 7). Google AIO capture via a SERP API stays parked. ✅ 2026-12-11 (PR #531): activities targets 3–6 done (linking-words, simple-past, passiv, present-perfect). All 8 targets picked for edits: activities pages as a repo PR, WordPress pages 1659, summary, Kommentar, 1167 as drafts for his OK, in separate sessions.
Capture an AI Overview for 7+ days, study who is cited, then improve one page to beat them.
1. **Blocker: capture source · Shaun.** Ahrefs Brand Radar ("Insufficient plan"), manual paste, or
   Make + a paid SERP API into a Sheet.
2. Candidate queries (unverified): Business English Training für Unternehmen (first), Englischkurs
   für Mitarbeiter, Business English Firmenschulung Berlin, Englisch Abitur Vorbereitung
   Brandenburg, MSA Englisch Prüfung üben. No "englisch lernen" head terms.
3–6. After item 1: an `aio-reverse-engineer` skill, 7 days of capture, then improve
   `/business-english/` (not a new page), then track weekly.

### Tier 12 — Lessons from the "SEO with AI" course (2026-10-09)
Source is a sales piece; only what fits this site.
- **A. Rules:** [x] 1 money page per brief · 2026-11-15 (`CLAUDE.md` rule 11, #384); [x] 2 publishing
  rate · 2026-11-15 (`CLAUDE.md` rule 12, #384); 3 freeze, 6 diagnose first → "Standing rules". 4 and 5
  became `CLAUDE.md` rules 8 and 9.
- **B. Fix what exists:**
  7. **Cut list (WordPress) · ✅ 7 of 8 rewrites live 2026-12-20, last two items closed 12-22 (per dashboard); merge rows not done.** Zero clicks and < 50 impressions in 90 days, published > 3
     months ago: stub, merge, rewrite or keep (rule 9 applies). Proposal in `docs/wp-cut-list-2026-12.md`
     (PR #533): 17 posts, 8 rewrite, 4 merge, 5 keep, 0 stub; data is 56 days, re-pull 90 first.
  8. **Repoint pass · folded into the January Search Console pull (Shaun, 2026-12-20).** `docs/repoint-pass-2026-11.md` (#365): every
     candidate is frozen; confirm positions with a fresh export first.
- **C. The offer:**
  9. **Self-qualify step on `/business-english/`** (link or embed a short `business-needs-analysis`) · **draft built 2026-11-15**: WP draft page 2925, noindex, not live. The 1965 link block waits on Shaun. **Done, checked live 2026-12-21 (PR #568): `/business-english-fit-check/` returns 200 and is linked from `/business-english/`; the edtech consulting link sits below the enquiry form.**
  10. **Industry-vocabulary pattern** ("[industry] English vocabulary", feeding `/business-english/`):
      only industries with real material; one page every two weeks at most; check volumes first.
  11. **Two old Google Business Profiles · ✅ skipped by Shaun, 2026-11-29 (per dashboard).** Check both accounts, including which website each
      lists (one pointing at `activities.` would explain "schöneberg berlin" at position 1); keep the
      one with more reviews; update it (current name, Koloniestr. exactly as the Impressum, `+49 176 3130 4449`,
      website `/business-english/`); mark the other permanently closed (don't delete: it loses
      reviews); then add the profile URL to `sameAs` (CC).
- **D. Authority and GEO:**
  12. **Own-data asset** (aggregate grader errors on gerund/infinitive and passive) · gated on school
      OK and DSGVO.
  13. **Unlinked mentions and old-domain links** ("englishonline.training", "learnenglishinberlin",
      "Shaun Trezise"; old LEB backlinks landing on 404s) · parked.
  14. **Honest roundup** "Kostenlose Englisch-Übungen online: Seiten im Vergleich (2026)", us not
      first; then one personal note to each third-party list (no sequences, UWG §7) · **draft done 2026-11-15**
      (WordPress draft 2921, five providers, sourced; waits on Shaun's review and featured image; PR #378). Outreach not started. ✅ Scheduled 2027-01-09, no year in the title, SEO title says 2027 (WordPress, 2026-12-24); outreach dropped (Shaun, 2026-12-20).
  15. **GEO queries** ("beste <query> 2026", "<query> Erfahrungen", "englishonline.training
      Erfahrungen") join the 10.7 log; check by hand, logged out.
  16. **Video layer** (one video + 3 Shorts per pilot topic) · Shaun decides time, voice and suitability. ✅ First video live as click-to-load embed + VideoObject on `ielts-reading-true-false-not-given.html` (2026-12-03, PR #497); Shorts and other topics open. Second Short (`esl-question-formation`) public 2026-12-22 (per dashboard).

### Tier 13 — Lessons from the "everywhere engine" post (2026-10-10)
1. **Open the Search Console "AI performance" report · done 2026-12-06 (PR #518).** Baseline in `docs/gsc-genai-baseline-2026-12-06.md` (54 clicks, 1,531 impressions over 3 months; CSVs in `docs/gsc-data/2026-12-06-genai/`).
2. Done 10-13: `search-opportunities.js --csv` prints gaps and leaks.
3. **Real-example rule in `eol-blog-writer` · done 2026-11-15 (PR #512 Shaun's review; diff-gate rule added with it).** Each post opens with one real,
   anonymised example from Shaun's work, every fact from something that happened, one next step
   (the money page). No student or client names (rule 1).
4. **ChatGPT referrals vs sign-ups · parked.** Find where Shaun sees them; can enquiries, MailerLite
   sign-ups and exercise starts be split by referrer?

### Tier 14 — Image SEO plan review (2026-10-23)
1–2, 4. Done (#204, #205, 10-26): per-page `og:image` and JSON-LD `image`; two teaching diagrams;
   a diagram on `/university-english/`. 3. Homepage `og:image:alt`: done (media 1654).

### Tier 15a — GEO audit gaps, re-verified (2026-10-23)
1. Done: 17 meta descriptions ≤ 160, with a build check. 3. Done (#274): direct-answer openers.
6. Done (#215): no emoji H1s. 2, 4, 5: no work by design (see "Not adopted").

### Tier 15b — AI-citation query gaps (2026-10-25)
Source: Bing AI-topics opportunity queries (49, Grammar & Language Structure). Bands are relative demand.
1–5. Done: present-tense negatives/questions; "simple future" naming; ESL pool priorities; the four
   priority ESL pages; `gr-past-progressive.html` (noindex).
6–7. Done: three blog posts drafted and scheduled (2799, 2765, 2800) with the ESL pages first; then
   2837, 2838, 2839 (fact-checked against the 2027 Berlin/Brandenburg documents). Draft 2560 stays on skip.
8. **Measure · Shaun, 2026-11-23.** Re-export the same report and compare the bands for items 1–5.
6. **Spot-check on going live (read-only; nothing fixed on WordPress).** Checked 2026-12-11 with `curl`:
   HTTP 200, title, meta description, featured image, no "Klett" or `docemus`/`pm.me` address, internal links 200.
   - 2703 (live 2026-11-26): pass.
   - 2765 (live 2026-11-29): pass, except the Payhip link `payhip.com/b/wXjUl` returned 403 to the check. Not verified in a browser; Shaun to open it.
   - 2799 (live 2026-12-02): pass.
   - 2800 (live 2026-12-05): pass, except the Payhip link `payhip.com/EnglishOnlineTraining` returned 403 (same as 2765). Shaun to open it.
   - 2837 (live 2026-12-08): pass.
   - 2838 (live 2026-12-11): pass.
   - 2839, 2849 (held), 2854, 2855, 2856: not yet live; to check on their date.

### Tier 16 — LinkedIn as a B2B citation source (2026-10-27)
Scope: Business English team training only. Source figures are direction only.
1. Done 11-07: LinkedIn cited in 1 of 12 buyer answers, us in 0. Go on narrowly.
2. Done: profile in Person `sameAs`; `/business-english/` links the profile.
3–4. **Articles "what to check before booking" and "AI: what to ask" · texts ready (PR #583, 2026-12-23),
   Shaun posts on 21 Jan and 4 Feb 2027** (`docs/linkedin/`). Native full text, one link to the money page; prices are Shaun's call.
5. Each post: one real, anonymised training example (rule 1).
6. Cadence: 1 post a week, 1 article a month; review after 8 weeks.
7. **Measure:** 8 weeks after posting, re-run the item-1 questions; check LinkedIn as a referrer.

### Tier 17 — Issue #73 Search Console follow-ups (2026-10-28)
1. **301 the `/welcome/` copy of 1019 · Shaun OK, CC (P2 #8).** Trim the duplicated paragraph too.
2. **Business-email pairs · Shaun picks (P2 #10).** 1167 has four pairs. Follow-up-after-no-reply pair
   **built 2026-11-15 as WordPress draft 2934** (`/good-vs-bad-follow-up-emails-in-english/`, not live;
   PR #385; text in `docs/business-email-pairs.md`). Held until Shaun publishes it: one new indexable page a
   week (12 rule 2); link from 1167 and 1061 only after 2026-12-05. Next: LinkedIn messages, out-of-office.
   Real examples only, one at a time. ✅ 2934 is scheduled for 2027-01-18 (checked 2026-12-24).
3. **Industry vocabulary candidates** (HR, PM, finance, hospitality, IT/UX) · Shaun says which
   qualify. HR has a Quizlet set. ✅ Project management page live (PR #557, curl 2026-12-24).
4. **Scale Abitur and MSA · Shaun decides volume (P1 #5).** Tier 22 did the writing guides.
   **MSA page 1 drafted 2026-11-23 (PR #427):** `msa-c-online-safety-workshop` (listening, tips matching, forum-reply writing). Rule 12 cap: merge after the week's other new pages are counted.
5. **Done 2026-11-15 (PR #387).** Business-page internal links: proposal in `docs/business-english-link-edits.md`. Live check: 965, 1061 and 1019 already link to `/business-english/`; only 1167 needs one link (new sentence, apply after 5 Dec, Shaun OK). No live edit made. **Checked live 2026-12-23:** post 1167 body links to `/business-english/` ("corporate Business English training"). Done.
6. **"ielts" query** re-check once the IELTS hub article ships (not live; 0.7% CTR on 141 impr).

### Tier 17.4 — Next Abitur or MSA page, ranked (2026-12-02) · Shaun picks, CC drafts
Research only, nothing built. Sources: `docs/gsc-review-2026-10-06.md`, `docs/gsc-review-2026-11-24-per-page.md`,
`docs/gsc-review-2026-11-07-ai-answers.md`, Tiers 17, 22 and 29. Excluded as built, drafted or scheduled: `abitur-*`
and `msa-c-*` pages in the repo, the MSA Online Safety Workshop (PR #427), Tier 22 guides 2854–2856, 2837, 2920, 3125.
**Confidence is low.** The activities host gets 1 impression in Google (Tier 26 window), so any new repo page starts
with no measured demand. No Abitur or MSA query in the exports has more than 13 impressions without an existing page.

1. **Done 2026-12-03 (PR #490): `msa-sample-test.html` drafted** (modelled on published descriptions of the Berlin paper, not an official paper; money page `msa-activities.html`). Rule 12 cap: count it in the week of its merge. **MSA full sample test (activities exercise page).** Query: "msa english test sample" and "msa english test"
   (pos 8–9, source: 2026-10-06 review, row `/2026/08/08/msa-english-practice-exam-familiarity/`: 209 impr, 1.0% CTR).
   Gap: `msa-review.html` is a revision page and the `msa-c-*` pages are single tasks; nothing is a whole sample paper
   in exam order. Page type: activities exercise page (Listening, Reading, Writing; msa-exercise-draft). Money page:
   **none identified in the repo; Shaun names one before the build (rule 11).** Beats 2 and 3: the only query with a
   clear "wants a whole test" intent and a page-1 position. Caveat: the query data is from October, not the 28-day window.
2. **Done 2026-12-24: post 3322 scheduled for 2027-02-05 10:54, featured image 3325 (PR #589; Shaun OK). Nothing left to do.** **Vocabulary by theme: nations and tradition (WordPress guide).** Query: none measured in the exports; demand is
   inferred from the cluster (Abitur is the most-cited group, ~129 citations, 2026-11-07 AI-answers review). Gap: Tier 22
   names "nations" as the one open theme (science, media and aims are drafted or scheduled). Page type: WP guide, draft via
   the Tier 22 process. Money page: Payhip Interaktives Kommentar-Training (`payhip.com/b/wXjUl`), as in draft 3125.
   Beats 3 because it is already scoped and needs no new query research; the risk is that demand is unmeasured.
3. **Englisch Aufsatz (WordPress guide or snippet) · 2026-12-18: Shaun chose the snippet; second-pass draft in `docs/wp-drafts/post-2536-englisch-aufsatz-snippet-2026-12.md` (the 12-05 edit is already live), waits on Shaun.** Query: "englisch aufsatz" (7 impr, pos 16.6; the post
   `/2026/11/02/englisch-aufsatz-fehler-vermeiden/` gets 155 page impr, 1.3%). A new guide would overlap the
   Zusammenfassung and Kommentar guides, so the first step is the snippet fix already in the per-page review (row 8),
   not a new page. Page type: WP guide only if the snippet fix does not lift it. Money page: Payhip Kommentar-Training.

**Not ranked:** "iqb themenfelder ab abitur 2027" (12 impr), "iqb operatoren englisch" (5) and "afb 123" (13): each is served by
an existing post or page, so the action is a title or meta edit (after 5 Dec), not a new page. "Kommentar" (197 impr, pos 8.2):
covered by the 2026-07-09 post; snippet only.

✅ **Decided 2026-12-18** (per dashboard): item 1 shipped (PR #490), item 3 snippet fix only; item 2 (nations) was open then, scheduled 2026-12-24 (post 3322).

**Ask Shaun:** pick 1, 2 or 3; name the MSA money page for option 1 (or confirm Payhip); say whether the Oct MSA query data is
enough, or whether a fresh Google pull for "msa" and "abitur" queries should run first (Tier 26 tool, 28 days).

### Tier 17b — Bing keyword review and title plan (2026-10-17) · folded in 2026-11-15
Was `docs/seo-todo.md` and `docs/seo-titles-plan.md`. Bing keyword reports (main 484 queries / 833
impr / 62 clicks; activities 157 / 322 / 14) matched to pages, with a title and meta plan.
- **Done (17 Oct – 12 Nov):** search-led titles and descriptions on `themen/simple-past`, `passiv`
  and `linking-words` (plus its list table and FAQ), 1167, post 1659 ("Public Speaking
  Alternatives: 27 Ways to Present", with "public speaking" in the intro and a new H2), the two
  Abitur pack posts (distinct angle, linked both ways), the phrase bank ("Business Email Phrases
  PDF: 40 Phrases by Situation") and its PDF (URL, link back, Title metadata), the homepage meta;
  simple-past example text and spelling box; passive → Year 9 pages; Kommentar guide 2038 (Gliederung,
  FAQ, links); post 1214 rewritten as online vs in class; property pages linked; IndexNow on;
  attachment pages redirect to their files.
- ✅ Images on 1167 live 2026-12-18 and PDF linked (29.2). ~~**Open:** good-vs-bad images and worksheet on 1167 (P3, after the freeze); the ~21 Nov CTR
  comparison (Calendar)~~. The weekly Friday export is replaced by the monthly one (Tier 10.7, 21).
- **Not acted on:** "msa" queries about Modern Standard Arabic; prompt-style Copilot queries.

### Tier 18 — Bing SEO report, Ahrefs crawl and IndexNow (2026-10-30)
1. Done: three over-long titles shortened via `jetpack_seo_html_title`.
2. Partly done: category descriptions added. **Open (P3):** ~110 tag pages and date archives use
   Jetpack's ~45-character fallback; get Bing's URL list before writing any.
3. **Open (P3):** Bing's multiple-H1 and missing-alt flags don't reproduce; needs Bing's URL list.
   **Crawled 2026-11-23 (PR #420, `docs/seo-crawl-h1-alt-2026-11-23.md`):** 0 multiple-H1 and 0 missing alt on 382 sitemap pages; 13 WordPress pages have empty `alt=""` on content images (fix after 5 Dec). ✅ 2026-12-20: alt text added to 36 published images (per dashboard).
4. Done 11-01: IndexNow skips pushes over 50 changed pages (`check-indexnow-threshold.js`).
5. No action: Ahrefs notices are by design.
6. No code action (read 11-15). WordPress IndexNow, 22 Sep – 12 Nov: 379 submissions, 87 indexed
   (23%). Indexed = crawled almost every day, so crawl rate is the limit. The plugin resubmits on
   every save (~83 sitemap URLs, 379 sends); batch edits.
7. **Open: re-check in December (P3).** Both sites, read 11-15: activities 4,233 submitted / 170
   crawled / 137 indexed (3.2%) vs WordPress 379 / 91 / 87. Both get ~2–3 indexed a day; activities
   has 33 crawled-but-rejected pages (WordPress 4), matching Google's crawled-not-indexed pattern.
   The November dip (~0.9 a day) hit both sites, so the cap didn't cause it. Next: Bing's URL list
   for the 33, compared with Google's list.

### Tier 19 — Search Console audit: activities indexing drop (2026-11-01)
Activities sitemap 17 of 255 indexed (48 on 10-06); 89 crawled-not-indexed, 155 discovered-not-
indexed. No technical fault; Google pruned pages that earned nothing. No traffic was lost.
1. **Pause site-wide template changes on activities · Pause ended 2026-11-29 (Shaun).** The held-back fixes ship in PR #459 (no-JS banner, Jekyll exclude list, hub chips and tap targets, search link). Title pattern and homepage roles are still open.
   ~~2026-11-23 (PR #429): recommendation to end the pause after 7 Dec, then batch~~ — superseded by Shaun's 2026-11-29 decision above (doc: `docs/gsc-review-2026-11-24-index-recheck.md`).
2. **~20 target pages linked from ranking WordPress posts · CC drafts (P1 #1).** E.g.
   `/using-past-progressive/` → `themen/past-progressive.html` and `gr-past-progressive.html`.
   **15 Nov round done 2026-11-15:** 20 links on 11 posts (4 `themen/`, 5 ESL, 5 IELTS, 6 Business), all live and
   checked; record in `docs/wp-activities-links-draft.md`, "Tier 19.2".
   ✅ **Batch 2 applied 2026-12-18** (per dashboard).
   Batch 2 drafted 2026-11-18 (10 posts, 28 links): `docs/wp-activities-links-batch2-2026-11.md`. Shaun OKs per row.
3. **More links from other sites · Shaun (P1 #2).** 4teachers, LinkedIn and Bildungsserver links
   exist (Shaun, 11-12); which pages they point to is unchecked. Candidates, each to check first:
   Berlin-Brandenburg Bildungsserver English link collections, Deutscher Bildungsserver (resource
   suggestions), ZUM / ZUM-Unterrichten, lehrer-online, a link from each 4teachers and eduki upload
   to its matching exercise, the school's website (if the school agrees), a guest post for
   eltabbjournal.com. Link to a specific exercise or `themen/` page, not only the homepage.
   **Submission material ready 2026-11-23 (PR #437):** `docs/outside-links-submission-pack-2026-11.md`
   ranks nine candidates by value and effort, with URL, process, copy and tags each. Shaun submits; none sent.
4. School-page titles get search terms: done (#132, see 8 A5).
5. Optional noindex of textbook-unit pages · Shaun names them (rule 9; `10g-cultural-diversity` stays). ✅ PR #566.
   **2026-12-21:** Search Console showed 0 of 301 activities sitemap pages indexed (201 discovered, 99 crawled, not indexed). Shaun picked 8 low-value pages to noindex (`data/noindex.json`, group `low-value`) and WordPress batch 2 rows 4–10 to go live.
6. **Root cause of "Crawled – not indexed" · 2026-11-23 (PR #431):** `docs/gsc-review-2026-11-24-root-cause.md`. No technical fault; host-level judgment plus no outside links, form-style start screens and near-zero crawl demand. ✅ Template fix live (PR #558, 2026-12-19); re-check in the January pull. Numbered fixes split into page-content (Shaun picks) and template (wait for the 19.1 pause). Nothing applied.
- **Also found:** page 842 draft (P2 #7: republish or 301 to `/2023/04/05/learning-english-online/`);
  low-CTR page-1 posts 2032, 2520, 965 (P1 #6; 2032 and 965 title/meta live 2026-12-05, checked 2026-12-06, PR #510; 1659 title set to option B 2026-12-06: "Alternatives to Presentations: 27 Formats for Class and Work" → "27 Public Speaking Alternatives for Students and Teams", meta unchanged, PR #515); page 2–3 with demand: `/writing-emails-in-english/`
  (P2 #9), `/using-past-progressive/` (348, 22.1), homepage (219, 38.7).
- **Re-pull 11-06:** the ten hubs were last crawled on 7 Oct (the request day) and not since; index
  stuck at 17. Main domain 3 months to 4 Nov: 211 clicks, 12.9k impressions, CTR 1.6%, position 22.2.

### Tier 19b — GEO re-audit gaps (2026-11-01)
1–2. Done (#351, #352): `themen/` exercise counts; answer sentence on the four ESL pages.
6. Done: `FAQPage` on the Abitur, university and ESL hubs.
8. Closed 11-06: the 403 is not a block (see Facts learned). Don't contact WordPress.com.
3. ✅ **Homepage title says "Teams", H1 doesn't · Shaun (P2 #15).** Live 2026-12-24: title and H1 agree (neither says "Teams"). Add "and teams" to the H1 subline or drop it from the title.
4. ✅ **LinkedIn `sameAs` carries `?isSelfProfile=true` · Shaun (P1 #4).** Fixed 2026-12-20 (curl 12-24). Set
   `https://www.linkedin.com/in/shaunptrezise` in the same setting as 8 A2.
5. ✅ **`/english-for-students/` and `/fuer-eltern/` · Shaun (P2 #15).** **Done, checked live 2026-12-21 (PR #568): both carry `FAQPage`; no star glyph or `aggregateRating`.** One answer-sentence opener,
   remove the star glyph, a 4–5 question FAQ with `FAQPage` on both. Rule 8 list first.
7. **Empty `alt` on `/common-questions-about-learning-english/` · Shaun (P2 #15).** ✅ 2026-12-20: all published images have alt text (per dashboard).
- **Triage 11-16:** the audit's eight gaps are exactly 19b.1–8 (same numbers); none is new. Live
  check: 1, 2, 6 done; 8 closed; 3 and 4 still open (title still says "Schools, plus Business
  English", `isSelfProfile=true` still in the homepage markup); 5 half live (`/english-for-students/`
  has `FAQPage`, no star; `/fuer-eltern/` has none yet); 7 not re-checked (`<img alt="">` is lightbox
  markup, not the content image).
- **Gap 5, stale Speakable (audit numbering) · Done 2026-12-02, no PR needed.** Checked for the audit's
  "stale Speakable lines" gap, not the item 5 above. Repo: no `speakable` or `SpeakableSpecification` in
  `scripts/`, the generated heads, `themen/` or the docs; the only mentions are the "removed" notes in
  Tier 7 (`speakable` removed 10-23, "don't re-add"). Live (curl, 12-02): `englishonline.training/`,
  `/about/`, `/english-for-students/`, `/fuer-eltern/` and `activities.englishonline.training/` each carry
  0 `speakable` nodes. Nothing stale to fix; do not re-add Speakable (the activities deindexing, Tier 7).

### Tier 20 — Monthly internal-link pass on the main site (2026-11-06)
Main site only; monthly (positions need weeks). Run on the Mac. A cloud task reminds on the 3rd at
10:47 Berlin; to automate, create a Cowork task on the Mac with this prompt and disable the cloud one.

**Prompt (paste into the Mac session):**

> Read `docs/seo-backlog.md` Tier 12.1, 17.5, 19.2 and 20, and CLAUDE.md "Known traps".
> 1. With the `search-console` tool (Tier 26), `analytics_query` on `sc-domain:englishonline.training`,
>    last 3 months: once with dimension `page` (page totals), once with `page,query`. Keep main-site
>    rows only. If the tool is unavailable, export Performance → Queries and Pages instead, outside the repo.
> 2. Targets: main-site pages with a query at position 4–20 and ≥ 50 impressions (use page totals
>    where queries are hidden). Each target's anchors are its top 1–3 queries, or a close natural
>    variant in the post's language.
> 3. Sources: published WordPress posts and pages (site 65893384). Skip pages 1763 and 1997.
> 4. Rules: 3–5 new links per source at most; body text only (no headings, no first sentence,
>    no text that is already a link); never self-links; each target at most once per source;
>    don't rewrite sentences to force an anchor; an informational page links to one money page
>    only (Tier 12.1); prefer targets at positions 4–15.
> 5. Before any edit, show one table: source URL → anchor (with its sentence) → target URL →
>    target query, position, impressions. Wait for Shaun's OK per row.
> 6. After OK: edit with the post-sections tools, or with content fetched with
>    `context: "edit"`. Never write back rendered HTML. Re-read each post after the write and
>    confirm the link and the rest of the post are intact.
> 7. Append a changelog here under "Runs" (date, source, anchor, target, WP revision id) so
>    each edit can be reverted, and note each target's position and impressions as the baseline.
> 8. For batches of links to the activities site: follow the editing checklist in
>    `docs/wp-activities-links-draft.md`, add the batch's sources/targets to
>    `scripts/check-wp-activity-links.js`, run `node scripts/check-wp-activity-links.js`
>    and paste its output into the batch's implementation record.

**Runs:**

- **Run 2 · ✅ live 2026-12-18 and 12-20** (per dashboard). Next run 3 Jan.

- **Run 1b · 2026-11-16 · four links live** (extra pass on the open candidates, from a 28-day GSC export
  18 Oct–15 Nov, not 3 months). Undo = restore the "Before" revision.

  | # | Source (WP id) | Anchor | Target | Baseline pos · impr (28d) | Revision · Before |
  |---|---|---|---|---|---|
  | 1 | 2379 | [a revised IQB list] | 2521 | 6.9 · 105 | 2942 · 2792 |
  | 2 | 2368 | [operator list for the Abitur from 2027] | 2521 | 6.9 · 105 | 2943 · 2791 |
  | 3 | 2042 | [Sprachmittlungsaufgabe (mediation)] | 2559 | 6.1 · 59 | 2944 · 2046 |
  | 4 | 2217 | [Mediation] | 2559 | 6.1 · 59 | 2945 · 2842 |

  Skipped: 2042 "Typische Fehler" → 2536 (weak anchor, Shaun). No natural anchor yet for 2371
  (and-but-therefore; 2378 uses the structure without naming it) or 2217 as a target. Frozen to 5 Dec:
  2039, 2066 and the run-1 targets. 842 waits on its republish-or-301 decision.
  **Re-measure 2521 and 2559 from 2026-12-14.**
  Logged here 2026-12-29 (the branch was never merged): all four links checked live that day; the
  re-measure has no result recorded yet.

- **Run 1 · 2026-11-06 · four links live.** Undo = restore the "Before" revision.

  | # | Source (WP id) | Anchor | Target | Baseline pos · impr | Revision · Before |
  |---|---|---|---|---|---|
  | 1 | 2536, Fehler 4 | [Zusammenfassung] | 2032 | 9.5 · 1,040 | 2843 · 2819 |
  | 2 | 2050, list | [Kommentar] | 2038 | 8.0 · 224 | 2841 · 2071 |
  | 3 | 2050, list | [zusammenzufassen] | 2032 | 9.5 · 1,040 | 2841 · 2071 |
  | 5 | 2217, para 2 | [Writing Summaries] | 2032 | 9.5 · 1,040 | 2842 · 2332 |

  Row 4 (2217, first sentence) skipped by the rules. Baselines are page totals; main queries:
  zusammenfassung englisch 13.8 (13 impr), zusammenfassen englisch 11.3 (3). **Re-measure 2032
  and 2038 from 2026-12-04.** No natural anchor yet for 965 (business verbs), 2520 (German page,
  only English posts mention 2027), 2066 (MSA; some impressions are the Egyptian university),
  2039 and 1167 (already linked everywhere they're mentioned).

- **Activities-site link pass · 2026-11-23 · PR #417.** Hand-placed links from the 18 Nov branch brought over: vocab games
  from nine Year 7 pages, the 7C hub and the home page; ESG vocabulary from the PESTEL, property-management and
  real-estate pages; the MSA 2027 dates page from every `msa-c-` page and the 10C hub; the operators page from three Abitur
  pages; the business-email phrases button on the business hub. **Left out (Tier 19.1 pause):** the `siblingBlock` tie-break
  in `scripts/build-head.js` and the regenerated "More from this course" lists it produced; re-apply after the pause lifts.
  **Done 2026-12-01 (Shaun's rule: newest first by `p` in `data/lastmod.json`, then file name), PR #478.** `siblingBlock` ties changed; the lists regenerated on 151 pages.

### Tier 21 — Bing queries as a second demand signal (2026-11-07)
Bing shows query rows Search Console hides. CC analyses and proposes; Shaun approves every live edit.
1. Merge both exports per page; mark each query GSC only / Bing only / both.
2. **Google pull done 2026-11-23 (PR #432):** 28 days to 2026-11-21, `page` and `page,query`, in
   `docs/gsc-review-2026-11-24-per-page.md`. Bing positions still wait on the Bing CSV export. **Pull (Shaun, Mac):** last 3 months, with the `search-console` tool (Tier 26): Google
   `analytics_query` on the `sc-domain:` property, dimensions `page` and `page,query`; Bing
   clicks and impressions the same way. **Bing positions still come from the Bing CSV export**
   (the tool returns 0). Save any export outside the repo.
3. **Targets:** main-site and `themen/` pages with a cluster at 5–20, or high impressions and low CTR.
   Respect the freeze (12.3).
4. Filter out of scope (see "Standing rules").
5. **Per-page analysis prompt (CC, Mac session).** First pass done 2026-11-23 (PR #432): top 15
   opportunities, 13 WordPress (after 5 Dec) and 2 with a repo part; the activities host had 1 impression
   in Google. Deep dives still to run for rows 1, 2 and 5 after the Bing merge:

   > Read `docs/seo-backlog.md` Tiers 12, 20 and 21, and CLAUDE.md rules 7–9. For ONE page I give you
   > (URL, primary keyword, which money page it feeds — Tier 12.1), the page text, and the Search
   > Console and Bing query data (`search-console` tool; Bing positions from the CSV export):
   > 1. Merge both lists. Group close variants into clusters. Mark GSC only / Bing only / both.
   > 2. Per cluster, classify: covered well / covered weakly / not covered / wrong intent (needs
   >    another page). Quote the part of the page that covers it, or say "none".
   > 3. For clusters with real impressions, search Google and read the top results. Report dominant
   >    intent, dominant format, what they have that we don't (sections, tables, FAQ, examples),
   >    and SERP features worth targeting.
   > 4. Rank by impressions across both engines, position (5–20 first), CTR gap, and effort.
   > 5. Output: summary (3–5 sentences); coverage table; recommendations in priority order (target
   >    queries, change, where it goes, suggested heading with 2–3 sentences); 2–3 title and meta
   >    options.
   > 6. Do not edit anything. Start with "nothing lost" or list what the rewrite would remove
   >    (rule 8). Keep the page's own voice (VOICE.md). Never add a claim you can't source.

6. **Gate:** Shaun approves per row; edit with `context: "edit"`; re-read after every write.
7. **After the edit:** resubmit (IndexNow / Bing URL Submission; Google Request indexing, a few a
   day), run the Tier 20 pass for the page, note the baseline under "Runs", re-measure after 4 weeks.
8. **Done 2026-11-16 (#391): `--bing` import for `search-opportunities.js`.** Takes a folder or file of
   Bing CSVs and sorts each by header. Keyword and Page columns are the known ones (Facts learned);
   the AI Performance tab headers are **assumed** (Page or Grounding Query, plus Citations) until a
   real export is checked against it. Check: `node test-search-opportunities.js`.

**Runs:**

- **Run 1, site-wide only (2026-11-15, read only).** Bing Keyword and Page Traffic exports, both
  hosts (period not stated). Pages: 2,256 impressions, 87 clicks, CTR 3.9%, weighted position 6.5;
  2,058 of the impressions at positions 5–10.
  - **`themen/`: 59% of impressions (1,341), 1.6% CTR (21 clicks).** `linking-words` 607/8,
    `simple-past` 400/1, `passiv` 214/5, `reported-speech` 85/1. "… erklärung" queries at pos 6–9,
    0 clicks. "linking words" (English, 140 impr, 0 clicks) lands on a German page. All four already
    carry search-led titles (`docs/themen-ai-audit-2026-11.md`, batches 1–2), probably newer than
    much of this data: **don't retitle; read the 12-05 title test first**, then try meta
    descriptions as the untested lever.
  - **Abitur clicks best:** `abitur-operatoren` 89/10, Abitur Übungen post 46/7, kreatives Schreiben
    23/5, packs post 21/5; KMK/IQB operator 2027 queries click.
  - **Post 1659** (presentation alternatives): 142 impr, 1 click, pos 5.1 → snippet (P1 #6).
  - **Business:** `common-business-english-verbs` 90/5; `useful-phrases-for-business-emails.pdf`
    45/4 → landing-page candidate (P2 #11).
  - `…/comment-page-1/` copy of 2038: 301s to the post, canonical correct. No action.

### Tier 22 — Next Abitur writing guides (2026-11-07) · done, scheduled
The Abitur cluster is the most AI-cited group (~130 citations, 31 Oct – 4 Nov). Gap map by operator:
text analysis, discuss/assess, and write + text type had no guide; mediation (2559) went live 11 Nov.
- **Drafted, fact-checked against the IQB Grundstock (Stand 29.01.2025) and Fachbrief Englisch Nr. 9,
  scheduled 10:54:** 2854 Textanalyse (20 Dec → `abitur-text-analysis`), 2855 Discuss/assess/evaluate
  (29 Dec → `abitur-argumentative-writing`), 2856 Textsorten (3 Jan 2027 → same). No posts 21–28 Dec;
  17 Dec is held for draft 2849. Criteria are attributed to Brandenburg (Berlin's not checked);
  the Fachbrief's 30/30/40 weighting is an example and is not used. **Live check 2026-12-23:** 2854 is live (200 at `/2026/12/23/textanalyse-englisch-abitur/`); 2855 and 2856 not checked.
- 2856's Mediation link (`/mediation-englisch-abitur-verstehen/`) resolves by 301 to the live post (checked 11-15).
- [x] **Vocabulary by theme: media impact · 2026-11-15** — draft 2920 (not scheduled; Shaun picks the
  slot, after 2837 goes live on 8 Dec because it links 2837). PR #379. Theme, 4. Kurshalbjahr and
  the US focus checked against Fachbrief Englisch Nr. 9 and PS Englisch LK 2027 (Brandenburg).
- [x] **Vocabulary by theme: aims and ambitions · 2026-12-02** — draft 3125 (not scheduled; proposed
  slot 18 Jan 2027, 10:54, after 2977 on 15 Jan). PR #482. Money page: Payhip Interaktives
  Kommentar-Training (`payhip.com/b/wXjUl`). YouGov figures re-checked against the article. No
  featured image yet (waits for Shaun's approval).
- **Next themes (P1 #5):** "Vocabulary by theme" exists for science and technology (2837), media
  impact (2920, scheduled 6 Jan 2027), aims and ambitions (3125, scheduled 18 Jan 2027) and nations between tradition and
  change (3322, scheduled 2027-02-05 10:54, featured image 3325; Shaun OK 2026-12-24, PR #589; nothing left to do). All four themes are covered. Skip closed reading/listening formats
  (not in the Brandenburg written exam).

### Tier 23 — Blog keyword loop follow-ups (2026-11-13) · Shaun + CC
From the weekly blog-keyword-drafts run of 2026-11-11 (report and drafts in Shaun's local
`blog-loop/reports/`, outside the repo). Snapshot: Search Console, 90 days to 2026-11-08.

1. **Post 2032 "Zusammenfassung" refresh · SEO title and meta live (applied 2026-12-05 by `wp-edits-after-freeze`, curl 2026-12-06, PR #510); lead, CTA and wording fixes not checked.** ✅ 2026-12-18: lead and facts live, CTA now "Zu den kostenlosen Übungen" (curl 12-24). "zusammenfassung englisch" rose
   9 → 25 impressions in a week (position 14.6); 2032 is the only ranking page. The 2026-11-05 edit
   retitled the post "Summary auf Englisch schreiben", taking "Zusammenfassung" out of the title and
   SEO title, while "summary englisch" ranks at 53. A fact-checked refresh draft exists (title, SEO
   title, meta, lead and 13 wording fixes). It waits for the Tier 12.3 no-touch to end on
   2026-12-05 and for the Tier 20 re-measure from 2026-12-04, so the two changes are measured apart.
   Two items count as factual errors and may go in earlier if Shaun wants: Fehler 3 calls the Simple
   Past "falsch" against the tense section, and the pack paragraph says the pack has students write
   overview sentences (exercise 2 is a choice task). Shaun decides. ✅ Done, see above.
   **Drafted 2026-11-23 (PR #428):** exact title, SEO title, meta, lead, CTA and the factual fixes in
   `docs/wp-pending-edits-2026-12-05-snippets.md` §2. Nothing applied. Note: 2032 and 965 both show
   `modified` 2026-11-23 20:45–20:46; check their revisions first.
2. **2032 CTA button goes to the paid packs.** "✍️ Zum Übungspaket →" links
   `/english-for-students/#packs` (two paid Payhip packs) right under text about the free activities
   packs. Relabel it, or point it at `abitur-writing-summaries.html`. Shaun decides; include it in item 1. ✅ 2026-12-18 (curl 12-24).
3. **Check a citation on `abitur-writing-summaries-aims-ambitions.html`.** Its footer cites an
   "Economist/YouGov Poll, Sept. 2026". Confirm the poll exists and says what the page uses, or
   remove the citation. CC.
   **Done 2026-11-17: confirmed, no page change.** The YouGov article (David Montgomery, 18 Sept 2026,
   from the 4-8 and 11-14 Sept 2026 Economist/YouGov Polls) says "69% of adults under 30 say the ideal
   work week is 35 hours or less, compared to 36% of those 65 and older". All three Aims pages
   (text analysis, writing summaries, mediation) use exactly those figures and link that URL, so the
   citation stays. Only wording nuance: the question asked for the "normal work week for a healthy
   work-life balance"; "ideal" is YouGov's own paraphrase. (Only the Abitur pages cite YouGov; no
   other repo page does.)
4. **"esg terminology" (25 impressions, 21.9, rising 7 → 12 → 25)** still reaches only
   `esg-vocabulary.pdf`. `esg-vocabulary.html` (Tier 9.4) should take it over; check in December
   whether it does before writing a post. CC, at the next loop run.
   Checked in the 6 Dec pull (24 impr, 0 clicks, pos 19.8): re-check in January.
5. **The blog loop must read this file's no-touch lists before choosing a refresh.** The 2026-11-11
   run picked 2032 without seeing Tier 12.3. Fix: add a line to the scheduled task's step 3
   (`~/.claude/scheduled-tasks/blog-keyword-drafts/SKILL.md`, outside the repo) to check
   `docs/seo-backlog.md` on origin/main for no-touch and measurement windows. Shaun approves the
   prompt change. **Done (checked 2026-11-23):** the scheduled task's `SKILL.md` already reads
   `docs/seo-backlog.md` on origin/main before choosing a refresh and skips no-touch posts.

### Tier 24 — URL faults from the Search Console exports (2026-11-16) · Shaun + CC
From Shaun's two exports of 2026-11-16 (Performance, last 28 days; Generative AI features, last
3 months). Each URL checked live with `curl -L` the same day.

1. **Image attachments hold the posts' bare slugs, so clicks land on a PNG.** `/abitur-task-decoding-warm-up/`,
   `/mediation-englisch-abitur-verstehen-2/`, `/american-british-english-what-matters/` and
   `/interactive-exercises-in-class-screens/` are the attachment pages of each post's image; since
   attachment pages 301 to their files (Tier 17b, checked 11-15) they now open the bare PNG. Google
   ranks some of them: the mediation one 2 clicks / 23 impr (pos 12.7), the warm-up one 5 impr at
   pos 2.2 and 3 AI-feature impressions. The posts live at their dated URLs (`/2026/10/30/…`,
   `/2026/11/11/…`, `/2026/10/21/…`, `/2026/10/18/…`). Fix: rename each attachment's slug (e.g. add
   `-image`) in WP Media, so the bare slug falls through to the post; recheck with `curl -L`.
   Check new featured images for the same clash before scheduling. Shaun OKs the WP edits (rule 7).
2. **`/wilkommen/vor-und-nachteile-des-online-englischlernens-im-vergleich-zum-traditionellen-unterricht/`
   is a 404** (12 AI-feature and 3 web impressions). The other `/wilkommen/` URLs 301 to `/willkommen/`
   (B6); this one has no redirect, while the `/willkommen/` page gets 139 web impressions at pos 5.0
   and 35 AI-feature impressions. Fix: give the live page the old URL as a redirect (WordPress keeps
   old slugs, but the `/wilkommen/` parent path needs checking first), or accept the loss. Shaun.
   Not acted on: five single-impression 404s with garbled slugs (`…schritt-fur-fur…`, `…in-la-schule…`,
   `wie-schreibst-man…`, `kreatives-schreiben-englisch-abitur-tipps-techniken…`,
   `alle-kostenlosen-…-2`) appear only in the AI-features export.

### Pending WordPress edits
Ready-to-apply text for the Calendly meta, the 2032 CTA (23.2), the `/about/` repo link (25.4), the 24.2 redirect and the 2489 operators column: `docs/wp-pending-edits-2026-11-23.md` (PR #424). ✅ 2026-12-06 (PR #511): the 24.2 redirect and the 2489 column are applied, and post 1659's title/meta. ✅ Since done: the Calendly meta (live since 30 Nov, curl 12-24), the 2032 CTA (12-18) and the `/about/` repo link (12-01).

### Tier 25 — Ideas from an outside SEO plan (2026-11-18) · Shaun + CC
Compared "SEO Improvement Plan v2" with this file. Most of it repeats done work (two-problem split,
noindexed surface, `lastmod` from a body hash, section sitemaps, hub rewrites, control pilot). Not
adopted: Tier B merges (rule 9; GitHub Pages has no 301s) and site-wide template work (Tier 19.1 pause).
1. **Read the 9.9 preview test later.** 0 of 5 test and 0 of 5 control pages indexed, each crawled once.
   Recrawl on a site with low crawl demand takes weeks to months, so treat 11-24 as an early read and
   decide at 8–12 weeks from 10-12 (about 2026-12-07 to 2027-01-04). Shaun decides when to remove the
   `PREVIEW` blocks. **Removed 2026-12-18 (Shaun approved).**
2. **Done 2026-11-23 (PR #418): audit of discovery of the 155 discovered-not-indexed pages · CC.** Result in
   `docs/seo-discovery-audit-2026-11-23.md`: none JS-only; one orphan fixed; template proposals listed. Original brief: For each, list the pages that link
   to it in the raw HTML (not after JavaScript). Flag any reached only through JavaScript-built card
   lists. Raw HTML links fix a discovery gap; if all have raw links, drop this item.
3. **Add OER and ESL directories to the outside-link list (19.3) · Shaun.** The content is CC BY 4.0, so
   OER directories, ESL teacher resource lists and German school link collections are a real fit. Only
   genuine editorial listings; no mass submissions or link swaps (Not adopted).
4. **Link the public repository from `/about/` (2224) · Shaun OKs, CC drafts.** It shows a maintained
   educational project. Rule 8 list first; use `context: "edit"`. **Done (checked live 2026-12-01): `/about/` links `github.com/EnglishOnlineTraining/vocab-games`.**
   **Repo side done 2026-11-24:** the GitHub repo now has the website `https://activities.englishonline.training/`,
   a one-line description (no textbook name, rule 4) and topics (english-exercises, esl, efl, english-grammar,
   abitur, oer, open-educational-resources, education). It was empty before. The `/about/` link is live (checked 2026-12-01).

### Tier 26 — Search Console and Bing through an API tool (2026-11-23) · Shaun + CC
Checked the backlog against open-source tools on GitHub; this was the one clear gain. The others
(link, schema, IndexNow and meta checks) are already covered by this repo's own scripts.
1. **Done 2026-11-23: `search-console-mcp` (npm, MIT, v2.1.4) on the Mac.** Set up with
   `npx -y search-console-mcp setup` (Google sign-in) and `setup --engine=bing` (API key), added to
   Claude Code as `search-console`. Read-only by default; keys stored encrypted on the Mac. Not in
   cloud sessions: Google needs a browser sign-in or a key file, and Bing sends its key in the URL,
   which the cloud key store can't inject. Test run (`sites_list`, `compare_engines`) passed.
2. **Limits found in the test (keep):**
   - Totals by query undercount Google badly: most Google queries are hidden. 26 Oct – 22 Nov,
     `sc-domain:englishonline.training`: 4 clicks by query, **126 clicks / 6,967 impressions by
     date** (CTR 1.8%, position 15.3). Use dimension `date` or `page` for Google totals, `query`
     only for which queries show. `compare_engines` sums query rows, so never use it for totals.
   - Bing: `analytics_query` ignores the `date` and `page` dimensions and returns query rows in
     weekly batches; `compare_engines` with dimension `page` gives page totals. Same 28 days:
     100 clicks / 869 impressions by query, **102 clicks / 2,241 impressions by page** (page rows
     include searches Bing ties to no query). Bing has no `sc-domain:` property; the
     `https://englishonline.training/` site was used, and its page rows included `activities.`
     pages (unchecked whether that covers the whole host).
   - So Google sends slightly more clicks than Bing (126 vs ~102), not fewer. On Bing, 4 of the
     top 10 pages by clicks are on `activities.` (`abitur-operatoren`, `themen/linking-words`,
     `present-tenses`, `passiv`); on Google, `activities.` showed only its home page (1 impression).
   - Bing positions read 0 for every query, so its "ranking divergence" flags are wrong. Bing
     clicks and impressions are fine. Keep the Bing CSV export for positions. Likely cause (from
     the package code, v2.1.4): it reads `AvgPosition`, which Bing's API probably doesn't send.
     Its Bing `analytics_query` also passes no dates, so it always returns the full history.
   - The Google `https://englishonline.training/` property covers the main site only. Use
     `sc-domain:englishonline.training` (both hosts) or `sc-domain:activities.englishonline.training`.
   - Bing AI Performance (Tier 10.7) has no API. The tool's `genai_query_insights` only guesses
     which queries come from AI chats; keep the manual AI Performance export.
3. **GitHub comparison (2026-11-23, stars that day; nothing installed but this tool).**
   - **Done 2026-11-23 (PR #420): crawled with `scripts/crawl-h1-alt.js` instead (see 18.3).** Was: `harlan-zw/unlighthouse` (★5.0k) or `PhialsBasement/LibreCrawl`
     (★1.1k): one crawl of the main site to reproduce Bing's multiple-H1, missing-alt and tag-meta
     flags (18.2, 18.3) without waiting for Bing's URL list. Not in the build.
   - **Limited:** `elmohq/elmo` (★721), `limelit-co/open` (★456) track ChatGPT, Perplexity and
     Claude citations, not Google AI Overviews, so Tier 11 still needs a paid SERP API (same for
     `towfiqi/serpbear`, ★2.2k). `eliasdabbas/advertools` (★1.5k) could do the 25.2 raw-HTML audit,
     but extending `check-links.js` is shorter. `lycheeverse/lychee-action` (★531) would add
     external-link checks, which `check-links.js` skips.
   - **Keep ours:** `check-links.js` (also checks `#fragment` ids), `validate-schema.js` (`@id`
     graph, FAQ in body; `google/schemarama` does less and is stale), `indexnow-submit.js` (50-page
     cap; `bojieyang/indexnow-action` has none), the meta/heading/image/sitemap/og/lastmod
     checks, `search-opportunities.js`.
   - **No established tool:** internal-link pass (20), unlinked mentions (12.13), cut list
     (12.7), title and preview split tests (9.9, 10.7), OER directory lists (25.3). Strategy and
     WordPress-admin items have no tool by nature.
4. **Remote Control from cloud sessions: not available (2026-11-23).** The MacBook-Air lists
   `vocab-games`, `Claude Files` and `second-brain` for Remote Control, but offers none of them to
   cloud sessions (no reason given; an app update is the usual fix). So a cloud session can't run
   the tool. Run Search Console and Bing work in a local Mac session.
5. **Moved to the tool:** the Tier 20 and 21 pulls and the monthly re-pull (Calendar).
6. **Tool → `search-opportunities.js`: works via JSON (tested on the Mac 2026-11-23).** The
   tool's `--format=csv` doesn't fit: it writes one column `google` holding all rows as JSON.
   Use `--format=json` and convert (Google only; Bing keeps its own exports with `--bing`):

   ```bash
   npx -y search-console-mcp run analytics_query --siteUrl=sc-domain:englishonline.training \
     --engine=google --startDate=<from> --endDate=<to> --dimensions=query --rowLimit=25000 \
     --format=json > q.json
   node -e 'const r=JSON.parse(require("fs").readFileSync(0,"utf8")).google;const q=s=>`"${String(s).replace(/"/g,"\"\"")}"`;console.log("Query,Clicks,Impressions,CTR,Position\n"+r.map(x=>[q(x.keys[0]),x.clicks,x.impressions,x.ctr,x.position].join(",")).join("\n"))' < q.json > Queries.csv
   node scripts/search-opportunities.js --csv <folder with Queries.csv>
   ```

   For pages: `--dimensions=page`, header `Page,…`, file `Pages.csv`. Keep the folder outside
   the repo. CTR comes out as a fraction; the script ignores that column and recomputes it.
   - **Run 1 (24 Aug – 22 Nov, read only):** 878 queries → 10 leaks, 43 gaps; 161 pages → 16
     page leaks. Top leak: "was ist besser zum englischlernen: online oder präsenzkurse?" (115
     impr, pos 4.6, 0 clicks): probably the German `/willkommen/` page (Tier 24.2), else post
     1214; per 12.6 that's a title/meta fix, neither page frozen. Top gap: "english for real
     estate" (170 impr, pos 22.3): fits the commercial real estate post and the CRE vocabulary
     page (9.4), so a 12.8 repoint, not a new page. Both unchecked; Shaun picks.
6. **Per-page WordPress text drafted 2026-11-23 (PR #435):** exact titles, metas, one H2 and two links for 12 posts/pages from the `gsc-review-2026-11-24-per-page` rows marked "WordPress, after 5 Dec", in `docs/wp-pending-edits-2026-12-05-per-page.md`. Apply after 5 Dec, one change per page. The "30. April 2027" in post 2520's meta is unconfirmed.
   ✅ All applied (curl 2026-12-24), including `/business-english/` (1965) H2 and meta, live 12-24 on Shaun's choice. Re-measure 1965 in the January pull (baseline "business englisch online coaching": 28 impr, pos 11.2).
7. **Long-query pull (added 2026-11-24, from an outside "SEO tricks" list) · CC, at the December pull.**
   Filter Google queries to 8+ words (regex `^(?:\S+\s+){7,}\S+$`) and, separately, to queries that
   start with how/what/why/wie/was/warum, over the longest range the API gives (16 months). These
   are the chat-style questions people type word for word; feed them to Tier 10 (chunk-ready
   headings) and 15b (AI-citation gaps), answering on the page that already ranks, in its first
   lines. High impressions + zero clicks = a question we rank for but don't answer. Query scope
   rules (15b, 21.4) apply. Run on the Mac (`analytics_query`, dimension `query`, then filter the JSON). **Checked 2026-12-23 (PR #582): no activities page changed, none to re-measure.** Query+page data (1 Aug 2025 – 4 Dec 2026): all zero-click questions with 10+ impressions (72 on `^(how|what|why|wie|was|warum)\b`; the pull doc says 119) rank on WordPress pages, none on `activities.`. Biggest: `what-is-the-simple-past/`, `/using-past-progressive/`, `/writing-emails-in-english/`; question headings **live 2026-12-23** (rows A, B, D, E; row C not approved); **re-measure in the January Search Console pull** (`docs/wp-drafts/question-headings-2026-12.md`, PR #584).
8. **Free-report gaps (added 2026-12-08, from an outside "8 free SEO reports" list) · ~~at the December pull~~ folded into the January pull (Shaun, 2026-12-22).**
   Already covered: Search Console Performance (this tier, regex in 26.7), Bing AI Performance (10.7),
   Keyword Planner (ad hoc). Add these, all free:
   - **Search Console Generative AI report** (AI Overviews and AI Mode clicks/impressions): take the
     first baseline for both hosts; this is 13.1, now done here, not parked. Shaun (UI), CC notes the numbers.
   - **Bing Keyword Research** (Bing Webmaster Tools): volumes and trends for the Tier 17.4 shortlist
     and the next Abitur/MSA topics, beside Keyword Planner ranges.
   - **Google Trends:** check the peak month of "Abitur Englisch", "MSA Englisch" and the top
     `themen/` grammar queries (Germany, 5 years), so pages and blog posts go live before the peak.
   - **PageSpeed Insights:** run `activities.html` and the 3 top-clicked pages per host by hand (the
     API was rate-limited, 29.7); read the real-user section first.
   - **Rich Results Test:** run the top 10 pages by clicks (both hosts) once; so far only 1966 has
     been tested. Note which rich results each page gets.
   Rhythm: Search Console monthly is enough at this site's size (126 Google clicks per 28 days).

### Tier 27 — Blog keyword loop follow-ups, run of 2026-11-25 · Shaun + CC
From the weekly blog-keyword-drafts run of 2026-11-25 (report in Shaun's local
`blog-loop/reports/2026-11-25-drafts.md`, outside the repo). Snapshot: Search Console, 90 days to
2026-11-25: 915 queries, 16 clicks, 5,295 impressions. Nothing was drafted: four WordPress drafts
(2977, 2974, 2849, 2560) wait for Shaun, so the loop's new-post limit was 0. The 2032 refresh and
"esg terminology" stay under Tier 23.1 and 23.4.

1. ✅ **"Past progressive" queries are rising fast** (refresh live since 5 Dec, curl 12-24).
   "past progressive" 63 → 89 impressions (pos 47.7), "past progressive examples" 66 → 81 (40.8),
   "past progressive tense" 20 → 31 (41.1) in a week; "past continuous" holds at 28 / 17.7. Look up
   which page ranks (`query=!<q>&breakdown=page`) before choosing between a refresh and a new post
   that links to the exercise.
   **Lookup 2026-12-01 (PR #476):** no "past progressive" row in docs/. The closest data is 28 days to
   2026-11-21 (`gsc-review-2026-11-24-per-page.md`, PR #432): "past continuous" (24 impr, pos 18.4, 1 click)
   lands on `/using-past-progressive/` (page: 403 impr, 1 click, 0.2%, pos 31.2). That page is the only
   one for the term (live check: 200). Right page: yes. Next step: **refresh, not a new post**: lead the
   title with "Past Continuous" and link `themen/past-progressive.html`, as proposed in
   `wp-pending-edits-2026-12-05-per-page.md`. WordPress edit, Shaun's OK first (rule 7). The 89-impr figure
   above is from the loop report outside the repo, so it is not checked here.
2. ✅ **Seasonal post "Learn English in the new year" (learners)**, published 2026-12-17 (post 3122). It has been due
   since 2026-11-05, with a target publish date of 2026-12-11 (peak 1 Jan). It gets the next free
   slot, which needs Shaun to publish or decline some of the four waiting drafts. After about
   2026-12-21 it would land too late; move it to next season then.
3. ✅ **Re-measure the loop's refreshes · CC, monthly blog-keyword-review.** "business verbs" (965) from
   2026-12-04, "english for real estate" (1506) from 2026-12-09, "false friends german english"
   (1036) from 2026-12-18. Baselines are in `blog-loop/posts.json`.
   **Done in the 18 Dec blog keyword review (recorded 2026-12-21, PR #568): 965 won and held page 1; 1506 and 1036 had no effect.**
4. **Email cluster: which page ranks for "bad email examples" (56 impr, pos 17.7, rising)?** Also
   "example of a poorly written business email" (30, 26.4). The good-vs-bad pages rank 5–8 for the
   "good vs bad" queries. Look up the ranking page before any change; 1167 is frozen until
   2026-12-05 (Tier 12.3). CC.
   **Lookup 2026-12-01 (PR #476):** docs/ shows "bad email examples" (31 impr, pos 11.8) on
   `/good-vs-bad-when-writing-emails-in-english/` (1167; page: 610 impr, 16 clicks, 2.6%, pos 8.3; 28 days to
   2026-11-21, `gsc-review-2026-11-24-per-page.md`, PR #432). The 56 impr / pos 17.7 above is from the weekly
   snapshot, not in docs/, so the windows differ. Right page: yes, its bad-vs-good rewrites match the intent.
   Next step: **refresh 1167 after 12-05, no new post**: first H2 "Bad email examples", as proposed in
   `wp-pending-edits-2026-12-05-per-page.md`. Live title already matches that proposal ("Good vs Bad Email
   Examples: Poorly Written Emails Fixed", checked 2026-12-01): **Checked live 2026-12-23:** the first H2 is applied ("Bad email examples: 5 signs of a poorly written email"); the title was not re-compared. Done.

### Tier 28 — Google's AI attribution page and the November core update (2026-11-29) · Shaun + CC
Two outside social posts, fact-checked against primary sources. Google's page "Attribution and
factuality in Search generative AI features" (updated 2026-11-24) says AI Overviews/Mode cite the
pages that support ("corroborate") the answer, and gives four tips: be included in generative AI
features in Search Console, show clear sourcing and author/site background, "avoid changing a
page's date unless the content has substantially changed", and watch the Generative AI report. It
says nothing about schema; Ahrefs' 1,885-page test found schema didn't move citations (pages
already cited) and AI fetchers read only visible HTML. Core update: 2026-11-10 → 11-24, December
update announced. Social posts are not a ranking signal; Google's core-update page does not
advise deleting pages (and rule 9 forbids it).

1. ✅ **Search Console AI inclusion setting · done by Shaun (marked done on the dashboard 2026-12-03; ticked 2026-12-06, PR #510).** Settings on `sc-domain:englishonline.training`
   and the activities property: confirm "included in generative AI features". Defaults differ by source.
2. **Visible author line on exercise pages · done 2026-12-02 (PR #485), Shaun OK'd.** Built in the `exercise.js` footer: "By Shaun Trezise, English teacher in Berlin" linked to /about/; timed tests don't load `exercise.js`, so none there. Original plan: JSON-LD already carries
   `author` (#shaun) and `publisher`, but AI reads visible HTML: add a one-line "Written by Shaun,
   English teacher" linking to an About page, via the shared chrome in `exercise.js`, not per page.
3. **Dates only move on substantial change · done 2026-11-29.** Activities site: `build-lastmod.js`
   already re-dates only on a content-hash change. Blog: rule added to the `blog-keyword-drafts`
   task's refresh step (light refresh = no "Updated" date). Any new WordPress refresh follows it.
4. ✅ **Core update read-out · done 2026-12-11 (PR #529): `docs/core-update-readout-2026-12.md`.** CC, 2026-12-02. Pre-read (GSC, 12–25 Nov vs 27 Oct–9 Nov): clicks
   66 → 72, impressions 3,343 → 4,385, position 13.6 → 16.2, CTR 2.0% → 1.6%. Redo page by page
   after the one-week wait: which pages lost position, where new impressions come from. Rewrite
   (intent, answer above the fold) only pages that clearly lost; never delete. Finish before the
   December update. Also log AI-feature impressions as the Tier 10.7 baseline.
5. **Measure AI visibility on the AI report, not clicks.** It shows impressions only (no clicks or
   queries); fixing URLs that collect AI impressions (Tier 24) is the cheapest win.

### Tier 29 — November 2026 website report (2026-12-01) · Shaun + CC
From the Nov 2026 website report. Every live WordPress edit needs Shaun's OK (rule 7); redirecting or
removing a page follows rule 9 (≥ 600 words or a click in 90 days: only if Shaun names the page).
1167 and 2032 sit inside the freeze to 2026-12-05 (Tier 12.3); check any page ID against it first.

1. **Zusammenfassung post (2032): 1,644 impressions, CTR 0.5%, position 11.3 · CC drafts.** Rewrite
   title and meta description. Same page as P1 #6 and Tier 23.1: do it in that rewrite, after 12-05.
2. **Good vs bad emails (1167): six new Ahrefs keywords at positions 4–9 · CC drafts.** "bad email",
   "bad email examples for students", "example of a bad email", "bad email examples pdf" and two more.
   Add a downloadable "bad email examples" PDF (keep it a separate file, not a rewrite of the page) and
   use the phrases in H2s and the FAQ. Frozen to 12-05. Ties to Tier 27.4 and the P3 worksheet idea.
   **2026-12-06: PDF ready for upload (PR #514).** `docs/wp-downloads/bad-email-examples.pdf` (5 pages, black on
   white; source `bad-email-examples.html`). Shaun uploads it to WordPress and adds the link, H2s and FAQ to 1167
   himself; nothing was edited live. ✅ PDF, H2s and FAQ live 2026-12-18 (curl 12-24). Note: 1167 is a *page*, not a post, and already ranks 8.5 for the head terms.
3. **Low-CTR pages at positions 5–10 · CC drafts.** Rewrite title and meta description for
   `mediation-englisch-abitur-verstehen` (613 impr, 1.0%), `abitur-englisch-2027-aenderungen` (581, 1.4%;
   this is post 2520, P1 #6), `afb-123-explained` (402, 1.2%), `englisch-aufsatz-fehler-vermeiden`
   (202, 1.0%). Check the live page and the 12-05 freeze for each.
   **2026-12-18: all four done.** 2559, 2520 and 2536 live since 2026-12-05; 2489 applied 2026-12-18 with Shaun's OK. Its title and
   meta draft, with the rule 8 line, are in `docs/wp-pending-edits-2026-12-18-tier-29-3.md`. Re-measure the
   three done pages after 2027-01-03.
4. **Old 2023 posts, impressions but no clicks · Shaun picks update or redirect.**
   `/willkommen/vor-und-nachteile-des-online-englischlernens…` (193 impr, pos 5.6) and
   `/welcome/blog-posts/pros-cons…` (147, pos 9.7). Overlaps P2 #20 and Tier 24.2 (the `/wilkommen/`
   404). Rule 9 applies: no delete without a named page.
   **2026-12-06: Shaun chose UPDATE; drafts ready for review (PR #514).** Both in `docs/wp-drafts/`. Findings:
   the German page (ID 860) is a **draft, so its URL 404s today**: the update also needs a publish. The English
   one is page 842 (live, SEO title and meta already changed 2026-12-05) and overlaps post 1214, so the draft gives it
   a different job (the decision). Nothing applied live; each needs Shaun's OK.
   ✅ Both live 2026-12-18 (curl 12-24: 860 and 842 return 200).
5. **Possible duplicate URLs in Search Console · CC checked 2026-12-04 (PR #508), nothing to change.**
   All three `-2` / bare URLs already return **301 to the dated post** (WordPress's own redirect), and each
   dated post has a self canonical, no noindex and status 200. No 301 or canonical edit is needed.

   | Search Console URL | 301 target (live post) | Post ID | Words |
   |---|---|---|---|
   | `/mediation-englisch-abitur-verstehen-2/` (bare slug too) | `/2026/11/11/mediation-englisch-abitur-verstehen/` | 2559 | 627 |
   | `/abitur-task-decoding-warm-up/` | `/2026/10/30/abitur-task-decoding-warm-up/` | 2379 | 479 |
   | `/interrupt-politely-english-meetings/` | `/2026/11/17/interrupt-politely-english-meetings/` | 2563 | 470 |

   The `-2` forms of the other two return 404, so Search Console saw them only as old signals; the dated
   URL is the only live one. Recommendation: leave as is (a 301 exists; adding a plugin redirect
   duplicates it). Rule 9 is moot: no page is removed. Recheck in Search Console in ~2 weeks; if the
   `-2` URL still shows as "Duplicate, Google chose different canonical", that is the redirect being
   processed, not a fault.
6. ✅ **404s · closed (2026-12-06, PR #510).** `/book-a-lesson/` (from Bing) and `/welcome/book-a-lesson/`
   (from Facebook): curl 2026-12-06 returns 200 for both (the second lands on `/book-a-lesson/`); no redirect needed.
7. **Activities site, Ahrefs Site Audit of 27 Nov · CC checked 2026-12-04 (PR #508).**
   - **Slow page:** not confirmed. PageSpeed Insights was rate-limited (no API key) and Ahrefs has 0
     units. Timing from here: `activities.html` is the heaviest page (230 KB, 0.37 s, no images),
     the next is 89 KB; no page is slow server-side. Best guess is `activities.html` (largest DOM).
     Next step: open it in PageSpeed Insights by hand, or set `PAGESPEED_API_KEY`. Fix candidate:
     split the card grid or lazy-render below-the-fold cards.
   - **IndexNow, 47 pages not sent:** the workflow works (`rebuild-indices.yml`, HTTP 200 on every
     recent push). It skips by design when a push changes more than 50 pages
     (`MAX_CHANGED_PAGES`, `indexnow-submit.js`), and on 2026-11-30 a push changed 291 pages and was
     skipped. That is the likely source of the 47. No bug, no repo change. Optional: Shaun OKs
     a one-off `node scripts/indexnow-submit.js --all` (Bing/Yandex only, not Google).
   - **291 pages in more than one sitemap:** by design. `sitemap.xml` (297 URLs, flat) and the five
     per-section children (`build-sitemap-index.js`, 297 URLs in total) hold the same pages; eight
     scripts read the flat file, so it stays. `robots.txt` points only at `sitemap-index.xml`. The
     overlap exists only if `sitemap.xml` is also submitted in Search Console or found by Ahrefs.
     Fix, no repo change: remove `sitemap.xml` from Search Console's sitemap list (Shaun). Do not
     touch the aggregates on a branch (Known traps). ✅ `sitemap.xml` removed from Search Console 2026-12-20 (sitemap list checked 12-24).
   - **Orphan page:** every sitemap page has an inbound link. Only the two `class-page` entries in
     `data/noindex.json`, `year-7-class-wall.html` and `hansapark-ride-checklist.html`, have none, and
     both are noindex, so intended (class-only, shared by link). The 15 `test` pages are linked only
     from `teacher-tests.html`, also intended (rule: unlisted).
   - **Page that became noindex:** the only addition since 2026-11-20 is `10c-canada-vocab-test-print.html`
     (group `test`, #454, 2026-11-27): intended, a paper-test companion that should stay unlisted.

### Tier 30 — Blog keyword loop follow-ups, run of 2026-12-16 · Shaun + CC
From the weekly blog-keyword-drafts run of 2026-12-16 (report in Shaun's local
`blog-loop/reports/2026-12-16-drafts.md`, outside the repo). Snapshot: Search Console, 90 days to
2026-12-16: 1,000 queries, 44 clicks, 7,227 impressions. Each item is also a row on the coordinator dashboard.

1. ✅ **German online-vs-Präsenz page (860) returns 404 while it ranks · Shaun, urgent.** **Done, checked live 2026-12-21 (PR #568): the `/willkommen/` slug returns 200.** "was ist besser zum
   englischlernen: online oder präsenzkurse?" has 141 impressions at position 5.0 and 0 clicks, almost all on
   `/willkommen/vor-und-nachteile-des-online-englischlernens-im-vergleich-zum-traditionellen-unterricht/`
   (404 by curl, 2026-12-16). Page 860 is a WordPress draft. The update is ready
   (`docs/wp-drafts/vor-und-nachteile-online-englischlernen-de-2026-12.md`, Tier 29.4); publishing it at the same
   URL needs Shaun's OK. Dashboard `lp-860-404`.
2. ✅ **Post 2562 refresh for "azubis englisch" (16 impr, pos 10.8) · Shaun OKs, CC applies.** Draft and fact-check in the
   loop's `reports/2026-12-16-refresh-2562-draft.html`: nothing lost. Adds stand-up phrases, a KMK-Fremdsprachenzertifikat
   section and a curriculum note, with sources from the Hessen, Rheinland-Pfalz, NRW and Bavaria documents. Also a link to
   `/it-english/`, and a new title, SEO title and meta. Substantial refresh: an Updated date is allowed, the publish date stays.
   **Done, checked live 2026-12-21 (PR #568): post 2562 has the KMK-Fremdsprachenzertifikat and Hessen sections.**
   Dashboard `lp-blog-2562-refresh`.
3. **Seasonal teacher lessons work · Shaun decides.** The Advent lesson (2982) is the site's top page: 131 clicks
   from 822 impressions, 16 Nov to 14 Dec. Proposed: a Valentine's Day lesson (go live by ~24 Jan), then Easter.
   There is no demand data yet. If yes, add both to the loop's `seasonal.md`. Dashboard `lp-valentine-lesson`.
   ✅ Valentine's post 3221 scheduled 23 Jan; Easter lesson is in `seasonal.md` (due mid-Jan), checked 2026-12-24.
4. ✅ **Post 2921 goes live on 9 Jan with "(2026)" in its title.** Fixed: no year in the title, SEO title says 2027 (checked 2026-12-24).
5. ✅ **Post 2048 says "11 interaktive Übungen"; the IT hub has 12 · Shaun OKs.** A one-word live edit.
   Dashboard `lp-2048-count`. **Done, checked live 2026-12-21 (PR #568): post 2048 says "12 interaktive Übungen".**
6. **Seasonal calendar:** the performance-review and December out-of-office posts missed 2026. Both moved to 2027 in
   `seasonal.md`.

### Tier 31 — Brave Search URL submissions (2026-12-05) · Shaun + CC

Brave runs its own index (not Google's or Bing's). Claude's web search reportedly uses it (TechCrunch,
2025-03-21; not confirmed by Anthropic), and many other AI tools use its API. Our referrals come from
ChatGPT (Bing index) but not Claude, so getting pages into Brave is the lever. Brave has **no webmaster
console**: no sitemap upload, no click data. The form at `https://search.brave.com/submit-url` (needs
JavaScript, one URL at a time) only asks the crawler to visit; it does not promise indexing.
`robots.txt` already allows all crawlers.

1. **Batch 1 · done 2026-12-05 (Shaun):** `englishonline.training/`, `activities.englishonline.training/`,
   `/themen/`, `/abitur-activities.html`, `/grammar-activities.html`.
2. ✅ **Batch 2 · submitted by Shaun 2026-12-22** (per dashboard). ~~Ready for Shaun to submit (listed 2026-12-21, PR #567; due was ~2026-12-19).** Shaun submits
   these himself at `https://search.brave.com/submit-url`; CC does not submit. Nine URLs, all 200, no
   `noindex` on the page (checked with curl 2026-12-21):
   - `https://activities.englishonline.training/themen/linking-words.html` (617 Bing AI citations, Tier 21 data)
   - `https://activities.englishonline.training/themen/simple-past.html` (513)
   - `https://activities.englishonline.training/themen/passiv.html` (504)
   - `https://activities.englishonline.training/themen/present-perfect.html` (162)
   - `https://activities.englishonline.training/themen/future-tenses.html` (108)
   - `https://englishonline.training/business-english/`
   - `https://activities.englishonline.training/esl-grammar-activities.html`
   - `https://activities.englishonline.training/ielts-activities.html`
   - `https://activities.englishonline.training/business-activities.html`

   Not listed: the `gr-*` grammar pages and the `abitur-pack` guides in `data/noindex.json` (noindexed on
   purpose, the low-value set is from PR #566); the top Abitur guides on the main site were not picked because
   the repo does not list them and their WordPress URLs were not checked. The `themen/` pages are in the
   10.7 title test: submitting them does not change the test's control, but note it if the batch-2 AI
   export moves.~~ Indexable pages only (skip anything in `data/noindex.json`).
3. **Check:** search `site:activities.englishonline.training` and `site:englishonline.training` on
   search.brave.com before each batch; note the counts here. Stop submitting once the hubs show up, and
   let the crawler follow internal links.
   - **2026-12-21 (CC, plain fetch):** Brave returned a CAPTCHA/"Verify" page to a non-browser request, so no
     counts were taken. Shaun records the `site:` counts for both hosts by hand (leave 31.3 to him).
   - ✅ **2026-12-22** (per dashboard): Brave `site:` shows no total; both hosts fill page 1 and beyond.

### Tier 32 — Google AI Mode advice on activities indexing (2026-12-11) · Shaun decides
Three Google AI Mode answers compared with this file and the repo. Already covered: links from the main
site (19.2), outside links (19.3, 25.3), search-shaped titles (17b), `lang="de"` on `themen/`, MSA and
Abitur pages, valid JSON-LD (387 blocks parse) and `LearningResource` on exercise pages. Not adopted:
merging pages (rule 9), textbook names in copy (rule 4), German on class pages (Language rule), `Quiz`
schema. Its "sitemap image bug" and "JS-only content" claims are false here (pillar pages carry
1,000–2,800 words of static text).
1. **German activities homepage · Shaun, with the homepage split (P3, 8 A4).** `index.html` is
   `lang="en"`, `og:locale="en_GB"`, English H1; only the title adds "Englisch Übungen Klasse 7–10".
   Option: `lang="de"`, German title, H1, meta and intro (e.g. "Kostenlose Englisch-Übungen für Klasse
   7–10, MSA & Abitur"), since the German-school queries are its audience. Decide together with
   `docs/homepage-roles-proposal.md`; rule 8 list first.

### Tier 33 — Blog keyword loop follow-ups, run of 2026-12-30 · Shaun + CC
From the weekly blog-keyword-drafts run of 2026-12-30 (report in Shaun's local
`blog-loop/reports/2026-12-30-drafts.md`, outside the repo). Snapshot: Search Console, 29 Sep to 28 Dec 2026:
1,000 queries, 43 clicks, 7,955 impressions. Nothing was drafted: every query with 15+ impressions at position 8–40
already leads to one of our pages, and each was edited in the last six weeks, has too few impressions, or is
handled elsewhere.

1. **Google still has page 860 (German online vs Präsenz) stored as a 404 · fix applied, CC re-checks 6 Jan.** URL inspection 2026-12-30:
   "Not found (404)", last crawled 2026-11-30, before the page was republished on 12-18 (Tier 30.1). Live check the same
   day: 200, not noindexed, in the sitemap. No impressions since 11-29; before that its main question had about 140 in
   90 days at position 5. Fix: Request indexing in Search Console, plus one link from page 929 ("Wie kann ich Englisch
   lernen?"). None of the 7 likeliest pages checked links to it. The link is a live edit (rule 7). Dashboard `lp-860-reindex`.
   ✅ **Done 2026-12-30 (Shaun OK):** indexing requested; link live on 929 (revision before: 3224, after: 3354). Open: check
   that Google has indexed it, at the 6 Jan loop run.
2. **Post 2562: Google has not crawled the 12-18 refresh** (last crawl 12-08; the page is indexed). Count the
   six-week measurement from the next crawl, not from 12-18. CC, monthly review. Dashboard `lp-860-reindex`.
3. **"professional english for real estate agents" is rising (61 → 77 impressions, position 54.7) · Shaun, 18 Jan.**
   Two pages show for it (1–28 Dec): 1506 (27 impressions, position 58) and 1342, "Using English as a property manager"
   (4, position 20). Choose one page for this intent before any rewrite. Dashboard `lp-real-estate-intent`.
4. **Next refresh candidates · CC, loop.** Past progressive (1097) from 16 Jan: "past progressive examples" is at
   27.8 over 28 days against 35.3 over 90. Then 2032 from 29 Jan for the "Zeitform" questions (48 impressions in
   28 days, positions 9–12).

### Tier 34 — Keyword targets after the January Ahrefs alert (2027-01-01) · Shaun + CC
Source: Ahrefs "new keywords" email, 1 Jan 2027 (Germany): 3 keywords, all post 2032, volumes 50, 0 and 0. Checked
against `docs/gsc-data/2026-12-06/`, the Bing export, the WordPress post list and five web searches for who ranks.

**What the alert misses.** In the 28 days to 4 Dec, post 2032 had 1,800 Google impressions and 7 clicks at position 11.1.
Ahrefs volume understates demand here; position is the limit. Use Search Console to judge pages we already have.

**Limits.** No fresh volumes: the Ahrefs plan blocks keyword data, and its free tool repeated its human check. The
volumes below are from Shaun's Oct 2026 lookup, which gives only "over 100" or "under 100". The web searches are not
Google's own order, so check Google before drafting.

1. **"Sprachniveau Englisch Abitur" · CC drafts, Shaun OKs (P1 #26).** Results are mostly single university pages, each
   with its own rule, plus Cambridge and Studyflix; no clear guide seen. Content: which level (GK and LK), where it
   stands on the certificate, why universities ask for different proof. Link `level-test.html`. Quote primary sources
   (KMK, Land, university) for every level or points claim. CEFR wording: the certificates section of `CLAUDE.md`.
   Money page (rule 11): proposed Payhip Kommentar-Training (`payhip.com/b/wXjUl`), Shaun confirms. This topic was
   planned as a LinkedIn article in Oct 2026: publish it on our site first.
2. **"Englisch Abitur 2027" + state · one test page (P2 #27).** Post 2520 (Berlin and Brandenburg) had 454 impressions,
   4 clicks, position 6.7 in the same 28 days. Check first whether searchers want past papers; if so, drop the idea.
   One page only, no set of near-copies. Money page named before the draft.
3. **St Patrick's Day lesson · CC drafts, Shaun OKs (P2 #28).** The Advent lesson (2982) had 103 clicks from 570
   impressions to 4 Dec, the most of any page. British Council, Twinkl and onestopenglish rank for this one, so
   build it on one original class activity. Valentine's (3221) is scheduled; Easter is due 10 Jan (Tier 33).
4. **Post 2032 (Summary): measure only on 29 Jan.** The answers for "Zeitform", "Inhaltsangabe" and a sample summary went
   live in December, after the export above. Post 2974 (Einleitungssatz) follows on 12 Jan: link the two, and check
   that they don't compete.

**Publishing slots (rule 12).** January and the week of 1 Feb are full; 15 posts are scheduled to 23 Feb. The first week with
two free slots is 8–14 Feb. To go earlier, Shaun moves a scheduled post.

**Not adopted.** "business english skills", "englisch lernen online", "simple past": average position 54 to 77, domain
rating 3.2. New guides for "Bildbeschreibung Englisch" and "Charakterisierung Englisch": Studyflix, StudySmarter and
Knowunity hold the top results.
