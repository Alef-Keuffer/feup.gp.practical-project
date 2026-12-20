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
/** −€28 or +€12, with a minus sign, not a hyphen */
export const signedEur = (n) => (n === 0 ? eur(0) : `${n < 0 ? '−' : '+'}${eur(Math.abs(n))}`)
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

/** Smallest whole number of collected late fees covering a year's subscription. */
export const feeBreakEvenCount = (price = inputs.price, fee = inputs.lateFee) => Math.ceil((price * 12) / fee)
/** Annual cash received and net balance against the subscription for `collected` late fees actually paid. */
export const annualFeeBalance = (collected, price = inputs.price, fee = inputs.lateFee) => {
  const received = collected * fee
  const annualPrice = price * 12
  return { collected, received, net: received - annualPrice, coversYear: received >= annualPrice }
}

const feesBreakEven = feeBreakEvenCount()
const feesBelowBreakEven = feesBreakEven - 1
const feeZero = annualFeeBalance(0)
const feePartial = annualFeeBalance(feesBelowBreakEven)
const feeBreakEven = annualFeeBalance(feesBreakEven)
const enterprises = inputs.sociedades + inputs.soleTraders
// TAM and SAM count SMEs outside the consumer sectors. INE has no size-by-sector table, so a large firm in a consumer
// sector is subtracted twice; this errs low by at most inputs.largeFirms (docs/grilling/2026-12-16-tam-audience.md).
const consumerSectors = Object.values(inputs.consumerSectors)
const consumerSociedades = sum(consumerSectors.map((sector) => sector.sociedades))
const consumerSoleTraders = sum(consumerSectors.map((sector) => sector.soleTraders))
const tamFirms = enterprises - consumerSociedades - consumerSoleTraders - inputs.largeFirms
const samFirms = inputs.sociedades - consumerSociedades - inputs.largeFirms
// INE reports every large firm as a sociedade, so none leaves the sole traders.
const tamSoleTraders = inputs.soleTraders - consumerSoleTraders
const tam = tamFirms * priceYear
const sam = samFirms * priceYear
// The SOM as a share of the SAM, as the rubric asks; the unicorn's customers as a share of the TAM, the firms that
// could be customers (docs/grilling/2026-12-16-tam-audience.md, decisions 7 and 11).
const somShareOfSam = inputs.targets[2] / samFirms
const roles = Object.values(inputs.team)
// Year 1 person-weeks (#236): the buffer comes off first, Now and Next round to whole weeks, Later gets the balance.
const grossPersonWeeks = sum(roles.map((role) => role.count)) * inputs.workingWeeks
const netPersonWeeks = Math.round(grossPersonWeeks * (1 - inputs.capacityBuffer))
const nowPersonWeeks = Math.round(netPersonWeeks * inputs.capacityNow)
const nextPersonWeeks = Math.round(netPersonWeeks * inputs.capacityNext)
const discoveryPersonWeeks = (1 + inputs.discoveryEngineers) * inputs.discoveryWeeks
const sized = inputs.initiativePersonWeeks
const sizedPersonWeeks = {
  now: discoveryPersonWeeks + sum(Object.values(sized.now)),
  next: sum(Object.values(sized.next)),
  later: sum(Object.values(sized.later)),
}
const teamUsd = sum(roles.map((role) => role.count * role.usd))
// The plan rounds to €10k: $300k × 0.93 = €279k, taken as €280k.
const teamEur = roundTo(teamUsd * inputs.eurPerUsd, 1e4)
// Years 2 and 3 keep the retained legal specialist and the base cloud.
const fixedOther = inputs.year1.cloud + inputs.year1.legalSpecialist
const pilotAdmin = inputs.year1.pilotAdmin
const variableShare = 1 - inputs.grossMargin

const monthLabel = (monthIndex, style = 'long') =>
  `${new Date(Date.UTC(2027 + Math.floor(monthIndex / 12), monthIndex % 12)).toLocaleString('en-US', { month: style, timeZone: 'UTC' })} ${2027 + Math.floor(monthIndex / 12)}`

/**
 * Computes peak cumulative cash deficit and its month index from a monthly net cash flow series,
 * starting from an opening balance of zero (D8, #137). Returns `{ peakCash: 0, peakMonthIndex: null }`
 * when cumulative cash never goes negative.
 */
export function peakDeficit(monthlyNets) {
  let cash = 0
  let peakCash = 0
  let peakMonthIndex = null
  for (let i = 0; i < monthlyNets.length; i++) {
    cash += monthlyNets[i]
    if (-cash > peakCash) {
      peakCash = -cash
      peakMonthIndex = i
    }
  }
  return { peakCash, peakMonthIndex }
}

/**
 * Shared support capacity for a month's active customers (D18, D28, D29).
 * Rounds required FTE upwards to 0.5 FTE increments and charges only required cost above the 10% revenue allowance.
 */
export function supportCapacity(activeCustomers, monthlyRevenue, opts = inputs.support) {
  const requiredHours = activeCustomers * opts.contactRate * (opts.minutesPerContact / 60)
  const requiredFte = requiredHours / opts.productiveHoursPerFte
  const fundedFte = requiredFte === 0 ? 0 : Math.ceil((requiredFte - 1e-12) / opts.fteIncrement) * opts.fteIncrement
  const supportCost = fundedFte * (opts.annualCostPerFte / 12)
  const supportAllowance = monthlyRevenue * inputs.variableAllocation.support
  const supportExcess = Math.max(0, supportCost - supportAllowance)
  return { requiredHours, requiredFte, fundedFte, supportCost, supportAllowance, supportExcess }
}

// The satisfaction guarantee's expected refund cash per covered gross addition (D21).
const guaranteeCost = (price, claimRate = inputs.claimRate) => claimRate * inputs.guaranteeMonths * price

/**
 * Evaluates the D12 Porto pilot offer-to-payment gate.
 * Requires at least `pilotMinOffers` (40) completed offers before deciding:
 * >= 25% continue validation; >= 10% and < 25% investigate; < 10% reconsider.
 */
export function evaluatePilotOfferGate(paidCount, offerCount = inputs.funnel.pilotMinOffers) {
  if (offerCount < inputs.funnel.pilotMinOffers) return { status: 'wait', rate: offerCount > 0 ? paidCount / offerCount : 0 }
  const rate = paidCount / offerCount
  if (rate >= inputs.funnel.pilotContinueRate) return { status: 'continue', rate }
  if (rate >= inputs.funnel.pilotInvestigateRate) return { status: 'investigate', rate }
  return { status: 'reconsider', rate }
}

/**
 * Tracks a single customer's subscription, one-time refund eligibility, and gross-acquisition count (D16, D22).
 * A full refund ends the subscription; resubscription is allowed at standard price with no second guarantee
 * and no second gross acquisition counted.
 */
export function customerAccount() {
  let grossAcquisitions = 0
  let active = false
  let guaranteeUsed = false
  let refunded = false
  return {
    firstPayment({ guaranteeEligible = true } = {}) {
      if (grossAcquisitions === 0) grossAcquisitions = 1
      active = true
      refunded = false
      return { grossAcquisitions, active, guaranteeEligible: guaranteeEligible && !guaranteeUsed }
    },
    claimFullRefund() {
      if (!active || guaranteeUsed) return { granted: false, active, guaranteeUsed }
      active = false
      guaranteeUsed = true
      refunded = true
      return { granted: true, active, guaranteeUsed }
    },
    resubscribe() {
      active = true
      refunded = false
      return { grossAcquisitions, active, guaranteeEligible: false }
    },
    state() {
      return { grossAcquisitions, active, guaranteeUsed, refunded }
    },
  }
}

/**
 * Expected commission per platform-acquired customer over the commission window, adjusted for churn (#155, D11, D14,
 * D19): the customer pays in its first month, then survives each later month at `1 − churn`. Under the guarantee,
 * the `claimRate` refunded customers earn nothing. At churn 0 with no refunds it is one customer's full year.
 */
export function expectedCommission({
  rate = inputs.invoicingCommission.rate,
  price = inputs.price,
  churn = inputs.churn,
  covered = false,
  claimRate = inputs.claimRate,
} = {}) {
  const survival = sum(Array.from({ length: inputs.invoicingCommission.months }, (_, a) => (1 - churn) ** a))
  return rate * price * (covered ? 1 - claimRate : 1) * survival
}

/**
 * Monthly commission on platform-acquired cohorts (#157; #155 D11, D12, D14, D19). Each month, call `month` with the
 * month's platform first payments, its churn rate and whether the guarantee covers the cohort. It returns:
 * - `payout`: cash owed this month. A covered cohort's first `guaranteeMonths` months are held and paid together the
 *   month after the refund window, as in `partnerCommission`.
 * - `committed`: the new cohort's expected first-year commission at this month's churn, the acquisition commitment.
 * `tail(churn)` is what open cohorts still owe after the last month, at that churn. Over a run at constant churn,
 * committed = payouts + tail, so commission is counted once in cash and once, separately, as acquisition cost.
 */
function commissionLedger({ rate, price, claimRate }) {
  const window = inputs.invoicingCommission.months
  const hold = inputs.guaranteeMonths
  let cohorts = []
  return {
    month(platformGross, churn, covered) {
      for (const c of cohorts) {
        c.age++
        c.survivors *= 1 - churn
      }
      const survivors = platformGross * (covered ? 1 - claimRate : 1)
      cohorts.push({ age: 0, survivors, covered, held: 0 })
      let payout = 0
      for (const c of cohorts) {
        const due = c.survivors * rate * price
        if (c.covered && c.age < hold) c.held += due
        else payout += due + (c.covered && c.age === hold ? c.held : 0)
      }
      cohorts = cohorts.filter((c) => c.age < window - 1)
      return { payout, committed: platformGross * expectedCommission({ rate, price, churn, covered, claimRate }) }
    },
    tail(churn) {
      return sum(
        cohorts.map((c) => {
          let owed = c.covered && c.age < hold ? c.held : 0
          for (let age = c.age + 1, s = c.survivors; age < window; age++) {
            s *= 1 - churn
            owed += s * rate * price
          }
          return owed
        }),
      )
    },
  }
}

/**
 * The 36-month customer cohort and cash-flow plan (D8, D17, D21, D22, D31, D32).
 * - Months 1–2 of 2027 have zero paying customers; months 3–12 ramp linearly in monthly net additions, calibrated to
 *   preserve the Year 1 closing target (300) and mid-month average (120). Years 2 and 3 grow linearly to 2,000 and 8,000.
 * - Ordinary monthly churn applies to opening customers not already slated to exit via a full guarantee refund (D22),
 *   so no customer exits twice. Refunds are recognized 3 months after acquisition, including Oct–Dec 2027 cohorts
 *   maturing in Jan–Mar 2028 (D17).
 * - Incremental CAC (€60/gross addition) applies from 2027 onward; €5k pilot admin replaces the old €15k allowance (D31, D32).
 */
