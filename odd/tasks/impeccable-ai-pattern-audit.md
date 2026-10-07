# Impeccable AI-pattern audit

## Objective

Install the project-local Codex Impeccable skill and complete a read-only AI-pattern audit of the local site.

## Scope and constraints

- Authorized installation surface: `.agents/skills/impeccable/**`; no hooks, local configuration, package files, `.gitignore`, or site code were changed by this feature.
- Engram mirror: pending because this runtime has no authoritative registered session identity.

## Decision

Use `--no-hooks`: automatic post-edit and Stop hooks add execution/download side effects and are unnecessary for a read-only detector audit. The tradeoff is no automatic detector invocation.

## Delivery

- Strategy: `single-pr`.
- No remote action or implementation is authorized.

## Tasks

- [x] **I1 — Install and verify Impeccable**
  - Route: delegated; triggers: preparation/external tooling and multi-file skill install.
  - Evidence: commit `2e24369de67f5de2fd68e06355c8fe9aecfde854`; Impeccable skill `4.5.0`, engine `0.1.11`; no hooks or local Impeccable config created.
- [x] **I2 — Independently audit and recommend**
  - Status: **FINDINGS**. No implementation was authorized or performed; the local server remains running for user review.
  - Detector evidence: installed local script exited `2` with three primary findings. The `npx` registry lookup failure was environmental and superseded by the local script. All 12 rendered scans succeeded outside the sandbox at `/`, `/diagnostico`, `/servicios`, `/sobre`, `/contacto`, and `/privacidad`, at `1440x900` and `390x844`; exit `2` denotes findings. Logs are under `/tmp`.
  - Ranked root findings: **P1** generic AI-generated home hero; **P2** glass/capsule navigation plus width/padding layout animation; **P2** rounded CTA/control system conflicts with the documented flat canon; **P2** dormant retired v1 motion primitives are globally loaded; **P3** redundant `Conversación` kicker on contacto; **P3** excessive tracking on privacy metadata.
  - False positives: skip-link text-overflow, nav cross-fade buried-raster, privacy heading rhythm, and functional all-caps labels.
  - Positives: no shadows, decorative gradients, card-grid repetition, purple defaults, fake proof, or horizontal overflow. Málaga/RGPD/AI Act specificity and honest qualification are strong anti-slop signals.
  - Recommendation: replace the hero evidence first; resolve the visual canon before navigation or CTA changes.

## Result

The feature audit is complete. Findings are recorded for a future, separately authorized implementation.
