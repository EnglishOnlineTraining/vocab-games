# Worktrees and the main clone

> Moved from `CLAUDE.md` rule 5 on 2026-12-01. The rule itself (Shaun, 2026-11-15) stays in `CLAUDE.md`:
> never work in the main clone.

- Work in your own worktree on a new branch from `origin/main`. Never switch, create or commit on a
  branch in the main clone (`~/Claude Files/Code/vocab-games`): another session's uncommitted work may be
  there (on 2026-11-12 two sessions switched it between their branches twice in an hour).
- A session the desktop app or `/coordinate` starts already has a worktree. Any other desktop
  session enters one with the app's `EnterWorktree`. Cloud sessions use their own fresh clone.
- Do not create git worktrees or new clones by hand.
- A read-only look at main needs no branch: `git fetch`, then `git show origin/main:<path>`.
- Do not use the old clone at `Claude Files/vocab-games`; it can be far behind.
