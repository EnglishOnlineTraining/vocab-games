# Draft: page 1997 `/it-english/`, "English for developers" section

Drafted 2026-12-18 from the coordinator item `lp-it-english-developers` (blog loop report 2026-12-09,
outside the repo). **Nothing here is live.** Applying it is a live WordPress write (rule 7): Shaun approves
it first. Read live 2026-12-18 with `context: "edit"`, no write. Live page last modified 2026-12-11 11:42.

**Page 1997 trap (Known traps):** never open it in the block editor. Apply through the API (`pages.update`)
with `content` read with `context: "edit"` in the same session, then read it back to verify.

- **URL (keep):** `/it-english/`
- **Type:** page, English, "you". Audience: developers and IT trainees, B1–B2.
- **Why:** Search Console, 2025-08-01 to 2026-12-04: "english for developers" 15 impressions, pos 29;
  "learn english for developers" 8 impressions, pos 39; 2026-11-07 to 12-04 adds "english for web developers"
  (3 impressions, pos 36). Bing: "free english for developers & it professionals" 2 impressions, pos 4.5.
  The page has no section or heading with the word "developers" today; only the SEO title and meta have it.
- **Commercial-intent tag (rule 11):** `/business-english/` (page 1965), linked from the new section.

## Rule 8: what the new version loses

**Nothing lost.** The new section is added between the two card rows and the separator above
"10 Units, a Writing Task and a Revision". No block is removed or changed. Both buttons, all six cards,
the Speak Tech English link, the `#contact` anchor and the Jetpack contact form stay. Title, SEO title and
meta are unchanged unless Shaun also picks the optional item C.

## A. New section (insert)

**Where:** after the second `<!-- /wp:columns -->` (the row that ends with the "Tech vocabulary" card),
before `<!-- wp:separator -->`.

```html
<!-- wp:heading {"anchor":"english-for-developers"} -->
<h2 id="english-for-developers" class="wp-block-heading">English for developers</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Developer English is mostly a few jobs: you talk about code, report on a sprint, ask a remote team for help, answer tickets and write short reports. Each exercise below trains one of these jobs with a real text from the workplace and the grammar that the text needs.</p>
<!-- /wp:paragraph -->

<!-- wp:list -->
<ul class="wp-block-list"><!-- wp:list-item -->
<li><strong>Talk about code and AI tools:</strong> <a href="https://activities.englishonline.training/it-ai-programming.html">Conventional and AI-assisted programming</a>. Compare two ways of working with relative clauses and contrast words such as <em>whereas</em> and <em>however</em>.</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li><strong>Report on a sprint:</strong> <a href="https://activities.englishonline.training/it-project-management.html">Data and project management</a>. A sprint review summary and the present perfect (<em>We have fixed the login bug.</em>).</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li><strong>Work with an international team:</strong> <a href="https://activities.englishonline.training/it-global-collaboration.html">Global collaboration</a>. Polite, indirect questions (<em>Could you tell me why you chose this approach?</em>).</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li><strong>Handle tickets:</strong> <a href="https://activities.englishonline.training/it-support.html">IT support and service requests</a>. One ticket from the first call to the fix, with polite questions and reported speech.</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li><strong>Write status emails and incident reports:</strong> <a href="https://activities.englishonline.training/it-writing-task.html">Writing task: texts the job produces</a>.</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li><strong>Explain a security problem:</strong> <a href="https://activities.englishonline.training/it-cybersecurity.html">Cybersecurity basics</a>. A phishing incident, conditionals and modal verbs.</li>
<!-- /wp:list-item --></ul>
<!-- /wp:list -->

<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Phrases you can copy</h3>
<!-- /wp:heading -->

<!-- wp:list -->
<ul class="wp-block-list"><!-- wp:list-item -->
<li><strong>Standup:</strong> <em>Yesterday I fixed the export bug. Today I'm working on the search page. I'm blocked until the API change is merged.</em></li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li><strong>Code review:</strong> <em>Looks good to me. One small point: could you add a test for an empty list?</em></li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li><strong>Pull request:</strong> <em>This PR adds a retry to the file upload. It fixes the timeout in issue 42. To test it, upload a file larger than 10 MB.</em></li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li><strong>Commit message:</strong> <em>Fix timeout in login form</em>. Use the imperative, as Git's own contributor guide asks ("make xyzzy do frotz", not "made" or "makes").</li>
<!-- /wp:list-item --></ul>
<!-- /wp:list -->

<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Two tips for German speakers</h3>
<!-- /wp:heading -->

<!-- wp:list -->
<ul class="wp-block-list"><!-- wp:list-item -->
<li><strong>actual ≠ aktuell.</strong> <em>Actual</em> means "tatsächlich". For "aktuell", say <em>current</em>: <em>the current version</em>, not <em>the actual version</em>.</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li><strong>since or for?</strong> Use <em>since</em> with a point in time and <em>for</em> with a length of time: <em>I have worked on this ticket since Monday</em> or <em>for two days</em>, never <em>since two days</em>.</li>
<!-- /wp:list-item --></ul>
<!-- /wp:list -->

<!-- wp:paragraph -->
<p>Start with the exercise for the job you do most this week. <a href="https://englishonline.training/business-english/">Need English training for your team? Get in touch.</a></p>
<!-- /wp:paragraph -->
```

