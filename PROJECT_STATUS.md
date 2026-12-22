# PROJECT_STATUS.md

## 1. PROJECT GOAL

**GitCraft** is a 100% free, open-source, self-hostable GitHub Profile, Dynamic SVG Card, and README Studio built by Crystal Studio Labs. Its purpose is to replicate and open up the core capabilities of proprietary profile builders (specifically `gitskins.com`)—interactive README editing, live data-driven SVG cards/skins, repository architecture visualization, avatar generation, GitHub Wrapped, profile roasting, and AI-assisted bio/README drafting—without paywalls, subscriptions, or mandatory login walls for copying and exporting.

---

## 2. TECH STACK & STRUCTURE

### Languages, Frameworks & Libraries (`package.json`)
- **Language:** TypeScript `^5.3.3` (`tsconfig.json` targets `es5`, `strict: true`)
- **Framework:** Next.js `14.2.5` (App Router, Edge Runtime API routes)
- **UI & Styling:** React `18.3.1`, React DOM `18.3.1`, Tailwind CSS `^3.4.1`, PostCSS `^8.5.26`, Autoprefixer `^10.5.4`, Framer Motion `^13.1.0`, Lucide React `^0.344.0`
- **Markdown:** `react-markdown ^9.0.1`, `remark-gfm ^4.0.0`
- **Auth (Optional):** `next-auth ^5.0.0-beta.32` (GitHub OAuth)
- **AI:** `@google/generative-ai ^0.24.0` + direct client-side `fetch` adapters (`Gemini`, `OpenAI-compatible`, `Anthropic`, local `Ollama`)
- **Registries (`components.json`):** `@react-bits` (`https://reactbits.dev/r/{name}.json`) and `@elements` (`https://www.tryelements.dev/r/{name}.json`)

### Repository Tree & File Purposes

