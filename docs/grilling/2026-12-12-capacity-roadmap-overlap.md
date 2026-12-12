# Where do the stakeholders and the Now/Next/Later board live?

Grilling session, 2026-12-12. Goal: answer a group member drafting the Roadmap slides (Part D). They asked two questions about the overlap with the Budget and Stakeholders slides (Part C):

1. Table 2 of the group's split of work puts internal stakeholders under Part D. Should C keep presenting them, with an influence × interest map from D as a backup, or should D take them over?
2. The Budget slide lists the Now/Next/Later items, and the Roadmap slide shows the same board with a metric on each initiative. Should C shorten its list to one line: "Year 1 capacity: ~35% Now · ~45% Next · ~20% Later (roadmap in part D)"?

Facts at the time:

- The assignment lists "Capacity plan and stakeholders needed" as one deliverable, and "Internal stakeholders needed" is a subsection of "Annual budget / Capacity plan" (`docs/assignment.md`). Table 2 is not in the repo.
- The Budget slide put the risk check on public data in Now. `docs/product.md` and the roadmap-goals decisions (`2026-12-12-roadmap-goals.md`) put it in Next, and G3 is tagged on the Next and Later cards that build it.
- The Budget slide says API integrations with invoicing tools are 2028. Its notes say "Q2–Q3 removes friction through SAF-T PT and invoicing integrations", which contradicts the slide.
- The assignment asks for at least one initiative with a phased approach.

## Decisions

1. **The stakeholders stay in Part C.** The assignment pairs them with the capacity plan, and the slide, notes and report already cover them, including the split between the Legal & Compliance team and the retained legal specialist. The reply offers to fix Table 2.
2. **D's influence × interest map is welcome as a backup slide**, on two conditions: it uses the five roles with the names on the Stakeholders slide, and it leaves out the retained legal specialist, who is an outside paid specialist, not an internal stakeholder. The map is lower priority for D than the roadmap's required parts: a metric on each card and a phased initiative.
3. **The Budget slide's Now/Next/Later list becomes one line:** "Year 1 capacity: ~35% Now · ~45% Next · ~20% Later (roadmap in part D)". The Roadmap slide becomes the only board. The notes sentence about "invoicing integrations" in Q2–Q3 is rewritten so it says the capacity split follows Part D's roadmap, without naming items.
4. **The risk check on public data goes in Next.** Now tests the value hypothesis behind every 2027 key result (charging interest, getting paid sooner), and the risk check has no 2027 key result. Q2–Q3 is still 2027, so the Strategy slide's "2027 ships a basic risk check" holds. It gives D a phased initiative: the basic risk check in Next, the outcome-data pipeline in Later.
5. **The answer is a short chat reply** that the user sends to the group member.
6. **No glossary or ADR change.** These are deck-layout decisions, easy to reverse.

## Follow-up

- Ticket (via `/to-tickets`): shorten the Budget slide's Now/Next/Later list to the one line and rewrite its notes sentence (`slides/deck.md`, Budget slide).
- Not checked: the MVP demo flow in `docs/product.md` starts with a NIF risk check. The demo shows the product's main functions, not the Q1 scope, so it need not change, but the presenter should not call the risk check a Q1 deliverable.
