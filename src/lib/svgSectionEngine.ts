import { getSvgTheme, LANG_COLORS, SvgThemeColors } from '@/lib/svgThemes';

export type SvgMode = 'dark' | 'light';
export type SvgStyle =
  | 'aura'
  | 'snake'
  | 'terminal'
  | 'minimal'
  | 'pulse'
  | 'space-shooter'
  | 'jet'
  | '3d-skyline'
  | 'cyber-grid'
  | 'spotlight'
  | 'default';

export type SkinId =
  | 'liquid-glass'
  | 'blueprint-cad'
  | 'crt-tui'
  | 'pcb'
  | 'zine'
  | 'pixel-rpg'
  | 'swiss-bauhaus'
  | 'macos-aqua'
  | 'boarding-pass'
  | 'tactile-synth'
  | 'seal-monograph'
  | 'holo-foil';

export type WidgetKind = 'github-stats' | 'commit-streak' | 'languages';

export const SUPPORTED_SECTIONS = [
  'hero',
  'stats',
  'stack',
  'projects',
  'highlights',
  'heatmap',
  'social',
  'portrait',
  'about',
  'wordmark',
  'system-scan',
  'trophy',
  'quote',
  'skin-hero',
  'skin-card',
  'skin-widget',
  'skin-repo-hero',
  'skin-repo-install',
  'skin-repo-feat',
  'skin-repo-arch',
] as const;

export type SectionName = (typeof SUPPORTED_SECTIONS)[number];

export const SKIN_META: Array<{ id: SkinId; name: string; tagline: string; accent: string }> = [
  { id: 'liquid-glass', name: 'Liquid Glass', tagline: 'Frosted translucency, specular sheen & soft ambient depth', accent: '#38bdf8' },
  { id: 'blueprint-cad', name: 'Blueprint CAD', tagline: 'Drafting grid, dimension ticks & monospace callouts', accent: '#0ea5e9' },
  { id: 'crt-tui', name: 'CRT / TUI', tagline: 'Phosphor scanlines, box frames & terminal chrome', accent: '#22c55e' },
  { id: 'pcb', name: 'PCB Circuit', tagline: 'Soldermask traces, copper vias & silkscreen labels', accent: '#eab308' },
  { id: 'zine', name: 'Risograph Zine', tagline: 'Halftone dots, bold ink frames & print-shop contrast', accent: '#f43f5e' },
  { id: 'pixel-rpg', name: 'Pixel RPG', tagline: '16-bit RPG HUD, pixel borders & HP/XP bars', accent: '#a855f7' },
  { id: 'swiss-bauhaus', name: 'Swiss Bauhaus', tagline: 'Bold geometric color blocks & modernist grid', accent: '#ef4444' },
  { id: 'macos-aqua', name: 'macOS Aqua', tagline: 'Desktop OS window, traffic lights & brushed bar', accent: '#60a5fa' },
  { id: 'boarding-pass', name: 'Boarding Pass', tagline: 'Transit ticket notches, barcode & gate telemetry', accent: '#f59e0b' },
  { id: 'tactile-synth', name: 'Tactile Synth', tagline: 'Hardware synth panel with rotary dials & LEDs', accent: '#fb923c' },
  { id: 'seal-monograph', name: 'Seal Monograph', tagline: 'Editorial monograph rules & wax-seal emblem', accent: '#d97706' },
  { id: 'holo-foil', name: 'Holo Foil', tagline: 'Iridescent rainbow border & collector shimmer', accent: '#ec4899' },
];

export const STYLE_META: Array<{ id: Exclude<SvgStyle, 'default'>; name: string; tagline: string }> = [
  { id: 'aura', name: 'Aura Glow', tagline: 'Floating ambient light orbs' },
  { id: 'snake', name: 'Snake Path', tagline: 'Animated dashed tracer path' },
  { id: 'terminal', name: 'Terminal', tagline: 'Command prompt chrome & cursor' },
  { id: 'minimal', name: 'Minimal', tagline: 'Quiet, crisp & distraction-free' },
  { id: 'pulse', name: 'Pulse', tagline: 'Rhythmic telemetry breathing' },
  { id: 'space-shooter', name: 'Space Shooter', tagline: 'Starfield laser sweep' },
  { id: 'jet', name: 'Jet Stream', tagline: 'Diagonal velocity trails' },
  { id: '3d-skyline', name: '3D Skyline', tagline: 'Isometric contribution towers' },
  { id: 'cyber-grid', name: 'Cyber Grid', tagline: 'Perspective horizon matrix' },
  { id: 'spotlight', name: 'Spotlight', tagline: 'Sweeping stage beam shimmer' },
];

export const SVG_CACHE_HEADERS = {
  'Content-Type': 'image/svg+xml; charset=utf-8',
  'Cache-Control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
};

export const SVG_FALLBACK_HEADERS = {
  'Content-Type': 'image/svg+xml; charset=utf-8',
  'Cache-Control': 'public, max-age=60, s-maxage=60, stale-while-revalidate=300',
};

export interface ResolvedPalette extends SvgThemeColors {
  mode: SvgMode;
  skin: SkinId;
  shadow: string;
  panelBg: string;
  gridColor: string;
  highlight: string;
  fontSans: string;
  fontMono: string;
  radius: number;
  borderWidth: number;
}

export interface SectionRepoSummary {
  name: string;
  full_name?: string;
  description?: string | null;
  language?: string | null;
  stargazers_count?: number;
  forks_count?: number;
  html_url?: string;
  topics?: string[];
  license?: { spdx_id?: string | null } | null;
}

export interface SectionUserData {
  username: string;
  name: string;
  bio: string;
  location: string;
  company: string;
  blog: string;
  twitter: string;
  email: string;
  followers: number;
  following: number;
  publicRepos: number;
  totalStars: number;
  totalForks: number;
  repos: SectionRepoSummary[];
  languages: Array<{ name: string; bytes: number; pct: number; color: string }>;
}

