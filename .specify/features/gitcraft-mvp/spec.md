# Feature Specification: GitCraft MVP

## Overview
GitCraft is an open-source web application and serverless SVG generator that enables developers to build, customize, and export professional GitHub Profile READMEs, interactive dynamic cards, and cohesive profile kits.

---

## User Stories & Requirements

### US-1: Visual Drag-and-Drop README Builder
- **As a** developer,
- **I want to** reorder, edit, and toggle README sections (Header, Bio, Stats Cards, Tech Stack Badges, Featured Projects, Social Links, Quotes, Footer),
- **So that** I can design a custom GitHub profile without writing raw Markdown manually.

### US-2: Dynamic Live Markdown Preview & Export
- **As a** user,
- **I want to** see an instant live preview of my GitHub profile as I edit properties,
- **So that** I can fine-tune visual hierarchy, and copy the final Markdown code with a single click.

### US-3: Embeddable SVG Card Generator Endpoints
- **As a** developer,
- **I want to** embed dynamic SVG images directly into my GitHub README (e.g. `![Stats](https://gitcraft.dev/api/card/stats?user=username&theme=dracula)`),
- **So that** my GitHub profile displays live contribution stats, commit streaks, top languages, and custom badge bars.

### US-4: Gemini AI Profile Assistant
- **As a** user,
- **I want to** input my tech stack and career focus to generate an engaging bio using Gemini AI,
- **So that** my profile copy sounds compelling, crisp, and professional.

### US-5: Theme Marketplace (JSON Schema)
- **As a** contributor or user,
- **I want to** pick from 10+ themes (Cyberpunk, Tokyo Night, Dracula, Nord, Synthwave, Catppuccin, Monokai, Emerald, Sunset, Light Minimal) or add my own theme via JSON,
- **So that** my profile matches my exact visual identity.
