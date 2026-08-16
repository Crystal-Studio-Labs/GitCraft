# GitCraft Constitution

## Core Principles

### I. 100% Free & Open-Source (FOSS)
GitCraft is completely free, transparent, and community-driven. No hidden paywalls, subscriptions, or locked features. All core SVG generators, theme engines, and README building tools remain permanently accessible.

### II. Dynamic Serverless Architecture
Every SVG card, badge renderer, and API endpoint must be lightweight, edge-compatible, and serverless-friendly. SVG generation MUST render clean, accessible vector graphics without external dependencies or heavy headless browsers.

### III. Modular Community Theme Ecosystem
Themes and card templates are strictly decoupled from application core logic into structured JSON schemas (`/themes/*.json`). Anyone can add a new theme or card layout by submitting a single file PR without modifying core application code.

### IV. Privacy & Local-First Processing
User state, customized profile layouts, and draft content remain local in the browser (`localStorage` / local state) by default. External API keys (e.g., Google Gemini AI) are stored strictly on the user's client side or environment unless processed via explicit proxy endpoints.

### V. Design Excellence & Utility
Interfaces must adhere to clean typography, dynamic responsive design, dark/light theme switching, fluid micro-interactions, zero visual clutter, and instant real-time side-by-side Markdown previewing.

---

## Technical Constraints & Standards
- **Framework**: Next.js 14+ (App Router) + TypeScript + React
- **Styling**: Vanilla CSS with custom properties (CSS design system)
- **API Engines**: Next.js API/Edge routes (`/api/card/*`, `/api/ai/*`)
- **Formatting & Verification**: All PRs and code changes must pass linting and type checks without missing props or broken signatures.

---

## Governance
This Constitution governs all core design and architectural decisions for **GitCraft**. Any major breaking changes to SVG card contracts or schema definitions require documentation and community review.

**Version**: 1.0.0 | **Ratified**: 2026-08-17 | **Last Amended**: 2026-08-17