export interface SectionContributionDay {
  date: string;
  contributionCount: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface SectionContributionData {
  totalContributions: number;
  currentStreak: number;
  longestStreak: number;
  weeks: Array<{ contributionDays: SectionContributionDay[] }>;
}

export interface SectionRepoDetails {
  owner: string;
  repo: string;
  fullName: string;
  description: string;
  stars: number;
  forks: number;
  openIssues: number;
  watchers: number;
  license: string;
  defaultBranch: string;
  homepage: string;
  topics: string[];
  languages: Array<{ name: string; bytes: number; pct: number; color: string }>;
  topDirs: string[];
  topFiles: string[];
  readmeHeadings: string[];
}

export interface RenderOptions {
  theme: string;
  mode: SvgMode;
  style: SvgStyle;
  skin: SkinId;
  repo?: string;
  index?: number;
  widget?: WidgetKind;
  span?: number;
}

export function escapeXml(str: string): string {
  return String(str ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function truncate(str: string, max: number): string {
  const s = String(str ?? '').trim();
  if (s.length <= max) return s;
  return `${s.slice(0, Math.max(0, max - 1)).trimEnd()}…`;
}

export function formatNum(n: number): string {
  if (!Number.isFinite(n)) return '0';
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return String(Math.round(n));
}

export function sanitizeHex(color: string, fallback: string): string {
  return /^#[0-9a-fA-F]{3,8}$/.test(color) ? color : fallback;
}

export function normalizeThemeName(raw: string | null): string {
  const key = (raw || 'default').trim();
  const aliases: Record<string, string> = {
    'tokyo-night': 'tokyoNight',
    'rose-pine': 'rosePine',
    'one-dark': 'oneDark',
    'github-light': 'githubLight',
    'github-dark': 'githubDark',
    'solarized-dark': 'solarizedDark',
    'solarized-light': 'solarizedLight',
    emerald: 'matrix',
    sunset: 'orange',
  };
  return aliases[key] || key;
}

export function normalizeMode(raw: string | null): SvgMode {
  return raw === 'light' ? 'light' : 'dark';
}

export function normalizeStyle(raw: string | null): SvgStyle {
  const allowed: SvgStyle[] = [
    'aura',
    'snake',
    'terminal',
    'minimal',
    'pulse',
    'space-shooter',
    'jet',
    '3d-skyline',
    'cyber-grid',
    'spotlight',
    'default',
  ];
  const v = (raw || 'aura').toLowerCase() as SvgStyle;
  return allowed.includes(v) ? v : 'aura';
}

export function normalizeSkin(raw: string | null): SkinId {
  const allowed: SkinId[] = [
    'liquid-glass',
    'blueprint-cad',
    'crt-tui',
    'pcb',
    'zine',
    'pixel-rpg',
    'swiss-bauhaus',
    'macos-aqua',
    'boarding-pass',
    'tactile-synth',
    'seal-monograph',
    'holo-foil',
  ];
  const v = (raw || 'liquid-glass').toLowerCase() as SkinId;
  return allowed.includes(v) ? v : 'liquid-glass';
}

export function normalizeWidget(raw: string | null): WidgetKind {
  const v = (raw || 'github-stats').toLowerCase();
  if (v === 'commit-streak' || v === 'streak') return 'commit-streak';
  if (v === 'languages' || v === 'top-langs' || v === 'stack') return 'languages';
  return 'github-stats';
}

export function resolvePalette(theme: string, mode: SvgMode, skin: SkinId): ResolvedPalette {
  const baseTheme = getSvgTheme(normalizeThemeName(theme));
  const isLight = mode === 'light';

  const fontSans = "'Inter','Segoe UI',system-ui,-apple-system,Ubuntu,sans-serif";
  const fontMono = "'JetBrains Mono','Fira Code',ui-monospace,SFMono-Regular,Menlo,monospace";

  if (skin === 'blueprint-cad') {
    return isLight
      ? {
          bg: '#f4f7fb',
          bgSecondary: '#e5edf7',
          panelBg: '#ffffff',
          border: '#1d4ed8',
          text: '#0f2557',
          textMuted: '#4b6593',
          accent: '#1d4ed8',
          accentSecondary: '#0284c7',
          shadow: '#1e3a8a',
          gridColor: 'rgba(29,78,216,0.12)',
          highlight: 'rgba(255,255,255,0.8)',
          fontSans: fontMono,
          fontMono,
          radius: 2,
          borderWidth: 1.5,
          mode,
          skin,
        }
      : {
          bg: '#091b33',
          bgSecondary: '#0f294a',
          panelBg: '#0c2340',
          border: '#38bdf8',
          text: '#e0f2fe',
          textMuted: '#7dd3fc',
          accent: '#38bdf8',
          accentSecondary: '#93c5fd',
          shadow: '#030b16',
          gridColor: 'rgba(56,189,248,0.14)',
          highlight: 'rgba(224,242,254,0.18)',
          fontSans: fontMono,
          fontMono,
          radius: 2,
          borderWidth: 1.5,
          mode,
          skin,
        };
  }

  if (skin === 'crt-tui') {
    return isLight
      ? {
          bg: '#e9ede2',
          bgSecondary: '#d8dfd0',
          panelBg: '#f3f6ee',
          border: '#1b4332',
          text: '#102a1d',
          textMuted: '#3e5e4e',
          accent: '#15803d',
          accentSecondary: '#b45309',
          shadow: '#1b4332',
          gridColor: 'rgba(27,67,50,0.08)',
          highlight: 'rgba(255,255,255,0.5)',
          fontSans: fontMono,
          fontMono,
          radius: 4,
          borderWidth: 2,
          mode,
          skin,
        }
      : {
          bg: '#07110a',
          bgSecondary: '#0d1f12',
          panelBg: '#0a190e',
          border: '#22c55e',
          text: '#bbf7d0',
          textMuted: '#4ade80',
          accent: '#22c55e',
          accentSecondary: '#f59e0b',
          shadow: '#020603',
          gridColor: 'rgba(34,197,94,0.1)',
          highlight: 'rgba(134,239,172,0.14)',
          fontSans: fontMono,
          fontMono,
          radius: 4,
          borderWidth: 2,
          mode,
          skin,
        };
  }

  if (skin === 'pcb') {
    return isLight
      ? {
          bg: '#f2f0e6',
          bgSecondary: '#e5e0cf',
          panelBg: '#fbfaf5',
          border: '#065f46',
          text: '#064e3b',
          textMuted: '#4b5563',
          accent: '#b45309',
          accentSecondary: '#047857',
          shadow: '#064e3b',
          gridColor: 'rgba(180,83,9,0.14)',
          highlight: 'rgba(255,255,255,0.7)',
          fontSans: fontMono,
          fontMono,
          radius: 4,
          borderWidth: 1.5,
          mode,
          skin,
        }
      : {
          bg: '#06281c',
          bgSecondary: '#0b3d2b',
          panelBg: '#083324',
          border: '#eab308',
          text: '#fefce8',
          textMuted: '#86efac',
          accent: '#facc15',
          accentSecondary: '#34d399',
          shadow: '#03150e',
          gridColor: 'rgba(250,204,21,0.12)',
          highlight: 'rgba(254,240,138,0.18)',
          fontSans: fontMono,
          fontMono,
          radius: 4,
          borderWidth: 1.5,
          mode,
          skin,
        };
  }

  if (skin === 'zine') {
    return isLight
      ? {
          bg: '#fff8ec',
          bgSecondary: '#fdecc8',
          panelBg: '#ffffff',
          border: '#111111',
          text: '#111111',
          textMuted: '#4b5563',
          accent: '#e11d48',
          accentSecondary: '#2563eb',
          shadow: '#111111',
          gridColor: 'rgba(17,17,17,0.1)',
          highlight: 'rgba(255,255,255,0.9)',
          fontSans,
          fontMono,
          radius: 2,
          borderWidth: 2.5,
          mode,
          skin,
        }
      : {
          bg: '#161318',
          bgSecondary: '#231d27',
          panelBg: '#1e1922',
          border: '#f8fafc',
          text: '#f8fafc',
          textMuted: '#cbd5e1',
          accent: '#fb7185',
          accentSecondary: '#38bdf8',
          shadow: '#fb7185',
          gridColor: 'rgba(248,250,252,0.1)',
          highlight: 'rgba(255,255,255,0.2)',
          fontSans,
          fontMono,
          radius: 2,
          borderWidth: 2.5,
          mode,
          skin,
        };
  }

  if (skin === 'pixel-rpg') {
    return isLight
      ? {
          bg: '#f5f3ff', bgSecondary: '#e9d5ff', panelBg: '#ffffff', border: '#581c87',
          text: '#2e1065', textMuted: '#6b21a8', accent: '#9333ea', accentSecondary: '#db2777',
          shadow: '#3b0764', gridColor: 'rgba(88,28,135,0.08)', highlight: 'rgba(255,255,255,0.8)',
          fontSans: fontMono, fontMono, radius: 0, borderWidth: 3, mode, skin,
        }
      : {
          bg: '#130b24', bgSecondary: '#22123d', panelBg: '#1b0f30', border: '#c084fc',
          text: '#faf5ff', textMuted: '#d8b4fe', accent: '#facc15', accentSecondary: '#38bdf8',
          shadow: '#090412', gridColor: 'rgba(192,132,252,0.1)', highlight: 'rgba(250,204,21,0.16)',
          fontSans: fontMono, fontMono, radius: 0, borderWidth: 3, mode, skin,
        };
  }

  if (skin === 'swiss-bauhaus') {
    return isLight
      ? {
          bg: '#f7f4ec', bgSecondary: '#ebe6d8', panelBg: '#ffffff', border: '#111111',
          text: '#111111', textMuted: '#404040', accent: '#dc2626', accentSecondary: '#1d4ed8',
          shadow: '#111111', gridColor: 'rgba(17,17,17,0.06)', highlight: 'rgba(255,255,255,0.9)',
          fontSans, fontMono, radius: 0, borderWidth: 2, mode, skin,
        }
      : {
          bg: '#141414', bgSecondary: '#1f1f1f', panelBg: '#1b1b1b', border: '#f5f5f5',
          text: '#fafafa', textMuted: '#d4d4d4', accent: '#ef4444', accentSecondary: '#3b82f6',
          shadow: '#000000', gridColor: 'rgba(255,255,255,0.05)', highlight: 'rgba(255,255,255,0.14)',
          fontSans, fontMono, radius: 0, borderWidth: 2, mode, skin,
        };
  }

  if (skin === 'macos-aqua') {
    return isLight
      ? {
          bg: '#f4f6fa', bgSecondary: '#e4e8f0', panelBg: 'rgba(255,255,255,0.88)', border: 'rgba(15,23,42,0.16)',
          text: '#111827', textMuted: '#64748b', accent: '#2563eb', accentSecondary: '#0ea5e9',
          shadow: 'rgba(15,23,42,0.16)', gridColor: 'rgba(15,23,42,0.04)', highlight: 'rgba(255,255,255,0.95)',
          fontSans, fontMono, radius: 14, borderWidth: 1, mode, skin,
        }
      : {
          bg: '#1c1e26', bgSecondary: '#272a36', panelBg: 'rgba(255,255,255,0.06)', border: 'rgba(255,255,255,0.18)',
          text: '#f3f4f6', textMuted: '#9ca3af', accent: '#60a5fa', accentSecondary: '#38bdf8',
          shadow: 'rgba(0,0,0,0.4)', gridColor: 'rgba(255,255,255,0.04)', highlight: 'rgba(255,255,255,0.2)',
          fontSans, fontMono, radius: 14, borderWidth: 1, mode, skin,
        };
  }

  if (skin === 'boarding-pass') {
    return isLight
      ? {
          bg: '#fefaf1', bgSecondary: '#f5ecd9', panelBg: '#ffffff', border: '#92400e',
          text: '#1c1917', textMuted: '#78716c', accent: '#d97706', accentSecondary: '#0f766e',
          shadow: 'rgba(146,64,14,0.18)', gridColor: 'rgba(217,119,6,0.12)', highlight: 'rgba(255,255,255,0.9)',
          fontSans: fontMono, fontMono, radius: 10, borderWidth: 1.5, mode, skin,
        }
      : {
          bg: '#12151c', bgSecondary: '#1b202b', panelBg: '#181c26', border: '#f59e0b',
          text: '#fef3c7', textMuted: '#94a3b8', accent: '#f59e0b', accentSecondary: '#2dd4bf',
          shadow: 'rgba(0,0,0,0.45)', gridColor: 'rgba(245,158,11,0.1)', highlight: 'rgba(254,243,199,0.12)',
          fontSans: fontMono, fontMono, radius: 10, borderWidth: 1.5, mode, skin,
        };
  }

  if (skin === 'tactile-synth') {
    return isLight
      ? {
          bg: '#e5e7eb', bgSecondary: '#d1d5db', panelBg: '#f3f4f6', border: '#4b5563',
          text: '#111827', textMuted: '#4b5563', accent: '#ea580c', accentSecondary: '#0d9488',
          shadow: 'rgba(17,24,39,0.2)', gridColor: 'rgba(17,24,39,0.06)', highlight: 'rgba(255,255,255,0.85)',
          fontSans: fontMono, fontMono, radius: 10, borderWidth: 1.5, mode, skin,
        }
      : {
          bg: '#16171a', bgSecondary: '#202227', panelBg: '#1b1d21', border: '#3f434c',
          text: '#f3f4f6', textMuted: '#9ca3af', accent: '#fb923c', accentSecondary: '#2dd4bf',
          shadow: 'rgba(0,0,0,0.5)', gridColor: 'rgba(255,255,255,0.05)', highlight: 'rgba(255,255,255,0.12)',
          fontSans: fontMono, fontMono, radius: 10, borderWidth: 1.5, mode, skin,
        };
  }

  if (skin === 'seal-monograph') {
    return isLight
      ? {
          bg: '#faf6ef', bgSecondary: '#f1e9db', panelBg: '#ffffff', border: '#78716c',
          text: '#292524', textMuted: '#78716c', accent: '#991b1b', accentSecondary: '#b45309',
          shadow: 'rgba(41,37,36,0.1)', gridColor: 'rgba(120,113,108,0.1)', highlight: 'rgba(255,255,255,0.9)',
          fontSans, fontMono, radius: 4, borderWidth: 1, mode, skin,
        }
      : {
          bg: '#161412', bgSecondary: '#221e1a', panelBg: '#1c1916', border: '#57534e',
          text: '#f5f5f4', textMuted: '#a8a29e', accent: '#d97706', accentSecondary: '#e11d48',
          shadow: 'rgba(0,0,0,0.4)', gridColor: 'rgba(217,119,6,0.08)', highlight: 'rgba(255,255,255,0.1)',
          fontSans, fontMono, radius: 4, borderWidth: 1, mode, skin,
        };
  }

  if (skin === 'holo-foil') {
    return isLight
      ? {
          bg: '#f8f7ff', bgSecondary: '#ede9fe', panelBg: 'rgba(255,255,255,0.82)', border: '#a855f7',
          text: '#1e1b4b', textMuted: '#6366f1', accent: '#ec4899', accentSecondary: '#06b6d4',
          shadow: 'rgba(168,85,247,0.2)', gridColor: 'rgba(236,72,153,0.08)', highlight: 'rgba(255,255,255,0.95)',
          fontSans, fontMono, radius: 18, borderWidth: 2, mode, skin,
        }
      : {
          bg: '#0c0a18', bgSecondary: '#18122e', panelBg: 'rgba(255,255,255,0.06)', border: '#e879f9',
          text: '#fdf4ff', textMuted: '#c4b5fd', accent: '#f472b6', accentSecondary: '#22d3ee',
          shadow: 'rgba(232,121,249,0.25)', gridColor: 'rgba(34,211,238,0.08)', highlight: 'rgba(255,255,255,0.26)',
          fontSans, fontMono, radius: 18, borderWidth: 2, mode, skin,
        };
  }

  // liquid-glass (default) respecting theme colors in dark mode and airy light glass mode
  if (isLight) {
    return {
      bg: '#f8fafc',
      bgSecondary: '#eef2f9',
      panelBg: 'rgba(255,255,255,0.78)',
      border: 'rgba(15,23,42,0.12)',
      text: '#0f172a',
      textMuted: '#64748b',
      accent: sanitizeHex(baseTheme.accent, '#0284c7') === '#f0f6fc' ? '#0284c7' : baseTheme.accent,
      accentSecondary: baseTheme.accentSecondary,
      shadow: 'rgba(15,23,42,0.12)',
      gridColor: 'rgba(15,23,42,0.04)',
      highlight: 'rgba(255,255,255,0.92)',
      fontSans,
      fontMono,
      radius: 18,
      borderWidth: 1,
      mode,
      skin,
    };
  }

  return {
    bg: baseTheme.bg,
    bgSecondary: baseTheme.bgSecondary,
    panelBg: 'rgba(255,255,255,0.05)',
    border: 'rgba(255,255,255,0.16)',
    text: baseTheme.text,
    textMuted: baseTheme.textMuted,
    accent: baseTheme.accent,
    accentSecondary: baseTheme.accentSecondary,
    shadow: 'rgba(0,0,0,0.35)',
    gridColor: 'rgba(255,255,255,0.05)',
    highlight: 'rgba(255,255,255,0.22)',
    fontSans,
    fontMono,
    radius: 18,
    borderWidth: 1,
    mode,
    skin,
  };
}

export function getLightAwareThemeColors(theme: string, mode: SvgMode): SvgThemeColors {
  const palette = resolvePalette(theme, mode, 'liquid-glass');
  return {
    bg: palette.bg,
    bgSecondary: palette.bgSecondary,
    border: palette.border,
    text: palette.text,
    textMuted: palette.textMuted,
    accent: palette.accent,
    accentSecondary: palette.accentSecondary,
  };
}

function skinDefsAndBackdrop(w: number, h: number, p: ResolvedPalette, idPrefix: string): { defs: string; backdrop: string } {
  const innerW = w - 6;
  const innerH = h - 6;
  const hasShadow = p.skin === 'zine';

  const gridPattern =
    p.skin === 'blueprint-cad'
      ? `<pattern id="${idPrefix}-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="${p.gridColor}" stroke-width="1"/>
          <path d="M 12 0 L 12 24 M 0 12 L 24 12" fill="none" stroke="${p.gridColor}" stroke-width="0.4"/>
        </pattern>`
      : p.skin === 'zine'
      ? `<pattern id="${idPrefix}-dots" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" fill="${p.gridColor}"/>
        </pattern>`
      : p.skin === 'crt-tui'
      ? `<pattern id="${idPrefix}-scan" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="1.5" fill="${p.gridColor}"/>
        </pattern>`
      : p.skin === 'pixel-rpg'
      ? `<pattern id="${idPrefix}-px" width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="16" fill="none" stroke="${p.gridColor}" stroke-width="0.6"/>
          <rect x="0" y="0" width="2" height="2" fill="${p.gridColor}"/>
        </pattern>`
      : p.skin === 'tactile-synth'
      ? `<pattern id="${idPrefix}-knurl" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="5" r="0.9" fill="${p.gridColor}"/>
        </pattern>`
      : p.skin === 'boarding-pass'
      ? `<pattern id="${idPrefix}-diag" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="14" stroke="${p.gridColor}" stroke-width="1.5"/>
        </pattern>`
      : '';

  const defs = `
    <linearGradient id="${idPrefix}-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${p.bg}"/>
      <stop offset="100%" stop-color="${p.bgSecondary}"/>
    </linearGradient>
    <linearGradient id="${idPrefix}-accent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${p.accent}"/>
      <stop offset="100%" stop-color="${p.accentSecondary}"/>
    </linearGradient>
    <linearGradient id="${idPrefix}-sheen" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${p.highlight}"/>
      <stop offset="40%" stop-color="${p.highlight}" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="${idPrefix}-holo" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f472b6"/>
      <stop offset="33%" stop-color="#a78bfa"/>
      <stop offset="66%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#34d399"/>
    </linearGradient>
    ${gridPattern}
  `;

  let deco = '';
  if (p.skin === 'blueprint-cad') {
    deco = `
      <rect x="0" y="0" width="${innerW}" height="${innerH}" rx="${p.radius}" fill="url(#${idPrefix}-grid)"/>
      <path d="M12 6 v12 M6 12 h12 M${innerW - 12} 6 v12 M${innerW - 18} 12 h12 M12 ${innerH - 18} v12 M6 ${innerH - 12} h12 M${innerW - 12} ${innerH - 18} v12 M${innerW - 18} ${innerH - 12} h12" stroke="${p.accent}" stroke-width="1" opacity="0.6"/>
    `;
  } else if (p.skin === 'crt-tui') {
    deco = `
      <rect x="0" y="0" width="${innerW}" height="${innerH}" rx="${p.radius}" fill="url(#${idPrefix}-scan)"/>
      <line x1="0" y1="0" x2="${innerW}" y2="0" stroke="${p.accent}" stroke-width="2" opacity="0.25" class="scan-beam"/>
    `;
  } else if (p.skin === 'pcb') {
    deco = `
      <path d="M0 ${Math.round(innerH * 0.25)} H52 L72 ${Math.round(innerH * 0.14)} H160 M${innerW} ${Math.round(innerH * 0.72)} H${innerW - 60} L${innerW - 84} ${Math.round(innerH * 0.85)} H${innerW - 180}" fill="none" stroke="${p.accent}" stroke-width="1.5" opacity="0.35"/>
      <circle cx="160" cy="${Math.round(innerH * 0.14)}" r="4" fill="${p.bg}" stroke="${p.accent}" stroke-width="1.5" opacity="0.7"/>
      <circle cx="${innerW - 180}" cy="${Math.round(innerH * 0.85)}" r="4" fill="${p.bg}" stroke="${p.accent}" stroke-width="1.5" opacity="0.7"/>
      <g fill="${p.accent}" opacity="0.35">${[0,1,2,3].map((i) => `<rect x="${24 + i * 10}" y="${innerH - 8}" width="4" height="6"/>`).join('')}</g>
    `;
  } else if (p.skin === 'zine') {
    deco = `<rect x="0" y="0" width="${innerW}" height="${innerH}" rx="${p.radius}" fill="url(#${idPrefix}-dots)"/>`;
  } else if (p.skin === 'pixel-rpg') {
    deco = `
      <rect x="0" y="0" width="${innerW}" height="${innerH}" fill="url(#${idPrefix}-px)"/>
      <rect x="5" y="5" width="${innerW - 10}" height="${innerH - 10}" fill="none" stroke="${p.accent}" stroke-width="1.5" opacity="0.5"/>
      <rect x="0" y="0" width="8" height="8" fill="${p.accent}"/>
      <rect x="${innerW - 8}" y="0" width="8" height="8" fill="${p.accent}"/>
      <rect x="0" y="${innerH - 8}" width="8" height="8" fill="${p.accent}"/>
      <rect x="${innerW - 8}" y="${innerH - 8}" width="8" height="8" fill="${p.accent}"/>
    `;
  } else if (p.skin === 'swiss-bauhaus') {
    deco = `
      <rect x="0" y="0" width="12" height="${innerH}" fill="${p.accent}"/>
      <circle cx="${innerW - 36}" cy="${innerH - 36}" r="42" fill="${p.accentSecondary}" opacity="0.18"/>
      <rect x="${innerW - 96}" y="0" width="96" height="10" fill="${p.accentSecondary}"/>
    `;
  } else if (p.skin === 'macos-aqua') {
    deco = `
      <rect x="0" y="0" width="${innerW}" height="24" rx="${p.radius}" fill="${p.bgSecondary}" opacity="0.8"/>
      <rect x="0" y="14" width="${innerW}" height="10" fill="${p.bgSecondary}" opacity="0.8"/>
      <line x1="0" y1="24" x2="${innerW}" y2="24" stroke="${p.border}" stroke-width="0.8"/>
      <circle cx="16" cy="12" r="4.5" fill="#ff5f56"/>
      <circle cx="30" cy="12" r="4.5" fill="#ffbd2e"/>
      <circle cx="44" cy="12" r="4.5" fill="#27c93f"/>
    `;
  } else if (p.skin === 'boarding-pass') {
    deco = `
      <rect x="${innerW - 18}" y="0" width="18" height="${innerH}" fill="url(#${idPrefix}-diag)" opacity="0.5"/>
      <circle cx="0" cy="${Math.round(innerH / 2)}" r="9" fill="${p.mode === 'light' ? '#e5e7eb' : '#05070b'}"/>
      <circle cx="${innerW}" cy="${Math.round(innerH / 2)}" r="9" fill="${p.mode === 'light' ? '#e5e7eb' : '#05070b'}"/>
      <line x1="16" y1="${innerH - 14}" x2="${innerW - 28}" y2="${innerH - 14}" stroke="${p.accent}" stroke-width="1" stroke-dasharray="4 4" opacity="0.5"/>
    `;
  } else if (p.skin === 'tactile-synth') {
    deco = `
      <rect x="0" y="0" width="${innerW}" height="${innerH}" rx="${p.radius}" fill="url(#${idPrefix}-knurl)"/>
      <circle cx="16" cy="16" r="4" fill="none" stroke="${p.textMuted}" stroke-width="1.2" opacity="0.6"/>
      <circle cx="${innerW - 16}" cy="16" r="4" fill="none" stroke="${p.textMuted}" stroke-width="1.2" opacity="0.6"/>
      <circle cx="${innerW - 34}" cy="16" r="3" fill="${p.accent}" class="pulse"/>
      <circle cx="${innerW - 46}" cy="16" r="3" fill="${p.accentSecondary}" opacity="0.7"/>
    `;
  } else if (p.skin === 'seal-monograph') {
    deco = `
      <rect x="8" y="8" width="${innerW - 16}" height="${innerH - 16}" rx="2" fill="none" stroke="${p.border}" stroke-width="0.8" opacity="0.65"/>
      <circle cx="${innerW - 28}" cy="${innerH - 28}" r="14" fill="${p.accent}" opacity="0.22"/>
      <circle cx="${innerW - 28}" cy="${innerH - 28}" r="10" fill="none" stroke="${p.accent}" stroke-width="1.2" opacity="0.7"/>
    `;
  } else if (p.skin === 'holo-foil') {
    deco = `
      <rect x="0" y="0" width="${innerW}" height="${innerH}" rx="${p.radius}" fill="url(#${idPrefix}-holo)" opacity="0.14" class="holo-shift"/>
      <rect x="1" y="1" width="${innerW - 2}" height="${Math.min(60, innerH * 0.4)}" rx="${Math.max(1, p.radius - 1)}" fill="url(#${idPrefix}-sheen)"/>
      <rect x="0" y="0" width="${innerW}" height="${innerH}" rx="${p.radius}" fill="none" stroke="url(#${idPrefix}-holo)" stroke-width="2.5"/>
    `;
  } else {
    deco = `
      <circle cx="${innerW - 60}" cy="24" r="95" fill="${p.accent}" opacity="${p.mode === 'light' ? '0.09' : '0.12'}" class="aura-orb"/>
      <circle cx="90" cy="${innerH - 10}" r="80" fill="${p.accentSecondary}" opacity="${p.mode === 'light' ? '0.08' : '0.11'}" class="aura-orb-delay"/>
      <rect x="1" y="1" width="${innerW - 2}" height="${Math.min(54, innerH * 0.35)}" rx="${Math.max(1, p.radius - 1)}" fill="url(#${idPrefix}-sheen)"/>
    `;
  }

  const backdrop = `
    ${hasShadow ? `<rect x="5" y="5" width="${innerW}" height="${innerH}" rx="${p.radius}" fill="${p.shadow}" opacity="${p.mode === 'light' ? '0.92' : '0.85'}"/>` : ''}
    <rect x="0" y="0" width="${innerW}" height="${innerH}" rx="${p.radius}" fill="url(#${idPrefix}-bg)"/>
    ${deco}
    ${p.skin === 'holo-foil' ? '' : `<rect x="0" y="0" width="${innerW}" height="${innerH}" rx="${p.radius}" fill="none" stroke="${p.border}" stroke-width="${p.borderWidth}"/>`}
  `;

  return { defs, backdrop };
}

function wrapSvg(w: number, h: number, p: ResolvedPalette, idPrefix: string, body: string, extraCss = ''): string {
  const { defs, backdrop } = skinDefsAndBackdrop(w, h, p, idPrefix);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img">
  <defs>${defs}</defs>
  <style>
    text { font-family: ${p.fontSans}; }
    .mono { font-family: ${p.fontMono}; }
    @keyframes fadeUp { from { opacity: 0; } to { opacity: 1; } }
    @keyframes pulseGlow { 0%, 100% { opacity: 0.72; } 50% { opacity: 1; } }
    @keyframes auraFloat { 0%, 100% { transform: translate(0px, 0px); } 50% { transform: translate(-8px, 6px); } }
    @keyframes barGrow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
    @keyframes scanDown { 0% { transform: translateY(0px); } 100% { transform: translateY(${h - 8}px); } }
    @keyframes dashMove { to { stroke-dashoffset: -36; } }
    @keyframes holoShift { 0%, 100% { opacity: 0.1; } 50% { opacity: 0.24; } }
    @keyframes sweepX { 0% { transform: translateX(-140px); } 100% { transform: translateX(${w + 140}px); } }
    @keyframes riseTower { 0%, 100% { transform: scaleY(0.88); } 50% { transform: scaleY(1.06); } }
    .fade-1 { animation: fadeUp 0.45s ease-out both; }
    .fade-2 { animation: fadeUp 0.55s ease-out 0.1s both; }
    .fade-3 { animation: fadeUp 0.65s ease-out 0.2s both; }
    .aura-orb { animation: auraFloat 9s ease-in-out infinite; }
    .aura-orb-delay { animation: auraFloat 11s ease-in-out infinite reverse; }
    .pulse { animation: pulseGlow 2.4s ease-in-out infinite; }
    .holo-shift { animation: holoShift 4.5s ease-in-out infinite; }
    .scan-beam { animation: scanDown 5.5s linear infinite; }
    .sweep-beam { animation: sweepX 6s ease-in-out infinite; }
    .dash-flow { stroke-dasharray: 6 6; animation: dashMove 1.8s linear infinite; }
    .bar-fill { transform-origin: left center; animation: barGrow 0.8s cubic-bezier(.22,1,.36,1) both; }
    .tower { transform-origin: bottom center; animation: riseTower 3.2s ease-in-out infinite; }
    ${extraCss}
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation: none !important; transition: none !important; }
    }
  </style>
  <g transform="translate(1,1)">
    ${backdrop}
    ${body}
  </g>
</svg>`;
}

function skinBadgeText(p: ResolvedPalette): string {
  switch (p.skin) {
    case 'blueprint-cad':
      return 'CAD // REV 1.0';
    case 'crt-tui':
      return 'TTY0 // LIVE';
    case 'pcb':
      return 'PCB // VER 2.4';
    case 'zine':
      return 'ISSUE #04 // PRINT';
    case 'pixel-rpg':
      return 'LVL 99 // RPG HUD';
    case 'swiss-bauhaus':
      return 'GRID // BAUHAUS';
    case 'macos-aqua':
      return 'AQUA // WINDOW';
    case 'boarding-pass':
      return 'GATE A1 // PASS';
    case 'tactile-synth':
      return 'OSC-1 // SYNTH';
    case 'seal-monograph':
      return 'EDITION // MONOGRAPH';
    case 'holo-foil':
      return 'FOIL // COLLECTOR';
    default:
      return 'GITCRAFT // GLASS';
  }
}

export function computeGitRank(user: SectionUserData, contribs: SectionContributionData): { rank: string; score: number; pct: number } {
  const score =
    user.totalStars * 3 +
    user.followers * 2 +
    contribs.totalContributions * 0.5 +
    contribs.longestStreak * 4 +
    user.publicRepos * 5;
  const rank =
    score >= 5000 ? 'S+' : score >= 2500 ? 'S' : score >= 1200 ? 'A+' : score >= 600 ? 'A' : score >= 250 ? 'B+' : 'B';
  const pct = Math.min(1, Math.max(0.12, score / 5500));
  return { rank, score: Math.round(score), pct };
}

export function renderHeroSection(user: SectionUserData, opts: RenderOptions): string {
  const isSkinHero = opts.skin !== 'liquid-glass';
  const p = resolvePalette(opts.theme, opts.mode, opts.skin);
  const w = 900;
  const h = 210;
  const name = escapeXml(truncate(user.name || user.username, 34));
  const handle = escapeXml(user.username);
  const bio = escapeXml(truncate(user.bio || `Building open-source software with ${user.languages[0]?.name || 'code'}.`, 92));
  const metaParts = [
    user.company ? user.company.replace(/^@/, '') : '',
    user.location,
    `${formatNum(user.followers)} followers`,
    `${formatNum(user.totalStars)} stars`,
  ].filter(Boolean);
  const meta = escapeXml(truncate(metaParts.join('  •  '), 90));
  const prefix = opts.style === 'terminal' || p.skin === 'crt-tui' ? '$ whoami  →  ' : '';

  const body = `
    <rect x="28" y="24" width="136" height="22" rx="4" fill="${p.accent}" opacity="0.16" stroke="${p.accent}" stroke-width="1"/>
    <text x="96" y="39" text-anchor="middle" font-size="9.5" font-weight="700" class="mono" fill="${p.accent}">${escapeXml(skinBadgeText(p))}</text>

    <text x="862" y="39" text-anchor="end" font-size="10" class="mono" fill="${p.textMuted}">${isSkinHero ? escapeXml(opts.skin.toUpperCase()) : escapeXml(opts.style.toUpperCase())} • ${p.mode.toUpperCase()}</text>

    <g class="fade-1">
      <text x="28" y="96" font-size="38" font-weight="800" fill="${p.text}">${prefix}${name}</text>
      <text x="28" y="124" font-size="14" font-weight="600" class="mono" fill="${p.accent}">@${handle}</text>
    </g>

    <g class="fade-2">
      <text x="28" y="156" font-size="14" fill="${p.textMuted}">${bio}</text>
    </g>

    <line x1="28" y1="172" x2="862" y2="172" stroke="${p.border}" stroke-width="1" opacity="0.6"/>
    <g class="fade-3">
      <text x="28" y="191" font-size="11" class="mono" fill="${p.textMuted}">${meta}</text>
      <rect x="748" y="179" width="114" height="18" rx="3" fill="${p.accentSecondary}" opacity="0.18"/>
      <text x="805" y="192" text-anchor="middle" font-size="9.5" font-weight="700" class="mono" fill="${p.accentSecondary}">github.com/${truncate(handle, 14)}</text>
    </g>
    ${opts.style === 'snake' ? `<path d="M28 172 H862" stroke="${p.accent}" stroke-width="2" class="dash-flow"/>` : ''}
  `;
  return wrapSvg(w, h, p, 'hero', body);
}

export function renderStatsSection(user: SectionUserData, contribs: SectionContributionData, opts: RenderOptions): string {
  const p = resolvePalette(opts.theme, opts.mode, opts.skin);
  const w = 900;
  const h = 190;
  const { rank, pct } = computeGitRank(user, contribs);
  const cards = [
    { label: 'TOTAL STARS', value: formatNum(user.totalStars), color: '#f59e0b' },
    { label: 'CONTRIBUTIONS', value: formatNum(contribs.totalContributions), color: p.accent },
    { label: 'CURRENT STREAK', value: `${contribs.currentStreak}d`, color: '#22c55e' },
    { label: 'LONGEST STREAK', value: `${contribs.longestStreak}d`, color: p.accentSecondary },
    { label: 'PUBLIC REPOS', value: formatNum(user.publicRepos), color: p.text },
    { label: 'FOLLOWERS', value: formatNum(user.followers), color: '#f43f5e' },
  ];

  const circ = 2 * Math.PI * 38;
  const body = `
    <text x="28" y="34" font-size="12" font-weight="700" class="mono" fill="${p.accent}">// STATS_MATRIX  •  @${escapeXml(user.username)}</text>
    <text x="862" y="34" text-anchor="end" font-size="10" class="mono" fill="${p.textMuted}">LIVE GITHUB DATA</text>

    <g transform="translate(28, 52)">
      ${cards
        .map((c, i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          const x = col * 224;
          const y = row * 60;
          return `
        <g transform="translate(${x}, ${y})" class="fade-${(i % 3) + 1}">
          <rect width="212" height="50" rx="${Math.max(2, p.radius - 2)}" fill="${p.panelBg}" stroke="${p.border}" stroke-width="1.2"/>
          <rect x="0" y="0" width="4" height="50" rx="2" fill="${c.color}"/>
          <text x="16" y="21" font-size="9.5" font-weight="700" class="mono" fill="${p.textMuted}">${c.label}</text>
          <text x="16" y="40" font-size="20" font-weight="800" fill="${p.text}">${c.value}</text>
        </g>`;
        })
        .join('')}
    </g>

    <g transform="translate(792, 108)">
      <circle cx="0" cy="0" r="46" fill="${p.panelBg}" stroke="${p.border}" stroke-width="1.2"/>
      <circle cx="0" cy="0" r="38" fill="none" stroke="${p.border}" stroke-width="5" opacity="0.4"/>
      <circle cx="0" cy="0" r="38" fill="none" stroke="${p.accent}" stroke-width="5" stroke-linecap="round"
        stroke-dasharray="${(pct * circ).toFixed(1)} ${circ.toFixed(1)}" transform="rotate(-90)" class="pulse"/>
      <text x="0" y="8" text-anchor="middle" font-size="24" font-weight="800" fill="${p.accent}">${rank}</text>
      <text x="0" y="24" text-anchor="middle" font-size="8" class="mono" fill="${p.textMuted}">GITRANK</text>
    </g>
  `;
  return wrapSvg(w, h, p, 'stats', body);
}

export function renderStackSection(user: SectionUserData, opts: RenderOptions): string {
  const p = resolvePalette(opts.theme, opts.mode, opts.skin);
  const w = 900;
  const langs = user.languages.slice(0, 6);
  const h = 195;

  let offset = 0;
  const barWidth = 834;
  const stacked = langs
    .map((l) => {
      const segW = Math.max(8, Math.round((l.pct / 100) * barWidth));
      const x = offset;
      offset += segW;
      return `<rect x="${x}" y="0" width="${segW}" height="18" fill="${sanitizeHex(l.color, p.accent)}"/>`;
    })
    .join('');

  const body = `
    <text x="28" y="34" font-size="12" font-weight="700" class="mono" fill="${p.accent}">// LANGUAGE_STACK  •  @${escapeXml(user.username)}</text>
    <text x="862" y="34" text-anchor="end" font-size="10" class="mono" fill="${p.textMuted}">${langs.length} LANGUAGES</text>

    <g transform="translate(28, 52)">
      <clipPath id="stack-clip"><rect width="${barWidth}" height="18" rx="4"/></clipPath>
      <rect width="${barWidth}" height="18" rx="4" fill="${p.bgSecondary}" stroke="${p.border}" stroke-width="1"/>
      <g clip-path="url(#stack-clip)" class="bar-fill">${stacked || `<rect width="${barWidth}" height="18" fill="${p.border}" opacity="0.4"/>`}</g>
    </g>

    <g transform="translate(28, 92)">
      ${
        langs.length > 0
          ? langs
              .map((l, i) => {
                const col = i % 2;
                const row = Math.floor(i / 2);
                const x = col * 424;
                const y = row * 30;
                const fillW = Math.max(6, Math.round((l.pct / 100) * 240));
                return `
              <g transform="translate(${x}, ${y})">
                <circle cx="6" cy="7" r="5" fill="${sanitizeHex(l.color, p.accent)}"/>
                <text x="18" y="11" font-size="12" font-weight="600" fill="${p.text}">${escapeXml(truncate(l.name, 16))}</text>
                <rect x="132" y="2" width="240" height="10" rx="3" fill="${p.bgSecondary}" stroke="${p.border}" stroke-width="0.6"/>
                <rect x="132" y="2" width="${fillW}" height="10" rx="3" fill="${sanitizeHex(l.color, p.accent)}" class="bar-fill"/>
                <text x="408" y="11" text-anchor="end" font-size="11" class="mono" fill="${p.textMuted}">${l.pct}%</text>
              </g>`;
              })
              .join('')
          : `<text x="0" y="20" font-size="13" fill="${p.textMuted}">No public repository language data available yet.</text>`
      }
    </g>
  `;
  return wrapSvg(w, h, p, 'stack', body);
}

export function renderProjectsSection(user: SectionUserData, opts: RenderOptions): string {
  const p = resolvePalette(opts.theme, opts.mode, opts.skin);
  const w = 900;
  const h = 250;
  const repos = user.repos.slice(0, 4);

  const body = `
    <text x="28" y="34" font-size="12" font-weight="700" class="mono" fill="${p.accent}">// FEATURED_REPOSITORIES  •  @${escapeXml(user.username)}</text>
    <text x="862" y="34" text-anchor="end" font-size="10" class="mono" fill="${p.textMuted}">TOP ${repos.length} BY STARS</text>

    <g transform="translate(28, 52)">
      ${
        repos.length > 0
          ? repos
              .map((r, i) => {
                const col = i % 2;
                const row = Math.floor(i / 2);
                const x = col * 424;
                const y = row * 94;
                const lang = r.language || 'Code';
                const langColor = LANG_COLORS[lang] || p.accent;
                return `
              <g transform="translate(${x}, ${y})" class="fade-${(i % 3) + 1}">
                <rect width="410" height="82" rx="${Math.max(2, p.radius - 2)}" fill="${p.panelBg}" stroke="${p.border}" stroke-width="1.3"/>
                <text x="16" y="26" font-size="14" font-weight="700" fill="${p.text}">${escapeXml(truncate(r.name, 28))}</text>
                <text x="394" y="26" text-anchor="end" font-size="10" class="mono" fill="${p.accent}">★ ${formatNum(r.stargazers_count || 0)}</text>
                <text x="16" y="47" font-size="11" fill="${p.textMuted}">${escapeXml(truncate(r.description || 'Public GitHub repository.', 56))}</text>
                <circle cx="21" cy="66" r="4" fill="${langColor}"/>
                <text x="31" y="70" font-size="10" class="mono" fill="${p.textMuted}">${escapeXml(lang)}</text>
                <text x="394" y="70" text-anchor="end" font-size="10" class="mono" fill="${p.textMuted}">⑂ ${formatNum(r.forks_count || 0)}</text>
              </g>`;
              })
              .join('')
          : `<text x="0" y="30" font-size="13" fill="${p.textMuted}">No public repositories found for @${escapeXml(user.username)}.</text>`
      }
    </g>
  `;
  return wrapSvg(w, h, p, 'projects', body);
}

export function renderHighlightsSection(user: SectionUserData, contribs: SectionContributionData, opts: RenderOptions): string {
  const p = resolvePalette(opts.theme, opts.mode, opts.skin);
  const w = 900;
  const h = 156;
  const topRepo = user.repos[0];
  const topLang = user.languages[0];
  const items = [
    { k: 'FLAGSHIP REPO', v: topRepo ? truncate(topRepo.name, 22) : 'None yet', sub: topRepo ? `★ ${formatNum(topRepo.stargazers_count || 0)}` : '' },
    { k: 'PRIMARY STACK', v: topLang ? topLang.name : 'Polyglot', sub: topLang ? `${topLang.pct}% share` : '' },
    { k: 'BEST STREAK', v: `${contribs.longestStreak} days`, sub: `${contribs.currentStreak}d active` },
    { k: 'TOTAL IMPACT', v: `${formatNum(user.totalStars)} stars`, sub: `${formatNum(user.totalForks)} forks` },
  ];

  const body = `
    <text x="28" y="32" font-size="12" font-weight="700" class="mono" fill="${p.accent}">// HIGHLIGHTS  •  @${escapeXml(user.username)}</text>
    <g transform="translate(28, 48)">
      ${items
        .map(
          (it, i) => `
      <g transform="translate(${i * 212}, 0)" class="fade-${(i % 3) + 1}">
        <rect width="198" height="86" rx="${Math.max(2, p.radius - 2)}" fill="${p.panelBg}" stroke="${p.border}" stroke-width="1.2"/>
        <text x="14" y="24" font-size="9" font-weight="700" class="mono" fill="${p.textMuted}">${it.k}</text>
        <text x="14" y="52" font-size="17" font-weight="800" fill="${p.text}">${escapeXml(it.v)}</text>
        <text x="14" y="72" font-size="10.5" class="mono" fill="${p.accent}">${escapeXml(it.sub)}</text>
      </g>`
        )
        .join('')}
    </g>
  `;
  return wrapSvg(w, h, p, 'highlights', body);
}

export function renderHeatmapSection(username: string, contribs: SectionContributionData, opts: RenderOptions): string {
  const p = resolvePalette(opts.theme, opts.mode, opts.skin);
  const weeks = contribs.weeks.slice(-52);
  const cellSize = 13;
  const gap = 3;
  const gridCols = Math.max(1, weeks.length);
  const w = Math.max(760, gridCols * (cellSize + gap) + 56);
  const h = 186;

  const levelFill = (level: number) => {
    if (level <= 0) return p.mode === 'light' ? '#e2e8f0' : p.bgSecondary;
    if (level === 1) return `${p.accent}44`;
    if (level === 2) return `${p.accent}80`;
    if (level === 3) return `${p.accent}bf`;
    return p.accent;
  };

  const cells = weeks
    .map((week, wi) =>
      week.contributionDays
        .slice(0, 7)
        .map((day, di) => {
          const x = wi * (cellSize + gap);
          const y = di * (cellSize + gap);
          const delay = ((wi * 0.025 + di * 0.015) % 2.2).toFixed(2);
          const animClass = opts.style === 'pulse' || opts.style === 'aura' ? `class="heat-pulse" style="animation-delay:${delay}s"` : '';
          return `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" rx="2.5" fill="${levelFill(day.level)}" stroke="${p.border}" stroke-width="0.4" ${animClass}><title>${escapeXml(day.date)}: ${day.contributionCount} contributions</title></rect>`;
        })
        .join('')
    )
    .join('');

  const snakePath =
    opts.style === 'snake'
      ? `<path d="M 4 6 H ${Math.max(60, gridCols * (cellSize + gap) - 8)} V ${3 * (cellSize + gap) + 6} H 4 V ${6 * (cellSize + gap) + 6} H ${Math.max(60, gridCols * (cellSize + gap) - 8)}" fill="none" stroke="${p.accentSecondary}" stroke-width="3" stroke-linecap="round" opacity="0.85" class="dash-flow"/>`
      : '';

  const extraCss = `.heat-pulse { animation: pulseGlow 3s ease-in-out infinite; }`;
  const body = `
    <text x="28" y="30" font-size="12" font-weight="700" class="mono" fill="${p.accent}">// CONTRIBUTION_GRAPH  •  @${escapeXml(username)}</text>
    <text x="${w - 34}" y="30" text-anchor="end" font-size="11" class="mono" fill="${p.text}">${formatNum(contribs.totalContributions)} contributions  •  ${contribs.currentStreak}d streak</text>

    <g transform="translate(28, 44)">
      ${cells || `<text x="0" y="54" font-size="13" fill="${p.textMuted}">Contribution calendar unavailable right now.</text>`}
      ${snakePath}
    </g>

    <g transform="translate(28, ${h - 24})">
      <text x="0" y="10" font-size="9.5" class="mono" fill="${p.textMuted}">Longest streak: ${contribs.longestStreak} days</text>
      <g transform="translate(${w - 180}, 0)">
        <text x="0" y="10" font-size="9" class="mono" fill="${p.textMuted}">Less</text>
        ${[0, 1, 2, 3, 4]
          .map((lvl, i) => `<rect x="${28 + i * 15}" y="0" width="11" height="11" rx="2" fill="${levelFill(lvl)}" stroke="${p.border}" stroke-width="0.4"/>`)
          .join('')}
        <text x="108" y="10" font-size="9" class="mono" fill="${p.textMuted}">More</text>
      </g>
    </g>
  `;
  return wrapSvg(w, h, p, 'heatmap', body, extraCss);
}

