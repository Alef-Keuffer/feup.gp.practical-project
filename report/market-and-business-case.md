# Market opportunity, budget and business case

The Market Opportunity, Annual Budget / Capacity Plan, Internal Stakeholders and Go/No-go slides, plus their two Q&A backup slides, in `slides/deck.md`. All figures match the €15/month price (€180 a year, agreed by the group on 10 Dec 2026) and the 2027–2029 customer targets in `report/strategy.md` and the legal constraints in `docs/adr/0001-self-service-only.md` through `0003-integrate-with-invoicing-tools.md`.

## Book references

**Market opportunity and pricing.** We pair market sizing with our accountant and invoicing-tool distribution channel, following Cagan's two primary market-prioritization inputs [@cagan2017, ch. 24]^["The first is market sizing, usually referred to as total addressable market (TAM)." and "The second factor concerns distribution, usually referred to as go to market (GTM)." (p. 127)]. Pricing follows value-based pricing anchored in the statutory €40 fee rather than competing on price [@kittlaus2022, sec. 3.10.2]^["So for software, the approach of choice is value-based pricing." (p. 92)] [@kittlaus2022, sec. 3.10.4]^["It is imperative to keep in mind that price does not sell a product." (p. 97)].

**Financial model and business case.** The 3-year base case uses a bottom-up customer ramp that extends past break-even [@kittlaus2022, sec. 3.11.2]^["build a multi-year model that reaches beyond the break-even point (3 to 5-year models are common)" (p. 101)] [@kittlaus2022, sec. 3.11.5]^["We prefer a bottom-up revenue model starting with projected customer base, which in turn is based on the sales and marketing strategy." (p. 108)]. The Go/No-go slide and its scenario backup apply Kittlaus's business case framework [@kittlaus2022, sec. 3.11.6]^["A decision support and planning approach for comparing the costs and benefits associated with a proposed initiative." (p. 109)], elaborating worst, base and best scenarios alongside sensitivity drivers and contingencies [@kittlaus2022, sec. 3.11.6]^["This can be done by looking at different scenarios (e.g. best, median, worst) and analyzing the risks, the sensitivity of the estimates to the risks, and contingencies, i.e. possible actions to mitigate those risks." (p. 109)], with all team assumptions stated explicitly [@kittlaus2022, sec. 3.11.6]^["A business case is credible when it is complete, balanced with important scenarios elaborated, and with underlying assumptions made explicit and accepted by all stakeholders." (p. 110)].

**Stakeholders and legal expertise.** The assignment fixes the 7-person technical team, while shared stakeholders cover business viability [@cagan2017, ch. 33]^["Business viability includes financial considerations, marketing (both brand and go-to-market considerations), sales, legal, business development, and senior executives." (p. 168)]. Legal expertise comes from two roles, and neither joins the 7-person team. The Legal & Compliance team is the shared internal legal team: in Year 1 it gives about 2 days a month, plus a sign-off sprint in Q1 before the Porto launch (a team estimate); it approves the product before launch, reviews the GDPR side of risk levels for *sociedades* only (ADR-0002), and signs the partner-lawyer agreements. The Lei 10/2024 and *injunção* knowledge that a generalist team lacks comes from a retained legal specialist, an outside Portuguese *solicitador* or lawyer paid from the €15k line of the Year 1 operating budget [@cagan2017, ch. 10]^["In some companies, there is so much in terms of industry and domain knowledge that the product manager may be supplemented with what are called domain experts or subject matter experts." (p. 46)] [@kittlaus2022, sec. 3.13.1]^["Software product managers are usually not legal experts. And they do not have to be. However, since legal risks can have a significant negative impact on the business success of a product, product managers need to be aware of those risks and take action to avoid or mitigate them. It is advisable to involve legal experts in these topics." (p. 117)]. For the PM hire we prefer someone with a background in Portuguese commercial law.

## Numbers

