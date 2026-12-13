# A grading rubric for the assignment

Grilling session, 2026-12-13, the day before the 14 December presentation. Goal: decide what a grading rubric for [`docs/assignment.md`](../assignment.md) is for, what it contains, and how it is written and applied. The test for each decision: the deck is handed in as a PDF and graded by the professors and by two external product managers, so the rubric must find the gaps they would find, today, while there is still time to fix them.

Facts at the time (`main` at 36cc399):

- The assignment gives no weights, no grading levels and no list of criteria. Its only grading hint is that a working MVP earns "bonus points" over a prototype.
- `docs/product.md` records the professor's feedback (an innovation that Moloni and other invoicing tools cannot copy quickly) and the idea-selection criteria agreed with the professor.
- No issue or file mentioned a rubric.
- The course lecture slides (Melegati & Neves) and the course books are in the main checkout's `docs/books/`, which is gitignored, so a worktree does not have them. Lectures 1, 2, 4, 6, 7 and 8 are there (214 slides); lectures 3 and 5 were in-class practical exercises with no slides. The four PDF books run to about 1,900 pages, plus three EPUBs. `report/` already cites lectures 4, 6, 7 and 8.
- `slides/deck.md` holds 114 `{{placeholders}}` and `report/` about 95 (ADR-0006); `node model/print.mjs` prints their values as JSON. The speaker notes are in `deck.md`.
- `mvp/src/logic.js:6-7` types 10.40% and €40 instead of reading them from `model/inputs.mjs`, so one figure can already have two values across deliverables.
- The $→€ conversion of the assignment's salaries is shown on the budget slide, so currency raises no rubric question.

## Decisions

### Purpose and shape

1. **The rubric is a self-assessment, applied once, today,** to the group's deliverables before submission; each gap becomes an issue. It is not a reusable review tool and not a slide.
2. **It is generic:** it describes a strong answer to the assignment for any group's product. Scoring our work against it is a separate output, so the rubric is never bent to fit what the deck already does. The criteria were decided without reading the deck.
3. **It covers every deliverable:** the deck PDF (main and backup slides), the live 15-minute talk, the MVP demo, the MVP prompt and the optional justification PDF. The live talk gets only checkable criteria, such as its length, never delivery style.
4. **It lives at `docs/rubric.md`,** beside `docs/assignment.md`, linked from `README.md`. Course material is cited by lecture and slide, or by book and chapter, never copied, as in `report/`.

### Sources

5. **Every criterion is tagged with one of five source tiers:**
   - **Assignment:** stated outright.
   - **Inferred:** a direct reading of the assignment's wording (for example, "executives with less time" means each slide title states its message).
   - **Course:** what the lectures and course books teach, cited by lecture and slide or by chapter. The graders taught it, so they will probably look for it. The Course tier uses lectures 1, 2, 4, 6, 7 and 8 and the course books.
   - **Professor:** feedback recorded in `docs/product.md`, made generic.
   - **Guess:** what the two external product managers will probably probe, with a one-line reason so a reader can discount it.

### Levels and layout

6. **Three unweighted levels: Missing / Meets / Strong.** Invented weights would pretend to know the professors' grid.
7. **One rule sets the line between the levels:** Meets means the requirement is present and correct; Strong means it also survives an executive's first follow-up question, because it is sourced, quantified or tied back to the problem. Each row's descriptors are written to fit that rule.
8. **One section per assessed part,** about 15 sections and 50–70 rows: Problem, Vision, Positioning, Market Opportunity, Strategy, Capacity & stakeholders, Go/No-go, Roadmap & success metrics, MVP, MVP prompt, Justification PDF, Live talk, Q&A backup, the deck as a whole, and Story & consistency.
9. **Each section is a table:** Criterion | Tier (source) | Missing | Meets | Strong, with one line per level cell.

### Story & consistency

10. **Cohesion is its own section, not a fourth level.** It is a property between sections, not a degree of depth: a slide can be shallow yet consistent, or deep yet contradict the roadmap. A section row's Strong descriptor may still name the section it must agree with.
11. **Story & consistency is scored with three instruments,** each of which points to the exact place where a thread breaks:
    - **Title-only read** (Inferred): the main slides' titles, read in order and alone, make the whole argument.
    - **Trace matrix:** problem → vision → strategy pillar → roadmap initiative → success metric → back to the problem. Every orphan is a finding: a pillar with no initiative, an initiative with no pillar, a metric that doesn't tie to the problem.
    - **Mechanical checks:** every `GLOSSARY.md` _Avoid_ term in the deck, the report or the MVP; every figure typed literally where the model should supply it (`AGENTS.md`, ADR-0006); every MVP constant that differs from `model/inputs.mjs`.

### The contested rows

12. **Slide count** (the deck as a whole): Meets, the main slides fit 15 minutes including the demo, at about one minute a slide; Strong, the same with no slide carrying more than one message. Backup slides never count against it, because the assignment asks for them.
13. **Go/No-go reads "investment" as the market opportunity.** The assignment uses "investment case" for the size of the prize ("a low investment case may not be worth pursuing"), so the recommendation weighs the market opportunity's revenue against the costs. It is four rows, so a partial answer shows which part is missing:
    1. **The call and the ask:** an explicit Go or No-go, how much money, for what period and what it buys. Strong: the ask is staged, funding Year 1 only, with Year 2 unlocked by a gate.
    2. **Return vs. cost:** Meets, revenue compared with the Year-1 cost; Strong, over the strategy's 2–3 years with peak cash need, break-even date and payback, each traceable to the market and capacity slides.
    3. **Sensitivity:** Meets, it names the assumption the call depends on most; Strong, it gives the break-point where the call flips.
    4. **Kill gate:** Meets, a gate exists; Strong, it has a numeric threshold, a date, and the evidence that would change the call.

    Rows 1, 3 and 4 are Guess and Course tier: staged funding, the break-point and a kill gate are what an investor-minded product manager probes first.
