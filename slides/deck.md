---
theme: none
layout: default
canvasWidth: 1280
# Slidev preloads the original filename, but Vite ships the fingerprinted screenshot.
preloadImages: false
fonts:
  sans: IBM Plex Sans
  mono: IBM Plex Mono
  provider: none
class: problem
graded: ["Problem / Opportunity"]
course: ["Personas, segments and benchmark"]
footer: "* Estimate · Backups: \"the problem is credit given blind, remedies left unused\", \"the euro figures are upper-bound estimates\" · After Kittlaus & Fricker 2022, pp. 55–56 · Informa D&B / CRIBIS, Iberinform 2026."
---

# Portuguese small businesses act as their clients' unpaid bank: paid {{days_late}} days late, and {{never_charge_share}} never charge interest.

<InvoiceTimeline :ranges="[{ from: 'due', to: 'paid', tone: 'stop', hatch: true }]">
<template #above>
<div class="halves">
<div><p class="row-name">Affects</p><p class="affects">Small firms that sell to other firms on payment terms</p></div>
<div><p class="row-name">The problem: credit given blind, remedies unused</p><p class="late">Paid {{days_late}} days late, on average</p></div>
</div>
</template>
<div class="halves impact-row">
<div></div>
<div><p class="row-name">The impact</p><div class="impact">
<div><p class="figure late">{{late_interest_eur_m}}*</p><p>of statutory interest owed each year</p></div>
<div><p class="figure late">{{never_charge_share}}</p><p>of firms never charge it</p></div>
<div><p class="figure">{{on_time_share}}</p><p>of firms pay on time, 2nd-last of 37 countries</p></div>
</div></div>
</div>
<p class="row-name solution-name">A solution would</p>
<div class="halves solution">
<div><p><b>Before the deal</b><br>spot late-paying clients and set safer terms.</p></div>
<div><p><b>After the due date</b><br>recover money plus interest, keep the client.</p></div>
</div>
</InvoiceTimeline>

<!--
Course content: Personas, segments and benchmark.

Read the headline, then follow the invoice from left to right. This is Kittlaus & Fricker's problem statement, with its four rows placed on the invoice: who it affects, at the start; the problem, in the hatched gap after the due date; its impact, under the gap; and what a solution would do, at before the deal and after the due date. It describes the problem without the solution, so the slide shows no product. A solution would show before the deal who will pay late and which terms protect against it, and after the due date recover the money plus interest without losing the client.

Who: small businesses, sole traders and small sociedades, that sell to other businesses on payment terms. The persona is not on this slide on purpose: the Positioning slide narrows this group to the persona, so the Problem slide stays one level broader and the two don't contradict each other. Accountants are a channel, not the ones who suffer the problem.

The problem has two sides: credit given blind before the deal, and the legal remedies left unused after the due date. That is why the product has a part before the deal and a part after the due date.

The impact goes further than the three figures: about {{late_cash_eur_bn}} of cash arrives late each year, so 60% of firms then pay their own suppliers late, and two in three firms delay chasing to protect the relationship. Each row in full is on the backup "the problem is credit given blind, remedies left unused".

The euro figures are estimates, marked with an asterisk. If asked, go to the backup slide. Both {{late_interest_eur_m}} and {{late_cash_eur_bn}} include large companies, so read them as an upper bound for small businesses, not as our market (TAM).

The product decisions behind the rest of the deck (the baseline, recommended actions and, from 2029, risk levels for sociedades only, outcome data as the moat, integrating with invoicing tools, the AI drafts and the customer sends) are our agreed decisions.
-->

---
class: vision
graded: ["Product Vision"]
course: ["Vision, strategy and roadmap logic"]
footer: "Vision box after Pichler 2010, p. 39 · Horizon within Cagan 2017, p. 123 (2–5 years) · {{on_time_share}}: Informa D&B 2026 · Ambition: backup \"Portugal paying on time is an ambition, not a target\"."
---

# Every small business in Portugal gets paid on time, for every job.

<div class="vision-box">
<p class="vision-head">By 2029</p>
<div class="vision-row"><p class="vision-label">Before the deal</p><p>Know how likely a client is to pay late, and which terms protect you.</p></div>
<div class="vision-row"><p class="vision-label">After the due date</p><p>Chase, charge statutory interest and prepare the court claim in minutes—without losing the client.</p></div>
<div class="vision-row"><p class="vision-label">Across our customers</p><p>Paying late stops being free; clients pay on time far more often than Portugal's {{on_time_share}}.</p></div>
</div>

<p class="vision-ambition"><em>Long term: Portugal pays on time like the rest of Europe.</em></p>

<!--
Course content: Vision, strategy and roadmap logic.

Read the headline: it is the customer's outcome, not a feature. Then the three rows of the vision box on what is true by 2029: before the deal, they know how likely a client is to pay late and which terms protect them; after the due date, chasing, charging the interest the law grants, and preparing the court claim take minutes, not weeks, and don't cost the client relationship; across our customers, paying late stops being free, and their clients pay on time far more often than the national {{on_time_share}}.

The format is Pichler's vision box: a name and three points that would sell the product. 2029 is about three years out, inside Cagan's two to five years for a product vision.

Before the deal and after the due date match the two sides of the problem on the previous slide. In every case the customer decides, approves and sends each message, and files its own injunção or hands the case to a partner solicitador or lawyer. We never collect on anyone's behalf.

The last line is an ambition, not a target: it has no number and no date. If asked why, go to the backup slide "Portugal paying on time is an ambition, not a target".

If asked why now: no regulatory fix is coming. In November 2026 the European Commission listed its proposed Late Payment Regulation, which would have capped payment terms, for withdrawal (Commission Work Programme 2027, Annex III). So small firms must protect themselves. And AI makes tailored reminders and court-claim preparation nearly free. Lei 10/2024 is not a reason why now: it opened third-party collection rather than restricting it. If asked whether the product is legal, go to the backup "it is legal: the customer chases its own invoices, and we are software".
-->

---
class: positioning persona
graded: ["Product Positioning"]
course: ["Personas, segments and benchmark"]
footer: "Audience and persona after Melegati & Neves 2026, Lecture 6, slides 8 and 11 · One persona at a time: Cagan 2017, p. 133 · Frustrations: Iberinform 2026 · Backups: \"we compete first with Ana's spreadsheet\", \"accountants refer for free if it gets them paid on time (unverified)\"."
---

# Our 2027 beachhead: Ana runs a small B2B services firm, uses the product and pays for it.

<div class="persona-grid">
<div class="persona-left">
<div class="persona-card">
<div class="persona-head">
<div class="monogram" aria-hidden="true">A</div>
<div>
<p class="persona-name">Ana, 38</p>
<p class="persona-role">Managing partner (<em>sócia-gerente</em>), 6-person design &amp; IT firm in Porto</p>
</div>
</div>
<p class="persona-fact">Sells to <em>sociedades</em> on 30–60 day terms</p>
<p class="persona-tags"><span>Uses it</span><span>Pays for it</span></p>
</div>
<p class="persona-link">recommends us to her</p>
<div class="channel-card">
<p><strong>Her <em>contabilista</em></strong> · unpaid channel (hypothesis)</p>
</div>
</div>
<div class="persona-right">
<p class="persona-label">Today</p>
<p>Invoices in Moloni, tracks late-paying clients in a spreadsheet, chases by email.</p>
<p class="persona-label">Frustrations</p>
<p>Regular late-paying clients; won't charge interest to keep the client; doesn't know the <em>injunção</em>.</p>
<p class="persona-label">Goal</p>
<p>Get paid on time without losing clients: spot risky deals, then chase and charge interest politely.</p>
</div>
</div>

<p class="persona-note"><em>Proto-persona: hypothesis, to validate in {{discovery_owners}} real-invoice observations in Porto.</em></p>

<!--
Course content: Personas, segments and benchmark.

This slide narrows the Problem slide's group, small businesses that sell to other businesses on payment terms, to one persona. Ana is the 2027 beachhead, not the whole market. In 2027 we sell to small B2B service sociedades of about 2 to 10 people in Porto: IT, design, engineering and marketing consultancies, directly and through accountants. Ana is one instance. In 2028 and 2029 it is the same kind of firm, nationally, on the way to the Vision's every small business in Portugal.

Today Ana invoices in Moloni, tracks late payments in a spreadsheet, and chases by email when she remembers; nobody in the firm works in finance. Two or three clients always pay late, she doesn't charge the interest the law grants to protect the relationship, and she doesn't know how to take an unpaid invoice to court (the injunção). If asked why she would change how she works, go to the backup "we compete first with Ana's spreadsheet".

Ana is both the user and the buyer: in a firm of six, the managing partner runs the invoicing and pays for the tools. The accountant is a planned channel and influencer—no agreements are signed yet. They recommend us to many firms at once, but they don't pay and don't suffer the late invoices themselves. Why they would recommend us without a referral fee is an unverified hypothesis: a client whose invoices get paid on time has the cash to pay the accountant's own fees on time, and needs less ad-hoc chasing help. There is no referral fee, so the {{price}}-euro economics don't change. Accountants are planned for {{acct_share_y1}} of 2027 gross additions alongside {{direct_share_y1}} direct sales. If asked why an accountant would refer unpaid or how we test it, go to the backup "accountants refer for free if it gets them paid on time (unverified)".

Her frustrations come from the Problem slide's sources: {{never_charge_share}} of firms never charge late-payment interest, and two in three delay chasing to protect the relationship. The firm size, the payment terms, the invoicing tool and about 20 to 60 invoices a month are our assumptions.

Ana's clients are sociedades, so the risk check flags warning signs and recommends terms. A sole-trader client gets facts and sector benchmarks only, because of the GDPR.

Not our customer: a large company with a credit-control team, which already uses collection agencies or enterprise software.

It is a proto-persona: nobody has been observed yet. The {{discovery_owners}}-owner real-invoice discovery is the first step on the roadmap, before the core build.
-->

---
class: positioning
graded: ["Product Positioning"]
course: ["Personas, segments and benchmark"]
footer: "Direct and indirect competition, key strengths, differentiators after Melegati & Neves 2026, Lecture 6, slides 14, 19 and 20 · Products, prices and what could help us compete over time: backup \"no self-service product covers the whole chain\"."
---

# None of the products we checked covers both before the deal and after the due date for small businesses.

| | **Before the deal** | **After the due date** | **Both: from the quote to the court** |
|---|---|---|---|
| **Small businesses, self-service** | Risk reports | Spreadsheet, email or delay · Invoicing tools | <span class="us">**Us**</span> |
| **Large businesses, quotes and lawyers** | | Dunning software · Collection agencies, law firms | |

<p class="why">Why Ana picks <span class="us">us</span></p>
<div class="cards">
<div class="card"><p class="name">The whole chain</p><p>Risk check to prefilled <em>injunção</em>, from her own invoices.</p></div>
<div class="card"><p class="name">A recommended action, not a risk level</p><p>Deposit, shorter terms or a contract clause.</p></div>
<div class="card"><p class="name">Portuguese law and invoicing tools</p><p>Interest and the {{late_fee_eur}} fee built in; SAF-T import.</p></div>
</div>

<!--
Course content: Personas, segments and benchmark.

Start with the map. Each product covers one side of the problem: risk reports, such as eInforma and Iberinform, tell you before the deal who is risky; invoicing tools such as Moloni, InvoiceXpress and Sage 50, dunning software such as Chaser and Upflow, and collection agencies and law firms such as Intrum and Atradius act after the due date. Our first competitor is Ana’s current routine. The fact that {{never_charge_share}} of firms never charge interest does not tell us how many send reminders. None of the 13 products and services we checked on 5 December 2026, plus the free injunção templates, covers both sides for a small business. Two cells on the benchmark say not found or not checked, so we say "we checked", not "nobody".

Invoicing tools are the biggest competitive threat and a potential distribution channel. Our offer to them, a hypothesis no platform has accepted: the customer subscribes through the platform at the same {{price_euros}} a month, we own and support the product, and the platform keeps {{commission_15_rate}} of each payment for the first year from first payment ({{commission_month_eur}} a month) in exchange for promoting us in context, when a customer opens an overdue invoice. We start commercial discovery with Moloni, InvoiceXpress, TOConline and Sage alongside the 2027 Porto pilot, seek at least {{gate_y1_min_partner_interest}} written expressions of interest, run a limited non-exclusive pilot, and build production integrations only in 2028. If platforms say no, the accountant-led route is the fallback.

The differentiators are why Ana picks us: the whole chain in one place, from her own invoices (risk check, reminders, legal interest and the {{late_fee_eur}} fee per late invoice, prefilled court claim); a recommended action such as a deposit, shorter terms or a contract clause, rather than a bare risk report; and Portuguese law and Portuguese invoicing tools built in, starting with a SAF-T import. Price is not one of them.

What could help us compete over time is on the benchmark backup. These are hypotheses about future advantages. Be honest if asked, and give the stages from the Strategy slide. 2027 ships recovery plus a basic risk check on public data, with recovery first and the check in Q2–Q3; we read each customer's invoice history from a SAF-T import and sell directly and through accountants. Distribution inside the invoicing tools is the 2028 stage: there is no partnership signed yet, and the SAF-T import needs none. The recommended action that learns from outcome data is the 2029 stage: invoices where it was followed are at least {{prevention_reduction}} less likely to go more than {{prevention_late_days}} days late. Outcome data is thin at launch. The legal design can be copied by anyone; it is a strength only because it is already built in. The statutes behind it: Lei 10/2024 (third-party collection) and the GDPR (ADR-0001 and ADR-0002).

If asked about a product we don't show, go to the benchmark backup slide: it also lists an Odoo module that calculates the interest and free injunção templates. Each covers one piece of the chain. If asked whether Moloni will copy us, go to the backup "platforms would gain revenue and recovery features sooner; nothing is signed". If asked why not just buy a 30-euro risk report, go to that backup slide.
-->

---
class: mvp
graded: ["MVP (demo)", "MVP prompt / AI process"]
course: ["MVP and product-market fit thinking", "Use of AI for the MVP", "Requirements and product scope"]
footer: "MVP: synthetic data, rules only, no language model · Sheet checked against Portaria 21/2020 · Court fee unit {{court_fee_unit_eur}}: Lei 73-A/2025, art. 242.º · Backup: \"AI built the MVP from one prompt; we fixed its legal gaps by hand\"."
---

# The MVP runs the whole flow today: risk check, overdue invoice, reminder and court-claim sheet.

<div class="mvp-grid">
<img src="./mvp-case.png" alt="The MVP's case screen: an invoice 80 days late, the interest owed and a reminder draft" class="mvp-shot" />
<div class="mvp-side">
<div class="mvp-live">
<p class="mvp-label">Live demo · 2.5 min</p>
<p class="mvp-link"><DemoLink /></p>
</div>
<div class="mvp-item">
<p class="mvp-label">One invoice, end to end</p>
<p>Risk check before the deal, then interest, self-sent reminder and paper <em>injunção</em> sheet.</p>
</div>
<div class="mvp-item">
<p class="mvp-label">Built with AI</p>
<p>Rebuild prompt: <a href="https://github.com/Alef-Keuffer/feup.gp.practical-project/blob/main/docs/mvp/final-prompt.md" target="_blank" rel="noopener"><code>docs/mvp/final-prompt.md</code></a></p>
<p><a href="https://github.com/Alef-Keuffer/feup.gp.practical-project" target="_blank" rel="noopener">github.com/Alef-Keuffer/<br>feup.gp.practical-project</a></p>
</div>
</div>
</div>

<!--
Course content: MVP and product-market fit thinking; Use of AI for the MVP; Requirements and product scope.

