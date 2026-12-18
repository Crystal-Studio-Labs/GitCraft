'use client';

import React, { useState, useCallback } from 'react';
import { Cpu, Github, Star, GitFork, Users, TrendingUp, RefreshCw } from 'lucide-react';
import { ProfileConfig } from '@/types/profile';
import { fetchGitHubProfile, GitHubProfileData } from '@/lib/github';

interface ProfileAnalyzerProps {
  config: ProfileConfig;
  onChange: (newConfig: ProfileConfig) => void;
}

export const ProfileAnalyzer: React.FC<ProfileAnalyzerProps> = ({ config, onChange }) => {
  const [username, setUsername] = useState(config.stats.githubUsername);
  const [analyzing, setAnalyzing] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [profile, setProfile] = useState<GitHubProfileData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const runAnalysis = useCallback(
    async (user: string) => {
      setLogs([`[SYSTEM] Initializing real GitHub scan for @${user}...`]);
      setAnalyzing(true);
      setError(null);

      try {
        setLogs((prev) => [
          ...prev,
          `[INFO] Fetching profile, repositories, and language distribution...`,
        ]);
        const data = await fetchGitHubProfile(user);
        setProfile(data);

        onChange({
          ...config,
          stats: { ...config.stats, githubUsername: data.user.login },
          header: {
            ...config.header,
            name: data.user.name || data.user.login,
            title:
              data.user.bio ||
              `Developer ${data.user.location ? `· ${data.user.location}` : 'on GitHub'}`,
            avatarUrl: data.user.avatar_url || config.header.avatarUrl,
            location: data.user.location || config.header.location,
            company: data.user.company || config.header.company,
          },
          socials: {
            ...config.socials,
            github: data.user.login,
            twitter: data.user.twitter_username || config.socials.twitter,
            portfolio: data.user.blog || config.socials.portfolio,
          },
        });

        setLogs((prev) => [
          ...prev,
          `[SUCCESS] Synced @${data.user.login}`,
          `[DATA] ${data.user.public_repos} repos | ${data.totalStars} stars | ${data.totalForks} forks | ${data.user.followers} followers`,
          `[DATA] Top languages: ${data.languages.slice(0, 4).map((l) => l.name).join(', ') || 'None detected'}`,
          `[READY] Live Studio & SVG cards updated.`,
        ]);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to fetch GitHub data';
        setError(message);
        setLogs((prev) => [...prev, `[ERROR] ${message}`]);
      } finally {
        setAnalyzing(false);
      }
    },
    [config, onChange]
  );

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;
    runAnalysis(username.trim());
  };

  return (
    <div className="glass-card rounded-3xl p-5 sm:p-6 w-full">
      <h3
        className="text-base font-semibold tracking-tight mb-4 flex items-center gap-2"
        style={{ color: 'var(--accent)' }}
      >
        <Cpu size={17} /> Profile Analyzer
      </h3>

      <form onSubmit={handleAnalyze} className="flex flex-col sm:flex-row gap-2.5 mb-4">
        <div className="flex-1 relative">
          <span
            className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-sm z-10 pointer-events-none"
            style={{ color: 'var(--text-muted)' }}
          >
            @
          </span>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={analyzing}
            className="w-full rounded-full font-mono text-sm focus:outline-none"
            placeholder="GitHub username"
            style={{
              paddingLeft: '2.1rem',
              border: '1px solid var(--border-light)',
              backgroundColor: 'var(--bg-input)',
              color: 'var(--text-primary)',
            }}
          />
        </div>
        <button
          type="submit"
          disabled={analyzing}
          className="btn-primary rounded-full text-xs px-5 py-2.5 flex items-center justify-center gap-2 font-medium"
          style={{ opacity: analyzing ? 0.55 : 1 }}
        >
          {analyzing ? <RefreshCw size={13} className="animate-spin" /> : <Github size={13} />}
          {analyzing ? 'Scanning…' : 'Analyze Profile'}
        </button>
      </form>

      {/* Live Stats Preview */}
      {profile && (
        <div className="glass-panel rounded-2xl mb-4 p-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { icon: <Github size={13} style={{ color: 'var(--accent)' }} />, label: 'Repos', val: profile.user.public_repos },
            { icon: <Star size={13} style={{ color: 'var(--accent)' }} />, label: 'Stars', val: profile.totalStars },
            { icon: <Users size={13} style={{ color: 'var(--accent)' }} />, label: 'Followers', val: profile.user.followers },
            { icon: <GitFork size={13} style={{ color: 'var(--accent)' }} />, label: 'Forks', val: profile.totalForks },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                {stat.icon}
                <span className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                  {stat.label}
                </span>
              </div>
              <p
                className="text-xl font-semibold tracking-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                {stat.val}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Top Languages */}
      {profile && profile.languages.length > 0 && (
        <div className="glass-panel rounded-2xl mb-4 p-4">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp size={13} style={{ color: 'var(--accent)' }} />
            <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              Top Languages
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {profile.languages.slice(0, 8).map((lang) => (
              <span
                key={lang.name}
                className="glass-pill flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium"
                style={{ color: 'var(--text-primary)' }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: lang.color }}
                />
                {lang.name}{' '}
                <span style={{ color: 'var(--text-muted)' }}>({lang.count})</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Scan Log */}
      {(analyzing || logs.length > 0) && (
        <div
          className="p-4 h-[136px] overflow-y-auto font-mono text-[11px] space-y-1 rounded-2xl"
          style={{
            backgroundColor: 'var(--bg-code)',
            border: '1px solid var(--border-light)',
            color: 'var(--success)',
          }}
        >
          {logs.map((log, i) => (
            <div key={i} className="leading-relaxed">
              {log}
            </div>
          ))}
          {analyzing && (
            <div className="flex items-center gap-1 animate-pulse">
              <span className="w-1.5 h-3 rounded-full" style={{ backgroundColor: 'var(--success)' }} />
            </div>
          )}
        </div>
      )}

      {error && (
        <div
          className="mt-3 p-3.5 rounded-2xl text-xs font-mono"
          style={{
            border: '1px solid var(--danger)',
            backgroundColor: 'var(--danger-light)',
            color: 'var(--danger)',
          }}
        >
          {error}
        </div>
      )}
    </div>
  );
};
