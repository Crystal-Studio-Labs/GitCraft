import { NextRequest, NextResponse } from 'next/server';
import { fetchGitHubProfile, getLanguageColor, GitHubApiError } from '@/lib/github';
import {
  escapeXml,
  formatNum,
  getLightAwareThemeColors,
  normalizeMode,
  renderErrorSvg,
  renderRateLimitSvg,
  SVG_CACHE_HEADERS,
  SVG_FALLBACK_HEADERS,
  truncate,
} from '@/lib/svgSectionEngine';

export const runtime = 'edge';

async function loadAvatarDataUri(avatarUrl: string): Promise<string> {
  try {
    const res = await fetch(avatarUrl);
    if (!res.ok) return '';
    const contentType = res.headers.get('content-type') || 'image/png';
    const buf = await res.arrayBuffer();
    const bytes = new Uint8Array(buf);
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return `data:${contentType};base64,${btoa(binary)}`;
  } catch {
    return '';
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const username = (searchParams.get('user') || searchParams.get('username') || 'octocat').trim();
  const theme = searchParams.get('theme') || 'default';
  const mode = normalizeMode(searchParams.get('mode'));
  const colors = getLightAwareThemeColors(theme, mode);

  try {
    const profile = await fetchGitHubProfile(username);
    const user = profile.user;
    const topLangs = profile.languages.slice(0, 4);
    const name = user.name || user.login;
    const bio = user.bio || '';
    const avatarSrc = await loadAvatarDataUri(user.avatar_url);

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="310" viewBox="0 0 440 310" role="img">
  <defs>
    <clipPath id="avatar-clip"><circle cx="55" cy="56" r="34"/></clipPath>
    <linearGradient id="header-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${colors.accent}" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="${colors.accentSecondary}" stop-opacity="0.06"/>
    </linearGradient>
  </defs>
  <style>text { font-family: 'Inter','Segoe UI',system-ui,Ubuntu,sans-serif; }</style>

  <rect x="1" y="1" width="438" height="308" rx="10" fill="${colors.bg}"/>
  <rect x="1" y="1" width="438" height="308" rx="10" fill="url(#header-grad)" stroke="${colors.border}" stroke-width="2"/>

  <rect x="2" y="2" width="436" height="96" rx="9" fill="${colors.bgSecondary}" opacity="0.65"/>

  ${
    avatarSrc
      ? `<image href="${avatarSrc}" x="21" y="22" width="68" height="68" clip-path="url(#avatar-clip)"/>`
      : `<circle cx="55" cy="56" r="34" fill="${colors.accent}" opacity="0.22"/><text x="55" y="63" text-anchor="middle" font-size="22" font-weight="800" fill="${colors.accent}">${escapeXml(name.slice(0, 2).toUpperCase())}</text>`
  }
  <circle cx="55" cy="56" r="35" fill="none" stroke="${colors.accent}" stroke-width="2.5"/>

  <text x="106" y="46" font-size="18" font-weight="800" fill="${colors.text}">${escapeXml(truncate(name, 24))}</text>
  <text x="106" y="65" font-size="12" fill="${colors.accent}">@${escapeXml(user.login)}</text>
  <text x="418" y="26" text-anchor="end" font-size="8.5" fill="${colors.textMuted}">${mode.toUpperCase()}</text>
  ${bio ? `<text x="106" y="84" font-size="10.5" fill="${colors.textMuted}">${escapeXml(truncate(bio, 46))}</text>` : ''}

  <g transform="translate(20, 114)">
    ${[
      { label: 'REPOS', value: formatNum(user.public_repos), color: colors.accent },
      { label: 'STARS', value: formatNum(profile.totalStars), color: '#f59e0b' },
      { label: 'FORKS', value: formatNum(profile.totalForks), color: colors.accentSecondary },
      { label: 'FOLLOWERS', value: formatNum(user.followers), color: '#f43f5e' },
    ]
      .map(
        (s, i) => `
    <g transform="translate(${i * 102}, 0)">
      <rect width="94" height="52" rx="7" fill="${colors.bgSecondary}" stroke="${colors.border}" stroke-width="1"/>
      <text x="47" y="24" text-anchor="middle" font-size="18" font-weight="800" fill="${s.color}">${s.value}</text>
      <text x="47" y="41" text-anchor="middle" font-size="8.5" fill="${colors.textMuted}">${s.label}</text>
    </g>`
      )
      .join('')}
  </g>

  <text x="20" y="194" font-size="11" font-weight="700" fill="${colors.text}">Top Languages</text>
  <g transform="translate(20, 206)">
    ${
      topLangs.length > 0
        ? topLangs
            .map((lang, i) => {
              const barWidth = Math.max(4, Math.round((lang.percentage / 100) * 280));
              const langColor = lang.color || getLanguageColor(lang.name) || colors.accent;
              return `
    <text x="0" y="${i * 21 + 11}" font-size="10" fill="${colors.text}">${escapeXml(truncate(lang.name, 14))}</text>
    <rect x="94" y="${i * 21 + 3}" width="280" height="9" rx="4" fill="${colors.bgSecondary}"/>
    <rect x="94" y="${i * 21 + 3}" width="${barWidth}" height="9" rx="4" fill="${langColor}"/>
    <text x="400" y="${i * 21 + 11}" text-anchor="end" font-size="10" fill="${colors.textMuted}">${lang.percentage}%</text>`;
            })
            .join('')
        : `<text x="0" y="16" font-size="10" fill="${colors.textMuted}">No public repository language data yet.</text>`
    }
  </g>

  <text x="220" y="298" text-anchor="middle" font-size="8" fill="${colors.textMuted}">Live GitHub profile • Generated by GitCraft</text>
</svg>`;

    return new NextResponse(svg, { headers: SVG_CACHE_HEADERS });
  } catch (err) {
    if (err instanceof GitHubApiError && err.isRateLimit) {
      return new NextResponse(renderRateLimitSvg(theme, mode), { status: 200, headers: SVG_FALLBACK_HEADERS });
    }
    const message = err instanceof GitHubApiError ? err.message : 'User not found';
    return new NextResponse(renderErrorSvg(message, theme, mode), { status: 200, headers: SVG_FALLBACK_HEADERS });
  }
}
