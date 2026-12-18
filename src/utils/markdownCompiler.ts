import { ProfileConfig } from '@/types/profile';

export interface CompileMarkdownOptions {
  /** Emit GitHub <picture> tags with prefers-color-scheme dark/light variants for SVG cards. */
  dualMode?: boolean;
  /** Optional explicit light theme id when dualMode is enabled. */
  lightThemeId?: string;
  /** Optional explicit dark theme id when dualMode is enabled. */
  darkThemeId?: string;
}

function buildCardEmbed(
  domain: string,
  cardPath: string,
  alt: string,
  themeId: string,
  options?: CompileMarkdownOptions
): string {
  const baseUrl = `${domain}${cardPath}`;
  const sep = cardPath.includes('?') ? '&' : '?';

  if (options?.dualMode) {
    const darkTheme = options.darkThemeId || themeId || 'minimalist-dark';
    const lightTheme = options.lightThemeId || 'default';
    return [
      `  <picture>`,
      `    <source media="(prefers-color-scheme: dark)" srcset="${baseUrl}${sep}theme=${encodeURIComponent(darkTheme)}&mode=dark" />`,
      `    <source media="(prefers-color-scheme: light)" srcset="${baseUrl}${sep}theme=${encodeURIComponent(lightTheme)}&mode=light" />`,
      `    <img src="${baseUrl}${sep}theme=${encodeURIComponent(darkTheme)}" alt="${alt}" />`,
      `  </picture>`,
    ].join('\n');
  }

  return `  <img src="${baseUrl}${sep}theme=${encodeURIComponent(themeId)}" alt="${alt}" />`;
}

/**
 * GitCraft Dynamic Markdown Compiler
 * Compiles active profile configurations into formatted GitHub README Markdown,
 * honoring section order and optional <picture> dark/light dual-mode SVG embeds.
 */
export function compileMarkdown(
  config: ProfileConfig,
  themeId: string,
  origin: string = '',
  options?: CompileMarkdownOptions
): string {
  const siteUrl =
    (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_SITE_URL) || '';
  const domain = (origin || siteUrl).replace(/\/+$/, '');

  const chunks: string[] = [];

  for (const section of config.sections) {
    if (!section.enabled) continue;

    switch (section.id) {
      case 'header': {
        if (!config.header) break;
        const { name, title, avatarUrl, location, company, workingOn, learning } = config.header;
        let block = `<div align="center">\n`;
        if (avatarUrl) {
          block += `  <img src="${avatarUrl}" width="120" height="120" style="border-radius: 50%; border: 3px solid #000000;" alt="${name}" />\n`;
        }
        block += `  <h1>👋 Hi, I'm ${name}</h1>\n`;
        if (title) {
          block += `  <h3>${title}</h3>\n`;
        }
        block += `</div>\n\n`;

        const facts: string[] = [];
        if (workingOn) facts.push(`🔭 **Currently focusing on**: ${workingOn}`);
        if (learning) facts.push(`🌱 **Acquiring skills in**: ${learning}`);
        if (location) facts.push(`📍 **Located in**: ${location}`);
        if (company) facts.push(`🏢 **Engaged at**: ${company}`);

        if (facts.length > 0) {
          block += `### ⚡ Technical Profile\n\n`;
          block += facts.join('\n\n') + '\n\n';
        }
        chunks.push(block + `<hr />\n\n`);
        break;
      }

      case 'bio': {
        if (!config.bio?.content) break;
        chunks.push(`## 🚀 Core Directives\n\n${config.bio.content}\n\n<hr />\n\n`);
        break;
      }

      case 'techstack': {
        if (!config.techStack?.items.length) break;
        let block = `## 🛠️ Technological Footprint\n\n<p align="left">\n`;
        const badgeStyle = config.techStack.style || 'for-the-badge';
        for (const item of config.techStack.items) {
          const label = encodeURIComponent(item.name);
          const color = item.color || '000000';
          const logo = encodeURIComponent(item.icon);
          const badgeUrl = `https://img.shields.io/badge/${label}-${color}?style=${badgeStyle}&logo=${logo}&logoColor=white`;
          block += `  <img src="${badgeUrl}" alt="${item.name}" />\n`;
        }
        block += `</p>\n\n<hr />\n\n`;
        chunks.push(block);
        break;
      }

      case 'stats': {
        if (!config.stats?.githubUsername) break;
        const user = encodeURIComponent(config.stats.githubUsername);
        let block = `## 📊 Analytics Matrix\n\n<p align="center">\n`;
        if (config.stats.showStatsCard) {
          block += `${buildCardEmbed(domain, `/api/card/stats?user=${user}`, 'GitHub Stats', themeId, options)}\n`;
        }
        if (config.stats.showStreakCard) {
          block += `${buildCardEmbed(domain, `/api/card/streak?user=${user}`, 'GitHub Streak', themeId, options)}\n`;
        }
        if (config.stats.showLanguagesCard) {
          block += `${buildCardEmbed(domain, `/api/card/languages?user=${user}`, 'Languages Used', themeId, options)}\n`;
        }
        block += `</p>\n\n<hr />\n\n`;
        chunks.push(block);
        break;
      }

      case 'projects': {
        if (!config.projects?.items.length) break;
        let block = `## 💡 Active Operations\n\n`;
        for (const project of config.projects.items) {
          block += `### 📂 [${project.title}](${project.repoUrl})\n`;
          block += `${project.description}\n`;
          if (project.techStack.length > 0) {
            block += `*Built using*: \`${project.techStack.join('` • `')}\`\n`;
          }
          block += `\n`;
        }
        chunks.push(block + `<hr />\n\n`);
        break;
      }

      case 'socials': {
        if (!config.socials) break;
        const { github, linkedin, twitter, portfolio, email, youtube } = config.socials;
        const list: string[] = [];
        if (github) list.push(`[<img src="https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white" />](https://github.com/${github})`);
        if (linkedin) list.push(`[<img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" />](https://linkedin.com/in/${linkedin})`);
        if (twitter) list.push(`[<img src="https://img.shields.io/badge/Twitter-1DA1F2?style=for-the-badge&logo=twitter&logoColor=white" />](https://twitter.com/${twitter})`);
        if (portfolio) list.push(`[<img src="https://img.shields.io/badge/Portfolio-2563EB?style=for-the-badge&logo=google-chrome&logoColor=white" />](${portfolio})`);
        if (email) list.push(`[<img src="https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white" />](mailto:${email})`);
        if (youtube) list.push(`[<img src="https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white" />](https://youtube.com/@${youtube})`);

        if (list.length > 0) {
          chunks.push(`## 🌐 Terminal Comm Channels\n\n<p align="left">\n  ${list.join(' ')}\n</p>\n\n<hr />\n\n`);
        }
        break;
      }

      case 'quotes': {
        if (!config.quote?.quote) break;
        chunks.push(`> "${config.quote.quote}"  \n> — **${config.quote.author || 'Root Terminal'}**\n\n<hr />\n\n`);
        break;
      }

      case 'footer': {
        let block = `<div align="center">\n`;
        if (config.footer?.showVisitorCount && config.stats?.githubUsername) {
          block += `  <img src="https://komarev.com/ghpvc/?username=${encodeURIComponent(config.stats.githubUsername)}&color=blueviolet&style=flat-square" alt="Scan Count" />\n  <br/>\n`;
        }
        if (config.footer?.signature) {
          block += `  <sub>${config.footer.signature}</sub>\n`;
        }
        block += `</div>\n`;
        chunks.push(block);
        break;
      }
    }
  }

  return chunks.join('');
}
