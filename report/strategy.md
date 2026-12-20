# Strategy slide

The Strategy slide, its backup slide with each year's key results, and its backup slide on where the targets come from, in `slides/deck.md`; its two backup slides on ambition and exit are in the last section. The agreed text is decision 20 of the grilling record (`docs/grilling/2026-11-30-problem-vision-strategy.md`), its structure is decision 18, and the backup slide is decision 21.

## Book references

The slide's footer reads "Overall metric: our own choice · Stages after Cagan 2017, p. 124 · {{days_late}} days: Informa D&B 2026 · Key results per year: backup "key results measure outcomes, not features".". The key results backup's footer reads "Backup · Stages after Cagan 2017, p. 124 · Lifecycle stages: Melegati & Neves 2026, Lecture 2, slides 7–12 · Qualitative objective, outcome key results: Cagan 2017, p. 139 · Baseline and target: Ries 2011, ch. 7 · Value and growth hypotheses: Ries 2011, ch. 4 · {{days_late}}: Informa D&B 2026 · {{ever_charge_share}}: Iberinform 2026.".

The strategy is a sequence of three stages, one a year from 2027 to 2029, each a step towards the vision [@cagan2017, ch. 24]^["The product strategy is our sequence of products or releases we plan to deliver on the path to realizing the product vision." (p. 124)].

Each stage has one qualitative objective, its title, and key results that measure outcomes such as paying customers, interest charged and days late, not features shipped [@cagan2017, ch. 28]^["Objectives should be qualitative; key results need to be quantitative/measurable." and "Key results should be a measure of business results, not output or tasks." (p. 139)].

Each key result has a baseline, measured from each customer's imported invoice history or from the national figures below, and a target. This follows the first step of Ries's innovation accounting [@ries2011, ch. 7]^["Innovation accounting works in three steps: first, use a minimum viable product to establish real data on where the company is right now."].

The 2027 stage tests the value hypothesis and the 2028 stage the growth hypothesis [@ries2011, ch. 4]^["The two most important assumptions are the value hypothesis and the growth hypothesis."].

The overall metric, average days late on our customers' invoices, is the team's own choice. None of the readings defines a "north-star metric", and Kittlaus and Fricker use "North Star" for the product vision, not for a metric [@kittlaus2022, sec. 3.1.3]^["The product vision is the “guiding star” or “North Star” for the strategy and the product team." (p. 55)]. The slide's footer says so, and no note presents it as coming from the readings.

## Numbers

Every number on the slide, in its speaker notes and on the backup slide, with its source and page. The sourced numbers were checked against their sources on 2026-11-30.

