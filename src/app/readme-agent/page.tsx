'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Bot, Play, Pause, RotateCcw, Copy, Check, Download, Settings, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { fetchGitHubProfile, fetchContributionCalendar, GitHubProfileData, ContributionCalendar } from '@/lib/github';
import {
  streamAIResponse,
  streamDeterministicText,
  getAIConfig,
  hasAIConfigured,
  DEFAULT_PROVIDER_SETTINGS,
} from '@/lib/aiClient';
import { ApiKeyModal } from '@/components/api-key/ApiKeyManager';

function buildRealProfileMarkdown(profile: GitHubProfileData, calendar: ContributionCalendar, origin: string): string {
  const { user, repos, languages, totalStars, totalForks } = profile;
  const login = user.login;
  const displayName = user.name || login;
  const topRepos = [...repos].filter((r) => !r.fork).sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 5);
  const topLangs = languages.slice(0, 6).map((l) => `- **${l.name}** — ${l.percentage}%`).join('\n');
  const repoLines = topRepos
    .map((r) => `### [${r.name}](${r.html_url})\n${r.description || 'Open-source repository.'}\n- Language: \`${r.language || 'Mixed'}\` · ★ ${r.stargazers_count} · ⑂ ${r.forks_count}\n`)
    .join('\n');

  return `# 👋 Hey, I'm ${displayName} (@${login})

${user.bio ? `> ${user.bio}\n` : ''}
## Snapshot
- Repositories: **${user.public_repos}** public
- Total Stars: **${totalStars.toLocaleString()}**
- Total Forks: **${totalForks.toLocaleString()}**
- Followers: **${user.followers.toLocaleString()}**
- Contributions (last year): **${calendar.totalContributions.toLocaleString()}**
- Current Streak: **${calendar.currentStreak} days** (Longest: **${calendar.longestStreak} days**)
${user.location ? `- Location: **${user.location}**` : ''}

## Live GitCraft Cards
<p align="center">
  <img alt="Stats" src="${origin}/api/card/stats?user=${encodeURIComponent(login)}&theme=tokyo-night&mode=dark" />
  <img alt="Streak" src="${origin}/api/card/streak?user=${encodeURIComponent(login)}&theme=tokyo-night&mode=dark" />
</p>

## Top Languages
${topLangs || '- No language breakdown available yet.'}

## Featured Repositories
${repoLines || '- No non-fork repositories found.'}

---
<sub>Streamed from live GitHub data via GitCraft README Agent</sub>
`;
}

