#!/usr/bin/env bash
# Stage changes in the Pages job's local checkout. Only a successful deployment
# advances deck-previews and its comments. The pages lock covers both steps.
set -euo pipefail
: "${GITHUB_REPOSITORY:?}" "${GITHUB_WORKSPACE:?}" "${MODE:?}"
dir="$GITHUB_WORKSPACE/deck-previews-branch"
comments="$RUNNER_TEMP/preview-comments"

if [[ "$MODE" == production || "$MODE" == preview ]]; then
  test -f "$SITE/index.html"
  if [[ -n $(find "$SITE" -type l -print -quit) ]]; then
    echo "Refusing to publish a site containing symlinks." >&2
    exit 1
  fi
fi

if [[ "$MODE" == production ]]; then
  find "$dir" -mindepth 1 -maxdepth 1 ! -name .git ! -name pr-preview -exec rm -rf {} +
  cp -a "$SITE/." "$dir/"

  # Recover missed close deployments from the latest snapshot. Keep the
  # preview when GitHub cannot confirm closure, without blocking production.
  for dest in "$dir"/pr-preview/pr-*; do
    [[ -d "$dest" && ${dest##*/} =~ ^pr-([0-9]+)$ ]] || continue
    pr=${BASH_REMATCH[1]}
    if ! info=$(gh pr view "$pr" --repo "$GITHUB_REPOSITORY" --json headRefOid,isCrossRepository,state \
      --jq '[.headRefOid, (.isCrossRepository|tostring), .state] | @tsv'); then
      echo "Could not check #$pr. Keeping its preview." >&2
      continue
    fi
    read -r sha cross state <<< "$info"
    [[ "$cross" == false && ( "$state" == CLOSED || "$state" == MERGED ) ]] || continue
    rm -rf "$dest"
    printf 'remove %s %s\n' "$pr" "$sha" >> "$comments"
  done
else
  [[ "$MODE" == preview || "$MODE" == remove ]]
  [[ "$PR" =~ ^[0-9]+$ && "$EXPECTED_SHA" =~ ^[0-9a-f]{40}$ ]]
  info=$(gh pr view "$PR" --repo "$GITHUB_REPOSITORY" --json headRefOid,isCrossRepository,author,state --jq '[.headRefOid, (.isCrossRepository|tostring), (.author.login // "-"), .state] | @tsv')
  read -r actual_sha cross author state <<< "$info"
  if [[ "$cross" != false || "$actual_sha" != "$EXPECTED_SHA" ]]; then
    echo "Skipping stale run or fork for #${PR}."
    exit 0
  fi
  dest="$dir/pr-preview/pr-$PR"
  if [[ "$MODE" == preview ]]; then
    [[ "$state" == OPEN ]] || exit 0
    if [[ "${NAMED_PR:-}" != "$PR" && ( "$author" == "app/dependabot" || "$author" == "dependabot[bot]" ) ]]; then
      echo "Skipping automatic Dependabot preview for #${PR}."
      exit 0
    fi
    # Finish copying before replacing anything, even in a partial backfill.
    work=$(mktemp -d)
    cp -a "$SITE/." "$work/"
    mkdir -p "$dir/pr-preview"
    rm -rf "$dest"
    mv "$work" "$dest"
  else
    [[ "$state" == CLOSED || "$state" == MERGED ]] || exit 0
    [[ -d "$dest" ]] || exit 0
    rm -rf "$dest"
  fi
  printf '%s %s %s\n' "$MODE" "$PR" "$EXPECTED_SHA" >> "$comments"
fi
test -f "$dir/index.html"
echo 'deploy=true' >> "$GITHUB_OUTPUT"
