# MVP: get paid on time

The demo for the 14 December presentation: a React (Vite) app that walks the flow in [`docs/product.md`](../docs/product.md): risk check by NIF, import invoices, overdue case with statutory interest, a reminder the customer approves and sends, and a prefilled injunção sheet. All data is synthetic (`src/data.js`).

```sh
cd mvp
npm install
npm run dev      # live demo at http://localhost:5173
npm test         # logic tests (NIF, interest, risk levels, ADR rules)
npm run build    # static site in dist/
```

- `src/logic.js`: pure logic (NIF check, risk rules, interest, reminder drafts). Tested by `src/logic.test.js`.
- The MVP is published with the deck at <https://alef-keuffer.github.io/feup.gp.practical-project/mvp/>.
- `src/data.js`: synthetic registry and invoices. Try NIFs `501234560` (Low), `502345675` and `513456783` (Medium), `504567896` (High), `223456780` (sole trader: facts only, no level).
- The prompt that rebuilds it from scratch is [`docs/mvp/final-prompt.md`](../docs/mvp/final-prompt.md); how we got there is in [`docs/mvp/prompt-log.md`](../docs/mvp/prompt-log.md).

Known gaps, on purpose: no real data sources, no LLM (reminders come from templates), the injunção output is a data sheet that follows the official form (Portaria 21/2020) field by field but is not the form itself, and the SAF-T import is a sample, not a parser.
