---
status: accepted
---

# Figures are computed by one model and filled into the deck and the report

Every figure in the deck and the report that is an input to a calculation, or the result of one, lives in one JS model: its inputs, each with its source, the derivations and the number formats. The sources hold `{{placeholders}}`, not the numbers. A Slidev preparser fills the deck (slides, speaker notes and `footer` frontmatter) at dev, build and export time, and a pandoc Lua filter fills the report from the JSON the model prints. A changed input changes every figure that depends on it, so no one, person or AI, retypes a derived number, and the slides, backups and report can't disagree. The trade-off: the raw `deck.md` shows `{{arr_2029}}` instead of the value, so reviewing a figure means reading the model's inputs or the rendered preview. A decided threshold repeated in more than one place also comes from the model, even when no calculation uses it. Every other figure that feeds no calculation stays as text. Decisions: [grilling record, 2026-12-13](../grilling/2026-12-13-issue-63.md), decisions 14–16.

## Considered options

- **A template and a generated, committed `deck.md`, with a CI freshness check.** The raw file stays readable, but there are two copies of each file and edits land in the wrong one. Kept as the fallback if the preparser can't do the job.
- **A check-only script that fails CI when a typed figure differs from the model.** Rejected: people and AI still type every number by hand.
