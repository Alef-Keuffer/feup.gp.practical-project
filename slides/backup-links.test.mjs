import assert from 'node:assert/strict'
import { test } from 'node:test'
import { footerParts } from './backup-links.mjs'

const slides = [
  { no: 1, title: 'A short claim' },
  { no: 20, title: 'Backup: The price pays for itself' },
  { no: 21, title: 'Backup: how we *charge*' },
]

test('each quoted backup title in a footer links to its backup, and the text is unchanged', () => {
  const footer = 'Price: ADR-0005 · Backups: "the price pays for itself", "how we charge" · Court claim: its backup.'
  const parts = footerParts(footer, slides)
  assert.deepEqual(parts, [
    { text: 'Price: ADR-0005 · Backups: ' },
    { text: '"the price pays for itself"', to: 20 },
    { text: ', ' },
    { text: '"how we charge"', to: 21 },
    { text: ' · Court claim: its backup.' },
  ])
})

test('a quote that is no backup title, or not after "backup", stays text', () => {
  assert.deepEqual(footerParts('Quote "the price pays for itself" · backup "nothing here"', slides), [
    { text: 'Quote "the price pays for itself" · backup "nothing here"' },
  ])
})
