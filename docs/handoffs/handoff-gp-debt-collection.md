# Handoff: GP practical project — late-payment / debt-collection idea (chosen)

Written 2026-11-28 to be dropped into the project repo as context.

## Context

- Course: Product Management (GP – Gestão de Produto), FEUP MESW, Porto. Group of 4–5.
- Repo: this repo. Read its `README.md` and `AGENTS.md` first. The assignment is `docs/assets/assignment.pdf`. Domain docs: `GLOSSARY.md` and `docs/adr/` at the repo root (neither exists yet). Decision records go in `docs/grilling/`. Issues: GitHub via `gh` (`docs/agents/issue-tracker.md`).
- Dates: the early-feedback deadline (everything up to Product Strategy, last class of November) is now. The final 15-minute exec presentation plus live AI-built MVP demo is on **14 December 2026**.
- The user's global CLAUDE.md says grilling sessions produce decisions, not code; implementation happens in later per-ticket sessions.

## Sources already written (don't duplicate; read them)

- **Main research:** `practical-project/research/late-payment-recovery.md` (outside the repo, one level up). It holds the sourced findings on Lei 10/2024, the injunção procedure, the 10.40% rate and €40 compensation, the 72% statistic, the competitor table, GDPR, the TAM/SAM/SOM scaffold, and the full UNVERIFIED list. Consider copying it into the repo (e.g. `docs/research/`) so the repo is self-contained.
- **Earlier handoff:** `handoff-gp-late-payment.md` (same folder). It has the original design decisions: self-service tool only, no success fee, paper injunção form, solicitador partnership as Phase 2, debtor data limited to *sociedades*. The decisions are repeated briefly below.
- **Rejected ideas** (for the "why not X" Q&A): the compliance analysis is in `handoff-gp-compliance-idea.md` (same folder), and the clinic no-shows analysis is in `practical-project/research/clinic-no-shows.md`.

## What happened in this session

1. **Email to the professor.** The group sent its selection criteria, three ideas, ranked arguments against each, and how each fits the brief:
   - Idea 1: a self-hosted SOC 2/ISO compliance agent, which replaced the earlier AI Act framing.
   - Idea 2: late-payment recovery.
   - Idea 3: "Pacto", a Netflix watch-together feature.
2. **The professor's reply** (paraphrased):
   - The criteria are fine.
   - Idea 2 is a suitable scope. However, it lacks an innovation that stops Moloni and other invoicing tools from copying it fast. The professor suggests an **AI capability that estimates the likelihood that a company won't pay**. It adds value from the start (e.g., ask for payment in advance instead of monthly billing) and puts the product in the flow from the beginning.
   - Be pragmatic: pick a problem and put the effort into Idea 2. Ideas 1 and 3 are effectively dropped.
3. **Idea 2 is now the chosen idea.**

## Selection criteria (agreed with the professor)

1. The payer covers the fixed year-1 team: $300k ($45k PM + 4×$40k engineers + $60k architect + $35k QA). B2B, ideally the product makes or recovers money for the customer.
2. The market can be sized with reliable public sources (INE, Eurostat, regulators).
3. A real differentiator, not price; ideally a "why now".
4. Defensible against competitors (platform risk) and against AI evolution (a prompt is not a moat).
5. An MVP demoable by 14 December, AI-built, with value visible in about 60 seconds.
6. A natural phased initiative, with assumptions testable on users reachable in Porto.

Tougher criteria were proposed but **not yet adopted**: evidence that people already pay or work around the problem; urgency and frequency; unit economics including LLM cost (LTV:CAC ≥ 3, payback < 12 months); a named cheap channel for the first 100 customers; the riskiest assumption testable in a week for under €100; a kill criterion set in advance; an answer to "why hasn't someone done this?"; value within a day. The recommended three were evidence of payment or workaround, unit economics, and a kill criterion.

## Proposed product direction (not yet grilled with the group)

