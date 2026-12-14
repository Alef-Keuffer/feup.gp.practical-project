# Market opportunity, budget and business case

The Market Opportunity, Annual Budget / Capacity Plan, Internal Stakeholders and Go/No-go slides, plus their two Q&A backup slides, in `slides/deck.md`. All figures match the {{price_eur}}/month price ({{price_year_eur}} a year, billed monthly; ADR-0005) and the 2027–2029 customer targets in `report/strategy.md` and the legal constraints in `docs/adr/0001-self-service-only.md` through `0003-integrate-with-invoicing-tools.md`.

## Book references

**Market opportunity and pricing.** We pair market sizing with our accountant and invoicing-tool distribution channel, following Cagan's two primary market-prioritization inputs [@cagan2017, ch. 24]^["The first is market sizing, usually referred to as total addressable market (TAM)." and "The second factor concerns distribution, usually referred to as go to market (GTM)." (p. 127)]. Pricing follows value-based pricing anchored in the statutory {{late_fee_eur}} fee rather than competing on price [@kittlaus2022, sec. 3.10.2]^["So for software, the approach of choice is value-based pricing." (p. 92)] [@kittlaus2022, sec. 3.10.4]^["It is imperative to keep in mind that price does not sell a product." (p. 97)].

**Financial model and business case.** The 3-year base case uses a bottom-up customer ramp that extends past break-even [@kittlaus2022, sec. 3.11.2]^["build a multi-year model that reaches beyond the break-even point (3 to 5-year models are common)" (p. 101)] [@kittlaus2022, sec. 3.11.5]^["We prefer a bottom-up revenue model starting with projected customer base, which in turn is based on the sales and marketing strategy." (p. 108)]. The Go/No-go slide and its scenario backup apply Kittlaus's business case framework [@kittlaus2022, sec. 3.11.6]^["A decision support and planning approach for comparing the costs and benefits associated with a proposed initiative." (p. 109)], elaborating worst, base and best scenarios alongside sensitivity drivers and contingencies [@kittlaus2022, sec. 3.11.6]^["This can be done by looking at different scenarios (e.g. best, median, worst) and analyzing the risks, the sensitivity of the estimates to the risks, and contingencies, i.e. possible actions to mitigate those risks." (p. 109)], with all team assumptions stated explicitly [@kittlaus2022, sec. 3.11.6]^["A business case is credible when it is complete, balanced with important scenarios elaborated, and with underlying assumptions made explicit and accepted by all stakeholders." (p. 110)].

**Stakeholders and legal expertise.** The assignment fixes the 7-person technical team, while shared stakeholders cover business viability [@cagan2017, ch. 33]^["Business viability includes financial considerations, marketing (both brand and go-to-market considerations), sales, legal, business development, and senior executives." (p. 168)]. Legal expertise comes from two roles, and neither joins the 7-person team. The Legal & Compliance team is the shared internal legal team: in Year 1 it gives about 2 days a month, plus a sign-off sprint in Q1 before the Porto launch (a team estimate); it approves the product before launch, reviews the GDPR side of risk levels for *sociedades* only (ADR-0002), and signs the partner-lawyer agreements. The Lei 10/2024 and *injunção* knowledge that a generalist team lacks comes from a retained legal specialist, an outside Portuguese *solicitador* or lawyer paid from the {{legal_specialist_eur_k}} line of the Year 1 operating budget [@cagan2017, ch. 10]^["In some companies, there is so much in terms of industry and domain knowledge that the product manager may be supplemented with what are called domain experts or subject matter experts." (p. 46)] [@kittlaus2022, sec. 3.13.1]^["Software product managers are usually not legal experts. And they do not have to be. However, since legal risks can have a significant negative impact on the business success of a product, product managers need to be aware of those risks and take action to avoid or mitigate them. It is advisable to involve legal experts in these topics." (p. 117)]. For the PM hire we prefer someone with a background in Portuguese commercial law.

## Numbers

