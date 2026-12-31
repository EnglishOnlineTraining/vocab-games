---
name: youtube-exercise-demo
description: "Make the YouTube videos for a topic: one full video plus three Shorts for an englishonline.training exercise page, tracked in topics.md so no topic stops at one Short. A Short is a scripted walkthrough recorded as 1080×1920 MP4 (no ffmpeg needed) that follows the feed rules — vertical, sound-off (burned-in caption bar, no voiceover needed), 2-second hook text card — plus a Shorts-optimised title, description and tags, and YouTube Studio quiz questions. The full video uses the --horizontal flag: a 1920×1080 walkthrough with chapters and an SRT subtitle file. Use whenever Shaun asks for an exercise demo, walkthrough video, screen recording of a page, YouTube video or Short, video description, subtitles/captions or quiz questions for a video, or says 'the next YouTube video' / 'next demo' / 'next Short'. Takes the next missing video from topics-status.js unless Shaun names a page."
---

# YouTube exercise demo

**Every topic gets one full video and three Shorts** (Shaun, 2026-12-30; backlog item 12.16). The first
13 topics each stopped at one Short, so `topics.md` now tracks all four and `topics-status.js`
checks it. Order: full video, then the three Shorts. A topic that already has one Short gets its
full video next. Making more Shorts first needs Shaun's OK.

- **Full video:** horizontal, `--horizontal`. It explains the whole point to people who searched for it.
- **Three Shorts:** vertical. Each shows **one different point** from the full video, with its own hook and
  title. The same walkthrough with a new title is a repeat, not a new Short.
- Each Short points to the full video (Studio → the Short → "Related video") once that is public.

Feed rules the Shorts are built around: **vertical** (1080×1920), **sound-off**
(caption bar burned into every frame, hook and CTA are on-screen text), **2-second hook**
(the video opens on a bold text card, not the page).

One run makes one video. A Short run produces:

| File | Made by |
|---|---|
| `<unit>-short.mp4` (1080×1920, H.264, plays in QuickTime) | `record-demo.js` |
| `timeline.json` | `record-demo.js` |
| `youtube.md` — title, description, tags, quiz | you |

A full-video run (`--horizontal`) produces: `<unit>-demo.mp4` (1920×1080), `chapters.txt`, plus an
`<unit>-demo.en.srt` (or `.de.srt` for `gr-`) that you write.

The recorder overwrites `timeline.json` and `<unit>-short.mp4` on the next run. Rename them after each
run by adding `-full`, `-short-1`, `-short-2` or `-short-3` before the extension, and keep each video's text
in `youtube.md` under its own heading: `## Full video`, `## Short 1`, `## Short 2`, `## Short 3`.

All of it goes in `~/Movies/eol-demos/<unit>/`, **never in the repo** (pushing to `main`
publishes to GitHub Pages). Shaun uploads to YouTube himself: never upload, post or publish.

## 1. Pick the page

Read [`performance.md`](performance.md) first: it holds the results of past Shorts and what to change next.

Run `node .claude/skills/youtube-exercise-demo/topics-status.js`. Fix any problem it reports, then take
its "Next" line: it names the page **and** which video is missing. If Shaun names a page, make what that
page still needs. If he asks for a Short and the page has no full video, tell him so first. Read its tier
note: it says the audience language and whether the page has explanations.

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
gate on `ielts-` pages), shows the hook card for 2.6 s, glides a red cursor dot over each gap,
answers **one select gap wrong on purpose** (one that has an explanation), presses Check, and
ends on the score card, the explanation for the wrong gap, and a CTA caption with the page
link. A caption bar (`bottom: 200px`, above the Shorts UI) narrates every step for muted
viewers. Steps hold ≥ 4 s; the video must stay **under 3 minutes** — the recorder warns when
it doesn't. That is the limit, not the goal: viewers left after 5–34 s on average, so see
"Length" in `performance.md`.

Add `--horizontal` for the full video: each step holds ≥ 11 s
(YouTube ignores chapters under 10 s), no hook card or caption bar is shown, and
`chapters.txt` is written. It prints the chapters, and warns when there are fewer than 3.

**What the recorder can't do yet.** Tell Shaun before you start a video that needs one of these:

- `--horizontal` films a silent walkthrough of the page (79 s in a test on
  the IELTS True/False/Not Given page, 2026-12-30). It has no voice, no teaching slides and no captions, so a full video that explains a topic also needs a script and a voice (Shaun decides whose).
- `record-demo.js` always films the whole page with the same deliberate mistake. For Shorts 2 and 3,
  cut a different part from a `--keep-frames` take, or film a different point by hand.
- `record-abitur.js` has no `--horizontal` mode: it ignores the flag and records a vertical Short.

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
explanations for these). Use `record-abitur.js` instead, same arguments:

```bash
node .claude/skills/youtube-exercise-demo/record-abitur.js <unit> ~/Movies/eol-demos/<unit> ~/Movies/eol-demos/<unit>/writing.json --keep-frames
```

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

