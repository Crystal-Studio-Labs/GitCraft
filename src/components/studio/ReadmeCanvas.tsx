'use client';

import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ProfileConfig } from '@/types/profile';
import { Eye, Code, Copy, Check, Download, Image as ImageIcon, ExternalLink, Palette, UploadCloud, GitPullRequest, GitCommit } from 'lucide-react';
import { useSession, signIn } from 'next-auth/react';
import { SVG_THEMES } from '@/lib/svgThemes';

interface ReadmeCanvasProps {
  config: ProfileConfig;
  markdown: string;
  themeId: string;
  dualMode?: boolean;
}

const SVG_THEME_NAMES = Object.keys(SVG_THEMES);

const CARD_TYPES = [
  { id: 'profile', name: 'Profile', icon: '👤', enabledBy: 'showStatsCard' as const },
  { id: 'stats', name: 'Stats', icon: '📊', enabledBy: 'showStatsCard' as const },
  { id: 'streak', name: 'Streak', icon: '🔥', enabledBy: 'showStreakCard' as const },
  { id: 'languages', name: 'Languages', icon: '💻', enabledBy: 'showLanguagesCard' as const },
  { id: 'contribution', name: 'Contributions', icon: '🟩', enabledBy: 'showStatsCard' as const },
  { id: 'waka', name: 'Activity', icon: '⏱️', enabledBy: 'showStatsCard' as const },
];

function CopyBtn({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async (e) => {
        e.stopPropagation();
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }}
      className="glass-pill flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-medium transition-all"
      style={{
        color: copied ? 'var(--success)' : 'var(--text-muted)',
        backgroundColor: copied ? 'var(--success-light)' : undefined,
        cursor: 'pointer',
      }}
    >
      {copied ? <Check size={11} /> : <Copy size={11} />}
      {copied ? 'Copied' : label}
    </button>
  );
}

