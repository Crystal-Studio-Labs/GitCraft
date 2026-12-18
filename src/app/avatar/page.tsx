'use client';

import React, { useMemo, useState } from 'react';
import { User, Download, RefreshCw, Copy, Check, Image as ImageIcon, Sparkles } from 'lucide-react';
import { THEMES } from '@/lib/themes';
import { motion } from 'framer-motion';

const AVATAR_STYLES = [
  { id: 'geometric', name: 'Geometric' },
  { id: 'gradient', name: 'Gradient' },
  { id: 'pattern', name: 'Pattern' },
  { id: 'retro', name: 'Retro' },
  { id: 'pixel', name: 'Pixel' },
  { id: 'glass-blob', name: 'Glass Blob' },
  { id: 'orbital', name: 'Orbital' },
  { id: 'isometric', name: 'Isometric' },
] as const;

type AvatarStyle = (typeof AVATAR_STYLES)[number]['id'];

const EXPRESSIONS = [
  { id: 'clean', name: 'Clean' },
  { id: 'brackets', name: '< Code />' },
  { id: 'spark', name: 'Spark' },
  { id: 'visor', name: 'Visor' },
  { id: 'halo', name: 'Halo' },
] as const;

type ExpressionId = (typeof EXPRESSIONS)[number]['id'];

const EXPORT_SIZES = [400, 800, 1024] as const;

