import { test } from 'node:test'
import assert from 'node:assert/strict'
import { inputs } from './inputs.mjs'
import { eur, fill, figures, offerDecision, subscriptionStart } from './figures.mjs'

test('the price input is 19 euros a month', () => {
  assert.equal(inputs.price, 19)
})

test('eur formats euros with the sign and thousands commas', () => {
  assert.equal(eur(15), '€15')
  assert.equal(eur(1576606), '€1,576,606')
})

test('fill replaces each placeholder with its figure', () => {
  assert.equal(fill('at {{price_eur}}/month, {{price_euros}} a month'), 'at €19/month, 19 euros a month')
})

test('fill rejects an unknown placeholder and names it', () => {
  assert.throws(() => fill('at {{prcie_eur}}/month'), /prcie_eur/)
})

test('the yearly price is twelve months of the price', () => {
  assert.equal(fill('{{price_year_eur}}/year, {{price_year}} a year'), '€228/year, 228 a year')
})

test('fill leaves a spaced Vue mustache alone', () => {
  assert.equal(fill('{{ $page }} {{ total }}'), '{{ $page }} {{ total }}')
})

// The figures in the grilling record (docs/grilling/2026-12-13-issue-63.md, "The figures"): €19 a month, with the
// Year 2 and Year 3 costs built from drivers.
const pinned = (expected) => () => {
  for (const [name, text] of Object.entries(expected)) assert.equal(figures[name], text, name)
}

test('market sizing: TAM, SAM, SOM and the late-payment cost', pinned({
  tam_eur_m: '€359 M',
  sam_eur_m: '€121 M',
  sam_per_10pts_eur_m: '€12 M',
  enterprises: '1,576,606',
  enterprises_million: '1.58 million',
  sociedades: '532,174',
  sociedades_thousand: '532 thousand',
  sole_traders: '1,044,432',
  arr_y3_eur_m: '€1.82 M',
  target_y3_share: '1.5%',
  late_cash_eur_bn: '€57 bn',
  late_interest_eur_m: '€370 M',
  fees_per_year: 'six',
  late_fee_covers_price: 'twice',
}))

test('the base-case yearly table', pinned({
  target_y1: '300',
  target_y2: '2,000',
  target_y3: '8,000',
  arr_y1_eur_k: '€68k',
  arr_y2_eur_k: '€456k',
  revenue_y1_eur_k: '€27k',
  revenue_y2_eur_k: '€262k',
  revenue_y3_eur_m: '€1.14 M',
  revenue_total_eur_m: '€1.43 M',
  cost_y1_eur_k: '€339k',
  cost_y2_eur_k: '€490k',
  cost_y3_eur_m: '€1.00 M',
  cost_total_eur_m: '€1.83 M',
  net_y1_eur_k: '−€312k',
  net_y2_eur_k: '−€228k',
  net_y3_eur_k: '+€139k',
  net_total_eur_k: '−€400k',
  year1_other_eur_k: '€59k',
}))

test('the Year 2 and Year 3 cost drivers', pinned({
  fixed_other_eur_k: '€30k',
  variable_cost_share: '20%',
  churn: '3%',
  variable_y2_eur_k: '€52k',
  variable_y3_eur_k: '€228k',
  net_new_y2: '1,700',
  net_new_y3: '6,000',
  churned_y2: '387',
  churned_y3: '1,710',
  new_customers_y2: '2,107',
  new_customers_y3: '7,710',
  acquisition_y2_eur_k: '€126k',
  acquisition_y3_eur_k: '€463k',
}))

test('peak cash and the monthly break-even', pinned({
  peak_cash_eur_k: '€600k',
  net_new_per_month: '500',
  monthly_break_even: '4,130',
  break_even_month: 'May',
  team_break_even: '1,230',
}))

test('unit economics', pinned({
  ltv_eur: '€365',
  ltv_cac: '6.1×',
  cac_payback_months: '4',
  paid_payback_low: '10',
  paid_payback_high: '20',
  lifetime_churn: '4.2%',
}))

test('the unicorn backup', pinned({
  unicorn_arr_eur_m: '€100 M',
  unicorn_arr_words: 'a hundred million',
  unicorn_customers_k: '440k',
  unicorn_customers_thousand: '440 thousand',
  unicorn_share: '28%',
}))

