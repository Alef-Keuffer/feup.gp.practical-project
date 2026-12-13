import { definePreparserSetup } from '@slidev/types'
import { fill } from '../../model/figures.mjs'

// Fills `{{placeholders}}` from the figure model (ADR-0006) in every raw line, so slides, notes and frontmatter
// such as `footer` all get the figures. An unknown placeholder throws and fails the build.
export default definePreparserSetup(() => [
  {
    name: 'figures',
    transformRawLines(lines) {
      for (let i = 0; i < lines.length; i++) lines[i] = fill(lines[i])
    },
  },
])
