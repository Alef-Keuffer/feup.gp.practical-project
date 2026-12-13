#!/usr/bin/env bash
# Update the deck-previews branch, which is the tree actions/deploy-pages uploads.
# The branch is not the Pages source. Pull-request previews live under
# pr-preview/pr-<number>/ so a preview can be added without replacing the deck from main.
# A tree with no index.html at its root is never marked for deploy: that upload would replace the live site.
set -euo pipefail

: "${GITHUB_REPOSITORY:?}"
: "${GITHUB_TOKEN:?}"
: "${MODE:?}"

case "$MODE" in
  production | preview | remove) ;;
  *)
    echo "Unknown MODE: ${MODE}" >&2
    exit 1
    ;;
esac

export GH_TOKEN="${GITHUB_TOKEN}"
remote="${PAGES_REMOTE:-https://github.com/${GITHUB_REPOSITORY}.git}"
workspace="${GITHUB_WORKSPACE:-$(mktemp -d)}"
dir="${workspace}/deck-previews-branch"
marker="<!-- deck-preview -->"

if [[ "$MODE" != production ]]; then
  : "${PR:?}"
  if [[ ! "$PR" =~ ^[0-9]+$ ]]; then
    echo "PR must be a number." >&2
    exit 1
  fi
  if [[ "${SKIP_PR_CHECK:-}" != 1 ]]; then
    : "${EXPECTED_SHA:?}"
    # The artifact is built by the pull request workflow, which that workflow can rewrite.
    # Only the pull request whose head is this run may be published or removed.
    info=$(gh pr view "$PR" --repo "$GITHUB_REPOSITORY" --json headRefOid,isCrossRepository,author --jq '[.headRefOid, (.isCrossRepository|tostring), (.author.login // "-")] | @tsv')
    read -r actual_sha cross author <<< "$info"
    if [[ "$cross" != false ]]; then
      echo "Skipping #${PR} from another repository."
      exit 0
    fi
    if [[ "$MODE" == preview && "${NAMED_PR:-}" != "$PR" && ( "$author" == "app/dependabot" || "$author" == "dependabot[bot]" ) ]]; then
      echo "Skipping automatic Dependabot preview for #${PR}."
      exit 0
    fi
    if [[ "$actual_sha" != "$EXPECTED_SHA" ]]; then
      echo "Refusing to update pull request #${PR}: its head is not this run." >&2
      exit 1
    fi
  fi
fi

if [[ "$MODE" == production || "$MODE" == preview ]]; then
  if [[ ! -d "${SITE:-}" ]]; then
    echo "SITE is not a directory." >&2
    exit 1
  fi
  SITE=$(cd "$SITE" && pwd)
  if [[ ! -f "$SITE/index.html" ]]; then
    echo "Built site has no index.html in ${SITE}:" >&2
    ls -la "$SITE" >&2 || true
    exit 1
  fi
fi

assert_no_symlinks() {
  local link
  link=$(find "$1" -type l -print)
  if [[ -n "$link" ]]; then
    echo "Refusing to publish ${link%%$'\n'*}: the built site contains a symlink." >&2
    exit 1
  fi
}

