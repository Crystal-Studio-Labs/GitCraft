<div align="center">

# 🤝 GitCraft — Engineering Handoff Guide

**Onboarding & Architecture Reference for Contributors and Teammates.**  
**UI System:** Apple Liquid Glass & Futuristic Glassmorphism · **Stack:** Next.js 14.2.5 · React 18 · TypeScript · Tailwind CSS · Framer Motion

<p>
  <a href="#-installed-requirements--skills-status">📦 Installed Status</a> •
  <a href="#-quick-start-for-teammates">🚀 Quick Start</a> •
  <a href="#-clean-directory-structure">📂 Directory Map</a> •
  <a href="#-core-subsystems--how-to-extend-them">⚙️ Subsystems</a> •
  <a href="#-verification--known-next-steps">✅ Next Steps</a>
</p>

</div>

---

> [!IMPORTANT]
> **Core Engineering Principles**  
> 1. **Zero Login Walls:** Never gate Copy, Download, or Preview behind NextAuth. OAuth is strictly optional.  
> 2. **Zero Fake Data:** Never use `Math.random()` or `setTimeout` mocks; use [`src/lib/github.ts`](src/lib/github.ts) and [`src/lib/aiClient.ts`](src/lib/aiClient.ts).  
> 3. **Pure Apple Liquid Glass:** Use `.glass-panel`, `.glass-card`, `.glass-pill`, `.btn-primary`, and `.btn-secondary` from [`src/styles/globals.css`](src/styles/globals.css). Keep Framer Motion imports on `framer-motion` (not `motion/react`).

---

## 📦 Installed Requirements & Skills Status

> [!NOTE]
> **Do Not Reinstall Existing Dependencies:** `node_modules/` and all fetched `@react-bits` / `@elements` UI components are **already installed** locally. Check this table before running `npm install`, `shadcn add`, or skill installers.

### 1. Runtime, Dependencies & Config Files

| Requirement / Asset | Status | Details / Notes |
| :--- | :--- | :--- |
| **Node.js & npm** | **Installed** | `node v26.13.1`, `npm 11.20.0` |
| **`node_modules/`** | **Installed** | All `package.json` dependencies installed (`next@14.2.5`, `react@18.3.1`, `framer-motion@13.1.0`, `lucide-react@0.344.0`, `next-auth@5.0.0-beta.32`, `react-markdown@9.0.1`, `remark-gfm@4.0.0`, `@google/generative-ai@0.24.0`, `tailwindcss@3.4.1`, `typescript@5.3.3`) |
| **`.env.local`** | **Present** | Local env file exists; `GITHUB_TOKEN` & OAuth are optional |
| **`components.json`** | **Present** | Configured for `@react-bits` & `@elements` registries |
| **UI Animation Assets (`src/components/ui/`)** | **Installed** | `Aurora.tsx`, `BlurText.tsx`, `Dock.tsx`, `GlassSurface.tsx`, `Magnet.tsx`, `ShinyText.tsx`, `SpotlightCard.tsx`, `text-shimmer.tsx`, `TypingEffect.tsx` (already adapted to `framer-motion` — do **not** install `motion` package) |
| **`.eslintrc.json`** | **Not Installed** | Missing; `npm run lint` will prompt interactively until created |
| **Test Runner (`vitest` / `playwright`)** | **Not Installed** | No test runner in `package.json` yet; verify with `npx tsc --noEmit` and `npm run build` |
| **Standalone Extension (`extension/`)** | **Not Built** | `/extension` is currently a UI info page; no Manifest V3 extension source folder exists yet |

### 2. Project Skills (`.agents/skills/`)

| Skill Group | Status | Included Skills |
| :--- | :--- | :--- |
| **SpecKit Workflow Skills (`.agents/skills/`)** | **Installed (10)** | `speckit-analyze`, `speckit-checklist`, `speckit-clarify`, `speckit-constitution`, `speckit-converge`, `speckit-implement`, `speckit-plan`, `speckit-specify`, `speckit-tasks`, `speckit-taskstoissues` |
| **Global Antigravity Skills** | **Available** | `swarm`, `browser` subagent, `modern-web-guidance`, `react-best-practices` (host-level; no repo install needed) |

---

## 🚀 Quick Start for Teammates

```bash
cd GitCraft
# Dependencies are already installed locally; run npm install only on a fresh clone
npm run dev                        # http://localhost:3000 (dev)
# or
npm run build && npm run start     # Production server
```

### Environment Variables (All Optional for Core Usage)

| Variable | Purpose | Fallback When Unset |
| :--- | :--- | :--- |
| `GITHUB_TOKEN` | Server-side GitHub GraphQL (`contributionsCollection`, `pinnedItems`, 5,000 req/hr) | Automatic public REST + `github-contributions-api.jogruber.de/v4` fallback |
| `NEXT_PUBLIC_SITE_URL` | Public origin for compiled Markdown image URLs | `window.location.origin` in browser |
| `AUTH_URL`, `AUTH_SECRET`, `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | Optional NextAuth v5 GitHub OAuth | All studios, copies, and exports still work without signing in |
| Browser `gitcraft_ai_config` | Client-side BYOK (Gemini, OpenAI, Anthropic) or local **Ollama** (`http://localhost:11434`) | Deterministic template-based fallbacks in every AI tool |

