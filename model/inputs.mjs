// The model's inputs. Each value names its source. Change a figure here, never in the deck or the report.
export const inputs = {
  // €/month, billed monthly. ADR-0005: proposed at €15, raised to €19 after the Year 2 and Year 3 cost check.
  price: 19,

  // Paying customers at the end of 2027, 2028 and 2029. The team's targets (Strategy slide).
  targets: [300, 2000, 8000],
  // Average paying customers during each year, as customers ramp. Team estimates (report, market and business case).
  averageCustomers: [120, 1150, 5000],

  // Annual effort shares, docs/grilling/2026-12-12-capacity-roadmap-overlap.md. Later gets the balance.
  capacityNow: 0.35,
  capacityNext: 0.45,
  // Working weeks a person gives in a year: 52 less about 7 weeks of annual leave and public holidays. Team estimate.
  workingWeeks: 45,
  // Share of capacity held back for bugs, support and unplanned work before the Now/Next/Later split. Team estimate.
  capacityBuffer: 0.2,
  // Year 1 initiatives sized in person-weeks, all roles, by horizon. Team estimates, to refine at each quarterly review.
  initiativePersonWeeks: {
    now: { reminders: 50, courtClaim1: 30 }, // plus Q1 discovery, derived from discoveryEngineers × discoveryWeeks
    next: { saftImport: 40, riskCheck1: 30, abTest: 15, accountantPortal: 25 },
    later: { courtClaim2: 20, riskCheck2: 25 },
  },
  // Year-1 team: people and average cost a year, $. Course assignment (docs/assignment.md, "Annual budget").
  team: {
    productManager: { count: 1, usd: 45000 },
    engineer: { count: 4, usd: 40000 },
    architect: { count: 1, usd: 60000 },
    qa: { count: 1, usd: 35000 },
  },
  eurPerUsd: 0.93, // ~0.93 EUR/USD, the team's rate in the deck's Budget footer; no dated source
  // Year-1 fixed cost lines besides the team, €. Team estimates (D31, D32: €5k non-acquisition pilot admin replaces
  // the old €15k combined pilot allowance; acquisition and refunds are modeled explicitly from 2027 onward).
  year1: { cloud: 15000, legalSpecialist: 15000, pilotAdmin: 5000 },
  // Days a month the shared Legal & Compliance team gives us in Year 1, besides the Q1 sign-off sprint. Team estimate.
  legalDaysPerMonth: 2,
  // 2027–2029 costs and monthly cash flows are built from these drivers in `plan()`, model/figures.mjs (D8, D17, D31).

  // Unit economics. Common SaaS benchmarks: team assumptions, no source.
  grossMargin: 0.8,
  // 20% variable allowance allocation (D28): 5% hosting/infra, 5% external data/APIs, 10% support.
  variableAllocation: { hosting: 0.05, apis: 0.05, support: 0.1 },
  // Shared support capacity model (D18, D29): 0.5 FTE increments rounded upwards; only cost above 10% allowance is charged.
  support: {
    contactRate: 0.1,
    highDemandMultiplier: 2, // D18 higher-demand test: twice the monthly contact frequency
    minutesPerContact: 20,
    productiveHoursPerFte: 120,
    annualCostPerFte: 35000,
    fteIncrement: 0.5,
  },
  // #138 illustrative mature cohort, hypothetical receipts and budgeted staff time.
  example: { introductions: 320, directSpend: 2160, firmSpend: 1440, staff: 900 },
  cac: 60, // € per gross acquisition (incremental CAC target, D16/D31)
  paidAdsCac: [150, 300], // € per customer, paid ads
  lifetimeMonths: 24, // conservative average lifetime
  cacPaybackTargetMonths: 12, // 2028 key result: CAC payback under this; a common SaaS benchmark, team assumption (grilling record 2026-11-30, decision 21)
  churn: 0.03, // monthly, applied to opening customers not exiting via refund (D17, D22)

  // The best case: faster partner attach, at the same price. Team assumption.
  bestCustomerUplift: 0.25,
  // Sensitivity rows on the scenarios backup. Grilling record 2026-12-13, decision 6. The churn row is the LTV's lifetime.
  highCac: 90, // € per customer
  rejectedPrice: 15, // €/month, the price first proposed (ADR-0005)
  // Satisfaction guarantee (D21, D22): 2027 Porto pilot only in base case; one-time full refund of `guaranteeMonths`
  // recognized after 3 months (including year-crossing cohorts). Planning assumptions: 5% best, 15% base, 30% adverse, 50% stress.
  guaranteeMonths: 3,
  claimRateBest: 0.05,
  claimRate: 0.15,
  claimRateAdverse: 0.3,
  claimRateStress: 0.5,
  refundRates: { best: 0.05, base: 0.15, adverse: 0.3, stress: 0.5 },

  // Porto pilot willingness-to-pay test and funnel rules (14 Dec 2026: D3, D12, D15, D16, D24, D35, D37).
  // Planning decisions, not observed results.
  retentionTarget6m: 0.7, // 6-month retention target (Strategy slide, D3)
  // Initiative metric targets on the Success metrics and Roadmap slides (#185): Part D's choices, with their reasons in
  // report/roadmap.md; not observed results.
  firstReminderShare: 0.6, // new customers who send a first reminder within firstReminderDays
  firstReminderDays: 7,
  // 2029 key result: invoices where the recommended action was followed are at least this much less likely to go more
  // than preventionLateDays late. The team's target (grilling records 2026-11-30, decision 20, and 2026-12-13-issue-34).
  preventionReduction: 0.4,
  preventionLateDays: 30,
  riskCheckShare2029: 0.6, // 2029 key result: new sociedade clients risk-checked before the first invoice (Strategy backup)
  abPaidWithinDays: 14, // A/B test of AI vs template reminders: share of invoices paid within this many days
  courtClaimPaidWithinDays: 30, // court claim packs: share paid within this many days
  pilotOfferWindowDays: 30, // D12: measure first payment within 30 days of a qualified offer
  pilotMinOffers: 40, // D12: minimum unique eligible offers with completed windows
  pilotContinueConversion: 0.25, // D12: >= 25% continue validation (also D24 offer-to-paid assumption)
  pilotInvestigateConversion: 0.1, // D12: >= 10% and < 25% investigate; < 10% reconsider proposition
  qualificationOverdueDays: 90, // D15: >= 1 overdue invoice in last 90 days; D16: 90-day attribution window
  introToOfferRate: 0.75, // D24: 75% of qualified introductions reach an offer
  outcomeHistoryMonths: 6, // D35: 6 historical months baseline
  outcomePostMonths: 6, // D35: 6-month post-adoption window
  outcomeEarlyPostMonths: 3, // D35: earliest permitted assessment window
  outcomeMinLateInvoices: 5, // D35: minimum comparable late invoices in each period
  speedGateMinCustomers: 30, // D27/D37: minimum comparable customers for payment-speed route
  speedGateImprovement: 0.3, // D27/D37: >= 30% median customer-level improvement

  // Acquisition funnel planning assumptions (issue #132: D4–D5, D12, D14, D23–D25, D33–D34; not observed results).
  funnel: {
    // Channel shares of unique gross additions for 2027, 2028, 2029 (direct / accounting firms / invoicing integrations).
    mix: [
      { direct: 0.4, accountant: 0.6, invoicing: 0 },
      { direct: 0.3, accountant: 0.45, invoicing: 0.25 },
      { direct: 0.2, accountant: 0.3, invoicing: 0.5 },
    ],
    // Conversion rates (D24): qualified intro -> eligible offer, eligible offer -> first payment (gross acquisition).
    introToOfferRate: 0.75,
    offerToPaidRate: 0.25,
    // Pilot offer-to-payment gate (D12): minimum completed offers and pass/investigate thresholds.
    pilotMinOffers: 40,
    pilotContinueRate: 0.25,
    pilotInvestigateRate: 0.1,
    // Active accounting firms (D23, D33): 2027 quarterly (0/10/20/20 = 150 firm-months); year-end 20, 100, 250.
    accountantQuarterly2027: [0, 10, 20, 20],
    accountantYearEnd: [20, 100, 250],
    // Invoicing integrations (D25): 0 in 2027; 1st live Q2 2028 (9 mo) + 2nd live Q3 2028 (6 mo) = 15 live months;
    // both live all 2029 = 24 live months. Delayed-failure case shifts each by 6 months (3 live months in 2028).
    invoicingLiveByQuarter2028: [0, 1, 2, 2],
    invoicingDelayedByQuarter2028: [0, 0, 0, 1],
    invoicingCount2029: 2,
    // Downside accountant productivity multiplier (D20/D34, applied once without backfilling other channels).
    downsideAccountantFactor: 0.5,
  },

  // Q1 2027 pre-build discovery (issue #124, decisions D1, D2, D11, D15).
  discoveryOwners: 10, // eligible owners observed, one real overdue invoice decision each (D1)
  discoveryInterestSendsMin: 4, // actual sends with interest to advance recovery (D1)
  discoveryTotalSendsMin: 6, // total actual sends to prioritize relationship-friendly reminders when interest < 4 (D1)
  discoveryWeeks: 2, // initial Q1 discovery time box (D2)
  discoveryExtensionWeeks: 1, // max extra recruitment week if < 10 eligible owners observed (D11)
  discoveryEngineers: 1, // engineer paired with the PM during discovery (D2)
  prospectOverdueWindowDays: 90, // overdue-invoice lookback for a qualified pilot prospect (D15)

  // Year-1 Go/Kill gate thresholds (Q4 2027), Year-2 expansion gate (Q4 2028, D19), and Strategy aspiration.
  // Go/No-go slide; grilling record docs/grilling/2026-12-13-issue-63.md, decision 7; issues #124 and #132.
  gateCustomers: 150,
  gateChargingShare: 0.3,
  gateSpeedImprovement: 0.3, // median customer-level reduction in days late (D13, D27)
  gateMinEligibleCustomers: 30, // min distinct paying customers with >= 1 eligible overdue invoice (D36)
  gateMinComparableCustomers: 30, // min comparable customers for the payment-speed route (D27)
  gateHistoricalMonths: 6, // historical baseline window (D26, D35)
  gatePostAdoptionMonths: 6, // standard post-adoption window (D35)
  gateEarlyPostAdoptionMonths: 3, // earliest permitted post-adoption assessment window (D26, D35)
  gateMinLateInvoicesPerPeriod: 5, // min comparable late invoices in each period (D26, D35)
  gateUnpaidSafeguardDays: 30, // overdue invoices still unpaid after N days safeguard (D37)
  strategyChargingTarget: 0.5, // 2027 Strategy aspiration, kept separate from the 30% gate floor (D13)
  gate2028Customers: 1500,
  gate2028PartnerShare: 0.5,
  gate2028MaxChurn: 0.03,
  // Q4 2028 distribution routes (#155 decisions 23, 27; ADR-0008). Route A: live commercial invoicing partnerships, with
  // trailing 3-month throughput supporting the expansion forecast. Route B (accountant-led) has no numeric floor here:
  // observed first payments per active firm-month and credible recruitment capacity must support the forecast.
  gate2028MinLivePartnerships: 1,
  // Q4 2027 partner trigger (#155 decisions 16, 25, 26): fewer credible written expressions of interest activates
  // contingency planning, an acquisition reforecast and a review of integration spending before the 2028 budget.
  gate2027MinPartnerInterest: 2,

  // Delayed-failure scenario assumptions (issue #141: D10, D20, D25, D30, D34, D38, D39; planning assumptions).
  delayedFailure: {
    year1ClosingCustomers: 150, // exact narrow pass of D13 customer floor
    year1ChargingShare: 0.3, // exact narrow pass of D13 interest route
    cac2028: 90, // € incremental CAC in 2028 (D20)
    churn2028: 0.042, // monthly churn in 2028 and wind-down (D20)
    integrationDelayMonths: 6, // 6-month delay on each invoicing integration (D20, D25)
    windDownMonths: 3, // Jan–Mar 2029 managed wind-down after failed Q4 2028 review with no credible plan (D30, D39)
  },

  // Invoicing distribution partner commission (#155, decisions 11, 13 and 14; ADR-0008). Negotiation hypotheses: no
  // platform has accepted them.
  invoicingCommission: {
    rate: 0.15, // D11: base-case share of subscription payments
    sensitivityRates: [0.1, 0.25], // D11: rates tested against the base case
    months: 12, // D11: commission runs for the first twelve months from first payment
    attributionDays: 90, // D13: first qualified introduction in the 90 days before first payment is credited
  },

  // Accountant-led recovery after full commercial rejection (#155 decisions 22, 24, 27; #159). Planning assumptions: the
  // capacity is unproven. Each extra acquisition also costs the base incremental CAC (`cac`), within acquisition limits.
  recovery: {
    // Extra firms refer at this share of the plan's first payments per active firm-month in the same year. Team
    // assumption: 1 means new firms match the planned firms, with no evidence yet (D22: require evidence first).
    productivityFactor: 1,
    // € to recruit, train and activate one extra accounting firm (partner manager time, onboarding). Team assumption,
    // no source; accountant referrals stay unpaid (ADR-0008).
    recruitmentCostPerFirm: 500,
  },

  // Accountant referral channel & throughput assumptions (Issue #134; 14 Dec 2026 decisions D4–D6, D14, D23, D33).
  // Reuses D12/D15/D16/D21/D24 pilot rules above. Planning assumptions only — not observed results; no signed partnerships.
  channelMix: {
    direct: [0.4, 0.3, 0.2], // D4–D5: 2027, 2028, 2029 share of gross additions
    accountant: [0.6, 0.45, 0.3], // D4–D5: 2027, 2028, 2029 share of gross additions
    invoicing: [0, 0.25, 0.5], // D4–D5: 2027, 2028, 2029 share of gross additions
  },
  activeFirmsYearEnd: [20, 100, 250], // D33: provisional year-end active accounting firms (2027–2029)
  activeFirms2027ByQuarter: [0, 10, 20, 20], // D23: Q1/Q2/Q3/Q4 2027 active firms → 150 active firm-months
  activeFirmWindowDays: 90, // an active accounting firm introduced >= 1 qualified prospect in this many trailing days: team decision
  reforecastFirmThreshold: 10, // D23: reforecast productivity once first 10 firms activate
  reforecastSensitivityShare: 0.5, // Illustrative 50%-of-plan productivity check at 10 active firms (not observed data)

  // Firms in Portugal. INE, Empresas em Portugal 2024, p. 3.
  sociedades: 532174,
  soleTraders: 1044432,
  sociedadesTurnover: 551.8e9, // €
  // Large firms (EU SME definition: 250 people or more): INE, SCIE 2024, table 0014061. All of them are sociedades:
  // INE, "Sociedades não financeiras em Portugal 2024", https://www.ine.pt/xurl/doc/765700750.
  largeFirms: 1643,
  // EU SME definition (Recommendation 2003/361/EC), people: a medium firm has 50 or more, a large firm 250 or more.
  mediumFirmPeople: 50,
  largeFirmPeople: 250,
  // Sectors that sell mainly to consumers, firms by legal form: INE, table 0014064, 2024, CAE Rev.3
  // (docs/grilling/2026-12-16-tam-audience.md, decision 3).
  consumerSectors: {
    g47: { sociedades: 52048, soleTraders: 71674 }, // G47 retail trade
    i: { sociedades: 52488, soleTraders: 75534 }, // I accommodation and food
    s96: { sociedades: 9331, soleTraders: 67190 }, // S96 other personal services
  },

  // Late payment. €40 statutory minimum recovery entitlement per overdue B2B invoice (not assured cash): DL 62/2013,
  // art. 7.º. Statutory interest rate: Diário da República, 2H 2026.
  lateFee: 40,
  statutoryRate: 0.104,
  lateRevenueShare: 0.1027, // of revenue received late: Intrum 2026, via DN/Lusa
  averageDaysLate: 23, // Informa D&B 2026
  daysLateTarget: 10, // our 2029 target for average days late on our customers' invoices: team decision, no source
  onTimeShare: 0.202, // of Portuguese companies that pay within terms, second-to-last of 37 countries: Informa D&B / CRIBIS 2026
  // Share of firms that never charge late-payment interest (Iberinform, Jun 2026). Measures interest only, not the €40
  // fee or any fee collection rate.
  neverChargeShare: 0.72,

  // Injunção court fee (DUC). Unit of account (UC), €: Lei 73-A/2025 (OE 2026), art. 242.º, keeps the 2025 value.
  // UCs by claim value (≤ €5,000, €5,000.01–€15,000, > €15,000): RCP, Tabela II. docs/research/late-payment-recovery.md §2.
  courtFeeUnit: 102,
  courtFeeUnits: [0.5, 1, 1.5],
  // Overdue invoices per customer a month: a team assumption about the Ana proto-persona (no source), not an assumption
  // that the €40 fee is charged or collected.
  lateInvoicesPerMonth: 1,

  // Unicorn backup. A $1 B valuation at about 10× revenue: a rule of thumb, no source; $1 ≈ €1.
  unicornValuation: 1e9,
  revenueMultiple: 10,

  // ICE prioritisation scores (Impact, Confidence, Ease, 1–10 each) for 2027 initiatives: team estimates (ICE slide and
  // backup "how we scored the initiatives"; ADR-0006).
  ice: {
    reminders: { impact: 9, confidence: 7, ease: 8 },
    court_claim_1: { impact: 7, confidence: 7, ease: 7 },
    risk_check: { impact: 6, confidence: 6, ease: 7 },
    saft: { impact: 7, confidence: 6, ease: 5 },
    accountants: { impact: 8, confidence: 5, ease: 4 },
    ai_reminders: { impact: 6, confidence: 4, ease: 6 },
    phase_2: { impact: 6, confidence: 3, ease: 3 },
  },
}
