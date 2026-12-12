# Product Positioning

Grilling session, 2026-12-05. Goal: prepare the Product Positioning slides (point 3 of the assignment: persona, competition benchmark, key strengths, differentiators), which João owns in the group's split of the deck. The decisions below were grilled only by João and build on the Problem, Vision and Strategy record (`2026-11-30-problem-vision-strategy.md`): they are **proposed, pending group confirmation**.

## Framework

1. **The slides follow the course's Lecture 6, *Product Positioning*** (Melegati & Neves, 2026/27): the audience (roles, organisations, users and buyers), a named persona, direct and indirect competition, a competitive benchmark that guides decisions, key strengths and differentiators. Where the lecture and the books overlap, the lecture is cited, because the evaluators taught it.
2. **Two main slides**: one for the audience and persona, one for the competition, the differentiators and the key strengths. The assignment lists four items for positioning, and one slide would be too crowded for an executive audience. The detail goes on four backup slides.

## Audience and persona

3. **The 2027 beachhead customer is a small B2B services *sociedade*** in Porto: 2–10 people, such as an IT, design, engineering or marketing consultancy, that sells to other companies on payment terms. It narrows the Problem slide's group ("small businesses that sell to other businesses on payment terms", decision 10 of the earlier record) and matches the 2027 stage of the Strategy slide ("small B2B service firms in Porto, directly and through accountants"). In 2028–2029 it is the same kind of firm, nationally; sole traders stay in the Problem but outside the beachhead.
4. **Its owner is both the user and the buyer.** In a firm of 2–10 people the owner or managing partner (*sócio-gerente*) runs the invoicing and pays for the tools. The lecture asks to tell users from buyers and influencers (slide 8); here they are the same person.
5. **The *contabilista certificado* is the channel and an influencer, not the persona and not the buyer.** The accountant is in the channel from 2027, and becomes the growth engine with national reach in 2028, but does not suffer the problem (decision 10 of the earlier record). On the slide it is a small "channel" box beside the persona.
6. **One persona on the slide.** Cagan: "Focus on one target market or persona at a time." (p. 133, checked against the PDF in the earlier record.)
7. **A named proto-persona, labelled as a hypothesis.** The lecture asks for a named persona with goals, needs, behaviours and frustrations, and warns that "A useful persona is grounded in research, not just guesswork." (slide 11). Nobody has been interviewed yet, so every trait is tied to a secondary source where one exists, and the slide says the persona is to be validated in 5–10 interviews in Porto (the experiment in `docs/product.md`, next step 3).
8. **The persona card:**

    > **Ana, 38, *sócia-gerente* of a 6-person design and IT consultancy in Porto.** Sells to companies on 30–60 day terms.
    > - **Behaviour today:** invoices in Moloni, tracks late payments in a spreadsheet, chases by email when she remembers. Nobody in the firm works in finance.
    > - **Frustrations:** two or three clients always pay late; she doesn't charge the interest the law grants, to protect the relationship; she doesn't know how to take an unpaid invoice to court (the *injunção*).
    > - **Goal:** get paid on time without losing clients. She wants to know before the deal who is likely to pay late, and to chase and charge interest quickly and politely.

    The frustrations follow the Problem slide's sources: 72% of firms never charge late-payment interest and two in three delay chasing to protect the relationship (Iberinform 2026). The firm size, the terms and the invoicing tool are assumptions. "20–60 invoices a month" stays in the notes as an assumption, not on the slide.
9. **Ana's clients are companies**, so the risk level applies to them ([ADR-0002](../adr/0002-risk-levels-for-sociedades-only.md)). A sole-trader client gets facts and sector benchmarks only.
10. **Anti-persona:** a large company with a credit-control team, which already uses collection agencies or enterprise software. Named in the notes only.

## Competition

11. **Five groups, direct and indirect**, after the lecture's definition (slide 14):
    1. **Do nothing**, a spreadsheet and email, or asking the accountant (indirect, a substitute). First on the slide, because it is what most firms use: 72% never charge the interest.
    2. **Invoicing tools**: Moloni, InvoiceXpress, Sage 50, TOConline (direct on reminders). They are both the biggest threat and the planned channel ([ADR-0003](../adr/0003-integrate-with-invoicing-tools.md)), so the slide marks them "threat and partner".
    3. **Company risk reports**: eInforma (Informa D&B) and Iberinform (direct on the risk check).
    4. **Dunning software**: Chaser, Paidnice, Upflow (direct on reminders, not sold in Portugal).
    5. **Collection and legal services**: Intrum, Atradius Collections, law firms, Blue Screen LMS (indirect: someone else recovers the debt).

    The Odoo module "PT Juros de Mora" and the free injunção templates appear only in the backup table, ready for the Q&A.
