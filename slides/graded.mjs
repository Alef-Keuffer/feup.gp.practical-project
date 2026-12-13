// Which graded item each slide delivers, from its `graded:` and `course:` frontmatter
// (docs/grilling/2026-12-13-slide-rubric-mapping.md, decisions 3, 5 and 6).

const isBackup = fm => /\bbackup\b/.test(fm.class ?? '')

// The eyebrow above a slide's title: its graded items joined by " · ", after "Q&A · " on a backup.
export function eyebrow(fm) {
  const items = fm.graded ?? []
  if (!items.length) return ''
  return (isBackup(fm) ? ['Q&A', ...items] : items).join(' · ')
}

// The professors' assessment list, verbatim and in order (docs/assignment.md, "Assessment").
const items = [
  'Problem / Opportunity', 'Product Vision', 'Product Positioning', 'Product Investment Case',
  'Product Strategy (2-3 years)', 'Annual roadmap (Now-Next-Later)', 'Success metrics per key initiative',
  'Stakeholders needed', 'MVP (demo)', 'MVP prompt / AI process', 'Executive presentation quality', 'Q&A handling',
  'Product role and lifecycle', 'Personas, segments and benchmark', 'MVP and product-market fit thinking',
  'Vision, strategy and roadmap logic', 'Metrics and KPIs', 'Stakeholder management',
  'Requirements and product scope', 'Use of AI for the MVP',
]

// "3, 5, 6, 7" becomes "3, 5–7".
function ranges(nos) {
  const runs = []
  for (const no of nos) {
    const run = runs.at(-1)
    if (run && run[1] === no - 1) run[1] = no
    else runs.push([no, no])
  }
  return runs.map(([a, b]) => (a === b ? `${a}` : `${a}–${b}`)).join(', ')
}

// One row per graded item with the slides that name it in `graded:` or `course:`. A name may carry the
// assignment's term after " · ". Q&A handling is the backup range; presentation quality, the whole deck.
// `slides` are Slidev routes, each with `no` and `frontmatter`.
export function gradedIndex(slides) {
  const names = fm => [...(fm.graded ?? []), ...(fm.course ?? [])]
  const backups = slides.filter(s => isBackup(s.frontmatter)).map(s => s.no)
  return items.map(item => {
    if (item === 'Executive presentation quality') return { item, slides: 'the whole deck' }
    if (item === 'Q&A handling') return { item, slides: `${backups[0]}–${backups.at(-1)}` }
    const nos = slides
      .filter(s => names(s.frontmatter).some(n => n === item || n.startsWith(`${item} · `)))
      .map(s => s.no)
    return { item, slides: ranges(nos) }
  })
}
