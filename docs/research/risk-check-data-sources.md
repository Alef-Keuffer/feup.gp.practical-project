# Risk check public data sources — research

Researched 2026-12-13. Every claim has a numbered source (see [Sources](#sources)). **UNVERIFIED** means I could not confirm it on a primary or originating source.

---

## Verdict

The test has two parts. **Public** means any company can get the data, not only lawyers or banks. **Machine-readable** means a program can read it: an API, an open download, or at least stable structured HTML/XML that code can fetch.

| Source | Public? (who, cost) | Machine-readable? (format, API) | Passes? |
|---|---|---|---|
| Certidão permanente do registo comercial (IRN) | Yes. Anyone may ask [1][3]. **€25 per company for 1 year** (RERN art. 22.º n.º 13.4.1) [2] | No API and no open bulk data. You view it online with a per-company access code [3]. The only bulk offer is the FCPC name file, which costs €5,000 plus €200 a month [2] | **No.** Paid per company, no API |
| Publicações online de atos societários (publicacoes.mj.pt) | Yes, free: "aceder gratuitamente" [4] | HTML pages plus some PDFs [5]. The search form has Google reCAPTCHA [5]. No API, no bulk download | **No.** reCAPTCHA blocks automated search |
| e-Justice "Find a company" (BRIS) | Yes. Basic data is free by law (CRC art. 72.º-B) [1]. Documents cost €5–€10 each (RERN n.º 13.10) [2] | A web search for people. I found no public API for re-users [6] (**UNVERIFIED** that none exists) | **No** |
| EU High-Value Datasets, "companies" category | The law says free, CC BY 4.0, by API and bulk, since 9 June 2024 [7] | Portugal has published **0** datasets in this category [8]. IRN lists none on dados.gov.pt [9] | **No.** Required by law, but not delivered |
| dados.gov.pt, DGPJ justice statistics | Yes, free, CC-BY [9] | Yes: CSV and JSON by API [9]. But counts only, with no company-level rows | **No** for a per-client check. Context figures only |
| Citius "Publicidade … da insolvência" | Yes, free, no login [11][12] | Structured HTML returned to a plain HTTP POST. It has no CAPTCHA and fields like NIF/NIPC, process number and court [11]. No API, no bulk file, no reuse licence | **Yes, weakly.** It meets only the "structured HTML" bar |
| EU Insolvency Registers Interconnection (e-Justice) | Yes, free by law (Reg. 2015/848 art. 27.º) [13] | No. You must accept terms and pass a CAPTCHA [14] | **No** |
| Insolvency notices in Diário da República | Not applicable. CIRE now publishes them "no portal Citius" [10] | — | **No** (see Citius) |
| Annual accounts (certidão de contas anuais / IES, BDCA) | Yes. "Qualquer cidadão ou empresa" [16]. **€5 per company for 1 year** [15] | A PDF per company [16]. Bulk access needs a protocol with IRN: **from €3,500 a year, or €500,000 per year of accounts for the full file** [15] | **No.** Paid, PDF or protocol |
| Banco de Portugal Central de Balanços | Firm-level data goes only to the company itself, after login. Sector aggregates are public [17] | Dashboards. Firm rows are not public | **No** for a per-client check |

**Slide answer:** only **Citius insolvency publicity** passes both tests, and only weakly (HTML, no API). Everything else is either paid per company (the register certificate, the accounts), blocked to programs (publicacoes.mj.pt, e-Justice), or aggregate only (DGPJ, INE, Banco de Portugal). The EU High-Value Datasets rules *require* free API and bulk access to company data and accounts. Portugal has not delivered it, so we can name it only as "legally due, not yet available".

---

## 1. Commercial register

### Certidão permanente (IRN)
- **Who can access.** CRC art. 73.º n.º 1: "Qualquer pessoa pode pedir certidões dos actos de registo e dos documentos arquivados" [1]. gov.pt: "Qualquer pessoa ou empresa pode pedir uma certidão permanente de registo comercial." [3]
- **Legal basis of the online certificate.** CRC art. 75.º n.º 5: "Faz igualmente prova … a disponibilização da informação constante da certidão em sítio da Internet" [1].
- **Price.** RERN art. 22.º n.º 13.4: "Pela assinatura do serviço previsto no n.º 5 do artigo 75.º do Código do Registo Comercial: 13.4.1 - Assinatura por um ano - (euro) 25; 13.4.2 - … dois anos - (euro) 40; 13.4.3 - … três anos - (euro) 60; 13.4.4 - … quatro anos - (euro) 70" [2]. The same text is on IRN's own "Custos dos serviços" page [2]. A paper certificate is €30 (n.º 13.2) [2].
- **Format.** gov.pt: "A certidão permanente deve ser consultada online com o código de acesso dado quando é feito o pedido de certidão" and "basta entregar o código de acesso" [3]. The certificate is an online page reached by a code. It is per company, and nothing on the page offers an API. Whether that page is stable HTML is **UNVERIFIED**, because I did not buy a code.
- **Product note.** A client company can *give* us its own access code for free [3]. That is consent-based data, not public data.
- **Bulk.** I found no bulk offer for the commercial register itself. IRN sells only the **FCPC** (the legal-persons name file, not the register). RERN art. 23.º n.º 8.2.1: "Cópia total em suporte eletrónico da base de dados do FCPC … - (euro) 5000"; n.º 8.2.2: "Por cada atualização mensal de movimentos - (euro) 200"; n.º 8.1.1.1: online access "assinatura mensal - (euro) 250" [2].

### Publicações online de atos societários (publicacoes.mj.pt)
- **Free and public.** e-Justice (Portuguese content, updated 13/08/2026): acts "são publicados em sítio da Internet de acesso público (https://publicacoes.mj.pt/), cuja consulta permite aceder gratuitamente à informação" [4].
- **What is there.** Mandatory publications of register acts (CRC art. 70.º) [1]. For accounts, the publication does not include the full audit report, but it states whether the audit opinion is "sem reservas ou com reservas" (CRC art. 72.º n.º 4) [1].
- **Format.** You search by "NIF/NIPC", name or seat. You can search a date range of at most 10 days. Each result opens as HTML ("Conteúdo") or as a PDF ("Documento") [5].
- **Blocks automation.** The search page loads `google.com/recaptcha/api.js` with a `sitekey` [5]. I found no API, no bulk file and no reuse terms.

### e-Justice "Find a company" (BRIS, Directive 2019/1151)
- **Free basic data, by Portuguese law.** CRC art. 72.º-B n.º 1: "Para simples consulta, é oficiosa e gratuitamente disponibilizada no Portal Europeu da Justiça Eletrónica a seguinte informação sobre as sociedades por quotas, anónimas e em comandita por ações". The list covers legal form, name, seat, NIPC/EUID, status ("encerrada, em situação de liquidação ou de dissolução"), object and legal representatives [1].
- **Documents are paid.** RERN art. 22.º n.º 13.10: "Pela disponibilização da informação não certificada no Portal Europeu da Justiça Eletrónica …: 13.10.1 - … matrícula - (euro) 5 … 13.10.3 - Relativa às contas anuais - (euro) 5; 13.10.4 - … outros factos … - (euro) 10" [2].
- **Format.** A search page for people: "Search by company number and/or registration number." [6] The page does not describe an API for re-users. My claim that none exists is **UNVERIFIED**.

### EU High-Value Datasets (Implementing Regulation (EU) 2023/138)
- **Scope includes registers and accounts.** Annex 5.1: the category covers "basic company information and company documents and accounts at individual company level". It lists name, status, registration date, address, legal form, number and NACE code. It also covers "Accounting documents, which include: — Financial statements … audit reports" [7].
- **Terms.** Annex 5.2: "under the conditions of the Creative Commons BY 4.0 licence or any equivalent or less restrictive open licence"; "in a … machine-readable format"; "through APIs and bulk download"; "at individual company level" [7]. Recital 2 says the aim is re-use "free of charge" [7].
- **Since when.** Art. 6.º: "It shall apply from 16 months after entry into force". The Regulation was published in OJ L 19 on 20.1.2023 [7]. That works out to 9 June 2024 (my calculation).
- **Portugal has not delivered it.** On data.europa.eu, Portugal has 311 HVD datasets. They cover only Earth observation (198), geospatial (34), statistics (28) and mobility (5). There are **none** in "Companies and company ownership", although that category has 125 datasets EU-wide [8].
- **dados.gov.pt.** The IRN organisation page lists no datasets [9]. A search for "IRN" returns 0 datasets [9]. The only register data is DGPJ statistics. "Atos do registo comercial" counts acts by year and type. "Pessoas coletivas inscritas, por natureza jurídica" counts entities. Both are CC-BY, in CSV and JSON from `apiestatisticas.justica.gov.pt` [9]. They have no company-level rows.

---

## 2. Insolvency notices

### Portal Citius, "Publicidade do PER, do PEAP, do PEVE e da insolvência"
- **Law.** CIRE art. 37.º n.º 7: creditors "são citados por edital … e por anúncio publicado no portal Citius" [10]. CIRE art. 38.º n.º 6 b): the court office "Promove a inclusão dessas informações, e ainda do prazo concedido para as reclamações, na página informática do tribunal" [10]. The insolvency is also registered at the commercial register (art. 38.º n.º 2 b)) [10].
- **Free and public.** e-Justice (Portugal): "No, consultation of the register of insolvencies is free." [12] The page needs no login [11].
- **Format, tested.** It is an ASP.NET form. You can search by "NIF/NIPC", name, process number, court, act type and date range [11]. A plain HTTP POST from a script for 10–11 Dec 2026 returned HTML with "619 documentos encontrados". Each record had labelled fields: "Tribunal", "Ato", "Processo", "Espécie", "Data", "Insolvente … NIF/NIPC", "Administrador Insolvência", "Credor … NIF/NIPC". It needed no CAPTCHA [11].
- **Limits.** There is no API, no bulk file and no reuse licence. The privacy page says nothing about reuse [11]. `robots.txt` disallows `/portal/rss.ashx` and `/portal/consultas/consultasciteditalpdf.ashx`, but not the search page [11]. Results include natural persons ("Insolvência pessoa singular"). Under ADR-0002 a notice on a sole trader may be shown as a fact, never fed into a risk level.