---

## 📂 Clean Directory Structure

```text
GitCraft/
├── components.json                # shadcn registry config (@react-bits & @elements)
├── README.md                      # InkMD-style project overview
├── CONTRIBUTING.md                # Theme, skin, and PR guidelines
├── research.md                    # GitSkins architecture analysis & parity blueprint
├── handoff.md                     # This onboarding guide
├── tailwind.config.js             # Glass radii, blur, soft shadows & font tokens
└── src/
    ├── auth.ts & middleware.ts    # NextAuth v5 GitHub OAuth (non-blocking)
    ├── styles/globals.css         # Apple Liquid Glass dark/light CSS variables & classes
    ├── types/                     # ProfileConfig, ThemeDefinition, next-auth types
    ├── utils/markdownCompiler.ts  # ProfileConfig -> GitHub README.md (+ <picture> dual-mode)
    ├── lib/
    │   ├── github.ts              # Unified GraphQL + REST + WakaTime + TTL cache client
    │   ├── aiClient.ts            # Multi-provider BYOK + Ollama streaming & fallback client
    │   ├── svgThemes.ts           # 38 SVG color palettes
    │   ├── svgSectionEngine.ts    # 12 Skins, 10 animation styles, 20 SVG section renderers
    │   ├── readmeTemplates.ts     # 22 pre-built README layout templates
    │   ├── themes.ts              # UI theme presets
    │   └── defaultProfile.ts      # Default Studio state
    ├── components/
    │   ├── ui/                    # Fetched @react-bits & @elements animations + TypingEffect
    │   ├── layout/                # SiteNavbar (floating glass + Dock), SiteFooter
    │   ├── landing/               # Hero, BeforeAfterToggle, LandingView
    │   ├── studio/                # StudioLayout, CardStudio, ReadmeCanvas, ProfileAnalyzer
    │   ├── cards/                 # SvgCardGrid (20-design SVG Card & Template Studio)
    │   ├── templates/             # ReadmePreview (live GitHub-style renderer + raw MD)
    │   ├── api-key/               # Multi-provider BYOK / Ollama modal & hooks
    │   ├── auth/                  # SessionProvider
    │   └── theme/                 # ThemeProvider (dark / light mode toggle)
    └── app/
        ├── api/
        │   ├── card/{stats,streak,languages,profile,contribution,waka}/route.ts
        │   ├── section/[section]/route.ts   # 20 dynamic Camo-safe animated SVG sections
        │   ├── ai/bio/route.ts              # Fallback bio endpoint
        │   └── auth/[...nextauth]/route.ts  # NextAuth handler
        ├── cards/ & cards/svg/              # README Studio & 20-design SVG Studio
        ├── skins/{repo,widgets}/            # Repo README Skins & Bento Widget builders
        ├── templates/ & themes/             # 22 README Templates & 38 Themes browsers
        ├── ai/, readme-generator/, readme-agent/  # Real BYOK/Ollama AI suite
        ├── visualize/, avatar/, roast/      # Mermaid Repo Visualizer, PNG Avatars, Roast
        ├── wrapped/, erased/, daily/        # Year-in-code, interactive graph, #BuildInPublic
        └── showcase/[username]/             # Dynamic user showcase + static HTML export
```

---

## ⚙️ Core Subsystems & How to Extend Them

| Subsystem | Key Files | Extension Pattern |
| :--- | :--- | :--- |
| **Apple Liquid Glass UI** | `src/styles/globals.css`, `src/components/ui/*` | Use `.glass-panel` (`rounded-3xl`, `24px` blur, hairline `1px` border, specular rim), `.glass-card` (`rounded-2xl`), `.glass-pill` (`rounded-full`). |
| **Dynamic SVG Engine** | `src/lib/svgSectionEngine.ts`, `src/lib/svgThemes.ts` | Add `SkinId` + `SKIN_META` + `renderSkinDefs()` to expose new skins automatically across `/skins/*`, `/cards/svg`, and `/templates`. |
| **GitHub Data Layer** | `src/lib/github.ts` | Use `fetchGitHubProfile`, `fetchContributionCalendar`, `fetchRepoDetails`, `fetchWakaStats` (with 5–15 min TTL cache). |
| **AI & Streaming** | `src/lib/aiClient.ts`, `ApiKeyManager.tsx` | Use `generateAIResponse` / `streamAIResponse` with deterministic fallbacks. |

---

## ✅ Verification & Known Next Steps

```bash
npx tsc --noEmit
npm run build
```

1. **Add ESLint Config:** Create `.eslintrc.json` (`{ "extends": "next/core-web-vitals" }`) so `npm run lint` runs non-interactively in CI.
2. **Add Unit/E2E Tests:** Add Vitest tests for `github.ts`, `svgSectionEngine.ts` (XML escaping & valid SVG), and `markdownCompiler.ts` (`<picture>` output).
3. **Browser Extension (`extension/`):** Implement the Manifest V3 Chrome/Firefox extension referenced by `/extension` to inject an "Open in GitCraft" bar on `github.com/*`.
4. **1-Click PR Publisher:** Add an optional authenticated API route using the user's GitHub OAuth token to commit/open a PR directly to `<username>/<username>/README.md`.