export const ReadmeCanvas: React.FC<ReadmeCanvasProps> = ({
  config,
  markdown,
  themeId,
  dualMode = false,
}) => {
  const [activeTab, setActiveTab] = useState<'preview' | 'code' | 'svg'>('preview');
  const [copied, setCopied] = useState(false);
  const [svgTheme, setSvgTheme] = useState('default');
  const [embedFormat, setEmbedFormat] = useState<'markdown' | 'html'>('markdown');
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const { data: session } = useSession();
  const [publishOpen, setPublishOpen] = useState(false);
  const [publishMode, setPublishMode] = useState<'pr' | 'commit'>('pr');
  const [publishing, setPublishing] = useState(false);
  const [publishResult, setPublishResult] = useState<{ url: string; mode: 'pr' | 'commit'; prNumber?: number } | null>(null);
  const [publishError, setPublishError] = useState<string | null>(null);
  const [needsReauth, setNeedsReauth] = useState(false);

  const handlePublish = async () => {
    setPublishing(true);
    setPublishError(null);
    setPublishResult(null);
    setNeedsReauth(false);
    try {
      const res = await fetch('/api/v1/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ markdown, mode: publishMode }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPublishError(data.error || 'Publish failed.');
        setNeedsReauth(Boolean(data.needsReauth));
        return;
      }
      setPublishResult({ url: data.url, mode: data.mode, prNumber: data.prNumber });
    } catch {
      setPublishError('Network error while publishing to GitHub.');
    } finally {
      setPublishing(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadReadme = () => {
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'README.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getThemeColors = () => {
    switch (themeId) {
      case 'cyberpunk':
        return { bg: 'rgba(10, 8, 28, 0.92)', border: 'rgba(56, 189, 248, 0.35)', text: '#e0f2fe', accent: '#38bdf8' };
      case 'sticker-bomb':
        return { bg: 'rgba(255, 251, 235, 0.92)', border: 'rgba(217, 119, 6, 0.25)', text: '#1e293b', accent: '#d97706' };
      default:
        return { bg: 'rgba(15, 23, 42, 0.88)', border: 'rgba(255, 255, 255, 0.14)', text: '#f8fafc', accent: '#38bdf8' };
    }
  };

  const themeColors = getThemeColors();
  const username = config.stats.githubUsername || 'octocat';
  const [baseUrl, setBaseUrl] = useState('');
  useEffect(() => {
    setBaseUrl(window.location.origin);
  }, []);

  const getCardUrl = (cardId: string, mode?: 'dark' | 'light') => {
    const base = `${baseUrl}/api/card/${cardId}?user=${encodeURIComponent(username)}&theme=${encodeURIComponent(svgTheme)}`;
    return mode ? `${base}&mode=${mode}` : base;
  };

  const getMarkdownEmbed = (cardId: string) => {
    if (dualMode) {
      return [
        `<picture>`,
        `  <source media="(prefers-color-scheme: dark)" srcset="${getCardUrl(cardId, 'dark')}" />`,
        `  <source media="(prefers-color-scheme: light)" srcset="${getCardUrl(cardId, 'light')}" />`,
        `  <img src="${getCardUrl(cardId, 'dark')}" alt="${cardId} Card" />`,
        `</picture>`,
      ].join('\n');
    }
    return `![${cardId} Card](${getCardUrl(cardId)})`;
  };

  const getHtmlEmbed = (cardId: string) => {
    if (dualMode) return getMarkdownEmbed(cardId);
    return `<img src="${getCardUrl(cardId)}" alt="${cardId} Card" />`;
  };

  const enabledCards = CARD_TYPES.filter((card) => {
    if (card.id === 'streak') return config.stats.showStreakCard;
    if (card.id === 'languages') return config.stats.showLanguagesCard;
    return config.stats.showStatsCard;
  });

  const allEmbedCode = enabledCards
    .map((card) => (embedFormat === 'markdown' ? getMarkdownEmbed(card.id) : getHtmlEmbed(card.id)))
    .join('\n');

  const handleDownloadSvg = async (cardId: string) => {
    try {
      const res = await fetch(getCardUrl(cardId));
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `gitcraft-${cardId}-${svgTheme}.svg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Download failed:', err);
    }
  };

  return (
    <div className="glass-card rounded-3xl flex flex-col h-full p-5">
      {/* Canvas Tabs */}
      <div
        className="flex flex-wrap justify-between items-center gap-2.5 pb-4 mb-5"
        style={{ borderBottom: '1px solid var(--border-light)' }}
      >
        <div className="flex gap-1.5">
          {[
            { id: 'preview' as const, icon: <Eye size={13} />, label: 'Live Canvas' },
            { id: 'svg' as const, icon: <ImageIcon size={13} />, label: 'SVG Cards' },
            { id: 'code' as const, icon: <Code size={13} />, label: 'Code' },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className="px-3.5 py-2 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all"
                style={{
                  color: active ? 'var(--text-inverse)' : 'var(--text-muted)',
                  backgroundColor: active ? 'var(--accent)' : 'var(--bg-secondary)',
                  border: '1px solid var(--border-light)',
                  cursor: 'pointer',
                }}
              >
                {tab.icon} {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab !== 'svg' && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="btn-secondary rounded-full text-xs px-3.5 py-1.5 flex items-center gap-1.5"
            >
              {copied ? <Check size={13} style={{ color: 'var(--success)' }} /> : <Copy size={13} />}
              {copied ? 'Copied' : 'Copy'}
            </button>
            <button
              type="button"
              onClick={handleDownloadReadme}
              className="btn-primary rounded-full text-xs px-4 py-1.5 flex items-center gap-1.5"
            >
              <Download size={13} />
              README.md
            </button>
            <button
              type="button"
              onClick={() => setPublishOpen((v) => !v)}
              className="btn-secondary rounded-full text-xs px-3.5 py-1.5 flex items-center gap-1.5"
            >
              <UploadCloud size={13} />
              Publish
            </button>
          </div>
        )}
      </div>

      {publishOpen && activeTab !== 'svg' && (
        <div
          className="glass-panel rounded-2xl p-4 flex flex-col gap-3"
          style={{ border: '1px solid var(--border-light)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>
              {session?.user?.login
                ? `Publish to ${session.user.login}/${session.user.login}/README.md`
                : 'Optional: Sign in with GitHub to publish directly to your profile repo'}
            </div>
            {session?.user?.login ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPublishMode('pr')}
                  className="rounded-full text-[11px] px-3 py-1 flex items-center gap-1"
                  style={{
                    backgroundColor: publishMode === 'pr' ? 'var(--accent)' : 'var(--bg-secondary)',
                    color: publishMode === 'pr' ? 'var(--text-inverse)' : 'var(--text-muted)',
                    border: '1px solid var(--border-light)',
                  }}
                >
                  <GitPullRequest size={12} /> Open PR
                </button>
                <button
                  type="button"
                  onClick={() => setPublishMode('commit')}
                  className="rounded-full text-[11px] px-3 py-1 flex items-center gap-1"
                  style={{
                    backgroundColor: publishMode === 'commit' ? 'var(--accent)' : 'var(--bg-secondary)',
                    color: publishMode === 'commit' ? 'var(--text-inverse)' : 'var(--text-muted)',
                    border: '1px solid var(--border-light)',
                  }}
                >
                  <GitCommit size={12} /> Direct Commit
                </button>
                <button
                  type="button"
                  onClick={handlePublish}
                  disabled={publishing}
                  className="btn-primary rounded-full text-[11px] px-3.5 py-1"
                >
                  {publishing ? 'Publishing…' : publishMode === 'pr' ? 'Create PR' : 'Commit README'}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => signIn('github')}
                className="btn-primary rounded-full text-[11px] px-3.5 py-1.5"
              >
                Sign in with GitHub (public_repo)
              </button>
            )}
          </div>
          {publishError && (
            <div className="flex items-center justify-between gap-2 text-xs" style={{ color: '#f87171' }}>
              <span>{publishError}</span>
              {needsReauth && (
                <button
                  type="button"
                  onClick={() => signIn('github')}
                  className="btn-secondary rounded-full text-[11px] px-3 py-1"
                >
                  Re-authorize GitHub
                </button>
              )}
            </div>
          )}
          {publishResult && (
            <div className="flex items-center justify-between gap-2 text-xs" style={{ color: 'var(--success)' }}>
              <span>
                {publishResult.mode === 'pr'
                  ? `Pull Request #${publishResult.prNumber ?? ''} opened!`
                  : 'Committed README.md to default branch!'}
              </span>
              <a
                href={publishResult.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline flex items-center gap-1"
              >
                View on GitHub <ExternalLink size={11} />
              </a>
            </div>
          )}
        </div>
      )}

      {/* Live Canvas Preview */}
      {activeTab === 'preview' && (
        <div className="glass-panel rounded-2xl flex-1 p-5 overflow-y-auto min-h-[500px]">
          <div
            className="p-7 max-w-2xl mx-auto space-y-6 rounded-2xl"
            style={{
              backgroundColor: themeColors.bg,
              color: themeColors.text,
              border: `1px solid ${themeColors.border}`,
              backdropFilter: 'blur(20px)',
            }}
          >
            {config.sections
              .filter((s) => s.enabled)
              .map((section) => {
                if (section.id === 'header' && config.header) {
                  return (
                    <div
                      key="header"
                      className="text-center pb-6"
                      style={{ borderBottom: `1px solid ${themeColors.border}` }}
                    >
                      {config.header.avatarUrl && (
                        <img
                          src={config.header.avatarUrl}
                          alt={config.header.name}
                          className="w-24 h-24 rounded-full mx-auto mb-4"
                          style={{ border: `2px solid ${themeColors.accent}` }}
                        />
                      )}
                      <h2 className="text-2xl font-semibold tracking-tight">
                        {config.header.name}
                      </h2>
                      <p className="text-xs font-mono mt-1.5" style={{ color: themeColors.accent }}>
                        {config.header.title}
                      </p>
                      {config.header.location && (
                        <p className="text-xs mt-2 opacity-70">{config.header.location}</p>
                      )}
                    </div>
                  );
                }

                if (section.id === 'bio' && config.bio.content) {
                  return (
                    <div
                      key="bio"
                      className="text-sm leading-relaxed pb-6"
                      style={{ borderBottom: `1px solid ${themeColors.border}` }}
                    >
                      <p className="text-[11px] font-medium tracking-wide mb-2 opacity-60">
                        About
                      </p>
                      <div className="prose prose-invert max-w-none text-sm leading-relaxed space-y-2 opacity-90 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:my-1 [&_strong]:font-semibold">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {config.bio.content}
                        </ReactMarkdown>
                      </div>
                    </div>
                  );
                }

                if (section.id === 'techstack' && config.techStack.items.length > 0) {
                  return (
                    <div
                      key="techstack"
                      className="pb-6"
                      style={{ borderBottom: `1px solid ${themeColors.border}` }}
                    >
                      <p className="text-[11px] font-medium tracking-wide mb-3 opacity-60">
                        Tech Stack
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {config.techStack.items.map((item) => (
                          <span
                            key={item.name}
                            className="px-3 py-1 rounded-full font-mono text-[11px] font-medium"
                            style={{
                              border: `1px solid ${themeColors.border}`,
                              backgroundColor: `${themeColors.accent}1a`,
                              color: themeColors.accent,
                            }}
                          >
                            {item.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                }

                if (section.id === 'stats') {
                  return (
                    <div key="stats" className="grid grid-cols-1 gap-3.5">
                      {config.stats.showStatsCard && (
                        <img
                          src={getCardUrl('stats')}
                          alt="GitHub Stats"
                          className="w-full rounded-xl"
                        />
                      )}
                      {config.stats.showLanguagesCard && (
                        <img
                          src={getCardUrl('languages')}
                          alt="Top Languages"
                          className="w-full rounded-xl"
                        />
                      )}
                    </div>
                  );
                }

                if (section.id === 'quotes' && config.quote?.quote) {
                  return (
                    <blockquote
                      key="quotes"
                      className="pl-4 py-2 text-sm italic opacity-85"
                      style={{ borderLeft: `2px solid ${themeColors.accent}` }}
                    >
                      &ldquo;{config.quote.quote}&rdquo; — <strong>{config.quote.author}</strong>
                    </blockquote>
                  );
                }

                return null;
              })}
          </div>
        </div>
      )}

      {/* SVG Cards Tab */}
      {activeTab === 'svg' && (
        <div className="flex-1 overflow-y-auto min-h-[500px] space-y-4">
          {/* SVG Theme Picker */}
          <div className="glass-panel rounded-2xl px-4 py-3">
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-2">
                <Palette size={14} style={{ color: 'var(--accent)' }} />
                <span
                  className="text-xs font-medium"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Card Theme
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SVG_THEME_NAMES.map((name) => {
                  const t = SVG_THEMES[name];
                  const active = svgTheme === name;
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => setSvgTheme(name)}
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium transition-all"
                      style={{
                        color: active ? t.text : 'var(--text-muted)',
                        border: active ? `1px solid ${t.accent}` : '1px solid var(--border-light)',
                        backgroundColor: active ? t.bg : 'var(--bg-secondary)',
                        cursor: 'pointer',
                      }}
                    >
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: t.accent }}
                      />
                      {name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Card Grid */}
          <div className="grid grid-cols-1 gap-4">
            {enabledCards.map((card) => {
              const cardUrl = getCardUrl(card.id);
              const isExpanded = expandedCard === card.id;
              return (
                <div key={card.id} className="glass-panel rounded-2xl overflow-hidden">
                  {/* Card Header */}
                  <div
                    className="flex items-center justify-between px-4 py-2.5 cursor-pointer"
                    style={{ borderBottom: '1px solid var(--border-light)' }}
                    onClick={() => setExpandedCard(isExpanded ? null : card.id)}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{card.icon}</span>
                      <span
                        className="text-xs font-semibold tracking-tight"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {card.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDownloadSvg(card.id);
                        }}
                        className="glass-pill flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-medium transition-all"
                        style={{ color: 'var(--accent)', cursor: 'pointer' }}
                      >
                        <Download size={10} /> SVG
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(cardUrl, '_blank');
                        }}
                        className="glass-pill flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-medium transition-all"
                        style={{ color: 'var(--accent)', cursor: 'pointer' }}
                      >
                        <ExternalLink size={10} /> Open
                      </button>
                    </div>
                  </div>

                  {/* Card Preview */}
                  <div
                    className="p-5 flex items-center justify-center"
                    style={{ backgroundColor: 'rgba(13, 17, 23, 0.85)' }}
                  >
                    <img
                      key={`${card.id}-${svgTheme}-${username}`}
                      src={cardUrl}
                      alt={card.name}
                      className="block max-w-full rounded-xl"
                      style={{ maxHeight: 300 }}
                    />
                  </div>

                  {/* Expandable Embed Code */}
                  {isExpanded && (
                    <div
                      className="px-4 py-3"
                      style={{ borderTop: '1px solid var(--border-light)' }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className="text-[11px] font-medium"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          Embed Code {dualMode ? '(Dual Dark/Light)' : ''}
                        </span>
                        <div className="flex gap-1">
                          {(['markdown', 'html'] as const).map((fmt) => (
                            <button
                              key={fmt}
                              type="button"
                              onClick={() => setEmbedFormat(fmt)}
                              className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium transition-all"
                              style={{
                                color:
                                  embedFormat === fmt ? 'var(--accent)' : 'var(--text-muted)',
                                border: '1px solid var(--border-light)',
                                backgroundColor:
                                  embedFormat === fmt ? 'var(--accent-light)' : 'transparent',
                                cursor: 'pointer',
                              }}
                            >
                              {fmt === 'markdown' ? 'MD' : 'HTML'}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div
                        className="flex items-center justify-between p-2.5 gap-2 rounded-xl"
                        style={{
                          border: '1px solid var(--border-light)',
                          backgroundColor: 'var(--bg-input)',
                        }}
                      >
                        <code
                          className="text-[11px] font-mono flex-1 truncate select-all"
                          style={{ color: 'var(--accent)' }}
                        >
                          {embedFormat === 'markdown'
                            ? getMarkdownEmbed(card.id)
                            : getHtmlEmbed(card.id)}
                        </code>
                        <CopyBtn
                          text={
                            embedFormat === 'markdown'
                              ? getMarkdownEmbed(card.id)
                              : getHtmlEmbed(card.id)
                          }
                          label="Copy"
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bulk Embed Code */}
          <div className="glass-panel rounded-2xl p-4" style={{ border: '1px solid var(--accent)' }}>
            <div className="flex items-center justify-between mb-3">
              <span
                className="text-xs font-semibold tracking-tight"
                style={{ color: 'var(--accent)' }}
              >
                All Cards Embed Code
              </span>
              <div className="flex gap-1">
                {(['markdown', 'html'] as const).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setEmbedFormat(fmt)}
                    className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium transition-all"
                    style={{
                      color: embedFormat === fmt ? 'var(--accent)' : 'var(--text-muted)',
                      border: '1px solid var(--border-light)',
                      backgroundColor:
                        embedFormat === fmt ? 'var(--accent-light)' : 'transparent',
                      cursor: 'pointer',
                    }}
                  >
                    {fmt === 'markdown' ? 'Markdown' : 'HTML'}
                  </button>
                ))}
              </div>
            </div>
            <div
              className="p-3 rounded-xl max-h-[150px] overflow-y-auto"
              style={{
                border: '1px solid var(--border-light)',
                backgroundColor: 'var(--bg-input)',
              }}
            >
              <code
                className="text-[11px] font-mono whitespace-pre-wrap select-all"
                style={{ color: 'var(--text-primary)' }}
              >
                {allEmbedCode}
              </code>
            </div>
            <div className="flex gap-2 mt-3">
              <CopyBtn text={allEmbedCode} label="Copy All" />
              <button
                type="button"
                onClick={() => {
                  const blob = new Blob([allEmbedCode], { type: 'text/markdown' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `gitcraft-cards-${svgTheme}.md`;
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                  URL.revokeObjectURL(url);
                }}
                className="btn-primary rounded-full flex items-center gap-1.5 px-3.5 py-1 text-[11px] font-medium transition-all"
              >
                <Download size={11} />
                Download
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Code Tab */}
      {activeTab === 'code' && (
        <div className="glass-panel rounded-2xl flex-1 p-4 overflow-y-auto min-h-[500px]">
          <div
            className="p-5 font-mono text-xs whitespace-pre-wrap select-all max-w-2xl mx-auto h-[460px] overflow-y-auto rounded-2xl"
            style={{
              color: 'var(--accent)',
              backgroundColor: 'var(--bg-code)',
              border: '1px solid var(--border-light)',
            }}
          >
            {markdown}
          </div>
        </div>
      )}
    </div>
  );
};