export function plan({
  price = inputs.price,
  scale = 1,
  cac = inputs.cac,
  churn = inputs.churn,
  claimRate = inputs.claimRate,
  guarantee = false,
  supportContactRate = inputs.support.contactRate,
  commissionRate = inputs.invoicingCommission.rate,
} = {}) {
  const targets = inputs.targets.map((t) => t * scale)
  const ledger = commissionLedger({ rate: commissionRate, price, claimRate })
  const average = inputs.averageCustomers.map((c) => c * scale)

  // Calibrate months 3–12 net additions: netNew_k = a + d*(k-1) for k=1..10
  // Constraints: sum(netNew) = targets[0] and mid-month average over 12 months = average[0].
  const sumCloseY1 = average[0] * 12 + targets[0] / 2
  const dY1 = (targets[0] / 5 - (2 * sumCloseY1) / 55) / 3
  const aY1 = (targets[0] / 5 - 9 * dY1) / 2

  const closes = []
  let current = 0
  for (let m = 1; m <= 36; m++) {
    if (m <= 2) current = 0
    else if (m <= 12) current += aY1 + dY1 * (m - 3)
    else if (m <= 24) current = targets[0] + (m - 12) * ((targets[1] - targets[0]) / 12)
    else current = targets[1] + (m - 24) * ((targets[2] - targets[1]) / 12)
    closes.push(current)
  }

  const isCovered = (cohortIdx) => cohortIdx >= 0 && (guarantee ? true : cohortIdx < 12)
  const grossByMonth = []
  const months = []
  let cash = 0

  for (let i = 0; i < 36; i++) {
    const year = Math.floor(i / 12)
    const open = i === 0 ? 0 : closes[i - 1]
    const close = closes[i]
    const active = (open + close) / 2
    const refundCohort = i - inputs.guaranteeMonths
    const refunds = isCovered(refundCohort) ? grossByMonth[refundCohort] * claimRate : 0

    let pendingRefund = 0
    for (let k = 1; k <= inputs.guaranteeMonths; k++) {
      const idx = i - k
      if (isCovered(idx)) pendingRefund += grossByMonth[idx] * claimRate
    }
    const churnEligible = Math.max(0, open - pendingRefund)
    const churned = churnEligible * churn
    const gross = close - open + churned + refunds
    grossByMonth.push(gross)

    const revenue = active * price
    const fixed = (teamEur + fixedOther + (year === 0 ? pilotAdmin : 0)) / 12
    const variable = revenue * variableShare
    const sup = supportCapacity(active, revenue, { ...inputs.support, contactRate: supportContactRate })
    const acquisition = gross * cac
    const refundCash = refunds * inputs.guaranteeMonths * price
    // Platform-acquired first payments only (#157); commission adds to CAC, with no assumed savings (D12).
    const platformGross = gross * inputs.funnel.mix[year].invoicing
    const { payout: commission, committed: commissionCommitted } = ledger.month(platformGross, churn, isCovered(i))
    const cost = fixed + variable + sup.supportExcess + acquisition + refundCash + commission
    const net = revenue - cost
    cash += net

    months.push({
      month: i + 1,
      year: 2027 + year,
      open,
      close,
      active,
      gross,
      platformGross,
      commission,
      commissionCommitted,
      churned,
      refunds,
      pendingRefund,
      revenue,
      fixed,
      variable,
      supportFundedFte: sup.fundedFte,
      supportCost: sup.supportCost,
      supportAllowance: sup.supportAllowance,
      supportExcess: sup.supportExcess,
      acquisition,
      refundCash,
      cost,
      net,
      cumulativeCash: cash,
    })
  }

  const byYear = (field) => [0, 1, 2].map((y) => sum(months.slice(y * 12, (y + 1) * 12).map((m) => m[field])))
  const opening = [0, targets[0], targets[1]]
  const netNew = targets.map((t, i) => t - opening[i])
  const revenue = byYear('revenue')
  const fixed = byYear('fixed')
  const variable = byYear('variable')
  const supportCost = byYear('supportCost')
  const supportAllowance = byYear('supportAllowance')
  const supportExcess = byYear('supportExcess')
  const churned = byYear('churned')
  const refunds = byYear('refunds')
  const losses = churned.map((c, i) => c + refunds[i])
  const newCustomers = byYear('gross')
  const acquisition = byYear('acquisition')
  const refundCash = byYear('refundCash')
  const commission = byYear('commission')
  const commissionCommitted = byYear('commissionCommitted')
  // Acquisition cost for the growth decision (D19): CAC plus expected commission, not cash, so never added to `costs`.
  const acquisitionCost = acquisition.map((a, y) => a + commissionCommitted[y])
  const costs = byYear('cost')
  const net = byYear('net')
  const cumulativeNet = sum(net)
  const arr = targets.map((t) => t * 12 * price)
  const { peakCash, peakMonthIndex } = peakDeficit(months.map((m) => m.net))
  const peakCashMonthIndex = peakMonthIndex === null ? -1 : peakMonthIndex

  return {
    targets,
    opening,
    average,
    arr,
    revenue,
    netNew,
    churned,
    refunds,
    losses,
    newCustomers,
    fixed,
    variable,
    supportCost,
    supportAllowance,
    supportExcess,
    acquisition,
    refundCash,
    commission,
    commissionCommitted,
    // Payments still owed after December 2029 to cohorts inside their twelve months (D19), disclosed separately.
    commissionTail: ledger.tail(churn),
    acquisitionCost,
    costs,
    net,
    cumulativeNet,
    peakCash,
    peakCashMonthIndex,
    peakCashMonth: peakCashMonthIndex >= 0 ? monthLabel(peakCashMonthIndex) : 'none',
    peakCashMonthShort: peakCashMonthIndex >= 0 ? monthLabel(peakCashMonthIndex, 'short') : 'none',
    months,
  }
}

/**
 * Derives channel volumes, active partner periods, required introductions, acquisition spend, and 2028 downside
 * shortfalls (D4–D6, D14–D16, D23–D25, D33–D34).
 */
export function buildFunnel(basePlan) {
  const { mix, introToOfferRate, offerToPaidRate, accountantQuarterly2027, accountantYearEnd, invoicingLiveByQuarter2028, invoicingDelayedByQuarter2028, invoicingCount2029, downsideAccountantFactor } = inputs.funnel
  const introToPaidRate = introToOfferRate * offerToPaidRate
  const introToRetainedRate = introToPaidRate * (1 - inputs.claimRate)

  // Active accounting firm-months: 2027 uses D23 quarterly counts (0/10/20/20 = 150); 2028–2029 use linear
  // monthly mid-month interpolation between year-end provisional counts (20->100 avg 60 = 720; 100->250 avg 175 = 2,100).
  const firmMonths = [
    sum(accountantQuarterly2027) * 3,
    ((accountantYearEnd[0] + accountantYearEnd[1]) / 2) * 12,
    ((accountantYearEnd[1] + accountantYearEnd[2]) / 2) * 12,
  ]
  const integrationMonths = [
    0,
    sum(invoicingLiveByQuarter2028) * 3,
    invoicingCount2029 * 12,
  ]

  const years = [0, 1, 2].map((y) => {
    const gross = basePlan.newCustomers[y]
    const directGross = gross * mix[y].direct
    const accountantGross = gross * mix[y].accountant
    const invoicingGross = gross * mix[y].invoicing
    const partnerShare = mix[y].accountant + mix[y].invoicing

    // D24: divide gross requirements by intro->offer (75%) and offer->paid (25%) only; refunds are in the cohort model.
    const offersTotal = gross / offerToPaidRate
    const introsTotal = gross / introToPaidRate
    const directLeads = directGross / introToPaidRate
    const accountantIntros = accountantGross / introToPaidRate
    const invoicingIntros = invoicingGross / introToPaidRate

    const accountantIntrosPerFirmMonth = accountantIntros / firmMonths[y]
    const accountantPaidPerFirmMonth = accountantGross / firmMonths[y]
    const invoicingIntrosPerLiveMonth = integrationMonths[y] > 0 ? invoicingIntros / integrationMonths[y] : 0
    const invoicingPaidPerLiveMonth = integrationMonths[y] > 0 ? invoicingGross / integrationMonths[y] : 0

    // D16: report CAC per gross acquisition (€60) and per retained acquisition (excluding full refunds).
    const retainedGross = y === 0 ? gross * (1 - inputs.claimRate) : gross
    const effectiveRetainedCac = basePlan.acquisition[y] / retainedGross

    return {
      year: 2027 + y,
      gross,
      directGross,
      accountantGross,
      invoicingGross,
      partnerShare,
      offersTotal,
      introsTotal,
      directLeads,
      accountantIntros,
      invoicingIntros,
      firmMonths: firmMonths[y],
      accountantYearEnd: accountantYearEnd[y],
      accountantIntrosPerFirmMonth,
      accountantPaidPerFirmMonth,
      integrationMonths: integrationMonths[y],
      invoicingIntrosPerLiveMonth,
      invoicingPaidPerLiveMonth,
      acquisitionSpend: basePlan.acquisition[y],
      effectiveRetainedCac,
    }
  })

  // 2028 Downside cases (D25, D34): remove unavailable integration-months at planned productivity without compression
  // or backfill to other channels; optionally apply the D20 50% accountant productivity shock once.
  const expandQuarterly = (q) => q.flatMap((n) => [n, n, n])
  const liveBase28 = expandQuarterly(invoicingLiveByQuarter2028)
  const liveDelayed28 = expandQuarterly(invoicingDelayedByQuarter2028)
  const invPerLiveMonth28 = years[1].invoicingPaidPerLiveMonth
  const accPerFirmMonth28 = years[1].accountantPaidPerFirmMonth

  const simulate2028Downside = ({ delayIntegrations = false, accountantFactor = 1 } = {}) => {
    const live = delayIntegrations ? liveDelayed28 : liveBase28
    let open = basePlan.targets[0]
    let totalGross = 0
    let lostInvoicing = 0
    let lostAccountant = 0

    for (let k = 0; k < 12; k++) {
      const m = basePlan.months[12 + k]
      const firmsMid = accountantYearEnd[0] + (k + 0.5) * ((accountantYearEnd[1] - accountantYearEnd[0]) / 12)
      const invLoss = (liveBase28[k] - live[k]) * invPerLiveMonth28
      const accLoss = (1 - accountantFactor) * firmsMid * accPerFirmMonth28
      const gross = m.gross - invLoss - accLoss
      const churned = Math.max(0, open - m.pendingRefund) * inputs.churn
      open = open + gross - churned - m.refunds
      totalGross += gross
      lostInvoicing += invLoss
      lostAccountant += accLoss
    }

    const actualInvoicing = years[1].invoicingGross - lostInvoicing
    const actualAccountant = years[1].accountantGross - lostAccountant
    const actualPartnerShare = (actualInvoicing + actualAccountant) / totalGross
    return {
      liveMonths: sum(live),
      unavailableMonths: sum(liveBase28) - sum(live),
      gross: totalGross,
      grossShortfall: years[1].gross - totalGross,
      invoicingGross: actualInvoicing,
      invoicingShortfall: lostInvoicing,
      accountantGross: actualAccountant,
      accountantShortfall: lostAccountant,
      closing: open,
      closingShortfall: basePlan.targets[1] - open,
      partnerShare: actualPartnerShare,
    }
  }

  return {
    introToOfferRate,
    offerToPaidRate,
    introToPaidRate,
    introToRetainedRate,
    years,
    downside2028: {
      integrationDelayOnly: simulate2028Downside({ delayIntegrations: true, accountantFactor: 1 }),
      delayAndAccountantShock: simulate2028Downside({ delayIntegrations: true, accountantFactor: downsideAccountantFactor }),
    },
  }
}

const base = plan()
const funnel = buildFunnel(base)
// The channel CAC at which 2029 nets zero, and that CAC rounded down to €5, where paid growth slows. The Q4 2028
// gate's CAC ceiling is the same slow-growth threshold, so the gate and the contingency rule agree at every commission
// rate (#161: a fixed €75 ceiling would release expansion at a CAC above the €69 break-even with commission).
const breakEvenCac = inputs.cac + base.net[2] / base.newCustomers[2]
const cacSlowdown = Math.floor(breakEvenCac / 5) * 5

/**
 * Evaluates the Q4 2028 expansion gate (issue #141: D19, D38, D39; issue #158: #155 decisions 23, 27).
 * Common criteria — year-end paying customers >= 1,500; trailing 3 months (Oct–Dec 2028): incremental CAC <= the
 * slow-growth threshold (cacSlowdown, €65 at the 15% base commission rate),
 * arithmetic mean monthly churn <= 3% (exact 3% passes the gate while missing the stricter < 3% strategy target),
 * partner/accountant share >= 50%.
 * Distribution — either route passes:
 * - Route A: >= 1 live commercial invoicing partnership whose trailing 3-month throughput supports the forecast.
 * - Route B: trailing 3-month first payments per active accounting firm-month and credible recruitment capacity
 *   support the forecast.
 * All pass -> 'release-expansion'; any miss with credible plan -> 'suspend-and-review';
 * any miss without credible plan -> 'wind-down' (D30).
 */
export function evaluateQ42028Gate({
  yearEndCustomers,
  routeA: { livePartnerships = 0, throughputSupportsForecast = false } = {},
  routeB: { firmProductivitySupportsForecast = false, credibleRecruitmentCapacity = false } = {},
  trailingCac,
  trailingMonthlyChurnRates,
  trailingPartnerShare,
  hasCrediblePlan = true,
}) {
  const meanTrailingChurn = sum(trailingMonthlyChurnRates) / trailingMonthlyChurnRates.length
  const routes = {
    a: livePartnerships >= inputs.gate2028MinLivePartnerships && throughputSupportsForecast,
    b: firmProductivitySupportsForecast && credibleRecruitmentCapacity,
  }
  const checks = {
    customers: yearEndCustomers >= inputs.gate2028Customers,
    distribution: routes.a || routes.b,
    cac: trailingCac <= cacSlowdown,
    churn: meanTrailingChurn <= inputs.gate2028MaxChurn,
    partnerShare: trailingPartnerShare >= inputs.gate2028PartnerShare,
  }
  const failedCriteria = Object.entries(checks)
    .filter(([, ok]) => !ok)
    .map(([name]) => name)
  const allPass = failedCriteria.length === 0
  const decision = allPass ? 'release-expansion' : hasCrediblePlan ? 'suspend-and-review' : 'wind-down'
  return {
    allPass,
    routes,
    checks,
    failedCriteria,
    decision,
    meanTrailingChurn,
    meetsStrictChurnTarget: meanTrailingChurn < inputs.gate2028MaxChurn,
  }
}

/**
 * Q4 2027 partner trigger (#155 decisions 16, 25, 26): fewer than two credible written expressions of interest
 * activates contingency planning, an acquisition reforecast and a review of integration spending before the 2028
 * budget. Credible interest covers technical feasibility and access, contextual promotion, indicative commercial terms,
 * a decision-maker and a pilot timeline; paid distribution still needs a signed commercial agreement.
 */
export const evaluateQ42027PartnerTrigger = (credibleExpressionsOfInterest) => ({
  contingency: credibleExpressionsOfInterest < inputs.gate2027MinPartnerInterest,
})

/**
 * Shared post-gate managed wind-down (months `startIndex`..35): runs `windDownMonths` of continuing service with
 * committed fixed costs, zero acquisition, ordinary churn on customers not slated for a guarantee refund, due
 * 2027-cohort refunds, and any open partner commission; after the wind-down, spend and revenue are zero.
 */
