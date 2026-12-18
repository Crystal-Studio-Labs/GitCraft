<div align="center">

# 🔬 GitSkins Deep-Dive Research & Open-Source Blueprint

**Live Architecture Analysis of `gitskins.com` & Open-Source Replication Plan for `GitCraft`.**  
**Date:** 2026-12-18 · **Maintainer:** **[Crystal Studio Labs](https://github.com/Crystal-Studio-Labs)**

<p>
  <a href="README.md">⚡ README</a> •
  <a href="handoff.md">🤝 Handoff Guide</a> •
  <a href="CONTRIBUTING.md">🛠️ Contributing</a>
</p>

</div>

---

> [!NOTE]
> **Implementation Status:** All core open-source replication phases documented below (zero login walls, real GitHub GraphQL/REST data layer, BYOK/Ollama AI suite, 12 SVG Skins, 10 Animation Styles, 20 SVG Sections, 38 Themes, 22 Templates, Mermaid Visualizer, PNG Avatars, Dynamic Showcase, and `/roast`) have now been implemented in `GitCraft`. See [`README.md`](README.md) and [`handoff.md`](handoff.md) for the live codebase layout.

---

## 1. Executive Verdict: Can We Replicate GitSkins Open-Source for Everyone?

**Yes.** Roughly **85–90% of GitSkins' core product surface** can be replicated cleanly as a **100% free, open-source, self-hostable MIT-licensed platform** in `GitCraft` with **zero paywalls, zero mandatory sign-in for exporting, and zero subscription tiers**.

| Service Category | Can Be 100% Free & Open-Source? | How It Works Without Paid SaaS Lock-In |
|---|---|---|
| **Dynamic SVG Profile Cards & Sections** | **Yes (100%)** | Next.js Edge/Node route handlers returning `image/svg+xml` with CSS `@keyframes` animations, cached via CDN (`Cache-Control: s-maxage=...`). |
| **Unified Design Skins (Profile & Repo)** | **Yes (100%)** | Parameterized SVG skin renderers (`skin`, `mode=light\|dark`, `repo`, `username`) + `<picture>` Markdown output for GitHub light/dark mode. |
| **README Studio & Block Canvas** | **Yes (100%)** | Pure client-side React state + `localStorage` + instant Markdown/HTML copy & download (no login wall). Optional GitHub OAuth only for 1-click PR to `username/username`. |
| **20+ Themes & Community Templates** | **Yes (100%)** | Open JSON/TS theme & template registry; anyone can submit themes/templates via GitHub PR. |
| **Avatar Studio (SVG, Blob, Persona)** | **Yes (100%)** | Procedural SVG generators + open-source libraries (`DiceBear`, `blobatar` MIT) with 400px/800px/1024px SVG & PNG export. |
| **Hosted Portfolios (`/p/[user]`) & Portfolio Export** | **Yes (100%)** | Dynamic SSR/ISR pages from GitHub API + static HTML/ZIP export for GitHub Pages / Vercel / Netlify. |
| **GitHub Wrapped, Daily Card, Erased, Showcase** | **Yes (100%)** | Real GitHub GraphQL/REST data + client-side canvas/SVG rendering and export. |
| **AI Tools (README Agent, Profile Lab, Repo Visualizer, Roast)** | **Yes (via BYOK / Self-Host)** | **Bring Your Own Key (BYOK)** in browser (Gemini, OpenAI, Anthropic) or local **Ollama** + deterministic non-AI template fallbacks. |
| **AI Portrait Video / Multi-Pose Image Gen** | **Optional / BYOK Only** | High recurring GPU/API cost makes unauthenticated server-funded generation unsustainable for a free public host; best exposed via user-supplied API keys or omitted in favor of SVG/WebGL avatars. |

---

## 2. Note on Reverse-Engineering Methodology

- **Why Ghidra Is Not Used Here:** Ghidra is a disassembler/decompiler for **compiled native binaries** (`ELF`, `PE`, `Mach-O`, firmware). `gitskins.com` is a hosted **Next.js web application**, not a native binary.
- **Clean-Room Web & Architecture Analysis Used:** To study how GitSkins works legitimately without bypassing authentication, paywalls, or copying proprietary source code, we inspected:
  1. Live public pages, navigation, `robots.txt`, and `sitemap.xml` via an automated browser session on `https://www.gitskins.com`.
  2. Publicly observable network requests, SVG image URLs, query parameters, and `Content-Type` responses triggered by public UI interactions.
  3. Publicly disclosed technology attributions on GitSkins' own pages (e.g., `/pricing`, `/docs/themes`, `/visualize`, `/roast`, `/character`, `/marketplace`) and public web search references.
  4. Every file in the current `GitCraft` repository to measure real implementation status vs. mock/stub gaps.

---

## 3. How GitSkins Works Under the Hood (`gitskins.com`)

### 3.1 Observed Technology Stack & Infrastructure
- **Application Framework:** **Next.js (App Router)** — evidenced by `/_next/static/chunks/*.js`, `/_next/static/css/*.css`, and `?_rsc` React Server Component navigation payloads.
- **Edge, CDN & Security:** **Cloudflare** (referenced in `robots.txt` Cloudflare Managed Content directives and Marketplace analytics), **Sentry** (`sentry-trace` meta tag), and **Ship Safe** security badge.
- **Auth & Billing:** Session-based auth (`/api/auth/session`, `/auth`) + **Stripe** (`/api/stripe/plans`, Checkout for Pro subscriptions, one-time passes, credit packs, and Marketplace creator payouts).
- **AI & Open-Source Integrations Disclosed on Public Pages:**
  - **Anthropic Claude:** Used for `/roast` (*"Claude reads your profile"*) and `/visualize` (*"Claude reads the structure and key files, using GitDiagram's open-source engine"*).
  - **Google AI:** Used for `/character` 14-pose generation (*"GitSkins may send it to Google to draw my character"*).
  - **DiceBear (`open-peeps`, etc.):** Used for Real Character avatars in `/avatar`.
  - **`blobatar` (MIT):** Used for Blob avatars and `/wall`.
  - **Open-Source 3D Portfolios:** Adapted MIT-licensed 3D scenes with attribution (e.g., Bruno Simon, Hamish Williams, Henry Heffernan).
- **Third-Party Widget Ecosystem Integrated in Editor (`/readme-builder/editor`):**
  - Bundles external Markdown image widgets alongside GitSkins' own SVGs: **Skill Icons**, **Readme Typing SVG**, **Shields.io**, **GitHub Readme Stats**, **GitHub Readme Streak Stats**, **GitHub Activity Graph**, **GitHub Profile Trophy**, and **Komarev Visitor Counter**.

### 3.2 The Core Mechanism: Why Everything Is a Parameterized SVG Endpoint
GitHub sanitizes `README.md` HTML: **JavaScript (`<script>`), `<iframe>`, and external `<link>` stylesheets are completely stripped**, and all `<img>` tags are proxied through `camo.githubusercontent.com`.

GitSkins solves this by turning every visual block into a **stateless, URL-driven `image/svg+xml` API endpoint**:
1. The editor composes a Markdown `<img>` or `![alt](url)` tag pointing to `/api/section/...` with query parameters (`username`, `theme`, `style`, `variant`, `mode`, `repo`, `avatar`).
2. When GitHub's Camo proxy requests that URL, GitSkins' backend:
   - Fetches public GitHub data (profile, repos, languages, contribution calendar).
   - Injects inline `<style>` with CSS `@keyframes` animations directly inside the `<svg>` document (Camo allows inline SVG CSS animations, enabling moving snakes, space-shooters, typing/terminal effects, glowing auras, and 3D isometric skylines without JS).
   - Returns `Content-Type: image/svg+xml` with HTTP caching headers.

### 3.3 Complete Public Route Map (216 URLs in `sitemap.xml`)
- **README & Card Builders:**
  - `/` — Homepage
  - `/readme-builder` — Onboarding & live template previewer (`?template=`, `?filter=`, `?username=`)
  - `/readme-builder/editor` — Drag-and-drop block canvas editor (87 templates listed, 48 draggable/clickable blocks)
  - `/templates` & `/templates/[slug]` (e.g., `/templates/backend`) — Profile README template gallery (*"118 templates, 68 of them free"*)
  - `/skins/repo` — Repository README skin generator (11 skins)
  - `/skins/widgets` — Profile Skin README + 22 bento widgets & 10 one-click widget rows
  - `/cards` — 7 standalone animated SVG README cards
- **Themes & Avatars:**
  - `/themes` & `/themes/[theme]` + `/docs/themes` — **20 unified themes**:
    `satan`, `neon`, `zen`, `github-dark`, `dracula`, `winter`, `spring`, `summer`, `autumn`, `christmas`, `halloween`, `ocean`, `forest`, `sunset`, `midnight`, `aurora`, `retro`, `minimal`, `pastel`, `matrix`
  - `/avatar` & `/avatar/persona` — Avatar Studio (5 families: *GitSkins Originals*, *Mascot*, *Character*, *Real Character*, *Blob*) + Project Persona avatars
- **Portfolios & Community:**
  - `/portfolio`, `/portfolio/me` (redirects to `/portfolio/octocat/build`), `/portfolio/templates/[slug]` (24 template routes), `/p/[user]` (50+ indexed user portfolios), `/character` (3D cursor-following character portfolio)
  - `/marketplace` & `/marketplace/[slug]` (28 listings)
  - `/community`, `/creators`, `/creators/[user]` (22 creator pages), `/community-templates`
- **AI & Viral Standalone Tools:**
  - `/readme-agent` (Pro) — Streaming AI README writer
  - `/ai` (Pro) — AI Profile Lab
  - `/wrapped` & `/[user]/wrapped` — Year-in-code GitHub Wrapped
  - `/visualize` — Repo Architecture Visualizer (supports URL-swapping `github.com` → `gitskins.com`)
  - `/roast` & `/[user]/roast` — AI profile roast
  - `/daily` — Daily Dev Card (`#BuildInPublic`)
  - `/erased` — Interactive "rub out your contribution graph" canvas toy
  - `/wall` — Community blobatar wall
  - `/extension` & `/examples`
- **SEO, Docs & Business:**
  - 6 programmatic SEO pages (`/github-profile-readme-generator`, `/github-readme-stats-card`, `/github-profile-avatar-generator`, `/github-3d-contribution-graph`, `/github-profile-themes`, `/github-profile-browser-extension`)
  - 29 `/blog/[slug]` articles, `/pricing`, `/getting-started`, `/readme-studio-tutorial`, `/portfolio-tutorial`, `/about`, `/bootcamps`, `/affiliates`, `/support`, `/privacy`, `/terms`, `/auth`

### 3.4 Observed Public API & SVG Endpoints

| Endpoint Pattern | Observed Query Parameters | Output / Purpose |
|---|---|---|
| `GET /api/section/hero` | `username`, `theme`, `style` (`aura`, ...), `variant` (`space-shooter`, ...) | 860×240 animated profile hero SVG |
| `GET /api/section/stats` | `username`, `theme`, `style` (`aura`, `terminal`, ...), `variant` | 860×260 GitHub stats SVG |
| `GET /api/section/stack` | `username`, `theme`, `style`, `variant` | 860×280 tech stack / languages SVG |
| `GET /api/section/projects` | `username`, `theme`, `style`, `variant` (`space-shooter`, `wow`, `wow-timeline`) | 860×452 featured repositories SVG |
| `GET /api/section/highlights` | `username`, `theme`, `style`, `variant` | 860×180 profile highlights SVG |
| `GET /api/section/heatmap` | `username`, `theme`, `style` (`aura`, `snake`, `jet`, `erased`), `variant` | 860×230 contribution heatmap SVG |
| `GET /api/section/social` | `username`, `theme`, `style`, `variant` | 860×126 social links bar SVG |
| `GET /api/section/portrait`, `about`, `wordmark`, `chess`, `system-scan` | `username`, `theme`, `style`, `mode` (`dark`/`light`) | Additional modular README canvas SVGs |
| `GET /api/readme-reference/character-calendar` | `username`, `theme`, `motion=snake` | Animated character contribution calendar SVG |
| `GET /api/section/skin-repo-{hero,install,head,feat,arch}` + `skin-badge` | `username`, `skin` (e.g. `blueprint-cad`), `repo` (`owner/repo`), `mode`, `n`, `c`, `i` | Repository README skin sections (4 feature cards, install strip, architecture flow) |
| `GET /api/section/skin-{hero,link,head,card,widget,activity}` | `username`, `skin`, `avatar`, `mode`, `pv`, `k`, `i`, `r`, `w`, `span` (`1..4`) | Profile Skin README + 1–4 column bento widgets (`github-stats`, `commit-streak`, etc.) |
| `GET /api/avatar` | `username`, `theme`, `family`, `style`, `expression`, `bg`, `size`, `character`, `dicebearStyle`, `originalVariant` | Dynamic SVG/PNG developer avatar |
| `POST /api/skins/studio` | JSON payload | Skins Studio preview/state handler |
| `GET /api/onboarding/templates` | `username`, `previewVersion=3` | Template onboarding hydration (observed returning HTTP 502 during live testing) |
| `POST /api/readme-export` | JSON payload | Export/copy/save README (**HTTP 401** when signed out) |
| `GET /api/portfolio-builds` | `username` | Saved portfolio builds (**HTTP 401** when signed out) |
| `GET /api/portfolio-profile` | `username`, `publishedSlug` | Public hosted portfolio data |
| `GET /api/stripe/plans`, `/api/marketplace/featured`, `/api/item-likes`, `/api/comments`, `/api/template-reviews`, `/api/testimonials` | Various | Pricing, marketplace, and social metadata |

### 3.5 Monetization & Friction Points Observed
- **Free Tier:** Unauthenticated previews; 1 README export/mo; 68/118 templates; 4/20 card themes (`satan`, `neon`, `zen`, `github-dark`); 1/11 design skins (`blueprint-cad`); 9/24 portfolio templates; 400px avatars (`blobatar` free).
- **Pro Tier ($4.99 first mo / $12 mo / $49 yr):** All templates, 20 themes without watermark, 10 Pro skins, 15 Pro 3D/WebGL portfolios, 800px/1024px avatars, Mascot/Character families, 3 AI portrait videos/mo, `/readme-agent`, `/ai`, `/avatar/persona`.
- **A-la-Carte & Marketplace:** $1.99 single README export, $2.99 AI portrait video, $3.99 14-pose character portfolio, non-expiring credits, Marketplace ($4–$49 templates, 80/20 split).
- **Key Pain Points GitCraft Can Beat:**
  1. **Login-locked copy/export:** Clicking Copy/Code/Export in `/readme-builder/editor`, `/skins/repo`, or `/skins/widgets` blocks anonymous users with a sign-in gate (`401` on `/api/readme-export`).
  2. **Fragile onboarding API:** `/api/onboarding/templates` returned `502` on `/readme-builder`, blocking the template wizard.
  3. **Paywalled themes & skins:** Locking dark/light skins and theme variants pushes developers back toward fragmented OSS tools.

---

## 4. Audit of Current `GitCraft` Codebase vs. GitSkins

### 4.1 What Already Exists & Works in `GitCraft`
- **Core Stack:** Next.js 14.2.5 (App Router), React 18, TypeScript, Tailwind CSS, Framer Motion, Lucide, NextAuth v5 GitHub OAuth ([`src/auth.ts`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/auth.ts)).
- **Theme System:** 10 UI themes in [`src/lib/themes.ts`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/lib/themes.ts), 20+ SVG palettes in [`src/lib/svgThemes.ts`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/lib/svgThemes.ts), dark/light UI mode via [`ThemeProvider.tsx`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/components/theme/ThemeProvider.tsx).
- **Live Edge SVG Routes (Real GitHub REST Data):**
  - [`/api/card/stats`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/app/api/card/stats/route.ts) — Real user/repos/events fetch + GitRank badge.
  - [`/api/card/streak`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/app/api/card/streak/route.ts) — Calculates streaks from public events (though limited to 100 recent events; falls back to random if empty).
  - [`/api/card/languages`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/app/api/card/languages/route.ts) — Aggregates language byte counts across top 10 repos.
  - [`/api/card/profile`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/app/api/card/profile/route.ts) — Fetches avatar (embedded as base64), bio, stats, and top 4 languages.
- **Interactive Workspaces:**
  - [`StudioLayout.tsx`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/components/Studio/StudioLayout.tsx), [`ProfileAnalyzer.tsx`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/components/Studio/ProfileAnalyzer.tsx) (live GitHub API fetch + terminal scan UI), [`CardStudio.tsx`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/components/Studio/CardStudio.tsx), [`ReadmeCanvas.tsx`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/components/Studio/ReadmeCanvas.tsx), [`SvgCardGrid.tsx`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/components/cards/SvgCardGrid.tsx).
  - [`AIProfileLabPage`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/app/ai/page.tsx) with client-side BYOK Gemini (`gemini-2.0-flash`) via [`ApiKeyManager.tsx`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/components/api-key/ApiKeyManager.tsx).
  - [`TemplatesPage`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/app/templates/page.tsx) + [`readmeTemplates.ts`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/lib/readmeTemplates.ts), [`ThemesPage`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/app/themes/page.tsx), [`AvatarPage`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/app/avatar/page.tsx) (6 procedural SVG styles).

### 4.2 Critical Gaps, Mocked Pages & Bugs Found in `GitCraft`

| File | Observed Issue / Gap |
|---|---|
| [`src/app/api/card/contribution/route.ts`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/app/api/card/contribution/route.ts) | Fetches 7-day events, **discards them**, and renders a `Math.random()` 52×7 contribution grid. |
| [`src/app/api/card/waka/route.ts`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/app/api/card/waka/route.ts) | Uses `Math.random()` for weekly coding hours and hardcodes 5 static languages. |
| [`src/app/api/card/streak/route.ts`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/app/api/card/streak/route.ts) | Uses `/events/public?per_page=100` (covers only ~90 days / 100 events) and falls back to random numbers when empty. Real streaks need GitHub GraphQL `contributionsCollection`. |
| [`src/app/readme-generator/page.tsx`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/app/readme-generator/page.tsx) | Mocked with `setTimeout(2000)` and static markdown pointing to `github-readme-stats.vercel.app` instead of AI/GitHub API + GitCraft SVG cards. |
| [`src/app/readme-agent/page.tsx`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/app/readme-agent/page.tsx) | Streams a static `DEMO_STREAM` array instead of real streaming AI + repo analysis. |
| [`src/app/visualize/page.tsx`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/app/visualize/page.tsx) | Returns a hardcoded TypeScript/React mock tree after `setTimeout(2000)` instead of fetching GitHub `/git/trees` + generating Mermaid/SVG diagrams. |
| [`src/app/showcase/[username]/page.tsx`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/app/showcase/%5Busername%5D/page.tsx) | Hardcoded dictionary of only 3 users (`octocat`, `torvalds`, `gaearon`). |
| [`src/app/erased/page.tsx`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/app/erased/page.tsx) | Uses a random grid (`Math.random() > 0.35`) instead of a real user's GitHub calendar, with no SVG/GIF export. |
| [`src/app/daily/page.tsx`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/app/daily/page.tsx) | Hardcodes `4 commits`, `6h coding`, `2 PRs` and `setTimeout(1500)`; requires login unnecessarily and lacks image download. |
| [`src/app/extension/page.tsx`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/app/extension/page.tsx) | Marketing landing page only; no Chrome/Firefox extension source (`manifest.json`, content script) exists in the repo. |
| [`src/utils/markdownCompiler.ts`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/utils/markdownCompiler.ts) | Line 9 hardcodes `origin \|\| 'https://gitskins-dev.netlify.app'` as fallback domain. |
| [`StudioLayout.tsx`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/components/Studio/StudioLayout.tsx) & [`ReadmeCanvas.tsx`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/components/Studio/ReadmeCanvas.tsx) | Gate copying/exporting behind `AuthButton` / sign-in banner, recreating GitSkins' worst friction point even though GitCraft is free and open-source. |
| **Missing GitSkins Services** | No `/api/section/*` animated SVG suite (`snake`, `aura`, `terminal`, `space-shooter`), no Unified Skins engine (`/skins/repo`, `/skins/widgets` with `mode=light\|dark`), no hosted `/p/[user]` portfolio generator or ZIP export, no 1-click GitHub PR publisher, and no drag-and-drop block canvas. |

---

## 5. Open-Source Replication Blueprint (Making It Free for All)

To replicate GitSkins' full value proposition cleanly in `GitCraft` while keeping it **100% open-source (MIT), privacy-first, and free for everyone**:

### 5.1 Remove Friction & Paywalls Completely
1. **Zero Login Wall for Core Workflows:** Remove `AuthButton` gating on Copy Markdown, Download `README.md`, Download SVG/PNG, and Editor previews in [`StudioLayout.tsx`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/components/Studio/StudioLayout.tsx) and [`ReadmeCanvas.tsx`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/components/Studio/ReadmeCanvas.tsx).
2. **Optional GitHub OAuth Only Where Needed:** Keep NextAuth GitHub login strictly optional for:
   - **1-Click Publish to Profile Repo:** Automatically opening a PR or committing `README.md` to `<username>/<username>` via GitHub Contents API (`public_repo` scope).
   - **Private Repo Stats / Higher User-Scoped Rate Limits:** Passing the user's OAuth token when inspecting private contributions.
3. **Fix Domain Configuration:** Replace `'https://gitskins-dev.netlify.app'` in [`markdownCompiler.ts`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/utils/markdownCompiler.ts) with `process.env.NEXT_PUBLIC_SITE_URL` or `window.location.origin` so any self-hoster's embeds automatically point to their own deployment.

### 5.2 Real GitHub Data Engine (GraphQL + Caching)
- **Why:** Unauthenticated GitHub REST calls cap at **60 requests/hour/IP** and cannot read the full 52-week contribution calendar.
- **Solution (`src/lib/github.ts`):**
  1. Use **GitHub GraphQL API v4** (`contributionsCollection`, `pinnedItems`, `repositories(first: 100)`) authenticated by a server `GITHUB_TOKEN` (5,000 req/hr) or an optional user-provided PAT/OAuth token.
  2. Provide a zero-token public fallback (`https://github-contributions-api.jogruber.de/v4/<user>` or public profile calendar fetch + REST API) so local clones work out-of-the-box even before configuring `.env`.
  3. Cache responses aggressively at the Edge/CDN (`Cache-Control: public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400`) and optional Upstash/Redis or in-memory LRU cache to protect rate limits for public hosted instances.

### 5.3 Next-Gen SVG Section & Skin Renderer (`/api/section/*` & `/api/card/*`)
Implement a shared SVG layout & theming engine (`src/lib/svgEngine.ts`) supporting:
1. **GitSkins-Compatible & Extended Parameters:** `?username=<user>&theme=<theme>&style=<aura|terminal|snake|pixel|minimal>&mode=<light|dark>&skin=<blueprint-cad|crt|pcb|zine|...>&span=<1..4>`
2. **GitHub-Safe CSS Animations:** Embed `@keyframes` inside `<svg><style>...</style></svg>` for animated heatmaps (snake/pulse), floating hero auras, typing subtitles, and progress bar fills.
3. **Automatic Light/Dark Mode Embeds:** Output `<picture>` tags in Markdown compilation:
   ```html
   <picture>
     <source media="(prefers-color-scheme: dark)" srcset=".../api/section/stats?username=USER&mode=dark" />
     <source media="(prefers-color-scheme: light)" srcset=".../api/section/stats?username=USER&mode=light" />
     <img alt="GitHub Stats" src=".../api/section/stats?username=USER&mode=dark" />
   </picture>
   ```
4. **Repo Skins (`/skins/repo`) & Bento Widgets (`/skins/widgets`):**
   - Read `GET /repos/{owner}/{repo}` + `README.md` + `package.json` / manifest files to populate repo hero, install command, 2–4 feature cards, and pipeline architecture SVGs without hardcoded mocks.
5. **Real WakaTime / Activity Card (`/api/card/waka`):**
   - Accept optional `?wakatime_user=` (public WakaTime stats JSON API) or derive real commit-hour/weekday histograms from GitHub push events instead of `Math.random()`.

### 5.4 Drag-and-Drop Block Canvas & Community Ecosystem
- Upgrade [`CardStudio.tsx`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/components/Studio/CardStudio.tsx) into a true reorderable block editor (using `@dnd-kit/core` or native pointer drag) supporting:
  - Native GitCraft SVG sections & Skin widgets (with 1–4 column width selector)
  - Raw Markdown / HTML blocks
  - Popular OSS embeds (Shields.io, Skill Icons, Typing SVG, Komarev Visitor Counter)
- Make templates & themes **data-driven JSON/TS registries** in `src/registry/` so community contributors can add templates, skins, and themes via simple PRs.

### 5.5 Open AI Suite (BYOK + Streaming + Local LLM Support)
Replace all `setTimeout` / hardcoded mocks in `/readme-generator`, `/readme-agent`, `/visualize`, and add `/roast`:
- **Unified Provider Adapter (`src/lib/aiClient.ts`):** Supports **Google Gemini** (client-side or server-proxied), **OpenAI-compatible APIs** (OpenAI, Groq, OpenRouter), **Anthropic**, and **Local Ollama** (`http://localhost:11434`), all using user-owned keys stored only in `localStorage` (zero server cost to host GitCraft publicly).
- **Live Streaming README Agent (`/readme-agent`):** Fetch real GitHub profile + top 6 repo READMEs → stream real SSE/chunked Markdown tokens into a live split-pane preview.
- **Real Repo Visualizer (`/visualize`):** Fetch `GET /repos/{owner}/{repo}/git/trees/HEAD?recursive=1` + root manifest (`package.json`, `Cargo.toml`, `pyproject.toml`, etc.) → generate real **Mermaid.js** architecture diagrams (clickable nodes linking to GitHub file paths, exportable as SVG/Markdown). Also support URL-swap routes (`/<owner>/<repo>`).
- **AI Roast (`/roast` & `/[user]/roast`):** Fetch real GitHub stats and generate shareable roast cards (with a humorous deterministic rule-based fallback if no AI key is provided).

### 5.6 Avatars, Portfolios & Browser Extension
- **Avatar Studio (`/avatar`, `/avatar/persona`):** Integrate `@dicebear/core` + `@dicebear/collection` (`open-peeps`, `bottts`, `pixel-art`, `lorelei`, `avataaars`) + `blobatar`-style organic SVG blobs + GitCraft's 6 geometric/retro styles, with client-side `<canvas>` rasterization to 400px / 800px / 1024px PNG + raw SVG download.
- **Hosted Portfolios & Static Export (`/p/[user]`, `/portfolio`):**
  - Replace the 3-user hardcoded mock in [`showcase/[username]/page.tsx`](file:///home/shuvransu/Projects/Crystal%20Studio%20Labs/GitCraft/src/app/showcase/%5Busername%5D/page.tsx) with live dynamic GitHub fetching + themed portfolio layouts (*Minimal, Terminal, Bento, Brutalist, 3D Canvas*), plus a **Download Portfolio ZIP** (`jszip`) ready to deploy to GitHub Pages or Vercel.
- **Open-Source Browser Extension (`extension/`):**
  - Add an actual Manifest V3 Chrome/Firefox extension workspace in `extension/` that injects a lightweight "Open in GitCraft / Generate Card / Visualize Repo" bar on `github.com/*` pages.

### 5.7 Self-Hosting & Deployment Ergonomics
- Provide a clean `.env.example` (`GITHUB_TOKEN`, optional `NEXTAUTH_SECRET`, `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `NEXT_PUBLIC_SITE_URL`) and a `Dockerfile` + `docker-compose.yml` + 1-click Vercel/Netlify deploy docs so **any developer or organization can self-host their own unlimited GitCraft instance** in under 2 minutes.

---

## 6. Recommended Execution Roadmap for `GitCraft`

1. **Phase 1 — Integrity & Data Layer (High Priority):** Remove login gates on copy/export, fix `markdownCompiler.ts` fallback URL, build `src/lib/github.ts` (GraphQL + REST + caching), and replace all `Math.random()` / `setTimeout` mocks in `/api/card/{contribution,streak,waka}`, `/showcase/[username]`, `/erased`, and `/daily`.
2. **Phase 2 — SVG Section & Unified Skins Engine:** Implement `/api/section/*` animated SVG cards + `/skins/repo` & `/skins/widgets` with `mode=light|dark` and `<picture>` Markdown output.
3. **Phase 3 — Real AI & Repo Visualizer:** Build unified BYOK/Ollama client (`src/lib/aiClient.ts`), real streaming `/readme-agent`, real `/readme-generator`, Mermaid-backed `/visualize`, and `/roast`.
4. **Phase 4 — Avatar, Portfolio ZIP Exporter & Extension:** Add DiceBear + PNG rasterizer in `/avatar`, dynamic `/p/[user]` + ZIP export, and real MV3 browser extension in `extension/`.
