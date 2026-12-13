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
    body {sub(/^          /,""); print}' ".github/workflows/deck-preview-$1.yml"
}

gh() {
  case "$1 $2" in
    "pr list") printf '1\n2\n3\n4\n' ;;
    "pr view")
      local author=alice cross=false
      [[ "$3" != 2 ]] || author=app/dependabot
      [[ "$3" != 3 ]] || cross=true
      [[ "$3" != 4 ]] || author='dependabot[bot]'
      jq -nr --arg login "$author" --argjson cross "$cross" --arg sha "$GITHUB_SHA" \
        "{author:{login:\$login},isCrossRepository:\$cross,headRefOid:\$sha,state:\"OPEN\",mergeable:\"MERGEABLE\"} | ${!#}" ;;
    "run download") mkdir -p "${!#}"; cp "$SITE/index.html" "${!#}/" ;;
    "pr diff") echo package-lock.json ;;
    "api --method") jq -r .output.summary > "$tmp/plan.txt" ;;
    *) echo "Unexpected gh $*" >&2; return 1 ;;
  esac
}

plan() {
  : > "$GITHUB_OUTPUT"
  PR_INPUT="$1" eval "$(workflow_step backfill plan)"
}

plan ''
grep -Fx "prs=[{\"pr\":\"1\",\"sha\":\"$GITHUB_SHA\"}]" "$GITHUB_OUTPUT"

export PAGES_REMOTE="$tmp/remote" SITE="$tmp/site" EXPECTED_SHA="$GITHUB_SHA"
export GITHUB_TOKEN=fixture SKIP_COMMENT=1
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

publish production 0
publish preview 1
preview_exists 1
for pr in 2 4; do
  publish preview "$pr"
  if preview_exists "$pr"; then echo "Automatic Dependabot preview" >&2; exit 1; fi
done
publish preview 3
if preview_exists 3; then echo "Fork preview" >&2; exit 1; fi
if (plan 3); then echo "Named fork accepted" >&2; exit 1; fi

plan 2
grep -Fx "prs=[{\"pr\":\"2\",\"sha\":\"$GITHUB_SHA\"}]" "$GITHUB_OUTPUT"
step=$(workflow_step publish publish)
export RUN_ID="$GITHUB_RUN_ID" ACTION=backfill EVENT=workflow_dispatch
script="$PWD/.github/scripts"
mkdir -p "$tmp/.github"
ln -s "$script" "$tmp/.github/scripts"
(cd "$tmp" && eval "$step")
preview_exists 2
for pr in 1 2; do
  publish remove "$pr"
  if preview_exists "$pr"; then echo "Preview survived closure" >&2; exit 1; fi
done
