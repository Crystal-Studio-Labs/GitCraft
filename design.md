# GitSkins.com Design System — Reference Document

> **Purpose:** This document captures every design detail observed from GitSkins.com to serve as the authoritative reference for building and maintaining the clone. All visual decisions should align with this document.

---

## 1. DESIGN PHILOSOPHY

### 1.1 Core Aesthetic: "Industrial Brutalism"
GitSkins uses a **brutalist web design** approach — raw, bold, unapologetic. Think concrete architecture translated to the web. Every element has hard edges, heavy borders, and intentional weight.

### 1.2 Design Principles

| Principle | Description |
|-----------|-------------|
| **Zero Roundness** | Every element has `border-radius: 0`. No rounded corners anywhere — buttons, cards, inputs, avatars (except avatar images which use `border-radius: 50%` for circles) |
| **Hard Black Borders** | `3px solid #000000` or `4px solid #000000` on every interactive and structural element |
| **Offset Shadows** | `box-shadow: 4px 4px 0px #000000` — creates depth without blur, like stacked paper |
| **Heavy Typography** | Archivo Narrow at weight 800-900, all-caps for headers, tight letter-spacing |
| **Terminal/Code Aesthetic** | Monospace fonts for data, green-on-black for terminal outputs, blinking cursors |
| **High Contrast** | Dark backgrounds (#090d16) with bright cyan/purple accents — never subtle |
| **Intentional Weight** | Elements feel physically heavy — thick borders, bold text, solid backgrounds |

---

## 2. COLOR SYSTEM

### 2.1 Core Palette

```
┌─────────────────────────────────────────────────────────┐
│  BACKGROUND COLORS                                       │
├─────────────────────────────────────────────────────────┤
│  --bg-primary:      #090D16    (main dark background)   │
│  --bg-secondary:    #0e1422    (elevated surfaces)      │
│  --bg-card:         #151c2d    (card backgrounds)       │
│  --bg-card-hover:   #1e283e    (card hover state)       │
│  --bg-black:        #000000    (terminal, code blocks)  │
├─────────────────────────────────────────────────────────┤
│  TEXT COLORS                                             │
├─────────────────────────────────────────────────────────┤
│  --text-primary:    #f9fafb    (main text, white)       │
│  --text-secondary:  #d1d5db    (body text, light gray)  │
│  --text-muted:      #9ca3af    (labels, meta text)      │
│  --text-dim:        #6b7280    (timestamps, footnotes)  │
├─────────────────────────────────────────────────────────┤
│  ACCENT COLORS                                           │
├─────────────────────────────────────────────────────────┤
│  --accent-cyan:     #06B6D4    (primary action, links)  │
│  --accent-purple:   #8B5CF6    (secondary action, AI)   │
│  --accent-pink:     #f472b6    (warnings, delete, fun)  │
│  --accent-green:    #10B981    (success, enabled, live)  │
│  --accent-yellow:   #facc15    (highlights, warnings)   │
│  --accent-orange:   #fb923c    (medium emphasis)        │
├─────────────────────────────────────────────────────────┤
│  BORDER & STRUCTURE                                      │
├─────────────────────────────────────────────────────────┤
│  --border-color:    #000000    (all borders)            │
│  --border-brutal:   3px solid #000000                   │
│  --shadow-brutal:   4px 4px 0px #000000                 │
│  --shadow-hover:    6px 6px 0px #000000                 │
│  --shadow-active:   2px 2px 0px #000000                 │
└─────────────────────────────────────────────────────────┘
```

### 2.2 Accent Color Usage Map

| Color | Hex | Primary Use | Secondary Use |
|-------|-----|-------------|---------------|
| **Cyan** | `#06B6D4` | Primary CTA buttons, active states, links, section headers | Progress bars, icon highlights, "Live" indicators |
| **Purple** | `#8B5CF6` | AI-related features, secondary actions, badges | Tooltips, secondary headers, theme accents |
| **Pink** | `#f472b6` | Delete/danger actions, fun elements, "Erase" features | Warning states, category badges |
| **Green** | `#10B981` | Success states, "enabled" toggles, terminal text | Checkmarks, "API LIVE" badges, completion |
| **Yellow** | `#facc15` | Warnings, highlights, folder icons in code views | Star ratings, attention-grabbers |
| **Orange** | `#fb923c` | Medium emphasis, secondary highlights | Heat indicators, warm accents |

### 2.3 Theme Color Presets

Each theme overrides the CSS custom properties. Here are all observed themes:

| Theme ID | Name | BG | Card BG | Border | Text | Cyan Accent | Purple Accent |
|----------|------|----|---------|--------|------|-------------|---------------|
| `default` | Dark Studio | #0b0f19 | #1f2937 | #374151 | #f9fafb | #38bdf8 | #c084fc |
| `cyberpunk` | Cyberpunk Neon | #080711 | #1d1838 | #ff007f | #00ffff | #00ffff | #ff007f |
| `tokyo-night` | Tokyo Night | #1a1b26 | #24283b | #414868 | #c0caf5 | #7dcfff | #bb9af7 |
| `dracula` | Dracula | #282a36 | #44475a | #6272a4 | #f8f8f2 | #8be9fd | #bd93f9 |
| `nord` | Nord Frost | #2e3440 | #3b4252 | #4c566a | #eceff4 | #88c0d0 | #b48ead |
| `synthwave` | Synthwave 84 | #1a103c | #321b6d | #e34285 | #f92aad | #68fff4 | #f92aad |
| `catppuccin` | Catppuccin Mocha | #1e1e2e | #313244 | #45475a | #cdd6f4 | #89dceb | #cba6f7 |
| `monokai` | Monokai Pro | #2d2a2e | #403e41 | #5b595c | #fcfcfa | #78dce8 | #ab9df2 |
| `sunset` | Sunset Orange | #1c1018 | #331c29 | #592c45 | #ffd6e7 | #ff9e64 | #f7768e |
| `emerald` | Emerald Matrix | #061a14 | #0e3328 | #195443 | #e6fff7 | #20e3b2 | #22c55e |

---

## 3. TYPOGRAPHY

### 3.1 Font Stack

| Role | Font Family | Weights | CSS Variable |
|------|-------------|---------|--------------|
| **Display / Headers** | Archivo Narrow | 400, 500, 600, 700, **800** | `font-family: 'Archivo Narrow', sans-serif` |
| **Body / UI** | Inter | 400, 500, 600, **700**, 800 | `font-family: 'Inter', system-ui, sans-serif` |
| **Code / Terminal** | JetBrains Mono | 400, 500, **700** | `font-family: 'JetBrains Mono', monospace` |

### 3.2 Typography Scale

| Element | Font | Size | Weight | Transform | Spacing |
|---------|------|------|--------|-----------|---------|
| **Hero H1** | Archivo Narrow | 4xl-6xl (2.25rem-3.75rem) | 900 | UPPERCASE | `letter-spacing: -0.025em` to `0.05em` |
| **Section H2** | Archivo Narrow | 2xl-3xl (1.5rem-1.875rem) | 900 | UPPERCASE | `letter-spacing: 0.05em` |
| **Card H3** | Archivo Narrow | lg-xl (1.125rem-1.25rem) | 800-900 | UPPERCASE | `letter-spacing: 0.05em` |
| **Subheader** | Archivo Narrow | sm (0.875rem) | 800 | UPPERCASE | `letter-spacing: 0.05em` |
| **Label** | Archivo Narrow | xs (0.75rem) | 800 | UPPERCASE | `letter-spacing: 0.05em` |
| **Body Text** | Inter | sm-md (0.875rem-1rem) | 400 | none | `line-height: 1.5-1.6` |
| **Mono Text** | JetBrains Mono | xs-sm (0.75rem-0.875rem) | 400-700 | none | `line-height: 1.4-1.6` |
| **Badge/Tag** | JetBrains Mono | 2xs-xs (0.65rem-0.75rem) | 800 | UPPERCASE | `letter-spacing: 0.05em` |

### 3.3 Typography Patterns

```css
/* All headers are uppercase by default */
h1, h2, h3, h4, h5, h6 {
  font-family: 'Archivo Narrow', sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-weight: 850;
  color: var(--text-primary);
}

/* Labels follow this pattern */
label, .label {
  font-family: 'Archivo Narrow', sans-serif;
  font-size: 0.75rem;    /* 12px */
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
}

/* Terminal/log output */
.log-text {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  color: var(--accent-green);
  line-height: 1.6;
}
```

---

## 4. COMPONENT PATTERNS

### 4.1 Buttons

#### Primary Button (CTA)
```css
.btn-primary {
  background: var(--accent-cyan);           /* #06B6D4 */
  color: #000000;
  border: 3px solid #000000;
  border-radius: 0;
  padding: 12px 20px;
  font-family: 'Archivo Narrow', sans-serif;
  text-transform: uppercase;
  font-weight: 900;
  font-size: 0.95rem;
  letter-spacing: 0.05em;
  box-shadow: 4px 4px 0px #000000;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: all 0.1s ease;
}
.btn-primary:hover {
  background: var(--accent-purple);        /* #8B5CF6 */
  color: #ffffff;
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0px #000000;
}
.btn-primary:active {
  transform: translate(2px, 2px);
  box-shadow: 2px 2px 0px #000000;
}
```

#### Secondary Button
```css
.btn-secondary {
  background: var(--bg-card);
  color: var(--text-primary);
  border: 3px solid #000000;
  box-shadow: 4px 4px 0px #000000;
  /* Same typography and transition as primary */
}
.btn-secondary:hover {
  background: var(--bg-card-hover);
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0px #000000;
}
```

#### Icon Button (Toolbar)
```css
.icon-btn {
  padding: 8px;
  border: 2px solid #000000;
  background: var(--bg-primary);
  color: var(--text-muted);
  box-shadow: 2px 2px 0px #000000;
  transition: all 0.1s ease;
}
.icon-btn:hover {
  background: var(--accent-cyan);
  color: #000000;
}
```

#### Button Size Variants
| Size | Padding | Font Size | Shadow |
|------|---------|-----------|--------|
| `sm` | 6px 12px | 0.65rem | 1px 1px 0px |
| `md` | 8px 16px | 0.75rem | 2px 2px 0px |
| `lg` | 12px 20px | 0.95rem | 4px 4px 0px |
| `xl` | 16px 32px | 1.1rem | 6px 6px 0px |

### 4.2 Cards / Glass Panels

```css
.glass-panel {
  background: var(--bg-card);              /* #151c2d */
  border: 3px solid #000000;
  box-shadow: 4px 4px 0px #000000;
  border-radius: 0;
  padding: 18px;
}
```

#### Card Variants
| Variant | Border | Shadow | Use |
|---------|--------|--------|-----|
| **Default** | 3px solid black | 4px 4px 0px black | Standard cards |
| **Elevated** | 4px solid black | 6px 6px 0px black | Featured cards |
| **Interactive** | 3px solid black → cyan on hover | Grows on hover | Clickable cards |
| **Flat** | 2px solid black | none | Inline elements |
| **Pressed** | 3px solid black | 2px 2px 0px black | Active/selected state |

### 4.3 Inputs

```css
input[type="text"],
input[type="url"],
input[type="password"],
textarea,
select {
  background-color: var(--bg-primary);
  color: var(--text-primary);
  border: 3px solid #000000;
  border-radius: 0;
  font-family: 'JetBrains Mono', monospace;
  padding: 10px 14px;
  box-shadow: inset 2px 2px 0px rgba(0, 0, 0, 0.8);
  font-size: 0.9rem;
  transition: all 0.1s ease;
}
input:focus,
textarea:focus,
select:focus {
  outline: none;
  border-color: var(--accent-cyan);
  box-shadow: 3px 3px 0px #000000;
}
```

#### Input States
| State | Border | Shadow | Background |
|-------|--------|--------|------------|
| Default | 3px solid black | inset 2px 2px | --bg-primary |
| Focus | 3px solid cyan | 3px 3px 0px black | --bg-primary |
| Disabled | 3px solid gray-700 | none | --bg-secondary |
| Error | 3px solid pink | 3px 3px 0px pink | --bg-primary |

### 4.4 Badges / Tags

```css
.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 0;
  font-size: 0.75rem;
  font-family: var(--font-mono);
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  background: var(--accent-purple);
  color: #ffffff;
  border: 2px solid #000000;
  box-shadow: 2px 2px 0px #000000;
}
```

#### Badge Color Variants
| Variant | Background | Text | Use |
|---------|------------|------|-----|
| Default | accent-purple | white | Category tags |
| Success | accent-green/20 | accent-green | "Enabled", "Live" |
| Warning | accent-yellow/20 | accent-yellow | "Pro", "Coming Soon" |
| Danger | accent-pink/20 | accent-pink | "Disabled", "Error" |
| Info | accent-cyan/20 | accent-cyan | "Free", "New" |
| Neutral | dark-900 | gray-400 | Status indicators |

### 4.5 Section Dividers

```css
/* Horizontal rule — thick black line */
hr {
  border: none;
  border-top: 3px solid #000000;
  margin: 24px 0;
}

/* Border-bottom pattern */
.section-divider {
  border-bottom: 4px solid #000000;
  padding-bottom: 16px;
  margin-bottom: 24px;
}
```

### 4.6 Toggle Switches

```css
/* Toggle container */
.toggle-container {
  display: flex;
  background: var(--bg-primary);
  border: 4px solid #000000;
  padding: 4px;
  box-shadow: 4px 4px 0px #000000;
}

/* Toggle button — active state */
.toggle-active {
  background: var(--accent-cyan);
  color: #000000;
  border: 2px solid #000000;
  box-shadow: 2px 2px 0px #000000;
  font-family: 'Archivo Narrow', sans-serif;
  font-weight: 800;
  text-transform: uppercase;
  font-size: 0.75rem;
}

/* Toggle button — inactive state */
.toggle-inactive {
  color: var(--text-muted);
}
.toggle-inactive:hover {
  color: var(--text-primary);
}
```

---

## 5. LAYOUT PATTERNS

### 5.1 Page Structure

```
┌─────────────────────────────────────────────┐
│  STICKY NAVBAR (z-50, border-bottom)        │
├─────────────────────────────────────────────┤
│                                             │
│  HERO SECTION                               │
│  max-w-6xl mx-auto px-4 md:px-8            │
│  pt-12 pb-8 text-center                     │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│  MAIN CONTENT                               │
│  max-w-6xl mx-auto px-4 md:px-8            │
│  pb-20                                      │
│                                             │
├─────────────────────────────────────────────┤
│  FOOTER (border-top)                        │
└─────────────────────────────────────────────┘
```

### 5.2 Split-Pane Layout (Card Studio)

```
┌──────────────────────────────────────────────────────┐
│  TOOLBAR (border-bottom, bg-secondary)               │
│  [Back] [Title]                    [Theme Switcher]  │
├────────────────────────┬─────────────────────────────┤
│                        │                             │
│  LEFT PANE (Editor)    │  RIGHT PANE (Preview)       │
│  overflow-y: auto      │  overflow-y: auto           │
│  max-h: calc(100vh-140px) │                         │
│  pr-2                  │                             │
│                        │                             │
│  ┌────────────────┐   │  ┌─────────────────────┐   │
│  │ Profile        │   │  │ Live Canvas | Code   │   │
│  │ Analyzer       │   │  ├─────────────────────┤   │
│  ├────────────────┤   │  │                     │   │
│  │ Card Studio    │   │  │  Preview / Markdown │   │
│  │ (Tabbed Editor)│   │  │                     │   │
│  └────────────────┘   │  └─────────────────────┘   │
│                        │                             │
└────────────────────────┴─────────────────────────────┘
```

### 5.3 Grid Systems

| Grid | Columns | Gap | Use |
|------|---------|-----|-----|
| Feature grid | 4 cols (lg), 2 (md), 1 (sm) | gap-6 | Landing page features |
| Theme gallery | 3 cols (lg), 2 (md), 1 (sm) | gap-6 | Themes page |
| Stats grid | 4 cols (md), 2 (sm) | border-r | Wrapped stats |
| Editor tabs | Wrap, flex | gap-2 | Section tab navigation |
| Form grid | 2 cols (md), 1 (sm) | gap-4 | Input layouts |

### 5.4 Container Sizes
| Container | Max Width | Padding |
|-----------|-----------|---------|
| Page content | `max-w-6xl` (1152px) | `px-4 md:px-8` |
| Narrow content | `max-w-4xl` (896px) | `px-4 md:px-8` |
| Article content | `max-w-3xl` (768px) | `px-4 md:px-8` |
| Card Studio | Full width | `p-6` |
| Modal | `max-w-600px` | `p-24px` |

---

## 6. SPACING SYSTEM

### 6.1 Tailwind Spacing Scale (Used)

| Token | Value | Common Use |
|-------|-------|------------|
| `gap-1` | 4px | Tight inline gaps |
| `gap-2` | 8px | Button groups, tag lists |
| `gap-3` | 12px | Form field gaps |
| `gap-4` | 16px | Card padding, section gaps |
| `gap-6` | 24px | Grid gaps, section spacing |
| `gap-8` | 32px | Major section gaps |
| `p-4` | 16px | Card internal padding |
| `p-6` | 24px | Section padding |
| `p-8` | 32px | Large section padding |
| `mb-2` | 8px | Tight bottom margin |
| `mb-4` | 16px | Standard bottom margin |
| `mb-6` | 24px | Section bottom margin |
| `mb-8` | 32px | Large section margin |
| `mb-12` | 48px | Major section margin |
| `mb-16` | 64px | Page-level section margin |
| `mt-12` | 48px | Above-fold spacing |
| `py-16` | 64px | Page vertical padding |
| `py-20` | 80px | Bottom page padding |

---

## 7. SHADOW SYSTEM

### 7.1 Shadow Scale

```css
/* Level 1: Subtle — small elements */
.shadow-sm { box-shadow: 2px 2px 0px #000000; }

/* Level 2: Standard — buttons, inputs */
.shadow-brutal { box-shadow: 4px 4px 0px #000000; }

/* Level 3: Elevated — cards on hover, featured */
.shadow-brutalHover { box-shadow: 6px 6px 0px #000000; }

/* Level 4: Maximum — modals, hero elements */
.shadow-xl { box-shadow: 8px 8px 0px #000000; }

/* Level 5: Pressed — active/clicked state */
.shadow-brutalActive { box-shadow: 2px 2px 0px #000000; }
```

### 7.2 Shadow Interaction Pattern

```
Default:    box-shadow: 4px 4px 0px #000000;
Hover:      transform: translate(-2px, -2px);
            box-shadow: 6px 6px 0px #000000;
Active:     transform: translate(2px, 2px);
            box-shadow: 2px 2px 0px #000000;
```

This creates a physical "push" effect — the element lifts on hover and depresses on click.

---

## 8. ANIMATION & MOTION

### 8.1 Transition Timing

```css
/* Standard transition — fast, snappy */
transition: all 0.1s ease;

/* Page transitions — smooth */
transition: all 0.25s ease;

/* Hover lifts — quick response */
transition: transform 0.1s ease, box-shadow 0.1s ease;
```

### 8.2 Framer Motion Patterns

#### Page Entrance
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
```

#### Staggered Grid Items
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.4, delay: index * 0.05 }}
>
```

#### Tab Content Switch
```tsx
<AnimatePresence mode="wait">
  <motion.div
    key={activeTab}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.25 }}
  >
```

#### Scale Entrance (Cards)
```tsx
<motion.div
  initial={{ opacity: 0, scale: 0.95 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.5 }}
>
```

### 8.3 CSS Animations

```css
/* Blinking cursor for terminal */
.animate-pulse { animation: pulse 2s infinite; }

/* Spinner for loading states */
.animate-spin { animation: spin 1s linear infinite; }

/* Typing effect — custom */
@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
.cursor-blink { animation: blink 1s step-end infinite; }
```

---

## 9. ICONOGRAPHY

### 9.1 Icon Library: Lucide React

All icons use `lucide-react`. Common icon usage:

| Icon | Name | Usage |
|------|------|-------|
| `<Sparkles />` | Sparkles | AI features, primary brand icon |
| `<Terminal />` | Terminal | Code, CLI, developer tools |
| `<Palette />` | Palette | Theme switcher, design features |
| `<User />` | User | Avatar, profile |
| `<Eye />` | Eye | Preview mode, view toggle |
| `<Code />` | Code | Code view, tech stack |
| `<Copy />` | Copy | Copy to clipboard |
| `<Download />` | Download | Export, save |
| `<Check />` | Check | Success, copied, enabled |
| `<X />` | X | Close, disabled |
| `<ArrowLeft />` | ArrowLeft | Back navigation |
| `<ArrowRight />` | ArrowRight | Forward, CTA |
| `<ChevronUp/Down />` | Chevron | Accordion toggle, reorder |
| `<Loader2 />` | Loader2 | Loading spinner (with animate-spin) |
| `<Cpu />` | Cpu | Analysis, processing |
| `<BarChart3 />` | BarChart3 | Stats, analytics |
| `<Shield />` | Shield | Privacy, security |
| `<Heart />` | Heart | Favorites, footer |
| `<Github />` | Github | GitHub link |

### 9.2 Icon Sizing

| Context | Size | Color |
|---------|------|-------|
| Button icon | 14-16px | Inherit text color |
| Section header icon | 16-18px | accent-cyan or accent-purple |
| Hero icon | 20-24px | accent-cyan |
| Inline icon | 10-12px | text-muted |
| Nav icon | 14px | inherit |

---

## 10. SCROLLBAR STYLING

```css
::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}
::-webkit-scrollbar-track {
  background: var(--bg-primary);
  border-left: 3px solid #000000;
}
::-webkit-scrollbar-thumb {
  background: var(--accent-cyan);
  border: 3px solid #000000;
}
::-webkit-scrollbar-thumb:hover {
  background: var(--accent-purple);
}
```

---

## 11. RESPONSIVE BREAKPOINTS

| Breakpoint | Tailwind | Width | Layout Changes |
|------------|----------|-------|----------------|
| Mobile | default | < 640px | Single column, stacked elements, hamburger nav |
| Tablet | `sm:` | ≥ 640px | 2-column grids, larger text |
| Laptop | `md:` | ≥ 768px | Side-by-side layouts, 2-col forms |
| Desktop | `lg:` | ≥ 1024px | Full nav, 3-col grids, split-pane |
| Wide | `xl:` | ≥ 1280px | Max-width containers centered |

### 11.1 Responsive Patterns

```tsx
// Grid responsive
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"

// Flex responsive
className="flex flex-col sm:flex-row gap-3"

// Nav responsive
className="hidden lg:flex items-center gap-1"  // Desktop nav
className="lg:hidden"                          // Mobile hamburger

// Padding responsive
className="px-4 md:px-8 py-12"

// Text responsive
className="text-2xl md:text-4xl lg:text-5xl"
```

---

## 12. SPECIAL UI PATTERNS

### 12.1 Terminal / Log Output

```tsx
<div className="bg-black border-2 border-black p-4 h-[160px] overflow-y-auto font-mono text-xs text-accent-green space-y-1">
  {logs.map((log, index) => (
    <div key={index} className="leading-relaxed">{log}</div>
  ))}
  {analyzing && (
    <div className="flex items-center gap-1 animate-pulse">
      <span className="w-1.5 h-3 bg-accent-green"></span>  {/* Blinking cursor */}
    </div>
  )}
</div>
```

### 12.2 Progress Bars

```tsx
<div className="w-full bg-black h-2 border border-gray-800">
  <div
    className="h-full"
    style={{ width: `${percentage}%`, backgroundColor: accentColor }}
  />
</div>
```

### 12.3 Contribution Graph Grid

```tsx
<div className="w-[11px] h-[11px] cursor-crosshair border border-black/20"
  style={{ backgroundColor: cellColor }}
/>
// 11px cells, 3px gap between cells
```

### 12.4 Avatar Circular with Border

```tsx
<div className="w-12 h-12 rounded-full border-2 flex items-center justify-center text-xs font-bold"
  style={{ borderColor: theme.borderColor, color: theme.accentCyan, backgroundColor: theme.cardBg }}>
  {initials}
</div>
```

### 12.5 Code Block

```tsx
<div className="bg-black border-2 border-gray-800 p-4 font-mono text-xs text-accent-cyan whitespace-pre-wrap select-all">
  {codeContent}
</div>
```

### 12.6 Modal Overlay

```tsx
<div style={{ position: 'fixed', inset: 0, background: 'rgba(0, 0, 0, 0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
  <div className="glass-panel" style={{ width: '100%', maxWidth: '600px' }}>
    {/* Modal content */}
  </div>
</div>
```

---

## 13. NAVBAR SPECIFICATION

### 13.1 Layout

```
┌──────────────────────────────────────────────────────────┐
│  [GC Logo] GitCraft    [Home] [Cards] [Themes] ...  [★] │
│  Sticky top-0, z-50, border-bottom-4, bg-dark-950/95    │
│  backdrop-blur-sm, height: 56px (h-14)                  │
└──────────────────────────────────────────────────────────┘
```

### 13.2 Nav Link States

| State | Background | Text | Border | Shadow |
|-------|------------|------|--------|--------|
| Default | transparent | gray-400 | transparent | none |
| Hover | transparent | white | gray-700 | none |
| Active | accent-cyan | black | black | 1px 1px 0px |

### 13.3 Mobile Nav

```
┌──────────────────────────────┐
│  [GC Logo]  GitCraft    [☰] │
├──────────────────────────────┤
│  [Home]                      │
│  [Card Studio]               │
│  [Themes]                    │
│  [Avatar]                    │
│  [AI Lab]                    │
│  [Wrapped]                   │
│  [Examples]                  │
│  [Blog]                      │
│  [Launch Studio] (accent)    │
└──────────────────────────────┘
```

---

## 14. FOOTER SPECIFICATION

### 14.1 Layout

```
┌──────────────────────────────────────────────────────────┐
│  border-t-4, bg-dark-950, mt-20                          │
│                                                          │
│  [Logo+Text]    [Tools]       [Resources]    [Company]   │
│  1 column       1 column      1 column       1 column   │
│                                                          │
│  ─────────────── border-t-2 border-gray-800 ──────────  │
│  GitCraft FOSS © 2026          Built with ♥ for devs    │
└──────────────────────────────────────────────────────────┘
```

---

## 15. SVG CARD API DESIGN

### 15.1 Card Dimensions

| Card | Width | Height | Border Radius |
|------|-------|--------|---------------|
| Stats Card | 467px | 195px | 10px (SVG rx) |
| Streak Card | 467px | 195px | 10px |
| Languages Card | 300px | 195px | 10px |

### 15.2 SVG Typography

```xml
<style>
  .header { font: 700 18px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${accentColor}; }
  .stat { font: 600 14px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${textColor}; }
  .rank { font: 700 24px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${accentColor}; }
  .subtext { font: 400 12px 'Segoe UI', Ubuntu, Sans-Serif; fill: #8b949e; }
</style>
```

### 15.3 SVG Theme Colors

```javascript
const themeColors = {
  cyberpunk: { bg: '#080711', border: '#ff007f', text: '#00ffff', accent: '#ff007f' },
  dracula:   { bg: '#282a36', border: '#6272a4', text: '#f8f8f2', accent: '#bd93f9' },
  default:   { bg: '#0d1117', border: '#30363d', text: '#f0f6fc', accent: '#38bdf8' },
};
```

---

## 16. PAGE-SPECIFIC DESIGN NOTES

### 16.1 Landing / Homepage
- Hero uses decorative grid lines (opacity-10 cyan borders)
- Feature cards in 4-col grid with staggered animation
- Before/After toggle uses AnimatePresence for smooth switching
- CTA button is the largest, most prominent element

### 16.2 Card Studio
- Split pane is `grid grid-cols-1 lg:grid-cols-2`
- Left pane scrolls independently (`overflow-y: auto, max-h: calc(100vh-140px)`)
- Right pane has its own scroll
- Theme switcher is a horizontal button group with active highlight
- Section tabs use icon + text, wrapped on mobile

### 16.3 Themes Gallery
- Each theme card shows a live preview with actual colors
- Small color swatches in the footer of each card
- Selected state adds cyan border + checkmark overlay

### 16.4 Avatar Studio
- Left: controls (username, theme, style selectors)
- Right: large preview (192px) + size variants (32, 48, 64, 96px)
- SVG generated client-side with pattern/gradient backgrounds

### 16.5 Blog
- Cards use category badges (purple)
- Date and read time in monospace
- Individual posts render markdown-like content with inline code styling

### 16.6 Showcase / Profile Skin
- Full-page themed experience (not just a card)
- Uses the selected theme's colors for the entire page
- Stats in 3-column grid with dividers
- Language bars with percentages

---

## 17. ACCESSIBILITY NOTES

- All interactive elements have visible focus states (cyan border)
- Color contrast: cyan-on-black (#06B6D4 on #000000) = ~5.7:1 ratio
- Text-primary on bg-primary (#f9fafb on #090D16) = ~18:1 ratio
- Buttons and links have sufficient hit targets (min 40px tap area)
- Terminal outputs use `aria-label` for screen readers
- Animated elements respect `prefers-reduced-motion` when possible

---

## 18. QUICK REFERENCE CHEAT SHEET

```
BORDER:        3px solid #000000
SHADOW:        4px 4px 0px #000000
HOVER SHADOW:  6px 6px 0px #000000
HOVER SHIFT:   translate(-2px, -2px)
ACTIVE SHIFT:  translate(2px, 2px)
ACTIVE SHADOW: 2px 2px 0px #000000
RADIUS:        0 (always)
TRANSITION:    all 0.1s ease
FONT HEADER:   Archivo Narrow, 800-900, uppercase
FONT BODY:     Inter, 400-700
FONT CODE:     JetBrains Mono, 400-700
BG PRIMARY:    #090D16
BG CARD:       #151c2d
TEXT PRIMARY:  #f9fafb
TEXT MUTED:    #9ca3af
ACCENT:        #06B6D4 (cyan)
```

---

*This design document is the single source of truth for all visual decisions in the GitCraft clone. When in doubt, refer to this document.*
