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

/** €1,576,606 */
export const eur = (n) => `€${number.format(n)}`
/** 15 euros, for the speaker notes */
export const euros = (n) => `${number.format(n)} euros`
/** 1,550, for a count or a bare amount */
export const plain = (n) => number.format(n)
/** €516k, or €8.6k with `digits` decimals */
export const eurK = (n, digits = 0) => `€${fixed(scaled(n, 1e3, digits), digits)}k`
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
const roles = Object.values(inputs.team)
const teamUsd = sum(roles.map((role) => role.count * role.usd))
// The plan rounds to €10k: $300k × 0.93 = €279k, taken as €280k.
const teamEur = roundTo(teamUsd * inputs.eurPerUsd, 1e4)

// Years 2 and 3 keep the retained legal specialist and the base cloud.
const fixedOther = inputs.year1.cloud + inputs.year1.legalSpecialist
const variableShare = 1 - inputs.grossMargin

// The satisfaction guarantee's expected refunds per new customer: the claim rate of the first months' price (decision 9).
const guaranteeCost = (price) => inputs.claimRate * inputs.guaranteeMonths * price

// #138 D17, D22, D31. Fit a quadratic through both endpoints with the requested
// mean of monthly midpoint balances. A straight line suffices in Years 2 and 3.
function plan({ price = inputs.price, scale = 1, cac = inputs.cac, churn = inputs.churn,
  guarantee = false, claims = inputs.claimRate } = {}) {
  const targets = inputs.targets.map(t => t * scale)
  const average = inputs.averageCustomers.map(c => c * scale)
  const netNew = targets.map((t, i) => t - (targets[i - 1] ?? 0))
  const months = []
  let cash = 0
  let peakCash = 0
  let peakMonth = 0
  let pending = 0
  for (const [year, target] of targets.entries()) {
    const start = targets[year - 1] ?? 0
    const n = year === 0 ? 13 - inputs.launchMonth : 12
    const bend = (average[year] * 12 - n * (start + target) / 2) * 6 / (n * n - 1)
    for (let m = 1; m <= 12; m++) {
      const t = Math.max(0, m - (12 - n))
      const opening = months.at(-1)?.closing ?? 0
      const closing = start + netNew[year] * t / n + bend * t * (n - t) / n
      // Reserve eventual claimants until their refund. They cannot also churn.
      const churned = (opening - pending) * churn
      const exits = months.at(-inputs.guaranteeMonths)?.reserved ?? 0
      const gross = closing - opening + churned + exits
      const reserved = year === 0 || guarantee ? gross * claims : 0
      pending += reserved - exits
      const refunds = exits * price * inputs.guaranteeMonths
      const revenue = (opening + closing) / 2 * price
      const acquisition = gross * cac
      const variable = year === 0 ? 0 : revenue * variableShare
      const fixed = teamEur + fixedOther + (year === 0 ? inputs.year1.pilot : 0)
      const costs = fixed / 12 + variable + acquisition + refunds
      cash += revenue - costs
      months.push({ closing, reserved, exits, churned, gross, refunds, acquisition, revenue, variable, costs })
      if (-cash > peakCash) {
        peakCash = -cash
        peakMonth = months.length - 1
      }
    }
  }
  const annual = key => targets.map((_, i) => sum(months.slice(i * 12, i * 12 + 12).map(m => m[key])))
  const costs = annual('costs')
  const revenue = annual('revenue')
  return { targets, average, netNew, costs, revenue, peakCash, peakMonth, months,
    arr: targets.map(t => t * 12 * price), net: revenue.map((r, i) => r - costs[i]),
    churned: annual('churned'), newCustomers: annual('gross'), variable: annual('variable'),
    acquisition: annual('acquisition'), refunds: annual('refunds'), exits: annual('exits') }
}

const base = plan()
const best = plan({ scale: 1 + inputs.bestCustomerUplift, claims: inputs.bestClaimRate })
const highChurn = Math.round(1000 / inputs.lifetimeMonths) / 1000 // the LTV's churn, as shown: 4.2%
const sensitivity = {
  highCac: plan({ cac: inputs.highCac }),
  highChurn: plan({ churn: highChurn }),
  rejectedPrice: plan({ price: inputs.rejectedPrice }),
  guarantee: plan({ guarantee: true }),
}

// Monthly break-even in 2029, growing by the same net new customers each month: price × N covers the monthly fixed
// costs, the variable share of N's revenue, and the CAC of the month's net new customers and of those replacing churn.
const netNewPerMonth = base.netNew[2] / 12
const breakEven =
  ((teamEur + fixedOther) / 12 + inputs.cac * netNewPerMonth * (1 - inputs.churn / 2)) /
  (inputs.price * inputs.grossMargin - inputs.cac * inputs.churn)
