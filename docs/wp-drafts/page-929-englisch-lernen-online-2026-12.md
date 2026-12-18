# Draft: "englisch lernen online", page 929 `/willkommen/wie-kann-ich-englisch-lernen/` and the homepage

Drafted 2026-12-18 from the coordinator item `lp-englisch-lernen-online-page` (blog loop report 2026-12-09,
outside the repo). **Nothing here is live.** Applying it is a live WordPress write (rule 7) and, for the
homepage, a theme edit: Shaun approves both first. Read live 2026-12-18 with `context: "edit"` and the
rendered head, no write. Page 929 last modified 2026-11-23 16:12.

- **Type:** page 929, German, "Sie". Audience: adults who want to learn English at home or online.
- **Why:** Search Console, 2026-11-07 to 12-04, page 929: "englisch lernen online" 65 impressions (pos 66),
  "englisch online lernen" 64 (pos 69), "online englisch lernen" 53 (pos 73), "online lernen englisch" 39 (pos 63),
  "englisch lernen im internet" 24 (pos 76), "english online lernen" 22 (pos 67); 0 clicks. The homepage gets the
  same query at a better position: "englisch lernen online" 26 impressions (pos 31), "englisch online lernen" 21 (pos 32).
  Page 929 says "online" once, in the H2 list; its `<title>` is the bare H1 "Wie kann ich Englisch lernen?".
- **Plan:** make page 929 the German page for "Englisch online lernen" (title, meta, intro, links), and give the
  English homepage one German link to it with that anchor text, so the two pages stop competing with mixed signals.
- **Commercial-intent tag (rule 11):** `/business-english/` (page 1965), linked from the new practice section.

## Rule 8: what the new version loses

**Page 929: nothing lost.** The H1, URL, all nine tip headings and their anchors, the `/activities/` link, the
`mailto:learn@englishonline.training` line and the comment prompt stay. The two opening paragraphs are replaced
(generic text with no link and no keyword; the replacement keeps their two points, "for work and life" and
"beginners and improvers"). One H2 is reworded; its anchor `#besuchen-sie-einen-englisch-kurs` is kept.

**Homepage: nothing lost.** One line is added; nothing is removed.

**Format note:** page 929's stored content has no block comments (classic HTML paragraphs). Keep it that way:
send the edited HTML as it is, do not convert it to blocks.

## A. Page 929: SEO title (Jetpack `jetpack_seo_html_title`, now empty)

**Old:** none, so the `<title>` is the H1: "Wie kann ich Englisch lernen?"

**New (54 chars):** Englisch online lernen: 9 Tipps und kostenlose Übungen

Title field and H1 stay "Wie kann ich Englisch lernen?" (it matches the URL and the question query).
Send `meta` alone in its own `pages.update` call, without `content`.

## B. Page 929: meta description (`advanced_seo_description`)

**Old (145 chars):** Wie kann ich Englisch lernen? Praktische Tipps, mit denen Sie Ihre Englischkenntnisse für Beruf und Alltag Schritt für Schritt verbessern können.

**New (143 chars):** Englisch online lernen, zu Hause und in kleinen Schritten: 9 praktische Tipps und kostenlose Übungen mit sofortiger Auswertung. Ohne Anmeldung.

## C. Page 929: intro (replace the first two paragraphs)

**Old:**

> Englisch zu lernen kann eine wertvolle Investition in Ihre persönliche und berufliche Entwicklung sein. Es eröffnet Ihnen neue Kommunikationsmöglichkeiten und ermöglicht Ihnen den Zugang zu einer Fülle von Informationen und Ressourcen in einer Sprache, die weltweit weit verbreitet ist.
>
> Egal, ob Sie Anfänger sind oder Ihre vorhandenen Kenntnisse verbessern möchten, es gibt viele Möglichkeiten, Englisch zu lernen. Von traditionellen Kursen und Lehrbüchern bis hin zu Online-Kursen und Immersionserfahrungen gibt es eine Vielzahl von Möglichkeiten, die den unterschiedlichsten Lernstilen und Zielen gerecht werden. Mit Engagement und konsequenter Praxis können Sie Ihr Selbstvertrauen und Ihre Sprachkenntnisse verbessern und Ihre Lernziele erreichen.

**New:**

