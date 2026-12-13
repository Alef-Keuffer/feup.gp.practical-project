## Agent skills

### Issue tracker

Issues are tracked in GitHub Issues via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Pull requests

Merge pull requests with a regular merge commit (`method: "merge"` / `gh pr merge --merge`), never squash merge.

### Triage labels

Default five-role vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.

### Deck, justification and citations

How to render the deck, build the justification PDF and run `citation-check` is in `README.md`, under "Deck and justification".

### Figures

Never type a figure that is an input to a calculation or the result of one into `slides/deck.md` or `report/`. Add the input to `model/inputs.mjs` with a comment naming its source, derive the figure and its format in `model/figures.mjs`, and write `{{name}}` where it appears (ADR-0006). A decided threshold repeated in more than one place also comes from the model, even when no calculation uses it. Every other figure that feeds no calculation stays as text. See `README.md`, under "Figures".
