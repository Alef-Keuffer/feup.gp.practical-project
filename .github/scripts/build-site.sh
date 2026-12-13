#!/usr/bin/env bash
# Build the whole site into _site: the deck, deck.pdf, deck-notes.pdf, deck-handout.pdf and mvp/.
# Usage: .github/scripts/build-site.sh <base>, for example /feup.gp.practical-project/ or /feup.gp.practical-project/pr-preview/pr-<number>/.
# Run it from the repository root after `npm ci` and `npx playwright install --with-deps chromium`.
set -euo pipefail

base="${1:?usage: build-site.sh <base>}"

# Hash routing is set here, not in the deck: with `routerMode: hash` in the deck, `slidev export-notes` prints one wrong page.
# `--out` is relative to the deck's folder; the exports' `--output` is relative to the working directory.
npx slidev build slides/deck.md --base "$base" --router-mode hash --out ../_site
npx slidev export slides/deck.md --output _site/deck.pdf
npx slidev export-notes slides/deck.md --output _site/deck-notes.pdf
# Each slide with its notes. It fails if it holds a different number of slides than deck.pdf.
node slides/export-handout.mjs _site/deck.pdf _site/deck-handout.pdf
# The MVP demo, served at mvp/ beside the deck. It has its own package.json, and its base "./" works under any path.
npm ci --prefix mvp
npm run build --prefix mvp
cp -r mvp/dist _site/mvp
