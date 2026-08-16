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

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="195" viewBox="0 0 300 195" fill="none">
    <style>
      .header { font: 700 16px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${colors.accent}; }
      .lang { font: 600 13px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${colors.text}; }
      .pct { font: 400 12px 'Segoe UI', Ubuntu, Sans-Serif; fill: #8b949e; }
    </style>
    <rect width="300" height="195" rx="10" fill="${colors.bg}" stroke="${colors.border}" stroke-width="1.5"/>

    <text x="20" y="32" class="header">💻 Most Used Languages</text>

    <!-- Language Progress Bars -->
    <g transform="translate(20, 50)">
      <!-- TypeScript -->
      <text x="0" y="15" class="lang">TypeScript</text>
      <text x="260" y="15" text-anchor="end" class="pct">45%</text>
      <rect x="0" y="24" width="260" height="8" rx="4" fill="#3178c6"/>

      <!-- JavaScript -->
      <text x="0" y="55" class="lang">JavaScript</text>
      <text x="260" y="55" text-anchor="end" class="pct">28%</text>
      <rect x="0" y="64" width="162" height="8" rx="4" fill="#f7df1e"/>

      <!-- Python -->
      <text x="0" y="95" class="lang">Python</text>
      <text x="260" y="95" text-anchor="end" class="pct">18%</text>
      <rect x="0" y="104" width="104" height="8" rx="4" fill="#3776ab"/>

      <!-- HTML/CSS -->
      <text x="0" y="135" class="lang">HTML / CSS</text>
      <text x="260" y="135" text-anchor="end" class="pct">9%</text>
      <rect x="0" y="144" width="52" height="8" rx="4" fill="#e34c26"/>
    </g>
  </svg>`;

  return new NextResponse(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
