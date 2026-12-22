# Task List: GitCraft Platform (v1)

## Phase 1 — Reliability
- [x] Sanitize `403`/`429`/`503` errors in `src/lib/github.ts` and return themed fallback SVGs (`renderRateLimitSvg`)
- [x] Add layered in-memory LRU cache + stale fallback + `Cache-Control` / `stale-while-revalidate` headers
- [x] Support `GITHUB_TOKEN` and comma-separated `GITHUB_TOKENS` rotation on rate limits
- [x] Add `.eslintrc.json` and remove unused `Dock.tsx`, `GlassSurface.tsx`, `ShinyText.tsx`

## Phase 2 — SVG Quality System
- [x] Add `npm run validate:svg` (`scripts/validate-svg.mjs`) validating all `12 skins × 38 themes × 20 sections` (9,120 SVGs)
- [x] Verify light and dark mode parity across all 12 skins
- [x] Add `@media (prefers-reduced-motion: reduce)` to `wrapSvg()` and animated `/api/v1/card/*` SVGs
- [x] Version API under `/api/v1/section/*` and `/api/v1/card/*` with `308` redirects on legacy routes

## Phase 3 — Static Fallback (No Hot-Linking)
- [x] Create `scripts/generate-static-cards.mjs` CLI (`npm run generate:cards`)
- [x] Create `templates/github-actions/gitcraft-static-cards.yml`
- [x] Document Live URL vs Committed Static SVGs in `README.md`

## Phase 4 — Publish Flow
- [x] Configure `read:user public_repo` scope and server-side JWT `accessToken` in `src/auth.ts`
- [x] Implement `POST /api/v1/publish` supporting `pr` and `commit` to `<username>/<username>/README.md`
- [x] Wire optional Publish UI in `src/components/studio/ReadmeCanvas.tsx` while keeping Copy/Download login-free

## Phase 5 — Self-Host, Docs, Branding & Team Setup
- [x] Add `Dockerfile`, `docker-compose.yml`, `.dockerignore`, Deploy-to-Vercel button, and full `.env.local.example`
- [x] Write `docs/THEME_SPEC.md` and add Credits section in `README.md`
- [x] Create GitCraft SVG & PNG logos (`public/logo.*`, `public/logo-wordmark.*`, `public/apple-touch-icon.png`, `src/app/icon.svg`)
- [x] Enable Spec Kit (`bash` + `powershell` scripts, `agy` integration) and add `INFO.md`, `AGENTS.md`, `.agent/rules/gitcraft-workflow.md`

## Pending Manual / Live Verifications
- [ ] Run `docker compose up -d --build` in an environment with Docker Engine running
- [ ] Test live OAuth PR/commit publish flow in browser with `public_repo` scope
- [ ] Test `templates/github-actions/gitcraft-static-cards.yml` inside a live GitHub Actions workflow run
