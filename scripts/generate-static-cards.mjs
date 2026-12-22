import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ENGINE_ROOT = path.resolve(__dirname, '..');

function parseArgs(argv) {
  const opts = {
    username: process.env.GITHUB_REPOSITORY_OWNER || '',
    sections: ['hero', 'stats', 'stack', 'projects', 'heatmap'],
    skin: 'liquid-glass',
    theme: 'default',
    style: 'aura',
    modes: ['dark', 'light'],
    out: 'assets/gitcraft',
    repo: '',
    baseUrl: '',
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const next = argv[i + 1];
    switch (arg) {
      case '-u':
      case '--username':
        opts.username = next || '';
        i++;
        break;
      case '-s':
      case '--sections':
        opts.sections = (next || '').split(',').map((v) => v.trim()).filter(Boolean);
        i++;
        break;
      case '--skin':
        opts.skin = next || opts.skin;
        i++;
        break;
      case '--theme':
        opts.theme = next || opts.theme;
        i++;
        break;
      case '--style':
        opts.style = next || opts.style;
        i++;
        break;
      case '--modes':
        opts.modes = (next || 'dark,light').split(',').map((v) => v.trim()).filter(Boolean);
        i++;
        break;
      case '-o':
      case '--out':
        opts.out = next || opts.out;
        i++;
        break;
      case '--repo':
        opts.repo = next || '';
        i++;
        break;
      case '--base-url':
        opts.baseUrl = (next || '').replace(/\/+$/, '');
        i++;
        break;
      case '-h':
      case '--help':
        printHelp();
        process.exit(0);
      default:
        break;
    }
  }
  return opts;
}

function printHelp() {
  console.log(`GitCraft Static SVG Card Generator

Usage:
  node scripts/generate-static-cards.mjs --username <user> [options]

Options:
  -u, --username <user>      GitHub username (defaults to GITHUB_REPOSITORY_OWNER)
  -s, --sections <list>      Comma-separated sections (default: hero,stats,stack,projects,heatmap)
      --skin <id>            Skin ID (default: liquid-glass)
      --theme <name>         Theme name (default: default)
      --style <name>         Animation style (default: aura)
      --modes <list>         Comma-separated modes: dark,light (default: dark,light)
  -o, --out <dir>            Output directory (default: assets/gitcraft)
      --repo <owner/repo>    Repository for skin-repo-* sections
      --base-url <url>       Fetch from a hosted GitCraft URL instead of local rendering
  -h, --help                 Show this help
`);
}

function compileLocalEngine() {
  const ts = require('typescript');
  const tmpDir = path.join(ENGINE_ROOT, '.tmp-static-gen');
  fs.mkdirSync(tmpDir, { recursive: true });

  const files = ['src/lib/svgThemes.ts', 'src/lib/svgSectionEngine.ts', 'src/lib/github.ts'];
  for (const rel of files) {
    let source = fs.readFileSync(path.join(ENGINE_ROOT, rel), 'utf8');
    source = source
      .replaceAll("'@/lib/svgThemes'", "'./svgThemes'")
      .replaceAll("'@/lib/github'", "'./github'");

    const transpiled = ts.transpileModule(source, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2020,
        esModuleInterop: true,
      },
      fileName: path.basename(rel),
    });

    const outName = path.basename(rel).replace(/\.ts$/, '.js');
    fs.writeFileSync(path.join(tmpDir, outName), transpiled.outputText, 'utf8');
  }

  return {
    tmpDir,
    engine: require(path.join(tmpDir, 'svgSectionEngine.js')),
    github: require(path.join(tmpDir, 'github.js')),
  };
}

