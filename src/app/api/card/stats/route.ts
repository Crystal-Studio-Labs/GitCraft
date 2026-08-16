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
      .stat { font: 600 14px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${colors.text}; }
      .rank { font: 700 24px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${colors.accent}; }
      .subtext { font: 400 12px 'Segoe UI', Ubuntu, Sans-Serif; fill: #8b949e; }
    </style>
    <rect width="467" height="195" rx="10" fill="${colors.bg}" stroke="${colors.border}" stroke-width="1.5"/>
    
    <text x="25" y="35" class="header">⚡ ${username}'s GitHub Stats</text>

    <g transform="translate(25, 60)">
      <text x="0" y="20" class="stat">Total Stars Earned:</text>
      <text x="220" y="20" class="stat">1,420</text>

      <text x="0" y="45" class="stat">Total Commits (2026):</text>
      <text x="220" y="45" class="stat">2,850</text>

      <text x="0" y="70" class="stat">Total PRs Merged:</text>
      <text x="220" y="70" class="stat">340</text>

      <text x="0" y="95" class="stat">Contributed Repositories:</text>
      <text x="220" y="95" class="stat">68</text>
    </g>

    <!-- Rank Badge Circle -->
    <g transform="translate(370, 95)">
      <circle cx="0" cy="0" r="40" fill="none" stroke="${colors.accent}" stroke-width="4"/>
      <text x="0" y="8" text-anchor="middle" class="rank">A+</text>
      <text x="0" y="55" text-anchor="middle" class="subtext">GitRank</text>
    </g>
  </svg>`;

  return new NextResponse(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
