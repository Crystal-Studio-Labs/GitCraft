'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Cpu, Github, Star, GitFork, Users, TrendingUp, RefreshCw } from 'lucide-react';
import { ProfileConfig } from '@/types/profile';

interface ProfileAnalyzerProps {
  config: ProfileConfig;
  onChange: (newConfig: ProfileConfig) => void;
}

interface GitHubData {
  login: string;
  name: string;
  bio: string;
  avatar_url: string;
  location: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

interface RepoStats {
  totalStars: number;
  totalForks: number;
  topLanguages: Record<string, number>;
  recentRepos: Array<{ name: string; stars: number; language: string | null }>;
}

export const ProfileAnalyzer: React.FC<ProfileAnalyzerProps> = ({ config, onChange }) => {
  const [username, setUsername] = useState(config.stats.githubUsername);
  const [analyzing, setAnalyzing] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [logIndex, setLogIndex] = useState(0);
  const [githubData, setGithubData] = useState<GitHubData | null>(null);
  const [repoStats, setRepoStats] = useState<RepoStats | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchGitHubData = useCallback(async (user: string) => {
    const steps = [
      'Establishing connection to github.api.signal.v3...',
      `Resolving endpoints for @${user}...`,
      'Fetching user profile data...',
      'Scanning public repositories...',
      'Analyzing commit activity matrices...',
      'Calculating language distributions...',
      'Extracting contribution streak timelines...',
      'Syncing profile configuration packages...',
      'Compilation complete! Profile signal verified.',
    ];

    setLogs([`[SYSTEM] Initializing Profile Signal Scan for @${user}...`]);
    setLogIndex(0);
    setAnalyzing(true);
    setError(null);

    // Animate log output
    for (let i = 0; i < steps.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 500 + Math.random() * 300));
      setLogs((prev) => [...prev, `[INFO] ${steps[i]}`]);
      setLogIndex(i + 1);
    }

    try {
      // Fetch user profile
      const userRes = await fetch(`https://api.github.com/users/${user}`);
      if (!userRes.ok) throw new Error(`User @${user} not found`);
      const userData: GitHubData = await userRes.json();
      setGithubData(userData);

      // Fetch repos
      const reposRes = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=stars&direction=desc`);
      const repos = await reposRes.json();

      // Calculate stats
      const totalStars = repos.reduce((acc: number, repo: any) => acc + (repo.stargazers_count || 0), 0);
      const totalForks = repos.reduce((acc: number, repo: any) => acc + (repo.forks_count || 0), 0);

      // Language distribution
      const langCount: Record<string, number> = {};
      repos.forEach((repo: any) => {
        if (repo.language) {
          langCount[repo.language] = (langCount[repo.language] || 0) + 1;
        }
      });

      const stats: RepoStats = {
        totalStars,
        totalForks,
        topLanguages: langCount,
        recentRepos: repos.slice(0, 5).map((r: any) => ({
          name: r.name,
          stars: r.stargazers_count,
          language: r.language,
        })),
      };
      setRepoStats(stats);

      // Update config with real data
      onChange({
        ...config,
        stats: { ...config.stats, githubUsername: user },
        header: {
          ...config.header,
          name: userData.name || user.charAt(0).toUpperCase() + user.slice(1),
          title: userData.bio || `Full-Stack Developer @ ${userData.location || 'GitHub'}`,
          avatarUrl: userData.avatar_url || config.header.avatarUrl,
          location: userData.location || config.header.location,
        },
      });

      setLogs((prev) => [
        ...prev,
        `[SUCCESS] Profile data synced for @${user}`,
        `[DATA] ${userData.public_repos} repos | ${totalStars} stars | ${userData.followers} followers`,
        `[DATA] Top languages: ${Object.keys(langCount).slice(0, 3).join(', ')}`,
        `[READY] SVG cards will now use live GitHub data`,
      ]);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch GitHub data');
      setLogs((prev) => [...prev, `[ERROR] ${err.message}`]);
    } finally {
      setAnalyzing(false);
    }
  }, [config, onChange]);

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;
    fetchGitHubData(username.trim());
  };

  return (
    <div className="p-6 w-full mb-6" style={{ border: 'var(--border-brutal)', boxShadow: 'var(--shadow-brutal)', backgroundColor: 'var(--bg-card)' }}>
      <h3 className="text-lg font-black font-archivo tracking-wider uppercase mb-4 flex items-center gap-2" style={{ color: 'var(--accent)' }}>
        <Cpu size={18} /> Profile Analyzer
      </h3>

      <form onSubmit={handleAnalyze} className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="flex-1 relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 font-mono text-sm" style={{ color: 'var(--text-muted)' }}>@</span>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={analyzing}
            className="w-full pl-8"
            placeholder="GitHub username"
          />
        </div>
        <button
          type="submit"
          disabled={analyzing}
          className="btn-primary text-xs px-6 flex items-center gap-2"
          style={{ opacity: analyzing ? 0.5 : 1 }}
        >
          {analyzing ? <RefreshCw size={12} className="animate-spin" /> : <Github size={12} />}
          {analyzing ? 'Scanning...' : 'Analyze Profile'}
        </button>
      </form>

      {/* Live Stats Preview */}
      {githubData && (
        <div className="mb-4 p-4 grid grid-cols-2 sm:grid-cols-4 gap-3" style={{ border: '2px solid var(--border-light)', backgroundColor: 'var(--bg-primary)' }}>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Github size={12} style={{ color: 'var(--accent)' }} />
              <span className="text-[10px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>Repos</span>
            </div>
            <p className="text-lg font-black font-archivo" style={{ color: 'var(--text-primary)' }}>{githubData.public_repos}</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Star size={12} style={{ color: 'var(--accent)' }} />
              <span className="text-[10px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>Stars</span>
            </div>
            <p className="text-lg font-black font-archivo" style={{ color: 'var(--text-primary)' }}>{repoStats?.totalStars || 0}</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Users size={12} style={{ color: 'var(--accent)' }} />
              <span className="text-[10px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>Followers</span>
            </div>
            <p className="text-lg font-black font-archivo" style={{ color: 'var(--text-primary)' }}>{githubData.followers}</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <GitFork size={12} style={{ color: 'var(--accent)' }} />
              <span className="text-[10px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>Forks</span>
            </div>
            <p className="text-lg font-black font-archivo" style={{ color: 'var(--text-primary)' }}>{repoStats?.totalForks || 0}</p>
          </div>
        </div>
      )}

      {/* Top Languages */}
      {repoStats && Object.keys(repoStats.topLanguages).length > 0 && (
        <div className="mb-4 p-4" style={{ border: '2px solid var(--border-light)', backgroundColor: 'var(--bg-primary)' }}>
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp size={12} style={{ color: 'var(--accent)' }} />
            <span className="text-[10px] font-mono font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>Top Languages</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {Object.entries(repoStats.topLanguages)
              .sort(([, a], [, b]) => b - a)
              .slice(0, 8)
              .map(([lang, count]) => (
                <span
                  key={lang}
                  className="px-2 py-1 text-[10px] font-mono font-bold"
                  style={{ border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-card)', color: 'var(--text-primary)' }}
                >
                  {lang} <span style={{ color: 'var(--text-muted)' }}>({count})</span>
                </span>
              ))}
          </div>
        </div>
      )}

      {/* Scan Log */}
      {(analyzing || logs.length > 0) && (
        <div
          className="p-4 h-[180px] overflow-y-auto font-mono text-xs space-y-1"
          style={{ backgroundColor: 'var(--bg-code)', border: '2px solid var(--border-light)', color: 'var(--success)' }}
        >
          {logs.map((log, i) => (
            <div key={i} className="leading-relaxed">{log}</div>
          ))}
          {analyzing && (
            <div className="flex items-center gap-1 animate-pulse">
              <span className="w-1.5 h-3" style={{ backgroundColor: 'var(--success)' }} />
            </div>
          )}
        </div>
      )}

      {error && (
        <div className="mt-3 p-3 text-xs font-mono" style={{ border: '1px solid var(--danger)', backgroundColor: 'var(--danger-light)', color: 'var(--danger)' }}>
          {error}
        </div>
      )}
    </div>
  );
};
