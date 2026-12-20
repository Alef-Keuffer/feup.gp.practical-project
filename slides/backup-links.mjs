// Backups are named by their quoted title, after "backup", "backups" or "backup slide(s)" (#231). Shared by the
// reference check (slides/main-slides.mjs) and the footer links (slides/slide-bottom.vue), so no Node-only imports.

// A title or a reference as compared: normalized, without emphasis or "Backup: ", in lower case.
export const titleKey = text => text.normalize('NFKC').replace(/\s+/g, ' ').trim().replace(/[*_]/g, '').replace(/^backup:\s*/i, '').toLowerCase()
const QUOTED_LIST = /\bbackups?(?: slides?)?[:,]?\s*\(?((?:"[^"]+"(?:,\s*|\s+and\s+)?)+)/gi

// Each quoted backup title in `text`: `ref` the title, `quote` it with its quotes, `index` where the quote starts.
export function* quotedTitles(text) {
  for (const list of text.matchAll(QUOTED_LIST)) {
    const start = list.index + list[0].length - list[1].length
    for (const quote of list[1].matchAll(/"([^"]+)"/g)) yield { ref: quote[1], quote: quote[0], index: start + quote.index }
  }
}

// The footer split into text and links: each quoted backup title becomes `{ text, to }`, `to` the number of the
// slide with that title. `slides` have `no` and `title`. The parts join back to the footer unchanged.
export function footerParts(footer, slides) {
  const byTitle = new Map(slides.map(s => [titleKey(s.title ?? ''), s.no]))
  const parts = []
  let last = 0
  for (const { ref, quote, index } of quotedTitles(footer)) {
    const to = byTitle.get(titleKey(ref))
    if (to === undefined) continue
    if (index > last) parts.push({ text: footer.slice(last, index) })
    parts.push({ text: quote, to })
    last = index + quote.length
  }
  if (last < footer.length) parts.push({ text: footer.slice(last) })
  return parts
}