const breakEvenMonthIndex = Math.ceil((breakEven - base.targets[1]) / netNewPerMonth + 0.5) - 1
// The deck says "{{break_even_month}} 2029", so a break-even outside 2029 must not print a month.
if (breakEvenMonthIndex < 0 || breakEvenMonthIndex > 11) throw new Error('The monthly break-even is no longer in 2029: reword the deck and the report')
const breakEvenMonth = new Date(Date.UTC(2029, breakEvenMonthIndex)).toLocaleString('en-US', { month: 'long', timeZone: 'UTC' })
// The channel CAC at which 2029 nets zero, and that CAC rounded down to €5, where paid growth slows.
const breakEvenCac = inputs.cac + base.net[2] / base.newCustomers[2]
const cacSlowdown = Math.floor(breakEvenCac / 5) * 5

const lateCash = inputs.sociedadesTurnover * inputs.lateRevenueShare
const lateInterest = (lateCash * inputs.statutoryRate * inputs.averageDaysLate) / 365

const margin = inputs.price * inputs.grossMargin
const ltv = margin * inputs.lifetimeMonths

// The satisfaction guarantee (decision 9): the refund, its expected cost per new customer, the CAC it must bring the channel
// CAC down to for parity per non-refunded customer before ordinary churn, and its pilot cost.
const guaranteeRefund = inputs.guaranteeMonths * inputs.price
const guaranteeCostPerCustomer = guaranteeCost(inputs.price)
const guaranteeCac = inputs.cac * (1 - inputs.claimRate) - guaranteeCostPerCustomer
const pilotRefunds = base.newCustomers[0] * guaranteeCostPerCustomer

const unicornArr = inputs.unicornValuation / inputs.revenueMultiple
const unicornCustomers = roundTo(unicornArr / priceYear, 1e4)

// Worked Porto cohort. Compute the blend from receipts, independently of the target.
const example = inputs.example
const offers = example.introductions * inputs.offerRate
const pilotStart = subscriptionStart({ priorPayments: 0, pilot: true })
const paid = offers * inputs.paymentRate * pilotStart.gross
const spend = example.directSpend + example.firmSpend
const retained = paid * (1 - (pilotStart.eligible ? inputs.claimRate : 0))
const [direct, firms] = inputs.channelShares[0].map(share => share * paid)

const quarter = base.months.slice(21, 24)
const quarterSpend = sum(quarter.map(m => m.acquisition))
const quarterGross = sum(quarter.map(m => m.gross))
const peakDate = new Date(Date.UTC(2027, base.peakMonth)).toLocaleString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })

