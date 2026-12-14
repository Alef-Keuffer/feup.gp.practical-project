# Roadmap slides

The three Roadmap slides (the 1-year roadmap, the Now–Next–Later board and how we prioritise and measure success) and their three backup slides (how we scored the initiatives, the court claim in two phases, and how we work with the five internal stakeholders), in `slides/deck.md`. The decisions are in the grilling record (`docs/grilling/2026-12-12-roadmap.md`), with the goals in `docs/grilling/2026-12-12-roadmap-goals.md` and the overlap with Part C in `docs/grilling/2026-12-12-capacity-roadmap-overlap.md`.

## How discovery uses the assigned team

The shares describe annual effort across initiatives. Now (~{{capacity_now}}) includes the first {{discovery_weeks_word}} weeks of discovery. The PM and {{discovery_engineers_word}} engineer observe owners deciding whether to send a real reminder. The other engineers test feasibility with disposable prototypes, the architect checks data access and QA identifies compliance dependencies with Legal. Substantial production work waits for the readout.

If actual sends with interest meet the recovery threshold, engineers build the recovery workflow and QA tests interest calculations. If only the total sends threshold is met, narrow the scope to relationship-friendly reminders. Next (~{{capacity_next}}), the architect maps SAF-T records to invoices, engineers build the importer and QA tests duplicate handling. Later (~{{capacity_later}}), engineers record outcomes and QA reconciles them against payments.

If sends are scarce, reassign the team to test prevention before building it. If the sample remains short after {{discovery_extension_weeks_word}} extra week of recruitment, investigate recruitment first. In either case hold the build and revisit the remaining allocation before resuming.

## Course references

The 1-year roadmap slide's footer reads "Continuous roadmap by quarter, Now ≈ Q1, Next ≈ Q2–Q3, Later ≈ Q4+: Melegati & Neves 2026, Lecture 4, slides 26–27". The board's footer reads "Problems to solve, tagged by product goal: Melegati & Neves 2026, Lecture 4, slide 29 · Leading and lagging metrics: Lecture 7, slide 17 · Goals: 2027 key results, Strategy slide · {{ever_charge_share}}: Iberinform 2026 · Insolvency notices: Citius portal, CIRE art. 37.º". The third slide's footer reads "ICE prioritisation: Melegati & Neves 2026, Lecture 7, slide 24".

The assignment asks for "a visual representation of a high-level 1-year roadmap and right after a quarterly roadmap with what you are going to do on the Now (more important), Next (coming next) and later (can wait)" (`docs/assignment.md`, "Continuous roadmap"). The first slide is the high-level year; the second is the quarterly board.

The year is shown by quarter, as the lecture describes a continuous roadmap [@melegati2026discipline, slide 26]^["A continuous roadmap is usually quarter by quarter and has to be clearly in line with the updated product strategy."], and the horizons follow the lecture's guidance [@melegati2026discipline, slide 27]^["Later: Longer-term possibilities that fit the strategy but are less certain and less defined. Example: Now ≈ Q1, Next ≈ Q2–Q3, Later ≈ Q4+."]. The slides carry no month dates.

Each card on the board is a problem to solve, with the idea for solving it underneath, and is tagged with the product goal it supports [@melegati2026discipline, slide 29]^["These are priorities or problems to address, not necessarily fixed feature commitments" and "connect roadmap items to strategy pillars/product goals, agree on what each horizon means for your team, and review the roadmap regularly."]. The column headers say what each horizon means for us, and the 1-year slide has a review at the end of each quarter. The Later card has a metric but no target [@melegati2026discipline, slide 29]^["Keep the farther-out items broader and less detailed; don’t treat Later as a promise."].

Two initiatives are phased, the risk check first and then the court claim, as the lecture defines an initiative [@melegati2026discipline, slide 31]^["The work is performed on one of more product capabilities and one or more different stages (phased approach)."] and as the assignment requires ("At least one initiative has to have a phased approach", `docs/assignment.md`). The risk check leads (`docs/grilling/2026-12-13-issue-34.md`, decision 9) because its Phase 2 cannot exist without Phase 1: the outcome data that trains Phase 2 comes only from running recovery and the basic risk check first. It also ties to the moat, outcome data (Competition slide), and to the 2029 key result (Strategy slide). The court claim's phases are on its backup slide.

