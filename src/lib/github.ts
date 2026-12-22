/**
 * GitCraft GitHub & WakaTime Data Client
 * Works on both Node/Edge server runtimes and browser clients (pure fetch, no Node-only APIs).
 * Includes an in-memory TTL cache (5–15 min) and honest zero/null fallbacks (no Math.random mocks).
 */

export interface GitHubUser {
  login: string;
  id: number;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  location: string | null;
  company: string | null;
  blog: string | null;
  twitter_username: string | null;
  email: string | null;
  public_repos: number;
  public_gists: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  watchers_count: number;
  open_issues_count: number;
  topics?: string[];
  fork: boolean;
  archived: boolean;
  default_branch: string;
  license?: { name: string; spdx_id: string } | null;
  pushed_at: string;
  created_at: string;
  updated_at: string;
}

export interface LanguageBreakdown {
  name: string;
  count: number;
  percentage: number;
  color: string;
}

export interface GitHubProfileData {
  user: GitHubUser;
  repos: GitHubRepo[];
  languages: LanguageBreakdown[];
  totalStars: number;
  totalForks: number;
  topRepo: GitHubRepo | null;
}

export interface ContributionDay {
  date: string;
  contributionCount: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionWeek {
  contributionDays: ContributionDay[];
}

export interface ContributionCalendar {
  totalContributions: number;
  currentStreak: number;
  longestStreak: number;
  weeks: ContributionWeek[];
}

export interface RepoTreeItem {
  path: string;
  mode: string;
  type: 'blob' | 'tree' | 'commit';
  sha: string;
  size?: number;
  url?: string;
}

export interface RepoDetails {
  repo: GitHubRepo;
  languages: Record<string, number>;
  readme: string;
  tree: RepoTreeItem[];
  truncatedTree: boolean;
}

export interface WakaLanguage {
  name: string;
  total_seconds: number;
  percent: number;
  text: string;
  digital?: string;
  color?: string;
}

export interface WakaStats {
  username: string;
  human_readable_total: string;
  human_readable_daily_average: string;
  total_seconds: number;
  daily_average: number;
  range: string;
  languages: WakaLanguage[];
  editors: WakaLanguage[];
  operating_systems: WakaLanguage[];
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  Rust: '#dea584',
  Go: '#00ADD8',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  'C#': '#178600',
  Ruby: '#701516',
  PHP: '#4F5D95',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  Dart: '#00B4AB',
  HTML: '#e34c26',
  CSS: '#563d7c',
  SCSS: '#c6538c',
  Vue: '#41b883',
  Svelte: '#ff3e00',
  Shell: '#89e051',
  Dockerfile: '#384d54',
  Jupyter: '#DA5B0B',
  'Jupyter Notebook': '#DA5B0B',
  MDX: '#fcb32c',
  Markdown: '#083fa1',
  Astro: '#ff5a03',
  Zig: '#ec915c',
  Elixir: '#6e4a7e',
  Lua: '#000080',
  Haskell: '#5e5086',
  Scala: '#c22d40',
  R: '#198CE7',
  SQL: '#e38c00',
  YAML: '#cb171e',
  JSON: '#292929',
};

export function getLanguageColor(language: string): string {
  return LANGUAGE_COLORS[language] || '#8b949e';
}

// In-memory LRU cache with stale-fallback support
interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const CACHE_DEFAULT_TTL_MS = 10 * 60 * 1000; // 10 minutes
const CACHE_LONG_TTL_MS = 15 * 60 * 1000; // 15 minutes
const CACHE_SHORT_TTL_MS = 5 * 60 * 1000; // 5 minutes
const cache = new Map<string, CacheEntry<unknown>>();
const MAX_CACHE_ENTRIES = 250;

export class GitHubApiError extends Error {
  status: number;
  isRateLimit: boolean;

