# MVP prompt log

The assignment asks for "the MVP AI prompt which generated the application": at the end of the interactions, ask the AI for one prompt that reproduces the output on another model. This file records every prompt we gave while building the MVP, in order, so the thought process is visible. [`final-prompt.md`](final-prompt.md) is the distilled version, written last.

How to keep it: after each working session, append the prompts you typed (verbatim, typos included) and one or two lines on what they produced and what you changed your mind about. Do not edit old entries.

## Entries

### 1. Kickoff (2026-12-06)

**Prompt (verbatim):**

> I want us to build an MVP. So you have access to the folders in this code base. So it is for a project for school. So we want to build an MVP with AI, and then we are going to tailor the final prompt. So all the prompts that basically we are going to use to build the MVP, we are going to summarize it and save the prompts.

**What it produced:** the AI read `README.md`, `GLOSSARY.md`, `docs/product.md`, `docs/assignment.md` and ADRs 0001–0003 instead of asking what the product is, and took the MVP scope from `docs/product.md` ("MVP demo flow"). It chose a dependency-free web app in `mvp/` (plain HTML, CSS and JavaScript, no build, no API key) so the live demo cannot fail on a network or a package install. This log and the first version of the app came out of this prompt.

**Decisions the AI made on its own, to confirm or reverse in the next prompt:**

- Demo data is synthetic and labelled as such: fictional companies with valid NIF check digits, because the launch data sources (public registers, outcome data) are not available yet.
- The risk model is a transparent rule set, not a trained model, so a presenter can explain every point of the score.
- Reminder drafts come from templates in the MVP; LLM tone adaptation is the "next" step. The customer approves and sends every message ([ADR-0001](../adr/0001-self-service-only.md)).
- Sole traders get facts and sector benchmarks, never a risk level ([ADR-0002](../adr/0002-risk-levels-for-sociedades-only.md)).
- The injunção output is a prefilled sheet of the fields the paper form asks for, not a copy of the official form (the official model must be checked before we claim otherwise).

### 2. Switch to React (2026-12-06)

**Prompt (verbatim):**

> Not to interrupt you, but let's use let's use React for the MVP.

**What it produced:** the AI had built the first version as plain HTML, CSS and JavaScript. It kept the framework-free parts (`logic.js`, `data.js`, the tests), converted them to ES modules, deleted the vanilla UI, and rebuilt it as a Vite + React app in `mvp/`: `App` (tabs and persisted state), `RiskCheck`, `Invoices`, `Case` and `InjuncaoSheet`. Same flow and same rules; only the UI layer changed.

**What we learned for the final prompt:** state the stack in the first prompt ("React with Vite, no backend, no API key"), because changing it cost a rewrite of the UI. Keeping the business rules in a pure module with tests made the switch cheap, so the final prompt should ask for that split.

**Checks run:** 8 logic tests pass; a headless browser run of the whole flow (risk check for a High, a sole-trader and an invalid NIF, import, open case, mark sent, injunção sheet) finished with no console errors.

### 3. Checking the injunção sheet (2026-12-06)

**Prompts (verbatim):**

> injunção sheet can you confirm this?

> yes

**What it produced:** the AI said it could not confirm the sheet and checked it against the field list in `docs/research/late-payment-recovery.md` (DL 269/98, annex art. 10.º n.º 2). Eleven required fields were missing: court, notification address and *domicílio convencionado*, statement of facts, taxa de justiça, the DL 62/2013 flag, creditor email, the distribution and *agente de execução* options, the consumer-contract clause and the signature. The second prompt approved the fix. `InjuncaoSheet` now has seven sections that follow that list, a draft statement of facts (`factsDraft`) and a court-fee estimate (`courtFee`, RCP Tabela II). Fields the creditor must decide are blank or empty boxes.

**What we learned for the final prompt:** give the AI the legal field list for the form up front, and tell it to mark anything it cannot know as blank instead of inventing a value. A web search did not find the official form's fields, so the sheet is still not verified against it.

**Open item:** someone must download the official form (Portaria 21/2020) from the Balcão Nacional de Injunções or e-Justice and compare it field by field before 14 December. The 2026 court-fee unit (UC €102) is also unverified in the research file.

### 4. Ask for the final prompt (2026-12-06)

**Prompt (verbatim):**

> Okay, so for the AI prompt, I think what I need now is, instead of having a prompt log, I need you to give me a prompt. So imagine you wanted like an AI to build this MVP for you from scratch. What detailed prompt will you give an AI that will enable the AI build this MVP the way it is now? So I think that is what I mean.

**What it produced:** [`final-prompt.md`](final-prompt.md), the deliverable the assignment asks for. It is self-contained and takes its numbers, copy and data from the code as it stands now (risk weights, thresholds, reminder stages, interest formula, court-fee bands, the seven injunção sections, the synthetic data and the expected results).
