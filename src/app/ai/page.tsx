'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Cpu, Terminal, Lightbulb, Palette, BookOpen, Loader2, Settings, ExternalLink } from 'lucide-react';
import { THEMES } from '@/lib/themes';
import { motion } from 'framer-motion';
import { ApiKeyModal } from '@/components/api-key/ApiKeyManager';
import { fetchGitHubProfile, fetchContributionCalendar } from '@/lib/github';
import { generateAIResponse, getAIConfig, hasAIConfigured, DEFAULT_PROVIDER_SETTINGS } from '@/lib/aiClient';

interface AnalysisResult {
  username: string;
  name: string;
  avatarUrl: string;
  bio: string | null;
  repos: number;
  followers: number;
  stars: number;
  forks: number;
  contributions: number;
  currentStreak: number;
  topLangs: string[];
  topRepoName: string | null;
  strengths: string[];
  improvements: string[];
  recommendedThemes: string[];
  positioning: string;
  portfolioStories: string[];
  providerUsed: string;
}

export default function AIProfileLabPage() {
  const [username, setUsername] = useState('gaearon');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState('');
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [providerLabel, setProviderLabel] = useState('Heuristic Mode');

  useEffect(() => {
    const sync = () => {
      if (hasAIConfigured()) {
        const cfg = getAIConfig();
        setProviderLabel(`${DEFAULT_PROVIDER_SETTINGS[cfg.provider].label} (${cfg.model})`);
      } else {
        setProviderLabel('Deterministic Heuristic (Add Key for AI)');
      }
    };
    sync();
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [showApiKeyModal]);

  const handleAnalyze = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const login = username.trim().replace(/^@/, '');
    if (!login) return;

    setAnalyzing(true);
    setResult(null);
    setError('');

    try {
      const [profile, calendar] = await Promise.all([
        fetchGitHubProfile(login),
        fetchContributionCalendar(login),
      ]);

      const { user, languages, totalStars, totalForks, topRepo } = profile;
      const topLangs = languages.slice(0, 5).map((l) => l.name);

      let positioning = `${user.name || login} maintains ${user.public_repos} public repositories earning ${totalStars.toLocaleString()} stars and ${totalForks.toLocaleString()} forks, with ${user.followers.toLocaleString()} followers. Primary stack: ${topLangs.join(', ') || 'Polyglot'}. ${topRepo ? `Flagship repo: ${topRepo.name} (${topRepo.stargazers_count.toLocaleString()} stars).` : ''} Recorded ${calendar.totalContributions.toLocaleString()} contributions in the last year.`;
      let improvements = [
        user.bio ? 'Sharpen your bio with concrete domain keywords and what you are building next.' : 'Add a concise bio explaining your specialty and current focus.',
        'Pin your top 6 non-fork repositories with clear descriptions and live demo links.',
        'Add a profile README embedding GitCraft dynamic SVG cards with light/dark <picture> tags.',
        calendar.currentStreak < 7 ? 'Build momentum with a small weekly open-source shipping cadence.' : `Highlight your ${calendar.currentStreak}-day contribution streak on your profile header.`,
        user.blog ? 'Ensure your website links back to your flagship GitHub case studies.' : 'Add a portfolio or blog link to your GitHub profile sidebar.',
      ];
      let portfolioStories = [
        `Architecture deep-dive into ${topRepo?.name || 'your most starred repository'} and the trade-offs behind it.`,
        `Evolution of your engineering craft across ${topLangs.slice(0, 2).join(' and ') || 'multiple languages'}.`,
        `Open-source impact report highlighting ${totalStars.toLocaleString()} stars and ${totalForks.toLocaleString()} community forks.`,
      ];

      let providerUsed = 'Built-in Heuristic Analysis';

      if (hasAIConfigured()) {
        const cfg = getAIConfig();
        const prompt = `Analyze this real GitHub profile and return ONLY valid JSON:
{
  "positioning": "2-3 sharp sentences on developer positioning",
  "improvements": ["5 specific, actionable profile improvements"],
  "portfolioStories": ["3 compelling portfolio case-study ideas"]
}

Data:
- Username: ${login}
- Name: ${user.name || login}
- Bio: ${user.bio || 'None'}
- Public repos: ${user.public_repos}
- Followers: ${user.followers}
- Total stars: ${totalStars}
- Total forks: ${totalForks}
- Last-year contributions: ${calendar.totalContributions} (streak ${calendar.currentStreak}d, best ${calendar.longestStreak}d)
- Top languages: ${topLangs.join(', ')}
- Top repo: ${topRepo ? `${topRepo.name} (${topRepo.stargazers_count} stars)` : 'None'}`;

        try {
          const text = await generateAIResponse(prompt, {
            systemPrompt: 'Return pure JSON only. No markdown fences.',
          });
          const match = text.match(/\{[\s\S]*\}/);
          if (match) {
            const parsed = JSON.parse(match[0]);
            if (typeof parsed.positioning === 'string' && parsed.positioning.trim()) {
              positioning = parsed.positioning.trim();
            }
            if (Array.isArray(parsed.improvements) && parsed.improvements.length > 0) {
              improvements = parsed.improvements.map(String);
            }
            if (Array.isArray(parsed.portfolioStories) && parsed.portfolioStories.length > 0) {
              portfolioStories = parsed.portfolioStories.map(String);
            }
            providerUsed = `${DEFAULT_PROVIDER_SETTINGS[cfg.provider].label} (${cfg.model})`;
          }
        } catch {
          providerUsed = 'Heuristic Fallback (AI provider request failed)';
        }
      }

      const recommendedThemes = topLangs.includes('Python') || topLangs.includes('C')
        ? ['emerald', 'dracula', 'nord']
        : topLangs.includes('TypeScript') || topLangs.includes('JavaScript')
        ? ['cyberpunk', 'tokyo-night', 'catppuccin']
        : ['dracula', 'nord', 'monokai'];

      setResult({
        username: login,
        name: user.name || login,
        avatarUrl: user.avatar_url,
        bio: user.bio,
        repos: user.public_repos,
        followers: user.followers,
        stars: totalStars,
        forks: totalForks,
        contributions: calendar.totalContributions,
        currentStreak: calendar.currentStreak,
        topLangs,
        topRepoName: topRepo?.name || null,
        strengths: [
          `${user.public_repos} public repositories`,
          `${totalStars.toLocaleString()} total stars & ${totalForks.toLocaleString()} forks`,
          `${calendar.totalContributions.toLocaleString()} contributions in the past year`,
          topLangs.length ? `Strong signal in ${topLangs.slice(0, 3).join(', ')}` : 'Multi-language explorer',
        ],
        improvements,
        recommendedThemes,
        positioning,
        portfolioStories,
        providerUsed,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch GitHub profile.');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <ApiKeyModal isOpen={showApiKeyModal} onClose={() => setShowApiKeyModal(false)} />

      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-12 pb-8 text-center">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <div className="glass-pill inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--purple)' }}>
            <Sparkles size={12} /> AI Profile Lab
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Analyze Any <span style={{ color: 'var(--accent)' }}>GitHub Profile</span>
          </h1>
          <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            No login required. Inspect positioning, strengths, improvements, and portfolio stories with Gemini, OpenAI, Anthropic, or Local Ollama.
          </p>
        </motion.div>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-8 pb-24">
        <form onSubmit={handleAnalyze} className="glass-card p-5 mb-8 space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={analyzing}
              placeholder="Enter any GitHub username (e.g. gaearon)"
              className="flex-1"
            />
            <div className="flex gap-2">
              <button type="submit" disabled={analyzing || !username.trim()} className="btn-primary px-6" style={{ opacity: analyzing ? 0.6 : 1 }}>
                {analyzing ? <Loader2 size={14} className="animate-spin" /> : <Cpu size={14} />}
                {analyzing ? 'Analyzing...' : 'Analyze Profile'}
              </button>
              <button type="button" onClick={() => setShowApiKeyModal(true)} className="btn-secondary px-3" title="AI Provider Settings">
                <Settings size={14} />
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between flex-wrap gap-2 text-[11px] font-mono">
            <span style={{ color: hasAIConfigured() ? 'var(--success)' : 'var(--text-muted)' }}>
              Engine: {providerLabel}
            </span>
            <div className="flex gap-2">
              {['torvalds', 'gaearon', 'octocat'].map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setUsername(u)}
                  className="underline hover:opacity-80"
                  style={{ color: 'var(--accent)' }}
                >
                  @{u}
                </button>
              ))}
            </div>
          </div>
          {error && (
            <div className="p-3 text-xs font-mono rounded-2xl" style={{ color: 'var(--pink)', border: '1px solid var(--pink)' }}>
              {error}
            </div>
          )}
        </form>

        {result && (
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="glass-panel p-6">
              <div className="flex items-center justify-between gap-4 flex-wrap mb-5">
                <div className="flex items-center gap-4">
                  <img
                    src={result.avatarUrl}
                    alt={result.username}
                    className="w-16 h-16 rounded-2xl object-cover"
                    style={{ border: '1px solid var(--accent)' }}
                  />
                  <div>
                    <h2 className="text-xl font-bold tracking-tight">{result.name}</h2>
                    <a
                      href={`https://github.com/${result.username}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-mono inline-flex items-center gap-1 hover:underline"
                      style={{ color: 'var(--accent)' }}
                    >
                      @{result.username} <ExternalLink size={12} />
                    </a>
                    {result.bio && <p className="text-xs mt-1 max-w-md" style={{ color: 'var(--text-secondary)' }}>{result.bio}</p>}
                  </div>
                </div>
                <span className="glass-pill px-3 py-1 text-[10px] font-mono uppercase" style={{ color: 'var(--success)' }}>
                  {result.providerUsed}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
                {[
                  { val: result.repos.toLocaleString(), label: 'Repos' },
                  { val: result.stars.toLocaleString(), label: 'Stars' },
                  { val: result.followers.toLocaleString(), label: 'Followers' },
                  { val: result.contributions.toLocaleString(), label: 'Contribs/Yr' },
                  { val: `${result.currentStreak}d`, label: 'Streak' },
                ].map((s) => (
                  <div key={s.label} className="p-3 rounded-2xl" style={{ backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-light)' }}>
                    <p className="text-lg font-bold tracking-tight" style={{ color: 'var(--accent)' }}>{s.val}</p>
                    <p className="text-[10px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="font-semibold text-sm tracking-tight mb-3 flex items-center gap-2" style={{ color: 'var(--purple)' }}>
                <BookOpen size={16} /> Positioning Analysis
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{result.positioning}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: 'Profile Strengths', icon: <Lightbulb size={16} />, color: 'var(--success)', items: result.strengths },
                { title: 'Suggested Improvements', icon: <Terminal size={16} />, color: 'var(--warning)', items: result.improvements },
              ].map((section) => (
                <div key={section.title} className="glass-card p-6">
                  <h3 className="font-semibold text-sm tracking-tight mb-4 flex items-center gap-2" style={{ color: section.color }}>
                    {section.icon} {section.title}
                  </h3>
                  <ul className="space-y-2.5">
                    {section.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-xs font-mono leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        <span style={{ color: section.color }}>▸</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="glass-card p-6">
              <h3 className="font-semibold text-sm tracking-tight mb-4 flex items-center gap-2" style={{ color: 'var(--pink)' }}>
                <Sparkles size={16} /> Portfolio Story Ideas
              </h3>
              <ul className="space-y-2">
                {result.portfolioStories.map((story, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm font-mono" style={{ color: 'var(--text-secondary)' }}>
                    <span style={{ color: 'var(--pink)' }}>+</span> {story}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card p-6">
              <h3 className="font-semibold text-sm tracking-tight mb-4 flex items-center gap-2" style={{ color: 'var(--accent)' }}>
                <Palette size={16} /> Recommended Card Themes
              </h3>
              <div className="flex flex-wrap gap-3">
                {result.recommendedThemes.map((id) => {
                  const t = THEMES.find((x) => x.id === id);
                  if (!t) return null;
                  return (
                    <div
                      key={id}
                      className="px-4 py-3 flex items-center gap-3 rounded-2xl"
                      style={{ border: '1px solid var(--border-light)', backgroundColor: t.bgColor, boxShadow: '0 8px 24px -8px rgba(0, 0, 0, 0.35)' }}
                    >
                      <span className="w-4 h-4 rounded-sm" style={{ backgroundColor: t.accentCyan, border: '1px solid var(--border-color)' }} />
                      <span className="font-sans text-xs font-black uppercase" style={{ color: t.primaryText }}>{t.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
