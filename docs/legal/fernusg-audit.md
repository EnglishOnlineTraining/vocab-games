# FernUSG and wording audit — 13 Dec 2026

Report only. The audit changed no page, product or setting.
Rules used: "Certificates and legal limits" in `CLAUDE.md`.

**How to read the table**
- **HIGH** = all three FernUSG points apply (paid + mainly self-paced + progress checked).
- **ASK** = Shaun must decide; the repo does not show the facts.
- Rows group pages by section (same set-up on every page in it). 349 HTML pages in the repo.
- "Free" means the page is open on activities.englishonline.training with no payment.

## 1. Courses, exercises and products

| Item | Paid? (who pays) | Self-paced? | Progress checked? (how) | Certificate/level claim? | Risk | Note |
|---|---|---|---|---|---|---|
| School pages 7a–10g (`7c-`…`10g-`, `9ab-`, `10a-`; 159 pages) | No (free online) | Yes | Yes: auto-score, feedback, submission to teacher sheet | No | none | Free, so outside FernUSG. Used in school classes: see ASK row below. |
| School classes using those pages | ASK (school fees go to the school, not to englishonline.training) | No: taught live in class | Yes: teacher marks submissions | No | ASK | Shaun is employed teacher; the learner has no contract with englishonline.training. Confirm. |
| MSA units (`msa-`; 25 pages) | No | Yes | Yes: auto-score on MSA Bewertungstabelle, submissions | No | none | Free. |
| Abitur practice pages (`abitur-`; 25 pages) | No | Yes | Yes: step feedback, self-check rubric, submissions | No | none | Free; FAQ says "die Seite vergibt keine Note". |
| **Payhip: Interaktives Kommentar-Training** (`payhip.com/b/wXjUl`) | Yes (learner/parent) | Yes | No: material plus answer key, no auto-feedback or marking (Shaun, 2026-12-21) | No | **LOW** | Shaun confirmed contents 2026-12-21. An answer key may still count as a check (see `sYStF` row); linked from the Abitur argumentative-writing pages since 2026-12-21. |
| **Payhip: creative writing pack, €9** (`payhip.com/b/sYStF`) | Yes (learner/parent) | Yes | ASK: unknown contents | No | **ASK** | "Paid pack": feedback or answer key only? Answer key only may still count as a check. |
| Payhip shop, other packs (`payhip.com/EnglishOnlineTraining`) | Yes | Yes | ASK | No | **ASK** | Shop list is not in the repo. List each pack with its feedback type. |
| eduki paid packs (e.g. `worksheet-10c-msa-describing-pictures`) | Yes (teacher buys a licence) | Printed worksheets | Answer key / Lösungen only | No | ASK | Buyer is a teacher, not a learner. Brief marks "answer keys only" as ASK. |
| eduki / 4teachers free worksheets | No | Yes | Answer key | No | none | Free. |
| Business English pages (`be-`; 20 pages) | No (free online) | Yes | Yes: auto-score, submissions | No | none | Free. If set as homework in a paid corporate course: see next row. |
| **Business English training for companies** (live, €75/60 min + VAT) | Yes (company) | No: live, learners speak | Yes: trainer feedback | Not yet (certificate planned) | low | Live = not distance learning. Stays low only while sessions are not recorded and self-study stays a minor part. |
| Corporate client pages (`eurofiber-online.html`, `business-needs-analysis.html`) | ASK (company pays the live course) | Support material | Needs analysis only / exercise feedback | No | ASK | Noindex pages for a client. Confirm how much of that course is self-study. |
| IT English (`it-`; 13 pages) | No | Yes | Yes | No | none | Free. |
| University pages (`uni-`; 46 pages) | ASK (students pay SRH, not englishonline.training) | No: used in live SRH classes | Yes: timed tests, writing assessments, submissions | No | ASK | Contract is with the university. Confirm no recordings are shared. |
| IELTS (`ielts-`; 13 pages) | No | Yes | Yes | No band claim | none | Hub says "not affiliated", "not an official IELTS test". |
| Grammar (`gr-`, `esl-`, `quiz-`, `themen/`; 46 pages) | No | Yes | Yes | No | none | Free. |
| Lead magnets (`lead-`; 5 pages) | No (email sign-up) | Yes | Light | No | none | An email address is not payment. |
| Level test (`level-test.html`) | No | Yes | Yes: adaptive score | Yes: "Find your CEFR level", "Instant CEFR result" | low | Free. Page says "estimated level" in the result; title and intro do not. |
| Other hubs/tools (`index`, `activities`, `dashboard`, `teacher-tests`, `hansapark-…`, `year-7-class-wall`, …) | No | – | – | No | none | Navigation or teacher tools. |
| Live online 1:1 / group lessons (WordPress offer) | Yes | No | Trainer feedback | Not yet | low | Same as corporate: keep live, no recordings. |

