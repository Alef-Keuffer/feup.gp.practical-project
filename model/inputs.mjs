// The model's inputs. Each value names its source. Change a figure here, never in the deck or the report.
export const inputs = {
  // €/month, billed monthly. Group decision, 10 Dec 2026. ADR-0005 raises it to €19; a later ticket changes it here.
  price: 15,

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
  // Year-1 cost lines besides the team, €. Team estimates.
  year1: { cloud: 15000, legalSpecialist: 15000, pilot: 15000 },
  // Total cost in 2028 and 2029, €. Top-down team estimates; a later ticket rebuilds them from drivers.
  costY2: 420000,
  costY3: 600000,

  // Unit economics. Common SaaS benchmarks: team assumptions, no source.
  grossMargin: 0.8,
  cac: 60, // € per customer, accountant / invoicing-partner channel target
  paidAdsCac: [150, 300], // € per customer, paid ads
  lifetimeMonths: 24, // conservative average lifetime

  // The best case: a higher price and faster partner attach. Team assumptions.
  bestPrice: 20,
  bestCustomerUplift: 0.25,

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

  // Unicorn backup. A $1 B valuation at about 10× revenue: a rule of thumb, no source; $1 ≈ €1.
  unicornValuation: 1e9,
  revenueMultiple: 10,
}
