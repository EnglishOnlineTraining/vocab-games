# Draft: post 2038, Kommentar auf Englisch (AI target 8)

Drafted 2026-12-11 from `docs/ai-citation-analysis-2026-12-06.md` section 3, target 8. **Nothing here is live.**
Applying it is a live WordPress write (rule 7): Shaun approves it first. Read live 2026-12-11 with
`context: "edit"`, no write. Live post last modified 2026-11-23 20:45 (the batch link pass).

- **URL (keep):** `/2026/07/09/kommentar-auf-englisch-schreiben-schritt-fur-schritt-anleitung-furs-abitur/`
- **Type:** post, German, "Sie". Audience: Abitur students and parents.
- **Why:** Bing 28 citations for "comment englisch aufbau" (29% share), page 115; Google 118 impressions, 6 clicks, pos 6.3.
  The structure is explained, but only below the fold, after "Was ist ein Kommentar im Abitur?".

## Rule 8: what the new version loses

**Nothing lost.** One H2 and a 5-item list are added. The existing H2 "Die Struktur: So ist ein Kommentar aufgebaut",
the PEE section, the fill-in outline, the FAQ, links and CTA buttons all stay. SEO title and meta unchanged.

## Old vs new

### Unchanged (checked live)
- H1 / title: Kommentar auf Englisch schreiben: Schritt-für-Schritt-Anleitung fürs Abitur
- SEO title (56 chars): Kommentar auf Englisch schreiben: Aufbau, Beispiel & PEE
- Meta (156 chars): Kommentar auf Englisch fürs Abitur: Aufbau, PEE-Methode, eigene Meinung richtig einbringen, Beispielsätze und die vier Fehler, die am meisten Punkte kosten.

### A. New H2 and list directly under the intro

**Old:** the intro (two paragraphs) is followed by the H2 "Was ist ein Kommentar im Abitur?".

**New**, inserted after the paragraph "Dieser Leitfaden zeigt Schritt für Schritt …", before "Was ist ein Kommentar im Abitur?":

```html
<h2>Aufbau eines Kommentars auf Englisch: die 5 Teile</h2>
<ol>
<li><strong>Einleitung:</strong> Einstieg und <em>thesis statement</em> (Ihr Standpunkt in einem Satz).</li>
<li><strong>Argument 1:</strong> Point, Evidence, Explanation (PEE).</li>
<li><strong>Argument 2:</strong> wieder nach PEE, mit einem neuen Gedanken.</li>
<li><strong>Gegenargument:</strong> einen Einwand nennen und entkräften (<em>counter-argument</em>).</li>
<li><strong>Schluss:</strong> Standpunkt noch einmal in anderen Worten, kein neues Argument.</li>
</ol>
<p>Jeden Teil erklärt der Abschnitt „Die Struktur“ weiter unten.</p>
```

The 5 parts mirror the post's own fill-in outline ("Gliederung zum Ausfüllen": Einleitung, Argument 1, Argument 2, Gegenargument, Schluss).
No anchor links are added, because the live headings carry no ids (adding ids would be a further heading change).

### B. Not proposed
Renaming the later H2 "Die Struktur: So ist ein Kommentar aufgebaut". Two structure headings are acceptable here because the
first is a five-line overview and the second the full explanation; if Shaun prefers one, the alternative is to move the list
under the existing H2 and skip the new heading.

## Fact check (fact-check-blogs)

| Claim in new block | Class | Note |
|---|---|---|
| Five parts, order, PEE, counter-argument, no new argument in the Schluss | Confirmed (on-page) | Restates the live "Die Struktur" and "Gliederung zum Ausfüllen" sections. |
| "mindestens zwei bis drei" Hauptteil-Absätze | Not repeated | Live advice, not part of the new block. |

No new fact, figure or date is introduced. **Still unchecked:** the live statement that the Kommentar is "meistens" set as a reaction to a reading text was not re-verified against an official Abitur document; this draft does not touch it.

## Apply plan (when Shaun says yes)
Fetch 2038 with `context: "edit"`, insert block A as one string, write, re-read. Separate from any other 2038 edit; log revision id and baseline (Tier 20 "Runs").
