import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

const ROOT = process.cwd();
const TMP_DIR = path.join(ROOT, '.tmp-svg-validate');

function compileLib() {
  fs.mkdirSync(TMP_DIR, { recursive: true });
  const files = ['src/lib/svgThemes.ts', 'src/lib/svgSectionEngine.ts'];

  for (const relPath of files) {
    const absPath = path.join(ROOT, relPath);
    let source = fs.readFileSync(absPath, 'utf8');
    source = source.replaceAll("'@/lib/svgThemes'", "'./svgThemes'");

    const result = ts.transpileModule(source, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2020,
        esModuleInterop: true,
      },
      fileName: path.basename(relPath),
    });

    const outName = path.basename(relPath).replace(/\.ts$/, '.js');
    fs.writeFileSync(path.join(TMP_DIR, outName), result.outputText, 'utf8');
  }

  return {
    themes: require(path.join(TMP_DIR, 'svgThemes.js')),
    engine: require(path.join(TMP_DIR, 'svgSectionEngine.js')),
  };
}

function buildFixtures() {
  const user = {
    username: 'octocat',
    name: 'The Octocat',
    bio: 'Building open-source developer tools and playful distributed systems.',
    location: 'San Francisco, CA',
    company: '@github',
    blog: 'https://github.blog',
    twitter: 'github',
    email: 'octocat@github.com',
    followers: 15420,
    following: 42,
    publicRepos: 64,
    totalStars: 4820,
    totalForks: 1290,
    repos: [
      {
        name: 'Hello-World',
        full_name: 'octocat/Hello-World',
        description: 'My first repository on GitHub!',
        language: 'TypeScript',
        stargazers_count: 2500,
        forks_count: 1800,
        html_url: 'https://github.com/octocat/Hello-World',
        topics: ['typescript', 'oss', 'cli'],
        license: 'MIT',
      },
      {
        name: 'Spoon-Knife',
        full_name: 'octocat/Spoon-Knife',
        description: 'A forkable sample repository for testing pull requests.',
        language: 'Rust',
        stargazers_count: 1200,
        forks_count: 900,
        html_url: 'https://github.com/octocat/Spoon-Knife',
        topics: ['rust', 'systems'],
        license: 'Apache-2.0',
      },
      {
        name: 'linguist',
        full_name: 'octocat/linguist',
        description: 'Language Savant for GitHub repositories.',
        language: 'Go',
        stargazers_count: 680,
        forks_count: 210,
        html_url: 'https://github.com/octocat/linguist',
        topics: ['go', 'parser'],
        license: 'MIT',
      },
      {
        name: 'git-consortium',
        full_name: 'octocat/git-consortium',
        description: 'Collaborative git workflow experiments.',
        language: 'Python',
        stargazers_count: 440,
        forks_count: 95,
        html_url: 'https://github.com/octocat/git-consortium',
        topics: ['python', 'git'],
        license: 'MIT',
      },
    ],
    languages: [
      { name: 'TypeScript', bytes: 180000, pct: 44, color: '#3178c6' },
      { name: 'Rust', bytes: 95000, pct: 23, color: '#dea584' },
      { name: 'Go', bytes: 74000, pct: 18, color: '#00add8' },
      { name: 'Python', bytes: 42000, pct: 10, color: '#3572a5' },
      { name: 'CSS', bytes: 20000, pct: 5, color: '#563d7c' },
    ],
  };

  const days = [];
  for (let w = 0; w < 52; w++) {
    const contributionDays = [];
    for (let d = 0; d < 7; d++) {
      const count = (w * 7 + d) % 9;
      contributionDays.push({
        date: `2026-01-${String((d % 28) + 1).padStart(2, '0')}`,
        contributionCount: count,
        level: count === 0 ? 0 : count < 3 ? 1 : count < 5 ? 2 : count < 7 ? 3 : 4,
      });
    }
    days.push({ contributionDays });
  }

  const contribs = {
    totalContributions: 1842,
    currentStreak: 19,
    longestStreak: 64,
    weeks: days,
  };

  const repo = {
    owner: 'octocat',
    repo: 'Hello-World',
    fullName: 'octocat/Hello-World',
    description: 'My first repository on GitHub!',
    stars: 2500,
    forks: 1800,
    watchers: 310,
    openIssues: 14,
    license: 'MIT',
    defaultBranch: 'main',
    homepage: 'https://github.com/octocat/Hello-World',
    topics: ['typescript', 'oss', 'cli', 'svg'],
    languages: user.languages,
    topDirs: ['src', 'scripts', 'docs', 'tests'],
    topFiles: ['package.json', 'README.md', 'tsconfig.json', 'LICENSE'],
    readmeHeadings: ['Architecture', 'Quick Start', 'API Reference'],
  };

  return { user, contribs, repo };
}