```text
GitCraft/
├── components.json                          # shadcn registry config (@react-bits, @elements)
├── next.config.js                           # Next.js config (images.unoptimized: true)
├── package.json                             # Dependencies and npm scripts
├── tailwind.config.js                       # Glass radii, blur, and font tokens
├── tsconfig.json                            # TypeScript compiler config (target: es5)
├── .env.local.example                       # Template for optional NextAuth & GitHub tokens
├── README.md / CONTRIBUTING.md / LICENSE    # InkMD-styled docs and MIT license
├── research.md                              # GitSkins research & open-source blueprint
├── handoff.md                               # Teammate onboarding & installed requirements status
└── src/
    ├── auth.ts & middleware.ts              # NextAuth v5 GitHub OAuth (non-blocking)
    ├── styles/globals.css                   # Crystal Studio Labs Apple Liquid Glass CSS variables & classes
    ├── types/profile.ts & next-auth.d.ts    # ProfileConfig, ThemeDefinition, and session types
    ├── utils/markdownCompiler.ts            # Compiles ProfileConfig to README.md (+ <picture> dual-mode)
    ├── lib/
    │   ├── github.ts                        # Unified GitHub GraphQL + REST + public calendar + WakaTime + TTL cache
    │   ├── aiClient.ts                      # Client-side BYOK (Gemini/OpenAI/Anthropic) + Ollama streaming & fallbacks
    │   ├── svgThemes.ts                     # 38 SVG color palettes
    │   ├── svgSectionEngine.ts              # 12 Skins, 10 animation styles, 20 SVG section renderers
    │   ├── readmeTemplates.ts               # 23 pre-built README layout templates
    │   ├── themes.ts                        # 10 UI card/showcase theme definitions
    │   └── defaultProfile.ts                # Initial Studio profile state
    ├── components/
    │   ├── ui/                              # Fetched @react-bits/@elements components:
    │   │                                    # Plasma.tsx, GlassSurface.tsx, SpotlightCard.tsx, Dock.tsx,
    │   │                                    # BlurText.tsx, ShinyText.tsx, Magnet.tsx, text-shimmer.tsx, TypingEffect.tsx
    │   ├── layout/                          # PlasmaAmbientBackdrop.tsx, SiteNavbar.tsx (capsule + ⌘K), SiteFooter.tsx
    │   ├── landing/                         # Hero.tsx, BeforeAfterToggle.tsx, LandingView.tsx
    │   ├── studio/                          # StudioLayout.tsx, ProfileAnalyzer.tsx, CardStudio.tsx, ReadmeCanvas.tsx
    │   ├── cards/SvgCardGrid.tsx            # 20-design SVG Card & Template Studio
    │   ├── templates/ReadmePreview.tsx      # GitHub-style template previewer & code view
    │   ├── api-key/ApiKeyManager.tsx        # Multi-provider BYOK / Ollama configuration modal
    │   ├── auth/SessionProvider.tsx         # NextAuth SessionProvider wrapper
    │   └── theme/ThemeProvider.tsx          # Dark/Light mode provider ([data-mode])
    └── app/
        ├── layout.tsx & page.tsx            # Root layout (Plasma backdrop, Navbar, Footer) & Landing page
        ├── api/
        │   ├── ai/bio/route.ts              # Server-side fallback bio POST endpoint
        │   ├── auth/[...nextauth]/route.ts  # NextAuth route handler
        │   ├── card/{contribution,languages,profile,stats,streak,waka}/route.ts # 6 classic SVG card routes
        │   └── section/[section]/route.ts   # 20 dynamic animated SVG section routes
        ├── cards/page.tsx & cards/svg/page.tsx  # README Studio & 20-design SVG Studio
        ├── skins/repo/page.tsx & skins/widgets/page.tsx # Repo Skins & Bento Profile Widgets builders
        ├── templates/page.tsx & themes/page.tsx # 23 Templates & 10+ UI Themes galleries
        ├── ai/page.tsx, readme-generator/page.tsx, readme-agent/page.tsx # BYOK/Ollama AI suite
        ├── visualize/page.tsx               # Real GitHub tree + Mermaid.js & SVG diagram generator
        ├── avatar/page.tsx                  # 8-style procedural SVG & 400–1024px PNG avatar generator
        ├── roast/page.tsx                   # AI/deterministic GitHub Profile Roast + SVG export
        ├── wrapped/page.tsx, erased/page.tsx, daily/page.tsx # Wrapped, interactive graph toy, #BuildInPublic card
        ├── showcase/[username]/page.tsx     # Dynamic GitHub showcase page + static HTML download
        └── about/page.tsx, extension/page.tsx, sign-in/page.tsx # Info, extension promo, OAuth sign-in
```

### How to Run Locally
```bash
cd "/home/shuvransu/Projects/Crystal Studio Labs/GitCraft"
npm install        # Only needed on a fresh clone (node_modules is already installed)
npm run dev        # Development server on http://localhost:3000
# or production:
npm run build && npm run start
```

---

## 3. WHAT IS DONE