12. **The main slide shows a 2×2 map with category names only, the backup the full table.** The map's axes are what part of the problem a product covers (before the deal, after the due date, or both) and whom it is built for (large creditors, through quotes, lawyers and success fees, or small businesses, self-service at a few euros a month). We sit alone in "both, for small businesses". The backup table compares every competitor on the same criteria (lecture, slide 15): risk check, reminders, statutory interest and €40, injunção, Portuguese invoicing integration, and entry price.
13. **No prices on the main slides.** The lecture and the assignment say price is not a good long-term differentiator (slide 20). The prices go on the backup table and to the Market Opportunity teammate.
14. **The benchmark guides decisions** (lecture, slides 15–16). What it changes:
    - Risk reports are cheap and self-service (eInforma, €30 a report, 5 free on sign-up). A risk level alone is no differentiator, so the **recommended action** must carry it.
    - The interest calculation exists in Portugal (the Odoo module, €89.44) and injunção templates are free. Each piece exists somewhere, but no product chains them.
    - Invoicing tools start at €3–8.33 a month, and InvoiceXpress's collection alerts need its €29 plan. That anchors the price the Market Opportunity slide sets.
    - No dunning product supports Portuguese invoicing tools or the injunção.

## Differentiators and key strengths

15. **Three differentiators**, each something the customer cares about and hard to copy quickly (lecture, slide 20):
    1. **The whole chain in one place**, from the customer's own invoices: risk check, reminders, interest and €40, injunção form. Today that takes three or four separate tools, or none.
    2. **A recommended action with the risk level**: what to do (ask for a deposit, shorten the terms, add a contract clause) as well as who is risky.
    3. **Built for Portuguese law**: DL 62/2013 interest and the injunção form, which foreign dunning software doesn't offer, read from Portuguese invoicing tools through SAF-T.

    "Interest calculated automatically" is not a differentiator on its own, because the Odoo module already does it.
16. **Three key strengths**, named as such on the slide, as the assignment requires. The lecture calls them "unfair advantages", a reflection on the product rather than a comparison (slide 19). Each states how it brings market gains:
    1. **Outcome data that compounds**: what happened after each late invoice. More customers give better recommendations, which bring more customers. Invoicing tools know only when an invoice was paid.
    2. **Distribution through invoicing tools and accountants** ([ADR-0003](../adr/0003-integrate-with-invoicing-tools.md)): reaching customers in the tools they already use.
    3. **Legal design for Portugal**: self-service under Lei 10/2024 ([ADR-0001](../adr/0001-self-service-only.md)) and risk levels for *sociedades* only under the GDPR ([ADR-0002](../adr/0002-risk-levels-for-sociedades-only.md)), so the product is legal to sell and to use.

    These match the backup slide "Why an acquirer would want us" (outcome data and distribution).
17. **Honesty about the moat goes in the notes**: the strongest strength, outcome data, is built over time and is thin at launch. The slide dates it to 2029.

## Backup slides

