<div align="center">

<img src="public/logo.svg" alt="GitCraft Logo" width="96" height="96" />

# GitCraft

**100% Free, Open-Source GitHub Profile, Dynamic SVG Card & README Studio.**  
Built by **[Crystal Studio Labs](https://github.com/Crystal-Studio-Labs)** with **Next.js 14**, **TypeScript**, **Tailwind CSS**, **Apple Liquid Glass UI**, **Edge SVG Engines**, and **BYOK / Local Ollama AI**.

<p>
  <a href="#-key-capabilities">✨ Features</a> •
  <a href="#-svg-cards-skins--themes">🎨 SVG Skins &amp; Cards</a> •
  <a href="#-architecture">⚙️ Architecture</a> •
  <a href="#-quick-start">🚀 Quick Start</a> •
  <a href="handoff.md">🤝 Handoff Guide</a> •
  <a href="CONTRIBUTING.md">🛠️ Contributing</a>
</p>

<!-- Core Tech Stack -->
[![Next.js 14](https://img.shields.io/badge/Next.js-14-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React 18](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-13-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

<!-- Project Metadata -->
[![License: MIT](https://img.shields.io/badge/License-MIT-38bdf8?style=for-the-badge)](LICENSE)
[![Zero Paywalls](https://img.shields.io/badge/Paywalls-Zero-10b981?style=for-the-badge)](#)
[![BYOK & Ollama](https://img.shields.io/badge/AI-BYOK%20%2B%20Ollama-8b5cf6?style=for-the-badge)](#)

<br />

<img src="https://count.getloli.com/@GitCraft?theme=3d-num&darkmode=1" alt="GitCraft Visitor Counter" />

</div>

---

> [!TIP]
> **Zero Paywalls. Zero Login Traps. Own Your Profile.**  
> Every studio, SVG skin, theme, template, and export in **GitCraft** works immediately in your browser with **no mandatory sign-in** and **no subscriptions**. GitHub OAuth and AI API keys (Gemini, OpenAI-compatible, Anthropic, or local **Ollama**) are strictly optional and stored locally in your browser.

---

## ✨ Key Capabilities

| Area | Capabilities Included |
| :--- | :--- |
| **Card & README Studio (`/cards`)** | Split-pane editor with section reordering, live Markdown preview, `<picture>` light/dark dual-mode embeds, `localStorage` persistence, and instant 1-click Copy / `README.md` Download. |
| **20-Design SVG Studio (`/cards/svg`)** | Interactive generator for **6 classic `/api/card/*`** endpoints and **14 dynamic `/api/section/*`** cards across **12 Skins**, **10 Animation Styles**, and **38 Themes**. |
| **Unified Skins Builders (`/skins/repo`, `/skins/widgets`)** | Generate complete **Repository README Skins** (hero, install strip, 4 feature cards, architecture flow) and **1–4 Column Bento Profile Widgets** in matching light/dark aesthetics. |
| **22+ README Templates (`/templates`)** | Pre-built profile layouts (`Liquid Glass`, `Blueprint CAD`, `CRT/TUI`, `Pixel RPG`, `Holo Foil`, `Swiss Bauhaus`, `macOS Aqua`, `Boarding Pass`, etc.) with live GitHub data injection. |
| **AI Profile Suite (`/ai`, `/readme-generator`, `/readme-agent`, `/roast`)** | Multi-provider **BYOK + Local Ollama** AI streaming and profile analysis with smart deterministic template fallbacks when no API key is set. |
| **Repo Visualizer (`/visualize`)** | Inspects any public `owner/repo` via GitHub `/git/trees` + manifest files and generates interactive module maps alongside exportable **Mermaid.js** & SVG architecture diagrams. |
| **Avatar Studio (`/avatar`)** | 8 procedural theme-matched SVG styles (`geometric`, `gradient`, `pattern`, `retro`, `pixel`, `glass-blob`, `orbital`, `isometric`), 5 expression overlays, and `400px`/`800px`/`1024px` PNG export. |
| **Wrapped, Showcase, Erased & Daily** | Year-in-code **`/wrapped`**, dynamic **`/showcase/[username]`** with static HTML export, interactive **`/erased`** contribution graph toy, and **`/daily`** `#BuildInPublic` card generator. |

---

## 🎨 SVG Cards, Skins & Themes

GitCraft renders GitHub-Camo-safe `image/svg+xml` cards with inline CSS `@keyframes` animations and automatic light/dark `<picture>` support.

### 12 Design Skins (`?skin=...`)
`liquid-glass` • `blueprint-cad` • `crt-tui` • `pcb` • `zine` • `pixel-rpg` • `swiss-bauhaus` • `macos-aqua` • `boarding-pass` • `tactile-synth` • `seal-monograph` • `holo-foil`

### 10 Animation Styles (`?style=...`)
`aura` • `snake` • `terminal` • `minimal` • `pulse` • `space-shooter` • `jet` • `3d-skyline` • `cyber-grid` • `spotlight`

### 20 Modular SVG Endpoints
- **Classic Cards (`/api/card/*`):** `stats`, `streak`, `languages`, `profile`, `contribution`, `waka`
- **Dynamic Sections (`/api/section/*`):** `hero`, `stats`, `stack`, `projects`, `highlights`, `heatmap`, `social`, `portrait`, `about`, `wordmark`, `system-scan`, `trophy`, `quote`, `skin-hero`, `skin-card`, `skin-widget`, `skin-repo-hero`, `skin-repo-install`, `skin-repo-feat`, `skin-repo-arch`

```markdown
<!-- Example: Dual Light/Dark Mode SVG Embed -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://your-host/api/section/hero?username=torvalds&skin=liquid-glass&theme=dracula&style=aura&mode=dark" />
  <source media="(prefers-color-scheme: light)" srcset="https://your-host/api/section/hero?username=torvalds&skin=liquid-glass&theme=dracula&style=aura&mode=light" />
  <img alt="GitHub Hero" src="https://your-host/api/section/hero?username=torvalds&skin=liquid-glass&theme=dracula&style=aura&mode=dark" />
</picture>
```

---

## ⚙️ Architecture

```mermaid
flowchart TD
    User["Developer Browser (Apple Liquid Glass UI)"] --> Studio["Studio, Skins, Templates, Visualizer, Avatar, AI"]
    Studio -->|"Zero-Login Copy / Download (.md, .svg, .png, .html)"| Local["Instant Local Export"]
    Studio -->|"Optional BYOK / Local Ollama"| AI["src/lib/aiClient.ts (Gemini / OpenAI / Anthropic / Ollama)"]

    MD["GitHub README.md (camo.githubusercontent.com)"] -->|"GET /api/card/* & /api/section/*"| Edge["Next.js Edge SVG Engine (src/lib/svgSectionEngine.ts)"]
    Edge --> GH["src/lib/github.ts (GraphQL + REST + Public Calendar + TTL Cache)"]
    Studio --> GH
```

---

## 🚀 Quick Start

```bash
# 1. Clone repository
git clone https://github.com/Crystal-Studio-Labs/GitCraft.git
cd GitCraft

# 2. Install dependencies
npm install

# 3. Optional environment setup (works out-of-the-box without keys)
cp .env.local.example .env.local

# 4. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

> [!NOTE]
> Adding `GITHUB_TOKEN` to `.env.local` raises server-side GitHub GraphQL rate limits from **60/hr** to **5,000/hr** and enables direct `contributionsCollection` queries. Without it, GitCraft automatically falls back to public REST + contribution calendar endpoints.

---

## 🔄 Embedding Modes: Live URL vs Committed Static SVGs

GitCraft supports two ways to embed cards in your GitHub profile `README.md`:

| Mode | How it works | Best for |
| :--- | :--- | :--- |
| **1. Live URL (Dynamic)** | Embeds `https://<host>/api/v1/section/<section>?...` directly in `<picture>` / `<img>` tags. Legacy `/api/section/*` and `/api/card/*` paths permanently redirect (`308`) to `/api/v1/...`. | Instant updates, zero repo commits, custom hosted instances. |
| **2. Committed Static SVGs (No Hot-Linking)** | Renders chosen cards to local `.svg` files via CLI or scheduled GitHub Action and commits them into your `<username>/<username>` repository. | Zero runtime dependency on any external host, immune to Camo proxy timeouts or rate limits. |

### Mode 2 Setup: CLI & Scheduled GitHub Action

1. Copy [`templates/github-actions/gitcraft-static-cards.yml`](templates/github-actions/gitcraft-static-cards.yml) to `.github/workflows/gitcraft-static-cards.yml` in your `<username>/<username>` repository.
2. Customize `--sections`, `--skin`, `--theme`, `--style`, and `--modes` in the workflow, or run the CLI locally:

```bash
# Render dark + light SVGs locally using GitCraft's engine
npm run generate:cards -- --username <your-github-username> --sections hero,stats,stack,projects,heatmap --skin liquid-glass --out assets/gitcraft

# Or fetch static SVGs from a hosted GitCraft instance
node scripts/generate-static-cards.mjs --username <your-github-username> --base-url https://gitcraft-labs.vercel.app --out assets/gitcraft
```

3. Reference the committed SVGs in your `README.md`:

```markdown
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/gitcraft/hero-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/gitcraft/hero-light.svg" />
  <img alt="GitHub Hero" src="./assets/gitcraft/hero-dark.svg" />
</picture>
```

---

## 🐳 Self-Hosting (Vercel & Docker)

### One-Click Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FCrystal-Studio-Labs%2FGitCraft&env=GITHUB_TOKEN&envDescription=Optional%20GitHub%20token%20to%20raise%20API%20rate%20limits%20from%2060%2Fhr%20to%205%2C000%2Fhr&project-name=gitcraft&repository-name=GitCraft)

### Docker / Docker Compose

```bash
# Optional: configure GITHUB_TOKEN or OAuth keys in .env.local
cp .env.local.example .env.local

# Build and start on http://localhost:3000
docker compose up -d --build
```

See [`.env.local.example`](.env.local.example) for all supported environment variables (`GITHUB_TOKEN`, `GITHUB_TOKENS`, `AUTH_URL`, `AUTH_SECRET`, `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`).

---

## 📚 Documentation & License

- **[Theme & Skin Specification (`docs/THEME_SPEC.md`)](docs/THEME_SPEC.md)** — Token contract (colors, fonts, radii, motion) for adding new skins.
- **[Engineering Handoff Guide (`handoff.md`)](handoff.md)** — Directory map, extension patterns, and next steps for contributors.
- **[Research & Architecture Blueprint (`research.md`)](research.md)** — Competitive analysis and open-source replication architecture.
- **[Contributing Guide (`CONTRIBUTING.md`)](CONTRIBUTING.md)** — How to add new skins, themes, templates, and run checks.
- Released under the **[MIT License](LICENSE)**.

---

## 🙏 Credits

GitCraft is an independent open-source project by **Crystal Studio Labs** and is not affiliated with or endorsed by any third-party profile service. We gratefully acknowledge the open-source projects that inspired the ecosystem:

- [`anuraghazra/github-readme-stats`](https://github.com/anuraghazra/github-readme-stats) — for pioneering dynamic GitHub SVG stat cards.
- [`DenverCoder1/github-readme-streak-stats`](https://github.com/DenverCoder1/github-readme-streak-stats) — for popularizing contribution streak cards.
- [`Platane/snk`](https://github.com/Platane/snk) & [`ryo-ma/github-profile-trophy`](https://github.com/ryo-ma/github-profile-trophy) — for creative animated contribution & trophy visualizations.
- [Next.js](https://nextjs.org/), [NextAuth.js](https://authjs.dev/), [Tailwind CSS](https://tailwindcss.com/), and [Lucide](https://lucide.dev/).
