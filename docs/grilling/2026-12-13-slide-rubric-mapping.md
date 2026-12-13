# Mapping each slide to the grading criteria

Grilling session, 2026-12-13, the day before the 14 December presentation. Goal: make each slide visibly map to the professors' grading criteria (`docs/assignment.md`, "Assessment") and to the assignment's structure, on the slide itself or in its speaker notes, so a grader reading `deck.pdf` or `deck-handout.pdf` finds every graded item.

Facts at the time (`main` at 0a249cf):

- `slides/deck.md` has 13 main slides and 15 backups. Each slide sets a citation `footer` in its frontmatter, rendered by `slides/slide-bottom.vue`.
- `docs/rubric.md`, "Graded items", maps each of the 20 graded items to rubric sections, not to slides. Nothing maps them to slides.
- "MVP prompt / AI process" has only one bullet on the MVP slide. "Product role and lifecycle" has no slide. "Requirements and product scope" appears only in backups (the court claim's In/Out of scope table, "Is this legal?") and ICE prioritisation.
- The course's lifecycle material: Lecture 2, slides 7–12 (six stages, each with PM tasks), slide 15 (the product role owns outcomes over the lifecycle and decides where to invest at each stage); Lecture 8, slides 22–23 (the requirement types that fit each stage, and an exercise: place your product on the lifecycle and say what to prioritise now and how it would change in another stage).

## Decisions

### Where the mapping lives

1. **Both places.** Each slide shows the graded deliverable as an eyebrow above its title. The course-content topics go on the first line of its speaker notes ("Course content: …"). Course-topic tags stay off the slide, because they read as homework to executives and the two external product managers.
2. **Wording:** the professors' list verbatim. Where the assignment names the same item differently, the eyebrow shows both, separated by " · " (e.g. `PRODUCT INVESTMENT CASE · MARKET OPPORTUNITY`). "Product Strategy (2-3 years)" and "Product Strategy" count as the same term. Items only the assignment names use its term (`CAPACITY PLAN`).
3. **One source:** two new frontmatter fields per slide, `graded:` and `course:`, each a list. A global component renders the eyebrow from `graded:`, as `slide-bottom.vue` renders `footer`. The notes' first line is typed by hand and duplicates `course:`; accepted, since the deck freezes on 14 December.
4. **Look:** top-left above the title, small caps, about 14px, accent colour at 60% opacity, so the title still leads.
5. **Backups** carry the same fields. Their eyebrow reads `Q&A · <ITEM IT DEFENDS>`.
6. **An index slide,** "Where each graded item is", is the first backup. Its table lists all 20 graded items with their slide numbers, built from every slide's frontmatter so numbers stay right when slides move. "Q&A handling" maps to the backup range; "Executive presentation quality" reads "the whole deck" and tags no slide.

### The mapping

7. **Main slides:**

   | # | Slide | `graded:` (eyebrow) | `course:` |
   |---|---|---|---|
   | 1 | Unpaid bank | Problem / Opportunity | Personas, segments and benchmark |
   | 2 | Paid on time | Product Vision | Vision, strategy and roadmap logic |
   | 3 | Ana | Product Positioning | Personas, segments and benchmark |
   | 4 | Benchmark | Product Positioning | Personas, segments and benchmark |
   | 5 | Serviceable market | Product Investment Case · Market Opportunity | Personas, segments and benchmark |
   | 6 | Overall metric, 2029 | Product Strategy (2-3 years) | Vision, strategy and roadmap logic; Metrics and KPIs; MVP and product-market fit thinking |
   | 7 | Year-1 budget | Capacity plan | none |
   | 8 | Five stakeholders | Stakeholders needed · Internal stakeholders needed | Stakeholder management |
   | 9 | MVP | MVP (demo) · MVP prompt / AI process | MVP and product-market fit thinking; Use of AI for the MVP |
   | 10 | Conditional GO | Product Investment Case · Go / No-go recommendation | none |
   | 11 | Now-Next-Later | Annual roadmap (Now-Next-Later) · Continuous roadmap | Vision, strategy and roadmap logic |
   | 12 | Initiatives and metrics | Success metrics per key initiative · Measuring success | Metrics and KPIs |
   | 13 | ICE and gate | Annual roadmap (Now-Next-Later) | Vision, strategy and roadmap logic; Requirements and product scope |

8. **Backups** (eyebrow prefixed `Q&A · `):

   | Backup | `graded:` (item it defends) | `course:` |
   |---|---|---|
   | Where the euro figures come from | Problem / Opportunity | none |
   | Portugal paying on time is an ambition | Product Vision | Vision, strategy and roadmap logic |
   | The competitive benchmark | Product Positioning | Personas, segments and benchmark |
   | Does the price pay for itself for Ana? | Product Investment Case · Market Opportunity | MVP and product-market fit thinking |
   | Why won't Moloni copy us? | Product Positioning | Personas, segments and benchmark |
   | Why not just buy a €30 risk report? | Product Positioning | Personas, segments and benchmark |
   | Is this legal? | Product Positioning | Requirements and product scope |
   | Where the targets come from | Product Strategy (2-3 years) | Metrics and KPIs |
   | No unicorn in 3 years | Product Investment Case · Go / No-go recommendation | none |
   | Why an acquirer would want us | Product Investment Case · Go / No-go recommendation | none |
   | Unit economics, filing an *injunção* without a lawyer | Product Investment Case · Market Opportunity | none |
   | 3-year scenarios and sensitivity | Product Investment Case · Go / No-go recommendation | none |
   | How we scored the initiatives | Annual roadmap (Now-Next-Later) · Continuous roadmap | Requirements and product scope |
   | The court claim, in two phases | Annual roadmap (Now-Next-Later) · Continuous roadmap | Requirements and product scope |
   | How we work with the five internal stakeholders | Stakeholders needed · Internal stakeholders needed | Stakeholder management |

### The gaps

9. **Product role and lifecycle.** Two parts:
   - Slide 6's stage headers gain the lecture's stage names: `2027 · Recovery · Market introduction`, `2028 · Distribution · Growth`, `2029 · Prevention · Growth`, with today stated as *Conception and creation*. The footer gains "Lifecycle stages: Melegati & Neves 2026, Lecture 2, slides 7–12".
   - A new backup, "Where we are in the lifecycle", does Lecture 8, slide 23's exercise: the stage now and its observable signals (no launch, a proto-persona, an MVP on synthetic data); the PM tasks we do from L2 s7–8 (early discovery is the interviews, opportunity evaluation is the investment case, validation with customers is the Porto pilot); the requirements put first now from L8 s22 (exploratory MVP scope, rules not ML, ADR-0007); what changes at growth (integrations, scaling, the outcome-data model) and at maturity (cost and optimisation); and one line on the role: the PM owns the days-late outcome across stages and decides where to invest at each (L2 s15), as the ICE slide and the Q4 gate do. Tags: `Q&A · Product Strategy (2-3 years)`; course topics Product role and lifecycle, Requirements and product scope.
10. **Requirements and product scope.** The MVP slide's notes gain an In/Out of scope line for the MVP (in: the risk check on public data, reminders, the *injunção* sheet; out: electronic filing, risk levels, a language model), naming the ADRs that set those boundaries. No new slide.
11. **MVP prompt / AI process.** A new backup, "How AI built the MVP", placed right after the index slide: the prompt (`docs/mvp/final-prompt.md`), the number of iterations from `docs/mvp/prompt-log.md`, one line on what AI did well and one on where it failed and was corrected by hand. The MVP slide's notes point to it. Tags: `Q&A · MVP prompt / AI process`; course topic Use of AI for the MVP.

### Recording

12. **No glossary term and no ADR.** These are coursework terms, not the product's domain, and every piece reverts in one commit.

## Tickets

1. **Map every slide** (decisions 1–8): the `graded:` and `course:` fields on every slide, the eyebrow component, the notes' first lines, and the index slide.
2. **Lifecycle on the strategy** (decision 9), after ticket 1.
3. **MVP scope in the notes** (decision 10), after ticket 1.
4. **The AI-process backup** (decision 11), after ticket 1.

Tickets 2–4 run in parallel, each adding its own `graded:`/`course:` entries.

## Next step

Run `/to-tickets` on this record. Then run each ticket in a fresh session with `/implement <ticket>`: ticket 1 first, then tickets 2–4 in parallel.
