import { test } from 'node:test'
import assert from 'node:assert/strict'
import { inputs } from './inputs.mjs'
import {
  buildFunnel,
  classifyPaidConversion,
  customerAccount,
  eur,
  evaluatePilotOfferGate,
  fill,
  figures,
  passesPaymentSpeedRoute,
  plan,
  requiredQualifiedIntroductions,
  trackGuaranteeLifecycle,
} from './figures.mjs'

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
  cost_y1_eur_k: '€345k',
  cost_y2_eur_k: '€490k',
  cost_y3_eur_m: '€1.00 M',
  cost_total_eur_m: '€1.84 M',
  net_y1_eur_k: '−€317k',
  net_y2_eur_k: '−€228k',
  net_y3_eur_k: '+€139k',
  net_total_eur_k: '−€406k',
  year1_other_eur_k: '€65k',
  pilot_admin_eur_k: '€5k',
}))

test('the 2027–2029 cohort and cost drivers', pinned({
  fixed_other_eur_k: '€30k',
  variable_cost_share: '20%',
  churn: '3%',
  variable_y1_eur_k: '€5.5k',
  variable_y2_eur_k: '€52k',
  variable_y3_eur_k: '€228k',
  net_new_y1: '300',
  net_new_y2: '1,700',
  net_new_y3: '6,000',
  churned_y1: '35',
  churned_y2: '387',
  churned_y3: '1,710',
  refunded_y1: '35',
  refunded_y2: '20',
  refunded_y3: '0',
  refunded_y1_cohort_total: '56',
  losses_y1: '70',
  losses_y2: '407',
  losses_y3: '1,710',
  new_customers_y1: '370',
  new_customers_y2: '2,107',
  new_customers_y3: '7,710',
  acquisition_y1_eur_k: '€22k',
  acquisition_y2_eur_k: '€126k',
  acquisition_y3_eur_k: '€463k',
}))

