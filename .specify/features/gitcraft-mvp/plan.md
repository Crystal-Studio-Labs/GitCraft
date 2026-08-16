# Implementation Plan: GitCraft MVP

## Architecture Overview

```mermaid
graph TD
    User([Developer User]) -->|Interacts with UI| WebApp[Next.js App / Editor]
    WebApp -->|Drafts & Preview| MarkdownEngine[Live Markdown Renderer]
    WebApp -->|Requests Bio/Polish| AIEngine[Gemini API Proxy /api/ai]
    GitHub[GitHub README] -->|Embeds SVG URL| SVGRenderer[Edge API /api/card/*]
    SVGRenderer -->|Fetches Data| GitHubAPI[GitHub REST & GraphQL API]
    SVGRenderer -->|Applies Theme| ThemeRegistry[JSON Theme Registry /themes]
```

---

## Technical Stack & Dependencies
- **Core**: Next.js 14+ (App Router), React 18, TypeScript
- **Styling**: Vanilla CSS with CSS Custom Properties and Utility Tokens
- **Icons**: Lucide React / Feather SVGs
- **Markdown Parsing**: `react-markdown` / `remark-gfm`
- **AI SDK**: `@google/genai` (Gemini API)

---

## Component Hierarchy
- `app/layout.tsx`: Root Layout & Theme Provider
- `app/page.tsx`: Studio Dashboard & Split-Pane Editor
- `components/Navbar.tsx`: Header navigation, project brand, theme switcher, copy button
- `components/Editor/SectionList.tsx`: Drag-and-drop / reorderable block controls
- `components/Editor/BlockEditors/*`: Individual section property editors (Header, Bio, Stats, Badges, Repos, Socials)
- `components/Preview/MarkdownPreview.tsx`: Real-time rendered GitHub Markdown container
- `components/ThemeMarketplace.tsx`: Visual theme selector modal
- `components/AIAssistantModal.tsx`: Gemini-powered profile bio generator
- `app/api/card/[type]/route.ts`: Serverless SVG renderer for GitHub stats, streak, and language cards