test('the scenarios and sensitivity table', pinned({
  best_target_y1: '375',
  best_target_y2: '2,500',
  best_target_y3: '10,000',
  best_net_y3_eur_k: '+€252k',
  best_peak_cash_eur_k: '€563k',
  best_arr_y3_eur_m: '€2.28 M',
  net_y3_eur_k: '+€139k',
  peak_cash_eur_k: '€600k',
  cost_y1_eur_k: '€339k',
  high_cac_eur: '€90',
  high_cac_net_y3_eur_k: '−€92k',
  high_cac_peak_cash_eur_k: '€777k',
  high_churn: '4.2%',
  high_churn_net_y3_eur_k: '+€98k',
  high_churn_peak_cash_eur_k: '€620k',
  rejected_price_eur: '€15',
  rejected_price_net_y3_eur_k: '−€53k',
  rejected_price_peak_cash_eur_k: '€709k',
  rejected_price_arr_y3_eur_m: '€1.44 M',
  claim_rate: '15%',
  guarantee_net_y3_eur_k: '+€25k',
  guarantee_peak_cash_eur_k: '€659k',
}))

test('the CAC contingency', pinned({
  break_even_cac_eur: '€78',
  cac_slowdown_eur: '€75',
}))

// The report's worked calculations.
test('the report calculations', pinned({
  tam_eur: '€359,466,168',
  sam_eur: '€121,335,672',
  target_y3_share_2dp: '1.50%',
  avg_customers_y1: '120',
  avg_customers_y2: '1,150',
  avg_customers_y3: '5,000',
  net_y2_term_eur_k: '− €228k',
  cash_y2_eur_k: '−€540k',
  team_break_even_exact: '1,228',
  best_avg_customers_y1: '150',
  best_avg_customers_y2: '1,438',
  best_avg_customers_y3: '6,250',
  unicorn_arr_usd_m: '$100 M',
  unicorn_customers_nearest_100: '438,600',
  unicorn_customers: '440,000',
  unicorn_check_arr_eur_m: '€100 M',
  unicorn_share_1dp: '27.9%',
}))

test('the team cost comes from the assignment salaries', pinned({
  team_usd_k: '$300k',
  pm_usd_k: '$45k',
  engineer_usd_k: '$40k',
  engineers_usd_k: '$160k',
  architect_usd_k: '$60k',
  qa_usd_k: '$35k',
  engineers: '4',
  team_size: '7',
  eur_per_usd: '0.93',
  team_eur_k: '€280k',
}))

test('the share of firms that charge interest', pinned({
  never_charge_share: '72%',
  ever_charge_share: '28%',
}))

// Grilling record 2026-12-13-issue-34, decision 14: the end-of-2027 customers, each with about one late invoice a month
// (Ana's backup), give the outcomes a year behind the data moat.
test('the outcome data: thin in 2027, growing from 2028', pinned({
  late_invoices_per_month: 'one',
  outcomes_y1: '3,600',
  outcomes_y2: '24,000',
}))

// Grilling record 2026-12-13-issue-63, decision 9: the satisfaction guarantee in the 2027 pilot, and the CAC it must reach
// to continue into 2028.
test('the satisfaction guarantee: pilot refunds and the CAC it must reach', pinned({
  guarantee_refund_eur: '€57',
  guarantee_refund_euros: '57 euros',
  guarantee_cost_per_customer_eur: '€8.55',
  guarantee_cac_eur: '€42.45',
  pilot_refunds_eur_k: '€3.2k',
}))

// Grilling record 2026-12-13-issue-63, decision 7: the Year-1 Go/Kill gate thresholds.
test('the Year-1 Go/Kill gate thresholds', pinned({
  gate_customers: '150',
  gate_charging_share: '30%',
}))

test('Porto example counts first payments once and keeps refunds out of acquisition spend', pinned({
  example_offers: '240', example_paid: '60', example_retained: '51',
  example_direct_cost: '€2,160', example_firm_cost: '€1,440',
  example_spend: '€3,600', example_retained_cac: '€70.59', example_refunds: '€513',
}))

test('Porto refunds cross year-end and the Q4 calculation uses only October to December', pinned({
  pilot_gross: '370', pilot_acquisition: '€22.2k', refunds_y1: '€2.0k', refunds_y2: '€1.2k',
  quarter_spend: '€34,770', quarter_gross: '579.5', quarter_cac: '€60',
  annual_spend: '€126,447.06', annual_gross: '2,107.45', annual_cac: '€60', peak_date: 'April 2029',
}))

test('offer decisions wait for complete windows and include both boundaries', () => {
  assert.equal(offerDecision(39, 10), 'pending')
  assert.deepEqual([3, 4, 9, 10].map(n => offerDecision(40, n)),
    ['reconsider', 'investigate', 'investigate', 'continue'])
})

test('a refunded business returning at list price has no second acquisition or guarantee', () => {
  assert.deepEqual(subscriptionStart({ priorPayments: 0, pilot: true }),
    { gross: 1, eligible: true, price: 19 })
  assert.deepEqual(subscriptionStart({ priorPayments: 3, pilot: true }),
    { gross: 0, eligible: false, price: 19 })
})
