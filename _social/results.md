# Social results

What each week's posts brought, from the GA4 "Social campaigns" report (sessions by `utm_source` and
`utm_campaign`). The weekly run appends one short section and uses it to pick the next posts.
Credits and token events go here too.

## Lessons

One line each, from posts Shaun deleted or rewrote before merging. Follow all of them.

- 2026-11-24: business-English pages (e.g. useful phrases for business emails) suit LinkedIn as well as Facebook: LinkedIn is for professionals too, not only teachers.
- 2026-12-07: German blog posts can go on Facebook, X and XING, in German (Shaun, on PR #519). Don't skip a week's German posts for being German.
- 2026-12-22: no German on LinkedIn, and more posts there about general teaching issues, fewer about German exams, plus how he plans lessons for inclusion: dyslexia/LRS, audio (Shaun, after the 90-day LinkedIn export: German posts median 23 impressions, English 37).

## 2026-11-24 — setup

- Test posts sent: Facebook (London slang), LinkedIn (Abitur packs), X (articles). Sent before UTM
  tagging, so no campaign data.
- X credits topped up 2026-11-24 (Shaun). LinkedIn token set 2026-11-24 (expires about 2027-01-23).
- GA4: the activities site sends data from 2026-11-24 (stream "activities", G-433XX61W7J, in the
  englishonline.training property). Before that, clicks to exercise pages were not tracked at all.
  The "Social campaigns" email (Mondays 07:00, last 28 days by Session campaign) covers both sites.
  Only visitors who accept the cookie banner are counted, so numbers undercount.

## 2026-11-30 — week 1 (posts of 24–27 Nov)

- All 8 posts went out (posted.json). No GA4 "Social campaigns" email found yet, so no campaign data.
- No new lessons: PR #444's one edit (business emails on LinkedIn too) is already the first lesson.
- From 2026-11-29 ~11:40 UTC every "Social media posts" and "Rebuild indices" run fails at checkout
  ("could not read Username"): `ADMIN_PAT` (set 2026-10-30) has most likely expired. No posts go out
  until it is renewed.

## 2026-12-07 — week 2 (posts of 1–7 Dec)

- All posts of 1–4 Dec went out (posted.json); the two for 7 Dec are timed for later today. Workflow
  runs green again since `ADMIN_PAT` was renewed on 2026-11-30.
- Still no GA4 "Social campaigns" email in Gmail, so no campaign data and no mix change.
- No new lessons: PR #460 was merged without edits.
- X posts since the 2026-11-24 top-up: 4 sent, 2 more planned this week.

## 2026-12-14: first "Social campaigns" report (16 Nov to 13 Dec)

- Sessions by campaign: (direct) 379, (organic) 187, (ai-assistant) 121, (referral) 86, (not set) 5,
  tag-test 1, website 1. Key events 0.
- No row for any post campaign, although `posted.json` shows posts going out from 24 Nov to 11 Dec.
  Cause not checked. Until it is, this gives no basis for a mix change.
- The report is split by Session campaign only, with no `utm_source` column.
- The email arrived about 12:29 Berlin time on Monday 14 Dec, not 07:00, so a morning run won't see
  that week's report yet: use the latest one in Gmail (`newer_than:8d`).

## 2026-12-14 — week 3 (posts of 8–14 Dec)

- All posts of 8–11 Dec went out (posted.json); the Abitur Lernplan Facebook post of 14 Dec went out at 17:30.
  Workflow runs green; the Make scenario had no errors.
- No new lessons: PR #519's edits (German blog posts on X and Facebook) are already the 2026-12-07 lesson.
- Shaun (2026-12-14): wait for more weeks of GA4 data before investigating social tracking or changing the mix.
- (Restored 2026-12-21: this section was in PR #544 but dropped when that PR merged `main`.)

## 2026-12-21 — week 4 (posts of 15–21 Dec)

- All posts of 15–18 Dec went out (posted.json); today's Abitur summary Facebook post is timed for 17:30.
  Workflow runs green; Make scenario 8779277 has no errors since 14 Dec.
- No new "Social campaigns" email yet this week (last one 14 Dec, arrives about 12:30 on Mondays), so no
  new campaign data and, as Shaun asked, no mix change.
- No new lessons: PR #544 was merged without edits to the posts.
- X posts since the 2026-11-24 top-up: 8 sent, 2 more planned this week (10).
- Christmas week: no posts on 24 and 25 Dec; the week's 7 posts are on 22, 23 and 28 Dec.

## 2026-12-21: "Social campaigns" report (23 Nov to 20 Dec)

- Sessions by campaign: (direct) 434, (organic) 183, (ai-assistant) 148, (referral) 101, (not set) 6,
  tag-test 1, website 1. Key events 2, all (direct).
- Still no row for any post campaign, although 4 weeks of posts went out (posted.json) and
  `scripts/social-post.js` adds `utm_campaign` to every link to our own sites. Four weeks of zero means
  either the posts bring almost no visits, or the tagged visits are not counted (cookie banner, or the
  campaign is lost before GA4 loads). No mix change.

### Why no post campaigns show (checked 2026-12-21)

- Tagging works on our side: `social-post.js` adds the UTM tags for all three networks, and the GTM
  container (GA4 G-433XX61W7J) records the full URL once a visitor accepts the banner (the `tag-test` and
  `website` rows prove tagged visits are counted). The blog's GA4 (G-F3E7NK2FVQ) is also blocked until
  "statistics" consent.
- Jetpack Stats on the blog counts without cookies. 24 Nov to 20 Dec: Facebook sent 6 views, LinkedIn
  and X (t.co) 0. Jetpack does record UTM tags (35 views tagged `utm_source=chatgpt.com` in 90 days), but
  none tagged facebook, linkedin or x. So the few Facebook visits arrived without our tags.
- Likely reason (not yet confirmed): Facebook and LinkedIn link cards may open the page's `og:url`
  (the clean canonical URL) and not the tagged link. Test: click the link card on one of our Facebook
  posts and one LinkedIn post, and look at the address bar for `utm_campaign`.
- The activities site has no cookieless counter, so visits to exercise pages are only seen after consent.
- Conclusion so far: the posts bring very few visits (single figures a month to the blog), and GA4
  can't attribute them. Don't use GA4 campaign rows to pick posts until the test above is done.
- X credits (Shaun, 2026-12-21): $8.40 left after 8 posts at $0.20 each, about 42 posts or 21 weeks at
  two a week. Shaun keeps X on the API to see what it brings; no change to the plan.

## 2026-12-22: LinkedIn export (22 Sep to 20 Dec, from Shaun)

- 2,057 impressions, 984 members reached, 8 engagements, 8 new followers (none since 6 Nov), 545 in total.
  Impressions: October 915, November 665, 1 to 20 December 423. The export has no link clicks.
- Best: Before-After-Bridge 123, AFB 1-2-3 91, feedback from kids 88, Abitur operators cut 77, team emails
  too long 75. The nine scheduled posts since 24 Nov averaged about 28.
- Blog posts also appear on LinkedIn on their publish day (WordPress auto-sharing: Jetpack Social is connected to LinkedIn and Facebook). So don't
  schedule a LinkedIn post for a blog post that was just published: the 28 Dec New Year lesson post was
  swapped for AFB 1-2-3 (last on LinkedIn 6 Oct).

## 2026-12-28 — week 5 (posts of 22–28 Dec)

- All posts of 22 and 23 Dec went out (posted.json); the three for 28 Dec are timed for 12:00, 14:00 and 17:30 today.
  Workflow runs green; Make scenario 8779277 has no errors since 21 Dec.
- PR #561 was merged without edits. The later swap of the 28 Dec LinkedIn post (PR #569) is already noted under 2026-12-22.
- The next "Social campaigns" email had not arrived by the time of this run (last one 21 Dec), so no new data and no mix change.
- WordPress also shares new blog posts to Facebook, so this week's Facebook posts link exercise pages and the
  new German Abitur post goes on X.
- X posts since the 2026-11-24 top-up: 9 sent, 1 due today, 2 planned this week (12).
- No posts on 31 Dec and 1 Jan; the week's 7 posts are on 29 and 30 Dec and 4 Jan.

## 2026-12-30: formats and times changed (Shaun)

- Why: every post so far was text plus a link, and LinkedIn got 8 engagements from 2,057 impressions in 90 days.
- Now: one slide deck a week (Facebook and LinkedIn), one text-only post, four link posts. Posts go out at 15:00 to
  17:00, when Shaun can answer. Main goal: learners using the site.
- First deck: `formal-or-friendly` (Facebook 6 Jan, LinkedIn 7 Jan). Slide posts carry the tagged link in
  the text, not in a card, so they also test the `og:url` theory of 2026-12-21.
- Review in mid-February: slides then have at least 4 posts on Facebook. Text-only posts need longer.
