---
name: commit-message
description: "Write or review a clear Trilogy commit message. Use when asked to create a commit title, description, commit message, or git commit; inspect the actual diff and apply the required Conventional Commit structure: type, title, then description."
metadata:
  author: bouygues-telecom
  version: "1.0.0"
---

# Trilogy Commit Message Workflow

Write commit messages that clearly explain the change and pass the repository's Commitlint hook.

## Required structure

Always follow this exact order:

1. **Type and title** on the first line, using Conventional Commits syntax: `type(scope): title` (scope is optional when not useful).
2. A blank line.
3. **Description** in the commit body, explaining what changed and why or what user-visible result it provides. Use one or more concise sentences; wrap long text naturally.

Example:

```text
fix(button): fix the icon alignment

Aligns the icon with the label in the primary and secondary variants.
```

Always write the title and the description in English, whatever language the user writes in.

The first line is the commit title; the body is its description. Never put the description before the title, or combine a long description into the title.

## Type selection

Choose the most specific applicable Conventional Commit type:

- `feat`: adds user-facing functionality or a public API.
- `fix`: corrects a bug or incorrect behavior.
- `docs`: documentation-only change.
- `style`: formatting-only change with no behavior change.
- `refactor`: internal restructuring without changing behavior.
- `perf`: improves performance.
- `test`: adds or changes tests only.
- `build`: build system, dependencies, or packaging changes.
- `ci`: CI workflow changes.
- `chore`: maintenance that does not fit another type.
- `revert`: reverts an earlier commit.

Add `(scope)` when it helps identify the affected area, such as `react`, `button`, `styles`, `assets`, or `ci`. Do not guess a scope if the diff does not establish one. Use `!` after the type/scope only for an intentional breaking change, for example `feat(react)!: delete the old size prop`.

## Procedure

1. Inspect the staged diff first, then the unstaged diff and untracked files if needed. If asked to write a message for an existing commit, inspect that commit instead. Do not infer the message from the user's request alone when the actual changes are available.
2. Separate this change from unrelated files already modified in the worktree. Describe only what belongs in the commit; never stage or include unrelated user changes.
3. Select the type, optional scope, and short title based on the actual change. The title should state the primary outcome, use an action-oriented phrase, and stay concise. Avoid vague titles such as `update code`, `fix stuff`, or `changes`.
4. Write the body with specific facts: summarize the important behavior or implementation and, where useful, the reason or user impact. Avoid repeating the title, listing unrelated implementation details, or making claims unsupported by the diff. If the change is self-explanatory and the user specifically wants a minimal commit, a one-sentence body is sufficient; otherwise always provide a clear description.
5. Present the complete message in the required two-part structure. Do not create the commit unless the user explicitly asks to commit. If asked to commit, ensure only the intended changes are staged, run Commitlint on the proposed message, then create the commit.

## Repository validation

- Commit messages are checked by `.git/hooks/commit-msg` using `commitlint.config.cjs` and `@commitlint/config-conventional`.
- The first line must satisfy Conventional Commits. The description belongs in the body after a blank line.
- Gitmoji may be included in the title subject, but keep the required `type(scope): title` prefix, e.g. `feat: ✨ add a filter`.
- Changesets are separate: a Changeset is needed for published package changes as described in the `changeset-release` skill. A commit message does not replace a Changeset.