function renderBySection(engine, section, fixtures, opts) {
  const { user, contribs, repo } = fixtures;
  switch (section) {
    case 'hero':
    case 'skin-hero':
      return engine.renderHeroSection(user, opts);
    case 'stats':
      return engine.renderStatsSection(user, contribs, opts);
    case 'stack':
      return engine.renderStackSection(user, opts);
    case 'projects':
      return engine.renderProjectsSection(user, opts);
    case 'highlights':
      return engine.renderHighlightsSection(user, contribs, opts);
    case 'heatmap':
      return engine.renderHeatmapSection(user.username, contribs, opts);
    case 'social':
      return engine.renderSocialSection(user, opts);
    case 'skin-card':
      return engine.renderSkinCardSection(user, contribs, opts);
    case 'skin-widget':
      return engine.renderSkinWidgetSection(user, contribs, opts);
    case 'skin-repo-hero':
      return engine.renderRepoHeroSection(repo, opts);
    case 'skin-repo-install':
      return engine.renderRepoInstallSection(repo, opts);
    case 'skin-repo-feat':
      return engine.renderRepoFeatSection(repo, opts);
    case 'skin-repo-arch':
      return engine.renderRepoArchSection(repo, opts);
    case 'portrait':
      return engine.renderPortraitSection(user, contribs, opts);
    case 'about':
      return engine.renderAboutSection(user, opts);
    case 'wordmark':
      return engine.renderWordmarkSection(user, opts);
    case 'system-scan':
      return engine.renderSystemScanSection(user, contribs, opts);
    case 'trophy':
      return engine.renderTrophySection(user, contribs, opts);
    case 'quote':
      return engine.renderQuoteSection(user, opts);
    default:
      throw new Error(`Unsupported section: ${section}`);
  }
}

