'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { Copy, Check, Download, Eye, Code2, Maximize2, Minimize2 } from 'lucide-react';
import {
  type ReadmeTemplate,
  type DesignSkinId,
  type DesignStyleId,
  type DisplayMode,
  generateMarkdown,
  buildCardUrl,
  buildSectionUrl,
} from '@/lib/readmeTemplates';
import { SVG_THEMES } from '@/lib/svgThemes';

interface ReadmePreviewProps {
  template: ReadmeTemplate;
  username: string;
  theme: string;
  skin?: DesignSkinId;
  style?: DesignStyleId;
  mode?: DisplayMode;
}

function CopyBtn({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      className="btn-secondary rounded-full flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium transition-all"
      style={{ color: copied ? 'var(--success)' : undefined }}
    >
      {copied ? <Check size={12} /> : <Copy size={12} />}
      {copied ? 'Copied' : label}
    </button>
  );
}

function Section({
  section,
  user,
  theme,
  skin,
  style,
  previewMode,
}: {
  section: ReadmeTemplate['sections'][number];
  user: string;
  theme: string;
  skin: DesignSkinId;
  style: DesignStyleId;
  previewMode: 'dark' | 'light';
}) {
  const [base, setBase] = useState('');
  useEffect(() => {
    setBase(window.location.origin);
  }, []);
  const t = SVG_THEMES[theme] || SVG_THEMES.default;

  switch (section.type) {
    case 'heading': {
      const sizes = {
        1: 'text-[2em] font-semibold border-b pb-[0.3em] mb-4 tracking-tight',
        2: 'text-[1.5em] font-semibold border-b pb-[0.3em] mt-8 mb-4 tracking-tight',
        3: 'text-[1.25em] font-semibold mt-6 mb-3 tracking-tight',
      };
      return (
        <h1
          className={sizes[section.level]}
          style={{
            color: previewMode === 'light' ? '#0f172a' : '#f0f6fc',
            borderColor: previewMode === 'light' ? '#e2e8f0' : '#21262d',
          }}
        >
          {section.text.replace(/{user}/g, user)}
        </h1>
      );
    }

    case 'text':
      return (
        <div
          className="text-[14px] leading-[1.6] my-2"
          style={{ color: previewMode === 'light' ? '#334155' : '#c9d1d9' }}
          dangerouslySetInnerHTML={{
            __html: section.content.replace(/{user}/g, user).replace(/\n/g, '<br/>'),
          }}
        />
      );

    case 'quote':
      return (
        <blockquote
          className="my-4 pl-4 text-[14px] italic"
          style={{
            borderLeft: `0.25em solid ${t.accent}`,
            color: previewMode === 'light' ? '#475569' : '#8b949e',
          }}
        >
          {section.content.replace(/{user}/g, user)}
          {section.author && <span className="not-italic"> — {section.author}</span>}
        </blockquote>
      );

    case 'divider':
      return (
        <hr
          className="my-6"
          style={{
            height: '1px',
            backgroundColor: previewMode === 'light' ? '#e2e8f0' : '#21262d',
            border: 'none',
          }}
        />
      );

    case 'cards-row':
      return (
        <div className="my-4 space-y-4">
          {section.cards.map((c) => (
            <img
              key={`${c}-${theme}-${previewMode}`}
              src={buildCardUrl(base, c, user, theme, previewMode)}
              alt={`${c} card`}
              className="block rounded-xl"
              style={{ maxWidth: '100%', height: 'auto' }}
            />
          ))}
        </div>
      );

    case 'cards-grid': {
      const cols = section.columns;
      return (
        <div className="grid gap-4 my-4" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
          {section.cards.map((c) => (
            <img
              key={`${c}-${theme}-${previewMode}`}
              src={buildCardUrl(base, c, user, theme, previewMode)}
              alt={`${c} card`}
              className="block w-full rounded-xl"
              style={{ height: 'auto' }}
            />
          ))}
        </div>
      );
    }

    case 'section-svg':
      return (
        <div className="my-4">
          <img
            key={`${section.section}-${skin}-${style}-${theme}-${previewMode}`}
            src={buildSectionUrl(base, section.section, user, theme, skin, style, previewMode, section.widget, section.span)}
            alt={section.alt.replace(/{user}/g, user)}
            className="block w-full rounded-2xl"
            style={{ height: 'auto' }}
          />
        </div>
      );

    case 'section-grid':
      return (
        <div className="grid gap-4 my-4" style={{ gridTemplateColumns: `repeat(${section.columns}, minmax(0, 1fr))` }}>
          {section.items.map((it, idx) => (
            <img
              key={`${it.section}-${idx}-${skin}-${style}-${theme}-${previewMode}`}
              src={buildSectionUrl(base, it.section, user, theme, skin, style, previewMode, it.widget, it.span)}
              alt={it.alt.replace(/{user}/g, user)}
              className="block w-full rounded-2xl"
              style={{ height: 'auto' }}
            />
          ))}
        </div>
      );

    case 'skills':
      return (
        <div className="my-4">
          <h3
            className="text-[1.25em] font-semibold mb-4"
            style={{ color: previewMode === 'light' ? '#0f172a' : '#f0f6fc' }}
          >
            Tech Stack
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { label: 'Tools', items: 'VS Code · Git · Docker · Figma' },
              { label: 'Languages', items: 'TypeScript · Python · Go · Rust' },
              { label: 'Frameworks', items: 'React · Next.js · Node.js · TailwindCSS' },
            ].map((col) => (
              <div
                key={col.label}
                className="p-3.5 rounded-xl"
                style={{
                  border: `1px solid ${previewMode === 'light' ? '#e2e8f0' : 'rgba(255,255,255,0.1)'}`,
                  backgroundColor: previewMode === 'light' ? '#f8fafc' : '#0d1117',
                }}
              >
                <p
                  className="text-[12px] font-semibold mb-1"
                  style={{ color: previewMode === 'light' ? '#0f172a' : '#f0f6fc' }}
                >
                  {col.label}
                </p>
                <p
                  className="text-[12px] leading-[1.5]"
                  style={{ color: previewMode === 'light' ? '#475569' : '#8b949e' }}
                >
                  {col.items}
                </p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'social-badges':
      return (
        <div className="my-4">
          <h3
            className="text-[1.25em] font-semibold mb-3"
            style={{ color: previewMode === 'light' ? '#0f172a' : '#f0f6fc' }}
          >
            Connect
          </h3>
          <div className="flex flex-wrap gap-2">
            {section.platforms.map((p) => {
              const defs: Record<string, { color: string; label: string; logo: string }> = {
                github: { color: '24292e', label: 'GitHub', logo: 'github' },
                linkedin: { color: '0A66C2', label: 'LinkedIn', logo: 'linkedin' },
                twitter: { color: '1DA1F2', label: 'Twitter', logo: 'twitter' },
                email: { color: 'D44638', label: 'Email', logo: 'gmail' },
                devto: { color: '0A0A0A', label: 'Dev.to', logo: 'dev-dot-to' },
                youtube: { color: 'FF0000', label: 'YouTube', logo: 'youtube' },
                discord: { color: '5865F2', label: 'Discord', logo: 'discord' },
                portfolio: { color: '6366F1', label: 'Portfolio', logo: 'globe' },
              };
              const d = defs[p] || { color: '6B7280', label: p, logo: 'globe' };
              const url =
                p === 'email'
                  ? `mailto:${user}@example.com`
                  : p === 'github'
                    ? `https://github.com/${user}`
                    : p === 'portfolio'
                      ? `https://${user}.dev`
                      : `https://${p}.com/${user}`;
              return (
                <a key={p} href={url} target="_blank" rel="noopener noreferrer">
                  <img
                    src={`https://img.shields.io/badge/${d.label}-${d.color}?style=for-the-badge&logo=${d.logo}&logoColor=white`}
                    alt={d.label}
                  />
                </a>
              );
            })}
          </div>
        </div>
      );

    case 'visitor-counter':
      return (
        <div className="my-4 text-center">
          <img
            src={`https://api.visitorbadge.io/api/visitors?path=${encodeURIComponent(user)}%2F${encodeURIComponent(user)}&count_bg=%2338bdf8&titleBg=%230f172a&titleColor=%23ffffff&countColor=%23ffffff&style=flat-square&label=PROFILE%20VIEWS`}
            alt="visitor counter"
          />
        </div>
      );

    default:
      return null;
  }
}

export function ReadmePreview({
  template,
  username,
  theme,
  skin,
  style,
  mode = 'dark',
}: ReadmePreviewProps) {
  const [view, setView] = useState<'preview' | 'code'>('preview');
  const [fullScreen, setFullScreen] = useState(false);
  const user = username || 'octocat';
  const activeSkin = skin || template.skin || 'liquid-glass';
  const activeStyle = style || template.style || 'aura';
  const previewMode: 'dark' | 'light' = mode === 'light' ? 'light' : 'dark';
  const [base, setBase] = useState('');
  useEffect(() => {
    setBase(window.location.origin);
  }, []);

  const markdown = useMemo(
    () =>
      generateMarkdown(template, user, theme, base, {
        skin: activeSkin,
        style: activeStyle,
        mode,
      }),
    [template, user, theme, base, activeSkin, activeStyle, mode]
  );

  return (
    <div
      className={`glass-card flex flex-col h-full overflow-hidden ${
        fullScreen ? 'fixed inset-4 z-50 rounded-3xl' : 'rounded-3xl'
      }`}
    >
      {/* Toolbar */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 flex-shrink-0"
        style={{ borderBottom: '1px solid var(--border-light)' }}
      >
        <div className="flex items-center gap-2.5">
          <span className="text-lg">{template.icon}</span>
          <span
            className="text-sm font-semibold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            {template.name}
          </span>
          <span
            className="glass-pill px-2.5 py-0.5 rounded-full text-[10px] font-mono hidden sm:inline"
            style={{ color: 'var(--accent)' }}
          >
            {activeSkin} · {activeStyle}
          </span>
          {mode === 'dual' && (
            <span
              className="glass-pill px-2 py-0.5 rounded-full text-[10px] font-mono"
              style={{ color: 'var(--success)' }}
            >
              &lt;picture&gt; dual
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setView('preview')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all"
            style={{
              color: view === 'preview' ? 'var(--accent)' : 'var(--text-muted)',
              border: '1px solid var(--border-light)',
              backgroundColor: view === 'preview' ? 'var(--accent-light)' : 'transparent',
              cursor: 'pointer',
            }}
          >
            <Eye size={12} /> Preview
          </button>
          <button
            onClick={() => setView('code')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all"
            style={{
              color: view === 'code' ? 'var(--accent)' : 'var(--text-muted)',
              border: '1px solid var(--border-light)',
              backgroundColor: view === 'code' ? 'var(--accent-light)' : 'transparent',
              cursor: 'pointer',
            }}
          >
            <Code2 size={12} /> Code
          </button>
          <button
            onClick={() => setFullScreen(!fullScreen)}
            aria-label={fullScreen ? 'Exit fullscreen' : 'Fullscreen'}
            className="flex items-center justify-center w-8 h-8 rounded-full transition-all"
            style={{
              color: 'var(--text-muted)',
              border: '1px solid var(--border-light)',
              backgroundColor: 'transparent',
              cursor: 'pointer',
            }}
          >
            {fullScreen ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {view === 'preview' ? (
          <div
            className="min-h-full transition-colors"
            style={{ backgroundColor: previewMode === 'light' ? '#ffffff' : '#0d1117' }}
          >
            <article className="max-w-[900px] mx-auto px-6 sm:px-8 py-8">
              {template.sections.map((section, i) => (
                <Section
                  key={i}
                  section={section}
                  user={user}
                  theme={theme}
                  skin={activeSkin}
                  style={activeStyle}
                  previewMode={previewMode}
                />
              ))}
            </article>
          </div>
        ) : (
          <div className="p-5">
            <div className="max-w-3xl mx-auto">
              <pre
                className="text-xs font-mono leading-relaxed whitespace-pre-wrap overflow-x-auto p-6 rounded-2xl"
                style={{
                  color: '#c9d1d9',
                  backgroundColor: '#0f172a',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
              >
                {markdown}
              </pre>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 flex-shrink-0"
        style={{ borderTop: '1px solid var(--border-light)' }}
      >
        <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
          {template.sections.length} sections · {template.cardCount} cards · {mode} mode
        </span>
        <div className="flex gap-2">
          <CopyBtn text={markdown} label="Copy Markdown" />
          <button
            onClick={() => {
              const blob = new Blob([markdown], { type: 'text/markdown' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `README-${template.id}.md`;
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
              URL.revokeObjectURL(url);
            }}
            className="btn-primary rounded-full flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium transition-all"
          >
            <Download size={12} />
            Download .md
          </button>
        </div>
      </div>
    </div>
  );
}
