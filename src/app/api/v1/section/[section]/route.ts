import { NextRequest, NextResponse } from 'next/server';
import {
  fetchContributionCalendar,
  fetchGitHubProfile,
  fetchRepoDetails,
  getLanguageColor,
  GitHubApiError,
} from '@/lib/github';
import {
  normalizeMode,
  normalizeSkin,
  normalizeStyle,
  normalizeWidget,
  renderAboutSection,
  renderErrorSvg,
  renderHeatmapSection,
  renderHeroSection,
  renderHighlightsSection,
  renderPortraitSection,
  renderProjectsSection,
  renderQuoteSection,
  renderRateLimitSvg,
  renderRepoArchSection,
  renderRepoFeatSection,
  renderRepoHeroSection,
  renderRepoInstallSection,
  renderSkinCardSection,
  renderSkinWidgetSection,
  renderSocialSection,
  renderStackSection,
  renderStatsSection,
  renderSystemScanSection,
  renderTrophySection,
  renderWordmarkSection,
  SectionRepoDetails,
  SectionUserData,
  SVG_CACHE_HEADERS,
  SVG_FALLBACK_HEADERS,
} from '@/lib/svgSectionEngine';

export const runtime = 'edge';

function mapProfileToUserData(profile: Awaited<ReturnType<typeof fetchGitHubProfile>>): SectionUserData {
  return {
    username: profile.user.login,
    name: profile.user.name || profile.user.login,
    bio: profile.user.bio || '',
    location: profile.user.location || '',
    company: profile.user.company || '',
    blog: profile.user.blog || '',
    twitter: profile.user.twitter_username || '',
    email: profile.user.email || '',
    followers: profile.user.followers,
    following: profile.user.following,
    publicRepos: profile.user.public_repos,
    totalStars: profile.totalStars,
    totalForks: profile.totalForks,
    repos: profile.repos.map((r) => ({
      name: r.name,
      full_name: r.full_name,
      description: r.description,
      language: r.language,
      stargazers_count: r.stargazers_count,
      forks_count: r.forks_count,
      html_url: r.html_url,
      topics: r.topics,
      license: r.license,
    })),
    languages: profile.languages.map((l) => ({
      name: l.name,
      bytes: l.count,
      pct: l.percentage,
      color: l.color || getLanguageColor(l.name),
    })),
  };
}

function mapRepoDetails(details: Awaited<ReturnType<typeof fetchRepoDetails>>): SectionRepoDetails {
  const totalBytes = Object.values(details.languages).reduce((sum, n) => sum + n, 0) || 1;
  const languages = Object.entries(details.languages)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 6)
    .map(([name, bytes]) => ({
      name,
      bytes,
      pct: Math.round((bytes / totalBytes) * 100),
      color: getLanguageColor(name),
    }));

  const topDirSet = new Set<string>();
  const topFiles: string[] = [];
  for (const item of details.tree) {
    if (!item.path.includes('/')) {
      if (item.type === 'tree') topDirSet.add(item.path);
      else topFiles.push(item.path);
    } else if (item.type === 'tree') {
      topDirSet.add(item.path.split('/')[0]);
    }
  }

  const readmeHeadings = details.readme
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => /^#{1,3}\s+/.test(line))
    .map((line) => line.replace(/^#{1,3}\s+/, '').replace(/[`*_#]/g, '').trim())
    .filter((h) => h.length > 2 && h.length < 48)
    .slice(0, 4);

  return {
    owner: details.repo.full_name.split('/')[0] || 'owner',
    repo: details.repo.name,
    fullName: details.repo.full_name,
    description: details.repo.description || '',
    stars: details.repo.stargazers_count,
    forks: details.repo.forks_count,
    openIssues: details.repo.open_issues_count,
    watchers: details.repo.watchers_count,
    license: details.repo.license?.spdx_id || details.repo.license?.name || '',
    defaultBranch: details.repo.default_branch || 'main',
    homepage: details.repo.homepage || '',
    topics: details.repo.topics || [],
    languages,
    topDirs: Array.from(topDirSet).slice(0, 8),
    topFiles: topFiles.slice(0, 20),
    readmeHeadings,
  };
}

function parseRepoParam(raw: string | null, fallbackUser: string): { owner: string; repo: string } {
  const cleaned = (raw || '').trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$/i, '').replace(/^\/+|\/+$/g, '');
  const parts = cleaned.split('/').filter(Boolean);
  if (parts.length >= 2) {
    return { owner: parts[0], repo: parts[1] };
  }
  return { owner: fallbackUser || 'octocat', repo: parts[0] || 'Hello-World' };
}

