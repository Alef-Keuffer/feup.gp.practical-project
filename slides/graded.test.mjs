import { test } from 'node:test'
import assert from 'node:assert/strict'
import { eyebrow, gradedIndex } from './graded.mjs'

test('eyebrow joins several graded items with a middle dot', () => {
  assert.equal(eyebrow({ graded: ['MVP (demo)', 'MVP prompt / AI process'] }), 'MVP (demo) · MVP prompt / AI process')
})

test('a backup eyebrow names the item it defends after Q&A', () => {
  assert.equal(eyebrow({ class: 'backup strategy', graded: ['Metrics and KPIs'] }), 'Q&A · Metrics and KPIs')
})

test('a slide with no graded item has no eyebrow', () => {
  assert.equal(eyebrow({ graded: [] }), '')
  assert.equal(eyebrow({}), '')
})

const deck = [
  { no: 1, frontmatter: { graded: ['Problem / Opportunity'], course: ['Personas, segments and benchmark'] } },
  { no: 2, frontmatter: { graded: ['Product Investment Case · Market Opportunity'], course: [] } },
  { no: 3, frontmatter: { graded: ['MVP (demo)', 'MVP prompt / AI process'], course: ['Personas, segments and benchmark'] } },
  { no: 4, frontmatter: { graded: ['Product Investment Case · Go / No-go recommendation'], course: ['Personas, segments and benchmark'] } },
  { no: 5, frontmatter: { class: 'backup', graded: [], course: [] } },
  { no: 6, frontmatter: { class: 'backup strategy', graded: ['Problem / Opportunity'], course: [] } },
  { no: 7, frontmatter: { class: 'backup', graded: ['Product Investment Case · Market Opportunity'], course: [] } },
]
const where = item => gradedIndex(deck).find(row => row.item === item).slides

test('the index lists the 20 graded items in the professors\' order', () => {
  const items = gradedIndex(deck).map(row => row.item)
  assert.equal(items.length, 20)
  assert.equal(items[0], 'Problem / Opportunity')
  assert.equal(items[11], 'Q&A handling')
  assert.equal(items[19], 'Use of AI for the MVP')
})

test('an item reads the slides that name it, main and backup, with runs as ranges', () => {
  assert.equal(where('Problem / Opportunity'), '1, 6')
  assert.equal(where('Personas, segments and benchmark'), '1, 3–4')
  assert.equal(where('MVP prompt / AI process'), '3')
})

test('an item named with the assignment\'s term after it still counts', () => {
  assert.equal(where('Product Investment Case'), '2, 4, 7')
})

test('Q&A handling reads the backup range, presentation quality the whole deck', () => {
  assert.equal(where('Q&A handling'), '5–7')
  assert.equal(where('Executive presentation quality'), 'the whole deck')
})

test('moving a backup keeps only actual backup slides in the Q&A row', () => {
  const moved = [deck[4], ...deck.slice(0, 4), ...deck.slice(5)]
    .map((slide, i) => ({ ...slide, no: i + 1 }))
  assert.equal(gradedIndex(moved).find(row => row.item === 'Q&A handling').slides, '1, 6–7')
})
