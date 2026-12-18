'use client';

import React, { useState, useEffect } from 'react';
import { Flame, Loader2, Copy, Check, Download, Settings, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { fetchGitHubProfile, fetchContributionCalendar, GitHubProfileData, ContributionCalendar } from '@/lib/github';
import { generateAIResponse, getAIConfig, hasAIConfigured, DEFAULT_PROVIDER_SETTINGS } from '@/lib/aiClient';
import { ApiKeyModal } from '@/components/api-key/ApiKeyManager';

interface RoastResult {
  username: string;
  displayName: string;
  avatarUrl: string;
  title: string;
  roast: string;
  bullets: string[];
  score: string;
  providerUsed: string;
}

function buildDeterministicRoast(
  profile: GitHubProfileData,
  calendar: ContributionCalendar,
  intensity: 'mild' | 'spicy' | 'savage'
): Omit<RoastResult, 'providerUsed'> {
  const { user, repos, languages, totalStars, topRepo } = profile;
  const nonForks = repos.filter((r) => !r.fork);
  const forks = repos.length - nonForks.length;
  const topLang = languages[0]?.name || 'MysteryScript';
  const emptyDescCount = nonForks.filter((r) => !r.description).length;
  const avgStars = nonForks.length > 0 ? Math.round((totalStars / nonForks.length) * 10) / 10 : 0;

  const titles = {
    mild: 'Politely Caffeinated Committer',
    spicy: `${topLang} Chaos Enthusiast`,
    savage: `Certified ${forks > nonForks.length ? 'Fork Collector' : 'README Skipper'}`,
  };

  const opener =
    intensity === 'mild'
      ? `@${user.login} clearly cares about shipping — mostly in ${topLang}, mostly when inspiration strikes.`
      : intensity === 'spicy'
      ? `@${user.login} has ${user.public_repos} public repos, ${totalStars.toLocaleString()} stars, and the bold energy of someone who pushes directly to main.`
      : `Let's talk about @${user.login}: ${user.public_repos} repos, ${emptyDescCount} missing descriptions, and a ${calendar.currentStreak}-day current streak that screams "I swear the refactor is almost done."`;

  const bullets: string[] = [
    `${topLang} makes up the biggest slice of your code — branch out before your IDE forgets other file extensions exist.`,
    topRepo
      ? `Your flagship repo "${topRepo.name}" (${topRepo.stargazers_count.toLocaleString()} stars) is carrying the entire portfolio on its back.`
      : `Still waiting for a flagship repo to claim the spotlight.`,
    emptyDescCount > 0
      ? `${emptyDescCount} non-fork repo${emptyDescCount === 1 ? '' : 's'} shipped with zero description. Pure mystery-box engineering.`
      : `Surprisingly clean repo descriptions — did a senior dev force you to write them?`,
    calendar.totalContributions > 500
      ? `${calendar.totalContributions.toLocaleString()} contributions in the last year. Touch grass occasionally, legend.`
      : `${calendar.totalContributions.toLocaleString()} contributions in the last year. Quality over quantity, right?`,
    avgStars >= 10
      ? `Averaging ${avgStars} stars per original repo — okay, maybe you actually know what you're doing.`
      : `Averaging ${avgStars} stars per original repo — your GitHub stars are practicing minimalism.`,
  ];

  const roastScore = Math.min(99, Math.max(12, Math.round(50 + Math.min(totalStars / 200, 25) + (emptyDescCount * 3) + (intensity === 'savage' ? 12 : intensity === 'spicy' ? 6 : 0))));

  return {
    username: user.login,
    displayName: user.name || user.login,
    avatarUrl: user.avatar_url,
    title: titles[intensity],
    roast: opener,
    bullets,
    score: `${roastScore}/100 Sizzle`,
  };
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    if ((current + ' ' + w).trim().length > maxChars) {
      if (current) lines.push(current);
      current = w;
    } else {
      current = (current + ' ' + w).trim();
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 6);
}

function buildRoastCardSvg(r: RoastResult): string {
  const roastLines = wrapText(r.roast, 64);
  const bulletLines = r.bullets.slice(0, 4).flatMap((b) => wrapText(`• ${b}`, 68).slice(0, 2));
  const h = 320 + bulletLines.length * 20;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="${h}" viewBox="0 0 800 ${h}">
  <rect width="800" height="${h}" fill="#0b0f19"/>
  <rect x="20" y="20" width="760" height="${h - 40}" rx="10" fill="#111827" stroke="#ff007f" stroke-width="3"/>
  <text x="48" y="64" fill="#ff007f" font-family="Arial Black, sans-serif" font-size="14" font-weight="900">GITCRAFT PROFILE ROAST</text>
  <text x="752" y="64" text-anchor="end" fill="#38bdf8" font-family="monospace" font-size="13" font-weight="700">${escapeXml(r.score)}</text>
  <text x="48" y="108" fill="#f9fafb" font-family="Arial Black, sans-serif" font-size="28" font-weight="900">@${escapeXml(r.username)}</text>
  <text x="48" y="136" fill="#c084fc" font-family="monospace" font-size="14">${escapeXml(r.title)}</text>
  ${roastLines.map((line, i) => `<text x="48" y="${178 + i * 24}" fill="#e5e7eb" font-family="Arial, sans-serif" font-size="16">${escapeXml(line)}</text>`).join('')}
  <line x1="48" y1="${196 + roastLines.length * 24}" x2="752" y2="${196 + roastLines.length * 24}" stroke="#374151" stroke-width="1.5"/>
  ${bulletLines.map((line, i) => `<text x="48" y="${228 + roastLines.length * 24 + i * 20}" fill="#9ca3af" font-family="monospace" font-size="12">${escapeXml(line)}</text>`).join('')}
  <text x="752" y="${h - 38}" text-anchor="end" fill="#6b7280" font-family="monospace" font-size="11">gitcraft • roasted with real github stats</text>
</svg>`;
}

export default function RoastPage() {
  const [username, setUsername] = useState('torvalds');
  const [intensity, setIntensity] = useState<'mild' | 'spicy' | 'savage'>('spicy');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RoastResult | null>(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [showApiModal, setShowApiModal] = useState(false);
  const [providerLabel, setProviderLabel] = useState('Rule-Based Roaster');

  useEffect(() => {
    const sync = () => {
      if (hasAIConfigured()) {
        const cfg = getAIConfig();
        setProviderLabel(`${DEFAULT_PROVIDER_SETTINGS[cfg.provider].label}`);
      } else {
        setProviderLabel('Rule-Based Roaster');
      }
    };
    sync();
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [showApiModal]);

  const handleRoast = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = username.trim().replace(/^@/, '');
    if (!clean) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const [profile, calendar] = await Promise.all([
        fetchGitHubProfile(clean),
        fetchContributionCalendar(clean),
      ]);

      const base = buildDeterministicRoast(profile, calendar, intensity);
      let finalResult: RoastResult = { ...base, providerUsed: 'Rule-Based Roast Engine' };

      if (hasAIConfigured()) {
        const cfg = getAIConfig();
        const prompt = `Roast this GitHub profile in a funny, witty, developer-friendly way (intensity: ${intensity}). No slurs or real cruelty — keep it playful.
Return ONLY valid JSON:
{ "title": "short funny archetype title", "roast": "2 sharp sentences", "bullets": ["4 short punchy jokes using the real numbers"] }

Real stats:
- Username: @${profile.user.login}
- Public repos: ${profile.user.public_repos}
- Total stars: ${profile.totalStars}
- Total forks: ${profile.totalForks}
- Followers: ${profile.user.followers}
- Last-year contributions: ${calendar.totalContributions} (current streak ${calendar.currentStreak}d, best ${calendar.longestStreak}d)
- Top languages: ${profile.languages.slice(0, 5).map((l) => `${l.name} (${l.percentage}%)`).join(', ')}
- Top repo: ${profile.topRepo ? `${profile.topRepo.name} (${profile.topRepo.stargazers_count} stars)` : 'None'}`;

        try {
          const text = await generateAIResponse(prompt, {
            systemPrompt: 'Return pure JSON only. No markdown code fences.',
          });
          const match = text.match(/\{[\s\S]*\}/);
          if (match) {
            const parsed = JSON.parse(match[0]);
            finalResult = {
              ...base,
              title: typeof parsed.title === 'string' ? parsed.title : base.title,
              roast: typeof parsed.roast === 'string' ? parsed.roast : base.roast,
              bullets: Array.isArray(parsed.bullets) && parsed.bullets.length ? parsed.bullets.map(String) : base.bullets,
              providerUsed: `${DEFAULT_PROVIDER_SETTINGS[cfg.provider].label} (${cfg.model})`,
            };
          }
        } catch {
          // Keep deterministic fallback
        }
      }

      setResult(finalResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not fetch GitHub profile.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyText = () => {
    if (!result) return;
    const text = `GitCraft Roast for @${result.username} — "${result.title}" (${result.score})\n\n${result.roast}\n\n${result.bullets.map((b) => `• ${b}`).join('\n')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadSvg = () => {
    if (!result) return;
    const svg = buildRoastCardSvg(result);
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gitcraft-roast-${result.username}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <ApiKeyModal isOpen={showApiModal} onClose={() => setShowApiModal(false)} />

      <div className="max-w-5xl mx-auto px-4 md:px-8 pt-12 pb-8 text-center">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <div className="glass-pill inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--pink)' }}>
            <Flame size={12} /> Profile Roast
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Roast Any <span style={{ color: 'var(--pink)' }}>GitHub Profile</span>
          </h1>
          <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Powered by real repo stats, contribution streaks, and your AI provider (with a clever built-in roaster if no API key is set).
          </p>
        </motion.div>
      </div>

      <div className="max-w-3xl mx-auto px-4 md:px-8 pb-24">
        <form onSubmit={handleRoast} className="glass-card p-5 mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="GitHub username (e.g. torvalds)"
              className="flex-1"
              disabled={loading}
            />
            <button type="submit" disabled={loading || !username.trim()} className="btn-primary px-6" style={{ opacity: loading ? 0.6 : 1 }}>
              {loading ? <Loader2 size={14} className="animate-spin" /> : <Flame size={14} />}
              {loading ? 'Roasting...' : 'Roast Profile'}
            </button>
            <button type="button" onClick={() => setShowApiModal(true)} className="btn-secondary px-3" title="AI Provider Settings">
              <Settings size={14} />
            </button>
          </div>

          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex gap-2">
              {(['mild', 'spicy', 'savage'] as const).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setIntensity(level)}
                  className={intensity === level ? 'btn-primary text-[11px] px-3 py-1' : 'btn-secondary text-[11px] px-3 py-1'}
                >
                  {level}
                </button>
              ))}
            </div>
            <span className="text-[11px] font-mono inline-flex items-center gap-1" style={{ color: hasAIConfigured() ? 'var(--success)' : 'var(--text-muted)' }}>
              <Sparkles size={11} /> {providerLabel}
            </span>
          </div>

          {error && (
            <div className="p-3 text-xs font-mono rounded-2xl" style={{ color: 'var(--pink)', border: '1px solid var(--pink)' }}>
              {error}
            </div>
          )}
        </form>

        {result && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <div className="glass-panel p-6 md:p-8" style={{ borderColor: 'var(--pink)' }}>
              <div className="flex items-center justify-between gap-4 flex-wrap mb-5">
                <div className="flex items-center gap-4">
                  <img
                    src={result.avatarUrl}
                    alt={result.username}
                    className="w-16 h-16 rounded-2xl object-cover"
                    style={{ border: '1px solid var(--pink)' }}
                  />
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight">@{result.username}</h2>
                    <p className="text-xs font-mono" style={{ color: 'var(--purple)' }}>{result.title}</p>
                  </div>
                </div>
                <span className="glass-pill px-3 py-1 text-xs font-mono font-bold" style={{ color: 'var(--pink)' }}>
                  {result.score}
                </span>
              </div>

              <p className="text-base leading-relaxed mb-5" style={{ color: 'var(--text-primary)' }}>
                {result.roast}
              </p>

              <ul className="space-y-2.5 pt-4" style={{ borderTop: '1px solid var(--border-light)' }}>
                {result.bullets.map((b, i) => (
                  <li key={i} className="text-xs md:text-sm font-mono flex items-start gap-2" style={{ color: 'var(--text-secondary)' }}>
                    <span style={{ color: 'var(--pink)' }}>🔥</span> {b}
                  </li>
                ))}
              </ul>

              <p className="text-[10px] font-mono mt-6 text-right" style={{ color: 'var(--text-muted)' }}>
                Engine: {result.providerUsed}
              </p>
            </div>

            <div className="flex justify-center gap-3 flex-wrap">
              <button type="button" onClick={handleCopyText} className="btn-secondary text-xs px-4 py-2">
                {copied ? <Check size={14} style={{ color: 'var(--success)' }} /> : <Copy size={14} />}
                {copied ? 'Copied Roast' : 'Copy Text'}
              </button>
              <button type="button" onClick={handleDownloadSvg} className="btn-primary text-xs px-4 py-2">
                <Download size={14} /> Download Share Card (.svg)
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
