// Derived figures and the formats they appear in. The deck and the report write `{{name}}`; `fill` and
// `report/figures.lua` replace it with `figures[name]`.
import { inputs } from './inputs.mjs'

const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })
const fixed = (n, digits) =>
  new Intl.NumberFormat('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n)
// Rounds in whole units of the last digit, so 1.345 M gives 1.35, not the 1.34 that 1.345 as a float gives.
const scaled = (n, unit, digits) => Math.round((n / unit) * 10 ** digits) / 10 ** digits
const sum = (xs) => xs.reduce((a, b) => a + b, 0)
const roundTo = (n, step) => Math.round(n / step) * step
// The deck rounds customer counts down: "≈ 1,550" for 1,556.
const floorTo = (n, step) => Math.floor(n / step) * step

/** €1,576,606 */
export const eur = (n) => `€${number.format(n)}`
/** 15 euros, for the speaker notes */
export const euros = (n) => `${number.format(n)} euros`
/** 1,550, for a count or a bare amount */
export const plain = (n) => number.format(n)
/** €516k */
export const eurK = (n) => `€${plain(Math.round(n / 1e3))}k`
/** −€303k or +€300k, with a minus sign, not a hyphen */
export const signedEurK = (n) => `${n < 0 ? '−' : '+'}${eurK(Math.abs(n))}`
/** − €213k or + €213k: a term after another in a sum, its sign as the operator */
export const termEurK = (n) => `${n < 0 ? '−' : '+'} ${eurK(Math.abs(n))}`
/** $300k */
export const usdK = (n) => `$${plain(Math.round(n / 1e3))}k`
/** €1.44 M, with `digits` decimals */
export const eurM = (n, digits = 2) => `€${fixed(scaled(n, 1e6, digits), digits)} M`
/** €57 bn */
export const eurBn = (n, digits = 0) => `€${fixed(scaled(n, 1e9, digits), digits)} bn`
/** 550k */
export const k = (n) => `${plain(Math.round(n / 1e3))}k`
/** 420 thousand, for the speaker notes */
export const thousand = (n) => `${plain(Math.round(n / 1e3))} thousand`
/** 1.58 million, for the speaker notes */
export const million = (n, digits = 2) => `${fixed(scaled(n, 1e6, digits), digits)} million`
/** 10.40% from 0.104, with `digits` decimals */
export const pct = (x, digits = 0) => `${fixed(scaled(x, 0.01, digits), digits)}%`
/** 4.8× */
export const times = (n, digits = 0) => `${fixed(n, digits)}×`

const WORDS = { 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten', 100: 'a hundred' }
/** five; throws on a number it has no word for, so a changed input can't print a wrong word */
export const word = (n) => {
  if (!Object.hasOwn(WORDS, n)) throw new Error(`No word for ${n}: add it to WORDS in model/figures.mjs`)
  return WORDS[n]
}
/** twice: the largest whole number of times strictly below `x`, for "more than twice" */
export const timesBelow = (x) => {
  const n = Math.ceil(x) - 1
  return { 1: 'once', 2: 'twice' }[n] ?? `${word(n)} times`
}

const priceYear = inputs.price * 12
const enterprises = inputs.sociedades + inputs.soleTraders
const tam = enterprises * priceYear
const sam = inputs.sociedades * priceYear
const bestPriceYear = inputs.bestPrice * 12
const roles = Object.values(inputs.team)
const teamUsd = sum(roles.map((role) => role.count * role.usd))
// The plan rounds to €10k: $300k × 0.93 = €279k, taken as €280k.
const teamEur = roundTo(teamUsd * inputs.eurPerUsd, 1e4)
const year1Cost = teamEur + sum(Object.values(inputs.year1))
const costs = [year1Cost, inputs.costY2, inputs.costY3]

/** The 3-year plan at a price, with every customer count scaled by `scale`. */
function plan(price, scale = 1) {
  const targets = inputs.targets.map((t) => t * scale)
  const average = inputs.averageCustomers.map((c) => c * scale)
  const revenue = average.map((c) => c * 12 * price)
  const net = revenue.map((r, i) => r - costs[i])
  let cash = 0
  let peakCash = 0
  for (const n of net) peakCash = Math.max(peakCash, -(cash += n))
  return { targets, average, arr: targets.map((t) => t * 12 * price), revenue, net, peakCash }
}
/** Customers whose monthly payments cover a year's cost. */
const breakEven = (cost, price) => floorTo(cost / 12 / price, 10)

const base = plan(inputs.price)
const best = plan(inputs.bestPrice, 1 + inputs.bestCustomerUplift)

const lateCash = inputs.sociedadesTurnover * inputs.lateRevenueShare
const lateInterest = (lateCash * inputs.statutoryRate * inputs.averageDaysLate) / 365

const ltv = inputs.price * inputs.grossMargin * inputs.lifetimeMonths

const unicornArr = inputs.unicornValuation / inputs.revenueMultiple
const unicornCustomers = floorTo(unicornArr / priceYear, 1e4)

export const figures = {
  price_eur: eur(inputs.price),
  price_euros: euros(inputs.price),
  price: plain(inputs.price),
  price_year_eur: eur(priceYear),
  price_year: plain(priceYear),

  // Market sizing
  enterprises: plain(enterprises),
  enterprises_million: million(enterprises),
  sociedades: plain(inputs.sociedades),
  sociedades_thousand: thousand(inputs.sociedades),
  sole_traders: plain(inputs.soleTraders),
  tam_eur_m: eurM(tam, 0),
  sam_eur_m: eurM(sam, 0),
  target_y3_share: pct(inputs.targets[2] / inputs.sociedades, 1),
  late_fee_eur: eur(inputs.lateFee),
  late_fee: plain(inputs.lateFee),
  late_fee_euros: euros(inputs.lateFee),
  fees_per_year: word(Math.ceil(priceYear / inputs.lateFee)),
  late_fee_covers_price: timesBelow(inputs.lateFee / inputs.price),
  never_charge_share: pct(inputs.neverChargeShare),
  ever_charge_share: pct(1 - inputs.neverChargeShare),

  // The cost of late payment
  turnover_eur_bn: eurBn(inputs.sociedadesTurnover, 1),
  late_revenue_share: pct(inputs.lateRevenueShare, 2),
  statutory_rate: pct(inputs.statutoryRate, 2),
  days_late: plain(inputs.averageDaysLate),
  late_cash_eur_bn: eurBn(lateCash),
  late_interest_eur_m: eurM(roundTo(lateInterest, 1e7), 0),

  // Budget
  team_eur_k: eurK(teamEur),
  team_usd_k: usdK(teamUsd),
  pm_usd_k: usdK(inputs.team.productManager.usd),
  engineer_usd_k: usdK(inputs.team.engineer.usd),
  engineers_usd_k: usdK(inputs.team.engineer.count * inputs.team.engineer.usd),
  architect_usd_k: usdK(inputs.team.architect.usd),
  qa_usd_k: usdK(inputs.team.qa.usd),
  engineers: plain(inputs.team.engineer.count),
  team_size: plain(sum(roles.map((role) => role.count))),
  eur_per_usd: plain(inputs.eurPerUsd),
  cloud_eur_k: eurK(inputs.year1.cloud),
  legal_specialist_eur_k: eurK(inputs.year1.legalSpecialist),
  pilot_eur_k: eurK(inputs.year1.pilot),
  year1_other_eur_k: eurK(year1Cost - teamEur),

  // The yearly table, base case
  target_y1: plain(base.targets[0]),
  target_y2: plain(base.targets[1]),
  target_y3: plain(base.targets[2]),
  arr_y1_eur_k: eurK(base.arr[0]),
  arr_y2_eur_k: eurK(base.arr[1]),
  arr_y3_eur_m: eurM(base.arr[2]),
  revenue_y1_eur_k: eurK(base.revenue[0]),
  revenue_y2_eur_k: eurK(base.revenue[1]),
  revenue_y3_eur_k: eurK(base.revenue[2]),
  revenue_total_eur_m: eurM(sum(base.revenue)),
  cost_y1_eur_k: eurK(costs[0]),
  cost_y2_eur_k: eurK(costs[1]),
  cost_y3_eur_k: eurK(costs[2]),
  cost_total_eur_m: eurM(sum(costs)),
  net_y1_eur_k: signedEurK(base.net[0]),
  net_y2_eur_k: signedEurK(base.net[1]),
  net_y3_eur_k: signedEurK(base.net[2]),
  net_total_eur_k: signedEurK(sum(base.net)),

  // Break-even and peak cash
  peak_cash_eur_k: eurK(base.peakCash),
  break_even_y2: plain(breakEven(costs[1], inputs.price)),
  break_even_y3: plain(breakEven(costs[2], inputs.price)),
  cost_y2_thousand: thousand(costs[1]),
  cost_y3_thousand: thousand(costs[2]),
  cost_y2_month_thousand: thousand(costs[1] / 12),
  cost_y3_month_thousand: thousand(costs[2] / 12),
  team_break_even: plain(floorTo(teamEur / priceYear, 10)),

  // Unit economics
  cac_eur: eur(inputs.cac),
  paid_cac_low_eur: eur(inputs.paidAdsCac[0]),
  paid_cac_high_eur: eur(inputs.paidAdsCac[1]),
  // On the price, not the margin, as the deck has it.
  paid_payback_low: plain(Math.round(inputs.paidAdsCac[0] / inputs.price)),
  paid_payback_high: plain(Math.round(inputs.paidAdsCac[1] / inputs.price)),
  gross_margin: pct(inputs.grossMargin),
  cac_payback_months: plain(Math.round(inputs.cac / (inputs.price * inputs.grossMargin))),
  lifetime_months: plain(inputs.lifetimeMonths),
  lifetime_churn: pct(1 / inputs.lifetimeMonths, 1),
  ltv_eur: eur(Math.round(ltv)),
  ltv_cac: times(ltv / inputs.cac, 1),

  // Unicorn backup
  unicorn_valuation_usd_b: `$${plain(inputs.unicornValuation / 1e9)} B`,
  unicorn_valuation_words: `${word(inputs.unicornValuation / 1e9)}-billion-dollar`,
  revenue_multiple: plain(inputs.revenueMultiple),
  revenue_multiple_word: word(inputs.revenueMultiple),
  unicorn_arr_eur_m: eurM(unicornArr, 0),
  unicorn_arr_words: `${word(unicornArr / 1e6)} million`,
  unicorn_customers_k: k(unicornCustomers),
  unicorn_customers_thousand: thousand(unicornCustomers),
  unicorn_share: pct(unicornCustomers / enterprises),

  // Scenarios
  best_price_eur: eur(inputs.bestPrice),
  best_uplift: pct(inputs.bestCustomerUplift),
  best_target_y3: plain(best.targets[2]),
  best_arr_y3_eur_m: eurM(best.arr[2]),
  best_peak_cash_eur_k: eurK(roundTo(best.peakCash, 5e3)),
  best_break_even_y3: plain(breakEven(costs[2], inputs.bestPrice)),

  // The report's worked calculations: unrounded steps and the best case year by year
  tam_eur: eur(tam),
  sam_eur: eur(sam),
  target_y3_share_2dp: pct(inputs.targets[2] / inputs.sociedades, 2),
  avg_customers_y1: plain(inputs.averageCustomers[0]),
  avg_customers_y2: plain(inputs.averageCustomers[1]),
  avg_customers_y3: plain(inputs.averageCustomers[2]),
  net_y2_term_eur_k: termEurK(base.net[1]),
  cash_y2_eur_k: signedEurK(base.net[0] + base.net[1]),
  cost_y2_month_eur_k: eurK(costs[1] / 12),
  cost_y3_month_eur_k: eurK(costs[2] / 12),
  team_break_even_exact: plain(Math.round(teamEur / priceYear)),
  best_price_year_eur: eur(bestPriceYear),
  best_avg_customers_y1: plain(Math.round(best.average[0])),
  best_avg_customers_y2: plain(Math.round(best.average[1])),
  best_avg_customers_y3: plain(Math.round(best.average[2])),
  best_revenue_y1_eur_k: eurK(best.revenue[0]),
  best_revenue_y2_eur_k: eurK(best.revenue[1]),
  best_revenue_y3_eur_m_1dp: eurM(best.revenue[2], 1),
  best_net_y1_eur_k: signedEurK(best.net[0]),
  best_net_y2_eur_k: signedEurK(best.net[1]),
  best_net_y3_eur_k: signedEurK(best.net[2]),
  best_cash_y2_eur_k: signedEurK(best.net[0] + best.net[1]),
  best_cash_y3_eur_k: signedEurK(sum(best.net)),
  best_arr_y3_eur_m_1dp: eurM(best.arr[2], 1),
  best_price_only_arr_y3_eur_m: eurM(plan(inputs.bestPrice).arr[2]),
  best_growth_only_arr_y3_eur_m_1dp: eurM(plan(inputs.price, 1 + inputs.bestCustomerUplift).arr[2], 1),
  unicorn_arr_usd_m: `$${plain(unicornArr / 1e6)} M`,
  unicorn_customers_nearest_100: plain(roundTo(unicornArr / priceYear, 100)),
  unicorn_customers: plain(unicornCustomers),
  unicorn_check_arr_eur_m: eurM(unicornCustomers * priceYear, 0),
  unicorn_share_1dp: pct(unicornCustomers / enterprises, 1),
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