| Feature / Module | File Paths | Tested? |
| :--- | :--- | :--- |
| **Apple Liquid Glass Design System & Plasma Backdrop** | `src/styles/globals.css`, `src/components/layout/PlasmaAmbientBackdrop.tsx`, `src/components/ui/Plasma.tsx` | **Yes** — built (`npm run build` exit `0`) and visually inspected on `http://localhost:3000` in Dark & Light modes (`1280×800` and `375×812`) via `/browser`. |
| **Floating Capsule Navbar, `⌘K` Palette & Footer** | `src/components/layout/SiteNavbar.tsx`, `src/components/layout/SiteFooter.tsx` | **Yes** — visually inspected in `/browser` across desktop & mobile (`375×812`), confirming `0px` horizontal overflow and visible brand. |
| **Landing Page (`Hero`, `BeforeAfterToggle`, `LandingView`)** | `src/components/landing/{Hero,BeforeAfterToggle,LandingView}.tsx` | **Yes** — visually inspected in `/browser` in Dark & Light modes (`1280×800` and `375×812`). |
| **GitHub Data & BYOK/Ollama Core** | `src/lib/github.ts`, `src/lib/aiClient.ts`, `src/components/api-key/ApiKeyManager.tsx`, `src/utils/markdownCompiler.ts` | **Yes (partial)** — `tsc --noEmit` (`0` errors) and `npm run build` passed; `fetchGitHubProfile` and `fetchContributionCalendar` verified indirectly via SVG APIs. `aiClient.ts` live LLM calls (Gemini/OpenAI/Anthropic/Ollama) were **not** tested with live API keys. |
| **README & Card Studio (`/cards`)** | `src/app/cards/page.tsx`, `src/components/studio/{StudioLayout,ProfileAnalyzer,CardStudio,ReadmeCanvas}.tsx` | **Yes (partial)** — visually inspected `/cards` in `/browser` (Live Canvas Markdown rendering verified; initial `@` prefix overlap was fixed in `globals.css` and rebuilt, though post-fix `/cards` screenshot was not re-run). |
| **6 Classic SVG Card APIs (`/api/card/*`)** | `src/app/api/card/{stats,streak,contribution,languages,profile,waka}/route.ts` | **Yes** — curl smoke-tested all 6 endpoints (`HTTP 200`, `image/svg+xml`). |
| **20 Dynamic SVG Sections (`/api/section/[section]`) & 12 Skins** | `src/lib/svgSectionEngine.ts`, `src/lib/svgThemes.ts`, `src/app/api/section/[section]/route.ts` | **Yes (partial)** — curl smoke-tested 11 section/skin combinations (`HTTP 200`, `image/svg+xml`), and visually inspected `/skins/repo` in `/browser` (0 React hydration errors). Post-fix `fadeUp` SVG animation spacing was rebuilt (`npm run build` exit `0`) but not re-screenshotted in `/browser`. |
| **Repo Skins & Bento Widgets Builders** | `src/app/skins/repo/page.tsx`, `src/app/skins/widgets/page.tsx` | **Yes (partial)** — both returned `HTTP 200`; `/skins/repo` tested in `/browser` (`0` console errors). `/skins/widgets` interactive flows were **not** tested in `/browser`. |
| **20-Design SVG Studio & 23 Templates** | `src/app/cards/svg/page.tsx`, `src/components/cards/SvgCardGrid.tsx`, `src/app/templates/page.tsx`, `src/lib/readmeTemplates.ts`, `src/components/templates/ReadmePreview.tsx` | **Yes (partial)** — both returned `HTTP 200`; `/cards/svg` visually inspected in `/browser` earlier. `/templates` interactive flow was **not** tested in `/browser`. |
| **AI Lab, README Generator, Live Agent, Visualizer, Avatar, Roast, Wrapped, Erased, Daily, Showcase** | `src/app/{ai,readme-generator,readme-agent,visualize,avatar,roast,wrapped,erased,daily}/page.tsx`, `src/app/showcase/[username]/page.tsx` | **Yes (HTTP only)** — all returned `HTTP 200` on `next start`; interactive user flows and downloads on these pages were **not** tested in `/browser`. |

---

## 4. WHAT IS PARTIAL OR BROKEN

- **Missing `.eslintrc.json`:** `npm run lint` fails/blocks on an interactive ESLint setup prompt (`ls: cannot access '.eslintrc.json': No such file or directory`).
- **No Automated Test Suite:** There is no unit or E2E test runner (`vitest`, `jest`, or `playwright`) configured in `package.json`.
- **Unauthenticated GitHub API Rate Limits (`403`):** `.env.local` does not include a `GITHUB_TOKEN` (unverified contents, not printed). During `/browser` testing on `/skins/repo`, switching skins triggered an unauthenticated GitHub REST `403` rate-limit response rendered inside the SVG error card.
- **`/extension` Is Only a Landing Page:** `src/app/extension/page.tsx` is a static info/promo page with a non-functional `"Install Extension"` button; no Chrome/Firefox Manifest V3 extension source code exists in the repo.
- **Residual Unused Files:** `src/components/ui/Dock.tsx`, `src/components/ui/GlassSurface.tsx`, and `src/components/ui/ShinyText.tsx` remain in `src/components/ui/` unused after removing the bottom Dock and mid-word `ShinyText`/`GlassSurface` wrappers.
- **Post-Final-Edit `/browser` Re-check Pending:** After fixing `fadeUp` SVG `transform` collision in `src/lib/svgSectionEngine.ts` and `padding` `!important` in `src/styles/globals.css` (commit `cf33b96`), `npx tsc --noEmit` and `npm run build` passed, but `/browser` was **not** re-run on `/cards` and `/skins/repo` to visually confirm those two final fixes.
- **Live AI & OAuth Unverified:** Multi-provider AI calls (`Gemini`, `OpenAI`, `Anthropic`, `Ollama`) in `src/lib/aiClient.ts` and GitHub OAuth sign-in (`src/auth.ts`) were **not** tested live.

