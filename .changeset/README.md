# Changesets

Add one Changeset for each change to a published package by running `npm run changeset`. Choose the affected package(s), select the release type, and write a short user-facing summary. Commit the generated Markdown file with the change.

The React, assets, styles, and vanilla packages are versioned together to match the repository's shared release tags. Private packages are not versioned by Changesets.

Run `npm run version-packages` when preparing a release. This applies package versions and refreshes the npm lockfile; when a core package is released, it adds the release summary to the root `CHANGELOG.md`. Per-package changelog files are disabled.