function windDown({
  startIndex,
  open: initialOpen,
  cash: initialCash,
  grossByMonth,
  windDownMonths = inputs.delayedFailure.windDownMonths,
  churnRate,
  ledger,
  price = inputs.price,
}) {
  const activeThroughIndex = startIndex + windDownMonths
  const months = []
  let prevClose = initialOpen
  let cash = initialCash

  for (let i = startIndex; i < 36; i++) {
    const open = prevClose
    const isWindDown = i < activeThroughIndex
    const refundCohort = i - inputs.guaranteeMonths
    const refunds = refundCohort >= 0 && refundCohort < 12 ? grossByMonth[refundCohort] * inputs.claimRate : 0
    let pendingRefund = 0
    for (let k = 1; k <= inputs.guaranteeMonths; k++) {
      const idx = i - k
      if (idx >= 0 && idx < 12) pendingRefund += grossByMonth[idx] * inputs.claimRate
    }
    const churnEligible = Math.max(0, open - pendingRefund)
    const monthChurnRate = isWindDown ? churnRate : 0
    const churned = isWindDown ? churnEligible * monthChurnRate : 0
    const close = isWindDown ? Math.max(0, open - churned - refunds) : 0
    const active = isWindDown ? (open + close) / 2 : 0
    const revenue = active * price
    const fixed = isWindDown ? (teamEur + fixedOther) / 12 : 0
    const variable = revenue * variableShare
    const sup = isWindDown ? supportCapacity(active, revenue) : { fundedFte: 0, supportCost: 0, supportAllowance: 0, supportExcess: 0 }
    const acquisition = 0
    const refundCash = refunds * inputs.guaranteeMonths * price
    // Commission still runs on open platform cohorts while they pay; closing ends every subscription.
    const commission = ledger ? ledger.month(0, isWindDown ? monthChurnRate : 1, false).payout : 0
    const cost = fixed + variable + sup.supportExcess + acquisition + refundCash + commission
    const net = revenue - cost
    cash += net
    prevClose = close

    months.push({
      month: i + 1,
      year: 2027 + Math.floor(i / 12),
      open,
      close,
      active,
      direct: 0,
      accountant: 0,
      invoicing: 0,
      gross: 0,
      churnRate: monthChurnRate,
      churned,
      refunds,
      pendingRefund: isWindDown ? pendingRefund : 0,
      cac: 0,
      revenue,
      fixed,
      variable,
      supportFundedFte: sup.fundedFte,
      supportCost: sup.supportCost,
      supportAllowance: sup.supportAllowance,
      supportExcess: sup.supportExcess,
      acquisition,
      refundCash,
      commission,
      commissionCommitted: 0,
      cost,
      net,
      cumulativeCash: cash,
    })
  }
  return months
}

/**
 * Gate 1 stop path (#207): the base plan through December 2027 (month 12), followed by a `windDownMonths` managed
 * wind-down from January 2028 using the same rules as Gate 2 (committed fixed costs continue, zero acquisition,
 * existing customers churn at the base rate, due 2027-cohort refunds are paid, then spend and revenue are zero).
 */
export function gate1StopPlan(
  basePlan = base,
  { windDownMonths = inputs.delayedFailure.windDownMonths } = {},
) {
  const y1Months = basePlan.months.slice(0, 12)
  const postGate = windDown({
    startIndex: 12,
    open: y1Months[11].close,
    cash: y1Months[11].cumulativeCash,
    grossByMonth: y1Months.map((m) => m.gross),
    windDownMonths,
    churnRate: inputs.churn,
  })
  const months = [...y1Months, ...postGate]
  const windDownSlice = months.slice(12, 12 + windDownMonths)
  const windDownRevenue = sum(windDownSlice.map((m) => m.revenue))
  const windDownFixed = sum(windDownSlice.map((m) => m.fixed))
  const windDownCost = sum(windDownSlice.map((m) => m.cost))
  const windDownNet = sum(windDownSlice.map((m) => m.net))
  const { peakCash, peakMonthIndex } = peakDeficit(months.map((m) => m.net))
  const cumulativeLoss = -months[35].cumulativeCash

  return {
    gateCash: y1Months[11].cumulativeCash,
    windDownRevenue,
    windDownFixed,
    windDownCost,
    windDownNet,
    peakCash,
    peakCashMonthIndex: peakMonthIndex === null ? -1 : peakMonthIndex,
    peakCashMonth: peakMonthIndex !== null ? monthLabel(peakMonthIndex) : 'none',
    peakCashMonthShort: peakMonthIndex !== null ? monthLabel(peakMonthIndex, 'short') : 'none',
    cumulativeLoss,
    months,
  }
}

/**
 * Delayed-failure scenario (issue #141: D10, D13, D19, D20, D25, D30, D34, D38, D39).
 * Uses the shared #137 36-month monthly cash-flow model, #140 supportCapacity(), and #132 buildFunnel() capacities:
 * - Year 1 (2027): narrow pass at 150 paying customers and 30% of eligible charging statutory interest (D13, D20).
 * - Year 2 (2028): funnel-derived gross additions with 6-month delay on each integration (3 live months in Q4 2028;
 *   12 unavailable months removed without compression or channel redirection), 50% accountant productivity applied once,
 *   €90 incremental CAC, and 4.2% monthly churn. Lost customers are counted once (refund cohort separated from churn, D22).
 * - Q4 2028 review: evaluates trailing 3-month & year-end gate metrics alongside full-year 2028 results (D38).
 * - Wind-down (D30, D39): without a credible corrective plan, stops discretionary acquisition at Q4 2028 (€0 spend)
 *   and runs 3 months of managed wind-down (Jan–Mar 2029) with committed fixed + continuing service costs, then closes.
 */
export function delayedFailurePlan(
  basePlan = base,
  funnelData = funnel,
  {
    year1ClosingCustomers = inputs.delayedFailure.year1ClosingCustomers,
    cac2028 = inputs.delayedFailure.cac2028,
    churn2028 = inputs.delayedFailure.churn2028,
    accountantFactor = inputs.funnel.downsideAccountantFactor,
    windDownMonths = inputs.delayedFailure.windDownMonths,
    hasCrediblePlan = false,
    commissionRate = inputs.invoicingCommission.rate,
  } = {},
) {
  const ledger = commissionLedger({ rate: commissionRate, price: inputs.price, claimRate: inputs.claimRate })
  const y1Scale = year1ClosingCustomers / inputs.targets[0]
  const y1Target = year1ClosingCustomers
  const y1Avg = inputs.averageCustomers[0] * y1Scale
  const sumCloseY1 = y1Avg * 12 + y1Target / 2
  const dY1 = (y1Target / 5 - (2 * sumCloseY1) / 55) / 3
  const aY1 = (y1Target / 5 - 9 * dY1) / 2

  const liveDelayed28 = inputs.funnel.invoicingDelayedByQuarter2028.flatMap((n) => [n, n, n])
  const invPerLiveMo28 = funnelData.years[1].invoicingPaidPerLiveMonth
  const accPerFirmMo28 = funnelData.years[1].accountantPaidPerFirmMonth
  const directPerMo28 = funnelData.years[1].directGross / 12
  const [firmsStart28, firmsEnd28] = inputs.funnel.accountantYearEnd

  const grossByMonth = []
  const months = []
  let cash = 0
  let prevClose = 0

  // Months 1–24 (2027 narrow pass + 2028 funnel-driven shortfall)
  for (let i = 0; i < 24; i++) {
    const year = Math.floor(i / 12)
    const open = prevClose
    const refundCohort = i - inputs.guaranteeMonths
    const refunds = refundCohort >= 0 && refundCohort < 12 ? grossByMonth[refundCohort] * inputs.claimRate : 0
    let pendingRefund = 0
    for (let k = 1; k <= inputs.guaranteeMonths; k++) {
      const idx = i - k
      if (idx >= 0 && idx < 12) pendingRefund += grossByMonth[idx] * inputs.claimRate
    }
    const churnEligible = Math.max(0, open - pendingRefund)

    let close = 0
    let gross = 0
    let churned = 0
    let direct = 0
    let accountant = 0
    let invoicing = 0
    let cac = inputs.cac
    let churnRate = inputs.churn
    let fixed = 0

    if (year === 0) {
      close = i < 2 ? 0 : open + aY1 + dY1 * (i - 2)
      churnRate = inputs.churn
      cac = inputs.cac
      churned = churnEligible * churnRate
      gross = close - open + churned + refunds
      fixed = (teamEur + fixedOther + pilotAdmin) / 12
    } else {
      const k = i - 12
      const firmsMid = firmsStart28 + (k + 0.5) * ((firmsEnd28 - firmsStart28) / 12)
      churnRate = churn2028
      cac = cac2028
      direct = directPerMo28
      accountant = firmsMid * accPerFirmMo28 * accountantFactor
      invoicing = liveDelayed28[k] * invPerLiveMo28
      gross = direct + accountant + invoicing
      churned = churnEligible * churnRate
      close = Math.max(0, open + gross - churned - refunds)
      fixed = (teamEur + fixedOther) / 12
    }

    grossByMonth.push(gross)
    const active = (open + close) / 2
    const revenue = active * inputs.price
    const variable = revenue * variableShare
    const sup = supportCapacity(active, revenue)
    const acquisition = gross * cac
    const refundCash = refunds * inputs.guaranteeMonths * inputs.price
    const { payout: commission, committed: commissionCommitted } = ledger.month(invoicing, churnRate, i < 12)
    const cost = fixed + variable + sup.supportExcess + acquisition + refundCash + commission
    const net = revenue - cost
    cash += net
    prevClose = close

    months.push({
      month: i + 1,
      year: 2027 + year,
      open,
      close,
      active,
      direct,
      accountant,
      invoicing,
      gross,
      churnRate,
      churned,
      refunds,
      pendingRefund,
      cac,
      revenue,
      fixed,
      variable,
      supportFundedFte: sup.fundedFte,
      supportCost: sup.supportCost,
      supportAllowance: sup.supportAllowance,
      supportExcess: sup.supportExcess,
      acquisition,
      refundCash,
      commission,
      commissionCommitted,
      cost,
      net,
      cumulativeCash: cash,
    })
  }

  // Evaluate Q4 2028 gate on D38 windows (year-end + trailing 3 months) alongside full-year 2028
  const y2Months = months.slice(12, 24)
  const q4Months = months.slice(21, 24)
  const liveIntegrationsEnd2028 = liveDelayed28[11]
  const fullYear2028Gross = sum(y2Months.map((m) => m.gross))
  const fullYear2028Partner = sum(y2Months.map((m) => m.accountant + m.invoicing))
  const fullYear2028PartnerShare = fullYear2028Gross > 0 ? fullYear2028Partner / fullYear2028Gross : 0
  const trailingGross = sum(q4Months.map((m) => m.gross))
  const trailingPartner = sum(q4Months.map((m) => m.accountant + m.invoicing))
  const trailingPartnerShare = trailingGross > 0 ? trailingPartner / trailingGross : 0
  // D19: the growth decision's acquisition cost includes expected commission.
  const trailingCac = trailingGross > 0 ? sum(q4Months.map((m) => m.acquisition + m.commissionCommitted)) / trailingGross : 0
  const trailingMonthlyChurnRates = q4Months.map((m) => m.churnRate)

  const gate2028 = evaluateQ42028Gate({
    yearEndCustomers: months[23].close,
    // Route A: the delayed partnership keeps its planned per-live-month throughput, so it supports its forecast.
    // Route B fails: accountant productivity halves against plan, with no recruitment evidence.
    routeA: { livePartnerships: liveIntegrationsEnd2028, throughputSupportsForecast: true },
    routeB: { firmProductivitySupportsForecast: false, credibleRecruitmentCapacity: false },
    trailingCac,
    trailingMonthlyChurnRates,
    trailingPartnerShare,
    hasCrediblePlan,
  })

  // Months 25–36: managed wind-down (D30) if no credible plan, then closed (€0 spend/revenue)
  months.push(
    ...windDown({
      startIndex: 24,
      open: prevClose,
      cash,
      grossByMonth,
      windDownMonths: gate2028.decision === 'wind-down' ? windDownMonths : 0,
      churnRate: churn2028,
      ledger,
    }),
  )

  const byYear = (field) => [0, 1, 2].map((y) => sum(months.slice(y * 12, (y + 1) * 12).map((m) => m[field])))
  const { peakCash, peakMonthIndex } = peakDeficit(months.map((m) => m.net))
  const windDownSlice = months.slice(24, 24 + windDownMonths)
  const windDownRevenue = sum(windDownSlice.map((m) => m.revenue))
  const windDownFixed = sum(windDownSlice.map((m) => m.fixed))
  const windDownCost = sum(windDownSlice.map((m) => m.cost))
  const windDownNet = sum(windDownSlice.map((m) => m.net))
  const gateCash = months[23].cumulativeCash
  const cumulativeLoss = -months[35].cumulativeCash
  const spendAvoided = basePlan.costs[2] - windDownCost

  return {
    targets: [months[11].close, months[23].close, months[35].close],
    revenue: byYear('revenue'),
    costs: byYear('cost'),
    net: byYear('net'),
    newCustomers: byYear('gross'),
    commission: byYear('commission'),
    direct2028: sum(y2Months.map((m) => m.direct)),
    accountant2028: sum(y2Months.map((m) => m.accountant)),
    invoicing2028: sum(y2Months.map((m) => m.invoicing)),
    liveIntMonths2028: sum(liveDelayed28),
    liveIntegrationsEnd2028,
    fullYear2028PartnerShare,
    trailingPartnerShare,
    trailingCac,
    gate2028,
    gateCash,
    windDownRevenue,
    windDownFixed,
    windDownCost,
    windDownNet,
    peakCash,
    peakCashMonthIndex: peakMonthIndex === null ? -1 : peakMonthIndex,
    peakCashMonth: peakMonthIndex !== null ? monthLabel(peakMonthIndex) : 'none',
    peakCashMonthShort: peakMonthIndex !== null ? monthLabel(peakMonthIndex, 'short') : 'none',
    cumulativeLoss,
    spendAvoided,
    months,
  }
}

