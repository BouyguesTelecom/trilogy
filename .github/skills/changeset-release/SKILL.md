---
name: changeset-release
description: "Create a correct Changeset for Trilogy package changes. Use when a feature, fix, breaking change, or other published-package modification needs a Changeset, release note, or npm run changeset; inspect the diff, choose the affected package and SemVer bump, and write a clear user-facing summary."
metadata:
  author: bouygues-telecom
  version: "1.0.0"
---

# Trilogy Changeset Workflow

Create a Changeset only when the user's change affects a published package. The Changeset records release intent and provides the text that `npm run version-packages` later adds to the root `CHANGELOG.md`.

## Procedure

1. **Inspect the actual change before writing anything.** Check `git status --short`, the branch diff against `main` when available, and staged/unstaged diffs. Read changed or untracked files as needed. Separate the user's feature/fix from unrelated existing workspace changes; never include unrelated work in the summary.
2. **Confirm a published package is affected.** Map changed files to their nearest package `package.json` and confirm that package is published. Root-only docs, tests, tooling, CI, or configuration changes do not need a Changeset unless they change a published package's behavior or contents. JSDoc or other documentation edits inside a published package's source (for example `packages/react/components/**`) do change its contents and need a `patch` Changeset. If the change is ambiguous or its user impact cannot be determined, ask a concise clarification instead of inventing a summary or bump.
3. **Choose the release type based on impact:**
   - `patch`: bug fix, correction, or other backwards-compatible change without new public functionality.
   - `minor`: backwards-compatible user-facing functionality or a new public API.
   - `major`: breaking API or behavior change.
   Prefer the smallest release type that accurately describes the impact.
4. **Select the directly affected package(s).** For the shared core packages (`@trilogy-ds/react`, `@trilogy-ds/assets`, `@trilogy-ds/styles`, and `@trilogy-ds/vanilla`), select the package(s) actually changed; `.changeset/config.json` keeps their versions aligned as a fixed group. Do not select every fixed package just to force the shared bump. For changes touching multiple published packages, include each directly affected package and use the highest applicable bump when the CLI requires a choice.
5. **Write a precise release summary.** Use clear, concise English, matching the existing root `CHANGELOG.md`. Describe the observable change and its user benefit; start with a concrete verb where possible. Mention component/API names when useful. Avoid vague text such as “updates”, internal implementation details, commit hashes, and claims not supported by the diff. Keep it to one sentence unless extra context is necessary.
6. **Run `npm run changeset` from the repository root.** Complete the interactive package, bump-type, and summary prompts using the inspected diff and the decisions above. Do not bypass the command by hand-writing a Changeset. If the terminal asks questions, answer one prompt at a time; ask the user only when package impact or release type cannot be safely inferred.
7. **Verify the result.** Run `npm run changeset:status`, inspect the newly generated `.changeset/*.md`, and confirm it names the intended package(s), bump type, and clear summary. Do not alter `CHANGELOG.md` directly during this contribution step.

## Release behavior and boundaries

- Changeset files are committed alongside the code they describe.
- `npm run changeset` records release intent; it does not change package versions or the root changelog.
- `npm run version-packages` is a release-preparation step. Run it only when the user explicitly asks to prepare/apply a release, not while adding a Changeset for a feature.
- Trilogy disables per-package changelog generation. Release summaries are written to the root `CHANGELOG.md` by the repository's versioning script.
- Do not create an empty Changeset for documentation-only or internal-only work unless the user specifically requests one.
