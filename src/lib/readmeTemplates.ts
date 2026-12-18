export type TemplateCard = 'profile' | 'stats' | 'streak' | 'languages' | 'contribution' | 'waka';

export type DynamicSectionId =
  | 'hero'
  | 'stats'
  | 'stack'
  | 'projects'
  | 'highlights'
  | 'heatmap'
  | 'social'
  | 'skin-hero'
  | 'skin-card'
  | 'skin-widget'
  | 'portrait'
  | 'about'
  | 'wordmark'
  | 'system-scan'
  | 'trophy'
  | 'quote';

export type DesignSkinId =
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

export type DesignStyleId =
  | 'aura'
  | 'snake'
  | 'terminal'
  | 'minimal'
  | 'pulse'
  | 'space-shooter'
  | 'jet'
  | '3d-skyline'
  | 'cyber-grid'
  | 'spotlight';

export type DisplayMode = 'dark' | 'light' | 'dual';

export interface SkinOption {
  id: DesignSkinId;
  label: string;
  icon: string;
  description: string;
}

export interface StyleOption {
  id: DesignStyleId;
  label: string;
  description: string;
}

export const DESIGN_SKINS: SkinOption[] = [
  { id: 'liquid-glass', label: 'Liquid Glass', icon: '🫧', description: 'Frosted Apple glass & soft glow' },
  { id: 'blueprint-cad', label: 'Blueprint CAD', icon: '📐', description: 'Drafting grid & crosshairs' },
  { id: 'crt-tui', label: 'CRT Terminal', icon: '🖥️', description: 'Scanlines & phosphor chrome' },
  { id: 'pcb', label: 'PCB Circuit', icon: '🔌', description: 'Copper traces & IC vias' },
  { id: 'zine', label: 'Risograph Zine', icon: '📰', description: 'Halftone dots & ink overprint' },
  { id: 'pixel-rpg', label: 'Pixel RPG', icon: '👾', description: '16-bit HUD, HP/XP & quests' },
  { id: 'swiss-bauhaus', label: 'Swiss Bauhaus', icon: '🟥', description: 'Geometric blocks & bold grid' },
  { id: 'macos-aqua', label: 'macOS Aqua', icon: '🪟', description: 'Desktop window & traffic lights' },
  { id: 'boarding-pass', label: 'Boarding Pass', icon: '🎫', description: 'Ticket notches & gate barcode' },
  { id: 'tactile-synth', label: 'Tactile Synth', icon: '🎛️', description: 'Hardware dials & LED meters' },
  { id: 'seal-monograph', label: 'Monograph', icon: '📜', description: 'Fine rules & wax-seal emblem' },
  { id: 'holo-foil', label: 'Holo Foil', icon: '✨', description: 'Iridescent collector shimmer' },
];

export const DESIGN_STYLES: StyleOption[] = [
  { id: 'aura', label: 'Aura', description: 'Ambient radial glow drift' },
  { id: 'snake', label: 'Snake', description: 'Slithering contribution path' },
  { id: 'terminal', label: 'Terminal', description: 'Typing cursor & CLI sheen' },
  { id: 'minimal', label: 'Minimal', description: 'Ultra-clean static poise' },
  { id: 'pulse', label: 'Pulse', description: 'Breathing beacon wave' },
  { id: 'space-shooter', label: 'Space Shooter', description: 'Arcade starfield & laser sweep' },
  { id: 'jet', label: 'Jet', description: 'Supersonic streak trails' },
  { id: '3d-skyline', label: '3D Skyline', description: 'Isometric commit towers' },
  { id: 'cyber-grid', label: 'Cyber Grid', description: 'Perspective synth horizon' },
  { id: 'spotlight', label: 'Spotlight', description: 'Sweeping specular beam' },
];

export interface ReadmeTemplate {
  id: string;
  name: string;
  description: string;
  icon: string;
  tags: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  cardCount: number;
  skin: DesignSkinId;
  style: DesignStyleId;
  recommendedTheme: string;
  sections: ReadmeSection[];
}