test('peak cash and the monthly break-even', pinned({
  peak_cash_eur_k: '€606k',
  peak_cash_month: 'April 2029',
  net_new_per_month: '500',
  monthly_break_even: '4,170',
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
  cac_retained_y1_eur: '€71',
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
  best_peak_cash_eur_k: '€575k',
  best_peak_cash_month: 'March 2029',
  best_arr_y3_eur_m: '€2.28 M',
  net_y3_eur_k: '+€139k',
  peak_cash_eur_k: '€606k',
  cost_y1_eur_k: '€345k',
  high_cac_eur: '€90',
  high_cac_net_y3_eur_k: '−€92k',
  high_cac_peak_cash_eur_k: '€782k',
  high_churn: '4.2%',
  high_churn_net_y3_eur_k: '+€98k',
  high_churn_peak_cash_eur_k: '€626k',
  rejected_price_eur: '€15',
  rejected_price_net_y3_eur_k: '−€53k',
  rejected_price_peak_cash_eur_k: '€713k',
  rejected_price_arr_y3_eur_m: '€1.44 M',
  claim_rate: '15%',
  claim_rate_best: '5%',
  claim_rate_adverse: '30%',
  claim_rate_stress: '50%',
  refund_best: '5%',
  refund_adverse: '30%',
  refund_stress: '50%',
  guarantee_net_y3_eur_k: '+€25k',
  guarantee_peak_cash_eur_k: '€665k',
  guarantee_stress_net_y3_eur_k: '−€374k',
  guarantee_stress_peak_cash_eur_k: '€1,059k',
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
  cash_y2_eur_k: '−€545k',
  team_break_even_exact: '1,228',
  best_avg_customers_y1: '150',
  best_avg_customers_y2: '1,438',
  best_avg_customers_y3: '6,250',
  best_revenue_y1_eur_k: '€34k',
  best_revenue_y2_eur_k: '€328k',
  best_revenue_y3_eur_m: '€1.43 M',
  best_cost_y1_eur_k: '€352k',
  best_cost_y2_eur_k: '€535k',
  best_cost_y3_eur_m: '€1.17 M',
  best_net_y1_eur_k: '−€318k',
  best_net_y2_eur_k: '−€207k',
  best_cash_y2_eur_k: '−€525k',
  best_new_customers_y2: '2,634',
  best_new_customers_y3: '9,638',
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

// D21, D22, D31: the satisfaction guarantee in the 2027 pilot (5% best, 15% base, 30% adverse, 50% stress),
// including in-year + Q1 2028 cross-year refunds, and the CAC it must reach to continue into 2028.
test('the satisfaction guarantee: pilot refunds and the CAC it must reach', pinned({
  guarantee_refund_eur: '€57',
  guarantee_refund_euros: '57 euros',
  guarantee_cost_best_eur: '€2.85',
  guarantee_cost_per_customer_eur: '€8.55',
  guarantee_cost_adverse_eur: '€17.10',
  guarantee_cost_stress_eur: '€28.50',
  guarantee_cac_best_eur: '€57',
  guarantee_cac_eur: '€51',
  guarantee_cac_adverse_eur: '€42',
  guarantee_cac_stress_eur: '€31',
  pilot_refunds_y1_eur_k: '€2.0k',
  pilot_refunds_cross_year_eur_k: '€1.2k',
  pilot_refunds_eur_k: '€3.2k',
}))

// D12 (14 Dec 2026): paid conversion within 30 days of a qualified offer, waiting for >=40 completed windows.
test('D12 paid conversion test at 40 offers: 3, 4, 9 and 10 payments', () => {
  assert.equal(classifyPaidConversion(10, 39), 'insufficient')
  assert.equal(classifyPaidConversion(3, 40), 'reconsider')
  assert.equal(classifyPaidConversion(4, 40), 'investigate')
  assert.equal(classifyPaidConversion(9, 40), 'investigate')
  assert.equal(classifyPaidConversion(10, 40), 'continue')
  assert.equal(figures.pilot_min_offers, '40')
  assert.equal(figures.pilot_offer_window_days, '30')
  assert.equal(figures.pilot_continue_conversion, '25%')
  assert.equal(figures.pilot_investigate_conversion, '10%')
  assert.equal(figures.pilot_continue_payments, '10')
  assert.equal(figures.pilot_investigate_payments, '4')
  assert.equal(figures.pilot_investigate_max_payments, '9')
})

// D16 & D24 (14 Dec 2026): funnel yield, gross acquisition divisor and dual CAC denominators.
test('D16 and D24 funnel yield and dual CAC denominators', () => {
  assert.equal(figures.intro_to_offer_rate, '75%')
  assert.equal(figures.non_refund_rate, '85%')
  assert.equal(figures.intro_to_paid_rate, '18.75%')
  assert.equal(figures.combined_yield, '15.9375%')
  assert.equal(figures.combined_yield_2dp, '15.94%')
  assert.equal(figures.cac_eur, '€60')
  assert.equal(figures.retained_cac_eur, '€71')
  assert.equal(figures.retained_cac_exact_eur, '€70.59')
  // Gross acquisition requirements divide by intro-to-offer (75%) and offer-to-paid (25%) only.
  assert.equal(requiredQualifiedIntroductions(300), 1600)
})

// D22 (14 Dec 2026): full refund ends the subscription, separate from ordinary churn; return has no second guarantee or gross acquisition.
test('D22 one-time guarantee eligibility, separate refund exit, and no second gross acquisition on return', () => {
  const refunded = trackGuaranteeLifecycle(['first_payment', 'full_refund', 'ordinary_churn'])
  assert.equal(refunded.status, 'refunded')
  assert.equal(refunded.grossAcquisitions, 1)
  assert.equal(refunded.refundExits, 1)
  assert.equal(refunded.ordinaryChurnExits, 0)
  assert.equal(refunded.guaranteeUsed, true)
  assert.equal(refunded.guaranteeEligible, false)

  const returned = trackGuaranteeLifecycle(['first_payment', 'full_refund', 'resubscribe'])
  assert.equal(returned.status, 'active')
  assert.equal(returned.grossAcquisitions, 1)
  assert.equal(returned.refundExits, 1)
  assert.equal(returned.guaranteeEligible, false)

  assert.throws(() => trackGuaranteeLifecycle(['first_payment', 'full_refund', 'resubscribe', 'full_refund']))
})

// D37 (14 Dec 2026): payment-speed route fails if the 30-day unpaid rate worsens, even with faster settled invoices.
test('D37 payment-speed route rejects a faster settled cohort with a worse 30-day unpaid rate', () => {
  assert.equal(
    passesPaymentSpeedRoute({ comparableCustomers: 30, medianImprovement: 0.35, baselineUnpaid30d: 0.2, postUnpaid30d: 0.25 }),
    false,
  )
  assert.equal(
    passesPaymentSpeedRoute({ comparableCustomers: 30, medianImprovement: 0.3, baselineUnpaid30d: 0.2, postUnpaid30d: 0.2 }),
    true,
  )
  assert.equal(
    passesPaymentSpeedRoute({ comparableCustomers: 29, medianImprovement: 0.35, baselineUnpaid30d: 0.2, postUnpaid30d: 0.15 }),
    false,
  )
})

// Year-1 Go/Kill gate (Q4 2027) and Year-2 expansion gate (Q4 2028, D19).
test('the Year-1 and Year-2 gate thresholds', pinned({
  gate_customers: '150',
  gate_charging_share: '30%',
  gate_y2_customers: '1,500',
  gate_y2_partner_share: '50%',
  gate_y2_max_cac_eur: '€75',
  gate_y2_max_churn: '3%',
  gate_y2_min_integrations: '1',
}))

test('36-month cohort reconciliation preserves targets, averages and cross-year refunds (D8, D17, D22)', () => {
  const p = plan()
  assert.equal(p.months.length, 36)
  // No paying customers in months 1–2 of 2027.
  assert.equal(p.months[0].close, 0)
  assert.equal(p.months[1].close, 0)
  assert.equal(p.months[0].gross, 0)
  assert.equal(p.months[1].gross, 0)

  // Every month satisfies open + gross - churn - refunds = close.
  for (const m of p.months) {
    assert.ok(Math.abs(m.open + m.gross - m.churned - m.refunds - m.close) < 1e-9, `month ${m.month}`)
  }
  // Every year satisfies opening + unique gross additions - losses = closing, and preserves annual averages.
  for (let y = 0; y < 3; y++) {
    const avgActive = p.months.slice(y * 12, (y + 1) * 12).reduce((s, m) => s + m.active, 0) / 12
    assert.ok(Math.abs(avgActive - inputs.averageCustomers[y]) < 1e-9, `year ${2027 + y} average`)
    assert.ok(Math.abs(p.opening[y] + p.newCustomers[y] - p.losses[y] - p.targets[y]) < 1e-9, `year ${2027 + y} reconciliation`)
  }
  // Total 2027 cohort refunds (in-year + Q1 2028 cross-year) equal 15% of 2027 gross additions, and 2029 has 0 refunds.
  const total2027Refunds = p.refunds[0] + p.refunds[1]
  assert.ok(Math.abs(total2027Refunds - p.newCustomers[0] * inputs.claimRate) < 1e-9)
  assert.equal(p.refunds[2], 0)
})

test('D22 one-time refund eligibility ends subscription and counts no second gross acquisition on return', () => {
  const acct = customerAccount()
  const first = acct.firstPayment()
  assert.equal(first.grossAcquisitions, 1)
  assert.equal(first.guaranteeEligible, true)

  const refund1 = acct.claimFullRefund()
  assert.equal(refund1.granted, true)
  assert.equal(refund1.active, false)

  const returned = acct.resubscribe()
  assert.equal(returned.active, true)
  assert.equal(returned.grossAcquisitions, 1)
  assert.equal(returned.guaranteeEligible, false)

  const refund2 = acct.claimFullRefund()
  assert.equal(refund2.granted, false)
  assert.equal(acct.state().grossAcquisitions, 1)
})

test('D12 pilot offer-to-payment gate boundaries at 40 completed offers', () => {
  assert.equal(evaluatePilotOfferGate(10, 39).status, 'wait')
  assert.equal(evaluatePilotOfferGate(3, 40).status, 'reconsider')
  assert.equal(evaluatePilotOfferGate(4, 40).status, 'investigate')
  assert.equal(evaluatePilotOfferGate(9, 40).status, 'investigate')
  assert.equal(evaluatePilotOfferGate(10, 40).status, 'continue')
})

test('acquisition funnel throughput, channel mix and 2028 downside without backfill (D4–D5, D23–D25, D33–D34)', () => {
  const basePlan = plan()
  const f = buildFunnel(basePlan)

  // D24: combined intro->paid is 75% * 25% = 18.75%; retained yield after 15% refund is 15.9375%.
  assert.ok(Math.abs(f.introToPaidRate - 0.1875) < 1e-12)
  assert.ok(Math.abs(f.introToRetainedRate - 0.159375) < 1e-12)
  // Required intros divide gross additions by introToPaidRate only (not by 1 - refundRate).
  assert.ok(Math.abs(f.years[0].introsTotal - basePlan.newCustomers[0] / 0.1875) < 1e-9)

  // No API distribution in 2027.
  assert.equal(f.years[0].invoicingGross, 0)
  assert.equal(f.years[0].integrationMonths, 0)

  // Active firm-months and live integration-months.
  assert.equal(f.years[0].firmMonths, 150)
  assert.equal(f.years[1].firmMonths, 720)
  assert.equal(f.years[2].firmMonths, 2100)
  assert.equal(f.years[1].integrationMonths, 15)
  assert.equal(f.years[2].integrationMonths, 24)

  // D34: 6-month delay removes 12 of 15 live integration-months with no backfill; adding 50% accountant shock misses 50% partner share and 1,500 floor.
  assert.equal(f.downside2028.integrationDelayOnly.unavailableMonths, 12)
  assert.ok(f.downside2028.integrationDelayOnly.grossShortfall > 400)
  assert.ok(f.downside2028.delayAndAccountantShock.partnerShare < inputs.gate2028PartnerShare)
  assert.ok(f.downside2028.delayAndAccountantShock.closing < inputs.gate2028Customers)
})

test('acquisition funnel pinned figures', pinned({
  mix_direct_y1: '40%',
  mix_acc_y1: '60%',
  mix_inv_y1: '0%',
  mix_direct_y2: '30%',
  mix_acc_y2: '45%',
  mix_inv_y2: '25%',
  mix_partner_y2: '70%',
  mix_direct_y3: '20%',
  mix_acc_y3: '30%',
  mix_inv_y3: '50%',
  mix_partner_y3: '80%',
  gross_direct_y1: '148',
  gross_acc_y1: '222',
  gross_inv_y1: '0',
  gross_direct_y2: '632',
  gross_acc_y2: '948',
  gross_inv_y2: '527',
  gross_direct_y3: '1,542',
  gross_acc_y3: '2,313',
  gross_inv_y3: '3,855',
  intro_to_offer_rate: '75%',
  offer_to_paid_rate: '25%',
  intro_to_paid_rate: '18.75%',
  intro_to_retained_rate: '15.94%',
  firms_y1: '20',
  firms_y2: '100',
  firms_y3: '250',
  firm_months_y1: '150',
  firm_months_y2: '720',
  firm_months_y3: '2,100',
  acc_intros_per_firm_mo_y1: '7.9',
  acc_intros_per_firm_mo_y2: '7.0',
  acc_intros_per_firm_mo_y3: '5.9',
  inv_months_y2: '15',
  inv_months_y3: '24',
  inv_intros_per_mo_y2: '187',
  inv_intros_per_mo_y3: '857',
  delay_inv_months_y2: '3',
  delay_inv_unavail_months_y2: '12',
  delay_inv_gross_y2: '105',
  delay_gross_shortfall_y2: '421',
  delay_close_y2: '1,626',
  delay_close_shortfall_y2: '374',
  delay_partner_share_y2: '62.5%',
  downside_gross_y2: '1,212',
  downside_gross_shortfall_y2: '896',
  downside_close_y2: '1,206',
  downside_close_shortfall_y2: '794',
  downside_partner_share_y2: '47.8%',
}))
