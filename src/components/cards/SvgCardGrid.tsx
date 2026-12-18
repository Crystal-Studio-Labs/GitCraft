'use client';

import React, { useEffect, useState } from 'react';
import { Copy, Check, Download, ExternalLink, Eye, Layers, Wand2, SunMoon } from 'lucide-react';
import { SVG_THEMES } from '@/lib/svgThemes';
import {
  DESIGN_SKINS,
  DESIGN_STYLES,
  type DesignSkinId,
  type DesignStyleId,
  type DisplayMode,
  type DynamicSectionId,
} from '@/lib/readmeTemplates';

export type CardType =
  | 'profile'
  | 'stats'
  | 'streak'
  | 'languages'
  | 'contribution'
  | 'waka'
  | `section:${DynamicSectionId}`;

export interface CardDef {
  id: CardType;
  name: string;
  description: string;
  category: 'classic' | 'dynamic';
  width: number;
  height: number;
  icon: string;
}

export const CARD_TYPES: CardDef[] = [
  // Classic /api/card/*
  { id: 'profile', name: 'Profile Card', description: 'Avatar, name, bio, and key stats', category: 'classic', width: 495, height: 195, icon: '👤' },
  { id: 'stats', name: 'Stats Card', description: 'Repos, stars, followers, contributions', category: 'classic', width: 495, height: 195, icon: '📊' },
  { id: 'streak', name: 'Streak Card', description: 'Current & longest streak, total days', category: 'classic', width: 495, height: 155, icon: '🔥' },
  { id: 'languages', name: 'Languages Card', description: 'Top languages by repo share', category: 'classic', width: 495, height: 255, icon: '💻' },
  { id: 'contribution', name: 'Contribution Graph', description: '52-week contribution heatmap', category: 'classic', width: 721, height: 160, icon: '🟩' },
  { id: 'waka', name: 'Coding Activity', description: 'Weekly hours & language breakdown', category: 'classic', width: 495, height: 255, icon: '⏱️' },
  // Dynamic /api/section/*
  { id: 'section:hero', name: 'Animated Hero', description: 'Full-width profile hero with motion', category: 'dynamic', width: 880, height: 230, icon: '🚀' },
  { id: 'section:skin-hero', name: 'Skinned Hero Banner', description: 'Themed banner using selected skin', category: 'dynamic', width: 880, height: 240, icon: '🎨' },
  { id: 'section:stats', name: 'Skinned Stats Panel', description: 'Live metrics with skin geometry', category: 'dynamic', width: 880, height: 190, icon: '📈' },
  { id: 'section:stack', name: 'Tech Stack Matrix', description: 'Languages & stack overview card', category: 'dynamic', width: 880, height: 165, icon: '🛠️' },
  { id: 'section:projects', name: 'Projects Showcase', description: 'Top starred repositories grid', category: 'dynamic', width: 880, height: 230, icon: '📂' },
  { id: 'section:highlights', name: 'Impact Highlights', description: 'Key developer milestones banner', category: 'dynamic', width: 880, height: 170, icon: '⚡' },
  { id: 'section:heatmap', name: 'Animated Heatmap', description: 'Contribution grid with snake/pulse', category: 'dynamic', width: 880, height: 190, icon: '🐍' },
  { id: 'section:social', name: 'Social Channels', description: 'Clean profile link strip', category: 'dynamic', width: 880, height: 120, icon: '🌐' },
  { id: 'section:portrait', name: 'Portrait Card', description: 'Focused avatar & identity card', category: 'dynamic', width: 880, height: 240, icon: '🖼️' },
  { id: 'section:about', name: 'About Bio Card', description: 'Structured profile summary block', category: 'dynamic', width: 880, height: 175, icon: '📝' },
  { id: 'section:wordmark', name: 'Wordmark Header', description: 'Bold typographic name banner', category: 'dynamic', width: 880, height: 155, icon: '🔤' },
  { id: 'section:system-scan', name: 'System Scan', description: 'Diagnostic telemetry readout', category: 'dynamic', width: 880, height: 210, icon: '📡' },
  { id: 'section:trophy', name: 'Trophy Case', description: 'GitHub milestone achievements', category: 'dynamic', width: 880, height: 195, icon: '🏆' },
  { id: 'section:quote', name: 'Dev Quote Card', description: 'Styled typographic quote card', category: 'dynamic', width: 880, height: 145, icon: '💬' },
];

const THEME_NAMES = Object.keys(SVG_THEMES);

interface SvgCardGridProps {
  username: string;
  selectedCard: CardType;
  selectedTheme: string;
  onSelectCard: (card: CardType) => void;
  onSelectTheme: (theme: string) => void;
}

function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="glass-pill flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono font-medium transition-all flex-shrink-0"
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