export async function GET(req: NextRequest, context: { params: { section: string } }) {
  const section = (context.params.section || 'hero').toLowerCase();
  const { searchParams } = new URL(req.url);

  const username = (searchParams.get('username') || searchParams.get('user') || 'octocat').trim();
  const theme = searchParams.get('theme') || 'default';
  const mode = normalizeMode(searchParams.get('mode'));
  const style = normalizeStyle(searchParams.get('style'));
  const skin = normalizeSkin(searchParams.get('skin'));
  const widget = normalizeWidget(searchParams.get('w'));
  const span = Math.min(4, Math.max(1, Number(searchParams.get('span') || '2') || 2));
  const index = Math.min(3, Math.max(0, Number(searchParams.get('i') || '0') || 0));
  const repoParam = searchParams.get('repo');

  const opts = { theme, mode, style, skin, widget, span, index, repo: repoParam || undefined };

  try {
    // Repository skin endpoints
    if (
      section === 'skin-repo-hero' ||
      section === 'skin-repo-install' ||
      section === 'skin-repo-feat' ||
      section === 'skin-repo-arch'
    ) {
      const { owner, repo } = parseRepoParam(repoParam, username);
      const details = await fetchRepoDetails(owner, repo);
      const mapped = mapRepoDetails(details);

      const svg =
        section === 'skin-repo-hero'
          ? renderRepoHeroSection(mapped, opts)
          : section === 'skin-repo-install'
          ? renderRepoInstallSection(mapped, opts)
          : section === 'skin-repo-feat'
          ? renderRepoFeatSection(mapped, opts)
          : renderRepoArchSection(mapped, opts);

      return new NextResponse(svg, { headers: SVG_CACHE_HEADERS });
    }

    // Heatmap only needs contribution calendar
    if (section === 'heatmap') {
      const contribs = await fetchContributionCalendar(username);
      return new NextResponse(renderHeatmapSection(username, contribs, opts), { headers: SVG_CACHE_HEADERS });
    }

    // Sections needing profile (+ optional calendar)
    const needsCalendar =
      section === 'stats' ||
      section === 'highlights' ||
      section === 'skin-card' ||
      section === 'skin-widget' ||
      section === 'portrait' ||
      section === 'system-scan' ||
      section === 'trophy';

    const [profile, contribs] = await Promise.all([
      fetchGitHubProfile(username),
      needsCalendar
        ? fetchContributionCalendar(username)
        : Promise.resolve({ totalContributions: 0, currentStreak: 0, longestStreak: 0, weeks: [] }),
    ]);

    const userData = mapProfileToUserData(profile);

    let svg: string;
    switch (section) {
      case 'hero':
      case 'skin-hero':
        svg = renderHeroSection(userData, opts);
        break;
      case 'stats':
        svg = renderStatsSection(userData, contribs, opts);
        break;
      case 'stack':
        svg = renderStackSection(userData, opts);
        break;
      case 'projects':
        svg = renderProjectsSection(userData, opts);
        break;
      case 'highlights':
        svg = renderHighlightsSection(userData, contribs, opts);
        break;
      case 'social':
        svg = renderSocialSection(userData, opts);
        break;
      case 'portrait':
        svg = renderPortraitSection(userData, contribs, opts);
        break;
      case 'about':
        svg = renderAboutSection(userData, opts);
        break;
      case 'wordmark':
        svg = renderWordmarkSection(userData, opts);
        break;
      case 'system-scan':
        svg = renderSystemScanSection(userData, contribs, opts);
        break;
      case 'trophy':
        svg = renderTrophySection(userData, contribs, opts);
        break;
      case 'quote':
        svg = renderQuoteSection(userData, opts);
        break;
      case 'skin-card':
        svg = renderSkinCardSection(userData, contribs, opts);
        break;
      case 'skin-widget':
        svg = renderSkinWidgetSection(userData, contribs, opts);
        break;
      default:
        return new NextResponse(renderErrorSvg(`Unknown section: ${section}`, theme, mode, skin), {
          status: 404,
          headers: SVG_CACHE_HEADERS,
        });
    }

    return new NextResponse(svg, { headers: SVG_CACHE_HEADERS });
  } catch (err) {
    if (err instanceof GitHubApiError && err.isRateLimit) {
      return new NextResponse(renderRateLimitSvg(theme, mode, skin), {
        status: 200,
        headers: SVG_FALLBACK_HEADERS,
      });
    }
    const message =
      err instanceof GitHubApiError ? err.message : 'GitHub data temporarily unavailable';
    return new NextResponse(renderErrorSvg(message, theme, mode, skin), {
      status: 200,
      headers: SVG_FALLBACK_HEADERS,
    });
  }
}
