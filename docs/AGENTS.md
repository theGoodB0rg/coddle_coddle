# Agent Operations Guide

This file keeps AI and automation agents aligned with the broader plan documented in `project_planned.md`. Treat it as a quick-reference checklist; the full context lives in `docs/AI-CONTEXT.md`.

---

## Daily Operating Ritual

1. **Prepare**
   - Read `docs/AI-CONTEXT.md` to refresh golden rules and current snapshot.
   - Review `ROADMAP.md` context anchors and identify the active mini-phase.
   - Update `TODO.md` with the tasks you will attempt (unchecked state).
2. **Execute**
   - Make modular changes (components vs. composables vs. utils) one scope at a time.
   - Keep documentation in sync as you go—do not defer edits to the end of a long session.
   - Run lint/typecheck/tests relevant to the touched scope.
   - When working on release readiness, capture evidence in `docs/QA-REPORT.md` and run `pnpm run build` then `pnpm exec lhci autorun --config=./lighthouserc.json` (spawns `pnpm run preview:ci`).
3. **Close the Loop**
   - Tick completed items in `TODO.md` and note any follow-up tasks.
   - Append a dated summary to `CHANGELOG.md` (include validation notes).
   - Verify the roadmap still reflects reality; adjust mini-phase checkboxes if needed.

---

## Validation Matrix

| Scope touched | Required checks                               |
| ------------- | --------------------------------------------- |
| Components/UI | `pnpm run lint`, visual smoke test            |
| Composables   | `pnpm run lint`, targeted unit tests          |
| Scripts       | `pnpm run lint`, run the script locally       |
| Docs only     | Proofread, ensure cross-links remain accurate |

Record notable validation output in `CHANGELOG.md` under the relevant date.

---

## Context Sync Shortcuts

- **Need the big picture?** Read `project_planned.md` (read-only) then `docs/AI-CONTEXT.md`.
- **Need the immediate plan?** Check `ROADMAP.md` (version gates) and `TODO.md` (actionable tasks).
- **Need deployment info?** Follow `docs/DEPLOYMENT.md`.

Keep this file updated whenever the operating procedure shifts. Log modifications here in the changelog so future sessions can trace the evolution of agent instructions.
