// Run from the repository root after npm ci on the Ubuntu runner.
import { execFileSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright-chromium'

async function checkRendering() {
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage()
    // Load the bundled stylesheets from the same file origin as the page.
    await page.goto(pathToFileURL('slides/style.css').href)
    for (const css of ['pt-serif/400', 'pt-serif/400-italic', 'pt-serif/700', 'pt-serif/700-italic', 'pt-mono/400']) {
      await page.addStyleTag({ url: import.meta.resolve(`@fontsource/${css}.css`) })
    }
    await page.evaluate(async () => {
      for (const style of ['400', 'italic 400', '700', 'italic 700']) {
        const font = `${style} 16px "PT Serif"`
        if (!(await document.fonts.load(font)).length) throw new Error(`Missing ${font}`)
      }
      if (!(await document.fonts.load('16px "PT Mono"')).length) throw new Error('Missing PT Mono')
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
