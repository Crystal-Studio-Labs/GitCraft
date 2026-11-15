'use client';

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Download, ExternalLink, Eye } from 'lucide-react';
import { SVG_THEMES } from '@/lib/svgThemes';

export type CardType = 'profile' | 'stats' | 'streak' | 'languages' | 'contribution' | 'waka';

export interface CardDef {
  id: CardType;
  name: string;
  description: string;
  width: number;
  height: number;
  icon: string;
}

export const CARD_TYPES: CardDef[] = [
  { id: 'profile', name: 'Profile Card', description: 'Avatar, name, bio, and key stats', width: 495, height: 195, icon: '👤' },
  { id: 'stats', name: 'Stats Card', description: 'Repos, stars, followers, contributions', width: 495, height: 195, icon: '📊' },
  { id: 'streak', name: 'Streak Card', description: 'Current & longest streak, total days', width: 495, height: 155, icon: '🔥' },
  { id: 'languages', name: 'Languages Card', description: 'Top languages by contribution', width: 495, height: 255, icon: '💻' },
  { id: 'contribution', name: 'Contribution Graph', description: 'GitHub-style heatmap grid', width: 721, height: 160, icon: '🟩' },
  { id: 'waka', name: 'Coding Activity', description: 'Weekly coding hours by language', width: 495, height: 255, icon: '⏱️' },
];

const THEME_NAMES = Object.keys(SVG_THEMES);

interface SvgCardGridProps {
  username: string;
  selectedCard: CardType;
  selectedTheme: string;
  onSelectCard: (card: CardType) => void;
  onSelectTheme: (theme: string) => void;
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-1.5 px-2 py-1 text-[10px] font-mono font-semibold uppercase tracking-wider transition-all"
      style={{
        color: copied ? 'var(--success)' : 'var(--text-muted)',
        border: '1px solid var(--border-light)',
        backgroundColor: 'var(--bg-card)',
      }}
    >
      {copied ? <Check size={10} /> : <Copy size={10} />}
      {copied ? 'Copied!' : 'Copy'}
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
  const [showCode, setShowCode] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const cardDef = CARD_TYPES.find((c) => c.id === selectedCard)!;

  const baseUrl = typeof window !== 'undefined' ? window.location.origin : '';
  const svgUrl = `${baseUrl}/api/card/${selectedCard}?user=${username || 'octocat'}&theme=${selectedTheme}`;

  const embedMarkdown = `![${cardDef.name}](${svgUrl})`;
  const embedHtml = `<img src="${svgUrl}" alt="${cardDef.name}" />`;