  constructor(message: string, status: number, isRateLimit = false) {
    super(message);
    this.name = 'GitHubApiError';
    this.status = status;
    this.isRateLimit = isRateLimit;
  }
}

function getCached<T>(key: string): T | null {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    return null;
  }
  // Promote in LRU order
  cache.delete(key);
  cache.set(key, entry);
  return entry.value as T;
}

function getStaleCached<T>(key: string): T | null {
  const entry = cache.get(key);
  if (!entry) return null;
  cache.delete(key);
  cache.set(key, entry);
  return entry.value as T;
}

function setCached<T>(key: string, value: T, ttlMs: number = CACHE_DEFAULT_TTL_MS): void {
  if (cache.has(key)) {
    cache.delete(key);
  } else if (cache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = cache.keys().next().value;
    if (oldestKey) cache.delete(oldestKey);
  }
  cache.set(key, { value, expiresAt: Date.now() + ttlMs });
}

// Token pool & rate-limit cooldown rotation (GITHUB_TOKENS comma-separated or GITHUB_TOKEN)
const TOKEN_COOLDOWN_MS = 15 * 60 * 1000;
const tokenCooldowns = new Map<string, number>();
let tokenCursor = 0;

function getTokenPool(explicitToken?: string): string[] {
  const tokens: string[] = [];
  if (explicitToken && explicitToken.trim()) {
    tokens.push(explicitToken.trim());
  }
  if (typeof process !== 'undefined' && process.env) {
    if (process.env.GITHUB_TOKENS) {
      for (const raw of process.env.GITHUB_TOKENS.split(',')) {
        const t = raw.trim();
        if (t && !tokens.includes(t)) tokens.push(t);
      }
    }
    if (process.env.GITHUB_TOKEN) {
      const t = process.env.GITHUB_TOKEN.trim();
      if (t && !tokens.includes(t)) tokens.push(t);
    }
  }
  return tokens;
}

function resolveToken(token?: string): string | undefined {
  const pool = getTokenPool(token);
  const now = Date.now();
  for (let i = 0; i < pool.length; i++) {
    const candidate = pool[(tokenCursor + i) % pool.length];
    const until = tokenCooldowns.get(candidate) || 0;
    if (now >= until) {
      return candidate;
    }
  }
  return pool[0];
}

