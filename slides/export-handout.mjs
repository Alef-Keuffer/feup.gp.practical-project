// Prints the handout page (`slides/setup/handout.vue`) to a PDF, the way `slidev export-notes` prints its page.
// Usage: node slides/export-handout.mjs <deck.pdf> <deck-handout.pdf>
// It fails when the handout holds a different number of slides than <deck.pdf>: the page reuses Slidev internals,
// and Dependabot merges minor Slidev bumps on its own, so a bump must not break the handout silently.
import { spawn } from 'node:child_process'
import { readFile } from 'node:fs/promises'
import { stripVTControlCharacters } from 'node:util'
import { PDFDocument } from 'pdf-lib'
import { chromium } from 'playwright-chromium'

const [deckPdf, output] = process.argv.slice(2)
if (!deckPdf || !output) throw new Error('usage: node slides/export-handout.mjs <deck.pdf> <deck-handout.pdf>')

// The CLI, not Slidev's Node API: only the CLI loads `setup/preparser.ts`, which fills the figures.
const server = spawn('npx', ['slidev', 'slides/deck.md'], { stdio: ['ignore', 'pipe', 'inherit'] })
const browser = await chromium.launch()
try {
  const url = await new Promise((resolve, reject) => {
    let log = ''
    server.stdout.on('data', (chunk) => {
      // On GitHub Actions Slidev colours its output, with a code inside the URL: `localhost:\e[1m3030\e[22m/`.
      log += chunk
      const match = stripVTControlCharacters(log).match(/http:\/\/localhost:\d+\//)
      if (match) resolve(match[0])
    })
    server.on('exit', code => reject(new Error(`slidev exited with ${code} before it served the deck:\n${log}`)))
    setTimeout(() => reject(new Error(`slidev printed no URL within 60 s:\n${log}`)), 60_000).unref()
  })
  const page = await browser.newPage()
  await page.goto(`${url}handout`, { waitUntil: 'networkidle', timeout: 60_000 })
  await page.emulateMedia({ media: 'screen' })
  const handoutSlides = await page.locator('.handout-slide .print-slide-container').count()
  const deckSlides = (await PDFDocument.load(await readFile(deckPdf))).getPageCount()
  if (handoutSlides !== deckSlides) throw new Error(`the handout has ${handoutSlides} slides, ${deckPdf} has ${deckSlides}`)
  await page.pdf({ path: output, printBackground: true, preferCSSPageSize: true })
  console.log(`exported ${handoutSlides} slides to ${output}`)
} finally {
  await browser.close()
  server.kill()
}
