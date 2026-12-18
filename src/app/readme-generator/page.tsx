'use client';

import React, { useState, useEffect } from 'react';
import { FileText, Loader2, Copy, Check, Download, Sparkles, Settings, Sun, Moon } from 'lucide-react';
import { THEMES } from '@/lib/themes';
import { motion } from 'framer-motion';
import { fetchGitHubProfile, fetchContributionCalendar, GitHubProfileData, ContributionCalendar } from '@/lib/github';
import { generateAIResponse, getAIConfig, hasAIConfigured, DEFAULT_PROVIDER_SETTINGS } from '@/lib/aiClient';
import { ApiKeyModal } from '@/components/api-key/ApiKeyManager';

function buildEmbed(urlDark: string, urlLight: string, alt: string, dualMode: boolean, singleMode: 'dark' | 'light'): string {
  if (dualMode) {
    return `<picture>\n  <source media="(prefers-color-scheme: dark)" srcset="${urlDark}" />\n  <source media="(prefers-color-scheme: light)" srcset="${urlLight}" />\n  <img alt="${alt}" src="${urlDark}" />\n</picture>`;
  }
  const src = singleMode === 'light' ? urlLight : urlDark;
  return `<img alt="${alt}" src="${src}" />`;
}

function buildDeterministicReadme(
  profile: GitHubProfileData,
  calendar: ContributionCalendar,
  role: string,
  themeId: string,
  dualMode: boolean,
  embedMode: 'dark' | 'light',
  origin: string
): string {
  const { user, repos, languages, totalStars, totalForks } = profile;
  const login = user.login;
  const displayName = user.name || login;
  const topRepos = [...repos].filter((r) => !r.fork).sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 4);
  const langList = languages.slice(0, 6);

  const heroDark = `${origin}/api/section/hero?username=${encodeURIComponent(login)}&theme=${encodeURIComponent(themeId)}&mode=dark&style=aura`;
  const heroLight = `${origin}/api/section/hero?username=${encodeURIComponent(login)}&theme=${encodeURIComponent(themeId)}&mode=light&style=aura`;
  const statsDark = `${origin}/api/card/stats?user=${encodeURIComponent(login)}&theme=${encodeURIComponent(themeId)}&mode=dark`;
  const statsLight = `${origin}/api/card/stats?user=${encodeURIComponent(login)}&theme=${encodeURIComponent(themeId)}&mode=light`;
  const streakDark = `${origin}/api/card/streak?user=${encodeURIComponent(login)}&theme=${encodeURIComponent(themeId)}&mode=dark`;
  const streakLight = `${origin}/api/card/streak?user=${encodeURIComponent(login)}&theme=${encodeURIComponent(themeId)}&mode=light`;
  const langsDark = `${origin}/api/card/languages?user=${encodeURIComponent(login)}&theme=${encodeURIComponent(themeId)}&mode=dark`;
  const langsLight = `${origin}/api/card/languages?user=${encodeURIComponent(login)}&theme=${encodeURIComponent(themeId)}&mode=light`;
  const contribDark = `${origin}/api/card/contribution?user=${encodeURIComponent(login)}&theme=${encodeURIComponent(themeId)}&mode=dark`;
  const contribLight = `${origin}/api/card/contribution?user=${encodeURIComponent(login)}&theme=${encodeURIComponent(themeId)}&mode=light`;

  const badges = langList
    .map(
      (l) =>
        `  <img alt="${l.name}" src="https://img.shields.io/badge/${encodeURIComponent(l.name)}-${l.color.replace('#', '')}?style=for-the-badge" />`
    )
    .join('\n');

  const projectLines =
    topRepos.length > 0
      ? topRepos
          .map(
            (r) =>
              `- **[${r.name}](${r.html_url})**${r.language ? ` \`${r.language}\`` : ''} — ${r.description || 'Active open-source project.'} (★ ${r.stargazers_count.toLocaleString()})`
          )
          .join('\n')
      : `- Explore all repositories at [github.com/${login}](https://github.com/${login})`;

  const socialLinks: string[] = [];
  if (user.blog) {
    const href = user.blog.startsWith('http') ? user.blog : `https://${user.blog}`;
    socialLinks.push(`[Website](${href})`);
  }
  if (user.twitter_username) {
    socialLinks.push(`[X / Twitter](https://x.com/${user.twitter_username})`);
  }
  socialLinks.push(`[GitHub](https://github.com/${login})`);

  return `<p align="center">\n${buildEmbed(heroDark, heroLight, `${displayName} Hero`, dualMode, embedMode)}\n</p>

# 👋 Hi, I'm ${displayName}

### ${role || 'Software Engineer'}

${user.bio ? `> ${user.bio}\n` : ''}
- 🌍 ${user.location ? `Based in **${user.location}**` : 'Building on the open web'}
- 📦 **${user.public_repos}** public repositories · **${totalStars.toLocaleString()}** stars · **${totalForks.toLocaleString()}** forks
- 🔥 **${calendar.totalContributions.toLocaleString()}** contributions in the last year · **${calendar.currentStreak}** day current streak (best: **${calendar.longestStreak}**)
- 🔗 ${socialLinks.join(' · ')}

---

## 🛠️ Tech Stack

<p align="left">
${badges || '  <em>Languages will appear as repositories are added.</em>'}
</p>

---

## 📊 GitHub Analytics

<p align="center">
${buildEmbed(statsDark, statsLight, `${login} Stats`, dualMode, embedMode)}
${buildEmbed(streakDark, streakLight, `${login} Streak`, dualMode, embedMode)}
</p>

<p align="center">
${buildEmbed(langsDark, langsLight, `${login} Top Languages`, dualMode, embedMode)}
</p>

<p align="center">
${buildEmbed(contribDark, contribLight, `${login} Contribution Graph`, dualMode, embedMode)}
</p>

---

## 🚀 Featured Projects

${projectLines}

---

<div align="center"><sub>Generated with real GitHub data via <strong>GitCraft</strong></sub></div>
`;
}

