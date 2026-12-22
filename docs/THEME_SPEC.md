# GitCraft SVG Theme & Skin Specification

This document defines the token contract for **Themes** (`src/lib/svgThemes.ts`) and **Skins** (`src/lib/svgSectionEngine.ts`) so contributors can add new designs that pass `npm run validate:svg` and render safely inside GitHub's `camo.githubusercontent.com` image proxy.

---

## 1. Color Tokens

### Base Theme (`SvgThemeColors` in `src/lib/svgThemes.ts`)
Every named theme provides 7 hex/CSS color tokens:

| Token | Purpose |
| :--- | :--- |
| `bg` | Primary card background fill (or gradient start) |
| `bgSecondary` | Secondary surface / gradient end / progress track |
| `border` | Outer card stroke and inner divider stroke |
| `text` | Primary high-contrast foreground text |
| `textMuted` | Secondary labels, captions, and metadata |
| `accent` | Primary highlight, badges, and active metrics |
| `accentSecondary` | Secondary highlight, charts, and dual-tone accents |

### Resolved Skin Palette (`ResolvedPalette` in `src/lib/svgSectionEngine.ts`)
`resolvePalette(theme, mode, skin)` extends `SvgThemeColors` with skin-specific surface tokens:

| Token | Purpose |
| :--- | :--- |
| `mode` | `'dark'` or `'light'` (every skin **must** honor both and produce distinct output) |
| `skin` | One of the registered `SkinId` values |
| `panelBg` | Inner card/widget fill (e.g. `rgba(255,255,255,0.05)` for glass, solid ink/paper for print skins) |
| `shadow` | Hard offset shadow or soft drop shadow color |
| `gridColor` | Subtle background grid / dot-matrix / scanline stroke |
| `highlight` | Top specular sheen or inner bevel highlight |

---

## 2. Typography Tokens

GitHub's SVG proxy blocks external `@import`, `@font-face`, and remote font URLs. All skins **must** use system font stacks only:

- `fontSans`: `"'Inter','SF Pro Display','Segoe UI',system-ui,-apple-system,sans-serif"`
- `fontMono`: `"'JetBrains Mono','SF Mono','Fira Code',ui-monospace,monospace"`

Skins may set `fontSans: fontMono` for technical/terminal aesthetics (e.g. `blueprint-cad`, `crt-tui`, `pcb`, `pixel-rpg`, `boarding-pass`, `tactile-synth`).

---

## 3. Radii & Stroke Tokens

| Token | Range | Examples |
| :--- | :--- | :--- |
| `radius` | `0` – `18` px | `0` (`pixel-rpg`, `swiss-bauhaus`), `2` (`blueprint-cad`, `zine`), `4` (`crt-tui`, `pcb`, `seal-monograph`), `10` (`boarding-pass`, `tactile-synth`), `14` (`macos-aqua`), `18` (`liquid-glass`, `holo-foil`) |
| `borderWidth` | `1` – `3` px | `1` (glass/aqua/monograph), `1.5` (CAD/PCB/synth/pass), `2` (CRT/Bauhaus/holo), `2.5` (`zine`), `3` (`pixel-rpg`) |

---

## 4. Motion & Accessibility Contract

1. **Inline CSS `@keyframes` only** — never use `<script>`, `onload`, or `javascript:` handlers.
2. **Layout stability** — entry animations (`fadeUp`) must animate `opacity` only (avoid `transform: translateY(...)` shifts that clip near `viewBox` edges).
3. **Reduced-motion support (mandatory)** — `wrapSvg()` and all animated `/api/v1/card/*` SVGs must include:
   ```css
   @media (prefers-reduced-motion: reduce) {
     *, *::before, *::after { animation: none !important; transition: none !important; }
   }
   ```
4. **Animation Styles (`?style=...`)** — `aura`, `snake`, `terminal`, `minimal`, `pulse`, `space-shooter`, `jet`, `3d-skyline`, `cyber-grid`, `spotlight`.

---

## 5. Checklist for Adding a New Skin

1. Add the `SkinId` union member and `SKIN_META` entry in `src/lib/svgSectionEngine.ts`.
2. Add explicit `isLight` (`mode === 'light'`) and dark branches in `resolvePalette()`.
3. Add backdrop/defs handling in `skinDefsAndBackdrop()` if your skin uses custom patterns, notches, or chrome.
4. Run the automated SVG quality gate:
   ```bash
   npm run validate:svg
   ```
   All `skin × theme × section` combinations must be valid XML, `< 100 KB`, free of `<script>` / external URLs, bounded inside `viewBox`, and have distinct light/dark output.
