# Feature: web-claridad-ia-malaga

> **Handoff document (2026-10-08).** This file is the single source of truth to continue the work in any agent (Codex included). Read it top to bottom before touching code. Earlier work was done in Claude Code; from here the owner continues with Codex.

## Start here

1. Read, in this order: `CLAUDE.md` (project rules), `docs/estrategia/01-estrategia-mensaje.md` (message strategy v3, source of truth), `PRODUCT.md`, `DESIGN.md`, then this file.
2. Check the repo state section below. **Two things are uncommitted and are not ours** (see "Unexplained working-tree changes"): decide with the owner before committing them.
3. Continue with the next task in "Next tasks, in order". Each task closes with at least one work-unit commit on its own branch (see "Delivery").

## Objective

Rebuild zanovix.com around the positioning **"Claridad en tecnología e inteligencia artificial para las empresas de Málaga"**, with Zanovix (the company, not the founder) as the protagonist, so that anyone in Málaga who wants clarity about technology and AI knows to contact Zanovix. Simple, short pages, strong local SEO, honest.

## Why

- Revenue today is one-off projects (about 5.600 € incl. VAT collected in 2026) and 0 € recurring. The site must feed a path that ends in monthly retainers.
- Free trainings (end of 2026) are the planned authority play.
- Law and advisory firms with GDPR and AI Act concerns are the strongest emerging vertical.

## Decisions (owner-confirmed, do not reopen)

| Date | Decision |
|---|---|
| 2026-09-06 | SmartCatering gave permission to be published as a case. |
| 2026-10-07 | Positioning "Claridad". "Constructor" (we build, not only advise) is the delivery principle, not the headline. |
| 2026-10-07 | Four-step customer path: **Aprender** (free trainings) → **Entender** (paid diagnosis incl. GDPR/AI Act) → **Construir** (implementation, automation, custom software, web, data migrations) → **Acompañar** (monthly retainer; this is what "socio digital" means, never a headline). |
| 2026-10-07 | Zanovix the company is the protagonist; the founder will have a separate personal site later. |
| 2026-10-07 | Home H1: "Claridad en tecnología e inteligencia artificial para las empresas de Málaga." `<title>` stays on the main search intent: "Inteligencia artificial para empresas en Málaga \| Zanovix". |
| 2026-10-07 | Visual canon is **hybrid**: cards only for choosable items (store services, trainings, cases); flat hairline layout for narrative. Not yet encoded in tokens (T2). |
| 2026-10-07 | Hero image: AI-generated scene (Codex, option A, Málaga view), declared in the alt text and with a visible "Imagen generada con IA" caption. No people, no fake screens. |
| 2026-10-07 | **The diagnosis price is never shown** (avoid price anchoring). It is sold through conversation, not the store. Rule: anything without a published price does not go in the store. |
| 2026-10-07 | Delivery: `feature-branch-chain` (chained branches, merged together at the end). One page at a time. |
| 2026-10-07 | Audit map approved: services hub + 3 short service pages; /metodologia merged into /sobre; /manifiesto and /dev/primitives removed; 301s for every removed URL. |
| 2026-10-07 | Less text, more visual storytelling. Rules: cut text first (one visual + one headline + max two lines per section); own SVG diagrams with real HTML text over generated images; at most one interactive element per page; storyscroll only as "sticky visual + native scroll" (DESIGN.md forbids scroll hijacking and 200vh pins; an explicit exception must be written in DESIGN.md before building). |
| 2026-10-08 | **Remove the site-wide assistant entirely** (instead of adding a consent checkbox to its forms) and rewrite the legal text to describe only the real data flows. |

## Project rules (summary of CLAUDE.md, always apply)

- UI copy and docs: peninsular Spanish, "tú", no voseo, **no em dashes (—) and no double hyphens as dashes**.
- Forbidden in copy: "experto(s)", "líder", "referente", "los mejores", "agencia", "consultora", "transformación digital", "disruptivo", "10x", "IA aplicada" as descriptor, "Puente", "punta de lanza", the retired formula "No vendemos X. Devolvemos Y.".
- No invented numbers, client counts, ratings, testimonials, stock people, or screens with fake data. No prices for the diagnosis or the retainer.
- WCAG 2.2 AA. Teal `#3BAA8C` is never body text.
- Code identifiers in English; new component comments in Spanish without accents (match existing ones). `DESIGN.md` is written without accents.
- Commits: Conventional Commits in Spanish matching history (e.g. `feat(home): ...`). **No Co-Authored-By or AI attribution lines.** Never stage `.atl/skill-registry.md`.
- Do not push, open PRs or merge without the owner's explicit approval.

## Repo state (2026-10-08)

