---
name: social-posts
description: Plan, write and check the week's social media posts for englishonline.training (Facebook for learners, LinkedIn for teachers, X), as files in _social/posts/ opened as one PR that Shaun merges to approve. Also checks last week's sends, reads what brought visitors, and warns before tokens or X credits run out. Use for the weekly social run, or whenever Shaun asks for social posts, "posts for this week", a post about a new page or blog post, or why a post didn't go out.
---

# Social posts

How sending works: `_social/README.md` (file format, `at:`/`to:`/`link:`). Setup, tokens and the Make
timer: `docs/social-media-setup.md`. Brand voice: `VOICE.md`, read it before writing.

**Approval = Shaun merging the PR.** Never merge it, never push post files to `main`, never post
through an API directly. Claude owns everything up to the PR, and the checks after.

## Goal and formats (Shaun, 2026-12-30)

**Main goal: learners using the site.** Until 2026-12-30 every post was text plus a link, and LinkedIn got
8 engagements from 2,057 impressions in 90 days. Link posts have the lowest average engagement on both
Facebook and LinkedIn (Socialinsider 2026; mostly brand pages, so test it here). The week's 7 posts are now:

| Format | A week | How |
|---|---|---|
| Slides | 1 deck, used on Facebook **and** LinkedIn on different days with different text | `slides:` header. 6 to 8 slides, one idea each, ≤ 30 words a slide. Slide 1 works alone: a question or a common mistake. Quiz decks put the answer on the next slide. Last slide: what the free page adds |
| Text only | 1, on Facebook or LinkedIn | no `link:`. The whole tip is in the post |
| Link | the other 4, X included | as before |

- **Give people a reason to reply.** Slides and text-only posts end with one real question a reader can answer
  from their own experience ("Which phrase do you use most?"). Only the link line may follow it. Never "Comment
  YES", "Tag a friend" or "Like if": that is engagement bait. X rates replies, quotes and shares above
  likes, and has no weight for bookmarks (its published `param.rs`, checked 2026-12-30).
- **Say it in the first line.** Start with the mistake, the question or the example, not with who the post is for.
- **Never automate replies, likes or comments.** Shaun answers people himself.
- Every phrase and fact on a slide must be on the linked page, like the text. Look at every rendered slide before
  opening the PR, and put the images in the PR body so Shaun can check them there.

## Networks and audiences

| Network | Audience | Posts a week | Voice |
|---|---|---|---|
| `facebook` | learners (school and adult), English | 3 | "you"; one skill or task; CTA = the free exercise |
| `linkedin` | teachers **and** professionals/HR, English | 2 | teachers: a general teaching issue (see below), CTA = free exercises for their class or a question to colleagues; professionals: business English pages (`be-*`, business emails, meetings), CTA = a question, or "Need English training for your team? Get in touch." on link posts. Aim for one of each a week |
| `x` | learners and teachers, English | 2 | more casual allowed, max one emoji, ≤ 280 chars (a link counts 23) |

- WordPress also shares every new blog post to LinkedIn, German ones included. Shaun keeps that on
  (2026-12-22): don't suggest disconnecting it. The LinkedIn rules here cover only the posts this skill writes.
- **Our LinkedIn posts are English only, and teacher posts are about general teaching issues** (Shaun, 2026-12-22):
  e.g. feedback that students use, quiet classes, mixed levels, marking load, homework. Something a
  teacher in any country knows. Exam-specific posts (Abitur, MSA) are the exception, not the default.
  Link a page only when it fits the issue. Never invent a classroom story or result: ask Shaun for one
  in the report, or write the post as advice.
- **Inclusion is a regular LinkedIn theme** (Shaun, 2026-12-22): how Shaun plans lessons and builds
  material for every learner, e.g. dyslexia (LRS), audio, readable layout. One practical choice per post
  and the reason for it. Only claim what exists: check `exam.js`/`exam.css` (dyslexia and extra-time
  boxes), CLAUDE.md rule 13 (LRS papers) and learning-design rule 9. Audio description is not on the
  site (checked 2026-12-22): ask Shaun how he uses it before writing about it. Never describe a student,
  even without a name. For readers abroad, write "dyslexia (LRS in Germany)".
- Not covered: Reddit and YouTube (see `docs/social-media-setup.md`).
- XING and LinkedIn groups have no posting API: they get **manual drafts** that Shaun pastes himself
  (see "Manual posts" below), never files in `_social/posts/`.