export function renderSocialSection(user: SectionUserData, opts: RenderOptions): string {
  const p = resolvePalette(opts.theme, opts.mode, opts.skin);
  const w = 900;
  const h = 92;
  const pills: Array<{ label: string; value: string; color: string }> = [
    { label: 'GITHUB', value: `@${user.username}`, color: p.accent },
  ];
  if (user.blog) pills.push({ label: 'WEB', value: user.blog.replace(/^https?:\/\//, ''), color: p.accentSecondary });
  if (user.twitter) pills.push({ label: 'X / TWITTER', value: `@${user.twitter.replace(/^@/, '')}`, color: '#38bdf8' });
  if (user.email) pills.push({ label: 'EMAIL', value: user.email, color: '#22c55e' });
  if (user.location && pills.length < 4) pills.push({ label: 'LOCATION', value: user.location, color: '#f59e0b' });
  if (user.company && pills.length < 4) pills.push({ label: 'ORG', value: user.company, color: '#f43f5e' });

  const count = Math.max(1, pills.length);
  const pillW = Math.floor((838 - (count - 1) * 14) / count);

  const body = `
    <g transform="translate(28, 22)">
      ${pills
        .map(
          (pill, i) => `
      <g transform="translate(${i * (pillW + 14)}, 0)">
        <rect width="${pillW}" height="46" rx="${Math.max(2, p.radius - 2)}" fill="${p.panelBg}" stroke="${p.border}" stroke-width="1.2"/>
        <rect x="0" y="0" width="4" height="46" rx="2" fill="${pill.color}"/>
        <text x="14" y="18" font-size="8.5" font-weight="700" class="mono" fill="${p.textMuted}">${escapeXml(pill.label)}</text>
        <text x="14" y="36" font-size="12" font-weight="700" fill="${p.text}">${escapeXml(truncate(pill.value, Math.max(12, Math.floor(pillW / 8.5))))}</text>
      </g>`
        )
        .join('')}
    </g>
  `;
  return wrapSvg(w, h, p, 'social', body);
}

export function renderSkinCardSection(user: SectionUserData, contribs: SectionContributionData, opts: RenderOptions): string {
  const p = resolvePalette(opts.theme, opts.mode, opts.skin);
  const w = 460;
  const h = 230;
  const initials = escapeXml((user.name || user.username).slice(0, 2).toUpperCase());
  const topLangs = user.languages.slice(0, 4);

  const body = `
    <rect x="20" y="20" width="54" height="54" rx="${Math.max(4, p.radius)}" fill="${p.accent}" opacity="0.2" stroke="${p.accent}" stroke-width="2"/>
    <text x="47" y="54" text-anchor="middle" font-size="20" font-weight="800" fill="${p.accent}">${initials}</text>

    <text x="88" y="42" font-size="19" font-weight="800" fill="${p.text}">${escapeXml(truncate(user.name || user.username, 22))}</text>
    <text x="88" y="61" font-size="11.5" class="mono" fill="${p.accent}">@${escapeXml(user.username)}</text>
    <text x="434" y="36" text-anchor="end" font-size="8.5" class="mono" fill="${p.textMuted}">${escapeXml(opts.skin.toUpperCase())}</text>

    <text x="20" y="96" font-size="11.5" fill="${p.textMuted}">${escapeXml(truncate(user.bio || 'Open-source developer on GitHub.', 62))}</text>

    <g transform="translate(20, 114)">
      ${[
        { l: 'STARS', v: formatNum(user.totalStars) },
        { l: 'CONTRIBS', v: formatNum(contribs.totalContributions) },
        { l: 'STREAK', v: `${contribs.currentStreak}d` },
        { l: 'REPOS', v: formatNum(user.publicRepos) },
      ]
        .map(
          (m, i) => `
      <g transform="translate(${i * 105}, 0)">
        <rect width="97" height="52" rx="${Math.max(2, p.radius - 2)}" fill="${p.panelBg}" stroke="${p.border}" stroke-width="1"/>
        <text x="48.5" y="24" text-anchor="middle" font-size="17" font-weight="800" fill="${p.text}">${m.v}</text>
        <text x="48.5" y="41" text-anchor="middle" font-size="8.5" class="mono" fill="${p.textMuted}">${m.l}</text>
      </g>`
        )
        .join('')}
    </g>

    <g transform="translate(20, 184)">
      ${topLangs
        .map(
          (l, i) => `
      <g transform="translate(${i * 105}, 0)">
        <circle cx="5" cy="8" r="4" fill="${sanitizeHex(l.color, p.accent)}"/>
        <text x="14" y="12" font-size="10" class="mono" fill="${p.text}">${escapeXml(truncate(l.name, 9))} ${l.pct}%</text>
      </g>`
        )
        .join('')}
    </g>

    <text x="20" y="216" font-size="8.5" class="mono" fill="${p.textMuted}">${escapeXml(skinBadgeText(p))}</text>
  `;
  return wrapSvg(w, h, p, 'skincard', body);
}

export function renderSkinWidgetSection(
  user: SectionUserData,
  contribs: SectionContributionData,
  opts: RenderOptions
): string {
  const span = Math.min(4, Math.max(1, Number(opts.span) || 2));
  const widthMap: Record<number, number> = { 1: 230, 2: 450, 3: 675, 4: 900 };
  const w = widthMap[span];
  const h = 180;
  const p = resolvePalette(opts.theme, opts.mode, opts.skin);
  const widget = opts.widget || 'github-stats';

  if (widget === 'commit-streak') {
    const body = `
      <text x="20" y="28" font-size="11" font-weight="700" class="mono" fill="${p.accent}">// STREAK</text>
      <text x="${w - 24}" y="28" text-anchor="end" font-size="9.5" class="mono" fill="${p.textMuted}">@${escapeXml(truncate(user.username, 14))}</text>
      ${
        span === 1
          ? `
        <text x="${w / 2}" y="86" text-anchor="middle" font-size="40" font-weight="800" fill="${p.accent}">${contribs.currentStreak}</text>
        <text x="${w / 2}" y="110" text-anchor="middle" font-size="10" class="mono" fill="${p.textMuted}">CURRENT STREAK</text>
        <text x="${w / 2}" y="142" text-anchor="middle" font-size="11" class="mono" fill="${p.text}">Best: ${contribs.longestStreak}d • ${formatNum(contribs.totalContributions)} total</text>`
          : `
        <g transform="translate(20, 52)">
          ${[
            { l: 'TOTAL CONTRIBS', v: formatNum(contribs.totalContributions), c: p.text },
            { l: 'CURRENT STREAK', v: `${contribs.currentStreak}d`, c: p.accent },
            { l: 'LONGEST STREAK', v: `${contribs.longestStreak}d`, c: p.accentSecondary },
          ]
            .map((item, i) => {
              const boxW = Math.floor((w - 64 - 24) / 3);
              return `
            <g transform="translate(${i * (boxW + 12)}, 0)">
              <rect width="${boxW}" height="96" rx="${Math.max(2, p.radius - 2)}" fill="${p.panelBg}" stroke="${p.border}" stroke-width="1"/>
              <text x="${boxW / 2}" y="46" text-anchor="middle" font-size="${span >= 3 ? 34 : 26}" font-weight="800" fill="${item.c}">${item.v}</text>
              <text x="${boxW / 2}" y="72" text-anchor="middle" font-size="9" class="mono" fill="${p.textMuted}">${item.l}</text>
            </g>`;
            })
            .join('')}
        </g>`
      }
    `;
    return wrapSvg(w, h, p, 'widget-streak', body);
  }

  if (widget === 'languages') {
    const langs = user.languages.slice(0, span === 1 ? 3 : 4);
    const barW = w - 135;
    const body = `
      <text x="20" y="28" font-size="11" font-weight="700" class="mono" fill="${p.accent}">// LANGUAGES</text>
      <text x="${w - 24}" y="28" text-anchor="end" font-size="9.5" class="mono" fill="${p.textMuted}">@${escapeXml(truncate(user.username, 14))}</text>
      <g transform="translate(20, 48)">
        ${
          langs.length > 0
            ? langs
                .map((l, i) => {
                  const fw = Math.max(4, Math.round((l.pct / 100) * Math.max(50, barW)));
                  return `
                <g transform="translate(0, ${i * 28})">
                  <text x="0" y="12" font-size="11" font-weight="600" fill="${p.text}">${escapeXml(truncate(l.name, span === 1 ? 10 : 16))}</text>
                  <text x="${w - 46}" y="12" text-anchor="end" font-size="10" class="mono" fill="${p.textMuted}">${l.pct}%</text>
                  ${
                    span === 1
                      ? `<rect x="0" y="18" width="${w - 46}" height="6" rx="2" fill="${p.bgSecondary}"/><rect x="0" y="18" width="${Math.max(4, Math.round((l.pct / 100) * (w - 46)))}" height="6" rx="2" fill="${sanitizeHex(l.color, p.accent)}" class="bar-fill"/>`
                      : `<rect x="92" y="4" width="${Math.max(50, barW - 40)}" height="10" rx="3" fill="${p.bgSecondary}"/><rect x="92" y="4" width="${Math.max(4, Math.round((l.pct / 100) * Math.max(50, barW - 40)))}" height="10" rx="3" fill="${sanitizeHex(l.color, p.accent)}" class="bar-fill"/>`
                  }
                </g>`;
                })
                .join('')
            : `<text x="0" y="42" font-size="11" fill="${p.textMuted}">No language data.</text>`
        }
      </g>
    `;
    return wrapSvg(w, h, p, 'widget-lang', body);
  }

  // github-stats widget
  const statsItems =
    span === 1
      ? [
          { l: 'STARS', v: formatNum(user.totalStars) },
          { l: 'REPOS', v: formatNum(user.publicRepos) },
          { l: 'FOLLOWERS', v: formatNum(user.followers) },
        ]
      : [
          { l: 'STARS', v: formatNum(user.totalStars) },
          { l: 'FORKS', v: formatNum(user.totalForks) },
          { l: 'REPOS', v: formatNum(user.publicRepos) },
          { l: 'FOLLOWERS', v: formatNum(user.followers) },
        ];

  const cols = span === 1 ? 1 : span === 2 ? 2 : 4;
  const rows = Math.ceil(statsItems.length / cols);
  const boxW = Math.floor((w - 46 - (cols - 1) * 10) / cols);
  const boxH = Math.floor((112 - (rows - 1) * 10) / rows);

  const body = `
    <text x="20" y="28" font-size="11" font-weight="700" class="mono" fill="${p.accent}">// GITHUB_STATS</text>
    <text x="${w - 24}" y="28" text-anchor="end" font-size="9.5" class="mono" fill="${p.textMuted}">@${escapeXml(truncate(user.username, 14))}</text>
    <g transform="translate(20, 44)">
      ${statsItems
        .map((it, i) => {
          const c = i % cols;
          const r = Math.floor(i / cols);
          return `
        <g transform="translate(${c * (boxW + 10)}, ${r * (boxH + 10)})">
          <rect width="${boxW}" height="${boxH}" rx="${Math.max(2, p.radius - 2)}" fill="${p.panelBg}" stroke="${p.border}" stroke-width="1"/>
          <text x="12" y="${boxH > 60 ? 32 : 20}" font-size="8.5" class="mono" fill="${p.textMuted}">${it.l}</text>
          <text x="12" y="${boxH > 60 ? 64 : 40}" font-size="${boxH > 60 ? 24 : 18}" font-weight="800" fill="${p.text}">${it.v}</text>
        </g>`;
        })
        .join('')}
    </g>
  `;
  return wrapSvg(w, h, p, 'widget-stats', body);
}

export function renderRepoHeroSection(repo: SectionRepoDetails, opts: RenderOptions): string {
  const p = resolvePalette(opts.theme, opts.mode, opts.skin);
  const w = 900;
  const h = 232;
  const primaryLang = repo.languages[0]?.name || 'Code';
  const topics = repo.topics.slice(0, 4);

  const body = `
    <rect x="28" y="24" width="150" height="22" rx="4" fill="${p.accent}" opacity="0.16" stroke="${p.accent}" stroke-width="1"/>
    <text x="103" y="39" text-anchor="middle" font-size="9.5" font-weight="700" class="mono" fill="${p.accent}">${escapeXml(skinBadgeText(p))}</text>
    <text x="862" y="39" text-anchor="end" font-size="10" class="mono" fill="${p.textMuted}">${escapeXml(repo.license || 'OPEN SOURCE')} • ${escapeXml(repo.defaultBranch)}</text>

    <g class="fade-1">
      <text x="28" y="90" font-size="30" font-weight="800" fill="${p.text}">${escapeXml(truncate(repo.owner, 22))}/<tspan fill="${p.accent}">${escapeXml(truncate(repo.repo, 24))}</tspan></text>
      <text x="28" y="122" font-size="14" fill="${p.textMuted}">${escapeXml(truncate(repo.description || 'Repository overview generated live from GitHub metadata.', 88))}</text>
    </g>

    <g transform="translate(28, 146)" class="fade-2">
      ${topics
        .map(
          (t, i) => `
      <g transform="translate(${i * 126}, 0)">
        <rect width="118" height="22" rx="4" fill="${p.panelBg}" stroke="${p.border}" stroke-width="1"/>
        <text x="59" y="14.5" text-anchor="middle" font-size="9.5" class="mono" fill="${p.accentSecondary}">${escapeXml(truncate(t, 14))}</text>
      </g>`
        )
        .join('')}
    </g>

    <line x1="28" y1="184" x2="862" y2="184" stroke="${p.border}" stroke-width="1" opacity="0.6"/>
    <g transform="translate(28, 208)" class="fade-3">
      <text x="0" y="0" font-size="11" class="mono" fill="${p.text}">★ ${formatNum(repo.stars)} stars   ⑂ ${formatNum(repo.forks)} forks   ◉ ${formatNum(repo.openIssues)} issues</text>
      <text x="834" y="0" text-anchor="end" font-size="11" class="mono" fill="${p.accent}">${escapeXml(primaryLang)}</text>
    </g>
  `;
  return wrapSvg(w, h, p, 'repoh', body);
}

export function deriveInstallCommand(repo: SectionRepoDetails): { label: string; cmd: string; clone: string } {
  const files = repo.topFiles.map((f) => f.toLowerCase());
  const clone = `git clone https://github.com/${repo.owner}/${repo.repo}.git`;
  if (files.includes('cargo.toml')) return { label: 'CARGO', cmd: `cargo install ${repo.repo}`, clone };
  if (files.includes('go.mod')) return { label: 'GO', cmd: `go install github.com/${repo.owner}/${repo.repo}@latest`, clone };
  if (files.includes('pyproject.toml') || files.includes('requirements.txt')) {
    return { label: 'PIP', cmd: `pip install git+https://github.com/${repo.owner}/${repo.repo}.git`, clone };
  }
  if (files.includes('package.json')) return { label: 'NPM', cmd: `npm install ${repo.repo}`, clone };
  return { label: 'CLONE', cmd: `${clone} && cd ${repo.repo}`, clone };
}

export function renderRepoInstallSection(repo: SectionRepoDetails, opts: RenderOptions): string {
  const p = resolvePalette(opts.theme, opts.mode, opts.skin);
  const w = 900;
  const h = 136;
  const install = deriveInstallCommand(repo);

  const body = `
    <text x="28" y="30" font-size="11" font-weight="700" class="mono" fill="${p.accent}">// QUICK_INSTALL  •  ${escapeXml(install.label)}</text>
    <text x="862" y="30" text-anchor="end" font-size="9.5" class="mono" fill="${p.textMuted}">${escapeXml(repo.fullName)}</text>

    <rect x="28" y="44" width="834" height="36" rx="${Math.max(2, p.radius - 2)}" fill="${p.panelBg}" stroke="${p.border}" stroke-width="1.2"/>
    <text x="44" y="67" font-size="13" class="mono" fill="${p.accent}">$</text>
    <text x="64" y="67" font-size="13" class="mono" fill="${p.text}">${escapeXml(truncate(install.cmd, 82))}</text>

    <rect x="28" y="90" width="834" height="30" rx="${Math.max(2, p.radius - 2)}" fill="${p.bgSecondary}" stroke="${p.border}" stroke-width="0.8" opacity="0.9"/>
    <text x="44" y="109" font-size="11" class="mono" fill="${p.textMuted}">$ ${escapeXml(truncate(install.clone, 88))}</text>
  `;
  return wrapSvg(w, h, p, 'repoinst', body);
}

export function renderRepoFeatSection(repo: SectionRepoDetails, opts: RenderOptions): string {
  const p = resolvePalette(opts.theme, opts.mode, opts.skin);
  const idx = Math.min(3, Math.max(0, Number(opts.index) || 0));
  const w = 440;
  const h = 152;

  const derivedFeatures: Array<{ tag: string; title: string; desc: string }> = [
    {
      tag: '01 / CORE',
      title: repo.readmeHeadings[0] || `${repo.languages[0]?.name || 'Modular'} Engine`,
      desc: repo.description || `Powered by ${repo.languages.slice(0, 2).map((l) => l.name).join(' & ') || 'clean code'}.`,
    },
    {
      tag: '02 / STACK',
      title: repo.readmeHeadings[1] || 'Multi-Language Stack',
      desc:
        repo.languages.length > 0
          ? repo.languages.slice(0, 3).map((l) => `${l.name} (${l.pct}%)`).join(' · ')
          : 'Structured for fast local builds and clean contributions.',
    },
    {
      tag: '03 / MODULES',
      title: repo.readmeHeadings[2] || 'Clear Layout',
      desc:
        repo.topDirs.length > 0
          ? `Top directories: ${repo.topDirs.slice(0, 4).join(', ')}`
          : `Maintained on branch ${repo.defaultBranch}.`,
    },
    {
      tag: '04 / COMMUNITY',
      title: repo.readmeHeadings[3] || 'Open Source Ready',
      desc: `${formatNum(repo.stars)} stars · ${formatNum(repo.forks)} forks · License: ${repo.license || 'See repo'}`,
    },
  ];

  const feat = derivedFeatures[idx];
  const body = `
    <rect x="20" y="20" width="98" height="20" rx="3" fill="${p.accent}" opacity="0.16" stroke="${p.accent}" stroke-width="0.8"/>
    <text x="69" y="34" text-anchor="middle" font-size="9" font-weight="700" class="mono" fill="${p.accent}">${escapeXml(feat.tag)}</text>
    <text x="414" y="34" text-anchor="end" font-size="9" class="mono" fill="${p.textMuted}">${escapeXml(truncate(repo.repo, 18))}</text>

    <text x="20" y="72" font-size="18" font-weight="800" fill="${p.text}">${escapeXml(truncate(feat.title, 30))}</text>
    <text x="20" y="100" font-size="12" fill="${p.textMuted}">${escapeXml(truncate(feat.desc, 58))}</text>
    <text x="20" y="118" font-size="11" fill="${p.textMuted}">${feat.desc.length > 58 ? escapeXml(truncate(feat.desc.slice(58), 58)) : ''}</text>

    <line x1="20" y1="132" x2="414" y2="132" stroke="${p.border}" stroke-width="1" opacity="0.5"/>
    <text x="20" y="143" font-size="8.5" class="mono" fill="${p.accentSecondary}">${escapeXml(opts.skin.toUpperCase())} • FEAT #${idx + 1}</text>
  `;
  return wrapSvg(w, h, p, `repof-${idx}`, body);
}

export function renderRepoArchSection(repo: SectionRepoDetails, opts: RenderOptions): string {
  const p = resolvePalette(opts.theme, opts.mode, opts.skin);
  const w = 900;
  const h = 230;
  const dirs = repo.topDirs.slice(0, 5);
  const nodes = dirs.length > 0 ? dirs : repo.languages.slice(0, 4).map((l) => l.name);
  const safeNodes = nodes.length > 0 ? nodes : ['src', 'config', 'docs', 'tests'];
  const count = safeNodes.length;
  const spacing = Math.min(185, Math.floor(800 / Math.max(1, count)));
  const startX = Math.floor((w - count * spacing) / 2) + 8;

  const body = `
    <text x="28" y="32" font-size="12" font-weight="700" class="mono" fill="${p.accent}">// ARCHITECTURE_MAP  •  ${escapeXml(repo.fullName)}</text>
    <text x="862" y="32" text-anchor="end" font-size="10" class="mono" fill="${p.textMuted}">${count} MODULES DETECTED</text>

    <!-- Root Node -->
    <g transform="translate(335, 52)">
      <rect width="230" height="46" rx="${Math.max(2, p.radius - 2)}" fill="${p.panelBg}" stroke="${p.accent}" stroke-width="2"/>
      <text x="115" y="21" text-anchor="middle" font-size="13" font-weight="800" fill="${p.text}">${escapeXml(truncate(repo.repo, 22))}</text>
      <text x="115" y="37" text-anchor="middle" font-size="9" class="mono" fill="${p.accent}">${escapeXml(repo.defaultBranch)} branch</text>
    </g>

    <!-- Animated connectors -->
    ${safeNodes
      .map((_, i) => {
        const cx = startX + i * spacing + Math.floor((spacing - 18) / 2);
        return `<path d="M 450 98 C 450 124, ${cx} 118, ${cx} 146" fill="none" stroke="${p.accent}" stroke-width="1.5" opacity="0.7" class="dash-flow"/>`;
      })
      .join('')}

    <!-- Module Nodes -->
    ${safeNodes
      .map((node, i) => {
        const nx = startX + i * spacing;
        const nw = spacing - 18;
        return `
      <g transform="translate(${nx}, 146)" class="fade-${(i % 3) + 1}">
        <rect width="${nw}" height="52" rx="${Math.max(2, p.radius - 2)}" fill="${p.panelBg}" stroke="${p.border}" stroke-width="1.3"/>
        <text x="${nw / 2}" y="24" text-anchor="middle" font-size="12" font-weight="700" class="mono" fill="${p.text}">${escapeXml(truncate(node, 14))}</text>
        <text x="${nw / 2}" y="41" text-anchor="middle" font-size="9" class="mono" fill="${p.textMuted}">module.${i + 1}</text>
      </g>`;
      })
      .join('')}

    <text x="450" y="216" text-anchor="middle" font-size="8.5" class="mono" fill="${p.textMuted}">Derived live from GitHub repository tree • ${escapeXml(skinBadgeText(p))}</text>
  `;
  return wrapSvg(w, h, p, 'repoarch', body);
}

export function renderPortraitSection(user: SectionUserData, contribs: SectionContributionData, opts: RenderOptions): string {
  const p = resolvePalette(opts.theme, opts.mode, opts.skin);
  const w = 420;
  const h = 420;
  const initials = escapeXml((user.name || user.username).slice(0, 2).toUpperCase());
  const { rank } = computeGitRank(user, contribs);

  const body = `
    <circle cx="210" cy="148" r="76" fill="${p.accent}" opacity="0.16" class="aura-orb"/>
    <circle cx="210" cy="148" r="62" fill="${p.panelBg}" stroke="${p.accent}" stroke-width="2.5"/>
    <text x="210" y="166" text-anchor="middle" font-size="44" font-weight="800" fill="${p.accent}">${initials}</text>
    <rect x="172" y="198" width="76" height="22" rx="11" fill="${p.accentSecondary}"/>
    <text x="210" y="213" text-anchor="middle" font-size="10" font-weight="800" class="mono" fill="#0b1020">RANK ${rank}</text>

    <text x="210" y="256" text-anchor="middle" font-size="24" font-weight="800" fill="${p.text}">${escapeXml(truncate(user.name || user.username, 20))}</text>
    <text x="210" y="278" text-anchor="middle" font-size="13" class="mono" fill="${p.accent}">@${escapeXml(user.username)}</text>
    <text x="210" y="306" text-anchor="middle" font-size="11.5" fill="${p.textMuted}">${escapeXml(truncate(user.bio || 'Shipping open-source code.', 44))}</text>

    <g transform="translate(28, 332)">
      ${[
        { l: 'STARS', v: formatNum(user.totalStars) },
        { l: 'REPOS', v: formatNum(user.publicRepos) },
        { l: 'STREAK', v: `${contribs.currentStreak}d` },
      ]
        .map(
          (m, i) => `
        <g transform="translate(${i * 124}, 0)">
          <rect width="112" height="58" rx="${Math.max(4, Math.min(14, p.radius))}" fill="${p.panelBg}" stroke="${p.border}" stroke-width="1"/>
          <text x="56" y="28" text-anchor="middle" font-size="19" font-weight="800" fill="${p.text}">${m.v}</text>
          <text x="56" y="46" text-anchor="middle" font-size="8.5" class="mono" fill="${p.textMuted}">${m.l}</text>
        </g>`
        )
        .join('')}
    </g>
    <text x="210" y="405" text-anchor="middle" font-size="8.5" class="mono" fill="${p.textMuted}">${escapeXml(skinBadgeText(p))}</text>
  `;
  return wrapSvg(w, h, p, 'portrait', body);
}

export function renderAboutSection(user: SectionUserData, opts: RenderOptions): string {
  const p = resolvePalette(opts.theme, opts.mode, opts.skin);
  const w = 900;
  const h = 188;
  const bio = user.bio || `Software developer focused on ${user.languages.slice(0, 3).map((l) => l.name).join(', ') || 'modern open-source engineering'}.`;
  const line1 = escapeXml(truncate(bio, 84));
  const line2 = bio.length > 84 ? escapeXml(truncate(bio.slice(84), 84)) : '';
  const chips = [
    user.location ? `Location: ${user.location}` : '',
    user.company ? `Org: ${user.company}` : '',
    user.languages[0] ? `Primary: ${user.languages[0].name}` : '',
    `Repos: ${formatNum(user.publicRepos)}`,
  ].filter(Boolean);

  const body = `
    <text x="28" y="34" font-size="11.5" font-weight="700" class="mono" fill="${p.accent}">// ABOUT_ME  •  @${escapeXml(user.username)}</text>
    <text x="862" y="34" text-anchor="end" font-size="9.5" class="mono" fill="${p.textMuted}">${escapeXml(skinBadgeText(p))}</text>
    <text x="28" y="72" font-size="22" font-weight="800" fill="${p.text}">Hi, I&apos;m ${escapeXml(truncate(user.name || user.username, 28))}.</text>
    <text x="28" y="102" font-size="13.5" fill="${p.textMuted}">${line1}</text>
    ${line2 ? `<text x="28" y="122" font-size="13.5" fill="${p.textMuted}">${line2}</text>` : ''}
    <g transform="translate(28, 140)">
      ${chips
        .slice(0, 4)
        .map(
          (c, i) => `
        <g transform="translate(${i * 212}, 0)">
          <rect width="200" height="28" rx="14" fill="${p.panelBg}" stroke="${p.border}" stroke-width="1"/>
          <text x="100" y="18" text-anchor="middle" font-size="10.5" class="mono" fill="${p.text}">${escapeXml(truncate(c, 24))}</text>
        </g>`
        )
        .join('')}
    </g>
  `;
  return wrapSvg(w, h, p, 'about', body);
}

export function renderWordmarkSection(user: SectionUserData, opts: RenderOptions): string {
  const p = resolvePalette(opts.theme, opts.mode, opts.skin);
  const w = 900;
  const h = 148;
  const label = escapeXml(truncate((user.name || user.username).toUpperCase(), 22));
  const styleFx =
    opts.style === 'spotlight'
      ? `<rect x="-120" y="0" width="90" height="${h}" fill="${p.highlight}" opacity="0.22" transform="skewX(-18)" class="sweep-beam"/>`
      : opts.style === 'space-shooter'
      ? `<line x1="28" y1="118" x2="862" y2="118" stroke="${p.accent}" stroke-width="2" class="dash-flow"/>`
      : '';

  const body = `
    ${styleFx}
    <text x="450" y="84" text-anchor="middle" font-size="56" font-weight="900" letter-spacing="4" fill="url(#wordmark-accent)" class="fade-1">${label}</text>
    <text x="450" y="114" text-anchor="middle" font-size="12" class="mono" fill="${p.textMuted}">@${escapeXml(user.username)}  •  ${escapeXml(user.languages.slice(0, 3).map((l) => l.name).join(' / ') || 'OPEN SOURCE')}</text>
  `;
  return wrapSvg(w, h, p, 'wordmark', body);
}

export function renderSystemScanSection(user: SectionUserData, contribs: SectionContributionData, opts: RenderOptions): string {
  const p = resolvePalette(opts.theme, opts.mode, opts.skin);
  const w = 900;
  const h = 210;
  const { rank, score } = computeGitRank(user, contribs);
  const rows = [
    { k: 'SYS.USER', v: `@${user.username}` },
    { k: 'SYS.RANK', v: `${rank} (${score} PTS)` },
    { k: 'SYS.STACK', v: user.languages.slice(0, 3).map((l) => l.name).join(', ') || 'Polyglot' },
    { k: 'SYS.COMMITS', v: `${formatNum(contribs.totalContributions)} / 365D` },
    { k: 'SYS.STREAK', v: `${contribs.currentStreak}d active · ${contribs.longestStreak}d peak` },
    { k: 'SYS.IMPACT', v: `${formatNum(user.totalStars)} stars · ${formatNum(user.totalForks)} forks` },
  ];

  const towers = [0.42, 0.78, 0.56, 0.92, 0.68, 0.84, 0.5, 0.96];
  const body = `
    <text x="28" y="34" font-size="11.5" font-weight="700" class="mono" fill="${p.accent}">// SYSTEM_SCAN  •  STATUS: ONLINE</text>
    <text x="862" y="34" text-anchor="end" font-size="9.5" class="mono" fill="${p.textMuted}">${escapeXml(skinBadgeText(p))}</text>

    <g transform="translate(28, 52)">
      ${rows
        .map(
          (r, i) => `
        <g transform="translate(0, ${i * 23})">
          <text x="0" y="13" font-size="11" font-weight="700" class="mono" fill="${p.accentSecondary}">${r.k}</text>
          <text x="128" y="13" font-size="11.5" class="mono" fill="${p.text}">${escapeXml(truncate(r.v, 46))}</text>
        </g>`
        )
        .join('')}
    </g>

    <g transform="translate(612, 54)">
      <rect width="250" height="126" rx="${Math.max(4, Math.min(14, p.radius))}" fill="${p.panelBg}" stroke="${p.border}" stroke-width="1"/>
      <text x="14" y="20" font-size="9" class="mono" fill="${p.textMuted}">SIGNAL_${opts.style.toUpperCase()}</text>
      ${towers
        .map((t, i) => {
          const bh = Math.round(t * 74);
          return `<rect x="${18 + i * 27}" y="${112 - bh}" width="16" height="${bh}" rx="3" fill="${i % 2 === 0 ? p.accent : p.accentSecondary}" opacity="0.85" class="tower" style="animation-delay:${(i * 0.18).toFixed(2)}s"/>`;
        })
        .join('')}
    </g>
  `;
  return wrapSvg(w, h, p, 'sysscan', body);
}

export function renderTrophySection(user: SectionUserData, contribs: SectionContributionData, opts: RenderOptions): string {
  const p = resolvePalette(opts.theme, opts.mode, opts.skin);
  const w = 900;
  const h = 178;
  const trophies = [
    { title: 'STARS', tier: user.totalStars >= 1000 ? 'S' : user.totalStars >= 200 ? 'A' : user.totalStars >= 50 ? 'B' : 'C', val: formatNum(user.totalStars), color: '#f59e0b' },
    { title: 'COMMITS', tier: contribs.totalContributions >= 1000 ? 'S' : contribs.totalContributions >= 300 ? 'A' : contribs.totalContributions >= 80 ? 'B' : 'C', val: formatNum(contribs.totalContributions), color: '#22c55e' },
    { title: 'STREAK', tier: contribs.longestStreak >= 100 ? 'S' : contribs.longestStreak >= 30 ? 'A' : contribs.longestStreak >= 10 ? 'B' : 'C', val: `${contribs.longestStreak}d`, color: '#38bdf8' },
    { title: 'REPOS', tier: user.publicRepos >= 80 ? 'S' : user.publicRepos >= 30 ? 'A' : user.publicRepos >= 10 ? 'B' : 'C', val: formatNum(user.publicRepos), color: '#a855f7' },
    { title: 'FOLLOWERS', tier: user.followers >= 1000 ? 'S' : user.followers >= 150 ? 'A' : user.followers >= 30 ? 'B' : 'C', val: formatNum(user.followers), color: '#ec4899' },
  ];

  const body = `
    <text x="28" y="32" font-size="11.5" font-weight="700" class="mono" fill="${p.accent}">// TROPHY_CASE  •  @${escapeXml(user.username)}</text>
    <g transform="translate(28, 48)">
      ${trophies
        .map(
          (t, i) => `
        <g transform="translate(${i * 169}, 0)" class="fade-${(i % 3) + 1}">
          <rect width="157" height="106" rx="${Math.max(4, Math.min(16, p.radius))}" fill="${p.panelBg}" stroke="${p.border}" stroke-width="1.2"/>
          <circle cx="78.5" cy="40" r="21" fill="${t.color}" opacity="0.18" stroke="${t.color}" stroke-width="2"/>
          <text x="78.5" y="47" text-anchor="middle" font-size="18" font-weight="900" fill="${t.color}">${t.tier}</text>
          <text x="78.5" y="78" text-anchor="middle" font-size="10" font-weight="700" class="mono" fill="${p.text}">${t.title}</text>
          <text x="78.5" y="95" text-anchor="middle" font-size="11" class="mono" fill="${p.textMuted}">${t.val}</text>
        </g>`
        )
        .join('')}
    </g>
  `;
  return wrapSvg(w, h, p, 'trophy', body);
}

export function renderQuoteSection(user: SectionUserData, opts: RenderOptions): string {
  const p = resolvePalette(opts.theme, opts.mode, opts.skin);
  const w = 900;
  const h = 132;
  const quotes = [
    'Simplicity is prerequisite for reliability.',
    'Make it work, make it right, make it fast.',
    'First, solve the problem. Then, write the code.',
    'Programs must be written for people to read.',
    'Small, shipped iterations beat perfect plans.',
  ];
  const hash = user.username.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const quote = quotes[hash % quotes.length];

  const body = `
    <text x="48" y="62" font-size="22" font-weight="700" fill="${p.text}">&ldquo;${escapeXml(quote)}&rdquo;</text>
    <text x="48" y="94" font-size="12" class="mono" fill="${p.accent}">— curated for @${escapeXml(user.username)}  •  ${escapeXml(skinBadgeText(p))}</text>
  `;
  return wrapSvg(w, h, p, 'quote', body);
}

export function renderRateLimitSvg(theme = 'default', mode: SvgMode = 'dark', skin: SkinId = 'liquid-glass'): string {
  const p = resolvePalette(theme, mode, skin);
  return wrapSvg(
    420,
    96,
    p,
    'rl',
    `<text x="210" y="42" text-anchor="middle" font-size="14" font-weight="700" fill="${p.text}">Rate limit reached</text>
     <text x="210" y="66" text-anchor="middle" font-size="10" class="mono" fill="${p.textMuted}">GitHub data temporarily unavailable — try again shortly.</text>`
  );
}

export function renderErrorSvg(message: string, theme = 'default', mode: SvgMode = 'dark', skin: SkinId = 'liquid-glass'): string {
  if (/rate limit|403|429/i.test(message)) {
    return renderRateLimitSvg(theme, mode, skin);
  }
  const p = resolvePalette(theme, mode, skin);
  return wrapSvg(
    460,
    104,
    p,
    'err',
    `<text x="230" y="46" text-anchor="middle" font-size="13.5" font-weight="700" fill="${p.text}">${escapeXml(truncate(message, 52))}</text>
     <text x="230" y="70" text-anchor="middle" font-size="10" class="mono" fill="${p.textMuted}">Check username/repo or try again shortly.</text>`
  );
}
