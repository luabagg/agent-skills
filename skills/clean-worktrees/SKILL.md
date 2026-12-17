---
name: clean-worktrees
description: Use when asked to check for or remove unneeded git worktrees, or when a scheduled worktree cleanup runs.
---

# Clean worktrees

Repos: the ones the user names, otherwise the current repository.

For each repo, run `git fetch --prune origin`, then `git worktree list --porcelain`. Skip the first entry (the main checkout); never remove or switch it. For every other worktree, find its PR with `gh pr list --head <branch> --state all --json number,state,headRefOid`.

A worktree is removable only when all of these hold:
- Its PR is MERGED or CLOSED. No PR is not removable; report it.
- `git status --porcelain` is empty apart from an untracked `node_modules` symlink.
- Nothing is missing from the remote: for MERGED, the worktree HEAD equals the PR's `headRefOid`; for CLOSED, same check.
- A worktree whose folder is gone is a stale record: offer `git worktree prune`.

If nothing is removable, say so in one line and stop. Otherwise show a short table (repo, path, branch, PR, state), list what was kept and why in one line, and ask which to remove with the question tool (all or none). Remove nothing before the answer.

For each approved worktree: delete its `node_modules` symlink if it is one, `git worktree remove <path>` (never `--force`), then `git branch -D <branch>`. Leave failures and report them. Never delete remote branches. Finish with one line per repo: removed, and kept with the reason.
