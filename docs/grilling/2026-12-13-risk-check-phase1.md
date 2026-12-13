# The risk check's Phase 1: what it honestly shows

Grilling session, 2026-12-13, the day before the presentation. Goal: decide what the risk check's Phase 1 shows now that only one public source passes, and what the MVP demo must drop. The test for each decision: the deck is graded by the professors and by two external product managers, so pick the option that is strongest to defend.

Facts at the time (`main` at 9f741d7):

- PR #77 (issue #61) found that only the Citius insolvency notices pass as risk-check data: free, no login, structured HTML, but no API and no reuse licence. The commercial register (€25 per company) and the filed annual accounts (€5 per company) fail: paid per company, no API ([research](../research/risk-check-data-sources.md)).
- The Citius page publishes PER, PEAP and PEVE notices as well as insolvency. PEAP is for natural persons.
- The deck still promised "a risk level and a recommended action": persona notes (`slides/deck.md:101`), the benchmark table's "Us" row (`:525`), the €30-report backup (`:585–598`), the legal backup (`:611`) and the stakeholders slide and notes (`:232`, `:241`). So did `docs/product.md:55` and the glossary's **Risk check**.
- The roadmap notes (`:356`) already said Phase 1 is Citius only and that reuse permission is needed before launch, but only in the notes.
- The MVP risk check (`docs/mvp/final-prompt.md` §4, `mvp/src/logic.js`) scored a baseline of 20, an insolvency notice +60, company age +20/+8, sector days late +15/+8, accounts not filed +10, and own history +10, into Low/Medium/High. Company age and accounts come from the failed sources.
- The sector benchmark (`sectorDaysLate` in `mvp/src/data.js`) has no source. The only public sector data is Banco de Portugal's Quadros do Setor: aggregates of average collection days, not days late.
- The MVP slide's image is the case screen. The risk-check score shows only in the live demo.

## Decisions

### What Phase 1 shows

1. **Phase 1 (2027) is a red-flag check with a recommended action, and gives no risk level** ([ADR-0007](../adr/0007-phase-1-recommended-action-not-risk-level.md)). For a *sociedade* it shows sourced red flags and one recommended action chosen by fixed rules, with the reasons listed. A level built from one public signal would rest on the sector average for most new clients, and a reviewer would see that.
2. **The rules:**
   - A Citius insolvency, PER or PEVE notice on the *sociedade* gives "ask for payment in advance". The fact names the procedure.
   - The customer's own history with the client (at least one paid invoice, more than 15 days late on average) gives "ask for a deposit and shorten the terms".
   - With no red flag, the action is standard terms plus the statutory-interest clause.
3. **The sector benchmark is context only.** It is shown as a fact and triggers no action, because no public source gives days late by sector.
4. **The risk level moves to Phase 2 (2029)**, learned from outcome data. ADR-0002 still holds: recommended actions and risk levels go to *sociedades* only. A sole trader gets facts and sector benchmarks; a Citius notice on a sole trader is shown only as a fact.

### The MVP demo

5. **Drop the company-age and accounts-filed factors**, and the `incorporated` and `accountsFiled` registry fields. Relabelling them as Phase 2 would be wrong: outcome data does not supply them either. Otherwise a PM asking "where does company age come from?" gets no answer, since the deck says that source failed.
6. **Tag each fact with its source:** "Citius insolvency notice", "Your invoices (SAF-T)", and "Sector benchmark: Banco de Portugal, Quadros do Setor (demo figure)". The demo data stays synthetic.

### The deck

7. **Wording where "risk level" appears:**
   - Benchmark table, "Us" row (`:525`): "**recommended action from red flags**".
   - Persona notes (`:101`): "the risk check flags warning signs and recommends terms".
   - Legal backup and stakeholders (`:611`, `:232`, `:241`): "recommended actions and, from 2029, risk levels for *sociedades* only".
   - Roadmap risk-check bars (`:320`, `:324`): unchanged; they already say Phase 1 is Citius and Phase 2 is outcome data.
   - `docs/product.md:55`: the same change as the deck.
8. **The Q&A answer** to "how do you get a risk level from one signal?", in the notes of the €30-report backup (`:585`):

   > "We don't. In 2027 the check gives no risk level. It shows red flags with their source: a Citius insolvency notice, and your own payment history with that client. The rules turn them into a recommended action: ask for payment in advance, ask for a deposit with shorter terms, or use standard terms with the interest clause. A score built from one public signal would claim more than it knows. The risk level comes in 2029, learned from outcome data: what actually happened after invoices went late. A €30 report gives you a level. We give you the terms to put in the quote, and the recovery flow if the client pays late anyway."

9. **Citius reuse permission is a launch dependency**, one line on the stakeholders slide under the Legal & Compliance team's Q1 sign-off. No new risks slide. The notes give the fallback: each check is one lookup per NIF on demand, not bulk reuse; if permission is refused, the check links the customer to the Citius search pre-filled with the NIF.

### Recording

10. **Glossary:** **Risk check** redefined (red flags and a recommended action in Phase 1, a risk level from Phase 2); new term **Red flag**; **Sociedade** and **Sole trader** now say "risk level or recommended action".
11. **ADR-0007** records decisions 1–4. ADR-0002's sentence on what a *sociedade* gets now points to it.
