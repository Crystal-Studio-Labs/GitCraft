'use client';

import React, { useState } from 'react';
import { User, Download, RefreshCw } from 'lucide-react';
import { THEMES } from '@/lib/themes';
import { motion } from 'framer-motion';

const AVATAR_STYLES = [
  { id: 'geometric', name: 'Geometric' },
  { id: 'gradient', name: 'Gradient' },
  { id: 'pattern', name: 'Pattern' },
  { id: 'minimal', name: 'Minimal' },
  { id: 'retro', name: 'Retro' },
  { id: 'pixel', name: 'Pixel' },
];

function generateAvatarSVG(initials: string, bgColor: string, accentColor: string, style: string, seed: number): string {
  const p = `p-${seed}`;
  const patterns: Record<string, string> = {
    geometric: `<defs><pattern id="${p}" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="${bgColor}"/><polygon points="0,0 10,10 0,10" fill="${accentColor}" opacity="0.3"/></pattern></defs><rect width="200" height="200" fill="url(#${p})"/>`,
    gradient: `<defs><linearGradient id="${p}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${bgColor}"/><stop offset="50%" stop-color="${accentColor}" stop-opacity="0.6"/><stop offset="100%" stop-color="${bgColor}"/></linearGradient></defs><rect width="200" height="200" fill="url(#${p})"/>`,
    pattern: `<defs><pattern id="${p}" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="${bgColor}"/><circle cx="15" cy="15" r="3" fill="${accentColor}" opacity="0.4"/></pattern></defs><rect width="200" height="200" fill="url(#${p})"/>`,
    minimal: `<rect width="200" height="200" fill="${bgColor}"/>`,
    retro: `<defs><linearGradient id="${p}" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="${accentColor}" stop-opacity="0.8"/><stop offset="100%" stop-color="${bgColor}"/></linearGradient></defs><rect width="200" height="200" fill="url(#${p})"/>`,
    pixel: `<rect width="200" height="200" fill="${bgColor}"/><rect x="20" y="20" width="20" height="20" fill="${accentColor}" opacity="0.3"/><rect x="60" y="40" width="20" height="20" fill="${accentColor}" opacity="0.2"/><rect x="120" y="20" width="20" height="20" fill="${accentColor}" opacity="0.25"/>`,
  };
  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 200 200">${patterns[style] || patterns.minimal}<text x="100" y="108" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="48" fill="${accentColor}" opacity="0.95">${initials}</text></svg>`;
}

export default function AvatarPage() {
  const [username, setUsername] = useState('JD');
  const [themeId, setThemeId] = useState('default');
  const [style, setStyle] = useState('geometric');
  const [seed, setSeed] = useState(1);

  const theme = THEMES.find((t) => t.id === themeId) || THEMES[0];
  const initials = username.slice(0, 2).toUpperCase() || '??';
  const svg = generateAvatarSVG(initials, theme.bgColor, theme.accentCyan, style, seed);

  const handleDownload = () => {
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `avatar-${username}-${style}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const cardStyle = { border: 'var(--border-brutal)', boxShadow: 'var(--shadow-brutal)', backgroundColor: 'var(--bg-card)' } as const;
  const btnStyle = (active: boolean) => ({
    padding: '6px 12px',
    fontFamily: 'Archivo Narrow, sans-serif',
    fontSize: '0.7rem',
    fontWeight: 900,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
    color: active ? 'var(--text-inverse)' : 'var(--text-muted)',
    backgroundColor: active ? 'var(--accent)' : 'var(--bg-primary)',
    border: '2px solid var(--border-color)',
    boxShadow: active ? 'var(--shadow-sm)' : 'none',
    cursor: 'pointer' as const,
  });

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-12 pb-8 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--purple)', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-card)' }}>
            <User size={12} /> Avatar Studio
          </div>
          <h1 className="text-4xl md:text-5xl font-black font-archivo tracking-tight uppercase mb-4">
            Generate Your <span style={{ color: 'var(--accent)' }}>Developer Avatar</span>
          </h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>Create theme-matched GitHub profile pictures with character styles and high-resolution SVG export.</p>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="p-6" style={cardStyle}>
              <h3 className="font-black font-archivo text-sm uppercase tracking-wider mb-4" style={{ color: 'var(--accent)' }}>Your Initials</h3>
              <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} maxLength={3} placeholder="JD" />
            </div>
            <div className="p-6" style={cardStyle}>
              <h3 className="font-black font-archivo text-sm uppercase tracking-wider mb-4" style={{ color: 'var(--purple)' }}>Color Theme</h3>
              <div className="grid grid-cols-2 gap-2">
                {THEMES.map((t) => (
                  <button key={t.id} onClick={() => setThemeId(t.id)} style={btnStyle(themeId === t.id)}>
                    <span className="flex items-center gap-2">
                      <div className="w-3 h-3" style={{ backgroundColor: t.accentCyan, border: '1px solid var(--border-color)' }} />
                      {t.name.split(' ')[0]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <div className="p-6" style={cardStyle}>
              <h3 className="font-black font-archivo text-sm uppercase tracking-wider mb-4" style={{ color: 'var(--pink)' }}>Avatar Style</h3>
              <div className="grid grid-cols-3 gap-2">
                {AVATAR_STYLES.map((s) => (
                  <button key={s.id} onClick={() => setStyle(s.id)} style={btnStyle(style === s.id)}>{s.name}</button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-6 flex flex-col items-center justify-center" style={cardStyle}>
            <h3 className="font-black font-archivo text-sm uppercase tracking-wider mb-6" style={{ color: 'var(--text-muted)' }}>Live Preview</h3>
            <div className="w-48 h-48 mb-6 flex items-center justify-center overflow-hidden" style={{ border: '3px solid var(--border-color)', boxShadow: 'var(--shadow-lg)' }} dangerouslySetInnerHTML={{ __html: svg }} />
            <div className="flex gap-3">
              <button onClick={() => setSeed(seed + 1)} className="flex items-center gap-2" style={{ padding: '8px 16px', backgroundColor: 'var(--bg-primary)', color: 'var(--text-muted)', border: '2px solid var(--border-color)', boxShadow: 'var(--shadow-sm)', fontFamily: 'Archivo Narrow', fontWeight: 900, fontSize: '0.75rem', textTransform: 'uppercase' }}>
                <RefreshCw size={14} /> Regenerate
              </button>
              <button onClick={handleDownload} className="btn-primary text-xs px-4 py-2">
                <Download size={14} /> Download SVG
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