const gate1Stop = gate1StopPlan(base)
const delayedFailure = delayedFailurePlan(base, funnel)

/**
 * The Go/No-go chart (#189, #207), as [month, cumulative cash] points; month 0 is the start of 2027, month 12 Gate 1,
 * month 24 Gate 2. `base` is the base plan's 36 months. Stopping at Gate 1 starts from the base curve at month 12 and
 * runs through its 3-month managed wind-down (including Q4-cohort refunds) to the capped loss, then stays there once
 * closed. Failing Gate 2 only happens if 2028 went worse than plan, so `delayed`, the delayed-failure case, splits off
 * at Gate 1 and `gate2Stop` runs from its Gate 2 point through the wind-down to the capped loss, then stays there.
 */
const cashPoint = (m) => [m.month, m.cumulativeCash]
export const cashPaths = {
  base: [[0, 0], ...base.months.map(cashPoint)],
  delayed: delayedFailure.months.slice(11, 24).map(cashPoint),
  gate1Stop: gate1Stop.months.slice(11).map(cashPoint),
  gate2Stop: delayedFailure.months.slice(23).map(cashPoint),
}

/**
 * Full commercial rejection (#159; #155 decisions 18, 21, 22, 24): every invoicing platform declines, so the base plan's
 * platform first payments are removed through December 2029 with no replacement. Direct and accountant first payments,
 * churn, refunds and costs follow the base plan; SAF-T import and any independent integration bring no acquisitions.
 * The lost cohorts are carried forward: customers are built from gross additions, so each lost cohort's survivors stay
 * missing. No platform means no commission.
 */
export function rejectionPlan(basePlan = base) {
  const months = []
  let close = 0
  let cash = 0
  for (const b of basePlan.months) {
    const open = close
    const gross = b.gross - b.platformGross
    const churned = Math.max(0, open - b.pendingRefund) * inputs.churn
    close = open + gross - churned - b.refunds
    const active = (open + close) / 2
    const revenue = active * inputs.price
    const variable = revenue * variableShare
    const sup = supportCapacity(active, revenue)
    const acquisition = gross * inputs.cac
    const cost = b.fixed + variable + sup.supportExcess + acquisition + b.refundCash
    const net = revenue - cost
    cash += net
    months.push({ ...b, open, close, active, gross, platformGross: 0, churned, revenue, variable, supportExcess: sup.supportExcess, acquisition, commission: 0, commissionCommitted: 0, cost, net, cumulativeCash: cash })
  }
  const byYear = (field) => [0, 1, 2].map((y) => sum(months.slice(y * 12, (y + 1) * 12).map((m) => m[field])))
  const net = byYear('net')
  const { peakCash, peakMonthIndex } = peakDeficit(months.map((m) => m.net))
  return {
    targets: [months[11].close, months[23].close, months[35].close],
    lostAcquisitions: [0, 1, 2].map((y) => sum(basePlan.months.slice(y * 12, (y + 1) * 12).map((m) => m.platformGross))),
    newCustomers: byYear('gross'),
    revenue: byYear('revenue'),
    costs: byYear('cost'),
    net,
    cumulativeNet: sum(net),
    peakCash,
    peakCashMonthShort: peakMonthIndex === null ? 'none' : monthLabel(peakMonthIndex, 'short'),
    arr: months[35].close * 12 * inputs.price,
    months,
  }
}

/**
 * What accountant-led recovery would need to replace the rejected platform first payments in the year they were lost
 * (#155 decisions 22, 24, 27). Extra firms refer at the plan's first payments per active firm-month times
 * `productivityFactor`; each extra first payment costs the base CAC, and each extra firm its recruitment cost. Firms
 * recruited for 2028 stay active in 2029, so recruitment is paid for the larger year's extra firms. The capacity is a
 * requirement, not a forecast: it is unproven.
 */
export function recoveryRequirements(rejection = rejectionPlan(), funnelData = funnel, opts = inputs.recovery) {
  const years = [1, 2].map((y) => {
    const acquisitions = rejection.lostAcquisitions[y]
    const firmMonths = acquisitions / (funnelData.years[y].accountantPaidPerFirmMonth * opts.productivityFactor)
    return {
      acquisitions,
      introductions: acquisitions / funnelData.introToPaidRate,
      firmMonths,
      averageFirms: firmMonths / 12,
      plannedAverageFirms: funnelData.years[y].firmMonths / 12,
    }
  })
  const firmsRecruited = Math.ceil(Math.max(...years.map((y) => y.averageFirms)))
  const acquisitions = sum(years.map((y) => y.acquisitions))
  const acquisitionSpend = acquisitions * inputs.cac
  const recruitmentSpend = firmsRecruited * opts.recruitmentCostPerFirm
  const spend = acquisitionSpend + recruitmentSpend
  return { years, firmsRecruited, acquisitions, acquisitionSpend, recruitmentSpend, spend, costPerAcquisition: spend / acquisitions }
}

const rejection = rejectionPlan(base)
const recovery = recoveryRequirements(rejection, funnel)
const best = plan({ scale: 1 + inputs.bestCustomerUplift })
const highChurn = Math.round(1000 / inputs.lifetimeMonths) / 1000 // the LTV's churn, as shown: 4.2%
const sensitivity = {
  highCac: plan({ cac: inputs.highCac }),
  highChurn: plan({ churn: highChurn }),
  rejectedPrice: plan({ price: inputs.rejectedPrice }),
  guaranteeBest: plan({ guarantee: true, claimRate: inputs.claimRateBest }),
  guarantee: plan({ guarantee: true, claimRate: inputs.claimRate }),
  guaranteeAdverse: plan({ guarantee: true, claimRate: inputs.claimRateAdverse }),
  guaranteeStress: plan({ guarantee: true, claimRate: inputs.claimRateStress }),
  highSupport: plan({ supportContactRate: inputs.support.contactRate * inputs.support.highDemandMultiplier }),
}

// Monthly break-even in 2029 on the same 36-month timeline: active customers N where monthly revenue × grossMargin
// covers fixed costs plus acquisition cost of net new customers and churn applied to opening customers
// (N − netNewPerMonth/2). Acquisition cost is CAC plus 2029's platform share of expected commission (#157, D19).
const netNewPerMonth = base.netNew[2] / 12
const commissionExpected = expectedCommission()
const acquisitionCostY3 = inputs.cac + inputs.funnel.mix[2].invoicing * commissionExpected
const breakEven =
  ((teamEur + fixedOther) / 12 + acquisitionCostY3 * netNewPerMonth * (1 - inputs.churn / 2)) /
  (inputs.price * inputs.grossMargin - acquisitionCostY3 * inputs.churn)
const highSupportContactRate = inputs.support.contactRate * inputs.support.highDemandMultiplier
const supportAtY3End = supportCapacity(inputs.targets[2], inputs.targets[2] * inputs.price)
const supportHighAtY3End = supportCapacity(inputs.targets[2], inputs.targets[2] * inputs.price, {
  ...inputs.support,
  contactRate: highSupportContactRate,
})
const supportAllowancePerCustomer = inputs.price * inputs.variableAllocation.support
const supportCostPerContact =
  (inputs.support.annualCostPerFte / 12 / inputs.support.productiveHoursPerFte) * (inputs.support.minutesPerContact / 60)
const supportBreakEvenContactRate = supportAllowancePerCustomer / supportCostPerContact
const supportHoursPerStep = inputs.support.productiveHoursPerFte * inputs.support.fteIncrement
const supportCustomersPerStep = (supportHoursPerStep / (inputs.support.minutesPerContact / 60)) / inputs.support.contactRate
const supportBoundaryCustomers = supportCustomersPerStep * 4 // 2.00 FTE exact boundary (7,200 customers at base)
const breakEvenMonthIndex = base.months.findIndex((m, idx) => idx >= 24 && m.net >= 0) - 24
// The deck says "{{break_even_month}} 2029", so a break-even outside 2029 must not print a month.
if (breakEvenMonthIndex < 0 || breakEvenMonthIndex > 11) throw new Error('The monthly break-even is no longer in 2029: reword the deck and the report')
const breakEvenMonth = new Date(Date.UTC(2029, breakEvenMonthIndex)).toLocaleString('en-US', { month: 'long', timeZone: 'UTC' })

// Commission rate sensitivities (#157; #155 D11): funding need, profitability and acquisition economics at each rate.
const commissionRates = [inputs.invoicingCommission.sensitivityRates[0], inputs.invoicingCommission.rate, inputs.invoicingCommission.sensitivityRates[1]]
const q4_2028 = (p, field) => sum(p.months.slice(33 - 12, 36 - 12).map((m) => m[field]))
const commissionFigures = Object.fromEntries(
  commissionRates.flatMap((rate) => {
    const p = rate === inputs.invoicingCommission.rate ? base : plan({ commissionRate: rate })
    const expected = expectedCommission({ rate })
    const key = `commission_${Math.round(rate * 100)}`
    return [
      [`${key}_rate`, pct(rate)],
      [`${key}_peak_cash_eur_k`, eurK(p.peakCash)],
      [`${key}_peak_cash_month`, p.peakCashMonthShort],
      [`${key}_net_y3_eur_k`, signedEurK(p.net[2])],
      [`${key}_net_total_eur_k`, signedEurK(p.cumulativeNet)],
      [`${key}_paid_eur_k`, eurK(sum(p.commission))],
      [`${key}_tail_eur_k`, eurK(p.commissionTail)],
      [`${key}_expected_eur`, `€${fixed(expected, 2)}`],
      [`${key}_platform_cac_eur`, `€${fixed(inputs.cac + expected, 2)}`],
      [`${key}_acquisition_cost_y3_eur`, eur(Math.round(p.acquisitionCost[2] / p.newCustomers[2]))],
      [`${key}_q4_2028_acquisition_cost_eur`, eur(Math.round((q4_2028(p, 'acquisition') + q4_2028(p, 'commissionCommitted')) / q4_2028(p, 'gross')))],
      [`${key}_break_even_cac_eur`, eur(Math.round(inputs.cac + p.net[2] / p.newCustomers[2]))],
    ]
  }),
)

const lateCash = inputs.sociedadesTurnover * inputs.lateRevenueShare
const lateInterest = (lateCash * inputs.statutoryRate * inputs.averageDaysLate) / 365
// Upper bound: our Year 3 customers counted as average sociedades, though the turnover includes the large firms,
// and the statutory interest falling in proportion to days late, cut from the average to our target.
const customersShare = inputs.targets[2] / inputs.sociedades
const customersInterestSavedShare = customersShare * (1 - inputs.daysLateTarget / inputs.averageDaysLate)

const margin = inputs.price * inputs.grossMargin
const ltv = margin * inputs.lifetimeMonths

// The satisfaction guarantee (D21, D22): the refund, its expected cost per covered gross addition, the CAC it must
// bring the channel CAC below to pay for itself, and its 2027 pilot cohort cost (in-year + Q1 2028 cross-year).
const guaranteeRefund = inputs.guaranteeMonths * inputs.price
const guaranteeMetrics = (claimRate) => {
  const p = claimRate === inputs.claimRate ? base : plan({ claimRate })
  const costPerCustomer = guaranteeCost(inputs.price, claimRate)
  return {
    costPerCustomer,
    cacBreakEven: Math.floor(inputs.cac - costPerCustomer),
    pilotRefundsInYear: p.refundCash[0],
    pilotRefundsCrossYear: p.refundCash[1],
    pilotRefunds: p.refundCash[0] + p.refundCash[1],
  }
}
const guaranteeBest = guaranteeMetrics(inputs.claimRateBest)
const guaranteeBase = guaranteeMetrics(inputs.claimRate)
const guaranteeAdverse = guaranteeMetrics(inputs.claimRateAdverse)
const guaranteeStress = guaranteeMetrics(inputs.claimRateStress)
const pilotRefundsInYear = guaranteeBase.pilotRefundsInYear
const pilotRefundsCrossYear = guaranteeBase.pilotRefundsCrossYear
const pilotRefundsTotal = guaranteeBase.pilotRefunds

// Porto pilot willingness-to-pay & funnel (D12, D16, D24).
const nonRefundRate = 1 - inputs.claimRate
const retainedCac = inputs.cac / nonRefundRate
const introToPaidRate = inputs.introToOfferRate * inputs.pilotContinueConversion
const combinedYield = introToPaidRate * nonRefundRate
const pilotContinuePayments = Math.ceil(inputs.pilotMinOffers * inputs.pilotContinueConversion)
const pilotInvestigatePayments = Math.ceil(inputs.pilotMinOffers * inputs.pilotInvestigateConversion)

/** D12: classify paid conversion within 30 days once at least `pilotMinOffers` completed windows exist. */
export function classifyPaidConversion(paid, offers) {
  if (offers < inputs.pilotMinOffers) return 'insufficient'
  const rate = paid / offers
  if (rate >= inputs.pilotContinueConversion) return 'continue'
  if (rate >= inputs.pilotInvestigateConversion) return 'investigate'
  return 'reconsider'
}