2.5-minute live demo script (one invoice, end to end — all data is synthetic):
- 0:00–0:20 Open the live demo link. Fallback trigger: if the page does not load within ~10 seconds or the connection fails, stay on this slide and walk through the screenshot on the left (invoice FT 2026/101, 80 days late, interest owed and reminder draft) instead of troubleshooting live.
- 0:20–0:55 Before the deal (Risk check): enter NIF 502345675 (Norte Construções, S.A., demo). Point out the sourced red flags (past late payment to Ana's firm, Estúdio Lume, plus construction-sector collection days) and the single recommended action (deposit and shorter terms)—no score or risk level (ADR-0007). Note that a sole trader (e.g. NIF 223456780) gets facts only under GDPR (ADR-0002).
- 0:55–1:45 After the due date (Overdue invoice and reminder): open the invoices list and select FT 2026/101 (€2,400, 80 days late). Show the automatic statutory interest ({{statutory_rate}}) and {{late_fee_eur}} recovery fee, and the template reminder draft. Emphasize that Ana reviews, edits, approves and sends the reminder herself—we never send or collect on her behalf (ADR-0001).
- 1:45–2:30 Court-claim sheet (injunção): open the prefilled paper injunção data sheet, matched field by field to the official Portaria 21/2020 form, with the court fee calculated from the {{court_fee_unit_euros}} unit of account. Close the tab at 2:30 and return to the deck for Market Opportunity.

MVP scope — In scope: the risk check on public data (sourced red flags and a recommended action for sociedades only, ADR-0002 and ADR-0007; synthetic data in the demo), template reminders the customer approves and sends (ADR-0001), and the prefilled paper injunção sheet (self-service, ADR-0001). Out of scope: electronic filing (Citius is open only to lawyers and solicitadores; we never file or collect for the customer, ADR-0001), risk levels (deferred to Phase 2 on outcome data, ADR-0007; never for sole traders, ADR-0002), and a language model (deterministic rules and templates only; AI-adapted reminders are in Next and never negotiate on their own, ADR-0001).

Four product risks (Cagan 2017, ch. 45; Melegati & Neves 2026, Lecture 8, slide 17):
- Feasibility (tackled live): deterministic rules in src/logic.js, statutory interest ({{statutory_rate}}) and {{late_fee_eur}} fee calculation, and the 9-section paper injunção sheet matched field by field to Portaria 21/2020 (court fee unit {{court_fee_unit_eur}}, Lei 73-A/2025, art. 242.º), evidenced by automated node:test checks and an end-to-end headless browser check with zero console errors; production SAF-T PT ingestion and Citius lookup feasibility are verified during the Q1 {{discovery_weeks}}-week discovery window.
- Usability (tackled live, validated with owners in Q1): one overdue invoice runs end to end across three screens without legal jargon; real-owner comprehension and friction are tested in the Q1 {{discovery_owners}}-owner real-invoice sessions, and Phase 1 measures whether paper injunção filing causes drop-off.
- Value (tested in Q1 discovery and the Porto pilot — synthetic data cannot prove it): the MVP is the stimulus for observing {{discovery_owners}} eligible Porto owners making one real overdue-invoice reminder decision each (pass: at least {{discovery_interest_sends}} sends with interest, or {{discovery_total_sends}} total sends to prioritize relationship-friendly reminders), followed by {{price_eur}}/month willingness-to-pay offers to at least {{pilot_min_offers}} eligible firms and the Q4 2027 value gate.
- Viability (guardrails built in; sign-off planned before launch): legal boundaries are encoded in the MVP — customer-sent reminders and paper injunção only, never third-party collection (Lei 10/2024, ADR-0001), and recommended actions for sociedades only, facts only for sole traders (GDPR, ADR-0002; no risk level in Phase 1, ADR-0007). Planned evidence: Q1 Legal & Compliance team sign-off (including Citius reuse permission), retained legal specialist review before launch, and unit-economics validation in the Porto pilot.

Where's the AI? We built the MVP with AI: the prompt that rebuilds it from scratch is in [docs/mvp/final-prompt.md](https://github.com/Alef-Keuffer/feup.gp.practical-project/blob/main/docs/mvp/final-prompt.md), and the prompts we used to get there are in [docs/mvp/prompt-log.md](https://github.com/Alef-Keuffer/feup.gp.practical-project/blob/main/docs/mvp/prompt-log.md), both in our repository, [github.com/Alef-Keuffer/feup.gp.practical-project](https://github.com/Alef-Keuffer/feup.gp.practical-project). If asked how AI built the MVP, go to the backup slide "AI built the MVP from one prompt; we fixed its legal gaps by hand". The product itself runs on rules, on purpose: the risk check is a transparent rule set and the reminders are templates, so the demo is deterministic and cannot fail on a key or a connection.

AI-adapted reminders are in Next on the roadmap, with an A/B test against these templates. The templates give us the baseline; the test tells us whether AI reminders get invoices paid sooner before we pay for them.

We checked the injunção sheet against the official form in Portaria 21/2020: it follows the form field by field, but it is not the form itself, so the customer copies it onto the official form and files on paper. The court fee uses a unit of {{court_fee_unit_euros}}, which the 2026 State Budget law, article 242, keeps at its 2025 value.

The riskiest assumption the MVP tests: small firms will actually send a reminder on a real overdue invoice and charge the interest they are owed. The demo shows they can, not that they will. Continue, change or stop: in Q1 discovery, at least {{discovery_interest_sends}} of {{discovery_owners}} owners sending with interest means we build recovery, at least {{discovery_total_sends}} of {{discovery_owners}} total sends means we change to relationship-friendly reminders, and fewer means we test prevention before pivoting. At Gate 1 in Q4 2027 we need at least {{gate_customers}} paying customers and either {{gate_charging_share}} charging interest or invoices paid {{gate_speed_improvement}} sooner, or we stop (backup slide "Q1 tests owners first; Q4 2027 needs ≥ {{gate_customers}} paying").

In the course's terms, this is a minimum viable product: the smallest usable version that tests our riskiest assumption on real customer behaviour, not the fewest features we could ship (Melegati & Neves 2026, Lecture 4, slide 33; Ries 2011, ch. 6). We use it in the build-measure-learn loop until we reach product-market fit (Melegati & Neves 2026, Lecture 7, slide 22): build the MVP, measure what real owners do with it, learn whether to continue, change or stop. The two gates are our product-market fit evidence. Gate 1 in Q4 2027 asks whether owners pay and get value: at least {{gate_customers}} paying customers, and either {{gate_charging_share}} charging interest or invoices paid {{gate_speed_improvement}} sooner. Gate 2 in Q4 2028 asks whether the fit holds at scale: at least {{gate_y2_customers}} paying customers, a CAC of at most {{gate_y2_max_cac_eur}}, churn of at most {{gate_y2_max_churn}} and at least {{gate_y2_partner_share}} of new customers from partners. Each gate is a pivot-or-persevere decision (Ries 2011, ch. 8).

Each MVP screen is a roadmap initiative with a leading and a lagging metric: Risk check is "Risk check Ph. 1: Citius insolvency notices" (leading: ≥ {{risk_check_share_y1}} of new sociedade clients checked; lagging: G3 Prevention, groundwork for 2029); Reminders + interest/fee is "Reminders + {{statutory_rate}} + {{late_fee_eur}}" (leading: ≥ {{first_reminder_share}} send a 1st reminder in {{first_reminder_days}} days; lagging: G1 Value, ≥ {{strategy_charging_target}} charge interest); the paper injunção sheet is "Court claim Ph. 1: paper" (leading: % paid in {{court_claim_paid_within_days}} days, target after Q1; lagging: G1 Value).

In the course's terms (Melegati & Neves 2026, Lecture 8, slides 12–15 and 18–21; Kittlaus & Fricker 2022, sec. 3.5): the functional requirements, what the product does, are the risk check, the reminders with interest and fee, and the paper injunção sheet. The quality and legal requirements, how well and within which limits it works, are GDPR (facts only for sole traders, ADR-0002), Lei 10/2024 self-service (the customer sends and files, ADR-0001) and, for production, encrypted SAF-T import with audit trails. One thread from vision to requirement: vision, every small business paid on time; outcome, G1 Value; initiative, "Reminders + {{statutory_rate}} + {{late_fee_eur}}"; epic, reminders that charge what the law allows; story, as Ana I want a reminder with the interest and fee filled in, so that I charge them without a lawyer.
-->

---
class: market
graded: ["Product Investment Case · Market Opportunity"]
course: ["Personas, segments and benchmark"]
footer: "INE 2024: Empresas em Portugal, p. 3; tables 0014061, 0014064 · {{late_fee_eur}} per late invoice: DL 62/2013, art. 7.º · Price: a hypothesis (ADR-0005) · Backups: \"TAM is SMEs outside consumer sectors; SAM, their sociedades\", \"we charge one {{price_eur}} monthly subscription, never a success fee\"."
---

# A {{sam_eur_m}} serviceable market in Portugal; at {{price_eur}}/month, {{fees_per_year}} collected {{late_fee_eur}} fees cover a year.

<div class="sizing">
<div class="bars">
<div class="bar-row"><p class="bar-name"><b>TAM</b> {{tam_eur_m}} a year</p><div class="bar tam" style="width: 100%"></div><p class="bar-note">{{tam_firms}} SMEs outside retail, hospitality and personal services</p></div>
<div class="bar-row"><p class="bar-name"><b>SAM</b> {{sam_eur_m}} a year</p><div class="bar sam" style="width: {{sam_bar_pct}}"></div><p class="bar-note">{{sam_firms}} of them are <em>sociedades</em>, our market from 2028</p></div>
<div class="bar-row ours"><p class="bar-name"><b>SOM</b> {{arr_y3_eur_m}} ARR in 2029</p><div class="bar som" style="width: {{som_bar_pct}}"></div><p class="bar-note">Our target: {{target_y3}} paying customers, {{target_y3_share}} of SAM</p></div>
</div>
<div class="price">
<p class="eq-name">A year of our subscription</p>
<p class="year-price">{{price_eur}} × 12 = {{price_year_eur}}</p>
<p class="approx">≈</p>
<div class="fees"><Stamp v-for="i in {{fees_break_even}}" :key="i">{{late_fee_eur}}</Stamp></div>
<p class="eq-name">{{fees_break_even}} late-payment fees, if collected: {{fees_break_even_eur}}</p>
</div>
</div>

<!--
Course content: Personas, segments and benchmark.

Read the headline, then the bars from top to bottom. They are drawn at true scale, each from the model: the TAM; the SAM, {{sam_bar_pct}} of its length; and the SOM, our 2029 target, a sliver at {{som_bar_pct}}. Then the equation on the right: a year of the subscription, {{price_year_eur}}, is about {{fees_per_year}} statutory {{late_fee_eur}} late-payment fees, if clients pay them. How we charge in full is on the backup "we charge one {{price_eur}} monthly subscription, never a success fee".

TAM and SAM are upper bounds, not the market we expect to win. TAM is the {{tam_firms}} SMEs, firms of under {{large_firm_people}} people, outside retail, hospitality and personal services, at {{price_year_eur}} a year: INE 2024's {{enterprises}} non-financial enterprises, less the {{consumer_firms}} firms in those three sectors and the {{large_firms}} large firms. Large firms leave because the product is self-service and built for small businesses. The three sectors leave because their clients are consumers, and the late-payment law covers only sales to businesses and public bodies. SAM is the {{sam_firms}} of those SMEs that are sociedades, nationally, because from 2028 we sell to that kind of firm across Portugal; sole traders can still be customers, so they are upside. Both stay upper bounds: firms in other sectors can also sell only to consumers or be paid at once, and that share is unknown. If asked how we sized them, go to the backup "TAM is SMEs outside consumer sectors; SAM, their sociedades". Don't confuse these with the {{late_interest_eur_m}} on the Problem slide: that is the cost of late payment, not our market. Our {{target_y3}} customers are about {{customers_share_of_sociedades}} of all sociedades, so at most about {{customers_late_cash_eur_m}} of the late cash; cutting their days late from {{days_late}} to {{days_late_target}} cuts at most {{customers_interest_saved_eur_m}} a year, {{customers_interest_saved_share}}, of the {{late_interest_eur_m}}. SOM matches our 2029 Strategy target: {{target_y3}} paying customers, about {{target_y3_share}} of the SAM's {{sam_firms}} sociedades, or {{arr_y3_eur_m}} ARR, starting from {{target_y1}} small B2B service firms in Porto in 2027, the beachhead.

On monetization: we never take a share of the money recovered, because that would be third-party collection under Lei 10/2024 (ADR-0001). One price, {{price_euros}} a month, billed monthly ({{price_year}} a year), with the court claim pack included. {{price_eur}}/month is a pricing hypothesis: the scenario slide shows our margin and the benchmark gives price anchors (invoicing tools cost 3 to 8.33 euros a month, an Odoo module is 89 euros once, InvoiceXpress charges 29 euros a month for reminders alone), but neither establishes willingness to pay. Price is not our differentiator. Ana pays us on top of her invoicing tool. Only if clients actually pay the statutory {{late_fee}}-euro fee do {{fees_per_year}} collected fees ({{fees_break_even_eur}}) cover a {{price_year}}-euro year; {{fees_below_break_even_word}} collected fees ({{fees_below_break_even_eur}}) leave {{fees_below_break_even_net_eur}}, and zero leave {{fees_zero_net_eur}}. The {{never_charge_share}} Iberinform survey is about statutory interest, not the {{late_fee}}-euro fee, so we do not infer a fee collection rate from it; the Porto pilot measures eligible invoices, fees requested and cash received separately, and tracks payment speed and 30-day unpaid overdue invoices independently.

The pilot offers the {{price}}-euro subscription to eligible firms, including owners who prefer friendly reminders, with a one-time refund of the first {{guarantee_months}} payments ({{guarantee_refund_eur}}) on request if Ana is dissatisfied, irrespective of collections. A full refund ends the subscription; returning later is at {{price_eur}}/month with no second guarantee. The {{claim_rate}} base refund assumption ({{claim_rate_best}} best, {{claim_rate_adverse}} adverse, {{claim_rate_stress}} stress) is a planning assumption to validate in Porto, not an observed result.

Platform distribution does not change the price. A customer who subscribes through an invoicing platform pays the same {{price_euros}} a month and we own and support the product. In our base case the platform keeps {{commission_15_rate}} of each retained payment for the first year from first payment, {{commission_year_eur}} for a full year; adjusted for churn that is {{commission_15_expected_eur}} per platform customer, so a platform customer costs {{commission_15_platform_cac_eur}} to acquire with our {{cac_euros}} CAC. We also test {{commission_10_rate}} and {{commission_25_rate}}. No platform has accepted these terms: they are negotiation hypotheses, and accountants still refer without commission.

For occasional recovery, paying per case may be cheaper. Our hypothesis is that recurring checks and follow-up justify the subscription. After Q1 discovery validates reminder sends, the Porto pilot tests willingness to pay with real {{price_eur}}/month offers to at least {{pilot_min_offers}} unique eligible firms, tracking {{pilot_offer_window_days}}-day paid conversion, refunds, repeat use and post-guarantee retention against the {{retention_target_6m}} six-month target.

If asked why Ana would actually pay {{price_euros}} after the guarantee expires, go to the backup "{{price_eur}} a month pays for itself at {{fees_break_even}} collected fees a year". If asked about unit economics or what filing the injunção costs, go to the "paid ads don't pay back, and Ana files the injunção without a lawyer" slide.
-->

---
class: act-earlier
graded: ["Product Strategy (2-3 years)"]
course: ["Vision, strategy and roadmap logic", "Metrics and KPIs", "MVP and product-market fit thinking", "Product role and lifecycle"]
footer: "Overall metric: our own choice · Stages after Cagan 2017, p. 124 · {{days_late}} days: Informa D&B 2026 · Key results per year: backup \"key results measure outcomes, not features\"."
---

# Each year we act earlier on the invoice: {{target_y3}} customers paid ≤ {{days_late_target}} days late in 2029.

<div class="years">
<div class="year first">
<p class="year-name">2027<br><b>Recovery</b></p>
<InvoiceTimeline names="above" :ranges="[{ from: 'due', to: 'paid', tone: 'ours' }]">
<p class="covers" style="margin-left: var(--due)">chase, charge interest, court claim</p>
</InvoiceTimeline>
<div class="customers"><p class="col-name">Paying customers</p><p class="figure">{{target_y1}}</p></div>
</div>
<div class="year">
<p class="year-name">2028<br><b>Distribution</b></p>
<InvoiceTimeline names="none" :ranges="[{ from: 'invoice', to: 'paid', tone: 'ours' }]">
<p class="covers" style="margin-left: var(--invoice)">from inside the invoicing tool</p>
</InvoiceTimeline>
<div class="customers"><p class="figure">{{target_y2}}</p></div>
</div>
<div class="year">
<p class="year-name">2029<br><b>Prevention</b></p>
<InvoiceTimeline names="none" :ranges="[{ from: 'deal', to: 'paid', tone: 'ours' }]">
<p class="covers" style="margin-left: var(--deal)">risk check before the deal</p>
</InvoiceTimeline>
<div class="customers"><p class="figure">{{target_y3}}</p></div>
</div>
</div>

<div class="metric">
<p><b>Overall metric</b> · average days late on our customers' invoices</p>
<p class="metric-figures"><span class="late">{{days_late}}</span> today → <span class="target">≤ {{days_late_target}}</span> by 2029</p>
</div>

<!--
Course content: Vision, strategy and roadmap logic; Metrics and KPIs; MVP and product-market fit thinking; Product role and lifecycle.

Read the headline, then the three rows from top to bottom: each row is one year on the invoice timeline, and the blue bar is the part of the invoice our product covers. In 2027, Recovery covers due to paid: chase, charge interest, file the court claim. In 2028, Distribution moves us to the invoice, from inside the invoicing tool the customer already uses. In 2029, Prevention reaches the deal itself, with a risk check before the customer gives credit. At the end of each row are the paying customers we target: {{target_y1}}, {{target_y2}} and {{target_y3}}.

Then the overall metric, on the line below: average days late on our customers' invoices, from the national {{days_late}} days today to {{days_late_target}} or fewer by 2029. It is our own choice of one number that runs across the three stages, not a metric from the readings. The slide shows no 2028 point because the strategy sets no days-late target for 2028, and the 2027 speed key result is relative to each customer's own history, not to the national {{days_late}} days, so it is not on this line.

The objective, hypothesis and key results of each year are on the backup "key results measure outcomes, not features". Today we are in Conception and creation — pre-launch, with a proto-persona and an MVP on synthetic data. Then the three stages, one a year, in the order we plan to deliver them: Market introduction in 2027, then Growth across 2028 and 2029 (Melegati & Neves 2026, Lecture 2, slides 7–12). Each has one qualitative objective and key results that measure outcomes, not features shipped. Each key result has a baseline and a target, and the baselines come from each customer's own invoice history, which they import when they sign up.

How it stands out is Positioning's three differentiators: the whole chain; a recommended action, not a risk level; and Portuguese law and invoicing tools.

Recovery comes before prevention. A risk model is only as good as its outcome data, and recovery is where that data comes from: which reminder worked, whether interest was charged and paid, how the case ended. A basic risk check on public data still ships in 2027, so the differentiator is visible in the MVP.

2027 tests the value hypothesis: do small businesses use it and pay for it? We start with a {{discovery_weeks}}-week pre-build behavioral observation of {{discovery_owners}} eligible Porto owners on real overdue invoices before committing full production build, then run the Porto pilot sold directly and through accountants. At Q4 2027 we check the two-route value gate: at least {{gate_customers}} paying customers AND either at least {{gate_charging_share}} of eligible paying customers charging statutory interest or late invoices paid at least {{gate_speed_improvement}} sooner with a flat or improved {{gate_unpaid_days}}-day unpaid rate (keeping our {{strategy_charging_target}} charging aspiration separate from the {{gate_charging_share}} gate floor). 2028 tests the growth hypothesis: integrations with invoicing tools and the accountant channel take it national, reviewed at Q4 2028 for economically scalable acquisition and retention before Year 3.

The invoicing-tool stage is a plan, not a deal. Commercial discovery with Moloni, InvoiceXpress, TOConline and Sage runs alongside the 2027 Porto pilot. We need at least {{gate_y1_min_partner_interest}} written expressions of interest before substantial integration work; with fewer at the Q4 2027 review, we plan the contingency before the 2028 budget. Then comes a limited, non-exclusive pilot, and production integrations come in 2028. The pilot measures qualified introductions, paid conversion, CAC including the platform's {{commission_15_rate}} first-year share, retention, partner revenue and support workload. Expansion in 2028 can come through either route: a live commercial invoicing partnership, or demonstrated accountant-led capacity. 2029 turns the outcome data into safer terms before the deal.

If asked how we know the {{prevention_reduction}} comes from the recommended action and not from anything else: a staggered rollout. When the outcome-trained recommended action launches (the risk check's Phase 2), it reaches customer cohorts one after another over a few months. The cohorts not yet switched are the control, and every customer gets it in the end. We don't hold it back from a group of customers for good: withholding advice from paying customers would be hard to defend.

In every stage the customer decides, approves and sends each message. If asked where the targets come from, go to the backup slide "the customer targets come from the price and the team's cost"; if asked how our channels reach {{target_y3}} customers, go to the next backup, "the plan reaches {{target_y3}} customers with {{mix_partner_y3}} of 2029 additions through partners". If asked about our lifecycle stage or PM role, go to the backup slide "we are in Conception and creation, entering Market introduction in 2027". If asked about a unicorn or an exit, go to the backup slides "No unicorn in 3 years" and "an acquirer would buy our outcome data and our distribution to small businesses".
-->

---
class: roadmap roadmap-year
graded: ["Annual roadmap (Now-Next-Later) · Continuous roadmap"]
course: ["Vision, strategy and roadmap logic"]
footer: "Now ≈ Q1, Next ≈ Q2–Q3, Later ≈ Q4+: Melegati & Neves 2026, Lecture 4, slides 26–27 · Capacity split: team estimate · Phases: course assignment · Backups: \"every initiative has a leading and a lagging metric\", \"the customer files the court claim on paper now; a lawyer or solicitador steps in later\"."
---

# In 2027 we prove the value in Porto, then remove friction, then lay the groundwork for prevention.

<div class="tl">
  <div class="tl-corner"></div>
  <div class="tl-q now">Q1 · Now</div>
  <div class="tl-q next">Q2 · Next</div>
  <div class="tl-q next">Q3 · Next</div>
  <div class="tl-q later">Q4 · Later</div>

  <div class="tl-lane" style="grid-row: 2 / 5">Product</div>
  <div class="bar g1" style="grid-column: 2; grid-row: 2"><span>Reminders + {{statutory_rate}} + {{late_fee_eur}}</span><span class="kpi">≥ {{strategy_charging_target}} charge interest</span></div>
  <div class="bar g1g2" style="grid-column: 3 / 5; grid-row: 2"><span>SAF-T PT import: invoice history in</span><span class="kpi">≥ {{import_history_share}} import their history</span></div>
  <div class="bar g1" style="grid-column: 2; grid-row: 3"><span>Court claim Ph. 1: paper ⟶</span><span class="kpi">% paid in {{court_claim_paid_within_days}} d · target after Q1</span></div>
  <div class="bar g1" style="grid-column: 5; grid-row: 3"><span>⟶ Court claim Ph. 2: lawyer</span><span class="kpi">% of escalations paid · target from baseline</span></div>
  <div class="bar g3" style="grid-column: 3 / 5; grid-row: 4"><span>Risk check Ph. 1: Citius insolvency notices ⟶</span><span class="kpi">≥ {{risk_check_share_y1}} of new <i>sociedade</i> clients checked before invoicing</span></div>
  <div class="bar g3" style="grid-column: 5; grid-row: 4"><span>⟶ Risk check Ph. 2: outcomes</span><span class="kpi">% closed cases recorded · target from baseline</span></div>

  <div class="tl-lane" style="grid-row: 5">Learning</div>
  <div class="bar g1 exp" style="grid-column: 2; grid-row: 5"><span>Discovery: {{discovery_owners}} owners</span><span class="kpi">≥ {{discovery_interest_sends}} send with interest</span></div>
  <div class="bar g1 exp" style="grid-column: 3 / 5; grid-row: 5"><span>AI-adapted reminders: A/B test vs templates</span><span class="kpi">more invoices paid in {{ab_paid_within_days}} d than templates</span></div>

  <div class="tl-lane" style="grid-row: 6">Go-to-market</div>
  <div class="bar g2" style="grid-column: 3 / 5; grid-row: 6"><span>Accountant partner portal, Porto</span><span class="kpi">{{active_firms_y1}} active firms → {{target_y1}} paying customers</span></div>

  <div class="tl-lane" style="grid-row: 7">Checkpoints</div>
  <div class="ms gate" style="grid-column: 2; grid-row: 7">◆ Wk {{discovery_weeks}} build gate</div>
  <div class="ms" style="grid-column: 3; grid-row: 7">◆ Review</div>
  <div class="ms" style="grid-column: 4; grid-row: 7">◆ Review</div>
  <div class="ms gate" style="grid-column: 5; grid-row: 7">◆ Q4 value gate</div>

  <div class="tl-lane" style="grid-row: 8">Capacity</div>
  <div class="cap" style="grid-column: 2; grid-row: 8">~{{capacity_now}}</div>
  <div class="cap" style="grid-column: 3 / 5; grid-row: 8">~{{capacity_next}}</div>
  <div class="cap" style="grid-column: 5; grid-row: 8">~{{capacity_later}}</div>

  <div class="legend" style="grid-column: 5; grid-row: 5 / 7"><span class="tag g1">G1 Value · Recovery</span><span class="tag g2">G2 Adoption · Distribution</span><span class="tag g3">G3 Prevention</span><span class="legend-note">Dashed: experiment<br>⟶ phased<br>Under the line: metric, target</span></div>
</div>

<!--
Course content: Vision, strategy and roadmap logic.

This is our first year on one page. It turns the 2027 stage of the Strategy into product initiatives, and its Capacity row is how the team splits its year: about {{capacity_now}} on Now, {{capacity_next}} on Next, {{capacity_later}} on Later. In person-weeks, that is on the backup "the team has {{net_person_weeks}} person-weeks to plan, and Now is staffed first".

The legend ties each 2027 goal to the Strategy stage it builds toward: G1 Value is Recovery, G2 Adoption grows the channels that Distribution scales in 2028, and G3 is the groundwork for Prevention.

Each bar's second line is how we will know it worked: its metric and its target, the same ones as on the next slide and, for the court claim's Phase 2, on its backup. Where we have no baseline yet, the court claim and the outcome data, the target is set from the first results instead of guessed. The AI-adapted reminders are an experiment: they ship only if the A/B test shows more invoices paid within {{ab_paid_within_days}} days than with our templates.

In the first quarter, discovery precedes the build. We reserve the first {{discovery_weeks}} weeks (with at most {{discovery_extension_weeks}} extra recruitment week if fewer than {{discovery_owners}} eligible owners are observed) for the PM and {{discovery_engineers}} engineer to observe {{discovery_owners}} eligible Porto business owners making one real overdue-invoice reminder decision each, while the other {{discovery_remaining_engineers}} engineers, architect and QA investigate feasibility, Citius/SAF-T data access, compliance dependencies and prototypes. Substantial production development and the discretionary {{pilot_admin_eur_k}} pilot admin and {{acquisition_y1_eur_k}} acquisition rollout wait for the readout, preserving annual technical capacity while keeping avoidable spend gated. Only after the readout passes do we build and launch the core recovery MVP (reminders, statutory interest and Phase 1 paper court claim) in Porto. The same sessions validate Ana, who is still a proto-persona.

In the middle of the year we make it easy to bring invoices in from SAF-T, we reach customers directly and through accountants, we add a basic risk check on public data, and we test whether AI-adapted reminders get paid faster than our templates.

In the last quarter we start recording what happens to every late invoice. That is the groundwork for preventing late payments in 2029.

Two initiatives are phased, and the risk check is the one to lead with. Its Phase 2 cannot exist without Phase 1: Phase 2 learns from outcome data, and that data comes only from running recovery and the basic risk check first. The data is our moat, and Phase 2's outcome-trained recommended action is behind the 2029 key result. Phase 1 uses the public insolvency notices on Citius, the courts' portal, where the law requires them to be published (CIRE, art. 37.º). Anyone can search the notices free, with no login, by NIF, name or date, and the results come back as structured pages a program can read. There is no API and no licence for reuse, so we read those pages and must get permission to reuse them before launch. We checked the other public sources on sociedade data: they are paid per sociedade, closed to programs, or give only totals, so Phase 1 uses only Citius, and it covers only sociedades.

The second phased initiative is the court claim: in Phase 1 the customer files a prefilled paper form, the injunção; Phase 2 starts where the law needs a lawyer or solicitador: the customer escalates the case to a partner, who files electronically for customers who don't want the paper route, and represents the customer if the client contests. The customer pays the partner directly; we never collect for anyone. Electronic filing waits for Phase 2 because it is a paid hand-off to a partner, not a free feature, and Phase 1 first tests whether the paper step makes customers drop off.

We review the roadmap every quarter, and the year ends with the two-route Q4 2027 value gate from the Gates slide (requiring at least {{gate_customers}} paying customers AND either the interest route or the payment-speed route), followed by the Q4 2028 scalable-growth review before Year 3.
-->

---
class: metrics
graded: ["Success metrics per key initiative · Measuring success"]
course: ["Metrics and KPIs"]
footer: "Metric tree: initiative metrics → 2027 goals → overall metric · Leading and lagging metrics: Melegati & Neves 2026, Lecture 7, slide 17 · Goals: backup \"key results measure outcomes, not features\" · Each initiative's problem and solution: backup \"every initiative has a leading and a lagging metric\" · {{days_late}}: Informa D&B 2026."
---

# Each initiative's metric feeds a 2027 goal, and the goals cut days late from {{days_late}} to ≤ {{days_late_target}}.

<MetricTree
  :initiatives="[
    { name: 'Discovery: {{discovery_owners}} owners, real invoices', metric: '≥ {{discovery_interest_sends}} send a reminder with interest', goals: ['g1'] },
    { name: 'Reminders + {{statutory_rate}} + {{late_fee_eur}}', metric: '≥ {{first_reminder_share}} send a 1st reminder in {{first_reminder_days}} days', goals: ['g1'] },
    { name: 'Court claim Ph. 1: paper', metric: '% paid in {{court_claim_paid_within_days}} days · target after Q1', goals: ['g1'] },
    { name: 'Court claim Ph. 2: lawyer', metric: '% of escalations paid · target from baseline', goals: ['g1'] },
    { name: 'AI-adapted reminders: A/B test', metric: 'more paid in {{ab_paid_within_days}} days than templates', goals: ['g1'] },
    { name: 'SAF-T PT import', metric: '≥ {{import_history_share}} import their history', goals: ['g1', 'g2'] },
    { name: 'Accountant partner portal, Porto', metric: '{{active_firms_y1}} active accounting firms', goals: ['g2'] },
    { name: 'Risk check Ph. 1: Citius notices', metric: '≥ {{risk_check_share_y1}} of new sociedade clients checked', goals: ['g3'] },
    { name: 'Risk check Ph. 2: outcomes', metric: '% closed cases recorded · from baseline', goals: ['g3'] },
  ]"
  :goals="[
    { id: 'g1', name: 'G1 Value', targets: ['≥ {{strategy_charging_target}} charge interest', 'paid ≥ {{gate_speed_improvement}} sooner'] },
    { id: 'g2', name: 'G2 Adoption', targets: ['{{target_y1}} paying customers', '≥ {{retention_target_6m}} retained at 6 months'] },
    { id: 'g3', name: 'G3 Prevention', targets: ['groundwork for 2029'], groundwork: true },
  ]"
>
<p class="overall-name">Overall metric</p>
<p>average days late on our customers' invoices</p>
<p class="overall-figures"><span class="late">{{days_late}}</span> → <span class="target">≤ {{days_late_target}}</span></p>
<p class="overall-when"><span>today</span><span>by 2029</span></p>
</MetricTree>

<!--
Course content: Metrics and KPIs.

Read the tree from left to right. On the left is every initiative on the Roadmap, with the metric that tells us within weeks whether it works: the leading metric. Each line leads to the 2027 goal it serves, and the goals are the lagging metrics that prove the outcome. They are the 2027 key results on the backup "key results measure outcomes, not features". All three goals lead to one overall metric: average days late on our customers' invoices, from the national {{days_late}} days today to {{days_late_target}} or fewer by 2029.

For example, if at least {{first_reminder_share}} of new customers send their first reminder within {{first_reminder_days}} days, we expect at least {{strategy_charging_target}} of all customers to charge interest, against {{ever_charge_share}} of Portuguese firms today. Where we have no baseline yet, like the court claim and the outcome data, we set the target from the first results instead of guessing. The SAF-T import serves two goals: the invoice history it brings in is the baseline for "paid sooner", and customers who bring their history in are the ones we expect to keep. G3 is dashed because it is groundwork, not a 2027 result: the risk checks we run and the outcomes we record are what the 2029 Prevention stage learns from.

Each initiative's problem, its solution and its two metrics are on the backup "every initiative has a leading and a lagging metric".

The {{firms_y1}} active Porto accounting firms are planned for {{mix_acc_y1}} of 2027 gross additions alongside {{mix_direct_y1}} direct sales (with zero API distribution in 2027)—not every Year 1 customer—and we reforecast productivity once the first {{reforecast_firms}} firms activate before expanding (see the acquisition funnel and accountant referral backups). The risk check has no 2027 key result, so it comes after the value test, still within 2027. The demo showed the reminders and the court claim, plus a first look at the risk check. AI comes once we have a baseline from the templates, so we can prove it really helps.

Pre-build discovery replaces stated intent with observed behavior before we commit production engineering. Previously, two of five owners saying they would charge interest cleared a 40% intent line. Now the PM and {{discovery_engineers}} engineer observe {{discovery_owners}} eligible Porto owners over Weeks 1–{{discovery_weeks}} (plus at most {{discovery_extension_weeks}} extra recruitment week if fewer than {{discovery_owners}} are observed; if still short, we report inconclusive evidence and investigate recruitment before authorizing substantial build). A qualified pilot prospect is counted once across channels: a Portuguese B2B service firm in the pilot segment selling on terms, with at least one overdue invoice in the last {{prospect_overdue_window_days}} days and a consenting decision-maker. Each owner makes one independent decision on a real overdue invoice—choosing to send a reminder themselves, edit it or decline; we never send on their behalf (ADR-0001).

We record four outcomes separately: sent with statutory interest (tracking {{late_fee_eur}} fee uptake separately from interest uptake), sent without interest, declined with reasons, and unobservable cases. At least {{discovery_interest_sends}} actual sends with interest ({{discovery_interest_share}}) advances the recovery build and releases pilot GTM spend. If interest sends are below {{discovery_interest_sends}} but total sends are at least {{discovery_total_sends}}, owners are willing to remind but reluctant to charge, so we prioritize relationship-friendly reminders. Below {{discovery_total_sends}} total sends, we test prevention (e.g., risk checks and deposits) before committing to a pivot. These are pilot decisions, not population estimates, and remain separate from subsequent paid conversion, post-refund retention, payment-speed evidence and the Q4 2027 value gate. The sessions also validate Ana, who is still a proto-persona.
-->

---
class: roadmap
graded: ["Annual roadmap (Now-Next-Later)"]
course: ["Vision, strategy and roadmap logic", "Requirements and product scope"]
footer: "ICE: Melegati & Neves 2026, Lecture 7, slide 24 · Scores: backup \"ICE ranks reminders first, Phase 2 last\" · Goals: backup \"key results measure outcomes, not features\" · Gate rules: backup \"Q1 tests owners first; Q4 2027 needs ≥ {{gate_customers}} paying\" · {{days_late}}: Informa D&B 2026."
---

# ICE sets the order; the 2027 goals and the Q4 gate of ≥ {{gate_customers}} paying customers tell us whether to go on.

<div class="measure">
  <div class="tree">
    <div class="ns"><b>Overall metric:</b> {{days_late}} → ≤ {{days_late_target}} days late by 2029</div>
    <div class="branches">
      <div class="goal g1"><div class="goal-h">G1 Value</div>≥ {{strategy_charging_target}} charge interest<br>paid ≥ {{gate_speed_improvement}} sooner</div>
      <div class="goal g2"><div class="goal-h">G2 Adoption</div>{{target_y1}} paying<br>≥ {{retention_target_6m}} at 6 months</div>
      <div class="goal g3"><div class="goal-h">G3 Prevention</div>Groundwork for 2029: risk checks &amp; outcomes</div>
    </div>
  </div>
  <div class="ice">
    <div class="ice-h">ICE = Impact × Confidence × Ease</div>
    <div class="ice-row"><span>Reminders</span><div class="ice-bar now" style="width: {{ice_reminders_bar_pct}}">{{ice_reminders}}</div></div>
    <div class="ice-row"><span>Court claim Ph. 1</span><div class="ice-bar now" style="width: {{ice_court_claim_1_bar_pct}}">{{ice_court_claim_1}}</div></div>
    <div class="ice-row"><span>Risk check</span><div class="ice-bar next" style="width: {{ice_risk_check_bar_pct}}">{{ice_risk_check}}</div></div>
    <div class="ice-row"><span>SAF-T import</span><div class="ice-bar next" style="width: {{ice_saft_bar_pct}}">{{ice_saft}}</div></div>
    <div class="ice-row"><span>Accountants</span><div class="ice-bar next" style="width: {{ice_accountants_bar_pct}}">{{ice_accountants}}</div></div>
    <div class="ice-row"><span>AI reminders</span><div class="ice-bar next" style="width: {{ice_ai_reminders_bar_pct}}">{{ice_ai_reminders}}</div></div>
    <div class="ice-row"><span>Ph. 2 + outcomes</span><div class="ice-bar later" style="width: {{ice_phase_2_bar_pct}}">{{ice_phase_2}}</div></div>
    <div class="ice-note">Q1 discovery (Wks 1–{{discovery_weeks}}) runs before ICE build.</div>
    <div class="gate-box"><b>Go/Kill · Q4 2027</b><br>≥ {{gate_customers}} paying AND (≥ {{gate_charging_share}} charge interest OR ≥ {{gate_speed_improvement}} faster)</div>
  </div>
</div>

<!--
Course content: Vision, strategy and roadmap logic; Requirements and product scope.

Why this order? We scored each initiative with ICE: impact, confidence and ease. The class slides call it the quicker method for early-stage ideas, which suits a product with no usage data yet. The ranking matches the capacity split on the Roadmap.

