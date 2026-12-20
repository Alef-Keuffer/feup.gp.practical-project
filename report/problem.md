# Problem slide

The Problem slide and its estimates backup slide, in `slides/deck.md`. The agreed text is decision 12 of the grilling record (`docs/grilling/2026-11-30-problem-vision-strategy.md`).

## Book references

The slide's footer reads "Problem statement after Kittlaus & Fricker 2022, pp. 55–56 (Fig. 3.2)".

Kittlaus and Fricker describe the problem without the solution, and include how the customer would judge a successful product [@kittlaus2022, sec. 3.1.3]^["The problem to be addressed by the product is described in a solution-neutral manner and explains the pain-points addressed by the solution as well as the criteria used for evaluating product success from the customer perspective." (p. 55)]. That is why the slide shows no product, and why its last row says what a successful solution would do.

The slide's four rows, "the problem of", "affects", "the impact of which is" and "a successful solution", follow their problem-statement template [@kittlaus2022, sec. 3.1.3]^["Fig. 3.2 Example of a problem and position statement" and "Figure 3.2 illustrates the template." (p. 56)]. The template's last row reads "a successful solution"; the slide adds "would" so the row reads as a sentence.

## Numbers

Every number on the slide, in its speaker notes and on the backup slide, with its source and page. All were checked against their sources on 2026-11-30.

| Number | Where | Source |
|---|---|---|
| {{on_time_share}} of Portuguese firms pay within terms | Slide | [Informa D&B, *Estudo de Pagamentos*, Jun 2026](https://blog.informadb.pt/wp-content/uploads/2026/07/20260608_Estudo_Pagamentos_SE.pdf), pp. 5–6 |
| Second-to-last of 37 countries (only Bulgaria is worse) | Slide | [Informa D&B blog, Jul 2026](https://blog.informadb.pt/2026/07/empresas-portuguesas-estao-entre-as-que-mais-se-atrasam-nos-pagamentos-em-todo-o-mundo/) |
| {{never_charge_share}} of firms never charge late-payment interest | Slide, backup | [Iberinform, Jun 2026](https://www.iberinform.pt/noticias/detalle/72-das-empresas-nunca-aplicam-juros-de-mora) |
| Two in three firms delay chasing to protect the relationship | Slide | [Iberinform, Jun 2026](https://www.iberinform.pt/noticias/detalle/72-das-empresas-nunca-aplicam-juros-de-mora) |
| 60% of firms pay their own suppliers late because they are paid late | Slide | Intrum, *European Payment Report 2026*, via [DN/Lusa](https://www.dn.pt/empresas/recebimentos-tardios-levam-60-das-empresas-portuguesas-a-atrasar-pagamentos-diz-estudo) |
| {{late_revenue_share}} of revenue received late | Backup | Intrum, *European Payment Report 2026*, via [DN/Lusa](https://www.dn.pt/empresas/recebimentos-tardios-levam-60-das-empresas-portuguesas-a-atrasar-pagamentos-diz-estudo) |
| {{statutory_rate}} statutory interest rate for commercial transactions (DL 62/2013), 2H 2026 | Backup | [Aviso 16623/2026/2, *Diário da República*](https://files.diariodarepublica.pt/2s/2026/07/127000000/0006800068.pdf) |
| {{days_late}} days late on average | Backup | [Informa D&B, *Estudo de Pagamentos*, Jun 2026](https://blog.informadb.pt/wp-content/uploads/2026/07/20260608_Estudo_Pagamentos_SE.pdf), pp. 5–6 |
| {{turnover_eur_bn}} turnover of the {{sociedades}} non-financial *sociedades* (€551,751 M), 2024 | Backup | [INE, *Empresas em Portugal 2024*](https://www.ine.pt/ngt_server/attachfileu.jsp?look_parentBoui=765497748&att_display=n&att_download=y), p. 3 |
| ≈ {{late_cash_eur_bn}} received late a year; ≈ {{late_interest_eur_m}} of statutory interest a year; {{ever_charge_share}} | Slide, backup | Estimates, calculated below |

The slide's "(Informa D&B / CRIBIS 2026)" is Informa D&B's study above. Its international comparison gives its source as "CRIBIS, Payment Study 2026", with data for December 2025 ([Informa D&B, Jun 2026](https://blog.informadb.pt/wp-content/uploads/2026/07/20260608_Estudo_Pagamentos_SE.pdf), pp. 11–13).

## Estimates

The euro figures on the slide are estimates, calculated from the numbers above:

- **Cash received late:** {{turnover_eur_bn}} × {{late_revenue_share}} ≈ {{late_cash_eur_bn_1dp}}, rounded to **≈ {{late_cash_eur_bn}} a year**.
- **Statutory interest owed:** {{late_cash_eur_bn}} × {{statutory_rate}} × {{days_late}}/365 ≈ {{late_interest_eur_bn}}, so **≈ {{late_interest_eur_m}} a year**. This is an upper bound. It mixes sources (INE's turnover, Intrum's share received late, Informa D&B's average days late), and it applies the commercial rate to all late revenue.
- **Our share at {{target_y3}} customers:** {{target_y3}} ÷ {{sociedades}} sociedades ≈ {{customers_share_of_sociedades}}, so ≈ {{customers_late_cash_eur_m}} of the late cash. Cutting their days late from {{days_late}} to the {{days_late_target}}-day target cuts the statutory interest by {{late_interest_eur_m}} × {{customers_share_of_sociedades}} × (1 − {{days_late_target}}/{{days_late}}) ≈ **{{customers_interest_saved_eur_m}} a year**, {{customers_interest_saved_share}} of it. This is an upper bound: it counts our customers as average sociedades, whose turnover includes the large firms.
- **Firms that ever charge interest:** 100% − {{never_charge_share}} = **{{ever_charge_share}}**.

## Caveats

- The Intrum figures ({{late_revenue_share}} and 60%) come from DN/Lusa's report of the *European Payment Report 2026*; the original report was not checked.
- The Iberinform article quotes a statutory rate of 8.87%, which doesn't match the *Diário da República*. The estimate uses the *Diário da República*'s {{statutory_rate}}.
- No source shows that charging interest changes how clients pay.