export function SvgCardGrid({
  username,
  selectedCard,
  selectedTheme,
  onSelectCard,
  onSelectTheme,
}: SvgCardGridProps) {
  const [embedFormat, setEmbedFormat] = useState<'markdown' | 'html' | 'picture'>('markdown');
  const [selectedSkin, setSelectedSkin] = useState<DesignSkinId>('liquid-glass');
  const [selectedStyle, setSelectedStyle] = useState<DesignStyleId>('aura');
  const [mode, setMode] = useState<DisplayMode>('dark');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'classic' | 'dynamic'>('all');

  const cardDef = CARD_TYPES.find((c) => c.id === selectedCard) || CARD_TYPES[0];
  const [baseUrl, setBaseUrl] = useState('');
  useEffect(() => {
    setBaseUrl(window.location.origin);
  }, []);
  const user = username || 'octocat';

  const buildUrl = (m: 'dark' | 'light') => {
    if (cardDef.id.startsWith('section:')) {
      const sec = cardDef.id.replace('section:', '');
      const params = new URLSearchParams({
        username: user,
        theme: selectedTheme,
        skin: selectedSkin,
        style: selectedStyle,
        mode: m,
      });
      return `${baseUrl}/api/section/${sec}?${params.toString()}`;
    }
    return `${baseUrl}/api/card/${cardDef.id}?user=${encodeURIComponent(user)}&theme=${encodeURIComponent(selectedTheme)}&mode=${m}`;
  };

  const previewMode: 'dark' | 'light' = mode === 'light' ? 'light' : 'dark';
  const svgUrl = buildUrl(previewMode);
  const darkUrl = buildUrl('dark');
  const lightUrl = buildUrl('light');

  const embedCode =
    embedFormat === 'picture' || mode === 'dual'
      ? [
          `<picture>`,
          `  <source media="(prefers-color-scheme: dark)" srcset="${darkUrl}" />`,
          `  <source media="(prefers-color-scheme: light)" srcset="${lightUrl}" />`,
          `  <img src="${darkUrl}" alt="${cardDef.name}" />`,
          `</picture>`,
        ].join('\n')
      : embedFormat === 'html'
        ? `<img src="${svgUrl}" alt="${cardDef.name}" />`
        : `![${cardDef.name}](${svgUrl})`;

  const visibleCards = CARD_TYPES.filter((c) =>
    categoryFilter === 'all' ? true : c.category === categoryFilter
  );

  const handleDownload = async () => {
    try {
      const res = await fetch(svgUrl);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `gitcraft-${cardDef.id.replace(':', '-')}-${selectedSkin}-${selectedTheme}.svg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Download failed:', err);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Card Type Selector */}
      <div className="lg:col-span-4 space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-xs font-medium tracking-wide" style={{ color: 'var(--text-muted)' }}>
            Designs ({visibleCards.length})
          </h3>
          <div className="flex gap-1">
            {(['all', 'classic', 'dynamic'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className="px-2.5 py-0.5 rounded-full text-[10px] font-mono capitalize transition-all"
                style={{
                  color: categoryFilter === cat ? 'var(--text-inverse)' : 'var(--text-muted)',
                  backgroundColor: categoryFilter === cat ? 'var(--accent)' : 'transparent',
                  border: '1px solid var(--border-light)',
                  cursor: 'pointer',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2 max-h-[680px] overflow-y-auto pr-1">
          {visibleCards.map((card) => {
            const active = selectedCard === card.id;
            return (
              <button
                key={card.id}
                onClick={() => onSelectCard(card.id)}
                className="glass-panel rounded-2xl w-full text-left p-3 transition-all flex items-start gap-3"
                style={{
                  border: active ? '1px solid var(--accent)' : '1px solid var(--border-light)',
                  backgroundColor: active ? 'var(--accent-light)' : undefined,
                  cursor: 'pointer',
                }}
              >
                <span className="text-lg mt-0.5">{card.icon}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p
                      className="text-xs font-semibold tracking-tight truncate"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {card.name}
                    </p>
                    <span
                      className="text-[9px] font-mono px-1.5 py-0.5 rounded-full"
                      style={{
                        color: 'var(--accent)',
                        backgroundColor: 'var(--bg-secondary)',
                      }}
                    >
                      {card.category}
                    </span>
                  </div>
                  <p className="text-[11px] mt-0.5 truncate" style={{ color: 'var(--text-muted)' }}>
                    {card.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Preview + Skins + Styles + Themes + Code */}
      <div className="lg:col-span-8 space-y-5">
        {/* Live SVG Preview */}
        <div className="glass-card rounded-3xl overflow-hidden">
          <div
            className="flex flex-wrap items-center justify-between gap-2 px-5 py-3"
            style={{ borderBottom: '1px solid var(--border-light)' }}
          >
            <div className="flex items-center gap-2">
              <Eye size={13} style={{ color: 'var(--accent)' }} />
              <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                Live Preview · {cardDef.name}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {/* Mode Switch */}
              <div className="flex items-center gap-0.5 p-0.5 rounded-full" style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)' }}>
                <SunMoon size={11} className="ml-1.5 mr-0.5" style={{ color: 'var(--accent)' }} />
                {(['dark', 'light', 'dual'] as DisplayMode[]).map((m) => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    className="px-2 py-0.5 rounded-full text-[10px] font-mono capitalize"
                    style={{
                      color: mode === m ? 'var(--text-inverse)' : 'var(--text-muted)',
                      backgroundColor: mode === m ? 'var(--accent)' : 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <button
                onClick={handleDownload}
                className="glass-pill flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-medium transition-all"
                style={{ color: 'var(--accent)', cursor: 'pointer' }}
              >
                <Download size={11} />
                SVG
              </button>
              <button
                onClick={() => window.open(svgUrl, '_blank')}
                className="glass-pill flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-medium transition-all"
                style={{ color: 'var(--accent)', cursor: 'pointer' }}
              >
                <ExternalLink size={11} />
                Open
              </button>
            </div>
          </div>

          <div
            className="p-6 flex items-center justify-center min-h-[280px] transition-colors"
            style={{ backgroundColor: previewMode === 'light' ? '#f1f5f9' : 'rgba(13, 17, 23, 0.92)' }}
          >
            <img
              key={svgUrl}
              src={svgUrl}
              alt={cardDef.name}
              className="block max-w-full rounded-2xl"
              style={{ maxHeight: 360 }}
            />
          </div>
        </div>

        {/* Skins Picker (12) */}
        <div className="glass-panel rounded-2xl p-4 space-y-2.5">
          <div className="flex items-center gap-2">
            <Layers size={13} style={{ color: 'var(--accent)' }} />
            <h3 className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              Design Skin ({DESIGN_SKINS.length})
              {cardDef.category === 'classic' && (
                <span className="ml-2 opacity-60 font-mono text-[10px]">
                  (select any dynamic card to apply skin geometry)
                </span>
              )}
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {DESIGN_SKINS.map((s) => {
              const active = selectedSkin === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => setSelectedSkin(s.id)}
                  className="px-3 py-1.5 rounded-full text-[11px] font-medium flex items-center gap-1.5 transition-all"
                  style={{
                    color: active ? 'var(--text-inverse)' : 'var(--text-muted)',
                    backgroundColor: active ? 'var(--accent)' : 'var(--bg-secondary)',
                    border: '1px solid var(--border-light)',
                    cursor: 'pointer',
                  }}
                >
                  <span>{s.icon}</span>
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Animation Style Picker (10) */}
        <div className="glass-panel rounded-2xl p-4 space-y-2.5">
          <div className="flex items-center gap-2">
            <Wand2 size={13} style={{ color: 'var(--accent)' }} />
            <h3 className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              Animation Style ({DESIGN_STYLES.length})
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {DESIGN_STYLES.map((st) => {
              const active = selectedStyle === st.id;
              return (
                <button
                  key={st.id}
                  onClick={() => setSelectedStyle(st.id)}
                  className="px-3 py-1 rounded-full text-[11px] font-mono font-medium transition-all"
                  style={{
                    color: active ? 'var(--accent)' : 'var(--text-muted)',
                    backgroundColor: active ? 'var(--accent-light)' : 'transparent',
                    border: active ? '1px solid var(--accent)' : '1px solid var(--border-light)',
                    cursor: 'pointer',
                  }}
                >
                  {st.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Theme Picker (24+) */}
        <div className="glass-panel rounded-2xl p-4 space-y-2.5">
          <h3 className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
            Color Theme ({THEME_NAMES.length})
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {THEME_NAMES.map((themeName) => {
              const t = SVG_THEMES[themeName];
              const active = selectedTheme === themeName;
              return (
                <button
                  key={themeName}
                  onClick={() => onSelectTheme(themeName)}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-medium transition-all"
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
                  {themeName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Embed Code */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-medium px-1" style={{ color: 'var(--text-muted)' }}>
              Embed Code
            </h3>
            <div className="flex gap-1.5">
              {(['markdown', 'html', 'picture'] as const).map((fmt) => (
                <button
                  key={fmt}
                  onClick={() => setEmbedFormat(fmt)}
                  className="px-3 py-1 rounded-full text-[11px] font-mono font-medium capitalize transition-all"
                  style={{
                    color: embedFormat === fmt ? 'var(--accent)' : 'var(--text-muted)',
                    border: '1px solid var(--border-light)',
                    backgroundColor: embedFormat === fmt ? 'var(--accent-light)' : 'transparent',
                    cursor: 'pointer',
                  }}
                >
                  {fmt === 'picture' ? '<picture>' : fmt}
                </button>
              ))}
            </div>
          </div>
          <div className="glass-panel rounded-2xl flex items-start justify-between p-3.5 gap-3">
            <pre
              className="text-[11px] font-mono flex-1 overflow-x-auto select-all whitespace-pre-wrap"
              style={{ color: 'var(--accent)' }}
            >
              {embedCode}
            </pre>
            <CopyButton text={embedCode} />
          </div>
        </div>
      </div>
    </div>
  );
}
