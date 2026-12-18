'use client';

import React, { useEffect, useState } from 'react';
import { Star, GitFork, Users, ArrowLeft, Download, ExternalLink, Loader2, MapPin, Flame, BookOpen } from 'lucide-react';
import { THEMES } from '@/lib/themes';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { fetchGitHubProfile, fetchContributionCalendar, GitHubProfileData, ContributionCalendar } from '@/lib/github';

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatNum(n: number): string {
  return n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : String(n);
}

function buildStaticHtml(profile: GitHubProfileData, calendar: ContributionCalendar, theme: (typeof THEMES)[number]): string {
  const { user, repos, languages, totalStars, totalForks } = profile;
  const topRepos = [...repos].filter((r) => !r.fork).sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 6);
  const name = escapeHtml(user.name || user.login);
  const bio = escapeHtml(user.bio || 'Open-source developer.');

  const langHtml = languages
    .slice(0, 6)
    .map(
      (l) => `
      <div class="lang">
        <div class="lang-row"><span>${escapeHtml(l.name)}</span><span>${l.percentage}%</span></div>
        <div class="bar"><div class="fill" style="width:${l.percentage}%;background:${l.color}"></div></div>
      </div>`
    )
    .join('');

  const repoHtml = topRepos
    .map(
      (r) => `
      <a class="repo" href="${escapeHtml(r.html_url)}" target="_blank" rel="noreferrer">
        <div class="repo-head"><strong>${escapeHtml(r.name)}</strong><span>★ ${r.stargazers_count.toLocaleString()}</span></div>
        <p>${escapeHtml(r.description || 'Repository on GitHub.')}</p>
        <small>${escapeHtml(r.language || 'Code')} · ⑂ ${r.forks_count.toLocaleString()}</small>
      </a>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${name} (@${escapeHtml(user.login)}) — GitCraft Showcase</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: ${theme.bgColor}; color: ${theme.primaryText}; font-family: ui-sans-serif, system-ui, sans-serif; padding: 40px 16px; }
    .wrap { max-width: 920px; margin: 0 auto; border: 1px solid ${theme.borderColor}; background: ${theme.cardBg}; border-radius: 24px; box-shadow: 0 24px 60px -16px rgba(0,0,0,0.45); backdrop-filter: blur(20px); overflow: hidden; }
    .hero { text-align: center; padding: 40px 24px; border-bottom: 1px solid ${theme.borderColor}; }
    .avatar { width: 104px; height: 104px; border-radius: 10px; border: 3px solid ${theme.accentCyan}; object-fit: cover; margin-bottom: 14px; }
    h1 { font-size: 32px; letter-spacing: -0.02em; text-transform: uppercase; }
    .handle { color: ${theme.accentCyan}; font-family: monospace; margin-top: 6px; }
    .bio { max-width: 560px; margin: 12px auto 0; opacity: 0.8; font-size: 14px; line-height: 1.5; }
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); border-bottom: 1px solid ${theme.borderColor}; }
    .stat { padding: 20px; text-align: center; border-right: 1px solid ${theme.borderColor}; }
    .stat strong { display: block; font-size: 24px; color: ${theme.accentCyan}; }
    .stat span { font-size: 11px; text-transform: uppercase; font-family: monospace; color: ${theme.accentPurple}; }
    .section { padding: 28px; border-bottom: 1px solid ${theme.borderColor}; }
    .section h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: ${theme.accentCyan}; margin-bottom: 16px; }
    .lang { margin-bottom: 12px; font-family: monospace; font-size: 12px; }
    .lang-row { display: flex; justify-content: space-between; margin-bottom: 4px; }
    .bar { height: 8px; background: ${theme.bgColor}; border: 1px solid ${theme.borderColor}; border-radius: 3px; overflow: hidden; }
    .fill { height: 100%; }
    .repos { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px; }
    .repo { display: block; text-decoration: none; color: inherit; background: ${theme.bgColor}; border: 1px solid ${theme.borderColor}; border-radius: 16px; padding: 16px; }
    .repo-head { display: flex; justify-content: space-between; gap: 8px; margin-bottom: 8px; color: ${theme.accentCyan}; font-size: 14px; }
    .repo p { font-size: 12px; opacity: 0.8; line-height: 1.45; margin-bottom: 10px; }
    .repo small { font-family: monospace; font-size: 11px; color: ${theme.accentPurple}; }
    footer { padding: 16px 24px; text-align: center; font-family: monospace; font-size: 11px; opacity: 0.65; }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="hero">
      <img class="avatar" src="${escapeHtml(user.avatar_url)}" alt="${escapeHtml(user.login)}" />
      <h1>${name}</h1>
      <div class="handle">@${escapeHtml(user.login)}</div>
      <p class="bio">${bio}</p>
    </div>
    <div class="stats">
      <div class="stat"><strong>${totalStars.toLocaleString()}</strong><span>Stars</span></div>
      <div class="stat"><strong>${totalForks.toLocaleString()}</strong><span>Forks</span></div>
      <div class="stat"><strong>${user.public_repos.toLocaleString()}</strong><span>Repos</span></div>
      <div class="stat"><strong>${user.followers.toLocaleString()}</strong><span>Followers</span></div>
      <div class="stat"><strong>${calendar.totalContributions.toLocaleString()}</strong><span>Contribs/Yr</span></div>
    </div>
    <div class="section">
      <h2>Top Languages</h2>
      ${langHtml}
    </div>
    <div class="section">
      <h2>Featured Repositories</h2>
      <div class="repos">${repoHtml}</div>
    </div>
    <footer>Generated with GitCraft Showcase • Static HTML Export</footer>
  </div>
</body>
</html>`;
}

