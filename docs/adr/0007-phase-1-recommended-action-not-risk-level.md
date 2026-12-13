---
status: accepted
---

# Phase 1 risk check gives a recommended action, not a risk level

Only one public source passes as risk-check data: the Citius insolvency notices, which are free and readable by a program but have no API and no reuse licence ([research](../research/risk-check-data-sources.md)). The commercial register and the filed annual accounts are paid per company and have no API, so company age and late accounts are not available. A Low/Medium/High level built from one public yes/no signal, the customer's own history and a sector average would claim more than it knows: for most new clients it would rest on the sector alone. So in Phase 1 (2027) the risk check shows sourced **red flags** and a **recommended action** chosen by fixed rules, and gives no score or level. A Citius insolvency, PER or PEVE notice leads to "ask for payment in advance". The customer's own history (at least one paid invoice, more than 15 days late on average) leads to "ask for a deposit and shorten the terms". With no red flag, the action is standard terms plus the statutory-interest clause. The sector benchmark is shown as context and triggers nothing, because no public source gives days late by sector. The risk level moves to Phase 2 (2029), learned from outcome data. [ADR-0002](0002-risk-levels-for-sociedades-only.md) still holds: recommended actions and risk levels go to *sociedades* only.

## Considered options

- **A risk level with its inputs named.** Rejected: the level would be driven by the sector average for most clients, and a reviewer would see that quickly.
- **Keep company age and late accounts, relabelled as Phase 2.** Rejected: outcome data does not supply them either. They come back only if Portugal publishes company data under the EU High-Value Datasets rules (Implementing Regulation (EU) 2023/138), which it has not.
- **Buy the register and accounts per company** (€25 and €5 a check). Rejected for 2027: a cost per check against a €19 subscription.

## Consequences

- The MVP drops the company-age and accounts-filed factors and tags each fact with its source.
- Citius has no reuse licence. Reuse permission is a launch dependency in the Legal & Compliance team's Q1 sign-off. Each check is one lookup per NIF on demand, not bulk reuse. If permission is refused, the check links the customer to the Citius search pre-filled with the NIF.
