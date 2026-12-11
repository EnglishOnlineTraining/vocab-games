# Good-vs-bad email images for post 1167

Prepared 2026-12-02 for the backlog item "side-by-side image per pair" (`docs/seo-backlog.md`, Tier 17b).
Post: <https://englishonline.training/good-vs-bad-when-writing-emails-in-english/> (WordPress ID 1167).
**WordPress is frozen until 2026-12-05; Shaun uploads and edits. Nothing here touches the live site.**

Images are 1200 px wide PNGs in `blog/`, built by `node scripts/render-email-pair-images.js`
(edit the `PAIRS` list there and re-run to change one). Each shows a shortened "Weak" and "Better" email
side by side, the key changes highlighted, and a three-line "What changed" box. The full emails and the
"What changed" paragraphs stay in the post.

**Insertion rule (CLAUDE.md rule 8): nothing lost.** Each image goes in as a new image block directly
*after* the "What changed: …" paragraph of its pair. No text, heading, link or block is removed or edited.
In the media library set Alt text to the line below, leave Caption empty (the text is already in the post),
and let WordPress keep the descriptive file name.

| # | File | Insert after |
|---|---|---|
| 1 | `blog/good-vs-bad-email-1-meeting-request.png` | the "What changed" paragraph under "1. Asking for a meeting" |
| 2 | `blog/good-vs-bad-email-2-report-request.png` | the "What changed" paragraph under "2. Asking for a report" |
| 3 | `blog/good-vs-bad-email-3-answering-a-complaint.png` | the "What changed" paragraph under "3. Answering a complaint" |
| 4 | `blog/good-vs-bad-email-4-extension-request.png` | the "What changed" paragraph under "4. A student asking a teacher for more time" |

## Alt text

1. `Weak and better email asking for a meeting side by side: the weak one has the subject "Meeting", "Hey" and "tomorrow"; the better one names the topic, greets Mr Smith and proposes Thursday, 25 March, at 10:00.`
2. `Weak and better email asking for a report side by side: the weak one has the subject "Urgent" and "ASAP"; the better one names the Q1 sales report, gives the reason and asks for it by tomorrow at noon.`
3. `Weak and better reply to a complaint side by side: the weak one blames the courier and says "next week"; the better one thanks the customer, apologises, explains the delay and gives a delivery date and tracking number.`
4. `Weak and better email from a student asking for an extension side by side: the weak one has no subject, no greeting and "thx"; the better one has a clear subject, greets Ms Weber, gives a reason and asks to hand in on Monday.`

## Check after inserting
Each image sits below its pair on a phone width without sideways scrolling, and the post text is unchanged.