clone_branch() {
  rm -rf "$dir"
  if git ls-remote --exit-code --heads "$remote" deck-previews >/dev/null 2>&1; then
    git clone --depth 1 --branch deck-previews "$remote" "$dir"
  else
    git clone --depth 1 "$remote" "$dir"
    git -C "$dir" checkout --orphan deck-previews
    git -C "$dir" rm -rf . >/dev/null 2>&1 || true
  fi
  git -C "$dir" config user.name "github-actions[bot]"
  git -C "$dir" config user.email "41898282+github-actions[bot]@users.noreply.github.com"
  git -C "$dir" config commit.gpgsign false
  if [[ "$remote" == https://* ]]; then
    local auth
    auth=$(printf 'x-access-token:%s' "$GITHUB_TOKEN" | base64 | tr -d '\n\r')
    git -C "$dir" config --local "http.https://github.com/.extraheader" "AUTHORIZATION: basic ${auth}"
  fi
}

apply_production() {
  local work
  work=$(mktemp -d)
  cp -a "${SITE}/." "$work/"
  assert_no_symlinks "$work"
  if [[ -d "${dir}/pr-preview" ]]; then
    rm -rf "$work/pr-preview"
    cp -a "${dir}/pr-preview" "$work/pr-preview"
    # A preview is untrusted files. Drop links so one preview cannot replace the deck or block this publish.
    find "$work/pr-preview" -type l -exec rm -f {} +
  fi
  find "$dir" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
  cp -a "$work/." "$dir/"
  rm -rf "$work"
}

apply_preview() {
  local work dest
  work=$(mktemp -d)
  dest="${dir}/pr-preview/pr-${PR}"
  cp -a "${SITE}/." "$work/"
  assert_no_symlinks "$work"
  rm -rf "$dest"
  mkdir -p "$dest"
  cp -a "$work/." "$dest/"
  rm -rf "$work"
  # Other previews on the branch are untrusted too. A link there must not be deployed with this one.
  if [[ -d "${dir}/pr-preview" ]]; then
    find "${dir}/pr-preview" -type l -exec rm -f {} +
  fi
}

apply_remove() {
  rm -rf "${dir}/pr-preview/pr-${PR}"
  rmdir "${dir}/pr-preview" 2>/dev/null || true
}

committed=0
existed=0
ok=0
for attempt in 1 2 3 4 5; do
  echo "Publishing ${MODE}, attempt ${attempt}."
  clone_branch
  # Read the state after each clone, not once before the loop: no lock holds the branch,
  # and a retry must not publish again a preview that a close run has just removed.
  # GitHub marks the pull request closed before the close run starts, so the clone cannot hold a removal the state misses.
  if [[ "$MODE" == preview && "${SKIP_PR_CHECK:-}" != 1 ]]; then
    state=$(gh pr view "$PR" --repo "$GITHUB_REPOSITORY" --json state --jq .state)
    if [[ "$state" != OPEN ]]; then
      MODE=remove
    fi
  fi
  case "$MODE" in
    production) message="Publish the deck." ;;
    preview) message="Publish the preview for pull request #${PR}." ;;
    remove) message="Remove the preview for pull request #${PR}." ;;
  esac
  this_existed=0
  if [[ "$MODE" == remove && -d "${dir}/pr-preview/pr-${PR}" ]]; then
    this_existed=1
  fi
  case "$MODE" in
    production) apply_production ;;
    preview) apply_preview ;;
    remove) apply_remove ;;
  esac
  git -C "$dir" add -A
  if git -C "$dir" diff --cached --quiet; then
    echo "No changes on deck-previews."
    ok=1
    committed=0
    existed=$this_existed
    break
  fi
  git -C "$dir" commit -m "$message"
  if git -C "$dir" push origin HEAD:deck-previews; then
    ok=1
    committed=1
    existed=$this_existed
    break
  fi
  echo "Push rejected; retrying." >&2
  sleep 2
done

if [[ "$ok" != 1 ]]; then
  echo "Could not push to deck-previews." >&2
  exit 1
fi

# The deploy job checks out deck-previews itself, so it uploads the branch as it is then.
deploy=false
if [[ "$committed" == 1 && -f "$dir/index.html" ]]; then
  deploy=true
fi

if [[ -n "${GITHUB_OUTPUT:-}" ]]; then
  printf 'deploy=%s\n' "$deploy" >> "$GITHUB_OUTPUT"
fi
echo "deploy=${deploy}"

post_comment() {
  if [[ "${SKIP_COMMENT:-}" == 1 || "$MODE" == production ]]; then
    return 0
  fi
  local owner repo url body_file comment_id
  owner=$(printf '%s' "${GITHUB_REPOSITORY%%/*}" | tr '[:upper:]' '[:lower:]')
  repo=${GITHUB_REPOSITORY#*/}
  url="https://${owner}.github.io/${repo}/pr-preview/pr-${PR}/"
  comment_id=$(gh api "repos/${GITHUB_REPOSITORY}/issues/${PR}/comments?per_page=100" --jq "[.[] | select(.body | contains(\"${marker}\"))][0].id // empty") || return 1
  if [[ "$MODE" == remove && "$existed" != 1 && -z "$comment_id" ]]; then
    return 0
  fi
  body_file=$(mktemp)
  if [[ "$MODE" == remove ]]; then
    cat > "$body_file" <<EOF
${marker}
The preview for this pull request has been removed.
EOF
  elif [[ "$deploy" == true ]]; then
    cat > "$body_file" <<EOF
${marker}
${url}

The deck, both PDFs and the presenter view (\`#/presenter/1\`). GitHub Pages may take a minute to show the latest push. Closing the pull request removes the preview.
EOF
  else
    cat > "$body_file" <<EOF
${marker}
${url}

The preview is on the \`deck-previews\` branch and appears at that address after the next publish from \`main\`.
EOF
  fi
  if [[ -n "$comment_id" ]]; then
    gh api -X PATCH "repos/${GITHUB_REPOSITORY}/issues/comments/${comment_id}" -f body="$(cat "$body_file")" >/dev/null || return 1
  else
    gh api -X POST "repos/${GITHUB_REPOSITORY}/issues/${PR}/comments" -f body="$(cat "$body_file")" >/dev/null || return 1
  fi
  echo "Preview URL: ${url}"
}

if ! post_comment; then
  echo "The branch was updated, but the pull request comment failed." >&2
fi