export default function ReadmeGeneratorPage() {
  const [username, setUsername] = useState('octocat');
  const [role, setRole] = useState('Full-Stack Developer');
  const [themeId, setThemeId] = useState('tokyo-night');
  const [dualMode, setDualMode] = useState(true);
  const [embedMode, setEmbedMode] = useState<'dark' | 'light'>('dark');
  const [generating, setGenerating] = useState(false);
  const [readme, setReadme] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [metaNote, setMetaNote] = useState('');
  const [showApiModal, setShowApiModal] = useState(false);
  const [providerLabel, setProviderLabel] = useState('Template Fallback');

  useEffect(() => {
    const sync = () => {
      if (hasAIConfigured()) {
        const cfg = getAIConfig();
        setProviderLabel(`${DEFAULT_PROVIDER_SETTINGS[cfg.provider].label} (${cfg.model})`);
      } else {
        setProviderLabel('Deterministic Template');
      }
    };
    sync();
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [showApiModal]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = username.trim().replace(/^@/, '');
    if (!clean) return;
    setGenerating(true);
    setError('');
    setMetaNote('');

    try {
      const [profile, calendar] = await Promise.all([
        fetchGitHubProfile(clean),
        fetchContributionCalendar(clean),
      ]);

      const origin = typeof window !== 'undefined' ? window.location.origin : '';
      const fallbackMd = buildDeterministicReadme(profile, calendar, role, themeId, dualMode, embedMode, origin);

      if (hasAIConfigured()) {
        const cfg = getAIConfig();
        const prompt = `Write a polished, concise GitHub profile README.md in Markdown for @${profile.user.login}.
Use ONLY the real data below — do not invent stats or third-party stat card services.
Keep these exact GitCraft SVG embeds in the output:
- Hero: ${origin}/api/section/hero?username=${encodeURIComponent(clean)}&theme=${encodeURIComponent(themeId)}&mode=${embedMode}&style=aura
- Stats: ${origin}/api/card/stats?user=${encodeURIComponent(clean)}&theme=${encodeURIComponent(themeId)}&mode=${embedMode}
- Streak: ${origin}/api/card/streak?user=${encodeURIComponent(clean)}&theme=${encodeURIComponent(themeId)}&mode=${embedMode}
- Languages: ${origin}/api/card/languages?user=${encodeURIComponent(clean)}&theme=${encodeURIComponent(themeId)}&mode=${embedMode}
- Contribution: ${origin}/api/card/contribution?user=${encodeURIComponent(clean)}&theme=${encodeURIComponent(themeId)}&mode=${embedMode}
${dualMode ? 'Wrap image embeds in <picture><source media="(prefers-color-scheme: dark)" srcset="...mode=dark" /><source media="(prefers-color-scheme: light)" srcset="...mode=light" /><img alt="..." src="...mode=dark" /></picture>.' : ''}

Real profile data:
- Name: ${profile.user.name || clean}
- Role: ${role}
- Bio: ${profile.user.bio || 'None'}
- Location: ${profile.user.location || 'Unknown'}
- Public repos: ${profile.user.public_repos}
- Total stars: ${profile.totalStars}
- Total forks: ${profile.totalForks}
- Followers: ${profile.user.followers}
- Last-year contributions: ${calendar.totalContributions} (current streak ${calendar.currentStreak}d, longest ${calendar.longestStreak}d)
- Top languages: ${profile.languages.slice(0, 6).map((l) => `${l.name} (${l.percentage}%)`).join(', ')}
- Top repos: ${profile.repos.filter((r) => !r.fork).sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 4).map((r) => `${r.name} (★${r.stargazers_count}): ${r.description || 'No description'}`).join(' | ')}`;

        const out = await generateAIResponse(prompt, {
          systemPrompt: 'You are an expert developer relations writer. Return pure Markdown only without wrapping code fences.',
          fallback: fallbackMd,
        });
        setReadme(out);
        setMetaNote(`Generated with ${DEFAULT_PROVIDER_SETTINGS[cfg.provider].label} + real GitHub data for @${clean}`);
      } else {
        setReadme(fallbackMd);
        setMetaNote(`Generated from real GitHub data for @${clean} (deterministic template — configure AI key for custom prose)`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch GitHub profile.');
    } finally {
      setGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(readme);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([readme], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${username.trim() || 'README'}-README.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <ApiKeyModal isOpen={showApiModal} onClose={() => setShowApiModal(false)} />

      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-12 pb-8 text-center">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <div className="glass-pill inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--purple)' }}>
            <FileText size={12} /> README Generator
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            AI <span style={{ color: 'var(--accent)' }}>README</span> Generator
          </h1>
          <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Fetches real GitHub profile, languages, repos, and contribution streaks — embedding GitCraft&apos;s own live SVG cards with optional dual light/dark &lt;picture&gt; tags.
          </p>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-sm tracking-tight" style={{ color: 'var(--accent)' }}>
                Configure
              </h3>
              <button
                type="button"
                onClick={() => setShowApiModal(true)}
                className="btn-secondary text-[10px] px-2.5 py-1.5"
                title="Configure AI Provider"
              >
                <Settings size={12} /> {providerLabel.split(' ')[0]}
              </button>
            </div>

            <form onSubmit={handleGenerate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold tracking-tight mb-1.5" style={{ color: 'var(--text-muted)' }}>
                  GitHub Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="octocat"
                />
              </div>
              <div>
                <label className="block text-xs font-bold tracking-tight mb-1.5" style={{ color: 'var(--text-muted)' }}>
                  Headline / Role
                </label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="Full-Stack Developer"
                />
              </div>
              <div>
                <label className="block text-xs font-bold tracking-tight mb-1.5" style={{ color: 'var(--text-muted)' }}>
                  SVG Card Theme
                </label>
                <div className="flex flex-wrap gap-2">
                  {THEMES.slice(0, 8).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setThemeId(t.id)}
                      style={{
                        padding: '6px 10px',
                        fontSize: '0.65rem',
                        fontWeight: 900,
                        fontFamily: 'Inter, system-ui, sans-serif',
                        textTransform: 'uppercase',
                        color: themeId === t.id ? 'var(--text-inverse)' : 'var(--text-secondary)',
                        backgroundColor: themeId === t.id ? 'var(--accent)' : 'var(--bg-primary)',
                        border: '1px solid var(--border-light)',
                        boxShadow: themeId === t.id ? '0 8px 24px -8px rgba(56, 189, 248, 0.45)' : 'none',
                        borderRadius: '9999px',
                        cursor: 'pointer',
                      }}
                    >
                      {t.name.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-2xl space-y-3" style={{ backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-light)' }}>
                <label className="flex items-center justify-between gap-2 cursor-pointer">
                  <span className="text-xs font-mono" style={{ color: 'var(--text-secondary)' }}>
                    Dual &lt;picture&gt; Light/Dark Embeds
                  </span>
                  <input
                    type="checkbox"
                    checked={dualMode}
                    onChange={(e) => setDualMode(e.target.checked)}
                    className="w-4 h-4 accent-[var(--accent)]"
                  />
                </label>
                {!dualMode && (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setEmbedMode('dark')}
                      className={embedMode === 'dark' ? 'btn-primary flex-1 justify-center text-[11px] py-1.5' : 'btn-secondary flex-1 justify-center text-[11px] py-1.5'}
                    >
                      <Moon size={12} /> Dark SVG
                    </button>
                    <button
                      type="button"
                      onClick={() => setEmbedMode('light')}
                      className={embedMode === 'light' ? 'btn-primary flex-1 justify-center text-[11px] py-1.5' : 'btn-secondary flex-1 justify-center text-[11px] py-1.5'}
                    >
                      <Sun size={12} /> Light SVG
                    </button>
                  </div>
                )}
              </div>

              {error && (
                <div className="p-3 text-xs font-mono rounded-2xl" style={{ color: 'var(--pink)', border: '1px solid var(--pink)', backgroundColor: 'var(--bg-primary)' }}>
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={generating || !username.trim()}
                className="btn-primary w-full justify-center"
                style={{ opacity: generating ? 0.6 : 1 }}
              >
                {generating ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
                {generating ? 'Fetching GitHub Data...' : 'Generate README'}
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 glass-panel p-6">
            <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
              <div>
                <h3 className="font-semibold text-sm tracking-tight" style={{ color: 'var(--text-muted)' }}>
                  Markdown Output
                </h3>
                {metaNote && (
                  <p className="text-[10px] font-mono mt-1" style={{ color: 'var(--success)' }}>
                    {metaNote}
                  </p>
                )}
              </div>
              {readme && (
                <div className="flex gap-2">
                  <button type="button" onClick={handleCopy} className="btn-secondary text-[11px] px-3 py-1.5">
                    {copied ? <Check size={12} style={{ color: 'var(--success)' }} /> : <Copy size={12} />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                  <button type="button" onClick={handleDownload} className="btn-primary text-[11px] px-3 py-1.5">
                    <Download size={12} /> Download .md
                  </button>
                </div>
              )}
            </div>

            {readme ? (
              <div
                className="p-4 font-mono text-[11px] whitespace-pre-wrap overflow-y-auto max-h-[640px] select-all rounded-2xl"
                style={{
                  color: 'var(--accent)',
                  backgroundColor: 'var(--bg-code)',
                  border: '1px solid var(--border-light)',
                }}
              >
                {readme}
              </div>
            ) : (
              <div className="p-14 text-center rounded-2xl" style={{ border: '1px dashed var(--border-light)' }}>
                <FileText size={32} className="mx-auto mb-3" style={{ color: 'var(--text-muted)' }} />
                <p className="text-sm font-mono" style={{ color: 'var(--text-muted)' }}>
                  Enter any public GitHub username and click Generate
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
