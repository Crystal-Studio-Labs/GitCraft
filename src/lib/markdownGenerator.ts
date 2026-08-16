import { ProfileConfig } from '@/types/profile';

export function generateProfileMarkdown(config: ProfileConfig, baseUrl: string = ''): string {
  let md = '';

  // 1. Header Section
  const headerSection = config.sections.find((s) => s.id === 'header');
  if (headerSection && headerSection.enabled && config.header) {
    const { name, title, avatarUrl, location, company, workingOn, learning } = config.header;
    
    md += `<h1 align="center">Hi 👋, I'm ${name}</h1>\n`;
    if (title) {
      md += `<h3 align="center">${title}</h3>\n\n`;
    }
    
    if (avatarUrl) {
      md += `<p align="center">\n  <img src="${avatarUrl}" width="140" height="140" style="border-radius: 50%" alt="${name}" />\n</p>\n\n`;
    }

    const quickFacts: string[] = [];
    if (workingOn) quickFacts.push(`🔭 **Currently working on**: ${workingOn}`);
    if (learning) quickFacts.push(`🌱 **Currently learning**: ${learning}`);
    if (location) quickFacts.push(`📍 **Based in**: ${location}`);
    if (company) quickFacts.push(`🏢 **Company**: ${company}`);

    if (quickFacts.length > 0) {
      md += quickFacts.join('\n\n') + '\n\n';
    }
    md += `---\n\n`;
  }

  // 2. Bio Section
  const bioSection = config.sections.find((s) => s.id === 'bio');
  if (bioSection && bioSection.enabled && config.bio.content) {
    md += `## 🚀 About Me\n\n${config.bio.content}\n\n---\n\n`;
  }

  // 3. Tech Stack Badges
  const techSection = config.sections.find((s) => s.id === 'techstack');
  if (techSection && techSection.enabled && config.techStack.items.length > 0) {
    md += `## 🛠️ Languages & Tools\n\n<p align="left">\n`;
    const style = config.techStack.style || 'for-the-badge';
    
    config.techStack.items.forEach((item) => {
      const badgeUrl = `https://img.shields.io/badge/${encodeURIComponent(item.name)}-${item.color}?style=${style}&logo=${encodeURIComponent(item.icon)}&logoColor=white`;
      md += `  <img src="${badgeUrl}" alt="${item.name}" />\n`;
    });
    md += `</p>\n\n---\n\n`;
  }

  // 4. GitHub Stats Cards
  const statsSection = config.sections.find((s) => s.id === 'stats');
  if (statsSection && statsSection.enabled && config.stats.githubUsername) {
    const user = config.stats.githubUsername;
    const theme = config.stats.theme || 'dracula';
    const domain = baseUrl || 'https://gitcraft.dev';

    md += `## 📊 GitHub Analytics\n\n<p align="center">\n`;

    if (config.stats.showStatsCard) {
      md += `  <img src="${domain}/api/card/stats?user=${user}&theme=${theme}" alt="${user}'s GitHub Stats" />\n`;
    }
    if (config.stats.showStreakCard) {
      md += `  <img src="${domain}/api/card/streak?user=${user}&theme=${theme}" alt="${user}'s Streak" />\n`;
    }
    if (config.stats.showLanguagesCard) {
      md += `  <img src="${domain}/api/card/languages?user=${user}&theme=${theme}" alt="${user}'s Top Languages" />\n`;
    }

    md += `</p>\n\n---\n\n`;
  }

  // 5. Featured Projects
  const projectsSection = config.sections.find((s) => s.id === 'projects');
  if (projectsSection && projectsSection.enabled && config.projects.items.length > 0) {
    md += `## ⚡ Featured Projects\n\n`;
    config.projects.items.forEach((project) => {
      md += `### [${project.title}](${project.repoUrl})\n`;
      md += `${project.description}\n`;
      if (project.techStack.length > 0) {
        md += `*Tech Stack*: \`${project.techStack.join('` • `')}\`\n`;
      }
      md += `\n`;
    });
    md += `---\n\n`;
  }

  // 6. Social Links
  const socialsSection = config.sections.find((s) => s.id === 'socials');
  if (socialsSection && socialsSection.enabled) {
    const { github, linkedin, twitter, portfolio, email, youtube } = config.socials;
    const links: string[] = [];

    if (github) links.push(`[<img src="https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white" />](https://github.com/${github})`);
    if (linkedin) links.push(`[<img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" />](https://linkedin.com/in/${linkedin})`);
    if (twitter) links.push(`[<img src="https://img.shields.io/badge/Twitter-1DA1F2?style=for-the-badge&logo=twitter&logoColor=white" />](https://twitter.com/${twitter})`);
    if (portfolio) links.push(`[<img src="https://img.shields.io/badge/Portfolio-2563EB?style=for-the-badge&logo=google-chrome&logoColor=white" />](${portfolio})`);
    if (email) links.push(`[<img src="https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white" />](mailto:${email})`);
    if (youtube) links.push(`[<img src="https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white" />](https://youtube.com/@${youtube})`);

    if (links.length > 0) {
      md += `## 🌐 Connect With Me\n\n<p align="left">\n  ${links.join(' ')}\n</p>\n\n---\n\n`;
    }
  }

  // 7. Dev Quote
  const quoteSection = config.sections.find((s) => s.id === 'quotes');
  if (quoteSection && quoteSection.enabled && config.quote.quote) {
    md += `> "${config.quote.quote}"  \n> — **${config.quote.author || 'Anonymous'}**\n\n---\n\n`;
  }

  // 8. Footer Section
  const footerSection = config.sections.find((s) => s.id === 'footer');
  if (footerSection && footerSection.enabled) {
    md += `<p align="center">\n`;
    if (config.footer.showVisitorCount && config.stats.githubUsername) {
      md += `  <img src="https://komarev.com/ghpvc/?username=${config.stats.githubUsername}&color=blueviolet&style=flat-square" alt="Visitor Count" />\n  <br/>\n`;
    }
    if (config.footer.signature) {
      md += `  <sub>${config.footer.signature}</sub>\n`;
    }
    md += `</p>\n`;
  }

  return md;
}
