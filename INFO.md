# GitCraft — Project Info & Contributor Guide

> **Organization:** Crystal Studio Labs (`Crystal-Studio-Labs`)  
> **Project Leads:** **Shuvransu Sekhar Sahoo** (`@SahooShuvranshu`, Admin) & **Pruthiraj Lenka** (`@Pruthiraj2007`, Maintain)  
> **Other Org Members:** `@SnehalMoharana` (Read) • `@Subhankar101` (Read)  
> **Live Production URL:** https://gitcraft-labs.vercel.app  
> **License:** MIT

---

## 1. What GitCraft Is

**GitCraft** is a 100% free, open-source, self-hostable GitHub profile, README, and dynamic SVG card studio built with **Next.js 14 (App Router)**, **React 18**, **TypeScript**, **Tailwind CSS**, and **NextAuth v5**.

Core principles:
- **Zero Paywalls & Zero Mandatory Login:** Every studio (`/cards`, `/cards/svg`, `/skins/repo`, `/skins/widgets`, `/templates`, `/avatar`, `/visualize`, `/wrapped`, `/daily`, `/erased`) plus Markdown Copy and `README.md` Download work without signing in.
- **100% Original Artwork:** All 12 SVG skins, 10 animation styles, 38 themes, and logos (`public/logo.svg`, `public/logo.png`) are original Crystal Studio Labs designs.
- **GitHub Camo-Safe SVGs:** No `<script>`, no external fonts (`@import` / `@font-face`), no external asset URLs, `< 100 KB`, valid XML, light/dark parity, and `@media (prefers-reduced-motion: reduce)`.

---

## 2. Architecture & Key Files

| Area | Path | Purpose |
| :--- | :--- | :--- |
| **SVG Engine** | `src/lib/svgSectionEngine.ts` | Renders 20 sections across 12 skins, 10 animation styles, and light/dark modes (`wrapSvg`, `resolvePalette`). |
| **Theme Tokens** | `src/lib/svgThemes.ts` | Defines 38 named `SVG_THEMES` + language colors (`docs/THEME_SPEC.md` documents the contract). |
| **GitHub Data Layer** | `src/lib/github.ts` | GraphQL + REST + public calendar fetcher with LRU cache, stale fallback on failure, and `GITHUB_TOKEN` / `GITHUB_TOKENS` rotation on 403/429. |
| **Versioned SVG API** | `src/app/api/v1/section/[section]/route.ts`, `src/app/api/v1/card/*/route.ts` | Edge API endpoints returning `image/svg+xml` with `Cache-Control` + `stale-while-revalidate` and sanitized fallback SVGs. |
| **Legacy Redirects** | `src/app/api/section/[section]/route.ts`, `src/app/api/card/*/route.ts` | Permanent `308` redirects to `/api/v1/...` so existing README embeds never break. |
| **Publish API** | `src/app/api/v1/publish/route.ts` | Authenticated `POST` route using NextAuth JWT (`public_repo` scope) to open a PR or commit directly to `<username>/<username>/README.md`. |
| **Auth Config** | `src/auth.ts`, `src/types/next-auth.d.ts` | NextAuth v5 GitHub OAuth (`read:user public_repo`); stores `accessToken` server-side in JWT only. |
| **Studio UI** | `src/components/studio/ReadmeCanvas.tsx`, `src/app/cards/page.tsx` | Split-pane README editor, Copy/Download (no login), and optional Publish to GitHub panel. |
| **SVG Validator** | `scripts/validate-svg.mjs` | Renders `12 skins × 38 themes × 20 sections` (9,120 SVGs) + light/dark parity checks (`npm run validate:svg`). |
| **Static Fallback CLI** | `scripts/generate-static-cards.mjs`, `templates/github-actions/gitcraft-static-cards.yml` | Renders static `.svg` files locally or via scheduled GitHub Action (no hot-linking). |
| **Self-Hosting** | `Dockerfile`, `docker-compose.yml`, `.env.local.example` | Multi-stage Docker image + full env var reference. |
| **Branding** | `public/logo.svg`, `public/logo.png`, `public/logo-wordmark.svg`, `public/logo-wordmark.png`, `src/app/icon.svg` | Official GitCraft vector & raster logos. |

---

## 3. Mandatory Git & Localhost Workflow (For Agents & Contributors)

Whenever making changes to this repository:
1. **Verify before committing:**
   ```bash
   npm run validate:svg
   npx tsc --noEmit
   npm run build
   ```
2. **Commit locally, DO NOT auto-push:**
   - Complete your `git commit` locally.
   - **Never** run `git push` automatically after committing.
3. **Run `localhost:3000` before asking to push:**
   - Start the local server (`npm run start` after `npm run build`, or `npm run dev`) on `http://localhost:3000` so **Crystal (`@SahooShuvranshu`)** or **Pruthiraj (`@Pruthiraj2007`)** can review the live UI and endpoints.
4. **Ask for explicit permission to push:**
   - After local verification is running on `localhost:3000`, summarize the changes and ask Crystal / Pruthiraj for permission before running `git push`.

---

## 4. Quick Local Setup for Pruthiraj

```bash
git clone https://github.com/Crystal-Studio-Labs/GitCraft.git
cd GitCraft
npm install
cp .env.local.example .env.local   # Optional: add GITHUB_TOKEN for 5,000 req/hr
npm run dev                        # http://localhost:3000
```

Read [`docs/THEME_SPEC.md`](docs/THEME_SPEC.md) before adding new SVG skins or themes, and [`handoff.md`](handoff.md) for detailed component notes.