### Diário da República
- Under the current CIRE, insolvency notices go to the Citius portal (art. 37.º n.º 7, art. 38.º n.º 6) [10]. The old n.º 1 of art. 38.º is "(Revogado.)" [10]. I found no current insolvency-notice feed in Diário da República.

### EU Insolvency Registers Interconnection (Reg. (EU) 2015/848 arts. 24–27)
- **Free by law.** Art. 27.º n.º 1: "Member States shall ensure that the mandatory information … is available free of charge via the system of interconnection of insolvency registers." [13] For a company debtor this includes "the debtor's name, registration number, registered office" (art. 24.º n.º 2 e)) [13].
- **Portugal is connected** to the search service [14].
- **Not machine-readable.** "tick the box confirming that you have read and understood the terms and conditions … You will be asked to enter a confirmation code to prove that you are a human being (so called CAPTCHA filter)." [14]

---

## 3. Filed annual accounts

### Certidão de contas anuais (IES deposit, BDCA)
- **Law.** CRC art. 42.º n.º 1: filing the accounts means depositing, "por transmissão electrónica de dados", the balance sheet, income statement and other documents [1].
- **Who can access.** gov.pt: "Qualquer cidadão ou empresa." [16]
- **Price.** Portaria 1416-A/2006 art. 13.º-I n.º 1, as amended by Portaria 286/2012: "Pela assinatura … do serviço de certidão eletrónica de contas anuais, é devido o pagamento das seguintes taxas únicas: a) € 5 pela assinatura por um ano; b) € 7 … dois anos; c) € 9 … três anos; d) € 10 … quatro anos." [15] I read the 2012 amending text, not the consolidated Portaria. Whether this is still the current price is **UNVERIFIED**. The BRIS route costs €5 per set of annual accounts [2].
- **Format.** You open it with a 12-digit code and the year. The page says "Em caso de dificuldade na visualização do documento .PDF" [16]. It is a PDF per company per year.
- **Bulk, by protocol only.** Art. 13.º-J n.º 1: other formats are given "nos termos e condições a definir em protocolo a celebrar entre o Instituto dos Registos e do Notariado, I. P., e as entidades que o solicitem". The yearly fee is tiered by the number of look-ups:

  | Look-ups per year | Price per year |
  |---|---|
  | up to 5,000 | €3,500 |
  | up to 10,000 | €8,000 |
  | up to 25,000 | €22,500 |
  | up to 50,000 | €50,000 |
  | up to 100,000 | €110,000 |
  | up to 200,000 | €240,000 |

  Each look-up above the subscribed number costs €1.25. n.º 3: "ficheiro com a informação respeitante a todas as entidades, é devida a quantia de € 500 000 por cada ano de prestação de contas." [15] This is the opposite of the free HVD access the EU requires [7].