function buildGitHubHeaders(token?: string): HeadersInit {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
  };
  // Only set User-Agent on server/edge; browsers forbid overriding it
  if (typeof window === 'undefined') {
    headers['User-Agent'] = 'GitCraft-Studio/1.0';
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

async function fetchGitHubWithRotation(
  url: string,
  init?: Omit<RequestInit, 'headers'> & { headers?: Record<string, string> },
  explicitToken?: string
): Promise<Response> {
  const pool = getTokenPool(explicitToken);
  const now = Date.now();
  const candidates: Array<string | undefined> = [];

  for (let i = 0; i < pool.length; i++) {
    const idx = (tokenCursor + i) % pool.length;
    const t = pool[idx];
    if ((tokenCooldowns.get(t) || 0) <= now) {
      candidates.push(t);
    }
  }
  if (candidates.length === 0) {
    candidates.push(undefined);
  }

  let lastRes: Response | null = null;
  for (let i = 0; i < candidates.length; i++) {
    const activeToken = candidates[i];
    const mergedHeaders: Record<string, string> = {
      ...(buildGitHubHeaders(activeToken) as Record<string, string>),
      ...(init?.headers || {}),
    };
    const res = await fetch(url, { ...init, headers: mergedHeaders });
    lastRes = res;

    if (res.status === 403 || res.status === 429) {
      if (activeToken) {
        tokenCooldowns.set(activeToken, Date.now() + TOKEN_COOLDOWN_MS);
        tokenCursor = (tokenCursor + 1) % Math.max(1, pool.length);
      }
      continue;
    }
    return res;
  }

  return lastRes as Response;
}

function decodeBase64Utf8(base64: string): string {
  const clean = base64.replace(/\s+/g, '');
  try {
    if (typeof atob === 'function') {
      const binary = atob(clean);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      return new TextDecoder('utf-8').decode(bytes);
    }
    if (typeof Buffer !== 'undefined') {
      return Buffer.from(clean, 'base64').toString('utf-8');
    }
  } catch {
    return '';
  }
  return '';
}

function emptyCalendar(): ContributionCalendar {
  return {
    totalContributions: 0,
    currentStreak: 0,
    longestStreak: 0,
    weeks: [],
  };
}

function computeStreaksFromDays(days: ContributionDay[]): {
  totalContributions: number;
  currentStreak: number;
  longestStreak: number;
} {
  if (days.length === 0) {
    return { totalContributions: 0, currentStreak: 0, longestStreak: 0 };
  }

  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  let totalContributions = 0;
  let longestStreak = 0;
  let running = 0;

  for (const d of sorted) {
    totalContributions += d.contributionCount;
    if (d.contributionCount > 0) {
      running += 1;
      if (running > longestStreak) longestStreak = running;
    } else {
      running = 0;
    }
  }

  // Current streak: walk backwards from the last day.
  // Allow today (last entry) to have 0 contributions without breaking an active streak from yesterday.
  let currentStreak = 0;
  let idx = sorted.length - 1;
  if (idx >= 0 && sorted[idx].contributionCount === 0) {
    idx -= 1;
  }
  while (idx >= 0 && sorted[idx].contributionCount > 0) {
    currentStreak += 1;
    idx -= 1;
  }

  return { totalContributions, currentStreak, longestStreak };
}

function groupDaysIntoWeeks(days: ContributionDay[]): ContributionWeek[] {
  if (days.length === 0) return [];
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const weeks: ContributionWeek[] = [];
  let currentWeek: ContributionDay[] = [];

  for (const day of sorted) {
    const dow = new Date(`${day.date}T00:00:00Z`).getUTCDay(); // 0 = Sun
    if (dow === 0 && currentWeek.length > 0) {
      weeks.push({ contributionDays: currentWeek });
      currentWeek = [];
    }
    currentWeek.push(day);
  }
  if (currentWeek.length > 0) {
    weeks.push({ contributionDays: currentWeek });
  }
  return weeks;
}

function mapLevel(rawLevel: unknown, count: number): 0 | 1 | 2 | 3 | 4 {
  if (typeof rawLevel === 'number' && rawLevel >= 0 && rawLevel <= 4) {
    return rawLevel as 0 | 1 | 2 | 3 | 4;
  }
  if (typeof rawLevel === 'string') {
    switch (rawLevel) {
      case 'FIRST_QUARTILE':
        return 1;
      case 'SECOND_QUARTILE':
        return 2;
      case 'THIRD_QUARTILE':
        return 3;
      case 'FOURTH_QUARTILE':
        return 4;
      default:
        return 0;
    }
  }
  if (count <= 0) return 0;
  if (count <= 3) return 1;
  if (count <= 6) return 2;
  if (count <= 9) return 3;
  return 4;
}

/**
 * Fetch a GitHub user profile, up to 100 public repositories, language breakdown,
 * total stars/forks, and top repository.
 */
export async function fetchGitHubProfile(
  username: string,
  token?: string
): Promise<GitHubProfileData> {
  const cleanUser = username.trim().replace(/^@/, '');
  if (!cleanUser) {
    throw new Error('GitHub username is required');
  }

  const cacheKey = `profile:${cleanUser.toLowerCase()}:${resolveToken(token) ? 'auth' : 'anon'}`;
  const cached = getCached<GitHubProfileData>(cacheKey);
  if (cached) return cached;

  const encoded = encodeURIComponent(cleanUser);

  try {
    const [userRes, reposRes] = await Promise.all([
      fetchGitHubWithRotation(`https://api.github.com/users/${encoded}`, undefined, token),
      fetchGitHubWithRotation(`https://api.github.com/users/${encoded}/repos?per_page=100&sort=updated`, undefined, token),
    ]);

    if (!userRes.ok) {
      if (userRes.status === 404) {
        throw new GitHubApiError(`User "@${cleanUser}" not found`, 404, false);
      }
      if (userRes.status === 403 || userRes.status === 429) {
        throw new GitHubApiError('Rate limit reached', userRes.status, true);
      }
      if (userRes.status === 503 || userRes.status >= 500) {
        throw new GitHubApiError('GitHub temporarily unavailable', userRes.status, false);
      }
      throw new GitHubApiError('Unable to fetch GitHub profile', userRes.status, false);
    }

    const user = (await userRes.json()) as GitHubUser;
    const rawRepos = reposRes.ok ? ((await reposRes.json()) as GitHubRepo[]) : [];
    const repos = Array.isArray(rawRepos)
      ? [...rawRepos].sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0))
      : [];

    let totalStars = 0;
    let totalForks = 0;
    const langCounts: Record<string, number> = {};

    for (const repo of repos) {
      totalStars += repo.stargazers_count || 0;
      totalForks += repo.forks_count || 0;
      if (repo.language) {
        langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
      }
    }

    const totalLangRepos = Object.values(langCounts).reduce((sum, n) => sum + n, 0) || 1;
    const languages: LanguageBreakdown[] = Object.entries(langCounts)
      .sort(([, a], [, b]) => b - a)
      .map(([name, count]) => ({
        name,
        count,
        percentage: Math.round((count / totalLangRepos) * 1000) / 10,
        color: getLanguageColor(name),
      }));

    const topRepo = repos.length > 0 ? repos[0] : null;

    const result: GitHubProfileData = {
      user,
      repos,
      languages,
      totalStars,
      totalForks,
      topRepo,
    };

    setCached(cacheKey, result, CACHE_DEFAULT_TTL_MS);
    return result;
  } catch (err) {
    const stale = getStaleCached<GitHubProfileData>(cacheKey);
    if (stale) return stale;
    if (err instanceof GitHubApiError) throw err;
    throw new GitHubApiError('GitHub temporarily unavailable', 503, false);
  }
}

