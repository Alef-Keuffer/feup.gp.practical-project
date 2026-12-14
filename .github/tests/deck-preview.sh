#!/usr/bin/env bash
# Run from the repository root with bash, git and jq. All writes stay local.
set -euo pipefail
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
export GITHUB_REPOSITORY=example/deck GITHUB_ACTOR=maintainer GITHUB_RUN_ATTEMPT=2
export GITHUB_SHA=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa GITHUB_RUN_ID=11
export GITHUB_OUTPUT="$tmp/output" GITHUB_WORKSPACE="$tmp" RUNNER_TEMP="$tmp"

# Run the actual workflow step against a fixture GitHub CLI.
workflow_step() {
  awk -v id="$2" '$1=="-" && $2=="id:" {selected=($3==id)}
    selected && /run: \|/ {body=1; next}
    body && /^        [^ ]|^      -|^  [^ ]/ {exit}
    body {sub(/^          /,""); print}' ".github/workflows/$1.yml"
}

gh() {
  case "$1 $2" in
    "pr list") if [[ "$3" == --head ]]; then
        [[ "$4" == feature ]]
        jq -n --arg sha "$GITHUB_SHA" '[{number:1,headRefOid:$sha,isCrossRepository:false}]'
        return
      fi
      printf '1\n2\n3\n4\n' ;;
    "pr view")
      [[ "$3" != 5 ]] || return 1
      local author=alice cross=false
      [[ "$3" != 2 ]] || author=app/dependabot
      [[ "$3" != 3 ]] || cross=true
      [[ "$3" != 4 ]] || author='dependabot[bot]'
      jq -nr --arg login "$author" --argjson cross "$cross" --arg sha "$GITHUB_SHA" \
        "{author:{login:\$login},isCrossRepository:\$cross,headRefOid:\$sha,state:\"${STATE:-OPEN}\",mergeable:\"MERGEABLE\"} | ${!#}" ;;
    "run download") mkdir -p "${!#}"; cp "$SITE/index.html" "${!#}/" ;;
    "pr diff") echo package-lock.json ;;
    "api repos/example/deck/actions/runs/11/artifacts?name=deck") echo "${ARTIFACT_ID:-}" ;;
    "api repos/example/deck/issues/"*) if [[ -f "$tmp/comments" ]] && grep -q "POST ${2%%\?*}" "$tmp/comments"; then echo 10; fi ;;
    "api -X") printf '%s\n' "$*" >> "$tmp/comments" ;;
    "api --method") jq -r .output.summary > "$tmp/plan.txt" ;;
    *) echo "Unexpected gh $*" >&2; return 1 ;;
  esac
}

plan() {
  : > "$GITHUB_OUTPUT"
  PR_INPUT="$1" eval "$(workflow_step deck-preview-backfill plan)"
}

plan ''
grep -Fx "prs=[{\"pr\":\"1\",\"sha\":\"$GITHUB_SHA\"}]" "$GITHUB_OUTPUT"

export PAGES_REMOTE="$tmp/remote" SITE="$tmp/site" EXPECTED_SHA="$GITHUB_SHA"
export GH_TOKEN=fixture
mkdir "$SITE"
echo site > "$SITE/index.html"
git init -q --bare "$PAGES_REMOTE"
export -f gh
export tmp
publish() {
  MODE="$1" PR="$2" bash .github/scripts/publish-deck-preview.sh
}
preview_exists() {
  git --git-dir="$PAGES_REMOTE" cat-file -e "deck-previews:pr-preview/pr-$1/index.html" 2>/dev/null
}

checkout="$tmp/deck-previews-branch"
prepare=$(workflow_step pages-deploy prepare)
(ACTION=production eval "$prepare")
test -d "$checkout/.git"
record() {
  bash .github/scripts/record-deck-deployment.sh
  rm -f "$tmp/preview-comments"
}

publish production 0
record
publish preview 1
record
preview_exists 1
grep -F 'https://example.github.io/deck/pr-preview/pr-1/' "$tmp/comments"
grep -F "$GITHUB_SHA" "$tmp/comments"
for pr in 2 4; do
  publish preview "$pr"
  if [[ -d "$checkout/pr-preview/pr-$pr" ]]; then echo "Automatic Dependabot preview" >&2; exit 1; fi
done
publish preview 3
if [[ -d "$checkout/pr-preview/pr-3" ]]; then echo "Fork preview" >&2; exit 1; fi
if (plan 3); then echo "Named fork accepted" >&2; exit 1; fi

