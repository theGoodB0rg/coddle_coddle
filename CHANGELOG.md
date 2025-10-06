# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

### Added

- Initial project structure
- README.md with project overview
- ROADMAP.md with version-gated features
- TODO.md with comprehensive task checklist
- CHANGELOG.md for tracking all changes
- `docs/AGENTS.md` quick-reference operating guide for AI collaborators
- Nuxt 3 project scaffolding (`package.json`, `nuxt.config.ts`, Tailwind/PostCSS configs)
- Baseline dark layout shell and placeholder game components
- Supporting configs: ESLint, Prettier, TypeScript, `.env.example`, expanded `.gitignore`
- Phase 1 game loop: interactive board, tile, keyboard, share button, and stats/share composables.
- Phase 3 launch readiness: SEO helper (`src/utils/seo.ts`), structured data wiring, `/pages/about.vue`, and social share image asset.
- Automation scripts for wordlist generation, validation, and sitemap creation with corresponding pnpm commands.
- Automated QA coverage: Vitest suites for `useGame` composable and `CoddleBoard` component.
- QA documentation: `docs/QA-REPORT.md` capturing manual scenario outcomes, automated evidence, and audit plan.
- Lighthouse CI workflow: `lighthouserc.json`, `pnpm run lighthouse:mobile`, and `@lhci/cli` dev dependency.
- `pnpm run preview:ci` helper for Lighthouse, plus first audit scores captured (home: Perf 0.93, A11y 0.84; about: Perf 0.97, A11y 0.91).

### Changed

- Reframed `ROADMAP.md` with context anchors and mini-phase breakdown per version.
- Replaced `TODO.md` with phased, modular task matrix aligned to golden rules.
- Expanded `docs/AI-CONTEXT.md` into an AI operating playbook with sync instructions.
- Updated `docs/DEPLOYMENT.md` to match pnpm workflow and pre-deploy checklist.
- Recorded dependency installation blocker (public registry ENOTFOUND for `@nuxt/tsconfig`) for follow-up.
- Documented the Conventional Commits policy in `docs/AI-CONTEXT.md` and reconciled Phase 0 checklist completion notes in `TODO.md`.
- Wired the default layout help control and homepage to the new Phase 1 game loop, share workflow, and player stats UI.
- Updated README, deployment guide, AI context, roadmap, and TODO to reflect completed Phase 3 deliverables and new automation steps.
- Marked QA checklist progress in `TODO.md` and refreshed AI context with validation focus.
- Added `.lighthouse/` and `.lighthouseci/` to `.gitignore`, noted outstanding homepage Perf/A11y tuning.
- Extended `docs/AGENTS.md` with QA report + Lighthouse workflow expectations for future sessions.

## [1.0.0] - TBD

**Status:** 🚧 In Development  
**Target Launch:** October 6, 2025

### Planned Features (v1.0 MVP)

- Game board with 6×5 grid
- Virtual QWERTY keyboard
- Daily word from wordlist (UTC-based rotation)
- localStorage state persistence
- Win/lose modals
- Share functionality with emoji grid
- Mobile-first responsive design
- SEO optimization (meta tags, OG, JSON-LD, sitemap)
- About page (how to play)
- Dark mode default theme
- Automated wordlist generation scripts

**Last Updated:** October 4, 2025  
**Current Version:** 1.0.0 (In Development)
