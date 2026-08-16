<div align="center">
  <h1>⚡ GitCraft</h1>
  <p><b>The 100% Free, Open-Source GitHub Profile & README Studio</b></p>
  
  <p>
    <a href="#features">Features</a> •
    <a href="#quick-start">Quick Start</a> •
    <a href="#serverless-svg-cards">SVG Cards</a> •
    <a href="#community-themes">Themes</a> •
    <a href="#contributing">Contributing</a>
  </p>
</div>

---

## 🌟 Overview
**GitCraft** is a community-owned open-source alternative to proprietary profile builders (like GitSkins). It empowers developers worldwide to build, customize, and export stunning GitHub profile READMEs, live SVG stats cards, and AI-assisted bios for free.

## ✨ Features
- 🎨 **Visual Drag-and-Drop README Editor**: Reorder and customize profile blocks effortlessly.
- 👁️ **Live Split-Pane Markdown Preview**: Instant rendering with 1-click clipboard copy.
- 📊 **Serverless Dynamic SVG Cards**:
  - Stats Card (`/api/card/stats?user=username&theme=dracula`)
  - Streak Tracker (`/api/card/streak?user=username&theme=dracula`)
  - Top Languages (`/api/card/languages?user=username&theme=dracula`)
- 🤖 **Gemini AI Profile Assistant**: Intelligent bio drafting and markdown section polishing.
- 🛍️ **Community Theme Engine**: 10+ preset themes (Cyberpunk, Tokyo Night, Dracula, Nord, Synthwave, Catppuccin, Monokai, Sunset, Emerald, Dark Studio).
- 🔒 **Privacy-First**: No tracking, local state processing.

---

## 🚀 Quick Start

```bash
# 1. Clone repository
git clone https://github.com/gitcraft/gitcraft.git
cd gitcraft

# 2. Install dependencies
npm install

# 3. Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📄 License
Released under the [MIT License](LICENSE).