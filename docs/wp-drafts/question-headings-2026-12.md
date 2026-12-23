# Draft: question headings with short answers (Tier 26.7)

Drafted 2026-12-23. **Nothing here is live.** Applying it is a live WordPress write (rule 7): Shaun approves row by row first.
Pages read live 2026-12-23 (public view, no write). Before applying, read each with `context: "edit"`.

**Status 2026-12-23:** rows A, B, D and E approved by Shaun (relayed by the coordinating session), row C not approved.
**Not applied:** auto mode blocked the WordPress write, so all four pages are unchanged.

Data: Search Console, `sc-domain:englishonline.training`, 1 Aug 2025 to 4 Dec 2026, query + page, queries starting
how/what/why, 10+ impressions, 0 clicks. These page+query counts are a little lower than the PR #582 session's.

## Approve row by row

| Row | Page | Change | Heading | Impressions covered | Recommendation |
|---|---|---|---|---|---|
| A | simple past | add FAQ item | What is a verb? | 197 (2 questions) | Yes |
| B | emails | replace one H2 | How to write an email in English: 5 parts | about 320 (14 questions) | Yes, heading only |
| C | why business English | add H2 | Why is English the language of business? | 12 (1 question) | Optional, very small |
| D | why business English | add a paragraph, no heading | (answers the H1) | 1,800 (2 questions) | Yes, but expect little |
| E | business English skills | add H2 | How to learn business English | 98 (3 questions) | Yes |

## Questions already answered by a heading (dropped)

| Page | Questions | Existing heading |
|---|---|---|
| simple past | "what is (the/a) simple past (tense)", 5 variants; "what is the simple past form" | FAQ "What is the simple past tense?", "How do you form the simple past?" |
| past progressive | all 5 (455 impressions) | FAQ "What is the past progressive tense?" |
| why business English | "why is business english important", "why business english is important" | H1 (but no short direct answer: see row D) |
| emails | "how to write a professional email" (25) | H1 "How to Write Professional English Emails" |

**No change for the past progressive page.** At positions 52 to 62 it already has the heading and a direct answer, so a new
heading would not help; its problem is ranking. The same is true of the simple past questions (mostly positions 47 to 58).

Not drafted: "how did", "how did the", "what did", "what is the simple", "what online past" are cut-off or unclear searches.

---

## /blog-posts/what-is-the-simple-past/

(Search Console still lists the old `/welcome/` address, which redirects here.)

**Rule 8: nothing lost.** One FAQ item is added.

### Row A

- **Where:** first item under "Frequently asked questions". **Adds** an H3.
- **Before:** the FAQ starts with "What is the simple past tense?". No part of the page says what a verb is.
- **After:**

> ### What is a verb?
> A verb is a word or group of words that expresses an action, an event or a state, for example *eat*, *happen* or *exist*. In the sentence *I called the bank this morning*, the verb is *called*, the simple past of *call*. Verb forms can show when something happens.

The page ranks at position 1 to 2 for "what is a verb (example)" and got no clicks, so the gain is uncertain: Google may be
showing the answer on the results page. The page has `FAQPage` schema; add the same question there when applying.

## /writing-emails-in-english/

**Rule 8: nothing lost.** One H2 is reworded. Keep its `id="template"`.

This page is linked from YouTube, so judge the effect on Search Console clicks, not visits.

### Row B

- **Where:** the first H2, under the intro and image. **Replaces** a heading.
- **Before:** "A 5-part template for any professional email"
- **After:**

> ## How to write an email in English: 5 parts

Direct answer, if wanted under the new heading:

> To write an email in English, start with a clear subject line and greet the reader by name. Say why you are writing in the first line, then give the details. Finish with one clear request, a polite closing such as *Kind regards*, and your name.

**Recommendation: heading only.** The intro already gives this answer a few lines above (learning-design check 6, no
repetition).

Also seen, outside this task: "how to write a proper email" (13 impressions) lands on
`/good-vs-bad-when-writing-emails-in-english/`.

## /why-is-learning-business-english-important/

**Rule 8: nothing lost.** Additions only.

### Row C

- **Where:** directly above the H2 "Globalization and International Business". **Adds** an H2.
- **Before:** no heading asks this.
- **After:**

> ## Why is English the language of business?
> Many international companies need one shared language to work across borders, and often it is English. Tsedal Neeley of Harvard Business School calls English [the global language of business](https://hbr.org/2012/05/global-business-speaks-english) and reports that more and more multinationals make it their common corporate language.

### Row D

- **Where:** first paragraph under the H1. **Adds** a paragraph, no heading (the H1 already asks the question).
- **Before:** the page opens "English is the most commonly spoken language in the world …" and only reaches the reasons further down.
- **After** (new paragraph, above the existing one):

> Business English is important because many companies work with clients, colleagues and partners in other countries, and English is often the language they share. It helps you write clear emails, take part in meetings and avoid misunderstandings, and it can open up jobs that involve international work.

These two questions sit at positions 71 to 72. A paragraph alone is unlikely to move them.

## /essential-business-english-skills-to-acquire-today/

**Rule 8: nothing lost.** One H2 and a paragraph are added.

### Row E

- **Where:** after the intro, above the H2 "Read business English publications frequently." **Adds** an H2.
- **Before:** the intro goes straight to the four skills; no heading asks "how to learn" or "how to improve".
- **After:**

> ## How to learn business English
> To learn and improve your business English, combine four habits: read business publications, practise speaking about work, listen closely to how professionals use the language, and build the vocabulary of your own field. Practise regularly, set small goals and ask a colleague or teacher for feedback.

This one heading covers "how to learn business english" (50) and "how to improve (your) business english" (48).

## Fact check (fact-check-blogs)

- **Verb definition (A):** [Oxford Learner's Dictionaries, "verb"](https://www.oxfordlearnersdictionaries.com/us/definition/english/verb),
  read through a search result, not the page itself. Cambridge and Merriam-Webster refused the fetch.
- **Neeley quote (C):** [HBR, May 2012, "Global Business Speaks English"](https://hbr.org/2012/05/global-business-speaks-english).
  Only the opening of the article was readable; both statements are in it. It is a 2012 source.
- **Email advice (B):** consistent with [British Council, "Starting and finishing emails"](https://learnenglish.britishcouncil.org/free-resources/business/english-emails/unit-4-starting-finishing-emails)
  (formal openings and closings). The five-part order is the page's own advice.
- **Rows D and E:** advice drawn from each page's own content; no statistics or named claims.
- **Unchecked, existing text:** "English is the most commonly spoken language in the world" on the business English page.
  It holds only if second-language speakers are counted; Ethnologue refused the fetch. Not changed here.
