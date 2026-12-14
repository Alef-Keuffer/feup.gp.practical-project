# Invoicing partnerships

## Round 1 — Commercial hypothesis

No agreement is signed. These decisions guide the 2028 distribution plan under [ADR-0003](../adr/0003-integrate-with-invoicing-tools.md).

1. The customer subscribes through the platform at the existing €19 monthly price. We own and support the product.
2. Recurring subscription revenue sharing is an acceptable fallback. Compare alternatives before choosing terms.
3. An invoicing distribution partner provides technical integration and active promotion. The specific placement and commitments remain open.
4. Test whether platforms value incremental revenue, faster delivery of Portuguese late-payment recovery features and improved customer retention. The 2027 pilot can provide evidence of customer demand. Platform incentives still need separate validation.
5. Include compensation in the financial base case and test alternative terms for their effects on profitability and funding needs. The current model has yet to incorporate this decision.

## Round 2 — Partner offer and validation

6. Prefer a first-year share of subscription payments if the economics support it. Accept unpaid promotion if available. Reserve lifetime sharing for negotiation. The rate and cost treatment remain open.
7. Synchronise invoices and require promotion in context, for example when a customer opens an overdue invoice. Ideally the customer can preview a recovery action before subscribing.
8. We maintain the recovery workflows, calculations and documentation and handle specialised support. Test whether the platform values the development and maintenance effort it could save.
9. Offer a limited, non-exclusive pilot. Measure adoption among eligible customers, platform revenue, retention, support workload and payment outcomes before expanding.
10. Begin commercial discovery alongside the 2027 Porto pilot and seek written interest before substantial integration work. Keep production integrations in 2028.

## Round 3 — Partnership economics

11. Model a 15% share of subscription payments during the first twelve months from first payment. Test 10% and 25%. These are negotiation hypotheses. No platform has accepted them.
12. Add commission to the existing incremental acquisition cost without assuming savings. Track monthly payouts separately from acquisition commitments.
13. Pay only the invoicing distribution partner credited with the first qualified introduction in the 90 days preceding first payment. Connecting an existing subscription earns no commission.
14. Only payments retained after refunds earn commission. Where the satisfaction guarantee applies, release accrued commission after the refund window. Cancellation stops future accrual. Resubscription does not restart the original twelve-month window.
15. Reject exclusivity and pre-validation minimum payment guarantees. Require a revised business case before accepting terms that breach acquisition economics or threaten 2029 profitability.

## Round 4 — Validation and risk

16. Approach Moloni, InvoiceXpress, TOConline and Sage in 2027. Seek at least two written expressions of interest covering technical feasibility, commercial terms and in-product promotion. Require each platform's written interest before substantial development for that integration.
17. Evaluate pilots on qualified introductions, paid conversion, acquisition cost including commission, retention, partner revenue and support workload. Use existing acquisition throughput and conversion benchmarks where applicable.
18. Model a no-partnership downside with SAF-T imports and existing channels intact. Remove platform acquisitions with no automatic replacement. Evaluate additional contingency options separately.
19. Include expected first-year commission adjusted for churn in acquisition cost when assessing the growth decision. Forecast monthly payouts and disclose expected payments after December 2029 separately.
20. Ask platforms which capabilities they would build or outsource and what terms would make integration attractive. Treat the competitive defence as unvalidated.

## Round 5 — Reducing strategic dependency

21. Distinguish commercial distribution, independent API integration and manual SAF-T import. Investigate access, restrictions and cost before relying on independent synchronisation. Only commercial distribution generates platform acquisitions.
22. Prepare an accountant-led fallback. Recruit more firms, improve referral productivity and expand direct sales within acquisition cost limits. Retain independent integrations where feasible. Require evidence before forecasting additional capacity.
23. Replace the mandatory live integration in the Q4 2028 funding decision with either a live commercial invoicing partnership demonstrating acquisition or demonstrated accountant-led capacity at sustainable cost. Retain the customer, acquisition cost, churn and partner-share criteria for both routes. The existing report and model still use the original gate.
24. Retain delay scenarios. Add full commercial rejection without replacement acquisitions and a separate calculation of extra firms, referrals and expenditure required for accountant-led recovery. Treat required capacity as unproven.
25. If fewer than two credible written expressions of interest exist at the Q4 2027 review, activate contingency planning, reforecast acquisition and revisit integration expenditure before committing the 2028 budget.

## Round 6 — Evidence and presentation

26. Written interest must cover technical feasibility and access, contextual promotion, indicative commercial terms, a decision-maker and a pilot timeline. Require a commercial agreement before paid distribution.
27. Use the preceding three months of observed acquisition performance. Route A requires at least one live commercial partnership with throughput supporting the expansion forecast. Route B requires observed first payments per active accounting firm-month and credible recruitment capacity supporting that forecast. Justify capacity assumptions for either route.
28. Update Product Positioning, Business Model, Strategy and the investment decision with the offer, commission, timeline, costs and routes. Use speaker notes for detail.
29. Consolidate the Moloni backup into “Why would invoicing platforms partner with us?” Cover platform value, building internally, the split per customer, promotion commitments and the fallback.
30. Capture the rationale in ADR-0008 and terminology in the glossary. Track delivery in GitHub and align the model, automated checks, deck and justification.

## Implementation plan and acceptance criteria

- [ ] Use the decisions above as the source for commented inputs in model/inputs.mjs. Derive and format figures in model/figures.mjs under ADR-0006. Keep the existing €19 price and unpaid accountant referrals.
- [ ] Track monthly platform cohorts. Test attribution collisions, existing customers, cancellation, refunds, resubscription and the month 12 cutoff. A full uninterrupted year at 15% yields €34.20 commission. Reconcile expected acquisition cost with cash payouts and the post-2029 tail without counting commission twice.
- [ ] Recompute funding need, profitability and acquisition economics for the base and rate sensitivities. Preserve delay and accountant stress tests. Run rejection through 2029, carrying forward lost cohorts. Show recovery requirements separately with explicit productivity and cost assumptions.
- [ ] Test each route alone, both, neither and each failed common criterion. Preserve ≥1,500 paying customers, trailing three-month incremental CAC ≤€75, mean monthly churn ≤3% and ≥50% of new customers from partners or accountants. A miss pauses expansion for review. Wind down only without a credible corrective plan.
- [ ] Align the report, main slides, notes and consolidated backup. Label assumptions and unsigned deals clearly. Run model tests, citation-check, deck render and justification PDF build. Inspect changed slides and report pages for overflow and conflicting figures.
