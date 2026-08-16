import { ProfileConfig } from '@/types/profile';

export const INITIAL_PROFILE: ProfileConfig = {
  theme: 'default',
  sections: [
    { id: 'header', title: 'Header & Intro', enabled: true },
    { id: 'bio', title: 'About Me / Bio', enabled: true },
    { id: 'stats', title: 'GitHub Stats Cards', enabled: true },
    { id: 'techstack', title: 'Tech Stack & Skills', enabled: true },
    { id: 'projects', title: 'Featured Projects', enabled: true },
    { id: 'socials', title: 'Social Links', enabled: true },
    { id: 'quotes', title: 'Dev Quote / Motto', enabled: true },
    { id: 'footer', title: 'Footer & Visitor Badge', enabled: true },
  ],
  header: {
    name: 'Alex Vance',
    title: 'Full-Stack Software Engineer & Open-Source Creator',
    typingTitles: ['Full-Stack Developer', 'Open Source Contributor', 'AI Systems Tinkerer'],
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop&crop=faces',
    bannerUrl: 'https://raw.githubusercontent.com/andreasbm/readme-template/master/assets/banner.png',
    location: 'San Francisco, CA',
    company: 'GitCraft Labs',
    pronouns: 'he/him',
    workingOn: 'Building GitCraft — Next-gen Open Source Profile Studio',
    learning: 'Distributed Edge Workers & WebAssembly',
  },
  bio: {
    content: `👋 **Welcome to my GitHub profile!**

I am a passionate software engineer focused on building clean, high-performance web applications and developer tools. I love contributing to open-source software, experimenting with AI workflows, and crafting fluid user experiences.

- 🔭 I’m currently working on **GitCraft Open-Source Studio**
- 🌱 I’m currently learning **Rust & Edge Web Performance**
- 👯 I’m looking to collaborate on **Open-Source AI & Web Tooling**
- ⚡ Fun fact: **I drink way too much matcha latte!**`,
  },
  stats: {
    githubUsername: 'octocat',
    theme: 'dracula',
    showStatsCard: true,
    showStreakCard: true,
    showLanguagesCard: true,
    showTopReposCard: false,
    cardStyle: 'default',
    includePrivateCommits: true,
  },
  techStack: {
    style: 'for-the-badge',
    items: [
      { name: 'TypeScript', category: 'Languages', icon: 'typescript', color: '3178C6' },
      { name: 'JavaScript', category: 'Languages', icon: 'javascript', color: 'F7DF1E' },
      { name: 'Python', category: 'Languages', icon: 'python', color: '3776AB' },
      { name: 'React', category: 'Frontend', icon: 'react', color: '61DAFB' },
      { name: 'Next.js', category: 'Frontend', icon: 'nextdotjs', color: '000000' },
      { name: 'Node.js', category: 'Backend', icon: 'nodedotjs', color: '339933' },
      { name: 'TailwindCSS', category: 'Frontend', icon: 'tailwindcss', color: '06B6D4' },
      { name: 'PostgreSQL', category: 'Database', icon: 'postgresql', color: '4169E1' },
      { name: 'Docker', category: 'DevOps', icon: 'docker', color: '2496ED' },
      { name: 'Git', category: 'Tools', icon: 'git', color: 'F05032' },
    ],
  },
  projects: {
    items: [
      {
        id: '1',
        title: 'GitCraft',
        description: 'Open-source studio to generate stunning GitHub profile READMEs and dynamic SVG cards.',
        repoUrl: 'https://github.com/gitcraft/gitcraft',
        techStack: ['Next.js', 'TypeScript', 'Edge Workers'],
        stars: 1250,
      },
      {
        id: '2',
        title: 'AsyncStream-AI',
        description: 'Ultra-fast asynchronous streaming agent pipeline for edge applications.',
        repoUrl: 'https://github.com/gitcraft/async-stream-ai',
        techStack: ['Python', 'FastAPI', 'Gemini'],
        stars: 480,
      },
    ],
  },
  socials: {
    github: 'octocat',
    linkedin: 'alexvance',
    twitter: 'alexvance_dev',
    portfolio: 'https://gitcraft.dev',
    email: 'alex@gitcraft.dev',
  },
  quote: {
    quote: 'Simplicity is prerequisite for reliability.',
    author: 'Edsger W. Dijkstra',
  },
  footer: {
    signature: 'Crafted with ❤️ using GitCraft Open Source',
    showVisitorCount: true,
  },
};
