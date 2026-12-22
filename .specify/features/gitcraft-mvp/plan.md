# Implementation Plan: GitCraft Platform (v1)

## Architecture Overview

```mermaid
flowchart TD
    Browser["Developer Browser (Apple Liquid Glass UI)"] --> Studio["/cards, /cards/svg, /skins/*, /templates, /avatar, /visualize"]
    Studio -->|"Zero-Login Export"| LocalExport["Copy Markdown / Download README.md / PNG / HTML"]
    Studio -->|"Optional Sign-In (public_repo)"| Publish["POST /api/v1/publish (PR or Direct Commit)"]
    Studio -->|"Optional BYOK / Ollama"| AI["src/lib/aiClient.ts"]

    Readme["GitHub README.md (Camo Proxy)"] -->|"Legacy 308 Redirect"| Legacy["/api/section/* & /api/card/*"]
    Legacy --> V1["/api/v1/section/* & /api/v1/card/*"]
    Readme -->|"Static Mode (No Hot-Link)"| Static["scripts/generate-static-cards.mjs + GitHub Action"]
    V1 --> Engine["src/lib/svgSectionEngine.ts + src/lib/svgThemes.ts"]
    Static --> Engine
    Engine --> GitHub["src/lib/github.ts (LRU + Stale Cache + Token Rotation)"]
```

---

## Technical Stack
- **Framework:** Next.js 14.2.5 (App Router, Edge + Node runtimes)
- **Language:** TypeScript 5.3, React 18.3
- **Styling:** Tailwind CSS 3.4 + CSS variables (`src/app/globals.css`)
- **Auth:** NextAuth v5 (`src/auth.ts`, `next-auth/jwt` `getToken`)
- **Validation & Tooling:** `scripts/validate-svg.mjs`, `scripts/generate-static-cards.mjs`, Docker (`Dockerfile`, `docker-compose.yml`)

---

## Key Modules
- `src/lib/github.ts`: GitHub REST/GraphQL client, `GitHubApiError`, LRU + stale fallback cache, `GITHUB_TOKEN`/`GITHUB_TOKENS` rotation.
- `src/lib/svgSectionEngine.ts` & `src/lib/svgThemes.ts`: 12 skins × 38 themes × 20 sections, light/dark parity, `prefers-reduced-motion` CSS, sanitized error/rate-limit SVGs.
- `src/app/api/v1/section/[section]/route.ts` & `src/app/api/v1/card/*/route.ts`: Versioned SVG endpoints (`Cache-Control` + `stale-while-revalidate`).
- `src/app/api/v1/publish/route.ts`: Server-side NextAuth JWT publish route (`pr` or `commit` to `<username>/<username>/README.md`).
- `src/components/studio/ReadmeCanvas.tsx`: Zero-login Copy/Download + optional GitHub Publish panel.