---

## 5. HOW THE SVG GENERATION WORKS

1. **Input (HTTP `GET`):**
   - Classic endpoints: `/api/card/{stats,streak,languages,profile,contribution,waka}?user=<username>&theme=<theme>&mode=<dark|light>` (plus `style=default|snake|pulse` on `contribution` and `wakatime_user=<user>` on `waka`).
   - Dynamic section endpoint: `/api/section/[section]?username=<user>&theme=<theme>&skin=<skin>&style=<style>&mode=<dark|light>&repo=<owner/repo>&i=<0..3>&w=<github-stats|commit-streak|languages>&span=<1..4>`.
   - Supported `section` values (`20`): `hero`, `stats`, `stack`, `projects`, `highlights`, `heatmap`, `social`, `portrait`, `about`, `wordmark`, `system-scan`, `trophy`, `quote`, `skin-hero`, `skin-card`, `skin-widget`, `skin-repo-hero`, `skin-repo-install`, `skin-repo-feat`, `skin-repo-arch`.
2. **Data Fetching (`src/lib/github.ts`):**
   - `fetchGitHubProfile` fetches user, repos (`per_page=100`), and language totals via GitHub REST API (or GraphQL when `GITHUB_TOKEN` is set) with a 5–15 min in-memory TTL cache.
   - `fetchContributionCalendar` queries GitHub GraphQL `contributionsCollection` when a token is available, or falls back to `https://github-contributions-api.jogruber.de/v4/<user>?y=last` and computes `currentStreak` / `longestStreak`.
   - `fetchRepoDetails` fetches repo metadata, languages, base64-decoded `README.md`, and `git/trees/HEAD?recursive=1`.
3. **SVG Construction (`src/lib/svgSectionEngine.ts`):**
   - `resolvePalette(theme, mode, skin)` merges one of `38` palettes from `src/lib/svgThemes.ts` with one of `12` skins (`liquid-glass`, `blueprint-cad`, `crt-tui`, `pcb`, `zine`, `pixel-rpg`, `swiss-bauhaus`, `macos-aqua`, `boarding-pass`, `tactile-synth`, `seal-monograph`, `holo-foil`).
   - `skinDefsAndBackdrop` generates SVG `<defs>` (gradients, drafting grids, PCB traces, halftone dots, pixel steps, holo borders) and `wrapSvg` injects GitHub-Camo-safe inline CSS `@keyframes` (`fadeUp`, `pulseGlow`, `auraFloat`, `barGrow`, `scanDown`, `dashMove`, `holoShift`, `sweepX`, `riseTower`) supporting `10` styles (`aura`, `snake`, `terminal`, `minimal`, `pulse`, `space-shooter`, `jet`, `3d-skyline`, `cyber-grid`, `spotlight`).
   - Fonts used in SVGs: `'Inter','Segoe UI',system-ui,-apple-system,Ubuntu,sans-serif` and `'JetBrains Mono','Fira Code',ui-monospace,SFMono-Regular,Menlo,monospace`.
   - All user-supplied strings are escaped via `escapeXml()`.
