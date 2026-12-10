# Market opportunity, budget and business case

The Market Opportunity, Annual Budget / Capacity Plan, Internal Stakeholders and Go / No-go slides, plus their two Q&A backup slides, in `slides/deck.md`. All figures match the €15/month placeholder and 2027–2029 customer targets in `report/strategy.md` and the legal constraints in `docs/adr/0001-self-service-only.md` through `0003-integrate-with-invoicing-tools.md`.

## Book references

The Go / No-go slide and its scenario backup apply Kittlaus and Fricker's business case framework [@kittlaus2022, sec. 3.11.6]^["A decision support and planning approach for comparing the costs and benefits associated with a proposed initiative." (p. 109)].

Because 3-year projections carry high uncertainty, the backup slide elaborates worst, base and best scenarios alongside sensitivity drivers and contingencies [@kittlaus2022, sec. 3.11.6]^["This can be done by looking at different scenarios (e.g. best, median, worst) and analyzing the risks, the sensitivity of the estimates to the risks, and contingencies, i.e. possible actions to mitigate those risks." (p. 109)].

All team assumptions (non-headcount spend, average active customers, churn, and CAC) are stated explicitly alongside sourced figures [@kittlaus2022, sec. 3.11.6]^["A business case is credible when it is complete, balanced with important scenarios elaborated, and with underlying assumptions made explicit and accepted by all stakeholders." (p. 110)].

## Numbers

| Number | Where | Source |
|---|---|---|
| 1,576,606 non-financial enterprises (532,174 *sociedades*; 1,044,432 sole traders), 2024 | Market slide | [INE, *Empresas em Portugal 2024*](https://www.ine.pt/ngt_server/attachfileu.jsp?look_parentBoui=765497748&att_display=n&att_download=y), p. 3 |
| Invoicing tools €3–€3.50/mo; InvoiceXpress alerts €29/mo; eInforma risk report €30 | Market slide | Competitor benchmark backup (Positioning PR) and `docs/research/late-payment-recovery.md` §5 |
| €15/month (€180/year) subscription price | Market, Go/No-go, backups | Placeholder price aligned with `report/strategy.md` (team assumption, not a source) |
| $300k Year 1 team (1 PM $45k, 4 Eng $40k, 1 Arch $60k, 1 QA $35k) ≈ €280k | Budget slide, Go/No-go | Course assignment (`docs/assignment.md`); EUR conversion aligned with `report/strategy.md` |
| €5,000 self-filing threshold without a lawyer; €51 DUC (0.5 UC) | ROI backup | OCC, *Guia Prático: Procedimento de Injunção* (Sep 2024), pp. 16, 20, 28, 47; RCP Tabela II (DL 34/2008) |
| 10.40% statutory commercial interest (2H 2026) + €40 minimum compensation | ROI backup | Aviso n.º 16623/2026/2 (DR 03-07-2026); DL 62/2013 art. 7.º |
| €45k Y1 non-headcount ops; Y2 €420k & Y3 €600k total cost; €60 channel CAC; 80% gross margin | Budget, Go/No-go, backups | Team assumptions, no external source |

## Calculations

- **TAM:** 1,576,606 × €180 = €283,789,080 ≈ **€284 M/year**.
- **SAM (*sociedades* only):** 532,174 × €180 = €95,791,320 ≈ **€96 M/year**.
- **SOM (2029):** 8,000 × €180 = **€1.44 M ARR** (8,000 ÷ 532,174 ≈ **1.5%** of *sociedades*).
- **Base-case cash revenue** (using average active customers per year rather than ending ARR):
  - 2027 (0 → 300, avg ~120): 120 × €180 ≈ **€22k** (Ending ARR: €54k).
  - 2028 (300 → 2,000, avg ~1,150): 1,150 × €180 = **€207k** (Ending ARR: €360k).
  - 2029 (2,000 → 8,000, avg ~5,000): 5,000 × €180 = **€900k** (Ending ARR: €1.44 M).
- **Peak cumulative cash need (Base):** −€303k (Y1) − €213k (Y2) = **−€516k** (≈ €520k).
- **Unit economics:** LTV = €15 × 80% gross margin × 24 months = **€288**; LTV:CAC = €288 ÷ €60 = **4.8×**; CAC payback = €60 ÷ (€15 × 80%) = **5 months**.

## Caveats

- **Paper filing constraint:** Per the OCC *Guia Prático* (pp. 26–27, 48–49), non-lawyers cannot submit *injunção* forms electronically via CITIUS; they must deliver the paper form with the DUC and proof of payment to the local court secretariat. Claims above €5,000 or contested cases (*oposição*) require escalation to a lawyer or *solicitador* and incur higher court fees (RCP Tabela I).
- **Placeholder price sensitivity:** Every TAM/SAM/SOM, ARR, and break-even figure rescales linearly if the group changes the €15/month price.
- **Unverified costs:** Non-headcount Year 1 operating costs (€45k), Year 2–3 scaling costs (€420k, €600k), and accountant-channel CAC (€60) are team estimates to validate during the Porto pilot.
