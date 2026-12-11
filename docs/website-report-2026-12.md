# Website report — December 2026 baseline

**Status: partial baseline.** The search and AI figures below come from merged exports. No consolidated
GA4 audience export exists in the repository yet, so this report makes no claim about total page views,
users or sessions. Missing GA4 data is **Not exported**, not zero.

The windows differ by source. December is not a complete calendar month. January 2027 is the target for
the first full-month report if the measurement checks in `docs/engineering-backlog.md` item 26 close in
December.

## 1. Measurement status

| Check | Status and evidence |
|---|---|
| Activities GA4 | Live from 2026-11-24, stream `G-433XX61W7J`; only visitors who accept analytics are counted |
| WordPress GA4 | Stream `G-F3E7NK2FVQ` exists in property `343028725`; audience figures not exported here |
| `page_view` on both hosts | Not verified in this baseline; verify in DebugView or Realtime |
| Key events | `file_download` marked on 2026-12-04; `payhip_click` and `mailerlite_click` still need marking |
| Payhip/MailerLite click coverage | Activities code merged in #505; WordPress GTM triggers still open |
| Internal Traffic filter | Still **Testing** in the 2026-12-01 report; dynamic home IP needs checking before activation |
| Event-data retention | Set/check 14 months before long-term comparisons |
| Clarity | Loads only after consent; Strict masking recorded in #294; no observations exported for this report |
| Social attribution | UTM tagging merged in #443; no GA4 social-campaign results recorded yet |

## 2. Audience and outcomes — GA4

**Not exported.** Fill `docs/website-report-template.md` sections 2 and 3 after the GA4 checks are complete.
Do not substitute the search figures below for actual visits.

The activities stream has no reliable history before 2026-11-24. Consent means GA4 undercounts all usage.
The Internal Traffic filter must be active before treating the numbers as a clean baseline.

## 3. Google Search Console

Source: `docs/gsc-pull-2026-12-06.md` (#512). Current window **2026-11-07 to 2026-12-04**; previous window
**2026-10-10 to 2026-11-06**. Totals come from the daily exports because query rows undercount.

| Property | Clicks | Impressions | Previous 28d |
|---|---:|---:|---:|
| Main domain property | 271 | 10,053 | 106 clicks / 5,562 impressions |
| Activities host alone | 0 | 0 | 1 click / 32 impressions |

Clicks rose 156% and impressions 81%. The seasonal post `/2026/11/24/advent-english-lesson-ideas/`
accounts for **103 clicks (38% of the current total) and 570 impressions**, so the growth is not entirely
broad-based.

| Page | Clicks | Impressions | CTR | Position | Action |
|---|---:|---:|---:|---:|---|
| Abitur summary guide (2026/07/07) | 7 | 1,800 | 0.39% | 11.1 | Continue the existing snippet/repoint work; do not open a duplicate rewrite |
| `/good-vs-bad-when-writing-emails-in-english/` | 19 | 793 | 2.4% | 8.5 | Keep the existing bad-email PDF and snippet work |
| Mediation Englisch (2026/11/11) | 6 | 698 | 0.86% | 6.6 | Improve the search snippet for its low CTR |
| `/common-business-english-verbs/` | 20 | 665 | 3.0% | 7.4 | Preserve the page's current search intent |
| Advent English lesson ideas | 103 | 570 | 18.1% | 7.0 | Treat as a seasonal outlier, not the evergreen baseline |

## 4. AI and Bing visibility

### Google AI features

Source: `docs/gsc-genai-baseline-2026-12-06.md` (#518), **2026-09-05 to 2026-12-04**.

- **54 clicks / 1,531 impressions (3.5% CTR).**
- Impressions: 106 in partial September, 325 in October, 938 in November and 162 on 1–4 December.
- Abitur explainers receive many impressions but few clicks. The summary guide leads with 251 impressions
  and no clicks; practice pages have stronger CTR.
- The activities subdomain does not appear in this export.

### Bing/Copilot

Sources: `docs/bing-pull-2026-12-06.md` (#516) and `docs/ai-citation-analysis-2026-12-06.md` (#517).
Bing AI citations cover **2026-08-26 to 2026-12-04**; the page-traffic export does not state its default
window. Citations are not visits and the main/activities AI reports overlap, so their counts must not be
added.

| Page | Bing AI citations | Bing search impressions / clicks | Reading |
|---|---:|---:|---|
| 2023 presentations post (WP 1659) | 2,739 | 502 / 1 | High citation visibility, negligible search clicks |
| `themen/linking-words.html` | 617 | 1,333 / 20 | Strong Bing visibility despite no current Google impressions |
| Abitur summary guide | 588 | 50 / 0 | A Google and Bing snippet/answer-first target |
| `themen/simple-past.html` | 513 | 699 / 5 | Citations do not translate directly into visits |

## 5. Social acquisition

UTM tagging exists, but `_social/results.md` records no GA4 social-campaign email or campaign data in its
last results section. Therefore no session, engagement or key-event conclusion is possible yet. The old
Calendly funnel in #393 (54 event-page views, 15 scheduling-page views and one booking from 19 October to
15 November) is historical only; Calendly has since been retired.

## 6. Clarity observations

**Not reviewed for this baseline.** Start with the top five pages by GA4 views after that export exists.
Use observations to explain behaviour, not as headline traffic totals. Record no student-identifying
information.

## 7. Three actions

1. **Shaun — finish GA4 administration:** resolve engineering items 19–22, including key events, the old
   booking conversion, the Internal Traffic filter and 14-month retention.
2. **CC with GA4/GTM access — verify and export:** test `page_view` on both hosts, add and test the
   WordPress Payhip/MailerLite GTM triggers, then complete the audience, acquisition and outcome sections
   of this baseline without backfilling unavailable history.
3. **CC/Shaun — act on the strongest search opportunity:** continue the already-tracked summary-guide
   rewrite (1,800 Google impressions, 0.39% CTR; 251 Google AI impressions, no clicks), then measure it
   in the next report rather than opening a second competing task.

## Caveats

- GA4 counts only consenting visitors; embedded activities pages do not load the repo's GTM.
- No reliable activities GA4 history exists before 2026-11-24.
- Search impressions, GA4 views and AI citations measure different things and are never combined.
- The Google total includes a large seasonal Advent-post spike.
- Bing and Google windows differ; Bing's page-traffic export does not state its window.
