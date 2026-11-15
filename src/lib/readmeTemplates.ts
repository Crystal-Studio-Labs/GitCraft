export type TemplateCard = 'profile' | 'stats' | 'streak' | 'languages' | 'contribution' | 'waka';

export interface ReadmeTemplate {
  id: string;
  name: string;
  description: string;
  icon: string;
  tags: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  cardCount: number;
  sections: ReadmeSection[];
}

export type ReadmeSection =
  | { type: 'heading'; level: 1 | 2 | 3; text: string }
  | { type: 'text'; content: string }
  | { type: 'quote'; content: string; author?: string }
  | { type: 'divider' }
  | { type: 'cards-row'; cards: TemplateCard[] }
  | { type: 'cards-grid'; cards: TemplateCard[]; columns: 2 | 3 }
  | { type: 'skills' }
  | { type: 'social-badges'; platforms: string[] }
  | { type: 'achievements' }
  | { type: 'visitor-counter' }
  | { type: 'current-activity' };

function cardMd(card: TemplateCard, user: string, theme: string, base: string): string {
  return `![${card}](${base}/api/card/${card}?user=${user}&theme=${theme})`;
}

export function generateMarkdown(tpl: ReadmeTemplate, user: string, theme: string, base: string): string {
  const lines: string[] = [];

  for (const s of tpl.sections) {
    switch (s.type) {
      case 'heading': {
        const prefix = '#'.repeat(s.level);
        lines.push(`${prefix} ${s.text.replace(/{user}/g, user)}`, '');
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
          lines.push(cardMd(c, user, theme, base), '');
        }
        break;
      case 'cards-grid': {
        const cols = s.columns;
        for (let i = 0; i < s.cards.length; i += cols) {
          const row = s.cards.slice(i, i + cols);
          lines.push(`| ${row.map(() => '&nbsp;').join(' | ')} |`);
          lines.push(`| ${row.map(() => '---').join(' | ')} |`);
          lines.push(`| ${row.map((c) => cardMd(c, user, theme, base)).join(' | ')} |`);
          lines.push('');
        }
        break;
      }
      case 'skills':
        lines.push(
          '### 🛠️ Tech Stack',
          '',
          '<div align="center">',
          '',
          '| 🔧 Tools | 💻 Languages | 🌐 Frameworks |',
          '| --- | --- | --- |',
          '| VS Code, Git, Docker, Figma | TypeScript, Python, Go, Rust | React, Next.js, Node.js, TailwindCSS |',
          '',
          '</div>',
          ''
        );
        break;
      case 'social-badges':
        lines.push('### 🔗 Connect', '');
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
          const url = p === 'email' ? `mailto:${user}@example.com`
            : p === 'github' ? `https://github.com/${user}`
            : p === 'portfolio' ? `https://${user}.dev`
            : `https://${p}.com/${user}`;
          lines.push(`[![${c.label}](https://img.shields.io/badge/-${c.label}-${c.color}?style=for-the-badge&logo=${p === 'portfolio' ? 'globe' : p}&logoColor=white)](${url})`);
        }
        lines.push('');
        break;
      case 'achievements':
        lines.push(
          '### 🏆 GitHub Achievements',
          '',
          `<a href="https://github.com/${user}"><img src="https://github-profile-trophy.vercel.app/?username=${user}&theme=algolia&no-frame=true&column=7" width="100%"/></a>`,
          ''
        );
        break;
      case 'visitor-counter':
        lines.push(
          `<div align="center">`,
          '',
          `![Visitors](https://api.visitorbadge.io/api/visitors?path=${user}%2F${user}&count_bg=%2338bdf8&titleBg=%23000000&titleColor=%23ffffff&countColor=%23ffffff&style=for-the-badge&label=PROFILE%20VIEWS)`,
          '',
          '</div>',
          ''
        );
        break;
      case 'current-activity':
        lines.push(
          '### ⚡ Current Activity',
          '',
          `![${user}'s github activity](https://github-readme-activity-graph.vercel.app/graph?username=${user}&bg_color=0d1117&color=38bdf8&line=38bdf8&point=ffffff&area=true&area_color=38bdf8&hide_border=false)`,
          ''
        );
        break;
    }
  }

  return lines.join('\n');
}

