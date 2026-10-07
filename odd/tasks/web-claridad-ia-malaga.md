# Feature: web-claridad-ia-malaga

## Objective

Rebuild zanovix.com around the positioning "claridad en IA para las empresas de Málaga", with Zanovix (the company) as the protagonist, so that anyone in Málaga who wants clarity about AI knows to contact Zanovix.

## Problem

The site on `master` is built around the retired "Puente" positioning (applied AI with GEO as the spearhead). On 2026-09-06 the strategy was rewritten to "Constructor" (three pillars: AI, automation, software). On 2026-10-07 Pepe moved the direction again: local authority on AI clarity, an umbrella for everything Zanovix launches (including free trainings at the end of 2026), and Zanovix as a long-term "socio digital".

## Why

- Revenue today is one-off projects (about 5.600 € incl. VAT collected in 2026), with 0 € recurring. The site must feed a path that ends in monthly retainers.
- Free trainings are the planned authority play for the end of 2026. The site needs somewhere to capture sign-ups.
- Law and advisory firms with GDPR and AI Act concerns (Palaso Herrera, a new law-firm lead) are the strongest emerging vertical.

## Scope

In scope: strategy and brand docs, information architecture, home, trainings section with sign-up, SmartCatering case page, services organised by the customer path, and store (entry-level paid services).
Out of scope: Pepe's personal site (pepecabeza.es/.com, later), Revvo, the holding.

## Decisions (user-confirmed)

- 2026-10-07: Positioning "claridad en IA, en Málaga". The four-step path is learn (free trainings) → understand (paid diagnosis, including GDPR/AI Act) → build (implementation, automation, software, migrations) → accompany (monthly retainer = "socio digital").
- 2026-10-07: Zanovix as a company is the protagonist. Pepe gets his own personal site later.
- 2026-09-06: SmartCatering permission to publish as a case: granted.

## Constraints

- Project copy rules (CLAUDE.md): peninsular Spanish, "tú", no voseo, no em dashes, anti-hype vocabulary, no unattributable numbers, no fabricated social proof.
- Do not claim "experto" or "líder": authority is shown through trainings, the case and content.
- Visual canon is hybrid (decided 2026-10-07): cards only for choosable items, flat hairline layout for narrative. Encode it in DESIGN.md before changing `global.css`.

## Tasks

- [x] T1. Update strategy and brand docs to the "Claridad" positioning: `docs/estrategia/01-estrategia-mensaje.md`, `PRODUCT.md`, the narrative layer of `DESIGN.md`, and `CLAUDE.md`. Route: delegated writer (4 non-trivial files).
- [ ] T2. Visual canon DECIDED 2026-10-07: hybrid (cards only for choosable items: store services, trainings, cases; flat hairline layout for narrative). Pending: update `DESIGN.md` tokens/components and `global.css` (radius scale, shadow rule, card/grid primitives).
- [x] T3. Home page v1: content + local SEO (title, meta, single H1, LocalBusiness/ProfessionalService + FAQPage schema), on the current flat canon. Slice S1. Route: delegated writer (page + section components + schema helper).
- [x] T10. /diagnostico page (step Entender), no price. Slice S2 on `rework/s2-diagnostico` (based on `rework/s1-home`), commit a4baf55. Route: delegated writer (page + 8 components + schema helpers).
- [ ] T11. ReadinessCheck island: update `src/lib/readiness/readiness.ts` (links to the redirected `/servicios/auditoria-ai-readiness`, old "AI Readiness" naming, wrong "lo hace una IA" claim) before reusing it as a free self-check. Removed from /diagnostico in S2.
- [x] T9. Slice S3 `rework/s3-asistente`: update the assistant system prompt in src/lib/assistant/assistant.ts to the Claridad positioning (it describes Zanovix to visitors; still says Puente, "IA aplicada a la pyme", "artesano experto").
- [x] T12. Slice S4 `rework/s4-limpieza`: remove /manifiesto and /dev/primitives; merge /metodologia into a rewritten /sobre; remove dead code (ReadinessCheck, readiness lib if unused, DimensionGrid, FlowSteps); nav Diagnóstico · Servicios · Sobre · Contacto; footer Casos · Privacidad · Aviso legal; 301 redirects for removed URLs.
- [x] T13. Slice S5 `rework/s5-casos`: shrink /casos to a short honest page (no real case yet), ready for SmartCatering (T5).
- [x] T6b. Slice S6 `rework/s6-servicios`: /servicios hub + three short service pages (web; automation and AI; custom software) on one template, no demos; fold consultoria-tic and visibilidad-en-ia in with 301s; remove GeoSimulator, /api/geo-snapshot and single-use diagrams if orphaned; trim /privacidad to the data flows that remain.
- [ ] T14. Slice S7 `rework/s7-sin-asistente`: remove the site-wide assistant entirely (user decision 2026-10-08) and rewrite /privacidad and /aviso-legal to describe only the real data flows (contact form with consent checkbox → /api/lead → email via Gmail SMTP). Route: delegated to Codex CLI (user request); parent reviews and commits.
- [ ] T4. Trainings section: content collection, listing page and sign-up through the existing `/api/lead`.
- [ ] T5. SmartCatering case page: dated AI captures (2026-07-16) plus Google Search Console data. Blocked on the GSC export from Pepe.
- [ ] T6. Services reorganised by the four-step path.
- [ ] T7. Store: decide whether to rescue `archive/tienda-n8n` or rebuild; entry-level paid services with visible prices.
- [ ] T8. Home rebuild on the new canon.

## Acceptance criteria

