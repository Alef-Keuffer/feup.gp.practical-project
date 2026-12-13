// Derived figures and the formats they appear in. The deck and the report write `{{name}}`; `fill` and
// `report/figures.lua` replace it with `figures[name]`.
import { inputs } from './inputs.mjs'

const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })

/** €1,576,606 */
export const eur = (n) => `€${number.format(n)}`
/** 15 euros, for the speaker notes */
export const euros = (n) => `${number.format(n)} euros`
/** 1,550, for a count or a bare amount */
export const plain = (n) => number.format(n)

const priceYear = inputs.price * 12

export const figures = {
  price_eur: eur(inputs.price),
  price_euros: euros(inputs.price),
  price_year_eur: eur(priceYear),
  price_year: plain(priceYear),
}

// No spaces inside the braces, so a Vue mustache such as `{{ $page }}` is left alone.
const placeholder = /\{\{([A-Za-z0-9_]+)\}\}/g

/** Replaces each `{{name}}` with its figure; throws on a name the model lacks. */
export function fill(text) {
  return text.replace(placeholder, (_, name) => {
    if (!Object.hasOwn(figures, name)) throw new Error(`Unknown figure placeholder {{${name}}}: add it to model/figures.mjs`)
    return figures[name]
  })
}
