'use client';

import React, { useState } from 'react';
import { Calendar, Download, Sparkles, RefreshCw, GitCommit, GitPullRequest, CircleDot, FolderGit2, Loader2, Image as ImageIcon } from 'lucide-react';
import { THEMES } from '@/lib/themes';
import { motion } from 'framer-motion';

interface DailyStats {
  username: string;
  commits: number;
  prs: number;
  issues: number;
  reposTouched: string[];
  eventCount: number;
  windowLabel: string;
}

interface GitHubEvent {
  type: string;
  created_at: string;
  repo?: { name?: string };
  payload?: { commits?: unknown[] };
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function wrapLines(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    if ((line + ' ' + w).trim().length > maxChars) {
      if (line) lines.push(line);
      line = w;
    } else {
      line = (line + ' ' + w).trim();
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 5);
}

function buildDailySvg(stats: DailyStats, summary: string, dateStr: string, theme: (typeof THEMES)[number]): string {
  const summaryLines = wrapLines(summary || 'Shipping updates and building in public.', 62);
  const reposLine = stats.reposTouched.length > 0 ? stats.reposTouched.slice(0, 3).join(' · ') : 'No public repo events yet';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="390" viewBox="0 0 760 390">
  <rect width="760" height="390" fill="${theme.bgColor}"/>
  <rect x="18" y="18" width="724" height="354" rx="10" fill="${theme.cardBg}" stroke="${theme.borderColor}" stroke-width="3"/>
  <text x="48" y="62" fill="${theme.primaryText}" font-family="Arial Black, sans-serif" font-size="22" font-weight="900">@${escapeXml(stats.username)}</text>
  <text x="48" y="84" fill="${theme.accentCyan}" font-family="monospace" font-size="12">DAILY DEV CARD • ${escapeXml(stats.windowLabel.toUpperCase())}</text>
  <text x="712" y="66" text-anchor="end" fill="${theme.accentPurple}" font-family="monospace" font-size="11">${escapeXml(dateStr)}</text>
  <line x1="48" y1="104" x2="712" y2="104" stroke="${theme.borderColor}" stroke-width="1.5"/>
  ${summaryLines.map((l, i) => `<text x="48" y="${138 + i * 22}" fill="${theme.primaryText}" font-family="Arial, sans-serif" font-size="14">${escapeXml(l)}</text>`).join('')}
  <line x1="48" y1="252" x2="712" y2="252" stroke="${theme.borderColor}" stroke-width="1.5"/>
  <g font-family="Arial Black, sans-serif" text-anchor="middle">
    <text x="150" y="290" fill="${theme.accentCyan}" font-size="26" font-weight="900">${stats.commits}</text>
    <text x="150" y="310" fill="${theme.primaryText}" opacity="0.7" font-family="monospace" font-size="10">COMMITS</text>
    <text x="305" y="290" fill="${theme.accentPurple}" font-size="26" font-weight="900">${stats.prs}</text>
    <text x="305" y="310" fill="${theme.primaryText}" opacity="0.7" font-family="monospace" font-size="10">PULL REQUESTS</text>
    <text x="460" y="290" fill="${theme.accentCyan}" font-size="26" font-weight="900">${stats.issues}</text>
    <text x="460" y="310" fill="${theme.primaryText}" opacity="0.7" font-family="monospace" font-size="10">ISSUES</text>
    <text x="615" y="290" fill="${theme.accentPurple}" font-size="26" font-weight="900">${stats.reposTouched.length}</text>
    <text x="615" y="310" fill="${theme.primaryText}" opacity="0.7" font-family="monospace" font-size="10">REPOS</text>
  </g>
  <line x1="48" y1="326" x2="712" y2="326" stroke="${theme.borderColor}" stroke-width="1"/>
  <text x="48" y="352" fill="${theme.accentPurple}" font-family="monospace" font-size="11">#BuildInPublic • ${escapeXml(reposLine)}</text>
  <text x="712" y="352" text-anchor="end" fill="${theme.accentCyan}" font-family="monospace" font-size="11">GitCraft</text>
</svg>`;
}

export default function DailyDevCardPage() {
  const [username, setUsername] = useState('octocat');
  const [summary, setSummary] = useState('');
  const [themeId, setThemeId] = useState('tokyo-night');
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState('');
  const [stats, setStats] = useState<DailyStats | null>(null);

  const theme = THEMES.find((t) => t.id === themeId) || THEMES[0];
  const today = new Date().toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = username.trim().replace(/^@/, '');
    if (!clean) return;

    setGenerating(true);
    setError('');

    try {
      const res = await fetch(`https://api.github.com/users/${encodeURIComponent(clean)}/events/public?per_page=100`);
      if (!res.ok) {
        throw new Error(`GitHub API returned ${res.status} for @${clean}.`);
      }
      const events = (await res.json()) as GitHubEvent[];
      const cutoff24h = Date.now() - 24 * 60 * 60 * 1000;
      const recent24h = events.filter((ev) => new Date(ev.created_at).getTime() >= cutoff24h);
      const source = recent24h.length > 0 ? recent24h : events.slice(0, 30);
      const windowLabel = recent24h.length > 0 ? 'Last 24 Hours' : 'Latest Activity';

      let commits = 0;
      let prs = 0;
      let issues = 0;
      const reposSet = new Set<string>();

      for (const ev of source) {
        if (ev.repo?.name) reposSet.add(ev.repo.name);
        if (ev.type === 'PushEvent') {
          commits += Array.isArray(ev.payload?.commits) ? ev.payload!.commits!.length : 1;
        } else if (ev.type === 'PullRequestEvent') {
          prs += 1;
        } else if (ev.type === 'IssuesEvent' || ev.type === 'IssueCommentEvent') {
          issues += 1;
        }
      }

      const reposTouched = Array.from(reposSet);
      const parsed: DailyStats = {
        username: clean,
        commits,
        prs,
        issues,
        reposTouched,
        eventCount: source.length,
        windowLabel,
      };
      setStats(parsed);

      if (!summary.trim()) {
        setSummary(
          `Logged ${commits} commit${commits === 1 ? '' : 's'}, ${prs} PR event${prs === 1 ? '' : 's'}, and ${issues} issue update${issues === 1 ? '' : 's'} across ${reposTouched.length || 0} repo${reposTouched.length === 1 ? '' : 's'}${reposTouched[0] ? ` (${reposTouched.slice(0, 2).join(', ')})` : ''}.`
        );
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load recent GitHub activity.');
    } finally {
      setGenerating(false);
    }
  };