For every video, confirm: no cookie banner, gaps visibly filled, a red ✗ on the wrong gap after
Check, the score card and (when `timeline.json` says `"explanationShown": true`) the explanation.
For a Short, also confirm that the hook text is spelled right and fills the screen, the caption bar is
readable on every later still, and the CTA caption is there at the end. A full video has no hook card,
caption bar or CTA caption; use `<unit>-demo.mp4` in the command above.

Don't check with a browser: headless Chromium draws `<video>` frames blank, and the app's
browser pane screenshots hardware-decoded video as black. Only `check-frames.swift` is reliable.

## 5. Write `youtube.md`

Base every claim on what the video shows: `timeline.json` and the stills, not the page. If
`explanationShown` is false, don't mention explanations anywhere.

**Short:**
- **Title** — ≤ 60 characters so it doesn't truncate in the feed; **start with the main
  search phrase**, then the pain point. A question is fine if it holds the search phrase, but
  a question alone does not bring views (`performance.md`, 2026-12-30). 2–3 hashtags at the
  end, no clickbait beyond what the video shows:
  `IELTS Matching Headings: avoid this trap #ielts #english`.
- **Description** — first ~100 characters: what it practises + the page link
  `https://activities.englishonline.training/<unit>.html` (Shorts show little text; the link
  must come first). 1–2 sentences on how the exercise works, link to
  `https://activities.englishonline.training/`, `📧 learn@englishonline.training` (the only
  public email). No CHAPTERS block: Shorts don't display chapters.
- **Hashtags** — 3–5, include `#shorts`; put them in the description.
- **Tags** — 12–15 comma-separated search phrases, under 500 characters in total.

**Full video (`--horizontal`):** title ≤ 70 characters; description as before with the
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
so the video works muted (background music from YouTube Studio's free audio library only when there is no voice:
never put music under a voice, Shaun, 2026-12-30; the Studio editor saves music permanently),
the German site text visible on screen ("Übungsmodus", "Übung abgeschlossen!", "Note 2
(Gut)") on English-audience videos, and anything odd in the stills.

## 6. Subtitles (SRT) — horizontal only

A Short's captions are burned in, so no SRT is needed. For a horizontal video: 8–12 cues,
each 3–7 s, saying what is happening on screen. Keep every cue inside its chapter's time
window from `chapters.txt`; you don't know exact click times, so don't time cues to single
clicks. Last cue: the site link. Upload as YouTube Studio → Subtitles → Add language →
Upload file → "With timing".

## 7. Publication safety — before and after every upload

A topic has four videos: one full video and three different Shorts. **Upload each of the four only
once.** One of them being online does not block the others; it does block a second upload of that
same video. `topics.md` counts what is made, not what is online, so never read "not uploaded" from it.

Before recording when local output for that video already exists, and again immediately before every
upload:

1. Read `topics.md` and the unit's `youtube.md`. If either records a YouTube URL for this video,
   check that video in Studio and finish the bookkeeping without uploading another copy. A receipt
   for one of the other three videos does not prove this one is online.
2. In the relevant Studio list — **Videos** for the full video, **Shorts** for a Short — search for the
   exact prepared title and the full exercise URL
   (`https://activities.englishonline.training/<unit>.html`). Never search only for the local
   unit slug. Public, scheduled, private and unlisted copies all count as existing uploads.
3. The topic's other Shorts share that URL, so open each match and compare its title and point.
   If one is this same video, stop: record it in `youtube.md` and `topics.md` and don't upload again.
   If Studio is blank, the search did not apply, results are ambiguous, or authentication fails,
   stop without publishing and without guessing.

As soon as YouTube confirms publication, copy the video ID and URL and add a receipt for that video to
the unit's `youtube.md`, before closing the dialog or doing any other work:

```markdown
## Publication — Full video

- Canonical URL: <YouTube URL>
- Video ID: <YouTube video ID>
- Published: <YYYY-MM-DD>
- Visibility: <actual visibility>
```

For a Short use `## Publication — Short 1` (or 2, 3). An older unlabelled `## Publication` receipt is
Short 1. Then check that the same video ID appears with the right visibility in the relevant Studio
list, and add its URL to the topic's line in `topics.md`. If the result of a publish click is unclear,
never click Publish again: look in Studio and at the receipt first. Replacing or removing a video that
is already online needs a separate explicit request from Shaun.

## 8. Finish

Update the topic's line in `topics.md` (`full:` date or `shorts:` count), and add a note if anything
differed (e.g. "no explanation shown"). Tick it only at one full video and three Shorts. Run
`topics-status.js` again: it must pass. In your reply, tell Shaun what the topic still needs, e.g.
"full video done, 2 Shorts to go". The topic line is the only repo change, so commit it on a branch and don't push
without asking. Give Shaun the folder path, the MP4 and `youtube.md`, and remind him to upload it
once only. Seven days after the upload, add its results to `performance.md`.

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
