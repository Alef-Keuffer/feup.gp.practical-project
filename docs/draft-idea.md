# Draft idea: get paid on time, from the quote to the court

Written 2026-11-28 from the group's handoff notes. This is the starting context for the project. Nothing here has been grilled with the whole group yet: the status of each part is marked. Decisions go into `docs/adr/` once settled; terms go into `GLOSSARY.md`.

## Status

- **Chosen:** the late-payment / debt-collection idea (Idea 2). The professor agreed it is a suitable scope and advised the group to put the effort into it. The other two ideas (a self-hosted SOC 2/ISO compliance agent, and "Pacto", a Netflix watch-together feature) are dropped.
- **Constraints from research, not yet stress-tested:** self-service only, no success fee, paper injunção form, *sociedades*-only scoring. See [Constraints](#constraints).
- **Proposed, not yet grilled:** the repositioning, the risk check before the deal, and the go-to-market stance. See [Proposed product](#proposed-product).

## Dates

- Early feedback (everything up to Product Strategy): last class of November 2026.
- Final 15-minute executive presentation with a live AI-built MVP demo: **14 December 2026**.

## Problem

Portuguese freelancers and small companies are paid late, and they rarely use the tools the law gives them. The statutory late interest and the *injunção* procedure exist, but they are tedious, so most people just wait.

Numbers from the research (each must be checked against its source before it goes on a slide):

- Only **20.2%** of Portuguese companies pay within the agreed terms. The average delay is about 23 days, and 5.6% pay more than 90 days late. Portugal ranks second-to-last of 37 countries (Informa D&B, June 2026).
- **72%** of Portuguese companies never charge the late-payment interest they are owed, and only 2% charge it systematically (Crédito y Caución / Iberinform, June 2026).
- The statutory commercial late-interest rate is **10.40%** in the second half of 2026, plus **€40** compensation per invoice (DL 62/2013).
- Late receipts cause **60%** of Portuguese companies to pay their own suppliers late, and **10.27%** of revenue arrives late (Intrum European Payment Report 2026).
- Portugal had **1,576,606** non-financial enterprises in 2024: 1,044,432 *empresas individuais* and 532,174 *sociedades* (INE).

## Selection criteria

Agreed with the professor:

1. The payer covers the fixed year-1 team of $300k ($45k PM, 4 × $40k engineers, $60k architect, $35k QA). B2B, ideally a product that makes or recovers money for the customer.
2. The market can be sized from reliable public sources (INE, Eurostat, regulators).
3. A real differentiator, not price, ideally with a "why now".
4. Defensible against competitors (platform risk) and against AI evolution. A prompt is not a moat.
5. An MVP demoable by 14 December, AI-built, with its value visible in about 60 seconds.
6. A natural phased initiative, with assumptions testable on users reachable in Porto.

Tougher criteria were proposed but **not adopted yet**: evidence that people already pay for or work around the problem; urgency and frequency; unit economics including LLM cost (LTV:CAC ≥ 3, payback under 12 months); a cheap channel for the first 100 customers; the riskiest assumption testable in a week for under €100; a kill criterion set in advance; an answer to "why hasn't someone done this?"; value within a day. The three recommended for adoption are evidence of payment or workaround, unit economics, and a kill criterion.

## The professor's feedback

The idea as first pitched (reminders → interest → injunção) lacks an innovation that stops Moloni and other invoicing tools from copying it quickly. The professor suggested an **AI capability that estimates how likely a company is not to pay**. It adds value from the first contact with a client (for example, asking for payment in advance instead of monthly billing) and puts the product in the user's workflow from the start.

## Proposed product

*Proposed, not yet grilled with the group.*

**Positioning.** Move from "recover late payments" to **"get paid on time, from the quote to the court"**.

**Front end: risk check before the deal.** The user enters the prospective client's NIF and gets a risk level **plus a recommended action**: a deposit or advance payment, shorter payment terms, or a contract clause. A bare score is easy to buy elsewhere; the recommendation tied to the terms and to the collection flow is the product.

**Back end: recovery flow.** Reminder sequence → statutory interest calculation (10.40% + €40 per invoice) → injunção-ready paper form → tracking.

**Moat.** Invoicing tools know *when* invoices were paid. Only this product would know *what happened after they were late*: which reminder worked, who paid once interest was charged, which cases went to injunção, and how they ended. Combined with public signals (for example, insolvency notices on Citius), this outcome data compounds across customers.

**Go-to-market.** Integrate with invoicing tools through their APIs and position the product as an add-on or a channel partner (and a possible acquisition target), not as a rival on reminders.

**MVP demo flow.** Enter a NIF → risk level and suggested terms → (later) the invoice is overdue → reminder → interest owed → prefilled injunção form.

## Constraints

These follow from the legal research. They are not yet stress-tested with the group.

- **Self-service tool only.** Under Lei 10/2024, negotiating debt collection is reserved to lawyers and *solicitadores* only when done "no interesse de terceiros" (art. 4.º n.º 5). A creditor using software to chase its own invoices acts in its own interest, so the product is legal. Collecting *for* clients requires a separate company whose sole object is collection, with a supervising lawyer (art. 9.º). Advertising "we collect your debts" without that status is an offence (art. 12.º). Marketing copy must never say it.
- **No success fee.** A cut of recovered amounts looks like collecting for third parties. Pricing is a subscription plus a flat fee per filing.
- **Paper injunção form.** Electronic filing on Citius is open only to lawyers and *solicitadores*, and there is no public API. The MVP generates the official paper form, which the creditor files. A lawyer is not required to file an injunção. A *solicitador* partnership for e-filing is the Phase 2 candidate.
- **Score *sociedades* only.** Sole traders are natural persons, so an automated credit score on them falls under the GDPR and the SCHUFA ruling (CJEU C-634/21). Sole traders appear only in aggregated benchmarks.

## Competitors

Threat ranking:

1. **Invoicing tools** (InvoiceXpress, Moloni, TOConline, Sage 50 PT). Highest threat. They own the customer and the invoice data. InvoiceXpress already has payment alerts and Sage 50 PT has automatic reminders. They could copy reminders and the interest calculation quickly and have the best payment-date data for a risk score. They are unlikely to build the injunção end.
2. **Credit-information firms** (Iberinform / Crédito y Caución, Informa D&B). They already sell company risk scores in Portugal, so they threaten the risk check. Their SME prices set our price ceiling (unverified).
3. **Blue Screen IT Solutions (LMS).** Portuguese enterprise software for credit recovery, from pre-litigation to litigation, sold per user to high-volume creditors. It overlaps the recovery half but not the SME segment. It shows that recovery alone is not a differentiator. Source: a single Executive Digest article (unverified).
4. **JuriGest, iBase.** Practice-management software for law firms. Low threat; possible Phase 2 partners for escalating a case to a *solicitador*.

## Risks

- Invoicing tools copy the reminder layer.
- The Ordem dos Advogados proposed in June 2024 to reverse Lei 10/2024. The law is unchanged so far.
- **Riskiest assumption:** SMEs fear damaging client relationships and will not chase clients or charge interest. This is the first thing to test.
- The EU Late Payment Regulation proposal (COM(2023) 533) is on the Commission's withdrawal list. Directive 2011/7/EU and DL 62/2013 stay in force. The net effect is judged neutral to positive, but the idea loses a "new law" why-now.

## Unverified items

Check before they reach a slide:

- Whether Moloni and InvoiceXpress have public APIs.
- Iberinform and Informa D&B SME pricing for risk scores.
- Product and pricing pages for Blue Screen, JuriGest and iBase, and whether any offers a portal creditors use directly.
- The court-fee unit for 2026, the typical injunção duration, and competitor feature details.
- TAM/SAM/SOM numbers. The method (INE company counts) is set; no numbers have been pulled.
- Pricing. €15/month is a placeholder; at that price about 1,500 paying customers (about 0.3% of Portuguese companies) cover the year-1 team.
- Which public or legal data can feed a risk model for *sociedades* (company accounts filed through IES are not fully public).

## Open decisions

- Persona: a freelancer, a small company, or an accountant as the channel?
- Pricing and packaging: is the risk check part of the subscription or paid per check?
- Positioning against invoicing tools: compete, integrate, or partner?
- The kill criterion for the first experiment.
- Whether to adopt any of the tougher selection criteria.
- Roadmap shape (Now–Next–Later): Now = MVP plus the interview experiment; Next = the risk check and integrations; Later = the *solicitador* e-filing partnership (proposal only).

## Next steps

1. Grill the open decisions with the group. Record the glossary (injunção, juros de mora, requerente, *sociedade*, NIF…) and ADRs (self-service only, no success fee, risk check before the deal, *sociedades*-only scoring, integrate with invoicing tools).
2. Close the highest-value unverified items: invoicing-tool APIs, credit-bureau pricing, Blue Screen's SME offering, INE counts for TAM/SAM/SOM.
3. Draft about five interview questions and interview 5–10 freelancers and SME owners in Porto. Include: "Would you ask a new client for a deposit if a tool told you they're high risk?"
4. Outline the deck: Problem → Vision → Positioning → Market Opportunity → Strategy → Budget → Stakeholders → Go/No-go → Roadmap → Metrics → MVP.

## Sources

The sourced research behind the numbers and the legal analysis is `research/late-payment-recovery.md` in the group's shared Drive folder (`practical-project/`, outside this repo). It lists every source and every unverified claim in full.
