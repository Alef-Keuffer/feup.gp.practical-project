import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import test from "node:test"
import { fileURLToPath } from "node:url"
import { diffSlides } from "./slide-preview.mjs"

const deck = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "../slides/deck.md"), "utf8")

const twoSlides = `---
theme: seriph
fonts:
  provider: none
layout: default
footer: First footer
---

# One

<!--
note one
-->

---
footer: Second footer
---

# Two

<!--
note two
-->
`

test("the deck compared with itself has nothing to preview", () => {
  assert.equal(diffSlides(deck, deck).length, 0)
  assert.ok(diffSlides("", deck).length >= 8)
})

test("a slide appended to the deck is the only one previewed", () => {
  const added = `${deck}\n---\nfooter: Preview\n---\n\n# Preview slide\n`
  const slides = diffSlides(deck, added)
  assert.deepEqual(slides.map((slide) => slide.kind), ["added"])
  assert.equal(slides[0].title, "Preview slide")
  assert.equal(slides[0].file, `${slides[0].index}.png`)
  assert.equal(slides[0].index, diffSlides("", deck).length + 1)
})

test("inserting a slide does not mark the later slides", () => {
  const inserted = twoSlides.replace(
    "---\nfooter: Second footer",
    "---\nfooter: Inserted\n---\n\n# Inserted\n\n---\nfooter: Second footer",
  )
  const slides = diffSlides(twoSlides, inserted)
  assert.deepEqual(slides.map((slide) => [slide.index, slide.kind, slide.title]), [[2, "added", "Inserted"]])
})

test("editing a slide's text marks that slide changed", () => {
  const edited = twoSlides.replace("# Two", "# Two, revised")
  assert.deepEqual(diffSlides(twoSlides, edited), [{
    index: 2,
    kind: "changed",
    title: "Two, revised",
    file: "2.png",
  }])
})

test("a speaker note, the theme, and a removed slide are not previewed", () => {
  assert.deepEqual(diffSlides(twoSlides, twoSlides.replace("note two", "a different note")), [])
  assert.deepEqual(diffSlides(twoSlides, twoSlides.replace("theme: seriph", "theme: default")), [])
  assert.deepEqual(diffSlides(twoSlides, twoSlides.split("\n---\nfooter: Second")[0]), [])
})

test("a slide's own footer is previewed, including the first slide's", () => {
  assert.equal(diffSlides(twoSlides, twoSlides.replace("footer: First footer", "footer: First footer, revised"))[0].index, 1)
  const edited = twoSlides.replace("footer: Second footer", "footer: Second footer, revised")
  assert.equal(diffSlides(twoSlides, edited)[0].index, 2)
  assert.equal(diffSlides(twoSlides, edited)[0].kind, "changed")
})

test("markdown in the title is flattened", () => {
  const edited = twoSlides.replace("# Two", "# **Two**")
  assert.equal(diffSlides(twoSlides, edited)[0].title, "Two")
})
