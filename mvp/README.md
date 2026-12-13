# MVP: get paid on time

The demo for the 14 December presentation: a React (Vite) app that walks the flow in [`docs/product.md`](../docs/product.md): risk check by NIF, import invoices, overdue case with statutory interest, a reminder the customer approves and sends, and a prefilled injunção sheet. All data is synthetic (`src/data.js`).

```sh
cd mvp
npm install
npm run dev      # live demo at http://localhost:5173
npm test         # logic tests (NIF, interest, risk-check rules, ADR rules)
npm run build    # static site in dist/
```

- `src/logic.js`: pure logic (NIF check, risk-check rules, interest, reminder drafts). Tested by `src/logic.test.js`.
- The MVP is published with the deck at <https://alef-keuffer.github.io/feup.gp.practical-project/mvp/>.
- `src/data.js`: synthetic registry and invoices. The risk check shows sourced red flags and one recommended action, with no score or risk level ([ADR-0007](../docs/adr/0007-phase-1-recommended-action-not-risk-level.md)). Try NIFs `501234560` (no red flag: standard terms), `502345675` (pays you late: deposit and shorter terms), `513456783` and `504567896` (PER and insolvency notices: payment in advance), `223456780` (sole trader: facts only, no action).
- The prompt that rebuilds it from scratch is [`docs/mvp/final-prompt.md`](../docs/mvp/final-prompt.md); how we got there is in [`docs/mvp/prompt-log.md`](../docs/mvp/prompt-log.md).

Known gaps, on purpose: no real data sources, no LLM (reminders come from templates), the injunção output is a data sheet that follows the official form (Portaria 21/2020) field by field but is not the form itself, and the SAF-T import is a sample, not a parser.
