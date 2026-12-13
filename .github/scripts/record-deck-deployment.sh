#!/usr/bin/env bash
# Called only after deploy-pages succeeds, while still holding the pages lock.
set -euo pipefail
cd "$GITHUB_WORKSPACE/deck-previews-branch"
git add -Af
if ! git diff --cached --quiet; then
  git -c user.name='github-actions[bot]' -c user.email='41898282+github-actions[bot]@users.noreply.github.com' -c commit.gpgsign=false commit -qm "Record Pages deployment."
  git -c credential.helper='!gh auth git-credential' push origin HEAD:deck-previews
fi

comments="$RUNNER_TEMP/preview-comments"
[[ -s "$comments" ]] || exit 0
owner=$(printf '%s' "${GITHUB_REPOSITORY%%/*}" | tr '[:upper:]' '[:lower:]')
repo=${GITHUB_REPOSITORY#*/}
while read -r mode pr sha; do
  marker='<!-- deck-preview -->'
  endpoint="repos/$GITHUB_REPOSITORY/issues"
  id=$(gh api "$endpoint/$pr/comments?per_page=100" --paginate --jq '[.[] | select(.user.login == "github-actions[bot]" and (.body | contains("<!-- deck-preview -->")))][0].id // empty' | head -1)
  if [[ "$mode" == remove ]]; then
    body="The preview for this pull request has been removed."
  else
    body="https://${owner}.github.io/${repo}/pr-preview/pr-${pr}/

Published commit ${sha}. Closing the pull request removes the preview."
  fi
  body="$marker
$body"
  if [[ -n "$id" ]]; then
    gh api -X PATCH "$endpoint/comments/$id" -f body="$body" >/dev/null
  else
    gh api -X POST "$endpoint/$pr/comments" -f body="$body" >/dev/null
  fi
done < "$comments"
