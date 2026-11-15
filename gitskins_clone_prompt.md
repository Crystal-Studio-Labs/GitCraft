# GitSkins.com Clone — Complete Structured Prompt

> **Purpose:** This is a comprehensive blueprint for recreating **GitSkins.com** as a clone project (no payment options). Every page, feature, interaction, tech stack detail, and business logic is documented below.

---

## 1. WEBSITE OVERVIEW

**GitSkins.com** is a **GitHub Profile Toolkit** — a SaaS-style web application that helps developers create, customize, and export beautiful GitHub profile READMEs, profile cards, avatars, themes, and portfolio showcase pages. The site pulls data from the GitHub API, applies visual themes, generates Markdown, and provides AI-assisted tools.

**Core Value Proposition:** "Turn your public GitHub work into a complete developer profile: cards, avatars, portfolio pages, AI tools, and shareable GitHub stories."

**Target Users:** Developers who want to make their GitHub profile stand out without hand-coding Markdown from scratch.

---

## 2. TECH STACK (Observed/Inferred)

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js (App Router, `src/app/` structure) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS + CSS custom properties (theme system) |
| **Animation** | Framer Motion |
| **Icons** | Lucide React |
| **AI** | Google Generative AI (Gemini API) |
| **Markdown** | react-markdown + remark-gfm |
| **Fonts** | Inter (sans), Archivo Narrow (display), JetBrains Mono (mono) |
| **State** | React useState/useEffect + localStorage persistence |
| **API Cards** | Edge runtime SVG generation (Next.js route handlers) |
| **Design System** | "Industrial Brutalism" — zero border-radius, hard shadows, black borders |

---

## 3. COMPLETE PAGE & ROUTE MAP

### 3.1 Core Application Pages (SPA-style)

| Route | Page Name | Description |
|-------|-----------|-------------|
| `/` | **Homepage** | Hero section, feature grid, before/after toggle, CTA to launch studio |
| `/cards` | **Card Studio** | Main workspace — split-pane editor with live README preview |
| `/readme-generator` | **AI README Generator** | Form-based wizard to generate a full README with AI |
| `/readme-agent` | **Live README Agent** | Streaming AI agent that drafts/refines README in real-time |
| `/themes` | **Themes Browser** | Gallery of all available themes with previews |
| `/avatar` | **Avatar Studio** | Generate theme-matched developer avatars/profile pictures |
| `/avatar/persona` | **Avatar Persona** | Character-style avatar generator |
| `/ai` | **AI Profile Lab** | Analyze GitHub profile, recommend themes, write portfolio stories |
| `/wrapped` | **GitHub Wrapped** | AI-narrated year-in-code with stats, personality analysis, benchmarks |
| `/daily` | **Daily Dev Card** | Generate shareable daily dev card for #BuildInPublic |
| `/visualize` | **Repo Visualizer** | AI-generated architecture diagrams for any GitHub repo |
| `/erased` | **Erased** | Fun tool — drag to "erase" your contribution graph cells |
| `/examples` | **Examples Gallery** | Browse card, avatar, theme, and README widget examples |
| `/extension` | **Chrome Extension** | Browser extension landing page |

### 3.2 Showcase / Demo Pages

| Route | Description |
|-------|-------------|
| `/showcase/{username}` | Pre-built profile skin for a GitHub user (e.g., /showcase/octocat, /showcase/torvalds) |
| `/wrapped/{username}` | Pre-generated Wrapped for specific users |
| `/themes/{theme-slug}` | Individual theme detail/preview page |

**Available Themes (20+):** satan, neon, zen, github-dark, dracula, winter, spring, summer, autumn, christmas, halloween, ocean, forest, sunset, midnight, aurora, retro, minimal, pastel, matrix

**Showcase Users:** octocat, torvalds, gaearon, sindresorhus, tj, addyosmani, mrdoob, nicolo-ribaudo, yyx990803, antfu

### 3.3 Static / Marketing Pages

| Route | Description |
|-------|-------------|
| `/pricing` | Free vs Pro plan comparison (exclude payment in clone) |
| `/getting-started` | Onboarding tutorial for new users |
| `/about` | About GitSkins — mission, what it is |
| `/blog` | Blog with articles about GitHub profiles |
| `/support` | Support / contact page |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |

