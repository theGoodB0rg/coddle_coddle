# Deployment & Ops Guide (Vercel + pnpm)

This guide mirrors the build/deploy flow outlined in `project_planned.md` §9. Keep it updated whenever scripts, commands, or hosting decisions change.

---

## Prerequisites

- Node.js 20.x (LTS) installed locally.
- `pnpm` ≥ 8.0 installed globally (`npm i -g pnpm`).
- Vercel account with access to the `theGoodB0rg/coddle` repository.
- Git configured with access to the main branch.

---

## Local Workflow

1. Install dependencies
   ```bash
   pnpm install
   ```
2. Generate the daily word assets _(first run or when sources change)_
   ```bash
   pnpm run gen-wordlist
   pnpm run validate-words
   ```
3. Generate/update sitemap (uses current routes)
   ```bash
   pnpm run gen-sitemap
   ```
4. Start the dev server
   ```bash
   pnpm run dev
   ```
5. Run lint + typecheck before committing
   ```bash
   pnpm run lint
   pnpm run typecheck
   ```

---

## Pre-Deploy Checklist (Run in Order)

1. `pnpm install`
2. `pnpm run gen-wordlist`
3. `pnpm run validate-words`
4. `pnpm run gen-sitemap`
5. `pnpm run lint`
6. `pnpm run typecheck`
7. `pnpm run build`
8. `pnpm run preview` _(optional manual QA)_
9. `pnpm run deploy:vercel`

Record any manual QA results (Lighthouse, device checks) in `CHANGELOG.md`.

---

## Deployment Options

### GitHub → Vercel (Recommended)

1. Ensure `main` branch is green (all checks pass).
2. Push to `main`; Vercel auto-builds and deploys.
3. Monitor deployment logs in the Vercel dashboard.

### Vercel CLI

```bash
pnpm exec vercel login        # first-time only
pnpm exec vercel pull         # sync project + env vars
pnpm run deploy:vercel        # builds + deploys using the helper script
```

> `pnpm run deploy:vercel` runs the Nuxt build and deploys the prebuilt output via `vercel deploy --prebuilt --prod`.

---

## Environment Variables (`.env.example`)

- `NUXT_PUBLIC_SITE_URL=https://coddle.dev`

Any new env var **must**:

1. Be documented in `.env.example` with sensible defaults.
2. Be added to the Vercel dashboard (Project → Settings → Environment Variables).
3. Be referenced in `docs/AI-CONTEXT.md` if it affects runtime behavior.

---

## Post-Deploy Validation

- Visit production URL and play both win + lose scenarios.
- Test share flow (clipboard + rendered text).
- Verify `/sitemap.xml` and `/robots.txt` respond with 200.
- Run Lighthouse mobile score (target ≥ 95) and note results in `CHANGELOG.md`.
- Confirm OG/Twitter previews using [metatags.io](https://metatags.io/) or similar.

---

## Rollback & Monitoring

- Rollback: Vercel Dashboard → Deployments → Promote previous successful deployment.
- Monitoring: use Vercel Analytics for traffic + Core Web Vitals.
- Logs: `vercel logs <deployment-url>` for server output (if applicable).

---

## Troubleshooting

- **Build fails**: rerun `pnpm run lint` and `pnpm run typecheck` locally; inspect Vercel build logs for missing env vars.
- **Wordlist issues**: rerun `pnpm run gen-wordlist` and `pnpm run validate-words`; commit regenerated JSON.
- **Sitemap stale**: ensure `pnpm run gen-sitemap` runs before build; consider hooking into `postbuild` script if drift occurs.

---

Keep this document synchronized with automation scripts and deployment tooling updates. Log each modification in `CHANGELOG.md` under a “Docs” note.
