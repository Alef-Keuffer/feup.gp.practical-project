# TAM and SAM: count only the firms that have the problem and that we sell to

Grilling session, 2026-12-16. Trigger: in the Q&A of the 14 Dec presentation, someone asked whether the TAM is right. It counts every enterprise in Portugal, but large firms are outside our audience, and firms that sell only to consumers do not have the problem. The test for each decision: graders read the deck as a PDF, so the reasoning must be visible there, and the option must be the strongest to defend.

Facts at the time (`main` at 386ca78):

- The TAM is 1,576,606 non-financial enterprises (532,174 *sociedades* + 1,044,432 sole traders) × €228 ≈ €359M. The SAM is all 532,174 *sociedades* × €228 ≈ €121M (`model/figures.mjs:73-74`). The SOM is 8,000 customers, stated as about 1.5% of *sociedades*.
- No grilling record or ADR gives a reason for including large firms. The TAM came from the research scaffold, "1.58 M non-financial enterprises × ARPA" (`docs/research/late-payment-recovery.md:157`). Issue-63 then priced that count without asking who is in it.
- The deck notes and the report already call TAM and SAM "upper bounds", because they include firms that sell only to consumers. The backup "narrowing the SAM to firms that sell on credit" leaves the share *q* unmeasured on purpose.
- INE SCIE 2024 (last updated 2025-12-11), table 0014061, EU SME definition: 1,514,556 micro, 51,627 small, 8,780 medium and **1,643 large** firms, so 1,574,963 SMEs. All 1,643 large firms are *sociedades* (INE infographic "Sociedades não financeiras em Portugal 2024", <https://www.ine.pt/xurl/doc/765700750>), leaving 530,531 *sociedades* that are SMEs. Headcount alone (table 0014043) gives 1,298 large firms; we do not use it.
- INE table 0014064, CAE Rev.3 by legal form, 2024. INE publishes no Rev.4 table for 2024.

  | CAE Rev.3 | All firms | *Sociedades* | Sole traders |
  |---|---|---|---|
  | G47 retail trade | 123,722 | 52,048 | 71,674 |
  | I accommodation and food | 128,022 | 52,488 | 75,534 |
  | S96 other personal services | 76,521 | 9,331 | 67,190 |
  | **Total** | **328,265** | **113,867** | **214,398** |

- No official or credible source gives the share of Portuguese firms that sell mainly to businesses. INE has no table that crosses size class with sector.
- The deck PDFs (`deck.pdf` and `deck-handout.pdf`, every slide with its speaker notes) carry all the reasoning and figures. The report adds traceability: about 20 verbatim book and lecture quotes, source URLs and pages, and the Year 2–3 cost-driver table. Two caveats are in the report but not the deck: no source shows that charging interest changes how clients pay (`report/problem.md:44`), and selling outcome data on sole traders to a credit bureau raises the GDPR problem behind ADR-0002 (`report/strategy.md:144`). Several deck footers say "Sources and pages in the justification document".

## Decisions

1. **Large firms leave the TAM and the SAM; the cut is at SMEs (EU definition, under 250 people).** Large firms have the problem, but the product is self-service and built for small businesses, so they are not demand for it. Medium firms (50–249) stay in, because they could still self-serve, and INE gives the SME count directly.
2. **Firms in sectors that sell mainly to consumers leave the TAM and the SAM.** They don't have the problem: their clients are consumers, and DL 62/2013, the €40 fee and statutory commercial interest cover only transactions with businesses and public bodies. The cut uses INE sector counts as a proxy, because no source gives a B2B share.
3. **The consumer sectors are G47 (retail), all of I (accommodation and food) and S96 (personal services).** Each mostly sells to consumers who pay at once. Hotels (I55) go too, because most stays are booked and paid upfront by consumers. Health (Q) and education (P) stay in: they bill the State and insurers, and public bodies fall under DL 62/2013. Every other sector stays.
4. **TAM** = 1,576,606 − 328,265 − 1,643 = **1,246,698** firms × €228 ≈ **€284M** a year.
5. **SAM** = 532,174 − 113,867 − 1,643 = **416,664** *sociedades* × €228 ≈ **€95M** a year.
6. **A large firm in a consumer sector is subtracted twice, and we say so.** INE has no table of size by sector, so the large firms are subtracted from the totals after the sector cut. This understates TAM and SAM by at most 1,643 firms (≤ €0.37M a year), so the error errs low and is below rounding. The limit is stated where graders see it (decision 9).
7. **The SOM is stated as a share of the SAM:** 8,000 ÷ 416,664 ≈ **1.9% of SAM**, as the rubric asks ("the share of SAM the product takes"). The Strategy backup (`slides/deck.md:1107`, `report/strategy.md:47,55`) uses the same share instead of "1.5% of *sociedades*".
8. ***q* stays, unmeasured, but covers less.** It becomes the share of the new SAM that sells to businesses on payment terms. It now covers only what the sector cut cannot see: firms in other sectors that sell only to consumers, and firms paid at once (cash, card, on delivery). TAM and SAM stay upper bounds, narrower ones.
9. **The backup "narrowing the SAM to firms that sell on credit" becomes "How we sized TAM and SAM".** It shows, with its notes:
   - the INE counts with their table codes (0014061, 0014064, 2024, CAE Rev.3);
   - the subtraction steps for TAM and SAM;
   - why each cut is made (decisions 1–3);
   - the double-subtraction limit (decision 6);
   - *q* (decision 8).

   The market slide's notes point to it. The report (`report/market-and-business-case.md`) gives the same derivation, so the two stay consistent. The deck carries it in full whatever is decided about the report (see "Open").
10. **The market slide's bar notes:**
    - TAM: "1,246,698 SMEs outside retail, hospitality and personal services"
    - SAM: "416,664 of them are *sociedades*, our market from 2028"
    - SOM: "Our target: 8,000 paying customers, 1.9% of SAM"

    Each figure is a model placeholder in the deck (decision 12).

    The headline keeps its form: "A €95M serviceable market…". The notes' TAM and SAM definitions follow decisions 1–5.
11. **The unicorn backup divides by the TAM count** (`slides/deck.md:1252`, `report/strategy.md:124,135`), 1,246,698 instead of 1,576,606. The backup's point is that the share a unicorn needs is implausible; dividing by the firms that could be customers makes the share higher and the point stronger.
12. **Every new count enters through the model** (ADR-0006): the large-firm count and the three sector counts, split by legal form, go into `model/inputs.mjs` with their INE table codes; TAM, SAM, the SOM share and the bar widths are derived in `model/figures.mjs`.
13. **Glossary: Customer is an SME that sells on payment terms.** Written in this session.
14. **No ADR.** The method is surprising and came from a real trade-off, but it is not hard to reverse: one set of model inputs and some text. This record holds the reasoning.

## Not changed

- `docs/research/late-payment-recovery.md`: the sourced record as of its own date (issue-63 decision 18).
- The Problem slide's notes: €370M and €57bn "include large companies, so read them as an upper bound … not as our market (TAM)" stays true.

## What we deliver (decided 2026-12-20)

These questions were raised on 2026-12-16 and parked, because they affect the whole deck, not just the TAM. A second session on 2026-12-20 settled them.

Facts on 2026-12-20: no justification PDF has ever been built or published. CI (`.github/scripts/build-site.sh`) builds only `deck.pdf`, `deck-notes.pdf`, `deck-handout.pdf` and `mvp/`, and `/report/*.pdf` is gitignored. A local build (`pandoc -d report/pandoc.yaml`) at `bb691c1` runs without errors and gives 42 pages. That build predates ticket A, so it still shows the old TAM and SAM.

15. **We submit the justification PDF.** Leaving it out costs no marks. Submitting it makes the seven "justification document" pointers in `slides/deck.md` true. It also gives graders who open it the source pages, the quotes and the cost-driver table. Because every figure comes from the model (ADR-0006), its numbers cannot disagree with the deck's; only its wording can.
16. **`report/` stays in the repo.** Decision 15 settles it: the submitted PDF is built from it.
17. **We submit `deck.pdf` and `deck-handout.pdf`.** This was already decided in the 2026-12-13 grading-criteria record, decision 12.
18. **Both caveats go into the deck's speaker notes, in the notes of the slide whose claim each one qualifies:** first, that no source shows charging interest changes how clients pay (`report/problem.md:44`); second, that selling outcome data on sole traders runs into the GDPR limit behind ADR-0002 (`report/strategy.md:144`). Graders may never open the optional PDF, so a limit stated only there is invisible to them.
19. **CI builds the justification PDF and publishes it on Pages, next to `deck.pdf`.** The alternative was building it locally at submission time. Building it in CI keeps the submitted PDF tied to the same `main` commit as the deck PDFs, without a manual step. The cost is that CI needs pandoc and a TeX distribution.
20. **A pre-submission pass is the last ticket, after ticket A and the caveats ticket.** It does four things:
    - checks the report against the deck: the same terms (Glossary), a section for each deck section, and the rubric rows "Follows the deck" and "Agrees with the deck";
    - runs `citation-check`;
    - takes all the submitted PDFs from one `main` build;
    - checks them by reading them.
21. **The report build goes into `.github/scripts/build-site.sh`, so it runs on every CI run**: `main` deploys, PR checks and preview backfills. A PR that breaks the report then fails before merge, and each PR preview carries its own `justification.pdf`. The cost is a TeX install on every run, kept short with a cached install.

The questions as parked on 2026-12-16:

1. **Deliver only the slides, or the justification PDF too?** The assignment makes the justification PDF optional (`docs/assignment.md:124`), and the rubric gives no penalty without it and counts it only as extra (`docs/rubric.md:213,283`). If it is not delivered:
   - the deck footers that say "Sources and pages in the justification document" point nowhere;
   - the two caveats above are missing from the deck;
   - the Year 2–3 cost-driver table (`report/market-and-business-case.md:41-53`) is missing; the deck has only totals;
   - the verbatim quotes and source pages are lost, as is book support the deck never cites (Cagan p. 127, Kittlaus pp. 92, 97, 101, 108).
2. **Delete `report/` from the repo?** Deleting it also means updating `citation-check`, ADR-0006 and the README, which point at it. Lean at the time: decide only whether to submit it; deleting it from the repo gains nothing.
3. **Only `deck-handout.pdf`, or `deck.pdf` too?** The assignment asks for "the presentation … in PDF". The handout contains every slide, but shrunk to half an A4 page; `deck.pdf` shows them full-size. Lean at the time: send both.
4. **Add the two caveats to the deck notes either way** (interest charging has no evidence of changing payment; the GDPR limit on selling sole-trader outcome data).

## Follow-up tickets

To create with `/to-tickets`:

- **A. Resize TAM and SAM to SMEs outside consumer sectors:** decisions 1–12 in the model, the market slide and its notes, the new backup "How we sized TAM and SAM", the Strategy backup's share, the unicorn backup, and the report (`report/market-and-business-case.md:19,32-35,124`, `report/strategy.md:30,47,55,124,135`). The model's test pins the new figures.
- **B. Put the two caveats in the deck's speaker notes** (decision 18): in the notes of the slide whose claim each one qualifies. The report keeps its wording.
- **C. Build the justification PDF in CI and publish it on Pages** (decisions 19 and 21): add the report build to `.github/scripts/build-site.sh` and install pandoc and a cached TeX distribution in the workflows that run it. Publish `justification.pdf` next to `deck.pdf`, and update the README's "Deck and justification" section.
- **D. Pre-submission pass** (decision 20), after A, B and C merge.
