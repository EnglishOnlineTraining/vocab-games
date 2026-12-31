---
name: youtube-exercise-demo
description: "Make a YouTube demo of an englishonline.training exercise page: choose a horizontal 1920×1080 long-form walkthrough with chapters and SRT subtitles, or a vertical 1080×1920 Short with a 2-second hook and burned-in captions for sound-off viewing. Both are recorded as H.264 MP4 without ffmpeg and include an optimised title, description, tags and YouTube Studio quiz questions. Use whenever Shaun asks for an exercise demo, walkthrough video, screen recording of a page, YouTube video or Short, video description, subtitles/captions or quiz questions for a video, or says 'the next YouTube video' / 'next demo' / 'next Short'. Works through topics.md in order unless Shaun names a page, choosing the format from the topic and viewer's goal."
---

# YouTube exercise demo

Choose the format from the viewer's goal, not from a default preference for Shorts:

- **Long-form** is the default for IELTS reading, multi-feature or parent-facing explanations,
  and any full walkthrough that cannot fit comfortably under 3 minutes. It serves search intent
  and gives enough time for instruction, chapters and subtitles.
- **Short** is the default for one focused exercise or learning point that fits under 3 minutes
  without rushing. Feed rules are vertical, sound-off (burned-in captions) and a 2-second hook.
- An optional companion Short must be a separate, focused deliverable with its own hook, title
  and edit. Never upload a cropped copy or another export of the same walkthrough as a new video.

One run produces one primary video for one exercise page:

| File | Made by |
|---|---|
| `<unit>-short.mp4` (1080×1920, H.264, plays in QuickTime) | `record-demo.js` |
| `<unit>-demo.mp4` (1920×1080) and `chapters.txt` | `record-demo.js --horizontal` |
| `timeline.json` | either recorder |
| `youtube.md` — format-specific title, description, tags, quiz and publication receipt | you |

A long-form run also needs an `<unit>-demo.en.srt` (or `.de.srt` for `gr-`) that you write.
When both formats are planned, keep their metadata under clear `## Long-form` and `## Short`
headings, and preserve each recording's timeline as `timeline-long-form.json` or
`timeline-short.json`; the recorder otherwise overwrites `timeline.json`.

All of it goes in `~/Movies/eol-demos/<unit>/`, **never in the repo** (pushing to `main`
publishes to GitHub Pages). Shaun uploads by default; upload, post or publish only when Shaun
explicitly authorises it, including through a scheduled task with standing authorisation.

## 1. Pick the page and format

Take the first unticked page in [`topics.md`](topics.md), unless Shaun names one. Read its tier
note: it says the audience language, whether the page has explanations and any format preference.
Apply the format rules above before recording. One run publishes only the primary video; a
companion Short is optional and needs a separate explicit request, not an automatic second upload.

## 2. Writing boxes and hook

The recorder fills every gap from `data/answer-keys/<unit>.json` on its own, but free-writing
boxes need text. Find them with `grep -o '<textarea[^>]*id="[^"]*"' <unit>.html` (ignore
`copy-block`), **read each task's prompt**, and write a short model answer that fits it: 2–3
sentences at the page's level, English only, no names of real students.

The same JSON carries the **hook**: one line, ≤ 8 words, that names the learner's pain point
as a question or dare — the first 2 seconds decide the swipe. Base it on the page's grammar
point, not on clickbait the video doesn't deliver. Good: `Still mixing up "a" and "an"?`,
`Can you get 10/10 on reported speech?` Bad: `You won't believe this trick!`

Save as JSON in the out dir:

```json
{ "hook": "Still mixing up \"a\" and \"an\"?",
  "exD-text": "My neighbourhood is quiet. There is a park near the station, and the bakery on the corner sells the best bread in town." }
```

Optional boxes ("Before you read", not marked) can be left out.

## 3. Record

Run from the repo root (`~/"Claude Files/Code/vocab-games"`):

```bash
node .claude/skills/youtube-exercise-demo/record-demo.js <unit> ~/Movies/eol-demos/<unit> ~/Movies/eol-demos/<unit>/writing.json --keep-frames
```

It serves the repo on port 8795, opens the page in practise mode (this also skips the email
gate on `ielts-` pages), glides a red cursor dot over each gap, answers **one select gap wrong
on purpose** (one that has an explanation), presses Check, and ends on the score card and the
explanation for the wrong gap. A vertical run also shows the hook card for 2.6 s, narrates every
step with a caption bar (`bottom: 200px`, above the Shorts UI), and ends with a CTA caption.
Vertical steps hold ≥ 4 s; a Short must stay **under 3 minutes**. If it cannot, switch to a
horizontal long-form recording rather than cutting essential teaching or rushing the steps.

Use `--horizontal` for every long-form run, whether selected by the format rules or requested by
Shaun: then each step holds ≥ 11 s (YouTube ignores chapters under 10 s), no hook card or caption
bar is shown, and `chapters.txt` is written. It prints the chapters, and warns when there are
fewer than 3.

