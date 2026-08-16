import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const username = searchParams.get('user') || 'octocat';
  const theme = searchParams.get('theme') || 'dracula';

  const themeColors: Record<string, { bg: string; border: string; text: string; accent: string }> = {
    cyberpunk: { bg: '#080711', border: '#ff007f', text: '#00ffff', accent: '#ff007f' },
    dracula: { bg: '#282a36', border: '#6272a4', text: '#f8f8f2', accent: '#bd93f9' },
    'tokyo-night': { bg: '#1a1b26', border: '#414868', text: '#c0caf5', accent: '#7dcfff' },
    nord: { bg: '#2e3440', border: '#4c566a', text: '#eceff4', accent: '#88c0d0' },
    default: { bg: '#0d1117', border: '#30363d', text: '#f0f6fc', accent: '#38bdf8' },
  };

  const colors = themeColors[theme] || themeColors.default;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="467" height="195" viewBox="0 0 467 195" fill="none">
    <style>
      .header { font: 700 18px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${colors.accent}; }
      .number { font: 800 28px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${colors.text}; }
      .label { font: 600 12px 'Segoe UI', Ubuntu, Sans-Serif; fill: #8b949e; }
    </style>
    <rect width="467" height="195" rx="10" fill="${colors.bg}" stroke="${colors.border}" stroke-width="1.5"/>

    <text x="25" y="35" class="header">🔥 GitHub Streak — ${username}</text>

    <!-- Column 1: Total Commits -->
    <g transform="translate(60, 100)">
      <text x="0" y="0" text-anchor="middle" class="number">1,248</text>
      <text x="0" y="25" text-anchor="middle" class="label">Total Contributions</text>
    </g>

    <!-- Divider 1 -->
    <line x1="155" y1="70" x2="155" y2="140" stroke="${colors.border}" stroke-width="1"/>

    <!-- Column 2: Current Streak -->
    <g transform="translate(233, 100)">
      <text x="0" y="0" text-anchor="middle" class="number">42</text>
      <text x="0" y="25" text-anchor="middle" class="label">Current Streak (Days)</text>
    </g>

    <!-- Divider 2 -->
    <line x1="311" y1="70" x2="311" y2="140" stroke="${colors.border}" stroke-width="1"/>

    <!-- Column 3: Longest Streak -->
    <g transform="translate(400, 100)">
      <text x="0" y="0" text-anchor="middle" class="number">89</text>
      <text x="0" y="25" text-anchor="middle" class="label">Longest Streak</text>
    </g>
  </svg>`;

  return new NextResponse(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