/**
 * Fetch a GitHub user's 52-week contribution calendar.
 * 1. Uses GitHub GraphQL `contributionsCollection` when `token || process.env.GITHUB_TOKEN` is available.
 * 2. Falls back to zero-token public API `https://github-contributions-api.jogruber.de/v4/<user>?y=last`.
 * 3. Returns an honest empty/zeroed calendar if both fail (no fake random data).
 */
export async function fetchContributionCalendar(
  username: string,
  token?: string
): Promise<ContributionCalendar> {
  const cleanUser = username.trim().replace(/^@/, '');
  if (!cleanUser) return emptyCalendar();

  const resolvedToken = resolveToken(token);
  const cacheKey = `calendar:${cleanUser.toLowerCase()}:${resolvedToken ? 'gql' : 'pub'}`;
  const cached = getCached<ContributionCalendar>(cacheKey);
  if (cached) return cached;

  // 1. Try authenticated GitHub GraphQL API
  if (resolvedToken) {
    try {
      const query = `
        query($login: String!) {
          user(login: $login) {
            contributionsCollection {
              contributionCalendar {
                totalContributions
                weeks {
                  contributionDays {
                    date
                    contributionCount
                    contributionLevel
                  }
                }
              }
            }
          }
        }
      `;
      const res = await fetchGitHubWithRotation(
        'https://api.github.com/graphql',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query, variables: { login: cleanUser } }),
        },
        resolvedToken
      );

      if (res.ok) {
        const json = await res.json();
        const cal = json?.data?.user?.contributionsCollection?.contributionCalendar;
        if (cal && Array.isArray(cal.weeks)) {
          const weeks: ContributionWeek[] = cal.weeks.map(
            (w: { contributionDays?: Array<{ date: string; contributionCount: number; contributionLevel?: string }> }) => ({
              contributionDays: (w.contributionDays || []).map((d) => ({
                date: d.date,
                contributionCount: Number(d.contributionCount) || 0,
                level: mapLevel(d.contributionLevel, Number(d.contributionCount) || 0),
              })),
            })
          );
          const allDays = weeks.flatMap((w) => w.contributionDays);
          const computed = computeStreaksFromDays(allDays);
          const result: ContributionCalendar = {
            totalContributions:
              typeof cal.totalContributions === 'number'
                ? cal.totalContributions
                : computed.totalContributions,
            currentStreak: computed.currentStreak,
            longestStreak: computed.longestStreak,
            weeks,
          };
          setCached(cacheKey, result, CACHE_LONG_TTL_MS);
          return result;
        }
      }
    } catch {
      // Fall through to zero-token public API
    }
  }

  // 2. Zero-token public fallback API
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(cleanUser)}?y=last`,
      {
        headers: typeof window === 'undefined' ? { 'User-Agent': 'GitCraft-Studio/1.0' } : undefined,
      }
    );
    if (res.ok) {
      const json = await res.json();
      const contributions = Array.isArray(json?.contributions) ? json.contributions : [];
      const days: ContributionDay[] = contributions.map(
        (c: { date: string; count: number; level?: number }) => {
          const count = Number(c.count) || 0;
          return {
            date: c.date,
            contributionCount: count,
            level: mapLevel(c.level, count),
          };
        }
      );

      if (days.length > 0) {
        const computed = computeStreaksFromDays(days);
        const totalFromApi =
          typeof json?.total?.lastYear === 'number'
            ? json.total.lastYear
            : computed.totalContributions;
        const result: ContributionCalendar = {
          totalContributions: totalFromApi,
          currentStreak: computed.currentStreak,
          longestStreak: computed.longestStreak,
          weeks: groupDaysIntoWeeks(days),
        };
        setCached(cacheKey, result, CACHE_LONG_TTL_MS);
        return result;
      }
    }
  } catch {
    // Fall through to honest empty state
  }

  // 3. Serve last good cached calendar if available, else honest zeroed state
  const stale = getStaleCached<ContributionCalendar>(cacheKey);
  if (stale) return stale;

  const empty = emptyCalendar();
  setCached(cacheKey, empty, CACHE_SHORT_TTL_MS);
  return empty;
}

/**
 * Fetch repository metadata, languages byte counts, decoded README markdown,
 * and recursive file tree (`git/trees/HEAD?recursive=1`).
 */
export async function fetchRepoDetails(
  owner: string,
  repo: string,
  token?: string
): Promise<RepoDetails> {
  const cleanOwner = owner.trim().replace(/^@/, '');
  const cleanRepo = repo.trim().replace(/\.git$/, '');
  if (!cleanOwner || !cleanRepo) {
    throw new Error('Both repository owner and name are required');
  }

  const cacheKey = `repo:${cleanOwner.toLowerCase()}/${cleanRepo.toLowerCase()}:${resolveToken(token) ? 'auth' : 'anon'}`;
  const cached = getCached<RepoDetails>(cacheKey);
  if (cached) return cached;

  const base = `https://api.github.com/repos/${encodeURIComponent(cleanOwner)}/${encodeURIComponent(cleanRepo)}`;

  try {
    const [repoRes, langsRes, readmeRes, treeRes] = await Promise.all([
      fetchGitHubWithRotation(base, undefined, token),
      fetchGitHubWithRotation(`${base}/languages`, undefined, token),
      fetchGitHubWithRotation(`${base}/readme`, undefined, token),
      fetchGitHubWithRotation(`${base}/git/trees/HEAD?recursive=1`, undefined, token),
    ]);

    if (!repoRes.ok) {
      if (repoRes.status === 404) {
        throw new GitHubApiError(`Repository "${cleanOwner}/${cleanRepo}" not found`, 404, false);
      }
      if (repoRes.status === 403 || repoRes.status === 429) {
        throw new GitHubApiError('Rate limit reached', repoRes.status, true);
      }
      if (repoRes.status === 503 || repoRes.status >= 500) {
        throw new GitHubApiError('GitHub temporarily unavailable', repoRes.status, false);
      }
      throw new GitHubApiError('Unable to fetch repository', repoRes.status, false);
    }

    const repoData = (await repoRes.json()) as GitHubRepo;
    const languages = langsRes.ok ? ((await langsRes.json()) as Record<string, number>) : {};

    let readme = '';
    if (readmeRes.ok) {
      const readmeJson = await readmeRes.json();
      if (readmeJson?.content && readmeJson.encoding === 'base64') {
        readme = decodeBase64Utf8(readmeJson.content);
      } else if (typeof readmeJson?.content === 'string') {
        readme = readmeJson.content;
      }
    }

    let tree: RepoTreeItem[] = [];
    let truncatedTree = false;
    if (treeRes.ok) {
      const treeJson = await treeRes.json();
      if (Array.isArray(treeJson?.tree)) {
        tree = treeJson.tree as RepoTreeItem[];
      }
      truncatedTree = Boolean(treeJson?.truncated);
    }

    const result: RepoDetails = {
      repo: repoData,
      languages,
      readme,
      tree,
      truncatedTree,
    };

    setCached(cacheKey, result, CACHE_DEFAULT_TTL_MS);
    return result;
  } catch (err) {
    const stale = getStaleCached<RepoDetails>(cacheKey);
    if (stale) return stale;
    if (err instanceof GitHubApiError) throw err;
    throw new GitHubApiError('GitHub temporarily unavailable', 503, false);
  }
}