### 3.4 Blog Posts (SEO Content)

| Blog Slug | Title |
|-----------|-------|
| `/blog/how-to-make-github-profile-stand-out` | How to Make Your GitHub Profile Stand Out |
| `/blog/github-profile-readme-examples` | GitHub Profile README Examples for Developers |
| `/blog/github-profile-card-guide` | GitHub Profile Card Guide |
| `/blog/developer-avatar-branding` | Developer Avatar Branding |
| `/blog/best-github-readme-animations` | Best GitHub README Animations |
| `/blog/github-readme-generator-guide` | GitHub README Generator Guide |
| `/blog/professional-github-avatar-guide` | Professional GitHub Avatar Guide |
| `/blog/best-github-profile-readme-templates` | Best GitHub Profile README Templates |
| `/blog/readme-studio-tutorial` | README Studio Tutorial |
| `/blog/ai-github-readme-generator-workflow` | AI GitHub README Generator Workflow |
| `/blog/github-profile-readme-mistakes` | GitHub Profile README Mistakes |
| `/blog/introducing-gitskins-theme-systems` | Introducing GitSkins Theme Systems |

### 3.5 API Routes

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/card/stats` | GET | Generate SVG stats card (params: `user`, `theme`) |
| `/api/card/streak` | GET | Generate SVG streak card (params: `user`, `theme`) |
| `/api/card/languages` | GET | Generate SVG top languages card (params: `user`, `theme`) |
| `/api/ai/bio` | POST | Generate AI bio (body: `role`, `tone`, `techStack`, `customPrompt`, `userApiKey`) |

---

## 4. FEATURE DEEP-DIVE

### 4.1 Homepage / Landing Page

**Structure:**
1. **Hero Section** — Big headline, subtitle, single CTA button ("Launch Card Studio"), decorative grid background
2. **Before/After Toggle** — Interactive switch showing raw Markdown vs. styled GitSkins output, with animated transitions
3. **Features Grid** — 4-column grid of feature cards (brutalist card design with icons)
4. **Footer** (not explored in detail)

**Design Tokens (Brutalist UI):**
- Zero border-radius on ALL elements
- Hard black borders (3-4px solid black)
- Offset box-shadows (`4px 4px 0px #000000`)
- Active/pressed state: `translate(2px, 2px)` with reduced shadow
- Hover state: `translate(-2px, -2px)` with larger shadow
- Colors: Dark backgrounds (#090d16), Cyan accent (#06b6d4), Purple accent (#8b5cf6), Pink accent (#ec4899), Green accent (#10b981)

### 4.2 Card Studio (Main Workspace)

**Layout:** Split-pane with header toolbar

**Header Toolbar Contains:**
- Back button (→ landing)
- Brand title ("Card Studio Dashboard")
- Theme Matrix Switcher (button group to swap themes in real-time)

**Left Pane (Editor):**
- **Profile Analyzer** — Input GitHub username, click "Analyze Signal", terminal-style animated log output simulating API scan
- **Card Studio** — Tabbed section editor with these tabs:
  - Header (name, title, avatar URL, location)
  - Bio (textarea for markdown content)
  - Stats (GitHub username, toggle stats/streak/languages cards)
  - Tech Stack (badge style selector, tech badge display)
  - Socials (LinkedIn, Twitter/X inputs)
  - Quotes (quote text + author)
  - Each section has enable/disable toggle

**Right Pane (Preview/Canvas):**
- Toggle between "Live Canvas" (visual preview) and "Compiled Code" (raw markdown)
- Live Canvas shows a rendered mock of the README with theme-specific styling
- Compiled Code shows the raw generated Markdown
- Copy Code button with clipboard integration

**Data Flow:**
1. User edits config → `ProfileConfig` state updates
2. Config + theme → `compileMarkdown()` generates raw Markdown
3. Markdown displayed in both visual preview and code tab
4. Config persisted to `localStorage`

### 4.3 AI README Generator

**Flow:**
1. User enters GitHub username
2. System fetches profile data from GitHub API
3. User selects sections/styles/themes
4. AI (Gemini) generates polished README content
5. User previews and copies/downloads

### 4.4 Live README Agent

**Flow:**
1. User provides GitHub username or profile details
2. AI agent streams README content in real-time (character by character)
3. User can refine/edit as it generates
4. Final output is a complete, polished README

### 4.5 Theme System

**Architecture:**
- Themes defined in `src/lib/themes.ts` as `ThemeDefinition` objects
- Each theme defines: `bgColor`, `cardBg`, `borderColor`, `primaryText`, `accentCyan`, `accentPurple`
- Applied via CSS custom properties on `[data-theme]` attribute
- 10 built-in themes in the codebase (expandable to 20+)

**Available themes (from codebase):**
1. Dark Studio (Default) — #0b0f19
2. Cyberpunk Neon — #080711 with cyan/pink accents
3. Tokyo Night — #1a1b26
4. Dracula — #282a36
5. Nord Frost — #2e3440
6. Synthwave 84 — #1a103c
7. Catppuccin Mocha — #1e1e2e
8. Monokai Pro — #2d2a2e
9. Sunset Orange — #1c1018
10. Emerald Matrix — #061a14

### 4.6 Avatar Studio

**Features:**
- Generate theme-matched GitHub profile pictures
- Character-style avatars ("persona" mode)
- High-resolution export
- Multiple art styles (geometric, character, abstract)

### 4.7 GitHub Wrapped

**Features:**
- AI-narrated year in code
- GitHub stats visualization
- Personality analysis based on coding patterns
- Industry benchmarks comparison
- Shareable card format

### 4.8 Daily Dev Card

**Features:**
- Generate shareable card for #BuildInPublic
- AI-powered daily summary
- Premium themes available
- Export as image

### 4.9 Repo Architecture Visualizer

**Features:**
- Input any GitHub repo URL
- AI analyzes repository structure
- Generates architecture diagrams
- Shows dependency graphs and module relationships

### 4.10 Erased (Fun Tool)

**Features:**
- Load real GitHub contribution graph
- Drag to "erase" cells (cells crumble, dust falls, grows back)
- Record as clip
- Export animated version for README

### 4.11 Chrome Extension

**Features:**
- Adds profile action bar to GitHub pages
- Detects usernames on GitHub
- Quick-create cards, avatars, README snippets
- Profile skin preview links
- Copy README blocks directly

### 4.12 Profile Skin / Showcase Pages

**Features:**
- Hosted full-page profile skin for any GitHub user
- Theme-aware design with animated cards
- Shows: avatar, bio, repos, stars, followers, contributions
- Pre-built skins for famous developers
- Shareable link format

### 4.13 AI Profile Lab

**Features:**
- Full profile analysis
- Positioning recommendations
- Theme suggestions
- Repository → portfolio story conversion

---

## 5. DATA MODELS

### 5.1 ProfileConfig (Core State)

```typescript
interface ProfileConfig {
  theme: string;
  sections: ProfileSection[];
  header: {
    name: string;
    title: string;
    typingTitles: string[];
    avatarUrl: string;
    bannerUrl: string;
    location: string;
    company: string;
    pronouns: string;
    workingOn: string;
    learning: string;
  };
  bio: { content: string };
  stats: {
    githubUsername: string;
    theme: string;
    showStatsCard: boolean;
    showStreakCard: boolean;
    showLanguagesCard: boolean;
    showTopReposCard: boolean;
    cardStyle: 'default' | 'compact' | 'minimal' | 'glass';
    includePrivateCommits: boolean;
  };
  techStack: {
    style: 'for-the-badge' | 'flat' | 'flat-square' | 'plastic';
    items: Array<{
      name: string;
      category: 'Languages' | 'Frontend' | 'Backend' | 'DevOps' | 'Database' | 'Tools';
      icon: string;
      color: string;
    }>;
  };
  projects: {
    items: Array<{
      id: string;
      title: string;
      description: string;
      repoUrl: string;
      demoUrl?: string;
      techStack: string[];
      stars?: number;
    }>;
  };
  socials: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    portfolio?: string;
    youtube?: string;
    discord?: string;
    email?: string;
  };
  quote: { quote: string; author: string };
  footer: { signature: string; showVisitorCount: boolean };
}
```

### 5.2 ThemeDefinition

```typescript
interface ThemeDefinition {
  id: string;
  name: string;
  bgColor: string;
  cardBg: string;
  borderColor: string;
  primaryText: string;
  accentCyan: string;
  accentPurple: string;
}
```

### 5.3 ProfileSection

```typescript
interface ProfileSection {
  id: 'header' | 'bio' | 'stats' | 'techstack' | 'projects' | 'socials' | 'quotes' | 'footer';
  title: string;
  enabled: boolean;
}
```

---

## 6. DESIGN SYSTEM — "INDUSTRIAL BRUTALISM"

### 6.1 Core Principles
- **Zero border-radius** on everything (squares, buttons, inputs, cards)
- **Hard 3-4px solid black borders** on all interactive elements
- **Offset box-shadows** — `4px 4px 0px #000000` (brutalist shadow)
- **Micro-interactions** — press states shift elements 2px down/right
- **Monospace typography** for technical/terminal elements
- **All-caps headers** with Archivo Narrow font
- **High contrast** — dark backgrounds with bright cyan/purple accents

### 6.2 Color Palette

```
Background Primary:   #090d16
Background Secondary: #0e1422
Background Card:      #151c2d
Background Hover:     #1e283e
Border:               #000000
Text Primary:         #f9fafb
Text Secondary:       #d1d5db
Text Muted:           #9ca3af
Accent Cyan:          #06B6D4
Accent Purple:        #8B5CF6
Accent Pink:          #f472b6
Accent Green:         #10B981
Accent Yellow:        #facc15
Accent Orange:        #fb923c
```

### 6.3 Typography

| Use | Font | Weight |
|-----|------|--------|
| Display / Headers | Archivo Narrow | 800-900 |
| Body / UI | Inter | 400-700 |
| Code / Terminal | JetBrains Mono | 400-700 |

### 6.4 Component Patterns

**Buttons (Primary):**
```css
bg: accent-cyan, color: black, border: 3px solid black
shadow: 4px 4px 0px black
hover: bg: accent-purple, color: white, shadow: 6px 6px 0px black
active: translate(2px, 2px), shadow: 2px 2px 0px black
```

**Buttons (Secondary):**
```css
bg: card-bg, color: text-primary, border: 3px solid black
shadow: 4px 4px 0px black
hover: bg: card-hover, translate(-2px, -2px), shadow: 6px 6px 0px black
```

**Cards / Glass Panels:**
```css
bg: var(--bg-card), border: 3px solid black, shadow: 4px 4px 0px black
```

**Inputs:**
```css
bg: var(--bg-primary), border: 3px solid black, border-radius: 0
font: JetBrains Mono, shadow: inset 2px 2px 0px rgba(0,0,0,0.8)
focus: border-color: accent-cyan, shadow: 3px 3px 0px black
```

### 6.5 Custom Scrollbar
```css
Width: 10px, Track: bg-primary + 3px left black border
Thumb: accent-cyan + 3px black border
Thumb hover: accent-purple
```

---

## 7. MARKDOWN GENERATION LOGIC

The core feature is compiling a `ProfileConfig` into GitHub-compatible Markdown. The generated output includes:

1. **Header** — `<div align="center">` with avatar image, h1 greeting, h3 title, quick facts (working on, learning, location, company)
2. **Bio** — `## 🚀 Core Directives` with raw markdown content
3. **Tech Stack** — `## 🛠️ Technological Footprint` with shields.io badges in `<p align="left">`
4. **Stats Cards** — `## 📊 Analytics Matrix` with SVG card images from API endpoints
5. **Projects** — `## 💡 Active Operations` with linked project cards
6. **Socials** — `## 🌐 Terminal Comm Channels` with shields.io social badges
7. **Quote** — Blockquote with quote text and author
8. **Footer** — Visitor count badge (komarev.com) + signature

---

## 8. API / SVG CARD GENERATION

All SVG cards are generated server-side via Next.js Edge Runtime route handlers. They accept query parameters and return themed SVG images.

**Stats Card SVG:**
- Username, total stars, total commits, PRs merged, contributed repos
- Rank badge circle (A+, A, B+, etc.)
- Themed colors (bg, border, text, accent)

**Streak Card SVG:**
- Total contributions, current streak days, longest streak
- Three-column layout with dividers
- Themed colors

**Languages Card SVG:**
- Top 4 languages with progress bars
- Percentage labels
- Language-specific colors (TypeScript: #3178c6, JavaScript: #f7df1e, etc.)

**Theme support:** Each card accepts a `theme` param and maps to a color palette.

---

## 9. AI INTEGRATION

### Bio Generator (Gemini)
- **Input:** role, tone (professional/casual/playful/hacker), tech stack, custom prompt, optional API key
- **Model:** gemini-1.5-flash
- **Fallback:** If no API key, generates a template bio with the provided role/tech
- **Output:** Markdown-formatted bio text

### README Agent (Streaming)
- Streams character-by-character README content
- Real-time preview as it generates
- User can refine and regenerate

### Profile Lab (Analysis)
- Fetches GitHub profile data
- Generates positioning recommendations
- Suggests matching themes
- Converts repos to portfolio stories

---

## 10. FILE STRUCTURE (Recommended for Clone)

```
src/
├── app/
│   ├── layout.tsx              # Root layout, fonts, metadata
│   ├── page.tsx                # Landing page / Studio router
│   ├── cards/page.tsx          # Card Studio
│   ├── readme-generator/page.tsx
│   ├── readme-agent/page.tsx
│   ├── themes/page.tsx
│   ├── themes/[slug]/page.tsx
│   ├── avatar/page.tsx
│   ├── avatar/persona/page.tsx
│   ├── ai/page.tsx
│   ├── wrapped/page.tsx
│   ├── wrapped/[username]/page.tsx
│   ├── daily/page.tsx
│   ├── visualize/page.tsx
│   ├── erased/page.tsx
│   ├── examples/page.tsx
│   ├── extension/page.tsx
│   ├── showcase/[username]/page.tsx
│   ├── pricing/page.tsx
│   ├── about/page.tsx
│   ├── getting-started/page.tsx
│   ├── blog/page.tsx
│   ├── blog/[slug]/page.tsx
│   ├── support/page.tsx
│   ├── privacy/page.tsx
│   ├── terms/page.tsx
│   └── api/
│       ├── card/
│       │   ├── stats/route.ts
│       │   ├── streak/route.ts
│       │   └── languages/route.ts
│       └── ai/
│           └── bio/route.ts
├── components/
│   ├── Landing/
│   │   ├── Hero.tsx
│   │   ├── BeforeAfterToggle.tsx
│   │   ├── FeaturesGrid.tsx
│   │   └── LandingView.tsx
│   ├── Studio/
│   │   ├── StudioLayout.tsx
│   │   ├── CardStudio.tsx
│   │   ├── ReadmeCanvas.tsx
│   │   └── ProfileAnalyzer.tsx
│   ├── Editor/
│   │   └── BlockEditor.tsx
│   ├── Preview/
│   │   └── LiveMarkdownPreview.tsx
│   ├── Modals/
│   │   ├── AIBioModal.tsx
│   │   └── ExportModal.tsx
│   ├── Layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── Themes/
│   │   ├── ThemeCard.tsx
│   │   └── ThemeGallery.tsx
│   ├── Avatar/
│   │   ├── AvatarStudio.tsx
│   │   └── PersonaGenerator.tsx
│   ├── Wrapped/
│   │   ├── WrappedView.tsx
│   │   └── WrappedCard.tsx
│   ├── Blog/
│   │   ├── BlogList.tsx
│   │   └── BlogPost.tsx
│   └── SEO/
│       └── MetaTags.tsx
├── lib/
│   ├── themes.ts               # Theme definitions
│   ├── defaultProfile.ts       # Default profile config
│   └── markdownGenerator.ts    # Markdown compilation
├── types/
│   └── profile.ts              # TypeScript interfaces
├── utils/
│   └── markdownCompiler.ts     # Markdown compiler utility
└── styles/
    └── globals.css             # CSS variables, theme overrides, utilities
```

---

## 11. KEY BUSINESS LOGIC PATTERNS

### State Management
- All profile state lives in `ProfileConfig` object
- Passed via props (no global state library needed)
- Persisted to `localStorage` on every change
- Loaded from `localStorage` on mount

### Markdown Compilation Pipeline
1. Read `ProfileConfig` → check each section's `enabled` flag
2. For enabled sections, generate corresponding Markdown block
3. Use shields.io for badge images, API endpoints for SVG cards
4. Return complete Markdown string

### Theme Application
1. User clicks theme button → sets `themeId` state
2. `data-theme` attribute updated on `<html>` element
3. CSS custom properties cascade to all components
4. SVG card APIs receive theme param via query string

### GitHub Data Flow
1. User enters username
2. Profile Analyzer simulates API scan (animated terminal logs)
3. On completion, username is set in config
4. Stats cards use the username in API endpoint URLs
5. (In production: actual GitHub API fetch → profile data → populate config)

### AI Generation Flow
1. User provides role, tone, tech stack
2. Frontend sends POST to `/api/ai/bio`
3. Backend constructs Gemini prompt with user context
4. If API key available → call Gemini → stream response
5. If no API key → return template fallback bio
6. User previews and applies to config

---

## 12. PAGES WITHOUT PAYMENT (Clone-Specific Notes)

Since this is a clone without payment:
- **Pricing page:** Show Free plan features only, or make everything free
- **Pro badge features:** Remove "Pro" gating, make all themes/avatar styles accessible
- **Export:** Keep all export options free (no limits)
- **AI features:** Use the fallback/builder approach or require user's own API key

---

## 13. SEO & BLOG STRATEGY

The site uses programmatic SEO with landing pages targeting keywords:
- `/github-profile-readme-generator` — "GitHub profile readme generator"
- `/github-readme-generator` — "GitHub readme generator"
- `/github-readme-template` — "GitHub readme template"
- `/github-readme-stats-card` — "GitHub readme stats card"
- `/github-profile-avatar-generator` — "GitHub profile avatar generator"
- `/github-avatar` — "GitHub avatar"
- `/github-profile-picture-generator` — "GitHub profile picture generator"
- `/github-profile-themes` — "GitHub profile themes"
- `/github-profile-browser-extension` — "GitHub profile browser extension"

Each is a standalone Next.js page with unique content targeting the keyword.

---

## 14. IMPLEMENTATION PRIORITY (Suggested Order)

1. **Foundation** — Project setup, Tailwind, fonts, design system, globals.css
2. **Landing Page** — Hero, features grid, before/after toggle, CTA
3. **Card Studio** — Split-pane layout, section editor, live preview, markdown compiler
4. **Theme System** — Theme definitions, CSS variables, theme switcher
5. **SVG Card APIs** — Stats, streak, languages card endpoints
6. **Profile Analyzer** — Username input, animated scan, config population
7. **AI Bio Generator** — Gemini integration, modal, fallback
8. **Export System** — Copy markdown, download README.md, instructions
9. **Avatar Studio** — Avatar generation and theme matching
10. **Themes Gallery** — Browse all themes with previews
11. **Showcase Pages** — Dynamic profile skin pages
12. **Blog** — MDX or static blog posts
13. **Wrapped** — Year-in-code feature
14. **Additional Tools** — Daily card, repo visualizer, erased
15. **Chrome Extension** — Landing page (extension itself is separate)
16. **SEO Pages** — Programmatic landing pages
17. **Static Pages** — About, pricing, getting started, support, privacy, terms

---

## 15. ANIMATION & INTERACTION DETAILS

- **Framer Motion** used for page transitions, staggered grid reveals, before/after toggle
- **Terminal animation** in Profile Analyzer: logs appear one-by-one with 600ms delay, blinking cursor at end
- **Theme switcher:** Instant visual swap (no page reload)
- **Button interactions:** Scale on hover (-2px offset), press on click (+2px offset)
- **Staggered grid items:** `delay: i * 0.1` for feature cards
- **Section accordion:** Smooth open/close in editor panels
- **Markdown preview:** Tabs switch between visual/rendered and raw code views

---

*This prompt covers every page, feature, design pattern, data model, and implementation detail needed to recreate GitSkins.com as a fully functional clone.*
