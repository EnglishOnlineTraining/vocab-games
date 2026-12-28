# Draft: post 2032, Zusammenfassung / Summary (AI target 2)

Drafted 2026-12-11 from `docs/ai-citation-analysis-2026-12-06.md` section 3, target 2. **Live:** block A was in the live content on 2026-12-28 (post last modified 2026-12-18 15:08).
Applying it is a live WordPress write (rule 7): Shaun approves it first. Read live 2026-12-11 with
`context: "edit"`, no write. **Live post was modified 2026-12-10 07:25**, after the analysis; this draft is written
against that state.

- **URL (keep):** `/2026/07/07/wie-schreibt-man-eine-gute-zusammenfassung-auf-englisch-schritt-fur-schritt-furs-abitur/`
- **Type:** post, German, "Sie". Audience: Abitur students and parents.
- **Why:** Bing 155 + 36 + 15 citations for "wie schreibt man eine summary in englisch" (29 to 33% share); Google 1,800 impressions, 7 clicks, pos 11.1.

## What the 9-10 Dec edits already did (so this draft does not repeat them)
- H1 and SEO title already contain "Zusammenfassung auf Englisch (Summary)".
- The H2 "In welcher Zeitform schreibt man eine Summary?" **already exists** as the first H2, with the answer first.
- The lead already says: Überblickssatz, Simple Present, eigene Worte, ohne Zitate, ohne Meinung.
- "Summary oder Inhaltsangabe?", an example summary and the "Fehler 3" fix are in.

So the open gap is only the **steps in 5 short lines** at the very top.

## Rule 8: what the new version loses

**Nothing lost.** One block is added; no text, heading, link or CTA is removed or reworded. The H1, SEO title
(`Zusammenfassung auf Englisch (Summary): Aufbau & Beispiel`), meta description, the Zeitform H2 and all links stay.

## Old vs new

### Unchanged (checked live)
- H1: Zusammenfassung auf Englisch (Summary) schreiben: Schritt für Schritt fürs Abitur
- SEO title (57 chars): Zusammenfassung auf Englisch (Summary): Aufbau & Beispiel
- Meta (155 chars): Zusammenfassung auf Englisch (Summary) fürs Abitur: Überblickssatz, richtige Zeitform, Beispiel-Summary und die 4 häufigsten Fehler. Mit kostenloser Übung.

### A. New block between the two lead paragraphs and the first H2

**Old:** none. The post goes from the second lead paragraph ("Dieser Leitfaden erklärt Schritt für Schritt …") straight to the H2 "In welcher Zeitform schreibt man eine Summary?".

**New** (classic HTML, same as the rest of the post):

```html
<p><strong>Eine Summary in 5 Zeilen:</strong></p>
<ol>
<li><strong>Überblickssatz:</strong> Autor, Texttyp, Thema und Hauptaussage in einem Satz.</li>
<li><strong>Hauptpunkte:</strong> nur das, wonach die Aufgabe fragt, meist in der Reihenfolge des Textes.</li>
<li><strong>Zeitform:</strong> Simple Present (<em>The author argues …</em>).</li>
<li><strong>Eigene Worte:</strong> umformulieren, keine Zitate.</li>
<li><strong>Keine Meinung:</strong> kein <em>I think</em>, keine Bewertung.</li>
</ol>
```

Placement: after the paragraph "Dieser Leitfaden erklärt …", before `<h2>In welcher Zeitform …`. The Zeitform H2 stays the first H2.

### B. Optional (Shaun decides): none other
Target 2 also asked for the Zeitform H2; it is already live, so no heading change is proposed.

## Fact check (fact-check-blogs)

| Claim in new block | Class | Note |
|---|---|---|
| Überblickssatz first, Simple Present, own words, no quotes, no opinion | Confirmed (on-page) | Restates what the post already says in "Die Struktur", "Sprache und Stil" and the steps list; same rules as the existing page. |
| "meist in der Reihenfolge des Textes" | Confirmed (on-page) | Same hedge as the live "in der Regel in der Reihenfolge … erscheinen". |
| "nur das, wonach die Aufgabe fragt" | Confirmed (on-page) | Live text: "Fassen Sie nur das zusammen, wonach die Aufgabe fragt". |

No new fact, figure or date is introduced. **Still unchecked:** the live claim "Im Englischen schreiben Sie aber keinen eigenen Einleitungsabsatz" and the operator list were not re-verified against a primary source (Berlin/Brandenburg Abitur documents) in this pass; they are not touched by this draft.

## Apply plan (when Shaun says yes)
Fetch 2032 with `context: "edit"`, insert block A as one string before the Zeitform H2, write, re-read, check the page renders. Do it separately from any other 2032 edit; log the revision id and baseline (Tier 20 "Runs").