export type ReadmeSection =
  | { type: 'heading'; level: 1 | 2 | 3; text: string }
  | { type: 'text'; content: string }
  | { type: 'quote'; content: string; author?: string }
  | { type: 'divider' }
  | { type: 'cards-row'; cards: TemplateCard[] }
  | { type: 'cards-grid'; cards: TemplateCard[]; columns: 2 | 3 }
  | { type: 'section-svg'; section: DynamicSectionId; alt: string; widget?: 'github-stats' | 'commit-streak' | 'languages'; span?: 1 | 2 | 3 | 4 }
  | { type: 'section-grid'; items: Array<{ section: DynamicSectionId; alt: string; widget?: 'github-stats' | 'commit-streak' | 'languages'; span?: 1 | 2 | 3 | 4 }>; columns: 2 | 3 }
  | { type: 'skills' }
  | { type: 'social-badges'; platforms: string[] }
  | { type: 'visitor-counter' };

export interface GenerateMarkdownOptions {
  skin?: DesignSkinId;
  style?: DesignStyleId;
  mode?: DisplayMode;
}

export function buildCardUrl(
  base: string,
  card: TemplateCard,
  user: string,
  theme: string,
  mode: 'dark' | 'light' = 'dark'
): string {
  return `${base}/api/card/${card}?user=${encodeURIComponent(user)}&theme=${encodeURIComponent(theme)}&mode=${mode}`;
}

export function buildSectionUrl(
  base: string,
  section: DynamicSectionId,
  user: string,
  theme: string,
  skin: DesignSkinId,
  style: DesignStyleId,
  mode: 'dark' | 'light' = 'dark',
  widget?: 'github-stats' | 'commit-streak' | 'languages',
  span?: 1 | 2 | 3 | 4
): string {
  const params = new URLSearchParams({
    username: user,
    theme,
    skin,
    style,
    mode,
  });
  if (widget) params.set('w', widget);
  if (span) params.set('span', String(span));
  return `${base}/api/section/${section}?${params.toString()}`;
}

function renderEmbed(darkUrl: string, lightUrl: string, alt: string, mode: DisplayMode): string {
  if (mode === 'dual') {
    return [
      `<picture>`,
      `  <source media="(prefers-color-scheme: dark)" srcset="${darkUrl}" />`,
      `  <source media="(prefers-color-scheme: light)" srcset="${lightUrl}" />`,
      `  <img src="${darkUrl}" alt="${alt}" />`,
      `</picture>`,
    ].join('\n');
  }
  const url = mode === 'light' ? lightUrl : darkUrl;
  return `![${alt}](${url})`;
}

