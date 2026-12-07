import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import test from "node:test"
import {
  choosePullRequest,
  locatePreview,
  planComments,
  renderComment,
  selectSlides,
  syncPreviews,
} from "./publish-slide-preview.mjs"

const MARKER = "<!-- slide-preview -->"

function png(directory, name) {
  const file = path.join(directory, name)
  fs.writeFileSync(file, "png")
  return file
}

test("a preview comment names the slide and escapes its title", () => {
  const body = renderComment(
    [{ index: 4, kind: "added", title: `Tom & <Jerry>`, file: "4.png" }],
    { repository: "Alef-Keuffer/feup.gp.practical-project", pullRequest: 12, sha: "abc1234def" },
  )
  assert.ok(body.startsWith(MARKER))
  assert.match(body, /Added · Slide 4 · Tom &amp; &lt;Jerry&gt;/)
  assert.match(body, /src="https:\/\/github.com\/Alef-Keuffer\/feup.gp.practical-project\/raw\/slide-previews\/pr-12\/abc1234def\/4\.png"/)
  assert.match(body, /abc1234/)
})

test("the pull request is the one GitHub attached to the workflow run", () => {
  const sha = "d325eda660a956e9f10b53288fbc3914fbf2e67a"
  const other = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
  const pulls = [
    { number: 26, head: { sha } },
    { number: 27, head: { sha: other } },
  ]
  assert.deepEqual(choosePullRequest(pulls, sha), { number: 26, sha })
  assert.deepEqual(choosePullRequest([{ number: 26, head: { sha } }], "nope"), { number: 26, sha })
  assert.equal(choosePullRequest(pulls, "nope"), null)
  assert.equal(choosePullRequest([], sha), null)
  assert.equal(choosePullRequest([{ number: 26, head: { sha: "not-a-sha" } }], null), null)
})

test("an existing preview comment is updated, and a cleared deck deletes it", () => {
  const comments = [
    { id: 1, body: "looks good" },
    { id: 2, body: `${MARKER}\nold` },
    { id: 3, body: `${MARKER}\nduplicate` },
  ]
  assert.deepEqual(planComments(comments, "next"), {
    create: false,
    updateId: 2,
    deleteIds: [3],
    body: "next",
  })
  assert.deepEqual(planComments([{ id: 1, body: "looks good" }], "next").create, true)
  assert.deepEqual(planComments(comments, null).deleteIds, [2, 3])
})

test("only the numbered slide images named by the manifest are published", () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "preview-manifest-"))
  png(directory, "2.png")
  png(directory, "notes.txt")
  const selected = selectSlides(directory, {
    slides: [{ index: 2, kind: "changed", title: "**Two**", file: "2.png" }],
  })
  assert.equal(selected.slides[0].title, "Two")
  assert.equal(selected.truncated, false)
  assert.throws(() => selectSlides(directory, {
    slides: [{ index: 2, kind: "changed", title: "Two", file: "../2.png" }],
  }))
  fs.rmSync(directory, { recursive: true, force: true })
})

test("the manifest is found beside the images or one directory down", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "preview-locate-"))
  const nested = path.join(root, "slide-preview")
  fs.mkdirSync(nested)
  fs.writeFileSync(path.join(nested, "manifest.json"), "{\"slides\":[]}\n")
  assert.equal(locatePreview(root), nested)
  fs.rmSync(root, { recursive: true, force: true })
})

test("publishing one pull request replaces its images and keeps another's", () => {
  const bare = fs.mkdtempSync(path.join(os.tmpdir(), "preview-bare-"))
  const files = fs.mkdtempSync(path.join(os.tmpdir(), "preview-files-"))
  execFileSync("git", ["init", "--bare", "-b", "slide-previews", bare], { stdio: "pipe" })
  const first = png(files, "1.png")
  const second = png(files, "2.png")
  const third = png(files, "3.png")
  const sha1 = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
  const sha2 = "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
  const sha3 = "cccccccccccccccccccccccccccccccccccccccc"
  syncPreviews({
    remote: bare,
    pullRequest: 1,
    sha: sha1,
    files: [{ file: "1.png", source: first }],
  })
  syncPreviews({
    remote: bare,
    pullRequest: 2,
    sha: sha2,
    files: [{ file: "2.png", source: second }],
  })
  syncPreviews({
    remote: bare,
    pullRequest: 1,
    sha: sha3,
    files: [{ file: "3.png", source: third }],
  })

  const clone = fs.mkdtempSync(path.join(os.tmpdir(), "preview-clone-"))
  execFileSync("git", ["clone", bare, clone], { stdio: "pipe" })
  assert.equal(fs.readFileSync(path.join(clone, "pr-2", sha2, "2.png"), "utf8"), "png")
  assert.equal(fs.readFileSync(path.join(clone, "pr-1", sha3, "3.png"), "utf8"), "png")
  assert.equal(fs.existsSync(path.join(clone, "pr-1", sha1)), false)
  assert.match(fs.readFileSync(path.join(clone, "README.md"), "utf8"), /not a source of the deck/)

  fs.rmSync(bare, { recursive: true, force: true })
  fs.rmSync(files, { recursive: true, force: true })
  fs.rmSync(clone, { recursive: true, force: true })
})
