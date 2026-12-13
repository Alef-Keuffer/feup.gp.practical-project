# Final MVP prompt

The prompt that rebuilds the MVP from scratch on another model, as the assignment asks. Paste everything below the line into a fresh AI session that can create files and run commands. It is self-contained: it needs no access to this repo. The step-by-step history of how we got here is in [`prompt-log.md`](prompt-log.md).

To check a rebuild: run `npm test` (the tests the prompt asks for must pass), then walk the acceptance checks at the end of the prompt.

---

You are a senior front-end engineer. Build a small, demo-ready web app (an MVP) for a product-management course project. It will be shown live to an executive audience in a 15-minute presentation, and its value must be visible in about 60 seconds. Build it end to end: create the files, install dependencies, run the tests and the build, and fix anything that fails before you tell me you are done.

## 1. The product

**"Get paid on time, from the quote to the court."** A self-service tool for Portuguese freelancers and small companies that are paid late. It does two things:

- **Before the deal:** the user enters a prospective client's NIF and gets the **red flags** found, each with its source, and **one recommended action** (payment in advance, a deposit with shorter payment terms, or standard terms with the interest clause). There is no score and no risk level: the recommendation tied to the terms is the product.
- **After the due date:** the user imports their invoices, sees which are overdue, sees what is owed in statutory interest, gets a reminder drafted that they approve and send themselves, and can print a prefilled sheet for the *injunção* (the Portuguese payment-order procedure).

### Vocabulary (use exactly these terms in the UI and code)

- **Customer**: the small business using the product. In late-payment recovery it is the creditor. In the UI, address the customer as "you".
- **Client**: a business the customer invoices. If it pays late it is the debtor. Do not call it "user", "payer" or "debtor" outside the injunção sheet.
- **Sociedade**: a company with its own legal personality (NIF starts with 5). It may be given a recommended action.
- **Sole trader** (*empresário em nome individual*): a natural person trading in their own name (NIF starts with 1, 2, 3 or 8). It is never given a recommended action.
- **Risk check**, **red flag** (a sourced fact that changes the recommended action), **recommended action**, **days late** (days between the due date and payment, or today if unpaid; never negative).
- Never use "credit score", "rating", "debt collection" or "cobrança" in any copy.

### Legal rules the product must obey (these are product requirements, not suggestions)

