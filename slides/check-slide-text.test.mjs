import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PDFDocument } from 'pdf-lib'
import { checkSlideText } from './check-slide-text.mjs'

async function twoSlides(secondTitle) {
  const deck = await PDFDocument.create()
  deck.addPage().drawText('First slide')
  const second = deck.addPage()
  second.drawRectangle({ width: 100, height: 100 })
  if (secondTitle) second.drawText(secondTitle)
  return deck.save()
}

test('rejects a slide with only a background even when the page count matches', async () => {
  await assert.rejects(checkSlideText(await twoSlides()), /Slide 2 has no text/)
})

test('returns the number of slides for the handout comparison', async () => {
  assert.equal(await checkSlideText(await twoSlides('Second slide')), 2)
})
