# Proposal: separate the offers on englishonline.training

**Status:** 2026-12-27. **Live: the exam-preparation wording on `/about/` only.** Shaun approves each other part before any edit (rule 7).
**Goal (Shaun, 2026-12-27):** clear separation between School, IELTS, Business and Academic (university).
Live pages read with curl on 2026-12-27.

## 1. Multiple home or landing pages: how it works

One domain has one homepage. The normal answer is **one homepage that sends people to one landing page per
audience**. Three of the four pages already exist.

| Audience | Landing page | State |
|---|---|---|
| School | `/english-for-students/` (1966) | Live. Mixes students and parents |
| IELTS | none on WordPress; `ielts-activities.html` on the activities site | **Missing.** `/ielts/` redirects to a blog post |
| Business | `/business-english/` (1965) | Live. The only paid service page |
| Academic | `/university-english/` (1996) | Live |

| Option | Effort | Verdict |
|---|---|---|
| **A. One homepage, four landing pages** | One new page, small edits | **Recommended** |
| B. A subdomain per audience | Four designs, menus and sitemaps to keep up | No. The activities subdomain already struggles to get indexed |
| C. A domain per audience | Four sites, four legal notices, search strength starts at zero | No |

What option A needs:

- **Menu:** Free exercises · School · IELTS · Academic · Business · About. An API edit, no theme change.
  "Für Eltern" and "IT English" move to the footer menu and stay linked from School and Business. Both
  lose their top-menu link and may lose clicks.
- **IELTS page:** first link the menu to the existing IELTS hub (no new page). A WordPress page can follow. It
  counts towards the cap of 2 new pages a week (rule 12) and needs a money page (rule 11). The IELTS article
  is parked until 2027-03-01 in `seo-backlog.md` (17.6), so building it sooner changes that date.
- **Homepage:** its live design comes from the EOT Modern theme, not from page 60 in the editor. Every
  homepage text change needs a theme update.
- **Colour per audience:** also a theme update. Pages already carry a `page-id-…` class, so it is a few lines
  of CSS. Use one accent each, and check contrast.
- **Upkeep:** four pages with exercise counts that go out of date. Leave counts off landing pages.
- **Measuring:** the homepage split is due for measurement on 2027-03-01. Homepage changes before then blur
  that result. Page and menu changes blur it less.

## 2. Fix the wrong signals

| Where | Now | Proposed |
|---|---|---|
| Homepage, "Want extra help before a big test?" | "…free exercises, an Abitur practice pack, or lessons with me." | "…free exercises or an Abitur practice pack." |
| Homepage, line under "What are you learning for?" | "Most learners here are school students, but there are free exercises for university and work too." | "Free exercises for school, university and IT. Paid training for companies." |
| Homepage, Business card | "Business English. Emails, presentations, meetings and business writing for professionals." | "**Training for teams.** Business English courses for companies, on site in Berlin or online. Paid: €75 per 60 minutes, plus VAT." Button: "See company training →" |
| `/about/`, Exam preparation and Services | "Direct preparation is also available for TOEIC, IELTS and TOEFL…" | "Free practice is also available for IELTS Academic." |

**Lost (rule 8):** the words "lessons with me"; the card title "Business English" (the words stay in the card
text and hero button); the TOEIC and TOEFL mentions on About. No link, form or section is lost.

## 3. Page clean-up: one audience, one main button

| Page | Audience | Main button | Changes |
|---|---|---|---|
| School (1966) | Students, Years 7–10, MSA, Abitur | Free exercises | Heading "Help your child succeed at English" → "Practise English for school". Move the German parent guide and its form to `/fuer-eltern/`; leave one link. Shorten the pack list to one box that links to `/abitur-lernpakete/` |
| Für Eltern (2359) | Parents, in German | Zu den Übungen | Receives the guide form. "Alle Pakete ansehen" → `/abitur-lernpakete/` |
| Academic (1996) | University students | Start exercises | "13 interactive exercises" → no number (the activities site shows 38) |
| Business (1965) | HR, L&D, teams | Discuss your team's needs | Move the edtech consulting line to About |
| About (2224) | Anyone checking who Shaun is | Get in touch | New section "For schools and edtech teams": the consulting call (€250), `/ai-english-quality-testing/` and `/englisch-unterrichtsmaterial/` |

The Abitur packs are sold on two pages today: School and `/abitur-lernpakete/`. None of the eight main pages
read links to `/abitur-lernpakete/`, `/ai-english-quality-testing/` or `/englisch-unterrichtsmaterial/`.

**Lost (rule 8):**
- **School:** the guide form and PDF button (moved), five pack descriptions with Payhip buy links (they are on
  `/abitur-lernpakete/`). The free sample pack link and its description stay. Keep the `#packs` and `#guide`
  anchors: other pages link to `#packs`.
- **Business:** the consulting line and its Calendly link (moved).
- **Für Eltern, Academic, About:** nothing lost.

No page is deleted, redirected or set to noindex.

## 4. Order

1. School, Für Eltern, Academic, Business and About edits (WordPress API, `context: "edit"`, verify each write).
2. Menu.
3. One theme update: section 2 homepage text and the accent colours.

## 5. Decisions (Shaun, 2026-12-27)

1. **Structure:** option A, one homepage and four landing pages.
2. **IELTS:** the menu links to the existing hub, `ielts-activities.html`. No WordPress page now.
3. **IT English:** under Business. It leaves the top menu; Business and the footer link to it.
4. **TOEIC, IELTS and TOEFL preparation:** not offered. Remove it from `/about/` (Exam preparation and
   Services) and use "Free practice is also available for IELTS Academic."

The menu change was offered on 2026-12-27 and not approved. Still needed: Shaun's go-ahead for each other live edit.