function mapProfileToUserData(profile, getLanguageColor) {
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

function mapRepoDetails(details, getLanguageColor) {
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

  const topDirSet = new Set();
  const topFiles = [];
  for (const item of details.tree) {
    if (!item.path.includes('/')) {
      if (item.type === 'tree') topDirSet.add(item.path);
      else topFiles.push(item.path);
    } else if (item.type === 'tree') {
      topDirSet.add(item.path.split('/')[0]);
    }
  }

  return {
    owner: details.repo.owner.login,
    repo: details.repo.name,
    fullName: details.repo.full_name,
    description: details.repo.description || '',
    stars: details.repo.stargazers_count,
    forks: details.repo.forks_count,
    openIssues: details.repo.open_issues_count,
    watchers: details.repo.subscribers_count || details.repo.watchers_count || 0,
    license: details.repo.license?.spdx_id || 'MIT',
    defaultBranch: details.repo.default_branch || 'main',
    homepage: details.repo.homepage || '',
    topics: details.repo.topics || [],
    languages,
    topDirs: Array.from(topDirSet).slice(0, 6),
    topFiles: topFiles.slice(0, 6),
    readmeHeadings: [],
  };
}

function renderLocalSection(engine, section, userData, contribs, repoData, opts) {
  switch (section) {
    case 'hero':
    case 'skin-hero':
      return engine.renderHeroSection(userData, opts);
    case 'stats':
      return engine.renderStatsSection(userData, contribs, opts);
    case 'stack':
      return engine.renderStackSection(userData, opts);
    case 'projects':
      return engine.renderProjectsSection(userData, opts);
    case 'highlights':
      return engine.renderHighlightsSection(userData, contribs, opts);
    case 'heatmap':
      return engine.renderHeatmapSection(userData.username, contribs, opts);
    case 'social':
      return engine.renderSocialSection(userData, opts);
    case 'skin-card':
      return engine.renderSkinCardSection(userData, contribs, opts);
    case 'skin-widget':
      return engine.renderSkinWidgetSection(userData, contribs, opts);
    case 'portrait':
      return engine.renderPortraitSection(userData, contribs, opts);
    case 'about':
      return engine.renderAboutSection(userData, opts);
    case 'wordmark':
      return engine.renderWordmarkSection(userData, opts);
    case 'system-scan':
      return engine.renderSystemScanSection(userData, contribs, opts);
    case 'trophy':
      return engine.renderTrophySection(userData, contribs, opts);
    case 'quote':
      return engine.renderQuoteSection(userData, opts);
    case 'skin-repo-hero':
      return engine.renderRepoHeroSection(repoData, opts);
    case 'skin-repo-install':
      return engine.renderRepoInstallSection(repoData, opts);
    case 'skin-repo-feat':
      return engine.renderRepoFeatSection(repoData, opts);
    case 'skin-repo-arch':
      return engine.renderRepoArchSection(repoData, opts);
    default:
      throw new Error(`Unsupported section: ${section}`);
  }
}

async function fetchRemoteSection(baseUrl, section, opts, mode) {
  const params = new URLSearchParams({
    username: opts.username,
    skin: opts.skin,
    theme: opts.theme,
    style: opts.style,
    mode,
  });
  if (opts.repo) params.set('repo', opts.repo);
  const url = `${baseUrl}/api/v1/section/${encodeURIComponent(section)}?${params.toString()}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
  const svg = await res.text();
  if (!svg.trim().startsWith('<svg') || /Rate limit reached/i.test(svg)) {
    throw new Error(`Invalid or fallback SVG returned from ${url}`);
  }
  return svg;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (!opts.username) {
    console.error('Error: --username <user> is required (or set GITHUB_REPOSITORY_OWNER).');
    process.exit(1);
  }

  const outDir = path.resolve(process.cwd(), opts.out);
  fs.mkdirSync(outDir, { recursive: true });

  let tmpDirToClean = null;
  try {
    let userData = null;
    let contribs = null;
    let repoData = null;
    let engine = null;

    if (!opts.baseUrl) {
      const compiled = compileLocalEngine();
      tmpDirToClean = compiled.tmpDir;
      engine = compiled.engine;
      const { fetchGitHubProfile, fetchContributionCalendar, fetchRepoDetails, getLanguageColor } = compiled.github;

      const needsRepo = opts.sections.some((s) => s.startsWith('skin-repo-'));
      const [profile, calendar] = await Promise.all([
        fetchGitHubProfile(opts.username),
        fetchContributionCalendar(opts.username),
      ]);
      userData = mapProfileToUserData(profile, getLanguageColor);
      contribs = calendar;

      if (needsRepo) {
        const [owner, repo] = opts.repo.includes('/')
          ? opts.repo.split('/')
          : [opts.username, opts.repo || userData.repos[0]?.name || 'Hello-World'];
        const details = await fetchRepoDetails(owner, repo);
        repoData = mapRepoDetails(details, getLanguageColor);
      }
    }

    const written = [];
    for (const section of opts.sections) {
      for (const mode of opts.modes) {
        const normalizedMode = mode === 'light' ? 'light' : 'dark';
        const renderOpts = {
          theme: opts.theme,
          mode: normalizedMode,
          style: opts.style,
          skin: opts.skin,
          widget: 'stats',
          span: 2,
          index: 0,
          repo: opts.repo || undefined,
        };

        const svg = opts.baseUrl
          ? await fetchRemoteSection(opts.baseUrl, section, opts, normalizedMode)
          : renderLocalSection(engine, section, userData, contribs, repoData, renderOpts);

        const fileName = `${section}-${normalizedMode}.svg`;
        const filePath = path.join(outDir, fileName);
        fs.writeFileSync(filePath, svg, 'utf8');
        written.push({ section, mode: normalizedMode, fileName, bytes: Buffer.byteLength(svg, 'utf8') });
      }
    }

    console.log(`Generated ${written.length} static SVG file(s) in ${opts.out}:`);
    for (const item of written) {
      console.log(`  - ${item.fileName} (${item.bytes} bytes)`);
    }
  } finally {
    if (tmpDirToClean) {
      fs.rmSync(tmpDirToClean, { recursive: true, force: true });
    }
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