The one exception is our riskiest behavioral assumption, which we test before committing production engineering: the {{discovery_weeks}}-week, {{discovery_owners}}-owner real-invoice discovery runs first in Q1, before the ICE-ranked build begins.

The goals each initiative feeds, on the metric tree, are the 2027 key results on the backup "key results measure outcomes, not features", so every initiative traces back to a target. Those targets feed our overall metric: cutting the average days late from {{days_late}} to {{days_late_target}} by 2029. We measure "paid sooner" against each customer's own invoice history, so the baseline is real, not a guess.

At Q4 2027, the gate requires at least {{gate_customers}} paying customers independently of both value routes, plus either the interest route (at least {{gate_charging_share}} of at least {{gate_min_eligible_customers}} eligible paying customers charging statutory interest at least once, keeping our {{strategy_charging_target}} Strategy aspiration separate) or the payment-speed route (at least {{gate_speed_improvement}} median days-late reduction across at least {{gate_min_comparable_customers}} comparable customers, with the {{gate_unpaid_days}}-day unpaid rate flat or improved). If we miss the Q4 2027 gate, we stop before Year 2; if we pass, we review scalable acquisition and retention at Q4 2028 before Year 3. The MVP demo already showed the Now column live, plus a first look at the risk check.

If asked how we scored, go to the backup slide "ICE ranks reminders first, Phase 2 last". If asked for the Q1 discovery protocol or Q4 2027 gate sample minima and unpaid-rate safeguard, go to the backup slide "Q1 tests owners first; Q4 2027 needs ≥ {{gate_customers}} paying".
-->

---
class: stakeholders
graded: ["Stakeholders needed · Internal stakeholders needed"]
course: ["Stakeholder management"]
footer: "Internal stakeholders from outside the technical team, as the course assignment asks · The five roles are the team's choice · Detail: backup \"each internal stakeholder's main concern has an answer in the plan\"."
---

# Five shared internal stakeholders each become critical at one point; Legal & Compliance blocks the launch.

<div class="who">
<div class="side">
<div class="top"><p class="when">Before launch</p><Stamp tone="stop">Launch blocker</Stamp></div>
<div class="need"><p class="role">Legal &amp; Compliance</p><p>Sign off the product, Citius reuse and lawyer partners in Q1.</p></div>
</div>
<InvoiceTimeline :marks="[{ at: 'invoice', tone: 'ours', label: 'Accountants · SAF-T' }, { at: 71, tone: 'ours', label: 'Court claim' }]">
<div class="hang">
<div class="group" style="left: var(--invoice)">
<div class="need"><p class="role">Sales &amp; GTM</p><p class="at">At the accountant channel</p><p>Recruit the first {{active_firms_y1}} Porto accounting firms.</p></div>
<div class="need"><p class="role">DevOps / Security</p><p class="at">At the SAF-T import</p><p>Run the encrypted import and audit trails.</p></div>
</div>
<div class="group" style="left: 71%">
<div class="need"><p class="role">Operations &amp; Support</p><p class="at">At the court claim</p><p>Guide customers through the paper <em>injunção</em>.</p></div>
</div>
</div>
</InvoiceTimeline>
<div class="side">
<div class="top"><p class="when">Q4 gates</p><p class="gates">2027 · 2028</p></div>
<div class="need"><p class="role">Finance &amp; Leadership</p><p>Approve {{cost_y1_eur_k}} for Year 1; rule at each gate.</p></div>
</div>
</div>

<!--
Course content: Stakeholder management.

Read the timeline from left to right: each of the five shared stakeholders becomes critical at one point, and under each is the one thing we need from them. Before launch, the Legal & Compliance team: nothing ships without its sign-off, so it is a launch blocker. At the invoice, two of them: the accountant keeps the customer's books and hands over the SAF-T file, so Sales, Marketing & GTM recruits the first {{active_firms_y1}} Porto accounting firms (planned, none signed yet), and DevOps / Security runs the encrypted import of that file and its audit trails. At the court claim, Operations & Customer Support guides the paper injunção filing. At the Q4 2027 and Q4 2028 gates, Finance & Executive Leadership approves the {{cost_y1_eur_k}} for Year 1 and rules on each gate. What each one does in full is on the backup "each internal stakeholder's main concern has an answer in the plan".

These are shared resources outside our {{team_size}}-person product and engineering team.

The Legal & Compliance team is the company's shared internal legal team. In Year 1 it gives us about {{legal_days_per_month}} days a month, plus a sign-off sprint in Q1 before the Porto launch; that is a team estimate. It approves the product before launch, reviews the GDPR side of the risk check, which gives recommended actions, and from 2029 risk levels, to sociedades only (ADR-0002), and signs the partner-lawyer agreements. The Lei 10/2024 and injunção detail comes from the retained legal specialist on the Budget slide.

The Q1 sign-off also covers permission to reuse the Citius insolvency notices: Citius has no API and no reuse licence, so this is a launch dependency. The fallback: each check is one lookup per NIF on demand, not bulk reuse; if permission is refused, the check links the customer to the Citius search pre-filled with the NIF.

The statutes behind the Legal & Compliance team: Lei 10/2024 art. 12.º (advertising acts reserved to lawyers) and the GDPR as read in the CJEU SCHUFA case (ADR-0001, ADR-0002). Two are existential for this specific product: Legal & Compliance, because crossing the line into third-party collection under Lei 10/2024 or scoring a sole trader under GDPR is a company-ending risk; and GTM, because at {{price_eur}}/month paid-ad CAC ({{paid_cac_low_eur}}–{{paid_cac_high_eur}}) takes {{paid_payback_low}} to {{paid_payback_high}} months to pay back, and 2029 turns negative once CAC passes about {{break_even_cac_eur}}—accountants and invoicing partners are the only viable channel.

If asked who supports {{target_y3}} customers while the {{team_size}}-person technical team stays fixed, go to the backup slide "support for {{target_y3}} customers fits within the {{support_allowance_share}} revenue allowance": shared support scales in {{support_fte_step}}-FTE increments funded inside the {{support_allowance_share}} support allowance ({{support_fte_y3_end}} FTE at {{target_y3}} customers in the base case, {{support_excess_y3_eur_k}} excess in 2029), and shared GTM/Legal time is counted once without double charging cash flows.
-->

---
class: budget
graded: ["Capacity plan"]
course: []
footer: "Team roles and salaries: course assignment ({{team_usd_k}} ≈ {{team_eur_k}} at ~{{eur_per_usd}} EUR/USD) · Other costs: team estimates · Retained legal specialist: Cagan 2017, ch. 10, p. 46; Kittlaus & Fricker 2022, sec. 3.13.1, p. 117 · Each line in detail: backup \"the Year 1 budget is {{cost_y1_eur_k}} gross, {{team_eur_k}} of it the team\"."
---

# We ask {{cost_y1_eur_k}} for Year 1, and {{y1_team_share}} of it is the team the course assigns.

<div class="invoice">
<div class="inv-head"><p>Invoice · Year 1, 2027</p><p>To: the executive team</p></div>
<div class="line"><p>Assigned team: {{team_size}} FTEs <span class="sub">{{y1_team_share}} of the total</span></p><p class="amount">{{team_eur_k}}</p></div>
<div class="line"><p>Retained legal specialist</p><p class="amount">{{legal_specialist_eur_k}}</p></div>
<div class="line"><p>Cloud and APIs</p><p class="amount">{{cloud_eur_k}}</p></div>
<div class="line"><p>Porto pilot administration</p><p class="amount">{{pilot_admin_eur_k}}</p></div>
<div class="line"><p>Grows with customers <span class="sub">ops, support, acquisition, refunds</span></p><p class="amount">{{y1_customer_costs_eur_k}}</p></div>
<div class="line total"><p>Gross total, to approve now <Stamp tone="ours">Ask</Stamp></p><p class="amount">{{cost_y1_eur_k}}</p></div>
<div class="line net"><p>Net cash consumed, after Year 1 revenue</p><p class="amount">{{y1_net_cash_used_eur_k}}</p></div>
</div>

<!--
Read the invoice from top to bottom: this is what Year 1 costs the company, line by line, and the total is what we ask the executive team to approve today. The assigned team is {{y1_team_share}} of it. The last line before the total is everything that grows with customers: {{variable_cost_share}} variable ops ({{variable_y1_eur_k}}), excess support ({{support_excess_y1_eur_k}}), acquisition ({{acquisition_y1_eur_k}} for {{new_customers_y1}} additions at {{cac_euros}} each) and in-year pilot refunds ({{pilot_refunds_y1_eur_k}}). Under the total, the net cash consumed: {{y1_net_cash_used_eur_k}} once the {{revenue_y1_eur_k}} of Year 1 revenue comes in. Every line in detail is on the backup "the Year 1 budget is {{cost_y1_eur_k}} gross, {{team_eur_k}} of it the team". How the team's time splits across Now, Next and Later is on the Roadmap.

The assignment fixes the Year 1 technical team at {{team_size}} people costing {{team_usd_k}} (≈ {{team_eur_k}}). None of the {{team_size}} is a lawyer, and we add no legal person to the team. Instead we budget {{legal_specialist_eur_k}} for a retained legal specialist from day one: an outside Portuguese solicitador or lawyer for Lei 10/2024 and the injunção, the knowledge a generalist Legal & Compliance team lacks (Cagan ch. 10, p. 46; Kittlaus sec. 3.13.1, p. 117). Pilot administration ({{pilot_admin_eur_k}}) is separate from the variable ops ({{variable_cost_share}} of revenue: {{hosting_allowance_share}} hosting, {{apis_allowance_share}} APIs and {{support_allowance_share}} support), and excess shared support comes in {{support_fte_step}} FTE increments above the {{support_allowance_share}} allowance. {{pilot_refunds_cross_year_eur_k}} of Oct–Dec 2027 cohort refunds mature in Q1 2028, outside Year 1. For the PM hire we prefer someone with a background in Portuguese commercial law.

Annual technical capacity is preserved, but discovery precedes the build: we reserve the first {{discovery_weeks}} weeks of Q1 (plus up to {{discovery_extension_weeks}} extra recruitment week if needed) for the PM and {{discovery_engineers}} engineer to run {{discovery_owners}} real-invoice owner observations, while the other {{discovery_remaining_engineers}} engineers, architect and QA work on feasibility, data access, compliance dependencies and prototypes. Substantial production development and the discretionary {{pilot_admin_eur_k}} pilot admin and {{acquisition_y1_eur_k}} acquisition rollout wait for the readout. That separates committed annual team capacity from avoidable expenditure.

Years 2 and 3 ({{cost_y2_eur_k}} and {{cost_y3_eur_m}}) keep the same {{team_size}}-person team and the legal specialist and base cloud ({{fixed_other_eur_k}}); the rest grows with customers: {{variable_cost_share}} of revenue for hosting, APIs and support, and {{cac_euros}} to acquire each new customer. The driver table is on the scenarios backup.

The shares allocate annual effort, including discovery in Now. If interest-bearing sends meet the threshold, build recovery. If only total sends qualify, focus on relationship-friendly reminders. Otherwise test prevention. If recruitment falls short even after the extension, investigate recruitment first. In both cases hold production and revisit Next and Later. Reassigning staff leaves payroll unchanged. Later years require separate approval.

How the team splits its year, which the Roadmap's Capacity row shows. Now (~{{capacity_now}}). The PM and {{discovery_engineers_word}} engineer observe reminder decisions for {{discovery_weeks_word}} weeks. The other {{discovery_remaining_engineers}} engineers prototype, the architect checks data access and QA checks compliance with Legal. After the readout, engineers build recovery or friendly reminders if supported. Next (~{{capacity_next}}) the architect designs SAF-T imports and engineers implement them. Later (~{{capacity_later}}) QA verifies payment records. If neither threshold is met, pause the build and test prevention. If evidence is inconclusive, revisit recruitment. Defer discretionary pilot and acquisition spend. Salaries remain committed. The person-weeks behind the split are on the backup "the team has {{net_person_weeks}} person-weeks to plan, and Now is staffed first".
-->

---
class: gates
graded: ["Product Investment Case · Go / No-go recommendation"]
course: []
footer: "Proposed gates, not observed results · MVP and product-market fit: Melegati & Neves 2026, L4 s33, L7 s22; Ries 2011, ch. 6, 8 · Sample minima and rules: backup \"Q1 tests owners first; Q4 2027 needs ≥ {{gate_customers}} paying\" · Failing Q4 2028: backup \"CAC moves 2029 cash most; the gates cap the loss\"."
---

# Two gates cap the loss at {{gate1_stop_loss_eur_k}} or {{df_peak_cash_eur_k}} before Year 2 and Year 3 scale spend.

<div class="tree">
<div class="gate">
<div class="criteria"><p class="gate-name">Gate 1 · Q4 2027 · Value</p><p><b>≥ {{gate_customers}} paying customers</b>, and either <b>≥ {{gate_charging_share}}</b> charge interest or invoices paid <b>≥ {{gate_speed_improvement}}</b> sooner</p></div>
<div class="outcomes">
<div class="outcome"><Stamp tone="go">Go</Stamp><p>Fund 2028: distribution through invoicing tools <span class="sub">contingency plan if fewer than {{gate_y1_min_partner_interest}} platforms show interest</span></p></div>
<div class="outcome"><Stamp tone="stop">Stop</Stamp><p>{{df_wind_down_months}}-month wind-down, lose <b class="late">{{gate1_stop_loss_eur_k}}</b></p></div>
</div>
</div>
<p class="go-link">Go leads to</p>
<div class="gate">
<div class="criteria"><p class="gate-name">Gate 2 · Q4 2028 · Scale</p><p><b>≥ {{gate_y2_customers}}</b> customers, CAC <b>≤ {{gate_y2_max_cac_eur}}</b>, churn <b>≤ {{gate_y2_max_churn}}</b>, <b>≥ {{gate_y2_partner_share}}</b> from partners</p></div>
<div class="outcomes">
<div class="outcome"><Stamp tone="go">Go</Stamp><p>Fund 2029: prevention, {{target_y3}} customers</p></div>
<div class="outcome"><Stamp>Pivot</Stamp><p>Pause expansion for a corrective plan <span class="sub">no credible plan: {{df_wind_down_months}}-month wind-down, lose at most <b class="late">{{df_peak_cash_eur_k}}</b></span></p></div>
</div>
</div>
<p class="next-slide">What each gate caps on the cash curve: Go/No-go, next.</p>
</div>

<!--
Read the tree from top to bottom: we ask for Year 1 only, and two gates decide whether the next tranche is released.

Gate 1, in Q4 2027, tests value. The floor is {{gate_customers}} paying customers, and on top of it one of two routes: at least {{gate_charging_share}} of eligible customers charge statutory interest, or their invoices are paid at least {{gate_speed_improvement}} sooner, with the {{gate_unpaid_days}}-day unpaid rate flat or better. Pass, and we fund 2028, distribution through the invoicing tools. If fewer than {{gate_y1_min_partner_interest}} invoicing platforms have given credible written interest by then, we plan a contingency, reforecasting acquisition and reviewing integration spend, before committing the 2028 budget. Fail, and we stop: a {{df_wind_down_months}}-month wind-down from January 2028 (including Q4-cohort refunds) caps the loss at {{gate1_stop_loss_eur_k}} by {{gate1_stop_peak_short_date}}.

Gate 2, in Q4 2028, tests scale, and Finance & Executive Leadership owns it: at least {{gate_y2_customers}} paying customers, a Q4 CAC of at most {{gate_y2_max_cac_eur}}, mean monthly churn of at most {{gate_y2_max_churn}}, at least {{gate_y2_partner_share}} of new customers from partners, and either distribution route supporting the forecast (A, at least {{gate_y2_min_partnerships}} live invoicing partnership; B, accountant-led capacity). Pass, and we fund 2029, prevention, toward {{target_y3}} customers. Any miss pauses expansion for a corrective plan; only with no credible plan do we run a {{df_wind_down_months}}-month wind-down, which caps the delayed-failure loss at {{df_peak_cash_eur_k}}.

The sample minima and measurement rules for Gate 1 are on the backup "Q1 tests owners first; Q4 2027 needs ≥ {{gate_customers}} paying"; failing Gate 2 is on the backup "CAC moves 2029 cash most; the gates cap the loss". The next slide, Go/No-go, puts both gates on the cash curve.
-->

---
class: go-no-go
graded: ["Product Investment Case · Go / No-go recommendation"]
course: []
footer: "Business case after Kittlaus & Fricker 2022, sec. 3.11.6, pp. 109–110 · Year by year: backup \"the base case ends 3 years at {{net_total_eur_k}}\" · Stop paths: backup \"CAC moves 2029 cash most; the gates cap the loss\" · Why stage funding: backup \"Q1 tests owners first; Q4 2027 needs ≥ {{gate_customers}} paying\"."
---

# Approve {{cost_y1_eur_k}} for 2027; the gates cap what we can lose at {{gate1_stop_loss_eur_k}} or {{df_peak_cash_eur_k}}.

<div class="case">
<div class="chart">
<CashCurve :labels="{ tranche: 'Year 1 ask', base: 'Both gates pass', delayed: 'if 2028 goes badly', gate1Stop: 'Stop at Gate 1: lose {{gate1_stop_loss_eur_k}}', gate2Stop: 'Stop at Gate 2: lose at most {{df_peak_cash_eur_k}}' }" />
<p class="echo">Portuguese small businesses act as their clients' unpaid bank.<br>We get them paid on time, from the quote to the court.</p>
</div>
<div class="tiles">
<Stamp tone="go" class="verdict">Conditional GO</Stamp>
<div class="tile"><p class="tile-h">Ask now</p><p class="tile-v ours">{{cost_y1_eur_k}}</p><p>Porto pilot + groundwork; {{y1_net_cash_used_eur_k}} net</p></div>
<div class="tile"><p class="tile-h">Most we can lose</p><p class="tile-v late">{{gate1_stop_loss_eur_k}} · {{df_peak_cash_eur_k}}</p><p>Gate 1: &lt; {{gate_customers}} paying, or value missed<br>Gate 2: &lt; {{gate_y2_customers}} paying, or CAC &gt; {{gate_y2_max_cac_eur}}</p></div>
<div class="tile"><p class="tile-h">If both gates pass</p><p class="tile-v go">{{arr_y3_eur_m}}</p><p>ARR at the end of 2029; cash-positive monthly from {{break_even_month}} 2029</p></div>
</div>
</div>

<!--
We started here: Portuguese small businesses act as their clients' unpaid bank. We get them paid on time, from the quote to the court, so that by 2029 every small business in Portugal gets paid on time, for every job. That is what this ask starts.

Read the chart from left to right. The shaded first year is what we ask for today: {{cost_y1_eur_k}} gross, {{y1_net_cash_used_eur_k}} of net cash. If Gate 1 fails in Q4 2027, we stop there on the base curve and run a {{df_wind_down_months}}-month wind-down (including Q4-cohort refunds), capping the loss at {{gate1_stop_loss_eur_k}} by {{gate1_stop_peak_short_date}}; the tile names what fails it: under {{gate_customers}} paying customers, or neither value route met. Gate 2 can only fail if 2028 went worse than plan, so its stop starts from the faint curve, the delayed-failure case: {{df_gate_cash_eur_k}} down at Gate 2, then a {{df_wind_down_months}}-month wind-down to at most {{df_peak_cash_eur_k}} by {{df_peak_short_date}}. If both gates pass, the base curve bottoms out at {{peak_cash_eur_k}} in {{peak_cash_month}}, is cash-positive every month from {{break_even_month}} 2029, and ends 2029 at {{net_total_eur_k}} with {{arr_y3_eur_m}} of exit ARR. The year-by-year table is on the backup "the base case ends 3 years at {{net_total_eur_k}}"; why we stage the funding is on the gate-rules backup.

Following Kittlaus & Fricker, a credible business case compares costs against benefits with explicit assumptions and scenarios.

In our proposed base case—matching the Strategy targets of {{target_y1}}, {{target_y2}}, and {{target_y3}} customers at {{price_eur}}/month—all 36 months (Jan 2027–Dec 2029) run on one driver schedule: zero paying customers in months 1–2 of 2027, calibrated ramp to {{target_y1}} closing ({{avg_customers_y1}} avg), and linear growth in 2028–2029. Every month carries even fixed costs (the {{team_size}}-person team at {{team_eur_k}}/year, {{fixed_other_eur_k}}/year for the legal specialist and base cloud, plus {{pilot_admin_eur_k}} pilot administration in Year 1), {{variable_cost_share}} of revenue ({{hosting_allowance_share}} hosting, {{apis_allowance_share}} APIs, {{support_allowance_share}} support) plus shared support in {{support_fte_step}} FTE increments above the {{support_allowance_share}} allowance ({{support_excess_y1_eur_k}} in 2027, {{support_excess_y2_eur_k}} in early 2028), {{cac_euros}} incremental CAC for each unique gross addition, the invoicing platforms' {{commission_15_rate}} first-year share on platform cohorts ({{commission_y3_eur_k}} paid in 2029, {{commission_tail_eur_k}} still owed after December 2029), and satisfaction-guarantee refunds for 2027 cohorts. So 2027 costs {{cost_y1_eur_k}}, 2028 costs {{cost_y2_eur_k}} (including {{pilot_refunds_cross_year_eur_k}} of year-crossing 2027 pilot refunds in Q1 2028) and 2029 costs {{cost_y3_eur_m}}; the driver table is on the scenarios backup.

Distinguish what we approve now from peak funding and unrecovered investment: Year 1 gross authorization is {{cost_y1_eur_k}}, which consumes {{y1_net_cash_used_eur_k}} of net cash after {{revenue_y1_eur_k}} revenue. End-2028 cumulative cash sits at {{cash_y2_eur_k}}, but {{y3_early_burn_months}} 2029 still burn {{y3_early_burn_eur_k}} while scaling, putting deepest monthly peak funding at {{peak_cash_eur_k}} in {{peak_cash_month}}. The three annual cash flows ({{net_y1_eur_k}}, {{net_y2_eur_k}}, and {{net_y3_eur_k}}) sum before rounding to {{net_total_eur_k}}, leaving {{net_total_abs_eur_k}} unrecovered at end-2029. Four metrics remain distinct: monthly operating break-even is reached at about {{monthly_break_even}} customers in {{break_even_month}} 2029 (the {{team_break_even}} on Strategy covers only the Year 1 team); 2029 annual cash flow is {{net_y3_eur_k}}; cumulative 3-year cash remains {{net_total_eur_k}} ({{net_total_abs_eur_k}} unrecovered, with no post-2029 payback date promised); and {{arr_y3_eur_m}} exit ARR is an annualized run rate, not cash or profit.

Our recommendation remains a Conditional GO because funding is staged to cap Year 1 authorization at {{cost_y1_eur_k}} (and Gate 1 stop loss at {{gate1_stop_loss_eur_k}} after a {{df_wind_down_months}}-month wind-down) while buying evidence before scaling toward positive cash generation, outcome data, and accountant distribution. Three staged decisions govern continuation, all planned pilot gates rather than observed results: Q1 2027 (behavior before build: {{discovery_owners}} eligible Porto owners observed over {{discovery_weeks}} weeks before substantial production build and discretionary pilot spend), Q4 2027 (customer value before Year 2 scale spend), and Q4 2028 (owned by Finance & Executive Leadership before releasing Year 3 scale spend: ≥ {{gate_y2_customers}} year-end paying customers, trailing 3-month CAC ≤ {{gate_y2_max_cac_eur}}, arithmetic mean monthly churn ≤ {{gate_y2_max_churn}}, partner share ≥ {{gate_y2_partner_share}}, and either distribution route; any miss suspends expansion for review/corrective plan, and only absence of a credible plan triggers a {{df_wind_down_months}}-month managed wind-down, capping delayed-failure loss at {{df_peak_cash_eur_k}} by {{df_peak_short_date}} and avoiding {{df_spend_avoided_eur_k}} of Year 3 scale spend). If recalculated economics weaken, we reassess the recommendation rather than tuning assumptions.

At the Q4 2027 gate, the {{gate_customers}}-customer paying floor is mandatory independently of both value routes. On top of that floor, the pilot must pass at least one route: either the interest route (at least {{gate_charging_share}} of distinct paying customers with an eligible overdue invoice charging statutory interest at least once, with at least {{gate_min_eligible_customers}} eligible customers, while reporting the full paying population and keeping our {{strategy_charging_target}} Strategy aspiration separate), or the payment-speed route (at least {{gate_speed_improvement}} median customer-level reduction in days late across at least {{gate_min_comparable_customers}} comparable customers over {{gate_historical_months}} historical vs {{gate_post_adoption_months}} post-adoption months—earliest at {{gate_early_post_adoption_months}} months with at least {{gate_min_late_invoices}} comparable late invoices per period—AND a flat or improved {{gate_unpaid_days}}-day unpaid rate). Early Q1 discovery learning is kept strictly separate from subsequent paid conversion, post-refund retention, payment-speed evidence and this Q4 2027 value gate.

The Q4 2028 review no longer requires a live integration, so a platform refusal alone cannot veto expansion (ADR-0008). It passes through either of two routes, judged on the preceding three months. Route A: at least {{gate_y2_min_partnerships}} live commercial invoicing partnership whose throughput supports the expansion forecast. Route B: observed first payments per active accounting firm-month, plus credible recruitment capacity, support that forecast. Both routes must also meet the common criteria above. Earlier, at the Q4 2027 review, fewer than {{gate_y1_min_partner_interest}} credible written expressions of interest from invoicing platforms activate contingency planning: we reforecast acquisition and review integration spending before committing the 2028 budget. Written interest counts only if it covers technical feasibility and access, contextual promotion, indicative commercial terms, a decision-maker and a pilot timeline. No platform has signed, and paid distribution needs a commercial agreement.

The Q4 2028 CAC ceiling is {{gate_y2_max_cac_eur}}, the same slow-growth threshold as the contingency rule, not a fixed number. With commission, 2029 breaks even at a CAC of {{break_even_cac_eur}}, so the earlier fixed ceiling, set above that break-even, would have released expansion funding at a CAC the model calls loss-making. The commission terms are hypotheses: at {{commission_10_rate}} 3-year cash is {{commission_10_net_total_eur_k}}, at {{commission_25_rate}} it is {{commission_25_net_total_eur_k}}. If every platform rejects the offer and nothing replaces those customers, 2029 ends at {{rej_customers_y3}} customers and 3-year cash at {{rej_net_total_eur_k}}; replacing them through accountants is unproven and would cost about {{rec_cost_per_acquisition_eur}} per customer. Details are on the scenarios backup.

