# Deck on GitHub Pages

Grilling session, 2026-11-30. Goal: publish the Marp deck (`slides/deck.md`) on GitHub Pages, and keep the Marp version current without breaking the deck.

Facts at the time: the repo is public, Pages is off, there is no `.github/workflows/`, and the README pins `@marp-team/marp-cli@4.5.1` in an `npx` command.

## What is published

1. **The site has the deck as HTML at its root (`index.html`) and `deck.pdf` beside it.** The URL is `https://alef-keuffer.github.io/feup.gp.practical-project/`. The PDF is published because the assignment asks for the presentation "submitted in PDF" (`docs/assignment.md`, Practical project deliverables): the published file is always the one built from `main`, and it is an offline fallback on presentation day.
2. **The speaker notes stay in the published HTML** and its presenter view. The repo is already public, so nothing new is exposed.
3. **The justification PDF is not published.** It needs pandoc and LuaLaTeX in CI, and it is optional.

## Deploy

4. **GitHub Actions deploys the site** with `actions/upload-pages-artifact` and `actions/deploy-pages`. No `gh-pages` branch, so no build output is committed, as with the local PDFs today.
5. **The deploy runs on push to `main` touching `slides/`, and by hand (`workflow_dispatch`).** There are no PR preview sites.
6. **The Pages source is set to "GitHub Actions" with `gh api`** in the implementation session (`build_type=workflow`).

## Marp version and updates

7. **One pinned Marp version for CI and local builds.** `package.json` and `package-lock.json` pin `@marp-team/marp-cli` exactly (`4.5.1`) as a devDependency. CI and the README both run `npm ci`, then `npx marp …`.
8. **Dependabot checks weekly** for the `npm` and `github-actions` ecosystems. The version is in `package.json`, not in an `npx …@version` string, because Dependabot cannot read the version in a command.

## Checks on pull requests

9. **A build-only job runs on PRs** touching `slides/**`, `package.json`, `package-lock.json` or `.github/workflows/**`. It builds the HTML and the PDF and does not deploy. The workflow path is included so an `actions/*` bump is checked too.
10. **The job uploads the built HTML and PDF as a workflow artifact**, so a PR's deck can be viewed before merging.
11. **Branch protection on `main` requires the build job to pass.** It checks only that the deck builds, not how it renders.

## Auto-merge

12. **Dependabot patch and minor bumps auto-merge; major bumps wait for a person.** A major Marp release is the likeliest to change rendering or CLI flags.
13. **Mechanism:** the repo setting "Allow auto-merge" is turned on with `gh api`. A workflow reads the bump type with `dependabot/fetch-metadata` and runs `gh pr merge --auto --squash` on qualifying PRs. Squash matches the existing history. The merge waits on the required check (decision 11).
14. **No freeze before the 14 December presentation.** The accepted risk: a minor bump merged that week could change the deck's look unseen. Dependabot can be paused by hand if needed.

## Docs

15. **The README's "Deck and justification" section gets** the site URL, the `npm ci` + `npx marp` build command and one line saying the site is published on push to `main`.
16. **No ADR and no glossary term.** The setup is cheap to reverse, and it is tooling, not domain language.
