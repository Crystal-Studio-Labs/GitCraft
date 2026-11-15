'use client';

import React, { useState } from 'react';
import { ProfileConfig } from '@/types/profile';
import { Eye, Code, Copy, Check, Download, Image, ExternalLink, Palette } from 'lucide-react';
import { AuthButton } from '@/components/auth/AuthGuard';
import { SVG_THEMES } from '@/lib/svgThemes';

interface ReadmeCanvasProps {
  config: ProfileConfig;
  markdown: string;
  themeId: string;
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
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
      className="flex items-center gap-1 px-2 py-1 text-[10px] font-mono font-semibold uppercase tracking-wider transition-all"
      style={{
        color: copied ? 'var(--success)' : 'var(--text-muted)',
        border: '1px solid var(--border-light)',
        backgroundColor: copied ? 'var(--success-light)' : 'var(--bg-card)',
      }}
    >
      {copied ? <Check size={10} /> : <Copy size={10} />}
      {copied ? 'Copied!' : label}
    </button>
  );
}

export const ReadmeCanvas: React.FC<ReadmeCanvasProps> = ({ config, markdown, themeId }) => {
  const [activeTab, setActiveTab] = useState<'preview' | 'code' | 'svg'>('preview');
  const [copied, setCopied] = useState(false);
  const [svgTheme, setSvgTheme] = useState('default');
  const [embedFormat, setEmbedFormat] = useState<'markdown' | 'html'>('markdown');
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getThemeColors = () => {
    switch (themeId) {
      case 'cyberpunk':
        return { bg: '#080711', border: '#ff007f', text: '#00ffff', accent: '#ff007f' };
      case 'sticker-bomb':
        return { bg: '#fef9c3', border: '#facc15', text: '#000000', accent: '#f59e0b' };
      default:
        return { bg: '#0f172a', border: '#334155', text: '#f8fafc', accent: '#38bdf8' };
    }
  };

  const themeColors = getThemeColors();
  const username = config.stats.githubUsername || 'octocat';
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : '';

  const getCardUrl = (cardId: string) => `${baseUrl}/api/card/${cardId}?user=${username}&theme=${svgTheme}`;
  const getMarkdownEmbed = (cardId: string) => `![${cardId} Card](${getCardUrl(cardId)})`;
  const getHtmlEmbed = (cardId: string) => `<img src="${getCardUrl(cardId)}" alt="${cardId} Card" />`;

  const enabledCards = CARD_TYPES.filter((card) => {
    if (card.id === 'profile') return config.stats.showStatsCard;
    if (card.id === 'stats') return config.stats.showStatsCard;
    if (card.id === 'streak') return config.stats.showStreakCard;
    if (card.id === 'languages') return config.stats.showLanguagesCard;
    if (card.id === 'contribution') return config.stats.showStatsCard;
    if (card.id === 'waka') return config.stats.showStatsCard;
    return true;
  });

  const allEmbedCode = enabledCards.map((card) => {
    return embedFormat === 'markdown' ? getMarkdownEmbed(card.id) : getHtmlEmbed(card.id);
  }).join('\n');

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
    <div className="flex flex-col h-full p-4" style={{ border: 'var(--border-brutal)', boxShadow: 'var(--shadow-brutal)', backgroundColor: 'var(--bg-card)' }}>
      {/* Canvas Tabs */}
      <div className="flex justify-between items-center pb-4 mb-6" style={{ borderBottom: '2px solid var(--border-color)' }}>
        <div className="flex gap-2">
          {[
            { id: 'preview' as const, icon: <Eye size={14} />, label: 'Live Canvas' },
            { id: 'svg' as const, icon: <Image size={14} />, label: 'SVG Cards' },
            { id: 'code' as const, icon: <Code size={14} />, label: 'Code' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="px-3 py-2 font-black font-archivo text-xs uppercase tracking-wider flex items-center gap-2 transition-all"
              style={{
                color: activeTab === tab.id ? 'var(--text-inverse)' : 'var(--text-muted)',
                backgroundColor: activeTab === tab.id ? 'var(--accent)' : 'var(--bg-primary)',
                border: '2px solid var(--border-color)',
                boxShadow: activeTab === tab.id ? 'var(--shadow-sm)' : 'none',
              }}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>
        {activeTab !== 'svg' && (
          <AuthButton onClick={handleCopy} action="copy markdown" className="btn-secondary text-xs px-3 py-1.5" style={{}}>
            {copied ? <Check size={14} style={{ color: 'var(--success)' }} /> : <Copy size={14} />}
            {copied ? 'Copied!' : 'Copy'}
          </AuthButton>
        )}
      </div>

      {/* Live Canvas Preview */}
      {activeTab === 'preview' && (
        <div className="flex-1 p-6 overflow-y-auto min-h-[500px]" style={{ border: '2px solid var(--border-light)', backgroundColor: 'var(--bg-primary)' }}>
          <div
            className="p-6 max-w-2xl mx-auto space-y-6"
            style={{ backgroundColor: themeColors.bg, color: themeColors.text, border: `2px solid ${themeColors.border}`, boxShadow: '3px 3px 0px rgba(0,0,0,0.3)' }}
          >
            {config.sections.find((s) => s.id === 'header')?.enabled && config.header && (
              <div className="text-center pb-6" style={{ borderBottom: `1px solid ${themeColors.border}40` }}>
                {config.header.avatarUrl && (
                  <img src={config.header.avatarUrl} alt={config.header.name} className="w-24 h-24 rounded-full mx-auto mb-4" style={{ border: `3px solid ${themeColors.accent}` }} />
                )}
                <h2 className="text-2xl font-black font-archivo uppercase">{config.header.name}</h2>
                <p className="text-xs font-mono mt-1" style={{ color: themeColors.accent }}>{config.header.title}</p>
                {config.header.location && <p className="text-[10px] uppercase font-bold mt-2 opacity-60">{config.header.location}</p>}
              </div>
            )}

            {config.sections.find((s) => s.id === 'bio')?.enabled && config.bio.content && (
              <div className="text-xs leading-relaxed pb-6" style={{ borderBottom: `1px solid ${themeColors.border}20` }}>
                <p className="font-bold uppercase tracking-wider text-[10px] mb-2 opacity-60">Bio</p>
                <p className="whitespace-pre-wrap">{config.bio.content}</p>
              </div>
            )}

            {config.sections.find((s) => s.id === 'techstack')?.enabled && config.techStack.items.length > 0 && (
              <div className="pb-6" style={{ borderBottom: `1px solid ${themeColors.border}20` }}>
                <p className="font-bold uppercase tracking-wider text-[10px] mb-3 opacity-60">Tech Stack</p>
                <div className="flex flex-wrap gap-2">
                  {config.techStack.items.map((item) => (
                    <span key={item.name} className="px-3 py-1 font-mono text-[10px] uppercase font-bold" style={{ border: `1px solid ${themeColors.border}`, backgroundColor: `${themeColors.accent}20`, color: themeColors.accent }}>
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {config.sections.find((s) => s.id === 'stats')?.enabled && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {config.stats.showStatsCard && (
                  <div className="p-4 space-y-2" style={{ border: `1px solid ${themeColors.border}`, backgroundColor: `${themeColors.bg}80` }}>
                    <p className="font-archivo text-xs font-black uppercase tracking-wider pb-1.5 flex justify-between" style={{ color: themeColors.accent, borderBottom: `1px solid ${themeColors.border}40` }}>
                      <span>Stats</span>
                      <span className="text-[10px] font-mono opacity-50">@{config.stats.githubUsername}</span>
                    </p>
                    <div className="space-y-1 font-mono text-[10px]">
                      <div className="flex justify-between"><span className="opacity-60">Stars:</span><span>1,420</span></div>
                      <div className="flex justify-between"><span className="opacity-60">Commits:</span><span>2,850</span></div>
                      <div className="flex justify-between"><span className="opacity-60">PRs:</span><span>340</span></div>
                    </div>
                  </div>
                )}
                {config.stats.showLanguagesCard && (
                  <div className="p-4 space-y-2" style={{ border: `1px solid ${themeColors.border}`, backgroundColor: `${themeColors.bg}80` }}>
                    <p className="font-archivo text-xs font-black uppercase tracking-wider pb-1.5" style={{ color: themeColors.accent, borderBottom: `1px solid ${themeColors.border}40` }}>Languages</p>
                    <div className="space-y-2 font-mono text-[10px]">
                      <div>
                        <div className="flex justify-between mb-0.5 opacity-60"><span>TypeScript</span><span>45%</span></div>
                        <div className="w-full h-1.5" style={{ backgroundColor: `${themeColors.border}40` }}><div className="h-full" style={{ width: '45%', backgroundColor: themeColors.accent }} /></div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-0.5 opacity-60"><span>JavaScript</span><span>28%</span></div>
                        <div className="w-full h-1.5" style={{ backgroundColor: `${themeColors.border}40` }}><div className="h-full" style={{ width: '28%', backgroundColor: '#f472b6' }} /></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* SVG Cards Tab */}
      {activeTab === 'svg' && (
        <div className="flex-1 overflow-y-auto min-h-[500px]">
          {/* SVG Theme Picker */}
          <div className="px-4 py-3 mb-4" style={{ border: '2px solid var(--border-light)', backgroundColor: 'var(--bg-primary)' }}>
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-2">
                <Palette size={14} style={{ color: 'var(--accent)' }} />
                <span className="text-[10px] font-mono font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  Card Theme:
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SVG_THEME_NAMES.map((name) => {
                  const t = SVG_THEMES[name];
                  return (
                    <button
                      key={name}
                      onClick={() => setSvgTheme(name)}
                      className="flex items-center gap-1.5 px-2 py-1 text-[9px] font-mono font-semibold uppercase tracking-wider transition-all"
                      style={{
                        color: svgTheme === name ? t.text : 'var(--text-muted)',
                        border: svgTheme === name ? `2px solid ${t.accent}` : '1px solid var(--border-light)',
                        boxShadow: svgTheme === name ? `0 0 8px ${t.accent}25` : 'none',
                        backgroundColor: svgTheme === name ? t.bg : 'var(--bg-card)',
                      }}
                    >
                      <span className="w-2 h-2 flex-shrink-0" style={{ backgroundColor: t.accent }} />
                      {name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Card Grid */}
          <div className="grid grid-cols-1 gap-4 px-4">
            {enabledCards.map((card) => {
              const cardUrl = getCardUrl(card.id);
              const isExpanded = expandedCard === card.id;
              return (
                <div
                  key={card.id}
                  style={{
                    border: '2px solid var(--border-color)',
                    boxShadow: 'var(--shadow-sm)',
                    backgroundColor: 'var(--bg-primary)',
                  }}
                >
                  {/* Card Header */}
                  <div
                    className="flex items-center justify-between px-4 py-2 cursor-pointer"
                    style={{ borderBottom: `1px solid var(--border-light)`, backgroundColor: 'var(--bg-secondary)' }}
                    onClick={() => setExpandedCard(isExpanded ? null : card.id)}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{card.icon}</span>
                      <span className="text-xs font-black font-archivo uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
                        {card.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <AuthButton
                        onClick={() => handleDownloadSvg(card.id)}
                        action="download SVG card"
                        className="flex items-center gap-1 px-2 py-1 text-[9px] font-mono font-semibold uppercase transition-all"
                        style={{ color: 'var(--accent)', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-card)' }}
                      >
                        <Download size={9} /> SVG
                      </AuthButton>
                      <button
                        onClick={(e) => { e.stopPropagation(); window.open(cardUrl, '_blank'); }}
                        className="flex items-center gap-1 px-2 py-1 text-[9px] font-mono font-semibold uppercase transition-all"
                        style={{ color: 'var(--accent)', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-card)' }}
                      >
                        <ExternalLink size={9} /> Open
                      </button>
                    </div>
                  </div>

                  {/* Card Preview */}
                  <div className="p-4 flex items-center justify-center" style={{ backgroundColor: '#161b22' }}>
                    <img
                      key={`${card.id}-${svgTheme}-${username}`}
                      src={cardUrl}
                      alt={card.name}
                      className="block max-w-full"
                      style={{ maxHeight: 300, imageRendering: 'crisp-edges' }}
                    />
                  </div>

                  {/* Expandable Embed Code */}
                  {isExpanded && (
                    <div className="px-4 py-3" style={{ borderTop: '2px solid var(--border-light)', backgroundColor: 'var(--bg-secondary)' }}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-mono font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>
                          Embed Code
                        </span>
                        <div className="flex gap-1">
                          <button
                            onClick={() => setEmbedFormat('markdown')}
                            className="px-2 py-0.5 text-[9px] font-mono font-semibold uppercase transition-all"
                            style={{
                              color: embedFormat === 'markdown' ? 'var(--accent)' : 'var(--text-muted)',
                              border: '1px solid var(--border-light)',
                              backgroundColor: embedFormat === 'markdown' ? 'var(--accent-light)' : 'var(--bg-card)',
                            }}
                          >
                            MD
                          </button>
                          <button
                            onClick={() => setEmbedFormat('html')}
                            className="px-2 py-0.5 text-[9px] font-mono font-semibold uppercase transition-all"
                            style={{
                              color: embedFormat === 'html' ? 'var(--accent)' : 'var(--text-muted)',
                              border: '1px solid var(--border-light)',
                              backgroundColor: embedFormat === 'html' ? 'var(--accent-light)' : 'var(--bg-card)',
                            }}
                          >
                            HTML
                          </button>
                        </div>
                      </div>
                      <div
                        className="flex items-center justify-between p-2"
                        style={{ border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-card)' }}
                      >
                        <code className="text-[10px] font-mono flex-1 truncate mr-2 select-all" style={{ color: 'var(--accent)' }}>
                          {embedFormat === 'markdown' ? getMarkdownEmbed(card.id) : getHtmlEmbed(card.id)}
                        </code>
                        <AuthButton
                          onClick={() => navigator.clipboard.writeText(embedFormat === 'markdown' ? getMarkdownEmbed(card.id) : getHtmlEmbed(card.id))}
                          action="copy embed code"
                          className="flex items-center gap-1 px-2 py-1 text-[10px] font-mono font-semibold uppercase tracking-wider transition-all"
                          style={{ color: 'var(--text-muted)', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-card)' }}
                        >
                          <Copy size={10} /> Copy
                        </AuthButton>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bulk Embed Code */}
          <div className="px-4 py-4 mt-4">
            <div className="p-4" style={{ border: '2px solid var(--accent)', boxShadow: 'var(--shadow-md)', backgroundColor: 'var(--accent-light)' }}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-black font-archivo uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                  📋 All Cards Embed Code
                </span>
                <div className="flex gap-1">
                  <button
                    onClick={() => setEmbedFormat('markdown')}
                    className="px-2 py-0.5 text-[9px] font-mono font-semibold uppercase transition-all"
                    style={{
                      color: embedFormat === 'markdown' ? 'var(--accent)' : 'var(--text-muted)',
                      border: '1px solid var(--border-light)',
                      backgroundColor: embedFormat === 'markdown' ? 'var(--bg-card)' : 'transparent',
                    }}
                  >
                    Markdown
                  </button>
                  <button
                    onClick={() => setEmbedFormat('html')}
                    className="px-2 py-0.5 text-[9px] font-mono font-semibold uppercase transition-all"
                    style={{
                      color: embedFormat === 'html' ? 'var(--accent)' : 'var(--text-muted)',
                      border: '1px solid var(--border-light)',
                      backgroundColor: embedFormat === 'html' ? 'var(--bg-card)' : 'transparent',
                    }}
                  >
                    HTML
                  </button>
                </div>
              </div>
              <div
                className="p-3 max-h-[150px] overflow-y-auto"
                style={{ border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-card)' }}
              >
                <code className="text-[10px] font-mono whitespace-pre-wrap select-all" style={{ color: 'var(--text-primary)' }}>
                  {allEmbedCode}
                </code>
              </div>
              <div className="flex gap-2 mt-3">
                <AuthButton
                  onClick={() => navigator.clipboard.writeText(allEmbedCode)}
                  action="copy all embed codes"
                  className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-mono font-semibold uppercase tracking-wider transition-all"
                  style={{ color: 'var(--text-muted)', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-card)' }}
                >
                  <Copy size={10} /> Copy All
                </AuthButton>
                <AuthButton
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
                  action="download embed codes"
                  className="flex items-center gap-1 px-3 py-1.5 text-[10px] font-mono font-semibold uppercase tracking-wider transition-all"
                  style={{ color: 'var(--accent)', border: '1px solid var(--accent)', backgroundColor: 'var(--bg-card)' }}
                >
                  <Download size={10} />
                  Download
                </AuthButton>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Code Tab */}
      {activeTab === 'code' && (
        <div className="flex-1 p-4 overflow-y-auto min-h-[500px]" style={{ border: '2px solid var(--border-light)', backgroundColor: 'var(--bg-primary)' }}>
          <div
            className="p-4 font-mono text-xs whitespace-pre-wrap select-all max-w-2xl mx-auto h-[400px] overflow-y-auto"
            style={{ color: 'var(--accent)', backgroundColor: 'var(--bg-code)', border: '2px solid var(--border-light)' }}
          >
            {markdown}
          </div>
        </div>
      )}
    </div>
  );
};
