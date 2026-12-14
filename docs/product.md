# Late-payment recovery: get paid on time, from the quote to the court

The group's chosen product concept and its current state. The status of each part is marked: nothing below "Chosen" has been grilled with the whole group yet. Settled decisions go into `docs/adr/`; terms go into [`GLOSSARY.md`](../GLOSSARY.md). The sourced research behind the numbers and the legal analysis is [`research/late-payment-recovery.md`](research/late-payment-recovery.md).

## Status

- **Chosen:** late-payment recovery for Portuguese freelancers and small companies. The professor agreed it is a suitable scope and advised the group to put the effort into it.
- **Constraints from research, not yet stress-tested:** self-service only, no success fee, paper injunção form, *sociedades*-only scoring. See [Constraints](#constraints).
- **Price, decided for the 3-year plan (2026-12-13):** €19/month, one subscription billed monthly ([ADR-0005](adr/0005-price-19-euros-a-month.md)). The 2027 Porto pilot adds the **Satisfaction guarantee**. See [Constraints](#constraints).
- **Confirmed (2026-11-30 grilling):** the repositioning, the risk check before the deal, integration with invoicing tools, the startup framing, and the Problem, Vision and Strategy slides. See [Proposed product](#proposed-product), the accepted ADRs in [`adr/`](adr/), and the record [`grilling/2026-11-30-problem-vision-strategy.md`](grilling/2026-11-30-problem-vision-strategy.md).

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

The criteria the group used to choose the idea, agreed with the professor:

1. The payer covers the fixed year-1 team of $300k ($45k PM, 4 × $40k engineers, $60k architect, $35k QA). B2B, ideally a product that makes or recovers money for the customer.
2. The market can be sized from reliable public sources (INE, Eurostat, regulators).
3. A real differentiator, not price, ideally with a "why now".
4. Defensible against competitors and against AI evolution:
   - *Competitor risk:* who already owns the customer. Platform risk (the tool the customer already uses) is usually the biggest.
   - *AI-evolution risk:* would ChatGPT, Copilot or an agent do it for free, or could anyone build it in a weekend?
   - The test: when the feature becomes cheap, what is left? Moats that survive are workflow or system-of-record ownership, proprietary data, distribution, network effects, and trust or legal accountability. A prompt is not a moat.
5. An MVP demoable by 14 December, AI-built, with its value visible in about 60 seconds.
6. A natural phased initiative, with assumptions testable on users reachable in Porto.

Tougher criteria were proposed but **not adopted yet**: evidence that people already pay for or work around the problem; urgency and frequency; unit economics including LLM cost (LTV:CAC ≥ 3, payback under 12 months); a cheap channel for the first 100 customers; the riskiest assumption testable in a week for under €100; a kill criterion set in advance; an answer to "why hasn't someone done this?"; value within a day. The three recommended for adoption are evidence of payment or workaround, unit economics, and a kill criterion.

## The professor's feedback

The idea as first pitched (reminders → interest → injunção) lacks an innovation that stops Moloni and other invoicing tools from copying it quickly. The professor suggested an **AI capability that estimates how likely a company is not to pay**. It adds value from the first contact with a client (for example, asking for payment in advance instead of monthly billing) and puts the product in the user's workflow from the start.

## Proposed product

*The group is framed as a standalone startup with an acquisition exit thesis.*

**Positioning.** Move from "recover late payments" to **"get paid on time, from the quote to the court"**.

**Front end: risk check before the deal.** The customer enters the prospective client's NIF and gets sourced **red flags plus a recommended action**: a deposit or advance payment, shorter payment terms, or a contract clause. In Phase 1 (2027) it gives no risk level: the red flags are Citius insolvency, PER or PEVE notices and the customer's own payment history with the client ([ADR-0007](adr/0007-phase-1-recommended-action-not-risk-level.md)). A risk level comes in Phase 2 (2029), learned from outcome data. A bare score is easy to buy elsewhere; the recommendation tied to the terms and to the recovery flow is the product. Recommended actions and, from 2029, risk levels go to *sociedades* only; sole traders get facts and sector benchmarks ([ADR-0002](adr/0002-risk-levels-for-sociedades-only.md)).

**Back end: recovery flow.** Reminder sequence → statutory interest calculation (10.40% + €40 per invoice) → injunção-ready paper form → tracking.

**Moat.** Invoicing tools know *when* invoices were paid. Only this product would know *what happened after they were late*: which reminder worked, who paid once interest was charged, which cases went to injunção, and how they ended. Combined with public signals (for example, insolvency notices on Citius), this outcome data compounds across customers.

**Go-to-market.** Integrate with invoicing tools (first by importing the SAF-T PT export, later through their APIs) and sell through them and through accountants, as an add-on and a possible acquisition target, not as a rival on reminders ([ADR-0003](adr/0003-integrate-with-invoicing-tools.md)).

**Strategy (2027–2029).** Recovery first (2027, 300 customers), then distribution through partners (2028, 2,000), then prevention learned from outcome data (2029, 8,000). The overall metric is the average days late on customers' invoices, from 23 to 10 or fewer. The full text is in the grilling record.

**MVP demo flow.** Enter a NIF → red flags and a recommended action → (later) the invoice is overdue → reminder → interest owed → prefilled injunção form.

## Constraints

These follow from the legal research. They are not yet stress-tested with the group.

- **Self-service tool only.** Under Lei 10/2024, negotiating debt collection is reserved to lawyers and *solicitadores* only when done "no interesse de terceiros" (art. 4.º n.º 5). A creditor using software to chase its own invoices acts in its own interest, so the product is legal. The creditor stays the sender and signatory of every message, and the vendor runs no negotiation. **Third-party collection** requires a separate company whose sole object is collection, with a supervising lawyer (art. 9.º). Advertising "we collect your debts" without that status is an offence (art. 12.º). Marketing copy must never say it.
- **No success fee.** A cut of recovered amounts looks like third-party collection, so no fee grows with the amounts recovered. Pricing is one subscription, €19/month, with risk checks (capped per month), reminders, the statutory interest and €40 fee, and the court claim pack included ([ADR-0005](adr/0005-price-19-euros-a-month.md)). The 2027 Porto pilot offers the **Satisfaction guarantee** (see [`GLOSSARY.md`](../GLOSSARY.md)). Dissatisfied customers can request their first three months back once, regardless of collections.
- **Paper injunção form.** Electronic filing on Citius is open only to lawyers and *solicitadores*, and there is no public API. The MVP generates a data sheet that follows the official paper form; Phase 1 (Q1) completes the print-sign-drop-off pack: the official Portaria 21/2020 form filled as a PDF, the exact court fee (DUC) with a payment guide, the competent court secretariat with what to bring, and a deadline tracker for the opposition window. The creditor files it. A lawyer is not required to file an injunção. Phase 2 is escalation to a partner lawyer or *solicitador*, where the law needs one: the partner files electronically for customers who don't want the paper route, and represents the customer if the client contests (*oposição*). The customer pays the partner directly. Until Phase 2 is built, a 2027 pilot customer who refuses paper or faces an *oposição* is referred by hand, with no code, to an independent *solicitador* vetted by the retained legal specialist ([grilling record](grilling/2026-12-14-issue-55.md)).
- **Score *sociedades* only.** Sole traders are natural persons, so an automated credit score on them falls under the GDPR and the SCHUFA ruling (CJEU C-634/21). Sole traders appear only in aggregated benchmarks.

## Competitors

Threat ranking:

1. **Invoicing tools** (InvoiceXpress, Moloni, TOConline, Sage 50 PT). Highest threat. They own the customer and the invoice data. InvoiceXpress already has payment alerts and Sage 50 PT has automatic reminders. They could copy reminders and the interest calculation quickly and have the best payment-date data for a risk score. They are unlikely to build the injunção end.
2. **Credit-information firms** (Iberinform / Crédito y Caución, Informa D&B). They already sell company risk scores in Portugal, so they threaten the risk check. Their SME prices set our price ceiling (unverified).
3. **Blue Screen IT Solutions (LMS).** Portuguese legal case-management software for credit recovery, from pre-litigation to litigation, with automatic notifications. It is sold per user, on-premises or in a private cloud, to high-volume creditors; a major Portuguese bank reportedly uses it with more than 20 law firms. It overlaps the recovery half but not the SME segment, and shows that recovery alone is not a differentiator. It moves up if it launches a cheap self-service SME plan or partners with an invoicing tool. Source: a single [Executive Digest article](https://executivedigest.sapo.pt/blue-screen-automacao-e-seguranca-na-recuperacao-de-credito-2/) (unverified).
4. **JuriGest, iBase (Braga).** Practice-management software for law firms (cases, deadlines, documents, billing). Low threat; possible Phase 2 partners for escalating a case to a *solicitador*. Sources: Stanford CodeX TechIndex entries only ([JuriGest](https://techindex.law.stanford.edu/companies/jurigest), [iBase](https://techindex.law.stanford.edu/companies/16205)).

## Risks

- Invoicing tools copy the reminder layer.
- The Ordem dos Advogados proposed in June 2024 to reverse Lei 10/2024. The law is unchanged so far.
- **Riskiest assumption:** SMEs fear damaging client relationships and will not chase clients or charge interest. This is the first thing to test.
- The EU Late Payment Regulation proposal (COM(2023) 533) is on the Commission's withdrawal list (Commission Work Programme 2027, 4 November 2026) but not yet formally withdrawn. Directive 2011/7/EU and DL 62/2013 stay in force. The net effect is judged neutral to positive, but the idea loses a "new law" why-now. The proposal's contents were recalled from memory, not researched.

## Unverified items

Check before they reach a slide:

- The competitor (§5) and GDPR (§6) sections of the research came from sub-agents and were not checked line by line.
- Whether Moloni and InvoiceXpress have public APIs.
- Iberinform and Informa D&B SME pricing for risk scores.
- Product and pricing pages for Blue Screen, JuriGest and iBase, and whether any offers a portal creditors use directly.
- Whether every certified invoicing tool's SAF-T PT export carries what the product needs (invoice dates, due dates, payment status).
- The court-fee unit for 2026, the typical injunção duration, and competitor feature details.
- TAM/SAM/SOM numbers. The method (INE company counts) is set; no numbers have been pulled.
- Which public or legal data can feed a risk model for *sociedades* (company accounts filed through IES are not fully public).

## Open decisions

- Persona: a freelancer, a small company, or an accountant as the channel?
- Whether to adopt any of the tougher selection criteria.
- **AI negotiation with the client** (option to investigate, outside the 3-year strategy; the AI drafts and the customer sends, per [ADR-0001](adr/0001-self-service-only.md)): should an AI agent negotiate, and with how much autonomy? Messages the AI drafts and the creditor approves and sends are self-service. An agent negotiating on its own in the creditor's name is a grey zone: art. 4.º n.º 6 treats a creditor's own agents as acting in its interest, unless collection is their main activity, and a collection-software vendor may fail that test (untested interpretation). Negotiating in our own name is third-party collection.
- **Sole-trader clients** (options to explore): a risk level after a DPIA and prior consultation with the CNPD, or an opt-in "good payer" profile that a sole trader shows prospective suppliers.
- **The national figure** (long-term ambition, not a target): being built into an invoicing platform by default, publishing aggregated sector benchmarks on how *sociedades* pay, or policy work could move Portugal's on-time share. None is proven.
- Roadmap shape (Now–Next–Later), from [the Roadmap grilling record](grilling/2026-12-12-roadmap.md): Now = reminders with interest and the court claim (Phase 1), plus the interview experiment; Next = the risk check on public data, a SAF-T import, the accountant partner portal and AI-adapted reminders. Integrations with invoicing tools are 2028, outside the year-1 roadmap. Later = outcome data and escalation to a partner *solicitador* (e-filing, or a contested claim). A possible Later option, not a commitment: an *art. 9.º sociedade* subsidiary, the only legal route to third-party collection and a success fee.
- The kill criterion for the first experiment, proposed in [the interview pass/fail record](grilling/2026-12-12-interview-success-metric.md): pass if ≥ 40% of owners would send a reminder charging interest + €40 on one of their own overdue invoices; if not, lead with the risk check before building more.

## Next steps

1. Confirm the proposed decisions and ADRs with the group, then grill the remaining open decisions and extend the glossary (injunção, juros de mora, NIF…).
2. Close the highest-value unverified items: invoicing-tool APIs, credit-bureau pricing, Blue Screen's SME offering, INE counts for TAM/SAM/SOM.
3. Draft about five interview questions and interview 5–10 owners of small B2B service *sociedades* in Porto (the 2027 beachhead, like Ana). Include: "Would you ask a new client for a deposit if a tool told you they're high risk?"
4. Outline the deck: Problem → Vision → Positioning → Market Opportunity → Strategy → Budget → Stakeholders → Go/No-go → Roadmap → Metrics → MVP.
