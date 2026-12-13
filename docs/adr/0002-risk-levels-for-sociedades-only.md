---
status: accepted
---

# Risk levels for *sociedades* only

A sole trader is a natural person, so the GDPR applies to everything about the business. Under CJEU C-634/21 (SCHUFA), producing a score that third parties draw strongly on when deciding whether to contract is itself an automated decision under art. 22, prohibited unless a contract with the scored person, a law, or their explicit consent allows it. None applies: the contract is between our customer and the sole trader, Portugal has no credit-bureau law, and the scored person has not consented. The CNPD also rules out automated decisions on creditworthiness (Deliberação 156/2009). So the risk check gives a recommended action (Phase 1) and a risk level (Phase 2, [ADR-0007](0007-phase-1-recommended-action-not-risk-level.md)) only for a *sociedade*; for a sole trader it shows facts (public insolvency notices, the customer's own history with that client) and sector benchmarks. This leaves about 1.04 M sole traders without a score.

## Considered options

- **Score sole traders after a DPIA and prior consultation with the CNPD.** Kept as an option to explore; a 3-year strategy cannot depend on a regulator's timeline.
- **An opt-in "good payer" profile** that a sole trader shows to prospective suppliers, with explicit consent. Kept as a Later option.
