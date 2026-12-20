import { test } from 'node:test'
import assert from 'node:assert/strict'
import { inputs } from './inputs.mjs'
import {
  annualFeeBalance,
  buildFunnel,
  cashPaths,
  classifyPaidConversion,
  customerAccount,
  delayedFailurePlan,
  eur,
  eurK,
  evaluateDiscoveryGate,
  evaluatePilotOfferGate,
  evaluateQ42028Gate,
  evaluateQ42027PartnerTrigger,
  evaluateQ4Gate,
  expectedCommission,
  feeBreakEvenCount,
  fill,
  figures,
  gate1StopPlan,
  partnerCommission,
  passesPaymentSpeedRoute,
  peakDeficit,
  plan,
  recoveryRequirements,
  rejectionPlan,
  requiredQualifiedIntroductions,
  signedEurK,
  supportCapacity,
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

// TAM and SAM count only SMEs outside the consumer sectors (docs/grilling/2026-12-16-tam-audience.md, decisions 4 and 5).
test('market sizing: TAM and SAM are SMEs outside the consumer sectors', pinned({
  tam_firms: '1,246,698',
  tam_eur_m: '€284 M',
  sam_firms: '416,664',
  tam_sole_traders: '830,034',
  medium_firm_people: '50',
  large_firm_people: '250',
  sme_max_people: '249',
  sam_eur_m: '€95 M',
  large_firms: '1,643',
  consumer_firms: '328,265',
  consumer_sociedades: '113,867',
  consumer_sole_traders: '214,398',
  g47_firms: '123,722',
  i_firms: '128,022',
  s96_firms: '76,521',
  double_count_eur_m: '€0.37 M',
}))

test('market sizing: TAM, SAM, SOM and the late-payment cost', pinned({
  sam_per_10pts_eur_m: '€9.5 M',
  enterprises: '1,576,606',
  sociedades: '532,174',
  sole_traders: '1,044,432',
  arr_y3_eur_m: '€1.82 M',
  target_y3_share: '1.9%',
  late_cash_eur_bn: '€57 bn',
  late_interest_eur_m: '€370 M',
  fees_per_year: 'six',
  late_fee_covers_price: 'twice',
  sam_bar_pct: '33.42%',
  som_bar_pct: '0.64%',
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
  cost_y1_eur_k: '€357k',
  cost_y2_eur_k: '€500k',
  cost_y3_eur_m: '€1.07 M',
  cost_total_eur_m: '€1.93 M',
  net_y1_eur_k: '−€329k',
  net_y2_eur_k: '−€238k',
  net_y3_eur_k: '+€71k',
  net_total_eur_k: '−€496k',
  net_total_abs_eur_k: '€496k',
  year1_other_eur_k: '€77k',
  y1_net_cash_used_eur_k: '€329k',
  pilot_admin_eur_k: '€5k',
  support_excess_y1_eur_k: '€11.8k',
  support_excess_y2_eur_k: '€1.5k',
  support_excess_y3_eur_k: '€0k',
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
  peak_cash_eur_k: '€643k',
  peak_cash_month: 'May 2029',
  peak_cash_month_short: 'May 2029',
  y3_early_burn_eur_k: '€76k',
  net_new_per_month: '500',
  monthly_break_even: '4,820',
  break_even_month: 'June',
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
  unicorn_share: '35%',
}))

test('the scenarios and sensitivity table', pinned({
  best_target_y1: '375',
  best_target_y2: '2,500',
  best_target_y3: '10,000',
  best_net_y3_eur_k: '+€166k',
  best_peak_cash_eur_k: '€613k',
  best_peak_cash_month: 'April 2029',
  best_peak_cash_month_short: 'Apr 2029',
  best_arr_y3_eur_m: '€2.28 M',
  net_y3_eur_k: '+€71k',
  peak_cash_eur_k: '€643k',
  cost_y1_eur_k: '€357k',
  high_cac_eur: '€90',
  high_cac_net_y3_eur_k: '−€160k',
  high_cac_peak_cash_eur_k: '€837k',
  high_cac_peak_cash_month: 'Aug 2029',
  high_churn: '4.2%',
  high_churn_net_y3_eur_k: '+€28k',
  high_churn_peak_cash_eur_k: '€665k',
  high_churn_peak_cash_month: 'Jun 2029',
  rejected_price_eur: '€15',
  rejected_price_net_y3_eur_k: '−€107k',
  rejected_price_peak_cash_eur_k: '€759k',
  rejected_price_peak_cash_month: 'Aug 2029',
  rejected_price_arr_y3_eur_m: '€1.44 M',
  claim_rate: '15%',
  claim_rate_best: '5%',
  claim_rate_adverse: '30%',
  claim_rate_stress: '50%',
  refund_best: '5%',
  refund_adverse: '30%',
  refund_stress: '50%',
  guarantee_net_y3_eur_k: '−€34k',
  guarantee_peak_cash_eur_k: '€703k',
  guarantee_peak_cash_month: 'Jul 2029',
  guarantee_adverse_peak_cash_eur_k: '€822k',
  guarantee_adverse_peak_cash_month: 'Oct 2029',
  guarantee_stress_net_y3_eur_k: '−€420k',
  guarantee_stress_peak_cash_eur_k: '€1,123k',
  guarantee_stress_peak_cash_month: 'Dec 2029',
}))

test('the CAC contingency', pinned({
  break_even_cac_eur: '€69',
  cac_slowdown_eur: '€65',
}))

// The report's worked calculations.
test('the report calculations', pinned({
  tam_eur: '€284,247,144',
  sam_eur: '€94,999,392',
  target_y3_share_2dp: '1.92%',
  avg_customers_y1: '120',
  avg_customers_y2: '1,150',
  avg_customers_y3: '5,000',
  net_y2_term_eur_k: '− €238k',
  cash_y2_eur_k: '−€567k',
  team_break_even_exact: '1,228',
  best_avg_customers_y1: '150',
  best_avg_customers_y2: '1,438',
  best_avg_customers_y3: '6,250',
  best_revenue_y1_eur_k: '€34k',
  best_revenue_y2_eur_k: '€328k',
  best_revenue_y3_eur_m: '€1.43 M',
  best_cost_y1_eur_k: '€363k',
  best_cost_y2_eur_k: '€546k',
  best_cost_y3_eur_m: '€1.26 M',
  best_net_y1_eur_k: '−€329k',
  best_net_y2_eur_k: '−€219k',
  best_cash_y2_eur_k: '−€548k',
  best_new_customers_y2: '2,634',
  best_new_customers_y3: '9,638',
  unicorn_arr_usd_m: '$100 M',
  unicorn_customers_nearest_100: '438,600',
  unicorn_customers: '440,000',
  unicorn_check_arr_eur_m: '€100 M',
  unicorn_share_1dp: '35.3%',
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

test('the share of companies that pay on time', pinned({
  on_time_share: '20.2%',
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

// Issue #136: annual cash flows sum to the cumulative figure before rounding, and cumulative cash remains unrecovered.
test('annual cash flows sum to cumulative cash flow before rounding', () => {
  for (const scenario of [
    plan(),
    plan({ scale: 1 + inputs.bestCustomerUplift }),
    plan({ cac: inputs.highCac }),
    plan({ price: inputs.rejectedPrice }),
    plan({ guarantee: true }),
  ]) {
    const unroundedSum = scenario.net.reduce((a, b) => a + b, 0)
    assert.equal(scenario.cumulativeNet, unroundedSum)
  }

  const base = plan()
  assert.ok(base.net[2] > 0, '2029 annual cash flow is positive in the base case')
  assert.ok(base.cumulativeNet < 0, 'cumulative 3-year cash remains unrecovered in the base case')
  assert.equal(signedEurK(base.cumulativeNet), figures.net_total_eur_k)
  assert.equal(eurK(Math.abs(base.cumulativeNet)), figures.net_total_abs_eur_k)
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
  gate_y2_max_cac_eur: '€65',
  gate_y2_max_churn: '3%',
  gate_y2_min_partnerships: '1',
  gate_y1_min_partner_interest: '2',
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

// Grilling record 2026-12-13-issue-63, decision 7, and issue #124 (D1, D2, D10, D11, D13, D15, D26, D27, D35, D36, D37).
test('Q1 discovery and Q4 2027 gate figures', pinned({
  discovery_owners: '10',
  discovery_owners_word: 'ten',
  discovery_interest_sends: '4',
  discovery_interest_sends_word: 'four',
  discovery_interest_share: '40%',
  discovery_total_sends: '6',
  discovery_total_sends_word: 'six',
  discovery_weeks: '2',
  discovery_weeks_word: 'two',
  discovery_extension_weeks: '1',
  discovery_extension_weeks_word: 'one',
  discovery_max_weeks: '3',
  discovery_engineers: '1',
  discovery_remaining_engineers: '3',
  prospect_overdue_window_days: '90',
  gate_customers: '150',
  gate_charging_share: '30%',
  gate_speed_improvement: '30%',
  gate_min_eligible_customers: '30',
  gate_min_comparable_customers: '30',
  gate_historical_months: '6',
  gate_post_adoption_months: '6',
  gate_early_post_adoption_months: '3',
  gate_min_late_invoices: '5',
  gate_unpaid_days: '30',
  strategy_charging_target: '50%',
  first_reminder_share: '60%',
  first_reminder_days: '7',
  risk_check_share_y3: '60%',
  risk_check_share_y1: '30%',
  import_history_share: '70%',
  ab_paid_within_days: '14',
  court_claim_paid_within_days: '30',
  cost_y1_y2_eur_k: '€856k',
  stop_y2_base_cash_eur_k: '€567k',
  stop_y2_high_cac_cash_eur_k: '€641k',
}))

test('issue #137: peakDeficit handles intra-year trough followed by annual profit and no-deficit series', () => {
  const troughSeries = [-25, -20, -15, -10, 20, 20, 20, 20, 20, 20, 20, 20]
  assert.ok(troughSeries.reduce((a, b) => a + b, 0) > 0)
  assert.deepEqual(peakDeficit(troughSeries), { peakCash: 70, peakMonthIndex: 3 })
  assert.deepEqual(peakDeficit([100, -40, 20, -50, 10]), { peakCash: 0, peakMonthIndex: null })
})

test('issue #137 & #136: annual cash flows sum to cumulativeNet before rounding and old €15k pilot allowance is gone', () => {
  assert.equal(Object.hasOwn(inputs.year1, 'pilot'), false)
  assert.equal(Object.hasOwn(figures, 'pilot_eur_k'), false)
  const base = plan()
  const rawSum = base.net[0] + base.net[1] + base.net[2]
  assert.ok(Math.abs(rawSum - base.cumulativeNet) < 1e-6)
  assert.equal(signedEurK(base.cumulativeNet), figures.net_total_eur_k)
  // Intra-year trough in May 2029 is deeper than end-2028 even though 2029 is annual cash-flow positive.
  assert.ok(base.net[2] > 0)
  assert.equal(base.peakCashMonthIndex, 28)
  assert.equal(base.peakCashMonth, 'May 2029')
  assert.ok(base.peakCash > -(base.net[0] + base.net[1]))
})

test('issue #137 (D28, D29): shared support rounds up in 0.5 FTE increments at boundary and just above, charging only excess above 10% allowance', () => {
  const atBoundary = supportCapacity(1800, 1800 * inputs.price)
  assert.equal(atBoundary.requiredFte, 0.5)
  assert.equal(atBoundary.fundedFte, 0.5)
  assert.equal(atBoundary.supportExcess, 0)

  const aboveBoundary = supportCapacity(1801, 1801 * inputs.price)
  assert.ok(aboveBoundary.requiredFte > 0.5)
  assert.equal(aboveBoundary.fundedFte, 1.0)
  assert.equal(aboveBoundary.supportExcess, 0)

  const atY3End = supportCapacity(8000, 8000 * inputs.price)
  assert.equal(atY3End.fundedFte, 2.5)
  assert.equal(atY3End.supportExcess, 0)

  const lowVolume = supportCapacity(100, 100 * inputs.price)
  assert.equal(lowVolume.fundedFte, 0.5)
  assert.ok(Math.abs(lowVolume.supportExcess - ((0.5 * 35000) / 12 - 100 * inputs.price * 0.1)) < 1e-6)
})

test('Q1 discovery decision rules (D1 and D11)', () => {
  // Fewer than 10 eligible owners is inconclusive
  assert.equal(evaluateDiscoveryGate({ eligibleOwners: 9, sentWithInterest: 5, sentWithoutInterest: 2 }).outcome, 'inconclusive')
  // >= 4 actual sends with interest advances recovery
  const advance = evaluateDiscoveryGate({ eligibleOwners: 10, sentWithInterest: 4, sentWithoutInterest: 0 })
  assert.equal(advance.outcome, 'advance_recovery')
  assert.equal(advance.interestRate, 0.4)
  // < 4 with interest, >= 6 total sends prioritizes relationship-friendly reminders
  const reminders = evaluateDiscoveryGate({ eligibleOwners: 10, sentWithInterest: 3, sentWithoutInterest: 3 })
  assert.equal(reminders.outcome, 'relationship_reminders')
  assert.equal(reminders.totalSendRate, 0.6)
  // < 4 with interest and < 6 total sends investigates prevention before further development
  const prevention = evaluateDiscoveryGate({ eligibleOwners: 10, sentWithInterest: 2, sentWithoutInterest: 3 })
  assert.equal(prevention.outcome, 'investigate_prevention')
  assert.equal(prevention.totalSendRate, 0.5)
})

test('Q4 2027 gate: 150-customer floor is mandatory independently of both value routes (D13, D27, D36)', () => {
  // 149 paying customers fails even when both value routes pass
  const belowFloor = evaluateQ4Gate({
    payingCustomers: 149,
    eligibleInterestCustomers: 80,
    interestChargingCustomers: 30,
    comparableSpeedCustomers: 40,
    medianSpeedImprovement: 0.35,
    preUnpaid30dRate: 0.2,
    postUnpaid30dRate: 0.15,
  })
  assert.equal(belowFloor.floorPassed, false)
  assert.equal(belowFloor.valuePassed, true)
  assert.equal(belowFloor.pass, false)

  // 150 paying customers with neither value route passing fails
  const atFloorNoValue = evaluateQ4Gate({
    payingCustomers: 150,
    eligibleInterestCustomers: 80,
    interestChargingCustomers: 20,
    comparableSpeedCustomers: 40,
    medianSpeedImprovement: 0.25,
    preUnpaid30dRate: 0.2,
    postUnpaid30dRate: 0.2,
  })
  assert.equal(atFloorNoValue.floorPassed, true)
  assert.equal(atFloorNoValue.valuePassed, false)
  assert.equal(atFloorNoValue.pass, false)
})

test('Q4 2027 gate: interest route sample minimum and D36 example (25 of 80 eligible among 150 paying)', () => {
  // D36 example: 25 of 80 eligible among 150 paying passes at 31.25%
  const example = evaluateQ4Gate({
    payingCustomers: 150,
    eligibleInterestCustomers: 80,
    interestChargingCustomers: 25,
    comparableSpeedCustomers: 20,
    medianSpeedImprovement: 0.1,
  })
  assert.equal(example.interestRoute.status, 'pass')
  assert.equal(example.interestRoute.share, 0.3125)
  assert.equal(example.speedRoute.status, 'inconclusive')
  assert.equal(example.pass, true)

  // Fewer than 30 eligible customers is inconclusive, leaving the speed route available
  const smallEligible = evaluateQ4Gate({
    payingCustomers: 150,
    eligibleInterestCustomers: 29,
    interestChargingCustomers: 15,
    comparableSpeedCustomers: 30,
    medianSpeedImprovement: 0.3,
    preUnpaid30dRate: 0.2,
    postUnpaid30dRate: 0.2,
  })
  assert.equal(smallEligible.interestRoute.status, 'inconclusive')
  assert.equal(smallEligible.speedRoute.status, 'pass')
  assert.equal(smallEligible.pass, true)
})

test('Q4 2027 gate: payment-speed route tests 29 vs 30 customers, 30% equality, and D37 unpaid-rate safeguard', () => {
  // 29 comparable customers is inconclusive even at >= 30% improvement
  const n29 = evaluateQ4Gate({
    payingCustomers: 150,
    eligibleInterestCustomers: 20,
    interestChargingCustomers: 10,
    comparableSpeedCustomers: 29,
    medianSpeedImprovement: 0.35,
    preUnpaid30dRate: 0.2,
    postUnpaid30dRate: 0.15,
  })
  assert.equal(n29.speedRoute.status, 'inconclusive')
  assert.equal(n29.pass, false)

  // 30 comparable customers at exact 30% equality with flat 30-day unpaid rate passes
  const n30Exact = evaluateQ4Gate({
    payingCustomers: 150,
    eligibleInterestCustomers: 20,
    interestChargingCustomers: 10,
    comparableSpeedCustomers: 30,
    medianSpeedImprovement: 0.3,
    preUnpaid30dRate: 0.2,
    postUnpaid30dRate: 0.2,
  })
  assert.equal(n30Exact.speedRoute.status, 'pass')
  assert.equal(n30Exact.speedRoute.unpaidSafeguardPassed, true)
  assert.equal(n30Exact.pass, true)

  // Below 30% improvement fails even with 30 customers
  const belowThreshold = evaluateQ4Gate({
    payingCustomers: 150,
    eligibleInterestCustomers: 20,
    interestChargingCustomers: 10,
    comparableSpeedCustomers: 30,
    medianSpeedImprovement: 0.299,
    preUnpaid30dRate: 0.2,
    postUnpaid30dRate: 0.15,
  })
  assert.equal(belowThreshold.speedRoute.status, 'fail')
  assert.equal(belowThreshold.pass, false)

  // D37: a faster settled cohort with a worse 30-day unpaid rate MUST fail the speed route
  const worseUnpaid = evaluateQ4Gate({
    payingCustomers: 150,
    eligibleInterestCustomers: 50,
    interestChargingCustomers: 10, // interest route fails (20%)
    comparableSpeedCustomers: 35,
    medianSpeedImprovement: 0.4, // faster settled invoices
    preUnpaid30dRate: 0.15,
    postUnpaid30dRate: 0.18, // worse 30-day unpaid rate
  })
  assert.equal(worseUnpaid.speedRoute.unpaidSafeguardPassed, false)
  assert.equal(worseUnpaid.speedRoute.status, 'fail')
  assert.equal(worseUnpaid.pass, false)
})

// Issue #134 (14 Dec 2026 decisions D4–D6, D12, D14–D16, D23–D24, D33): unpaid accountant referral throughput.
test('accountant referral channel mix, active firm-months and required throughput', pinned({
  new_customers_y1: '370',
  churned_y1: '35',
  direct_share_y1: '40%',
  direct_share_y2: '30%',
  direct_share_y3: '20%',
  acct_share_y1: '60%',
  acct_share_y2: '45%',
  acct_share_y3: '30%',
  invoicing_share_y1: '0%',
  invoicing_share_y2: '25%',
  invoicing_share_y3: '50%',
  active_firms_y1: '20',
  active_firms_y2: '100',
  active_firms_y3: '250',
  reforecast_firms: '10',
  reforecast_firms_word: 'ten',
  active_firm_months_y1: '150',
  active_firm_months_y2: '720',
  active_firm_months_y3: '2,100',
  acct_gross_y1: '222',
  acct_gross_y2: '948',
  acct_gross_y3: '2,313',
  acct_intros_y1: '1,185',
  acct_intros_y2: '5,058',
  acct_intros_y3: '12,336',
  acct_paid_per_fm_y1: '1.5',
  acct_paid_per_fm_y2: '1.3',
  acct_paid_per_fm_y3: '1.1',
  acct_intros_per_fm_y1: '7.9',
  acct_intros_per_fm_y2: '7.0',
  acct_intros_per_fm_y3: '5.9',
  reforecast_share: '50%',
  reforecast_paid_per_fm_y1: '0.7',
  reforecast_intros_per_fm_y1: '3.9',
  reforecast_acct_gross_y1: '111',
  reforecast_shortfall_y1: '111',
}))

// Issue #133: annual €40 fee collections against the €228/year subscription — zero, one fewer than break-even, and
// break-even.
test('annual fee collections: zero, partial (one fewer), and break-even', () => {
  const n = feeBreakEvenCount()
  assert.equal(n, 6)

  const zero = annualFeeBalance(0)
  assert.equal(zero.received, 0)
  assert.equal(zero.net, -228)
  assert.equal(zero.coversYear, false)

  const oneFewer = annualFeeBalance(n - 1)
  assert.equal(oneFewer.received, 200)
  assert.equal(oneFewer.net, -28)
  assert.equal(oneFewer.coversYear, false)

  const breakEven = annualFeeBalance(n)
  assert.equal(breakEven.received, 240)
  assert.equal(breakEven.net, 12)
  assert.equal(breakEven.coversYear, true)

  assert.equal(figures.fees_per_year, 'six')
  assert.equal(figures.fees_break_even, '6')
  assert.equal(figures.fees_break_even_eur, '€240')
  assert.equal(figures.fees_break_even_net_eur, '+€12')
  assert.equal(figures.fees_below_break_even, '5')
  assert.equal(figures.fees_below_break_even_word, 'five')
  assert.equal(figures.fees_below_break_even_eur, '€200')
  assert.equal(figures.fees_below_break_even_net_eur, '−€28')
  assert.equal(figures.fees_zero_net_eur, '−€228')
})

// Issue #140 (D7, D9, D18, D28, D29, D40): operating capacity, peak vs annual support workload, 0.5-FTE trigger
// boundaries, both sides of the 10% allowance ceiling, and reconciliation against the #137 36-month cash schedule.
test('issue #140: operating capacity and support workload figures at 8,000 customers', pinned({
  support_contact_rate: '10%',
  support_high_contact_rate: '20%',
  support_high_multiplier: '2×',
  support_minutes_per_contact: '20',
  support_hours_per_fte: '120',
  support_fte_annual_eur: '€35,000',
  support_fte_annual_eur_k: '€35k',
  support_fte_step: '0.5',
  support_fte_step_eur_k: '€17.5k',
  support_fte_step_monthly_eur: '€1,458',
  support_hours_per_step: '60',
  support_customers_per_step: '1,800',
  support_boundary_customers: '7,200',
  support_allowance_per_customer_eur: '€1.90',
  support_breakeven_contact_rate: '23.5%',
  support_allowance_y2_eur_k: '€26k',
  support_allowance_y3_eur_k: '€114k',
  support_cost_y2_eur_k: '€19k',
  support_cost_y3_eur_k: '€58k',
  support_high_cost_y3_eur_k: '€106k',
  support_high_excess_y1_eur_k: '€11.8k',
  support_high_excess_y2_eur_k: '€5.1k',
  support_high_excess_y3_eur_k: '€1k',
  support_high_excess_y3_eur: '€875',
  support_peak_allowance_eur_k: '€15.2k',
  support_peak_funded_ftes: '5.2',
  support_peak_contacts: '800',
  support_peak_hours: '267',
  support_peak_raw_fte: '2.22',
  support_fte_y3_end: '2.5',
  support_peak_cost_eur_k: '€7.3k',
  support_peak_annual_runrate_eur_k: '€87.5k',
  support_peak_excess_eur_k: '€0k',
  support_high_peak_contacts: '1,600',
  support_high_peak_hours: '533',
  support_high_peak_raw_fte: '4.44',
  support_high_peak_funded_fte: '4.5',
  support_high_peak_cost_eur_k: '€13.1k',
  support_high_peak_annual_runrate_eur_k: '€157.5k',
  support_high_peak_excess_eur_k: '€0k',
  high_support_net_y3_eur_k: '+€70k',
  high_support_net_total_eur_k: '−€501k',
  high_support_peak_cash_eur_k: '€647k',
  high_support_peak_cash_month: 'May 2029',
}))

test('issue #140: both sides of the support allowance trigger and 36-month cash schedule reconciliation', () => {
  // Exact 0.5-FTE step boundaries (1,800 and 7,200 customers at 10% contact rate) vs just above.
  assert.equal(supportCapacity(1800, 1800 * inputs.price).fundedFte, 0.5)
  assert.equal(supportCapacity(1801, 1801 * inputs.price).fundedFte, 1.0)
  assert.equal(supportCapacity(7200, 7200 * inputs.price).fundedFte, 2.0)
  assert.equal(supportCapacity(7201, 7201 * inputs.price).fundedFte, 2.5)

  // Both sides of the 10% support allowance at 8,000 customers (€15,200/mo):
  // 20% (2× demand) stays inside the allowance (€13,125 <= €15,200 -> €0 excess).
  const doublePeak = supportCapacity(8000, 8000 * inputs.price, { ...inputs.support, contactRate: 0.2 })
  assert.equal(doublePeak.fundedFte, 4.5)
  assert.equal(doublePeak.supportExcess, 0)

  // 25% (above the 23.5% break-even contact rate) exceeds the allowance: 6.0 FTE (€17,500) - €15,200 = €2,300 excess.
  const overPeak = supportCapacity(8000, 8000 * inputs.price, { ...inputs.support, contactRate: 0.25 })
  assert.equal(overPeak.fundedFte, 6.0)
  assert.equal(Math.round(overPeak.supportCost), 17500)
  assert.equal(Math.round(overPeak.supportAllowance), 15200)
  assert.equal(Math.round(overPeak.supportExcess), 2300)

  // Reconcile against the #137 36-month cash schedule: only excess above the 10% allowance reduces net cash flow.
  const basePlan = plan()
  const highPlan = plan({ supportContactRate: 0.2 })
  const overPlan = plan({ supportContactRate: 0.25 })
  for (let y = 0; y < 3; y++) {
    assert.ok(Math.abs(basePlan.supportAllowance[y] - basePlan.revenue[y] * inputs.variableAllocation.support) < 1e-6)
    const highDiff = basePlan.net[y] - highPlan.net[y]
    const highExcessDiff = highPlan.supportExcess[y] - basePlan.supportExcess[y]
    assert.ok(Math.abs(highDiff - highExcessDiff) < 1e-6, `year ${y} 2x support excess-only cash impact`)
    const overDiff = basePlan.net[y] - overPlan.net[y]
    const overExcessDiff = overPlan.supportExcess[y] - basePlan.supportExcess[y]
    assert.ok(Math.abs(overDiff - overExcessDiff) < 1e-6, `year ${y} 25% support excess-only cash impact`)
  }
})

test('Porto example counts first payments once and keeps refunds out of acquisition spend', pinned({
  example_offers: '240', example_paid: '60', example_retained: '51',
  example_direct_cost: '€2,160', example_firm_cost: '€1,440',
  example_spend: '€3,600', example_retained_cac: '€70.59', example_refunds: '€513',
}))

test('Q4 CAC uses October to December only and excludes pilot refunds and staff allocations', pinned({
  quarter_spend: '€34,770', quarter_gross: '579.5', quarter_cac: '€60',
  annual_spend: '€126,447.06', annual_gross: '2,107.45', annual_cac: '€60',
  retained_parity_cac: '€42.45', example_loaded: '€75',
}))

test('discovery sits inside the annual allocation and leaves the assigned team intact', () => {
  assert.equal(fill('{{discovery_weeks_word}} weeks, PM and {{discovery_engineers_word}} engineer'), 'two weeks, PM and one engineer')
  assert.equal(fill('{{capacity_now}} / {{capacity_next}} / {{capacity_later}}'), '35% / 45% / 20%')
  assert.equal(fill('{{discovery_remaining_engineers}} other engineers, {{discovery_extension_weeks_word}} extra week'), '3 other engineers, one extra week')
  assert.equal(figures.team_size, '7')
})

// Issue #141: delayed-failure scenario and Q4 2028 stage-gate tests (D10, D13, D19, D20, D25, D30, D34, D38, D39).
test('issue #141: delayed-failure pinned figures', pinned({
  df_y1_customers: '150',
  df_y1_revenue_eur_k: '€14k',
  df_y1_cost_eur_k: '€343k',
  df_y1_net_eur_k: '−€329k',
  df_y1_cash_diff_eur: '€195',
  df_y2_customers: '1,089',
  df_y2_gross_add: '1,212',
  df_y2_direct: '632',
  df_y2_accountants: '474',
  df_y2_integrations: '105',
  df_y2_live_integrations: '1',
  df_y2_live_int_months: '3',
  df_y2_partner_share_full: '47.8%',
  df_y2_partner_share_q4: '64.2%',
  df_y2_revenue_eur_k: '€128k',
  df_y2_cost_eur_k: '€451k',
  df_y2_net_eur_k: '−€323k',
  df_gate_cash_eur_k: '€653k',
  df_gate_cum_net_eur_k: '−€653k',
  df_wind_down_months: '3',
  df_wind_down_rev_eur_k: '€58k',
  df_wind_down_fixed_eur_k: '€78k',
  df_wind_down_cost_eur_k: '€90k',
  df_wind_down_net_eur_k: '−€32k',
  df_peak_cash_eur_k: '€685k',
  df_cum_loss_eur_k: '−€685k',
  df_peak_date: 'March 2029',
  df_peak_short_date: 'Mar 2029',
  df_spend_avoided_eur_k: '€979k',
}))

// Issue #158: the Q4 2028 gate passes through either distribution route; the common criteria apply to both.
const routeA = { livePartnerships: 1, throughputSupportsForecast: true }
const routeB = { firmProductivitySupportsForecast: true, credibleRecruitmentCapacity: true }
// Every common criterion at its exact threshold, Route A only.
const passing = {
  yearEndCustomers: 1500,
  routeA,
  trailingCac: 65,
  trailingMonthlyChurnRates: [0.028, 0.03, 0.032], // arithmetic mean = 0.03
  trailingPartnerShare: 0.5,
}

test('issue #161: the Q4 2028 CAC ceiling is the slow-growth threshold, below break-even CAC', () => {
  assert.equal(figures.gate_y2_max_cac_eur, figures.cac_slowdown_eur)
  assert.ok(Number(figures.gate_y2_max_cac_eur.slice(1)) <= Number(figures.break_even_cac_eur.slice(1)))
  assert.equal(evaluateQ42028Gate({ ...passing, trailingCac: Number(figures.break_even_cac_eur.slice(1)) }).checks.cac, false)
})

test('issue #141 (D19, D38, D39): Q4 2028 gate tests all-pass, one miss with corrective review, and wind-down', () => {
  // All-pass at exact thresholds (exact 3% passes gate while missing stricter < 3% strategy target)
  const allPass = evaluateQ42028Gate({ ...passing, hasCrediblePlan: false })
  assert.equal(allPass.allPass, true)
  assert.equal(allPass.decision, 'release-expansion')
  assert.equal(allPass.meetsStrictChurnTarget, false)

  // One miss with credible corrective plan -> suspend expansion and review (recoverable miss)
  const oneMissReview = evaluateQ42028Gate({ ...passing, yearEndCustomers: 1499, hasCrediblePlan: true })
  assert.equal(oneMissReview.allPass, false)
  assert.deepEqual(oneMissReview.failedCriteria, ['customers'])
  assert.equal(oneMissReview.decision, 'suspend-and-review')

  // One miss without credible corrective plan -> D30 managed wind-down
  const noCrediblePlan = evaluateQ42028Gate({ ...passing, yearEndCustomers: 1499, hasCrediblePlan: false })
  assert.equal(noCrediblePlan.decision, 'wind-down')
})

test('issue #158: Route A alone, Route B alone, both, and neither', () => {
  const cases = [
    ['A alone', { routeA, routeB: undefined }, { a: true, b: false }],
    ['B alone', { routeA: undefined, routeB }, { a: false, b: true }],
    ['both', { routeA, routeB }, { a: true, b: true }],
    ['neither', { routeA: undefined, routeB: undefined }, { a: false, b: false }],
  ]
  for (const [name, routes, expected] of cases) {
    for (const hasCrediblePlan of [true, false]) {
      const r = evaluateQ42028Gate({ ...passing, ...routes, hasCrediblePlan })
      assert.deepEqual(r.routes, expected, name)
      const pass = expected.a || expected.b
      assert.equal(r.allPass, pass, name)
      assert.deepEqual(r.failedCriteria, pass ? [] : ['distribution'], name)
      assert.equal(r.decision, pass ? 'release-expansion' : hasCrediblePlan ? 'suspend-and-review' : 'wind-down', name)
    }
  }
})

test('issue #158: each route needs all its evidence; a live integration alone is not enough', () => {
  const partial = [
    { routeA: { livePartnerships: 0, throughputSupportsForecast: true } },
    { routeA: { livePartnerships: 1, throughputSupportsForecast: false } },
    { routeA: undefined, routeB: { firmProductivitySupportsForecast: true, credibleRecruitmentCapacity: false } },
    { routeA: undefined, routeB: { firmProductivitySupportsForecast: false, credibleRecruitmentCapacity: true } },
  ]
  for (const routes of partial) {
    assert.deepEqual(evaluateQ42028Gate({ ...passing, ...routes }).failedCriteria, ['distribution'])
  }
})

test('issue #158: each failed common criterion fails under either route, with and without a credible plan', () => {
  const misses = {
    customers: { yearEndCustomers: 1499 },
    cac: { trailingCac: 65.01 },
    churn: { trailingMonthlyChurnRates: [0.03, 0.03, 0.031] },
    partnerShare: { trailingPartnerShare: 0.49 },
  }
  for (const routes of [{ routeA }, { routeA: undefined, routeB }, { routeA, routeB }]) {
    for (const [criterion, miss] of Object.entries(misses)) {
      for (const hasCrediblePlan of [true, false]) {
        const r = evaluateQ42028Gate({ ...passing, ...routes, ...miss, hasCrediblePlan })
        assert.equal(r.checks.distribution, true, criterion)
        assert.deepEqual(r.failedCriteria, [criterion])
        assert.equal(r.decision, hasCrediblePlan ? 'suspend-and-review' : 'wind-down', criterion)
      }
    }
  }
})

test('issue #158: Q4 2027 partner trigger activates contingency below two credible expressions of interest', () => {
  assert.equal(evaluateQ42027PartnerTrigger(0).contingency, true)
  assert.equal(evaluateQ42027PartnerTrigger(1).contingency, true)
  assert.equal(evaluateQ42027PartnerTrigger(2).contingency, false)
  assert.equal(evaluateQ42027PartnerTrigger(3).contingency, false)
})

test('issue #141 (D20, D22, D25, D30, D34, D38): delayed partner activation, annual vs gate window, and no unapproved post-gate spend', () => {
  const base = plan()
  const funnel = buildFunnel(base)
  const df = delayedFailurePlan(base, funnel)

  // Narrow pass start (150 customers at end-2027) and single-count conservation in every active month
  assert.ok(Math.abs(df.targets[0] - 150) < 1e-6)
  for (let i = 0; i < 27; i++) {
    const m = df.months[i]
    assert.ok(Math.abs(m.open + m.gross - m.churned - m.refunds - m.close) < 1e-6, `month ${i + 1} conservation`)
  }

  // Delayed partner activation: 0 integration acquisitions in Jan–Sep 2028 (M13–M21), activates in Oct 2028 (M22–M24)
  for (let i = 12; i < 21; i++) {
    assert.equal(df.months[i].invoicing, 0, `month ${i + 1} should have 0 integration acquisitions`)
  }
  for (let i = 21; i < 24; i++) {
    assert.ok(df.months[i].invoicing > 0, `month ${i + 1} should have active integration 1`)
  }
  assert.equal(df.liveIntMonths2028, 3)
  assert.equal(df.liveIntegrationsEnd2028, 1)

  // No compression or channel redirection: direct stays at base planned volume; accountants stay at 50% (applied once)
  assert.ok(Math.abs(df.direct2028 - funnel.years[1].directGross) < 1e-6)
  assert.ok(Math.abs(df.accountant2028 - funnel.years[1].accountantGross * 0.5) < 1e-6)

  // Difference between annual and gate windows (D38): full-year partner share < 50% while Q4 trailing-3-month >= 50%
  assert.ok(df.fullYear2028PartnerShare < 0.5)
  assert.ok(df.trailingPartnerShare >= 0.5)
  assert.equal(df.gate2028.decision, 'wind-down')
  assert.deepEqual(df.gate2028.failedCriteria.sort(), ['cac', 'churn', 'customers'])
  assert.deepEqual(df.gate2028.routes, { a: true, b: false }) // #158: delayed partnership carries Route A

  // No unapproved spending after Q4 2028 gate: zero gross additions & €0 acquisition spend in Months 25–36
  for (let i = 24; i < 36; i++) {
    assert.equal(df.months[i].gross, 0, `month ${i + 1} must have 0 gross additions`)
    assert.equal(df.months[i].acquisition, 0, `month ${i + 1} must have €0 acquisition spend`)
  }
  // 3-month managed wind-down (Jan–Mar 2029) incurs committed costs, then Apr–Dec 2029 are fully closed (€0)
  for (let i = 24; i < 27; i++) {
    assert.ok(df.months[i].fixed > 0)
    assert.ok(df.months[i].revenue > 0)
  }
  for (let i = 27; i < 36; i++) {
    assert.equal(df.months[i].close, 0)
    assert.equal(df.months[i].revenue, 0)
    assert.equal(df.months[i].cost, 0)
  }
  assert.equal(df.peakCashMonthIndex, 26) // March 2029 (0-based index 26)
})

// #162 (#155, D11, D13, D14): commission owed to an invoicing distribution partner for one customer.
const year = Array.from({ length: 12 }, (_, i) => i + 1)
const moloni = [{ partner: 'Moloni', daysBeforeFirstPayment: 10 }]

test('a full uninterrupted year at 15% earns the partner €34.20', () => {
  const result = partnerCommission({ introductions: moloni, paidMonths: year })
  assert.equal(result.partner, 'Moloni')
  assert.equal(result.total, 34.2)
  assert.deepEqual(result.months.map((m) => m.payout), Array(12).fill(2.85))
  assert.equal(fill('{{commission_year_eur}}'), '€34.20')
  assert.equal(fill('{{commission_month_eur}}'), '€2.85')
  assert.equal(fill('{{commission_month_kept_eur}}'), '€16.15')
})

test('the sensitivity rates scale a full year of commission', () => {
  const [low, high] = inputs.invoicingCommission.sensitivityRates
  assert.equal(partnerCommission({ introductions: moloni, paidMonths: year, rate: low }).total, 22.8)
  assert.equal(partnerCommission({ introductions: moloni, paidMonths: year, rate: high }).total, 57)
})

test('the earliest qualified introduction in the 90-day window wins a collision between platforms', () => {
  const both = [
    { partner: 'InvoiceXpress', daysBeforeFirstPayment: 20 },
    { partner: 'Moloni', daysBeforeFirstPayment: 60 },
  ]
  assert.equal(partnerCommission({ introductions: both, paidMonths: year }).partner, 'Moloni')
  const stale = [
    { partner: 'Moloni', daysBeforeFirstPayment: 91 },
    { partner: 'InvoiceXpress', daysBeforeFirstPayment: 20 },
  ]
  assert.equal(partnerCommission({ introductions: stale, paidMonths: year }).partner, 'InvoiceXpress')
  const edge = [{ partner: 'Moloni', daysBeforeFirstPayment: 90 }]
  assert.equal(partnerCommission({ introductions: edge, paidMonths: year }).partner, 'Moloni')
  const none = partnerCommission({ introductions: [{ partner: 'Moloni', daysBeforeFirstPayment: 91 }], paidMonths: year })
  assert.equal(none.partner, null)
  assert.equal(none.total, 0)
})

test('connecting an existing subscription earns no commission', () => {
  const result = partnerCommission({ introductions: moloni, existingSubscription: true, paidMonths: year })
  assert.equal(result.partner, null)
  assert.equal(result.total, 0)
})

test('a refund inside the guarantee window earns nothing for the refunded months', () => {
  const result = partnerCommission({
    introductions: moloni,
    paidMonths: [1, 2, 3],
    refundedMonths: [1, 2, 3],
    guarantee: true,
  })
  assert.equal(result.total, 0)
  assert.ok(result.months.every((m) => m.payout === 0))
})

test('commission accrued under the guarantee is released after the refund window', () => {
  const result = partnerCommission({ introductions: moloni, paidMonths: year, guarantee: true })
  const payouts = result.months.map((m) => m.payout)
  assert.deepEqual(payouts.slice(0, 3), [0, 0, 0])
  assert.equal(payouts[3], 11.4) // months 1–3 released with month 4's own 2.85
  assert.equal(result.total, 34.2)
  assert.equal(Math.round(payouts.reduce((a, b) => a + b, 0) * 100), 3420)
})

test('cancellation stops accrual and resubscription does not restart the twelve-month window', () => {
  const cancelled = partnerCommission({ introductions: moloni, paidMonths: [1, 2, 3, 4, 5] })
  assert.equal(cancelled.total, 14.25)
  assert.ok(cancelled.months.slice(5).every((m) => m.accrued === 0))
  const back = partnerCommission({ introductions: moloni, paidMonths: [1, 2, 3, 4, 5, 10, 11, 12, 13, 14] })
  assert.equal(back.total, 22.8) // months 13 and 14 fall outside the original window
})

test('commission stops after month 12', () => {
  const result = partnerCommission({ introductions: moloni, paidMonths: [...year, 13, 14, 24] })
  assert.equal(result.total, 34.2)
  assert.equal(result.months.length, 12)
})

// #157 (#155, D11, D12, D19): partner commission in the 36-month plan.
const total = (xs) => xs.reduce((a, b) => a + b, 0)

test('commission is paid only on platform-acquired cohorts', () => {
  const base = plan()
  assert.equal(inputs.funnel.mix[0].invoicing, 0)
  for (const m of base.months) {
    if (m.year === 2027) assert.equal(m.commission, 0, `month ${m.month}`)
    assert.ok(Math.abs(m.commissionCommitted - m.platformGross * expectedCommission()) < 1e-9)
  }
  assert.ok(base.commission[1] > 0 && base.commission[2] > base.commission[1])
})

test('a platform customer with no churn commits one full year of commission', () => {
  const m = plan({ churn: 0 }).months.find((m) => m.platformGross > 0)
  assert.ok(Math.abs(m.commissionCommitted / m.platformGross - 34.2) < 1e-9)
  assert.equal(expectedCommission({ churn: 0 }), 34.2)
})

test('expected commission reconciles with cash payouts and the post-2029 tail, counted once', () => {
  for (const scenario of [
    plan(),
    plan({ commissionRate: inputs.invoicingCommission.sensitivityRates[0] }),
    plan({ commissionRate: inputs.invoicingCommission.sensitivityRates[1] }),
    plan({ guarantee: true }), // covered cohorts: held commission released after the refund window
  ]) {
    const committed = total(scenario.commissionCommitted)
    assert.ok(Math.abs(committed - (total(scenario.commission) + scenario.commissionTail)) < 1e-6)
    assert.ok(scenario.commissionTail > 0)
    for (const m of scenario.months) {
      // Cash carries the payout only; the commitment is acquisition cost, never added to cash.
      const cost = m.fixed + m.variable + m.supportExcess + m.acquisition + m.refundCash + m.commission
      assert.ok(Math.abs(m.cost - cost) < 1e-9)
    }
    scenario.acquisitionCost.forEach((a, y) =>
      assert.ok(Math.abs(a - (scenario.acquisition[y] + scenario.commissionCommitted[y])) < 1e-9),
    )
  }
})

test('the post-2029 commission tail is a separate figure', pinned({
  commission_tail_eur_k: '€51k',
  commission_y3_eur_k: '€68k',
  commission_committed_y3_eur_k: '€112k',
  commission_expected_eur: '€29.08',
  y3_early_burn_months: 'Jan–May',
}))

test('funding need, profitability and acquisition economics at 10%, 15% and 25% commission', pinned({
  commission_10_peak_cash_eur_k: '€634k',
  commission_15_peak_cash_eur_k: '€643k',
  commission_25_peak_cash_eur_k: '€660k',
  commission_10_net_y3_eur_k: '+€94k',
  commission_15_net_y3_eur_k: '+€71k',
  commission_25_net_y3_eur_k: '+€25k',
  commission_10_net_total_eur_k: '−€470k',
  commission_15_net_total_eur_k: '−€496k',
  commission_25_net_total_eur_k: '−€547k',
  commission_10_platform_cac_eur: '€79.39',
  commission_15_platform_cac_eur: '€89.08',
  commission_25_platform_cac_eur: '€108.47',
  commission_10_acquisition_cost_y3_eur: '€70',
  commission_15_acquisition_cost_y3_eur: '€75',
  commission_25_acquisition_cost_y3_eur: '€84',
  commission_10_q4_2028_acquisition_cost_eur: '€65',
  commission_15_q4_2028_acquisition_cost_eur: '€67',
  commission_25_q4_2028_acquisition_cost_eur: '€72',
  commission_10_break_even_cac_eur: '€72',
  commission_15_break_even_cac_eur: '€69',
  commission_25_break_even_cac_eur: '€63',
}))

test('the base rate is the base plan', () => {
  assert.equal(figures.commission_15_peak_cash_eur_k, figures.peak_cash_eur_k)
  assert.equal(figures.commission_15_net_y3_eur_k, figures.net_y3_eur_k)
  assert.equal(figures.commission_15_break_even_cac_eur, figures.break_even_cac_eur)
})

test('the delay and accountant stress test pays commission on its 2028 platform cohorts', () => {
  const df = delayedFailurePlan()
  assert.equal(df.commission[0], 0)
  assert.ok(df.commission[1] > 0 && df.commission[2] > 0)
  for (const m of df.months) {
    const cost = m.fixed + m.variable + m.supportExcess + m.acquisition + m.refundCash + m.commission
    assert.ok(Math.abs(m.cost - cost) < 1e-9)
  }
  // Closing ends every subscription, so no commission is paid after the wind-down.
  assert.ok(df.months.slice(24 + inputs.delayedFailure.windDownMonths).every((m) => m.commission === 0))
  // The Q4 2028 gate's acquisition cost includes expected commission (D19).
  assert.ok(df.trailingCac > inputs.delayedFailure.cac2028)
  const noCommission = delayedFailurePlan(undefined, undefined, { commissionRate: 0 })
  assert.ok(df.peakCash > noCommission.peakCash)
  assert.equal(noCommission.trailingCac, inputs.delayedFailure.cac2028)
})

// #159: full commercial rejection (#155 decisions 18, 21, 22, 24) and accountant-led recovery requirements.
test('rejection removes platform first payments without replacing them or counting a lost cohort twice', () => {
  const base = plan()
  const rej = rejectionPlan(base)
  let lostSurvivors = 0
  base.months.forEach((b, i) => {
    const m = rej.months[i]
    // Direct and accountant first payments are kept; nothing replaces the platform's.
    assert.ok(Math.abs(m.gross - (b.gross - b.platformGross)) < 1e-9)
    assert.equal(m.commission, 0)
    // Each lost cohort stays lost: its survivors churn like everyone else's, so the gap is the lost cohorts'
    // survivors, no more and no less.
    lostSurvivors = lostSurvivors * (1 - inputs.churn) + b.platformGross
    assert.ok(Math.abs(b.close - m.close - lostSurvivors) < 1e-6, `month ${i + 1}`)
  })
  assert.ok(Math.abs(total(rej.lostAcquisitions) - total(base.months.map((m) => m.platformGross))) < 1e-9)
  assert.deepEqual(rej.newCustomers.map((n, y) => Math.round(n + rej.lostAcquisitions[y])), base.newCustomers.map(Math.round))
  // 2027 has no platform, so Year 1 matches the base plan.
  assert.equal(rej.net[0], base.net[0])
  assert.ok(rej.targets[2] < base.targets[2] && rej.net[2] < base.net[2])
})

test('recovery requirements replace exactly the lost platform first payments', () => {
  const rej = rejectionPlan()
  const rec = recoveryRequirements(rej)
  assert.ok(Math.abs(rec.acquisitions - total(rej.lostAcquisitions)) < 1e-9)
  assert.ok(Math.abs(rec.spend - (rec.acquisitions * inputs.cac + rec.firmsRecruited * inputs.recovery.recruitmentCostPerFirm)) < 1e-9)
  // Halving productivity doubles the firms needed.
  const half = recoveryRequirements(rej, undefined, { ...inputs.recovery, productivityFactor: 0.5 })
  assert.ok(Math.abs(half.years[1].firmMonths - 2 * rec.years[1].firmMonths) < 1e-9)
})

test('full commercial rejection and recovery figures', pinned({
  rej_lost_y2: '527',
  rej_lost_y3: '3,855',
  rej_customers_y2: '1,549',
  rej_customers_y3: '4,381',
  rej_customer_gap_y3: '3,619',
  rej_net_y3_eur_k: '−€1k',
  rej_net_total_eur_k: '−€571k',
  rej_peak_cash_eur_k: '€626k',
  rej_peak_cash_month: 'Jun 2029',
  rej_arr_y3_eur_m: '€1.00 M',
  rec_intros_y2: '2,810',
  rec_intros_y3: '20,560',
  rec_firms_y2: '33',
  rec_firms_y3: '292',
  rec_planned_firms_y2: '60',
  rec_planned_firms_y3: '175',
  rec_firms_recruited: '292',
  rec_spend_eur_k: '€409k',
  rec_cost_per_acquisition_eur: '€93',
}))

test('the injunção court fee (DUC) by claim value', pinned({
  court_fee_unit_eur: '€102',
  court_fee_unit_euros: '102 euros',
  duc_fee_low_eur: '€51',
  duc_fee_mid_eur: '€102',
  duc_fee_high_eur: '€153',
  duc_fee_low_euros: '51 euros',
  duc_fee_mid_euros: '102 euros',
  duc_fee_high_euros: '153 euros',
}))

test('the Budget invoice: its line items add up to the gross total it shows (#187)', () => {
  const items = ['team_eur_k', 'legal_specialist_eur_k', 'cloud_eur_k', 'pilot_admin_eur_k', 'y1_customer_costs_eur_k']
  const k = (name) => Number(figures[name].replace(/^€|k$/g, ''))
  assert.equal(items.reduce((s, name) => s + k(name), 0), k('cost_y1_eur_k'))
  assert.equal(figures.y1_customer_costs_eur_k, '€42k')
  assert.equal(figures.y1_team_share, '79%')
})

// #189, #207: Gate 1 stop runs the same 3-month managed wind-down as Gate 2, plus Q4-cohort refunds.
test('issue #207: Gate 1 stop runs a 3-month managed wind-down from Jan 2028 and pays Q4-cohort refunds', () => {
  const base = plan()
  const g1 = gate1StopPlan(base)

  // Months 1–12 match the base plan.
  for (let i = 0; i < 12; i++) {
    assert.equal(g1.months[i].cumulativeCash, base.months[i].cumulativeCash, `month ${i + 1}`)
  }
  // Months 13–15 (Jan–Mar 2028): fixed costs continue, €0 acquisition, base churn, due 2027 refunds paid.
  let crossYearRefundCash = 0
  for (let i = 12; i < 15; i++) {
    const m = g1.months[i]
    assert.equal(m.gross, 0, `month ${i + 1} gross`)
    assert.equal(m.acquisition, 0, `month ${i + 1} acquisition`)
    assert.equal(m.churnRate, inputs.churn, `month ${i + 1} churnRate`)
    assert.ok(m.fixed > 0 && m.revenue > 0 && m.refundCash > 0, `month ${i + 1} wind-down activity`)
    assert.ok(Math.abs(m.open - m.churned - m.refunds - m.close) < 1e-9, `month ${i + 1} conservation`)
    crossYearRefundCash += m.refundCash
  }
  assert.ok(Math.abs(crossYearRefundCash - base.refundCash[1]) < 1e-9, 'pays all Q4-2027 cross-year refunds')
  // Months 16–36: closed (€0 spend and revenue, flat cumulative cash).
  for (let i = 15; i < 36; i++) {
    const m = g1.months[i]
    assert.equal(m.close, 0, `month ${i + 1} close`)
    assert.equal(m.revenue, 0, `month ${i + 1} revenue`)
    assert.equal(m.cost, 0, `month ${i + 1} cost`)
    assert.equal(m.cumulativeCash, g1.months[14].cumulativeCash, `month ${i + 1} cumulativeCash`)
  }
  assert.equal(g1.peakCashMonthIndex, 14) // March 2028
  assert.equal(g1.peakCash, g1.cumulativeLoss)
  assert.equal(figures.gate1_stop_loss_eur_k, '€398k')
  assert.equal(figures.gate1_stop_wind_down_rev_eur_k, '€16k')
  assert.equal(figures.gate1_stop_wind_down_cost_eur_k, '€85k')
  assert.equal(figures.gate1_stop_wind_down_net_eur_k, '−€69k')
  assert.equal(figures.gate1_stop_peak_date, 'March 2028')
  assert.equal(figures.gate1_stop_peak_short_date, 'Mar 2028')
  // y1_net_cash_used_eur_k keeps its meaning: Budget's net cash consumed in Year 1.
  assert.equal(figures.y1_net_cash_used_eur_k, '€329k')
})

// #189, #207: the Go/No-go slide's cash curve, its delayed-failure curve and both stop paths, as [month, cumulative cash].
test('the Go/No-go chart: both curves and both stop paths', () => {
  const base = plan()
  const g1 = gate1StopPlan(base)
  const delayed = delayedFailurePlan()
  const at = (path, month) => path.find(([m]) => m === month)[1]
  assert.deepEqual(cashPaths.base[0], [0, 0])
  assert.equal(cashPaths.base.length, 37)
  assert.equal(at(cashPaths.base, 36), base.months[35].cumulativeCash)
  // Stopping at Gate 1 starts from the base curve and runs through its 3-month wind-down to the capped loss.
  assert.deepEqual(cashPaths.gate1Stop[0], [12, base.months[11].cumulativeCash])
  assert.equal(Math.min(...cashPaths.gate1Stop.map(([, c]) => c)), -g1.peakCash)
  assert.equal(cashPaths.gate1Stop.at(-1)[1], -g1.cumulativeLoss)
  assert.equal(cashPaths.gate1Stop.at(-1)[0], 36)
  // The delayed-failure curve splits off at Gate 1 and runs to Gate 2.
  assert.deepEqual(cashPaths.delayed.map(([m]) => m), [12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24])
  assert.ok(at(cashPaths.delayed, 24) < at(cashPaths.base, 24), 'reaches Gate 2 deeper than the base curve')
  // The Gate 2 stop starts from the delayed-failure curve, not the base curve, and ends at the capped loss.
  assert.deepEqual(cashPaths.gate2Stop[0], cashPaths.delayed.at(-1))
  assert.equal(Math.min(...cashPaths.gate2Stop.map(([, c]) => c)), -delayed.peakCash)
  assert.equal(cashPaths.gate2Stop.at(-1)[1], -delayed.cumulativeLoss)
  assert.equal(cashPaths.gate2Stop.at(-1)[0], 36)
})

test('ICE prioritisation scores and bar widths (#190)', () => {
  assert.equal(figures.ice_reminders, '504')
  assert.equal(figures.ice_reminders_bar_pct, '100%')
  assert.equal(figures.ice_court_claim_1, '343')
  assert.equal(figures.ice_court_claim_1_bar_pct, '68%')
  assert.equal(figures.ice_risk_check, '252')
  assert.equal(figures.ice_risk_check_bar_pct, '50%')
  assert.equal(figures.ice_saft, '210')
  assert.equal(figures.ice_saft_bar_pct, '42%')
  assert.equal(figures.ice_accountants, '160')
  assert.equal(figures.ice_accountants_bar_pct, '32%')
  assert.equal(figures.ice_ai_reminders, '144')
  assert.equal(figures.ice_ai_reminders_bar_pct, '29%')
  assert.equal(figures.ice_phase_2, '54')
  assert.equal(figures.ice_phase_2_bar_pct, '11%')
})

// Legal & Compliance's Year-1 time share, quoted on the stakeholders slide notes and two backups (#226).
test('shared Legal & Compliance time in Year 1', pinned({
  legal_days_per_month: '2',
}))

// #233: thresholds and intermediates the deck and report used to type by hand.
test('the 2029 prevention key result, the active-firm window and the late-cash steps', pinned({
  prevention_reduction: '40%',
  prevention_late_days: '30',
  active_firm_window_days: '90',
  late_cash_eur_bn_1dp: '€56.7 bn',
  late_interest_eur_bn: '€0.37 bn',
}))

// #224: the share of the national late-payment problem our Year 3 customers address, an upper bound.
test('the share of late cash and statutory interest our Year 3 customers address', pinned({
  customers_share_of_sociedades: '1.5%',
  customers_late_cash_eur_m: '€850 M',
  customers_interest_saved_eur_m: '€3.2 M',
  customers_interest_saved_share: '0.8%',
}))

// #236: 7 FTE × 45 working weeks = 315 gross person-weeks; 20% buffer = 63; net 252. Now 35% = 88.2 → 88,
// Next 45% = 113.4 → 113, Later takes the balance, 51. Q1 discovery: PM + 1 engineer × 2 weeks = 4.
test('Year 1 capacity in person-weeks', pinned({
  working_weeks: '45',
  capacity_buffer: '20%',
  gross_person_weeks: '315',
  buffer_person_weeks: '63',
  net_person_weeks: '252',
  now_person_weeks: '88',
  next_person_weeks: '113',
  later_person_weeks: '51',
  discovery_person_weeks: '4',
}))

// Review of #219–#236: the 2027 quarterly ramps the funnel backups typed by hand.
test('the 2027 quarterly ramps of active accounting firms', pinned({
  firms_quarterly_y1: '0/10/20/20',
  active_firms_quarterly_y1: '0/10/20/20',
}))

// #236: each initiative sized in person-weeks (team estimates), summed per horizon against the net capacity above.
// Now: discovery 4 + reminders 50 + court claim Ph. 1 30 = 84 of 88. Next: SAF-T 40 + risk check Ph. 1 30 +
// A/B test 15 + accountant portal 25 = 110 of 113. Later: court claim Ph. 2 20 + risk check Ph. 2 25 = 45 of 51.
test('sized initiatives fit each horizon of the Year 1 capacity', pinned({
  size_reminders_person_weeks: '50',
  size_court_claim_1_person_weeks: '30',
  size_saft_import_person_weeks: '40',
  size_risk_check_1_person_weeks: '30',
  size_ab_test_person_weeks: '15',
  size_accountant_portal_person_weeks: '25',
  size_court_claim_2_person_weeks: '20',
  size_risk_check_2_person_weeks: '25',
  now_sized_person_weeks: '84',
  next_sized_person_weeks: '110',
  later_sized_person_weeks: '45',
}))
