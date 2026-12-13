# The professors' grading criteria

Grilling session, 2026-12-13, the day before the 14 December presentation. Goal: fit the grading criteria the professors sent into the rubric of [PR #99](https://github.com/Alef-Keuffer/feup.gp.practical-project/pull/99) before it is used to score the deck (#97, #98). This record amends the [rubric record](2026-12-13-assignment-rubric.md); where they differ, this one wins.

## The criteria, as received

The professors sent this list by 2026-12-13, separately from the assignment PDF:

> The assessment will be based on:
>
> Deliverables - 75%:
>
> Problem / Opportunity; Product Vision; Product Positioning; Product Investment Case; Product Strategy (2-3 years); Annual roadmap (Now-Next-Later); Success metrics per key initiative; Stakeholders needed; MVP (demo); MVP prompt / AI process; Executive presentation quality; Q&A handling
>
> Application of course content - 25%:
>
> Product role and lifecycle; Personas, segments and benchmark; MVP and product-market fit thinking; Vision, strategy and roadmap logic; Metrics and KPIs; Stakeholder management; Requirements and product scope; Use of AI for the MVP

Facts at the time (`main` at 5006568, PR #99 at its branch head):

- The rubric record assumed "no weights, no grading levels and no list of criteria" (its facts and decisions 6 and 8). That assumption no longer holds.
- Most graded items already have a rubric section. "Product Investment Case" is the assignment's own term, and it maps to Market Opportunity plus Go/No-go, as decision 13 of the rubric record already reads it.
- Three course topics had no row testing them: product role and lifecycle, MVP and product-market fit thinking, and requirements and product scope. "Q&A handling" is live behaviour, which decision 3 excluded. The justification PDF is not in the list.
- The slides already carry citation footers: `slides/deck.md` has 21 lecture and book citations.
- Two PDFs are built in CI and published on the site, neither committed. `deck.pdf` (28 pages) holds the slides only. `deck-notes.pdf` (21 pages) holds the notes only: each entry is the slide's number and title, then its notes, with no slide image.
- Slidev 53.2.1 has no handout export. `export` writes slides, `export-notes` prints the `presenter/print` page (notes only), and only `--format pptx` keeps notes beside slides. A deck can add its own pages through `slides/setup/routes.ts`. `playwright-chromium` is already a dependency.

## Decisions

### Where the criteria go

1. **The rubric change goes onto PR #99's branch before it merges.** Scoring (#97, #98) runs after.
2. **The list is added verbatim to `docs/assignment.md`,** in a new "Assessment" section marked as received separately from the PDF. The rubric's **Assignment** tier widens to "stated outright in the assignment or its grading criteria". There is no new tier.
3. **The levels stay unweighted** (Missing / Meets / Strong). The 75/25 split is recorded in the rubric, but no per-item weights are invented. The split is used only to order gap issues in #98: a gap in a graded item outranks one in an ungraded section, and a Missing row in the 75% part comes first. This amends decision 6 of the rubric record.
4. **The 15 sections stay.** A table near the top of the rubric maps each of the 20 graded items to the sections and rows that assess it, with "Product Investment Case" mapped to Market Opportunity and Go/No-go. A graded item with no section gets new rows, not a new structure. This amends decision 8.

### New and changed sections

5. **A new section, "Application of course content", has one row per course topic (8 rows).** Meets: the concept is visibly applied in a deliverable. Strong: it is also named in the course's own term and cited (lecture and slide, or book and chapter) in the slide's citation footer or in that slide's speaker notes. The justification PDF counts only as extra, never as the only place a citation appears, because graders may never open an optional PDF. Rows for topics the rubric already covers point to those rows instead of repeating them. The three uncovered topics get full descriptors: product role and lifecycle, MVP and product-market fit thinking, and requirements and product scope.
6. **"Q&A backup" becomes "Q&A handling"** and gains two checkable rows:
   - **Question bank with owners:** each likely question has a named team member who answers it.
   - **Rehearsed:** a mock Q&A was run, and its unanswered questions became backup slides or fixes.

   Decision 3 of the rubric record still holds: no row judges delivery style.
7. **"MVP prompt" becomes "MVP prompt and AI process"** and gains one row. Meets: the prompt log shows how AI was used across the build (the iterations, and what was corrected by hand). Strong: the deck or its notes also say in one line what AI did well and where it failed. The row also serves the course topic "Use of AI for the MVP".
8. **The justification PDF stays optional,** with its rows and its "Not submitted / Meets / Strong" levels unchanged. The section gains a note that the graded list does not name it.

### The handout

9. **A third PDF, `deck-handout.pdf`, is built in CI:** a custom Slidev page added through `slides/setup/routes.ts`, printed to PDF with Playwright, the same way `export-notes` prints its page. The other option, pairing `slidev export --format png` images with the notes, was dropped: it is more code and would run the notes through the figures preparser a second time.
10. **Layout: one A4 portrait page per slide,** with the slide image on top and its notes below. Slides with no notes still get a page, so handout page *n* is slide *n*, main and backup slides alike. Notes that overflow continue on the next page.
11. **CI:** the `build-deck` check builds it and publishes it next to `deck.pdf` and `deck-notes.pdf`, on Pages, in PR previews and in the `deck` artifact. The check fails if the handout's slide count differs from `deck.pdf`'s. The page reuses Slidev's internal components, and Dependabot merges minor Slidev bumps on its own, so a bump must not break it silently. `README.md`'s "Deck and justification" section names the third PDF.
12. **The submission is `deck.pdf` plus `deck-handout.pdf`.** `deck-notes.pdf` stays published but is not submitted. The rubric gains a row under "The deck as a whole": the speaker notes are submitted, beside their slides. It is Missing when only `deck.pdf` is submitted.

### Scoring

13. **The cold reader (#97) gets `deck-handout.pdf` alone.** It judges the "reads from the PDF alone" rows and the title-only read from the slide images only, ignoring the notes beneath them, because a grader may open only `deck.pdf`. The other rows it scores may use the notes. If the handout has not merged when #97 runs, the reader gets `deck.pdf` and `deck-notes.pdf` instead, so #97 never waits on the handout. #97's body changes to match. This amends decision 22 of the rubric record.

### Recording

14. **No glossary term and no ADR.** As in decision 26 of the rubric record, these terms belong to the coursework, not the product's domain. The custom Slidev page can be reverted in one commit, so it does not pass the ADR bar either.

## Tickets

1. **Amend the rubric** on PR #99's branch: decisions 2–8 and 12's rubric row.
2. **Build the handout** from `main`, in parallel with ticket 1: decisions 9–11.
3. **Update #97's body** for decision 13.

## Next step

Run `/to-tickets` on this record. Then run each ticket in a fresh session with `/implement <ticket>`: tickets 1 and 2 in parallel, then ticket 3, then #97 and #98.