4. **Output:**
   - Returns `NextResponse` on Edge Runtime (`export const runtime = 'edge'`) with `Content-Type: image/svg+xml; charset=utf-8` and `Cache-Control: public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400`.

---

## 6. REVERSE-ENGINEERING FINDINGS

Observed on `https://www.gitskins.com` (public pages, sitemap, and network requests):

| GitSkins Behavior / Pattern | Implemented in GitCraft? | Notes |
| :--- | :--- | :--- |
| Parameterized `image/svg+xml` endpoints (`/api/section/*`) with `username`, `theme`, `style`, `mode` | **Yes** | Implemented in `src/app/api/section/[section]/route.ts` & `src/lib/svgSectionEngine.ts`. |
| Unified Repo Skins (`/skins/repo`) & Bento Widgets (`/skins/widgets`) | **Yes** | Implemented in `src/app/skins/repo/page.tsx` & `src/app/skins/widgets/page.tsx` with 12 skins & 1–4 column spans. |
| 20 themes (`satan`, `neon`, `zen`, `winter`, `aurora`, `matrix`, etc.) | **Yes** | Implemented 38 themes in `src/lib/svgThemes.ts`. |
| Repo Architecture Visualizer (`/visualize`) | **Yes (without Claude server bill)** | Implemented via GitHub `/git/trees` + Mermaid.js & SVG export (`src/app/visualize/page.tsx`). |
| `/wrapped`, `/erased`, `/daily`, `/roast` | **Yes** | Implemented in `src/app/{wrapped,erased,daily,roast}/page.tsx`. |
| `/readme-agent` & `/ai` | **Yes (via BYOK/Ollama)** | Implemented with client-side keys & deterministic fallbacks (`src/lib/aiClient.ts`). |
| `/api/avatar` server endpoint + DiceBear / `blobatar` / AI 14-pose character reels | **Not implemented** | `src/app/avatar/page.tsx` uses 8 client-side procedural SVG styles + `<canvas>` PNG export; no `/api/avatar` route or AI video generation. |
| Hosted `/p/[user]` 3D/WebGL portfolios & `/marketplace` & Stripe billing | **Not implemented** | Replaced by free `/showcase/[username]` with static HTML download (`src/app/showcase/[username]/page.tsx`); Stripe/paywalls intentionally omitted. |
| `/readme-builder/editor` drag-and-drop canvas | **Partial** | `CardStudio.tsx` has Up/Down section reordering, not pointer drag-and-drop. |
| Chrome Extension | **Not implemented** | Only `/extension` promo page exists. |

---

## 7. INSTRUCTIONS YOU DID NOT FOLLOW

1. **Initial "Apple Liquid Style + Brutalism" vs. "Remove Brutalism Totally":** Earlier in the session, the first `/swarm` pass implemented "Liquid Brutalism" with `Archivo Narrow`, `border-brutal`, and offset shadows before you explicitly instructed to remove brutalism completely; those brutalist tokens were subsequently removed.
2. **React Elements / React Bits Component Usage:** You asked to fetch animations from React Bits (`reactbits.dev`) / Elements (`tryelements.dev`). I fetched `Aurora`, `Plasma`, `GlassSurface`, `SpotlightCard`, `Dock`, `BlurText`, `ShinyText`, `Magnet`, and `text-shimmer`, **but** `GlassSurface`, `ShinyText`, and `Dock` caused visual distortion, mid-word color clipping, and overlap in `/browser`, so I removed them from active pages (`Dock.tsx`, `GlassSurface.tsx`, and `ShinyText.tsx` are still sitting unused in `src/components/ui/`).
3. **`extension/` & Drag-and-Drop:** `CardStudio.tsx` uses Up/Down buttons rather than full drag-and-drop, and `extension/` was not built (only `/extension` marketing page exists).
4. **`Crystal-Studio-Labs.github.io` Reference:** In the first Apple Liquid Glass pass, I did not inspect `Crystal-Studio-Labs.github.io` first, which caused the mismatched blue/cyan colors you saw; I later inspected it and aligned `globals.css`, `SiteNavbar.tsx`, `SiteFooter.tsx`, and `Hero.tsx` with it.
5. **Post-Fix `/browser` Re-Verification:** After fixing the `@` input padding and SVG `fadeUp` `transform` collision in commit `cf33b96`, I rebuilt and restarted the server but did not re-run `/browser` on `/cards` and `/skins/repo` to visually confirm those last two fixes.

