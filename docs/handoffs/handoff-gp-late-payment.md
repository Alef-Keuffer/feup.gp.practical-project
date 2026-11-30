# Handoff: GP practical project — late-payment recovery (chosen front-runner)

## Context
- Course: Product Management (GP), FEUP MESW, Porto. Group of 4–5.
- Brief: `docs/assets/assignment.pdf` (repo root) — read it, don't restate it.
- Dates: written 2026-11-24. Optional early feedback (everything up to Product Strategy) by the **last class of November**. Final 15-min exec presentation + live AI-built MVP demo on **14 December**.
- Earlier handoff (idea shortlist before this session): `practical-project/handoffs/handoff-gp-ideas-1-2.md`.
- Readings for framing: `Mandatory Reading/` (Cagan *INSPIRED*, Ries *Lean Startup*, Pichler).

## Criteria used to choose the problem
Derived from the brief, then sharpened in discussion:
1. **Payer covers the fixed Y1 team cost** — 1 PM $45k + 4 eng × $40k + architect $60k + QA $35k = **$300k/yr** (before shared stakeholders). Go/No-go must be defensible within 2–3 years → clear B2B payer; ideally the product **makes or recovers money** for the customer.
2. **Sizeable with public, reliable sources** (INE, Eurostat, regulators) for TAM/SAM/SOM.
3. **Real differentiator, not price** — ideally a "why now".
4. **Defensibility on two axes** (user added this explicitly):
   - *Competitor risk* — who already owns the customer; platform risk (the tool the customer already uses) is usually the biggest.
   - *AI-evolution risk* — would ChatGPT/Copilot/agents do it free, or can anyone build it in a weekend?
   - Test: when the feature becomes cheap, what's left? Moats that survive: workflow/system-of-record ownership, proprietary data, distribution, network effects, trust/legal accountability. A prompt is not a moat.
5. **MVP demoable by 14 Dec**, AI-buildable, value visible in ~60 s.
6. **Natural phased initiative + testable assumptions** with users reachable in Porto.

## Ranking reached (and why)
1. **Late-payment recovery** — legal as self-service, measured pain, no full-chain competitor, viable business case. **Front-runner.**
2. SME public-funding copilot — not researched; high AI risk (drafting/matching commoditising); moat only if pivoted to post-award management; EU funding-cycle risk.
3. Restaurant demand forecasting — POS vendors own the data.
4. Clinic no-shows — **researched and demoted**: Doctoralia (ES/BR) and Fresha already do automatic waitlist backfill; Doctoralia sells clinic SaaS; SOM sketch ~€0.1–0.2M/yr ≪ $300k. Report: `practical-project/research/clinic-no-shows.md`.
5. Cyber Resilience Act (unanalysed), 6. European Accessibility Act (crowded, Shopify risk, AI absorbs fixing), 7. AI Act (rejected).

## Late-payment recovery — current state
Idea: software for PT freelancers/SMEs that runs reminder sequence → statutory interest calc → injunção-ready form → tracking. Possible moat: cross-customer debtor payment-behaviour data.

**Full research (read first):** `practical-project/research/late-payment-recovery.md` — sourced findings, TAM/SAM/SOM scaffold, and the full UNVERIFIED list. Not re-verified by the main session; the competitor (§5) and GDPR (§6) sections came from sub-agents and weren't checked line by line.

**Design decisions that follow from the research (not yet stress-tested with the user):**
- Position strictly as a **self-service tool the creditor uses** (Lei 10/2024 reserves collection negotiation "no interesse de terceiros"). Never market "we collect your debts".
- **Drop the success fee** → subscription + flat per-filing fee. A collect-for-you service would need a separate art. 9.º company.
- "Prefilled injunção" = generated paper form (Citius e-filing is lawyers/solicitadores only, no API). Candidate **phased initiative**: Phase 2 = solicitador partnership for e-filing.
- Debtor-data network limited to *sociedades*; sole traders only as aggregated benchmarks (GDPR / SCHUFA C-634/21).
- Pitch hook: 72% of companies never charge the late interest they're owed (10.40% + €40/invoice).
- Rough break-even (placeholder €15/mo ARPA): ~1,500 paying customers ≈ 0.3% of PT companies — needs real pricing input.

**EU Late Payment Regulation (COM(2023) 533)**: on the Commission's withdrawal list (CWP 2027, 4 Nov 2026), not yet formally withdrawn. Directive 2011/7/EU + DL 62/2013 stay. Net effect judged roughly neutral-to-positive (problem won't be legislated away; lose a "new law" why-now). Proposal contents were recalled from memory, not researched.

**Open risks:** invoicing tools (Moloni, InvoiceXpress, TOConline…) copying the reminder layer; Ordem dos Advogados push (Jun 2024) to reverse Lei 10/2024; SMEs fearing damage to client relationships (riskiest assumption — first experiment).

## Suggested next steps
1. Grill the idea to settle: persona (freelancer vs small company vs accountant as channel), pricing, positioning vs invoicing tools (compete vs integrate/partner), moat, Q&A answers. Record decisions per the user's CLAUDE.md (grilling produces decisions, not code).
2. Draft ~5 interview questions; group interviews 5–10 freelancers/SME owners in 2–3 days (test: will they chase clients / charge interest?).
3. Close the highest-value UNVERIFIED items before they reach slides (court-fee unit 2026, injunção duration, competitor feature pages).
4. Outline Problem → Vision → Positioning → Investment case → Strategy for the November feedback class.

## Suggested skills
- `mattpocock-skills:grilling` — stress-test persona, pricing, moat, Q&A.
- `mattpocock-skills:domain-modeling` — glossary (injunção, juros de mora, requerente…) and ADRs for the decisions above.
- `mattpocock-skills:research` — close UNVERIFIED items / competitor feature checks.
- `mattpocock-skills:prototype` — sanity-check the MVP flow once scope is set.
- Artifact `quickstart` with `intent: "slides"` — for the exec deck later.
