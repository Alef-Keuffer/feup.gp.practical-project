import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { parseSync } from '@slidev/parser'
import { PDFDocument } from 'pdf-lib'
import { checkTypeTiers, checkWordCap } from './main-slides.mjs'

const words = n => Array.from({ length: n }, (_, i) => `word${i}`).join(' ')

// A main slide with `prose` under its claim, then a backup with far more text.
const deck = prose => `---
footer: "A citation footer"
---

# A short claim

${prose}

<div class="chart"><p>${words(40)}</p></div>

<Stamp text="GO" />

| A short | table |
|---|---|
| ${words(20)} | x |

<!--
${words(100)}
-->

---
class: backup
---

# Backup: the detail

${words(200)}
`

test('a main slide with more prose than the cap fails, naming the slide', () => {
  assert.throws(() => checkWordCap(deck(words(31))), /Slide 1 \("A short claim"\) has 31 prose words/)
})

test('prose inside HTML, components, tables and notes does not count, and backups are skipped', () => {
  assert.doesNotThrow(() => checkWordCap(deck(`- **Bold** and [a link](https://example.com): ${words(25)}`)))
})

test('the deck passes the word cap', async () => {
  checkWordCap(await readFile(new URL('./deck.md', import.meta.url), 'utf8'))
})

// Slidev prints a 1280 px canvas on a 960 pt page, so 1 pt is 4/3 px.
const px = n => (n * 3) / 4
async function pdf(...pages) {
  const doc = await PDFDocument.create()
  for (const lines of pages) {
    const page = doc.addPage([960, 540])
    lines.forEach(([text, size], i) => page.drawText(text, { x: 40, y: 480 - i * 60, size: px(size) }))
  }
  return doc.save()
}

const backup = [['Backup: the detail', 40], ['tiny backup text', 10]]

test('body text below 24 px on a main slide fails', async () => {
  const bytes = await pdf([['A short claim', 40], ['word0 word1 word2', 20], ['1', 15]], backup)
  await assert.rejects(checkTypeTiers(bytes, deck('word0 word1 word2')), /Slide 1 \("A short claim"\): "word0 word1 word2" is 20 px, below 24 px/)
})

test('a label below 18 px on a main slide fails, and the footer and page number are skipped', async () => {
  const bytes = await pdf([['A short claim', 40], ['A chart label', 16], ['A citation footer', 15], ['1', 15]], backup)
  await assert.rejects(checkTypeTiers(bytes, deck('')), /"A chart label" is 16 px, below 18 px/)
})

test('labels at 18 px and body at 24 px pass', async () => {
  const bytes = await pdf([['A short claim', 40], ['word0 word1 word2', 24], ['A chart label', 18], ['A citation footer', 15]], backup)
  await checkTypeTiers(bytes, deck('word0 word1 word2'))
})

test('a PDF with a different number of slides than the deck fails', async () => {
  await assert.rejects(checkTypeTiers(await pdf([['A short claim', 40]]), deck('')), /1 slides, the deck has 2/)
})

// Product identity: the Go/No-go slide closes on the opening's own words, on the slide and in its notes (#223).
test('the Go/No-go slide repeats the opening problem and vision in the same words', async () => {
  const { slides } = parseSync(await readFile(new URL('./deck.md', import.meta.url), 'utf8'), 'deck.md')
  const byClass = name => slides.find(s => s.frontmatter.class === name)
  const problem = byClass('problem').title.split(':')[0] // the claim before the figures
  const vision = byClass('vision').title
  const goNoGo = byClass('go-no-go')
  for (const words of [problem, vision.replace(/^Every/, 'every')]) {
    assert.ok(goNoGo.content.includes(words), `slide missing: ${words}`)
    assert.ok(goNoGo.note.includes(words), `notes missing: ${words}`)
  }
})