---

## 8. DECISIONS & ASSUMPTIONS

1. **Switched Default UI Mode & Color System:** Adopted `Crystal-Studio-Labs.github.io`'s smoked black (`#030407`) & white glass palette as the default Dark Mode, with high-contrast Frosted Alabaster (`#f4f6fb`) for Light Mode.
2. **Replaced `Dock` with Floating Capsule Navbar + `⌘K` Command Palette:** Chose a top floating pill navbar (`SiteNavbar.tsx`) with `layoutId="activeNavPill"` and a `Tools ▾` dropdown + `⌘K` modal instead of a bottom dock.
3. **Removed All Login Gates on Copy/Export:** Removed `AuthButton` and the sign-in banner from `StudioLayout.tsx` and `ReadmeCanvas.tsx`, assuming GitCraft should allow anonymous copying/downloading while keeping GitHub OAuth optional.
4. **Zero-Token Public Fallback (`github-contributions-api.jogruber.de`):** Chose to rely on `github-contributions-api.jogruber.de/v4` when `GITHUB_TOKEN` is absent, assuming external third-party availability for unauthenticated calendars.
5. **Kept AI Strictly Client-Side (BYOK + Ollama):** Assumed you do not want server-side LLM API costs, so all AI calls run from the browser using user-provided keys or local Ollama.
6. **Cleaned Up Legacy Docs (`design.md`, `gitskins_clone_prompt.md`):** Deleted those files and old `src/components/animations/` + `AuthGuard.tsx` during cleanup, and standardized `Landing/` → `landing/` and `Studio/` → `studio/`.

---

## 9. RECOMMENDED NEXT STEPS

1. **Visually Re-verify Commit `cf33b96` in `/browser`:** Check `http://localhost:3000/cards` (confirm `@` prefix no longer overlaps input text) and `http://localhost:3000/skins/repo` (confirm `skin-repo-hero` stats & topic pills no longer collide).
2. **Add `GITHUB_TOKEN` to `.env.local`:** Prevents unauthenticated GitHub REST `403` rate-limit errors on `/api/card/*` and `/api/section/*` and enables GraphQL `contributionsCollection`.
3. **Add `.eslintrc.json`:** Create `{ "extends": "next/core-web-vitals" }` so `npm run lint` runs non-interactively.
4. **Delete Unused UI Components:** Remove unused `src/components/ui/Dock.tsx`, `src/components/ui/GlassSurface.tsx`, and `src/components/ui/ShinyText.tsx` (or re-integrate cleanly).
5. **Add Automated Tests:** Set up Vitest + Playwright to test `github.ts`, `svgSectionEngine.ts` (valid XML & layout bounds), and core Studio/Skins flows.
6. **Test Interactive AI & Tool Pages Live:** Manually verify `/ai`, `/readme-generator`, `/readme-agent`, `/visualize`, `/avatar`, `/roast`, `/wrapped`, `/erased`, `/daily`, and `/showcase/torvalds` with real user inputs and a Gemini/Ollama key.
7. **Upgrade `CardStudio.tsx` to Pointer Drag-and-Drop:** Replace Up/Down buttons with `@dnd-kit/core` for true drag-and-drop section reordering.
8. **Build Manifest V3 Browser Extension (`extension/`):** Implement the browser extension advertised on `/extension` or remove the dead `"Install Extension"` CTA.
9. **Add 1-Click GitHub Profile PR Publisher:** Add an authenticated API route using NextAuth's GitHub token to commit/open a PR to `<username>/<username>/README.md`.
10. **Add `/api/avatar` Dynamic SVG Endpoint:** Expose procedural avatars via URL so users can embed them dynamically in Markdown like other cards.