function escapeXml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function seededRand(seed: number): () => number {
  let s = (seed * 1664525 + 1013904223) >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function generateAvatarSVG(
  rawInitials: string,
  bgColor: string,
  cardBg: string,
  accentColor: string,
  secondaryColor: string,
  textColor: string,
  style: AvatarStyle,
  expression: ExpressionId,
  seed: number,
  rounded: boolean
): string {
  const initials = escapeXml((rawInitials || 'GC').slice(0, 3).toUpperCase());
  const rand = seededRand(seed + initials.charCodeAt(0) * 17);
  const uid = `av-${style}-${seed}`;
  const clipRect = rounded
    ? `<clipPath id="${uid}-clip"><rect width="200" height="200" rx="28" ry="28"/></clipPath>`
    : `<clipPath id="${uid}-clip"><rect width="200" height="200" rx="10" ry="10"/></clipPath>`;

  let bg = '';
  let fgDecor = '';
  let textExtra = '';

  switch (style) {
    case 'geometric': {
      const shapes = Array.from({ length: 12 }, (_, i) => {
        const x = Math.floor(rand() * 200);
        const y = Math.floor(rand() * 200);
        const s = 18 + Math.floor(rand() * 34);
        const rot = Math.floor(rand() * 4) * 90;
        const fill = i % 2 === 0 ? accentColor : secondaryColor;
        const op = (0.14 + rand() * 0.24).toFixed(2);
        return `<polygon points="0,0 ${s},0 ${s / 2},${s}" transform="translate(${x},${y}) rotate(${rot})" fill="${fill}" opacity="${op}"/>`;
      }).join('');
      bg = `<rect width="200" height="200" fill="${bgColor}"/>
        <defs><pattern id="${uid}-grid" width="25" height="25" patternUnits="userSpaceOnUse">
          <path d="M25 0H0V25" fill="none" stroke="${accentColor}" stroke-opacity="0.12" stroke-width="1"/>
        </pattern></defs>
        <rect width="200" height="200" fill="url(#${uid}-grid)"/>${shapes}`;
      break;
    }
    case 'gradient': {
      const angleX = Math.floor(rand() * 40);
      const cx1 = 30 + Math.floor(rand() * 50);
      const cy1 = 25 + Math.floor(rand() * 45);
      const cx2 = 120 + Math.floor(rand() * 55);
      const cy2 = 120 + Math.floor(rand() * 55);
      bg = `<defs>
        <linearGradient id="${uid}-lg" x1="${angleX}%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bgColor}"/>
          <stop offset="52%" stop-color="${cardBg}"/>
          <stop offset="100%" stop-color="${bgColor}"/>
        </linearGradient>
        <radialGradient id="${uid}-rg1" cx="${cx1}%" cy="${cy1}%" r="55%">
          <stop offset="0%" stop-color="${accentColor}" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="${accentColor}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${uid}-rg2" cx="${cx2}%" cy="${cy2}%" r="55%">
          <stop offset="0%" stop-color="${secondaryColor}" stop-opacity="0.5"/>
          <stop offset="100%" stop-color="${secondaryColor}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="200" height="200" fill="url(#${uid}-lg)"/>
      <rect width="200" height="200" fill="url(#${uid}-rg1)"/>
      <rect width="200" height="200" fill="url(#${uid}-rg2)"/>`;
      break;
    }
    case 'pattern': {
      const cell = 18 + Math.floor(rand() * 10);
      const r = Math.max(2, Math.floor(cell * 0.22));
      bg = `<defs>
        <pattern id="${uid}-pat" width="${cell}" height="${cell}" patternUnits="userSpaceOnUse">
          <rect width="${cell}" height="${cell}" fill="${bgColor}"/>
          <circle cx="${cell / 2}" cy="${cell / 2}" r="${r}" fill="${accentColor}" opacity="0.28"/>
          <path d="M0 0L${cell / 2} ${cell / 2}M${cell} ${cell}L${cell / 2} ${cell / 2}" stroke="${secondaryColor}" stroke-opacity="0.18" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="200" height="200" fill="url(#${uid}-pat)"/>
      <rect x="20" y="20" width="160" height="160" rx="8" fill="${cardBg}" fill-opacity="0.48" stroke="${accentColor}" stroke-opacity="0.35" stroke-width="1.5"/>`;
      break;
    }
    case 'retro': {
      const stripes = Array.from({ length: 7 }, (_, i) => {
        const y = 112 + i * 13;
        const h = Math.max(2, 8 - i * 0.7);
        return `<rect x="0" y="${y}" width="200" height="${h.toFixed(1)}" fill="${bgColor}" opacity="0.9"/>`;
      }).join('');
      bg = `<defs>
        <linearGradient id="${uid}-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="${bgColor}"/>
          <stop offset="65%" stop-color="${cardBg}"/>
          <stop offset="100%" stop-color="${secondaryColor}" stop-opacity="0.55"/>
        </linearGradient>
        <linearGradient id="${uid}-sun" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="${accentColor}"/>
          <stop offset="100%" stop-color="${secondaryColor}"/>
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill="url(#${uid}-sky)"/>
      <circle cx="100" cy="112" r="56" fill="url(#${uid}-sun)" opacity="0.88"/>
      ${stripes}`;
      break;
    }
    case 'pixel': {
      const size = 20;
      let blocks = '';
      for (let y = 0; y < 10; y++) {
        for (let x = 0; x < 5; x++) {
          if (rand() > 0.48) {
            const fill = rand() > 0.5 ? accentColor : secondaryColor;
            const op = (0.18 + rand() * 0.35).toFixed(2);
            const mx = (9 - x) * size;
            blocks += `<rect x="${x * size}" y="${y * size}" width="${size - 1}" height="${size - 1}" fill="${fill}" opacity="${op}"/>`;
            blocks += `<rect x="${mx}" y="${y * size}" width="${size - 1}" height="${size - 1}" fill="${fill}" opacity="${op}"/>`;
          }
        }
      }
      bg = `<rect width="200" height="200" fill="${bgColor}"/>${blocks}`;
      break;
    }
    case 'glass-blob': {
      const bx1 = 48 + Math.floor(rand() * 44);
      const by1 = 46 + Math.floor(rand() * 44);
      const bx2 = 115 + Math.floor(rand() * 42);
      const by2 = 110 + Math.floor(rand() * 45);
      const r1 = 46 + Math.floor(rand() * 20);
      const r2 = 42 + Math.floor(rand() * 22);
      bg = `<defs>
        <filter id="${uid}-blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="12"/>
        </filter>
        <linearGradient id="${uid}-glass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.22"/>
          <stop offset="50%" stop-color="#ffffff" stop-opacity="0.05"/>
          <stop offset="100%" stop-color="${accentColor}" stop-opacity="0.16"/>
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill="${bgColor}"/>
      <g filter="url(#${uid}-blur)">
        <circle cx="${bx1}" cy="${by1}" r="${r1}" fill="${accentColor}" opacity="0.65"/>
        <circle cx="${bx2}" cy="${by2}" r="${r2}" fill="${secondaryColor}" opacity="0.62"/>
      </g>
      <rect x="26" y="26" width="148" height="148" rx="14" fill="url(#${uid}-glass)" stroke="#ffffff" stroke-opacity="0.45" stroke-width="1.5"/>
      <line x1="36" y1="30" x2="164" y2="30" stroke="#ffffff" stroke-opacity="0.6" stroke-width="1.2"/>`;
      break;
    }
    case 'orbital': {
      const rot1 = -35 + Math.floor(rand() * 70);
      const rot2 = rot1 + 58;
      const dot1x = Math.floor(100 + Math.cos(rand() * Math.PI * 2) * 68);
      const dot1y = Math.floor(100 + Math.sin(rand() * Math.PI * 2) * 28);
      bg = `<rect width="200" height="200" fill="${bgColor}"/>
      <circle cx="100" cy="100" r="66" fill="none" stroke="${accentColor}" stroke-opacity="0.18" stroke-dasharray="4 4"/>
      <g transform="rotate(${rot1} 100 100)">
        <ellipse cx="100" cy="100" rx="76" ry="30" fill="none" stroke="${accentColor}" stroke-width="2" stroke-opacity="0.72"/>
        <circle cx="${dot1x}" cy="${dot1y}" r="5.5" fill="${accentColor}"/>
      </g>
      <g transform="rotate(${rot2} 100 100)">
        <ellipse cx="100" cy="100" rx="70" ry="26" fill="none" stroke="${secondaryColor}" stroke-width="1.6" stroke-opacity="0.65"/>
        <circle cx="32" cy="100" r="4.5" fill="${secondaryColor}"/>
      </g>
      <circle cx="100" cy="100" r="40" fill="${cardBg}" stroke="${accentColor}" stroke-width="2"/>`;
      break;
    }
    case 'isometric': {
      const tilt = rand() > 0.5 ? 1 : -1;
      bg = `<rect width="200" height="200" fill="${bgColor}"/>
      <g transform="translate(100,100) scale(${tilt},1)">
        <polygon points="0,-68 62,-32 62,38 0,74 -62,38 -62,-32" fill="${cardBg}" stroke="${accentColor}" stroke-width="2.5"/>
        <polygon points="0,-68 62,-32 0,4 -62,-32" fill="${accentColor}" fill-opacity="0.22"/>
        <polygon points="0,4 62,-32 62,38 0,74" fill="${secondaryColor}" fill-opacity="0.24"/>
        <polygon points="0,4 -62,-32 -62,38 0,74" fill="${accentColor}" fill-opacity="0.1"/>
        <line x1="0" y1="4" x2="0" y2="74" stroke="${accentColor}" stroke-width="1.5" stroke-opacity="0.6"/>
        <line x1="0" y1="4" x2="62" y2="-32" stroke="${accentColor}" stroke-width="1.5" stroke-opacity="0.6"/>
        <line x1="0" y1="4" x2="-62" y2="-32" stroke="${accentColor}" stroke-width="1.5" stroke-opacity="0.6"/>
      </g>`;
      textExtra = `style="letter-spacing: 3px"`;
      break;
    }
  }

  switch (expression) {
    case 'brackets':
      fgDecor = `
        <text x="34" y="114" text-anchor="middle" font-family="monospace" font-weight="800" font-size="38" fill="${secondaryColor}" opacity="0.9">&lt;</text>
        <text x="166" y="114" text-anchor="middle" font-family="monospace" font-weight="800" font-size="38" fill="${secondaryColor}" opacity="0.9">/&gt;</text>`;
      break;
    case 'spark':
      fgDecor = `
        <path d="M150 38 L154 50 L166 54 L154 58 L150 70 L146 58 L134 54 L146 50 Z" fill="${accentColor}"/>
        <circle cx="48" cy="148" r="4" fill="${secondaryColor}"/>
        <circle cx="62" cy="156" r="2.5" fill="${accentColor}"/>`;
      break;
    case 'visor':
      fgDecor = `
        <rect x="34" y="72" width="132" height="52" rx="8" fill="${bgColor}" fill-opacity="0.72" stroke="${accentColor}" stroke-width="2.5"/>
        <line x1="42" y1="80" x2="90" y2="80" stroke="#ffffff" stroke-opacity="0.45" stroke-width="2"/>`;
      break;
    case 'halo':
      fgDecor = `
        <ellipse cx="100" cy="48" rx="38" ry="10" fill="none" stroke="${accentColor}" stroke-width="3"/>
        <ellipse cx="100" cy="48" rx="38" ry="10" fill="none" stroke="#ffffff" stroke-opacity="0.45" stroke-width="1"/>`;
      break;
    case 'clean':
    default:
      fgDecor = '';
  }

  const fontSize = initials.length >= 3 ? 42 : 54;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 200 200">
  <defs>${clipRect}</defs>
  <g clip-path="url(#${uid}-clip)">
    ${bg}
    ${fgDecor}
    <text x="102" y="120" text-anchor="middle" font-family="Arial Black, Inter, sans-serif" font-weight="900" font-size="${fontSize}" fill="${bgColor}" opacity="0.6" ${textExtra}>${initials}</text>
    <text x="100" y="117" text-anchor="middle" font-family="Arial Black, Inter, sans-serif" font-weight="900" font-size="${fontSize}" fill="${textColor}" ${textExtra}>${initials}</text>
    <rect x="4" y="4" width="192" height="192" rx="${rounded ? 24 : 8}" fill="none" stroke="${accentColor}" stroke-opacity="0.4" stroke-width="2"/>
  </g>
</svg>`;
}

export default function AvatarPage() {
  const [username, setUsername] = useState('GC');
  const [themeId, setThemeId] = useState('default');
  const [style, setStyle] = useState<AvatarStyle>('glass-blob');
  const [expression, setExpression] = useState<ExpressionId>('brackets');
  const [seed, setSeed] = useState(42);
  const [rounded, setRounded] = useState(false);
  const [exportSize, setExportSize] = useState<(typeof EXPORT_SIZES)[number]>(800);
  const [copiedSvg, setCopiedSvg] = useState(false);
  const [exportingPng, setExportingPng] = useState(false);

  const theme = THEMES.find((t) => t.id === themeId) || THEMES[0];
  const initials = username.trim().slice(0, 3).toUpperCase() || 'GC';

  const svg = useMemo(
    () =>
      generateAvatarSVG(
        initials,
        theme.bgColor,
        theme.cardBg,
        theme.accentCyan,
        theme.accentPurple,
        theme.primaryText,
        style,
        expression,
        seed,
        rounded
      ),
    [initials, theme, style, expression, seed, rounded]
  );

  const handleDownloadSvg = () => {
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gitcraft-avatar-${initials.toLowerCase()}-${style}-${seed}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadPng = async (size: number) => {
    setExportingPng(true);
    try {
      const svgBlob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);
      const img = new window.Image();
      img.width = size;
      img.height = size;
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Failed to load SVG into canvas'));
        img.src = url;
      });
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas context unavailable');
      ctx.drawImage(img, 0, 0, size, size);
      URL.revokeObjectURL(url);

      const pngUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = pngUrl;
      a.download = `gitcraft-avatar-${initials.toLowerCase()}-${style}-${size}px.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } finally {
      setExportingPng(false);
    }
  };

  const handleCopySvg = () => {
    navigator.clipboard.writeText(svg);
    setCopiedSvg(true);
    setTimeout(() => setCopiedSvg(false), 1800);
  };

  const chipStyle = (active: boolean) =>
    ({
      padding: '7px 11px',
      fontFamily: 'Inter, system-ui, sans-serif',
      fontSize: '0.7rem',
      fontWeight: 900,
      textTransform: 'uppercase' as const,
      letterSpacing: '0.05em',
      color: active ? 'var(--text-inverse)' : 'var(--text-secondary)',
      backgroundColor: active ? 'var(--accent)' : 'var(--bg-primary)',
      border: '1px solid var(--border-light)',
      boxShadow: active ? '0 8px 24px -8px rgba(56, 189, 248, 0.45)' : 'none',
      borderRadius: '9999px',
      cursor: 'pointer' as const,
      transition: 'all 0.15s ease',
    });

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-12 pb-8 text-center">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <div className="glass-pill inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--purple)' }}>
            <User size={12} /> Avatar Studio
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Procedural <span style={{ color: 'var(--accent)' }}>Developer Avatar</span>
          </h1>
          <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            8 theme-matched procedural styles, expression overlays, deterministic seeds, and crisp SVG + PNG exports up to 1024px.
          </p>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-xs uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
                  Initials &amp; Seed
                </h3>
                <button
                  type="button"
                  onClick={() => setSeed((s) => s + 13)}
                  className="btn-secondary text-[11px] px-3 py-1.5"
                >
                  <RefreshCw size={12} /> Shuffle #{seed}
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  maxLength={3}
                  placeholder="GC"
                  className="sm:col-span-2"
                />
                <input
                  type="number"
                  value={seed}
                  onChange={(e) => setSeed(Math.max(1, Number(e.target.value) || 1))}
                  min={1}
                  max={99999}
                  aria-label="Seed"
                />
              </div>
              <div className="flex items-center gap-2 mt-4">
                <button type="button" onClick={() => setRounded(false)} style={chipStyle(!rounded)}>
                  Squircle
                </button>
                <button type="button" onClick={() => setRounded(true)} style={chipStyle(rounded)}>
                  Rounded
                </button>
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="font-semibold text-xs uppercase tracking-widest mb-3" style={{ color: 'var(--pink)' }}>
                Procedural Style (8)
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {AVATAR_STYLES.map((s) => (
                  <button key={s.id} type="button" onClick={() => setStyle(s.id)} style={chipStyle(style === s.id)}>
                    {s.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="font-semibold text-xs uppercase tracking-widest mb-3 flex items-center gap-1.5" style={{ color: 'var(--accent)' }}>
                <Sparkles size={12} /> Expression Overlay
              </h3>
              <div className="flex flex-wrap gap-2">
                {EXPRESSIONS.map((ex) => (
                  <button key={ex.id} type="button" onClick={() => setExpression(ex.id)} style={chipStyle(expression === ex.id)}>
                    {ex.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="font-semibold text-xs uppercase tracking-widest mb-3" style={{ color: 'var(--purple)' }}>
                Color Theme
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {THEMES.map((t) => (
                  <button key={t.id} type="button" onClick={() => setThemeId(t.id)} style={chipStyle(themeId === t.id)}>
                    <span className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-sm shrink-0" style={{ backgroundColor: t.accentCyan, border: '1px solid var(--border-color)' }} />
                      <span className="truncate">{t.name.split(' ')[0]}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="glass-panel p-6 flex flex-col items-center">
              <h3 className="font-semibold text-xs uppercase tracking-widest mb-5" style={{ color: 'var(--text-muted)' }}>
                Live Preview • {style} • #{seed}
              </h3>

              <motion.div
                key={`${style}-${expression}-${themeId}-${seed}-${rounded}-${initials}`}
                initial={{ scale: 0.96, opacity: 0.85 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.18 }}
                className="w-64 h-64 mb-6 flex items-center justify-center overflow-hidden"
                style={{
                  border: '1px solid var(--border-light)',
                  borderRadius: rounded ? '36px' : '22px',
                  boxShadow: '0 24px 60px -16px rgba(0, 0, 0, 0.45)',
                }}
                dangerouslySetInnerHTML={{ __html: svg }}
              />

              <div className="w-full space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={handleDownloadSvg} className="btn-primary text-xs justify-center">
                    <Download size={14} /> SVG
                  </button>
                  <button type="button" onClick={handleCopySvg} className="btn-secondary text-xs justify-center">
                    {copiedSvg ? <Check size={14} style={{ color: 'var(--success)' }} /> : <Copy size={14} />}
                    {copiedSvg ? 'Copied' : 'Copy SVG'}
                  </button>
                </div>

                <div className="pt-3" style={{ borderTop: '1px solid var(--border-light)' }}>
                  <p className="text-[10px] font-mono uppercase mb-2 text-center" style={{ color: 'var(--text-muted)' }}>
                    PNG Raster Export (HTML5 Canvas)
                  </p>
                  <div className="grid grid-cols-3 gap-2 mb-2">
                    {EXPORT_SIZES.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setExportSize(sz)}
                        style={chipStyle(exportSize === sz)}
                      >
                        {sz}px
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    disabled={exportingPng}
                    onClick={() => handleDownloadPng(exportSize)}
                    className="btn-primary w-full text-xs justify-center"
                    style={{ opacity: exportingPng ? 0.6 : 1 }}
                  >
                    <ImageIcon size={14} />
                    {exportingPng ? 'Rendering PNG...' : `Download ${exportSize}×${exportSize} PNG`}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