Current branch: `rework/s7-sin-asistente` (no commits of its own yet beyond the doc commits). Base of everything: `master` at `a829c26`.

Branch chain (each based on the previous one, nothing pushed, no PRs):

```
master (a829c26)
└─ rework/estrategia-posicionamiento   tracker: strategy docs v3 (af0f478) + this file
   └─ rework/s1-home                   home v1 (e3067a5, 4b01f3d, 3075e32, b5c981e)
      └─ rework/s2-diagnostico         /diagnostico (a4baf55)
         └─ rework/s3-asistente        assistant prompt (8e3bfa0), now obsolete by T14
            └─ rework/s4-limpieza      removals/nav/301s (c1edc25), /sobre (10bd3cd)
               └─ rework/s5-casos      /casos shrunk (cf8461c)
                  └─ rework/s6-servicios  services (0e09407, 51550a8, eac815a)
                     └─ rework/s7-sin-asistente  ← current, T14 pending
```

Other local branch: `archive/tienda-n8n` (old store work, 33 commits, parked; tracks `origin/tienda-n8n-f4-condiciones-runbook`).

Site map now:

| Route | Step | Notes |
|---|---|---|
| `/` | door | `src/pages/index.astro` + `src/components/astro/home/*` |
| `/diagnostico` | Entender | `src/components/astro/diagnostico/*`, no price |
| `/servicios` | Construir | hub, `src/components/astro/servicios/*` |
| `/servicios/diseno-desarrollo-web` | Construir | shared template `ServicePage.astro`, data in `servicios/data/*.ts` |
| `/servicios/automatizacion-e-ia` | Construir | new slug |
| `/servicios/software-a-medida` | Construir | includes data migrations |
| `/sobre` | support | includes "Cómo trabajamos un proyecto" (`#como-trabajamos`) |
| `/casos` | proof | 50 lines, honest empty state, ready for the first case |
| `/contacto` | support | `LeadForm.tsx` (consent checkbox) → `/api/lead` → email via Gmail SMTP |
| `/privacidad`, `/aviso-legal` | legal | `/privacidad` still describes the assistant: fixed by T14 |
| `/404` | | |

301 redirects (in `astro.config.mjs`): `/metodologia` and `/manifiesto` → `/sobre`; `/servicios/visibilidad-en-ia` and `/servicios/diseno-desarrollo-web-geo` → `/servicios/diseno-desarrollo-web`; `/servicios/consultoria-tic` and `/servicios/auditoria-ai-readiness` → `/diagnostico`.

Nav: Diagnóstico · Servicios · Sobre · Contacto. Footer: Casos · Privacidad · Aviso legal · GitHub.

### Unexplained working-tree changes (not made by this feature)

Found uncommitted on 2026-10-08 around 00:21. Neither Claude nor the Codex run for T14 made them. **Do not commit them as part of a feature task; ask the owner first.**

- `package.json`: `@astrojs/node` `^10.1.2` → `^11.1.7` (major upgrade), plus the matching `package-lock.json` changes (+235/−170).
- `.gitignore`: adds `.atl/` under a "Local Pi runtime state" comment.
- `.atl/skill-registry.md`: auto-generated, always modified; never stage it.

## How to verify (no test runner exists in this repo)

- `npm run build` must end with `[build] Complete!`.
- Copy checks: `rg -c '—' <changed files>` (expect nothing), and a grep for the forbidden words above.
- Serve the build: `npx astro preview --port <port> &`, keep the PID, check with `curl`, then kill **that PID only** (never `pkill` by pattern: it can kill your own shell).
- Visual check: `chromium --headless=new --force-prefers-reduced-motion --hide-scrollbars --window-size=1280,4000 --screenshot=<file>.png http://localhost:<port>/<route>` and the same at width 390. `--force-prefers-reduced-motion` is needed because `[data-reveal]` content stays hidden in headless screenshots otherwise.
- SEO per page: one `<h1>`, `<title>` ≤ 60 chars, meta description 140–160 chars, JSON-LD built with helpers in `src/lib/seo/schema.ts` (`service()`, `faqPage()`, `breadcrumbList()`, `LOCAL_AREA_SERVED`, `PROFESSIONAL_SERVICE`), never `price`/`offers`.
- Test-first exception: content pages have no deterministic failing test to write first; say so in the commit/report.
- A dev server may already be running on `http://127.0.0.1:4321` from this working tree; do not kill it unless you started it.

## Next tasks, in order

### T14. Remove the assistant and rewrite the legal pages (branch `rework/s7-sin-asistente`)

