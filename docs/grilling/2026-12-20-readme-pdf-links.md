# README links to the latest PDFs

Grilling session, 2026-12-20. Trigger: can the README always link to up-to-date PDFs? Professors and the two external PMs open the README first, and the PDFs are what they grade.

Facts at the time (`main` at 1816768):

- On a push to `main` that touches `slides/`, `model/`, `mvp/`, `package*.json`, `.github/workflows/deck.yml`, `.github/workflows/pages-deploy.yml` or `.github/scripts/`, `deck.yml` publishes the site to Pages. The site includes `deck.pdf`, `deck-notes.pdf` and `deck-handout.pdf` at <https://alef-keuffer.github.io/feup.gp.practical-project/>. Each deploy overwrites them, so their URLs always serve the latest build.
- The README names that site URL only inside the long "Deck and justification" paragraph. It links no PDF directly.
- `report/justification.pdf` is built only locally (`pandoc -d report/pandoc.yaml`). No workflow builds it. It needs pandoc 3.1 or newer (`report/figures.lua` uses `pandoc.json` and `pandoc.path`), LuaLaTeX, TeX Gyre Pagella and Node, because `figures.lua` runs `node model/print.mjs`.
- `.github/scripts/build-site.sh` builds the MVP and the deck as parallel jobs, then checks that each site file exists and is not empty. `deck-check.yml` runs it for the required `build-deck` check. It skips the build when the diff touches none of the paths in its list, which is kept in step with `deck-preview-backfill.yml`.

## Decisions

1. **The README links four PDFs: `deck.pdf`, `deck-handout.pdf`, `deck-notes.pdf` and `justification.pdf`.** Graders see the justification too.
2. **The links point to the Pages URLs.** Each deploy replaces the files at the same URL, so the README never needs editing and no PDF is committed. Committing the built PDFs was rejected: it bloats history and needs a bot pushing to `main`. A GitHub Release with a `latest` tag was rejected: it is a second publishing path. Because `main` requires `build-deck`, whatever Pages serves has passed that check.
3. **A short "Latest PDFs" list goes near the top of the README, right after the intro paragraph.** Each line links one PDF and says what it is.
4. **`build-site.sh` builds `justification.pdf` into `_site/` as a third parallel job, and the file joins the "missing or empty site file" check.** One script builds the whole site, so local and CI builds match. Rejected: a separate CI job for the justification. It would save the 1–2 min toolchain install, but it would need a fan-in for `build-deck` and an artifact merge in `deck.yml`, `deck-check.yml` and the preview publisher. Rejected: caching apt packages, because it adds another action for Dependabot to bump.
5. **CI installs the toolchain with a new `.github/scripts/setup-report.sh`**, beside `setup-chromium.mjs`, called from `deck.yml` and `deck-check.yml`. It installs a pinned pandoc `.deb` from pandoc's GitHub releases, because Ubuntu's pandoc may be older than 3.1. It installs `texlive-luatex` and `tex-gyre` from apt.
6. **A failed justification build fails `build-deck` and blocks the merge.** An example is an unknown `{{figure}}` or a LaTeX error. This is the same rule the deck follows.
7. **PR previews include `justification.pdf`.** It comes with the `deck` artifact. The README's preview paragraph says "four PDFs".
8. **`report/` joins the three path lists:** the `push` filter in `deck.yml`, the skip list in the `deck-check.yml` diff step, and `deck-preview-backfill.yml`. Rejected: dropping the `push` filter, because `deck-check` keeps its own list anyway.

No ADR: each decision is cheap to reverse.