export default function ReadmeAgentPage() {
  const [username, setUsername] = useState('torvalds');
  const [streaming, setStreaming] = useState(false);
  const [paused, setPaused] = useState(false);
  const [content, setContent] = useState('');
  const [copied, setCopied] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [error, setError] = useState('');
  const [showApiModal, setShowApiModal] = useState(false);
  const [providerBadge, setProviderBadge] = useState('Live Data Stream');

  const abortRef = useRef<AbortController | null>(null);
  const pausedRef = useRef(false);
  const outputRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const sync = () => {
      if (hasAIConfigured()) {
        const cfg = getAIConfig();
        setProviderBadge(`${DEFAULT_PROVIDER_SETTINGS[cfg.provider].label} • ${cfg.model}`);
      } else {
        setProviderBadge('No AI Key • Live Data Stream');
      }
    };
    sync();
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [showApiModal]);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [content]);

  const waitWhilePaused = async (signal: AbortSignal) => {
    while (pausedRef.current && !signal.aborted) {
      await new Promise((r) => setTimeout(r, 80));
    }
  };

  const startStream = async () => {
    const clean = username.trim().replace(/^@/, '');
    if (!clean) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setContent('');
    setError('');
    setPaused(false);
    setStreaming(true);
    setStatusMsg(`Fetching live GitHub profile & repos for @${clean}...`);

    try {
      const [profile, calendar] = await Promise.all([
        fetchGitHubProfile(clean),
        fetchContributionCalendar(clean),
      ]);
      if (controller.signal.aborted) return;

      const origin = typeof window !== 'undefined' ? window.location.origin : '';
      const fallbackMd = buildRealProfileMarkdown(profile, calendar, origin);

      const handleChunk = async (chunk: string) => {
        if (controller.signal.aborted) return;
        await waitWhilePaused(controller.signal);
        if (!controller.signal.aborted) {
          setContent((prev) => prev + chunk);
        }
      };

      if (hasAIConfigured()) {
        const cfg = getAIConfig();
        setStatusMsg(`Streaming from ${DEFAULT_PROVIDER_SETTINGS[cfg.provider].label} (${cfg.model})...`);
        const prompt = `Draft a crisp, engaging GitHub profile README.md for @${clean} using ONLY these verified facts:
Name: ${profile.user.name || clean}
Bio: ${profile.user.bio || 'N/A'}
Location: ${profile.user.location || 'N/A'}
Public repos: ${profile.user.public_repos} | Stars: ${profile.totalStars} | Forks: ${profile.totalForks} | Followers: ${profile.user.followers}
Contributions (last year): ${calendar.totalContributions} | Current streak: ${calendar.currentStreak}d | Longest streak: ${calendar.longestStreak}d
Top languages: ${profile.languages.slice(0, 6).map((l) => `${l.name} (${l.percentage}%)`).join(', ')}
Top repos: ${profile.repos.filter((r) => !r.fork).sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 5).map((r) => `${r.name} (★${r.stargazers_count}): ${r.description || 'No description'}`).join(' | ')}
Include GitCraft SVG card embeds pointing to:
${origin}/api/card/stats?user=${encodeURIComponent(clean)}&theme=tokyo-night&mode=dark
${origin}/api/card/streak?user=${encodeURIComponent(clean)}&theme=tokyo-night&mode=dark
Return clean Markdown only.`;

        await streamAIResponse(
          prompt,
          (chunk) => {
            void handleChunk(chunk);
          },
          {
            signal: controller.signal,
            systemPrompt: 'You are a developer documentation agent. Stream clean Markdown only.',
            fallback: fallbackMd,
          }
        );
      } else {
        setStatusMsg(`Streaming real GitHub data for @${clean} (no AI key configured)...`);
        await streamDeterministicText(
          fallbackMd,
          (chunk) => {
            void handleChunk(chunk);
          },
          controller.signal,
          16
        );
      }

      if (!controller.signal.aborted) {
        setStatusMsg(`Completed README stream for @${clean}.`);
      }
    } catch (err) {
      if (!controller.signal.aborted) {
        setError(err instanceof Error ? err.message : 'Streaming failed.');
        setStatusMsg('');
      }
    } finally {
      if (!controller.signal.aborted) {
        setStreaming(false);
        setPaused(false);
      }
    }
  };

  const stopStream = () => {
    abortRef.current?.abort();
    setStreaming(false);
    setPaused(false);
    setStatusMsg('Stream stopped.');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${username.trim() || 'README'}-agent.md`;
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
            <Bot size={12} /> Live README Agent
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Watch Your README <span style={{ color: 'var(--accent)' }}>Stream Live</span>
          </h1>
          <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Real GitHub data fetched live, streamed token-by-token from your configured AI provider (Gemini, OpenAI, Anthropic, or Local Ollama) — or real data-driven markdown with zero API key.
          </p>
        </motion.div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 pb-24">
        <div className="glass-card p-5 mb-6 space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={streaming}
              className="flex-1"
              placeholder="GitHub username (e.g. torvalds)"
            />
            <div className="flex gap-2 flex-wrap">
              {!streaming ? (
                <button type="button" onClick={startStream} disabled={!username.trim()} className="btn-primary px-6">
                  <Play size={14} /> Start Agent
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    className="btn-secondary px-4"
                  >
                    {paused ? <Play size={14} /> : <Pause size={14} />}
                    {paused ? 'Resume' : 'Pause'}
                  </button>
                  <button
                    type="button"
                    onClick={stopStream}
                    className="flex items-center gap-2 px-4 py-2 rounded-2xl font-semibold tracking-tight text-xs uppercase"
                    style={{
                      backgroundColor: 'var(--pink)',
                      color: 'var(--text-inverse)',
                      border: '1px solid var(--border-light)',
                      boxShadow: '0 8px 24px -8px rgba(0, 0, 0, 0.35)',
                    }}
                  >
                    <RotateCcw size={14} /> Stop
                  </button>
                </>
              )}
              <button type="button" onClick={() => setShowApiModal(true)} className="btn-secondary px-3" title="AI Provider Settings">
                <Settings size={14} />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between flex-wrap gap-2 text-[11px] font-mono">
            <span className="inline-flex items-center gap-1.5" style={{ color: hasAIConfigured() ? 'var(--success)' : 'var(--text-muted)' }}>
              <Sparkles size={11} /> {providerBadge}
            </span>
            {statusMsg && <span style={{ color: 'var(--accent)' }}>{statusMsg}</span>}
          </div>
          {error && (
            <div className="p-2.5 text-xs font-mono rounded-2xl" style={{ color: 'var(--pink)', border: '1px solid var(--pink)' }}>
              {error}
            </div>
          )}
        </div>

        <div className="glass-panel p-6">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <h3 className="font-semibold text-xs uppercase tracking-widest flex items-center gap-2" style={{ color: 'var(--accent)' }}>
              Agent Output
              {streaming && !paused && <span style={{ color: 'var(--success)' }}>● LIVE</span>}
              {streaming && paused && <span style={{ color: 'var(--warning)' }}>❚❚ PAUSED</span>}
            </h3>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono mr-2" style={{ color: 'var(--text-muted)' }}>
                {content.length.toLocaleString()} chars
              </span>
              {content && (
                <>
                  <button type="button" onClick={handleCopy} className="btn-secondary text-[11px] px-3 py-1.5">
                    {copied ? <Check size={12} style={{ color: 'var(--success)' }} /> : <Copy size={12} />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                  <button type="button" onClick={handleDownload} className="btn-primary text-[11px] px-3 py-1.5">
                    <Download size={12} /> Download .md
                  </button>
                </>
              )}
            </div>
          </div>

          <div
            ref={outputRef}
            className="p-4 font-mono text-xs whitespace-pre-wrap min-h-[420px] max-h-[640px] overflow-y-auto rounded-2xl"
            style={{
              backgroundColor: 'var(--bg-code)',
              border: '1px solid var(--border-light)',
              color: 'var(--accent)',
            }}
          >
            {content || (
              <span style={{ color: 'var(--text-muted)' }}>
                Click &quot;Start Agent&quot; to fetch live GitHub data and stream your README.
              </span>
            )}
            {streaming && !paused && (
              <span className="inline-block w-2 h-4 animate-pulse ml-0.5 align-middle" style={{ backgroundColor: 'var(--success)' }} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