Status: **complete (2026-10-08).** The first Codex run stopped correctly because `src/components/react/LeadForm.tsx` imports `readContext` and `CompanionContext` from `src/lib/companion/context` (lines ~28–29, used at ~60 and ~80 to prefill the message from the assistant's saved context). Fix: remove that import and the prefill logic from `LeadForm.tsx` (the assistant no longer exists, so there is no context to read). Everything else in the form stays, including the consent checkbox.

Scope:
1. Delete, after proving with `rg` that only the files being deleted (plus `LeadForm.tsx`, fixed above) import them: `src/components/react/Assistant.tsx`, `src/components/react/AutomationSketch.tsx`, `src/lib/assistant/**`, `src/lib/companion/**`, `src/lib/automation/**`, `src/lib/readiness/**`, `src/pages/api/assistant.ts`, `src/pages/api/geo-snapshot.ts`, `src/pages/api/automation-sketch.ts`.
2. `ContactDialog.tsx`: delete it if it only serves the `data-open-contact` / assistant mechanism; keep and report if it is an independent lead dialog. Goal: one lead path, `/contacto`.
3. Every CTA with `data-open-contact` / `data-contact-origin` becomes a plain link (keep its `href`): see `src/components/astro/diagnostico/DiagHero.astro`, `DiagFinalCta.astro`, `src/components/astro/servicios/ServicePage.astro`, `src/pages/404.astro`, `src/pages/casos/[...slug].astro`. Remove `<Assistant>`, `<ContactDialog>` (if deleted) and the delegated trigger script (`setupAssistantTriggers`) from `src/layouts/PageLayout.astro`, plus stale comments (one at line ~146 mentions GeoSimulator).
4. `src/styles/global.css`: remove only selectors proven to be used solely by deleted files (assistant launcher/panel, in-chat widgets, `.asketch*`, contact dialog if deleted). Never touch `@theme` tokens.
5. Remove env vars used only by deleted code from `.env.example` and `src/lib/runtime-env.ts` (OpenRouter keys, model ids). Keep SMTP vars.
6. `/privacidad`: describe only the remaining processing: contact form fields, consent checkbox, purpose (answering the request), legal basis (consent; pre-contractual measures when applicable), delivery by email through Google Workspace / Gmail SMTP, retention, rights (access, rectification, erasure, objection, restriction, portability, complaint to the AEPD), cookies or local storage only if the code still uses them (`rg -n "localStorage|sessionStorage|document.cookie|analytics|gtag|plausible|umami" src`), hosting provider only if stated somewhere in the repo. Remove every mention of the assistant, OpenRouter, AI providers, GEO radiography, automation sketch, chat history in sessionStorage and live tests. Keep the controller identity data exactly as it is. Do not invent facts; list unknowns for the owner. Update the "Última actualización" date if the page has one.
7. `/aviso-legal`: only remove mentions of removed features or retired wording.
8. Docs: `PRODUCT.md` (principle 1 "El medio es el mensaje" and any mention of the live assistant), `docs/estrategia/01-estrategia-mensaje.md` (remove the assistant from the proof list and the page-mapping table; add a 2026-10-08 changelog line), `DESIGN.md` (remove the Assistant component section and its Do/Don't lines; tokens untouched).
9. Leftover grep: `rg -n -i "assistant|asistente|openrouter|geo-snapshot|automation-sketch|readiness|companion|data-open-contact|ContactDialog" src PRODUCT.md DESIGN.md docs/estrategia` must only return intentional mentions.
10. Verify: build; `curl` on `/api/assistant`, `/api/geo-snapshot`, `/api/automation-sketch` returns 404 in preview; `/contacto` form still renders; screenshots of `/privacidad` and `/contacto`.
11. Commits (suggested): `refactor(web): retira el asistente y sus APIs`, `docs(legal): reescribe privacidad y aviso legal sin el asistente`, `docs(estrategia): retira el asistente de la estrategia y del sistema de diseno`.
12. Tell the owner to have the new legal text reviewed by their adviser.

#### Resultado T14 (2026-10-08)

- [x] Retirados el asistente global, su dialogo de contacto, sus tres rutas API y las librerias de assistant, companion, automation y readiness. `ContactDialog.tsx` solo atendia el mecanismo `data-open-contact` y el contexto del asistente, por lo que se elimino. Todas las CTA afectadas se convirtieron en enlaces ordinarios que conservan su `href` original, incluido `/diagnostico` en la pagina 404 y `/contacto` en los cierres de captacion.
- [x] `LeadForm` conserva validacion, honeypot, envio, fallback y casilla de consentimiento, sin prefijado ni contexto del asistente. El backend de leads y el correo SMTP ya no aceptan ni incluyen ese contexto.
- [x] La privacidad describe unicamente el formulario, consentimiento, respuesta, medidas precontractuales cuando proceda y entrega por Gmail SMTP de Google Workspace. No se modifico `aviso-legal` porque no contenia texto de funcionalidad retirada.
- [x] Documentacion alineada: `PRODUCT.md`, estrategia y `DESIGN.md`; los tokens de diseno no cambiaron.

**Ruta y alcance:** `delegated`; triggers: preparacion para escritura y escritor de multiples ficheros. La superficie se amplio durante la tarea con evidencia de referencias obsoletas para `src/pages/contacto.astro`, `src/pages/api/lead.ts`, `src/lib/email/send.ts` y `src/components/astro/servicios/data/types.ts`. No se tocaron `.atl/skill-registry.md`, `.gitignore`, `package.json` ni `package-lock.json`.

**Excepcion test-first:** cambio de retirada y copy sin prueba determinista RED significativa. Se aplicaron comprobaciones estructurales, build, preview, curl y captura visual.

**Verificacion observada:**
- `npm run build`: correcto, termina en `[build] Complete!`.
- Preview local: `/contacto` renderiza `LeadForm` y `lead-consent`; `/api/assistant`, `/api/geo-snapshot` y `/api/automation-sketch` devuelven `404`.
- Capturas revisadas: `/tmp/t14-privacidad-{1280,390}.png` y `/tmp/t14-contacto-{1280,390}.png`, sin pagina en blanco ni recortes evidentes.
- `rg` de almacenamientos y analitica: sin usos de implementacion en `src`. La divulgacion de privacidad menciona esos conceptos intencionadamente. El grep de retirada solo deja referencias intencionales a asistentes de IA como tema de servicio, asistentes humanos de formaciones y la nota de cambio historica.
- `git diff --check`: correcto.

**Evidencia de commits:**
- `2b4ce2c` `refactor(web): retira el asistente y sus APIs`
- `3996946` `docs(legal): reescribe privacidad sin el asistente`
- `1abd77b` `docs(estrategia): retira el asistente del sistema`
- Conteo T14 antes del cierre documental: `+91/-6278` lineas, 6369 cambios.

**Verificacion independiente:** `PASS_WITH_FOLLOWUP`. `.codegraph/` se genero durante T14 fuera de la superficie autorizada, permanece sin seguimiento y requiere disposicion del propietario.

**Revision del propietario:** confirmar el plazo concreto de conservacion, los datos del alojamiento y registros de servidor, y los detalles contractuales del tratamiento por Google Workspace/Gmail SMTP con su asesor.

**Siguiente tarea:** T15, piloto visual de la portada con scroll nativo.

### T15. Home visual pilot (storyscroll), branch `rework/s8-home-visual`

**Status: complete (2026-10-08).**

**Route:** delegated. Triggers: preparation for writing and a multi-file writer. The owner explicitly authorized the page-level visual narrative **"De una entrada confusa a una decision utilizable"**.

**Scope and delivery:** hero, pains, path, sensitive-data, why and final CTA components, the home page and DESIGN.md. Forecast: 850–1,100 authored changed lines. Delivery strategy: `feature-branch-chain`; current slice: T15 page-level branch.

**Test-first exception:** the existing visual audit and screenshots are the RED evidence. Astro content and motion have no meaningful deterministic unit runner; the data selector must receive deterministic DOM/runtime verification.

1. Write the motion exception in `DESIGN.md` §6: allowed "sticky visual next to steps that change while the scroll stays native"; still forbidden: scroll hijacking, 200vh pins, word-by-word reveals. Reduced motion shows the final state.
2. Cut home text first: each section one headline + max two lines per item.
3. Home changes:
   - "¿Te suena?": four short phrases with icons, no paragraph under each.
   - "Cuatro pasos": sticky SVG diagram of the path that highlights the active step as the user scrolls (IntersectionObserver, native scroll); text stays in HTML.
   - "Datos sensibles": one interactive element "¿Puedo meter esto en una IA?": choose a data type (facturas, datos de clientes, contratos, nóminas...) and get a traffic-light answer with a short explanation and a "not legal advice" note; link to `/diagnostico`. Content must be generic and careful.
   - "Por qué Zanovix": three icons with one line each.
   - FAQ stays as text (SEO).
4. Max one interactive element per page. Check performance (no heavy libraries; GSAP is available in `src/lib/motion/` but prefer CSS + IntersectionObserver).
5. If the pilot is approved by the owner, apply the same pattern to the other pages.

**Outcome T15**

- The home now leads with a code-native input, criterion, output SVG instead of the generated-office image. Pains use four icon-led phrases; the path keeps its HTML text and diagram complete and readable without JavaScript. Active highlighting is a progressive enhancement; with JavaScript and reduced motion it initializes in the final highlighted state.
- The only active interaction is the accessible sensitive-data selector. It exposes button state, a live status result, text plus an icon for green, amber, red guidance, the required legal caution, and a `/diagnostico` link.
- FAQ content and its JSON-LD source remain unchanged: seven visible items and one H1. The navigation and skip link remain ordinary semantic links.

**Verification**

- `npm run build`: passed, ending in `[build] Complete!`.
- `git diff --check` on the authorized paths: passed.
- Impeccable detector: passed with `[]` after documenting the three semantic status colors in `DESIGN.md`.
- Chromium: 1440x900 and 390x844 rendered cleanly. The correction captures are viewport-only hero evidence at `/tmp/t15-correction-1440.png` and `/tmp/t15-correction-390.png`, proving hero hierarchy and contrast at those viewports, not lower-section heading spacing. Source and layout inspection confirm each heading retains its direct section spacing after label removal; desktop keeps the path diagram sticky and mobile places it above the list without sticky positioning.
- DOM and keyboard: one H1, seven FAQ items, FAQPage JSON-LD, skip target, nav links, `aria-pressed` selector state, `role=status`, and FAQ disclosure all verified. No-JavaScript source readback keeps path text and diagram content complete and readable; active highlighting remains JavaScript-only. With JavaScript and reduced motion, the path initializes in its final highlighted state.
- Source guardrails: no new runtime dependency, no scroll hijacking, no 200vh pin, and no forbidden positioning claims in the authorized implementation.
- Independent verification found an accented `/diagnóstico` href in the Entender CTA. Corrected it to the existing `/diagnostico` route; an exact scan of the current home found no other accented internal paths.
- Fresh clean-server rendered detector found primary findings at 1440x900 and 390x844: editorial section labels and low-contrast informative hero SVG text. The correction removes the labels, replaces the hero artifact gradient with a solid surface, and uses a solid ink foreground for informative SVG text.
- Final clean-server rendered detector: PASS at 1440x900 and 390x844, both `[]` and exit 0. The source detector also returns `[]`. Independent verification corrected the final evidence record: the viewport-only screenshots prove hero hierarchy and contrast, while lower-section heading spacing is supported by source and layout inspection.

**Commit evidence**

- `c1d53ac` `feat(home): convierte la portada en un recorrido visual`
- `827505b` `feat(home): añade orientacion visual sobre datos sensibles`
- `a496123` `fix(home): corrige el enlace del diagnostico`
- `599a5d4` `fix(home): mejora contraste y elimina etiquetas editoriales`

### T19. Correct the home visual critique (branch `rework/s8-home-visual`)

**Status: complete (2026-10-08).**

**Route:** delegated. Triggers: visual preparation for writing and a multi-file writer. The owner explicitly authorized correcting the complete visual critique through ODD.

**Problem:** the T15 direction is clearer, but the live review still finds dead vertical space, an undersized and unbalanced four-step composition, mobile ordering that shows the diagram before its context, diagram labels that are too small, ambiguous primary actions, insufficiently tangible proof, and fixed-navigation overlap risk. The deterministic Impeccable detector reports `[]`; these are rendered-design findings.

**Forecast and delivery:** 300-500 authored changed lines, generated files excluded. Keep the existing `feature-branch-chain` strategy and current T15/T19 slice. Preserve the current visual system, native scrolling, one active interaction, factual claims and WCAG 2.2 AA.

**Acceptance checklist:**

- [x] Reduce dead vertical space between hero, pains, path, proof, FAQ and closing CTA without making the page dense or noisy.
- [x] Recompose the four-step section so its heading has a readable measure, its visual carries useful information and desktop space is balanced.
- [x] On mobile, show the path heading and context before its visual; simplify the visual so labels are legible at 390 px.
- [x] Simplify and enlarge the hero transformation so its informative labels remain legible on desktop and mobile.
- [x] Clarify the hierarchy and consequence of the primary and secondary calls to action, including the lower-friction formation route, without inventing dates or availability.
- [x] Replace abstract trust claims with honest, concrete proof of process or existing evidence; do not invent clients, results or metrics.
- [x] Prevent the fixed navigation from obscuring section headings or anchor targets.
- [x] Keep the sensitive-data selector as the only active page interaction and make its selected state and empty state visually explicit.
- [x] Verify build, `git diff --check`, Impeccable source/rendered findings, desktop 1440x900, mobile 390x844, keyboard focus and reduced motion.

**Test-first exception:** visual composition has no meaningful deterministic unit RED. The dual visual critique, captured desktop/mobile evidence and its prioritized findings are the observed RED baseline. Functional DOM behavior of the existing selector remains subject to deterministic browser verification.

**Recovery mirror:** pending. The runtime supplied no authoritative Engram session identity, so the task remains recoverable from this repository document and must be mirrored when session attribution is restored.

**Evidence (2026-10-08):** Reworked the home as one quieter conversion path: a simplified question → criterion → next-step hero, reduced home rhythm, a horizontal four-step sequence with the heading before the visual on mobile, and explicit training/contact consequences. Replaced abstract trust language with concrete process artifacts. The data selector now distinguishes empty and selected states; the FAQ retains its seven source/schema-backed questions while its native disclosure sign is more visible. Added global anchor clearance for the fixed navigation and removed the path observer, leaving the existing global reveal as the sole homepage `IntersectionObserver`.

**Verification:**
- `npm run build` — passed (Astro production build).
- `git diff --check -- <authorized paths>` — passed.
- `impeccable detect --json src/pages/index.astro src/components/astro/home src/components/astro/ui/SiteNav.astro` — `[]`.
- Local preview inspected at 1440×900 and 390×844, including mobile heading-before-path ordering, full-page desktop composition, selector state, FAQ affordances and final CTA. A headless 390×844 reduced-motion capture remained complete and readable.
- Browser DOM checks — one H1; seven FAQ items; five selector buttons with `aria-pressed`; one `role=status`; no accented internal routes; no horizontal overflow; every homepage target reports `scroll-margin-top: 80px`; keyboard focus reached the visible skip link. The path's extra observer was removed; the only homepage observer comes from the existing global reveal enhancer.
- Work-unit commit: `4c8e5ad` `feat(home): aclara el recorrido de decisión`.
- Parent visual readback: desktop full page and mobile 390×844 confirm the simplified hero, readable path, context-before-diagram ordering, explicit selector state, process-proof block, stronger FAQ affordances and reduced dead space. A normal mobile scroll also confirms the reveal content appears in sequence.
- Risk assessment for `4ba6f5c..4c8e5ad`: `medium`, `review_due=false`, reason `under_budget`. Receipt-driven review remains disabled, so ordinary verification applies.
- Owner follow-up: restored the original AI-generated Málaga desk photograph in the hero while retaining the T19 copy and CTA hierarchy. The responsive AVIF/WebP variants, factual alt text and visible AI caption remain intact. Commit `cb4f43c` `feat(home): recupera la imagen ambiental del hero`; independent verification passed build, diff check, Impeccable `[]`, asset checks and 1440×900/390×844 visual inspection.

### T20. Let the hero photograph accompany the opening scroll

**Status: complete (2026-10-08).**

**Route:** delegated. Triggers: motion design across multiple components and preparation for writing. The owner approved one focal sequence: on desktop, the restored photograph stays sticky while the visitor moves from the hero through “¿Te suena?”, receives only a subtle crop shift, and releases before “Cuatro pasos”. Mobile keeps native document flow and a restrained crop response without sticky positioning.

**Acceptance checklist:**

- [x] Hero y pains forman una sola apertura semantica, sin duplicar copy ni media.
- [x] La fotografia solo queda `sticky` en escritorio capaz y se libera antes de la seccion del camino.
- [x] La respuesta al scroll usa solo `transform`, sin propiedades de layout, dependencias ni otro `IntersectionObserver`.
- [x] Se conservan caption visible de IA, fuentes AVIF/WebP responsive, jerarquia de CTA y orden de lectura completo sin JavaScript.
- [x] `prefers-reduced-motion` recibe una composicion estatica intencional, sin seguimiento espacial.
- [x] Movil queda en flujo normal, sin sticky, overflow horizontal ni region vacia sobredimensionada.
- [x] Se retiro la linea de contexto del hero sin sustituto y se ajusto la medida del H1; el wrapping fue comprobado en escritorio y movil.
- [x] Se comprobaron build, diff check, Impeccable, scroll, resize, reduced motion, teclado y renders 1440×900/390×844.

**Test-first exception:** the approved motion thesis and current static hero are the visual RED baseline; no meaningful deterministic unit test exists for scroll composition. Browser/runtime checks must prove the behavior and fallback.

**Evidencia observada (2026-10-08):**

- `npm run build`: correcto, termina en `[build] Complete!`.
- `git diff --check --` sobre todas las rutas autorizadas: correcto.
- Impeccable: `impeccable detect --json src/pages/index.astro src/components/astro/home/HomeHero.astro src/components/astro/home/HomeHeroMedia.astro src/components/astro/home/HomePains.astro` devuelve `[]`.
- Preview aislado en `http://127.0.0.1:4324`: a 1440×900 la media es `sticky`, permanece a `top: 92px` durante pains y a `scrollY: 1580` se libera por encima de `#camino`. La timeline CSS aplica una variacion de transform contenida. Sin reduced motion, `animationTimeline` resuelve a `--home-opening`.
- A 390×844 la media es `position: static`, no hay overflow horizontal, la caption queda inmediatamente antes de pains y la imagen no recibe animacion scroll-driven. El H1 conserva una medida legible en ambos breakpoints.
- Renders revisados: `/tmp/t20-1440-top.png`, `/tmp/t20-1440-reduced.png`, `/tmp/t20-390-top.png` y `/tmp/t20-390-reduced.png`. Los dos renders reduced-motion conservan la composicion completa y estatica.
- El HTML servido sin JavaScript mantiene el orden hero, fotografia con caption y pains. La fotografia conserva las ocho variantes AVIF/WebP y no se anadio ningun `IntersectionObserver` ni animacion de propiedades de layout.
- El orden DOM sigue copy, CTA, fotografia y pains. La fotografia no crea un destino de foco, por lo que el tabulado conserva el orden de enlaces legible.

**Commit de implementacion:** `f4130e3` `feat(home): acompana la apertura con la fotografia`.

**Cierre:** `149ecf5` `docs(odd): registra la evidencia de T20`. Evaluacion de riesgo para `f7336f6..149ecf5`: `medium`, `review_due=false`, motivo `under_budget`. El readback visual del padre confirma que la linea contextual desaparecio y que el H1 aprovecha el ancho recuperado en 1440×900 y 390×844.

**Recovery mirror:** pending until the runtime restores an authoritative Engram session identity.

### T2. Encode the hybrid visual canon

**Status: complete (2026-10-11).**

**Route:** delegated. Triggers: the change reconciles the visual contract across two non-trivial files and requires implementation verification. A read-only exploration found that the current site has no three same-intent card usages, so extracting `Card` or `Grid` components now would be premature.

**Problem:** `DESIGN.md` records the approved hybrid direction but still contains an absolute shadow ban. The design tokens do not distinguish controls, panels, cards and pills. Future choosable items need a bounded card treatment without turning narrative sections into generic card grids.

**Authorized scope:**

- Add semantic radius tokens for focus, controls, panels, cards and pills in `src/styles/global.css`.
- Add a card-only elevation token and rule. Do not introduce a generic shadow utility or migrate current surfaces.
- Update `DESIGN.md` so narrative collections remain flat with hairlines, while cards are reserved for choosable items such as trainings, store services and cases.
- Defer reusable `Card` and `Grid` components until at least three same-intent usages exist.
- Do not add stars, ratings or testimonial-like proof. The owner confirmed on 2026-10-11 that Zanovix does not yet have verified reviews, and the honesty rule forbids fabricated social proof.

**Acceptance checklist:**

- [x] Radius tokens express semantic intent without changing current rendering.
- [x] Elevation is available only through the documented card pattern.
- [x] The absolute shadow ban is reconciled without allowing decorative shadow elsewhere.
- [x] `DESIGN.md` states when cards are and are not appropriate.
- [x] No `Card` or `Grid` abstraction is created prematurely.
- [x] `npm run build`, `git diff --check` and the focused Impeccable detector pass.
- [x] The task closes with implementation and verification evidence plus a work-unit commit.

**Test-first exception:** this task changes design tokens and documentation but intentionally does not change rendered behavior. There is no meaningful deterministic RED test; structural checks, build and focused design-system inspection are the proportionate proof.

**Outcome:** `global.css` now declares semantic radii for focus, controls, panels,
cards and pills, plus a soft card-only elevation token. `DESIGN.md` replaces the
absolute flatness rule with a hybrid contract: narrative collections stay flat and
use hairlines, while choosable trainings, store services and cases may use the bounded
card treatment. Reusable `Card` and `Grid` components remain deferred until three
same-intent usages exist. No current selector was migrated and no proof content was
added.

**Verification:**

- `npm run build`: passed, ending in `[build] Complete!`. Node emitted the existing
  `DEP0205` warning for `module.register()`.
- `git diff --check -- DESIGN.md src/styles/global.css odd/tasks/web-claridad-ia-malaga.md`:
  passed with no output.
- `rg -n "box-shadow|shadow" src DESIGN.md`: passed as an inventory. Its only source
  match is the new `--shadow-card` definition and its comment; the remaining matches
  document the bounded rule in `DESIGN.md`.
- `.agents/skills/impeccable/scripts/impeccable detect --json DESIGN.md src/styles/global.css`:
  passed with `[]`.
- Structural readback found the six new token definitions and no `var()` consumer in
  `global.css`, components or pages. Existing hard-coded radius selectors remain
  unchanged, proving no rendered surface was migrated.

**Work-unit commit:** `b1a2319` `feat(diseno): codifica el canon hibrido de tarjetas`.

**Risk assessment:** `medium` for `8788974..943603f`, `review_due=false`, reason
`under_budget`. Receipt-driven review remains disabled, so the writer verification and
the parent `git diff --check` spot check are the verification of record.

**Recovery mirror:** pending until the runtime restores an authoritative Engram session identity.

### Then (unordered backlog)

- **T4** `/formaciones` (Aprender): content collection, listing, sign-up through `/api/lead`. Blocked on owner input: topics, approximate dates, format (in person in Málaga, online, both). Add it to the nav when it exists.
- **T5** SmartCatering case as the first entry in `src/content/casos/` (rendered by `src/pages/casos/[...slug].astro`). Evidence: dated AI-answer captures from 2026-07-16 (ChatGPT recommends Smart Catering for corporate events in Málaga; Perplexity reads the brand correctly). The original screenshot files may be gone; recapture if needed. **Blocked on the Google Search Console export** from the owner (Performance, 16 months, queries and pages, plus the site launch date for before/after). Never use the "+31,8% impresiones" or "80.000€/año" figures (not attributable to Zanovix).
- **T7** Store: decide whether to rescue `archive/tienda-n8n` (Stripe checkout, catalog, N8N audit) or rebuild. Only services with a visible price go in the store.
- **T16** `/acompanamiento` page (Acompañar). Blocked on owner input: retainer scope (price is not shown).
- **T17** Optional: `robots` prop in `PageLayout`/`Base` to allow `noindex` on `/casos` while it has no published case.
- **T18** Local SEO follow-ups: the only address in the code is Mijas 29650 (Málaga province); keep it consistent with the Google Business Profile. Consider an `llms.txt` and Open Graph cards (both exist in `archive/tienda-n8n` history and can be cherry-picked).

## Open owner inputs

- Google Search Console export for SmartCatering (blocks T5).
- Trainings: topics, dates, format (blocks T4).
- Retainer scope (blocks T16).
- Approval of the unexplained `@astrojs/node` major upgrade and `.gitignore` change.
- Legal review of the rewritten `/privacidad` after T14.
- When to open the tracker PR (`rework/estrategia-posicionamiento` → `master`, draft) and the chained child PRs.

## Progress log (condensed)

- 2026-09-06: branch cleanup; strategy rewritten to "Constructor" (0f59cfa), later superseded.
- 2026-10-07: T1 strategy v3 "Claridad" (af0f478). Home v1 with local SEO (e3067a5), H1 with "tecnología" (4b01f3d), hero image (3075e32), site-wide schema/title (b5c981e). `/diagnostico` without price (a4baf55). Assistant prompt aligned (8e3bfa0). Cleanup: removals, nav, 301s, dead code (c1edc25); `/sobre` with the method merged (10bd3cd). Impeccable plugin 4.4.0 installed for this project (local scope, `.claude/settings.local.json`, gitignored; its commands appear after `/reload-plugins` in Claude Code).
- 2026-10-08: `/casos` shrunk 546 → 50 lines (cf8461c). Services hub + 3 pages on one template, removals + 301s (0e09407, 51550a8, eac815a). Total vs master (src + astro.config): 63 files, +3139/−6827. Decision to remove the assistant; first Codex run for T14 stopped on the `LeadForm.tsx` dependency without changing anything.
- Every slice: `npm run build` green, re-run by the reviewer; screenshots at 390 and 1280 px reviewed. Receipt-driven review is off globally, so no native review ran.
- 2026-10-14: Release preparation (Claude, owner-approved). A clean build like the Dockerfile (git archive + npm ci + build) failed on the rework tip AND on old master: Astro's default image service imports `sharp`, which is not a dependency. Local builds hid it because an uncommitted `@astrojs/node` ^11.1.7 upgrade (invalid: requires astro ^7.2.1; project uses 6.4.2) had pulled sharp in. Fix 54505e0: `image: { service: passthroughImageService() }` in astro.config.mjs (the site does not use astro:assets) and `.codegraph/` ignored; package.json and lockfile unchanged. The invalid upgrade was discarded (backup patch kept outside the repo); the uncommitted `.gitignore` line for `.atl/` was also set aside. Clean production build green; smoke test on the built server: all pages 200, 301s correct, /api/assistant 404, hero image and sitemap 200. Local `master` fast-forwarded to 54505e0 (54 commits ahead of origin/master). Not pushed, not deployed. The contact form's real email delivery (SMTP) was not tested.