/**
 * D22: a full refund ends the subscription and is separated from ordinary churn; resubscription is allowed at standard
 * price without a second guarantee and without counting a second gross acquisition.
 */
export function trackGuaranteeLifecycle(events) {
  let status = 'none'
  let guaranteeUsed = false
  let guaranteeEligible = false
  let grossAcquisitions = 0
  let refundExits = 0
  let ordinaryChurnExits = 0

  for (const event of events) {
    if (event === 'first_payment') {
      if (grossAcquisitions === 0) {
        grossAcquisitions = 1
        guaranteeEligible = !guaranteeUsed
      }
      status = 'active'
    } else if (event === 'full_refund') {
      if (status !== 'active' || !guaranteeEligible) {
        throw new Error('Full refund is only available once to an active customer eligible for the guarantee')
      }
      status = 'refunded'
      guaranteeUsed = true
      guaranteeEligible = false
      refundExits += 1
    } else if (event === 'ordinary_churn') {
      if (status !== 'active') continue
      status = 'churned'
      guaranteeEligible = false
      ordinaryChurnExits += 1
    } else if (event === 'resubscribe') {
      status = 'active'
      guaranteeEligible = false
    } else {
      throw new Error(`Unknown lifecycle event: ${event}`)
    }
  }

  return { status, guaranteeUsed, guaranteeEligible, grossAcquisitions, refundExits, ordinaryChurnExits }
}

/**
 * Commission owed to an invoicing distribution partner for one customer, month by month (#155, D11, D13, D14).
 * - `introductions`: qualified introductions by platform, `{ partner, daysBeforeFirstPayment }`. The earliest one in
 *   the attribution window before first payment is credited; on a same-day tie, the first listed.
 * - `paidMonths`: months with a subscription payment, counted from first payment (1 = the first payment's month).
 *   Cancellation is a gap; resubscription resumes the original count, so it does not restart the window.
 * - `refundedMonths`: paid months later refunded. They earn nothing.
 * - `guarantee`: the satisfaction guarantee applies, so commission accrued in its months is held and released in the
 *   month after its window closes.
 * An existing subscription connected through a platform earns nothing.
 */
export function partnerCommission({
  introductions = [],
  existingSubscription = false,
  paidMonths = [],
  refundedMonths = [],
  guarantee = false,
  rate = inputs.invoicingCommission.rate,
  price = inputs.price,
}) {
  const { months: window, attributionDays } = inputs.invoicingCommission
  const credited = existingSubscription
    ? undefined
    : introductions
        .filter((i) => i.daysBeforeFirstPayment >= 0 && i.daysBeforeFirstPayment <= attributionDays)
        .reduce((first, i) => (!first || i.daysBeforeFirstPayment > first.daysBeforeFirstPayment ? i : first), undefined)
  const partner = credited?.partner ?? null
  const release = inputs.guaranteeMonths + 1
  const length = guarantee ? Math.max(window, release) : window
  // Cents, so twelve payments sum exactly.
  const perPayment = Math.round(price * rate * 100)
  const accruedCents = Array.from({ length }, (_, i) => {
    const month = i + 1
    const earns = partner && month <= window && paidMonths.includes(month) && !refundedMonths.includes(month)
    return earns ? perPayment : 0
  })
  const held = guarantee ? sum(accruedCents.slice(0, inputs.guaranteeMonths)) : 0
  const months = accruedCents.map((cents, i) => {
    const month = i + 1
    const payoutCents = guarantee && month <= inputs.guaranteeMonths ? 0 : cents + (guarantee && month === release ? held : 0)
    return { month, accrued: cents / 100, payout: payoutCents / 100 }
  })
  return { partner, months, total: sum(accruedCents) / 100 }
}

/** D24: divide gross acquisition requirements by intro-to-offer and offer-to-paid only (apply refunds once in cohort model). */
export function requiredQualifiedIntroductions(grossAcquisitions) {
  return grossAcquisitions / introToPaidRate
}

/** D37: payment-speed route requires >=30 comparable customers, >=30% median improvement, and flat/improved 30-day unpaid rate. */
export function passesPaymentSpeedRoute({ comparableCustomers, medianImprovement, baselineUnpaid30d, postUnpaid30d }) {
  return (
    comparableCustomers >= inputs.speedGateMinCustomers &&
    medianImprovement >= inputs.speedGateImprovement &&
    postUnpaid30d <= baselineUnpaid30d
  )
}

// #162: one customer paying every month of the commission window, at the base rate.
const fullYearMonths = Array.from({ length: inputs.invoicingCommission.months }, (_, i) => i + 1)
const commissionYear = partnerCommission({
  introductions: [{ partner: 'platform', daysBeforeFirstPayment: 0 }],
  paidMonths: fullYearMonths,
}).total

const unicornArr = inputs.unicornValuation / inputs.revenueMultiple
const unicornCustomers = roundTo(unicornArr / priceYear, 1e4)
const unicornShareOfTam = unicornCustomers / tamFirms

// Accountant referral channel throughput (Issue #134; D4–D6, D14, D23–D24, D33).
// 2027 uses the D23 quarterly ramp; 2028–2029 use linear midpoint interpolation between year-end active firm counts.
const activeFirmMonths = [
  sum(inputs.activeFirms2027ByQuarter) * 3,
  ((inputs.activeFirmsYearEnd[0] + inputs.activeFirmsYearEnd[1]) / 2) * 12,
  ((inputs.activeFirmsYearEnd[1] + inputs.activeFirmsYearEnd[2]) / 2) * 12,
]
const acctGross = base.newCustomers.map((n, i) => n * inputs.channelMix.accountant[i])
const acctIntros = acctGross.map((g) => requiredQualifiedIntroductions(g))
const acctPaidPerFirmMonth = acctGross.map((g, i) => g / activeFirmMonths[i])
const acctIntrosPerFirmMonth = acctIntros.map((r, i) => r / activeFirmMonths[i])
const reforecastPaidPerFirmMonthY1 = acctPaidPerFirmMonth[0] * inputs.reforecastSensitivityShare
const reforecastIntrosPerFirmMonthY1 = acctIntrosPerFirmMonth[0] * inputs.reforecastSensitivityShare
const reforecastAcctGrossY1 = acctGross[0] * inputs.reforecastSensitivityShare
const reforecastShortfallY1 = acctGross[0] - reforecastAcctGrossY1

// #138. Compute the example from hypothetical receipts independently of the cash-plan target.
const example = inputs.example
const offers = example.introductions * funnel.introToOfferRate
const paid = offers * funnel.offerToPaidRate
const spend = example.directSpend + example.firmSpend
const retained = paid * (1 - inputs.claimRate)
const direct = inputs.funnel.mix[0].direct * paid
const firms = inputs.funnel.mix[0].accountant * paid
const quarter = base.months.filter(m => m.year === 2028).slice(-3)
const quarterSpend = sum(quarter.map(m => m.acquisition))
const quarterGross = sum(quarter.map(m => m.gross))

