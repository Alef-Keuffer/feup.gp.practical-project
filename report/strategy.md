# Strategy slide

The Strategy slide and its backup slide on where the targets come from, in `slides/deck.md`; its two backup slides on ambition and exit are in the last section. The agreed text is decision 20 of the grilling record (`docs/grilling/2026-11-30-problem-vision-strategy.md`), its structure is decision 18, and the backup slide is decision 21.

## Book references

The slide's footer reads "Overall metric: our own choice · Stages after Cagan 2017, p. 124 · Qualitative objective, outcome key results: Cagan 2017, p. 139 · Baseline and target: Ries 2011, p. 117 · Value and growth hypotheses: Ries 2011, p. 76 · {{days_late}}: Informa D&B 2026 · {{ever_charge_share}}: Iberinform 2026.".

The strategy is a sequence of three stages, one a year from 2027 to 2029, each a step towards the vision [@cagan2017, ch. 24]^["The product strategy is our sequence of products or releases we plan to deliver on the path to realizing the product vision." (p. 124)].

Each stage has one qualitative objective, its title, and key results that measure outcomes such as paying customers, interest charged and days late, not features shipped [@cagan2017, ch. 28]^["Objectives should be qualitative; key results need to be quantitative/measurable." and "Key results should be a measure of business results, not output or tasks." (p. 139)].

Each key result has a baseline, measured from each customer's imported invoice history or from the national figures below, and a target. This follows the first step of Ries's innovation accounting [@ries2011]^["Innovation accounting works in three steps: first, use a minimum viable product to establish real data on where the company is right now." (p. 117)].

The 2027 stage tests the value hypothesis and the 2028 stage the growth hypothesis [@ries2011]^["The two most important assumptions are the value hypothesis and the growth hypothesis." (p. 76)].

The Ries citations name no chapter, because the course PDF of *The Lean Startup* has no chapter outline to check them against. The passage on p. 76 is in the introduction to Part Two, "Steer", and the one on p. 117 in chapter 7, "Measure".

The overall metric, average days late on our customers' invoices, is the team's own choice. None of the readings defines a "north-star metric", and Kittlaus and Fricker use "North Star" for the product vision, not for a metric [@kittlaus2022, sec. 3.1.3]^["The product vision is the “guiding star” or “North Star” for the strategy and the product team." (p. 55)]. The slide's footer says so, and no note presents it as coming from the readings.

## Numbers

Every number on the slide, in its speaker notes and on the backup slide, with its source and page. The sourced numbers were checked against their sources on 2026-11-30.

