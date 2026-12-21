# Practical project

Our group's practical project for Product Management (Gestão de Produto): a product concept presented to an executive audience, with a working MVP. The final presentation is on 14 December 2026; for early feedback, everything up to the Product Strategy is due by the last class of November.

Latest PDFs, rebuilt on every deploy:

- [`deck.pdf`](https://alef-keuffer.github.io/feup.gp.practical-project/deck.pdf): the slides only.
- [`deck-handout.pdf`](https://alef-keuffer.github.io/feup.gp.practical-project/deck-handout.pdf): one A4 page per slide, with its speaker notes.
- [`deck-notes.pdf`](https://alef-keuffer.github.io/feup.gp.practical-project/deck-notes.pdf): the speaker notes.
- [`justification.pdf`](https://alef-keuffer.github.io/feup.gp.practical-project/justification.pdf): the written justification behind the deck.

In the repository:

- `docs/assignment.md`: the assignment, with the required slide contents and deliverables. Read this copy; `docs/assets/assignment.pdf` is the original.
- [`docs/rubric.md`](docs/rubric.md): the grading rubric, a self-assessment of every deliverable against the assignment, the course and the graders' likely questions.
- `docs/product.md`: the chosen idea (late-payment recovery with a risk check before the deal), its status, criteria, constraints, competitors and open decisions.
- `docs/research/late-payment-recovery.md`: the sourced research behind the numbers and the legal analysis.
- `GLOSSARY.md`: the terms the slides, the documents and the MVP use.
- `docs/adr/`: the decisions that are hard to reverse, each with its status.
- `docs/grilling/`: the decision records.

## Deck and justification

- `slides/deck.md`: the deck, in [Slidev](https://sli.dev) Markdown, with no theme: its ledger identity is in `slides/styles/` ([ADR-0009](docs/adr/0009-assertion-evidence-main-slides-in-a-ledger-identity.md)). Speaker notes are the HTML comment at the end of each slide; backup slides for Q&A come last. Each slide's citation footer is its `footer` frontmatter, drawn by `slides/slide-bottom.vue`. Each slide also sets `graded:`, the graded items it delivers, which `slides/slide-top.vue` draws above its title, and `course:`, its course-content topics, which the first line of its notes repeats by hand. The first backup, "Where each graded item is", builds its table from both fields (`slides/graded.mjs`, tested by `npm test`); see `docs/grilling/2026-12-13-slide-rubric-mapping.md` for the mapping. `slides/styles/style.css` holds the colour tokens (four meaning colours, ADR-0009), the font sizes and the bundled IBM Plex fonts, so the deck needs no network; `slides/styles/index.ts` loads Slidev's base layout before it. `slides/components/Stamp.vue` draws status stamps such as "CONDITIONAL GO". `slides/components/InvoiceTimeline.vue` draws the invoice timeline, deal → invoice → due → paid, in inline SVG; a slide places coloured marks and ranges on it, and its slots line text up with the stops. `slides/components/MetricTree.vue` draws the metric tree, initiative metrics → 2027 goals → the overall metric, with inline-SVG connectors. `slides/components/CashCurve.vue` draws the Go/No-go chart, the 36-month cumulative cash curve with both stop paths, from `cashPaths` in `model/figures.mjs`.
- `slides/main-slides.mjs`: the build checks of [ADR-0009](docs/adr/0009-assertion-evidence-main-slides-in-a-ledger-identity.md) for main slides; backup slides are skipped. The **word cap**, run by `npm test`, counts the prose words in each main slide's Markdown body and fails above 30. It counts no words in the headline, in HTML elements or components (with everything inside them), in tables, in code or in the speaker notes. The **type tiers**, run by the deck build on `deck.pdf` with pdfjs, read the size of each text run on the 1280px canvas. A run of two or more words that is part of the headline or the counted prose must be 24px or larger; any other text, the visual's labels and captions, 18px or larger. The eyebrow, the footer and the page number are skipped.
- <https://alef-keuffer.github.io/feup.gp.practical-project/>: the deck as HTML, with its presenter view (`#/presenter/1`, or press `p`) and speaker notes, and beside it `deck.pdf` (slides only), `deck-notes.pdf` (the speaker notes), `deck-handout.pdf` (one A4 page per slide, main and backup alike: the slide with its speaker notes below, which run onto the next page when long; with `deck.pdf` it is what we submit), `justification.pdf` (built from `report/`) and `mvp/`, the MVP demo built from `mvp/`. The site is published on push to `main` that touches `slides/`, `model/`, `mvp/`, `report/`, `package*.json`, `.github/workflows/deck.yml`, `.github/workflows/pages-deploy.yml` or `.github/scripts/`, and by hand from the Actions tab (`workflow_dispatch`). On a pull request that touches `slides/`, `model/`, `mvp/`, `report/`, `package*.json`, `.github/workflows/` or `.github/scripts/`, or that deletes or renames any file (the justification may cite it), the `build-deck` check runs the figure model's and the MVP's tests and builds the site, the MVP and the four PDFs and attaches them to the run as the `deck` artifact; `main` requires that check to pass. The MVP, the deck and the justification build concurrently; a broken justification, such as an unknown `{{figure}}`, a cited file that does not exist or a LaTeX error, fails the check like a broken deck. Slidev exports the slides and notes in sequence. The check fails if any slide in `deck.pdf` has no extractable text, if a main slide breaks the type tiers (above), or if `deck-handout.pdf` holds a different number of slides than `deck.pdf`: the handout page (`slides/setup/handout.vue`, printed by `slides/export-handout.mjs`) reuses Slidev internals, and a Slidev bump can merge on its own. For pull requests from this repository, except those opened by Dependabot, a separate workflow publishes the successful check’s `deck` artifact at `https://alef-keuffer.github.io/feup.gp.practical-project/pr-preview/pr-<number>/`, and comments with the link and published commit after Pages succeeds. If the check or Pages deployment fails or is cancelled, the last successful preview and comment stay in place. The publisher waits for the uploaded Pages artifact ID to appear before deploying. Production deployments also clean up previews whose same-repository PRs have closed, so a failed removal can recover. If Pages succeeds but recording the branch or comment fails, rerun the publisher. Merging does not wait for Pages. To preview a Dependabot pull request, run `Deck preview backfill` from Actions and enter its number. Leaving the field empty or pushing that workflow to `main` backfills open pull requests that touch those paths, excluding Dependabot. The preview is the same HTML, the MVP and the four PDFs, and it is removed when the pull request closes. A fork is not published. The `deck-previews` branch holds the tree Actions deploys, so a preview is added beside the deck from `main`; that branch is not the Pages source. Dependabot opens weekly bumps for the npm packages (Slidev, Playwright, `pdf-lib` and the fonts) and the workflow actions; patch and minor bumps merge themselves once `build-deck` passes, and major bumps wait for a person.
- `mvp/`: the MVP, a rule-based Vite + React app with its own `package.json`; how to run it is in `mvp/README.md`. `docs/mvp/final-prompt.md` is the prompt that rebuilds it.
- `report/`: the optional justification PDF, in pandoc Markdown. One file per deck section, listed in `report/pandoc.yaml`, after `report/repository.md`, the line under the title that names the repository; `report/references.bib` holds the books. `report/references.lua`, a pandoc filter, links each repository file path in backticks and each ADR number to its file on `main`, and each issue or PR number, such as `#124`, to its page on GitHub. Write a path in full from the repository root. An ADR number, or a path with a file extension, that matches no file tracked by git fails the build with an error naming it. A bare file name is checked only if it ends in `.md`: other code, such as `figures.price`, is left as it is. Issue and PR numbers are not checked.
- `model/`: the figure model ([ADR-0006](docs/adr/0006-figures-computed-from-one-model.md)). See "Figures" below.

Preview the deck with live reload (Node.js):

```sh
npm ci
npx slidev slides/deck.md
```

Build the site, the three deck PDFs and the justification PDF (also pandoc and a TeX distribution with LuaLaTeX; none of them is committed):

```sh
npm ci
npx playwright install chromium
npx slidev build slides/deck.md --base ./ --router-mode hash --out ../_site
npx slidev export slides/deck.md --output slides/deck.pdf
npx slidev export-notes slides/deck.md --output slides/deck-notes.pdf
node slides/export-handout.mjs slides/deck.pdf slides/deck-handout.pdf
pandoc -d report/pandoc.yaml -o report/justification.pdf
```

`npm ci` installs the versions pinned in `package.json`. The exports drive Chromium, which `npx playwright install chromium` downloads once. `build --out` is relative to the deck's folder, and the exports' `--output` to the working directory. Hash routing is set on `build`, not in the deck, because `slidev export-notes` ignores the deck's setting and prints the wrong page.

### Figures

Every figure that is an input to a calculation, or the result of one, comes from `model/` and is written `{{name}}`, with no spaces inside the braces, in the deck and the report. A decided threshold repeated in more than one place also comes from the model, even when no calculation uses it. Every other figure that feeds no calculation stays as text.

- `model/inputs.mjs`: the inputs, each with a comment naming its source.
- `model/figures.mjs`: the derived figures, the named formatters (`eur` gives `€19`, `euros` gives `19 euros` for the speaker notes, `plain` gives `228`, and `eurK`, `eurM`, `thousand`, `pct`, `word` and the rest give `€516k`, `€1.44 M`, `420 thousand`, `1.5%`, `five`), and `figures`, the map from each placeholder name to its text.
- `slides/setup/preparser.ts`: a Slidev preparser that fills the deck's slides, notes and frontmatter such as `footer`, in `slidev`, `build`, `export` and `export-notes`.
- `report/figures.lua`: a pandoc filter that runs `node model/print.mjs` and fills the report from the JSON it prints. Building the report needs Node.js.

An unknown placeholder fails the deck build and the report build with an error naming it. The raw `deck.md` shows `{{price_eur}}`, not €19: read the value in `model/inputs.mjs` or the rendered preview. In dev, restart `slidev` to see an edit to `model/`. Run the model's tests with `npm test`.

### Checking citations

[`citation-check`](https://github.com/Alef-Keuffer/citation-check) checks that each passage quoted in `report/` is in the chapter or section its citation names. Cite books as `[@key, sec. 3.1.3]^["passage" (p. 55)]`: `cite.py` reads only `ch.` and `sec.` locators, so the printed page goes in the note. Cite lecture slides as `[@key, slide 8]^["passage"]`.

1. Clone `citation-check`.
2. Put the course PDFs, or symlinks to them, in `docs/books/`. It is gitignored: the repo is public and the books never enter it. `cite.py` finds each book by the ISBN it prints, and a deck of lecture slides by the `file` field of its `report/references.bib` entry.
3. From anywhere in this repo, list the citations; it exits 1 on a `FAIL`:

   ```sh
   python3 <citation-check>/cite.py list
   ```

4. Check each passage against its section; it exits 0 when the passage is there:

   ```sh
   python3 <citation-check>/cite.py quote kittlaus2022 "sec. 3.1.3" "Figure 3.2 illustrates the template."
   ```
