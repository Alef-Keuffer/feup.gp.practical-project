// The model's inputs. Each value names its source. Change a figure here, never in the deck or the report.
export const inputs = {
  // €/month, billed monthly. ADR-0005: proposed at €15, raised to €19 after the Year 2 and Year 3 cost check.
  price: 19,

  // Paying customers at the end of 2027, 2028 and 2029. The team's targets (Strategy slide).
  targets: [300, 2000, 8000],
  // Average paying customers during each year, as customers ramp. Team estimates (report, market and business case).
  averageCustomers: [120, 1150, 5000],

  // Discovery staffing and initial time box (#124 and #139, D2).
  discoveryWeeks: 2,
  discoveryExtensionWeeks: 1, // maximum recruitment extension (#139, D11)
  discoveryEngineers: 1,
  // Annual effort shares, docs/grilling/2026-12-12-capacity-roadmap-overlap.md. Later gets the balance.
  capacityNow: 0.35,
  capacityNext: 0.45,
  // Year-1 team: people and average cost a year, $. Course assignment (docs/assignment.md, "Annual budget").
  team: {
    productManager: { count: 1, usd: 45000 },
    engineer: { count: 4, usd: 40000 },
    architect: { count: 1, usd: 60000 },
    qa: { count: 1, usd: 35000 },
  },
  eurPerUsd: 0.93, // ~0.93 EUR/USD, the team's rate in the deck's Budget footer; no dated source
  // Year-1 cost lines besides the team, €. Team estimates.
  year1: { cloud: 15000, legalSpecialist: 15000, pilot: 15000 },
  // 2028 and 2029 cost are built from these drivers in `plan()`, model/figures.mjs (grilling record 2026-12-13, decision 4).

  // Unit economics. Common SaaS benchmarks: team assumptions, no source.
  grossMargin: 0.8,
  cac: 60, // € per customer, accountant / invoicing-partner channel target
  paidAdsCac: [150, 300], // € per customer, paid ads
  lifetimeMonths: 24, // conservative average lifetime
  churn: 0.03, // monthly, the target on the Stakeholders slide (< 3%)

  // The best case: faster partner attach, at the same price. Team assumption.
  bestCustomerUplift: 0.25,
  // Sensitivity rows on the scenarios backup. Grilling record 2026-12-13, decision 6. The churn row is the LTV's lifetime.
  highCac: 90, // € per customer
  rejectedPrice: 15, // €/month, the price first proposed (ADR-0005)
  // The satisfaction guarantee: the first `guaranteeMonths` are refunded to `claimRate` of new customers. Decisions 8 and 9.
  guaranteeMonths: 3,
  claimRate: 0.5,

  // Year-1 Go/Kill gate thresholds (Q4 2027). Go/No-go slide; grilling record docs/grilling/2026-12-13-issue-63.md, decision 7.
  gateCustomers: 150,
  gateChargingShare: 0.3,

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