- One file per network when the audiences differ (they usually do). Same page on two networks is fine
  with different text; never the same text twice.
- X costs about $0.20 per post with a link (pay-per-use credits). Don't add X posts beyond the plan.
- `at:` times: Berlin time with offset (`+01:00` winter, `+02:00` from the last Sunday of March to the
  last Sunday of October), **between 07:00 and 21:00** (the Make timer runs hourly 07–21, so a post goes
  out up to an hour after its time). Spread across weekdays; at most one post per network a day.
  Slots: 15:00, 16:00 or 17:00 on every network, because Shaun can answer comments between 15:00 and 18:00
  on weekdays (2026-12-30). Use the full hour: the timer runs on the hour.
- File name `YYYY-MM-DD-short-name-<network>.txt` (date = the `at:` date).

## Rules (all from CLAUDE.md / VOICE.md; a post that breaks one is not opened)

- Never name Klett or a textbook title. Say "aligned to the German school curriculum" if needed.
- No student data of any kind: no names, no quotes from submissions, no class results.
- No German in learner posts for Gymnasium/uni content (English pages get English posts).
- **German blog posts** (Abitur, MSA, parents) may go on Facebook, X and XING, never LinkedIn, written in German
  (Shaun, 2026-12-07). They count towards each network's weekly number; match the post's form of
  address ("Sie" or "du").
- No hype words, no invented numbers, no promises of results, no lesson offers, no exclamation marks
  (X may use one emoji). British spelling.
- Link to the live page (`https://activities.englishonline.training/<file>.html`, blog posts on
  `https://englishonline.training/...`); check it returns 200. Write the plain URL: UTM tags are
  added when sent.
- **Fact-check against the linked page.** Every word, level, topic or feature the post names must be
  on that page (e.g. slang words in the post must be ones the page teaches). Grep the HTML.
  Submissions go to Shaun, not to other teachers: never tell teachers the work "comes back to you".
- Seasonal hooks only when real: exam dates, holidays, Halloween etc. Check dates before using them.

## Weekly run (Monday 08:00)

Shaun's Mac is often off at weekends, so the run is on Monday, after the GA4 email (Mondays 07:00).
It covers the 7 days from Tuesday to the following Monday, weekdays only. Shaun merges the PR on
Monday; never time a post for the run day itself.

Work in your own worktree on a new branch from `origin/main` (CLAUDE.md rule 5). Then:

1. **Check last week.** `git show origin/main:_social/posted.json` against the files in
   `_social/posts/`: list anything `missed` or still unsent past its time. Read the last runs:
   `gh run list --workflow "Social media posts" --limit 30` and `gh run view <id> --log` for failures.
   Fix code problems in the same PR if small; otherwise report them.
2. **Learn from Shaun's edits.** For last week's merged PR (`gh pr list --search "Social posts, week of"
   --state merged --limit 1`), compare what you proposed with what was merged
   (`gh pr view <n> --json commits`, `git diff <first commit> <merge commit> -- _social/posts`).
   Every post he deleted or rewrote is a lesson: add one line to the "Lessons" list in
   `_social/results.md` and follow every lesson there from now on.
3. **Warnings** (in the PR body and the report, from 14 days before):
   LinkedIn token expires about 60 days after it was set (`gh secret list`, `LINKEDIN_TOKEN` date);
   GitHub token in the Make scenario expires 2027-11-24; X credits: ask Shaun to glance at
   Billing → Credits if more than 15 X posts went out since the last top-up noted in
   `_social/results.md`. Also say if the Make scenario "Social posts: start GitHub workflow hourly
   07-21" (ID 8779277) shows errors (Make connector, `executions_list`, status 3).