1. **Self-service only.** The customer decides, edits, approves, sends and signs every message and the injunção. The product never sends anything, never contacts a client, never negotiates, and no copy may say or imply "we collect your debts" (third-party collection is reserved to lawyers, *solicitadores* and special companies in Portugal). There is no success fee: do not show any percentage of recovered money.
2. **No recommended action for sole traders.** An automated recommendation on a natural person is an automated decision under the GDPR. For a sole trader, show only facts (a Citius notice, the customer's own history with that client) and a sector benchmark, and show the reason on screen. A Citius notice on a sole trader is a fact, never a red flag.
3. **The customer files the injunção on paper.** Electronic filing is not open to them. The app only prepares a data sheet; it is not the official form and must say so.

## 2. Stack and constraints

- **React 19 with Vite**, plain JavaScript (JSX), ES modules (`"type": "module"`). No TypeScript, no UI library, no router, no state library, no backend, no database, no API keys, no network calls. It must work offline after `npm install`.
- Dependencies: `react`, `react-dom`, and dev dependencies `vite` and `@vitejs/plugin-react`. Pin exact versions. Set Vite `base: "./"` so the built site works from any folder.
- Tests use Node's built-in runner (`node --test`), no test framework. `npm test` runs `node --test`.
- Scripts: `dev`, `build`, `preview`, `test`.
- Put the app in a folder named `mvp/`. Add a short `README.md` there (how to run, what each file is, the known gaps in section 9).
- **Keep business rules out of React.** All rules live in one pure module, `src/logic.js` (no DOM, no React), covered by tests. Components only render and call it. This split is a requirement.
- State: one `usePersistentState(key, initial)` hook (a `useState` that saves to `localStorage` and merges saved JSON over the defaults) so a refresh keeps a half-run demo. The app state is `{ tab, imported, selected, log, nif }`.
- Visual style: clean and plain, light grey page, white rounded cards, one blue accent, system font, max width about 920 px, readable at projector distance. A yellow banner at the top always says: "Demo with synthetic data. Every company, person and figure is invented." A footer always says: "You decide, approve and send every message. The product never contacts your client or negotiates for you, and takes no share of what you recover."
- Render user-visible text through React (no `dangerouslySetInnerHTML`).

### File layout

```
mvp/
  package.json  vite.config.js  index.html  README.md
  src/
    main.jsx            mounts <App/>, imports styles.css
    App.jsx             banner, header with three tab buttons, <main>, footer; holds persisted state
    usePersistentState.js
    logic.js            pure rules (section 4); also exported: constants and formatters
    data.js             synthetic customer, registry and invoices (section 5)
    RiskCheck.jsx       step 1
    Invoices.jsx        step 2 (also exports clientOf)
    Case.jsx            step 3
    InjuncaoSheet.jsx   print-only sheet, rendered through a portal into document.body
    styles.css
    logic.test.js       tests (section 8)
```

## 3. The three screens

The header has the title "Get paid on time" with the smaller subtitle "from the quote to the court", and three tab buttons: **1. Risk check**, **2. Invoices**, **3. Case**. The active tab is highlighted. All text is English except the reminder drafts and the injunção legal terms, which are Portuguese.

### Step 1: Risk check

- A card titled "Before you sign: check a prospective client", a one-line explanation, a text input (placeholder "NIF, 9 digits", max 9 characters, numeric keyboard) with a "Check" button; Enter also submits.
- Under it a row "Try:" with five chip buttons that fill and run the input: "No red flag" (501234560), "Pays you late" (502345675), "PER notice" (513456783), "Insolvency notice" (504567896), "Sole trader" (223456780).
- Invalid NIF (not 9 digits or wrong check digit): show in red "That is not a valid NIF: it needs 9 digits and a correct check digit."
- Valid NIF with no record (or a type that is neither sociedade nor sole trader): a card with "No record for this NIF in the demo data. At launch the check uses public sources; here, try one of the examples above."
- **Sociedade result card:** the company name; a highlighted block "Recommended action: <title>" with the terms and a muted line "Clause to add: <clause>"; a "Why" heading with a bulleted list of the reasons; a facts table, one row per fact, with the label, a muted line "Source: <source>", and the value right-aligned, followed by a red "Red flag" tag when the fact is a red flag; a muted closing line: "Demo model: fixed rules over synthetic data. No score and no risk level: a red flag changes the action, the sector benchmark is context only." No score, no level pill.
- **Sole-trader result card:** the name, a tag "Sole trader: no recommended action", the reason (muted), and the same facts table, with no red-flag tags. No recommended action.
- The entered NIF is kept in persisted state, so returning to the tab shows the last result.

### Step 2: Invoices

- Before import: a card "Bring in your invoices" saying that invoices are read from the tool the customer already uses ("we do not replace it") and that the sample stands in for a SAF-T PT export, with a button "Import sample export (7 invoices)".
- After import: a card "Open invoices" with a muted line "<total overdue in euros> is overdue. Open a case to see what is owed and send a reminder." and a table with columns Invoice, Client, Due (pt-PT date), Days late, Amount (right-aligned, euros). Show only unpaid invoices. An overdue invoice shows a red tag "N days" and an "Open case" button; an invoice not yet due shows a grey tag "not due" and no button.
- "Open case" stores the invoice number as `selected` and switches to the Case tab.

### Step 3: Case

If no invoice is selected: a card "Pick an overdue invoice in step 2 first." with a "Go to invoices" button. Otherwise three cards:

1. **The invoice:** heading "<invoice no> · <client name>", muted "Due <date> · N days late", and a table: Invoice amount; "Statutory interest (10.40% a year, N days)"; "Fixed compensation (DL 62/2013)"; a bold total row "Owed today".
2. **Reminder:** heading "Reminder S of 3: draft for you to approve", muted "Edit anything. Nothing is sent until you send it from your own email.", an editable textarea prefilled with the Portuguese draft for stage S, a collapsible "English gloss" with the English summary, and three buttons: "Copy" (clipboard; the label becomes "Copied" for 1.5 s), "Open in my email" (a `mailto:` to the client's email with the subject "Fatura <no> em atraso" and the body without the "Assunto:" line), and the primary "I sent it". "I sent it" appends `{ stage, at: ISO timestamp }` to the log for that invoice, and the card lists "Reminder S sent by you on <pt-PT date and time>" for each entry. Resetting the textarea when another invoice is opened is required (give the inner component a `key`).
3. **Next step: injunção:** muted text "The creditor files the injunção itself, on paper. This prints a sheet with every field prefilled so you can copy it onto the official form." and a primary button "Prepare injunção sheet", **disabled until the invoice is at least 30 days late**, with the muted note "Available once an invoice is 30 days late." beside it while disabled.

### Injunção sheet (print only)

Clicking the button renders `InjuncaoSheet` through `createPortal` into `document.body` (outside `#root`) and calls `window.print()`; when `afterprint` fires the sheet unmounts. CSS: the sheet is `display: none` on screen; in `@media print` hide `#root` and show the sheet. The sheet follows the official *requerimento de injunção* (Portaria 21/2020) field by field, in the form's order and with its Portuguese labels, but it is **not** the form itself. Its heading is "Injunção: prefilled data sheet" and its first paragraph says it is a draft aid that follows the official form field by field but is not the form itself, that the values are copied onto the official form after checking them and the court fee, and that the creditor files on paper and signs. Nine sections, each a heading plus a two-column label/value list (blank lines are `______________________________`, empty boxes are `☐`, and a yes/no choice is `☐ Sim   ☐ Não`):

1. **Secretaria:** "Senhor Secretário de Justiça de" (blank); "Where you may file (guidance)": the court of the place of performance, the debtor's domicile, or the Balcão Nacional de Injunções.
2. **Requerente:** Nome / Designação, Endereço de correio eletrónico, "Domicílio, CP", NIF (all from the customer); "Telf. / Fax" (blank); Mandatário: "Leave blank if you file without a lawyer".
3. **Requerido:** Nome / Designação, Endereço de correio eletrónico, "Domicílio, CP", NIF (from the client); "Telf. / Fax / BI" (blank).
4. **Distribuição e notificação** (each a yes/no choice, except the court): "Apresentar à distribuição no caso de frustração da notificação do requerido"; "Tribunal para distribuição" (blank); "Notificação a efetuar por agente de execução"; "Notificação a efetuar por mandatário judicial".
5. **Quantia pedida**, from `injuncaoClaim` (section 4): "Quantia (sum of the lines below)"; Capital; "Juros de mora": "<interest> à taxa de 10,40%, desde <the day after the due date> até à presente data"; "Taxa de justiça paga": "<fee>: Tabela II, standard column, UC = 102,00 € (2026). Check the amount before paying."; "Outras quantias": "<compensation> (indemnização fixa, DL 62/2013)".
6. **Causa:** "Contrato de": "9. Fornecimento de bens ou serviços (check it)"; "Origem do crédito: contrato n.º, data, período" (blank); "Invoice (for Obs.)": number, issue date, due date.
7. **Obs. / Descrição sumária (draft: edit it):** the text from `factsDraft` (section 4).
8. **Declarações:** "Obrigação emergente de transação comercial abrangida pelo DL 32/2003": Não (it covers only older contracts); "Obrigação emergente de transação comercial abrangida pelo DL 62/2013": Sim; then yes/no choices for "Domicílio convencionado", "Contrato celebrado com consumidor" and "Comportando cláusulas contratuais gerais".
9. **Assinatura:** "Em (place), aos (date)" (blank); "O requerente" (blank).

After the sections, one muted line: "Reminders sent by the requerente, for your records (not a field of the form): <list or None recorded>." The sheet must never invent a value it cannot know: unknown fields stay blank or as empty boxes.

## 4. Business rules (`src/logic.js`)

Export named functions and constants; no default export, no DOM. Dates are compared by calendar day.

- `LATE_INTEREST_RATE = 0.104` (the statutory commercial late-interest rate for the second half of 2026) and `FIXED_COMPENSATION_EUR = 40` (DL 62/2013).
- `isValidNif(nif)`: exactly 9 digits and the mod-11 check: sum of the first 8 digits multiplied by 9,8,7,6,5,4,3,2; `r = 11 - (sum % 11)`; the check digit is `0` if `r >= 10`, otherwise `r`; it must equal the 9th digit.
- `nifKind(nif)`: first digit `5` gives `"sociedade"`; `1`, `2`, `3` or `8` gives `"sole-trader"`; anything else `"other"`.
- `daysLate(dueDate, today, paidDate?)`: whole calendar days from the due date to the paid date (or today), never below 0.
- `statutoryInterest(principal, days)`: **simple** interest `principal * 0.104 * days / 365`, rounded to cents; compensation is 40 if `days > 0`, else 0; total is principal + interest + compensation, rounded to cents. Example: `(1000, 365)` gives interest 104, compensation 40, total 1144; `(1000, 0)` gives 0, 0, 1000.
- `summariseHistory(invoices)`: over the customer's **paid** invoices to a client, `{ count, avgDaysLate (rounded), text }`; text is "No previous invoices to this client" or "N paid invoice(s), on average D days late".
- `riskCheck(nif, profile, history)` (ADR-0007): no score and no level. Every result has `facts`, each `{ label, value, source, redFlag }`, in this order:
  - "Public insolvency notice", source "Citius insolvency notice": "No data in demo set" without a profile, "None found" without a notice, otherwise the procedure's name and ", published <date>". Procedure names: `insolvency` gives "Insolvency proceedings", `PER` gives "PER (special revitalisation process)", `PEVE` gives "PEVE (extraordinary company viability process)". A red flag when there is a notice.
  - "Your own history with this client", source "Your invoices (SAF-T)": the `summariseHistory` text. A red flag when there is at least one paid invoice and the average is **more than 15** days late.
  - If there is a profile, "Average collection period, <sector>", source "Sector benchmark: Banco de Portugal, Quadros do Setor (demo figure)", value "<n> days". Never a red flag: it is context and changes no action.
  - Sole trader: `recommended: null`, a `reasonNoAction` ("A sole trader is a natural person, so the GDPR applies and an automated recommendation would be an automated decision about them (ADR-0002). We show facts and sector benchmarks instead."), and the facts with `redFlag` false on every one, a Citius notice included.
  - Neither sociedade nor sole trader, or a sociedade with no profile: return `{ noData: true }`.
  - Sociedade: `recommended` is one action, chosen by fixed rules in this order: a Citius notice gives **advance**; otherwise a late own history gives **deposit**; otherwise **standard**. `recommended.reasons` lists each red flag as "<label>: <value>", or, with none, the single line "No red flag: no Citius notice, and no late-payment history with you."
  - The actions:
    - advance: title "Ask for payment in advance"; terms "100% up front, or at least 50% deposit with the balance before delivery. Do not extend credit terms."; clause "Work starts on receipt of the deposit."
    - deposit: title "Ask for a deposit and shorten the terms"; terms "30% deposit, balance due in 15 days instead of 30 or 60."; clause "Late payment accrues statutory commercial interest plus the fixed compensation (DL 62/2013)."
    - standard: title "Standard terms"; terms "30-day payment terms are reasonable."; clause "Add the statutory-interest clause to the quote so late payment has a stated consequence."
- `reminderStage(days)`: null if `days <= 0`; 1 if up to 14; 2 if up to 45; otherwise 3.
- `reminderDraft(stage, { customer, client, invoice, days })` returns `{ pt, en }`. Every Portuguese draft starts "Assunto: Fatura <no> em atraso", then "Exmos. Srs. <client name>,", and ends "Com os melhores cumprimentos," plus the customer's name. Bodies:
  - Stage 1 (friendly): the invoice, its amount and due date; it may be an oversight; ask to settle this week.
  - Stage 2 (firm): "está em atraso há N dias"; pay by the end of next week; under DL 62/2013 statutory late interest at 10.40% is due (state the amount so far) plus the fixed compensation (state it).
  - Stage 3 (final): despite earlier contact the invoice is still unpaid after N days; state the total owed with the split (capital, interest, compensation); if not settled in 8 days the customer will turn to the injunção procedure.
  - The English gloss is one or two sentences summarising the same stage. Euros are formatted with `toLocaleString("pt-PT", { style: "currency", currency: "EUR" })` and dates with `toLocaleDateString("pt-PT")`; export these as `eur` and `ptDate`.
- `courtFee(claimValue)`: the taxa de justiça from RCP Tabela II, standard column, with `UC_EUR = 102` (the 2026 value: Lei 73-A/2025, art. 242.º, keeps the 2025 value in force): claim up to 5000 costs 0.5 UC, up to 15000 costs 1 UC, above that 1.5 UC (so 51, 102, 153 euros).
- `injuncaoClaim(invoice, days)`: the claim lines of the official form: `{ capital, interest, interestFrom, fee, other, total }`, where `interest` and `other` (the fixed compensation) come from `statutoryInterest`, `interestFrom` is the ISO date of the day after the due date, `fee` is `courtFee` of the amount owed, and `total` is the sum of the four amounts.
- `factsDraft({ customer, client, invoice, days, reminded })`: a Portuguese paragraph for the statement of facts: the requerente supplied goods or services to the requerida and issued invoice <no> on <issue date> for <amount> due on <due date>; the requerida did not pay and has been in default for N days (add ", apesar de interpelada" **only** if `reminded` is true); it is a commercial transaction under Decreto-Lei n.º 62/2013, so statutory default interest and the fixed compensation of 40 euros are due.

## 5. Synthetic demo data (`src/data.js`)

Every name is fictional and ends in "(demo)". The NIFs below have valid check digits; do not change them. Export `customer`, `registry` and `invoices`. Dates in `invoices` are computed relative to today (a helper `daysAgo(n)` returning an ISO date) so the demo always has overdue invoices.

**Customer:** "Estúdio Lume (demo)", NIF 212345672, "Rua das Flores 10, 4050-262 Porto", contas@estudiolume.example.

**Registry** (keyed by NIF): fields `name, sector, sectorCollectionDays, citiusNotice, address, email`. `citiusNotice` is null or `{ procedure, published }`, with `procedure` one of `insolvency`, `PER`, `PEVE`.

| NIF | Name | Sector (collection days) | Citius notice |
|---|---|---|---|
| 501234560 | Atlântida Logística, Lda. (demo) | Transport and logistics (64) | none |
| 502345675 | Norte Construções, S.A. (demo) | Construction (108) | none |
| 513456783 | Brisa Digital Unipessoal, Lda. (demo) | IT services (72) | PER, published 2026-11-18 |
| 504567896 | Vértice Obras, Lda. (demo) | Construction (108) | insolvency, published 2026-10-02 |
| 223456780 | Maria Sousa (demo, sole trader) | Retail (31) | none |

Give each an invented Porto-area address and an `@…example` email.

**Invoices** (the customer's own, as a SAF-T PT export would give them): `no, clientNif, issueDate, dueDate, amount, paidDate` (null if open). Days are relative to today.

| No | Client NIF | Issued | Due | Amount | Paid |
|---|---|---|---|---|---|
| FT 2026/101 | 502345675 | 110 days ago | 80 days ago | 2400 | open |
| FT 2026/108 | 504567896 | 70 days ago | 40 days ago | 5200 | open |
| FT 2026/115 | 513456783 | 40 days ago | 10 days ago | 1250 | open |
| FT 2026/119 | 501234560 | 20 days ago | **10 days from now** | 3100 | open |
| FT 2026/090 | 502345675 | 200 days ago | 170 days ago | 1800 | 140 days ago |
| FT 2026/077 | 223456780 | 260 days ago | 230 days ago | 640 | 208 days ago |
| FT 2026/081 | 223456780 | 180 days ago | 150 days ago | 720 | 134 days ago |

Expected risk results: 501234560 gets "Standard terms" (no red flag); 502345675 gets "Ask for a deposit and shorten the terms" (own history: one paid invoice, 30 days late); 513456783 (PER) and 504567896 (insolvency) get "Ask for payment in advance". 223456780 is a sole trader and gets no recommended action.

## 6. Tests (`src/logic.test.js`)

Using `node:test` and `node:assert`, import `logic.js` and `data.js`. Cover at least: NIF validation (a valid NIF passes, a wrong check digit and a short string fail, and every NIF in `data.js` including the customer's is valid); `nifKind`; `statutoryInterest` for the two examples above; `daysLate` (zero before the due date, and counting to the paid date when paid); each rule above with a demo sociedade, and that a notice names its procedure; a Citius notice outranks a late history and both reasons are listed; an average of exactly 15 days late is not a red flag; the sector benchmark is a sourced fact and changes no action even at 365 days; every fact has a source; no result has a score or a level; a sole trader gets `recommended === null` and at least two facts, and a Citius notice on a sole trader shows as a fact with no red flag and no action; `reminderStage` boundaries (0, 10, 30, 80 give null, 1, 2, 3) and that the stage 3 draft mentions "injunção"; that **no reminder draft in any stage, Portuguese or English, matches `/cobrança|debt collection|we collect/i`**; `courtFee` bands (2494.71 gives 51, 5000 gives 51, 5000.01 gives 102, 15000.01 gives 153); that `factsDraft` names the invoice and "62/2013"; and that `injuncaoClaim({ amount: 2400, dueDate: "2026-09-24" }, 80)` gives capital 2400, interest 54.71 from 2026-09-25, fee 51, other 40 and total 2545.71.

## 7. How to work

1. Create the project, install pinned dependencies, write `logic.js` and `data.js` first with their tests, and get `npm test` green.
2. Build the components and styles. Run `npm run build`.
3. Check the app in a browser (headless is fine): run the whole flow once (risk check for the insolvency notice, the sole trader and an invalid NIF; import; open a case; "I sent it"; the injunção sheet) and confirm there are no console errors. Fix what you find.
4. Do not add features that are not described here. If something is ambiguous, pick the simplest option that obeys the legal rules in section 1 and list your choices at the end.

## 8. Acceptance checks (all must hold)

- `npm test` passes and `npm run build` succeeds.
- NIF `504567896` shows the action "Ask for payment in advance" with the insolvency notice as a red flag; `513456783` shows the same action for its PER notice; `502345675` shows "Ask for a deposit and shorten the terms"; `501234560` shows "Standard terms". No result shows a score or a level. NIF `223456780` shows facts only, with no recommended action. NIF `123456780` shows the invalid-NIF message.
- After the import, four invoices are listed; the open case for FT 2026/101 shows 80 days late and **"Owed today" 2494,71 €** (2400 + 54,71 interest + 40).
- The reminder for FT 2026/101 is stage 3 and mentions the injunção; for FT 2026/115 (10 days late) it is stage 1. "I sent it" adds a line to the timeline and survives a page refresh.
- "Prepare injunção sheet" is disabled for FT 2026/115 (10 days late) and enabled for FT 2026/101. The printed sheet has the nine sections, a taxa de justiça of 51,00 € for FT 2026/101, and blank fields where the app cannot know the value.
- Nowhere in the app does any text say or imply that the product collects debts, sends messages for the customer, negotiates, or takes a percentage.

## 9. Known gaps (state these in the README, do not "fix" them)

No real data sources (the registry is synthetic); no language model (the risk check is a fixed rule set and the reminders are templates, so the demo cannot fail on a network or a key); the SAF-T PT import is a built-in sample, not a parser; the injunção sheet follows the official form (Portaria 21/2020) field by field but is not the form itself.

When you finish, reply with: the commands to run it, the test count, anything you chose on your own, and anything you could not verify.
