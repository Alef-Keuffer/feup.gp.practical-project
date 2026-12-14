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
  // Cloud and legal estimates plus non-acquisition pilot administration (#138 D32).
  year1: { cloud: 15000, legalSpecialist: 15000, pilot: 5000 },
  // 2028 and 2029 cost are built from these drivers in `plan()`, model/figures.mjs (grilling record 2026-12-13, decision 4).

  // Unit economics. Common SaaS benchmarks: team assumptions, no source.
  grossMargin: 0.8,
  cac: 60, // € per customer, incremental per first payment across channels (#138 D31)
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
  // #138 D21, D24, D12, D16 and D4–5. Shares ordered direct, accountant, integration.
  // #138 D17, D19 and D3. First billing month is one-based.
  launchMonth: 3,
  expansionCustomers: 1500, expansionPartners: 0.5, expansionIntegrations: 1,
  integrationTarget: 2, retentionTarget: 0.7,
  claimRate: 0.15,
  bestClaimRate: 0.05, adverseClaimRate: 0.30, stressClaimRate: 0.50,
  offerRate: 0.75, paymentRate: 0.25, reviewRate: 0.10,
  minimumOffers: 40, paymentDays: 30, attributionDays: 90,
  channelShares: [[0.4, 0.6, 0], [0.3, 0.45, 0.25], [0.2, 0.3, 0.5]],
  // Illustrative mature cohort for #138, hypothetical receipts and time allocation, no pilot data.
  example: { introductions: 320, directSpend: 2160, firmSpend: 1440, staff: 900 },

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
