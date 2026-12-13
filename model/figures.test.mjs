import { test } from 'node:test'
import assert from 'node:assert/strict'
import { inputs } from './inputs.mjs'
import { eur, fill, figures } from './figures.mjs'

test('the price input is 15 euros a month', () => {
  assert.equal(inputs.price, 15)
})

test('eur formats euros with the sign and thousands commas', () => {
  assert.equal(eur(15), '€15')
  assert.equal(eur(1576606), '€1,576,606')
})

test('fill replaces each placeholder with its figure', () => {
  assert.equal(fill('at {{price_eur}}/month, {{price_euros}} a month'), 'at €15/month, 15 euros a month')
})

test('fill rejects an unknown placeholder and names it', () => {
  assert.throws(() => fill('at {{prcie_eur}}/month'), /prcie_eur/)
})

test('the yearly price is twelve months of the price', () => {
  assert.equal(fill('{{price_year_eur}}/year, {{price_year}} a year'), '€180/year, 180 a year')
})

test('fill leaves a spaced Vue mustache alone', () => {
  assert.equal(fill('{{ $page }} {{ total }}'), '{{ $page }} {{ total }}')
})

// Today's figures at €15 with the top-down Year 2 and Year 3 costs, as the deck showed them before the model.
const pinned = (expected) => () => {
  for (const [name, text] of Object.entries(expected)) assert.equal(figures[name], text, name)
}

test('market sizing: TAM, SAM, SOM and the late-payment cost', pinned({
  tam_eur_m: '€284 M',
  sam_eur_m: '€96 M',
  enterprises: '1,576,606',
  enterprises_million: '1.58 million',
  sociedades: '532,174',
  sociedades_thousand: '532 thousand',
  sole_traders: '1,044,432',
  arr_y3_eur_m: '€1.44 M',
  target_y3_share: '1.5%',
  late_cash_eur_bn: '€57 bn',
  late_interest_eur_m: '€370 M',
  fees_per_year: 'five',
}))

test('the yearly table', pinned({
  target_y1: '300',
  target_y2: '2,000',
  target_y3: '8,000',
  arr_y1_eur_k: '€54k',
  arr_y2_eur_k: '€360k',
  revenue_y1_eur_k: '€22k',
  revenue_y2_eur_k: '€207k',
  revenue_y3_eur_k: '€900k',
  revenue_total_eur_m: '€1.13 M',
  cost_y1_eur_k: '€325k',
  cost_y2_eur_k: '€420k',
  cost_y3_eur_k: '€600k',
  cost_total_eur_m: '€1.35 M',
  net_y1_eur_k: '−€303k',
  net_y2_eur_k: '−€213k',
  net_y3_eur_k: '+€300k',
  net_total_eur_k: '−€216k',
  year1_other_eur_k: '€45k',
}))

test('break-even and peak cash', pinned({
  peak_cash_eur_k: '€516k',
  break_even_y2: '2,330',
  break_even_y3: '3,330',
  cost_y2_thousand: '420 thousand',
  cost_y2_month_thousand: '35 thousand',
  cost_y3_month_thousand: '50 thousand',
  team_break_even: '1,560',
}))

test('unit economics', pinned({
  ltv_eur: '€288',
  ltv_cac: '4.8×',
  cac_payback_months: '5',
  paid_payback_low: '13',
  paid_payback_high: '25',
  lifetime_churn: '4.2%',
}))

test('the unicorn backup', pinned({
  unicorn_arr_eur_m: '€100 M',
  unicorn_arr_words: 'a hundred million',
  unicorn_customers_k: '560k',
  unicorn_customers_thousand: '560 thousand',
  unicorn_share: '36%',
}))

test('the scenario rows', pinned({
  best_target_y3: '10,000',
  best_arr_y3_eur_m: '€2.40 M',
  best_peak_cash_eur_k: '€364k',
  best_break_even_y3: '2,500',
}))

// The report's worked calculations, as report/ showed them before the model.
test('the report calculations', pinned({
  tam_eur: '€283,789,080',
  sam_eur: '€95,791,320',
  target_y3_share_2dp: '1.50%',
  avg_customers_y1: '120',
  avg_customers_y2: '1,150',
  avg_customers_y3: '5,000',
  net_y2_term_eur_k: '− €213k',
  cash_y2_eur_k: '−€516k',
  cost_y2_month_eur_k: '€35k',
  cost_y3_month_eur_k: '€50k',
  team_break_even_exact: '1,556',
  best_price_year_eur: '€240',
  best_avg_customers_y1: '150',
  best_avg_customers_y2: '1,438',
  best_avg_customers_y3: '6,250',
  best_revenue_y1_eur_k: '€36k',
  best_revenue_y2_eur_k: '€345k',
  best_revenue_y3_eur_m_1dp: '€1.5 M',
  best_net_y1_eur_k: '−€289k',
  best_net_y2_eur_k: '−€75k',
  best_net_y3_eur_k: '+€900k',
  best_cash_y2_eur_k: '−€364k',
  best_cash_y3_eur_k: '+€536k',
  best_arr_y3_eur_m_1dp: '€2.4 M',
  best_price_only_arr_y3_eur_m: '€1.92 M',
  best_growth_only_arr_y3_eur_m_1dp: '€1.8 M',
  unicorn_arr_usd_m: '$100 M',
  unicorn_customers_nearest_100: '555,600',
  unicorn_customers: '560,000',
  unicorn_check_arr_eur_m: '€101 M',
  unicorn_share_1dp: '35.5%',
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
  team_break_even_exact: '1,556',
}))

test('the share of firms that charge interest, and how often the fee covers the price', pinned({
  never_charge_share: '72%',
  ever_charge_share: '28%',
  late_fee_covers_price: 'twice',
}))
