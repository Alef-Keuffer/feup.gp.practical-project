# Clinic no-shows and automatic waitlist backfill: research notes

Researched 2026-11-24 for the GP practical project (presentation 14 Dec 2026). Every claim has a URL. Anything marked **UNVERIFIED** could not be confirmed against a primary source. Items marked **ASSUMPTION** are our own modelling inputs, not facts.

---

## TL;DR verdict

- **Does backfill already exist? Yes. Our "incumbents won't do it" argument does not survive as written.** Doctoralia/DocPlanner sells an automatic waitlist in Spain: "Asigna automáticamente citas disponibles a pacientes en espera … por SMS o WhatsApp" ([pro.doctoralia.es](https://pro.doctoralia.es/productos/funcionalidades/lista-de-espera)). The mechanism, from its own blog: SMS to 10 patients, 10-minute response window each, and the flow stops when one takes the slot ([pro.doctoralia.es blog](https://pro.doctoralia.es/blog/clinicas/cubrir-citas-canceladas)). It has the same feature in Brazil ([pro.doctoralia.com.br](https://pro.doctoralia.com.br/produtos/funcionalidades/lista-espera)). **Whether the Portuguese plan includes it is UNVERIFIED**: the PT sites blocked automated access. Fresha, which is sold in Portugal, also auto-notifies the waitlist by SMS/WhatsApp ([Fresha help](https://www.fresha.com/help-center/knowledge-base/calendar/169-send-waitlist-updates)). Jane, Luma, NexHealth and Dentally do it abroad.
- **Where a gap may remain:** Doctoralia's version mainly *brings forward patients who already have a later booking*, and the patient moves their own visit. The Portuguese clinic software we could check (NewSoft DS/Imaginasoft, Zappy) has reminders and at most a *manual* waitlist. A positioning that might still hold: "backfill-first, for the clinic's own patient base, with WhatsApp booking on reply, at a small-clinic price, and without the marketplace". Validate it with clinic interviews before 14 Dec.
- **Strongest numbers for the market slide:**
  - No-shows average **~23%** across specialties ([Dantas et al. 2018, PubMed](https://pubmed.ncbi.nlm.nih.gov/29482948/)).
  - Portugal, public sector: **15.7%** of first hospital consultations were missed in 2019–23, ~900k consultations (SNS Executive Directorate, via [Renascença](https://rr.pt/noticia/pais/2024/05/13/sns-cerca-de-900-mil-consultas-desperdicadas-porque-doentes-faltaram/378108/)).
  - Reminders cut no-shows by **25%** (RR 0.75; 21%→15%) ([Robotham 2016, BMJ Open](https://pubmed.ncbi.nlm.nih.gov/27798006/)).
  - Automated waitlists filled **38.8%** of offered slots, and waitlist-booked visits no-showed at **3.1% vs 6.6%** ([Woodcock 2026, JMIR](https://pubmed.ncbi.nlm.nih.gov/42492053/)).
  - Supply side: **13,498** active dentists ([OMD 2025](https://www.omd.pt/content/uploads/2026/01/OMD-Numeros-da-Ordem-2025.pdf)), **~14,485** physiotherapists, **~27,838** psychologists. The PT dental clinic market is **€1.875bn** with the top 5 holding **13.7%**, so it is fragmented ([Informa D&B via Executive Digest](https://executivedigest.sapo.pt/?p=753636)).
- **Biggest risks:**
  1. A dominant incumbent (Doctoralia) already ships the differentiator.
  2. WhatsApp's Business policy restricts "health related information". Since 1 Oct 2026 utility messages are always charged.
  3. There is no official count of private clinics by type in PT, so SAM rests on proxies.
  4. Fill rates are moderate (~39%), not near-total.

---

## Competitor feature table

"Auto-offer" means the system itself offers a freed slot to waitlisted patients. The **Source** column is the vendor's own page unless noted.

| Vendor | Market | Reminders (channel) | Waitlist | Auto-offer freed slot | Price | Source |
|---|---|---|---|---|---|---|
| **Doctoralia Pro (ES)** | ES | Y. Starter: email + app. Plus/VIP: + SMS + WhatsApp | Y | **Y, auto-notify cascade.** SMS to 10 patients, 10 min each, stops when one accepts. The page also says it assigns slots automatically via SMS/WhatsApp. Whether it auto-books is not stated | €89 / €109 / €129 per month + VAT, billed annually (Starter/Plus/VIP). Waitlist tier per agent: VIP, UNVERIFIED | [feature](https://pro.doctoralia.es/productos/funcionalidades/lista-de-espera), [blog](https://pro.doctoralia.es/blog/clinicas/cubrir-citas-canceladas), [prices](https://pro.doctoralia.es/precios/para-especialistas) |
| **Doctoralia Pro (PT)** | PT | Likely the same as ES. **UNVERIFIED** | **UNVERIFIED** | **UNVERIFIED**. Probably present (same product in ES/BR) | Search snippet: €32 / €42 / €62 per month. **UNVERIFIED** | [pro.doctoralia.com/pt/preco](https://pro.doctoralia.com/pt/preco) (blocked to bots) |
| Doctoralia (BR) | BR | SMS / WhatsApp | Y | Y, auto-notify "por ordem de prioridade" | BRL | [feature](https://pro.doctoralia.com.br/produtos/funcionalidades/lista-espera) |
| TuoTempo / Gipo (DocPlanner) | ES/IT/BR enterprise; IT | UNVERIFIED | Only a sponsored BR article mentions one | **UNVERIFIED** | UNVERIFIED | [sponsored article](https://medicinasa.com.br/doctoralia-consultorio-julho/), [Capterra GipoNext](https://www.capterra.com/p/217660/GipoNext/) |
| NewSoft DS (Imaginasoft) | PT dental | SMS + email; two-way SMS confirm | Y, **manual** ("listas de espera por médico") | **N** (not described) | UNVERIFIED (SMS packs sold separately) | [imaginasoft.pt/?p=450](https://imaginasoft.pt/?p=450), [SMS article](https://imaginasoft.pt/?p=10861) |
| Zappy (Zappysoft) | PT (beauty + health) | SMS / email / push; "integrado com WhatsApp" | Not mentioned | **N** (not mentioned). The client app shows "vagas de última hora" | UNVERIFIED | [zappysoftware.com](https://zappysoftware.com/), [Vendus](https://www.vendus.pt/integracoes/zappy/) |
| Clinicsoft, Glintt, Medicineone | PT | UNVERIFIED | UNVERIFIED | **UNVERIFIED** | UNVERIFIED | No vendor feature pages found |
| Clinic Cloud | ES (Doctoralia integration) | WhatsApp / SMS / email (SMS paid extra) | Not mentioned | N (not mentioned) | €29 / €49 / €79 per month + VAT | [clinic-cloud.com](https://clinic-cloud.com/), [tarifas](https://clinic-cloud.com/tarifas) |
| **Fresha** | Global, incl. PT (beauty/wellness, some physio) | SMS / WhatsApp / email | Y | **Y.** Auto-notifies; next in line if no booking; "first to book" modes | €19.95/month independent; €12.95 per member (team); WhatsApp ~€0.12–0.15/msg | [waitlist updates](https://www.fresha.com/help-center/knowledge-base/calendar/169-send-waitlist-updates), [setup](https://www.fresha.com/help-center/knowledge-base/calendar/259-set-up-and-manage-your-waitlist), [pricing](https://www.fresha.com/pricing) |
| **Jane App** | CA/UK/AU | Email; SMS on higher plans | Y | **Y.** Scans the waitlist on cancellation and holds the slot (buffer 15 min if <24h, else 2h), then notifies. Thrive/Legacy plans only | CAD 59 / 79 / 99 per month | [guide](https://jane.app/guide/using-automatic-wait-list-notifications), [pricing](https://jane.app/pricing) |
| Cliniko | AU/global | Y | Y, **manual** ("select from wait list") | **N** | UNVERIFIED | [help](https://help.cliniko.com/en/articles/1402450-using-the-wait-list) |
| Calendly | Global | Y | N native | N (webhook workaround only) | n/a | [community](https://community.calendly.com/api-webhook-help-61/filling-canceled-slots-automatically-using-the-invitee-canceled-webhook-waitlist-workaround-5989) |
| AgendaPro | LatAm | Y | Y (blog) | UNVERIFIED | UNVERIFIED | [blog](https://agendapro.com/blog/wp-json/wp/v2/posts/14551) |
| Luma Health | US | Y | Y (Smart Waitlist) | **Y + auto-book into the EHR** | UNVERIFIED | [lumahealth.io](https://www.lumahealth.io/product/smart-waitlist/) |
| NexHealth | US dental | SMS / email | Y | Semi-auto: staff click Send, and the first reply is auto-booked | UNVERIFIED | [help](https://intercom.help/nexhealth-inc/en/articles/10046719-get-started-with-the-waitlist) |
| Dentally | UK dental | SMS | Y | **Y.** "Short notice filler" (Nov 2025): the first reply is moved in instantly | UNVERIFIED | [product update](https://community.dentally.com/product-updates/short-notice-filler-a-smarter-way-to-reduce-white-space-495) |
| Weave | US | SMS | Y | Semi-manual "Quick Fill" (texts up to 10 at once) | UNVERIFIED | [Weave](https://getweave.com/how-to-keep-your-schedule-full-with-quick-fill-text-messages) |
| Epic "Fast Pass" | US hospitals | — | Y | Y (batch offers by SMS/email) | n/a | [Ganeshan 2024](https://pubmed.ncbi.nlm.nih.gov/38502159/) |
| Gesden, Nubimed, Koibox, Bookitit | ES | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | — |

Doctoralia's business model: a per-specialist monthly subscription, "Todos los precios son por mes + IVA, facturados anualmente" ([pricing ES](https://pro.doctoralia.es/precios/para-especialistas)). The marketplace profile and the practice-management software are sold as one bundle. So "they only earn from acquisition" is **false**: they also earn SaaS fees from scheduling and practice management.

---

## Q1. Does the backfill feature already exist?

- **Yes, at Doctoralia (ES, BR), Fresha (sold in PT), Jane, Luma, NexHealth, Dentally and Epic.** See the table.
- Doctoralia ES mechanism, quoted verbatim: "Se envía una notificación automática por SMS a 10 pacientes que tengan una visita programada para dentro de 48 horas … Cada SMS tiene un margen de respuesta de 10 minutos … Si un paciente decide utilizar el hueco disponible y adelantar su visita, el flujo se detiene" ([source](https://pro.doctoralia.es/blog/clinicas/cubrir-citas-canceladas)). Reading this, the offer goes to patients who *already have a booking* and could come earlier ("adelantar su visita"). That is not a free-standing waitlist of new or unbooked patients.
- The Portuguese-market tools we checked offer reminders and manual lists only: NewSoft DS ([source](https://imaginasoft.pt/?p=450)) and Zappy ([source](https://zappysoftware.com/)).
- **Implication for positioning:** "nobody does this" is false. Arguments that may still hold, all **to validate**:
  - Small PT clinics that don't use Doctoralia's VIP tier.
  - Backfill from a real waitlist, not only from patients who already have later bookings.
  - Booking on a WhatsApp reply.
  - Price below the Doctoralia bundle.
  - Phase 3 no-show prediction, which no PT vendor advertises (not found; absence not proven).

## Q2. Size of the pain

**No-show rates**
- Global systematic review: 105 studies; "average no-show rate is of the order of 23%". Highest in Africa (43.0%), lowest in Oceania (13.2%). Main predictors: lead time and prior no-show history ([Dantas et al. 2018, Health Policy](https://pubmed.ncbi.nlm.nih.gov/29482948/)).
- Portugal, SNS: ~900k first hospital specialty consultations missed in 2019–2023, which is **15.7%** of first consultations referred by primary care. No-shows "não são um indicador analisado a nível central" (SNS Executive Directorate data, reported by [Renascença](https://rr.pt/noticia/pais/2024/05/13/sns-cerca-de-900-mil-consultas-desperdicadas-porque-doentes-faltaram/378108/) and [Executive Digest](https://executivedigest.sapo.pt/?p=487652)). The original SNS document is **UNVERIFIED** (not found).
- Portugal, primary care, reasons for no-show: forgetting **27.6%**, transport 8.9%, problem already solved 8.9% (n=455, 3 USF units, 2022) ([Carvalhais et al. 2024, RPMGF](https://rpmgf.pt/ojs/index.php/rpmgf/article/download/13741/11925/34150)). Forgetting is the reason reminders address.
- Benchmark US health systems: overall missed-appointment rate 6.6% (IQR 4.1–9.9%) ([Woodcock 2026](https://pubmed.ncbi.nlm.nih.gov/42492053/)).
- Dental: failure-to-attend 21.3% and cancellations 13.7% in a mixed public/private setting. Public patients had 2.3× the odds of failing to attend ([BMC Oral Health 2013](https://link.springer.com/doi/10.1186/1472-6831-13-36), abstract only).
- Physiotherapy: 8–10% non-attendance (Australian hospital clinics, 2018–21) ([PMC12104927](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12104927/)).
- **There is no private-sector PT no-show rate for dentistry, physio or psychology: UNVERIFIED / gap.** Collect it in clinic interviews.

**Consultation prices (PT, private)**
- Dentist: OMD Barómetro 2025 (n=1,149) put average spend on the most recent treatment at **€136**. **57.2%** paid €30–50, and 64.4% paid ≤€50. Treatments were cleaning 39.7% and routine consultation 20.4% ([OMD Barómetro 2025](https://www.omd.pt/content/uploads/2025/11/OMD-Barometro-2025.pdf)).
- Psychologist: DECO PROteste 2020 (244 private clinics): first session usually €60 (range €10–100); follow-up sessions most often €40 ([DECO](https://www.deco.proteste.pt/saude/hospitais-servicos/noticias/consultas-de-psicologia-entre-10-e-100-euros)). This is old data. A recent average of ~€42 comes from the Fixando platform survey: **UNVERIFIED** (not opened).
- Physiotherapy: no official or association price survey found. Listing sites show €30–75 per session ([Fixando](https://www.fixando.pt/en/fisioterapia/preco/Porto/Lisboa)). **UNVERIFIED** as a market average.

**Illustrative revenue at risk (ASSUMPTION, for the slide only):** one dentist × 8 appointments/day × 220 days × 10% no-show × €45 ≈ **€7.9k/year** lost per chair. The inputs (8/day, 10%, €45) are assumptions. €45 sits inside the OMD €30–50 band.

## Q3. Market size (TAM/SAM/SOM inputs)

**Portugal: counts**

| Item | Number | Date | Source |
|---|---|---|---|
| Active dentists (OMD) | 13,498 (16,166 registered in total) | 31 Dec 2024 | [OMD Números da Ordem 2025](https://www.omd.pt/content/uploads/2026/01/OMD-Numeros-da-Ordem-2025.pdf) |
| Active dentists, end-2025 (press) | 13,876 | 31 Dec 2025 | [DNoticias, Nov 2026](https://www.dnoticias.pt/2026/11/3/511382-dentistas-em-portugal-triplicaram-em-20-anos/). Primary report not opened: **UNVERIFIED** |
| Population per dentist | 766 | 2024 | OMD 2025 (above) |
| Physiotherapists (Ordem dos Fisioterapeutas members) | 14,485 | 5 Sep 2025 | [OF Orçamento 2026](https://ordemdosfisioterapeutas.pt/wp-content/uploads/2025/12/ORCAMENTO_2026_21102025.pdf). Search snippet; direct fetch blocked |
| Psychologists (OPP effective + trainee members) | 27,838 | date **UNVERIFIED** | [DN citing INE](https://www.dn.pt/sociedade/portugal-o-terceiro-pas-da-unio-europeia-com-maior-nmero-de-mdicos-especialistas) |
| All ERS-registered health establishments (public + private) | 40,485 establishments / 23,453 entities | 31 Dec 2024 | [ERS budget report 2026](https://www.ers.pt/media/koyeuizj/memoria-justificativa-orcamento-2026.pdf) |
| Non-public MFR (physical medicine & rehab) units | 791 of 885 | Nov 2025 | [ERS IM MFR](https://www.ers.pt/media/xz1dnbpt/im-mfr-2025.pdf). Excludes physio-only units, which have their own licence type under Portaria 88/2024/1 |
| Private dental clinics | ">5,000" | 2016 (old) | [DN 2016 via OMD](https://www.omd.pt/content/uploads/2017/12/20160216-medicina-dentaria-centros-saude-dn1.pdf). **Current count UNVERIFIED** |
| Dental clinic market turnover | €1.875bn (+6.3%); top 5 = 13.7%, top 10 = 16.4% | 2025 estimate | [Informa D&B via Executive Digest](https://executivedigest.sapo.pt/?p=753636) |

**TAM/SAM/SOM sketch (ASSUMPTION; replace the inputs if better data appears)**
- Seat base: 13,498 + 14,485 + 27,838 = **55,821** registered professionals. Not all of them work in private practice.
- Price **ASSUMPTION:** €30 per practitioner per month. Benchmarks: Fresha €19.95, Doctoralia ES €89–129, Jane CAD 59–99.
- **TAM** ≈ 55,821 × €360 ≈ **€20.1M/yr**.
- **SAM (ASSUMPTION):** practitioners in small private clinics outside large groups.
  - The dental top 10 hold 16.4% of revenue ([source](https://executivedigest.sapo.pt/?p=753636)), which suggests most of the market is independent.
  - The private share of physios and psychologists is **UNVERIFIED**.
  - If 50% of seats are in SAM: ≈ **€10M/yr**.
- **SOM (ASSUMPTION):** 1–2% of SAM seats by year 3, i.e. ~280–560 practitioners, or ≈ **€0.1–0.2M ARR**.

**Spain (optional expansion)**
- INE 2025 registered professionals: dentists **43,672**, physiotherapists **74,990**, health psychologists **47,396** ([INE EPSC 2025](https://ine.es/dyngs/Prensa/EPSC2025.htm)).
- ">23,000 dental clinics": **UNVERIFIED** (secondary, undated, [UGR](https://odontologia.ugr.es/sites/centros/odontologia/public/ficheros/analisis-dentistas-espa%C3%B1a.pdf)).
- Doctoralia is strongest in Spain.

## Q4. Evidence that reminders and backfill work

- **Cochrane** (8 RCTs, 6,615 participants): SMS reminders vs none, attendance RR **1.14** (95% CI 1.03–1.26). Attendance was 67.8% with no reminder, 78.6% with SMS and 80.3% with a phone call. SMS cost 55–65% less per attendance than calls ([Gurol-Urganci 2013](https://pubmed.ncbi.nlm.nih.gov/24310741/)).
- **BMJ Open meta-analysis** (26 studies): notifications reduced no-shows by 25% (RR 0.75; 15% vs 21%). Multiple notifications beat a single one ([Robotham 2016](https://pubmed.ncbi.nlm.nih.gov/27798006/)).
- **Automated waitlist, multisite** (survey of 127 US health systems, 90 reporting data): high performers filled **38.8%** (IQR 36.2–45.7%) of offered appointments. Waitlist-booked visits had a **3.1%** missed rate vs 6.6% for all appointments ([Woodcock 2026, JMIR](https://pubmed.ncbi.nlm.nih.gov/42492053/)).
- **Epic Fast Pass at UCSF** (Jun 2022–Mar 2023): 60,660 offers for 21,978 slots. **11%** of offers were accepted. Patients were seen a median of 14 days sooner. The tool added 2,576 service hours and ~US$3M in professional fees. Older and non-English-speaking patients accepted less often ([Ganeshan 2024, JMIR](https://pubmed.ncbi.nlm.nih.gov/38502159/)).
- Portugal: SPMS sent >26M appointment-reminder SMS (Sept 2022–May 2024) across 37 ULS. **The effect on no-shows was not published: UNVERIFIED** ([Notícias ao Minuto](https://www.noticiasaominuto.com/pais/2561864/foram-enviadas-mais-de-26-milhoes-de-sms-para-lembrar-consultas-a-utentes)).

## Q5. Constraints

**GDPR / CNPD**
- Health data is a special category (GDPR art. 9(1)). One lawful basis is art. 9(2)(h), processing "necessário para … a prestação de cuidados ou tratamentos de saúde … ou por força de um contrato com um profissional de saúde", subject to professional secrecy under art. 9(3) (ERS guide quoting the GDPR: [ERS, Direito à proteção de dados](https://ers.pt/media/f24hgeqw/direito-%C3%A0-prote%C3%A7%C3%A3o-de-dados-pessoais.pdf); national law: [Lei 58/2019](https://diariodarepublica.pt/dr/detalhe/lei/58-2019-123815982)).
- The CNPD said that demanding patient consent for processing that is necessary for care rests on the wrong legal basis ([24notícias](https://24noticias.sapo.pt/atualidade/artigos/protecao-de-dados-condena-clinicas-que-recusam-tratar-doentes-por-falta-de-assinaturas)).
- **No CNPD guidance specific to WhatsApp or appointment messages was found: UNVERIFIED.**
- Our SaaS would be a processor (art. 28 contract). Messages should carry no clinical content, for example no specialty or diagnosis in the text. That is our inference, not a CNPD rule.

**WhatsApp Business rules (policy updated 23 Sep 2026)**
- Opt-in is required: "You may only contact people on WhatsApp if: (a) they have given you their mobile phone number … and (b) you have received opt-in permission" ([WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/)).
- "Don't use WhatsApp for telemedicine or to send or request any health related information" where regulations prohibit sending it to systems without heightened safeguards (same source). This is **a material risk**: keep slot offers content-neutral, or fall back to SMS.
- "Medical and healthcare products" is listed among the regulated or restricted categories (same source).

**WhatsApp pricing (Meta)**
- Per-message pricing since 1 Jul 2025, charged per delivered template message by category (marketing, utility, authentication) and market ([Meta pricing docs](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)).
- Portugal (+351) is in the **"Rest of Western Europe"** rate group (same source).
- **From 1 Oct 2026, utility messages sent inside the 24h customer-service window are charged again.** They had been free since July 2025. Only 1,000 service messages per number per month are free (same source).
- The exact Rest of Western Europe utility rate in EUR is **UNVERIFIED**. The official rate card is interactive or a download and could not be extracted. A secondary source says ~€0.014/utility message ([Whautomate](https://whautomate.com/whatsapp-business-api-pricing-portugal)).

**Cancellation and no-show fees (ERS)**
- No ERS rule specific to charging patients for no-shows or late cancellations was found: **UNVERIFIED**.
- The ERS requires private providers to inform patients of costs in advance ([ERS recommendation on quotes](https://www.ers.pt/media/xftl2f15/recomendacao_orcamentos.pdf)). It fined providers for charges patients were not told about beforehand ([Observador 2023](https://observador.pt/2023/03/21/hospitais-privados-obrigados-a-devolver-aos-utentes-dezenas-de-milhares-de-euros/)).
- It ordered a clinic to stop privately charging SNS-referred patients ([ERS deliberations Q2 2025](https://ers.pt/media/zlrbz4os/publica%C3%A7%C3%A3o-de-delibera%C3%A7%C3%B5es-do-2-%C2%BA-trimestre_2025-dias_drl.pdf)).
- Implication: any no-show fee would need prior, explicit disclosure. Backfill avoids the fee question altogether.

---

## Sources

Vendors
- https://pro.doctoralia.es/productos/funcionalidades/lista-de-espera
- https://pro.doctoralia.es/blog/clinicas/cubrir-citas-canceladas
- https://pro.doctoralia.es/precios/para-especialistas
- https://pro.doctoralia.com.br/produtos/funcionalidades/lista-espera
- https://pro.doctoralia.com/pt/preco
- https://imaginasoft.pt/?p=450
- https://imaginasoft.pt/?p=10861
- https://zappysoftware.com/
- https://www.vendus.pt/integracoes/zappy/
- https://clinic-cloud.com/tarifas
- https://www.fresha.com/help-center/knowledge-base/calendar/169-send-waitlist-updates
- https://www.fresha.com/help-center/knowledge-base/calendar/259-set-up-and-manage-your-waitlist
- https://www.fresha.com/pricing
- https://jane.app/guide/using-automatic-wait-list-notifications
- https://jane.app/pricing
- https://help.cliniko.com/en/articles/1402450-using-the-wait-list
- https://community.calendly.com/api-webhook-help-61/filling-canceled-slots-automatically-using-the-invitee-canceled-webhook-waitlist-workaround-5989
- https://www.lumahealth.io/product/smart-waitlist/
- https://intercom.help/nexhealth-inc/en/articles/10046719-get-started-with-the-waitlist
- https://community.dentally.com/product-updates/short-notice-filler-a-smarter-way-to-reduce-white-space-495
- https://getweave.com/how-to-keep-your-schedule-full-with-quick-fill-text-messages
- https://www.capterra.com/p/217660/GipoNext/
- https://medicinasa.com.br/doctoralia-consultorio-julho/

Peer-reviewed
- https://pubmed.ncbi.nlm.nih.gov/29482948/ (Dantas 2018)
- https://pubmed.ncbi.nlm.nih.gov/27798006/ (Robotham 2016)
- https://pubmed.ncbi.nlm.nih.gov/24310741/ (Cochrane 2013)
- https://pubmed.ncbi.nlm.nih.gov/38502159/ (Ganeshan 2024)
- https://pubmed.ncbi.nlm.nih.gov/42492053/ (Woodcock 2026)
- https://rpmgf.pt/ojs/index.php/rpmgf/article/download/13741/11925/34150 (Carvalhais 2024)
- https://link.springer.com/doi/10.1186/1472-6831-13-36
- https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12104927/

Portuguese and Spanish official statistics and professional bodies
- https://www.omd.pt/content/uploads/2026/01/OMD-Numeros-da-Ordem-2025.pdf
- https://www.omd.pt/content/uploads/2025/11/OMD-Barometro-2025.pdf
- https://www.ers.pt/media/koyeuizj/memoria-justificativa-orcamento-2026.pdf
- https://www.ers.pt/media/xz1dnbpt/im-mfr-2025.pdf
- https://ers.pt/media/f24hgeqw/direito-%C3%A0-prote%C3%A7%C3%A3o-de-dados-pessoais.pdf
- https://www.ers.pt/media/xftl2f15/recomendacao_orcamentos.pdf
- https://ers.pt/media/zlrbz4os/publica%C3%A7%C3%A3o-de-delibera%C3%A7%C3%B5es-do-2-%C2%BA-trimestre_2025-dias_drl.pdf
- https://ordemdosfisioterapeutas.pt/wp-content/uploads/2025/12/ORCAMENTO_2026_21102025.pdf
- https://ine.es/dyngs/Prensa/EPSC2025.htm
- https://diariodarepublica.pt/dr/detalhe/lei/58-2019-123815982

WhatsApp / Meta
- https://whatsappbusiness.com/policy/
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing

Press and secondary sources (used where no primary source was available)
- https://rr.pt/noticia/pais/2024/05/13/sns-cerca-de-900-mil-consultas-desperdicadas-porque-doentes-faltaram/378108/
- https://executivedigest.sapo.pt/?p=487652
- https://executivedigest.sapo.pt/?p=753636
- https://www.dnoticias.pt/2026/11/3/511382-dentistas-em-portugal-triplicaram-em-20-anos/
- https://www.dn.pt/sociedade/portugal-o-terceiro-pas-da-unio-europeia-com-maior-nmero-de-mdicos-especialistas
- https://www.deco.proteste.pt/saude/hospitais-servicos/noticias/consultas-de-psicologia-entre-10-e-100-euros
- https://www.fixando.pt/en/fisioterapia/preco/Porto/Lisboa
- https://www.noticiasaominuto.com/pais/2561864/foram-enviadas-mais-de-26-milhoes-de-sms-para-lembrar-consultas-a-utentes
- https://24noticias.sapo.pt/atualidade/artigos/protecao-de-dados-condena-clinicas-que-recusam-tratar-doentes-por-falta-de-assinaturas
- https://observador.pt/2023/03/21/hospitais-privados-obrigados-a-devolver-aos-utentes-dezenas-de-milhares-de-euros/
- https://whautomate.com/whatsapp-business-api-pricing-portugal
- https://www.omd.pt/content/uploads/2017/12/20160216-medicina-dentaria-centros-saude-dn1.pdf
- https://odontologia.ugr.es/sites/centros/odontologia/public/ficheros/analisis-dentistas-espa%C3%B1a.pdf
