# 🎯 Coddle – Daily Coding Challenge

Can you guess what the code outputs? A new snippet every day at 00:00 UTC.

**Status:** 🚧 In Development – v2.0 Pivot

## 📸 Preview

| Fresh challenge | Wrong answer | Nailed it! |
|---|---|---|
| ![Initial state](docs/screenshots/01-initial-state.png) | ![Wrong answer](docs/screenshots/02-wrong-answer.png) | ![Win modal](docs/screenshots/03-win-modal.png) |

### Game Flow

![Game flow recording](docs/screenshots/game-flow.webp)

## 🚀 Tech Stack

- Nuxt 3 (Vue 3 + SSR)
- Tailwind CSS
- TypeScript
- Vercel (hosting)

## 📦 Quick Start

```bash
# Install dependencies
pnpm install

# Validate challenge data
pnpm run validate-challenges

# Sync the sitemap before running locally
pnpm run gen-sitemap

# Start dev server
pnpm run dev
```

Build for production:

```bash
pnpm run build
```

Deploy to Vercel with a prebuilt bundle:

```bash
pnpm run deploy:vercel
```

## 📁 Project Structure

- `/src/components` – Vue components (`CodeSnippet`, `OptionGrid`, `AttemptTracker`, `Explanation`)
- `/src/composables` – Reusable logic (`useChallenge`, `useShare`, `useStats`)
- `/src/utils` – Pure functions (`challengeBank`, `date`, `seo`)
- `/src/static-data` – Challenge data (`challenges.json`)
- `/scripts` – Build & validation scripts
- `/docs` – Documentation & screenshots

## 🛠️ Available Scripts

| Command                        | Description                                    |
| ------------------------------ | ---------------------------------------------- |
| `pnpm run dev`                 | Launch Nuxt in development mode with HMR       |
| `pnpm run build`               | Create the production build                    |
| `pnpm run lint`                | ESLint across `.ts`, `.js`, and `.vue` files   |
| `pnpm run typecheck`           | Vue/TypeScript type checking (no emit)         |
| `pnpm run test`                | Run Vitest unit tests                          |
| `pnpm run validate-challenges` | Assert structure and quality of challenges     |
| `pnpm run gen-sitemap`         | Generate `public/sitemap.xml` from Nuxt routes |
| `pnpm run deploy:vercel`       | Deploy the prebuilt bundle to Vercel           |

## 🎯 Features

- ✅ Daily "Guess the Output" coding challenge
- ✅ 30 hand-curated JavaScript challenges
- ✅ Syntax-highlighted code snippets
- ✅ 3-attempt multiple-choice answers
- ✅ "Today I Learned" explanations after each challenge
- ✅ Share results (emoji pips)
- ✅ Mobile-first responsive design
- ✅ Dark mode
- ✅ localStorage persistence
- ✅ Stats tracking (games, win rate, streaks)
- ✅ Server-rendered SEO (meta tags, OG, JSON-LD, sitemap, robots)
- ⏳ More languages (Python, Rust, Go)
- ⏳ Leaderboards (v2.5)

## 📈 Roadmap

See [ROADMAP.md](./ROADMAP.md) for detailed version plans.

## 📄 License

MIT License

## 💬 Contact

- GitHub: [@theGoodB0rg](https://github.com/theGoodB0rg)

---

Built with ☕ by developers, for developers.
