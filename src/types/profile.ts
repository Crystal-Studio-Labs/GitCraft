export type SectionType = 
  | 'header'
  | 'bio'
  | 'stats'
  | 'techstack'
  | 'projects'
  | 'socials'
  | 'quotes'
  | 'footer';

export interface HeaderConfig {
  name: string;
  title: string;
  typingTitles: string[];
  avatarUrl: string;
  bannerUrl: string;
  location: string;
  company: string;
  pronouns: string;
  workingOn: string;
  learning: string;
}

export interface BioConfig {
  content: string;
}

export interface StatsConfig {
  githubUsername: string;
  theme: string;
  showStatsCard: boolean;
  showStreakCard: boolean;
  showLanguagesCard: boolean;
  showTopReposCard: boolean;
  cardStyle: 'default' | 'compact' | 'minimal' | 'glass';
  includePrivateCommits: boolean;
}

export interface TechStackItem {
  name: string;
  category: 'Languages' | 'Frontend' | 'Backend' | 'DevOps' | 'Database' | 'Tools';
  icon: string;
  color: string;
}

export interface TechStackConfig {
  style: 'for-the-badge' | 'flat' | 'flat-square' | 'plastic';
  items: TechStackItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  repoUrl: string;
  demoUrl?: string;
  techStack: string[];
  stars?: number;
}

export interface ProjectsConfig {
  items: ProjectItem[];
}

export interface SocialConfig {
  github?: string;
  linkedin?: string;
  twitter?: string;
  portfolio?: string;
  youtube?: string;
  discord?: string;
  devto?: string;
  hashnode?: string;
  email?: string;
}

export interface QuoteConfig {
  quote: string;
  author: string;
}

export interface FooterConfig {
  signature: string;
  showVisitorCount: boolean;
}

export interface ProfileSection {
  id: SectionType;
  title: string;
  enabled: boolean;
}

export interface ProfileConfig {
  sections: ProfileSection[];
  header: HeaderConfig;
  bio: BioConfig;
  stats: StatsConfig;
  techStack: TechStackConfig;
  projects: ProjectsConfig;
  socials: SocialConfig;
  quote: QuoteConfig;
  footer: FooterConfig;
  theme: string;
}

export interface ThemeDefinition {
  id: string;
  name: string;
  bgColor: string;
  cardBg: string;
  borderColor: string;
  primaryText: string;
  accentCyan: string;
  accentPurple: string;
}