const mixes = inputs.channelShares.map(shares => shares.map(x => pct(x)).join(' / '))
export const figures = {
  launch_month: new Date(Date.UTC(2027, inputs.launchMonth - 1)).toLocaleString('en-US', { month: 'long', timeZone: 'UTC' }),
  expansion_customers: plain(inputs.expansionCustomers),
  expansion_partners: pct(inputs.expansionPartners),
  expansion_integrations: plain(inputs.expansionIntegrations),
  integration_target: plain(inputs.integrationTarget),
  retention_target: pct(inputs.retentionTarget),
  partner_share: pct(sum(inputs.channelShares[1].slice(1))),
  peak_date: peakDate,
  best_cost_y1_eur_k: eurK(best.costs[0]),
  pilot_gross: plain(Math.round(base.newCustomers[0])),
  pilot_mix: mixes[0],
  scale_mix: mixes[1],
  final_mix: mixes[2],
  pilot_acquisition: eurK(base.acquisition[0], 1),
  refunds_y1: eurK(base.refunds[0], 1),
  refunds_y2: eurK(base.refunds[1], 1),
  exits_y2: plain(Math.round(base.exits[1])),
  quarter_spend: eur(quarterSpend),
  quarter_gross: plain(quarterGross),
  quarter_cac: eur(quarterSpend / quarterGross),
  annual_spend: eur(base.acquisition[1]),
  annual_gross: plain(base.newCustomers[1]),
  annual_cac: eur(base.acquisition[1] / base.newCustomers[1]),
  best_claim: pct(inputs.bestClaimRate),
  adverse_claim: pct(inputs.adverseClaimRate),
  stress_claim: pct(inputs.stressClaimRate),
  adverse_peak: eurK(plan({ claims: inputs.adverseClaimRate }).peakCash),
  stress_peak: eurK(plan({ claims: inputs.stressClaimRate }).peakCash),
  example_intro: plain(example.introductions),
  example_offers: plain(offers),
  example_paid: plain(paid),
  example_retained: plain(retained),
  example_direct: plain(direct),
  example_firms: plain(firms),
  example_direct_cost: eur(example.directSpend),
  example_firm_cost: eur(example.firmSpend),
  example_direct_cac: eur(example.directSpend / direct),
  example_firm_cac: eur(example.firmSpend / firms),
  example_spend: eur(spend),
  example_cac: eur(spend / paid),
  example_staff: eur(example.staff),
  example_loaded: eur((spend + example.staff) / paid),
  example_retained_cac: eur(spend / retained),
  example_refunds: eur((paid - retained) * guaranteeRefund),
  offer_rate: pct(inputs.offerRate),
  payment_rate: pct(inputs.paymentRate),
  review_rate: pct(inputs.reviewRate),
  minimum_offers: plain(inputs.minimumOffers),
  payment_days: plain(inputs.paymentDays),
  attribution_days: plain(inputs.attributionDays),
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
  // The SAM narrowed to firms that sell to businesses on credit is that share × SAM; per 10 points of share:
  sam_per_10pts_eur_m: eurM(sam / 10, 0),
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
  year1_other_eur_k: eurK(base.costs[0] - teamEur),

  // The yearly table, base case
  target_y1: plain(base.targets[0]),
  target_y2: plain(base.targets[1]),
  target_y3: plain(base.targets[2]),
  arr_y1_eur_k: eurK(base.arr[0]),
  arr_y2_eur_k: eurK(base.arr[1]),
  arr_y3_eur_m: eurM(base.arr[2]),
  revenue_y1_eur_k: eurK(base.revenue[0]),
  revenue_y2_eur_k: eurK(base.revenue[1]),
  revenue_y3_eur_m: eurM(base.revenue[2]),
  revenue_total_eur_m: eurM(sum(base.revenue)),
  cost_y1_eur_k: eurK(base.costs[0]),
  cost_y2_eur_k: eurK(base.costs[1]),
  cost_y3_eur_m: eurM(base.costs[2]),
  cost_total_eur_m: eurM(sum(base.costs)),
  net_y1_eur_k: signedEurK(base.net[0]),
  net_y2_eur_k: signedEurK(base.net[1]),
  net_y3_eur_k: signedEurK(base.net[2]),
  net_total_eur_k: signedEurK(sum(base.net)),

  // The Year 2 and Year 3 cost drivers
  fixed_other_eur_k: eurK(fixedOther),
  variable_cost_share: pct(variableShare),
  churn: pct(inputs.churn),
  variable_y2_eur_k: eurK(base.variable[1]),
  variable_y3_eur_k: eurK(base.variable[2]),
  net_new_y2: plain(base.netNew[1]),
  net_new_y3: plain(base.netNew[2]),
  churned_y2: plain(Math.round(base.churned[1])),
  churned_y3: plain(Math.round(base.churned[2])),
  new_customers_y2: plain(Math.round(base.newCustomers[1])),
  new_customers_y3: plain(Math.round(base.newCustomers[2])),
  acquisition_y2_eur_k: eurK(base.acquisition[1]),
  acquisition_y3_eur_k: eurK(base.acquisition[2]),

  // Break-even and peak cash
  peak_cash_eur_k: eurK(base.peakCash),
  net_new_per_month: plain(netNewPerMonth),
  monthly_break_even: plain(roundTo(breakEven, 10)),
  break_even_month: breakEvenMonth,
  team_break_even: plain(roundTo(teamEur / priceYear, 10)),
  break_even_cac_eur: eur(Math.round(breakEvenCac)),
  cac_slowdown_eur: eur(cacSlowdown),

  // Outcome data a year: the customers at the end of the year, each with its late invoices (decision 14, issue #34)
  late_invoices_per_month: word(inputs.lateInvoicesPerMonth),
  outcomes_y1: plain(base.targets[0] * inputs.lateInvoicesPerMonth * 12),
  outcomes_y2: plain(base.targets[1] * inputs.lateInvoicesPerMonth * 12),

  // Unit economics
  cac_eur: eur(inputs.cac),
  cac_euros: euros(inputs.cac),
  paid_cac_low_eur: eur(inputs.paidAdsCac[0]),
  paid_cac_high_eur: eur(inputs.paidAdsCac[1]),
  paid_payback_low: plain(Math.round(inputs.paidAdsCac[0] / margin)),
  paid_payback_high: plain(Math.round(inputs.paidAdsCac[1] / margin)),
  gross_margin: pct(inputs.grossMargin),
  margin_eur: `€${fixed(margin, 2)}`,
  cac_payback_months: plain(Math.round(inputs.cac / margin)),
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

  // Scenarios and sensitivity
  best_uplift: pct(inputs.bestCustomerUplift),
  best_target_y1: plain(best.targets[0]),
  best_target_y2: plain(best.targets[1]),
  best_target_y3: plain(best.targets[2]),
  best_arr_y3_eur_m: eurM(best.arr[2]),
  best_net_y3_eur_k: signedEurK(best.net[2]),
  best_peak_cash_eur_k: eurK(best.peakCash),
  high_cac_eur: eur(inputs.highCac),
  high_cac_euros: euros(inputs.highCac),
  high_cac_net_y3_eur_k: signedEurK(sensitivity.highCac.net[2]),
  high_cac_peak_cash_eur_k: eurK(sensitivity.highCac.peakCash),
  high_churn: pct(highChurn, 1),
  high_churn_net_y3_eur_k: signedEurK(sensitivity.highChurn.net[2]),
  high_churn_peak_cash_eur_k: eurK(sensitivity.highChurn.peakCash),
  rejected_price_eur: eur(inputs.rejectedPrice),
  rejected_price_euros: euros(inputs.rejectedPrice),
  rejected_price_net_y3_eur_k: signedEurK(sensitivity.rejectedPrice.net[2]),
  rejected_price_peak_cash_eur_k: eurK(sensitivity.rejectedPrice.peakCash),
  rejected_price_arr_y3_eur_m: eurM(sensitivity.rejectedPrice.arr[2]),
  claim_rate: pct(inputs.claimRate),
  guarantee_months: plain(inputs.guaranteeMonths),
  guarantee_refund_eur: eur(guaranteeRefund),
  guarantee_refund_euros: euros(guaranteeRefund),
  guarantee_cost_per_customer_eur: `€${fixed(guaranteeCostPerCustomer, 2)}`,
  guarantee_cac_eur: eur(guaranteeCac),
  pilot_refunds_eur_k: eurK(pilotRefunds, 1),
  guarantee_net_y3_eur_k: signedEurK(sensitivity.guarantee.net[2]),
  guarantee_peak_cash_eur_k: eurK(sensitivity.guarantee.peakCash),

  // Year-1 Go/Kill gate (Q4 2027)
  gate_customers: plain(inputs.gateCustomers),
  gate_charging_share: pct(inputs.gateChargingShare),

  // The report's worked calculations: unrounded steps and the best case year by year
  tam_eur: eur(tam),
  sam_eur: eur(sam),
  target_y3_share_2dp: pct(inputs.targets[2] / inputs.sociedades, 2),
  avg_customers_y1: plain(inputs.averageCustomers[0]),
  avg_customers_y2: plain(inputs.averageCustomers[1]),
  avg_customers_y3: plain(inputs.averageCustomers[2]),
  net_y2_term_eur_k: termEurK(base.net[1]),
  cash_y2_eur_k: signedEurK(base.net[0] + base.net[1]),
  team_break_even_exact: plain(Math.round(teamEur / priceYear)),
  best_avg_customers_y1: plain(Math.round(best.average[0])),
  best_avg_customers_y2: plain(Math.round(best.average[1])),
  best_avg_customers_y3: plain(Math.round(best.average[2])),
  best_revenue_y1_eur_k: eurK(best.revenue[0]),
  best_revenue_y2_eur_k: eurK(best.revenue[1]),
  best_revenue_y3_eur_m: eurM(best.revenue[2]),
  best_cost_y2_eur_k: eurK(best.costs[1]),
  best_cost_y3_eur_m: eurM(best.costs[2]),
  best_net_y1_eur_k: signedEurK(best.net[0]),
  best_net_y2_eur_k: signedEurK(best.net[1]),
  best_cash_y2_eur_k: signedEurK(best.net[0] + best.net[1]),
  best_new_customers_y2: plain(Math.round(best.newCustomers[1])),
  best_new_customers_y3: plain(Math.round(best.newCustomers[2])),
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

// #138 D12. Only unique offers with closed payment windows enter this decision.
export function offerDecision(completed, payments) {
  if (completed < inputs.minimumOffers) return 'pending'
  const rate = payments / completed
  if (rate < inputs.reviewRate) return 'reconsider'
  return rate < inputs.paymentRate ? 'investigate' : 'continue'
}

// D22. Use the business's lifetime payment history, including refunded invoices.
export function subscriptionStart({ priorPayments, pilot }) {
  const first = priorPayments === 0
  return { gross: first ? 1 : 0, eligible: first && pilot, price: inputs.price }
}