About 330 words. Voice check (VOICE.md): British spelling, no emojis in the new copy, no exclamation marks,
no hype words, one CTA for professionals at the end. Learning-design rules do not apply (a WordPress landing
section, not learning material).

## B. Optional: two card labels that over-promise (Shaun decides)

The section above sits next to the existing cards, and two of them promise content their exercise does not have.
Not part of item A; apply only if Shaun picks it.

| Card | Links to | What the exercise is (its own meta) | Suggested label and text |
|---|---|---|---|
| 🐙 GitHub & issue tracking: "bug reports, pull request descriptions, and issue comments" | `it-support.html` | An IT support ticket from first call to resolution, polite questions, reported speech | **🎫 Tickets & support requests**: "Answering a support ticket from the first call to the fix, with polite questions and reported speech." |
| 🎤 Presentations & demos: "product demos, technical presentations, pitching" | `it-working-in-it.html` | Meeting the IT department, workplace vocabulary, present simple | **👋 Your first week in IT**: "Meeting the IT department: everyday workplace vocabulary and the present simple." |

Rule 8 for B: nothing lost; the links and layout stay, only the card text changes. Each card is a `wp:html` block:
change only the text inside its `<h3>` and `<p>`.

## C. Optional: meta description (Shaun decides)

**Old (152 chars):** Practical English for developers and IT professionals: 10 interactive B1–B2 exercises on documentation, GitHub, standups, clients and technical writing.

**New (140 chars):** Practical English for developers and IT professionals: 12 free B1–B2 exercises on tickets, sprint reviews, code, standups and status emails.

Why: no exercise covers GitHub; the page itself counts 10 units, a writing task and a revision (12).

## Fact check

| Item | Class | Note |
|---|---|---|
| Exercise topics and grammar in the list | Confirmed | Each page's own meta description; "whereas"/"however" (8 each) in `it-ai-programming.html`; "Could you tell me why you chose this approach?" in `it-global-collaboration.html`; "incident report" and "status email" in `it-writing-task.html`. |
| Git imperative mood | Confirmed | Git's `Documentation/SubmittingPatches`: "Describe your changes in imperative mood, e.g. 'make xyzzy do frotz' instead of '[This patch] makes xyzzy do frotz'". |
| actual / aktuell, since / for | Confirmed | Standard false friend and tense rule for German speakers. |
| Search figures | Confirmed | `docs/gsc-data/2026-12-06/` and `docs/bing-data/2026-12-06/`. |
| Phrases (issue 42, 10 MB, export bug) | Not claims | Invented examples. |