  const handleDownload = async () => {
    try {
      const res = await fetch(svgUrl);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `gitcraft-${selectedCard}-${selectedTheme}.svg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Download failed:', err);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Card Type Selector */}
      <div className="lg:col-span-1 space-y-2">
        <h3
          className="text-xs font-black font-archivo uppercase tracking-wider mb-3 px-1"
          style={{ color: 'var(--text-muted)' }}
        >
          Card Type
        </h3>
        {CARD_TYPES.map((card) => (
          <button
            key={card.id}
            onClick={() => onSelectCard(card.id)}
            className="w-full text-left p-3 transition-all flex items-start gap-3"
            style={{
              border: selectedCard === card.id ? '2px solid var(--accent)' : '1px solid var(--border-light)',
              boxShadow: selectedCard === card.id ? 'var(--shadow-md)' : 'none',
              backgroundColor: selectedCard === card.id ? 'var(--accent-light)' : 'var(--bg-card)',
            }}
          >
            <span className="text-lg mt-0.5">{card.icon}</span>
            <div>
              <p
                className="text-sm font-bold font-archivo uppercase tracking-wider"
                style={{ color: 'var(--text-primary)' }}
              >
                {card.name}
              </p>
              <p className="text-[11px] font-mono mt-0.5" style={{ color: 'var(--text-muted)' }}>
                {card.description}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Preview + Theme + Code */}
      <div className="lg:col-span-2 space-y-4">
        {/* Theme Selector */}
        <div>
          <h3
            className="text-xs font-black font-archivo uppercase tracking-wider mb-3 px-1"
            style={{ color: 'var(--text-muted)' }}
          >
            Theme
          </h3>
          <div className="flex flex-wrap gap-2">
            {THEME_NAMES.map((themeName) => {
              const t = SVG_THEMES[themeName];
              return (
                <button
                  key={themeName}
                  onClick={() => onSelectTheme(themeName)}
                  className="flex items-center gap-2 px-3 py-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider transition-all"
                  style={{
                    color: selectedTheme === themeName ? t.text : 'var(--text-muted)',
                    border: selectedTheme === themeName ? `2px solid ${t.accent}` : '1px solid var(--border-light)',
                    boxShadow: selectedTheme === themeName ? `0 0 12px ${t.accent}30` : 'none',
                    backgroundColor: selectedTheme === themeName ? t.bg : 'var(--bg-card)',
                  }}
                >
                  <span
                    className="w-3 h-3 flex-shrink-0"
                    style={{ backgroundColor: t.accent, border: `1px solid ${t.border}` }}
                  />
                  {themeName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live SVG Preview */}
        <div
          className="relative overflow-hidden"
          style={{
            border: 'var(--border-brutal)',
            boxShadow: 'var(--shadow-brutal)',
            backgroundColor: '#161b22',
          }}
        >
          {/* Preview Header */}
          <div
            className="flex items-center justify-between px-4 py-2"
            style={{ borderBottom: '2px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}
          >
            <div className="flex items-center gap-2">
              <Eye size={12} style={{ color: 'var(--accent)' }} />
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Live Preview
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleDownload}
                className="flex items-center gap-1 px-2 py-1 text-[10px] font-mono font-semibold uppercase transition-all"
                style={{ color: 'var(--accent)', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-card)' }}
              >
                <Download size={10} />
                SVG
              </button>
              <button
                onClick={() => window.open(svgUrl, '_blank')}
                className="flex items-center gap-1 px-2 py-1 text-[10px] font-mono font-semibold uppercase transition-all"
                style={{ color: 'var(--accent)', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-card)' }}
              >
                <ExternalLink size={10} />
                Open
              </button>
            </div>
          </div>

          {/* SVG Display */}
          <div className="p-6 flex items-center justify-center min-h-[300px]">
            <div
              style={{
                transform: cardDef.width > 600 ? 'scale(0.85)' : 'scale(1)',
                transformOrigin: 'center center',
              }}
            >
              <img
                key={`${selectedCard}-${selectedTheme}-${username}`}
                src={svgUrl}
                alt={cardDef.name}
                className="block"
                style={{
                  width: cardDef.width,
                  height: cardDef.height,
                  imageRendering: 'crisp-edges',
                }}
              />
            </div>
          </div>
        </div>

        {/* Embed Code */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3
              className="text-xs font-black font-archivo uppercase tracking-wider px-1"
              style={{ color: 'var(--text-muted)' }}
            >
              Embed Code
            </h3>
            <div className="flex gap-2">
              <button
                onClick={() => setShowCode(false)}
                className="px-2 py-1 text-[10px] font-mono font-semibold uppercase transition-all"
                style={{
                  color: !showCode ? 'var(--accent)' : 'var(--text-muted)',
                  border: '1px solid var(--border-light)',
                  backgroundColor: !showCode ? 'var(--accent-light)' : 'var(--bg-card)',
                }}
              >
                Markdown
              </button>
              <button
                onClick={() => setShowCode(true)}
                className="px-2 py-1 text-[10px] font-mono font-semibold uppercase transition-all"
                style={{
                  color: showCode ? 'var(--accent)' : 'var(--text-muted)',
                  border: '1px solid var(--border-light)',
                  backgroundColor: showCode ? 'var(--accent-light)' : 'var(--bg-card)',
                }}
              >
                HTML
              </button>
            </div>
          </div>
          <div
            className="flex items-center justify-between p-3"
            style={{
              border: 'var(--border-brutal)',
              boxShadow: 'var(--shadow-sm)',
              backgroundColor: 'var(--bg-card)',
            }}
          >
            <code
              className="text-[11px] font-mono flex-1 truncate mr-3 select-all"
              style={{ color: 'var(--accent)' }}
            >
              {showCode ? embedHtml : embedMarkdown}
            </code>
            <CopyButton text={showCode ? embedHtml : embedMarkdown} />
          </div>
        </div>
      </div>
    </div>
  );
}
