<div align="center">

# 🛠️ Contributing to GitCraft

**Help build the 100% free, open-source GitHub Profile, SVG Card & README Studio.**  
Maintained by **[Crystal Studio Labs](https://github.com/Crystal-Studio-Labs)**

<p>
  <a href="README.md">⚡ README</a> •
  <a href="handoff.md">🤝 Handoff Guide</a> •
  <a href="research.md">🔬 Research</a>
</p>

</div>

---

> [!TIP]
> **Keep It Free, Honest & Liquid-Smooth**  
> All features in GitCraft must work **without mandatory login walls or paywalls**, use **real GitHub data** (never `Math.random()` or `setTimeout` mocks), and follow our **Apple Liquid Glass** UI system (`src/styles/globals.css`).

---

## 🚀 Development Workflow

```bash
npm install
npm run dev          # Start local dev server at http://localhost:3000
npx tsc --noEmit     # Verify TypeScript types (0 errors required)
npm run build        # Verify production Next.js App Router & Edge build
```

---

## 🎨 How to Add a New Theme, Skin, or Template

### 1. Add an SVG Color Theme (`src/lib/svgThemes.ts`)
Add a new palette entry to `SVG_THEMES` in [`src/lib/svgThemes.ts`](src/lib/svgThemes.ts):

```typescript
myTheme: {
  bg: '#0d1117',
  bgSecondary: '#161b22',
  border: '#30363d',
  text: '#f0f6fc',
  textMuted: '#8b949e',
  accent: '#38bdf8',
  accentSecondary: '#818cf8',
},
```

### 2. Add a New SVG Design Skin (`src/lib/svgSectionEngine.ts`)
1. Add your skin ID to `SkinId` and `SKIN_META` in [`src/lib/svgSectionEngine.ts`](src/lib/svgSectionEngine.ts).
2. Add its surface geometry, `<defs>` pattern, and light/dark handling inside `resolvePalette()` and `renderSkinDefs()`.
3. It will automatically appear in `/skins/repo`, `/skins/widgets`, `/cards/svg`, and `/templates`.

### 3. Add a New README Layout Template (`src/lib/readmeTemplates.ts`)
Append a new `ReadmeTemplate` entry to `README_TEMPLATES` in [`src/lib/readmeTemplates.ts`](src/lib/readmeTemplates.ts) specifying its `skin`, `style`, `tags`, and `sections`.

---

## 📋 Pull Request Checklist

- [ ] `npx tsc --noEmit` passes with **0 errors**.
- [ ] `npm run build` succeeds cleanly.
- [ ] Zero `Math.random()` data mocks or hardcoded third-party SaaS domains.
- [ ] UI uses `.glass-panel` / `.glass-card` / `.glass-pill` Apple Liquid Glass tokens (both Light and Dark modes checked).
- [ ] All user-supplied strings rendered in SVGs pass through `escapeXml()`.
