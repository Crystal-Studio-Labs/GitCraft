import { ProfileConfig } from '@/types/profile';

/**
 * GitSkins Dynamic Markdown Compiler
 * Compiles active profile configurations into highly formatted GitHub README Markdown.
 */
export function compileMarkdown(config: ProfileConfig, themeId: string, origin: string = ''): string {
  let md = '';
  const domain = origin || 'https://gitskins-dev.netlify.app';

  // 1. HEADER SECTION
  const headerSection = config.sections.find((s) => s.id === 'header');
  if (headerSection && headerSection.enabled && config.header) {
    const { name, title, avatarUrl, location, company, workingOn, learning } = config.header;
    
    md += `<div align="center">\n`;
    if (avatarUrl) {
      md += `  <img src="${avatarUrl}" width="120" height="120" style="border-radius: 50%; border: 3px solid #000000;" alt="${name}" />\n`;
    }
    md += `  <h1>👋 Hi, I'm ${name}</h1>\n`;
    if (title) {
      md += `  <h3>${title}</h3>\n`;
    }
    md += `</div>\n\n`;

    const facts: string[] = [];
    if (workingOn) facts.push(`🔭 **Currently focusing on**: ${workingOn}`);
    if (learning) facts.push(`🌱 **Acquiring skills in**: ${learning}`);
    if (location) facts.push(`📍 **Located in**: ${location}`);
    if (company) facts.push(`🏢 **Engaged at**: ${company}`);

    if (facts.length > 0) {
      md += `### ⚡ Technical Profile\n\n`;
      md += facts.join('\n\n') + '\n\n';
    }
    md += `<hr />\n\n`;
  }

  // 2. BIO SECTION
  const bioSection = config.sections.find((s) => s.id === 'bio');
  if (bioSection && bioSection.enabled && config.bio.content) {
    md += `## 🚀 Core Directives\n\n${config.bio.content}\n\n<hr />\n\n`;
  }

  // 3. TECH STACK SECTION
  const techSection = config.sections.find((s) => s.id === 'techstack');
  if (techSection && techSection.enabled && config.techStack.items.length > 0) {
    md += `## 🛠️ Technological Footprint\n\n<p align="left">\n`;
    const badgeStyle = config.techStack.style || 'for-the-badge';
    
    config.techStack.items.forEach((item) => {
      const label = encodeURIComponent(item.name);
      const color = item.color || '000000';
      const logo = encodeURIComponent(item.icon);
      const badgeUrl = `https://img.shields.io/badge/${label}-${color}?style=${badgeStyle}&logo=${logo}&logoColor=white`;
      md += `  <img src="${badgeUrl}" alt="${item.name}" />\n`;
    });
    md += `</p>\n\n<hr />\n\n`;
  }

  // 4. STATS CARDS SECTION
  const statsSection = config.sections.find((s) => s.id === 'stats');
  if (statsSection && statsSection.enabled && config.stats.githubUsername) {
    const user = config.stats.githubUsername;
    md += `## 📊 Analytics Matrix\n\n<p align="center">\n`;
    
    if (config.stats.showStatsCard) {
      md += `  <img src="${domain}/api/card/stats?user=${user}&theme=${themeId}" alt="GitHub Stats" />\n`;
    }
    if (config.stats.showStreakCard) {
      md += `  <img src="${domain}/api/card/streak?user=${user}&theme=${themeId}" alt="GitHub Streak" />\n`;
    }
    if (config.stats.showLanguagesCard) {
      md += `  <img src="${domain}/api/card/languages?user=${user}&theme=${themeId}" alt="Languages Used" />\n`;
    }
    
    md += `</p>\n\n<hr />\n\n`;
  }

  // 5. FEATURED PROJECTS SECTION
  const projectsSection = config.sections.find((s) => s.id === 'projects');
  if (projectsSection && projectsSection.enabled && config.projects.items.length > 0) {
    md += `## 💡 Active Operations\n\n`;
    config.projects.items.forEach((project) => {
      md += `### 📂 [${project.title}](${project.repoUrl})\n`;
      md += `${project.description}\n`;
      if (project.techStack.length > 0) {
        md += `*Built using*: \`${project.techStack.join('` • `')}\`\n`;
      }
      md += `\n`;
    });
    md += `<hr />\n\n`;
  }

  // 6. SOCIALS SECTION
  const socialsSection = config.sections.find((s) => s.id === 'socials');
  if (socialsSection && socialsSection.enabled) {
    const { github, linkedin, twitter, portfolio, email, youtube } = config.socials;
    const list: string[] = [];

    if (github) list.push(`[<img src="https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white" />](https://github.com/${github})`);
    if (linkedin) list.push(`[<img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" />](https://linkedin.com/in/${linkedin})`);
    if (twitter) list.push(`[<img src="https://img.shields.io/badge/Twitter-1DA1F2?style=for-the-badge&logo=twitter&logoColor=white" />](https://twitter.com/${twitter})`);
    if (portfolio) list.push(`[<img src="https://img.shields.io/badge/Portfolio-2563EB?style=for-the-badge&logo=google-chrome&logoColor=white" />](${portfolio})`);
    if (email) list.push(`[<img src="https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white" />](mailto:${email})`);
    if (youtube) list.push(`[<img src="https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white" />](https://youtube.com/@${youtube})`);

    if (list.length > 0) {
      md += `## 🌐 Terminal Comm Channels\n\n<p align="left">\n  ${list.join(' ')}\n</p>\n\n<hr />\n\n`;
    }
  }

  // 7. DEV QUOTE
  const quoteSection = config.sections.find((s) => s.id === 'quotes');
  if (quoteSection && quoteSection.enabled && config.quote.quote) {
    md += `> "${config.quote.quote}"  \n> — **${config.quote.author || 'Root Terminal'}**\n\n<hr />\n\n`;
  }

  // 8. FOOTER
  const footerSection = config.sections.find((s) => s.id === 'footer');
  if (footerSection && footerSection.enabled) {
    md += `<div align="center">\n`;
    if (config.footer.showVisitorCount && config.stats.githubUsername) {
      md += `  <img src="https://komarev.com/ghpvc/?username=${config.stats.githubUsername}&color=blueviolet&style=flat-square" alt="Scan Count" />\n  <br/>\n`;
    }
    if (config.footer.signature) {
      md += `  <sub>${config.footer.signature}</sub>\n`;
    }
    md += `</div>\n`;
  }

  return md;
}
