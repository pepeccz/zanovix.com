# Install Impeccable for the AI-pattern audit

## Objective

Install the project-local Codex Impeccable skill and run a read-only AI-pattern audit of the local site.

## Scope and constraints

- Authorized installation surface: `.agents/skills/impeccable/**`.
- The audit is read-only and remains a separate task.
- Do not modify hooks, local Impeccable configuration, package files, `.gitignore`, or unrelated worktree changes.
- Engram mirror: pending because this runtime has no authoritative registered session identity.

## Decision

Install with `--no-hooks`. This deliberately avoids automatic post-edit and Stop hooks, which have extra execution/download side effects and are unnecessary for a read-only detector audit. The tradeoff is that Impeccable will not automatically run after edits or at session stop.

## Delivery

- Strategy: `single-pr`.
- Rationale: this is local tooling plus a read-only audit; no remote action is authorized.

## Tasks

- [x] **I1 — Install and verify Impeccable**
  - Route: delegated.
  - Triggers: preparation/external tooling and multi-file skill install.
  - Test-first exception: tooling configuration has no meaningful deterministic RED; verify structure, version, and official detector availability.
  - Acceptance: the project-local Codex skill is installed without hooks; detector help is available; only authorized files are committed.
  - Evidence: `npx impeccable install -y --providers=codex --scope=project --no-hooks` installed `.agents/skills/impeccable`; `SKILL.md` declares version `4.5.0`, engine `0.1.11`; `npx impeccable detect --help` succeeded. No detector scan was run. `.codex/hooks.json` and `.impeccable/config.local.json` are absent.
- [ ] **I2 — Independently audit and recommend**
  - Route: delegated.
  - Acceptance: a read-only audit identifies AI-pattern findings and prioritized recommendations.
  - Evidence: pending.

## Next step

Complete I1, then assign I2 to an independent reviewer. Do not run the detector during I1.
