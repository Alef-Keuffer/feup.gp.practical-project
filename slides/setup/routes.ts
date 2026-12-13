import { defineRoutesSetup } from '@slidev/types'

// The handout page: each slide with its speaker notes, printed to `deck-handout.pdf` by `slides/export-handout.mjs`.
export default defineRoutesSetup(routes => [
  { path: '/handout', component: () => import('./handout.vue') },
  ...routes,
])
