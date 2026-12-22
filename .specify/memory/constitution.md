# GitCraft Constitution

## Core Principles

### I. 100% Free & Open-Source (MIT)
GitCraft is completely free, transparent, and community-driven. Zero paywalls, zero subscriptions, and zero locked export flows. Markdown copy, `README.md` download, and all SVG card/skin/template builders must remain permanently available without mandatory sign-in.

### II. Edge-Ready, Camo-Safe SVG Architecture
Every SVG card and section renderer must be lightweight, serverless/Edge-compatible, and safe for GitHub's `camo.githubusercontent.com` proxy:
- Valid XML under `100 KB` with geometry bounded inside `viewBox`.
- Zero `<script>`, inline event handlers, external URLs, or external `@import` / `@font-face` fonts.
- Distinct `mode=light` and `mode=dark` palettes for every skin, plus `@media (prefers-reduced-motion: reduce)` for every animated SVG.
- Versioned endpoints under `/api/v1/*` with permanent `308` redirects from legacy `/api/*` paths.

### III. Original Crystal Studio Labs Design & Token Contract
All 12 skins, 38 themes, 10 animation styles, UI components, and brand assets must be original Crystal Studio Labs work. Contributors adding skins or themes must adhere to `docs/THEME_SPEC.md` and pass `npm run validate:svg`.

### IV. Privacy, Resilience & Local-First Processing
- Profile drafts and BYOK AI keys (Gemini, OpenAI-compatible, Anthropic, or local Ollama) stay local in the browser (`localStorage`).
- Server-side GitHub API calls (`src/lib/github.ts`) use LRU + stale fallback caching, `GITHUB_TOKEN` / `GITHUB_TOKENS` rotation on `403`/`429`, and sanitized SVG error/rate-limit fallbacks.
- Optional GitHub OAuth publish (`POST /api/v1/publish`) uses minimal `read:user public_repo` scope with the access token stored strictly server-side in the encrypted NextAuth JWT.

### V. Team Governance & Release Discipline
- **Assigned Leads:** `@SahooShuvranshu` (Admin) and `@Pruthiraj2007` (Maintain).
- **Mandatory Local Review Gate:** After completing a `git commit`, never auto-push. Run `npm run validate:svg`, `npx tsc --noEmit`, and `npm run build`, start `http://localhost:3000` for live review, and ask for explicit permission before `git push`.

---

## Technical Constraints & Standards
- **Framework:** Next.js 14 (App Router), React 18, TypeScript 5.3
- **Styling:** Tailwind CSS 3.4 + CSS custom properties (Apple Liquid Glass UI)
- **Auth:** NextAuth v5 (`src/auth.ts`, `next-auth/jwt`)
- **Validation Gates:** `npm run validate:svg`, `npx tsc --noEmit`, `npm run build`

---

## Governance
**Version:** 2.0.0 | **Ratified:** 2026-08-17 | **Last Amended:** 2026-12-22