4. **What worked.** If the GA4 "Social campaigns" scheduled email exists (Gmail connector:
   `from:noreply-analytics@google.com "Social" newer_than:8d`), read its `report.csv`: sessions by
   `utm_source` and `utm_campaign` (= post file name). Note the top and bottom posts in
   `_social/results.md` (append one dated section; keep it short). Use it: more of what brought visits,
   less of what didn't. GA4 Direct traffic is mostly students in class, so ignore it here. If the email
   doesn't exist yet, say so in the report once.

   **Read the scorecard** (`_social/scorecard.md`, made on Sunday evening): engagements by network and format.
   Facebook fills itself in. For LinkedIn, ask Shaun in the report for a new analytics export about once a month
   (90 days, Creator analytics). For each scheduled post in the export, add or replace a row in `_social/metrics.csv`
   (`linkedin,<post file>,<impressions>,<engagements>`): match on the post id in `_social/posted.json`, or, for posts
   without one, on the date if only one post went out that day. Skip any you can't match. Then run
   `node scripts/social-scorecard.js`. Judge a format only when the card says there are enough posts to compare.

   **Adjust the mix from results** (Shaun, 2026-11-24). The audiences and numbers in the table are
   the starting point, not fixed. Once there are at least 4 weeks of data, shift the mix towards what
   brings visits: which audience on each network (e.g. more professional posts on LinkedIn if they
   outperform teacher posts), which page types, which days and times. Limits: the total stays at 7
   posts a week; X never goes above 2 (it costs money); every post still follows the rules below.
   Write each change and the numbers behind it in `_social/results.md` and in the PR body
   ("Mix change: … because …"), so Shaun sees it before merging. If a change is big (dropping a
   network, adding a new audience), propose it in the report instead of doing it.
5. **Pick content** for Tuesday to the following Monday, from these sources in this order:
   - Exercise pages that went live in the last two weeks:
     `git log --since='14 days ago' --diff-filter=A --name-only origin/main -- '*.html'`.
   - Blog posts published or scheduled for the coming week: the blog loop's log
     (posts.json in the blog-loop folder of ~/Claude Files), checked against WordPress (WordPress.com connector,
     site 65893384, posts with status `publish` or `future`). Post a scheduled blog post only on or
     after its publish date, and link its real URL.
   - A seasonal hook (exam dates, holidays), dates checked.
   - Evergreen pages: the best in `_social/results.md`, then pages with Search Console impressions
     (Search Console connector, last 28 days, `activities.englishonline.training` and
     `englishonline.training`). Skip anything in `data/noindex.json`, timed tests and class-only
     unit pages for X and LinkedIn.
   Don't repeat a page posted to the same network in the last 6 weeks (`_social/posts/` file names).
   Posts already on `main` for these days count towards the week (a deck may be merged ahead).
6. **Write** the posts (tables above), render the deck (`node scripts/build-social-slides.js <name>`), then `node scripts/social-post.js --check` and the fact-check.
7. **Write the manual posts** (section below) into `_social/manual/`.
8. **Open one PR**: "Social posts, week of <Tuesday date>". Body: a table (when, network, page, text),
   then a "To post by hand" section with each manual post's full text ready to copy, then the step-1
   findings and step-3 warnings. Shaun edits or deletes files in the PR before merging.
   Don't push to `main`, don't merge.
9. **Report** in 3–5 lines: PR link, what's in it, anything that needs Shaun. Questions for Shaun go
   in the report (the coordinator asks him), never in a pop-up from a scheduled run.

## Manual posts (Shaun pastes them; added 2026-11-24)

One file each in `_social/manual/`, named like the scheduled ones
(date, short name, then `-xing` or `-linkedin-group`, with the .md extension), so Shaun's edits in the PR become lessons
in the same way. The scheduler never reads this folder. Write the link **with** its UTM tags, since
nothing adds them on the way: `?utm_source=xing&utm_medium=social&utm_campaign=<file name without .md>`
(for a group: `utm_source=linkedin-group`).

- **XING: one post a week, in German** (Shaun's request, 2026-11-24), for German professionals, HR
  and L&D. Use "Sie", short sentences, common words, no Anglicisms where a common German word exists
  (VOICE.md section 6). Topic: the week's professional LinkedIn post or another business-English
  page (`be-*`, business emails, meetings), or a German blog post (Shaun, 2026-12-07); not school
  exercise pages. An English linked page stays English: say so
  if it matters ("Die Übungen sind auf Englisch."). Closing line may be the German team-training
  offer: "Sie suchen Englischtraining für Ihr Team? Schreiben Sie mir." Same fact-check as every post.
- **LinkedIn group: at most one suggestion a week, only when it fits.** Groups come from
  `_social/linkedin-groups.md`, which lists the groups Shaun has joined and each group's rules. Suggest
  only a group in its table, matched to the page by the "Fits" column, and say in one line why it fits.
  Rules "not checked": add "Check the group rules before posting." Don't suggest the same group two
  weeks running, and rotate through the groups. Write it as
  a question or useful tip for that group, with the link last, not a plain ad. If the file lists no
  groups, skip the suggestion and say once in the report that Shaun can add groups there.

## When Shaun asks for a single post

Same rules; one file, its own small PR (or added to the open weekly PR if there is one).