  const handleDownloadSvg = () => {
    if (!stats) return;
    const svg = buildDailySvg(stats, summary, today, theme);
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gitcraft-daily-${stats.username}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadPng = async () => {
    if (!stats) return;
    const svg = buildDailySvg(stats, summary, today, theme);
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new window.Image();
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('Failed to render PNG'));
      img.src = url;
    });
    const canvas = document.createElement('canvas');
    canvas.width = 1520;
    canvas.height = 780;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = `gitcraft-daily-${stats.username}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-12 pb-8 text-center">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <div className="glass-pill inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--purple)' }}>
            <Calendar size={12} /> Daily Dev Card
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Share What You <span style={{ color: 'var(--accent)' }}>Built Today</span>
          </h1>
          <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            No login required. Pulls real GitHub events from the last 24 hours and exports a crisp #BuildInPublic SVG or PNG card.
          </p>
        </motion.div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form onSubmit={handleGenerate} className="lg:col-span-5 glass-card p-6 space-y-4">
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
                Custom Note (optional — auto-summarized from real events)
              </label>
              <textarea
                rows={4}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Leave blank to auto-generate from your GitHub events..."
                className="resize-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold tracking-tight mb-1.5" style={{ color: 'var(--text-muted)' }}>
                Theme
              </label>
              <div className="flex flex-wrap gap-2">
                {THEMES.slice(0, 6).map((t) => (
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
                      borderRadius: '9999px',
                      cursor: 'pointer',
                    }}
                  >
                    {t.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div className="p-3 text-xs font-mono rounded-2xl" style={{ color: 'var(--pink)', border: '1px solid var(--pink)' }}>
                {error}
              </div>
            )}

            <button type="submit" disabled={generating || !username.trim()} className="btn-primary w-full justify-center" style={{ opacity: generating ? 0.6 : 1 }}>
              {generating ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
              {generating ? 'Fetching Events...' : 'Generate Daily Card'}
            </button>
          </form>

          <div className="lg:col-span-7 flex flex-col items-center">
            {stats ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full rounded-3xl overflow-hidden"
                style={{
                  backgroundColor: theme.cardBg,
                  border: `1px solid ${theme.borderColor}`,
                  boxShadow: '0 24px 60px -16px rgba(0, 0, 0, 0.45)',
                }}
              >
                <div className="p-6 flex items-center justify-between gap-3" style={{ borderBottom: `1px solid ${theme.borderColor}` }}>
                  <div>
                    <p className="text-lg font-bold tracking-tight" style={{ color: theme.primaryText }}>
                      @{stats.username}
                    </p>
                    <p className="text-[11px] font-mono" style={{ color: theme.accentCyan }}>
                      Daily Dev Card • {stats.windowLabel}
                    </p>
                  </div>
                  <p className="text-[10px] font-mono uppercase" style={{ color: theme.accentPurple }}>{today}</p>
                </div>

                <div className="p-6">
                  <p className="text-sm leading-relaxed mb-5" style={{ color: theme.primaryText }}>
                    {summary}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4" style={{ borderTop: `1px solid ${theme.borderColor}` }}>
                    {[
                      { icon: <GitCommit size={15} />, val: stats.commits, label: 'Commits' },
                      { icon: <GitPullRequest size={15} />, val: stats.prs, label: 'PR Events' },
                      { icon: <CircleDot size={15} />, val: stats.issues, label: 'Issues' },
                      { icon: <FolderGit2 size={15} />, val: stats.reposTouched.length, label: 'Repos' },
                    ].map((s) => (
                      <div key={s.label} className="text-center p-2.5 rounded-2xl" style={{ backgroundColor: theme.bgColor, border: `1px solid ${theme.borderColor}` }}>
                        <div className="flex justify-center mb-1" style={{ color: theme.accentCyan }}>{s.icon}</div>
                        <p className="text-lg font-bold tracking-tight" style={{ color: theme.primaryText }}>{s.val}</p>
                        <p className="text-[9px] font-mono uppercase" style={{ color: theme.accentPurple }}>{s.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="px-6 py-3 flex items-center justify-between flex-wrap gap-2" style={{ borderTop: `1px solid ${theme.borderColor}` }}>
                  <p className="text-[10px] font-mono truncate max-w-[70%]" style={{ color: theme.accentPurple }}>
                    #BuildInPublic {stats.reposTouched.length > 0 ? `• ${stats.reposTouched.slice(0, 2).join(', ')}` : ''}
                  </p>
                  <p className="text-[10px] font-mono" style={{ color: theme.accentCyan }}>GitCraft</p>
                </div>
              </motion.div>
            ) : (
              <div className="w-full glass-panel p-14 text-center" style={{ borderStyle: 'dashed' }}>
                <Calendar size={32} className="mx-auto mb-3" style={{ color: 'var(--text-muted)' }} />
                <p className="text-sm font-mono" style={{ color: 'var(--text-muted)' }}>
                  Enter a username to pull real recent GitHub events and generate your card
                </p>
              </div>
            )}

            {stats && (
              <div className="flex gap-3 mt-5 flex-wrap">
                <button type="button" onClick={() => { setStats(null); setSummary(''); }} className="btn-secondary text-xs px-4 py-2">
                  <RefreshCw size={13} /> Reset
                </button>
                <button type="button" onClick={handleDownloadSvg} className="btn-secondary text-xs px-4 py-2">
                  <Download size={13} /> Export SVG
                </button>
                <button type="button" onClick={handleDownloadPng} className="btn-primary text-xs px-4 py-2">
                  <ImageIcon size={13} /> Export PNG
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
