# Strategy slide

The Strategy slide and its backup slide on where the targets come from, in `slides/deck.md`; its two backup slides on ambition and exit are in the last section. The agreed text is decision 20 of the grilling record (`docs/grilling/2026-11-30-problem-vision-strategy.md`), its structure is decision 18, and the backup slide is decision 21; the product decisions behind the deck are proposed, pending group confirmation.

## Book references

The slide's footer reads "Overall metric: our own choice · Stages after Cagan 2017, p. 124 · Qualitative objective, outcome key results: Cagan 2017, p. 139 · Baseline and target: Ries 2011, p. 117 · Value and growth hypotheses: Ries 2011, p. 76 · 23: Informa D&B 2026 · 28%: Iberinform 2026.".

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
| 23 days late on average, national | Slide, backup | [Informa D&B, *Estudo de Pagamentos*, Jun 2026](https://blog.informadb.pt/wp-content/uploads/2026/07/20260608_Estudo_Pagamentos_SE.pdf), pp. 5–6 |
| 28% of firms ever charge late-payment interest (100% − 72%) | Slide, backup | [Iberinform, Jun 2026](https://www.iberinform.pt/noticias/detalle/72-das-empresas-nunca-aplicam-juros-de-mora) |
| 532,174 non-financial *sociedades*, 2024 | Backup, notes | [INE, *Empresas em Portugal 2024*](https://www.ine.pt/ngt_server/attachfileu.jsp?look_parentBoui=765497748&att_display=n&att_download=y), p. 3 |
| €15 a month per customer | Backup, notes | The group's price, agreed on 10 Dec 2026 with the Market Opportunity slide, not a source |
| €280k, the year-1 team's cost | Backup, notes | The team's capacity plan (grilling record, decision 21), not a source |
| ≈ 1,550 customers to break even; ≈ 1.5% of *sociedades* | Backup, notes | Calculated below |
| 300, 2,000 and 8,000 paying customers; ≥ 50%, ≥ 30%, ≥ 60% and ≥ 40% targets; more than 30 days late; 2 or more invoicing tools; 10 or fewer days late | Slide | The team's targets (grilling record, decision 20), not a source |
| Retention ≥ 70% at 6 months; CAC payback < 12 months; monthly churn < 3% | Slide, backup | Common SaaS benchmarks, team assumptions with no source (grilling record, decision 21) |

## Calculations

- **Break-even:** €280k ÷ (€15 × 12) = €280k ÷ €180 ≈ 1,556, so **about 1,550 customers**. This covers the year-1 team only; the full-cost monthly break-even is about 3,330 customers, early in 2029 (`report/market-and-business-case.md`).
- **Share of *sociedades*:** 8,000 ÷ 532,174 ≈ 1.50%, so **about 1.5%**.
- **Firms that ever charge interest:** 100% − 72% = **28%**.

All customer targets depend on the €15 price. If the price changes, they rescale.

## Caveats

- The break-even counts only the year-1 team's cost; it leaves out other costs and later hires.
- 8,000 customers are compared with *sociedades* only, while customers also include sole traders, so 1.5% is a rough share, not a market share.
- Retention, churn and CAC payback have no source: they are the team's reading of common SaaS benchmarks.
- No source shows that charging interest changes how clients pay, so the 2029 target on average days late is an ambition the 2027 and 2028 results will test.

## Backup slides: no unicorn, and the exit story

The two Q&A backup slides on ambition and exit, in `slides/deck.md`: no unicorn in 3 years (grilling record, decision 22) and why an acquirer would want us (decision 23), from `docs/grilling/2026-11-30-problem-vision-strategy.md`. The exit story stays off the Strategy slide and every other main slide. The product decisions behind it, outcome data as the moat and integrating with invoicing tools, are proposed, pending group confirmation.

### Book references

For the Go/No-go slide, the grilling record cites Kittlaus and Fricker's business case (decision 4), and the exit backup slide feeds it (decision 23). Kittlaus and Fricker define it as a way to weigh costs against benefits [@kittlaus2022, sec. 3.11.6]^["A decision support and planning approach for comparing the costs and benefits associated with a proposed initiative." (p. 109)].

Because absolute figures are uncertain, they ask for scenarios and a look at how sensitive the estimates are [@kittlaus2022, sec. 3.11.6]^["This can be done by looking at different scenarios (e.g. best, median, worst) and analyzing the risks, the sensitivity of the estimates to the risks, and contingencies, i.e. possible actions to mitigate those risks." (p. 109)]. The no-unicorn slide is one such scenario: it shows what the most ambitious outcome would take.

A business case is credible only when its assumptions are explicit [@kittlaus2022, sec. 3.11.6]^["A business case is credible when it is complete, balanced with important scenarios elaborated, and with underlying assumptions made explicit and accepted by all stakeholders." (p. 110)]. That is why the slide states the €15 price and the notes call the 10× multiple an assumption. On the benefit side, the exit slide gives the Go/No-go slide the case for what the company is worth to a buyer: outcome data and distribution to small businesses.

### Numbers

Every number on these two backup slides and in their speaker notes, with its source and page. The sourced numbers were checked against their sources on 2026-11-30.

| Number | Where | Source |
|---|---|---|
| 1,576,606 non-financial firms in Portugal, 2024, sole traders included | Backup, notes | [INE, *Empresas em Portugal 2024*](https://www.ine.pt/ngt_server/attachfileu.jsp?look_parentBoui=765497748&att_display=n&att_download=y), p. 3 |
| €15 a month per customer | Backup, notes | The group's price, agreed on 10 Dec 2026 with the Market Opportunity slide, not a source |
| $1 B valuation | Backup, notes | The usual meaning of a unicorn, not a source |
| About 10× revenue | Backup, notes | A rule of thumb, the team's assumption with no source (grilling record, decision 22) |
| ≈ €100 M ARR; ≈ 550k customers; ≈ 35% of firms | Backup, notes | Calculated below |
| 8,000 customers in 2029 | Notes | The team's target (grilling record, decision 20), not a source |

### Calculations

- **Revenue needed:** $1 B ÷ 10 = $100 M a year, taken as **about €100 M ARR**.
- **Customers needed:** €100 M ÷ (€15 × 12) = €100 M ÷ €180 ≈ 555,600, so **about 550k customers**. Back the other way: 550,000 × €15 × 12 = €99 M ≈ €100 M.
- **Share of firms:** 550,000 ÷ 1,576,606 ≈ 34.9%, so **about 35%**.

All three depend on the €15 price. If the price changes, they rescale.

### Caveats

- The calculation treats $100 M and €100 M as about equal. The euro is worth more than the dollar, so the revenue needed in euros is somewhat lower; at any likely rate the share of firms stays far above the 2029 target.
- The 10× multiple has no source, and real multiples vary widely with growth and the market.
- 35% is a share of all non-financial firms, sole traders included, not of the ones that sell to other businesses on payment terms, so the real share needed would be higher.
- Selling outcome data on sole traders to a credit bureau would raise the GDPR problem behind ADR-0002 (`docs/adr/0002-risk-levels-for-sociedades-only.md`). Whether a buyer could use that data, and under which limits, is for the group to agree.