function validateSvgString(svg, label) {
  const errors = [];

  // 1. Size under 100 KB
  const bytes = Buffer.byteLength(svg, 'utf8');
  if (bytes >= 100 * 1024) {
    errors.push(`size ${bytes} bytes >= 102400 bytes`);
  }

  // 2. No <script> or inline event handlers
  if (/<script[\s>]/i.test(svg) || /\son[a-z]+\s*=/i.test(svg) || /javascript:/i.test(svg)) {
    errors.push('contains <script> or inline script/event handler');
  }

  // 3. No external URLs or external fonts (in attributes or CSS)
  const scrubbedXmlns = svg
    .replaceAll('xmlns="http://www.w3.org/2000/svg"', '')
    .replaceAll('xmlns:xlink="http://www.w3.org/1999/xlink"', '');
  if (
    /(?:href|xlink:href|src)\s*=\s*["']\s*(?:https?:|\/\/)/i.test(scrubbedXmlns) ||
    /url\(\s*["']?\s*(?:https?:|\/\/)/i.test(scrubbedXmlns) ||
    /@import\b/i.test(scrubbedXmlns) ||
    /@font-face\b/i.test(scrubbedXmlns)
  ) {
    errors.push('contains external URL or external font reference');
  }

  // 4. Reduced motion check if animated
  if (/@keyframes/i.test(svg) && !/@media\s*\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)/i.test(svg)) {
    errors.push('missing @media (prefers-reduced-motion: reduce)');
  }

  // 5. Valid XML tag balance & entities
  const trimmed = svg.trim();
  if (!trimmed.startsWith('<svg ') || !trimmed.endsWith('</svg>')) {
    errors.push('does not start with <svg and end with </svg>');
  }

  // Check viewBox
  const vbMatch = trimmed.match(/<svg[^>]*\sviewBox="0\s+0\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)"/);
  if (!vbMatch) {
    errors.push('missing or invalid viewBox="0 0 W H"');
  } else {
    const vbW = Number(vbMatch[1]);
    const vbH = Number(vbMatch[2]);
    if (!(vbW > 0 && vbH > 0)) {
      errors.push(`invalid viewBox dimensions ${vbW}x${vbH}`);
    }

    // Check coordinates inside viewBox (skipping defs, animated off-canvas sweep/orbs)
    const strippedForCoords = trimmed
      .replace(/<defs>[\s\S]*?<\/defs>/gi, '')
      .replace(/<style>[\s\S]*?<\/style>/gi, '')
      .replace(/<!--[\s\S]*?-->/g, '');

    const tagRegex = /<\/?([a-zA-Z0-9:_-]+)([^>]*?)(\/?)>/g;
    const stack = [];
    const transformStack = [{ x: 0, y: 0 }];
    let match;
    while ((match = tagRegex.exec(strippedForCoords)) !== null) {
      const full = match[0];
      const tag = match[1];
      const attrs = match[2];
      const selfClose = match[3] === '/';
      const isClose = full.startsWith('</');

      if (isClose) {
        const expected = stack.pop();
        if (expected !== tag) {
          errors.push(`XML tag mismatch: expected </${expected || '?'}>, got </${tag}>`);
          break;
        }
        transformStack.pop();
        continue;
      }

      let dx = 0;
      let dy = 0;
      const trMatch = attrs.match(/transform="[^"]*translate\(\s*([+-]?\d+(?:\.\d+)?)\s*(?:,\s*([+-]?\d+(?:\.\d+)?))?\s*\)/);
      if (trMatch) {
        dx = Number(trMatch[1]) || 0;
        dy = Number(trMatch[2] || 0) || 0;
      }
      const parentT = transformStack[transformStack.length - 1];
      const curT = { x: parentT.x + dx, y: parentT.y + dy };

      if (!selfClose) {
        stack.push(tag);
        transformStack.push(curT);
      }

      // Skip decorative animated elements that intentionally start outside or bleed slightly
      if (/class="[^"]*(?:sweep-beam|aura-orb|aura-orb-delay)[^"]*"/.test(attrs)) {
        continue;
      }

      if (tag === 'rect' || tag === 'image') {
        const xM = attrs.match(/\sx="([+-]?\d+(?:\.\d+)?)"/);
        const yM = attrs.match(/\sy="([+-]?\d+(?:\.\d+)?)"/);
        const wM = attrs.match(/\swidth="([+-]?\d+(?:\.\d+)?)"/);
        const hM = attrs.match(/\sheight="([+-]?\d+(?:\.\d+)?)"/);
        const x = curT.x + (xM ? Number(xM[1]) : 0);
        const y = curT.y + (yM ? Number(yM[1]) : 0);
        const rw = wM ? Number(wM[1]) : 0;
        const rh = hM ? Number(hM[1]) : 0;
        if (Number.isNaN(x) || Number.isNaN(y) || Number.isNaN(rw) || Number.isNaN(rh)) {
          errors.push(`NaN geometry in <${tag}>`);
        } else if (x < -2 || y < -2 || x + rw > vbW + 2 || y + rh > vbH + 2) {
          errors.push(`<${tag}> out of viewBox (${vbW}x${vbH}): x=${x}, y=${y}, w=${rw}, h=${rh}`);
        }
      }
    }

    if (stack.length > 0 && errors.length === 0) {
      errors.push(`unclosed XML tags: ${stack.join(', ')}`);
    }
  }

  // Check for unescaped ampersands outside comments/style
  const textOnly = trimmed
    .replace(/<style>[\s\S]*?<\/style>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '');
  if (/&(?!(?:amp|lt|gt|quot|apos|ldquo|rdquo|mdash|bull|#[0-9]+|#x[0-9a-fA-F]+);)/.test(textOnly)) {
    errors.push('unescaped & character in XML');
  }

  if (errors.length > 0) {
    return `${label}: ${errors.join('; ')}`;
  }
  return null;
}

function main() {
  let compiled;
  try {
    compiled = compileLib();
    const { themes, engine } = compiled;
    const themeKeys = Object.keys(themes.SVG_THEMES);
    const skins = engine.SKIN_META.map((s) => s.id);
    const sections = engine.SUPPORTED_SECTIONS;
    const fixtures = buildFixtures();

    const failures = [];
    let total = 0;

    for (const skin of skins) {
      // Verify light and dark modes produce distinct output
      const darkSample = renderBySection(engine, 'hero', fixtures, {
        theme: 'default',
        mode: 'dark',
        style: 'aura',
        skin,
        widget: 'stats',
        span: 2,
        index: 0,
      });
      const lightSample = renderBySection(engine, 'hero', fixtures, {
        theme: 'default',
        mode: 'light',
        style: 'aura',
        skin,
        widget: 'stats',
        span: 2,
        index: 0,
      });
      if (darkSample === lightSample) {
        failures.push(`skin=${skin}: light and dark mode outputs are identical`);
      }

      for (const theme of themeKeys) {
        for (const section of sections) {
          total++;
          const svg = renderBySection(engine, section, fixtures, {
            theme,
            mode: 'dark',
            style: 'aura',
            skin,
            widget: 'stats',
            span: 2,
            index: 0,
          });
          const err = validateSvgString(svg, `${skin}/${theme}/${section}`);
          if (err) {
            failures.push(err);
          }
        }
      }
    }

    console.log(`Validated ${total} SVGs (${skins.length} skins x ${themeKeys.length} themes x ${sections.length} sections) + light/dark mode parity.`);
    if (failures.length > 0) {
      console.error(`Found ${failures.length} validation issue(s):`);
      for (const f of failures.slice(0, 25)) {
        console.error(`  - ${f}`);
      }
      if (failures.length > 25) {
        console.error(`  ... and ${failures.length - 25} more`);
      }
      process.exitCode = 1;
    } else {
      console.log('ALL SVG VALIDATIONS PASSED');
    }
  } finally {
    fs.rmSync(TMP_DIR, { recursive: true, force: true });
  }
}

main();