export function generateMarkdown(
  tpl: ReadmeTemplate,
  user: string,
  theme: string,
  base: string,
  options?: GenerateMarkdownOptions
): string {
  const skin = options?.skin || tpl.skin || 'liquid-glass';
  const style = options?.style || tpl.style || 'aura';
  const mode: DisplayMode = options?.mode || 'dark';
  const lines: string[] = [];

  for (const s of tpl.sections) {
    switch (s.type) {
      case 'heading': {
        lines.push(`${'#'.repeat(s.level)} ${s.text.replace(/{user}/g, user)}`, '');
        break;
      }
      case 'text':
        lines.push(s.content.replace(/{user}/g, user), '');
        break;
      case 'quote':
        lines.push(`> ${s.content.replace(/{user}/g, user)}${s.author ? ` — ${s.author}` : ''}`, '');
        break;
      case 'divider':
        lines.push('---', '');
        break;
      case 'cards-row':
        for (const c of s.cards) {
          const dark = buildCardUrl(base, c, user, theme, 'dark');
          const light = buildCardUrl(base, c, user, theme, 'light');
          lines.push(renderEmbed(dark, light, `${c} card`, mode), '');
        }
        break;
      case 'cards-grid': {
        const cols = s.columns;
        for (let i = 0; i < s.cards.length; i += cols) {
          const row = s.cards.slice(i, i + cols);
          if (mode === 'dual') {
            lines.push('<p align="center">');
            for (const c of row) {
              const dark = buildCardUrl(base, c, user, theme, 'dark');
              const light = buildCardUrl(base, c, user, theme, 'light');
              lines.push(renderEmbed(dark, light, `${c} card`, 'dual'));
            }
            lines.push('</p>', '');
          } else {
            lines.push(`| ${row.map(() => '&nbsp;').join(' | ')} |`);
            lines.push(`| ${row.map(() => '---').join(' | ')} |`);
            lines.push(
              `| ${row
                .map((c) =>
                  renderEmbed(
                    buildCardUrl(base, c, user, theme, 'dark'),
                    buildCardUrl(base, c, user, theme, 'light'),
                    `${c} card`,
                    mode
                  )
                )
                .join(' | ')} |`,
              ''
            );
          }
        }
        break;
      }
      case 'section-svg': {
        const dark = buildSectionUrl(base, s.section, user, theme, skin, style, 'dark', s.widget, s.span);
        const light = buildSectionUrl(base, s.section, user, theme, skin, style, 'light', s.widget, s.span);
        lines.push(renderEmbed(dark, light, s.alt.replace(/{user}/g, user), mode), '');
        break;
      }
      case 'section-grid': {
        const cols = s.columns;
        for (let i = 0; i < s.items.length; i += cols) {
          const row = s.items.slice(i, i + cols);
          if (mode === 'dual') {
            lines.push('<p align="center">');
            for (const it of row) {
              const dark = buildSectionUrl(base, it.section, user, theme, skin, style, 'dark', it.widget, it.span);
              const light = buildSectionUrl(base, it.section, user, theme, skin, style, 'light', it.widget, it.span);
              lines.push(renderEmbed(dark, light, it.alt.replace(/{user}/g, user), 'dual'));
            }
            lines.push('</p>', '');
          } else {
            lines.push(`| ${row.map(() => '&nbsp;').join(' | ')} |`);
            lines.push(`| ${row.map(() => '---').join(' | ')} |`);
            lines.push(
              `| ${row
                .map((it) =>
                  renderEmbed(
                    buildSectionUrl(base, it.section, user, theme, skin, style, 'dark', it.widget, it.span),
                    buildSectionUrl(base, it.section, user, theme, skin, style, 'light', it.widget, it.span),
                    it.alt.replace(/{user}/g, user),
                    mode
                  )
                )
                .join(' | ')} |`,
              ''
            );
          }
        }
        break;
      }
      case 'skills':
        lines.push(
          '### Tech Stack',
          '',
          '| Tools | Languages | Frameworks |',
          '| --- | --- | --- |',
          '| VS Code, Git, Docker, Figma | TypeScript, Python, Go, Rust | React, Next.js, Node.js, TailwindCSS |',
          ''
        );
        break;
      case 'social-badges':
        lines.push('### Connect', '');
        for (const p of s.platforms) {
          const colors: Record<string, { color: string; label: string }> = {
            github: { color: '181717', label: 'GitHub' },
            linkedin: { color: '0A66C2', label: 'LinkedIn' },
            twitter: { color: '1DA1F2', label: 'Twitter' },
            email: { color: 'D44638', label: 'Email' },
            devto: { color: '0A0A0A', label: 'Dev.to' },
            youtube: { color: 'FF0000', label: 'YouTube' },
            discord: { color: '5865F2', label: 'Discord' },
            portfolio: { color: '6366F1', label: 'Portfolio' },
          };
          const c = colors[p] || { color: '6B7280', label: p };
          const url =
            p === 'email'
              ? `mailto:${user}@example.com`
              : p === 'github'
                ? `https://github.com/${user}`
                : p === 'portfolio'
                  ? `https://${user}.dev`
                  : `https://${p}.com/${user}`;
          lines.push(
            `[![${c.label}](https://img.shields.io/badge/-${c.label}-${c.color}?style=for-the-badge&logo=${p === 'portfolio' ? 'globe' : p}&logoColor=white)](${url})`
          );
        }
        lines.push('');
        break;
      case 'visitor-counter':
        lines.push(
          '<div align="center">',
          '',
          `![Visitors](https://api.visitorbadge.io/api/visitors?path=${encodeURIComponent(user)}%2F${encodeURIComponent(user)}&count_bg=%2338bdf8&titleBg=%230f172a&titleColor=%23ffffff&countColor=%23ffffff&style=flat-square&label=PROFILE%20VIEWS)`,
          '',
          '</div>',
          ''
        );
        break;
    }
  }

  return lines.join('\n');
}

