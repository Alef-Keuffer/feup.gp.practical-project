#!/usr/bin/env bash
# Build the whole site into _site: the deck, deck.pdf, deck-notes.pdf, deck-handout.pdf, justification.pdf and mvp/.
# Relative assets let the same files run at the production URL and under pr-preview/pr-<number>/.
# Run it from the repository root after `npm ci`, `node .github/scripts/setup-chromium.mjs` and `.github/scripts/setup-report.sh`.
set -euo pipefail

# A bare wait loses failures. Reap every job even if a sibling fails.
wait_all() {
  local pid result=0
  for pid in "$@"; do
    wait "$pid" || result=$?
  done
  return "$result"
}

(
  echo "Building MVP"
  npm ci --prefix mvp
  npm run build --prefix mvp
  echo "Built MVP"
) &
mvp_pid=$!

(
  echo "Building deck"
  # Hash routing in the deck makes export-notes print one wrong page.
  # --out is relative to the deck's folder. --output uses the working directory.
  npx slidev build slides/deck.md --base ./ --router-mode hash --out ../_site

  # Concurrent Slidev exports have returned success with a blank slide deck.
  npx slidev export slides/deck.md --output _site/deck.pdf
  npx slidev export-notes slides/deck.md --output _site/deck-notes.pdf

  # Compare the handout's slide count with the completed slides PDF.
  node slides/export-handout.mjs _site/deck.pdf _site/deck-handout.pdf
  echo "Built deck"
) &
deck_pid=$!

# Not straight into _site: slidev build empties it while this job runs.
report_dir=$(mktemp -d)
(
  echo "Building justification"
  pandoc -d report/pandoc.yaml -o "$report_dir/justification.pdf"
  echo "Built justification"
) &
report_pid=$!

wait_all "$mvp_pid" "$deck_pid" "$report_pid"
mkdir -p _site/mvp
cp -R mvp/dist/. _site/mvp/
cp "$report_dir/justification.pdf" _site/
rm -rf "$report_dir"
for file in index.html mvp/index.html deck.pdf deck-notes.pdf deck-handout.pdf justification.pdf; do
  if [[ ! -s "_site/$file" ]]; then
    echo "Missing or empty site file: $file" >&2
    exit 1
  fi
done