The vertical page is laid out at 720×1280 and captured at 1.5×, so the video is 1080×1920
(horizontal: 1280×720 at 1.5× = 1920×1080). Capture runs at about 19 fps, and encoding takes
a few minutes. `--keep-frames` keeps `frames/` (about 160 MB a minute) so
a bitrate change or trim doesn't need a re-record:
`swift -suppress-warnings .claude/skills/youtube-exercise-demo/frames2mp4.swift <out dir>/frames <out.mp4>`.
Delete `frames/` once the stills check in step 4 passes.

If anything fails, the scripts print a one-line reason and exit non-zero; no MP4 or chapters
are written for a failed encode.

If it stops with `Step N would not continue`, a required writing box had no text: add it to
`writing.json` and run again. "Not found on the page, skipped" lists answer-key gaps the page
doesn't have; fine unless it's most of them.

### Abitur pages (`record-abitur.js`)

Abitur pages don't fit `record-demo.js`: no answer-key JSON, no practise mode, exercises are
`ex1Data`/`ex2Data`/`ex3Data` const globals on the page itself, and there is no explanation
ending (`timeline.json` always reports `"explanationShown": false` — never mention
explanations for these). Use `record-abitur.js` instead for a vertical Short, with the same
output and writing-file arguments:

```bash
node .claude/skills/youtube-exercise-demo/record-abitur.js <unit> ~/Movies/eol-demos/<unit> ~/Movies/eol-demos/<unit>/writing.json --keep-frames
```

This recorder has no horizontal mode. If an authorised Abitur walkthrough cannot fit a Short,
stop and tell Shaun rather than cutting essential content or claiming to produce long-form.

