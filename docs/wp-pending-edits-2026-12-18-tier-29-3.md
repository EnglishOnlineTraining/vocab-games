# Tier 29.3 low-CTR snippets: status and the one edit left (2026-12-18)

**Applied 2026-12-18:** Shaun approved the 2489 edit below; it is live (title and meta only).
Live fields were read on 2026-12-18 through the WordPress.com API (`context: "edit"`, site 65893384).
Limits: SEO title ≤ 60, meta ≤ 155 characters.

## Status of the four pages

| Page | Post | SEO title + meta | State |
|---|---|---|---|
| `mediation-englisch-abitur-verstehen` | 2559 | Matches the 2026-11-23 draft | **Done, live since 2026-12-05** |
| `abitur-englisch-2027-aenderungen` | 2520 | Matches the 2026-11-23 draft | **Done, live since 2026-12-05** |
| `englisch-aufsatz-fehler-vermeiden` | 2536 | Matches the 2026-11-23 draft | **Done, live since 2026-12-05** |
| `afb-123-explained-english-exams` | 2489 | The edit below | **Done, applied 2026-12-18 with Shaun's OK (re-read, both fields match)** |

The three done pages need no new draft. Re-measure them in Search Console after 2027-01-03
(28 days from 2026-12-06), against the Tier 29 baseline: 2559 613 impr / 1.0%, 2520 581 / 1.4%,
2536 202 / 1.0%. Change them again only if CTR has not moved.

## Post 2489 — `/2026/10/06/afb-123-explained-english-exams/`

**Rule 8: nothing lost.** Only the Jetpack SEO title and meta description change. The H1, body, table,
both PDF links, internal links and the index state stay as they are.

**Why it is still needed:** the title is 67 characters, so Google cuts it. The table edit from PR #424
is live (the column now says "Task words you often meet at this level"), so the meta's promise of
"the operators for each level" no longer matches the page.

```diff
- SEO title (67): AFB 1, 2, 3 (I, II, III) in English: Anforderungsbereiche Explained
+ SEO title (57): AFB 1, 2, 3 Englisch Abitur: Anforderungsbereiche erklärt
- Meta (151): AFB I, II, III in one table: what each Anforderungsbereich asks in the English Abitur, the operators for each level, and a free worksheet with answers.
+ Meta (148): AFB 1, 2, 3 (I, II, III): what each Anforderungsbereich asks in the English Abitur, typical task words per level, and a free worksheet with answers.
```

**Choices:** the title leads with "AFB 1, 2, 3", the way people type the query ("afb 123", pos 6.8).
It is German and English on purpose: the searchers are German students of English. The meta now opens
with the same query form and keeps "I, II, III" for the Roman-numeral searches.

**How to apply (after Shaun's OK):** `posts.update` on 2489 with only `meta.jetpack_seo_html_title` and
`meta.advanced_seo_description`, then re-read with `context: "edit"` and check both fields.
