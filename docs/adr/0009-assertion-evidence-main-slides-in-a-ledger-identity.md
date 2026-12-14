---
status: accepted
---

# Main slides follow assertion–evidence, in a ledger identity

The assignment asks for "visual and straightforward slides" for "people with less time than usual". Six of the 13 main slides had become text: each Q&A defence was pasted onto the slide it defended. So every main slide now follows assertion–evidence (Alley). The headline is one claim of at most two lines. The body is one visual (a chart, a diagram, cards or a short table) with no bullet lists and at most about 30 words outside the visual's labels. An executive should get the point in about five seconds. Text removed from a main slide goes to its speaker notes when it is narration, and to a backup slide when it is evidence someone may ask for. A main slide points to its backup in the footer. Backup slides are exempt.

The deck also drops the `seriph` look (serif headings, soft rounded cards, pastel pills), which reads like every other generated deck. It takes an identity from the domain of invoices instead:

- **Ledger look:** a paper-white background, ink text, square corners and hairline rules. IBM Plex Sans for text, IBM Plex Mono for every figure, both bundled. Stamps ("CONDITIONAL GO", "STOP", "PAGO") mark statuses.
- **One motif:** the invoice timeline, deal → invoice → due → paid, split into "before the deal" and "after the due date". Problem, Strategy, Stakeholders and MVP hang their content on it.
- **One meaning per colour, on every slide:** vermilion is late, lost money or stop; bluish-green is paid or go (the Okabe–Ito pair, safe for red–green colour blindness); blue is our product or our ask; ink is everything else. Colour is never the only cue. Each coloured mark also has a label, a stamp or a hatch, so the handout still reads in greyscale.
- **Two type tiers:** claims and body text 24px or larger, chart labels and captions 18px or larger, on the 1280px canvas. Footers are exempt, and so are the page number and the graded-item eyebrow above the title.

The word cap and the type tiers are checked by the deck build, so later Q&A fixes cannot quietly put the text back.

## Considered options

- **Keep `seriph` and trim the text.** Rejected: it reads as a nicer default theme, and the mockups showed the figures stand out less than in Plex Mono.
- **A single 18px floor.** Rejected for two tiers: 18px is right for labels, too small for the claims.
- **Goal colours (G1 blue, G2 red, G3 green) on every chart.** Rejected: colour would encode a label that the chips already show. Meaning colours tell late from paid at a glance.

## Consequences

- [ADR-0004](0004-slidev-for-the-deck.md) still holds for Slidev. Its choice of the `seriph` theme is replaced by this identity.
- Charts are Vue components with inline SVG fed from `model/figures.mjs` ([ADR-0006](0006-figures-computed-from-one-model.md)), not images or a chart library.