The satisfaction guarantee runs only in the 2027 Porto pilot. A full refund ({{guarantee_refund_eur}}) ends the subscription, is one-time only (resubscription at {{price_eur}}/month carries no second guarantee and no second gross acquisition), and is tracked separately from ordinary churn so the same customer cannot exit twice. Refunded customers don't count toward the {{gate_customers}} paying customers at the gate; customers still inside their {{guarantee_months}}-month window do. At the Q4 2027 gate the guarantee continues into 2028 only if the pilot shows it lowers CAC by more than the refunds cost. At the {{claim_rate}} base refund rate ({{claim_rate_best}} best, {{claim_rate_adverse}} adverse, {{claim_rate_stress}} stress), refunds cost {{guarantee_cost_per_customer_eur}} per covered gross addition, so CAC must fall from {{cac_eur}} to about {{guarantee_cac_eur}} just to cover refund cash. Across 2027 cohorts that is {{pilot_refunds_eur_k}} total ({{pilot_refunds_y1_eur_k}} in 2027 plus {{pilot_refunds_cross_year_eur_k}} maturing in Q1 2028; {{pilot_refunds_stress_eur_k}} in the {{claim_rate_stress}} stress case), modeled as its own line rather than hidden in a combined pilot allowance. The claim rate is a signal for keeping the guarantee, not a kill condition. The base case carries no guarantee after 2027.

If asked why {{price_euros}} (ADR-0005), go to the rejected-price row of the scenarios backup. If asked about Best/Worst cases, failing the Q4 2028 review, or sensitivity, go to the "CAC moves 2029 cash most; the gates cap the loss" backup slide. If asked about the Q1 discovery protocol or Q4 2027 sample minima and unpaid-rate safeguard, go to the "Q1 tests owners first; Q4 2027 needs ≥ {{gate_customers}} paying" backup slide.
-->

---
class: backup
graded: ["Q&A handling"]
course: []
footer: "Backup · Graded items: the professors' assessment list, verbatim · Slide numbers read from each slide's tags."
---

# Where each graded item is

<GradedIndex />

<div class="text-[18px]">

