# Social posts

One file per post in `posts/`, named `YYYY-MM-DD-short-name.txt`. Merging the PR that adds a
file is the approval: `.github/workflows/social-post.yml` sends it once its time has passed and
records it in `posted.json` (never edit that by hand, except to delete a line to resend).

```
at: 2026-12-01T17:00+01:00
to: facebook, linkedin, x
link: https://activities.englishonline.training/9c-halloween.html
---
The post text. Blank lines are kept.
```

- `at:` Berlin time with its offset: `+01:00` in winter, `+02:00` from the last Sunday of March to
  the last Sunday of October.
- `to:` any of `facebook`, `linkedin`, `x`. Write a separate file per network when the audiences
  need different text (Facebook = learners, LinkedIn = teachers).
- `link:` optional. Facebook and LinkedIn show it as a preview card; on X it is added after the text.
  Links to our own sites get `utm_source=<network>&utm_medium=social&utm_campaign=<file name>` added
  when sent, so GA4 shows which post brought each visit. Write the plain URL.
- `slides:` optional, Facebook and LinkedIn only: the name of a folder in `slides/`. Facebook shows its
  images, LinkedIn its PDF as pages to swipe, and the link goes at the end of the text. To make a deck,
  write `slides/<name>/slides.txt` (format: top of `scripts/build-social-slides.js`), run
  `node scripts/build-social-slides.js <name>`, and commit the whole folder.
- No `link:` and no `slides:` = a text-only post.
- X: 280 characters, a link counts as 23. `node scripts/social-post.js --check` tests every file.
- To cancel a post before it goes out, delete its file on `main`.
- Reddit and YouTube are not automated: Reddit's learner communities ban scheduled self-promotion,
  and YouTube needs a video.

Results by format: `scorecard.md`, made every Sunday from `metrics.csv` by `scripts/social-scorecard.js`.

Setup and token renewal: `docs/social-media-setup.md`.