export const README_TEMPLATES: ReadmeTemplate[] = [
  {
    id: 'liquid-glass-pro',
    name: 'Liquid Glass Pro',
    description: 'Frosted Apple glass hero, animated aura metrics, heatmap, and social links.',
    icon: '🫧',
    tags: ['glass', 'animated', 'skins'],
    difficulty: 'beginner',
    cardCount: 5,
    skin: 'liquid-glass',
    style: 'aura',
    recommendedTheme: 'aurora',
    sections: [
      { type: 'section-svg', section: 'skin-hero', alt: '{user} Hero' },
      { type: 'section-grid', columns: 2, items: [{ section: 'skin-widget', widget: 'github-stats', alt: 'GitHub Stats' }, { section: 'skin-widget', widget: 'commit-streak', alt: 'Commit Streak' }] },
      { type: 'section-svg', section: 'heatmap', alt: 'Contribution Heatmap' },
      { type: 'section-svg', section: 'stack', alt: 'Tech Stack' },
      { type: 'section-svg', section: 'social', alt: 'Social Links' },
    ],
  },
  {
    id: 'holo-collector',
    name: 'Holo Foil Collector',
    description: 'Iridescent collector edition with portrait, trophy showcase, and wordmark.',
    icon: '✨',
    tags: ['skins', 'animated', 'creative'],
    difficulty: 'intermediate',
    cardCount: 5,
    skin: 'holo-foil',
    style: 'spotlight',
    recommendedTheme: 'cyberpunk',
    sections: [
      { type: 'section-svg', section: 'wordmark', alt: '{user} Wordmark' },
      { type: 'section-grid', columns: 2, items: [{ section: 'portrait', alt: 'Portrait' }, { section: 'stats', alt: 'Stats' }] },
      { type: 'section-svg', section: 'trophy', alt: 'Trophy Case' },
      { type: 'section-svg', section: 'quote', alt: 'Developer Quote' },
    ],
  },
  {
    id: 'pixel-rpg-quest',
    name: 'Pixel RPG HUD',
    description: '16-bit quest log featuring pixel-step borders, XP stats, and trophy badges.',
    icon: '👾',
    tags: ['retro', 'skins', 'creative'],
    difficulty: 'intermediate',
    cardCount: 5,
    skin: 'pixel-rpg',
    style: 'space-shooter',
    recommendedTheme: 'retro',
    sections: [
      { type: 'section-svg', section: 'skin-hero', alt: '{user} Player Card' },
      { type: 'section-svg', section: 'stats', alt: 'Player Stats' },
      { type: 'section-svg', section: 'trophy', alt: 'Achievements' },
      { type: 'section-svg', section: 'heatmap', alt: 'Quest Log' },
      { type: 'section-svg', section: 'social', alt: 'Party Links' },
    ],
  },
  {
    id: 'blueprint-architect',
    name: 'Blueprint CAD',
    description: 'Engineering drafting grid with crosshairs, system scan, and project telemetry.',
    icon: '📐',
    tags: ['skins', 'open-source', 'recruiter'],
    difficulty: 'intermediate',
    cardCount: 5,
    skin: 'blueprint-cad',
    style: 'minimal',
    recommendedTheme: 'nord',
    sections: [
      { type: 'section-svg', section: 'skin-hero', alt: '{user} Blueprint' },
      { type: 'section-svg', section: 'system-scan', alt: 'System Scan' },
      { type: 'section-svg', section: 'projects', alt: 'Flagship Repositories' },
      { type: 'section-svg', section: 'stack', alt: 'Architecture Stack' },
      { type: 'section-svg', section: 'heatmap', alt: 'Build Frequency' },
    ],
  },
  {
    id: 'crt-hacker-tui',
    name: 'CRT Terminal TUI',
    description: 'Phosphor scanline terminal chrome with typing sheen and live system scan.',
    icon: '🖥️',
    tags: ['retro', 'animated', 'skins'],
    difficulty: 'intermediate',
    cardCount: 5,
    skin: 'crt-tui',
    style: 'terminal',
    recommendedTheme: 'matrix',
    sections: [
      { type: 'section-svg', section: 'hero', alt: '{user} Terminal' },
      { type: 'section-svg', section: 'about', alt: 'About Terminal' },
      { type: 'section-svg', section: 'system-scan', alt: 'System Diagnostics' },
      { type: 'section-svg', section: 'heatmap', alt: 'Commit Matrix' },
      { type: 'section-svg', section: 'social', alt: 'Comms' },
    ],
  },
  {
    id: 'pcb-hardware-lab',
    name: 'PCB Circuit Board',
    description: 'Solder-mask traces and copper vias for embedded, Rust, and systems engineers.',
    icon: '🔌',
    tags: ['skins', 'open-source', 'creative'],
    difficulty: 'advanced',
    cardCount: 5,
    skin: 'pcb',
    style: 'pulse',
    recommendedTheme: 'cyberpunk',
    sections: [
      { type: 'section-svg', section: 'skin-hero', alt: '{user} PCB Header' },
      { type: 'section-grid', columns: 2, items: [{ section: 'skin-widget', widget: 'github-stats', alt: 'Telemetry' }, { section: 'skin-widget', widget: 'languages', alt: 'Firmware Languages' }] },
      { type: 'section-svg', section: 'projects', alt: 'Modules' },
      { type: 'section-svg', section: 'heatmap', alt: 'Clock Cycles' },
    ],
  },
  {
    id: 'macos-aqua-desktop',
    name: 'macOS Aqua Window',
    description: 'Classic desktop window chrome with traffic-light buttons and brushed headers.',
    icon: '🪟',
    tags: ['glass', 'skins', 'creative'],
    difficulty: 'beginner',
    cardCount: 4,
    skin: 'macos-aqua',
    style: 'aura',
    recommendedTheme: 'default',
    sections: [
      { type: 'section-svg', section: 'skin-hero', alt: '{user} Window' },
      { type: 'section-svg', section: 'about', alt: 'About Window' },
      { type: 'section-grid', columns: 2, items: [{ section: 'stats', alt: 'Stats Window' }, { section: 'stack', alt: 'Stack Window' }] },
      { type: 'section-svg', section: 'social', alt: 'Dock Links' },
    ],
  },
  {
    id: 'boarding-pass-dev',
    name: 'Boarding Pass',
    description: 'Transit pass layout with ticket notches, gate telemetry, and barcode footer.',
    icon: '🎫',
    tags: ['skins', 'creative', 'recruiter'],
    difficulty: 'beginner',
    cardCount: 4,
    skin: 'boarding-pass',
    style: 'jet',
    recommendedTheme: 'winter',
    sections: [
      { type: 'section-svg', section: 'skin-hero', alt: '{user} Boarding Pass' },
      { type: 'section-svg', section: 'highlights', alt: 'Flight Highlights' },
      { type: 'section-svg', section: 'stats', alt: 'Mileage Stats' },
      { type: 'section-svg', section: 'social', alt: 'Boarding Gate' },
    ],
  },
  {
    id: 'swiss-bauhaus-grid',
    name: 'Swiss Bauhaus',
    description: 'High-clarity geometric blocks and Swiss typographic grid for design engineers.',
    icon: '🟥',
    tags: ['minimal', 'skins', 'creative'],
    difficulty: 'beginner',
    cardCount: 4,
    skin: 'swiss-bauhaus',
    style: 'minimal',
    recommendedTheme: 'minimal',
    sections: [
      { type: 'section-svg', section: 'wordmark', alt: '{user} Wordmark' },
      { type: 'section-svg', section: 'about', alt: 'Manifesto' },
      { type: 'section-svg', section: 'projects', alt: 'Selected Works' },
      { type: 'section-svg', section: 'stack', alt: 'Disciplines' },
    ],
  },
  {
    id: 'tactile-synth-deck',
    name: 'Tactile Synth Deck',
    description: 'Teenage Engineering-inspired hardware panel with rotary dials and LEDs.',
    icon: '🎛️',
    tags: ['skins', 'animated', 'creative'],
    difficulty: 'intermediate',
    cardCount: 5,
    skin: 'tactile-synth',
    style: 'pulse',
    recommendedTheme: 'retro',
    sections: [
      { type: 'section-svg', section: 'skin-hero', alt: '{user} Synth Deck' },
      { type: 'section-svg', section: 'system-scan', alt: 'Signal Meters' },
      { type: 'section-svg', section: 'stats', alt: 'Patch Metrics' },
      { type: 'section-svg', section: 'heatmap', alt: 'Step Sequencer' },
      { type: 'section-svg', section: 'quote', alt: 'Liner Notes' },
    ],
  },
  {
    id: 'risograph-zine',
    name: 'Risograph Zine',
    description: 'Editorial halftone dots and bold ink overprint for indie makers and artists.',
    icon: '📰',
    tags: ['skins', 'creative', 'retro'],
    difficulty: 'intermediate',
    cardCount: 4,
    skin: 'zine',
    style: 'minimal',
    recommendedTheme: 'pastel',
    sections: [
      { type: 'section-svg', section: 'hero', alt: '{user} Zine Cover' },
      { type: 'section-svg', section: 'quote', alt: 'Pull Quote' },
      { type: 'section-svg', section: 'projects', alt: 'Issue Index' },
      { type: 'section-svg', section: 'social', alt: 'Colophon' },
    ],
  },
  {
    id: 'seal-monograph-cv',
    name: 'Executive Monograph',
    description: 'Refined editorial monograph with fine hairline rules — ideal for hiring managers.',
    icon: '📜',
    tags: ['recruiter', 'minimal', 'skins'],
    difficulty: 'beginner',
    cardCount: 4,
    skin: 'seal-monograph',
    style: 'minimal',
    recommendedTheme: 'zen',
    sections: [
      { type: 'section-svg', section: 'wordmark', alt: '{user} Nameplate' },
      { type: 'section-svg', section: 'about', alt: 'Executive Summary' },
      { type: 'section-svg', section: 'highlights', alt: 'Key Achievements' },
      { type: 'section-svg', section: 'projects', alt: 'Selected Projects' },
      { type: 'section-svg', section: 'social', alt: 'Contact' },
    ],
  },
  {
    id: '3d-skyline-coder',
    name: '3D Skyline Animated',
    description: 'Isometric commit skyline hero with animated stats and full language breakdown.',
    icon: '🏙️',
    tags: ['3d', 'animated', 'open-source'],
    difficulty: 'intermediate',
    cardCount: 5,
    skin: 'liquid-glass',
    style: '3d-skyline',
    recommendedTheme: 'aurora',
    sections: [
      { type: 'section-svg', section: 'hero', alt: '{user} 3D Skyline' },
      { type: 'section-svg', section: 'heatmap', alt: '3D Commit Graph' },
      { type: 'cards-grid', cards: ['stats', 'streak'], columns: 2 },
      { type: 'cards-row', cards: ['languages'] },
    ],
  },
  {
    id: 'cyber-grid-synthwave',
    name: 'Synthwave Cyber Grid',
    description: 'Glowing perspective horizon paired with neon stats, snake graph, and badges.',
    icon: '🌆',
    tags: ['animated', '3d', 'creative'],
    difficulty: 'intermediate',
    cardCount: 5,
    skin: 'holo-foil',
    style: 'cyber-grid',
    recommendedTheme: 'neon',
    sections: [
      { type: 'section-svg', section: 'hero', alt: '{user} Synthwave Hero' },
      { type: 'section-svg', section: 'heatmap', alt: 'Neon Heatmap' },
      { type: 'cards-grid', cards: ['stats', 'languages'], columns: 2 },
      { type: 'section-svg', section: 'social', alt: 'Channels' },
    ],
  },
  {
    id: 'ai-research-lab',
    name: 'AI / ML Engineer',
    description: 'Tailored for LLM, PyTorch, and agent builders showcasing papers and repos.',
    icon: '🤖',
    tags: ['ai', 'recruiter', 'glass'],
    difficulty: 'intermediate',
    cardCount: 5,
    skin: 'liquid-glass',
    style: 'spotlight',
    recommendedTheme: 'aurora',
    sections: [
      { type: 'section-svg', section: 'skin-hero', alt: '{user} AI Engineer' },
      { type: 'section-svg', section: 'about', alt: 'Research Focus' },
      { type: 'section-svg', section: 'projects', alt: 'Open Models & Tools' },
      { type: 'section-svg', section: 'stack', alt: 'ML Stack' },
      { type: 'cards-grid', cards: ['stats', 'languages'], columns: 2 },
    ],
  },
  {
    id: 'snake-contribution',
    name: 'Animated Snake Edition',
    description: 'Features the animated snake contribution path alongside live profile stats.',
    icon: '🐍',
    tags: ['animated', 'open-source'],
    difficulty: 'beginner',
    cardCount: 4,
    skin: 'liquid-glass',
    style: 'snake',
    recommendedTheme: 'tokyo-night',
    sections: [
      { type: 'section-svg', section: 'hero', alt: '{user} Hero' },
      { type: 'section-svg', section: 'heatmap', alt: 'Snake Contribution Graph' },
      { type: 'cards-grid', cards: ['stats', 'streak'], columns: 2 },
      { type: 'section-svg', section: 'social', alt: 'Connect' },
    ],
  },
  {
    id: 'open-source-maintainer',
    name: 'OSS Maintainer',
    description: 'Highlights flagship repos, commit velocity, trophies, and sponsor links.',
    icon: '🌟',
    tags: ['open-source', 'recruiter'],
    difficulty: 'advanced',
    cardCount: 6,
    skin: 'blueprint-cad',
    style: 'aura',
    recommendedTheme: 'github-dark',
    sections: [
      { type: 'section-svg', section: 'hero', alt: '{user} Maintainer' },
      { type: 'section-svg', section: 'highlights', alt: 'Open Source Impact' },
      { type: 'section-svg', section: 'projects', alt: 'Maintained Packages' },
      { type: 'cards-grid', cards: ['stats', 'streak'], columns: 2 },
      { type: 'section-svg', section: 'trophy', alt: 'Milestones' },
      { type: 'visitor-counter' },
    ],
  },
  {
    id: 'recruiter-fast-scan',
    name: 'Recruiter Fast-Scan',
    description: 'Zero clutter, crisp hierarchy, immediate signal on skills, impact, and links.',
    icon: '💼',
    tags: ['recruiter', 'minimal'],
    difficulty: 'beginner',
    cardCount: 3,
    skin: 'seal-monograph',
    style: 'minimal',
    recommendedTheme: 'minimal',
    sections: [
      { type: 'heading', level: 1, text: '{user}' },
      { type: 'section-svg', section: 'about', alt: 'About {user}' },
      { type: 'section-svg', section: 'highlights', alt: 'Impact Highlights' },
      { type: 'cards-grid', cards: ['stats', 'languages'], columns: 2 },
      { type: 'skills' },
      { type: 'social-badges', platforms: ['github', 'linkedin', 'portfolio', 'email'] },
    ],
  },
  {
    id: 'minimal-zen',
    name: 'Minimal Zen',
    description: 'Calm whitespace with portrait, stats card, and quiet contribution rhythm.',
    icon: '🍃',
    tags: ['minimal', 'glass'],
    difficulty: 'beginner',
    cardCount: 3,
    skin: 'liquid-glass',
    style: 'minimal',
    recommendedTheme: 'zen',
    sections: [
      { type: 'section-svg', section: 'portrait', alt: '{user} Portrait' },
      { type: 'cards-row', cards: ['stats'] },
      { type: 'section-svg', section: 'quote', alt: 'Quote' },
    ],
  },
  {
    id: 'stats-heavy',
    name: 'Telemetry Dashboard',
    description: 'Every metric card in one clean bento grid — stats, streak, languages, activity.',
    icon: '📊',
    tags: ['open-source', 'recruiter'],
    difficulty: 'intermediate',
    cardCount: 6,
    skin: 'liquid-glass',
    style: 'aura',
    recommendedTheme: 'default',
    sections: [
      { type: 'heading', level: 1, text: '{user}' },
      { type: 'cards-row', cards: ['profile'] },
      { type: 'cards-grid', cards: ['stats', 'streak'], columns: 2 },
      { type: 'cards-row', cards: ['contribution'] },
      { type: 'cards-grid', cards: ['languages', 'waka'], columns: 2 },
    ],
  },
  {
    id: 'winter-aurora',
    name: 'Winter Aurora',
    description: 'Cool arctic glass aesthetic with frosted highlights and gentle beacon pulses.',
    icon: '❄️',
    tags: ['glass', 'animated', 'creative'],
    difficulty: 'beginner',
    cardCount: 4,
    skin: 'liquid-glass',
    style: 'pulse',
    recommendedTheme: 'winter',
    sections: [
      { type: 'section-svg', section: 'skin-hero', alt: '{user} Winter Hero' },
      { type: 'cards-grid', cards: ['stats', 'streak'], columns: 2 },
      { type: 'section-svg', section: 'heatmap', alt: 'Snowfall Heatmap' },
      { type: 'section-svg', section: 'quote', alt: 'Winter Note' },
    ],
  },
  {
    id: 'seasonal-spooky',
    name: 'Halloween Edition',
    description: 'High-contrast seasonal amber & obsidian showcase with spotlight animation.',
    icon: '🎃',
    tags: ['creative', 'animated', 'retro'],
    difficulty: 'beginner',
    cardCount: 4,
    skin: 'zine',
    style: 'spotlight',
    recommendedTheme: 'halloween',
    sections: [
      { type: 'section-svg', section: 'hero', alt: '{user} Spooky Hero' },
      { type: 'cards-grid', cards: ['stats', 'streak'], columns: 2 },
      { type: 'section-svg', section: 'heatmap', alt: 'Commit Graveyard' },
      { type: 'section-svg', section: 'trophy', alt: 'Treats & Trophies' },
    ],
  },
];