| Number | Where | Source |
|---|---|---|
| {{days_late}} days late on average, national | Slide, backup | [Informa D&B, *Estudo de Pagamentos*, Jun 2026](https://blog.informadb.pt/wp-content/uploads/2026/07/20260608_Estudo_Pagamentos_SE.pdf), pp. 5–6 |
| {{ever_charge_share}} of firms ever charge late-payment interest (100% − {{never_charge_share}}) | Slide, backup | [Iberinform, Jun 2026](https://www.iberinform.pt/noticias/detalle/72-das-empresas-nunca-aplicam-juros-de-mora) |
| {{price_eur}} a month per customer | Backup, notes | The group's price (ADR-0005): proposed at {{rejected_price_eur}}, raised to {{price_eur}} after the cost check; the Market Opportunity slide's price, not a source |
| {{team_eur_k}}, the year-1 team's cost | Backup, notes | The team's capacity plan (grilling record, decision 21), not a source |
| {{sam_firms}} *sociedades* in the SAM, 2024 | Backup, notes | Derived in `report/market-and-business-case.md` from INE counts |
| ≈ {{team_break_even}} customers to break even; ≈ {{target_y3_share}} of SAM | Backup, notes | Calculated below |
| {{target_y1}}, {{target_y2}} and {{target_y3}} paying customers; ≥ {{strategy_charging_target}}, ≥ {{gate_speed_improvement}}, ≥ {{risk_check_share_y3}} and ≥ {{prevention_reduction}} targets; more than {{prevention_late_days}} days late; 2 or more invoicing tools (no deal signed); {{days_late_target}} or fewer days late | Slide | The team's targets (grilling record, decision 20), not a source; the {{strategy_charging_target}} charging aspiration is kept separate from the {{gate_charging_share}} Q4 2027 gate floor (issue #124, D13) |
| Retention ≥ {{retention_target_6m}} at 6 months; CAC payback < {{cac_payback_target_months}} months; monthly churn < {{gate_y2_max_churn}} | Slide, backup | Common SaaS benchmarks, team assumptions with no source (grilling record, decision 21) |
| ≥ {{gate_y1_min_partner_interest}} written expressions of interest; {{commission_15_rate}} first-year share | Notes | Planning decisions (ADR-0008, #155 decisions 11 and 16): negotiation hypotheses, not agreed terms |

## Invoicing distribution in the 2028 stage

The 2028 stage tests the growth hypothesis through two routes, and neither depends on one platform (ADR-0008). No platform has signed, and every term below is an assumption to validate.

- **Offer:** the customer subscribes through the invoicing platform at the same {{price_eur}}/month; we own and support the product. The platform keeps {{commission_15_rate}} of each retained payment for the first year from first payment in exchange for contextual promotion. The economics are in `report/market-and-business-case.md`.
- **Timeline:** commercial discovery with Moloni, InvoiceXpress, TOConline and Sage runs alongside the 2027 Porto pilot. Fewer than {{gate_y1_min_partner_interest}} credible written expressions of interest at the Q4 2027 review activate contingency planning before the 2028 budget. A limited, non-exclusive pilot comes next, and production integrations come in 2028.
- **Pilot measures:** qualified introductions, paid conversion, CAC including commission, retention, partner revenue and support workload.
- **Routes:** Route A is a live commercial invoicing partnership whose throughput supports the forecast; Route B is demonstrated accountant-led capacity. Either passes the Q4 2028 review, with the same customer, CAC, churn and partner-share criteria.

## Calculations

- **Break-even:** {{team_eur_k}} ÷ ({{price_eur}} × 12) = {{team_eur_k}} ÷ {{price_year_eur}} ≈ {{team_break_even_exact}}, so **about {{team_break_even}} customers**. This covers the year-1 team only; the full-cost monthly break-even is about {{monthly_break_even}} customers, around {{break_even_month}} 2029 (`report/market-and-business-case.md`).
- **Share of SAM:** {{target_y3}} ÷ {{sam_firms}} ≈ {{target_y3_share_2dp}}, so **about {{target_y3_share}} of SAM**.
- **Firms that ever charge interest:** 100% − {{never_charge_share}} = **{{ever_charge_share}}**.

All customer targets depend on the {{price_eur}} price. If the price changes, they rescale.

## Caveats

- The break-even counts only the year-1 team's cost; it leaves out other costs and later hires.
- {{target_y3}} customers are compared with the SAM, which counts *sociedades* only, while customers also include sole traders, so {{target_y3_share}} of SAM is a rough share.
- Retention, churn and CAC payback have no source: they are the team's reading of common SaaS benchmarks.
- No source shows that charging interest changes how clients pay, so the 2029 target on average days late is an ambition the 2027 and 2028 results will test. The 2027 stage begins with a {{discovery_weeks}}-week pre-build behavioral observation ({{discovery_owners}} eligible owners) and closes with the two-route Q4 2027 value gate (≥ {{gate_customers}} paying customers AND either ≥ {{gate_charging_share}} of ≥ {{gate_min_eligible_customers}} eligible paying customers charging statutory interest or ≥ {{gate_speed_improvement}} median days-late reduction across ≥ {{gate_min_comparable_customers}} comparable customers with a flat or improved {{gate_unpaid_days}}-day unpaid rate), followed by the Q4 2028 scalable-growth review before Year 3 (exact {{gate_y2_max_churn}} monthly churn passes the Q4 2028 gate while missing the stricter < {{gate_y2_max_churn}} Strategy target; delayed-failure wind-down modeled in `report/market-and-business-case.md`).

## Acquisition funnel backup: reaching {{target_y3}} paying customers

The backup slide "the plan reaches {{target_y3}} customers with {{mix_partner_y3}} of 2029 additions through partners" works backwards from the {{target_y1}}, {{target_y2}} and {{target_y3}} closing targets using the 36-month monthly cohort model (`model/figures.mjs`). Every throughput number below is a **planning assumption**, not evidence of channel capacity; only {{sociedades}} *sociedades* (INE 2024) is externally sourced.

- **Cohort reconciliation (opening + unique gross additions − ordinary churn − guarantee refunds = closing):**
  - 2027 (zero paying customers in months 1–2; ramping months 3–12 to preserve the {{avg_customers_y1}} average): 0 + **{{new_customers_y1}}** − {{losses_y1}} ({{churned_y1}} churn + {{refunded_y1}} in-year refunds) = **{{target_y1}}**.
  - 2028 (linear growth): {{target_y1}} + **{{new_customers_y2}}** − {{losses_y2}} ({{churned_y2}} churn + {{refunded_y2}} Oct–Dec 2027 cross-year refunds maturing in Q1 2028) = **{{target_y2}}**.
  - 2029 (linear growth, no guarantee extension in base case): {{target_y2}} + **{{new_customers_y3}}** − {{losses_y3}} ({{churned_y3}} churn + {{refunded_y3}} refunds) = **{{target_y3}}**.
  - Full refunds ({{claim_rate}} base, {{refund_best}} best, {{refund_adverse}} adverse, {{refund_stress}} stress; {{refunded_y1_cohort_total}} total across 2027 cohorts) end the subscription separately from {{churn}} monthly churn on opening customers so no customer exits twice. Returning customers may resubscribe at {{price_eur}}/month without another guarantee and are not counted as a second gross addition.
- **Channel mix and deduplication (planning assumptions; no signed API deals assumed):**
  - Direct / accounting firms / invoicing integrations: **{{mix_direct_y1}} / {{mix_acc_y1}} / {{mix_inv_y1}}** in 2027 ({{gross_direct_y1}} / {{gross_acc_y1}} / {{gross_inv_y1}} gross; SAF-T import only, no API distribution in 2027), **{{mix_direct_y2}} / {{mix_acc_y2}} / {{mix_inv_y2}}** in 2028 ({{gross_direct_y2}} / {{gross_acc_y2}} / {{gross_inv_y2}}; **{{mix_partner_y2}}** partner share, clearing the ≥ {{gate_y2_partner_share}} Strategy and Q4 2028 gate), and **{{mix_direct_y3}} / {{mix_acc_y3}} / {{mix_inv_y3}}** in 2029 ({{gross_direct_y3}} / {{gross_acc_y3}} / {{gross_inv_y3}}; **{{mix_partner_y3}}** partner share). The {{firms_y1}} Porto accounting firms do not deliver all {{target_y1}} Year 1 customers.
  - Each qualified prospect (Portuguese B2B service firm selling on terms, ≥ 1 overdue invoice in the last {{qualification_overdue_days}} days, willing decision-maker) is counted once across channels; first payment is attributed to the first qualified channel within {{qualification_overdue_days}} days.
- **Conversion and partner throughput:**
  - Planning rates: {{intro_to_offer_rate}} of qualified introductions reach an eligible offer and {{offer_to_paid_rate}} of offers convert to first payment within {{pilot_offer_window_days}} days (**{{intro_to_paid_rate}}** combined to gross; **{{intro_to_retained_rate}}** retained after {{claim_rate}} pilot refunds). Gross requirements are divided by {{intro_to_paid_rate}} only, since refunds are already replaced once in the cohort model, yielding {{leads_total_y1}}, {{leads_total_y2}} and {{leads_total_y3}} total qualified leads/introductions in 2027–2029.
  - Active accounting firms (≥ 1 qualified introduction in the trailing {{active_firm_window_days}} days): {{firms_quarterly_y1}} by quarter in 2027 (**{{firm_months_y1}}** firm-months → **{{acc_intros_per_firm_mo_y1}}** intros/firm-month), then linear monthly mid-month interpolation from {{firms_y1}} to {{firms_y2}} in 2028 (**{{firm_months_y2}}** firm-months → **{{acc_intros_per_firm_mo_y2}}** intros/firm-month) and {{firms_y2}} to {{firms_y3}} in 2029 (**{{firm_months_y3}}** firm-months → **{{acc_intros_per_firm_mo_y3}}** intros/firm-month).
  - Live invoicing integrations: 0 in 2027; 1st live Q2 2028 (9 months) and 2nd live Q3 2028 (6 months) = **{{inv_months_y2}}** live integration-months in 2028 (**{{inv_intros_per_mo_y2}}** intros/live-month); both live all 2029 = **{{inv_months_y3}}** live integration-months (**{{inv_intros_per_mo_y3}}** intros/live-month).
  - Acquisition spend at {{cac_eur}} incremental CAC per gross addition: **{{acquisition_y1_eur_k}}** in 2027 (**{{cac_retained_y1_eur}}** per retained customer after refunds), **{{acquisition_y2_eur_k}}** in 2028 and **{{acquisition_y3_eur_k}}** in 2029.
- **2028 downside (no backfill, no compression):**
  - Delaying both integrations by six months removes {{delay_inv_unavail_months_y2}} of {{inv_months_y2}} live integration-months (leaving {{delay_inv_months_y2}} in Q4 2028), reducing 2028 gross additions by **{{delay_gross_shortfall_y2}}** (closing **{{delay_close_y2}}**, partner share **{{delay_partner_share_y2}}**).
  - Adding a 50% accountant productivity shock once reduces 2028 gross additions by **{{downside_gross_shortfall_y2}}** to {{downside_gross_y2}} (closing **{{downside_close_y2}}**, partner share **{{downside_partner_share_y2}}**), missing both the ≥ {{gate_y2_customers}} closing-customer floor and the ≥ {{gate_y2_partner_share}} partner-share Q4 2028 expansion gate.
- **What the Porto pilot must measure:** Wait for at least {{pilot_min_offers}} completed offers ({{pilot_offer_window_days}}-day window) before deciding on conversion (≥ {{offer_to_paid_rate}} continue validation, {{pilot_investigate_rate}} to below {{offer_to_paid_rate}} investigate price/onboarding/value, < {{pilot_investigate_rate}} reconsider). Track firm enrollment, activation, unique qualified introductions, paid conversion and refunds separately, and reforecast the required {{acc_intros_per_firm_mo_y1}} intros/firm-month once the first {{reforecast_firms}} Porto firms activate, before expanding.

## The control for the ≥ {{prevention_reduction}} key result

The 2029 key result, invoices where the recommended action was followed are at least {{prevention_reduction}} less likely to go more than {{prevention_late_days}} days late, needs a control group, or the drop could come from anything else that changed (decision 10 of `docs/grilling/2026-12-13-issue-34.md`). The control is a staggered rollout. When the outcome-trained recommended action launches (the risk check's Phase 2), it rolls out to customer cohorts over a few months. The cohorts not yet switched are the control, and every customer gets it in the end.

A permanent holdout, a group of customers who never get the recommended action, was rejected: "you withhold advice from paying customers?" is an easy attack, and the staggered rollout answers the same question without it. The Strategy slide's speaker notes give the same answer.

The slide shows the three stages on the invoice timeline, one row a year: the part of the invoice our product covers moves from due → paid in 2027 to invoice → paid in 2028 and deal → paid in 2029, with each year's paying customers at the end of its row and the overall metric on one line below (`docs/grilling/2026-12-14-main-slide-redesign.md`, decision 9, row 7; ADR-0009). The line shows only the two real end points, {{days_late}} today and {{days_late_target}} or fewer by 2029: the strategy sets no days-late target for 2028, and the 2027 speed key result is relative to each customer's own history, so it is a different unit. Each year's objective, hypothesis and key results moved to the backup slide "key results measure outcomes, not features", in the three-column table the slide used to show (decision 5 of `docs/grilling/2026-12-13-issue-34.md`).

## Backup slide: unpaid accountant referrals and required throughput

The Q&A backup slide "accountants refer for free if it gets them paid on time (unverified)", in `slides/deck.md`, explains why an accounting firm would refer clients with no referral fee, how the Porto pilot tests participation and conversion, and what changes if uptake is weak. All channel numbers are planning assumptions, not observed pilot results, and no accounting firms or invoicing-tool partners are signed today.

- **Incentive, work and absence of referral fees:** There is no referral fee (€0 commission), so the {{price_eur}}/month unit economics do not change. The hypothesized benefit to the accountant is unverified: clients whose invoices are paid on time have healthier cash flow to pay the accountant's own fees on time and require less ad-hoc chasing or reconciliation help. The work asked of the firm is light: flag overdue B2B clients during routine closing or VAT reviews and share an introduction link; our team handles demos, onboarding and support.
- **Definitions and observation windows:** We track three firm states separately so enrollment is not confused with output: **invited** firms (contacted), **participating** firms (enrolled in the pilot portal), and **active** firms (at least one unique qualified introduction in the trailing {{active_firm_window_days}} days). A **qualified pilot prospect** is counted once across channels: a Portuguese B2B service *sociedade* in the pilot segment selling on terms, with at least one overdue invoice in the last {{qualification_overdue_days}} days and a decision-maker willing to evaluate the product. We track enrollment, activation, unique qualified introductions, eligible offers, first payments within {{pilot_offer_window_days}} days of a qualified offer (gross acquisition, attributed to the first qualified channel within {{qualification_overdue_days}} days before payment), and refunds separately once (excluding full refunds from retained acquisitions and reporting CAC on both denominators). Before judging offer-to-paid conversion, we wait for at least {{pilot_min_offers}} unique eligible offers with completed {{pilot_offer_window_days}}-day windows: at ≥ {{pilot_continue_conversion}} we continue validation; at ≥ {{pilot_investigate_conversion}} and < {{pilot_continue_conversion}} we investigate price, onboarding and perceived value; below {{pilot_investigate_conversion}} we reconsider the proposition.
- **Required throughput (planning assumptions):** Working backwards from annual gross additions including churn replacements ({{new_customers_y1}}, {{new_customers_y2}} and {{new_customers_y3}}), gross additions are allocated across direct / accountant / invoicing integrations as {{direct_share_y1}}/{{acct_share_y1}}/{{invoicing_share_y1}} in 2027, {{direct_share_y2}}/{{acct_share_y2}}/{{invoicing_share_y2}} in 2028 and {{direct_share_y3}}/{{acct_share_y3}}/{{invoicing_share_y3}} in 2029. This corrects any implication that {{active_firms_y1}} firms deliver every Year 1 customer: they are planned for {{acct_share_y1}} ({{acct_gross_y1}} gross additions), with direct sales covering {{direct_share_y1}}. Year-end active firm counts are provisional ({{active_firms_y1}}, {{active_firms_y2}}, {{active_firms_y3}}): 2027 follows a {{active_firms_quarterly_y1}} quarterly ramp ({{active_firm_months_y1}} active firm-months), and 2028–2029 use linear midpoint interpolation ({{active_firm_months_y2}} and {{active_firm_months_y3}} active firm-months). Dividing accountant gross additions by the planning conversion rates ({{intro_to_offer_rate}} intro→offer × {{pilot_continue_conversion}} offer→paid = {{intro_to_paid_rate}} gross; {{combined_yield}} net after {{claim_rate}} base refunds applied once in the cohort model) gives required qualified introductions:

  | Year | Mix (Dir / Acct / Inv) | Acct gross add | Active firms (end) | Active firm-mo | Req. intros | Req. paid / fm | Req. intros / fm |
  |---|---|---|---|---|---|---|---|
  | 2027 | {{direct_share_y1}} / {{acct_share_y1}} / {{invoicing_share_y1}} | {{acct_gross_y1}} | {{active_firms_y1}} ({{active_firms_quarterly_y1}}) | {{active_firm_months_y1}} | {{acct_intros_y1}} | {{acct_paid_per_fm_y1}} | {{acct_intros_per_fm_y1}} |
  | 2028 | {{direct_share_y2}} / {{acct_share_y2}} / {{invoicing_share_y2}} | {{acct_gross_y2}} | {{active_firms_y2}} (linear) | {{active_firm_months_y2}} | {{acct_intros_y2}} | {{acct_paid_per_fm_y2}} | {{acct_intros_per_fm_y2}} |
  | 2029 | {{direct_share_y3}} / {{acct_share_y3}} / {{invoicing_share_y3}} | {{acct_gross_y3}} | {{active_firms_y3}} (linear) | {{active_firm_months_y3}} | {{acct_intros_y3}} | {{acct_paid_per_fm_y3}} | {{acct_intros_per_fm_y3}} |

  The Year 1 gross additions ({{new_customers_y1}} total, {{acct_gross_y1}} accountant-sourced) are illustrative and will recompute once the monthly funding model (#137) updates Year 1 cohorts. Requiring {{acct_intros_per_fm_y1}} qualified introductions per active firm-month is aggressive and unverified, and is explicitly flagged for target or channel revision.
- **Reforecast at {{reforecast_firms}} active firms and weak-uptake plan:** Once the first {{reforecast_firms}} firms activate in Q2 2027, we reforecast before expanding: *observed paying customers per active firm-month × remaining planned active firm-months*. As an illustrative {{reforecast_share}}-of-plan sensitivity (not observed pilot results), {{reforecast_intros_per_fm_y1}} intros/firm-month ({{reforecast_paid_per_fm_y1}} paying/firm-month) reduces 2027 accountant additions to {{reforecast_acct_gross_y1}}, a {{reforecast_shortfall_y1}}-customer shortfall. Under weak uptake or a delayed launch, we do not compress referrals into fewer months or redirect missing customers to paid ads ({{paid_cac_low_eur}}–{{paid_cac_high_eur}} CAC exceeds the ≈ {{break_even_cac_eur}} break-even CAC): instead we lower customer targets, recruit more firms before scaling spend, or hold expansion until invoicing integrations launch in 2028, and enforce the {{gate_customers}}-customer Q4 Kill gate.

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
| {{tam_firms}} SMEs outside retail, hospitality and personal services in Portugal, 2024, sole traders included (the TAM) | Backup, notes | Derived in `report/market-and-business-case.md` from INE counts |
| {{price_eur}} a month per customer | Backup, notes | The group's price (ADR-0005): proposed at {{rejected_price_eur}}, raised to {{price_eur}} after the cost check; the Market Opportunity slide's price, not a source |
| {{unicorn_valuation_usd_b}} valuation | Backup, notes | The usual meaning of a unicorn, not a source |
| About {{revenue_multiple}}× revenue | Backup, notes | A rule of thumb, the team's assumption with no source (grilling record, decision 22) |
| ≈ {{unicorn_arr_eur_m}} ARR; ≈ {{unicorn_customers_k}} customers; ≈ {{unicorn_share}} of the TAM's SMEs | Backup, notes | Calculated below |
| {{target_y3}} customers in 2029 | Notes | The team's target (grilling record, decision 20), not a source |

### Calculations

- **Revenue needed:** {{unicorn_valuation_usd_b}} ÷ {{revenue_multiple}} = {{unicorn_arr_usd_m}} a year, taken as **about {{unicorn_arr_eur_m}} ARR**.
- **Customers needed:** {{unicorn_arr_eur_m}} ÷ ({{price_eur}} × 12) = {{unicorn_arr_eur_m}} ÷ {{price_year_eur}} ≈ {{unicorn_customers_nearest_100}}, so **about {{unicorn_customers_k}} customers**. Back the other way: {{unicorn_customers}} × {{price_eur}} × 12 = {{unicorn_check_arr_eur_m}} ≈ {{unicorn_arr_eur_m}}.
- **Share of the TAM:** {{unicorn_customers}} ÷ {{tam_firms}} SMEs outside retail, hospitality and personal services ≈ {{unicorn_share_1dp}}, so **about {{unicorn_share}}**.

All three depend on the {{price_eur}} price. If the price changes, they rescale.

### Caveats

- The calculation treats {{unicorn_arr_usd_m}} and {{unicorn_arr_eur_m}} as about equal. The euro is worth more than the dollar, so the revenue needed in euros is somewhat lower; at any likely rate the share of the TAM stays far above the 2029 target.
- The {{revenue_multiple}}× multiple has no source, and real multiples vary widely with growth and the market.
- {{unicorn_share}} is a share of the TAM, an upper bound: it still counts firms in other sectors that sell only to consumers or are paid at once, so the real share needed would be higher.
- Selling outcome data on sole traders to a credit bureau would raise the GDPR problem behind ADR-0002 (`docs/adr/0002-risk-levels-for-sociedades-only.md`). Whether a buyer could use that data, and under which limits, is for the group to agree.
