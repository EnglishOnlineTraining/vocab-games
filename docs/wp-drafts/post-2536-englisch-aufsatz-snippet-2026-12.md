# Draft: post 2536, Englisch Aufsatz snippet (second pass)

Drafted 2026-12-18 for Shaun's decision of the same day (Tier 17.4 item 3). **Nothing here is live.** Applying it is a live
WordPress write (rule 7): Shaun approves it first. Read live 2026-12-18 with `context: "edit"`, no write.

- **URL (keep):** `/2026/11/02/englisch-aufsatz-fehler-vermeiden/` (post 2536, German, "du").
- **Query data:** "englisch aufsatz" 7 impr, pos 16.6; page 155 impr, 1.3% CTR (per-page review row 8; the 2026-12-06 pull shows 164 impr, 2 clicks, pos 9.3).
- **Important:** the first snippet fix from `wp-pending-edits-2026-12-05-per-page.md` is **already live** (post modified 2026-12-05 19:19). The
  "old" below is that live version, so this is a second pass, not a repeat. The 1.3% figure is mostly from before it went live; re-measure
  before applying (Tier 29.3 says the 2536 edit needs 28 days).

## Rule 8: what the new version loses

**Nothing lost.** Only the SEO title, the meta description and one added sentence before the first paragraph change. H1, all five
"Fehler" H2s, the checklist, the three exercise links, the image and the CTA stay. Index state unchanged (`jetpack_seo_noindex` false).

## Old (live) → new

**SEO title** (`jetpack_seo_html_title`)
- Old (60 chars): Englisch-Aufsatz: 5 häufige Fehler und wie du sie vermeidest
- New (60 chars): Englisch Aufsatz: 5 Fehler, die Punkte kosten, und die Fixes

**Meta** (`advanced_seo_description`)
- Old (148 chars): Im Englisch-Aufsatz gehen Punkte an fünf Fehlern verloren: Übersetzungsdeutsch, Aufzählung, Floskeln. Mit Beispielen, Fixes und kostenlosen Übungen.
- New (137 chars): Englisch Aufsatz schreiben: Diese 5 Fehler kosten die meisten Punkte. Mit Beispielen, Fixes, 5-Fragen-Checkliste und kostenlosen Übungen.

**First sentence** (optional; new `<p>` before "Jonas schreibt seine erste Abitur-Erprobungsklausur …")
- Old: the post opens with the Jonas story.
- New: `<p>Ein Englisch Aufsatz verliert Punkte selten wegen der Grammatik, sondern wegen derselben fünf Fehler. Hier sind sie, mit Beispielen und einer Checkliste für die Abgabe.</p>`

## Why
- The query is the task ("englisch aufsatz"), written without a hyphen; the live snippet uses "Englisch-Aufsatz". The new title and meta use the unhyphenated form the searcher types, and say what the reader gets (cost in points, fixes, checklist).
- The meta now promises the five-question checklist, which the post has ("Die fünf Fragen vor dem Abgeben").
- The new first sentence puts the query phrase and the answer first; the Jonas story follows as the example. H1 is not changed.
- Honest limit: 7 impressions for the query is thin. This is a snippet test, not a ranking fix; the gain is more likely on the page's other queries.

## Fact check
No figure, date or study is introduced. "Fünf Fehler", "Checkliste" and "kostenlose Übungen" restate the live post.
"Selten wegen der Grammatik" restates the live line "Keiner davon ist Grammatik" in a softer form (Fehler 1 touches simple past, so "keiner" is slightly strong in the live text).

## Apply plan (when Shaun says yes)
Fetch 2536 with `context: "edit"`, set the two meta fields, insert the sentence as one string at the start of `content`, write, re-read. Log revision id and the baseline (155-164 impr, 1.3%) under Tier 20 "Runs".