```html
<p class="wp-block-paragraph">Englisch lernen Sie am besten in kleinen Schritten: jeden Tag ein wenig üben und die Sprache so oft wie möglich im Alltag benutzen. Das gilt für Anfänger und für alle, die ihr Englisch für Beruf und Alltag auffrischen möchten.</p>
<p class="wp-block-paragraph">Englisch online lernen geht dabei besonders einfach. Auf dieser Seite finden Sie <a href="https://englishonline.training/activities/">kostenlose interaktive Englisch-Übungen</a> mit sofortiger Auswertung, ohne Anmeldung. Unten stehen 9 Tipps, wie Sie Englisch zu Hause und online lernen.</p>
```

## D. Page 929: the practice tip (H2 reworded, body expanded)

**Old:**

```html
<h2 class="wp-block-heading" id="besuchen-sie-einen-englisch-kurs">Üben Sie mit interaktiven Übungen:</h2>
<p class="wp-block-paragraph">Testen Sie die <a href="https://englishonline.training/activities/" target="_blank" rel="noreferrer noopener">kostenlosen interaktiven Übungen</a> auf dieser Seite — automatische Auswertung, keine Anmeldung, nach Niveau und Thema sortiert.</p>
```

**New:**

```html
<h2 class="wp-block-heading" id="besuchen-sie-einen-englisch-kurs">Englisch online lernen mit interaktiven Übungen:</h2>
<p class="wp-block-paragraph">Testen Sie die <a href="https://englishonline.training/activities/" target="_blank" rel="noreferrer noopener">kostenlosen interaktiven Übungen</a> auf dieser Seite — automatische Auswertung, keine Anmeldung, nach Niveau und Thema sortiert. Wählen Sie den Bereich, der zu Ihrem Ziel passt:</p>
<ul class="wp-block-list">
<li><a href="https://activities.englishonline.training/themen/">Englische Grammatik mit Erklärung auf Deutsch</a>: Zeiten, if-Sätze, Passiv und mehr.</li>
<li><a href="https://englishonline.training/business-english/">Englisch für den Beruf</a>: Übungen zu E-Mails, Meetings und Präsentationen, dazu Englischtraining für Firmen und Teams.</li>
<li><a href="https://englishonline.training/it-english/">Englisch für IT-Berufe</a>: Tickets, Sprint-Reviews und Statusberichte.</li>
<li><a href="https://englishonline.training/fuer-eltern/">Für Eltern</a>: kostenlose Übungen für Ihr Kind, Klasse 7 bis 10, MSA und Abitur.</li>
</ul>
```

`/business-english/` (page 1965) is the company training page; it links to the 20 Business English exercises
(checked 2026-12-18), so the line's wording holds.

## E. Homepage: one German link (theme edit)

The homepage `<h1>` and hero come from the EOT Modern theme's front-page template, not page 60
(`docs/wp-fixes-2026-11-19.md`), and the theme is not in this repo. So this is a theme edit in Shaun's zip,
or a block Shaun adds in the Site Editor.

**Where:** directly under the "What are you learning for?" cards (rendered H2), before "Hi, I'm Shaun".

**New line:**

```html
<p lang="de">Auf Deutsch: <a href="https://englishonline.training/willkommen/wie-kann-ich-englisch-lernen/">Englisch online lernen – 9 Tipps und kostenlose Übungen</a></p>
```

`lang="de"` keeps screen readers right on an English page (learning-design check 9 spirit; WCAG 3.1.2).
Homepage `<title>` and meta: no change here. The open title proposal is `docs/wp-fixes-2026-11-19.md` section 3.

## Not proposed

- No new page: the 929 URL already ranks for these queries, and rule 12 caps new SEO pages.
- No change to the nine tips: the item asked for title, intro and links.

## Fact check

| Item | Class | Note |
|---|---|---|
| "9 Tipps" | Confirmed | Page 929 has nine H2 tips. |
| "sofortige Auswertung, ohne Anmeldung" | Confirmed | The page already says "automatische Auswertung, keine Anmeldung"; exercise pages need no account. |
| Link targets | Confirmed | Pages 1763, 1965, 1997, 2359 published (checked 2026-12-18); `themen/index.html` in this repo. |
| "Klasse 7 bis 10, MSA und Abitur" | Confirmed | `/fuer-eltern/` meta description (read 2026-12-18). |
| Search figures | Confirmed | `docs/gsc-data/2026-12-06/main-page,query-2026-11-07_2026-12-04.csv`. |