/**
 * Fetch public WakaTime coding stats for the last 7 days.
 * Returns null cleanly if user is private, missing, or request fails.
 */
export async function fetchWakaStats(wakaUser: string): Promise<WakaStats | null> {
  const cleanUser = wakaUser.trim().replace(/^@/, '');
  if (!cleanUser) return null;

  const cacheKey = `waka:${cleanUser.toLowerCase()}`;
  const cached = getCached<WakaStats | null>(cacheKey);
  if (cached !== null) return cached;

  try {
    const res = await fetch(
      `https://wakatime.com/api/v1/users/${encodeURIComponent(cleanUser)}/stats/last_7_days`,
      {
        headers: typeof window === 'undefined' ? { 'User-Agent': 'GitCraft-Studio/1.0' } : undefined,
      }
    );
    if (!res.ok) {
      setCached(cacheKey, null, CACHE_SHORT_TTL_MS);
      return null;
    }
    const json = await res.json();
    const d = json?.data;
    if (!d) {
      setCached(cacheKey, null, CACHE_SHORT_TTL_MS);
      return null;
    }

    const stats: WakaStats = {
      username: d.username || cleanUser,
      human_readable_total: d.human_readable_total || '0 hrs 0 mins',
      human_readable_daily_average: d.human_readable_daily_average || '0 hrs 0 mins',
      total_seconds: Number(d.total_seconds) || 0,
      daily_average: Number(d.daily_average) || 0,
      range: d.range || 'last_7_days',
      languages: Array.isArray(d.languages)
        ? d.languages.map((l: WakaLanguage) => ({
            name: l.name,
            total_seconds: Number(l.total_seconds) || 0,
            percent: Number(l.percent) || 0,
            text: l.text || '',
            digital: l.digital,
            color: getLanguageColor(l.name),
          }))
        : [],
      editors: Array.isArray(d.editors) ? d.editors : [],
      operating_systems: Array.isArray(d.operating_systems) ? d.operating_systems : [],
    };

    setCached(cacheKey, stats, CACHE_LONG_TTL_MS);
    return stats;
  } catch {
    return null;
  }
}
