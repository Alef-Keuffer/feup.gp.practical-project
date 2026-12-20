// Backups are named by their quoted title, after "backup", "backups" or "backup slide(s)" (#231). Shared by the
// reference check (slides/main-slides.mjs) and the footer links (slides/slide-bottom.vue), so no Node-only imports.

// A title or a reference as compared: normalized, without emphasis or "Backup: ", in lower case.
export const titleKey = text => text.normalize('NFKC').replace(/\s+/g, ' ').trim().replace(/[*_]/g, '').replace(/^backup:\s*/i, '').toLowerCase()
export const QUOTED_LIST = /\bbackups?(?: slides?)?[:,]?\s*\(?((?:"[^"]+"(?:,\s*|\s+and\s+)?)+)/gi

// The footer split into text and links: each quoted backup title becomes `{ text, to }`, `to` the number of the
// slide with that title. `slides` have `no` and `title`. The parts join back to the footer unchanged.
export function footerParts(footer, slides) {
  const byTitle = new Map(slides.map(s => [titleKey(s.title ?? ''), s.no]))
  const parts = []
  let last = 0
  for (const list of footer.matchAll(QUOTED_LIST)) {
    const start = list.index + list[0].length - list[1].length
    for (const quote of list[1].matchAll(/"([^"]+)"/g)) {
      const to = byTitle.get(titleKey(quote[1]))
      if (to === undefined) continue
      const at = start + quote.index
      if (at > last) parts.push({ text: footer.slice(last, at) })
      parts.push({ text: quote[0], to })
      last = at + quote[0].length
    }
  }
  if (last < footer.length) parts.push({ text: footer.slice(last) })
  return parts
}
