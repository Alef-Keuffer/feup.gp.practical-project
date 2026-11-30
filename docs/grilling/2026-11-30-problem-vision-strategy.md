# Problem, Vision and Strategy

Grilling session, 2026-11-30. Goal: prepare the Problem/Opportunity, Product Vision and Product Strategy slides, which Alef owns in the group's split of the deck. The product decisions below were grilled only by Alef: they are **proposed, pending group confirmation**.

## Framing

1. **We are a standalone startup.** The executive team is the founders and board, and acquisition is an exit thesis. The assignment's "shared resources" stakeholders become part-time hires, contractors or advisors.
2. **One slide each** for Problem, Vision and Strategy, with speaker notes and backup slides for Q&A.
3. **Sources.** The slides carry short book references (for example "Cagan 2017, p. 124"). Full citations go in the optional justification PDF, written in pandoc Markdown so [`citation-check`](https://github.com/Alef-Keuffer/citation-check) can check it. The course readings are preferred wherever they fit. The books never enter this repo, which is public.
4. **gonogo.team is not a source.** It is a vendor guide with no named author and no citations, ending in a sales pitch. For the Go/No-go slide, Kittlaus & Fricker §3.11.6 fits better (see References).

## Product decisions (proposed)

5. **The product baseline is "get paid on time, from the quote to the court"**: a risk check before the deal plus the recovery flow, as in `docs/product.md`.
6. **The risk check gives a risk level and a recommended action**, for *sociedades* only. Sole traders get facts and sector benchmarks ([ADR-0002](../adr/0002-risk-levels-for-sociedades-only.md)). Scoring sole traders after a DPIA and CNPD consultation, and an opt-in "good payer" profile, are options to explore.
7. **The moat is outcome data that compounds across customers.** Public data on the company covers only the cold start.
8. **Integrate with invoicing tools, and sell through them and through accountants** ([ADR-0003](../adr/0003-integrate-with-invoicing-tools.md)).
9. **The AI drafts and the customer sends** ([ADR-0001](../adr/0001-self-service-only.md)). Autonomous AI negotiation is an option to investigate, outside the 3-year strategy.

## Problem slide

10. **Who has the problem:** small businesses (sole traders and small *sociedades*) that sell to other businesses on payment terms. The persona is the Positioning slide's job; the Problem slide stays one level broader. Accountants are a channel, not the sufferer.
11. **The root problem has two sides:** small businesses give credit blind, then don't use the remedies the law grants when the client pays late.
12. **The slide follows Kittlaus & Fricker's statement that doesn't mention the solution** (Fig. 3.2, p. 56) and shows no product. The agreed text:

    > **Portuguese small businesses act as their clients' unpaid bank.**
    > - **The problem of:** giving credit to clients blind, then not using the remedies the law grants when the client pays late.
    > - **affects:** small businesses that sell to other businesses on payment terms. Only 20.2% of Portuguese companies pay within terms, second-to-last of 37 countries (Informa D&B / CRIBIS 2026).
    > - **the impact of which is:** ≈ €370 M a year of statutory interest is owed, and 72% of firms never charge it. ≈ €57 bn of cash arrives late, so 60% of firms then pay their own suppliers late. Two in three firms delay chasing to protect the relationship.
    > - **a successful solution would:** show before the deal who is likely to pay late and which terms protect against it, and when a client is late, recover the money plus interest quickly without losing the client.

13. **The euro figures are labelled estimates** and their calculation goes on a backup slide:
    - €551.8 bn turnover of *sociedades* (INE 2024) × 10.27% of revenue received late (Intrum 2026) ≈ **€57 bn received late a year**.
    - €57 bn × 10.40% × 23/365 days ≈ **€370 M a year of statutory interest**. This is an upper bound, because it mixes sources and applies the commercial rate to all late revenue.
    - The Market Opportunity slide owns TAM/SAM/SOM; agree the figures with that teammate so the slides match.

### Checked numbers

All were checked against their sources on 2026-11-30:

| Claim | Source |
|---|---|
| 20.2% pay within terms; 65.2% up to 30 days late; 9.0% 30–90 days; 5.6% over 90 days; average delay 23 days | [Informa D&B, Jun 2026](https://blog.informadb.pt/wp-content/uploads/2026/07/20260608_Estudo_Pagamentos_SE.pdf), pp. 5–6 |
| Portugal second-to-last of 37 countries, only Bulgaria worse | [Informa D&B blog, Jul 2026](https://blog.informadb.pt/2026/07/empresas-portuguesas-estao-entre-as-que-mais-se-atrasam-nos-pagamentos-em-todo-o-mundo/) |
| Portugal's on-time share between 14% and 25% from 2007 to 2025, against an EU rise from 41% to 52% | Informa D&B, Jun 2026, p. 13 |
| The chart marks the EU late-payment directive (transposed in 2013); Portugal stays between 14% and 21% from 2013 to 2025 | Informa D&B, Jun 2026, p. 13 |
| Bottom five of 37 countries on time: Israel 30%, Hong Kong 27%, UAE 22%, Portugal 20%, Bulgaria 19% | Informa D&B, Jun 2026, p. 11 |
| 72% never charge late-payment interest; 2% do so systematically; two in three firms delay collection to protect the relationship | [Iberinform, Jun 2026](https://www.iberinform.pt/noticias/detalle/72-das-empresas-nunca-aplicam-juros-de-mora) |
| 10.27% of revenue received late; 60% pay suppliers late because they are paid late | Intrum EPR 2026, via [DN/Lusa](https://www.dn.pt/empresas/recebimentos-tardios-levam-60-das-empresas-portuguesas-a-atrasar-pagamentos-diz-estudo) (the original report was not checked) |
| 10.40% statutory rate for commercial transactions under DL 62/2013, 2H 2026 | [Aviso 16623/2026/2](https://files.diariodarepublica.pt/2s/2026/07/127000000/0006800068.pdf) |
| 1,576,606 non-financial enterprises: 1,044,432 *empresas individuais*, 532,174 *sociedades* | [INE 2024](https://www.ine.pt/ngt_server/attachfileu.jsp?look_parentBoui=765497748&att_display=n&att_download=y), p. 3 |
| €551,751 M turnover of *sociedades* | [INE 2024](https://www.ine.pt/ngt_server/attachfileu.jsp?look_parentBoui=765497748&att_display=n&att_download=y), p. 3 |

The Iberinform article quotes a rate of 8.87%, which doesn't match the Diário da República; use 10.40%. No source shows that charging interest changes how payers behave.

## Vision slide

14. **Format:** one sentence about the customer's outcome, plus three bullets on what is true by 2029. The bullets follow Pichler's vision box (p. 39); the horizon is within Cagan's 2–5 years (p. 123). Don't cite Pichler for the horizon: he says the vision covers the next product version (p. 30).
15. **The agreed text:**

    > **Every small business in Portugal gets paid on time, for every job.**
    > By 2029:
    > - **Before the deal:** they know how likely a client is to pay late, and which terms protect them.
    > - **After the due date:** chasing, charging the interest the law grants, and going to court take minutes, not weeks, and don't cost the client relationship.
    > - **Across our customers:** paying late stops being free, and their clients pay on time far more often than the national 20%.
    >
    > *Long term: Portugal pays on time like the rest of Europe.*

16. **The national figure is an ambition, not a target.** The first draft claimed Portugal would leave the bottom five by 2029. That was dropped:
    - Portugal hasn't moved in 18 years, and the EU late-payment directive had no effect there (Informa 2024 blog).
    - Leaving the bottom five needs more than 30% on time.
    - When a client short on cash pays our customers first, it pays its other suppliers later instead.
    - A few thousand customers can't take credit for a national figure.

    The levers that could move it at scale (being built into an invoicing platform by default, publishing aggregated sector benchmarks on how *sociedades* pay, policy work) go on a backup slide.

## Strategy slide

17. **Horizon:** 3 years, 2027–2029. Year 1 matches the capacity plan and the Now–Next–Later roadmap.
18. **Structure:** a sequence of stages (Cagan, p. 124), one qualitative objective per year with outcome key results (Cagan, p. 139), each with a baseline and a target (Ries, p. 117). Stage 1 tests the value hypothesis and stage 2 the growth hypothesis (Ries, p. 76). There is also one overall metric across the stages, presented as our own choice: none of the readings defines a "north-star metric", and Kittlaus & Fricker use "North Star" for the vision (p. 55).
19. **Recovery comes before prevention.** A risk model is only as good as its outcome data, and recovery is where that data comes from. A basic risk check on public data still ships in 2027, so the differentiator is visible in the MVP.
20. **The agreed text** (baselines measured from each customer's imported invoice history):

    > **Overall metric:** average days late on our customers' invoices, from 23 (national) to 10 or fewer by 2029.
    >
    > **2027 · Recovery: small businesses chase late invoices and charge interest** (value hypothesis; small B2B service firms in Porto, directly and through accountants; basic risk check on public data)
    > - 300 paying customers
    > - ≥ 50% of customers charge statutory interest on at least one late invoice (nationally only 28% ever do)
    > - Customers' late invoices paid ≥ 30% sooner than in their own history
    > - 6-month retention ≥ 70%
    >
    > **2028 · Distribution: getting paid is built into the tools small businesses already use** (growth hypothesis; integrations with 2 or more invoicing tools, an accountant channel, national reach)
    > - 2,000 paying customers
    > - ≥ 50% of new customers come through partners or accountants
    > - CAC payback < 12 months, monthly churn < 3%
    >
    > **2029 · Prevention: safer terms before the deal, learned from outcome data**
    > - 8,000 paying customers
    > - ≥ 60% of new *sociedade* clients risk-checked before the first invoice
    > - Invoices where the recommended action was followed are ≥ 40% less likely to go more than 30 days late
    > - Average days late ≤ 10

21. **Where the targets come from:**
    - **Customers:** at the €15/month placeholder price, the year-1 team (€280k) breaks even at about 1,550 customers. 8,000 is about 1.5% of the 532k *sociedades*.
    - **Retention, churn and CAC payback:** common SaaS benchmarks, team assumptions with no source.
    - Rescale all of them if the Market teammate changes the price.
22. **No unicorn in 3 years.** A $1 B valuation at about 10× revenue needs about €100 M ARR, which is about 550k customers at €15/month, or 35% of Portuguese firms. Giant growth would need EU expansion and a higher price per customer, a story beyond 2029.
23. **The exit story stays off the Strategy slide.** "Why an acquirer would want us" (outcome data plus distribution to small businesses; buyers such as invoicing platforms or credit bureaus) goes on a Q&A backup slide and in speaker notes.

## To agree with teammates

- **Everyone:** the startup framing (decision 1) and the proposed product decisions (5–9).
- **Positioning:** the persona sits inside decision 10. Integration with invoicing tools (ADR-0003) is part of the positioning.
- **Market Opportunity:** the €15 placeholder price behind the targets, and the €57 bn and €370 M estimates.
- **Capacity plan and stakeholders:** in a startup, stakeholders are part-time hires, contractors or advisors.
- **Go/No-go:** cite Kittlaus & Fricker §3.11.6 instead of gonogo.team. The exit backup slide (decision 23) feeds it.

## References

Each passage was checked word for word against text extracted from the course PDFs. Pages are the printed page numbers.

- **Cagan, *INSPIRED*, 2nd ed., 2017**
  - p. 123: "The product vision describes the future we are trying to create, typically somewhere between two and five years out."
  - p. 124: "The product strategy is our sequence of products or releases we plan to deliver on the path to realizing the product vision."
  - p. 129: "Fall in love with the problem, not with the solution."
  - p. 133: "Focus on one target market or persona at a time."
  - p. 139: "1. Objectives should be qualitative; key results need to be quantitative/measurable. 2. Key results should be a measure of business results, not output or tasks."
  - p. 140: "one to three objectives, with one to three key results each is typical"
  - p. 179: the opportunity assessment's four questions (objective, key results, customer problem, target market).
- **Pichler, *Agile Product Management with Scrum*, 2010**
  - p. 25: "The vision should communicate the essence of the future product in a concise manner and describe a shared goal that provides direction but is broad enough to facilitate creativity."
  - p. 27: "The product vision is usually concise if it passes Moore’s elevator test."
  - p. 39: "the Scrum team selects a product name, a graphical representation of the product, and three bullet points that would sell the product"
  - p. 30, conflicts with our horizon: "As the future is uncertain, the vision should cover the next product version."
- **Kittlaus & Fricker, *Software Product Management*, 2nd ed., 2022**
  - p. 51: "Normally a strategy covers a time span of about 1–5 years in the future"
  - p. 55: "The problem to be addressed by the product is described in a solution-neutral manner and explains the pain-points addressed by the solution as well as the criteria used for evaluating product success from the customer perspective."
  - p. 55: "The product vision is the “guiding star” or “North Star” for the strategy and the product team."
  - p. 56: Fig. 3.2, the problem-statement template.
  - p. 110: "A business case is credible when it is complete, balanced with important scenarios elaborated, and with underlying assumptions made explicit and accepted by all stakeholders."
  - p. 128: "Once the product strategy is defined, business measures or key performance indicators (KPIs) are needed for continuous tracking and analysis of the business performance of the product."
  - p. 131: "While so-called vanity metrics make a company feel good, they do not provide actionable insight."
- **Ries, *The Lean Startup*, 2011**
  - p. 76: "The two most important assumptions are the value hypothesis and the growth hypothesis."
  - p. 117: "Innovation accounting works in three steps: first, use a minimum viable product to establish real data on where the company is right now."
  - p. 143: "For a report to be considered actionable, it must demonstrate clear cause and effect. Otherwise, it is a vanity metric."
