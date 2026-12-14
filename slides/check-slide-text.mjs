import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs'

// Slidev can export a blank page for every slide and still exit successfully.
// Every slide in this deck has text, including the backup slides.
export async function checkSlideText(bytes) {
  const task = getDocument({ data: new Uint8Array(bytes), useSystemFonts: true })
  try {
    const pdf = await task.promise
    for (let number = 1; number <= pdf.numPages; number++) {
      const page = await pdf.getPage(number)
      const { items } = await page.getTextContent()
      if (!items.some(item => item.str?.trim())) {
        throw new Error(`Slide ${number} has no text. Check the Slidev PDF export.`)
      }
    }
    return pdf.numPages
  } finally {
    await task.destroy()
  }
}