| Number | Where | Source |
|---|---|---|
| {{days_late}} days late on average, national | Slide, backup | [Informa D&B, *Estudo de Pagamentos*, Jun 2026](https://blog.informadb.pt/wp-content/uploads/2026/07/20260608_Estudo_Pagamentos_SE.pdf), pp. 5–6 |
| {{ever_charge_share}} of firms ever charge late-payment interest (100% − {{never_charge_share}}) | Slide, backup | [Iberinform, Jun 2026](https://www.iberinform.pt/noticias/detalle/72-das-empresas-nunca-aplicam-juros-de-mora) |
| {{sociedades}} non-financial *sociedades*, 2024 | Backup, notes | [INE, *Empresas em Portugal 2024*](https://www.ine.pt/ngt_server/attachfileu.jsp?look_parentBoui=765497748&att_display=n&att_download=y), p. 3 |
| {{price_eur}} a month per customer | Backup, notes | The group's price (ADR-0005): proposed at {{rejected_price_eur}}, raised to {{price_eur}} after the cost check; the Market Opportunity slide's price, not a source |
| {{team_eur_k}}, the year-1 team's cost | Backup, notes | The team's capacity plan (grilling record, decision 21), not a source |
| ≈ {{team_break_even}} customers to break even; ≈ {{target_y3_share}} of *sociedades* | Backup, notes | Calculated below |
| {{target_y1}}, {{target_y2}} and {{target_y3}} paying customers; ≥ 50%, ≥ 30%, ≥ 60% and ≥ 40% targets; more than 30 days late; 2 or more invoicing tools; 10 or fewer days late | Slide | The team's targets (grilling record, decision 20), not a source |
| Retention ≥ 70% at 6 months; CAC payback < 12 months; monthly churn < 3% | Slide, backup | Common SaaS benchmarks, team assumptions with no source (grilling record, decision 21) |

## Calculations

- **Break-even:** {{team_eur_k}} ÷ ({{price_eur}} × 12) = {{team_eur_k}} ÷ {{price_year_eur}} ≈ {{team_break_even_exact}}, so **about {{team_break_even}} customers**. This covers the year-1 team only; the full-cost monthly break-even is about {{monthly_break_even}} customers, around {{break_even_month}} 2029 (`report/market-and-business-case.md`).
- **Share of *sociedades*:** {{target_y3}} ÷ {{sociedades}} ≈ {{target_y3_share_2dp}}, so **about {{target_y3_share}}**.
- **Firms that ever charge interest:** 100% − {{never_charge_share}} = **{{ever_charge_share}}**.

All customer targets depend on the {{price_eur}} price. If the price changes, they rescale.

## Caveats

- The break-even counts only the year-1 team's cost; it leaves out other costs and later hires.
- {{target_y3}} customers are compared with *sociedades* only, while customers also include sole traders, so {{target_y3_share}} is a rough share, not a market share.
- Retention, churn and CAC payback have no source: they are the team's reading of common SaaS benchmarks.
- No source shows that charging interest changes how clients pay, so the 2029 target on average days late is an ambition the 2027 and 2028 results will test.

## Acquisition funnel backup: reaching {{target_y3}} paying customers

The backup slide "Backup: acquisition funnel to {{target_y3}} customers" works backwards from the {{target_y1}}, {{target_y2}} and {{target_y3}} closing targets using the 36-month monthly cohort model (`model/figures.mjs`). Every throughput number below is a **planning assumption**, not evidence of channel capacity; only {{sociedades}} *sociedades* (INE 2024) is externally sourced.

- **Cohort reconciliation (opening + unique gross additions − ordinary churn − guarantee refunds = closing):**
  - 2027 (zero paying customers in months 1–2; ramping months 3–12 to preserve the {{avg_customers_y1}} average): 0 + **{{new_customers_y1}}** − {{losses_y1}} ({{churned_y1}} churn + {{refunded_y1}} in-year refunds) = **{{target_y1}}**.
  - 2028 (linear growth): {{target_y1}} + **{{new_customers_y2}}** − {{losses_y2}} ({{churned_y2}} churn + {{refunded_y2}} Oct–Dec 2027 cross-year refunds maturing in Q1 2028) = **{{target_y2}}**.
  - 2029 (linear growth, no guarantee extension in base case): {{target_y2}} + **{{new_customers_y3}}** − {{losses_y3}} ({{churned_y3}} churn + {{refunded_y3}} refunds) = **{{target_y3}}**.
  - Full refunds ({{claim_rate}} base, {{refund_best}} best, {{refund_adverse}} adverse, {{refund_stress}} stress; {{refunded_y1_cohort_total}} total across 2027 cohorts) end the subscription separately from {{churn}} monthly churn on opening customers so no customer exits twice. Returning customers may resubscribe at {{price_eur}}/month without another guarantee and are not counted as a second gross addition.
- **Channel mix and deduplication (planning assumptions; no signed API deals assumed):**
  - Direct / accounting firms / invoicing integrations: **{{mix_direct_y1}} / {{mix_acc_y1}} / {{mix_inv_y1}}** in 2027 ({{gross_direct_y1}} / {{gross_acc_y1}} / {{gross_inv_y1}} gross; SAF-T import only, no API distribution in 2027), **{{mix_direct_y2}} / {{mix_acc_y2}} / {{mix_inv_y2}}** in 2028 ({{gross_direct_y2}} / {{gross_acc_y2}} / {{gross_inv_y2}}; **{{mix_partner_y2}}** partner share, clearing the ≥ {{gate_y2_partner_share}} Strategy and Q4 2028 gate), and **{{mix_direct_y3}} / {{mix_acc_y3}} / {{mix_inv_y3}}** in 2029 ({{gross_direct_y3}} / {{gross_acc_y3}} / {{gross_inv_y3}}; **{{mix_partner_y3}}** partner share). The {{firms_y1}} Porto accounting firms do not deliver all {{target_y1}} Year 1 customers.
  - Each qualified prospect (Portuguese B2B service firm selling on terms, ≥ 1 overdue invoice in the last 90 days, willing decision-maker) is counted once across channels; first payment is attributed to the first qualified channel within 90 days.
- **Conversion and partner throughput:**
  - Planning rates: {{intro_to_offer_rate}} of qualified introductions reach an eligible offer and {{offer_to_paid_rate}} of offers convert to first payment within 30 days (**{{intro_to_paid_rate}}** combined to gross; **{{intro_to_retained_rate}}** retained after {{claim_rate}} pilot refunds). Gross requirements are divided by {{intro_to_paid_rate}} only, since refunds are already replaced once in the cohort model, yielding {{leads_total_y1}}, {{leads_total_y2}} and {{leads_total_y3}} total qualified leads/introductions in 2027–2029.
  - Active accounting firms (≥ 1 qualified introduction in the trailing 90 days): 0/10/20/20 by quarter in 2027 (**{{firm_months_y1}}** firm-months → **{{acc_intros_per_firm_mo_y1}}** intros/firm-month), then linear monthly mid-month interpolation from {{firms_y1}} to {{firms_y2}} in 2028 (**{{firm_months_y2}}** firm-months → **{{acc_intros_per_firm_mo_y2}}** intros/firm-month) and {{firms_y2}} to {{firms_y3}} in 2029 (**{{firm_months_y3}}** firm-months → **{{acc_intros_per_firm_mo_y3}}** intros/firm-month).
  - Live invoicing integrations: 0 in 2027; 1st live Q2 2028 (9 months) and 2nd live Q3 2028 (6 months) = **{{inv_months_y2}}** live integration-months in 2028 (**{{inv_intros_per_mo_y2}}** intros/live-month); both live all 2029 = **{{inv_months_y3}}** live integration-months (**{{inv_intros_per_mo_y3}}** intros/live-month).
  - Acquisition spend at {{cac_eur}} incremental CAC per gross addition: **{{acquisition_y1_eur_k}}** in 2027 (**{{cac_retained_y1_eur}}** per retained customer after refunds), **{{acquisition_y2_eur_k}}** in 2028 and **{{acquisition_y3_eur_k}}** in 2029.
- **2028 downside (no backfill, no compression):**
  - Delaying both integrations by six months removes {{delay_inv_unavail_months_y2}} of {{inv_months_y2}} live integration-months (leaving {{delay_inv_months_y2}} in Q4 2028), reducing 2028 gross additions by **{{delay_gross_shortfall_y2}}** (closing **{{delay_close_y2}}**, partner share **{{delay_partner_share_y2}}**).
  - Adding a 50% accountant productivity shock once reduces 2028 gross additions by **{{downside_gross_shortfall_y2}}** to {{downside_gross_y2}} (closing **{{downside_close_y2}}**, partner share **{{downside_partner_share_y2}}**), missing both the ≥ {{gate_y2_customers}} closing-customer floor and the ≥ {{gate_y2_partner_share}} partner-share Q4 2028 expansion gate.
- **What the Porto pilot must measure:** Wait for at least {{pilot_min_offers}} completed offers (30-day window) before deciding on conversion (≥ {{offer_to_paid_rate}} continue validation, {{pilot_investigate_rate}}–24% investigate price/onboarding/value, < {{pilot_investigate_rate}} reconsider). Track firm enrollment, activation, unique qualified introductions, paid conversion and refunds separately, and reforecast the required {{acc_intros_per_firm_mo_y1}} intros/firm-month once the first 10 Porto firms activate, before expanding.

## The control for the ≥ 40% key result

The 2029 key result, invoices where the recommended action was followed are at least 40% less likely to go more than 30 days late, needs a control group, or the drop could come from anything else that changed (decision 10 of `docs/grilling/2026-12-13-issue-34.md`). The control is a staggered rollout. When the outcome-trained recommended action launches (the risk check's Phase 2), it rolls out to customer cohorts over a few months. The cohorts not yet switched are the control, and every customer gets it in the end.

A permanent holdout, a group of customers who never get the recommended action, was rejected: "you withhold advice from paying customers?" is an easy attack, and the staggered rollout answers the same question without it. The Strategy slide's speaker notes give the same answer.

The slide shows the three stages as a table, one column a year from 2027 to 2029, under the overall metric as its title (decision 5 of the same record).

## Backup slides: no unicorn, and the exit story

The two Q&A backup slides on ambition and exit, in `slides/deck.md`: no unicorn in 3 years (grilling record, decision 22) and why an acquirer would want us (decision 23), from `docs/grilling/2026-11-30-problem-vision-strategy.md`. The exit story stays off the Strategy slide and every other main slide.

### Book references

For the Go/No-go slide, the grilling record cites Kittlaus and Fricker's business case (decision 4), and the exit backup slide feeds it (decision 23). Kittlaus and Fricker define it as a way to weigh costs against benefits [@kittlaus2022, sec. 3.11.6]^["A decision support and planning approach for comparing the costs and benefits associated with a proposed initiative." (p. 109)].

Because absolute figures are uncertain, they ask for scenarios and a look at how sensitive the estimates are [@kittlaus2022, sec. 3.11.6]^["This can be done by looking at different scenarios (e.g. best, median, worst) and analyzing the risks, the sensitivity of the estimates to the risks, and contingencies, i.e. possible actions to mitigate those risks." (p. 109)]. The no-unicorn slide is one such scenario: it shows what the most ambitious outcome would take.

A business case is credible only when its assumptions are explicit [@kittlaus2022, sec. 3.11.6]^["A business case is credible when it is complete, balanced with important scenarios elaborated, and with underlying assumptions made explicit and accepted by all stakeholders." (p. 110)]. That is why the slide states the {{price_eur}} price and the notes call the {{revenue_multiple}}× multiple an assumption. On the benefit side, the exit slide gives the Go/No-go slide the case for what the company is worth to a buyer: outcome data and distribution to small businesses.

### Numbers

Every number on these two backup slides and in their speaker notes, with its source and page. The sourced numbers were checked against their sources on 2026-11-30.

| Number | Where | Source |
|---|---|---|
| {{enterprises}} non-financial firms in Portugal, 2024, sole traders included | Backup, notes | [INE, *Empresas em Portugal 2024*](https://www.ine.pt/ngt_server/attachfileu.jsp?look_parentBoui=765497748&att_display=n&att_download=y), p. 3 |
| {{price_eur}} a month per customer | Backup, notes | The group's price (ADR-0005): proposed at {{rejected_price_eur}}, raised to {{price_eur}} after the cost check; the Market Opportunity slide's price, not a source |
| {{unicorn_valuation_usd_b}} valuation | Backup, notes | The usual meaning of a unicorn, not a source |
| About {{revenue_multiple}}× revenue | Backup, notes | A rule of thumb, the team's assumption with no source (grilling record, decision 22) |
| ≈ {{unicorn_arr_eur_m}} ARR; ≈ {{unicorn_customers_k}} customers; ≈ {{unicorn_share}} of firms | Backup, notes | Calculated below |
| {{target_y3}} customers in 2029 | Notes | The team's target (grilling record, decision 20), not a source |

### Calculations

- **Revenue needed:** {{unicorn_valuation_usd_b}} ÷ {{revenue_multiple}} = {{unicorn_arr_usd_m}} a year, taken as **about {{unicorn_arr_eur_m}} ARR**.
- **Customers needed:** {{unicorn_arr_eur_m}} ÷ ({{price_eur}} × 12) = {{unicorn_arr_eur_m}} ÷ {{price_year_eur}} ≈ {{unicorn_customers_nearest_100}}, so **about {{unicorn_customers_k}} customers**. Back the other way: {{unicorn_customers}} × {{price_eur}} × 12 = {{unicorn_check_arr_eur_m}} ≈ {{unicorn_arr_eur_m}}.
- **Share of firms:** {{unicorn_customers}} ÷ {{enterprises}} ≈ {{unicorn_share_1dp}}, so **about {{unicorn_share}}**.

All three depend on the {{price_eur}} price. If the price changes, they rescale.

### Caveats

- The calculation treats {{unicorn_arr_usd_m}} and {{unicorn_arr_eur_m}} as about equal. The euro is worth more than the dollar, so the revenue needed in euros is somewhat lower; at any likely rate the share of firms stays far above the 2029 target.
- The {{revenue_multiple}}× multiple has no source, and real multiples vary widely with growth and the market.
- {{unicorn_share}} is a share of all non-financial firms, sole traders included, not of the ones that sell to other businesses on payment terms, so the real share needed would be higher.
- Selling outcome data on sole traders to a credit bureau would raise the GDPR problem behind ADR-0002 (`docs/adr/0002-risk-levels-for-sociedades-only.md`). Whether a buyer could use that data, and under which limits, is for the group to agree.
