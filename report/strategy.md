# Strategy slide

The Strategy slide and its backup slide on where the targets come from, in `slides/deck.md`. The agreed text is decision 20 of the grilling record (`docs/grilling/2026-11-30-problem-vision-strategy.md`), its structure is decision 18, and the backup slide is decision 21; the product decisions behind the deck are proposed, pending group confirmation.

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
| €15 a month per customer | Backup, notes | A placeholder price, to agree with the Market Opportunity slide (grilling record, decision 21), not a source |
| €280k, the year-1 team's cost | Backup, notes | The team's capacity plan (grilling record, decision 21), not a source |
| ≈ 1,550 customers to break even; ≈ 1.5% of *sociedades* | Backup, notes | Calculated below |
| 300, 2,000 and 8,000 paying customers; ≥ 50%, ≥ 30%, ≥ 60% and ≥ 40% targets; more than 30 days late; 2 or more invoicing tools; 10 or fewer days late | Slide | The team's targets (grilling record, decision 20), not a source |
| Retention ≥ 70% at 6 months; CAC payback < 12 months; monthly churn < 3% | Slide, backup | Common SaaS benchmarks, team assumptions with no source (grilling record, decision 21) |

## Calculations

- **Break-even:** €280k ÷ (€15 × 12) = €280k ÷ €180 ≈ 1,556, so **about 1,550 customers**.
- **Share of *sociedades*:** 8,000 ÷ 532,174 ≈ 1.50%, so **about 1.5%**.
- **Firms that ever charge interest:** 100% − 72% = **28%**.

All customer targets depend on the €15 placeholder price. If the price changes, they rescale.

## Caveats

- The break-even counts only the year-1 team's cost; it leaves out other costs and later hires.
- 8,000 customers are compared with *sociedades* only, while customers also include sole traders, so 1.5% is a rough share, not a market share.
- Retention, churn and CAC payback have no source: they are the team's reading of common SaaS benchmarks.
- No source shows that charging interest changes how clients pay, so the 2029 target on average days late is an ambition the 2027 and 2028 results will test.
