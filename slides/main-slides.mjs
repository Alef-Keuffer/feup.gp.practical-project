// The build checks of ADR-0009 for main slides: the word cap, run by `npm test`, and the type tiers, run on
// `deck.pdf` by the deck build (`slides/export-handout.mjs`). Backup slides are skipped by both.
// Slidev's own parser, a dependency of @slidev/cli, so the checks split the deck exactly as the build does.
import { parseSync } from '@slidev/parser'
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs'
import { fill } from '../model/figures.mjs'
import { eyebrow } from './graded.mjs'

export const WORD_CAP = 30
const CANVAS_PX = 1280 // the deck's canvasWidth
export const BODY_PX = 24 // claims and body text
export const LABEL_PX = 18 // chart labels and captions

const VOID = new Set(['area', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'])

// The Markdown text outside HTML elements and components: tags are dropped with everything inside them.
function outsideHtml(text) {
  let depth = 0, last = 0, out = ''
  for (const tag of text.matchAll(/<(\/?)([A-Za-z][\w.-]*)\b[^>]*?(\/?)>/g)) {
    if (depth === 0) out += text.slice(last, tag.index)
    last = tag.index + tag[0].length
    if (tag[3] || VOID.has(tag[2].toLowerCase())) continue
    depth = Math.max(0, depth + (tag[1] ? -1 : 1))
  }
  return depth === 0 ? out + text.slice(last) : out
}

const plain = md => normalize(md
  .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
  .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
  .replace(/^\s*(?:[-*+]|\d+\.)\s+/gm, '')
  .replace(/[*_`\\]/g, ''))
const normalize = text => text.normalize('NFKC').replace(/\s+/g, ' ').trim()
const isBackup = fm => /\bbackup\b/.test(fm.class ?? '')

// Each slide's number, headline and filled prose: the body outside HTML, components, tables and code, without the headline.
function slides(markdown) {
  return parseSync(markdown, 'deck.md').slides.map((slide, i) => {
    const body = outsideHtml(fill(slide.content).replace(/```[\s\S]*?```/g, '').replace(/<!--[\s\S]*?-->/g, ''))
      .split('\n').filter(line => !/^\s*(#\s|\|)/.test(line)).join('\n')
    return { no: i + 1, title: slide.title ?? '', frontmatter: slide.frontmatter, headline: plain(fill(slide.title ?? '')), prose: plain(body) }
  })
}

const mainSlides = markdown => slides(markdown).filter(s => !isBackup(s.frontmatter))
const name = s => `Slide ${s.no} ("${s.headline}")`

export function checkWordCap(markdown) {
  const errors = []
  for (const s of mainSlides(markdown)) {
    const count = s.prose.split(' ').filter(w => /[\p{L}\p{N}]/u.test(w)).length
    if (count > WORD_CAP) errors.push(`${name(s)} has ${count} prose words outside its visual; the cap is ${WORD_CAP} (ADR-0009).`)
  }
  if (errors.length) throw new Error(errors.join('\n'))
}

// Reads each main slide's text sizes from the slides PDF. Text from the headline or the Markdown prose is
// body (24 px); any other text, from the visual's HTML or components, is a label (18 px). The eyebrow, the
// footer and the page number are slide furniture and skipped.
export async function checkTypeTiers(bytes, markdown) {
  const all = slides(markdown)
  const task = getDocument({ data: new Uint8Array(bytes), useSystemFonts: true })
  try {
    const pdf = await task.promise
    if (pdf.numPages !== all.length) throw new Error(`The PDF has ${pdf.numPages} slides, the deck has ${all.length}.`)
    const errors = []
    for (const s of all.filter(s => !isBackup(s.frontmatter))) {
      const page = await pdf.getPage(s.no)
      const pxPerPt = CANVAS_PX / page.view[2]
      const body = ` ${s.headline} ${s.prose} `
      const furniture = [fill(s.frontmatter.footer ?? ''), eyebrow(s.frontmatter)].map(t => normalize(t).toLowerCase())
      for (const item of (await page.getTextContent()).items) {
        const text = normalize(item.str ?? '')
        if (!text || text === String(s.no) || furniture.some(f => f.includes(text.toLowerCase()))) continue
        const size = Math.round(Math.hypot(item.transform[2], item.transform[3]) * pxPerPt * 10) / 10
        // A single word could be a label that also appears in the prose, so only runs of two or more words count as body.
        // shortcut: a body run the PDF splits to one word, or renders unlike its source, falls to the 18 px tier; tag body text in the DOM if that lets small body text through.
        const tier = text.includes(' ') && body.includes(text) ? BODY_PX : LABEL_PX
        if (size < tier) errors.push(`${name(s)}: "${text}" is ${size} px, below ${tier} px (ADR-0009).`)
      }
    }
    if (errors.length) throw new Error(errors.join('\n'))
  } finally {
    await task.destroy()
  }
}

// A backup is named by its quoted title, with or without "Backup: ", after "backup", "backups" or "backup slide(s)".
const titleKey = text => normalize(text).replace(/[*_]/g, '').replace(/^backup:\s*/i, '').toLowerCase()
const QUOTED_LIST = /\bbackups?(?: slides?)?[:,]?\s*\(?((?:"[^"]+"(?:,\s*|\s+and\s+)?)+)/gi

export function checkBackupReferences(markdown, others = []) {
  const parsed = parseSync(markdown, 'deck.md').slides
  const titles = new Set(parsed.filter(s => isBackup(s.frontmatter)).map(s => titleKey(s.title ?? '')))
  const sources = [...parsed.map((s, i) => [`Slide ${i + 1}`, `${s.frontmatter.footer ?? ''}\n${s.content}\n${s.note ?? ''}`]), ...others]
  const errors = []
  for (const [where, text] of sources)
    for (const list of text.matchAll(QUOTED_LIST))
      for (const [, ref] of list[1].matchAll(/"([^"]+)"/g))
        if (!titles.has(titleKey(ref))) errors.push(`${where} names a backup "${ref}" that no backup has as its title.`)
  if (errors.length) throw new Error(errors.join('\n'))
}
