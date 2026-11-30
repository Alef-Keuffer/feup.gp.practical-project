# Handoff: GP practical project — the EU compliance copilot idea

## Context
- Course: Product Management (GP – Gestão de Produto), FEUP MESW. Group project, 4–5 members, based in Portugal.
- Brief (read it, don't restate): `docs/assets/assignment.pdf` (repo root). It requires positioning with clear differentiators, TAM/SAM/SOM from reliable sources, a 2–3y strategy, a year-1 budget for a fixed team, a Now-Next-Later roadmap, and a working AI-built MVP demo.
- Dates: today 2026-11-24. Optional feedback (up to Product Strategy) by **last class of November**; final presentation **14 December**.
- Sibling handoff for the non-compliance ideas (funding copilot, late-payment recovery): `handoff-gp-ideas-1-2.md` (same folder).

## The original idea
A friend proposed an "EU compliance copilot for SMEs": flags compliance issues for startups that can't afford lawyers and possibly auto-resolves them.

## Conclusions reached
1. **Must narrow** to one regulation + one persona; "all EU rules" has no differentiator.
2. **"Auto-resolve" is a liability trap** for legal compliance (wrong fix → who pays the fine? many fixes are organisational). Reframe: auto-fix only mechanical items, route judgement calls to a partner lawyer (possible upsell).
3. **Market consolidation by segment** (secondary sources, directional only):
   - Security compliance (SOC 2/ISO): consolidated — Vanta (~35% claimed; >$300M ARR reported Apr 2026), Drata (~25%; acquisitive: oak9, Harmonize, SafeBase ~$250M), Secureframe, Sprinto.
   - Consent/cookies: consolidated around Usercentrics (Cookiebot, majority of iubenda — from memory, unverified).
   - GDPR for SMEs: fragmented, national players (DataGuard, Legiscope, Dastra); OneTrust/TrustArc enterprise.
   - AI Act tooling: very fragmented/early.
4. **AI Act rejected**: deadlines keep moving (Digital Omnibus proposed Nov 2025; an "AI omnibus" reportedly in force Aug 2026); most startups are deployers with light obligations → low willingness to pay; Vanta/Drata already adding AI Act modules → easy for incumbents to copy.
5. **Better compliance wedges** (ranked):
   - **European Accessibility Act for SME e-commerce** — best fit. Applies since June 2025; enforcement started (German warning letters, Dutch ACM requests, Swedish PTS cases). Overlays reportedly don't satisfy it; real auditors (Deque, Level Access, Siteimprove) are enterprise-priced. Fixes are mechanical → genuine auto-fix (alt text, contrast, labels as theme-code changes). MVP: paste URL → score → generated fixes (Shopify/WooCommerce app). Main threat: Shopify building it in (frame as channel/acquirer). Check microenterprise exemption (<10 staff, ≤€2M) — from memory.
   - **Cyber Resilience Act for small connected-product/software makers** — biggest untouched gap. Reporting obligations live since 11 Sep 2026 (fines up to €15M / 2.5% turnover); CE marking required from 11 Dec 2027. ~1 in 5 SMEs unsure if it applies. Existing help: ENISA SME maturity model, EU projects, enterprise SBOM tools. Narrower buyer, less visual demo.
   - Weaker: EUDR (SMEs from 30 Jun 2027; niche, data-heavy), GDPR (crowded; Omnibus still a proposal).
6. **Incumbent-defence argument** for Q&A: segment too small for incumbents' cost of sales; technical depth their architecture lacks (code fixes, firmware/SBOM); owned distribution (app stores, agencies, accountants); data flywheel from applied fixes; incumbent entry validates market + acquisition exit; roadmap checkpoint to pivot if an incumbent launches an SME tier.

## Open questions / unverified
- Market-share and ARR figures conflict across sources — verify against primary sources before slides.
- Usercentrics acquisitions, accessiBe FTC fine (~$1M, 2025), EAA microenterprise exemption: from memory.
- Shopify's own accessibility roadmap: unchecked; biggest unknown for the EAA option.
- No TAM/SAM/SOM done yet for EAA or CRA.
- Group hasn't decided between compliance (EAA/CRA) and Ideas 1–2.

## Suggested next steps
1. Decide EAA vs CRA (or drop compliance for Ideas 1–2).
2. Research the chosen wedge with primary sources: competitors + pricing, SME counts for TAM/SAM/SOM, enforcement evidence.
3. Draft ~5 interview questions for SME shop owners (EAA) or hardware/software makers (CRA).
4. Outline Problem → Vision → Positioning → Investment case → Strategy for the November feedback class.

## Key sources
- CRA reporting: https://digital-strategy.ec.europa.eu/en/policies/cra-reporting
- ENISA on SMEs & CRA: https://www.enisa.europa.eu/news/where-do-smes-stand-in-preparing-for-the-cyber-resilience-act
- EAA enforcement (Deque): https://www.deque.com/blog/early-signs-of-eaa-enforcement-across-europe/
- EAA 2026 (Level Access): https://www.levelaccess.com/blog/eaa-compliance-in-2026-how-enforcement-has-evolved-and-what-to-expect-next/
- EUDR delay: https://trade.ec.europa.eu/access-to-markets/en/news/delay-until-december-2026-and-other-developments-implementation-eudr-regulation
- Digital Omnibus FAQ: https://digital-strategy.ec.europa.eu/en/faqs/digital-package
- AI omnibus & SMEs: https://actonline.org/2026/08/06/what-european-startups-and-smes-should-know-as-the-ai-omnibus-enters-into-force/
- Compliance automation market: https://www.saasmag.com/saas-compliance-automation-trust-stack/
- Drata–SafeBase: https://www.securityweek.com/drata-to-acquire-safebase-in-250-million-deal/amp/

## Suggested skills
- `mattpocock-skills:research` — verify market figures, competitors and TAM inputs from primary sources.
- `mattpocock-skills:grilling` — stress-test the chosen wedge (moat, willingness to pay, exec Q&A). Per user's CLAUDE.md, grilling produces decisions, not code.
- `mattpocock-skills:prototype` — sanity-check the MVP flow (e.g., URL → accessibility score → fixes).
- Artifact `quickstart` with `intent: "slides"` — when building the exec deck.
