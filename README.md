# 🎮 Coddle - Daily Coding Word Game

Guess the 5-letter programming term in 6 tries. A new word every day.

**Status:** 🚧 In Development - v1.0 MVP

## 🚀 Tech Stack

- Nuxt 3 (Vue 3 + SSR)
- Tailwind CSS
- TypeScript
- Vercel (hosting)

## 📦 Quick Start

```bash
# Install dependencies
pnpm install

# Generate + validate today's dataset
pnpm run gen-wordlist
pnpm run validate-words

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

- `/src/components` - Vue components
- `/src/composables` - Reusable logic
- `/src/utils` - Pure functions
- `/scripts` - Build scripts
- `/docs` - Documentation

## 🛠️ Available Scripts

| Command                   | Description                                       |
| ------------------------- | ------------------------------------------------- |
| `pnpm run dev`            | Launch Nuxt in development mode with HMR          |
| `pnpm run build`          | Create the production build                       |
| `pnpm run lint`           | ESLint across `.ts`, `.js`, and `.vue` files      |
| `pnpm run typecheck`      | Vue/TypeScript type checking (no emit)            |
| `pnpm run test`           | Run Vitest unit tests                             |
| `pnpm run gen-wordlist`   | Scrape + curate the 5-letter programming wordlist |
| `pnpm run validate-words` | Assert structure and quality of `words.json`      |
| `pnpm run gen-sitemap`    | Generate `public/sitemap.xml` from Nuxt routes    |
| `pnpm run deploy:vercel`  | Deploy the prebuilt bundle to Vercel              |

## 🎯 Features

- ✅ Daily coding word puzzle
- ✅ Mobile-first responsive design
- ✅ Share results (emoji grid)
- ✅ Dark mode
- ✅ localStorage persistence
- ✅ Server-rendered SEO (meta tags, OG, JSON-LD, sitemap, robots)
- ⏳ Stats tracking (v1.5)
- ⏳ Leaderboards (v2.0)
- ⏳ Multiplayer mode (v3.0)

## 📈 Roadmap

See [ROADMAP.md](./ROADMAP.md) for detailed version plans.

## 📄 License

MIT License

## 💬 Contact

- GitHub: [@theGoodB0rg](https://github.com/theGoodB0rg)

---

Built with ☕ by developers, for developers.