export const figures = {
  quarter_spend: eur(quarterSpend),
  quarter_gross: plain(quarterGross),
  quarter_cac: eur(quarterSpend / quarterGross),
  annual_spend: eur(base.acquisition[1]),
  annual_gross: plain(base.newCustomers[1]),
  annual_cac: eur(base.acquisition[1] / base.newCustomers[1]),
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
  retained_parity_cac: eur(inputs.cac * (1 - inputs.claimRate) - guaranteeBase.costPerCustomer),
  price_eur: eur(inputs.price),
  price_euros: euros(inputs.price),
  price: plain(inputs.price),
  price_year_eur: eur(priceYear),
  price_year: plain(priceYear),

  // Market sizing
  enterprises: plain(enterprises),
  sociedades: plain(inputs.sociedades),
  sole_traders: plain(inputs.soleTraders),
  large_firms: plain(inputs.largeFirms),
  ...Object.fromEntries(
    Object.entries(inputs.consumerSectors).flatMap(([code, sector]) => [
      [`${code}_firms`, plain(sector.sociedades + sector.soleTraders)],
      [`${code}_sociedades`, plain(sector.sociedades)],
      [`${code}_sole_traders`, plain(sector.soleTraders)],
    ]),
  ),
  consumer_firms: plain(consumerSociedades + consumerSoleTraders),
  consumer_sociedades: plain(consumerSociedades),
  consumer_sole_traders: plain(consumerSoleTraders),
  tam_firms: plain(tamFirms),
  sam_firms: plain(samFirms),
  tam_sole_traders: plain(tamSoleTraders),
  medium_firm_people: plain(inputs.mediumFirmPeople),
  large_firm_people: plain(inputs.largeFirmPeople),
  sme_max_people: plain(inputs.largeFirmPeople - 1),
  // The most the double subtraction of large firms in consumer sectors understates TAM and SAM by, a year.
  double_count_eur_m: eurM(inputs.largeFirms * priceYear),
  tam_eur_m: eurM(tam, 0),
  sam_eur_m: eurM(sam, 0),
  // q × SAM is the SAM's share that sells to businesses on payment terms; per 10 points of q:
  sam_per_10pts_eur_m: eurM(sam / 10, 1),
  // The Market slide's bars at true scale, each a share of the TAM bar's length.
  sam_bar_pct: pct(sam / tam, 2),
  som_bar_pct: pct(base.arr[2] / tam, 2),
  target_y3_share: pct(somShareOfSam, 1),
  late_fee_eur: eur(inputs.lateFee),
  late_fee: plain(inputs.lateFee),
  late_fee_euros: euros(inputs.lateFee),
  fees_per_year: word(feesBreakEven),
  fees_break_even: plain(feesBreakEven),
  fees_break_even_eur: eur(feeBreakEven.received),
  fees_break_even_net_eur: signedEur(feeBreakEven.net),
  fees_below_break_even: plain(feesBelowBreakEven),
  fees_below_break_even_word: word(feesBelowBreakEven),
  fees_below_break_even_eur: eur(feePartial.received),
  fees_below_break_even_net_eur: signedEur(feePartial.net),
  fees_zero_net_eur: signedEur(feeZero.net),
  late_fee_covers_price: timesBelow(inputs.lateFee / inputs.price),
  never_charge_share: pct(inputs.neverChargeShare),
  ever_charge_share: pct(1 - inputs.neverChargeShare),

  // The injunção court fee (DUC), by claim value
  court_fee_unit_eur: eur(inputs.courtFeeUnit),
  court_fee_unit_euros: euros(inputs.courtFeeUnit),
  duc_fee_low_eur: eur(inputs.courtFeeUnit * inputs.courtFeeUnits[0]),
  duc_fee_mid_eur: eur(inputs.courtFeeUnit * inputs.courtFeeUnits[1]),
  duc_fee_high_eur: eur(inputs.courtFeeUnit * inputs.courtFeeUnits[2]),
  duc_fee_low_euros: euros(inputs.courtFeeUnit * inputs.courtFeeUnits[0]),
  duc_fee_mid_euros: euros(inputs.courtFeeUnit * inputs.courtFeeUnits[1]),
  duc_fee_high_euros: euros(inputs.courtFeeUnit * inputs.courtFeeUnits[2]),

  // The cost of late payment
  turnover_eur_bn: eurBn(inputs.sociedadesTurnover, 1),
  late_revenue_share: pct(inputs.lateRevenueShare, 2),
  statutory_rate: pct(inputs.statutoryRate, 2),
  days_late: plain(inputs.averageDaysLate),
  days_late_target: plain(inputs.daysLateTarget),
  on_time_share: pct(inputs.onTimeShare, 1),
  late_cash_eur_bn: eurBn(lateCash),
  late_cash_eur_bn_1dp: eurBn(lateCash, 1), // the calculation's step, before late_cash_eur_bn rounds it
  late_interest_eur_bn: eurBn(lateInterest, 2),
  late_interest_eur_m: eurM(roundTo(lateInterest, 1e7), 0),
  customers_share_of_sociedades: pct(customersShare, 1),
  customers_late_cash_eur_m: eurM(roundTo(lateCash * customersShare, 1e7), 0),
  customers_interest_saved_eur_m: eurM(lateInterest * customersInterestSavedShare, 1),
  customers_interest_saved_share: pct(customersInterestSavedShare, 1),

  // Budget
  team_eur_k: eurK(teamEur),
  team_usd_k: usdK(teamUsd),
  pm_usd_k: usdK(inputs.team.productManager.usd),
  engineer_usd_k: usdK(inputs.team.engineer.usd),
  engineers_usd_k: usdK(inputs.team.engineer.count * inputs.team.engineer.usd),
  architect_usd_k: usdK(inputs.team.architect.usd),
  qa_usd_k: usdK(inputs.team.qa.usd),
  engineers: plain(inputs.team.engineer.count),
  discovery_engineers_word: word(inputs.discoveryEngineers),
  capacity_now: pct(inputs.capacityNow),
  capacity_next: pct(inputs.capacityNext),
  capacity_later: pct(1 - inputs.capacityNow - inputs.capacityNext),
  team_size: plain(sum(roles.map((role) => role.count))),
  working_weeks: plain(inputs.workingWeeks),
  capacity_buffer: pct(inputs.capacityBuffer),
  gross_person_weeks: plain(grossPersonWeeks),
  buffer_person_weeks: plain(grossPersonWeeks - netPersonWeeks),
  net_person_weeks: plain(netPersonWeeks),
  now_person_weeks: plain(nowPersonWeeks),
  next_person_weeks: plain(nextPersonWeeks),
  later_person_weeks: plain(netPersonWeeks - nowPersonWeeks - nextPersonWeeks),
  discovery_person_weeks: plain(discoveryPersonWeeks),
  size_reminders_person_weeks: plain(sized.now.reminders),
  size_court_claim_1_person_weeks: plain(sized.now.courtClaim1),
  size_saft_import_person_weeks: plain(sized.next.saftImport),
  size_risk_check_1_person_weeks: plain(sized.next.riskCheck1),
  size_ab_test_person_weeks: plain(sized.next.abTest),
  size_accountant_portal_person_weeks: plain(sized.next.accountantPortal),
  size_court_claim_2_person_weeks: plain(sized.later.courtClaim2),
  size_risk_check_2_person_weeks: plain(sized.later.riskCheck2),
  now_sized_person_weeks: plain(sizedPersonWeeks.now),
  next_sized_person_weeks: plain(sizedPersonWeeks.next),
  later_sized_person_weeks: plain(sizedPersonWeeks.later),
  eur_per_usd: plain(inputs.eurPerUsd),
  cloud_eur_k: eurK(inputs.year1.cloud),
  legal_specialist_eur_k: eurK(inputs.year1.legalSpecialist),
  legal_days_per_month: plain(inputs.legalDaysPerMonth),
  pilot_admin_eur_k: eurK(pilotAdmin),
  fixed_y1_eur_k: eurK(base.fixed[0]),
  fixed_y2_eur_k: eurK(base.fixed[1]),
  fixed_y3_eur_k: eurK(base.fixed[2]),
  year1_other_eur_k: eurK(base.costs[0] - teamEur),
  // The Budget invoice's last line: every cost that grows with customers (variable ops, excess support, acquisition,
  // refunds, commission). One line holds all the fractional euros, so the rounded lines add up to the rounded total.
  y1_customer_costs_eur_k: eurK(base.costs[0] - base.fixed[0]),
  y1_team_share: pct(teamEur / base.costs[0]),
  y1_net_cash_used_eur_k: eurK(-base.net[0]),
  variable_y1_eur_k: eurK(base.variable[0], 1),
  support_excess_y1_eur_k: eurK(base.supportExcess[0], 1),
  support_excess_y2_eur_k: eurK(base.supportExcess[1], 1),
  support_excess_y3_eur_k: eurK(base.supportExcess[2]),
  hosting_allowance_share: pct(inputs.variableAllocation.hosting),
  apis_allowance_share: pct(inputs.variableAllocation.apis),
  support_allowance_share: pct(inputs.variableAllocation.support),
  support_fte_step: plain(inputs.support.fteIncrement),
  support_fte_y3_end: plain(supportAtY3End.fundedFte),
  // Operating capacity and support workload (D18, D28, D29, #140)
  support_contact_rate: pct(inputs.support.contactRate),
  support_high_contact_rate: pct(highSupportContactRate),
  support_high_multiplier: times(inputs.support.highDemandMultiplier),
  support_minutes_per_contact: plain(inputs.support.minutesPerContact),
  support_hours_per_fte: plain(inputs.support.productiveHoursPerFte),
  support_fte_annual_eur: eur(inputs.support.annualCostPerFte),
  support_fte_annual_eur_k: eurK(inputs.support.annualCostPerFte),
  support_fte_step_eur_k: eurK(inputs.support.annualCostPerFte * inputs.support.fteIncrement, 1),
  support_fte_step_monthly_eur: eur(Math.round((inputs.support.annualCostPerFte * inputs.support.fteIncrement) / 12)),
  support_hours_per_step: plain(supportHoursPerStep),
  support_customers_per_step: plain(supportCustomersPerStep),
  support_boundary_customers: plain(supportBoundaryCustomers),
  support_allowance_per_customer_eur: `€${fixed(supportAllowancePerCustomer, 2)}`,
  support_breakeven_contact_rate: pct(supportBreakEvenContactRate, 1),
  support_allowance_y2_eur_k: eurK(base.supportAllowance[1]),
  support_allowance_y3_eur_k: eurK(base.supportAllowance[2]),
  support_cost_y2_eur_k: eurK(base.supportCost[1]),
  support_cost_y3_eur_k: eurK(base.supportCost[2]),
  support_high_cost_y3_eur_k: eurK(sensitivity.highSupport.supportCost[2]),
  support_high_excess_y1_eur_k: eurK(sensitivity.highSupport.supportExcess[0], 1),
  support_high_excess_y2_eur_k: eurK(sensitivity.highSupport.supportExcess[1], 1),
  support_high_excess_y3_eur_k: eurK(sensitivity.highSupport.supportExcess[2]),
  support_high_excess_y3_eur: eur(Math.round(sensitivity.highSupport.supportExcess[2])),
  support_peak_allowance_eur_k: eurK(supportAtY3End.supportAllowance, 1),
  support_peak_funded_ftes: fixed(supportAtY3End.supportAllowance / (inputs.support.annualCostPerFte / 12), 1),
  support_peak_contacts: plain(Math.round(inputs.targets[2] * inputs.support.contactRate)),
  support_peak_hours: plain(Math.round(supportAtY3End.requiredHours)),
  support_peak_raw_fte: fixed(supportAtY3End.requiredFte, 2),
  support_peak_cost_eur_k: eurK(supportAtY3End.supportCost, 1),
  support_peak_annual_runrate_eur_k: eurK(supportAtY3End.supportCost * 12, 1),
  support_peak_excess_eur_k: eurK(supportAtY3End.supportExcess),
  support_high_peak_contacts: plain(Math.round(inputs.targets[2] * highSupportContactRate)),
  support_high_peak_hours: plain(Math.round(supportHighAtY3End.requiredHours)),
  support_high_peak_raw_fte: fixed(supportHighAtY3End.requiredFte, 2),
  support_high_peak_funded_fte: fixed(supportHighAtY3End.fundedFte, 1),
  support_high_peak_cost_eur_k: eurK(supportHighAtY3End.supportCost, 1),
  support_high_peak_annual_runrate_eur_k: eurK(supportHighAtY3End.supportCost * 12, 1),
  support_high_peak_excess_eur_k: eurK(supportHighAtY3End.supportExcess),
  high_support_net_y3_eur_k: signedEurK(sensitivity.highSupport.net[2]),
  high_support_net_total_eur_k: signedEurK(sensitivity.highSupport.cumulativeNet),
  high_support_peak_cash_eur_k: eurK(sensitivity.highSupport.peakCash),
  high_support_peak_cash_month: sensitivity.highSupport.peakCashMonthShort,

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
  net_total_eur_k: signedEurK(base.cumulativeNet),
  net_total_abs_eur_k: eurK(Math.abs(base.cumulativeNet)),

  // Customer cohort reconciliation and cost drivers (2027–2029)
  fixed_other_eur_k: eurK(fixedOther),
  variable_cost_share: pct(variableShare),
  churn: pct(inputs.churn),
  variable_y2_eur_k: eurK(base.variable[1]),
  variable_y3_eur_k: eurK(base.variable[2]),
  net_new_y1: plain(base.netNew[0]),
  net_new_y2: plain(base.netNew[1]),
  net_new_y3: plain(base.netNew[2]),
  churned_y1: plain(Math.round(base.churned[0])),
  churned_y2: plain(Math.round(base.churned[1])),
  churned_y3: plain(Math.round(base.churned[2])),
  refunded_y1: plain(Math.round(base.refunds[0])),
  refunded_y2: plain(Math.round(base.refunds[1])),
  refunded_y3: plain(Math.round(base.refunds[2])),
  refunded_y1_cohort_total: plain(Math.round(base.refunds[0] + base.refunds[1])),
  losses_y1: plain(Math.round(base.losses[0])),
  losses_y2: plain(Math.round(base.losses[1])),
  losses_y3: plain(Math.round(base.losses[2])),
  new_customers_y1: plain(Math.round(base.newCustomers[0])),
  new_customers_y2: plain(Math.round(base.newCustomers[1])),
  new_customers_y3: plain(Math.round(base.newCustomers[2])),
  acquisition_y1_eur_k: eurK(base.acquisition[0]),
  acquisition_y1_1dp_eur_k: eurK(base.acquisition[0], 1),
  acquisition_y2_eur_k: eurK(base.acquisition[1]),
  acquisition_y3_eur_k: eurK(base.acquisition[2]),

  // Break-even and peak cash
  peak_cash_eur_k: eurK(base.peakCash),
  peak_cash_month: base.peakCashMonth,
  peak_cash_month_short: base.peakCashMonthShort,
  y3_early_burn_eur_k: eurK(base.peakCash - -(base.net[0] + base.net[1])),
  y3_early_burn_months: `Jan–${base.peakCashMonthShort.split(' ')[0]}`,
  net_new_per_month: plain(netNewPerMonth),
  monthly_break_even: plain(roundTo(breakEven, 10)),
  break_even_month: breakEvenMonth,
  team_break_even: plain(roundTo(teamEur / priceYear, 10)),
  break_even_cac_eur: eur(Math.round(breakEvenCac)),

  // Invoicing partner commission (#157; #155 D11, D12, D19): cash paid, acquisition cost and the post-2029 tail
  commission_y1_eur_k: eurK(base.commission[0]),
  commission_y2_eur_k: eurK(base.commission[1], 1),
  commission_y3_eur_k: eurK(base.commission[2]),
  commission_committed_y3_eur_k: eurK(base.commissionCommitted[2]),
  acquisition_cost_y3_eur_k: eurK(base.acquisitionCost[2]),
  commission_tail_eur_k: eurK(base.commissionTail),
  commission_expected_eur: `€${fixed(commissionExpected, 2)}`,
  ...commissionFigures,
  cac_slowdown_eur: eur(cacSlowdown),

  // Acquisition funnel (issue #132: D4–D6, D12, D14–D16, D23–D25, D33–D34)
  mix_direct_y1: pct(inputs.funnel.mix[0].direct),
  mix_acc_y1: pct(inputs.funnel.mix[0].accountant),
  mix_inv_y1: pct(inputs.funnel.mix[0].invoicing),
  mix_direct_y2: pct(inputs.funnel.mix[1].direct),
  mix_acc_y2: pct(inputs.funnel.mix[1].accountant),
  mix_inv_y2: pct(inputs.funnel.mix[1].invoicing),
  mix_partner_y2: pct(funnel.years[1].partnerShare),
  mix_direct_y3: pct(inputs.funnel.mix[2].direct),
  mix_acc_y3: pct(inputs.funnel.mix[2].accountant),
  mix_inv_y3: pct(inputs.funnel.mix[2].invoicing),
  mix_partner_y3: pct(funnel.years[2].partnerShare),

  gross_direct_y1: plain(Math.round(funnel.years[0].directGross)),
  gross_acc_y1: plain(Math.round(funnel.years[0].accountantGross)),
  gross_inv_y1: plain(Math.round(funnel.years[0].invoicingGross)),
  gross_direct_y2: plain(Math.round(funnel.years[1].directGross)),
  gross_acc_y2: plain(Math.round(funnel.years[1].accountantGross)),
  gross_inv_y2: plain(Math.round(funnel.years[1].invoicingGross)),
  gross_direct_y3: plain(Math.round(funnel.years[2].directGross)),
  gross_acc_y3: plain(Math.round(funnel.years[2].accountantGross)),
  gross_inv_y3: plain(Math.round(funnel.years[2].invoicingGross)),

  intro_to_offer_rate: pct(funnel.introToOfferRate),
  offer_to_paid_rate: pct(funnel.offerToPaidRate),
  intro_to_paid_rate: pct(funnel.introToPaidRate, 2),
  intro_to_retained_rate: pct(funnel.introToRetainedRate, 2),
  pilot_min_offers: plain(inputs.funnel.pilotMinOffers),
  pilot_investigate_rate: pct(inputs.funnel.pilotInvestigateRate),

  offers_y1: plain(Math.round(funnel.years[0].offersTotal)),
  offers_y2: plain(Math.round(funnel.years[1].offersTotal)),
  offers_y3: plain(Math.round(funnel.years[2].offersTotal)),
  leads_total_y1: plain(Math.round(funnel.years[0].introsTotal)),
  leads_total_y2: plain(Math.round(funnel.years[1].introsTotal)),
  leads_total_y3: plain(Math.round(funnel.years[2].introsTotal)),
  leads_direct_y1: plain(Math.round(funnel.years[0].directLeads)),
  leads_direct_y2: plain(Math.round(funnel.years[1].directLeads)),
  leads_direct_y3: plain(Math.round(funnel.years[2].directLeads)),
  intros_acc_y1: plain(Math.round(funnel.years[0].accountantIntros)),
  intros_acc_y2: plain(Math.round(funnel.years[1].accountantIntros)),
  intros_acc_y3: plain(Math.round(funnel.years[2].accountantIntros)),
  intros_inv_y2: plain(Math.round(funnel.years[1].invoicingIntros)),
  intros_inv_y3: plain(Math.round(funnel.years[2].invoicingIntros)),

  firms_y1: plain(inputs.funnel.accountantYearEnd[0]),
  firms_y2: plain(inputs.funnel.accountantYearEnd[1]),
  firms_y3: plain(inputs.funnel.accountantYearEnd[2]),
  firms_quarterly_y1: inputs.funnel.accountantQuarterly2027.join('/'),
  firm_months_y1: plain(funnel.years[0].firmMonths),
  firm_months_y2: plain(funnel.years[1].firmMonths),
  firm_months_y3: plain(funnel.years[2].firmMonths),
  acc_intros_per_firm_mo_y1: fixed(funnel.years[0].accountantIntrosPerFirmMonth, 1),
  acc_intros_per_firm_mo_y2: fixed(funnel.years[1].accountantIntrosPerFirmMonth, 1),
  acc_intros_per_firm_mo_y3: fixed(funnel.years[2].accountantIntrosPerFirmMonth, 1),
  acc_paid_per_firm_mo_y1: fixed(funnel.years[0].accountantPaidPerFirmMonth, 1),
  acc_paid_per_firm_mo_y2: fixed(funnel.years[1].accountantPaidPerFirmMonth, 1),
  acc_paid_per_firm_mo_y3: fixed(funnel.years[2].accountantPaidPerFirmMonth, 1),

  inv_months_y2: plain(funnel.years[1].integrationMonths),
  inv_months_y3: plain(funnel.years[2].integrationMonths),
  inv_intros_per_mo_y2: plain(Math.round(funnel.years[1].invoicingIntrosPerLiveMonth)),
  inv_intros_per_mo_y3: plain(Math.round(funnel.years[2].invoicingIntrosPerLiveMonth)),
  inv_paid_per_mo_y2: plain(Math.round(funnel.years[1].invoicingPaidPerLiveMonth)),
  inv_paid_per_mo_y3: plain(Math.round(funnel.years[2].invoicingPaidPerLiveMonth)),

  cac_retained_y1_eur: `€${fixed(funnel.years[0].effectiveRetainedCac, 0)}`,

  // 2028 downside (D25, D34: no compression, no backfill)
  delay_inv_months_y2: plain(funnel.downside2028.integrationDelayOnly.liveMonths),
  delay_inv_unavail_months_y2: plain(funnel.downside2028.integrationDelayOnly.unavailableMonths),
  delay_inv_gross_y2: plain(Math.round(funnel.downside2028.integrationDelayOnly.invoicingGross)),
  delay_gross_shortfall_y2: plain(Math.round(funnel.downside2028.integrationDelayOnly.grossShortfall)),
  delay_close_y2: plain(Math.round(funnel.downside2028.integrationDelayOnly.closing)),
  delay_close_shortfall_y2: plain(Math.round(funnel.downside2028.integrationDelayOnly.closingShortfall)),
  delay_partner_share_y2: pct(funnel.downside2028.integrationDelayOnly.partnerShare, 1),

  downside_gross_y2: plain(Math.round(funnel.downside2028.delayAndAccountantShock.gross)),
  downside_gross_shortfall_y2: plain(Math.round(funnel.downside2028.delayAndAccountantShock.grossShortfall)),
  downside_close_y2: plain(Math.round(funnel.downside2028.delayAndAccountantShock.closing)),
  downside_close_shortfall_y2: plain(Math.round(funnel.downside2028.delayAndAccountantShock.closingShortfall)),
  downside_partner_share_y2: pct(funnel.downside2028.delayAndAccountantShock.partnerShare, 1),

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
  cac_payback_target_months: plain(inputs.cacPaybackTargetMonths),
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
  unicorn_share: pct(unicornShareOfTam),

  // Scenarios and sensitivity
  best_uplift: pct(inputs.bestCustomerUplift),
  best_target_y1: plain(best.targets[0]),
  best_target_y2: plain(best.targets[1]),
  best_target_y3: plain(best.targets[2]),
  best_arr_y3_eur_m: eurM(best.arr[2]),
  best_net_y3_eur_k: signedEurK(best.net[2]),
  best_peak_cash_eur_k: eurK(best.peakCash),
  best_peak_cash_month_short: best.peakCashMonthShort,
  high_cac_eur: eur(inputs.highCac),
  high_cac_euros: euros(inputs.highCac),
  high_cac_net_y3_eur_k: signedEurK(sensitivity.highCac.net[2]),
  high_cac_peak_cash_eur_k: eurK(sensitivity.highCac.peakCash),
  high_cac_peak_cash_month: sensitivity.highCac.peakCashMonthShort,
  high_churn: pct(highChurn, 1),
  high_churn_net_y3_eur_k: signedEurK(sensitivity.highChurn.net[2]),
  high_churn_peak_cash_eur_k: eurK(sensitivity.highChurn.peakCash),
  high_churn_peak_cash_month: sensitivity.highChurn.peakCashMonthShort,
  rejected_price_eur: eur(inputs.rejectedPrice),
  rejected_price_euros: euros(inputs.rejectedPrice),
  rejected_price_net_y3_eur_k: signedEurK(sensitivity.rejectedPrice.net[2]),
  rejected_price_peak_cash_eur_k: eurK(sensitivity.rejectedPrice.peakCash),
  rejected_price_peak_cash_month: sensitivity.rejectedPrice.peakCashMonthShort,
  rejected_price_arr_y3_eur_m: eurM(sensitivity.rejectedPrice.arr[2]),
  claim_rate_best: pct(inputs.claimRateBest),
  claim_rate: pct(inputs.claimRate),
  claim_rate_adverse: pct(inputs.claimRateAdverse),
  claim_rate_stress: pct(inputs.claimRateStress),
  refund_best: pct(inputs.refundRates.best),
  refund_adverse: pct(inputs.refundRates.adverse),
  refund_stress: pct(inputs.refundRates.stress),
  guarantee_months: plain(inputs.guaranteeMonths),
  guarantee_refund_eur: eur(guaranteeRefund),
  guarantee_refund_euros: euros(guaranteeRefund),
  guarantee_cost_best_eur: `€${fixed(guaranteeBest.costPerCustomer, 2)}`,
  guarantee_cost_per_customer_eur: `€${fixed(guaranteeBase.costPerCustomer, 2)}`,
  guarantee_cost_adverse_eur: `€${fixed(guaranteeAdverse.costPerCustomer, 2)}`,
  guarantee_cost_stress_eur: `€${fixed(guaranteeStress.costPerCustomer, 2)}`,
  guarantee_cac_best_eur: eur(guaranteeBest.cacBreakEven),
  guarantee_cac_eur: eur(guaranteeBase.cacBreakEven),
  guarantee_cac_adverse_eur: eur(guaranteeAdverse.cacBreakEven),
  guarantee_cac_stress_eur: eur(guaranteeStress.cacBreakEven),
  pilot_refunds_best_eur_k: eurK(guaranteeBest.pilotRefunds, 1),
  pilot_refunds_y1_eur_k: eurK(pilotRefundsInYear, 1),
  pilot_refunds_cross_year_eur_k: eurK(pilotRefundsCrossYear, 1),
  pilot_refunds_eur_k: eurK(pilotRefundsTotal, 1),
  pilot_refunds_adverse_eur_k: eurK(guaranteeAdverse.pilotRefunds, 1),
  pilot_refunds_stress_eur_k: eurK(guaranteeStress.pilotRefunds, 1),
  guarantee_best_net_y3_eur_k: signedEurK(sensitivity.guaranteeBest.net[2]),
  guarantee_best_peak_cash_eur_k: eurK(sensitivity.guaranteeBest.peakCash),
  guarantee_net_y3_eur_k: signedEurK(sensitivity.guarantee.net[2]),
  guarantee_peak_cash_eur_k: eurK(sensitivity.guarantee.peakCash),
  guarantee_peak_cash_month: sensitivity.guarantee.peakCashMonthShort,
  guarantee_adverse_net_y3_eur_k: signedEurK(sensitivity.guaranteeAdverse.net[2]),
  guarantee_adverse_peak_cash_eur_k: eurK(sensitivity.guaranteeAdverse.peakCash),
  guarantee_adverse_peak_cash_month: sensitivity.guaranteeAdverse.peakCashMonthShort,
  guarantee_stress_net_y3_eur_k: signedEurK(sensitivity.guaranteeStress.net[2]),
  guarantee_stress_peak_cash_eur_k: eurK(sensitivity.guaranteeStress.peakCash),
  guarantee_stress_peak_cash_month: sensitivity.guaranteeStress.peakCashMonthShort,

  // Porto pilot willingness-to-pay test & funnel (D3, D12, D15, D16, D24, D35)
  retention_target_6m: pct(inputs.retentionTarget6m),
  first_reminder_share: pct(inputs.firstReminderShare),
  first_reminder_days: plain(inputs.firstReminderDays),
  prevention_reduction: pct(inputs.preventionReduction),
  prevention_late_days: plain(inputs.preventionLateDays),
  risk_check_share_y3: pct(inputs.riskCheckShare2029),
  risk_check_share_y1: pct(inputs.riskCheckShare2029 / 2), // the 2027 target is half of the 2029 key result
  import_history_share: pct(inputs.retentionTarget6m), // customers importing their SAF-T PT history: set at the retention key result
  ab_paid_within_days: plain(inputs.abPaidWithinDays),
  court_claim_paid_within_days: plain(inputs.courtClaimPaidWithinDays),
  pilot_offer_window_days: plain(inputs.pilotOfferWindowDays),
  pilot_continue_conversion: pct(inputs.pilotContinueConversion),
  pilot_investigate_conversion: pct(inputs.pilotInvestigateConversion),
  pilot_continue_payments: plain(pilotContinuePayments),
  pilot_investigate_payments: plain(pilotInvestigatePayments),
  pilot_investigate_max_payments: plain(pilotContinuePayments - 1),
  qualification_overdue_days: plain(inputs.qualificationOverdueDays),
  non_refund_rate: pct(nonRefundRate),
  combined_yield: pct(combinedYield, 4),
  combined_yield_2dp: pct(combinedYield, 2),
  retained_cac_eur: eur(Math.round(retainedCac)),
  commission_year_eur: `€${fixed(commissionYear, 2)}`,
  // #160: the per-customer monthly split during the commission window, at the base rate.
  commission_month_eur: `€${fixed(inputs.price * inputs.invoicingCommission.rate, 2)}`,
  commission_month_kept_eur: `€${fixed(inputs.price * (1 - inputs.invoicingCommission.rate), 2)}`,
  commission_attribution_days: plain(inputs.invoicingCommission.attributionDays),
  retained_cac_exact_eur: `€${fixed(retainedCac, 2)}`,
  outcome_history_months: plain(inputs.outcomeHistoryMonths),
  outcome_post_months: plain(inputs.outcomePostMonths),
  outcome_early_post_months: plain(inputs.outcomeEarlyPostMonths),
  outcome_min_late_invoices: plain(inputs.outcomeMinLateInvoices),

  // Q1 2027 pre-build discovery (D1, D2, D11, D15)
  discovery_owners: plain(inputs.discoveryOwners),
  discovery_owners_word: word(inputs.discoveryOwners),
  discovery_interest_sends: plain(inputs.discoveryInterestSendsMin),
  discovery_interest_sends_word: word(inputs.discoveryInterestSendsMin),
  discovery_interest_share: pct(inputs.discoveryInterestSendsMin / inputs.discoveryOwners),
  discovery_total_sends: plain(inputs.discoveryTotalSendsMin),
  discovery_total_sends_word: word(inputs.discoveryTotalSendsMin),
  discovery_weeks: plain(inputs.discoveryWeeks),
  discovery_weeks_word: word(inputs.discoveryWeeks),
  discovery_extension_weeks: plain(inputs.discoveryExtensionWeeks),
  discovery_extension_weeks_word: word(inputs.discoveryExtensionWeeks),
  discovery_max_weeks: plain(inputs.discoveryWeeks + inputs.discoveryExtensionWeeks),
  discovery_engineers: plain(inputs.discoveryEngineers),
  discovery_remaining_engineers: plain(inputs.team.engineer.count - inputs.discoveryEngineers),
  prospect_overdue_window_days: plain(inputs.prospectOverdueWindowDays),

  // Year-1 Go/Kill gate (Q4 2027) and Q4 2028 stage-gate scenarios (D10, D13, D19, D26, D27, D35, D36, D37)
  gate_customers: plain(inputs.gateCustomers),
  gate_charging_share: pct(inputs.gateChargingShare),
  gate_speed_improvement: pct(inputs.gateSpeedImprovement),
  gate_min_eligible_customers: plain(inputs.gateMinEligibleCustomers),
  gate_min_comparable_customers: plain(inputs.gateMinComparableCustomers),
  gate_historical_months: plain(inputs.gateHistoricalMonths),
  gate_post_adoption_months: plain(inputs.gatePostAdoptionMonths),
  gate_early_post_adoption_months: plain(inputs.gateEarlyPostAdoptionMonths),
  gate_min_late_invoices: plain(inputs.gateMinLateInvoicesPerPeriod),
  gate_unpaid_days: plain(inputs.gateUnpaidSafeguardDays),
  strategy_charging_target: pct(inputs.strategyChargingTarget),
  gate_y2_customers: plain(inputs.gate2028Customers),
  gate_y2_partner_share: pct(inputs.gate2028PartnerShare),
  gate_y2_max_cac_eur: eur(cacSlowdown),
  gate_y2_max_churn: pct(inputs.gate2028MaxChurn),
  gate_y2_min_partnerships: plain(inputs.gate2028MinLivePartnerships),
  gate_y1_min_partner_interest: plain(inputs.gate2027MinPartnerInterest),
  cost_y1_y2_eur_k: eurK(base.costs[0] + base.costs[1]),
  gate1_stop_loss_eur_k: eurK(gate1Stop.peakCash),
  gate1_stop_wind_down_rev_eur_k: eurK(gate1Stop.windDownRevenue),
  gate1_stop_wind_down_cost_eur_k: eurK(gate1Stop.windDownCost),
  gate1_stop_wind_down_net_eur_k: signedEurK(gate1Stop.windDownNet),
  gate1_stop_peak_date: gate1Stop.peakCashMonth,
  gate1_stop_peak_short_date: gate1Stop.peakCashMonthShort,
  stop_y2_base_cash_eur_k: eurK(-(base.net[0] + base.net[1])),
  stop_y2_high_cac_cash_eur_k: eurK(-(sensitivity.highCac.net[0] + sensitivity.highCac.net[1])),

  // Accountant referral channel & funnel throughput (Issue #134)
  direct_share_y1: pct(inputs.channelMix.direct[0]),
  direct_share_y2: pct(inputs.channelMix.direct[1]),
  direct_share_y3: pct(inputs.channelMix.direct[2]),
  acct_share_y1: pct(inputs.channelMix.accountant[0]),
  acct_share_y2: pct(inputs.channelMix.accountant[1]),
  acct_share_y3: pct(inputs.channelMix.accountant[2]),
  invoicing_share_y1: pct(inputs.channelMix.invoicing[0]),
  invoicing_share_y2: pct(inputs.channelMix.invoicing[1]),
  invoicing_share_y3: pct(inputs.channelMix.invoicing[2]),
  active_firms_y1: plain(inputs.activeFirmsYearEnd[0]),
  active_firms_y2: plain(inputs.activeFirmsYearEnd[1]),
  active_firms_y3: plain(inputs.activeFirmsYearEnd[2]),
  active_firm_window_days: plain(inputs.activeFirmWindowDays),
  reforecast_firms: plain(inputs.reforecastFirmThreshold),
  reforecast_firms_word: word(inputs.reforecastFirmThreshold),
  active_firms_quarterly_y1: inputs.activeFirms2027ByQuarter.join('/'),
  active_firm_months_y1: plain(activeFirmMonths[0]),
  active_firm_months_y2: plain(activeFirmMonths[1]),
  active_firm_months_y3: plain(activeFirmMonths[2]),
  acct_gross_y1: plain(Math.round(acctGross[0])),
  acct_gross_y2: plain(Math.round(acctGross[1])),
  acct_gross_y3: plain(Math.round(acctGross[2])),
  acct_intros_y1: plain(Math.round(acctIntros[0])),
  acct_intros_y2: plain(Math.round(acctIntros[1])),
  acct_intros_y3: plain(Math.round(acctIntros[2])),
  acct_paid_per_fm_y1: fixed(acctPaidPerFirmMonth[0], 1),
  acct_paid_per_fm_y2: fixed(acctPaidPerFirmMonth[1], 1),
  acct_paid_per_fm_y3: fixed(acctPaidPerFirmMonth[2], 1),
  acct_intros_per_fm_y1: fixed(acctIntrosPerFirmMonth[0], 1),
  acct_intros_per_fm_y2: fixed(acctIntrosPerFirmMonth[1], 1),
  acct_intros_per_fm_y3: fixed(acctIntrosPerFirmMonth[2], 1),
  reforecast_share: pct(inputs.reforecastSensitivityShare),
  reforecast_paid_per_fm_y1: fixed(reforecastPaidPerFirmMonthY1, 1),
  reforecast_intros_per_fm_y1: fixed(reforecastIntrosPerFirmMonthY1, 1),
  reforecast_acct_gross_y1: plain(Math.round(reforecastAcctGrossY1)),
  reforecast_shortfall_y1: plain(Math.round(reforecastShortfallY1)),

  // The report's worked calculations: unrounded steps and the best case year by year
  tam_eur: eur(tam),
  sam_eur: eur(sam),
  target_y3_share_2dp: pct(somShareOfSam, 2),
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
  best_cost_y1_eur_k: eurK(best.costs[0]),
  best_cost_y2_eur_k: eurK(best.costs[1]),
  best_cost_y3_eur_m: eurM(best.costs[2]),
  best_net_y1_eur_k: signedEurK(best.net[0]),
  best_net_y2_eur_k: signedEurK(best.net[1]),
  best_cash_y2_eur_k: signedEurK(best.net[0] + best.net[1]),
  best_peak_cash_month: best.peakCashMonth,
  best_new_customers_y2: plain(Math.round(best.newCustomers[1])),
  best_new_customers_y3: plain(Math.round(best.newCustomers[2])),
  unicorn_arr_usd_m: `$${plain(unicornArr / 1e6)} M`,
  unicorn_customers_nearest_100: plain(roundTo(unicornArr / priceYear, 100)),
  unicorn_customers: plain(unicornCustomers),
  unicorn_check_arr_eur_m: eurM(unicornCustomers * priceYear, 0),
  unicorn_share_1dp: pct(unicornShareOfTam, 1),

  // Delayed-failure scenario (issue #141: D10, D13, D19, D20, D25, D30, D34, D38, D39)
  df_y1_customers: plain(Math.round(delayedFailure.targets[0])),
  df_y1_revenue_eur_k: eurK(delayedFailure.revenue[0]),
  df_y1_cost_eur_k: eurK(delayedFailure.costs[0]),
  df_y1_net_eur_k: signedEurK(delayedFailure.net[0]),
  df_y1_cash_diff_eur: eur(Math.round(Math.abs(delayedFailure.net[0] - base.net[0]))),
  df_y2_customers: plain(Math.round(delayedFailure.targets[1])),
  df_y2_gross_add: plain(Math.round(delayedFailure.newCustomers[1])),
  df_y2_direct: plain(Math.round(delayedFailure.direct2028)),
  df_y2_accountants: plain(Math.round(delayedFailure.accountant2028)),
  df_y2_integrations: plain(Math.round(delayedFailure.invoicing2028)),
  df_y2_live_integrations: plain(delayedFailure.liveIntegrationsEnd2028),
  df_y2_live_int_months: plain(delayedFailure.liveIntMonths2028),
  df_y2_partner_share_full: pct(delayedFailure.fullYear2028PartnerShare, 1),
  df_y2_partner_share_q4: pct(delayedFailure.trailingPartnerShare, 1),
  df_y2_revenue_eur_k: eurK(delayedFailure.revenue[1]),
  df_y2_cost_eur_k: eurK(delayedFailure.costs[1]),
  df_y2_net_eur_k: signedEurK(delayedFailure.net[1]),
  df_gate_cash_eur_k: eurK(-delayedFailure.gateCash),
  df_gate_cum_net_eur_k: signedEurK(delayedFailure.gateCash),
  df_wind_down_months: plain(inputs.delayedFailure.windDownMonths),
  df_wind_down_rev_eur_k: eurK(delayedFailure.windDownRevenue),
  df_wind_down_fixed_eur_k: eurK(delayedFailure.windDownFixed),
  df_wind_down_cost_eur_k: eurK(delayedFailure.windDownCost),
  df_wind_down_net_eur_k: signedEurK(delayedFailure.windDownNet),
  df_peak_cash_eur_k: eurK(delayedFailure.peakCash),
  df_cum_loss_eur_k: signedEurK(-delayedFailure.cumulativeLoss),
  df_peak_date: delayedFailure.peakCashMonth,
  df_peak_short_date: delayedFailure.peakCashMonthShort,
  df_spend_avoided_eur_k: eurK(delayedFailure.spendAvoided),
  df_int_delay_months: plain(inputs.delayedFailure.integrationDelayMonths),
  df_acct_productivity: pct(inputs.funnel.downsideAccountantFactor),

  // Full commercial rejection and accountant-led recovery requirements (#159; #155 decisions 18, 21, 22, 24)
  rej_lost_y2: plain(Math.round(rejection.lostAcquisitions[1])),
  rej_lost_y3: plain(Math.round(rejection.lostAcquisitions[2])),
  rej_customers_y2: plain(Math.round(rejection.targets[1])),
  rej_customers_y3: plain(Math.round(rejection.targets[2])),
  rej_customer_gap_y3: plain(Math.round(base.targets[2] - rejection.targets[2])),
  rej_net_y3_eur_k: signedEurK(rejection.net[2]),
  rej_net_total_eur_k: signedEurK(rejection.cumulativeNet),
  rej_peak_cash_eur_k: eurK(rejection.peakCash),
  rej_peak_cash_month: rejection.peakCashMonthShort,
  rej_arr_y3_eur_m: eurM(rejection.arr),
  rec_productivity: pct(inputs.recovery.productivityFactor),
  rec_recruit_cost_eur: eur(inputs.recovery.recruitmentCostPerFirm),
  rec_intros_y2: plain(Math.round(recovery.years[0].introductions)),
  rec_intros_y3: plain(Math.round(recovery.years[1].introductions)),
  rec_firms_y2: plain(Math.round(recovery.years[0].averageFirms)),
  rec_firms_y3: plain(Math.round(recovery.years[1].averageFirms)),
  rec_planned_firms_y2: plain(Math.round(recovery.years[0].plannedAverageFirms)),
  rec_planned_firms_y3: plain(Math.round(recovery.years[1].plannedAverageFirms)),
  rec_firms_recruited: plain(recovery.firmsRecruited),
  rec_acquisition_spend_eur_k: eurK(recovery.acquisitionSpend),
  rec_recruitment_spend_eur_k: eurK(recovery.recruitmentSpend),
  rec_spend_eur_k: eurK(recovery.spend),
  rec_cost_per_acquisition_eur: eur(Math.round(recovery.costPerAcquisition)),

  // ICE prioritisation (Impact × Confidence × Ease) and bar widths relative to the top score (ICE slide & backup).
  ...(() => {
    const entries = Object.entries(inputs.ice).map(([key, { impact, confidence, ease }]) => [
      key,
      { impact, confidence, ease, score: impact * confidence * ease },
    ])
    const maxScore = Math.max(...entries.map(([, v]) => v.score))
    return Object.fromEntries(
      entries.flatMap(([key, { impact, confidence, ease, score }]) => [
        [`ice_${key}_i`, plain(impact)],
        [`ice_${key}_c`, plain(confidence)],
        [`ice_${key}_e`, plain(ease)],
        [`ice_${key}`, plain(score)],
        [`ice_${key}_bar_pct`, pct(score / maxScore)],
      ]),
    )
  })(),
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

/**
 * Evaluates the Q1 2027 pre-build discovery readout (issue #124, D1 and D11).
 * One real overdue invoice decision per eligible owner; owners send or decline themselves.
 */
export function evaluateDiscoveryGate({ eligibleOwners, sentWithInterest, sentWithoutInterest }) {
  if (eligibleOwners < inputs.discoveryOwners) {
    return { outcome: 'inconclusive', reason: 'insufficient_eligible_owners' }
  }
  if (sentWithInterest >= inputs.discoveryInterestSendsMin) {
    return { outcome: 'advance_recovery', interestRate: sentWithInterest / eligibleOwners }
  }
  const totalSent = sentWithInterest + sentWithoutInterest
  if (totalSent >= inputs.discoveryTotalSendsMin) {
    return { outcome: 'relationship_reminders', totalSendRate: totalSent / eligibleOwners }
  }
  return { outcome: 'investigate_prevention', totalSendRate: totalSent / eligibleOwners }
}

/**
 * Evaluates the Q4 2027 customer-value gate (issue #124, D13, D27, D36 and D37).
 * Requires >= 150 paying customers AND at least one passing value route:
 *  - Interest route: >= 30 eligible paying customers AND >= 30% charging statutory interest at least once.
 *  - Payment-speed route: >= 30 comparable customers AND median days-late improvement >= 30%
 *    AND the 30-day unpaid rate stays flat or improves (postUnpaid30dRate <= preUnpaid30dRate).
 */
export function evaluateQ4Gate({
  payingCustomers,
  eligibleInterestCustomers = 0,
  interestChargingCustomers = 0,
  comparableSpeedCustomers = 0,
  medianSpeedImprovement = 0,
  preUnpaid30dRate = 0,
  postUnpaid30dRate = 0,
}) {
  const floorPassed = payingCustomers >= inputs.gateCustomers

  let interestRoute
  if (eligibleInterestCustomers < inputs.gateMinEligibleCustomers) {
    interestRoute = {
      status: 'inconclusive',
      share: eligibleInterestCustomers > 0 ? interestChargingCustomers / eligibleInterestCustomers : 0,
    }
  } else {
    const share = interestChargingCustomers / eligibleInterestCustomers
    interestRoute = { status: share >= inputs.gateChargingShare ? 'pass' : 'fail', share }
  }

  let speedRoute
  const unpaidSafeguardPassed = postUnpaid30dRate <= preUnpaid30dRate
  if (comparableSpeedCustomers < inputs.gateMinComparableCustomers) {
    speedRoute = {
      status: 'inconclusive',
      medianImprovement: medianSpeedImprovement,
      unpaidSafeguardPassed,
    }
  } else {
    const speedPassed = medianSpeedImprovement >= inputs.gateSpeedImprovement && unpaidSafeguardPassed
    speedRoute = {
      status: speedPassed ? 'pass' : 'fail',
      medianImprovement: medianSpeedImprovement,
      unpaidSafeguardPassed,
    }
  }

  const valuePassed = interestRoute.status === 'pass' || speedRoute.status === 'pass'
  return {
    pass: floorPassed && valuePassed,
    floorPassed,
    valuePassed,
    interestRoute,
    speedRoute,
  }
}
