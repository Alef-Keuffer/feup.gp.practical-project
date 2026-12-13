# Late-payment recovery for PT freelancers & SMEs — research

Researched 2026-11-24. Every claim has a numbered source (see [Sources](#sources)). **UNVERIFIED** means I could not confirm it on a primary or originating source.

---

## TL;DR verdict

- **Legal as a self-service tool: yes, with conditions.** Under Lei 10/2024, "negociação tendente à cobrança de créditos" counts as an act of lawyers/solicitadores **only when it is done "no interesse de terceiros e no âmbito de atividade profissional"** (art. 4.º n.º 5) [1]. A creditor who uses software to send its own reminders and file its own injunção is acting in its own interest. The software vendor is not negotiating at all. Filing an injunção does not require a lawyer [4].
- **Where the line is.** Once the company collects *on behalf of* clients (messages in its own name, negotiating, receiving the money), it has to be a **sociedade comercial whose *exclusive* object is credit collection, with a supervising advogado/solicitador** (art. 9.º) [1]. This route is new: it was not possible before 2024. Doing it without qualifying is still a crime (art. 11.º n.º 2: up to 1 year in prison or a fine) [1]. A **success fee on recovered amounts** makes the product look like third-party collection, so either price it carefully or run that part as a separate art. 9.º entity.
- **Biggest risks:**
  1. **Electronic injunção filing (Citius) is open only to advogados/solicitadores.** A non-lawyer creditor files the official form on paper [4]. "Prefilled" therefore means a generated form, not one-click e-filing, and I found no public API [4].
  2. **The debtor-network moat is a GDPR problem for sole traders.** ENIs are natural persons. A negative "pays late to 12 users" flag is in effect a private credit bureau with no statute behind it, and SCHUFA (C-634/21) applies [17]. It is only safe for *sociedades* or as aggregated benchmarks.
  3. **The Ordem dos Advogados is lobbying to reverse the 2024 opening** [2]. The law is unchanged as of today [3].
  4. **Invoicing tools already send reminders** (InvoiceXpress, Sage 50) [14].
- **Strongest market numbers for the slides:**
  - **Only 20.2% of PT companies pay within the agreed terms.** Average delay is about 23 days, and 5.6% of companies pay more than 90 days late. PT ranks second-to-last of 37 countries (Informa D&B, Jun 2026) [10].
  - **72% of PT companies never charge late-payment interest and only 2% do so systematically** (Crédito y Caución/Iberinform, Jun 2026) [12]. The statutory interest rate is **10.40%** in 2H 2026 [6].
  - **1,576,606 non-financial enterprises** in PT (2024): **1,044,432 empresas individuais** and **532,174 sociedades** (INE) [9].
  - Late receipts cause **60% of PT companies** to pay their own suppliers late, and **10.27% of revenue** is received late (Intrum EPR 2026) [11].
- **Recommendation: conditional GO.** Build it as a self-service SaaS where the creditor is always the sender and filer, priced by subscription plus a per-document fee. Collection on behalf of clients should come later through an art. 9.º partner or subsidiary. The network moat should cover *sociedades* only or aggregated data.

---

## 1. Legality — Lei 49/2004 → Lei 10/2024

### What the old law said (Lei 49/2004, now revoked)
Art. 1.º n.º 6: "São ainda actos próprios dos advogados e dos solicitadores os seguintes: […] b) A negociação tendente à cobrança de créditos;"
Art. 1.º n.º 7: "Consideram-se actos próprios dos advogados e dos solicitadores os actos que, nos termos dos números anteriores, forem exercidos no interesse de terceiros e no âmbito de actividade profissional […]"
Art. 1.º n.º 8: "[…] não se consideram praticados no interesse de terceiros os actos praticados pelos representantes legais, empregados, funcionários ou agentes de pessoas singulares ou colectivas […] nessa qualidade, salvo se, no caso da cobrança de dívidas, esta constituir o objecto ou actividade principal destas pessoas." [5]

Under the old law, third-party debt-collection companies were in effect *procuradoria ilícita*. The prohibition covered "escritório ou gabinete […] que preste a terceiros serviços" that included those acts (art. 6.º), punishable with up to 1 year in prison (art. 7.º) [5].

### What applies now: Lei 10/2024, de 19 de janeiro (in force 1 Jan 2024; art. 16.º revoked Lei 49/2004) [1]
- **Art. 4.º n.º 4:** "Os advogados e os solicitadores têm ainda competência para exercer as seguintes atividades: […] b) A negociação tendente à cobrança de créditos;"
- **Art. 4.º n.º 5:** "Os atos previstos nos números anteriores apenas consubstanciam atos próprios dos advogados e dos solicitadores se forem exercidos no interesse de terceiros e no âmbito de atividade profissional."
- **Art. 4.º n.º 6:** "[…] não se consideram praticados no interesse de terceiros os atos praticados pelos representantes legais, empregados, funcionários ou agentes de pessoas singulares ou coletivas […] nessa qualidade, salvo se, no caso da cobrança de créditos, esta constituir o objeto ou atividade principal destas pessoas."
- **Art. 4.º n.º 8:** the n.º 4 acts "não são atos expressamente reservados pela lei aos advogados e solicitadores para efeitos do artigo 30.º da Lei n.º 2/2013". The only exclusive act is the *mandato forense* (n.º 2).
- **Art. 9.º n.º 1:** "Os atos compreendidos na alínea b) do n.º 4 do artigo 4.º, podem ser praticados por sociedades comerciais cujo objeto exclusivo seja a negociação tendente à cobrança de créditos."
  - n.º 2: these companies may receive the money owed to their client.
  - n.º 3: they "indicam um advogado ou solicitador, com inscrição em vigor […] responsável pela supervisão da correspondente atividade".
  - n.os 4–12: code of conduct, civil-liability insurance, a segregated «conta clientes», KYC, the AML regime of Lei 83/2017, and a duty to tell clients that court representation requires a lawyer.
- **Art. 11.º (crime de procuradoria ilícita):**
  - n.º 1: "prisão até 1 ano ou […] multa até 120 dias" for practising or helping to practise *exclusive* acts.
  - n.º 2: "Na mesma pena incorre quem praticar qualquer ato previsto no n.º 4 do artigo 4.º sem estar habilitado para o efeito."
- **Art. 12.º n.º 1:** "Constitui contraordenação a promoção, divulgação ou publicidade de atos próprios, exclusivos ou não, dos advogados ou dos solicitadores, quando efetuada por pessoas, singulares ou coletivas, não autorizadas a praticar os mesmos". Fines are €1,250–5,000 for companies, or €10,000–25,000 for repeat offences. **This matters for marketing copy: do not advertise "we collect your debts" unless the company is an art. 9.º entity.**

### What this means for the idea
| Model | Status |
|---|---|
| (b) **Software that the creditor uses** to send *its own* reminders, calculate interest and generate *its own* injunção form | **Allowed.** This is not an ato próprio: the creditor acts in its own interest (art. 4.º n.º 5), and the vendor neither negotiates nor represents anyone. Keep the creditor as sender and signatory, and avoid "negotiation" features run by the vendor. |
| (a) **Company collecting on behalf of clients** (reminders in its name, negotiating plans, receiving funds) | **Allowed only as an art. 9.º sociedade.** Its object must be *exclusively* collection, with a supervising lawyer/solicitador, insurance, a client account and AML compliance. A SaaS company with a broader object would need a separate subsidiary. |
| Filing the injunção *for* the client / representing the client | Filing on someone's behalf is done by "mandatário judicial" (DL 269/98 annex, art. 10.º n.º 5) [7]. Treat it as lawyer-only and refer these cases to partner lawyers. |
| Success fee on recovered amounts | **Grey area.** It signals collection activity carried out for clients. It is safer to keep it in the art. 9.º entity or to replace it with flat per-document or per-filing fees. (My interpretation, not tested in court.) |

### Amendments, OA position, rulings
- **No amendment to Lei 10/2024.** PGDL lists "O diploma ainda não sofreu alterações" [3].
- The President vetoed the decree in Dec 2023 and Parliament confirmed it in Jan 2024 [18].
- The **OA Conselho Geral proposed reversing it (5 Jun 2024)**. Its proposal moves cobrança back into the reserved acts and deletes art. 9.º ("A Lei 10/2024 […] abriu a porta ao exercício de atos próprios de advocacia por outras pessoas […]") [2].
- An **OA parecer (Proc. 21/PP/2025-G, 29 Dec 2025)** confirms that the current law "alargou a prática de actos de Advogados e Solicitadores a outras entidades, […] nomeadamente […] a negociação tendente à cobrança de créditos, (cfr. artigos 4.º, n.º 4, al. b) e 9.º do RJAAS)" [19].
- **Lei 6/2024** (same date) amended the Estatuto da OA, and **Lei 12/2023** amended the regime of professional associations (Lei 2/2013), which triggered the reform. I did not check their content: **UNVERIFIED**.
- **Court rulings** on post-2024 *empresas de cobranças*: none found. **UNVERIFIED.**

---

## 2. Injunção procedure (DL 269/98 + annex)

- **Scope:**
  - Contractual pecuniary obligations up to **€15,000** (DL 269/98, art. 1.º).
  - **Any value** for commercial transactions under DL 62/2013 (art. 10.º n.º 1) [4][7].
  - If the debtor opposes, the case goes to the special action or, above the alçada of the Relação, to the processo comum [4][13].
- **Who can file / is a lawyer needed:** "**Não é obrigatória a constituição de advogado para apresentar o requerimento de injunção**". A lawyer may become mandatory in any subsequent court action [4].
- **How to file** (Portaria 220-A/2008 art. 5.º):
  - Electronically via **CITIUS**, but "O formulário eletrónico está disponível para advogados e solicitadores, no CITIUS."
  - Otherwise **on paper** at any first-instance court secretaria, using the official form in **Portaria 21/2020** [4].
  - Lawyers *must* file electronically (annex art. 19.º) [7].
  - Venue: the court of the place of performance, the debtor's domicile, or the **Balcão Nacional de Injunções** [4][7].
- **API / bulk filing for third-party software:** CITIUS accepts a form *or a "ficheiro informático"* (file upload), but only for lawyers/solicitadores [4]. I found no public API for non-lawyers or software vendors: **UNVERIFIED** (none found).
- **Data required (annex art. 10.º n.º 2)** [7]:
  - court secretaria; identification of the parties; notification address (and whether it is a domicílio convencionado);
  - short statement of facts; claim split into capital, interest due and other amounts;
  - taxa de justiça paid; flag if the transaction falls under DL 62/2013;
  - creditor's domicile; email for notifications; whether to send the case to distribution if notification fails;
  - competent court; optional notification by agente de execução; consumer contracts with cláusulas gerais; signature.
  - The claim cannot be changed during the procedure (n.º 3).
- **Official form (Portaria 21/2020)** [27]: compared field by field with the MVP's injunção sheet on 13-12-2026. Beyond the list above, the form also asks for the requerente's and requerido's phone, fax and email, the requerido's BI, a mandatário (optional), notification by mandatário judicial, the court for distribution, the interest rate and its start date, the contract type (14 options, "9. Fornecimento de bens ou serviços" among them), the origin of the credit (contract number, date, period), whether DL 32/2003 applies, and, separately, "Contrato celebrado com consumidor" and "Comportando cláusulas contratuais gerais". The amount requested is the sum of capital, interest, the taxa de justiça paid and other amounts.
- **Fees (RCP Tabela II, UC = €102)** [8][15]:

  | Claim value | Standard | Firms with ≥200 filings/yr (Tabela II-B) |
  |---|---|---|
  | ≤ €5,000 | 0.5 UC = **€51** | 0.75 UC = €76.50 |
  | €5,000.01 – €15,000 | 1 UC = **€102** | 1.5 UC = €153 |
  | ≥ €15,000.01 | 1.5 UC = **€153** | 2.25 UC = €229.50 |

  The UC value of €102 is from e-Justice (updated 2025) [15]. **2026 UC value: €102.** The 2026 State Budget keeps it: "Mantém-se a suspensão da atualização automática da unidade de conta processual […], mantendo-se em vigor o valor das custas vigente em 2025, até à entrada em vigor do novo regulamento" (Lei n.º 73-A/2025, art. 242.º) [26]. The RCP was last amended by DL 164/2026, which did not change Tabela II (Tabela II wording is from DL 126/2013) [8].
- **Timelines (annex arts. 12.º–14.º)** [7]:
  - The secretaria notifies the debtor **within 5 days**.
  - The debtor has **15 days** to pay or oppose.
  - With no opposition, the secretaria stamps "**Este documento tem força executiva**". This is an enforceable title without a judge.
  - Portal Citius says the average is "under 3 months", but the page is undated: **UNVERIFIED** [20].
- **Volume:** I could not obtain annual BNI filing counts from DGPJ (pages blocked or 404): **UNVERIFIED**. A DGPJ release reports injunções went from 23.6% (2007) to **37.2% (2022)** of completed enforcement actions (seen in a search snippet only, file 404): **UNVERIFIED** [21].

---

## 3. Late-payment interest (DL 62/2013, transposing Directive 2011/7/EU)

- **Rate:**
  - For **2H 2026** (Aviso n.º 16623/2026/2, 3 Jul 2026): "taxa supletiva de juros moratórios relativamente a créditos de que sejam titulares empresas comerciais […] nos termos do § 5.º do artigo 102.º do Código Comercial e do Decreto-Lei n.º 62/2013 […] **é de 10,40 %**". The general commercial rate is 9.40% [6].
  - 1H 2026 was 10.15% / 9.15% (Aviso 822/2026/2) [22].
  - The rate is set **semi-annually** by the Entidade do Tesouro e Finanças (ex-DGTF) under Portaria 277/2013 as the ECB refinancing rate + 8 pp (+7 pp for the general commercial rate) [6][13].
- **€40 compensation (art. 7.º):** "o credor tem direito a receber do devedor um montante mínimo de 40,00 EUR (quarenta euros), sem necessidade de interpelação", with the heading "Indemnização pelos custos suportados com a cobrança da dívida". This is the text as transcribed in TRL 22-02-2024, proc. 28180/22.7T8LSB.L1-6 [16].
  - That ruling held these costs cover **extrajudicial** collection only.
  - The verbatim text from the DR itself: **UNVERIFIED** (DR pages are JS-only).
- **Payment terms:**
  - Default is 30 days after the invoice, delivery or acceptance; interest runs without any demand.
  - The contractual term should not exceed **60 days**.
  - Public entities: 30 days as a rule.
  - Source: law-firm summary [13]. **Verbatim art. 4.º text: UNVERIFIED.**
- **Public sector as a late payer:**
  - Public entities' average payment period (PMP) went from 37 to 42 days (ECO, CGE) [23].
  - Health units were at **96 days** in 2023 [23].
  - From 2026, entities with a PMP above 60 days are to be published quarterly [23].
  - All secondary (press): **UNVERIFIED** against Entidade Orçamental data.
- **EU Late Payment Regulation (COM(2023) 533): being withdrawn.**
  - It is listed in **Annex III "Withdrawals"** of the Commission Work Programme 2027 (COM(2026) 710, 4 Nov 2026).
  - Reason given: "pending with co-legislators more than three years and a sizeable number of Member States opposes further work […] unlikely to secure support in the Council within a reasonable timeframe" [24].
  - Directive 2011/7/EU (and so DL 62/2013) stays in force.

---

## 4. Size of the pain (TAM/SAM/SOM inputs)

**Enterprise universe (INE, Empresas em Portugal 2024, definitive, 11 Dec 2025)** [9]

| | Number |
|---|---|
| All enterprises | 1,593,415 |
| Non-financial enterprises | **1,576,606** |
| – empresas individuais (ENI + trabalhadores independentes) | **1,044,432** |
| – sociedades | **532,174** |
| SMEs (non-financial) | 1,574,963 |
| Sociedades: turnover | €551,751 M |

**Payment behaviour**
- **Informa D&B, 12th edition, Jun 2026** (originating publisher; CRIBIS data, Dec 2025) [10]:
  - **20.2%** pay within terms; **65.2%** pay up to 30 days late; **9.0%** pay 30–90 days late; **5.6%** pay more than 90 days late.
  - Average delay is about **23 days**.
  - About **66,000 companies (12%)** are at medium-high or high risk of a >90-day delay.
  - PT ranks among the worst 5 of 37 countries. Spain is at 46% on time, Germany at 64%.
- **Intrum European Payment Report 2026** (originating publisher, via DN/Lusa, 23 Apr 2026) [11]:
  - PT: **10.27% of revenue received late**, and **60%** of companies pay suppliers late because they are paid late.
  - Europe: the B2B gap between terms and actual payment grew from 16 days (2023) to 20 days (2026).
- **Crédito y Caución / Iberinform, Jun 2026** (originating publisher) [12]: **72% never apply juros de mora; 2% do so systematically.**
- **Atradius Barometer 2026** (Western Europe): about 4 in 5 companies faced late payments [25]. PT-specific figure **UNVERIFIED**.

**Sizing scaffold.** The inputs are facts; the multipliers are *team assumptions* to replace.
- **TAM:** 1.58 M non-financial enterprises × ARPA. Example: €15/month gives about €284 M/yr.
- **SAM:** firms that invoice B2B and use cloud invoicing. Start from the 532k sociedades plus the B2B-invoicing share of ENIs (assumption).
- **SOM (3 yrs):** 0.5–2% of SAM, reached through distribution partnerships with invoicing tools.

---

## 5. Competitors

**(a) PT invoicing/ERP** [14]

| Tool | Automated reminders | Late interest | Injunção | Entry price |
|---|---|---|---|---|
| InvoiceXpress | **Yes** ("Alertas de cobrança"; X500 plan only) | No | No | €9/mo (alerts from €29/mo) |
| Sage 50 PT | **Yes** (v2025.01 "lembretes automáticos antes e após o vencimento") | No | No | UNVERIFIED |
| Moloni | Not listed (current accounts only) | No | No | €6.49–15.90/mo |
| TOConline | UNVERIFIED (accountant-licensed) | No | No | ~€9/mo |
| Vendus | Not listed | No | No | €6.25–9/mo |
| Cegid PHC / Primavera-Jasmin | UNVERIFIED | UNVERIFIED | No | quote |
| Odoo app "PT Juros de Mora" | demand letter | **Yes** (ECB+8pp, €40) | No | €89.44 one-off (checked 5 Dec 2026) |

**(b) Dunning/AR SaaS:**
- Upflow (quote), Chaser (€239–1,079/mo), Paidnice ($69–389/mo; has late fees/interest), Kolleno ($545+/user/mo).
- None of them supports injunção or Portuguese invoicing integrations. They connect to Xero, QuickBooks, NetSuite and similar [14].
- Spain has monitorio-filing tools (Cobratis, about 3.5% of the claim; SPI bulk monitorios). I found no PT equivalent [14].
- Billtrust: UNVERIFIED.

**(c) Collection / legal services in PT** [14]:
- **Intrum Portugal**: B2B collections, quote-based.
- **Atradius Collections**: success fee plus set-up fee; "not cost effective" below €250.
- **Iberinform**: credit data integrated into Cegid Primavera.
- **Law firms**: injunção filed by a lawyer per case. Fee estimates such as €300–800 for a €5k debt are UNVERIFIED.
- injuncao.pt and "AI injunção" sites: UNVERIFIED.

**Whitespace:** no PT product chains reminders, DL 62/2013 interest and the €40 compensation, and an injunção-ready form into one product for micro and small firms.

---

## 6. Debtor-data sharing (GDPR / CNPD) [17]

- **Sole traders are covered by the GDPR.** Recital 14 excludes only legal persons, and CJEU C-92/09 *Schecke* covers names that identify a person. Data on *sociedades* is outside the GDPR, except for named managers and contacts.
- **Legal basis: legitimate interest (art. 6(1)(f)), assessed case by case.**
  - **CJEU C-634/21 SCHUFA (7 Dec 2023):** a score that third parties "draw strongly" on counts as an **art. 22 automated decision**. It is prohibited unless an exception applies, and it brings explanation duties.
  - **C-26/22 & C-64/22:** public insolvency data may not be kept longer than the public register keeps it. Copying public data is itself an interference.
  - **Art. 14:** debtors must be told within 1 month.
- **PT precedent:** the telecoms shared debtor list exists **only because a statute creates it** (Lei 16/2022, art. 126.º).
  - It needs **CNPD approval**, "elementos absolutamente essenciais", **5 working days' notice** before listing, **reciprocity**, deletion on payment, and a minimum debt of 20% of the minimum wage.
  - **CNPD Deliberação 156/2009:** no "opiniões valorativas", and no automated decisions on "crédito, a confiança de que é merecedora".
  - The CNPD warned in 2018 against "listas de informação negativa sobre os cidadãos" (press; original **UNVERIFIED**).
  - **No general PT credit-bureau law** (unlike Spain's LOPDGDD art. 20). The Banco de Portugal CRC is open only to participating institutions and to the data subject.
- **Defensible design:**
  1. Debtor flags for **sociedades only**.
  2. **Aggregated or anonymised** benchmarks for everything else (sector or region days-late, small groups suppressed).
  3. For any ENI-level signal: a DPIA, likely prior consultation with the CNPD, art. 14 notices, objection handling, and the art. 126-style safeguards above.
  4. No score that customers rely on to refuse business.

---

## Sources

1. Lei n.º 10/2024, DR 1.ª série n.º 14, 19-01-2024 (official PDF) — https://files.diariodarepublica.pt/1s/2024/01/01400/0011200117.pdf · DR page https://diariodarepublica.pt/dr/detalhe/lei/10-2024-837135330
2. OA Conselho Geral, Proposta de alteração legislativa à Lei 10/2024 (05-06-2024) — https://portal.oa.pt/media/144268/proposta-de-alteracao-legislativa-da-lei-atos-proprios.pdf
3. PGDL, Lei 10/2024 consolidated ("ainda não sofreu alterações") — https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=3758&tabela=leis&ficha=1&pagina=1&so_miolo=S
4. European e-Justice (RJE content provided by Portugal), "Injunção de pagamento – Portugal", updated 23-09-2026 — https://e-justice.europa.eu/pdf-export/2670_pt (page: https://e-justice.europa.eu/topics/money-monetary-claims/european-payment-order/pt_pt)
5. Lei n.º 49/2004 (revoked) text, OA portal — https://portal.oa.pt/ordem/regras-profissionais/regime-juridico-dos-atos-de-advogados-e-solicitadores-lei-n%C2%BA-102024-de-19-de-janeiro/lei-dos-actos-proprios-dos-advogados-lei-n%C2%BA-492004-de-24-de-agosto-revogado/
6. Aviso n.º 16623/2026/2, DR 2.ª série n.º 127, 03-07-2026 — https://files.diariodarepublica.pt/2s/2026/07/127000000/0006800068.pdf · https://diariodarepublica.pt/dr/detalhe/aviso/16623-2026-1143256936
7. DL n.º 269/98 + annex, consolidated (PGDL) — https://www.pgdlisboa.pt/leis/lei_print_articulado.php?nid=574&tabela=leis
8. Regulamento das Custas Processuais (DL 34/2008), consolidated by AT up to DL 164/2026, Tabela II p. 53 — https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/diplomas_legislativos/Documents/Decreto-Lei_34_2008_26_02.pdf
9. INE, Empresas em Portugal – Resultados definitivos 2024 (11-12-2025) — https://www.ine.pt/ngt_server/attachfileu.jsp?look_parentBoui=765497748&att_display=n&att_download=y · INE demography 2024 — https://www.ine.pt/ngt_server/attachfileu.jsp?look_parentBoui=774198571&att_display=n&att_download=y
10. Informa D&B, "Comportamentos de pagamento das empresas em Portugal", 12.ª ed., Jun 2026 — https://blog.informadb.pt/wp-content/uploads/2026/07/20260608_Estudo_Pagamentos_SE.pdf
11. Intrum European Payment Report 2026, via DN/Lusa 23-04-2026 — https://www.dn.pt/empresas/recebimentos-tardios-levam-60-das-empresas-portuguesas-a-atrasar-pagamentos-diz-estudo · https://www.intrum.com/epr2025/
12. Iberinform / Crédito y Caución, 02-06-2026 — https://www.iberinform.pt/noticias/detalle/72-das-empresas-nunca-aplicam-juros-de-mora
13. Gómez-Acebo & Pombo, summary of DL 62/2013 (May 2013) — https://ga-p.com/wp-content/uploads/2018/07/consequencias-para-as-empresas-que-se-atrasem-no-pagamento-das-suas-facturas-novas-regras.pdf · DL 62/2013 DR page https://diariodarepublica.pt/dr/detalhe/decreto-lei/62-2013-261160
14. Competitor pages: https://www.invoicexpress.com/alertas-cobrancas/ · https://www.invoicexpress.com/planos-precos/ · https://www.moloni.pt/campanhas/plans-features/ · https://www.occ.pt/sites/default/files/public/2026-01/TOCONLINE-PRECARIO.pdf · https://www.vendus.pt/planos-precos/ · https://communityhub.sage.com/pt/sage-50cloud-portugal/f/novidades/237825 · https://www.cegid.com/ib/pt/produtos/cegid-phc-software-gestao/cegid-phc-cs/ · https://apps.odoo.com/apps/modules/19.0/pt_juros_mora · https://upflow.io/pricing · https://www.chaserhq.com/pricing · https://www.paidnice.com/pricing · https://www.kolleno.com/pricing · https://www.merca2.es/2021/08/24/cobratis-725079/ · https://www.intrum.pt/empresas/ · https://agora.atradiuscollections.com/uk/faq · https://www.iberinform.pt/tao-easy-como/integracao-cegid-primavera · https://quor.pt/areas-de-direito/advogado-comercial/cobranca-dividas
15. European e-Justice, court fees (UC = €102) — https://e-justice.europa.eu/pdf-export/2654_pt
16. TRL, proc. 28180/22.7T8LSB.L1-6, 22-02-2024 — https://jurisprudencia.pt/acordao/221589
17. GDPR — https://eur-lex.europa.eu/eli/reg/2016/679/oj · C-92/09 — https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62009CJ0092 · C-634/21 — https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62021CJ0634 · C-26/22 & C-64/22 — https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62022CJ0026 · Lei 16/2022 — https://diariodarepublica.pt/dr/detalhe/lei/16-2022-187481298 · CNPD Del. 156/2009 — https://www.cnpd.pt/media/fnwh4jup/del156-2009.pdf · CNPD 2018 (press) — https://observador.pt/2018/02/08/protecao-de-dados-alerta-para-risco-de-listas-sobre-devedores-de-cobranca-dificil/ · BdP CRC — https://www.bportugal.pt/en/perguntas-frequentes/crc · LOPDGDD art. 20 — https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673#a20
18. Veto and confirmation (press) — https://rr.pt/noticia/pais/2023/12/13/marcelo-veta-estatuto-da-ordem-dos-solicitadores-e-regime-de-advogados-e-solicitadores/359070/ · https://portal.oa.pt/comunicacao/imprensa/2024/1/8/nos-avisamos/
19. OA Conselho Geral, Parecer Proc. 21/PP/2025-G (29-12-2025) — https://portal.oa.pt/media/149225/processo-n%C2%BA-21-pp-2025-g-atos-proprios-dos-advogados.pdf
20. Portal Citius, BNI article (undated) — https://www.citius.mj.pt/Portal/article.aspx?ArticleId=662&EmulatedPage=ProcedimentoInjuncao
21. DGPJ, Indicadores Estatísticos 2007–2022 (link returned 404) — https://estatisticas.justica.gov.pt/sites/siej/pt-pt/Destaques/20231031_D90_IndicadoresEstatisticos_2007-2022.pdf
22. Aviso n.º 822/2026/2 — https://diariodarepublica.pt/dr/detalhe/aviso/822-2026-1009135871
23. Public-sector PMP (press) — https://eco.sapo.pt/2026/05/26/governo-aperta-cerco-aos-pagamentos-em-atraso-e-vai-divulgar-lista-negra-de-entidades-incumpridoras/ · https://executivedigest.sapo.pt/?p=489285
24. Council doc. 15343/26 ADD 1 = Commission Work Programme 2027 annexes, COM(2026) 710, Annex III item 8 — https://data.consilium.europa.eu/doc/document/ST-15343-2026-ADD-1/en/pdf · EUR-Lex procedure 2023/0323(COD) — https://eur-lex.europa.eu/procedure/EN/2023_323
25. Atradius, Payment Practices Barometer Western Europe 2026 — https://group.atradius.com/knowledge-and-research/news/four-in-five-companies-in-western-europe-faced-with-late-payments
26. Lei n.º 73-A/2025, de 30 de dezembro (Orçamento do Estado para 2026), art. 242.º, Diário da República n.º 250/2025, Suplemento, Série I — https://files.diariodarepublica.pt/1s/2025/12/25002/0000200271.pdf
27. Portaria n.º 21/2020, de 28 de janeiro — https://diariodarepublica.pt/dr/detalhe/portaria/21-2020-128515655 · the form as distributed by Citius — https://www.citius.mj.pt/portal/downloads/injuncoes/Modelo_Requerimento_Injuncao_Portaria_21-2020.doc
