# AI Continuity Playbook – Coddle

> Always cross-check with `project_planned.md` for the authoritative long-form blueprint. This file distills the essential context required to keep AI-guided sessions aligned.

---

## Project Purpose

Coddle is a daily coding word game for developers: guess a 5-letter programming term in six tries, with a new word available every UTC day. The product is intentionally lightweight, shareable, and primed for organic growth.

## Golden Rules (Never Break)

1. **Mobile-first performance** – Lighthouse mobile score ≥ 95, responsive-first layout.
2. **SEO-complete** – SSR meta tags, JSON-LD, canonical URLs, dynamic sitemap/robots, OG/Twitter cards.
3. **Strict modularity** – Components, composables, and utilities must stay decoupled (`/src/components`, `/src/composables`, `/src/utils`).
4. **Automation-first ops** – Scripts for wordlist, sitemap, validation run via `pnpm` commands.
5. **Docs stay in lockstep** – `ROADMAP.md`, `TODO.md`, `CHANGELOG.md`, and this playbook are updated during every meaningful edit.

## Conventional Commit Policy

Follow [Conventional Commits](https://www.conventionalcommits.org/) for every commit message so automated changelog tooling can parse history.

- **Format:** `type(optional-scope): concise summary`.
- **Allowed types:** `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- **Scope guidance:** use folder-level scope (e.g., `components`, `composables`, `docs`) when it adds clarity; omit if redundant.
- **Body:** include motivation, implementation notes, and validation steps when the change is non-trivial.
- **Breaking changes:** append `BREAKING CHANGE:` in the footer with migration notes when behavior shifts.

Example: `feat(composables): add useGame state machine`.

---

## Current Snapshot (2025-10-05)

- **Version:** v1.0 MVP (In Development)
- **Target Launch:** October 6, 2025
- **Status:** Launch readiness (Phase 3) complete — SEO, about page, automation scripts, and docs synced.
- **Primary Focus:** QA & Validation checklist — automated Vitest coverage in place (useGame + CoddleBoard), documented in `docs/QA-REPORT.md`; run physical share-sheet check and scripted Lighthouse audit (`pnpm run lighthouse:mobile`) before launch.

### Metrics Gatekeepers

- Build v1.5 only if v1.0 hits **500+ DAU**.
- Build v2.0 only if v1.5 hits **2,000+ DAU**.
- Build v3.0 only if v2.0 hits **10,000+ DAU**.

---

## Normalized Folder Structure (see plan §1)

```

├─ public/               # robots.txt, sitemap.xml (generated), manifest (future)
├─ src/
│  ├─ components/        # Vue SFCs – pure UI, no side-effects
│  ├─ composables/       # Vue composables – game/share/stats logic
│  ├─ utils/             # Pure TS helpers (wordlist, date, seo)
│  ├─ assets/            # Tailwind, CSS, future sounds/assets
│  ├─ pages/             # Nuxt file-based routes
│  ├─ layouts/           # App shells
│  ├─ plugins/           # Analytics/ads (v1.5+)
│  └─ static-data/       # Generated JSON (words, sponsors)
├─ scripts/              # Automation scripts (wordlist/sitemap/validation)
├─ docs/                 # Documentation (this file, deployment, launch notes)
└─ package.json          # pnpm scripts defined in plan §13
```

---

## Key Modules & Responsibilities

- `src/components/CoddleBoard.vue` – renders 6×5 grid, triggers animations.
- `src/components/Keyboard.vue` – virtual keyboard, listens to physical keys.
- `src/components/Modal.vue` – handles win/lose/help overlays.
- `src/components/Tile.vue` – single tile with flip/shake/bounce animations.
- `src/components/ShareButton.vue` – copies share grid text.
- `src/composables/useGame.ts` – game state machine, localStorage persistence.
- `src/composables/useShare.ts` – emoji grid + clipboard helper.
- `src/composables/useStats.ts` – placeholder for streaks/win rate (v1 instrumentation only).
- `src/utils/wordlist.ts` – word cycling logic based on UTC offset.
- `src/utils/date.ts` – UTC string/day number helpers.
- `src/utils/seo.ts` – builds meta tags + JSON-LD payloads (homepage + about hooked in).
- `scripts/gen-wordlist.js` – scrapes/cleans 5-letter coding terms (Wikipedia, MDN, Dev.to, Stack Overflow).
- `scripts/validate-words.js` – asserts wordlist integrity (structure, duplicates, difficulty bounds).
- `scripts/gen-sitemap.js` – outputs sitemap at build time from Nuxt pages.

---

## AI Operating Procedure

### 1. Before Editing

1. Read `TODO.md` to select bite-sized tasks within the current phase.
2. Review `ROADMAP.md` context anchors and relevant version section.
3. Revisit this playbook to confirm golden rules and latest snapshot.
4. Log intended tasks in `TODO.md` (unchecked) if they are missing.

### 2. During Editing

- Work module-by-module; do not mix unrelated phase tasks in one commit.
- Maintain modular boundaries (UI in components, logic in composables, pure functions in utils).
- For new files, add descriptive comments or JSDoc as noted in plan §10.
- If scope grows, split the task and update `TODO.md` immediately.

### 3. After Editing

1. Tick off completed items in `TODO.md`.
2. Append a dated entry to `CHANGELOG.md` summarizing the change (keep scope-specific subsections: Added/Changed/Fixed).
3. Update `ROADMAP.md` mini-phase status if progress shifts.
4. Capture validation steps (lint/tests/manual checks) in the changelog entry.
5. If architecture or process changed, refresh this playbook and flag the update in the “Documentation Sync Matrix” below.

---

## Testing & Validation Ladder

1. `pnpm run lint`
2. `pnpm run typecheck`
3. Unit tests (Vitest) covering composables/utilities.
4. Component tests (Cypress/Vitest DOM) for board + keyboard interactions.
5. Manual QA: win, lose, invalid word, mobile viewport, keyboard entry.
6. Lighthouse mobile run ≥ 95; document score + date in `CHANGELOG.md`.

---

## Documentation Sync Matrix

| File                 | Purpose                                  | When to Touch                                     |
| -------------------- | ---------------------------------------- | ------------------------------------------------- |
| `project_planned.md` | Master blueprint                         | **Never edit** (read-only reference)              |
| `ROADMAP.md`         | Version phases & metrics                 | After feature scope changes or milestone progress |
| `TODO.md`            | Bite-sized execution checklist           | Before/after every working session                |
| `CHANGELOG.md`       | Historical log of changes & validation   | After any code/content change                     |
| `docs/AI-CONTEXT.md` | This playbook                            | When rules/process/architecture change            |
| `docs/DEPLOYMENT.md` | Deployment + ops steps                   | After CLI/scripts or hosting strategy change      |
| `docs/AGENTS.md`     | Rapid checklist for AI/automation agents | When the operating ritual changes                 |

Keep the four mutable docs (`ROADMAP`, `TODO`, `CHANGELOG`, `AI-CONTEXT`) synchronized—no doc should lag more than one session behind.

---

## Upcoming Considerations

- Prepare `/docs/launch/` with marketing assets before Phase 3 completes.
- Record Lighthouse scores & critical metrics in `CHANGELOG.md` for reproducibility.
- Track DAU triggers via Vercel Analytics export once v1 launches.

---

_Last review: 2025-10-05 — update this header whenever the playbook changes._