| Number | Where | Source |
|---|---|---|
| {{enterprises}} non-financial enterprises ({{sociedades}} *sociedades*; {{sole_traders}} sole traders), 2024 | Market slide | [INE, *Empresas em Portugal 2024*](https://www.ine.pt/ngt_server/attachfileu.jsp?look_parentBoui=765497748&att_display=n&att_download=y), p. 3 |
| Invoicing tools €3–€8.33/mo (Moloni Base €8.33, checked 10 Dec 2026); InvoiceXpress alerts €29/mo; Odoo "PT Juros de Mora" €89.44 once (checked 5 Dec 2026) | Market slide, notes | `report/positioning.md` (benchmark backup) and `docs/research/late-payment-recovery.md` §5 |
| {{price_eur}}/month ({{price_year_eur}}/year) subscription price, billed monthly, court claim pack included | Market, Go/No-go, backups | Proposed at {{rejected_price_eur}}, raised to {{price_eur}} after the Year 2 and Year 3 cost check (ADR-0005; `docs/grilling/2026-12-13-issue-63.md`, decision 1), not a source |
| Satisfaction guarantee for {{guarantee_months}} months, {{claim_rate}} assumed claim rate, 2027 Porto pilot only | Market slide and notes, Go/No-go notes and scenarios | Team decision in `docs/grilling/2026-12-14-pm-defense.md`. The claim rate is untested. |
| {{team_usd_k}} Year 1 team (1 PM {{pm_usd_k}}, {{engineers}} Eng {{engineer_usd_k}}, 1 Arch {{architect_usd_k}}, 1 QA {{qa_usd_k}}) ≈ {{team_eur_k}} | Budget slide, Go/No-go | Course assignment (`docs/assignment.md`); EUR conversion aligned with `report/strategy.md` |
| No lawyer needed to file an *injunção* up to €15,000; court fee €51 (0.5 UC) up to €5,000, €102 above | Unit economics backup | DL 269/98, art. 1.º; OCC, *Guia Prático: Procedimento de Injunção* (Sep 2024), pp. 16, 20, 28, 47; RCP Tabela II (DL 34/2008); `docs/research/late-payment-recovery.md` §3 |
| {{statutory_rate}} statutory commercial interest (2H 2026) + {{late_fee_eur}} minimum compensation | Market notes ({{late_fee_eur}} only); Budget slide; "where the euro figures come from" backup ({{statutory_rate}} only); "pays for itself" backup (`report/positioning.md`) | Aviso n.º 16623/2026/2 (DR 03-07-2026); DL 62/2013 art. 7.º |
| {{year1_other_eur_k}} Y1 non-headcount ops; {{fixed_other_eur_k}} Y2–Y3 other fixed costs; {{cac_eur}} channel CAC; {{gross_margin}} gross margin; {{churn}} monthly churn; average customers {{avg_customers_y1}}, {{avg_customers_y2}}, {{avg_customers_y3}} | Budget, Go/No-go, backups | Team assumptions, no external source (`docs/grilling/2026-12-13-issue-63.md`, decision 4) |

## Calculations

- **TAM:** {{enterprises}} × {{price_year_eur}} = {{tam_eur}} ≈ **{{tam_eur_m}}/year**.
- **SAM (*sociedades* only):** {{sociedades}} × {{price_year_eur}} = {{sam_eur}} ≈ **{{sam_eur_m}}/year**.
- **SOM (2029):** {{target_y3}} × {{price_year_eur}} = **{{arr_y3_eur_m}} ARR** ({{target_y3}} ÷ {{sociedades}} ≈ **{{target_y3_share}}** of *sociedades*).
- **Base-case cash revenue** (using average active customers per year rather than ending ARR):
  - 2027 (0 → {{target_y1}}, avg ~{{avg_customers_y1}}): {{avg_customers_y1}} × {{price_year_eur}} ≈ **{{revenue_y1_eur_k}}** (Ending ARR: {{arr_y1_eur_k}}).
  - 2028 ({{target_y1}} → {{target_y2}}, avg ~{{avg_customers_y2}}): {{avg_customers_y2}} × {{price_year_eur}} = **{{revenue_y2_eur_k}}** (Ending ARR: {{arr_y2_eur_k}}).
  - 2029 ({{target_y2}} → {{target_y3}}, avg ~{{avg_customers_y3}}): {{avg_customers_y3}} × {{price_year_eur}} = **{{revenue_y3_eur_m}}** (Ending ARR: {{arr_y3_eur_m}}).
- **Year 1 cost:** the {{cost_y1_eur_k}} budget (Budget slide).
- **Year 2 and Year 3 cost, from drivers:** the same team, the other fixed costs, {{variable_cost_share}} of cash revenue (the {{gross_margin}} gross margin), and {{cac_eur}} CAC for each new customer: the net new customers plus those replacing a {{churn}} monthly churn ({{churn}} × 12 × average customers).

  | Driver | 2028 | 2029 |
  |---|---|---|
  | Average customers | {{avg_customers_y2}} | {{avg_customers_y3}} |
  | Cash revenue (average × 12 × {{price_eur}}) | {{revenue_y2_eur_k}} | {{revenue_y3_eur_m}} |
  | Team ({{team_size}} people) | {{team_eur_k}} | {{team_eur_k}} |
  | Other fixed costs (retained legal specialist, base cloud) | {{fixed_other_eur_k}} | {{fixed_other_eur_k}} |
  | {{variable_cost_share}} of cash revenue | {{variable_y2_eur_k}} | {{variable_y3_eur_k}} |
  | New customers: net new + replacing churn | {{net_new_y2}} + {{churned_y2}} = {{new_customers_y2}} | {{net_new_y3}} + {{churned_y3}} = {{new_customers_y3}} |
  | Acquisition ({{cac_eur}} × new customers) | {{acquisition_y2_eur_k}} | {{acquisition_y3_eur_k}} |
  | **Total cost** | **{{cost_y2_eur_k}}** | **{{cost_y3_eur_m}}** |

- **Net cash flow:** {{net_y1_eur_k}}, {{net_y2_eur_k}}, {{net_y3_eur_k}}; over 3 years {{revenue_total_eur_m}} − {{cost_total_eur_m}} = **{{net_total_eur_k}}**.
- **Peak cumulative cash need (Base):** {{net_y1_eur_k}} (Y1) {{net_y2_term_eur_k}} (Y2) = **{{cash_y2_eur_k}}**, at the end of 2028.
- **Monthly break-even in 2029**, adding {{net_new_per_month}} customers a month ({{net_new_y3}} ÷ 12): with N customers, {{price_eur}} × N covers ({{team_eur_k}} + {{fixed_other_eur_k}}) ÷ 12, {{variable_cost_share}} of the revenue, and {{cac_eur}} × ({{net_new_per_month}} + {{churn}} × N). So N = ((team + fixed) ÷ 12 + {{cac_eur}} × {{net_new_per_month}}) ÷ ({{price_eur}} × {{gross_margin}} − {{cac_eur}} × {{churn}}) ≈ **{{monthly_break_even}} customers**, reached around **{{break_even_month}} 2029**. The ≈ {{team_break_even}} in `report/strategy.md` covers only the {{team_eur_k}} year-1 team.
- **Best case** ({{best_uplift}} more customers each year at {{price_eur}}/month: average {{best_avg_customers_y1}}, {{best_avg_customers_y2}}, {{best_avg_customers_y3}}; ending {{best_target_y1}}, {{best_target_y2}}, {{best_target_y3}}):
  - Y1: {{best_avg_customers_y1}} × {{price_year_eur}} = {{best_revenue_y1_eur_k}} − {{cost_y1_eur_k}} = {{best_net_y1_eur_k}}.
  - Y2: {{best_avg_customers_y2}} × {{price_year_eur}} ≈ {{best_revenue_y2_eur_k}} − {{best_cost_y2_eur_k}} ({{best_new_customers_y2}} new customers) = {{best_net_y2_eur_k}} (cumulative {{best_cash_y2_eur_k}}, the **peak ≈ {{best_peak_cash_eur_k}}**).
  - Y3: {{best_avg_customers_y3}} × {{price_year_eur}} = {{best_revenue_y3_eur_m}} − {{best_cost_y3_eur_m}} ({{best_new_customers_y3}} new customers) = **{{best_net_y3_eur_k}}**.
  - Ending: {{best_target_y3}} × {{price_year_eur}} = **{{best_arr_y3_eur_m}} ARR**.
- **Sensitivity** (the base case with one driver changed; 2029 net, peak cash need):
  - CAC {{high_cac_eur}} instead of {{cac_eur}}: **{{high_cac_net_y3_eur_k}}**, {{high_cac_peak_cash_eur_k}}.
  - Churn {{high_churn}} (the LTV's {{lifetime_months}}-month lifetime) instead of {{churn}}: **{{high_churn_net_y3_eur_k}}**, {{high_churn_peak_cash_eur_k}}.
  - Price {{rejected_price_eur}}, the price first proposed: **{{rejected_price_net_y3_eur_k}}**, {{rejected_price_peak_cash_eur_k}}, {{rejected_price_arr_y3_eur_m}} ARR. This is why the price is {{price_eur}}.
  - The satisfaction guarantee for every new customer from 2028, with {{claim_rate}} claiming {{guarantee_months}} months ({{guarantee_refund_eur}}) back: **{{guarantee_net_y3_eur_k}}**, {{guarantee_peak_cash_eur_k}}.
- **Satisfaction guarantee (2027 Porto pilot).** After {{guarantee_months}} months, a dissatisfied customer may request a one-time refund of {{guarantee_months}} × {{price_eur}} = {{guarantee_refund_eur}}, regardless of collections. Prompt payment can eliminate late fees. To test whether ongoing client checks and invoice follow-up justify a subscription, measure repeat use and paid retention after the refund window.
  - Pilot cost at a {{claim_rate}} claim rate: {{target_y1}} × {{claim_rate}} × {{guarantee_refund_eur}} ≈ **{{pilot_refunds_eur_k}}**, paid from the {{pilot_eur_k}} "Porto pilot & accountant GTM" line of the {{cost_y1_eur_k}} Year 1 budget.
  - The 2028 rule: at the Q4 2027 gate the guarantee continues into 2028 only if the pilot shows it lowers CAC by more than the refunds cost. At a {{claim_rate}} claim rate the refunds cost {{claim_rate}} × {{guarantee_refund_eur}} = {{guarantee_cost_per_customer_eur}} per new customer, so CAC must fall from {{cac_eur}} to about **{{guarantee_cac_eur}}**. The base case carries no guarantee after 2027.
  - The gate: refunded customers don't count toward the {{gate_customers}} paying customers; customers still inside their {{guarantee_months}}-month window do. The claim rate is a signal for keeping the guarantee, not a kill condition.
  - The retained legal specialist reviews the offer before launch. The customer sends every message and the product takes no share of collections (ADR-0001).
- **CAC contingency:** 2029 nets zero at a CAC of ({{revenue_y3_eur_m}} − {{team_eur_k}} − {{fixed_other_eur_k}} − {{variable_y3_eur_k}}) ÷ {{new_customers_y3}} ≈ **{{break_even_cac_eur}}**. Above about {{cac_slowdown_eur}}, slow paid growth and lean on accountants.
- **Unit economics:** LTV = {{price_eur}} × {{gross_margin}} gross margin × {{lifetime_months}} months = **{{ltv_eur}}** ({{lifetime_months}} months is more cautious than the base case on purpose: it means ≈ {{lifetime_churn}} monthly churn, above the {{churn}} the cost model assumes); LTV:CAC = {{ltv_eur}} ÷ {{cac_eur}} = **{{ltv_cac}}**; CAC payback = {{cac_eur}} ÷ ({{price_eur}} × {{gross_margin}} = {{margin_eur}}) ≈ **{{cac_payback_months}} months**; paid-ad CAC ({{paid_cac_low_eur}}–{{paid_cac_high_eur}}) pays back in {{paid_payback_low}}–{{paid_payback_high}} months.

## Caveats

- **Paper filing constraint:** Per the OCC *Guia Prático* (pp. 26–27, 48–49), non-lawyers cannot submit *injunção* forms electronically via CITIUS; they must deliver the paper form with the DUC and proof of payment to the local court secretariat. No lawyer is needed to file at any value up to €15,000 (DL 269/98). If the client contests (*oposição*), the case goes to court, where a lawyer can become mandatory; that is the Phase 2 hand-off to a partner lawyer or *solicitador*, paid by the customer directly.
- **Price sensitivity:** every TAM/SAM/SOM and ARR figure rescales linearly with the price; the costs do not, so the net cash flow and break-even move faster (see the {{rejected_price_eur}} row above).
- **TAM and SAM are upper bounds:** INE counts every enterprise, including those that sell only to consumers. The share that sells to other businesses on payment terms is unknown.
- **Unverified costs:** Non-headcount Year 1 operating costs ({{year1_other_eur_k}}), the Year 2–3 drivers ({{fixed_other_eur_k}} other fixed costs, {{churn}} monthly churn, the average customers each year), and accountant-channel CAC ({{cac_eur}}) are team estimates to validate during the Porto pilot.