## 2. Wording check

Searched the repo (pages, data, scripts, skills, `docs/blog-drafts/`, `data/wordpress-1763.json`) for:
diplom, diploma, accredited, anerkannt, official, certified, zertifiziert, telc, Cambridge.

| Where | Text | Breaks a rule? | Note |
|---|---|---|---|
| Author box on 14 hubs + 19 `themen/` pages + `scripts/build-topic-pages.js` | "TEFL-certified English teacher" / "TEFL-zertifizierter Englischlehrer" | No (ASK to confirm) | Describes Shaun's own qualification, not a course. True claim = fine under UWG. |
| `index.html`, `activities.html` schema | `EducationalOccupationalCredential` "certificate" list | No | Shaun's own training certificates. |
| `ielts-activities.html`, `scripts/page-faq.js` | "IELTS is jointly owned by … Cambridge University Press & Assessment … not affiliated" | No | A non-affiliation disclaimer. Keep; never put Cambridge/IELTS on a certificate. |
| `ielts-reading-practice-test.html` | "a practice test, not an official IELTS test" | No | Good wording. |
| `level-test.html` title/intro | "Find Your CEFR Level", "Instant CEFR result" | Low risk | Add "estimated" in title/intro so it is not read as a formal level. |
| `lead-teachers-three-tasks.html` | "graded on the official Berlin/Brandenburg table" | No | Refers to the state's marking table, not a claim about us. |
| `msa-englisch-2027.html`, `abitur-englisch-2027.html` | "Offizielle Quellen", "offiziellen Prüfungsvorgaben" | No | Links to state sources. |
| `be-*` pages, `uni-b2-problem-calls.html` | "diplomatic" | No | Lesson content (word match only). |
| Exercise texts (`10g-scottish-history.html`, `it-workplace-safety.html`, …) | "recognised", "certified to repair" | No | Lesson content. |

No page uses "Diplom", "Diploma", "accredited", "staatlich anerkannt", "zertifiziert" (about a course), "telc" or a Cambridge/Goethe/IHK/ZFU logo.

## 3. Summary

| Risk | Items |
|---|---|
| HIGH | 0 (Kommentar-Training moved to LOW, 2026-12-21: material plus answer key) |
| ASK | 7: Payhip creative pack, other Payhip packs, eduki paid packs, school classes, corporate client pages, university classes, TEFL author line (confirm) |
| low | 3: corporate live training, live 1:1/group lessons, level test wording |
| none | 12 groups (all free online pages) |

**Top 5 fixes**
1. Check the Payhip Kommentar-Training pack. If it gives feedback, pause sales or remove the feedback, until ZFU approval or the reform passes.
2. List every Payhip pack with its feedback type (auto-feedback, answer key, none) and decide each.
3. Write down that live courses (corporate, 1:1, SRH) are never recorded for learners, so they stay outside FernUSG.
4. Add "estimated" to the level test title and intro ("Estimate your CEFR level").
5. Decide on eduki paid packs (teacher licence, answer key only) and note the decision in `docs/legal/certificates.md`.