Our repository, [github.com/Alef-Keuffer/feup.gp.practical-project](https://github.com/Alef-Keuffer/feup.gp.practical-project), holds the MVP code, prompts, decision records and financial model.

</div>

<!--
For the graders: every graded item, and the slides that deliver it. The tag above each slide's title names the same item. The numbers are read from the slides themselves, so they stay right if a slide moves.

Q&A handling is the backup section, this slide onwards. Executive presentation quality is the whole deck.
-->

---
class: backup positioning
graded: ["MVP prompt / AI process"]
course: ["Use of AI for the MVP"]
footer: "Backup · Prompt: docs/mvp/final-prompt.md · Prompt log: docs/mvp/prompt-log.md · Official form: Portaria 21/2020 · ADRs 0001, 0002, 0007."
---

# Backup: AI built the MVP from one prompt; we fixed its legal gaps by hand

- **The final prompt ([`docs/mvp/final-prompt.md`](https://github.com/Alef-Keuffer/feup.gp.practical-project/blob/main/docs/mvp/final-prompt.md)):** a self-contained spec that rebuilds the MVP from scratch on another model — *"You are a senior front-end engineer. Build a small, demo-ready web app… create the files, install dependencies, run the tests and the build, and fix anything that fails"* — covering legal rules (ADRs 0001, 0002, 0007), React 19 + Vite, pure rules in `src/logic.js`, 3 screens, 9-section *injunção* sheet, synthetic data, `node:test` suite and acceptance checks.
- **Iterations ([`docs/mvp/prompt-log.md`](https://github.com/Alef-Keuffer/feup.gp.practical-project/blob/main/docs/mvp/prompt-log.md)):** **4 logged iterations** — (1) kickoff from repo docs/ADRs into vanilla HTML/CSS/JS; (2) switch UI to React + Vite while keeping pure `logic.js` and tests; (3) audit and fix the *injunção* sheet against DL 269/98; (4) distil the self-contained rebuild prompt.
- **What AI did well:** read the repo's ADRs and glossary directly to scope the whole flow, separated pure business rules (`src/logic.js`) with automated tests so the React rewrite was cheap, and verified the flow in a headless browser with zero console errors.
- **Where AI failed and was corrected by hand:** defaulted to vanilla HTML/JS until steered to React, and missed 11 legally required *injunção* fields (DL 269/98, art. 10.º n.º 2) until asked to verify — then checked by hand against Portaria 21/2020 and later revised to drop risk scores/levels (ADR-0007).

<!--
Course content: Use of AI for the MVP.

Only for Q&A, covering how AI built the MVP.

The assignment asks for one prompt that reproduces the MVP on another model. That self-contained prompt lives in docs/mvp/final-prompt.md: it specifies the vocabulary, the three legal rules (self-service only, no recommended action for sole traders, paper injunção), the React 19 + Vite stack with pure business rules in src/logic.js, the three screens and nine-section print sheet, synthetic demo data, tests and acceptance checks.

We reached it in 4 logged iterations in docs/mvp/prompt-log.md (6 December 2026): kickoff from the repo's docs and ADRs, switching the UI from vanilla JS to React + Vite, auditing the injunção sheet against DL 269/98, and distilling the final rebuild prompt. Later hand-verified updates — matching the official Portaria 21/2020 form, confirming the {{court_fee_unit_eur}} court-fee unit in Lei 73-A/2025 art. 242.º, and replacing risk scores/levels with sourced red flags and a recommended action (ADR-0007) — were folded into final-prompt.md so it always reproduces the live MVP.

What AI did well: it read README, GLOSSARY, docs/product.md and ADRs 0001–0003 on its own, isolated pure rules in src/logic.js with node:test coverage so changing frameworks did not touch business logic, and ran an end-to-end headless browser check with no console errors.

Where AI failed and needed human correction: it picked vanilla HTML/JS because we did not state the stack up front, and its first injunção sheet omitted 11 statutory fields under DL 269/98 art. 10.º n.º 2 until we asked it to confirm the form. Legal verification against Portaria 21/2020 and removing risk levels under ADR-0007 required human review.

Product risks covered (Cagan 2017, ch. 45; Melegati & Neves 2026, Lecture 8, slide 17): the live MVP directly addresses feasibility (deterministic rules, node:test suite, Portaria 21/2020 sheet) and usability (three-screen end-to-end flow); value is tested with {{discovery_owners}} real Porto owners in Q1 discovery and the Porto pilot, and viability guardrails (ADRs 0001, 0002, 0007) are built in pending Q1 Legal & Compliance team sign-off and retained legal specialist review.
-->

---
class: backup
graded: ["Problem / Opportunity"]
course: ["Personas, segments and benchmark"]
footer: "Backup · * Estimates: the calculation is on the next backup. · Problem statement after Kittlaus & Fricker 2022, pp. 55–56 (Fig. 3.2)."
---

# Backup: the problem is credit given blind, remedies left unused

- **The problem of:** giving credit to clients blind, then not using the remedies the law grants when the client pays late.
- **affects:** small businesses that sell to other businesses on payment terms. Only {{on_time_share}} of Portuguese firms pay within terms, second-to-last of 37 countries (Informa D&B / CRIBIS 2026).
- **the impact of which is:** ≈ {{late_interest_eur_m}}\* a year of statutory interest is owed, and {{never_charge_share}} of firms never charge it. ≈ {{late_cash_eur_bn}}\* of cash arrives late, so 60% of firms then pay their own suppliers late. Two in three firms delay chasing to protect the relationship.
- **a successful solution would:** show before the deal who is likely to pay late and which terms protect against it, and when a client is late, let the business recover the money plus interest itself, quickly, without losing the client.

<!--
Only for Q&A. Kittlaus & Fricker's problem statement, row by row, as the Problem slide had it before it moved onto the invoice timeline.
-->

---
class: backup
graded: ["Problem / Opportunity"]
course: []
footer: "Backup · Sources and pages in the justification document."
---

# Backup: the euro figures are upper-bound estimates

**Cash received late, ≈ {{late_cash_eur_bn}} a year (estimate)**\
{{turnover_eur_bn}} turnover of *sociedades* (INE 2024) × {{late_revenue_share}} of revenue received late (Intrum 2026) ≈ {{late_cash_eur_bn}}

**Statutory interest owed, ≈ {{late_interest_eur_m}} a year (estimate, upper bound)**\
{{late_cash_eur_bn}} × {{statutory_rate}} statutory rate (Diário da República, 2H 2026) × {{days_late}}/365 average days late (Informa D&B 2026) ≈ {{late_interest_eur_m}}

It is an upper bound: it mixes sources, and it applies the commercial rate to all late revenue.

**Our share at {{target_y3}} customers (estimate, upper bound)**\
{{target_y3}} ÷ {{sociedades}} *sociedades* ≈ {{customers_share_of_sociedades}}, so ≈ {{customers_late_cash_eur_m}} of the late cash. Days late cut from {{days_late}} to {{days_late_target}}: {{late_interest_eur_m}} × {{customers_share_of_sociedades}} × (1 − {{days_late_target}}/{{days_late}}) ≈ {{customers_interest_saved_eur_m}} a year, {{customers_interest_saved_share}} of the interest

**Firms that ever charge it:** 100% − {{never_charge_share}} who never do = {{ever_charge_share}}

<!--
Only for Q&A. Both euro figures are estimates, built from checked numbers; each source and page is in the justification document.

{{late_cash_eur_bn}}: the turnover of sociedades from INE 2024, times the share of revenue received late from Intrum's 2026 European Payment Report.

{{late_interest_eur_m}}: that late cash, times the statutory rate for commercial transactions in the second half of 2026, for the average {{days_late}} days late from Informa D&B. Call it an upper bound: the inputs come from different sources, and not all late revenue is owed by businesses under the commercial rate.

Our share: our {{target_y3}} Year 3 customers counted as average sociedades, about {{customers_share_of_sociedades}} of them. That is an upper bound too, because the turnover includes the large firms and our customers are small. If their days late fall from {{days_late}} to our {{days_late_target}}-day target, the interest at stake falls by at most {{customers_interest_saved_eur_m}} a year.

The Intrum figures come through the DN/Lusa report of the study; we did not check the original report.
-->

---
class: backup
graded: ["Product Vision"]
course: ["Vision, strategy and roadmap logic"]
footer: "Backup · Informa D&B, Jun 2026, pp. 11 and 13 · Sources and pages in the justification document."
---

# Backup: Portugal paying on time is an ambition, not a target

**Why it is not a target**

- Portugal hasn't moved in 18 years: between 14% and 25% on time from 2007 to 2025, while the EU average rose from 41% to 52%.
- Leaving the bottom five needs more than 30% on time.
- When a client short on cash pays our customers first, it pays its other suppliers later instead.
- A few thousand customers can't take credit for a national figure.

**Levers that could move it at scale** (none proven)

- Being built into an invoicing platform by default
- Publishing aggregated sector benchmarks on how *sociedades* pay
- Policy work

<!--
Course content: Vision, strategy and roadmap logic.

Only for Q&A. A first draft promised that Portugal would leave the bottom five by 2029. We dropped it, for four reasons.

The share of Portuguese firms paying on time stayed between 14% and 25% from 2007 to 2025, and it did not rise after the EU late-payment directive was transposed in 2013. To leave the bottom five, Portugal would have to pass Israel's 30%.

When our customers get paid first, a client short on cash pays its other suppliers later, so the national figure need not move. And a few thousand customers are too few to claim credit for it.

What could move it at scale: being built into an invoicing platform by default, publishing aggregated sector benchmarks on how sociedades pay, and policy work. None is proven.
-->

---
class: backup benchmark
graded: ["Product Positioning"]
course: ["Personas, segments and benchmark"]
footer: "Backup · Benchmark after Melegati & Neves 2026, Lecture 6, slides 15–16 · Prices excl. VAT, checked 5 Dec 2026 (Moloni 10 Dec) · Sources in the justification."
---

# Backup: no self-service product covers the whole chain

| Product | Risk check before the deal | Reminders | Interest and {{late_fee_eur}} | Injunção | Portuguese invoicing | Entry price |
|---|---|---|---|---|---|---|
| A spreadsheet and email | – | by hand | {{ever_charge_share}} ever charge it | on paper, by hand | – | €0 |
| InvoiceXpress | – | from the €29/month plan | – | – | ✓ | €3/month |
| Moloni | – | – | – | – | ✓ | €8.33/month |
| Sage 50 PT | – | ✓ | – | – | ✓ | not checked |
| TOConline | – | not found | not found | – | ✓ (through the accountant) | ≈ €9/month |
| Odoo module "PT Juros de Mora" | – | demand letter | ✓ | – | Odoo only | €89.44 once |
| eInforma (Informa D&B) | risk report | – | – | – | – | €30 a report, 5 free |
| Iberinform | risk report | – | – | – | – | from €150 |
| Chaser, Paidnice, Upflow | – | ✓ | Paidnice only | – | – | \$69 to €1,079/month, or a quote |
| Collection agencies, law firms (Intrum, Atradius) | – | ✓ | ✓ | ✓, by a lawyer | – | success fee or a quote |
| Blue Screen LMS, case software for lawyers | – | ✓ | – | ✓, for lawyers | – | per user, not found |
| Free injunção templates | – | – | – | blank form | – | €0 |
| **Us** | **recommended action from red flags** | **✓, the customer sends** | **✓** | **prefilled form** | **SAF-T, then APIs** | **{{price_eur}}/month** |

**What could help us compete over time** (hypotheses) · **Outcome data:** test whether linking actions to payment dates improves recommendations by 2029 · **Distribution:** through the accountants Ana already uses (2027); promoted inside invoicing tools for a first-year share (2028; no deal signed) · **Legal to sell as software:** the customer sends every message (no collection licence); recommended actions and, from 2029, risk levels for *sociedades* only (no risk levels for sole traders)

<!--
Course content: Personas, segments and benchmark.

Only for Q&A. Every product on the same criteria, as the lecture's benchmark asks. The prices exclude VAT and were checked on the vendors' pages on 5 December 2026; the sources are in the justification document.

What it changes for us. Risk reports are cheap and self-service, 30 euros at eInforma, so what we sell is the recommended action, not a risk level. The interest calculation exists in an Odoo module and injunção templates are free, but no product chains the pieces from the customer's own invoices. Invoicing tools start at 3 to 8.33 euros a month. Ana pays our {{price_euros}} on top of her invoicing tool, not instead of it: see the backup on whether {{price_euros}} pays for itself. No dunning product supports Portuguese invoicing tools or the injunção.

Not found: TOConline's reminder and interest features, Blue Screen's prices, Intrum's fees. Sage 50's price is not on the slide because we could not read its price page. Moloni's price was rechecked on 10 December 2026: Base is 8.33 euros a month excl. VAT, and the old 3.50-euro plan is gone. Our price, {{price_euros}} a month, billed monthly ({{price_year}} a year).
-->

---
class: backup
graded: ["Product Investment Case · Market Opportunity"]
course: ["Personas, segments and benchmark"]
footer: "Backup · No success fee: ADR-0001 · Pricing hypothesis: ADR-0005 · Platform terms: ADR-0003, ADR-0008, unsigned · Competitor prices: benchmark backup (Positioning) · {{late_fee_eur}}: DL 62/2013, art. 7.º."
---

# Backup: we charge one {{price_eur}} monthly subscription, never a success fee

**Monetization (self-service only, no success fee — ADR-0001)**
- **One subscription (pricing hypothesis):** **{{price_eur}}/month ({{price_year_eur}}/year)**: risk checks (capped per month), reminders, legal interest and {{late_fee_eur}} fee, and the prefilled court claim (*injunção*) pack, all included.
- **Satisfaction guarantee (2027 Porto pilot):** “Unhappy after {{guarantee_months}} months? Ask for your {{guarantee_refund_eur}} back.” One-time refund; pilot tests willingness to pay across ≥ {{pilot_min_offers}} qualified offers.
- **Through invoicing platforms (2028, unsigned hypothesis):** same {{price_eur}}/month; the platform keeps {{commission_15_rate}} of the first year's payments for promoting us.
- **Contested claims (Phase 2):** handed to a partner lawyer or court agent (*solicitador*); the customer pays them directly.
- **Why pay monthly?** Ana checks new clients and tracks invoices; if collected, {{fees_per_year}} {{late_fee_eur}} fees cover a year, otherwise value rests on faster payment.

<!--
Course content: Personas, segments and benchmark.

Only for Q&A, answering how we make money from the market on the Market slide. The Market slide's notes walk through each line.
-->

---
class: backup benchmark
graded: ["Product Investment Case · Market Opportunity"]
course: ["MVP and product-market fit thinking"]
footer: "Backup · Pricing hypothesis (ADR-0005), not observed willingness to pay · Excl. VAT; Moloni 10 Dec, InvoiceXpress 5 Dec 2026 · {{late_fee_eur}}: DL 62/2013 art. 7.º · {{statutory_rate}}: 2H 2026 · Iberinform 2026 (interest only)."
---

# Backup: {{price_eur}} a month pays for itself at {{fees_break_even}} collected fees a year

**{{price_eur}}/month ({{price_year_eur}}/year) is a pricing hypothesis:** on top of Moloni (InvoiceXpress alerts are €29/mo). Under DL 62/2013, an overdue B2B invoice is *eligible* for {{late_fee_eur}} (+ {{statutory_rate}}/yr interest), which is distinct from *charging* it and receiving *cash*. No fee-collection rate is inferred from Iberinform’s {{never_charge_share}} survey (interest only); {{late_invoices_per_month}} overdue invoice/month is an untested persona assumption.

| Annual {{late_fee_eur}} fees actually collected | Cash received | Net vs {{price_year_eur}}/year | What has to justify the subscription |
|---|---:|---:|---|
| **Zero** (0 fees) | €0 | **{{fees_zero_net_eur}}** | Faster payment on overdue invoices (tracked separately) |
| **Partial** ({{fees_below_break_even}} fees, one short) | {{fees_below_break_even_eur}} | **{{fees_below_break_even_net_eur}}** | Faster payment + partial fee receipts |
| **Break-even** ({{fees_break_even}} fees) | {{fees_break_even_eur}} | **{{fees_break_even_net_eur}}** | Collected fees alone cover the year |

- **Real paid offer & denominator (after Q1 discovery):** Offer {{price_eur}}/month (with one-time {{guarantee_months}}-month {{guarantee_refund_eur}} satisfaction refund regardless of collections) to unique qualified Porto B2B service firms (selling on terms, ≥ 1 overdue invoice in last {{qualification_overdue_days}} days, decision-maker evaluating, including owners who prefer friendly reminders; counted once across channels). Wait for **≥ {{pilot_min_offers}} unique eligible offers** with completed **{{pilot_offer_window_days}}-day** windows.
- **Paid conversion rule (first payment within {{pilot_offer_window_days}} days):** **≥ {{pilot_continue_conversion}}** ({{pilot_continue_payments}}/{{pilot_min_offers}}) → continue · **{{pilot_investigate_conversion}}–&lt; {{pilot_continue_conversion}}** ({{pilot_investigate_payments}}–{{pilot_investigate_max_payments}}/{{pilot_min_offers}}) → investigate price, onboarding and value · **&lt; {{pilot_investigate_conversion}}** → reconsider proposition.
- **Separate lifecycle & outcome tracking (mature cohorts only):** Report **offered**, **paid** ({{cac_eur}} gross vs {{retained_cac_eur}} retained CAC at {{claim_rate}} base refunds), **refunded** (ends subscription, separate from ordinary churn, one-time; return has no second guarantee or gross acquisition), **in refund window**, and **retained after expiry** (vs {{retention_target_6m}} 6-month target). Log **eligible invoices, fees requested and fee cash received** separately; track **days late on settled late invoices** and **30-day unpaid rate** independently.
- **Price resistance vs weak value (never silently change {{price_eur}}):** *Price resistance* (repeat use + price objections) → test packaging or explicit ADR-0005 review; *weak value* (low repeat use, non-price objections, or &lt; {{pilot_investigate_conversion}} conversion) → fix workflow or pivot/stop.

<!--
Course content: MVP and product-market fit thinking.

Only for Q&A, answering why Ana would actually pay {{price_euros}} after the satisfaction guarantee expires, and whether an overdue invoice pays for the subscription if the client never pays the fee.

Start by separating anchors from proof, and eligibility from cash. Ana keeps Moloni (we are a layer on top of it); InvoiceXpress charges 29 euros a month for reminders alone with no interest, no {{late_fee_euros}} fee and no court claim. An overdue B2B invoice does not by itself pay for the subscription: legal eligibility under DL 62/2013, deciding to charge the {{late_fee}}-euro fee, and actually receiving the cash are three separate steps. Only if clients pay {{fees_per_year}} fees in a year ({{fees_break_even_eur}}) do collected fees alone cover the {{price_year}}-euro subscription ({{fees_break_even_net_eur}}); {{fees_below_break_even_word}} collected fees ({{fees_below_break_even_eur}}) leave {{fees_below_break_even_net_eur}}, and zero collected fees leave {{fees_zero_net_eur}}. One overdue invoice a month is an untested proto-persona assumption, not a collection forecast, and Iberinform's {{never_charge_share}} figure measures statutory interest only, so we do not infer a fee collection rate from it. Still, scenarios only show margin and benchmarks only give anchors: {{price_eur}}/month is a pricing hypothesis to test in the proposed Porto pilot, not an observed result.

Who gets the offer and when: after Q1 discovery validates actual reminder sends on real overdue invoices, we make a real {{price_eur}}/month offer to unique qualified Porto B2B service firms — selling on terms, with at least one overdue invoice in the last {{qualification_overdue_days}} days and a decision-maker willing to evaluate, including owners who prefer friendly reminders without interest. Each prospect is counted once across channels (attributed to the first qualified channel within {{qualification_overdue_days}} days before payment). We wait for at least {{pilot_min_offers}} unique eligible offers with completed {{pilot_offer_window_days}}-day observation windows before judging paid conversion.

Conversion thresholds: first payment within {{pilot_offer_window_days}} days of a qualified offer. At {{pilot_continue_conversion}} or more ({{pilot_continue_payments}} or more of {{pilot_min_offers}}), continue validation. Between {{pilot_investigate_conversion}} and {{pilot_continue_conversion}} ({{pilot_investigate_payments}} to {{pilot_investigate_max_payments}} of {{pilot_min_offers}}), investigate price, onboarding and perceived value. Below {{pilot_investigate_conversion}}, reconsider the proposition.

Separate states and cohorts: we never mix offered, paid (gross acquisition), refunded, still inside the {{guarantee_months}}-month refund window, and retained after expiry (measured against the {{retention_target_6m}} six-month target). We compare only cohorts old enough to observe. A full {{guarantee_refund_eur}} refund applies regardless of collections, ends the subscription, and is tracked separately from ordinary churn so a customer cannot exit twice; returning later at {{price_eur}}/month gets no second guarantee and does not count as a second gross acquisition. We report CAC on both denominators: {{cac_eur}} target per gross acquisition, or {{retained_cac_exact_eur}} (about {{retained_cac_eur}}) per retained acquisition at the {{claim_rate}} base refund rate ({{claim_rate_best}} best, {{claim_rate_adverse}} adverse, {{claim_rate_stress}} stress). On planning funnel math: {{intro_to_offer_rate}} of qualified introductions reach an offer and {{pilot_continue_conversion}} pay ({{intro_to_paid_rate}} gross conversion, used for gross acquisition sizing), and {{non_refund_rate}} avoid a full refund, giving a {{combined_yield}} combined yield before ordinary churn.

Keep fee receipts and realized-value outcomes separate: the pilot logs eligible overdue invoices, fees requested and fee cash actually received separately, and independently tracks days late among settled late invoices, the 30-day unpaid share and the overdue share (measured over {{outcome_history_months}} historical vs {{outcome_post_months}} post-adoption months, or after {{outcome_early_post_months}} months with {{outcome_min_late_invoices}} comparable late invoices) — separate from the paid conversion test and from satisfaction refund eligibility. The Q4 2027 gate definition is on the Gates slide and its backup.

Price resistance versus weak value: repeat use and recorded reasons for declining or refunding separate the two. If firms use the product repeatedly but cite price when declining or refunding, that is price resistance — we test packaging or open an explicit ADR-0005 price review rather than silently changing the list price. If repeat use is low, objections are non-price ("not urgent", "won't chase clients"), or conversion is below {{pilot_investigate_conversion}}, that is weak value or lack of demand — we fix onboarding/workflow or pivot/stop, because cutting price will not create demand.
-->

---
class: backup tam-sam
graded: ["Product Investment Case · Market Opportunity"]
course: ["Personas, segments and benchmark"]
footer: "Backup · INE 2024: Empresas em Portugal, p. 3; table 0014061 (EU SME definition); table 0014064 (CAE Rev.3) · DL 62/2013."
---

# Backup: TAM is SMEs outside consumer sectors; SAM, their *sociedades*

| INE 2024 | Firms | *Sociedades* | Sole traders |
|---|--:|--:|--:|
| Non-financial enterprises | {{enterprises}} | {{sociedades}} | {{sole_traders}} |
| − G47 retail trade | {{g47_firms}} | {{g47_sociedades}} | {{g47_sole_traders}} |
| − I accommodation and food | {{i_firms}} | {{i_sociedades}} | {{i_sole_traders}} |
| − S96 other personal services | {{s96_firms}} | {{s96_sociedades}} | {{s96_sole_traders}} |
| − Large firms, {{large_firm_people}} people or more | {{large_firms}} | {{large_firms}} | none |
| **= SMEs outside consumer sectors** | **{{tam_firms}}: TAM** | **{{sam_firms}}: SAM** | {{tam_sole_traders}} |

**TAM** {{tam_firms}} × {{price_year_eur}} ≈ {{tam_eur_m}} a year · **SAM** {{sam_firms}} × {{price_year_eur}} ≈ {{sam_eur_m}} a year

**Why:** large firms don't buy a self-service tool built for small firms; the three sectors sell to consumers, outside DL 62/2013.

**Limit:** INE has no table of size by sector, so a large firm in a consumer sector is subtracted twice: TAM and SAM err low by at most {{large_firms}} firms, {{double_count_eur_m}} a year.

**Still upper bounds:** *q*, the unmeasured share of the SAM that sells to businesses on payment terms. Each 10 points of *q* is {{sam_per_10pts_eur_m}} a year.

<!--
Course content: Personas, segments and benchmark.

Only for Q&A. This is how the TAM and SAM on the Market Opportunity slide are built, all from INE's 2024 business statistics.

Start from INE's {{enterprises}} non-financial enterprises: {{sociedades}} sociedades and {{sole_traders}} sole traders. Take out the three sectors that sell mainly to consumers, from INE table 0014064, which splits each sector's firms by legal form (2024, CAE Rev.3; INE publishes no Rev.4 table for 2024): retail trade, G47; accommodation and food, all of I; and other personal services, S96. Together they are {{consumer_firms}} firms, {{consumer_sociedades}} of them sociedades and {{consumer_sole_traders}} sole traders. Then take out the {{large_firms}} large firms, {{large_firm_people}} people or more under the EU SME definition, from INE's SCIE table 0014061; INE reports that all of them are sociedades. What is left is the TAM, {{tam_firms}} SMEs, or {{tam_eur_m}} a year at {{price_year_eur}}. The SAM is the {{sam_firms}} of them that are sociedades, or {{sam_eur_m}} a year.

Why each cut. Large firms have the problem, but the product is self-service and built for small businesses, so they are not demand for it; medium firms, {{medium_firm_people}} to {{sme_max_people}} people, stay in, because they could still serve themselves. The three sectors don't have the problem: their clients are consumers, who mostly pay at once, and the late-payment law, DL 62/2013, with its {{late_fee_euros}} fee and statutory interest, covers only transactions with businesses and public bodies. Hotels go too, because most stays are booked and paid upfront by consumers. Health and education stay in: they bill the State and insurers, and public bodies are under DL 62/2013. Every other sector stays. No source gives the share of Portuguese firms that sell to businesses, so sector is our proxy.

The limit: INE has no table that crosses size with sector, so a large firm in a consumer sector is subtracted twice. That understates TAM and SAM by at most {{large_firms}} firms, {{double_count_eur_m}} a year: the error is low, and below rounding.

Why they are still upper bounds. A share q of the SAM sells to businesses on payment terms. The sector cut cannot see the rest: firms in other sectors that sell only to consumers, and firms paid at once, in cash, by card or on delivery, so no invoice falls late. Every 10 points of q is {{sam_per_10pts_eur_m}} a year. We give no value for q, because we have not measured it, and any number we put on the slide now would be invented.

What would measure q: a random sample of sociedades drawn from a national register, stratified by sector and size, with two screening questions: do you invoice other businesses, and do you give them payment terms? Weight the answers to INE's sector and size mix, and the share that says yes to both estimates q, with a margin of error we can state.

Why not use the Q1 Porto discovery: they are {{discovery_owners}} eligible firms we choose, not a random draw, all in one city, and we choose them because they already sell to businesses on credit with an overdue invoice in the last {{prospect_overdue_window_days}} days. So by design nearly all of them qualify. They guide a pilot decision; they are not a population estimate.
-->

---
class: backup
graded: ["Product Positioning"]
course: ["Personas, segments and benchmark"]
footer: "Backup · ADR-0003, ADR-0008 · No agreement is signed: every term is a negotiation hypothesis · Split from the financial model."
---

# Backup: platforms would gain revenue and recovery features sooner; nothing is signed

**No agreement is signed.** All terms are hypotheses to test with Moloni, InvoiceXpress, TOConline and Sage in 2027.

- **Value to the platform:** extra revenue, Portuguese recovery features sooner, customers who stay.
- **Why not build it?** We maintain the workflows, calculations and documentation, and do specialised support. Unvalidated.
- **Promotion we ask for:** an offer when a customer opens an overdue invoice, with a preview before subscribing.
- **Fallback:** accountant-led: more firms, more referrals per firm, direct sales within CAC limits.

| Per customer, at {{price_eur}}/month | Platform | Us |
|---|---|---|
| First year from first payment ({{commission_15_rate}} share, hypothesis) | {{commission_month_eur}}/month | {{commission_month_kept_eur}}/month |
| After the first year | nothing | {{price_eur}}/month |

<!--
Course content: Personas, segments and benchmark.

Only for Q&A. Nothing on this slide is agreed. No platform has signed or accepted these terms; they are the hypotheses we take into commercial discovery alongside the 2027 Porto pilot (ADR-0008).

What the platform gets. Three things to test: incremental revenue from the share of subscriptions, Portuguese late-payment recovery features delivered sooner than it could build them, and customers who stay because their late invoices get chased. The Porto pilot can show that customers want the product. It cannot show that platforms value it, so we validate that separately.

Why the platform would not build it itself. Moloni already has the invoices and the customer relationship, so it could copy every step. We have no durable barrier at launch. Our offer is that we maintain the recovery workflows, the interest and fee calculations and the court-form documentation, and handle the specialised support. Whether a platform values the development and maintenance it saves is unvalidated: we ask each platform which capabilities it would build or outsource, and on what terms integration would be attractive. If asked how much outcome data there is: by the end of 2027, {{target_y1}} customers with about {{late_invoices_per_month}} late invoice a month each give about {{outcomes_y1}} outcomes a year; at {{target_y2}} customers in 2028, about {{outcomes_y2}}. Any advantage from that data depends on its quality.

The split per customer. The customer subscribes through the platform at the same {{price_euros}} a month, and we own and support the product. The platform gets {{commission_15_rate}} of each payment for the first year from first payment, {{commission_month_eur}} a month, which is {{commission_year_eur}} for a full year; we keep {{commission_month_kept_eur}} a month, and the full {{price_eur}} after that. Adjusted for churn, the expected commission is {{commission_15_expected_eur}} per platform customer, so a platform customer costs {{commission_15_platform_cac_eur}} to acquire with our {{cac_euros}} CAC. We also test {{commission_10_rate}} ({{commission_10_expected_eur}} expected) and {{commission_25_rate}} ({{commission_25_expected_eur}} expected). Only the platform credited with the first qualified introduction in the {{commission_attribution_days}} days before first payment is paid. Connecting an existing subscription earns nothing, refunded payments earn nothing, and cancellation stops the share. We prefer the first-year share, accept unpaid promotion if offered, keep a lifetime share for negotiation only, and reject exclusivity and minimum payment guarantees.

Promotion commitments. We synchronise invoices, and ask for promotion in context: when a customer opens an overdue invoice, the platform offers the recovery action, ideally with a preview before subscribing. We seek at least {{gate_y1_min_partner_interest}} written expressions of interest covering technical feasibility, promotion, indicative terms, a decision-maker and a pilot timeline before substantial integration work. A limited, non-exclusive pilot comes first.

The fallback. If fewer than {{gate_y1_min_partner_interest}} credible platforms are interested at the Q4 2027 review, we activate contingency planning before committing the 2028 budget. The accountant-led route recruits more firms, improves referral productivity and expands direct sales within acquisition-cost limits, and SAF-T import keeps working without any partnership. The Q4 2028 review accepts either a live commercial partnership or demonstrated accountant-led capacity, so a platform refusal alone cannot veto expansion.
-->

---
class: backup
graded: ["Product Positioning"]
course: ["Personas, segments and benchmark"]
footer: "Backup · Ana’s routine is a hypothesis for the Porto pilot."
---

# Backup: we compete first with Ana's spreadsheet

**Who do we compete with first?** Ana tracks invoices in a spreadsheet and emails when she remembers. Keeping that routine costs her no extra subscription. Moloni is the bigger threat if it adds the same workflow.

**Why pay if ChatGPT can draft the email?** For one email, Ana may prefer ChatGPT. For repeated cases, she can reuse the invoice details for the interest calculation, her reminder and the court form. The pilot must show that she comes back and pays.

**Why start with recovery?** An overdue invoice lets us observe whether Ana sends a reminder and when the client pays. Prevention takes a new deal and a payment deadline to observe. We add a basic risk check in Q2–Q3 to help Ana choose terms for the next deal.

<!--
Course content: Personas, segments and benchmark.

Ask what Ana did with her last overdue invoice. A spreadsheet, a draft email and postponing the conversation are all alternatives. If she needs only occasional writing help, we have a weak subscription case.

The demo illustrates both stages with synthetic data. The Q1 pilot focuses on recovery. We can test that workflow with a template before spending on AI tone adaptation. By the next quote, the same customer can use payment history to decide whether to ask for a deposit. The roadmap postpones recommendations learned from outcomes until we can test them.
-->

---
class: backup
graded: ["Product Positioning"]
course: ["Personas, segments and benchmark"]
footer: "Backup · eInforma price list, checked on 5 Dec 2026 · Sources in the justification document."
---

# Backup: a €30 report says who is risky; we say what to do

- **A report says who is risky. We say what to do:** ask for a deposit, shorten the terms, add a contract clause.
- **It connects to recovery:** if the client pays late anyway, the reminders, the interest and the injunção form are ready.
- **It will learn from outcomes (2029):** which recommended actions prevented late payment, across our customers.

*A risk level alone is cheap: eInforma sells a report for €30 and gives 5 free on sign-up.*

<!--
Course content: Personas, segments and benchmark.

Only for Q&A. eInforma, from Informa D&B, sells a company risk report for 30 euros, with plans from 11 euros a month and five free reports on sign-up.

If asked "how do you get a risk level from one signal?": "We don't. In 2027 the check gives no risk level. It shows red flags with their source: a Citius insolvency or restructuring notice, and your own payment history with that client. The rules turn them into a recommended action: ask for payment in advance, ask for a deposit with shorter terms, or use standard terms with the interest clause. A level built from one public signal would claim more than it knows. The risk level comes in 2029, learned from outcome data: what actually happened after invoices went late. A €30 report gives you a level. We give you the terms to put in the quote, and the recovery flow if the client pays late anyway."

The same outcome data shows which actions worked. That is the 2029 stage of the Strategy: invoices where the recommended action was followed are at least {{prevention_reduction}} less likely to go more than {{prevention_late_days}} days late.

We give recommended actions, and from 2029 risk levels, to sociedades only. A sole-trader client gets facts and sector benchmarks, because of the GDPR.
-->

---
class: backup
graded: ["Product Positioning"]
course: ["Requirements and product scope"]
footer: "Backup · Lei 10/2024, arts. 4.º, 9.º and 12.º · ADR-0001, ADR-0002 · Late Payment Regulation: Commission Work Programme 2027, COM(2026) 710, Annex III, item 8."
---

# Backup: it is legal: the customer chases its own invoices, and we are software

- **The customer acts for itself:** it sends its own reminders and files its own court claim (*injunção*).
- **We are software:** we never collect, negotiate or hold money.
- **Collecting for others needs a lawyer, a *solicitador* or a *sociedade* whose sole business is collection** (art. 9.º). We are none of them.
- **Recommended actions and, from 2029, risk levels for *sociedades* only**, never for sole traders.
- **No lawyer has reviewed this yet:** the Legal & Compliance team signs off in the Q1 sprint, and the retained legal specialist is budgeted.
- **If the Ordem dos Advogados gets Lei 10/2024 reversed,** the reversal targets third-party collection. A creditor chasing its own invoices was legal before 2024 too.

*Why now: no regulatory fix is coming. The EU is withdrawing its Late Payment Regulation, so small firms must protect themselves, and AI makes it nearly free.*

<!--
Course content: Requirements and product scope.

Only for Q&A, if asked whether the product is legal or why now.

The law is Lei 10/2024. Negotiating to collect a debt counts as an act of lawyers and solicitadores only when it is done in the interest of third parties, as a profession (art. 4.º n.º 5). Our customer chases its own invoices, so it acts in its own interest, and we don't negotiate at all: we are the software it uses. Collecting for others is allowed only to lawyers, solicitadores, or a sociedade whose sole business is collection (art. 9.º). We are none of them, and the product never sends a message in our name, negotiates, or receives the money. Recommended actions and, from 2029, risk levels go only to sociedades. A score on a sole trader is a score on a person under the GDPR (ADR-0002).

Be honest that no lawyer has reviewed this yet. The Legal & Compliance team signs off in the Q1 sprint before the Porto launch, and the retained legal specialist on the Budget slide covers Lei 10/2024 and the injunção.

The Ordem dos Advogados is lobbying to reverse the 2024 opening; the law is unchanged today. A reversal would close third-party collection again. Before 2024 a creditor could already chase its own invoices and file its own injunção, so our product was legal under the old law too.

The satisfaction guarantee is independent of collections. Ana sends every message and we take no share of payments. The retained legal specialist reviews the offer before launch.

Why now: no regulatory fix is coming. The European Commission proposed a Late Payment Regulation in 2023 that would have capped payment terms. In November 2026 it listed the proposal for withdrawal in its 2027 work programme, because a sizeable number of member states oppose it. So small firms must protect themselves. And AI makes tailored reminders and claim preparation nearly free. Lei 10/2024 is not a reason why now: it opened third-party collection, it did not restrict it.
-->

---
class: backup strategy
graded: ["Product Strategy (2-3 years)"]
course: ["Vision, strategy and roadmap logic", "Metrics and KPIs", "MVP and product-market fit thinking", "Product role and lifecycle"]
footer: "Backup · Stages after Cagan 2017, p. 124 · Lifecycle stages: Melegati & Neves 2026, Lecture 2, slides 7–12 · Qualitative objective, outcome key results: Cagan 2017, p. 139 · Baseline and target: Ries 2011, ch. 7 · Value and growth hypotheses: Ries 2011, ch. 4 · {{days_late}}: Informa D&B 2026 · {{ever_charge_share}}: Iberinform 2026."
---

# Backup: key results measure outcomes, not features

<p class="stage-now"><strong>Today · Conception and creation</strong> — pre-launch, proto-persona, MVP on synthetic data; entering market introduction with the 2027 Porto pilot.</p>

<div class="stages">
<div class="stage"><div class="stage-h">2027 · Recovery · Market introduction</div><p class="stage-o">Small businesses chase late invoices and charge interest</p><p class="stage-c">Value hypothesis; small B2B service firms in Porto, directly and through accountants; basic risk check on public data</p><ul>
<li>{{target_y1}} paying customers</li>
<li>≥ {{strategy_charging_target}} of customers charge statutory interest on at least one late invoice (nationally only {{ever_charge_share}} ever do)</li>
<li>Customers' late invoices paid ≥ {{gate_speed_improvement}} sooner than in their own history</li>
<li>6-month retention ≥ {{retention_target_6m}}</li>
</ul></div>
<div class="stage"><div class="stage-h">2028 · Distribution · Growth</div><p class="stage-o">Getting paid is built into the tools small businesses already use</p><p class="stage-c">Growth hypothesis; integrations with 2 or more invoicing tools (no deal signed) or accountant-led growth, national reach</p><ul>
<li>{{target_y2}} paying customers</li>
<li>≥ {{gate_y2_partner_share}} of new customers come through partners or accountants</li>
<li>CAC payback &lt; {{cac_payback_target_months}} months, monthly churn &lt; {{gate_y2_max_churn}}</li>
</ul></div>
<div class="stage"><div class="stage-h">2029 · Prevention · Growth</div><p class="stage-o">Safer terms before the deal, learned from outcome data</p><p class="stage-c">Risk check Phase 2: a risk level and a recommended action learned from outcome data, for <em>sociedades</em> only</p><ul>
<li>{{target_y3}} paying customers</li>
<li>≥ {{risk_check_share_y3}} of new <em>sociedade</em> clients risk-checked before the first invoice</li>
<li>Invoices where the recommended action was followed are ≥ {{prevention_reduction}} less likely to go more than {{prevention_late_days}} days late</li>
<li>Average days late ≤ {{days_late_target}}</li>
</ul></div>
</div>

<!--
Course content: Vision, strategy and roadmap logic; Metrics and KPIs; MVP and product-market fit thinking; Product role and lifecycle.

Only for Q&A. The Strategy slide in full: for each year, its lifecycle stage, its qualitative objective, the hypothesis it tests, and key results that measure outcomes, not features shipped. Each key result has a baseline and a target; the baselines come from each customer's own invoice history, which they import when they sign up. How it stands out is Positioning's three differentiators: the whole chain; a recommended action, not a risk level; and Portuguese law and invoicing tools. The narration is in the Strategy slide's notes. If asked where the targets come from, go to the next backup slide.
-->

---
class: backup benchmark
graded: ["Success metrics per key initiative · Measuring success"]
course: ["Metrics and KPIs"]
footer: "Backup · Problems to solve, tagged by product goal: Melegati & Neves 2026, Lecture 4, slide 29 · Leading and lagging metrics: Lecture 7, slide 17 · {{ever_charge_share}}: Iberinform 2026 · Insolvency notices: Citius portal, CIRE art. 37.º."
---

# Backup: every initiative has a leading and a lagging metric

| When | Goal | Problem to solve | Initiative | Leading metric → lagging metric | Dependencies (quarter) |
|---|---|---|---|---|---|
| Now ≈ Q1 | G1 | Stated intent may not predict what owners do. | Pre-build discovery, Wks 1–{{discovery_weeks}}, PM + {{discovery_engineers}} eng: {{discovery_owners}} eligible Porto owners, 1 real overdue invoice each (owner sends, edits or declines). *Validates Ana.* | **≥ {{discovery_interest_sends}}** send with interest → build recovery; else **≥ {{discovery_total_sends}}** total sends → relationship reminders; else test prevention. &lt; {{discovery_owners}} (+{{discovery_extension_weeks}} wk) → inconclusive | None · *ext.:* {{discovery_owners}} Porto owners |
| Now ≈ Q1 | G1 | Small firms don't chase late invoices. | Post-readout: reminders from templates + automatic {{statutory_rate}} interest + {{late_fee_eur}} | ≥ {{first_reminder_share}} send a 1st reminder within {{first_reminder_days}} days → **≥ {{strategy_charging_target}} charge interest** (vs {{ever_charge_share}}) | Discovery readout · Legal sign-off (Q1) · Ops &amp; Support (from Q2) |
| Now ≈ Q1 | G1 | The court claim is too hard to prepare. | Prefilled paper *injunção* · Phase 1 | Court claim packs a month → % paid within {{court_claim_paid_within_days}} days (target set from Q1 baseline) | Legal sign-off (Q1) · Ops &amp; Support (from Q2) |
| Next ≈ Q2–Q3 | G3 | Firms can't see a client's risk before the deal. | Risk check · Phase 1: public insolvency notices (Citius), *sociedades* only | ≥ {{risk_check_share_y1}} of new *sociedade* clients risk-checked before the first invoice: half of the 2029 key result | Legal: Citius reuse (Q1) · DevOps (Q2–Q3) · *ext.:* Citius |
| Next ≈ Q2–Q3 | G1 · G2 | Bringing invoice history in is a chore. | SAF-T PT import | ≥ {{import_history_share}} import their history → **paid ≥ {{gate_speed_improvement}} sooner** · **≥ {{retention_target_6m}} retained at 6 months** | DevOps / Security (Q2–Q3) · *ext.:* each customer's accountant |
| Next ≈ Q2–Q3 | G2 | Owners like Ana are hard to reach one by one. | Accountant partner portal, first {{firms_y1}} Porto firms (planned; unpaid referrals) | {{firms_y1}} active firms ({{mix_acc_y1}} of Y1 gross; {{mix_direct_y1}} direct) → **{{target_y1}} paying customers** | SAF-T import · GTM (Q2–Q4) · *ext.:* {{firms_y1}} firms, none signed |
| Next ≈ Q2–Q3 | G1 | Generic reminders may not get clients to pay. | AI adapts the tone; the customer approves every message | A/B test: % of invoices paid within {{ab_paid_within_days}} days, AI vs template | Reminders live, enough sends for the A/B test |
| Later ≈ Q4+ | G3 · G1 | We don't know what recovers money, and some court steps need a lawyer or *solicitador*. | Outcome data feeds the risk check (Phase 2) · escalation to a partner lawyer or *solicitador* for e-filing or a contested claim (court claim, Phase 2) | Share of closed cases with an outcome recorded · % of escalations paid (targets from baseline) | Outcome data from Now and Next · Finance gate (Q4) · Legal: lawyer agreements (Q4) · *ext.:* lawyers, *solicitadores* |

**Goals (2027 key results):** G1 Value: ≥ {{strategy_charging_target}} charge interest, paid ≥ {{gate_speed_improvement}} sooner · G2 Adoption: {{target_y1}} paying, ≥ {{retention_target_6m}} retained · G3 Prevention groundwork (2029). *Now is specific, our MVP; Next is broader and needs discovery; Later is a direction, not a promise.*

<!--
Course content: Metrics and KPIs.

Only for Q&A. These are the cards that the metric tree replaced, as a Now-Next-Later board in rows. Each initiative is written as a problem to solve, not a feature promise, and tagged with the 2027 goal it serves. Each has two metrics: a leading one we see within weeks, and a lagging one that proves the outcome.

Now is specific and tests only the value hypothesis: charging interest and getting paid sooner. Next is broader: SAF-T import, accountants to reach customers like Ana, the basic risk check, and AI. Later is deliberately open, so it has a metric but no target yet.

The last column lists what each initiative waits for: earlier initiatives, the shared stakeholders in the quarters booked on the backup "each internal stakeholder's main concern has an answer in the plan", and outside parties. Legal's Q1 sign-off gates everything after discovery; Citius reuse is the risk check's launch dependency, and the court claim's Phase 2 waits for the partner-lawyer agreements in Q4.
-->

---
class: backup
graded: ["Product Strategy (2-3 years)"]
course: ["Metrics and KPIs"]
footer: "Backup · INE 2024: Empresas em Portugal, p. 3; tables 0014061, 0014064 · Informa D&B 2026, pp. 5–6 · Iberinform 2026 · Sources and pages in the justification document."
---

# Backup: the customer targets come from the price and the team's cost

**Customers**
- Year-1 team covered: {{team_eur_k}} ÷ ({{price_eur}}/month × 12) ≈ {{team_break_even}} customers. Full-cost monthly break-even: ≈ {{monthly_break_even}}, around {{break_even_month}} 2029 (Go/No-go)
- {{target_y3}} customers ≈ {{target_y3_share}} of SAM, the {{sam_firms}} *sociedades* we sell to from 2028 (INE 2024)

**Retention, churn and CAC payback:** common SaaS benchmarks. Team assumptions, no source.

**Overall metric:** {{days_late}} days late is the national average (Informa D&B 2026); {{days_late_target}} or fewer is our target.

**Charging interest:** nationally, {{ever_charge_share}} ever charge it, because {{never_charge_share}} never do (Iberinform 2026).

*At {{price_eur}}/month ({{price_year_eur}}/year). If the price changes, all the customer targets rescale. Channel throughput, conversion and downside are on the next backup slide.*

<!--
Course content: Metrics and KPIs.

Only for Q&A. The customer targets come from the price and the team's cost.

At {{price_euros}} a month, a customer pays {{price_year_eur}} a year. About {{team_break_even}} paying customers cover the year-1 team's {{team_eur_k}}. That is not the business break-even: with operations, marketing and the growing costs of years 2 and 3, the monthly break-even is about {{monthly_break_even}} customers, around {{break_even_month}} 2029, as on the Go/No-go slide. The {{target_y3}} customers in 2029 are about {{target_y3_share}} of the SAM: the {{sam_firms}} sociedades, outside retail, hospitality and personal services and under {{large_firm_people}} people, that we sell to from 2028.

Retention, churn and CAC payback are common SaaS benchmarks. They are our assumptions, and we have no source for them.

The price is the one on the Market Opportunity slide. If it changes, every customer target rescales. If asked how our channels reach {{target_y3}} paying customers or why accountants would refer without commission, go to the next two backup slides ("the plan reaches {{target_y3}} customers with {{mix_partner_y3}} of 2029 additions through partners" and "accountants refer for free if it gets them paid on time (unverified)").
-->

---
class: backup benchmark
graded: ["Product Strategy (2-3 years)"]
course: ["Metrics and KPIs"]
footer: "Backup · Sourced: {{sociedades}} sociedades (INE 2024) · Planning assumptions (not observed results): mix, {{intro_to_offer_rate}}/{{offer_to_paid_rate}} conversion, {{claim_rate}} pilot refunds, partner ramps · Pilot validates before scaling."
---

# Backup: the plan reaches {{target_y3}} customers with {{mix_partner_y3}} of 2029 additions through partners

| Backwards from target (36-month cohort model) | 2027 (Porto pilot) | 2028 (National) | 2029 (Scale) |
|---|---|---|---|
| **Opening + unique gross − losses (churn + refunds) = closing** | 0 + **{{new_customers_y1}}** − {{losses_y1}} ({{churned_y1}} + {{refunded_y1}}) = **{{target_y1}}** | {{target_y1}} + **{{new_customers_y2}}** − {{losses_y2}} ({{churned_y2}} + {{refunded_y2}}) = **{{target_y2}}** | {{target_y2}} + **{{new_customers_y3}}** − {{losses_y3}} ({{churned_y3}} + {{refunded_y3}}) = **{{target_y3}}** |
| **Channel mix** (Direct / Accountants / Invoicing) | {{mix_direct_y1}} / {{mix_acc_y1}} / {{mix_inv_y1}} *(no API deals)* | {{mix_direct_y2}} / {{mix_acc_y2}} / {{mix_inv_y2}} (**{{mix_partner_y2}} partner**) | {{mix_direct_y3}} / {{mix_acc_y3}} / {{mix_inv_y3}} (**{{mix_partner_y3}} partner**) |
| **Unique gross additions** (Direct / Acc. / Invoicing) | {{gross_direct_y1}} / {{gross_acc_y1}} / {{gross_inv_y1}} | {{gross_direct_y2}} / {{gross_acc_y2}} / {{gross_inv_y2}} | {{gross_direct_y3}} / {{gross_acc_y3}} / {{gross_inv_y3}} |
| **Qualified leads / intros** (÷ {{intro_to_paid_rate}}: {{intro_to_offer_rate}} offer × {{offer_to_paid_rate}} paid) | {{leads_total_y1}} ({{leads_direct_y1}} dir. · {{intros_acc_y1}} acc.) | {{leads_total_y2}} ({{leads_direct_y2}} · {{intros_acc_y2}} · {{intros_inv_y2}}) | {{leads_total_y3}} ({{leads_direct_y3}} · {{intros_acc_y3}} · {{intros_inv_y3}}) |
| **Active accounting firms** (firm-months) → **intros / firm-mo** | {{firms_y1}} ({{firms_quarterly_y1}} = {{firm_months_y1}} mo) → **{{acc_intros_per_firm_mo_y1}}** | {{firms_y2}} (linear = {{firm_months_y2}} mo) → **{{acc_intros_per_firm_mo_y2}}** | {{firms_y3}} (linear = {{firm_months_y3}} mo) → **{{acc_intros_per_firm_mo_y3}}** |
| **Live invoicing tools** (live-months) → **intros / live-mo** | 0 (SAF-T import only) | 2 (Q2 + Q3 = {{inv_months_y2}} mo) → **{{inv_intros_per_mo_y2}}** | 2 (full year = {{inv_months_y3}} mo) → **{{inv_intros_per_mo_y3}}** |
| **Acquisition spend** ({{cac_eur}} × gross; Y1 retained CAC) | {{acquisition_y1_eur_k}} ({{cac_retained_y1_eur}}/retained) | {{acquisition_y2_eur_k}} (≥ {{gate_y2_partner_share}} partner target met) | {{acquisition_y3_eur_k}} |

- **Deduplication & refunds (modeling rules):** Count each prospect once across channels; attribute first payment to the first qualified channel within {{qualification_overdue_days}} days. Full refunds ({{claim_rate}} base, 3-month lag incl. {{refunded_y2}} Oct–Dec 2027 exits in Q1 2028) end the subscription separately from {{churn}} churn; returning customers are never counted as a second gross addition. Divide gross targets by {{intro_to_paid_rate}} only ({{intro_to_retained_rate}} retained yield after refunds).
- **2028 downside (no backfill, no compression):** Delaying both integrations 6 months cuts {{delay_inv_unavail_months_y2}} of {{inv_months_y2}} live months → **−{{delay_gross_shortfall_y2}} gross** ({{delay_close_y2}} closing, {{delay_partner_share_y2}} partner). Adding a 50% accountant shock → **−{{downside_gross_shortfall_y2}} gross**, **{{downside_close_y2}} closing**, **{{downside_partner_share_y2}} partner** — misses both Q4 2028 gates (≥ {{gate_y2_customers}} customers, ≥ {{gate_y2_partner_share}} partner).
- **Required throughput ≠ capacity evidence — Porto pilot must measure:** *Sourced:* {{sociedades}} *sociedades* (INE 2024). *Assumed:* mix, conversion, firm counts, un-signed 2028 APIs. *Pilot gates:* wait for ≥ {{pilot_min_offers}} completed offers (≥ {{offer_to_paid_rate}} continue, {{pilot_investigate_rate}} to below {{offer_to_paid_rate}} investigate, &lt; {{pilot_investigate_rate}} reconsider); reforecast {{acc_intros_per_firm_mo_y1}} intros/firm-mo once the first {{reforecast_firms}} firms activate (≥ 1 qualified intro in {{active_firm_window_days}} days) before expanding.

<!--
Course content: Metrics and KPIs.

Only for Q&A, answering how we reach {{target_y3}} paying customers through channels we can actually access.

Work backwards from the closing targets of {{target_y1}}, {{target_y2}} and {{target_y3}} using the 36-month monthly cohort model. Months 1 and 2 of 2027 have zero paying customers while discovery and launch run; months 3 to 12 ramp to {{target_y1}} (preserving the {{avg_customers_y1}}-customer annual average), and 2028 and 2029 grow linearly. Ordinary monthly churn of {{churn}} applies to opening customers not already slated for a full guarantee refund, so no customer exits twice. At the {{claim_rate}} base pilot refund rate ({{refund_best}} best, {{refund_adverse}} adverse, {{refund_stress}} stress), {{refunded_y1}} refunds occur in 2027 and {{refunded_y2}} year-crossing refunds from Oct–Dec 2027 cohorts occur in Q1 2028 ({{refunded_y1_cohort_total}} total). That requires {{new_customers_y1}}, {{new_customers_y2}} and {{new_customers_y3}} unique gross additions across 2027–2029.

Every number in the table is a required planning throughput, not evidence of channel capacity. We split gross additions across direct, accounting firms and invoicing integrations as {{mix_direct_y1}}/{{mix_acc_y1}}/{{mix_inv_y1}} in 2027, {{mix_direct_y2}}/{{mix_acc_y2}}/{{mix_inv_y2}} in 2028 and {{mix_direct_y3}}/{{mix_acc_y3}}/{{mix_inv_y3}} in 2029. The first {{firms_y1}} Porto accounting firms do not deliver all {{target_y1}} Year 1 customers: they account for {{mix_acc_y1}} ({{gross_acc_y1}} gross additions), while direct sales deliver {{mix_direct_y1}} ({{gross_direct_y1}}) and invoicing APIs deliver zero in 2027 (SAF-T import needs no signed deal). In 2028 partners deliver {{mix_partner_y2}}, clearing the Strategy slide's ≥ {{gate_y2_partner_share}} partner target.

To prevent double counting, a prospect is counted once across channels (Portuguese B2B service firm selling on terms, ≥ 1 overdue invoice in {{qualification_overdue_days}} days, willing decision-maker), and first payment is attributed to the first qualified channel within {{qualification_overdue_days}} days. Returning customers after a full refund can resubscribe at {{price_euros}} without a second guarantee and are never counted as a second gross addition. For conversion we assume {{intro_to_offer_rate}} of qualified introductions reach an eligible offer and {{offer_to_paid_rate}} of offers pay within {{pilot_offer_window_days}} days ({{intro_to_paid_rate}} combined to gross; {{intro_to_retained_rate}} retained after {{claim_rate}} refunds). We divide gross requirements by {{intro_to_paid_rate}} only, because refunds are already replaced once in the cohort model.

Active accounting firms ramp {{firms_quarterly_y1}} by quarter in 2027 ({{firm_months_y1}} firm-months), then linearly from {{firms_y1}} to {{firms_y2}} in 2028 ({{firm_months_y2}} firm-months) and {{firms_y2}} to {{firms_y3}} in 2029 ({{firm_months_y3}} firm-months). That implies {{acc_intros_per_firm_mo_y1}}, {{acc_intros_per_firm_mo_y2}} and {{acc_intros_per_firm_mo_y3}} qualified introductions per active firm-month—an ambitious requirement we explicitly reforecast once the first {{reforecast_firms}} Porto firms activate, before expanding. An active firm is defined as one introducing at least one qualified prospect in the trailing {{active_firm_window_days}} days. Invoicing integrations plan for Q2 and Q3 2028 ({{inv_months_y2}} live integration-months in 2028, {{inv_months_y3}} in 2029; no signed deals assumed), requiring {{inv_intros_per_mo_y2}} and {{inv_intros_per_mo_y3}} qualified introductions per live integration-month.

Acquisition spend uses the same {{cac_euros}} incremental CAC per gross addition from 2027 onward: {{acquisition_y1_eur_k}} in 2027 ({{cac_retained_y1_eur}} per retained customer after refunds), {{acquisition_y2_eur_k}} in 2028 and {{acquisition_y3_eur_k}} in 2029.

Downside without backfilling direct sales or compressing referrals: delaying each 2028 integration by six months removes {{delay_inv_unavail_months_y2}} of {{inv_months_y2}} live months (leaving only {{delay_inv_months_y2}} in Q4 2028), cutting gross additions by {{delay_gross_shortfall_y2}} and closing customers to {{delay_close_y2}} ({{delay_partner_share_y2}} partner share). Combining that delay with a 50% accountant productivity shock cuts gross additions by {{downside_gross_shortfall_y2}} to {{downside_gross_y2}}, leaving {{downside_close_y2}} closing customers and {{downside_partner_share_y2}} partner share—missing both Q4 2028 expansion gates (≥ {{gate_y2_customers}} customers and ≥ {{gate_y2_partner_share}} partner share) and triggering an investment review before scaling.

What the Porto pilot must measure: wait for at least {{pilot_min_offers}} completed offers ({{pilot_offer_window_days}}-day window) before judging conversion—≥ {{offer_to_paid_rate}} continues validation, {{pilot_investigate_rate}} to below {{offer_to_paid_rate}} investigates price, onboarding and value, and below {{pilot_investigate_rate}} reconsiders the proposition—and track firm enrollment, activation, unique qualified introductions, paid conversion and refunds separately.
-->

---
class: backup benchmark
graded: ["Product Strategy (2-3 years)", "Product Positioning"]
course: ["Metrics and KPIs", "Personas, segments and benchmark"]
footer: "Backup · Planning assumptions only, not observed pilot results; no signed partnerships · Recompute after monthly funding model (#137)."
---

# Backup: accountants refer for free if it gets them paid on time (unverified)

- **No referral fee (€0):** keeps {{price_eur}}/mo economics intact. **Hypothesized benefit (unverified):** clients paid on time pay the accountant's own fees on time and need less ad-hoc chasing help. **Work asked:** flag overdue B2B clients during routine closing/VAT reviews and share an intro link; we handle demos, onboarding and support. **No signed agreements today:** all firms and invoicing integrations are planned channels.
- **Definitions & measurement:** **Invited** (contacted) ≠ **Participating** (enrolled in portal) ≠ **Active** (≥ 1 unique qualified intro in trailing {{active_firm_window_days}} days). **Qualified prospect** (counted once across channels): Portuguese B2B service firm in pilot segment selling on terms, ≥ 1 overdue invoice in last {{qualification_overdue_days}} days, decision-maker willing to evaluate. Track enrollment, activation, unique intros, eligible offers, first payments within {{pilot_offer_window_days}} days (gross acquisition; first-touch within {{qualification_overdue_days}} days), and refunds separately once (excluded from retained; CAC reported on both denominators). At **≥ {{pilot_min_offers}}** completed {{pilot_offer_window_days}}-day offer windows: **≥ {{pilot_continue_conversion}}** continue · **{{pilot_investigate_conversion}}–{{pilot_continue_conversion}}** investigate price/onboarding/value · **< {{pilot_investigate_conversion}}** reconsider proposition.

| Year | Mix (Dir / Acct / Inv) | Acct gross add | Active firms (end) | Active firm-mo | Req. paid / fm | Req. intros / fm |
|---|---|---|---|---|---|---|
| **2027** | {{direct_share_y1}} / {{acct_share_y1}} / {{invoicing_share_y1}} | {{acct_gross_y1}} | {{active_firms_y1}} (Q1–Q4: {{active_firms_quarterly_y1}}) | {{active_firm_months_y1}} | {{acct_paid_per_fm_y1}} | **{{acct_intros_per_fm_y1}}** |
| **2028** | {{direct_share_y2}} / {{acct_share_y2}} / {{invoicing_share_y2}} | {{acct_gross_y2}} | {{active_firms_y2}} (linear midpoint) | {{active_firm_months_y2}} | {{acct_paid_per_fm_y2}} | **{{acct_intros_per_fm_y2}}** |
| **2029** | {{direct_share_y3}} / {{acct_share_y3}} / {{invoicing_share_y3}} | {{acct_gross_y3}} | {{active_firms_y3}} (linear midpoint) | {{active_firm_months_y3}} | {{acct_paid_per_fm_y3}} | **{{acct_intros_per_fm_y3}}** |

- **Funnel assumptions & feasibility flag:** {{intro_to_offer_rate}} intro→offer × {{pilot_continue_conversion}} offer→paid = {{intro_to_paid_rate}} gross ({{combined_yield}} net after {{claim_rate}} base refunds, applied once in cohort model). {{acct_intros_per_fm_y1}} intros/firm-month is aggressive and unverified—flagged for target or channel revision.
- **Reforecast at {{reforecast_firms}} active firms & weak-uptake plan:** once {{reforecast_firms}} firms activate (Q2 2027), reforecast before expanding: *observed paid/fm × remaining firm-months* (illustrative {{reforecast_share}}-of-plan check: {{reforecast_intros_per_fm_y1}} intros/fm → {{reforecast_paid_per_fm_y1}} paid/fm → {{reforecast_acct_gross_y1}} additions, a {{reforecast_shortfall_y1}} shortfall; not pilot data). On weak uptake or delay, do not compress referrals into fewer months or backfill with paid ads ({{paid_cac_low_eur}}–{{paid_cac_high_eur}} CAC > {{break_even_cac_eur}} break-even): lower targets, recruit more firms before scaling spend, or hold expansion until invoicing integrations launch—and enforce the {{gate_customers}}-customer Q4 Kill gate.

<!--
Course content: Metrics and KPIs; Personas, segments and benchmark.

Only for Q&A. The Persona slide names the accountant as an unpaid channel; this slide states why they might refer, what we ask of them, how we test it in Porto, and what changes if uptake is weak.

First, there is no referral fee: paying commission breaks our {{price_euros}}-a-month unit economics. The hypothesized benefit to the accountant is indirect and unverified: clients whose invoices get paid on time have healthier cash flow to pay the accountant's own fees on time and need less ad-hoc chasing or reconciliation help. The work asked of the firm is light: flag overdue B2B clients during routine closing or VAT reviews and share an introduction link. We handle demos, onboarding and customer support. No accounting firms or invoicing tools are signed today—every channel in the plan is a planned channel, not a signed agreement.

Second, we separate three firm states so participation is not confused with results: invited firms (contacted), participating firms (enrolled in the pilot portal) and active firms (at least one unique qualified introduction in the trailing {{active_firm_window_days}} days). A qualified pilot prospect is counted once across all channels: a Portuguese B2B service firm in the pilot segment selling on terms, with at least one overdue invoice in the last {{qualification_overdue_days}} days and a decision-maker willing to evaluate the product. We track enrollment, activation, unique introductions, eligible offers, first payments within {{pilot_offer_window_days}} days of a qualified offer (gross acquisition, attributed to the first qualified channel within {{qualification_overdue_days}} days before payment), and refunds separately once, excluding full refunds from retained acquisitions and reporting CAC on both denominators. Before judging offer-to-paid conversion, we wait for at least {{pilot_min_offers}} unique eligible offers with completed {{pilot_offer_window_days}}-day windows: at {{pilot_continue_conversion}} or above we continue validation; from {{pilot_investigate_conversion}} to below {{pilot_continue_conversion}} we investigate price, onboarding and perceived value; below {{pilot_investigate_conversion}} we reconsider the proposition.

Third, the table works backwards from the annual gross additions including churn replacements ({{new_customers_y1}}, {{new_customers_y2}} and {{new_customers_y3}}), split {{direct_share_y1}}/{{acct_share_y1}}/{{invoicing_share_y1}} in 2027, {{direct_share_y2}}/{{acct_share_y2}}/{{invoicing_share_y2}} in 2028 and {{direct_share_y3}}/{{acct_share_y3}}/{{invoicing_share_y3}} in 2029 across direct, accountants and invoicing integrations. That corrects any reading that {{active_firms_y1}} firms deliver every Year 1 customer: they are planned for {{acct_share_y1}} ({{acct_gross_y1}} gross additions), with direct sales covering {{direct_share_y1}}. Using {{active_firms_quarterly_y1}} active firms by quarter in 2027 gives {{active_firm_months_y1}} active firm-months, and linear midpoint interpolation to {{active_firms_y2}} in 2028 and {{active_firms_y3}} in 2029 gives {{active_firm_months_y2}} and {{active_firm_months_y3}} firm-months. At the planning rates of {{intro_to_offer_rate}} intro-to-offer and {{pilot_continue_conversion}} offer-to-paid ({{intro_to_paid_rate}} gross; {{combined_yield}} net after {{claim_rate}} base refunds applied once in the cohort model), 2027 requires {{acct_intros_y1}} qualified introductions, or {{acct_intros_per_fm_y1}} per active firm-month ({{acct_paid_per_fm_y1}} paying per firm-month). These 2027 numbers are illustrative planning assumptions and will recompute once the monthly funding model (#137) updates Year 1 gross additions. {{acct_intros_per_fm_y1}} introductions per firm-month is aggressive and unverified, so we flag it explicitly for target or channel revision.

Finally, once the first {{reforecast_firms}} firms activate in Q2 2027, we reforecast from observed productivity before expanding: observed paying customers per active firm-month times remaining active firm-months. As an illustrative sensitivity—not pilot results—if observed productivity is {{reforecast_share}} of plan ({{reforecast_intros_per_fm_y1}} intros and {{reforecast_paid_per_fm_y1}} paying per firm-month), 2027 accountant additions drop to {{reforecast_acct_gross_y1}}, a {{reforecast_shortfall_y1}}-customer shortfall. When uptake is weak or launches slip, we do not compress a year of referrals into fewer months or backfill missing customers with paid ads ({{paid_cac_low_eur}} to {{paid_cac_high_eur}} CAC is above the {{break_even_cac_eur}} break-even). Instead we lower customer targets, recruit more firms before scaling spend, or wait for invoicing-tool integrations in 2028, and enforce the {{gate_customers}}-customer Q4 Kill gate.
-->

---
class: backup positioning
graded: ["Product Strategy (2-3 years)"]
course: ["Product role and lifecycle", "Requirements and product scope"]
footer: "Backup · Lifecycle stages & PM role: Melegati & Neves 2026, Lecture 2, slides 7–12 and 15 · Requirements by stage & exercise: Lecture 8, slides 22–23 · Vision to requirement, functional & quality: Lecture 8, slides 12–15, 18–21; Kittlaus & Fricker 2022, sec. 3.5 · Rules not ML: ADR-0007."
---

# Backup: we are in Conception and creation, entering Market introduction in 2027

- **Stage now — Conception and creation** (moving into **Market introduction** in 2027): observable signals are no launch yet, a proto-persona (Ana), and an MVP on synthetic data.
- **PM tasks we are doing (L2, slides 7–8):**
  - *Conception and creation:* the Q1 {{discovery_owners}}-owner real-invoice discovery is **early discovery** (before production build); the investment case is **opportunity evaluation**.
  - *Market introduction (2027):* the Porto pilot is **validation with customers** (and testing the accountant channel).
- **Requirements we put first now (L8, slide 22):** an exploratory, discovery-driven **MVP scope** — fixed rules and templates, no ML (ADR-0007) — to test the value hypothesis cheaply.
- **Functional vs quality requirements (L8, slides 18–21):** *functional* — risk check, reminders, paper *injunção*; *quality and legal* — GDPR, Lei 10/2024 self-service, encrypted SAF-T audit trails. **Chain (L8, slides 14–15):** vision → outcome (G1) → initiative → epic → story.
- **What changes in later stages (L2, slides 9–10; L8, slide 22):**
  - *Growth (2028–2029):* invoicing-tool integrations, scaling technology and operations, and the outcome-data risk model (Phase 2).
  - *Maturity (post-2029):* cost control, optimisation, and portfolio decisions.
- **The product role (L2, slide 15):** the PM owns the **average days late** outcome across stages and decides where to invest at each — as the ICE slide and the Q4 2027 gate do.

<!--
Course content: Product role and lifecycle; Requirements and product scope.

Only for Q&A, answering the lifecycle exercise from Lecture 8, slide 23.

Today we are in Conception and creation (Lecture 2, slide 7): nothing is launched, Ana is a proto-persona, and the MVP runs on synthetic data. The PM tasks map directly: our Q1 {{discovery_owners}}-owner real-invoice observation is pre-build early discovery, the investment case is opportunity evaluation, and the 2027 Porto pilot is Market introduction — validation of the product with customers and testing the accountant channel (Lecture 2, slide 8).

Following Lecture 8, slide 22, early stages call for exploratory, discovery-driven requirements and a tight MVP scope. That is why Phase 1 uses transparent rules and templates rather than ML (ADR-0007): we validate whether small businesses actually chase invoices and charge interest before investing in a model.

In Growth (2028–2029; Lecture 2, slide 9), priorities shift to scaling technology and operations: invoicing-tool API integrations, the accountant channel, and the outcome-data model for Phase 2 risk levels. In Maturity (post-2029; Lecture 2, slide 10), priorities shift again to optimisation, cost control, and portfolio decisions.

Across every stage, the PM role (Lecture 2, slide 15) is to own the customer and business outcome — average days late on our customers' invoices — and decide where to invest at each stage, which is what the ICE scores and the Q4 2027 Go/Kill gate do.
-->

---
class: backup
graded: ["Product Investment Case · Go / No-go recommendation"]
course: []
footer: "Backup · INE 2024: Empresas em Portugal, p. 3; tables 0014061, 0014064 · Sources and pages in the justification document."
---

# Backup: no unicorn in 3 years

A {{unicorn_valuation_usd_b}} valuation at about {{revenue_multiple}}× revenue needs about {{unicorn_arr_eur_m}} ARR, which is about {{unicorn_customers_k}} customers at {{price_eur}}/month, or {{unicorn_share}} of Portuguese SMEs outside retail, hospitality and personal services.

- {{unicorn_customers_k}} customers × {{price_eur}}/month × 12 ≈ {{unicorn_arr_eur_m}} a year
- {{unicorn_customers_k}} ÷ {{tam_firms}} SMEs outside retail, hospitality and personal services (TAM, INE 2024) ≈ {{unicorn_share}}

Giant growth would need EU expansion and a higher price per customer, a story beyond 2029.

*At {{price_eur}}/month ({{price_year_eur}}/year). If the price changes, these figures rescale.*

<!--
Only for Q&A, if someone asks whether this can be a unicorn in three years. It can't, and we say so.

A {{unicorn_valuation_words}} valuation at about {{revenue_multiple_word}} times revenue needs about {{unicorn_arr_words}} euros of recurring revenue a year. At {{price_euros}} a month, a customer pays {{price_year_eur}} a year, so that is about {{unicorn_customers_thousand}} customers: about {{unicorn_share}} of the {{tam_firms}} SMEs outside retail, hospitality and personal services, sole traders included. That is the TAM, an upper bound on the firms that could be customers. Our 2029 target is {{target_y3}}.

Getting that big would need EU expansion and a higher price per customer. That is a story for after 2029, not part of this strategy.

The {{revenue_multiple_word}}-times multiple is a rule of thumb, our assumption with no source, and we take a dollar as roughly a euro. The price is the one on the Market Opportunity slide; if it changes, these figures rescale.
-->

---
class: backup
graded: ["Product Investment Case · Go / No-go recommendation"]
course: []
footer: "Backup · Exit thesis."
---

# Backup: an acquirer would buy our outcome data and our distribution to small businesses

**What they would get**

- **Outcome data:** what happened after each late invoice, compounding across customers. Public data on *sociedades* doesn't have it.
- **Distribution to small businesses:** paying customers reached through invoicing tools and accountants.

**Buyers such as**

- Invoicing platforms
- Credit bureaus

<!--
Only for Q&A, if someone asks about the exit. We are a standalone startup, and acquisition is our exit thesis. It is not on the Strategy slide, because the strategy is about our customers' outcome, not about selling the company.

An acquirer would want two things. First, outcome data: which reminder worked, whether interest was charged and paid, how each case ended. It compounds with every customer, and public data on sociedades doesn't have it. Second, distribution to small businesses: paying customers, reached through invoicing tools and accountants.

Buyers such as invoicing platforms, which could build getting paid into the product they already sell, or credit bureaus, which could add outcome data to the public data they already hold.

In every case the customer decides, approves and sends each message; we never collect on anyone's behalf.
-->

---
class: backup
graded: ["Product Investment Case · Market Opportunity"]
course: []
footer: "Backup · DL 269/98 · Court fees: RCP Tabela II (OCC Guia Prático 2024)."
---

# Backup: paid ads don't pay back, and Ana files the *injunção* without a lawyer

**Unit economics (why the accountant channel is required)**
- Paid ads CAC ({{paid_cac_low_eur}}–{{paid_cac_high_eur}}) pays back only in {{paid_payback_low}}–{{paid_payback_high}} months on a {{price_eur}}/mo product; 2029 turns negative above a ≈ {{break_even_cac_eur}} CAC.
- Blended incremental CAC target per first payment: **≈ {{cac_eur}}** → **~{{cac_payback_months}}-month payback** at {{gross_margin}} gross margin.
- At a conservative {{lifetime_months}}-month average lifetime (≈ {{lifetime_churn}} monthly churn): **LTV ≈ {{ltv_eur}}**, **LTV:CAC ≈ {{ltv_cac}}**.

**Filing the court claim (*injunção*)**
- **No lawyer needed to file** for unpaid invoices up to **€15,000** (DL 269/98).
- **Court fee:** **{{duc_fee_low_eur}}** for claims up to €5,000, **{{duc_fee_mid_eur}}** up to €15,000, **{{duc_fee_high_eur}}** above, recoverable from the client.

<!--
Only for Q&A, if challenged on how a {{price_eur}}/month product can make money, or on what the court claim pack costs Ana. Whether {{price_euros}} pays for itself for her is the other backup, "{{price_eur}} a month pays for itself at {{fees_break_even}} collected fees a year".

First, unit economics explain why ADR-0003 and the accountant channel are financially mandatory: {{price_eur}}/month cannot support paid-ad CAC at scale, so distribution through accountants and invoicing tools keeps LTV:CAC above 3× and payback under {{cac_payback_target_months}} months. {{lifetime_months}} months is a conservative lifetime on purpose: the base case assumes {{churn}} monthly churn, which would give a longer one. The scenarios backup shows {{high_churn}} churn.

Second, the injunção pack in the price works because Ana needs no lawyer to file an injunção up to 15,000 euros (DL 269/98). The court fee is {{duc_fee_low_euros}} up to 5,000 euros and {{duc_fee_mid_euros}} up to 15,000 and {{duc_fee_high_euros}} above; it is recoverable if the client pays or is ordered to. A lawyer only becomes necessary if the client contests and the case goes to court. Non-lawyers file on paper at the competent first-instance court secretariat, which is why our MVP prints a data sheet that follows the official form, and Q1 turns it into a filled form plus a DUC guide (court claim backup).
-->

---
class: backup benchmark
graded: ["Product Investment Case · Market Opportunity"]
course: []
footer: "Backup · Porto pilot design and planning assumptions · No observed conversions or partner commitments."
---

# Backup: accountant referrals must offset direct sales to reach {{cac_eur}} per first payment

**Illustrative cohort** · {{example_intro}} qualified introductions × {{intro_to_offer_rate}} → {{example_offers}} offers × {{offer_to_paid_rate}} → {{example_paid}} first payments. The blend assumes low-cost accountant referrals can offset expensive direct sales.

| First qualified channel | Incremental spend | First payments | Gross CAC |
|---|---:|---:|---:|
| Direct | {{example_direct_cost}} | {{example_direct}} | {{example_direct_cac}} |
| Accountant (no referral fee) | {{example_firm_cost}} | {{example_firms}} | {{example_firm_cac}} |
| Both channels | {{example_spend}} | {{example_paid}} | **{{example_cac}}** |

- **Count once per business.** Credit the earliest qualified contact in the {{qualification_overdue_days}} days before first payment. Keep missing sources in the blend as unattributed. Returning subscribers add no acquisition.
- **Match invoices to cohorts.** Include ads, outreach, partner training and extra sales labour. Split shared spend by logged hours. Add budgeted staff time only for fully loaded CAC ({{example_staff}} extra → {{example_loaded}} gross).
- **Separate outcomes.** At {{claim_rate}} full refunds, {{example_refunds}} is a separate expense. {{example_retained}} avoid a refund → {{example_retained_cac}} each. To match {{cac_eur}} per non-refunded customer including refunds, gross CAC must fall to {{retained_parity_cac}}. Wait {{guarantee_months}} months for this measure. With no conversions show spend and “CAC undefined”.
- **Test demand.** Wait for {{pilot_min_offers}} unique eligible offers with {{pilot_offer_window_days}} days to pay. At ≥{{offer_to_paid_rate}} continue testing. From {{pilot_investigate_rate}} to below {{offer_to_paid_rate}} investigate price, onboarding and value. Below {{pilot_investigate_rate}} rethink the offer.

<!--
Offer the {{price_eur}} plan even to owners who prefer friendly reminders. Record qualified introductions, offers, first payments and refunds by business ID. Review paid retention after the guarantee and again at six months against {{retention_target_6m}}. Research recruitment and incentives stay in pilot administration. Use time records at loaded hourly rates, counting shared staff only once. The sample is hypothetical. Compare mature channel cohorts before shifting spend.
-->

---
class: backup benchmark
graded: ["Product Investment Case · Go / No-go recommendation"]
course: []
footer: "Backup · Planning assumptions · Gross additions include replacements for churn and full refunds."
---

# Backup: slow paid growth when Q4 CAC tops {{cac_slowdown_eur}}

**Porto budget.** Across 2027, about {{new_customers_y1}} first payments × {{cac_eur}} require {{acquisition_y1_eur_k}}. Keep {{pilot_admin_eur_k}} for research and administration separate. Refunds cost {{pilot_refunds_y1_eur_k}} in 2027 and {{pilot_refunds_cross_year_eur_k}} in 2028.

**Scale assumptions.** Direct / accountant / integration shares of first payments move from {{mix_direct_y1}} / {{mix_acc_y1}} / {{mix_inv_y1}} in 2027 to {{mix_direct_y2}} / {{mix_acc_y2}} / {{mix_inv_y2}} in 2028 and {{mix_direct_y3}} / {{mix_acc_y3}} / {{mix_inv_y3}} in 2029. Validate each channel before relying on that mix.

| Planned period | Acquisition spend | Expected first payments | Incremental CAC |
|---|---:|---:|---:|
| October–December 2028 | {{quarter_spend}} | {{quarter_gross}} | {{quarter_cac}} |
| Full year 2028 | {{annual_spend}} | {{annual_gross}} | {{annual_cac}} |

**Q4 2028 expansion.** At year-end require ≥{{gate_y2_customers}} paying businesses (target {{target_y2}}). Require ≥{{gate_y2_partner_share}} partner or accountant share and mean monthly churn ≤{{gate_y2_max_churn}}. Distribution passes through ≥{{gate_y2_min_partnerships}} live invoicing partnership (Route A) or accountant-led capacity (Route B). Both Q4 and full year assume {{mix_partner_y2}} and {{churn}}. Equality passes the churn gate but misses strategy.

**Decision.** Divide spend by first payments. Above {{cac_eur}}, investigate mix. Above {{cac_slowdown_eur}} in Q4, slow paid growth. Any gate miss requires investment review and a corrective plan before scaling.

**Why stop there?** At the planned volume, 2029 breaks even near {{break_even_cac_eur}} per first payment. At {{high_cac_eur}} net cash falls to {{high_cac_net_y3_eur_k}}. Pause uneconomic campaigns and retest lower-cost referrals before scaling.

<!--
Use the last three months for partner share and average the three monthly churn rates. These are expected counts, so fractional customers are possible. The plan applies the target from launch. Only measured spend and first payments can validate it. Report the full year alongside the trailing quarter so an early strong month cannot hide a recent miss. The CAC ceiling, {{gate_y2_max_cac_eur}}, is the slow-paid-growth threshold above: it applies to incremental CAC before commission, because the {{break_even_cac_eur}} break-even it comes from already pays the platforms' commission. It is one condition for expansion.

Neither route requires a live integration. Route A needs at least {{gate_y2_min_partnerships}} live commercial invoicing partnership whose throughput over the last three months supports the expansion forecast. Route B needs observed first payments per active accounting firm-month over the same months, plus credible recruitment capacity, supporting that forecast. The customer, CAC, churn and partner-share criteria apply to both routes. A miss pauses expansion for review; we wind down only without a credible corrective plan. The Q4 2027 trigger comes first: fewer than {{gate_y1_min_partner_interest}} credible written expressions of interest start contingency planning, an acquisition reforecast and a review of integration spending before the 2028 budget.
-->

---
class: backup positioning
graded: ["Capacity plan"]
course: []
footer: "Backup · Team roles and salaries: course assignment ({{team_usd_k}} ≈ {{team_eur_k}} at ~{{eur_per_usd}} EUR/USD) · Other costs: team estimates · Monthly model: backup \"CAC moves 2029 cash most; the gates cap the loss\"."
---

# Backup: the Year 1 budget is {{cost_y1_eur_k}} gross, {{team_eur_k}} of it the team

| Line on the invoice | Year 1 detail (monthly model) | Annual cost |
|---|---|---|
| **Assigned team** | PM ({{pm_usd_k}}), {{engineers}} engineers ({{engineers_usd_k}}), architect ({{architect_usd_k}}), QA ({{qa_usd_k}}): {{team_usd_k}} | **{{team_eur_k}}** |
| **Retained legal specialist** | An outside Portuguese *solicitador* or lawyer for Lei 10/2024 and the *injunção* | **{{legal_specialist_eur_k}}** |
| **Cloud and APIs** | Base cloud, kept in Years 2 and 3 | **{{cloud_eur_k}}** |
| **Porto pilot administration** | Year 1 only; waits for the Q1 discovery readout | **{{pilot_admin_eur_k}}** |
| **Grows with customers** | {{variable_cost_share}} variable ops ({{variable_y1_eur_k}}), excess {{support_fte_step}} FTE support ({{support_excess_y1_eur_k}}), acquisition ({{acquisition_y1_eur_k}}: {{new_customers_y1}} additions at {{cac_eur}}), in-year refunds ({{pilot_refunds_y1_eur_k}}) | **{{y1_customer_costs_eur_k}}** |
| **Gross total** | Net cash consumed: **{{y1_net_cash_used_eur_k}}** after {{revenue_y1_eur_k}} revenue (+ {{pilot_refunds_cross_year_eur_k}} Q4-cohort refunds in Q1 2028) | **{{cost_y1_eur_k}}** |

**If the Q1 discovery check meets neither threshold**, we pause the build and test prevention; if its evidence is inconclusive, we revisit recruitment. Pilot administration and acquisition wait; salaries stay committed.

<!--
Only for Q&A. The rows are the lines of the Budget slide's invoice; the gross total is the Year 1 approval. Salaries are the course assignment, in dollars, converted at about {{eur_per_usd}} EUR/USD and rounded to {{team_eur_k}}. The rest comes from the same 36-month monthly model as the scenarios backup.
-->

---
class: backup positioning
graded: ["Product Investment Case · Go / No-go recommendation"]
course: []
footer: "Backup · Business case after Kittlaus & Fricker 2022, sec. 3.11.6, pp. 109–110 · 36-month cash model · Other cases: backup \"CAC moves 2029 cash most; the gates cap the loss\"."
---

# Backup: the base case ends 3 years at {{net_total_eur_k}}

| Metric (Base Case, {{price_eur}}/mo) | 2027 (Y1) | 2028 (Y2) | 2029 (Y3) | 3-Year Cumulative |
|---|---|---|---|---|
| Ending paying customers | {{target_y1}} | {{target_y2}} | {{target_y3}} | — |
| Ending ARR (run rate) / Cash revenue | {{arr_y1_eur_k}} / {{revenue_y1_eur_k}} | {{arr_y2_eur_k}} / {{revenue_y2_eur_k}} | {{arr_y3_eur_m}} / {{revenue_y3_eur_m}} | {{revenue_total_eur_m}} cash |
| Total cost (team + ops/GTM + partner commission) | {{cost_y1_eur_k}} | {{cost_y2_eur_k}} | {{cost_y3_eur_m}} | {{cost_total_eur_m}} |
| **Net cash flow** | **{{net_y1_eur_k}}** | **{{net_y2_eur_k}}** | **{{net_y3_eur_k}}** | **{{net_total_eur_k}}** |

<!--
Only for Q&A. The Go/No-go slide's cash curve, year by year: customers, ARR and cash revenue, total cost and net cash flow in the base case at {{price_eur}} a month. The cumulative column is the end of the curve, {{net_total_eur_k}}; the {{arr_y3_eur_m}} exit ARR is a run rate, not cash or profit.
-->

---
class: backup benchmark
graded: ["Product Investment Case · Go / No-go recommendation"]
course: []
footer: "Backup · Scenarios and risk sensitivity after Kittlaus & Fricker 2022, sec. 3.11.6, pp. 109–110 · Drivers: team assumptions (Budget, unit economics backup)."
---

# Backup: CAC moves 2029 cash most; the gates cap the loss

| Case | Key assumption | 2029 net | Peak funding (month) | 2029 ARR |
|---|---|---|---|---|
| **Best** | +{{best_uplift}} customers ({{best_target_y1}}, {{best_target_y2}}, {{best_target_y3}}) at {{price_eur}}/mo | {{best_net_y3_eur_k}} | {{best_peak_cash_eur_k}} ({{best_peak_cash_month_short}}) | {{best_arr_y3_eur_m}} |
| **Base** | {{price_eur}}/mo, accountant + 2 invoicing partners (3-yr net: **{{net_total_eur_k}}**) | {{net_y3_eur_k}} | {{peak_cash_eur_k}} ({{peak_cash_month_short}}) | {{arr_y3_eur_m}} |
| **Worst (stop Q4 2027)** | Fails Q4 2027 gate (< {{gate_customers}} paying or misses interest & speed routes); {{df_wind_down_months}}-mo wind-down | — | {{gate1_stop_loss_eur_k}} ({{gate1_stop_peak_short_date}}) | — (closed) |
| **Delayed failure (stop Q4 2028)** | Narrow Y1 pass ({{df_y1_customers}} cust., {{gate_charging_share}} interest); 2028: {{high_cac_eur}} CAC, {{high_churn}} churn, {{df_int_delay_months}}-mo int. delay, {{df_acct_productivity}} acct. → {{df_y2_customers}} cust.; fails Q4 2028, {{df_wind_down_months}}-mo wind-down | {{df_wind_down_net_eur_k}} (Q1) | {{df_peak_cash_eur_k}} ({{df_peak_short_date}}) | — (closed) |
| **Platform rejection** | Assumed: all platforms decline; {{rej_lost_y2}} + {{rej_lost_y3}} adds lost, not replaced; other channels intact → {{rej_customers_y3}} cust. (3-yr {{rej_net_total_eur_k}}) | {{rej_net_y3_eur_k}} | {{rej_peak_cash_eur_k}} ({{rej_peak_cash_month}}) | {{rej_arr_y3_eur_m}} |
| CAC {{high_cac_eur}} | Incremental CAC above the {{cac_eur}} target | {{high_cac_net_y3_eur_k}} | {{high_cac_peak_cash_eur_k}} ({{high_cac_peak_cash_month}}) | {{arr_y3_eur_m}} |
| Churn {{high_churn}} | The LTV's {{lifetime_months}}-month lifetime, not {{churn}} | {{high_churn_net_y3_eur_k}} | {{high_churn_peak_cash_eur_k}} ({{high_churn_peak_cash_month}}) | {{arr_y3_eur_m}} |
| Price {{rejected_price_eur}} (rejected) | The price first proposed (ADR-0005) | {{rejected_price_net_y3_eur_k}} | {{rejected_price_peak_cash_eur_k}} ({{rejected_price_peak_cash_month}}) | {{rejected_price_arr_y3_eur_m}} |
| Guarantee kept ({{claim_rate}} / {{claim_rate_stress}}) | Extended from 2028; {{claim_rate}} base ({{claim_rate_stress}} stress) claim {{guarantee_refund_eur}} | {{guarantee_net_y3_eur_k}} ({{guarantee_stress_net_y3_eur_k}}) | {{guarantee_peak_cash_eur_k}} {{guarantee_peak_cash_month}} ({{guarantee_stress_peak_cash_eur_k}}) | {{arr_y3_eur_m}} |
| {{support_high_multiplier}} support demand | {{support_high_contact_rate}} contact rate (vs {{support_contact_rate}}); excess above {{support_allowance_share}} charged (3-yr: {{high_support_net_total_eur_k}}) | {{high_support_net_y3_eur_k}} (−{{support_high_excess_y3_eur}}) | {{high_support_peak_cash_eur_k}} ({{high_support_peak_cash_month}}) | {{arr_y3_eur_m}} |

<div style="display:grid;grid-template-columns:1.05fr 1.15fr;gap:16px;margin-top:6px;align-items:start;">
<div>

**Base cost drivers (summed from 36 mo)**

| Cost driver | 2027 | 2028 | 2029 |
|---|---|---|---|
| Fixed (team + cloud/legal + admin) | {{fixed_y1_eur_k}} | {{fixed_y2_eur_k}} | {{fixed_y3_eur_k}} |
| {{variable_cost_share}} var. + excess {{support_fte_step}} FTE sup. | {{variable_y1_eur_k}} + {{support_excess_y1_eur_k}} | {{variable_y2_eur_k}} + {{support_excess_y2_eur_k}} | {{variable_y3_eur_k}} + {{support_excess_y3_eur_k}} |
| {{cac_eur}} CAC × adds + pilot refunds | {{acquisition_y1_eur_k}} ({{new_customers_y1}}) + {{pilot_refunds_y1_eur_k}} | {{acquisition_y2_eur_k}} ({{new_customers_y2}}) + {{pilot_refunds_cross_year_eur_k}} | {{acquisition_y3_eur_k}} ({{new_customers_y3}}) |
| Partner commission paid | {{commission_y1_eur_k}} | {{commission_y2_eur_k}} | {{commission_y3_eur_k}} |
| **Total cost** | **{{cost_y1_eur_k}}** | **{{cost_y2_eur_k}}** | **{{cost_y3_eur_m}}** |

</div>
<div style="font-size:13px;line-height:1.3;">

**Cash metrics, stop rule, rejection & contingencies**
- **Unrecovered 3-yr deficit:** Break-even ≈ {{monthly_break_even}} ({{break_even_month}} 2029); Y3 net {{net_y3_eur_k}}; 3-yr cash **{{net_total_eur_k}}** (no payback date promised); {{arr_y3_eur_m}} ARR is a run rate; 2029 turns negative > ≈ {{break_even_cac_eur}} CAC (slow paid > {{cac_slowdown_eur}}).
- **Delayed failure & Q4 2028 gate (Finance & Exec):** Narrow Y1 pass ({{df_y1_customers}} cust.) → **{{df_y2_customers}} cust.** at end-2028 ({{df_y2_partner_share_q4}} Q4 partner share; **{{df_gate_cum_net_eur_k}}** cum. cash). Fails 3/5 thresholds → expansion suspended; with no credible plan, a {{df_wind_down_months}}-mo wind-down caps the loss at **{{df_peak_cash_eur_k}} ({{df_peak_short_date}})** and avoids **{{df_spend_avoided_eur_k}}** of Y3 scale spend.
- **Accountant-led recovery (requirement, unproven):** {{rec_firms_y3}} extra firms in 2029 (plan {{rec_planned_firms_y3}}), {{rec_intros_y3}} referrals, {{rec_spend_eur_k}} → **{{rec_cost_per_acquisition_eur}}** per customer > {{gate_y2_max_cac_eur}} cap.

</div>
</div>

<!--
Only for Q&A. Shows the best, base, and worst scenarios required by Kittlaus & Fricker sec. 3.11.6, how sensitive 2029 is to each driver, and how the four cash metrics differ.

In the base case, annual cash flows ({{net_y1_eur_k}}, {{net_y2_eur_k}}, {{net_y3_eur_k}}) sum before rounding to {{net_total_eur_k}}: the investment remains {{net_total_abs_eur_k}} unrecovered at end-2029. Monthly operating break-even is reached at about {{monthly_break_even}} customers around {{break_even_month}} 2029, 2029 annual cash flow is {{net_y3_eur_k}}, peak cumulative funding is {{peak_cash_eur_k}}, and {{arr_y3_eur_m}} exit ARR is an annualized run rate rather than cash or profit. We do not promise a payback date without modeled post-2029 assumptions.

All three years are built from the same 36-month monthly cohort drivers, so anyone can check them: multiply the {{cac_euros}} CAC by unique gross additions and add the team, the fixed costs, {{variable_cost_share}} of revenue ({{hosting_allowance_share}} hosting, {{apis_allowance_share}} APIs, {{support_allowance_share}} support), excess {{support_fte_step}}-FTE support above the {{support_allowance_share}} allowance ({{support_excess_y1_eur_k}} in 2027, {{support_excess_y2_eur_k}} in early 2028, {{support_excess_y3_eur_k}} in 2029), pilot refunds (including {{pilot_refunds_cross_year_eur_k}} of Oct–Dec 2027 cohort refunds maturing in Q1 2028), and invoicing partner commission on platform cohorts ({{commission_y3_eur_k}} paid in 2029, with {{commission_tail_eur_k}} still owed after December 2029). Doubling support demand to {{support_high_contact_rate}} adds {{support_high_excess_y3_eur}} in 2029 and moves 3-year cash from {{net_total_eur_k}} to {{high_support_net_total_eur_k}} (peak funding {{high_support_peak_cash_eur_k}} in {{high_support_peak_cash_month}}; see the operating-capacity backup). Peak cumulative cash deficit is {{peak_cash_eur_k}} in {{peak_cash_month}}. CAC is the most sensitive: at {{high_cac_euros}} 2029 ends at {{high_cac_net_y3_eur_k}}. At {{rejected_price_euros}}, the price first proposed, 2029 ends at {{rejected_price_net_y3_eur_k}}, which is why the price is {{price_euros}}. Keeping the satisfaction guarantee for every new customer from 2028 cuts 2029 net to {{guarantee_net_y3_eur_k}} at the {{claim_rate}} base claim rate (requiring CAC to fall to about {{guarantee_cac_eur}} to pay for itself), {{guarantee_adverse_net_y3_eur_k}} at {{claim_rate_adverse}} adverse, and drops to {{guarantee_stress_net_y3_eur_k}} at {{claim_rate_stress}} stress (peak cash {{guarantee_stress_peak_cash_eur_k}}). That is why the base policy does not extend it past the 2027 pilot unless it lowers CAC by more than the refunds cost.

The biggest risk is behavioral—that small firms refuse to remind clients or charge interest. We stage decisions at three gates: Q1 2027 (behavior before build: {{discovery_owners}} real-invoice owner observations over {{discovery_weeks}} weeks), Q4 2027 (customer value: {{gate_customers}} paying customers plus either the interest or payment-speed route, capping Year 1 gross authorization at {{cost_y1_eur_k}} and Gate 1 stop loss at {{gate1_stop_loss_eur_k}} after a {{df_wind_down_months}}-month wind-down), and Q4 2028 (owned by Finance & Executive Leadership before Year 3: ≥ {{gate_y2_customers}} year-end customers, trailing 3-month CAC ≤ {{gate_y2_max_cac_eur}}, arithmetic mean churn ≤ {{gate_y2_max_churn}}, partner share ≥ {{gate_y2_partner_share}}, and either distribution route: ≥ {{gate_y2_min_partnerships}} live invoicing partnership with supporting throughput, or accountant-led capacity). In the delayed-failure scenario, Porto narrowly passes Q4 2027 at {{df_y1_customers}} customers and {{gate_charging_share}} charging interest: Year 1 revenue ({{df_y1_revenue_eur_k}}) and upfront acquisition/refunds halve while fixed costs and the 0.5-FTE minimum support floor remain, leaving Year 1 net cash at {{df_y1_net_eur_k}} (within {{df_y1_cash_diff_eur}} of base {{net_y1_eur_k}}). In 2028, both invoicing integrations slip {{df_int_delay_months}} months (leaving {{df_y2_live_int_months}} live integration-months in Q4 2028 and {{df_y2_live_integrations}} live integration at year-end, with no compression or redirection to direct), accountant productivity halves to {{df_acct_productivity}}, CAC rises to {{high_cac_euros}}, and monthly churn rises to {{high_churn}}. Actual 2028 gross additions drop to {{df_y2_gross_add}} ({{df_y2_direct}} direct, {{df_y2_accountants}} accountants, {{df_y2_integrations}} integrations), closing at {{df_y2_customers}} customers and {{df_gate_cum_net_eur_k}} cumulative cash. Notice the window difference: full-year partner share is {{df_y2_partner_share_full}} (below {{gate_y2_partner_share}}), while trailing 3-month Q4 partner share is {{df_y2_partner_share_q4}} (passing) once Integration 1 launches in October. Distribution passes through Route A, since the delayed partnership keeps its planned throughput, while Route B fails with accountant productivity halved. Still, three of five criteria miss (customers, CAC, churn). Any miss suspends expansion pending a review and corrective plan; only absence of a credible plan triggers a {{df_wind_down_months}}-month managed wind-down (Jan–Mar 2029, €0 discretionary acquisition, {{df_wind_down_fixed_eur_k}} committed fixed + variable support = {{df_wind_down_cost_eur_k}} cost minus {{df_wind_down_rev_eur_k}} continuing revenue = {{df_wind_down_net_eur_k}}), capping cumulative loss and peak funding at {{df_peak_cash_eur_k}} by {{df_peak_date}} and avoiding {{df_spend_avoided_eur_k}} of Year 3 scale spend.

Platform rejection is a planning assumption, not a forecast: no platform has signed. If every invoicing platform rejects the commercial offer, we remove the {{rej_lost_y2}} platform first payments planned for 2028 and the {{rej_lost_y3}} for 2029, and nothing replaces them. SAF-T import, direct sales and accountant referrals stay as planned, and an independent integration brings no acquisitions of its own. The lost cohorts stay lost, so customers end 2028 at {{rej_customers_y2}} and 2029 at {{rej_customers_y3}}, {{rej_customer_gap_y3}} below the {{target_y3}} base. No commission is paid, and less is spent on acquisition, so peak funding is {{rej_peak_cash_eur_k}} in {{rej_peak_cash_month}} instead of {{peak_cash_eur_k}}, but 2029 cash flow falls from {{net_y3_eur_k}} to {{rej_net_y3_eur_k}} and 3-year cash from {{net_total_eur_k}} to {{rej_net_total_eur_k}}, with {{rej_arr_y3_eur_m}} exit ARR. The delay scenarios above are unchanged.

What accountant-led recovery would need is a separate calculation, and that capacity is unproven. To replace the lost first payments in the year they are lost, at {{rec_productivity}} of the plan's first payments per active firm-month, we would need {{rec_firms_y2}} extra active firms on average in 2028 (plan: {{rec_planned_firms_y2}}) and {{rec_firms_y3}} in 2029 (plan: {{rec_planned_firms_y3}}), bringing {{rec_intros_y2}} and {{rec_intros_y3}} extra qualified referrals. At the {{cac_euros}} CAC plus {{rec_recruit_cost_eur}} to recruit each of {{rec_firms_recruited}} extra firms, a team assumption, that costs {{rec_spend_eur_k}}: {{rec_acquisition_spend_eur_k}} acquisition plus {{rec_recruitment_spend_eur_k}} recruitment, or {{rec_cost_per_acquisition_eur}} per customer, above the {{gate_y2_max_cac_eur}} cap. We would forecast that capacity only after evidence of firm productivity and recruitment.
-->

---
class: backup strategy
graded: ["Annual roadmap (Now-Next-Later) · Continuous roadmap"]
course: ["Requirements and product scope"]
footer: "Backup · ICE: Melegati & Neves 2026, Lecture 7, slide 24 · Scores 1–10: team estimates."
---

# Backup: ICE ranks reminders first, Phase 2 last

| Initiative | Impact | Confidence | Ease | ICE | Why |
|---|---|---|---|---|---|
| Reminders + interest | {{ice_reminders_i}} | {{ice_reminders_c}} | {{ice_reminders_e}} | **{{ice_reminders}}** | Core of G1; {{ever_charge_share}} charge interest today; the MVP already does it |
| Court claim Phase 1 | {{ice_court_claim_1_i}} | {{ice_court_claim_1_c}} | {{ice_court_claim_1_e}} | **{{ice_court_claim_1}}** | Closes the recovery chain; the MVP prints the data sheet |
| Basic risk check | {{ice_risk_check_i}} | {{ice_risk_check_c}} | {{ice_risk_check_e}} | **{{ice_risk_check}}** | Groundwork for 2029, no 2027 key result, so Next; the MVP shows a first version |
| SAF-T PT import | {{ice_saft_i}} | {{ice_saft_c}} | {{ice_saft_e}} | **{{ice_saft}}** | Gives the baseline for "paid sooner"; the MVP uses a sample |
| Accountant portal | {{ice_accountants_i}} | {{ice_accountants_c}} | {{ice_accountants_e}} | **{{ice_accountants}}** | Reach for G2; needs the first {{active_firms_y1}} Porto accounting firms (planned) |
| AI-adapted reminders | {{ice_ai_reminders_i}} | {{ice_ai_reminders_c}} | {{ice_ai_reminders_e}} | **{{ice_ai_reminders}}** | Needs a template baseline first; A/B test |
| Phase 2 + outcome data | {{ice_phase_2_i}} | {{ice_phase_2_c}} | {{ice_phase_2_e}} | **{{ice_phase_2}}** | Later: partners and data pipeline, least certain |

<!--
Course content: Requirements and product scope.

Impact: how much the initiative moves its 2027 goal. Confidence: how much evidence we have today. Ease: the inverse of the effort for our {{team_size}}-person team; the less work, the higher the score. The Q1 pre-build discovery observation is not scored: the riskiest behavioral assumption is always tested before production build.
-->

---
class: backup strategy gate-rules
graded: ["Annual roadmap (Now-Next-Later) · Continuous roadmap", "Success metrics per key initiative · Measuring success"]
course: ["MVP and product-market fit thinking", "Metrics and KPIs"]
footer: "Backup · Proposed pilot design (not observed results) · Self-service rule: ADR-0001 · Stage-gates: Q1 2027, Q4 2027, Q4 2028."
---

# Backup: Q1 tests owners first; Q4 2027 needs ≥ {{gate_customers}} paying

**Q1 2027 pre-build discovery (proposed pilot — Weeks 1–{{discovery_weeks}}, +{{discovery_extension_weeks}} wk max)**
- **Owner & resources:** PM + {{discovery_engineers}} engineer run discovery; remaining {{discovery_remaining_engineers}} engineers, architect & QA do feasibility, data access, compliance & prototypes. Substantial build & {{pilot_admin_eur_k}} pilot admin / {{acquisition_y1_eur_k}} acquisition spend wait for readout.
- **Eligibility & protocol:** {{discovery_owners}} qualified Porto B2B service firms (on terms, ≥ 1 overdue invoice in last {{prospect_overdue_window_days}} days, consenting decision-maker, counted once across channels); 1 real overdue invoice decision each. Owner sends, edits or declines themselves; we never send on their behalf (ADR-0001).
- **Separate outcomes & next step:** Track sent w/ interest (separating {{late_fee_eur}} fee vs statutory interest), sent w/o interest, declined (+ reasons) & unobservable. **≥ {{discovery_interest_sends}}** w/ interest ({{discovery_interest_share}}) → build recovery; else **≥ {{discovery_total_sends}}** total sends → relationship-friendly reminders; else test prevention before pivoting. **< {{discovery_owners}}** eligible → inconclusive; investigate recruitment. *Pilot decisions, not population estimates.*

**Q4 2027 customer-value gate (mandatory floor + either value route)**
- **Mandatory floor:** **≥ {{gate_customers}} paying customers** (non-bypassable by either route; refunded customers excluded).
- **Route 1 · Interest:** **≥ {{gate_charging_share}}** of distinct paying customers with ≥ 1 eligible overdue invoice charge statutory interest at least once (**n ≥ {{gate_min_eligible_customers}}** eligible; report full paying population too; {{strategy_charging_target}} Strategy target stays separate).
- **Route 2 · Payment speed:** **≥ {{gate_speed_improvement}}** median customer-level days-late reduction (**n ≥ {{gate_min_comparable_customers}}** comparable customers; {{gate_historical_months}} mo pre vs {{gate_post_adoption_months}} mo post, earliest {{gate_early_post_adoption_months}} mo & ≥ {{gate_min_late_invoices}} comparable late invoices/period; report exclusions; no causality claim) **AND {{gate_unpaid_days}}-day unpaid rate flat or improved**.

**Why stage funding despite an unrecovered 3-year deficit**
- **Approve Year 1 only (downside cap + evidence):** **{{cost_y1_eur_k}} gross authorization** (**{{y1_net_cash_used_eur_k}} net cash consumed** after {{revenue_y1_eur_k}} revenue; {{pilot_refunds_cross_year_eur_k}} Q4 refunds settle in Q1 2028). Each tranche buys evidence before funding scale toward future cash generation, outcome data, and accountant distribution.
- **Four distinct metrics (no payback date promised):** Deepest monthly deficit is **{{peak_cash_eur_k}} in {{peak_cash_month}}** ({{y3_early_burn_eur_k}} beyond end-2028's {{cash_y2_eur_k}}); monthly operating break-even hits at **≈ {{monthly_break_even}} customers** (**{{break_even_month}} 2029**); 2029 annual cash is **{{net_y3_eur_k}}**; **{{arr_y3_eur_m}} exit ARR** is a run rate—not cash or profit. Cumulative investment stays **{{net_total_abs_eur_k}} unrecovered** (**{{net_total_eur_k}}**).
- **Continue or stop:** the Q1 check precedes build; fail the Q4 2027 gate above and we stop with a {{df_wind_down_months}}-mo wind-down (loss capped at **{{gate1_stop_loss_eur_k}}**, {{gate1_stop_peak_short_date}}); < {{gate_y1_min_partner_interest}} credible written platform interests trigger a contingency plan before the 2028 budget. **Q4 2028 review (Finance & Exec):** ≥ {{gate_y2_customers}} customers, Q4 CAC ≤ {{gate_y2_max_cac_eur}}, Q4 mean churn ≤ {{gate_y2_max_churn}}, Q4 partner share ≥ {{gate_y2_partner_share}}, and either route supporting the forecast: A, ≥ {{gate_y2_min_partnerships}} live invoicing partnership; B, accountant-led capacity—any miss suspends expansion for review/corrective plan; without a credible plan, a {{df_wind_down_months}}-mo wind-down caps delayed-failure loss at **{{df_peak_cash_eur_k}}** ({{df_peak_short_date}}).

<!--
Course content: MVP and product-market fit thinking; Metrics and KPIs.

Only for Q&A. This is a proposed pilot design; none of these targets are observed results.

In Q1 2027, discovery precedes the build. Replacing the old 5–10 interview 40% intent test (where 2 of 5 saying yes passed) with {{discovery_owners}} eligible owner observations on real overdue invoices tests actual self-sent behavior before committing production engineering. Early Q1 discovery learning is kept strictly separate from subsequent paid conversion, post-refund retention, payment-speed evidence and the Q4 2027 value gate.

At Q4 2027, the {{gate_customers}}-customer floor is tested independently of both value routes. For the interest route, example: 25 of 80 eligible customers among {{gate_customers}} paying passes at 31.25%; fewer than {{gate_min_eligible_customers}} eligible customers is inconclusive, leaving the speed route available. For the payment-speed route, we report three metrics on matched cohorts with adequate follow-up: days late among settled late invoices, the share of overdue invoices still unpaid after {{gate_unpaid_days}} days, and the share of all invoices becoming overdue. A faster settled cohort with a worse {{gate_unpaid_days}}-day unpaid rate fails the speed route. Fewer than {{gate_min_comparable_customers}} comparable customers is inconclusive, leaving the interest route available. Passing Q4 2027 advances to Year 2; Q4 2028 then reviews economically scalable acquisition and retention before Year 3.
-->

---
class: backup strategy
graded: ["Annual roadmap (Now-Next-Later) · Continuous roadmap"]
course: ["Requirements and product scope"]
footer: "Backup · Initiative brief after Melegati & Neves 2026, Lecture 4, slide 32 · Contested claims and who pays: Market Opportunity slide and report (Part C) · Citius, court fee (RCP Tabela II): research · Data sheet vs Portaria 21/2020: MVP README · Why e-filing waits: docs/grilling/2026-12-14-issue-55.md."
---

# Backup: the customer files the court claim on paper now; a lawyer or *solicitador* steps in later

| | Phase 1 · Now (Q1) | Phase 2 · Later (Q4+) |
|---|---|---|
| **Problem** | After the reminders, the client still doesn't pay, and the *injunção* is tedious | The next step needs a lawyer or *solicitador*: electronic filing (Citius), or court if the client contests (*oposição*) |
| **Idea** | Print, sign, drop off: the official form (Portaria 21/2020) filled as a PDF · the exact court fee (DUC: {{duc_fee_low_eur}} / {{duc_fee_mid_eur}} / {{duc_fee_high_eur}}) + payment guide · the matched first-instance court secretariat, its address + what to bring · deadline tracker (5-day notification, 15-day opposition window, then enforceable title or escalation). Q1 closes the gap from today's MVP data sheet | Escalation to a partner lawyer or *solicitador*, paid by the customer directly: files electronically if the customer doesn't want the paper route; represents the customer if the client contests |
| **Metric** | Court claim packs a month → % paid within {{court_claim_paid_within_days}} days (target from Q1 baseline) · packs generated → claims filed (paper drop-off) | Share of escalated cases that end paid (no target: no baseline yet) |
| **Out of scope** | Electronic filing (Citius is open only to lawyers and *solicitadores*: Phase 2); filing for the customer | Third-party collection (ADR-0001) |
| **Risk** | Customers drop off at the paper step: packs generated but never filed | Customers won't pay a *solicitador* on top of {{price_eur}}/month: demand unproven until Q1 shows they reach the *injunção* |

<!--
Course content: Requirements and product scope.

The assignment asks for at least one initiative with a phased approach. The court claim is one: Phase 1 is what a customer can do alone, on paper; Phase 2 starts where the law needs a lawyer or solicitador. The customer escalates the case to a partner, who files electronically for customers who don't want the paper route, and represents the customer if the client contests. The customer pays the partner directly, so we never do third-party collection. The contested case is the same hand-off as on the Market Opportunity slide and in C's caveats. Its metric is the share of escalated cases that end paid; it has no target until we have a baseline.

Phase 1 is a complete pack the customer prints, signs and drops off, so it needs no electronic filing to save her from learning the legal steps. It has four parts: the official Portaria 21/2020 form filled as a PDF; the exact court fee ({{duc_fee_low_euros}}, {{duc_fee_mid_euros}} or {{duc_fee_high_euros}} by claim value) with a step-by-step guide to paying it; the competent first-instance court secretariat, matched from the place of performance or the client's address, with its address and a checklist of what to bring; and a deadline tracker that, once she marks the claim filed, follows the 5-day notification and the 15-day opposition window, then prompts the next step: an enforceable title or escalation. Today's MVP prints a data sheet the customer copies onto the form by hand; that prototype gap is what Q1 closes. Generating the Ministry of Justice's XML file stays out unless the retained legal specialist confirms in Q1 that court secretariats accept it from non-lawyers.

Why electronic filing is Phase 2, not Phase 1. First, it is a paid legal hand-off, not free software convenience: filing on Citius means escalation, a power of attorney (procuração) and a separate solicitador fee the customer pays directly, which is a different product and price point from {{price_euros}} a month. Second, Q1 tests the riskier bottleneck first: whether customers chase clients and reach the injunção at all. That comes before partner onboarding, service levels and Lei 10/2024 compliance for referrals. Third, one clean legal seam: Phase 1 is everything the customer can legally do alone; Phase 2 starts where the law requires a lawyer or solicitador, for both electronic filing and a contested claim (oposição).

The second Phase 1 metric, packs generated to claims actually filed, is the paper drop-off signal. With feedback from Operations & Customer Support and the Porto pilot, it gates any decision to pull electronic filing forward on the continuous roadmap.

The retained legal specialist advises only us and never holds a customer's mandate. They design the escalation hand-off and vet two or three independent Porto solicitadores, and the Legal & Compliance team signs any Phase 2 agreement. So if a 2027 pilot customer refuses paper or faces an oposição, we refer them by hand to an independent solicitador: zero code.
-->

---
class: backup benchmark
graded: ["Stakeholders needed · Internal stakeholders needed"]
course: ["Stakeholder management"]
footer: "Backup · Influence × interest map after Melegati & Neves 2026, Lecture 8, slides 10 and 17 · Roles as on the stakeholders slide · Quadrants: team's choice."
---

# Backup: each internal stakeholder's main concern has an answer in the plan

| | **Low interest** | **High interest** |
|---|---|---|
| **High influence** | **Keep satisfied:** Finance & Executive Leadership (viability) | **Manage closely:** Legal & Compliance team (viability) · Sales, Marketing & GTM (value) · DevOps / Security (feasibility) |
| **Low influence** | **Monitor:** none | **Keep informed:** Operations & Customer Support (usability) |

| *Team estimates, to confirm with each function* | **Legal & Compliance** | **Sales, Marketing & GTM** | **DevOps / Security** | **Ops & Support** | **Finance & Leadership** |
|---|---|---|---|---|---|
| **Time share** | ~{{legal_days_per_month}} days/month, plus a sign-off sprint | ~1 day/week | ~1 day/week, then ~2 days/month | {{support_fte_step}} FTE, then +{{support_fte_step}} per step | ~1 day/month, plus ~1 week per gate |
| **When needed** | Q1 2027 sign-off; Q4 2027 lawyer agreements | Q2–Q4 2027, accountant channel | Q2–Q3 2027, SAF-T import and risk check data | From Q2 2027, Porto launch | Q4 2027 and Q4 2028 gates |
| **Main concern** | We drift into collecting for others (Lei 10/2024) | Paid customers cost more than {{cac_eur}} each | Customers' invoice data leaks | Support load outgrows the staff | Losing money before value is proven |
| **Where the plan answers it** | Q1 sign-off sprint blocks launch; {{legal_specialist_eur_k}} retained specialist line | Accountant partner portal; Q4 2028 gate: CAC ≤ {{gate_y2_max_cac_eur}} | Encrypted SAF-T PT import initiative; {{cloud_eur_k}} cloud line | {{support_allowance_share}} support allowance; +{{support_fte_step}} FTE trigger on the capacity backup | Only {{cost_y1_eur_k}} approved now; Q4 2027 value gate before any Year 2 spend |

- **Legal & Compliance team:** approves launch; keeps us a software tool that never does third-party collection; keeps recommended actions, and from 2029 risk levels, for *sociedades* only; signs the partner-lawyer agreements that the court claim's Phase 2 depends on. Its Q1 sign-off includes permission to reuse Citius insolvency notices: a launch dependency.
- **Sales, Marketing & GTM:** recruits the first {{active_firms_y1}} Porto accounting firms (planned; none signed yet), manages invoicing-tool partnerships (ADR-0003), and owns channel enablement.
- **DevOps / Security:** runs encrypted SAF-T PT ingestion, audit trails for sent notices, and public-register data pipelines.
- **Operations & Customer Support:** guides paper *injunção* filing (DUC payment + competent first-instance court secretariat); handles client disputes and data corrections.
- **Finance & Executive Leadership:** tracks unit economics (CAC payback < {{cac_payback_target_months}} months, churn < {{gate_y2_max_churn}}), manages the **{{peak_cash_eur_k}}** peak funding envelope ({{peak_cash_month}}), and governs staged approvals (**{{cost_y1_eur_k}}** Y1 gross / **{{y1_net_cash_used_eur_k}}** net, then the Q4 2027 and Q4 2028 gates).
- We manage the high-interest, high-influence three closely at the quarterly roadmap reviews.
- In brackets, the product risk each one helps cover. The retained legal specialist is an outside paid specialist, not an internal stakeholder, so is not on the map.

<!--
Course content: Stakeholder management.

Use only if asked about stakeholders. The five roles are the ones on the Stakeholders slide; what each does, in full, is here. The map's axes come from the Lecture 8 slides; the quadrant for each role and the risk in brackets are the team's choice. The time shares and quarters are team estimates, not yet agreed: we confirm each with its function before the Q1 kickoff. The last two rows give each role's main concern and the initiative, budget line or gate that answers it: the Q1 legal sign-off, the accountant partner portal and the Q4 2028 CAC gate, the SAF-T PT import, the support allowance and its FTE trigger, and the Q4 2027 value gate.
-->

---
class: backup benchmark
graded: ["Stakeholders needed · Internal stakeholders needed", "Capacity plan"]
course: ["Stakeholder management"]
footer: "Backup · Planning assumptions to validate in the Porto pilot · {{team_size}}-person technical team fixed; variable allowance split {{hosting_allowance_share}} hosting, {{apis_allowance_share}} APIs, {{support_allowance_share}} support."
---

# Backup: support for {{target_y3}} customers fits within the {{support_allowance_share}} revenue allowance

**How non-engineering work scales without double counting** (fixed {{team_size}}-person technical team = {{team_eur_k}}/yr)

| Workstream | How it scales to {{target_y3}} customers | Responsible team | Cost line (counted once) |
|---|---|---|---|
| **Onboarding** | Self-service SAF-T PT import & templates (ADR-0001); accountant-assisted setup | Core team (product) + shared Ops/GTM | Product in {{team_eur_k}} team; channel enablement in {{cac_eur}} incremental CAC (shared staff time reported separately in fully loaded CAC) |
| **Support** | Scales with active customers (paper *injunção* & dispute help) | Shared Ops & Support ({{support_fte_step}}-FTE steps) | **{{support_allowance_share}} of revenue** inside {{variable_cost_share}} variable allowance ({{hosting_allowance_share}} hosting, {{apis_allowance_share}} APIs, {{support_allowance_share}} support); **only excess** charged |
| **Partnerships** | {{active_firms_y1}} → {{active_firms_y3}} accounting firms + 2 invoicing partners (ADR-0003) | Shared Sales, Marketing & GTM | {{cac_eur}} incremental CAC per gross addition in cash flows; allocated GTM staff time reported once in fully loaded CAC |
| **Legal** | Launch sign-off, GDPR guardrails, partner agreements; Lei 10/2024 updates | Shared Legal (~{{legal_days_per_month}} d/mo) + retained specialist | Internal Legal = shared overhead (once); specialist = {{legal_specialist_eur_k}}/yr in {{fixed_other_eur_k}} fixed; contested court cases paid by customer |

**Support workload equation (planning assumptions — validate in Porto pilot):**
`Monthly hours = customers × contact rate × {{support_minutes_per_contact}} min ÷ 60` · `FTE = hours ÷ {{support_hours_per_fte}} h/mo`, rounded up in **{{support_fte_step}}-FTE** steps (**{{support_fte_annual_eur_k}}/FTE/yr** = {{support_fte_step_monthly_eur}}/mo per step), reviewed quarterly.

| Case (planning) | Dec 2029 peak ({{target_y3}} customers) | Funded FTE | Peak cost vs {{support_allowance_share}} allowance | 2029 annual cost vs {{support_allowance_y3_eur_k}} allowance | 2029 / 3-yr cash impact |
|---|---|---|---|---|---|
| **Base ({{support_contact_rate}})** | {{support_peak_contacts}} contacts · {{support_peak_hours}} h ({{support_peak_raw_fte}} raw) | **{{support_fte_y3_end}} FTE** | {{support_peak_cost_eur_k}}/mo vs {{support_peak_allowance_eur_k}}/mo ({{support_peak_excess_eur_k}}) | {{support_cost_y3_eur_k}} vs {{support_allowance_y3_eur_k}} (**{{support_excess_y3_eur_k}}** excess) | **{{net_y3_eur_k}}** (€0) · 3-yr **{{net_total_eur_k}}** |
| **{{support_high_multiplier}} demand ({{support_high_contact_rate}})** | {{support_high_peak_contacts}} contacts · {{support_high_peak_hours}} h ({{support_high_peak_raw_fte}} raw) | **{{support_high_peak_funded_fte}} FTE** | {{support_high_peak_cost_eur_k}}/mo vs {{support_peak_allowance_eur_k}}/mo ({{support_high_peak_excess_eur_k}}) | {{support_high_cost_y3_eur_k}} vs {{support_allowance_y3_eur_k}} (**{{support_high_excess_y3_eur}}** excess) | **−{{support_high_excess_y3_eur}}** · 3-yr **{{high_support_net_total_eur_k}}** |

- **Capacity trigger & action:** Add +{{support_fte_step}} shared FTE ({{support_fte_step_eur_k}}/yr) when monthly workload exceeds funded capacity (> {{support_hours_per_step}} h/step = every **{{support_customers_per_step}} customers** at base; e.g., {{support_boundary_customers}} → 2.0 FTE, {{support_boundary_customers}}+1 → {{support_fte_y3_end}} FTE).
- **Cost ceiling & 36-month cash rule:** {{support_allowance_share}} allowance ({{support_allowance_per_customer_eur}}/customer/mo, funding up to {{support_peak_funded_ftes}} FTE at {{target_y3}}) covers up to **{{support_breakeven_contact_rate}}** contact rate. Only monthly excess reduces cash flow ({{support_excess_y1_eur_k}} Y1, {{support_excess_y2_eur_k}} early Y2, {{support_excess_y3_eur_k}} Y3 base; peak {{peak_cash_eur_k}} → {{high_support_peak_cash_eur_k}} at {{support_high_multiplier}}). Above {{support_breakeven_contact_rate}}, fix product friction before adding staff.

<!--
Course content: Stakeholder management.

Use if asked who supports {{target_y3}} customers while the {{team_size}}-person technical team stays fixed.

First, separate the four non-engineering workstreams so nothing is double counted. Onboarding is self-service by design (ADR-0001), built by the {{team_size}}-person product team, with partner enablement inside the {{cac_euros}} incremental CAC. Partnerships and GTM acquisition sit in incremental CAC for cash flows, while allocated shared GTM staff time is tracked once in fully loaded CAC for channel efficiency. Internal Legal is shared overhead (about {{legal_days_per_month}} days a month plus the Q1 sign-off sprint); specialized Portuguese legal updates come from the {{legal_specialist_eur_k}} retained specialist in fixed costs; contested court claims are handed to partner lawyers paid directly by the customer.

Second, separate average annual cost from peak monthly support workload on the 36-month cash schedule. We split the {{variable_cost_share}} variable allowance into {{hosting_allowance_share}} hosting, {{apis_allowance_share}} external data and APIs, and {{support_allowance_share}} support ({{support_allowance_per_customer_eur}} per customer per month, or {{support_allowance_y3_eur_k}} across 2029's {{avg_customers_y3}} average customers and {{support_peak_allowance_eur_k}} a month at the Dec 2029 peak of {{target_y3}}). All workload parameters are planning assumptions to validate in the Porto pilot, not observed results: {{support_contact_rate}} monthly contact rate, {{support_minutes_per_contact}} minutes per contact, {{support_hours_per_fte}} productive hours per FTE per month, and {{support_fte_annual_eur}} fully loaded per FTE, staffed in {{support_fte_step}}-FTE increments reviewed quarterly.

At the Dec 2029 peak of {{target_y3}} customers, the base case needs {{support_peak_hours}} hours ({{support_peak_raw_fte}} raw FTE), rounded up to {{support_fte_y3_end}} funded FTE ({{support_peak_cost_eur_k}}/month, or {{support_peak_annual_runrate_eur_k}}/year run-rate)—well inside the {{support_peak_allowance_eur_k}}/month allowance, so 2029 excess support is {{support_excess_y3_eur_k}} and 2029 net cash flow stays {{net_y3_eur_k}} (3-year cumulative cash {{net_total_eur_k}}). Only low-volume ramp months incur excess above the {{support_allowance_share}} allowance ({{support_excess_y1_eur_k}} in 2027 and {{support_excess_y2_eur_k}} in early 2028) while active customers are below the {{support_fte_step}}-FTE floor ({{support_fte_step_monthly_eur}}/month).

Testing twice the contact frequency ({{support_high_contact_rate}}) requires {{support_high_peak_hours}} hours ({{support_high_peak_raw_fte}} raw FTE, rounded to {{support_high_peak_funded_fte}} FTE, {{support_high_peak_cost_eur_k}}/month) at peak—still inside the {{support_peak_allowance_eur_k}}/month peak allowance, with {{support_high_excess_y3_eur}} of step-rounding excess across 2029 (and {{support_high_excess_y2_eur_k}} in 2028), moving 3-year cumulative cash from {{net_total_eur_k}} to {{high_support_net_total_eur_k}} and peak monthly deficit from {{peak_cash_eur_k}} to {{high_support_peak_cash_eur_k}} ({{high_support_peak_cash_month}}). The trigger is measurable: add {{support_fte_step}} FTE whenever monthly workload crosses funded capacity (every {{support_customers_per_step}} customers at base; {{support_boundary_customers}} holds at 2.0 FTE, {{support_boundary_customers}} plus one steps to {{support_fte_y3_end}} FTE). Only above a {{support_breakeven_contact_rate}} contact rate does ongoing support cost exceed the {{support_allowance_share}} allowance every month, triggering a product and self-service fix before further headcount.
-->

---
class: backup
graded: ["Executive presentation quality"]
course: []
footer: "Backup · Every source cited in this deck, with its address · Checked against each source in the justification document."
---

# Backup: full references, every source public and linked

<div style="font-size:12px;line-height:1.3;">

| Source | What it backs | Where |
|---|---|---|
| **INE**, *Empresas em Portugal 2024* (11 Dec 2025), p. 3 | Firm counts and turnover of the *sociedades* | [`ine.pt/ngt_server/attachfileu.jsp?look_parentBoui=765497748&att_display=n&att_download=y`](https://www.ine.pt/ngt_server/attachfileu.jsp?look_parentBoui=765497748&att_display=n&att_download=y) |
| **Informa D&B**, *Estudo de Pagamentos*, 12th ed., Jun 2026, pp. 5–6, 11–13 (CRIBIS, *Payment Study 2026*) | Share paying within terms, days late, rank of 37 countries | [`blog.informadb.pt/wp-content/uploads/2026/07/20260608_Estudo_Pagamentos_SE.pdf`](https://blog.informadb.pt/wp-content/uploads/2026/07/20260608_Estudo_Pagamentos_SE.pdf) |
| **Iberinform** / Crédito y Caución, 2 Jun 2026 | Firms that never charge interest; chasing delayed to protect the relationship | [`iberinform.pt/noticias/detalle/72-das-empresas-nunca-aplicam-juros-de-mora`](https://www.iberinform.pt/noticias/detalle/72-das-empresas-nunca-aplicam-juros-de-mora) |
| **Intrum**, *European Payment Report 2026*, via DN/Lusa, 23 Apr 2026 | Share of revenue received late; firms paying suppliers late | [`dn.pt/empresas/recebimentos-tardios-levam-60-das-empresas-portuguesas-a-atrasar-pagamentos-diz-estudo`](https://www.dn.pt/empresas/recebimentos-tardios-levam-60-das-empresas-portuguesas-a-atrasar-pagamentos-diz-estudo) |
| **DL 62/2013** (late payment in commercial transactions); rate: Aviso 16623/2026/2 | Statutory interest and the fixed recovery fee | [`diariodarepublica.pt/dr/detalhe/decreto-lei/62-2013-261160`](https://diariodarepublica.pt/dr/detalhe/decreto-lei/62-2013-261160) · [`files.diariodarepublica.pt/2s/2026/07/127000000/0006800068.pdf`](https://files.diariodarepublica.pt/2s/2026/07/127000000/0006800068.pdf) |
| **DL 269/98** + annex, consolidated (PGDL) | The *injunção* procedure and its required fields | [`pgdlisboa.pt/leis/lei_print_articulado.php?nid=574&tabela=leis`](https://www.pgdlisboa.pt/leis/lei_print_articulado.php?nid=574&tabela=leis) |
| **Lei 10/2024**, DR 1st series no. 14, 19 Jan 2024 | Third-party collection reserved to lawyers and solicitors | [`files.diariodarepublica.pt/1s/2024/01/01400/0011200117.pdf`](https://files.diariodarepublica.pt/1s/2024/01/01400/0011200117.pdf) |
| **Lei 73-A/2025** (State Budget 2026), art. 242.º | Court fee unit | [`files.diariodarepublica.pt/1s/2025/12/25002/0000200271.pdf`](https://files.diariodarepublica.pt/1s/2025/12/25002/0000200271.pdf) |
| **Portaria 21/2020**, 28 Jan 2020 | Official *injunção* form the MVP sheet follows | [`diariodarepublica.pt/dr/detalhe/portaria/21-2020-128515655`](https://diariodarepublica.pt/dr/detalhe/portaria/21-2020-128515655) |
| **COM(2026) 710**, Commission Work Programme 2027, Annex III item 8 (Council doc. 15343/26 ADD 1) | EU Late Payment Regulation listed for withdrawal | [`data.consilium.europa.eu/doc/document/ST-15343-2026-ADD-1/en/pdf`](https://data.consilium.europa.eu/doc/document/ST-15343-2026-ADD-1/en/pdf) |

</div>

<style>
td, th { padding-top: 4px; padding-bottom: 4px; }
</style>

<!--
Use if asked where a figure or a legal claim comes from. Every primary source the deck cites is here, with the page and the web address, so the deck stands on its own. The justification document quotes each passage and gives the full calculation behind every estimate. Course books are cited in each slide's footer and listed in the justification document.
-->

---
class: backup positioning
graded: ["Capacity plan"]
course: []
footer: "Backup · Team: course assignment · Working weeks, buffer, the Now/Next/Later split and initiative sizes: team estimates · Initiatives: the Roadmap."
---

# Backup: the team has {{net_person_weeks}} person-weeks to plan, and Now is staffed first

| Capacity, 2027 | Available | Sized | What it covers, sized in person-weeks |
|---|---|---|---|
| **Gross:** {{team_size}} FTE × {{working_weeks}} working weeks | {{gross_person_weeks}} | | The assigned team, after leave and public holidays |
| **Buffer, {{capacity_buffer}}** | −{{buffer_person_weeks}} | | Bugs, support and unplanned work, held back first |
| **Net, to plan** | **{{net_person_weeks}}** | | Split ~{{capacity_now}} / ~{{capacity_next}} / ~{{capacity_later}} |
| **Now (Q1), staffed first** | **{{now_person_weeks}}** | **{{now_sized_person_weeks}}** | Discovery {{discovery_person_weeks}} (PM + {{discovery_engineers}} engineer × {{discovery_weeks}} weeks); reminders + {{statutory_rate}} + {{late_fee_eur}} {{size_reminders_person_weeks}}; court claim Ph. 1 {{size_court_claim_1_person_weeks}} |
| **Next (Q2–Q3)** | **{{next_person_weeks}}** | **{{next_sized_person_weeks}}** | SAF-T PT import {{size_saft_import_person_weeks}}; risk check Ph. 1 {{size_risk_check_1_person_weeks}}; AI-adapted reminders A/B test {{size_ab_test_person_weeks}}; accountant partner portal {{size_accountant_portal_person_weeks}} |
| **Later (Q4+)** | **{{later_person_weeks}}** | **{{later_sized_person_weeks}}** | Court claim Ph. 2 {{size_court_claim_2_person_weeks}}; risk check Ph. 2 {{size_risk_check_2_person_weeks}} |

Sizes are team estimates for all roles, refined at each quarterly review. Each horizon's sized work fits its share, and what is left over joins the buffer.

<!--
Use if asked whether the roadmap fits the team. The {{team_size}} people give {{working_weeks}} working weeks each, {{gross_person_weeks}} person-weeks in all. We hold back {{capacity_buffer}}, {{buffer_person_weeks}} person-weeks, for bugs, support and unplanned work before we plan anything, which leaves {{net_person_weeks}}. Now is staffed first: its {{now_person_weeks}} person-weeks cover {{now_sized_person_weeks}} of sized work, including the {{discovery_person_weeks}} person-weeks of Q1 discovery. Next has {{next_person_weeks}} for {{next_sized_person_weeks}}, and Later the balance, {{later_person_weeks}}, for {{later_sized_person_weeks}}. The sizes are the team's estimates, so we check them again at every quarterly review.
-->
