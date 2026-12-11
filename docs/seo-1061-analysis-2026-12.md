# Per-page analysis: `/writing-emails-in-english/` (WordPress 1061), 2026-12-11

Analysis and proposal only. **Nothing was edited live** (rule 7). Backlog: `docs/seo-backlog.md` P2 #9, Tier 21.
Consistent with the core-update read-out (`docs/core-update-readout-2026-12.md`, PR #529): 1061 is not an update loser; it
is a page that barely ranks, and YouTube is not the explanation.

## Summary
- In Google the page earns **0 clicks** in every window and sits at **position 44** for the head phrases (224 impressions in
  28 days, 63 visible queries, none above 17 impressions). The live rewrite of 8 Nov (rev 2867) did not lift it: position
  went 33.3 → 43.8 across it, impressions 192 → 224. The core update (10–24 Nov) overlaps, so the two cannot be separated.
- The queries are generic how-to ("how to write an email in English"). The page-1 results are large learning brands with
  broad guides. Our page is a narrow 5-part template plus one worked example; it is thin on formal vs informal, greetings
  and closings, and phrases by situation, which every ranking guide has.
- Sister page 1167 already owns "bad / good email examples" (pos 8.5, 19 clicks in 28 days). 1061 should stop competing
  with it and become the how-to and phrase guide.
- Realistic goal: from pos 44 to the 15–25 band on long-tail how-to queries. Page 1 for the head phrase is not realistic
  against these competitors; say so before measuring.

## Data and limits
- Sources: Search Console exports in `docs/gsc-data/2026-12-06/` (page, page+query, 28-day pairs, core windows),
  Bing page report (`docs/bing-data/2026-12-06/`), WordPress.com Stats via the read-out, live page read 2026-12-11.
- **Gap: no per-page 3-month or 16-month series.** The `search-console` tool failed to connect this session (timeout). The
  only 16-month file in the repo (`main-query-2025-08-01_2026-12-04.csv`) has no page column, so it cannot be filtered to
  1061. The backlog's "419–575 impr at pos ~22, falling" comes from earlier pulls that are not in the repo; I could not
  re-verify it. What the repo can show is the 10 Oct – 4 Dec trend below. **To close the gap:** with the tool connected, pull
  `page,query` and `date` for this page, 2025-08-01 to today, and add the table under "Position trend".
- Page 1 competitors: the Ahrefs SERP tool returned "Insufficient plan", so competitors come from web search
  (US-based, 2026-12-11). **Listed in the order returned, not as verified ranks**, and without authority metrics.
- Search Console hides rare queries: the 63 queries total 171 of 224 impressions.

## Position trend (Google, main property)
| Window | Clicks | Impr | Avg pos | Note |
|---|---|---|---|---|
| 10 Oct – 6 Nov | 0 | 192 | 33.3 | Old content; rewrite went live 8 Nov |
| 7 Nov – 4 Dec | 0 | 224 | 43.8 | Rewrite + core update |
| 27 Oct – 9 Nov (pre) | 0 | 70 | 48.3 | Core-update read-out window |
| 12 – 25 Nov (post) | 0 | 128 | 44.3 | Core-update read-out window |
| Bing (about 3 months, aggregate) | 4 | 78 | 7.5 | 5.1% CTR; few queries, not a trend |

Reading: impressions are low and slightly up; position is poor either way. The 33 → 44 slide is an average over very few
impressions per query, so it is weak evidence that the rewrite hurt. The rewrite was a title, meta and structure change
that added a template and a German-speaker section; none of that closed the gap to the brand guides.

## YouTube, separated from search
- Google search: 0 clicks, so **no Google search visit is credited to this page**. Any visits it gets come from elsewhere.
- WordPress.com Stats (45 days to 2026-12-11, site-wide referrers, read-out): Google 191, Bing 57, nothing from YouTube;
  11 Direct. Stats has no per-page referrers, and YouTube app clicks can show as Direct.
- The live page has **no YouTube embed or link**. The only trace of the video is the `docs/ai-citation-analysis-2026-12-06.md`
  note that the page is "linked from YouTube". So: no measurable YouTube traffic in the data we have. Not checkable from
  here: the video's description and YouTube Analytics (Shaun).
- Consequence: Google impressions are clean search evidence; Bing's 4 clicks are not worth reading into.

## Queries (Google, 7 Nov – 4 Dec, 63 queries)
| Cluster | Queries | Impr | Avg pos | Coverage today |
|---|---|---|---|---|
| How-to, e.g. "how to write an email in english" (17), "how to write email in english" (8), "how to write emails in english" (4) | 20 | 64 | 47.9 | Weak: the page answers in one line and a 5-part list; no explanation per part |
| Short head, "writing emails english", "writing emails in english", "writing this email" (11) | 26 | 66 | 52.1 | Weak: H1 matches, little depth |
| Professional, "how to write a professional email in english", "how to write an email professionally" (12) | 9 | 31 | 51.9 | Weak: title has "Professional", but no formal vs informal guidance |
| Example / format, "email english example", "english email format" | 5 | 7 | 57.6 | Not covered: only one worked example (meeting request) and no format layout |
| German and other languages ("e mail schreiben englisch", one long German question) | 3 | 3 | 25.0 | Partly: 1 German section, otherwise English-only (rule: no German on this page unless Shaun asks; leave as is) |

"Covered well": none. Closest quote: the 5-part list ("Subject line — say what the email is about…").

## Intents the page does not answer
1. **Formal vs informal**: which greeting and closing for which reader (Dear Sir or Madam, Dear Ms X, Hi Sam; Yours
   faithfully, Yours sincerely, Best regards, Kind regards, Thanks). All ranking guides cover this.
2. **Phrases by situation**: requesting, thanking, apologising, following up, declining. Only the PDF and phrasebank
   cover these, one click away, not on the page.
3. **Opening lines and purpose sentences** beyond one example ("I am writing to…").
4. **Subject-line examples** (good vs vague) as a list.
5. **A full copyable email layout** (subject, greeting, body, closing, signature) for the "example" and "format" queries.
6. **Short FAQ** for question-form queries ("how long should an email be", "how do I start an email").

## Competitors on page 1 (web search, 2026-12-11, not verified ranks)
For "how to write an email in english" and "how to write a professional email in english" the results are Busuu, FluentU,
Oxford Learning English, Duolingo blog, Grammarly, British Council LearnEnglish, Berlitz, Flowrite, Magoosh, Lingoda,
EF English Live, Kaplan, QuillBot and the University of Kansas writing centre.
- **Dominant intent:** a learner or professional wants a structure plus phrases they can copy.
- **Dominant format:** a long guide (structure, subject line, greeting, body, closing), a formal/informal comparison,
  tables of phrases (Berlitz), sample emails (Flowrite), a final proofreading step. Berlitz-type pages use phrase tables.
- **They have, we do not:** formal vs informal, greetings and closings by tone, phrase tables by situation, several full
  sample emails, subject-line examples. **We have, they do not:** a bad-vs-good pair with a "what changed" note, a
  checklist, a link to a free interactive exercise and PDF, German-speaker error notes.
- Page-1 SERP features: not checked (no SERP tool); check "People also ask" by hand before finalising H2s.

## Ranked opportunities
| # | Opportunity | Impr base | Position | Effort | Reason |
|---|---|---|---|---|---|
| 1 | Formal vs informal + greetings/closings section | all how-to + professional (~95) | 48–52 | Low | Biggest missing section |
| 2 | Phrases by situation (6 short tables) | short head and example (~73) | 52–58 | Medium | Match to the phrasebank, linked |
| 3 | Subject-line examples + a full copyable layout | example/format queries | 58 | Low | Fills "example" gap |
| 4 | Title and meta alignment | whole page | 44 | Low | CTR is not the problem yet (0 clicks at pos 44): do this last |
| 5 | Short FAQ | long tail | – | Low | Question-form queries |

## Rewrite proposal
Rule 8 line for the whole proposal: **nothing lost** apart from the items named below. Live revision is 2867 (applied
2026-11-08); the revert point is revision 2682. Keep the URL, H1, image `#writing-emails` anchor and every existing anchor
(`#template`, `#common-mistakes`, `#bad-vs-good-examples`, `#bad-email-1`, `#good-email-example-1`, `#german-speakers`,
`#checklist`, `#practice-writing-emails`, `#corporate-training`). Style: British spelling, VOICE.md, no new claims without a source.

| # | Change | Rule 8 |
|---|---|---|
| 1 | **Title** (`jetpack_seo_html_title`): "How to Write an Email in English: Template and Phrases" (about 55 characters). Alternative: "Writing Emails in English: Format, Phrases and Examples". Today: "How to Write a Professional Email in English (Template)" | Loses the word "Professional" in the title; it stays in the H1 and first line. |
| 2 | **Meta**: "Learn how to write an email in English: a 5-part template, formal and informal greetings, phrases for common situations and a checklist." (about 140 characters) | Loses the "subject line, greeting, purpose…" listing. The five parts stay in the page. |
| 3 | **H1** unchanged. | Nothing lost. |
| 4 | **New H2 after the template**: "Formal or informal? Choose the greeting and closing". A 3-row table (formal, neutral, informal) with greeting and closing, 4–5 sentences on how to decide (who is the reader, have you met). | Nothing lost. |
| 5 | **New H2**: "Phrases for common situations": six short phrase groups (ask, thank, apologise, follow up, decline, close), 3 phrases each; link the PDF and the phrasebank (both already linked once at page foot: move the sentence up, keep one link each). | The "Want phrases to copy?" paragraph at the foot is moved up, not removed. |
| 6 | **New H2**: "Subject lines: weak and strong", 6 pairs. | Nothing lost. |
| 7 | **Extend the worked example**: add a "full layout" block (subject, greeting, body, closing, signature) before the bad/good pair. | Nothing lost. |
| 8 | **New H2 FAQ** (3 questions, 2 sentences each): how long should an email be; how do I start an email; is "Dear" too formal. Add FAQ schema only if Shaun wants it; the page has none today. | Nothing lost. |
| 9 | **Internal links**: keep the existing five (1167, PDF, phrasebank, `be-professional-emails`, `/business-english/`). Add none to `/business-english/` (Tier 20: one link per target; already there). Add one link from 1167 to 1061 only after Shaun's OK on 1167 (`docs/business-email-pairs.md`). Link the 1061 heading for "bad email examples" to 1167 in the new section on weak subject lines. | Nothing lost. |
| 10 | **German section** unchanged. | Nothing lost. |

Order of H2s after the change: template, formal vs informal, phrases, subject lines, common mistakes, worked example,
German speakers, checklist, FAQ, practise, corporate. The page grows from about 950 to about 1,500 words.

Commercial-intent tag (rule 11): the page already feeds `/business-english/` through the foot button; no new link needed.
Learning-design rules: this is a blog page, not an exercise; the "practise" button stays.

**Fact check:** the draft states usage conventions only (closings and greetings by formality; no statistics, dates or
named studies). The one point to confirm before it goes live is "Yours faithfully with Dear Sir or Madam, Yours sincerely
with a name" as a British convention (several competitors state it; show it as convention, not rule). Not run through
`fact-check-blogs` since no checkable figures.

## Measure
Baseline at apply date: 0 clicks, 224 impressions / 28 days, position 43.8. Re-measure after 4 weeks (Tier 21 step 7).
Success = position under 30 on the how-to cluster, not clicks. If position is still above 40, stop editing and treat
the page as a supporting page for 1167 (decision for Shaun, rule 9 applies: no deletion or noindex).

## Open for Shaun
1. Apply the proposal (a live WordPress edit, rule 7)? Which title option?
2. YouTube: does the video description link to this page? (Not visible from the repo or the live page.)
3. Allow a link from 1167 to 1061?
