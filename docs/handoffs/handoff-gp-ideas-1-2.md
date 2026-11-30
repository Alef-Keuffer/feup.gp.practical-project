# Handoff: GP practical project — evaluate Ideas 1 & 2

## Context
- Course: Product Management (GP – Gestão de Produto), FEUP MESW. Group project, 4–5 members, based in Portugal (Porto).
- Brief: `docs/assets/assignment.pdf` (repo root) — read it; don't restate it. Key constraints: 15-min exec presentation, TAM/SAM/SOM with reliable sources, 2–3y strategy, year-1 budget for a fixed team (1 PM, 4 eng, 1 architect, 1 QA), Now-Next-Later roadmap with ≥1 phased initiative, working AI-built MVP demo + the generating prompt.
- Dates: today 2026-11-24. Optional early feedback (everything up to Product Strategy) by **last class of November**. Final presentation **14 December**.
- Course readings (useful framing): `Mandatory Reading/` — Cagan *INSPIRED*, Ries *Lean Startup*, Pichler *Agile PM with Scrum*.

## How we got here (decisions so far)
1. Friend proposed an "EU compliance copilot for SMEs" that flags and auto-resolves issues.
2. Narrowed to the AI Act, then **rejected the AI Act**: deadlines keep shifting (Digital Omnibus/AI omnibus), most startups are deployers with light obligations (low willingness to pay), and Vanta/Drata are already adding AI Act modules (easy for incumbents to copy).
3. Within compliance, the better gaps were the European Accessibility Act (SME e-commerce, auto-fix theme code; Shopify is the main threat) and the Cyber Resilience Act (small connected-product makers; reporting live since 11 Sep 2026, CE marking Dec 2027). Kept as fallbacks.
4. User asked to think outside compliance. Filter used: real pain someone already feels, clear payer, ideally **makes or recovers money** for the customer, segment too small/local for incumbents, AI demo buildable in ~3 weeks, Portugal access advantage.
5. **User chose to focus on Ideas 1 and 2** (below). Neither is chosen yet; next session should help pick one.

## Idea 1 — SME public-funding copilot
- Problem: Portugal 2030 / EU funding calls go unused by SMEs; discovery and application writing are hard; consultants charge high success fees.
- Gap (hypothesis): market is mostly human consultancies; little SME software in PT.
- Monetization: success fee and/or subscription.
- MVP demo: company profile/NIF → matched open calls with eligibility score → AI-drafted first application.
- Risks: keeping call data fresh; draft quality good enough to win.

## Idea 2 — Automated late-payment recovery for freelancers/SMEs
- Problem: late B2B payment in Portugal; statutory late interest and the *injunção* procedure exist but are tedious, so people just wait.
- Gap (hypothesis): invoicing tools send reminders, none run reminder → interest calc → injunção-ready filing end to end.
- Monetization: subscription + success fee on recovered amounts.
- MVP demo: upload overdue invoices → reminder sequence → computed interest → prefilled injunção.
- Risks: SMEs fear harming client relationships (good first experiment); legal accuracy of filings.

## Unverified — check before any slide
None of these were researched: Portugal 2030 size/absorption rates, PT late-payment statistics/average payment delays, injunção process details/costs, competitor lists for either idea (e.g., PT grant consultancies, invoicing/dunning tools). Earlier research covered compliance only.

## Suggested next steps
1. Research both ideas against primary sources (Portugal 2030 / EU funds data, Banco de Portugal / Eurostat / Intrum late-payment reports, BNI injunção rules) and list competitors per idea.
2. Compare on: evidence of pain, TAM/SAM/SOM feasibility, defensibility vs incumbents, MVP feasibility by 14 Dec.
3. Draft ~5 user-interview questions per idea so the group can validate in 2–3 days.
4. Help the user pick one, then outline Problem → Vision → Positioning → Investment case → Strategy for the November feedback class.

## Suggested skills
- `mattpocock-skills:research` — primary-source research on market size, late-payment data, funding programmes, competitors.
- `mattpocock-skills:grilling` — stress-test the chosen idea (moat, willingness to pay, Q&A prep). Note the user's CLAUDE.md: grilling sessions produce decisions, not code.
- `mattpocock-skills:prototype` — once an idea is picked, sanity-check the MVP flow.
- Artifact `quickstart` with `intent: "slides"` — when building the exec deck.