export const README_TEMPLATES: ReadmeTemplate[] = [
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Clean and simple — profile card with essential stats. Perfect for getting started.',
    icon: '✨',
    tags: ['clean', 'simple', 'beginner'],
    difficulty: 'beginner',
    cardCount: 2,
    sections: [
      { type: 'heading', level: 1, text: 'Hi, I\'m {user} 👋' },
      { type: 'text', content: 'A passionate developer building cool stuff.' },
      { type: 'divider' },
      { type: 'cards-row', cards: ['profile'] },
      { type: 'cards-row', cards: ['stats'] },
    ],
  },
  {
    id: 'stats-heavy',
    name: 'Stats Heavy',
    description: 'Full stats breakdown — numbers that speak for themselves. All 6 card types.',
    icon: '📊',
    tags: ['data', 'metrics', 'detailed'],
    difficulty: 'intermediate',
    cardCount: 6,
    sections: [
      { type: 'heading', level: 1, text: '{user}' },
      { type: 'quote', content: '"Code is like humor. When you have to explain it, it\'s bad."', author: 'Jim Heard' },
      { type: 'divider' },
      { type: 'cards-row', cards: ['profile'] },
      { type: 'cards-grid', cards: ['stats', 'streak'], columns: 2 },
      { type: 'cards-row', cards: ['contribution'] },
      { type: 'cards-grid', cards: ['languages', 'waka'], columns: 2 },
    ],
  },
  {
    id: 'developer',
    name: 'Developer',
    description: 'The full developer profile — all cards, organized sections, tech stack, and socials.',
    icon: '💻',
    tags: ['complete', 'professional', 'portfolio'],
    difficulty: 'advanced',
    cardCount: 6,
    sections: [
      { type: 'heading', level: 1, text: 'Hey there, I\'m {user} 🚀' },
      { type: 'text', content: 'Full-stack developer | Open source enthusiast | Coffee addict ☕' },
      { type: 'divider' },
      { type: 'cards-row', cards: ['profile'] },
      { type: 'cards-row', cards: ['contribution'] },
      { type: 'heading', level: 2, text: '📈 GitHub Analytics' },
      { type: 'cards-grid', cards: ['stats', 'streak'], columns: 2 },
      { type: 'heading', level: 2, text: '💡 Languages & Activity' },
      { type: 'cards-grid', cards: ['languages', 'waka'], columns: 2 },
      { type: 'divider' },
      { type: 'skills' },
      { type: 'divider' },
      { type: 'social-badges', platforms: ['github', 'linkedin', 'twitter', 'email'] },
    ],
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Show your personality — quotes, achievements, badges, and flair.',
    icon: '🎨',
    tags: ['fun', 'personality', 'unique'],
    difficulty: 'intermediate',
    cardCount: 4,
    sections: [
      { type: 'heading', level: 1, text: '{user}\'s Corner 🎨' },
      { type: 'quote', content: '"First, solve the problem. Then, write the code."', author: 'John Johnson' },
      { type: 'divider' },
      { type: 'cards-row', cards: ['profile'] },
      { type: 'cards-grid', cards: ['stats', 'streak'], columns: 2 },
      { type: 'cards-row', cards: ['contribution'] },
      { type: 'achievements' },
    ],
  },
  {
    id: 'dark-mode',
    name: 'Dark Mode',
    description: 'Sleek dark theme — all cards with Tokyo Night vibes and activity graph.',
    icon: '🌙',
    tags: ['dark', 'sleek', 'themed'],
    difficulty: 'intermediate',
    cardCount: 6,
    sections: [
      { type: 'heading', level: 1, text: '{user}' },
      { type: 'quote', content: '🌙 Living in the dark side of code' },
      { type: 'divider' },
      { type: 'cards-row', cards: ['profile'] },
      { type: 'cards-grid', cards: ['stats', 'streak'], columns: 2 },
      { type: 'cards-row', cards: ['contribution'] },
      { type: 'cards-grid', cards: ['languages', 'waka'], columns: 2 },
      { type: 'divider' },
      { type: 'current-activity' },
    ],
  },
  {
    id: 'compact',
    name: 'Compact',
    description: 'Everything in minimum space — perfect for pin repos and quick profiles.',
    icon: '📦',
    tags: ['small', 'efficient', 'pin-friendly'],
    difficulty: 'beginner',
    cardCount: 4,
    sections: [
      { type: 'heading', level: 1, text: '{user}' },
      { type: 'cards-grid', cards: ['stats', 'streak', 'languages'], columns: 3 },
      { type: 'cards-row', cards: ['contribution'] },
    ],
  },
  {
    id: 'showcase',
    name: 'Showcase',
    description: 'Full portfolio with achievements, activity graph, visitor counter, and socials.',
    icon: '🏆',
    tags: ['portfolio', 'impressive', 'full'],
    difficulty: 'advanced',
    cardCount: 6,
    sections: [
      { type: 'heading', level: 1, text: '# {user}' },
      { type: 'text', content: '<div align="center">\n\n### 🌟 Passionate Developer & Open Source Contributor\n\nBuilding the future, one commit at a time.\n\n</div>' },
      { type: 'divider' },
      { type: 'cards-row', cards: ['profile'] },
      { type: 'cards-row', cards: ['contribution'] },
      { type: 'current-activity' },
      { type: 'heading', level: 2, text: '📊 GitHub Analytics' },
      { type: 'cards-grid', cards: ['stats', 'streak'], columns: 2 },
      { type: 'cards-grid', cards: ['languages', 'waka'], columns: 2 },
      { type: 'divider' },
      { type: 'achievements' },
      { type: 'divider' },
      { type: 'skills' },
      { type: 'divider' },
      { type: 'social-badges', platforms: ['github', 'linkedin', 'twitter', 'devto', 'email'] },
      { type: 'divider' },
      { type: 'visitor-counter' },
    ],
  },
  {
    id: 'gaming',
    name: 'Gaming',
    description: 'For game devs and gamers — achievement-focused with activity stats.',
    icon: '🎮',
    tags: ['gaming', 'fun', 'achievements'],
    difficulty: 'intermediate',
    cardCount: 5,
    sections: [
      { type: 'heading', level: 1, text: '🎮 {user}' },
      { type: 'quote', content: '"Game over is just a checkpoint to try again."' },
      { type: 'divider' },
      { type: 'cards-row', cards: ['profile'] },
      { type: 'cards-grid', cards: ['stats', 'streak'], columns: 2 },
      { type: 'cards-row', cards: ['contribution'] },
      { type: 'achievements' },
      { type: 'divider' },
      { type: 'social-badges', platforms: ['github', 'discord', 'youtube'] },
    ],
  },
];
