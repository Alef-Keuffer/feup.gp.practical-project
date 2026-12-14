# Redesigning the main slides

Grilling session, 2026-12-14, before the presentation. Goal: make the main slides easy to understand and appealing to the executive audience the assignment names ("visual and straightforward slides", `docs/assignment.md`), and to the professors and two external product managers who grade the PDF. Backup slides may stay textual.

Facts at the time (`main` at e02950d):

- `slides/deck.md` has 13 main slides. Six are mostly text: Problem (four dense rows), Market (a wall of small text), Strategy (three columns of small bullets), Budget (three paragraphs under the table), Stakeholders (five long bullets) and Go/No-go (a table plus four small paragraphs). Success metrics is dense and too small to read when projected. Vision, Ana, MVP, Roadmap and ICE are visual.
- The pattern: each Q&A defence was pasted onto the main slide it defends.
- The deck uses the `seriph` theme ([ADR-0004](../adr/0004-slidev-for-the-deck.md)): serif headings, rounded cards, pastel pills.
- `model/figures.mjs` already computes the 36-month monthly plan (`plan().months`, with `cumulativeCash`) and the delayed-failure case (`df_*` figures).

Mockups (throwaway HTML, figures from the model, the ledger identity) are in [`2026-12-14-main-slide-redesign/`](2026-12-14-main-slide-redesign/). They show the concept and layout, not final polish: the Strategy headline wraps, a Go/No-go label is clipped, and the Gates slide has empty space.

## Decisions

### The rule

1. **Assertion–evidence for every main slide** ([ADR-0009](../adr/0009-assertion-evidence-main-slides-in-a-ledger-identity.md)). The headline is one claim of at most two lines. The body is one visual (a chart, a diagram, cards or a short table), with no bullet lists and at most about 30 words outside the visual's labels. It passes a five-second glance test. Backups are exempt.
2. **Removed text is kept, never deleted.** Narration goes to the speaker notes. Evidence someone may ask for goes to a new or existing backup, and the main slide's footer points to it. A removed point may also become a new main slide when the old slide carried two ideas; each split is paid for by a merge elsewhere, because the talk has about 12 minutes for slides.
3. **The build enforces it.** `npm test` (or the deck build) fails a main slide whose Markdown body has more than the word cap in prose, skipping components and HTML. The build reads each main slide's text sizes from `deck.pdf` through pdfjs, as `slides/check-slide-text.mjs` already reads its text, and fails any slide below its type tier.

### Identity

4. **Ledger look, not `seriph`.** Paper-white background, ink text, square corners, hairline rules. IBM Plex Sans for text, IBM Plex Mono for every figure, bundled through `@fontsource` like today's fonts. Stamps mark statuses. Chosen over a cleaned-up `seriph` after comparing both ([`ledger-vs-seriph.png`](2026-12-14-main-slide-redesign/ledger-vs-seriph.png)).
5. **The invoice timeline is the deck's motif:** deal → invoice → due → paid, split into "before the deal" and "after the due date".
6. **One meaning per colour on every slide:** vermilion is late, lost money or stop; bluish-green is paid or go (the Okabe–Ito pair); blue is our product or our ask; ink is everything else. Every coloured mark has a second cue (a label, stamp or hatch), so the handout reads in greyscale.
7. **Two type tiers:** claims and body text 24px or larger, chart labels and captions 18px or larger, on the 1280px canvas. Footers are exempt.
8. **Charts are Vue components with inline SVG** in `slides/components/`, fed from `model/figures.mjs` (ADR-0006). No chart library and no images.

### Order and slides

