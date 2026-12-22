# Feature Specification: GitCraft Platform (v1)

## Overview
GitCraft is a free, open-source (MIT), self-hostable GitHub profile, README, and dynamic SVG card studio built by Crystal Studio Labs (`https://gitcraft-labs.vercel.app`).

---

## User Stories & Requirements

### US-1: Zero-Login Profile & README Studio (`/cards`, `/templates`)
- **As a** developer,
- **I want to** reorder, edit, and toggle profile README sections with live Markdown preview and 1-click Copy / `README.md` Download without signing in,
- **So that** I can craft and export my GitHub profile immediately with zero friction.

### US-2: Modular SVG Card & Skin Engine (`/api/v1/section/*`, `/api/v1/card/*`)
- **As a** developer,
- **I want** 20 modular SVG endpoints across 12 original skins (`liquid-glass`, `blueprint-cad`, `crt-tui`, `pcb`, `zine`, `pixel-rpg`, `swiss-bauhaus`, `macos-aqua`, `boarding-pass`, `tactile-synth`, `seal-monograph`, `holo-foil`), 10 animation styles, 38 themes, and light/dark modes,
- **So that** my profile embeds look cohesive, honor `prefers-reduced-motion: reduce`, and stay backwards-compatible via `308` redirects from `/api/section/*` and `/api/card/*`.

### US-3: Reliability & Rate-Limit Protection
- **As a** self-hoster or user,
- **I want** LRU + stale-while-revalidate caching, `GITHUB_TOKEN`/`GITHUB_TOKENS` rotation on `403`/`429`, and themed fallback SVGs (`"Rate limit reached"`),
- **So that** GitHub profile embeds never break or leak raw error stack traces.

### US-4: Static Fallback Export (No Hot-Linking)
- **As a** developer who prefers zero runtime dependencies,
- **I want** a CLI (`scripts/generate-static-cards.mjs`) and scheduled GitHub Action template (`templates/github-actions/gitcraft-static-cards.yml`),
- **So that** I can render static `.svg` files and commit them to my `<username>/<username>` repository.

### US-5: Optional Direct GitHub Publish (`/api/v1/publish`)
- **As a** signed-in GitHub user,
- **I want to** optionally open a Pull Request or commit directly to `<username>/<username>/README.md` using minimal `public_repo` scope,
- **So that** I can publish directly from `/cards` while keeping Copy and Download free for unauthenticated users.

### US-6: Self-Hosting, Specs & Branding
- **As a** contributor or self-hoster,
- **I want** `Dockerfile`, `docker-compose.yml`, Deploy-to-Vercel, `.env.local.example`, `docs/THEME_SPEC.md`, `INFO.md`, and official SVG/PNG logos,
- **So that** I can self-host or contribute new skins safely.
