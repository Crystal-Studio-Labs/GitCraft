import { NextRequest, NextResponse } from 'next/server';
import { getSvgTheme, LANG_COLORS } from '@/lib/svgThemes';

export const runtime = 'edge';

async function fetchJson(url: string) {
  const res = await fetch(url, { headers: { 'User-Agent': 'GitCraft-Card-API' } });
  if (!res.ok) return null;
  return res.json();
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const username = searchParams.get('user') || 'octocat';
  const theme = searchParams.get('theme') || 'default';
  const colors = getSvgTheme(theme);

  // Fetch GitHub data
  const [user, repos] = await Promise.all([
    fetchJson(`https://api.github.com/users/${username}`),
    fetchJson(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`),
  ]);

  if (!user) {
    return new NextResponse(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="200"><rect width="400" height="200" fill="${colors.bg}" rx="12"/><text x="200" y="105" text-anchor="middle" fill="${colors.textMuted}" font-family="sans-serif" font-size="14">User not found</text></svg>`, {
      headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'public, max-age=300' },
    });
  }

  const totalStars = (repos || []).reduce((sum: number, r: any) => sum + (r.stargazers_count || 0), 0);
  const totalForks = (repos || []).reduce((sum: number, r: any) => sum + (r.forks_count || 0), 0);
  const repoCount = user.public_repos || 0;
  const followers = user.followers || 0;

  // Language breakdown
  const langMap: Record<string, number> = {};
  const topRepos = (repos || []).slice(0, 10);
  for (const repo of topRepos) {
    try {
      const langs = await fetchJson(`https://api.github.com/repos/${username}/${repo.name}/languages`);
      if (langs) Object.entries(langs).forEach(([l, b]: [string, any]) => { langMap[l] = (langMap[l] || 0) + b; });
    } catch {}
  }
  const totalBytes = Object.values(langMap).reduce((a, b) => a + b, 0) || 1;
  const topLangs = Object.entries(langMap).sort(([, a], [, b]) => b - a).slice(0, 4);

  const name = user.name || username;
  const bio = user.bio || '';
  const avatarUrl = user.avatar_url;

  // Fetch avatar
  let avatarBase64 = '';
  try {
    const avatarRes = await fetch(avatarUrl);
    const buf = await avatarRes.arrayBuffer();
    const bytes = new Uint8Array(buf);
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    avatarBase64 = btoa(binary);
  } catch {}

  const avatarSrc = avatarBase64 ? `data:image/png;base64,${avatarBase64}` : '';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="300" viewBox="0 0 420 300">
  <defs>
    <clipPath id="avatar-clip"><circle cx="55" cy="55" r="35"/></clipPath>
    <linearGradient id="header-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${colors.accent}" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="${colors.accentSecondary}" stop-opacity="0.05"/>
    </linearGradient>
  </defs>

  <!-- Background -->
  <rect width="420" height="300" rx="12" fill="${colors.bg}"/>
  <rect width="420" height="300" rx="12" fill="url(#header-grad)"/>
  <rect width="420" height="300" rx="12" fill="none" stroke="${colors.border}" stroke-width="1.5"/>

  <!-- Header bar -->
  <rect width="420" height="90" rx="12" fill="${colors.bgSecondary}" opacity="0.5"/>
  <rect y="78" width="420" height="12" fill="${colors.bgSecondary}" opacity="0.5"/>

  <!-- Avatar -->
  ${avatarSrc ? `<image href="${avatarSrc}" x="20" y="20" width="70" height="70" clip-path="url(#avatar-clip)"/>` : `<circle cx="55" cy="55" r="35" fill="${colors.accent}" opacity="0.2"/>`}
  <circle cx="55" cy="55" r="36" fill="none" stroke="${colors.accent}" stroke-width="2.5"/>

  <!-- Name & Username -->
  <text x="105" y="45" font-family="'Segoe UI',Ubuntu,sans-serif" font-size="18" font-weight="800" fill="${colors.text}">${escapeXml(name)}</text>
  <text x="105" y="65" font-family="'Segoe UI',Ubuntu,sans-serif" font-size="12" fill="${colors.accent}">@${escapeXml(username)}</text>

  <!-- Bio -->
  ${bio ? `<text x="105" y="82" font-family="'Segoe UI',Ubuntu,sans-serif" font-size="10" fill="${colors.textMuted}">${escapeXml(bio.substring(0, 50))}${bio.length > 50 ? '...' : ''}</text>` : ''}

  <!-- Stats Row -->
  <g transform="translate(20, 110)">
    ${[
      { label: 'Repos', value: String(repoCount), color: colors.accent },
      { label: 'Stars', value: String(totalStars), color: '#fbbf24' },
      { label: 'Forks', value: String(totalForks), color: colors.accentSecondary },
      { label: 'Followers', value: String(followers), color: '#f87171' },
    ].map((s, i) => `
    <g transform="translate(${i * 100}, 0)">
      <rect width="90" height="50" rx="8" fill="${colors.bgSecondary}" stroke="${colors.border}" stroke-width="1"/>
      <text x="45" y="22" text-anchor="middle" font-family="'Segoe UI',Ubuntu,sans-serif" font-size="18" font-weight="800" fill="${s.color}">${s.value}</text>
      <text x="45" y="40" text-anchor="middle" font-family="'Segoe UI',Ubuntu,sans-serif" font-size="9" fill="${colors.textMuted}">${s.label}</text>
    </g>`).join('')}
  </g>

  <!-- Languages -->
  <text x="20" y="195" font-family="'Segoe UI',Ubuntu,sans-serif" font-size="11" font-weight="700" fill="${colors.text}">Top Languages</text>
  <g transform="translate(20, 205)">
    ${topLangs.map(([lang, bytes], i) => {
      const pct = Math.round((bytes / totalBytes) * 100);
      const barWidth = pct * 2.6;
      const langColor = LANG_COLORS[lang] || colors.accent;
      return `
    <text x="0" y="${i * 22 + 12}" font-family="'Segoe UI',Ubuntu,sans-serif" font-size="10" fill="${colors.text}">${escapeXml(lang)}</text>
    <text x="380" y="${i * 22 + 12}" text-anchor="end" font-family="'Segoe UI',Ubuntu,sans-serif" font-size="10" fill="${colors.textMuted}">${pct}%</text>
    <rect x="90" y="${i * 22 + 3}" width="280" height="10" rx="5" fill="${colors.bgSecondary}"/>
    <rect x="90" y="${i * 22 + 3}" width="${barWidth}" height="10" rx="5" fill="${langColor}"/>`;
    }).join('')}
  </g>

  <!-- Footer -->
  <text x="210" y="292" text-anchor="middle" font-family="'Segoe UI',Ubuntu,sans-serif" font-size="8" fill="${colors.textMuted}">Generated by GitCraft</text>
</svg>`;

  return new NextResponse(svg, {
    headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'public, max-age=3600, s-maxage=3600' },
  });
}

function escapeXml(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}