- **Reposition** from "recover late payments" to **"get paid on time, from the quote to the court"**.
- **New front end (the professor's suggestion):** a risk check before the deal. The user enters the client's NIF and gets a risk level **plus a recommended action**: a deposit or advance payment, shorter terms, a contract clause. A bare score is easy to buy elsewhere; the recommendation tied to terms and to the collection flow is the product.
- **Existing back end:** reminder sequence → statutory interest (10.40% + €40 per invoice, DL 62/2013) → injunção-ready paper form → tracking.
- **Moat argument:** invoicing tools know *when* invoices were paid. Only we would know *what happened after they were late*: which reminder worked, who paid once interest was charged, which cases went to injunção and the outcome. Combine that with public signals (e.g., insolvency notices on Citius). That outcome data compounds across customers.
- **Constraints carried over:**
  - The product is a self-service tool the creditor uses (Lei 10/2024), never "we collect for you".
  - Subscription plus a flat fee per filing; no success fee.
  - Citius e-filing is lawyers/solicitadores only, so the MVP generates a paper form. Phase 2 is a solicitador partnership.
  - Score only *sociedades*, not sole traders: automated credit scoring of individuals runs into GDPR (SCHUFA, C‑634/21).
- **Go-to-market stance:** integrate with invoicing tools via their APIs and position as an add-on or channel (a possible acquirer), not a rival on reminders.
- **MVP demo flow:** enter the NIF → risk level and suggested terms → (later) the invoice is overdue → reminder → interest owed → prefilled injunção form.
- **New interview question:** "Would you ask a new client for a deposit if a tool told you they're high risk?"

## Competitive picture (threat ranking from this session)

1. **Invoicing tools (InvoiceXpress, Moloni, TOConline, Sage 50 PT).** Highest threat. They already own the customer and the invoice data. InvoiceXpress already has payment alerts and Sage 50 PT has automatic reminders. They could copy reminders and the interest calculation quickly, and they have the best payment-date data to build a risk score themselves. They are unlikely to build the injunção/legal end.
2. **Credit-information firms (Iberinform / Crédito y Caución, Informa D&B).** They already sell company risk scores in Portugal, so they threaten the new risk-check part. Their SME prices set our price ceiling (**unverified**).
3. **Blue Screen IT Solutions (LMS).** Portuguese legal case-management software for credit recovery, covering pre-litigation through litigation, with automatic notifications. It is sold per user, on-premises or private cloud, and built for high-volume creditors; a major PT bank reportedly uses it with more than 20 law firms. It overlaps our recovery half, but it is an enterprise product. It moves up if it launches a cheap self-service SME plan or partners with an invoicing tool. Use it as proof that recovery alone is not a differentiator. Source: Executive Digest (single publication, unverified): https://executivedigest.sapo.pt/blue-screen-automacao-e-seguranca-na-recuperacao-de-credito-2/
4. **JuriGest, iBase (Braga).** Law-firm practice-management software (cases, deadlines, documents, billing). Low threat; they are **potential Phase 2 integration partners**: escalate a case to a solicitador's software, prefilled. Sources: Stanford CodeX TechIndex entries only (https://techindex.law.stanford.edu/companies/jurigest, https://techindex.law.stanford.edu/companies/16205).

## Unverified (check before slides)

- Whether Moloni / InvoiceXpress have public APIs. They are believed to, but this was not checked.
- Iberinform and Informa D&B SME pricing for risk scores.
- Blue Screen, JuriGest and iBase product and pricing pages. Only press and directory entries were seen; check whether any has a portal the creditor uses directly.
- The unverified items listed in `research/late-payment-recovery.md` (court-fee unit for 2026, injunção duration, competitor feature details).
- TAM/SAM/SOM: the method (INE company counts) is set, but no numbers have been pulled.
- Pricing. €15/month is a placeholder; at that price about 1,500 paying customers break even.
- What public or legal data can feed a risk model for *sociedades* in Portugal (company accounts via IES are not fully public).

## Open decisions for the next session

- Persona: a freelancer, a small company, or an accountant as the channel?
- Pricing and packaging: is the risk check part of the subscription or charged per check?
- Positioning against invoicing tools: compete, integrate, or partner?
- Kill criterion for the first experiment.
- Whether to adopt any of the tougher criteria.
- Structure of the Now‑Next‑Later roadmap: Now = MVP plus the interview experiment; Next = the risk check and integrations; Later = the solicitador e-filing partnership (proposal only).

## Suggested next steps

1. Copy `research/late-payment-recovery.md` into the repo and commit it with this handoff.
2. Run a grilling session to settle the open decisions. Record a `GLOSSARY.md` (injunção, juros de mora, requerente, *sociedade*, NIF…) and ADRs (self-service only, no success fee, risk check before the deal, *sociedades*-only scoring, integrate with invoicing tools).
3. Close the highest-value unverified items: invoicing-tool APIs, credit-bureau pricing, Blue Screen's SME offering, INE counts for TAM/SAM/SOM.
4. Draft about five interview questions and run 5–10 interviews with Porto freelancers and SME owners.
5. Outline the deck: Problem → Vision → Positioning → Market Opportunity → Strategy → Budget → Stakeholders → Go/No-go → Roadmap → Metrics → MVP.

## Suggested skills

- `mattpocock-skills:grilling`: settle persona, pricing, positioning and the kill criterion. Decisions only, no code (per the user's CLAUDE.md).
- `mattpocock-skills:domain-modeling`: write `GLOSSARY.md` and the ADRs in `docs/adr/` (see `docs/agents/domain.md`).
- `mattpocock-skills:research`: close the unverified items with primary sources.
- `mattpocock-skills:prototype`: sanity-check the MVP flow (NIF → risk → terms → recovery).
- Artifact `quickstart` with `intent: "slides"`: for the exec deck.