14. **The roadmap needs both views:** the assignment asks for "a high-level 1-year roadmap and right after a quarterly roadmap". Meets, both views (on one slide or two) in Now-Next-Later with Now ≈ Q1, Next ≈ Q2–Q3 and Later ≈ Q4+; Strong, the success metrics are on the visual itself.
15. **The MVP is built with AI; AI inside it is not a criterion.** Meets, built with AI and showing the main functions; Strong, the core flow runs live, end to end (the assignment's "working product" bonus). Whether the product itself contains AI is the group's decision: ADR-0007 chose a rule-based Phase 1 on purpose. The professor's feedback becomes a generic Positioning row: the differentiator is defensible against the incumbent platform copying it.
16. **The MVP prompt:** Meets, it is self-contained and would regenerate the app as shown; Strong, it also shows the thought process the assignment asks for (the key decisions and the alternatives dropped), backed by the prompt log. Re-running it on a second model is not a criterion: it costs a full rebuild and can't be checked from the files.
17. **The justification PDF's rows use "Not submitted / Meets / Strong",** and "Not submitted" carries no penalty, because the assignment makes it optional.
18. **Capacity is four rows:**
    1. **Cost:** the team, the other costs and a Year-1 total, each non-headcount line justified.
    2. **Effort fits capacity** (Inferred, from "useful to understand how much time you will estimate for the work"): Meets, the roadmap's effort is estimated; Strong, the arithmetic is shown, available person-weeks (7 FTE × working weeks, minus about 20% for bugs, support and unplanned work) against the sized initiatives, with Now staffed first.
    3. **Role fit:** the work needs the roles the team has.
    4. **Shared stakeholders booked:** Meets, each stakeholder is justified; Strong, each has the share of its time the product needs and the quarter it is needed, because the assignment calls them shared resources.

### Writing the rubric

19. **This session settles the structure and the contested rows; the other rows are drafted from the sources** and reviewed by the group in each pull request.
20. **Ticket 1a, the scaffold,** writes `docs/rubric.md` with: the tiers, the level rule, the row template, every section heading, Story & consistency in full, the rows of decisions 12–18, a worked Problem section as the style model, and a source map naming the lectures and book chapters that cover each section, read from the main checkout's `docs/books/`. Each section left for later gets one placeholder line under its heading; the headings stay unchanged, so the parallel tickets' edits are separated and merge without conflicts.
21. **Tickets 1b–1e run in parallel after 1a,** each reading only the sources its section map names:
    - **1b:** Vision, Positioning.
    - **1c:** Market Opportunity, Strategy, Go/No-go.
    - **1d:** Capacity & stakeholders, Roadmap & success metrics.
    - **1e:** MVP, MVP prompt, the deck as a whole, the live talk, Q&A backup, the justification PDF.

### Scoring

22. **Ticket 2a, the cold reader,** runs after 1b–1e are merged: a fresh agent with no repo access and only `deck.pdf` and `deck-notes.pdf`, as built from `main` at a recorded commit. It scores the executive and read-alone rows and does the title-only read, as a professor or external product manager would. An agent that has read the ADRs fills gaps the graders can't, so this reader must not.
23. **Ticket 2b, the auditor,** runs after 2a with full repo access and scores every other row:
    - Content rows from `slides/deck.md` (slides and notes) and `report/*.md`, with the values from `node model/print.mjs`.
    - Visual rows only (executive readability, "the roadmap is a visual", text cut off) from the rendered slides, as PNGs from `npx slidev export --format png` or the PDF's pages.
    - The MVP by clicking through the deployed app at the site's `mvp/` in the preview browser; the prompt from `docs/mvp/final-prompt.md`.
    - Measured, not judged: the talk length from the notes' word count at about 130 words a minute plus the demo slot, the number of main slides, and the `main` commit the score applies to.
    - It builds the trace matrix and runs the mechanical checks as one-off commands, pasting the commands and their output into the scoring record. No committed script; a later ticket can move a check that proves useful into the `build-deck` check.
24. **The scoring record is the body of the ticket-2 issue,** merging 2a's results with 2b's. A rescore after fixes is a comment on the same issue.
25. **2b files one issue per gap:** every Missing row, and every Meets row that is cheap to raise to Strong before 14 December. Each gap issue links to the scoring record and is labelled `ready-for-agent` when the fix is fully specified (a missing number, a wording change, a backup slide) or `ready-for-human` when it needs a group decision (a target, the recommendation).

### Recording

26. **No glossary term and no ADR.** `GLOSSARY.md` covers the product's domain, and "rubric", "tier" and "cold reader" belong to the coursework. None of these decisions is hard to reverse, so none passes the ADR bar; this record carries them.

## Next step

Run `/to-tickets` on this record. Then run each ticket in a fresh session with `/implement <ticket>`, in the order 1a, then 1b–1e in parallel, then 2a, then 2b.