| Number | Where | Source |
|---|---|---|
| 1,576,606 non-financial enterprises (532,174 *sociedades*; 1,044,432 sole traders), 2024 | Market slide | [INE, *Empresas em Portugal 2024*](https://www.ine.pt/ngt_server/attachfileu.jsp?look_parentBoui=765497748&att_display=n&att_download=y), p. 3 |
| Invoicing tools €3–€8.33/mo (Moloni Base €8.33, checked 10 Dec 2026); InvoiceXpress alerts €29/mo; Odoo "PT Juros de Mora" €89.44 once (checked 5 Dec 2026) | Market slide, notes | `report/positioning.md` (benchmark backup) and `docs/research/late-payment-recovery.md` §5 |
| {{price_eur}}/month ({{price_year_eur}}/year) subscription price, court claim pack included | Market, Go/No-go, backups | Group decision (10 Dec 2026), not a source |
| $300k Year 1 team (1 PM $45k, 4 Eng $40k, 1 Arch $60k, 1 QA $35k) ≈ €280k | Budget slide, Go/No-go | Course assignment (`docs/assignment.md`); EUR conversion aligned with `report/strategy.md` |
| No lawyer needed to file an *injunção* up to €15,000; court fee €51 (0.5 UC) up to €5,000, €102 above | Unit economics backup | DL 269/98, art. 1.º; OCC, *Guia Prático: Procedimento de Injunção* (Sep 2024), pp. 16, 20, 28, 47; RCP Tabela II (DL 34/2008); `docs/research/late-payment-recovery.md` §3 |
| 10.40% statutory commercial interest (2H 2026) + €40 minimum compensation | Market notes (€40 only); Budget slide; "where the euro figures come from" backup (10.40% only); "pays for itself" backup (`report/positioning.md`) | Aviso n.º 16623/2026/2 (DR 03-07-2026); DL 62/2013 art. 7.º |
| €45k Y1 non-headcount ops; Y2 €420k & Y3 €600k total cost; €60 channel CAC; 80% gross margin | Budget, Go/No-go, backups | Team assumptions, no external source |

## Calculations

- **TAM:** 1,576,606 × €180 = €283,789,080 ≈ **€284 M/year**.
- **SAM (*sociedades* only):** 532,174 × €180 = €95,791,320 ≈ **€96 M/year**.
- **SOM (2029):** 8,000 × €180 = **€1.44 M ARR** (8,000 ÷ 532,174 ≈ **1.5%** of *sociedades*).
- **Base-case cash revenue** (using average active customers per year rather than ending ARR):
  - 2027 (0 → 300, avg ~120): 120 × €180 ≈ **€22k** (Ending ARR: €54k).
  - 2028 (300 → 2,000, avg ~1,150): 1,150 × €180 = **€207k** (Ending ARR: €360k).
  - 2029 (2,000 → 8,000, avg ~5,000): 5,000 × €180 = **€900k** (Ending ARR: €1.44 M).
- **Peak cumulative cash need (Base):** −€303k (Y1) − €213k (Y2) = **−€516k**.
- **Monthly break-even on full all-in cost** (total costs already include variable hosting, API, and support expenses, consistent with an 80% software gross margin): Year 2: €420k ÷ 12 = €35k/month ÷ €15 ≈ **2,330 customers** (above the 2,000 planned for end 2028). Year 3: €600k ÷ 12 = €50k/month ÷ €15 ≈ **3,330 customers**, passed early in 2029 (2,000 → 8,000 during the year). At €20/month: €50k ÷ €20 = **2,500**. The ≈ 1,550 in `report/strategy.md` covers only the €280k year-1 team.
- **Best case** (€20/month = €240/year, and 25% more customers each year: average 150, 1,438, 6,250):
  - Y1: 150 × €240 = €36k − €325k = −€289k.
  - Y2: 1,438 × €240 ≈ €345k − €420k = −€75k (cumulative −€364k, the **peak ≈ €365k**).
  - Y3: 6,250 × €240 = €1.5 M − €600k = +€900k (cumulative **+€536k**, profit inside Y3).
  - Ending: 10,000 × €240 = **€2.4 M ARR**. It needs both the higher price and the faster growth; either alone gives €1.92 M or €1.8 M.
- **Unit economics:** LTV = €15 × 80% gross margin × 24 months = **€288** (24 months is conservative: it means ≈ 4.2% monthly churn, above the < 3% target); LTV:CAC = €288 ÷ €60 = **4.8×**; CAC payback = €60 ÷ (€15 × 80%) = **5 months**.

## Caveats

- **Paper filing constraint:** Per the OCC *Guia Prático* (pp. 26–27, 48–49), non-lawyers cannot submit *injunção* forms electronically via CITIUS; they must deliver the paper form with the DUC and proof of payment to the local court secretariat. No lawyer is needed to file at any value up to €15,000 (DL 269/98). If the client contests (*oposição*), the case goes to court, where a lawyer can become mandatory; that is the Phase 2 hand-off to a partner lawyer or *solicitador*, paid by the customer directly.
- **Price sensitivity:** every TAM/SAM/SOM, ARR and break-even figure rescales linearly with the price.
- **TAM and SAM are upper bounds:** INE counts every enterprise, including those that sell only to consumers. The share that sells to other businesses on payment terms is unknown.
- **Unverified costs:** Non-headcount Year 1 operating costs (€45k), Year 2–3 scaling costs (€420k, €600k: the same 7-person team plus support, marketing and infrastructure), and accountant-channel CAC (€60) are team estimates to validate during the Porto pilot.
