# LinkedIn article: AI in language training: what to ask your provider

**Post on: Thursday 4 February 2027** (proposed date)

Status: ready to paste. Shaun posts it from his personal profile. Not posted.
Audience: HR and L&D buyers of corporate language training. Money page: `/business-english/`.

## Notes for Shaun (do not paste)

- Post as a native LinkedIn article. Copy from GitHub's rendered view so headings, bold and the link carry over.
- Paste the title into the headline field and everything under "Article text" into the body. Stop at the end of the file.
- The company is not named and the ad is paraphrased, not quoted (your call, 2026-11-25).

### Sources and checks (2026-12-23)

- Job ad: https://jobs.ef.com/en/sites/ef/job/3910/ (posted 24/11/2026, still online on 23/12/2026). The old line "most of the ad is about quality" was wrong: quality is one of five duties.
- Planted-mistake test: `node scripts/review-eval.js --model sonnet`, re-run 2026-12-23 (cases in `data/review-eval.json`). Re-run if the reviewer, `STYLE.md` or the model changes before posting.
- "Automatic checks" was narrowed: the software does not catch a wrong answer key or German text (tested by planting both on a copy of the repo).
- The AI review happens only when you ask for one, so the text no longer says every piece gets it.
- **Please confirm before posting:** "I read the result" and "I check [AI feedback] before it is sent" are your statements; the repo cannot prove them.

## Title (headline field)

A language company's job ad asks when AI is good enough. Ask your training provider the same.

## Article text (paste from here)

If your language-training provider uses AI, ask one question: how do you know the AI output is right? A good provider can show you the checks. A weak one says "a teacher looks at it".

In November 2026 a large international language-travel company advertised a new role: an AI Product Manager. The job is to find where AI makes the biggest difference for students, from their first enquiry to the booking and beyond. One duty in the ad stands out: define quality and measure it. The person is to work with engineers on test sets, success measures, failure cases and guardrails, and to know when a model's output is good enough to release. The company also wants someone who brings a prototype where others would bring a slide.

That is a good standard for training too: know the output is good enough before learners see it.

## Why this matters when you buy training

AI makes practice material fast and cheap. It also makes mistakes that look correct: a quiz with two right answers, a grammar rule that is wrong, a reading text far above your team's level. A learner can't see these mistakes. That is why they are dangerous.

## What I do

I use AI to build practice material, and I check it in three ways:

1. **Automatic checks.** Software checks that each new exercise page is connected to scoring, that results go to the right place and that nothing was left unfinished. It does not judge whether the English is right.
2. **An AI reviewer with a test.** When I ask for a review, a separate AI reviewer checks the change against my written rules. I test that reviewer with 14 planted mistakes (such as a wrong answer key, a second correct option, a wrong fact or a text above the learners' level) and 2 harmless changes. It catches all 14 mistakes and approves both harmless changes.
3. **A teacher.** I read the result. When AI drafts written feedback for a learner, I check it before it is sent.

## Five questions to ask your provider

1. Where do you use AI: material, feedback, assessment, or none?
2. How do you check AI output before my team sees it?
3. Can you show me a mistake your checks caught?
4. Does my employees' writing go to an AI service? Which one, and did they agree?
5. Who is responsible when the AI is wrong?

A provider who answers all five clearly is using AI well. One who cannot answer the second question is guessing.

Planning training for your team? See how we build [Business English training for companies](https://englishonline.training/business-english/).