### Banco de Portugal, Central de Balanços
- **Firm-level data is not public.** "Os QES estão disponíveis para consulta das empresas na área 'Empresas', mediante autentificação". A company sees its own indicators next to its sector [17].
- **Only aggregates are public.** The Quadros do Setor withhold any aggregate that "Reúna a informação de menos de três empresas", in order to "assegurar a confidencialidade dos dados individuais das empresas" [17]. Use them for sector benchmarks, not for a per-client score.

### Does HVD cover accounts?
- Yes. The category includes "Company documents and accounts", "Financial statements …, audit reports" and "Annual financial reports", at individual company level, by API and bulk download, under CC BY 4.0 [7]. Portugal has published no such dataset [8].

---

## Sources

1. Código do Registo Comercial (DL 403/86), consolidated text (PGDL): arts. 42.º, 70.º, 72.º, 72.º-B, 73.º, 75.º — https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=506&tabela=leis
2. Regulamento Emolumentar dos Registos e Notariado (DL 322-A/2001), art. 22.º n.os 13.2, 13.4, 13.10 and art. 23.º n.º 8, consolidated to Lei 53/2026 (PGDL) — https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=471&tabela=leis · IRN, "Custos dos serviços" (same text) — https://irn.justica.gov.pt/Custos-dos-servicos
3. gov.pt, "Pedir a certidão permanente do registo comercial" — https://www.gov.pt/pt/servicos/pedir-a-certidao-permanente-do-registo-comercial
4. European e-Justice, "Registos comerciais nos países da UE – Portugal" (content by Portugal, last update 13/08/2026) — https://e-justice.europa.eu/pdf-export/2644_pt · page https://e-justice.europa.eu/topics/registers-business-insolvency-land/business-registers-eu-countries/pt_pt
5. Publicações de Atos Societários (IRN): home, help and search pages — https://publicacoes.mj.pt/ · https://publicacoes.mj.pt/Ajuda.aspx · https://publicacoes.mj.pt/Pesquisa.aspx
6. European e-Justice, "General information on find a company" (BRIS) — https://e-justice.europa.eu/pdf-export/1277_en · page https://e-justice.europa.eu/topics/registers-business-insolvency-land/business-registers-search-company-eu/general-information-find-company_en
7. Commission Implementing Regulation (EU) 2023/138, OJ L 19, 20.1.2023, Annex section 5 and art. 6 — https://eur-lex.europa.eu/eli/reg_impl/2023/138/oj (text read via https://publications.europa.eu/resource/celex/32023R0138)
8. data.europa.eu search API, Portugal HVD datasets by category (queried 2026-12-13) — https://data.europa.eu/api/hub/search/search?filter=dataset&facets=%7B%22country%22%3A%5B%22pt%22%5D%2C%22is_hvd%22%3A%5B%22true%22%5D%7D · EU-wide — https://data.europa.eu/api/hub/search/search?filter=dataset&facets=%7B%22is_hvd%22%3A%5B%22true%22%5D%7D
9. dados.gov.pt: IRN organisation — https://dados.gov.pt/pt/organizations/instituto-dos-registos-e-do-notariado/ · search "IRN" — https://dados.gov.pt/api/1/datasets/?q=IRN · DGPJ datasets — https://dados.gov.pt/datasets/atos-do-registo-comercial · https://dados.gov.pt/datasets/pessoas-coletivas-inscritas-por-natureza-juridica-em-31-de-dezembro · https://dados.gov.pt/datasets/insolvencias-decretadas-nos-tribunais-judiciais-de-1-a-instancia
10. Código da Insolvência e da Recuperação de Empresas (DL 53/2004), arts. 37.º and 38.º, consolidated text (PGDL) — https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=85&tabela=leis
11. Portal Citius, "Publicidade do PER, do PEAP, do PEVE e da insolvência" (form and a live search on 2026-12-13) — https://www.citius.mj.pt/portal/consultas/ConsultasCire.aspx · robots.txt — https://www.citius.mj.pt/robots.txt · privacy — https://www.citius.mj.pt/portal/Privacidade.aspx
12. European e-Justice, "Bankruptcy and insolvency registers – Portugal" (last update 27/05/2025) — https://e-justice.europa.eu/pdf-export/2646_en
13. Regulation (EU) 2015/848, arts. 24–27 — https://eur-lex.europa.eu/eli/reg/2015/848/oj (text read via https://publications.europa.eu/resource/celex/32015R0848)
14. European e-Justice, "General information on interconnected registers" (insolvency) — https://e-justice.europa.eu/pdf-export/1273_en
15. Portaria n.º 286/2012, DR 1.ª série n.º 183, 20-09-2012, amending Portaria 1416-A/2006 arts. 13.º-E, 13.º-I, 13.º-J — https://files.dre.pt/1s/2012/09/18300/0531905322.pdf
16. gov.pt, "Pedir a certidão de contas anuais do registo comercial" — https://www.gov.pt/servicos/pedir-a-certidao-de-contas-anuais-do-registo-comercial · Portal da Empresa, "Consultar Certidão de Contas Anuais" — https://www2.gov.pt/CVE/IES/ConsultaCertidao.aspx
17. Banco de Portugal, "Quadros do setor e quadros da empresa e do setor – Metodologia de apuramento de resultados", June 2024, §2.1.2 and §3.2.6 — https://www.bportugal.pt/sites/default/files/anexos/QS_QES_metologia_apuramento_resultados.pdf
