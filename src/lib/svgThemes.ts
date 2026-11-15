export interface SvgThemeColors {
  bg: string;
  bgSecondary: string;
  border: string;
  text: string;
  textMuted: string;
  accent: string;
  accentSecondary: string;
}

export const SVG_THEMES: Record<string, SvgThemeColors> = {
  default: {
    bg: '#0d1117', bgSecondary: '#161b22', border: '#30363d',
    text: '#f0f6fc', textMuted: '#8b949e', accent: '#38bdf8', accentSecondary: '#818cf8',
  },
  dark: {
    bg: '#0d1117', bgSecondary: '#161b22', border: '#30363d',
    text: '#f0f6fc', textMuted: '#8b949e', accent: '#58a6ff', accentSecondary: '#bc8cff',
  },
  dracula: {
    bg: '#282a36', bgSecondary: '#44475a', border: '#6272a4',
    text: '#f8f8f2', textMuted: '#6272a4', accent: '#bd93f9', accentSecondary: '#ff79c6',
  },
  tokyoNight: {
    bg: '#1a1b26', bgSecondary: '#24283b', border: '#414868',
    text: '#c0caf5', textMuted: '#565f89', accent: '#7dcfff', accentSecondary: '#bb9af7',
  },
  cyberpunk: {
    bg: '#080711', bgSecondary: '#1d1838', border: '#ff007f',
    text: '#00ffff', textMuted: '#ff007f', accent: '#00ffff', accentSecondary: '#ff007f',
  },
  nord: {
    bg: '#2e3440', bgSecondary: '#3b4252', border: '#4c566a',
    text: '#eceff4', textMuted: '#4c566a', accent: '#88c0d0', accentSecondary: '#b48ead',
  },
  synthwave: {
    bg: '#1a103c', bgSecondary: '#321b6d', border: '#e34285',
    text: '#f92aad', textMuted: '#68fff4', accent: '#68fff4', accentSecondary: '#f92aad',
  },
  catppuccin: {
    bg: '#1e1e2e', bgSecondary: '#313244', border: '#45475a',
    text: '#cdd6f4', textMuted: '#6c7086', accent: '#89dceb', accentSecondary: '#cba6f7',
  },
  green: {
    bg: '#0d1117', bgSecondary: '#0e4429', border: '#238636',
    text: '#f0f6fc', textMuted: '#8b949e', accent: '#3fb950', accentSecondary: '#56d364',
  },
  orange: {
    bg: '#1c1018', bgSecondary: '#331c29', border: '#f97316',
    text: '#ffd6e7', textMuted: '#ff9e64', accent: '#f97316', accentSecondary: '#fbbf24',
  },
  gruvbox: {
    bg: '#282828', bgSecondary: '#3c3836', border: '#504945',
    text: '#ebdbb2', textMuted: '#928374', accent: '#fabd2f', accentSecondary: '#b8bb26',
  },
  solarizedDark: {
    bg: '#002b36', bgSecondary: '#073642', border: '#586e75',
    text: '#fdf6e3', textMuted: '#657b83', accent: '#268bd2', accentSecondary: '#2aa198',
  },
  solarizedLight: {
    bg: '#fdf6e3', bgSecondary: '#eee8d5', border: '#93a1a1',
    text: '#073642', textMuted: '#839496', accent: '#268bd2', accentSecondary: '#2aa198',
  },
  monokai: {
    bg: '#272822', bgSecondary: '#3e3d32', border: '#75715e',
    text: '#f8f8f2', textMuted: '#75715e', accent: '#a6e22e', accentSecondary: '#66d9ef',
  },
  oneDark: {
    bg: '#282c34', bgSecondary: '#2c313c', border: '#3e4451',
    text: '#abb2bf', textMuted: '#5c6370', accent: '#61afef', accentSecondary: '#c678dd',
  },
  rosePine: {
    bg: '#191724', bgSecondary: '#1f1d2e', border: '#26233a',
    text: '#e0def4', textMuted: '#6e6a86', accent: '#9ccfd8', accentSecondary: '#c4a7e7',
  },
  githubLight: {
    bg: '#ffffff', bgSecondary: '#f6f8fa', border: '#d0d7de',
    text: '#1f2328', textMuted: '#656d76', accent: '#0969da', accentSecondary: '#8250df',
  },
  githubDark: {
    bg: '#0d1117', bgSecondary: '#161b22', border: '#30363d',
    text: '#e6edf3', textMuted: '#8b949e', accent: '#58a6ff', accentSecondary: '#bc8cff',
  },
  material: {
    bg: '#263238', bgSecondary: '#37474f', border: '#546e7a',
    text: '#eceff1', textMuted: '#78909c', accent: '#80cbc4', accentSecondary: '#ffcb6b',
  },
  matrix: {
    bg: '#0a0a0a', bgSecondary: '#0d1a0d', border: '#1a3a1a',
    text: '#00ff41', textMuted: '#008f11', accent: '#00ff41', accentSecondary: '#00cc33',
  },
  ocean: {
    bg: '#1b2838', bgSecondary: '#243447', border: '#2e4057',
    text: '#c0d0e0', textMuted: '#6b8599', accent: '#00b4d8', accentSecondary: '#48cae4',
  },
  cherry: {
    bg: '#1a1016', bgSecondary: '#2a1a24', border: '#4a2040',
    text: '#f2d0e0', textMuted: '#a06080', accent: '#ff6b9d', accentSecondary: '#c44dff',
  },
  everforest: {
    bg: '#2d353b', bgSecondary: '#343f44', border: '#475258',
    text: '#d3c6aa', textMuted: '#859289', accent: '#a7c080', accentSecondary: '#dbbc7f',
  },
  kanagawa: {
    bg: '#1f1f28', bgSecondary: '#2a2a37', border: '#363646',
    text: '#dcd7ba', textMuted: '#727169', accent: '#7fb4ca', accentSecondary: '#c8a0f3',
  },
  githubGreen: {
    bg: '#0d1117', bgSecondary: '#0e4429', border: '#238636',
    text: '#f0f6fc', textMuted: '#8b949e', accent: '#3fb950', accentSecondary: '#56d364',
  },
};

export function getSvgTheme(theme: string): SvgThemeColors {
  return SVG_THEMES[theme] || SVG_THEMES.default;
}

export const LANG_COLORS: Record<string, string> = {
  JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5', Java: '#b07219',
  'C++': '#f34b7d', C: '#555555', Go: '#00ADD8', Rust: '#dea584', Ruby: '#701516',
  PHP: '#4F5D95', Swift: '#F05138', Kotlin: '#A97BFF', Dart: '#00B4AB',
  HTML: '#e34c26', CSS: '#563d7c', Shell: '#89e051', Vue: '#41b883',
  Svelte: '#ff3e00', React: '#61dafb', 'Jupyter Notebook': '#DA5B0B',
  Markdown: '#083fa1', Dockerfile: '#384d54', Lua: '#000080',
};
