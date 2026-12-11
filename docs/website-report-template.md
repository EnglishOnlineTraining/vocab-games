# Website report — YYYY-MM

Copy this file to `docs/website-report-YYYY-MM.md` for the early-month website pull. Use the last
28 days and the previous 28 days where the source supports it; otherwise name the source's window.
Write **Not exported** or **Not available** for missing data, never zero. Add year-on-year comparisons
only when the same reliable measurement existed a year earlier.

- **Current window:** YYYY-MM-DD to YYYY-MM-DD
- **Previous window:** YYYY-MM-DD to YYYY-MM-DD
- **GA4:** property `343028725`; streams `G-F3E7NK2FVQ` (WordPress) and `G-433XX61W7J` (activities)
- **Other sources:** Search Console, Bing Webmaster Tools, Microsoft Clarity, `_social/results.md`

## Metric meanings

- **GA4 views, users and sessions** measure recorded site usage after analytics consent. They are not
  Search Console impressions and do not count every visitor.
- **Search clicks and impressions** measure search results. Keep Google and Bing windows explicit.
- **AI impressions, clicks and citations** are separate measures. Google AI features and Bing/Copilot
  citations are not interchangeable and must not be added together.
- Use property-level GA4 totals for the whole property. Hostname breakdowns can overlap and must not be
  summed to recreate property totals.

## 1. Measurement status

| Check | Status and evidence |
|---|---|
| GA4 `page_view` verified on both hosts | |
| Internal Traffic filter active; dynamic home IP checked | |
| `file_download`, `payhip_click`, `mailerlite_click` verified and marked as key events | |
| WordPress Payhip/MailerLite GTM triggers verified | |
| GA4 event-data retention set to 14 months | |
| Known tracking gaps or consent limitations | |

## 2. Audience — GA4

| Host / property total | Views | Users | Sessions | Engagement rate | Previous 28d |
|---|---:|---:|---:|---:|---:|
| `englishonline.training` | | | | | |
| `activities.englishonline.training` | | | | | |
| Property total (not a sum of the rows above) | | | | | |

### Top pages

| Hostname + page path | Views | Users | Previous views | Note |
|---|---:|---:|---:|---|
| | | | | |

## 3. Acquisition and outcomes — GA4

| Source / medium or session campaign | Sessions | Engagement rate | Key events | Previous sessions |
|---|---:|---:|---:|---:|
| | | | | |

| Outcome | Count | Previous 28d | Coverage / caveat |
|---|---:|---:|---|
| `file_download` | | | |
| `payhip_click` | | | |
| `mailerlite_click` | | | |
| Booking / enquiry (only if deliberately tracked) | | | |

For social, use `utm_source`, `utm_medium` and `utm_campaign` (the post filename). Include zero results
when GA4 actually reports zero; distinguish that from a missing report. Append the short working log to
`_social/results.md`. Do not change the social mix until at least four weeks of comparable data exist.

## 4. Google Search Console

| Property | Clicks | Impressions | CTR | Previous 28d |
|---|---:|---:|---:|---:|
| Main domain property | | | | |
| Activities host alone | | | | |

Use the daily export for totals: query rows hide some queries. Name any page that distorts the total,
such as a seasonal post.

| Page | Clicks | Impressions | CTR | Position | Action |
|---|---:|---:|---:|---:|---|
| | | | | | |

## 5. AI and Bing visibility

| Source and window | Clicks / citations | Impressions | Main finding |
|---|---:|---:|---|
| Google AI features | | | |
| Bing/Copilot | | | |

Keep the Google AI and Bing/Copilot tables separate when their windows differ. Do not infer visits from
citation counts.

## 6. Clarity observations

Review roughly the top five pages by GA4 views and important conversion pages. Record only actionable,
non-identifying observations; Clarity explains behaviour rather than supplying headline traffic totals.

| Page | Observation | Proposed change |
|---|---|---|
| | | |

## 7. Conclusions and three actions

1. **Owner — action:** evidence and expected result.
2. **Owner — action:** evidence and expected result.
3. **Owner — action:** evidence and expected result.

## Caveats

Record consent undercounting, internal-filter status, tracking interruptions, partial windows and seasonal
outliers here. Do not hide a missing export by substituting Search Console figures for GA4 visits.
