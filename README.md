# Practical project

Our group's practical project for Product Management (Gestão de Produto): a product concept presented to an executive audience, with a working MVP. The final presentation is on 14 December 2026; for early feedback, everything up to the Product Strategy is due by the last class of November.

- `docs/assignment.md`: the assignment, with the required slide contents and deliverables. Read this copy; `docs/assets/assignment.pdf` is the original.
- `docs/product.md`: the chosen idea (late-payment recovery with a risk check before the deal), its status, criteria, constraints, competitors and open decisions.
- `docs/research/late-payment-recovery.md`: the sourced research behind the numbers and the legal analysis.
- `GLOSSARY.md`: the terms the slides, the documents and the MVP use.
- `docs/adr/`: the decisions that are hard to reverse, each with its status.
- `docs/grilling/`: the decision records.

## Deck and justification

- `slides/deck.md`: the deck, in Marp Markdown. Speaker notes are the HTML comments on each slide; backup slides for Q&A come last.
- <https://alef-keuffer.github.io/feup.gp.practical-project/>: the deck as HTML, with its presenter view (press `p`) and speaker notes, and `deck.pdf` beside it. The site is published on push to `main` that touches `slides/`, `package*.json` or `.github/workflows/deck.yml`, and by hand from the Actions tab (`workflow_dispatch`). On a pull request that touches `slides/`, `package*.json` or `.github/workflows/`, the `build-deck` check builds both and attaches them to the run as the `deck` artifact; `main` requires that check to pass. Dependabot opens weekly bumps for the npm packages (Marp) and the workflow actions; patch and minor bumps merge themselves once `build-deck` passes, and major bumps wait for a person.
- `report/`: the optional justification PDF, in pandoc Markdown. One file per deck section, listed in `report/pandoc.yaml`; `report/references.bib` holds the books.

Build both (Node.js, pandoc and a TeX distribution with LuaLaTeX; the PDFs are not committed):

```sh
npm ci
npx marp --no-stdin slides/deck.md --pdf --pdf-notes -o slides/deck.pdf
pandoc -d report/pandoc.yaml -o report/justification.pdf
```

`npm ci` installs the Marp version pinned in `package.json`. `--pdf-notes` adds the speaker notes to the PDF as annotations; `--no-stdin` stops Marp from waiting for input when none is piped in.

### Checking citations

[`citation-check`](https://github.com/Alef-Keuffer/citation-check) checks that each passage quoted in `report/` is in the chapter or section its citation names. Cite books as `[@key, sec. 3.1.3]^["passage" (p. 55)]`: `cite.py` reads only `ch.` and `sec.` locators, so the printed page goes in the note.

1. Clone `citation-check`.
2. Put the course PDFs, or symlinks to them, in `docs/books/`. It is gitignored: the repo is public and the books never enter it. `cite.py` finds each book by the ISBN it prints.
3. From anywhere in this repo, list the citations; it exits 1 on a `FAIL`:

   ```sh
   python3 <citation-check>/cite.py list
   ```

4. Check each passage against its section; it exits 0 when the passage is there:

   ```sh
   python3 <citation-check>/cite.py quote kittlaus2022 "sec. 3.1.3" "Figure 3.2 illustrates the template."
   ```
