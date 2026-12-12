# What pass/fail rule do the Porto interviews get on the roadmap?

Grilling session, 2026-12-12. Goal: answer the group member drafting the Roadmap slides (Part D). The first Now initiative is the 5–10 interviews in Porto planned in Positioning. The assignment asks for a success metric on each key initiative, and says experiments should give "clear answers". They proposed two pass/fail rules and asked which fits Positioning:

- **Option A (reminders):** "It passes if at least 4 out of 10 owners say they would send a reminder that charges interest + €40."
- **Option B (risk check):** "It passes if at least 4 out of 10 say they would ask a new client for a deposit if a tool told them the client is high risk."
- If it fails: "we change the message before we build more."

Facts at the time:

- The riskiest assumption is "SMEs fear damaging client relationships and will not chase clients or charge interest. This is the first thing to test." (`docs/product.md`, Risks).
- Positioning planned the interviews mainly to validate Ana, who is labelled a proto-persona (`2026-12-05-positioning.md`, decision 7). The deposit question is one of about five interview questions (`docs/product.md`, next step 3). It is not the hypothesis.
- The risk check is a Next initiative, not Now (`2026-12-12-capacity-roadmap-overlap.md`, decision 4).
- The Budget slide's Year-1 gate is "< 30% charging statutory interest". The Strategy target is 50% or more.
- The assignment says experiments "validate assumptions" and "the output should always be to have clear answers" (`docs/assignment.md`).

## Decisions

1. **Option A is the pass/fail rule.** It tests the riskiest assumption, which the assignment and `docs/product.md` say the first experiment should test. The Budget gate already measures charging interest, so the deck tells one story. Option B stays as an interview question, with no threshold on the slide.
2. **The rule asks about the owner's own overdue invoice, not a hypothetical client.** Hypothetical "would you" questions invite polite yeses.
3. **The threshold is a share: at least 40% (4 of 10).** The plan is 5–10 interviews, so a fixed count breaks if fewer happen. 40% sits between the Budget gate (30%) and the Strategy target (50%).
4. **If it fails, we lead with the risk check (prevention) instead of chasing, before we build more.** That is Ana's own goal, "get paid on time without losing clients". Option B's deposit question shows whether that fallback holds.
5. **The card also says the interviews validate Ana**, with no second pass/fail.
6. **The answer is a short chat reply** that the user sends to the group member.
7. **No glossary or ADR change.** The rule is one line on a slide and easy to change.

The slide line:

> Pass: ≥ 40% of owners (4 of 10) would send a reminder charging interest + €40 on one of their own overdue invoices, now. Fail: lead with the risk check (prevention), not chasing, before building more.

## Follow-up

- Part D puts the line on the Now card for the interviews (`slides/deck.md`, Roadmap slide).
- Not checked: whether the Budget slide's 30% gate and this 40% use the same wording ("charging statutory interest"). The presenter should say the interviews measure intent and the gate measures behaviour.
