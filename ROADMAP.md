# 📈 Coddle Roadmap

Version-gated feature development based on user metrics and validation.

---

## 🧭 Context Anchors (Read Before Updating Anything)

- 🔁 Golden rules live in `project_planned.md` (§0). Preserve mobile-first, SEO, automation, and modular requirements with every edit.
- 🧱 Everything must stay modular: components/composables/utils split exactly as documented in the plan.
- ✅ Keep `ROADMAP.md`, `TODO.md`, `CHANGELOG.md`, `docs/AI-CONTEXT.md`, and `docs/AGENTS.md` synchronized after each working session.
- 📆 Work in bite-sized mini-phases with explicit acceptance criteria per version.
- 🤖 Follow the AI workflow: review `docs/AI-CONTEXT.md` + `TODO.md` before edits, update `CHANGELOG.md` afterwards.

> 📌 When new context emerges, update this section and `docs/AI-CONTEXT.md` so future sessions inherit it.

---

## ✅ v1.0 - MVP (48h build) - CURRENT

**Status:** 🚧 In Development

**Mini-Phases & Core Features:**

1. **Foundation (Day 0-0.5)**
   - [x] Confirm Nuxt 3 + Tailwind baseline
   - [x] Scaffold folder structure from plan §1
   - [x] Ensure `pnpm i && pnpm dev` single-command dev flow
2. **Game Loop (Day 0.5-1.5)**
   - [x] Game board (6×5 grid)
   - [x] Virtual keyboard
   - [x] Daily word from wordlist
   - [x] localStorage state persistence
3. **Polish & Shareability (Day 1.5-2)**
   - [x] Win/lose modals
   - [x] Share functionality (emoji grid + URL)
   - [x] Responsive mobile-first design
4. **Launch Readiness (Day 2)**
   - [x] Basic SEO (meta tags, OG, JSON-LD)
   - [x] Sitemap.xml + robots.txt
   - [x] About page (how to play)
   - [x] Automated wordlist generation
   - [x] Dark mode (default, no toggle needed)

**Success Metric:** 500+ daily active users within 30 days

**Timeline:** Launch by October 6, 2025

**Philosophy:** No analytics, no ads, no complexity - pure game experience

---

## 🎯 v1.5 - Validation Phase

**Build Trigger:** Only if v1.0 hits **500+ DAU**

**Mini-Phases & Features:**

1. **Insights Foundation**
   - [ ] Stats page (personal win %, guess distribution)
   - [ ] Plausible Analytics integration (privacy-first, no cookies)
2. **Immersion Layer**
   - [ ] Sound effects (toggle-able)
     - Key press tick
     - Correct letter ding
     - Win fanfare
     - Loss buzz
   - [ ] Streak counter (days played in a row)
   - [ ] Hard mode toggle (revealed hints must be used)
3. **Accessibility & Controls**
   - [ ] High contrast mode (accessibility)
   - [ ] Settings modal (sound, hard mode, contrast)
4. **Lightweight Backend**
   - [ ] Basic server API for anonymous aggregate stats
     - Today's guess distribution
     - Average guesses
     - Win rate %

**Success Metric:** 2,000+ daily active users within 60 days of v1.5 launch

**Time Estimate:** +16 hours development

---

## 💰 v2.0 - Monetization

**Build Trigger:** Only if v1.5 hits **2,000+ DAU**

**Mini-Phases & Features:**

1. **Revenue Hooks**
   - [ ] Google AdSense (single placement below keyboard)
   - [ ] Custom sponsor slots
   - [ ] Affiliate partnerships
2. **Owned Audience**
   - [ ] Newsletter signup (Mailerlite/ConvertKit)
   - [ ] Blog/content engine (Nuxt Content)
   - [ ] RSS feed for blog

**Revenue Target:** $500-1,000/month from AdSense + sponsors

**Time Estimate:** +24 hours development

---

## 🚀 v3.0 - Scale Features

**Build Trigger:** Only if v2.0 hits **10,000+ DAU**

**Mini-Phases & Features:**

1. **Multiplayer & Competition**
   - [ ] Multiplayer mode
   - [ ] Global leaderboard
2. **Premium Experience**
   - [ ] Premium tier ($2.99/month or $19/year)
   - [ ] PWA + Offline mode
3. **Platform Expansion**
   - [ ] Mobile apps (React Native or Flutter)
   - [ ] API for developers
   - [ ] Language variants

**Revenue Target:** $5,000-10,000/month (mix of ads, premium, sponsors)

**Time Estimate:** +80 hours development (staged rollout)

---

## 📊 Success Metrics Summary

| Version           | DAU Trigger | Revenue Target      | Time Investment |
| ----------------- | ----------- | ------------------- | --------------- |
| v1.0 MVP          | Launch      | $0                  | 48 hours        |
| v1.5 Validation   | 500+ DAU    | $50/month           | +16 hours       |
| v2.0 Monetization | 2,000+ DAU  | $500-1,000/month    | +24 hours       |
| v3.0 Scale        | 10,000+ DAU | $5,000-10,000/month | +80 hours       |

---

**Last Updated:** October 4, 2025
**Current Version:** v1.0 MVP (In Development)
**Next Milestone:** Launch v1.0 by October 6, 2025

> 🔄 After editing the roadmap, immediately mirror changes in `TODO.md` (task breakdown) and `CHANGELOG.md` (context log).