Each card has a metric. Where there is no baseline yet, the target is set after the first quarter rather than guessed [@melegati2026discipline, slide 32]^["Desired outcome and measures: What should improve, and how you’ll tell. Include a baseline and target when known." and "Time horizon and checkpoints: Approximate timing or review points, with confidence reflected honestly."]. The court-claim backup slide follows the lecture's initiative brief (slide 32): problem, idea, metric, out of scope and risk for each phase.

Most metrics are a pair: a leading one, seen within weeks, and a lagging one that shows the outcome [@melegati2026success, slide 17]^["Leading metrics are early signals that may help predict a future outcome." and "Lagging metrics measure outcomes that have already happened."]. The same slide asks to "confirm that your leading metric actually relates to the outcome you care about"; that is why each leading target is set from the lagging key result it serves (see [Numbers](#numbers)).

The interviews are an experiment with a pass line and a fail action, so they give a clear answer [@melegati2026success, slide 23]^["If you are experimenting (and probably you should validate your assumptions), the output of an iteration should always be to have clear answers that help you solve the initial problem."]. The assignment asks the same, in almost the same words (`docs/assignment.md`, "Measuring success").

The order comes from ICE [@melegati2026success, slide 24]^["ICE: Scores Impact × Confidence × Ease. A quicker, rougher method often used for experiments or early-stage ideas."]. RICE needs an estimate of how many users each item affects [@melegati2026success, slide 24]^["Useful for comparing roadmap items when you can estimate how many users each will affect."], and we have no usage data yet. Ease is the inverse of the effort for the 7-person team: the less work, the higher the score. The scores are on the ICE backup slide.

The stakeholder backup slide uses the lecture's influence × interest map (Lecture 8, slide 10) and its four product risks [@melegati2026requirements, slide 17]^["Value: will users choose it? Sales can inform value and viability Usability: can they use it? UX/Support can inform usability Feasibility: can we build and run it? Engineering can inform feasibility Viability: can the organization sustain it?" and "Each stakeholder may reveal several risks"]. Stakeholders shape the roadmap [@melegati2026requirements, slide 9]^["Stakeholders’ needs and constraints heavily influence the roadmap"].

The lecture quotations were checked with `citation-check` on 2026-12-12: each passage is on the cited slide. The influence × interest map on Lecture 8, slide 10 is an image, so it was checked by eye.

## Numbers

Every number on the six slides and in their speaker notes, with its source.

| Number | Where | Source |
|---|---|---|
| Now ≈ Q1, Next ≈ Q2–Q3, Later ≈ Q4+ | 1-year slide, board | Lecture 4, slide 27 |
| ~{{capacity_now}} Now, ~{{capacity_next}} Next, ~{{capacity_later}} Later | 1-year slide, notes | Budget slide ("Year 1 capacity") |
| {{statutory_rate}} interest + {{late_fee_eur}} per late invoice | 1-year slide, board | Market Opportunity and {{price_eur}} backup slides (DL 62/2013, art. 7.º; {{statutory_rate}}: 2H 2026) |
| ≥ 50% charge interest; paid ≥ 30% sooner than in their own history; {{target_y1}} paying customers; ≥ 70% retention at 6 months | Board, third slide, legend | Strategy slide, 2027 key results |
| {{ever_charge_share}} of firms ever charge late-payment interest | Board, notes, ICE backup | Strategy slide (Iberinform 2026) |
| Average days late, {{days_late}} → ≤ 10 by 2029 | Third slide | Strategy slide ({{days_late}}: Informa D&B 2026) |
| < {{gate_customers}} paying customers or < {{gate_charging_share}} charging interest by Q4 2027 | Third slide, notes | Go/No-go slide |
| First 20 Porto accounting firms | 1-year slide, board, stakeholder backup | Stakeholders slide |
| 5–10 interviews in Porto | 1-year slide, board | `docs/product.md`, next step 3 |
| Pass: ≥ 40% would send a reminder charging interest + {{late_fee_eur}} on one of their own overdue invoices | Board, notes | `docs/grilling/2026-12-12-interview-success-metric.md`: between the {{gate_charging_share}} gate and the 50% target |
| ≥ 60% send a first reminder within 7 days | Board | Part D's choice: above the 50% key result, because only a customer who sends a reminder can charge interest (grilling record, decision 5) |
| ≥ 30% of new *sociedade* clients risk-checked before the first invoice | Board | Part D's choice: half of the 2029 key result (≥ 60% of new *sociedade* clients risk-checked before the first invoice, Strategy slide) |
| ≥ 70% import their invoice history | Board | Part D's choice: "paid sooner" is measured against imported history, so it should cover most customers; set at the retention key result |
| % of invoices paid within 14 days, AI vs template | Board | Part D's choice of A/B window |
| 7-person team (ICE Ease is the inverse of its effort) | ICE backup notes | Budget slide (the assignment's Year 1 technical team) |
| ICE scores (504, 343, 252, 210, 160, 144, 54) | Third slide, ICE backup | Team estimates, 1–10 each, with the reason on the backup slide |

## Product facts

| Fact | Where | Source |
|---|---|---|
| The MVP's reminders come from templates; no LLM; AI tone adaptation is the next step | Board, 1-year slide | `mvp/README.md` and `docs/mvp/prompt-log.md` (PR #25) |
| The MVP's SAF-T import is a sample, not a parser | Board, ICE backup | `mvp/README.md` (PR #25) |
| The injunção data sheet follows the official form (Portaria 21/2020) field by field but is not the form itself | Court-claim backup, MVP slide | `docs/research/late-payment-recovery.md` §2; `mvp/README.md` |
| The risk check on public data is in Next | All three slides | `docs/grilling/2026-12-12-capacity-roadmap-overlap.md`, decision 4 |
| The risk check's public data is the insolvency notices on the Citius portal: free, no login, searchable by NIF and date, returned as structured HTML; no API and no reuse licence, so it is read from those pages and reuse must be cleared before launch | 1-year slide, board, 1-year notes | CIRE, art. 37.º n.º 7 ("anúncio publicado no portal Citius"); [European e-Justice, "Bankruptcy and insolvency registers – Portugal"](https://e-justice.europa.eu/pdf-export/2646_en) ("consultation of the register of insolvencies is free"); [Citius search](https://www.citius.mj.pt/portal/consultas/ConsultasCire.aspx), tested 2026-12-13; `docs/research/risk-check-data-sources.md` |
| The other public company sources checked fail as risk-check data: paid per company, closed to programs, or totals only | 1-year notes | `docs/research/risk-check-data-sources.md` |
| Electronic injunção filing (Citius) is open only to lawyers and *solicitadores* | Court-claim backup | `docs/research/late-payment-recovery.md` |
| Phase 2 starts where the law needs a lawyer or *solicitador*: the partner files electronically for customers who don't want the paper route, and represents the customer if the client contests (*oposição*); the customer pays the partner directly | 1-year slide and notes, board, court-claim backup | Electronic filing: `docs/research/late-payment-recovery.md`; contested claims: Market and business case section, Caveats (Part C), and the Market Opportunity slide; no third-party collection: ADR-0001 |
| API integrations with invoicing tools are 2028 | Not on the slides; why only SAF-T is in Next | Budget slide, Strategy slide |

## Caveats

- Lecture 8, slide 10 is a picture; its quadrant names are used, but which role sits in which quadrant, and the risk in brackets, are the team's choice.
- The ICE scores and the leading targets are Part D's choices.
- The MVP facts come from PR #25, which is not merged yet.
- The justification was built to PDF with pandoc and LuaLaTeX on 2026-12-12; `citation-check` was not run.
