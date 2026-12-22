import { NextRequest, NextResponse } from 'next/server';
import { fetchContributionCalendar } from '@/lib/github';
import {
  escapeXml,
  formatNum,
  getLightAwareThemeColors,
  normalizeMode,
  normalizeStyle,
  SVG_CACHE_HEADERS,
} from '@/lib/svgSectionEngine';

export const runtime = 'edge';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const username = (searchParams.get('user') || searchParams.get('username') || 'octocat').trim();
  const theme = searchParams.get('theme') || 'default';
  const mode = normalizeMode(searchParams.get('mode'));
  const style = normalizeStyle(searchParams.get('style') || 'default');
  const colors = getLightAwareThemeColors(theme, mode);

  const calendar = await fetchContributionCalendar(username);
  const weeks = calendar.weeks.slice(-52);

  const cellSize = 13;
  const cellGap = 3;
  const colCount = Math.max(1, weeks.length);
  const width = Math.max(760, colCount * (cellSize + cellGap) + 48);
  const height = 7 * (cellSize + cellGap) + 74;

  const getLevelColor = (level: number) => {
    if (level <= 0) return mode === 'light' ? '#e2e8f0' : colors.bgSecondary;
    if (level === 1) return `${colors.accent}44`;
    if (level === 2) return `${colors.accent}80`;
    if (level === 3) return `${colors.accent}bf`;
    return colors.accent;
  };

  const snakePath =
    style === 'snake'
      ? `<path d="M 4 6 H ${Math.max(40, colCount * (cellSize + cellGap) - 8)} V ${3 * (cellSize + gapValue(cellGap)) + 6} H 4 V ${6 * (cellSize + gapValue(cellGap)) + 6} H ${Math.max(40, colCount * (cellSize + cellGap) - 8)}" fill="none" stroke="${colors.accentSecondary}" stroke-width="3" stroke-linecap="round" class="snake-line"/>`
      : '';

  const cells = weeks
    .map((week, wi) =>
      week.contributionDays
        .slice(0, 7)
        .map((day, di) => {
          const x = wi * (cellSize + cellGap);
          const y = di * (cellSize + cellGap);
          const delay = ((wi * 0.025 + di * 0.02) % 2.4).toFixed(2);
          const cls = style === 'pulse' ? ` class="pulse-cell" style="animation-delay:${delay}s"` : '';
          return `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" rx="2.5" fill="${getLevelColor(day.level)}" stroke="${colors.border}" stroke-width="0.4"${cls}><title>${escapeXml(day.date)}: ${day.contributionCount} contributions</title></rect>`;
        })
        .join('\n    ')
    )
    .join('\n    ');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img">
  <style>
    @keyframes pulseCell { 0%, 100% { opacity: 0.72; } 50% { opacity: 1; } }
    @keyframes snakeDash { to { stroke-dashoffset: -48; } }
    .pulse-cell { animation: pulseCell 2.6s ease-in-out infinite; }
    .snake-line { stroke-dasharray: 10 8; animation: snakeDash 1.9s linear infinite; }
    text { font-family: 'Inter','Segoe UI',system-ui,Ubuntu,sans-serif; }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation: none !important; transition: none !important; }
    }
  </style>
  <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="10" fill="${colors.bg}" stroke="${colors.border}" stroke-width="2"/>

  <text x="24" y="28" font-size="13" font-weight="700" fill="${colors.text}">${escapeXml(username)}'s Contribution Graph</text>
  <text x="${width - 24}" y="28" text-anchor="end" font-size="11" fill="${colors.textMuted}">${formatNum(calendar.totalContributions)} contributions • ${calendar.currentStreak}d streak</text>

  <g transform="translate(24, 42)">
    ${cells || `<text x="0" y="54" font-size="12" fill="${colors.textMuted}">No public contribution data returned for @${escapeXml(username)}.</text>`}
    ${snakePath}
  </g>

  <text x="24" y="${height - 12}" font-size="9" fill="${colors.textMuted}">Longest streak: ${calendar.longestStreak} days • Live GitHub Calendar</text>
  <g transform="translate(${width - 134}, ${height - 22})">
    <text x="0" y="10" font-size="8.5" fill="${colors.textMuted}">Less</text>
    ${[0, 1, 2, 3, 4]
      .map(
        (l, i) =>
          `<rect x="${28 + i * 14}" y="1" width="11" height="11" rx="2" fill="${getLevelColor(l)}" stroke="${colors.border}" stroke-width="0.4"/>`
      )
      .join('')}
    <text x="103" y="10" font-size="8.5" fill="${colors.textMuted}">More</text>
  </g>
</svg>`;

  return new NextResponse(svg, { headers: SVG_CACHE_HEADERS });
}

function gapValue(v: number): number {
  return v;
}