18. **(a) The full benchmark**: every competitor on the same criteria, with entry prices and sources.
19. **(b) "Why won't Moloni copy us?"**: they could copy the reminders, and the interest and the injunção form are easy to copy too (an Odoo module and free forms exist). The defence is focus (an €8/month invoicing tool has little reason to build recovery and court workflows for a minority of its users) and, from 2029, the outcome data. In 2027 it is speed and the integration. Since we integrate with them, they are a channel and a possible acquirer. *(Revised 2026-12-10 after Alef's review: the injunção end is no longer called a moat.)*
20. **(c) "Why not just buy a €30 risk report?"**: a report says who is risky, not what to do, and it doesn't connect to recovery. Learning from outcomes is the 2029 stage.

    **(d) "Does €15 a month pay for itself for Ana?"** (added 2026-12-10): she pays it on top of her invoicing tool; reminders alone cost €29/month at InvoiceXpress; one €40 fee a month covers it twice; if she won't charge it, the value is invoices paid ≥ 30% sooner.

## Glossary

21. **Slide words follow [`GLOSSARY.md`](../../GLOSSARY.md):** "customer" for our customer (the assignment's "user and buyer" only in that label), "client" for whom the customer invoices, "risk check" and "risk level" for our product, "score" only for competitors' products, never "debt collection" or *cobrança* for what we do.

## Checked facts

Checked on 2026-12-05 against the pages below. Prices exclude VAT unless stated.

| Claim | Source |
|---|---|
| InvoiceXpress from €3/month (X3, yearly), €9 (X10, monthly); collection alerts only from the X500 plan, €29/month (€24 yearly); API on all plans | [Plans](https://www.invoicexpress.com/planos-precos), [Alertas de cobrança](https://invoicexpress.com/alertas-cobranca) |
| Moloni from €8.33/month (Base, yearly) to €19.99 (Pro), checked 10 Dec 2026; the €3.50 mOn plan is gone; no reminders or late interest listed | [Plans](https://www.moloni.pt/planos/) |
| Sage 50 PT sends automatic reminders before and after the due date (v2025.01) | [Sage community, v2025.01 release notes](https://communityhub.sage.com/pt/sage-50cloud-portugal/f/novidades/237825/sage-50---novidades-versao-2025-01) |
| TOConline about €9/month, sold through the accountant; public API | [OCC price list, May 2026](https://www.occ.pt/sites/default/files/public/2026-05/TOConline-Precario.pdf), [API docs](https://api-docs.toconline.pt/) |
| Odoo module "PT Juros de Mora", €89.44: DL 62/2013 interest, €40, demand letter | [Odoo Apps](https://apps.odoo.com/apps/modules/19.0/pt_juros_mora) |
| eInforma: risk report €30, plans €11–30/month, 5 free reports on sign-up | [eInforma](https://www.einforma.pt/seleccao-contrato) |
| Iberinform Insight View from €150 (Lite) | [Iberinform](https://www.iberinform.pt/produtos/insightview) |
| Chaser €239–1,079/month; no Portuguese integrations | [Chaser pricing](https://www.chaserhq.com/pricing) |
| Paidnice $69–389+/month, late fees on all plans; Xero, QuickBooks, Odoo | [Paidnice pricing](https://www.paidnice.com/pricing) |
| Upflow quote only; no Portuguese integrations | [Upflow pricing](https://upflow.io/pricing) |
| Atradius Collections: success fee and set-up fee (UK FAQ) | [Atradius FAQ](https://agora.atradiuscollections.com/uk/faq) |
| A free fillable injunção form exists, with no automation | [forms-legal.com](https://forms-legal.com/pt/portugal/financial/debt/requerimento-injuncao-portugal) |
| A creditor may file the injunção on paper without a lawyer; only lawyers and *solicitadores* must file on Citius | `docs/research/late-payment-recovery.md` §2 (Portaria 220-A/2008 art. 5.º; Portaria 21/2020) |

Not found: TOConline's reminder and interest features, Blue Screen LMS's prices or any SME plan, Intrum Portugal's fees. Sage 50 PT's price comes from a search snippet only (its price page refused the request), so it stays off the slides. forms-legal.com says filing is Citius-only; that is wrong for a creditor filing on paper (research §2).

## To agree with teammates

- **Everyone:** the persona (decisions 3–9), before the Market Opportunity slide sizes the SAM on it.
- **Market Opportunity (C):** the competitor prices above as input for the price, proposed at €15/month (€180 a year). Invoicing tools start at €3–8.33 a month and collection alerts cost €29 a month at InvoiceXpress; eInforma sells a risk report for €30.
- **Roadmap (D):** the persona interviews (decision 7), with *sociedade* owners in the 2027 beachhead, are the first experiment. A SAF-T import belongs in year 1, because the 2027 baselines come from each customer's invoice history. Integrations with two or more invoicing tools (key strength 2) are the 2028 stage, so they are not a Next initiative on the year-1 roadmap. Accountants are in the channel from 2027.
- **Accountant incentive (proposed by João, 10 Dec 2026, pending group confirmation):** the accountant recommends us because clients with healthy cash flow pay the accountant's fees on time. No referral fee, so the €15 economics don't change.
- **MVP (E):** the demo should show differentiator 1, the chain, and the recommended action of differentiator 2.

## References

- **Melegati & Neves, Lecture 6, *Product Positioning*, Product Management 2026/27, FEUP**: slide 8 (users, buyers and influencers), slide 11 (persona, "A useful persona is grounded in research, not just guesswork."), slide 14 (direct and indirect competition), slides 15–16 (benchmark), slide 19 (key strengths, "unfair advantages"), slide 20 (differentiators, price).
- **Cagan, *INSPIRED*, 2nd ed., 2017**, p. 133: "Focus on one target market or persona at a time." (checked in the earlier record).