- Every page answers one step of the four-step path or supports it.
- No fabricated social proof and no unattributable numbers anywhere.
- WCAG 2.2 AA, `astro check` and `astro build` green.

## Checks

- Docs (T1): structural readback; 0 em dashes in edited files; vetoed vocabulary only inside rule quotations.
- Code tasks: `npm run build` (no test runner or typecheck script exists on master; test-first exception: content pages have no runnable deterministic RED), plus a visual check at 390 px and 1280 px.

## Delivery

Branch: `rework/estrategia-posicionamiento` (base `master` a829c26). Forecast is well above 400 authored lines; strategy `ask-on-risk`. Chain strategy (user, 2026-10-07): `feature-branch-chain`. Tracker branch: `rework/estrategia-posicionamiento` (draft/no-merge tracker PR into `master`, opened only with user approval). Slices, one page at a time, each child branch based on its parent:
- S1 `rework/s1-home` → tracker: home page v1 (content + local SEO) on the current flat canon. Covers T3 and the first pass of T8.
- Later slices: one page each (trainings, diagnosis, services, case, store), plus T2 when the first card is needed.

## Progress

- 2026-10-07: Feature document created.
- 2026-10-07: T1 done (delegated writer; trigger: 4 non-trivial files). Checks: 0 em dashes in the 4 files; "experto/líder/referente/socio digital" only inside rules or the step-4 definition; DESIGN.md diff limited to description, status note and Do/Don't. Commit: af0f478.
- 2026-10-07: User decision: hybrid visual canon (T2).
- 2026-10-07: User decision: chain strategy feature-branch-chain; start with one page and scale content.
- 2026-10-07: T3 / S1 done on `rework/s1-home`, commit e3067a5 (delegated writer; trigger: page + 8 components + schema). 1,636 authored lines (+855/−781), mostly removal of the old home; one cohesive page, no further split. Checks: `npm run build` ok (parent re-ran it: Complete); 0 em dashes; no vetoed vocabulary; title 57 chars, meta 157 chars, 1 H1, JSON-LD Organization/WebSite/ProfessionalService/FAQPage (7 Q); no horizontal scroll at 390/1280 px. RDD off (global), assess: medium, slice_budget_reached, no native review.
- 2026-10-07: User changed the H1 to "Claridad en tecnología e inteligencia artificial para las empresas de Málaga."; <title> kept on the AI + Málaga search intent. Build ok.
- 2026-10-07: User decision: the diagnosis price is NOT shown anywhere (avoid price anchoring). The diagnosis is sold through conversation, not the store.
- 2026-10-07: S2 done, commit a4baf55 (+730/−435). Checks: build ok (parent re-ran: Complete); 0 em dashes; no price in copy or JSON-LD (Service, FAQPage, BreadcrumbList, no offers/price); title 51, meta 150, 1 H1; screenshots 390/1280 reviewed by parent. RDD off. Possibly orphaned components after S1/S2: BrandPetals, DimensionGrid, FlowSteps (unchecked).
- 2026-10-07: User approved the audit map (3 short service pages, merges, removals with 301s). Impeccable plugin 4.4.0 installed for this project (local scope, .claude/settings.local.json, gitignored). Cleanup runs as sequential delegated slices S3 to S6.
- 2026-10-07: S3 done, commit 8e3bfa0 (+24/−22, assistant.ts only). Build ok (parent re-ran). Assistant depends on src/lib/readiness, src/lib/companion/geo (+ /api/geo-snapshot) and src/lib/automation (+ /api/automation-sketch): these MUST stay in S4/S6. Untested against the live model.
- 2026-10-07: S4 done, commits c1edc25 (removals, nav, footer, redirects, dead code, +36/−1727) and 10bd3cd (/sobre rewrite, +336/−258). Build ok (parent re-ran). /metodologia and /manifiesto 301 → /sobre; /dev/primitives 404. Leftover comments mentioning /metodologia in casos/index.astro and ReadinessCheck in diagnostico/index.astro.
- 2026-10-08: S5 done, commit cf8461c (+256/−526; casos index 546 → 50 lines). Build ok (parent re-ran). No noindex (PageLayout has no robots prop). MethodDiagram now unused (only barrel export): remove in S6. Published-cases list not yet rendered with real data (check in T5).
- 2026-10-08: S6 done, commits 0e09407 (template + 3 pages), 51550a8 (hub), eac815a (removals + 301s, −2398). Build ok (parent re-ran). Cleanup S3–S6 complete. Total vs master (src + astro.config): 63 files, +3139/−6827.
- Open (S6): /privacidad says live tests ask consent "con una casilla clara", but the assistant inline GEO and automation forms have no checkbox (needs user decision: add checkbox vs reword legal text). AutomationSketch.tsx now orphaned; PageLayout.astro:146 stale GeoSimulator comment.
- 2026-10-08: User decision: remove the assistant entirely ("fuera el asistente") instead of adding a consent checkbox; rewrite the legal text; executor Codex.
- Open from S1: (a) RESOLVED: hero image added (AI-generated by Codex, option A, declared in alt + visible caption); (b) RESOLVED: ORGANIZATION description and Base.astro default title updated; (b2) assistant system prompt (src/lib/assistant/assistant.ts:114) still describes the old positioning, needs its own task; per-page "IA aplicada" signatures are updated when each page is reworked; (c) ProfessionalService address is Mijas 29650 (only address in code), Málaga only in areaServed; (d) old diagnosis CTAs opened the assistant, new ones are plain links.

## Next step

Decide the /privacidad consent mismatch. Then the home visual pilot (storyscroll, needs a DESIGN.md motion exception first) on a branch based on `rework/s6-servicios`.