9. **Story order, ending on the ask.** The demo comes early, while attention is highest. Every number after it describes something the audience has seen working. The "Where each graded item is" backup keeps graders oriented.

   | # | Slide | Design |
   |---|---|---|
   | 1 | Problem | Kittlaus & Fricker's four rows placed on the timeline: *affects* at the start; *problem* as the hatched gap after the due date ("paid 23 days late, on average"); *impact* as three big figures under the gap (interest owed a year, share who never charge it, share who pay on time); *solution* as two marks, at "before the deal" and "after the due date". [`problem.png`](2026-12-14-main-slide-redesign/problem.png) |
   | 2 | Vision | Layout kept; wording trimmed to the rule. |
   | 3 | Ana | Layout kept; wording trimmed to the rule. |
   | 4 | Benchmark | The before/after grid stays. The differentiators table becomes three short cards (whole chain; recommended action, not a risk level; Portuguese law and invoicing tools). "What could help us compete over time" moves to the benchmark backup. |
   | 5 | MVP + demo | Layout kept, with the live link. The demo is time-boxed to 2.5 minutes, one invoice from the risk check to the court-claim sheet. If the connection fails, the screenshot is the fallback. |
   | 6 | Market | TAM, SAM and SOM as bars at true scale, not nested circles, so SOM shows as the small share of SAM it is. Beside them the price as an equation: a year of the subscription ≈ six stamped late-payment fees. The monetization bullets move to a new backup, "How we charge". |
   | 7 | Strategy | "Each year we act earlier on the invoice": three rows of the timeline, one per year. Our product covers due → paid in 2027 (Recovery), invoice → paid in 2028 (Distribution), deal → paid in 2029 (Prevention). Paying customers at the end of each row. The overall metric is one line below: 23 days late today → 10 or fewer by 2029. The key results move to a backup. [`strategy.png`](2026-12-14-main-slide-redesign/strategy.png) |
   | 8 | Roadmap | Layout kept. Each initiative bar carries its metric and target, as the assignment asks ("if possible, as part of the visual representation"). |
   | 9 | Metric tree | Replaces the success-metrics cards: initiative metrics → 2027 goals → the overall metric. The card descriptions move to a backup. |
   | 10 | ICE | Layout kept; wording trimmed to the rule. |
   | 11 | Stakeholders | The five stakeholders placed on the timeline where each becomes critical: Legal before launch (stamped "LAUNCH BLOCKER"), Sales & GTM at the accountant channel, DevOps at the SAF-T import, Operations at the court claim, Finance at the gates. Each has one line: what we need from them. Today's detail moves to the backup "How we work with the five internal stakeholders". |
   | 12 | Budget | Year 1 drawn as an invoice to the executive team: at most six line items (team, operations, acquisition, refunds…), the gross total and the net cash consumed. At least 20px, no fake letterhead or small print. The Now/Next/Later capacity paragraphs go: the Roadmap already shows the capacity split. |
   | 13 | Gates | A decision tree. Gate 1 (Q4 2027, value) and Gate 2 (Q4 2028, scale) each show their criteria in one box and their outcomes as stamps: Gate 1 leads to GO (fund 2028) or STOP (lose the Year 1 net, with a contingency only if platforms show interest); Gate 2 leads to GO (fund 2029) or PIVOT (pause expansion; with no credible plan, a 3-month wind-down capped at the delayed-failure loss). Sample minima stay on the gate-rules backup. It points forward to the Go/No-go slide. [`gates.png`](2026-12-14-main-slide-redesign/gates.png) |
   | 14 | Go/No-go | The closing slide. Decision-first headline: approve the Year 1 amount; each gate caps what we can lose. A "CONDITIONAL GO" stamp. The 36-month cumulative cash curve with the first tranche shaded, the two gates marked, and the stop paths (see 10). Three tiles: ask now, most we can lose (at each gate), and exit ARR if both gates pass. The "why stage funding" text moves to the gate-rules backup. [`go-no-go.png`](2026-12-14-main-slide-redesign/go-no-go.png) |

10. **Both stop paths are drawn honestly.** Stopping at Gate 1 starts from the base curve: until Q4 2027 we were on the same road. Failing Gate 2 only happens if 2028 went worse than plan, so its stop cannot start from the base curve. The chart adds a faint second curve, "if 2028 goes badly" (the delayed-failure case), that splits off after Gate 1 and reaches Gate 2 deeper than the base curve. The 3-month wind-down then runs from there to the capped loss. The mockup drew Gate 2 off the base curve; that is the error this fixes.

### Findings from the mockups

- The first Strategy idea, a days-late line from 23 to 10, mixed units: 23 is a national absolute, while the 2027 key result ("≥ 30% sooner than the customer's own history") is relative. It also had no 2028 point: the strategy sets no days-late target for 2028. The timeline version shows only the two real end points and invents no 2028 target.
- The current Problem slide names Kittlaus & Fricker's framework; the timeline keeps it visible as labels, so graders still find it.

## Next step

Run `/to-tickets` on this record. Then start a fresh session per ticket with `/implement <ticket>`.