export default function ShowcasePage() {
  const params = useParams();
  const username = decodeURIComponent(String(params?.username || 'octocat')).replace(/^@/, '');
  const [themeId, setThemeId] = useState('tokyo-night');
  const [profile, setProfile] = useState<GitHubProfileData | null>(null);
  const [calendar, setCalendar] = useState<ContributionCalendar | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    Promise.all([fetchGitHubProfile(username), fetchContributionCalendar(username)])
      .then(([p, c]) => {
        if (!active) return;
        setProfile(p);
        setCalendar(c);
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : `Could not load profile @${username}`);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [username]);

  const theme = THEMES.find((t) => t.id === themeId) || THEMES[0];

  const handleDownloadHtml = () => {
    if (!profile || !calendar) return;
    const html = buildStaticHtml(profile, calendar, theme);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${profile.user.login}-portfolio.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
        <Loader2 className="animate-spin" size={32} style={{ color: 'var(--accent)' }} />
        <p className="text-xs font-mono uppercase" style={{ color: 'var(--text-muted)' }}>
          Loading real GitHub portfolio for @{username}...
        </p>
      </div>
    );
  }

  if (error || !profile || !calendar) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
        <div className="glass-card p-8 text-center max-w-md">
          <h1 className="text-2xl font-bold tracking-tight mb-3">Profile Unavailable</h1>
          <p className="text-xs font-mono mb-6" style={{ color: 'var(--pink)' }}>{error || 'User not found.'}</p>
          <Link href="/" className="btn-primary text-xs px-5 py-2 inline-flex">
            <ArrowLeft size={14} /> Back Home
          </Link>
        </div>
      </div>
    );
  }

  const topRepos = [...profile.repos].filter((r) => !r.fork).sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 6);

  return (
    <div className="min-h-screen" style={{ backgroundColor: theme.bgColor, color: theme.primaryText }}>
      <div className="max-w-5xl mx-auto px-4 pt-6 flex items-center justify-between gap-4 flex-wrap">
        <Link href="/" className="inline-flex items-center gap-2 text-xs font-mono hover:underline" style={{ color: theme.accentCyan }}>
          <ArrowLeft size={12} /> Back to GitCraft
        </Link>
        <div className="flex items-center gap-2 flex-wrap">
          {THEMES.slice(0, 5).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setThemeId(t.id)}
              className="px-2.5 py-1 text-[10px] font-semibold tracking-tight uppercase rounded-2xl cursor-pointer"
              style={{
                backgroundColor: themeId === t.id ? t.accentCyan : theme.cardBg,
                color: themeId === t.id ? t.bgColor : theme.primaryText,
                border: `1px solid ${theme.borderColor}`,
              }}
            >
              {t.name.split(' ')[0]}
            </button>
          ))}
          <button
            type="button"
            onClick={handleDownloadHtml}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold tracking-tight uppercase rounded-2xl cursor-pointer"
            style={{
              backgroundColor: theme.accentCyan,
              color: theme.bgColor,
              border: `1px solid ${theme.borderColor}`,
              boxShadow: '0 10px 26px -8px rgba(0, 0, 0, 0.35)',
            }}
          >
            <Download size={12} /> Download Static HTML
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl overflow-hidden"
          style={{
            border: `1px solid ${theme.borderColor}`,
            backgroundColor: theme.cardBg,
            boxShadow: '0 24px 60px -16px rgba(0, 0, 0, 0.45)',
          }}
        >
          <div className="p-8 md:p-10 text-center" style={{ borderBottom: `1px solid ${theme.borderColor}` }}>
            <img
              src={profile.user.avatar_url}
              alt={profile.user.login}
              className="w-24 h-24 rounded-3xl mx-auto mb-4 object-cover"
              style={{ border: `2px solid ${theme.accentCyan}` }}
            />
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
              {profile.user.name || profile.user.login}
            </h1>
            <a
              href={profile.user.html_url}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-mono mt-1.5 inline-flex items-center gap-1 hover:underline"
              style={{ color: theme.accentCyan }}
            >
              @{profile.user.login} <ExternalLink size={12} />
            </a>
            {profile.user.bio && (
              <p className="text-sm mt-3 max-w-xl mx-auto opacity-85">{profile.user.bio}</p>
            )}
            {profile.user.location && (
              <p className="text-xs font-mono mt-2 inline-flex items-center gap-1" style={{ color: theme.accentPurple }}>
                <MapPin size={12} /> {profile.user.location}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5" style={{ borderBottom: `1px solid ${theme.borderColor}` }}>
            {[
              { icon: <Star size={16} />, val: formatNum(profile.totalStars), label: 'Stars' },
              { icon: <GitFork size={16} />, val: formatNum(profile.totalForks), label: 'Forks' },
              { icon: <BookOpen size={16} />, val: formatNum(profile.user.public_repos), label: 'Repos' },
              { icon: <Users size={16} />, val: formatNum(profile.user.followers), label: 'Followers' },
              { icon: <Flame size={16} />, val: formatNum(calendar.totalContributions), label: 'Contribs/Yr' },
            ].map((s, i) => (
              <div
                key={s.label}
                className="p-5 text-center"
                style={{ borderRight: i < 4 ? `1px solid ${theme.borderColor}` : 'none' }}
              >
                <div className="flex justify-center mb-1" style={{ color: theme.accentCyan }}>{s.icon}</div>
                <p className="text-xl font-bold tracking-tight">{s.val}</p>
                <p className="text-[10px] font-mono uppercase" style={{ color: theme.accentPurple }}>{s.label}</p>
              </div>
            ))}
          </div>

          <div className="p-6 md:p-8" style={{ borderBottom: `1px solid ${theme.borderColor}` }}>
            <h2 className="font-semibold text-xs uppercase tracking-widest mb-4" style={{ color: theme.accentCyan }}>
              Top Languages
            </h2>
            <div className="space-y-3">
              {profile.languages.slice(0, 6).map((l) => (
                <div key={l.name}>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span>{l.name}</span>
                    <span style={{ color: theme.accentPurple }}>{l.percentage}%</span>
                  </div>
                  <div className="w-full h-2.5 rounded-sm overflow-hidden" style={{ border: `1px solid ${theme.borderColor}`, backgroundColor: theme.bgColor }}>
                    <div className="h-full" style={{ width: `${l.percentage}%`, backgroundColor: l.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 md:p-8">
            <h2 className="font-semibold text-xs uppercase tracking-widest mb-4" style={{ color: theme.accentCyan }}>
              Featured Repositories
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {topRepos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-2xl block transition-transform hover:-translate-y-0.5"
                  style={{
                    backgroundColor: theme.bgColor,
                    border: `1px solid ${theme.borderColor}`,
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-semibold tracking-tight text-sm uppercase truncate" style={{ color: theme.accentCyan }}>
                      {repo.name}
                    </span>
                    <span className="text-[11px] font-mono shrink-0" style={{ color: theme.accentPurple }}>
                      ★ {repo.stargazers_count.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs opacity-75 mb-3 line-clamp-2">
                    {repo.description || 'Active repository on GitHub.'}
                  </p>
                  <div className="flex items-center justify-between text-[10px] font-mono opacity-80">
                    <span>{repo.language || 'Mixed'}</span>
                    <span>⑂ {repo.forks_count.toLocaleString()}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
