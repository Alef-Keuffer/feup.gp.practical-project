// Run from the repository root after npm ci on the Ubuntu runner.
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright-chromium'

async function checkRendering() {
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage()
    // Load the bundled stylesheets from the same file origin as the page.
    await page.goto(pathToFileURL('slides/styles/style.css').href)
    const css = readFileSync('slides/styles/style.css', 'utf8')
    for (const [, path] of css.matchAll(/@import\s+['"](@fontsource\/[^'"]+)['"]/g)) {
      await page.addStyleTag({ url: import.meta.resolve(path) })
    }
    await page.evaluate(async () => {
      if (!document.fonts.size) throw new Error('No bundled deck fonts found')
      await Promise.all([...document.fonts].map(face => face.load()))
      // Slidev also uses the runner's sans-serif font in the notes and handout.
      for (const name of ['DejaVu Sans', 'DejaVu Sans Bold']) {
        try {
          await new FontFace('probe', `local("${name}")`).load()
        } catch {
          throw new Error(`Missing ${name}`)
        }
      }
    })
  } finally {
    await browser.close()
  }
}

const playwright = 'node_modules/.bin/playwright'
execFileSync(playwright, ['install', 'chromium'], { stdio: 'inherit' })
try {
  await checkRendering()
} catch (error) {
  console.warn(error.message)
  execFileSync(playwright, ['install-deps', 'chromium'], { stdio: 'inherit' })
  // Playwright's font packages don't guarantee the DejaVu fallback.
  const apt = ['apt-get', 'install', '-y', 'fonts-dejavu-core']
  if (process.getuid() !== 0) apt.unshift('sudo')
  execFileSync(apt[0], apt.slice(1), { stdio: 'inherit' })
  await checkRendering()
}
