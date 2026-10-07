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
- [ ] T3. Information architecture and home copy draft (sitemap, nav, section-by-section copy).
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
- Code tasks: `pnpm astro check`, `pnpm build`, visual check at 390 px and 1280 px.

## Delivery

Branch: `rework/estrategia-posicionamiento` (base `master` a829c26). Forecast is well above 400 authored lines; strategy `ask-on-risk` (ask for the chain strategy before the code tasks start).

## Progress

- 2026-10-07: Feature document created.
- 2026-10-07: T1 done (delegated writer; trigger: 4 non-trivial files). Checks: 0 em dashes in the 4 files; "experto/líder/referente/socio digital" only inside rules or the step-4 definition; DESIGN.md diff limited to description, status note and Do/Don't. Commit: af0f478.
- 2026-10-07: User decision: hybrid visual canon (T2).

## Next step

T2: encode the hybrid canon in DESIGN.md (radius scale, shadow rule limited to cards, Card/Grid primitives) and global.css, then T3 (IA and home copy).