`writing.json` carries the hook plus the long analysis paragraph for the writing exercise
(150–200 words, matching the page's rubric). The recorder fills Ex1 matching selects, Ex2/Ex3
multiple choice and Ex4 ordering from the page's own data, types the essay, ticks the rubric
self-check, and ends on the "All Exercises Complete!" score screen. One Ex1 select is still
answered wrong on purpose (a non-explanation one — the page has none) so the red ✗ moment is
kept. Steps 4, 5, 7 and 8 apply unchanged.

## 4. Check the video

Pull stills at 1 s (the hook card), at each timeline step plus 2 s, and at 3 s and 8 s before
the end, and look at them:

```bash
mkdir -p /tmp/eol-check && swift -suppress-warnings .claude/skills/youtube-exercise-demo/check-frames.swift ~/Movies/eol-demos/<unit>/<unit>-short.mp4 /tmp/eol-check 1 10 24 …
```

For every format, confirm no cookie banner, visibly filled gaps, a red ✗ on the wrong gap after
Check, the score card and (when `timeline.json` says `"explanationShown": true`) the explanation.
For a Short, also confirm the hook text is spelled right and fills the screen, the caption bar is
readable on every later still, and the CTA caption appears at the end. A long-form recording has
no hook card, caption bar or CTA caption; use `<unit>-demo.mp4` in the command above.

Don't check with a browser: headless Chromium draws `<video>` frames blank, and the app's
browser pane screenshots hardware-decoded video as black. Only `check-frames.swift` is reliable.

## 5. Write `youtube.md`

Base every claim on what the video shows: `timeline.json` and the stills, not the page. If
`explanationShown` is false, don't mention explanations anywhere.

**Short (vertical):**
- **Title** — ≤ 60 characters so it doesn't truncate in the feed; **default to a question
  that names the pain point** (channel analytics 2026-11: the question-title Short
  outperformed statement titles ~20× on feed distribution), main search phrase first, 2–3
  hashtags at the end (e.g. `#englishgrammar #learnenglish`), no clickbait beyond what the
  video shows: `Still mixing up a and an? #englishgrammar #learnenglish`.
- **Description** — first ~100 characters: what it practises + the page link
  `https://activities.englishonline.training/<unit>.html` (Shorts show little text; the link
  must come first). 1–2 sentences on how the exercise works, link to
  `https://activities.englishonline.training/`, `📧 learn@englishonline.training` (the only
  public email). No CHAPTERS block: Shorts don't display chapters.
- **Hashtags** — 3–5, include `#shorts`; put them in the description.
- **Tags** — 12–15 comma-separated search phrases, under 500 characters in total.

**Horizontal (`--horizontal`):** title ≤ 70 characters; description as before with the
`⏱️ CHAPTERS` block copied from `chapters.txt` exactly (reword titles into plain descriptions
if needed but **keep every timestamp**; chapters only work with ≥ 3 entries, the first at
0:00, each ≥ 10 s — if `chapters.txt` has fewer than 3 lines, leave the block out);
`✅ WHAT YOU GET` bullets, `👩‍🏫 WHO IT'S FOR` (for `esl-` pages take the `cefr` field
from `esl-grammar-pool.json`; for other pages name the audience, not a level, unless
`docs/claude-reference/years-and-topics.md` states one; don't guess), site link, email, 3–5
hashtags.

Never name Klett or the school.

**Quiz** (YouTube Studio → Quizzes; the tab only shows on some channels; otherwise it works
as a pinned comment or Community post): 5–6 multiple-choice questions, 3 options, one correct,
a one-sentence explanation each. Test the page's grammar point with **new sentences**: never
reuse the page's own items. Quizzes don't attach to Shorts on all channels — offer it as a
pinned comment there.

**Notes for Shaun** — flag what he should know before uploading: the captions are burned in
so the video works muted (suggest YouTube Studio's free audio library for background music),
the German site text visible on screen ("Übungsmodus", "Übung abgeschlossen!", "Note 2
(Gut)") on English-audience videos, and anything odd in the stills.

## 6. Subtitles (SRT) — horizontal only

A Short's captions are burned in, so no SRT is needed. For a horizontal video: 8–12 cues,
each 3–7 s, saying what is happening on screen. Keep every cue inside its chapter's time
window from `chapters.txt`; you don't know exact click times, so don't time cues to single
clicks. Last cue: the site link. Upload as YouTube Studio → Subtitles → Add language →
Upload file → "With timing".

## 7. Publication safety — mandatory for every authorised upload

Keep one canonical YouTube video per unit **and format**. An existing long-form video does not
block a genuinely distinct companion Short, or vice versa; it does block another upload of that
same format. Never infer publication status from the checkbox alone: an unticked topic means
**unknown**, not unpublished. A tick without a URL is a legacy record, not proof that a new
upload is needed.

Before recording when local output for the chosen format already exists, and again immediately
before every upload:

1. Read `topics.md` and the unit's `youtube.md`. If either records a canonical YouTube URL for
   the chosen format, verify that video in Studio and finish the bookkeeping without uploading
   another copy. A receipt for the other format does not prove this format has been uploaded.
2. In the relevant Studio list — **Videos** for horizontal or **Shorts** for vertical — search
   for the exact prepared title and the full exercise URL
   (`https://activities.englishonline.training/<unit>.html`). Never search only for the local
   unit slug. Public, scheduled, private and unlisted copies all count as existing uploads.
3. If either search finds a matching video of the chosen format, stop. Record that existing video
   as canonical in `youtube.md` and `topics.md`; do not create another upload. If Studio is blank,
   the search did not apply, results are ambiguous, or authentication fails, stop without
   publishing and without guessing which match is canonical.

As soon as YouTube confirms publication, copy its video ID and URL and immediately add the
receipt for the chosen format to the unit's `youtube.md`, before closing the dialog or doing any
other work:

```markdown
## Publication — Long-form

- Canonical URL: <canonical YouTube URL>
- Video ID: <YouTube video ID>
- Published: <YYYY-MM-DD>
- Visibility: <actual visibility>
```

Use `## Publication — Short` for a vertical upload. An existing unlabelled `## Publication`
receipt is a legacy Short receipt. Then verify that same video ID appears with the requested
visibility in the relevant Studio list. Only after that, tick the topic with its date, format and
canonical URL. If a publish action's result is unclear, never click Publish again: inspect Studio
and the local receipt first. Replacing or removing an existing canonical video requires a separate
explicit request from Shaun.

## 8. Finish

For local-only deliverables, tick the page in `topics.md` with the date and format, and add a note
if anything differed (e.g. "no explanation shown"). For an authorised upload, use
`- [x] <unit> — <topic> — YYYY-MM-DD — Long-form: <canonical YouTube URL>` or `Short: <URL>` after
the publication checks above. If a companion is added later, append its format, date and URL to
the existing topic row rather than adding another topic. That is the only repo change, so commit
it on a branch and don't push without asking. Give Shaun the folder path, the MP4 and `youtube.md`.

## Language

- `esl-`, `ielts-`, `be-`, `it-`: everything English, including the hook and (they're
  burned in) captions.
- `gr-` pages target German search: hook, title, description and tags in German; quiz
  questions stay English, since they test English. Ask before recording: the recorder's
  built-in caption lines ("Checking the answers", "Your score", "Here's why it's wrong",
  the CTA) are English, so for `gr-` pages say so in Notes for Shaun.
- Never make videos of timed tests or vocab tests (they'd give the answers away), or of
  school-class pages without asking.

## Known traps (each cost time on the first run)

- **Playwright's `recordVideo` keeps only the first frame on this macOS** (a white page). That's
  why the recorder screenshots in a loop and `frames2mp4.swift` encodes them with AVFoundation.
- **There is no full ffmpeg.** Playwright's bundled one (`~/Library/Caches/ms-playwright/ffmpeg-*`)
  only writes VP8 WebM and can't write images, and its WebMs have no seek index (players can't
  scrub them; QuickTime won't open them). Use the MP4 path.
- **The analytics banner** covers the bottom of every frame unless `eol_consent` is set first;
  the recorder pre-declines it.
- **`check-frames.swift` crashes on a time past the end of the video**; it skips those now, but
  read the printed duration.
- **The Shorts UI covers the lower strip** of a vertical video (title, channel, like buttons):
  that's why the caption bar sits at `bottom: 200px`, not at the bottom edge.