plan 2
grep -Fx "prs=[{\"pr\":\"2\",\"sha\":\"$GITHUB_SHA\"}]" "$GITHUB_OUTPUT"
step=$(workflow_step pages-deploy publish)
export RUN_ID="$GITHUB_RUN_ID" ACTION=backfill EVENT=workflow_dispatch
script="$PWD/.github/scripts"
mkdir -p "$tmp/.github"
ln -s "$script" "$tmp/.github/scripts"
export PLAN=$(jq -Rs . "$tmp/plan.txt")
(cd "$tmp" && eval "$step")
record
preview_exists 2
for pr in 1 2; do
  STATE=CLOSED publish remove "$pr"
  record
  if preview_exists "$pr"; then echo "Preview survived closure" >&2; exit 1; fi
done

# A successful Deck check can deliberately skip building the site.
export EVENT=pull_request HEAD_SHA="$GITHUB_SHA" RUN_PATH=.github/workflows/deck-check.yml
export GITHUB_EVENT_PATH="$tmp/event.json"
jq -n --arg sha "$GITHUB_SHA" '{workflow_run:{pull_requests:[{number:1,head:{sha:$sha}}]}}' > "$GITHUB_EVENT_PATH"
request=$(workflow_step deck-preview-publish request)
: > "$GITHUB_OUTPUT"
(eval "$request")
test ! -s "$GITHUB_OUTPUT"
(ARTIFACT_ID=54 eval "$request")
grep -Fx 'artifact=54' "$GITHUB_OUTPUT"
grep -Fx 'pr=1' "$GITHUB_OUTPUT"
grep -Fx 'action=preview' "$GITHUB_OUTPUT"
grep -Fx "sha=$GITHUB_SHA" "$GITHUB_OUTPUT"
: > "$GITHUB_OUTPUT"
(ARTIFACT_ID=54 HEAD_SHA=bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb eval "$request")
test ! -s "$GITHUB_OUTPUT"

# GitHub can omit the PR association. Require a unique same-repo head match.
echo '{"workflow_run":{"pull_requests":[],"head_branch":"feature"}}' > "$GITHUB_EVENT_PATH"
(ARTIFACT_ID=54 eval "$request")
grep -Fx 'pr=1' "$GITHUB_OUTPUT"

# Ignore a run superseded while queued for Pages.
EXPECTED_SHA=bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb publish preview 1
if [[ -d "$checkout/pr-preview/pr-1" ]]; then echo "Stale preview" >&2; exit 1; fi

# Fail or cancel after staging. A subsequent production deployment still
# starts from the published preview and leaves the comment untouched.
publish preview 1
record
cp "$tmp/comments" "$tmp/before"
echo updated > "$SITE/index.html"
export GITHUB_SHA=bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
export EXPECTED_SHA="$GITHUB_SHA"
publish preview 1
grep -Fx updated "$checkout/pr-preview/pr-1/index.html"
git -C "$checkout" restore .
rm "$tmp/preview-comments"
publish production 0
record
git --git-dir="$PAGES_REMOTE" show deck-previews:pr-preview/pr-1/index.html | grep -Fx site
cmp "$tmp/comments" "$tmp/before"
publish preview 1
record
git --git-dir="$PAGES_REMOTE" show deck-previews:pr-preview/pr-1/index.html | grep -Fx updated
grep -F "$GITHUB_SHA" "$tmp/comments"
grep -F "PATCH repos/example/deck/issues/comments/10" "$tmp/comments"

# A failed replacement cannot delete the deployed copy in a partial backfill.
mv() { return 1; }
export -f mv
export PLAN=$(jq -Rn --arg sha "$GITHUB_SHA" '"pr=1 sha=\($sha)"')
export EVENT=workflow_dispatch
(cd "$tmp" && eval "$step")
grep -Fx updated "$checkout/pr-preview/pr-1/index.html"

# Production retries a missed closure, but only records it after deployment.
mkdir -p "$checkout/pr-preview/pr-5" "$checkout/pr-preview/pr-3"
STATE=MERGED publish production 0
test -d "$checkout/pr-preview/pr-5"
test -d "$checkout/pr-preview/pr-3"
test ! -d "$checkout/pr-preview/pr-1"
preview_exists 1
record
if preview_exists 1; then echo 'Orphaned preview' >&2; exit 1; fi
grep -F 'The preview for this pull request has been removed.' "$tmp/comments"

# The Pages upload can finish before its artifact is visible to deploy-pages.
visibility=$(workflow_step pages-deploy visibility)
test -n "$visibility"
(
  sleep() { :; }
  gh() {
    echo attempt >> "$tmp/attempts"
    if [[ $(wc -l < "$tmp/attempts") -eq 1 ]]; then return 1; fi
    if [[ $(wc -l < "$tmp/attempts") -eq 2 ]]; then echo 41; else echo 42; fi
  }
  (ARTIFACT_ID=42 eval "$visibility")
  test "$(wc -l < "$tmp/attempts")" -eq 3
  if (ARTIFACT_ID=43 eval "$visibility"); then echo 'Accepted wrong artifact' >&2; exit 1; fi
)
