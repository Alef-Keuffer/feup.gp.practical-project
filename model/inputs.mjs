// The model's inputs. Each value names its source. Change a figure here, never in the deck or the report.
export const inputs = {
  // €/month, billed monthly. ADR-0005: proposed at €15, raised to €19 after the Year 2 and Year 3 cost check.
  price: 19,

  // Paying customers at the end of 2027, 2028 and 2029. The team's targets (Strategy slide).
  targets: [300, 2000, 8000],
  // Average paying customers during each year, as customers ramp. Team estimates (report, market and business case).
  averageCustomers: [120, 1150, 5000],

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
  // 2027–2029 costs and monthly cash flows are built from these drivers in `plan()`, model/figures.mjs (D8, D17, D31).

  // Unit economics. Common SaaS benchmarks: team assumptions, no source.
  grossMargin: 0.8,
  cac: 60, // € per gross acquisition (incremental CAC target, D16/D31)
  paidAdsCac: [150, 300], // € per customer, paid ads
  lifetimeMonths: 24, // conservative average lifetime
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

  // Year-1 Go/Kill gate (Q4 2027) and Year-2 expansion gate (Q4 2028, D19).
  gateCustomers: 150,
  gateChargingShare: 0.3,
  gate2028Customers: 1500,
  gate2028PartnerShare: 0.5,
  gate2028MaxCac: 75,
  gate2028MaxChurn: 0.03,
  gate2028MinIntegrations: 1,

  // Firms in Portugal. INE, Empresas em Portugal 2024, p. 3.
  sociedades: 532174,
  soleTraders: 1044432,
  sociedadesTurnover: 551.8e9, // €

  // Late payment. €40 per late invoice: DL 62/2013, art. 7.º. Rate: Diário da República, 2H 2026.
  lateFee: 40,
  statutoryRate: 0.104,
  lateRevenueShare: 0.1027, // of revenue received late: Intrum 2026, via DN/Lusa
  averageDaysLate: 23, // Informa D&B 2026
  neverChargeShare: 0.72, // of firms never charge late-payment interest: Iberinform, Jun 2026
  // Late invoices per customer a month: Ana's backup, "two or three clients always pay late, so one €40 fee a month is
  // realistic". A team assumption about the persona, no source.
  lateInvoicesPerMonth: 1,

  // Unicorn backup. A $1 B valuation at about 10× revenue: a rule of thumb, no source; $1 ≈ €1.
  unicornValuation: 1e9,
  revenueMultiple: 10,
}
