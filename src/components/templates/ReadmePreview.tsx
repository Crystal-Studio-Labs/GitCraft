'use client';

import React, { useState, useMemo } from 'react';
import { Copy, Check, Download, Eye, Code2, Maximize2, Minimize2 } from 'lucide-react';
import { type ReadmeTemplate, generateMarkdown, type TemplateCard } from '@/lib/readmeTemplates';
import { SVG_THEMES } from '@/lib/svgThemes';

interface ReadmePreviewProps {
  template: ReadmeTemplate;
  username: string;
  theme: string;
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
      className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider transition-all"
      style={{
        color: copied ? '#3fb950' : '#8b949e',
        border: '1px solid #30363d',
        backgroundColor: copied ? '#0d2818' : '#161b22',
      }}
    >
      {copied ? <Check size={11} /> : <Copy size={11} />}
      {copied ? 'Copied!' : label}
    </button>
  );
}

/* ─── GitHub-style section renderer ─── */
function Section({ section, user, theme }: { section: ReadmeTemplate['sections'][number]; user: string; theme: string }) {
  const base = typeof window !== 'undefined' ? window.location.origin : '';
  const t = SVG_THEMES[theme] || SVG_THEMES.default;

  switch (section.type) {
    case 'heading': {
      const sizes = { 1: 'text-[2em] font-semibold border-b pb-[0.3em] mb-4', 2: 'text-[1.5em] font-semibold border-b pb-[0.3em] mt-8 mb-4', 3: 'text-[1.25em] font-semibold mt-6 mb-3' };
      return <h1 className={sizes[section.level]} style={{ color: '#f0f6fc', borderColor: '#21262d' }}>{section.text.replace(/{user}/g, user)}</h1>;
    }

    case 'text':
      return <div className="text-[14px] leading-[1.6] my-2" style={{ color: '#c9d1d9' }} dangerouslySetInnerHTML={{ __html: section.content.replace(/{user}/g, user).replace(/\n/g, '<br/>') }} />;

    case 'quote':
      return (
        <blockquote className="my-4 pl-4 text-[14px] italic" style={{ borderLeft: `0.25em solid ${t.accent}`, color: '#8b949e' }}>
          {section.content.replace(/{user}/g, user)}{section.author && <span className="not-italic"> — {section.author}</span>}
        </blockquote>
      );

    case 'divider':
      return <hr className="my-6" style={{ height: '0.25em', backgroundColor: '#21262d', border: 'none' }} />;

    case 'cards-row':
      return (
        <div className="my-4 space-y-4">
          {section.cards.map((c) => (
            <img key={c} src={`${base}/api/card/${c}?user=${user}&theme=${theme}`} alt={`${c} card`} className="block" style={{ maxWidth: '100%', height: 'auto' }} />
          ))}
        </div>
      );

    case 'cards-grid': {
      const cols = section.columns;
      return (
        <div className="grid gap-4 my-4" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
          {section.cards.map((c) => (
            <img key={c} src={`${base}/api/card/${c}?user=${user}&theme=${theme}`} alt={`${c} card`} className="block w-full" style={{ height: 'auto' }} />
          ))}
        </div>
      );
    }

    case 'skills':
      return (
        <div className="my-4">
          <h3 className="text-[1.25em] font-semibold mb-4" style={{ color: '#f0f6fc' }}>🛠️ Tech Stack</h3>
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: '🔧', label: 'Tools', items: 'VS Code · Git · Docker · Figma' },
              { icon: '💻', label: 'Languages', items: 'TypeScript · Python · Go · Rust' },
              { icon: '🌐', label: 'Frameworks', items: 'React · Next.js · Node.js · TailwindCSS' },
            ].map((col) => (
              <div key={col.label} className="p-3 rounded-md" style={{ border: '1px solid #30363d', backgroundColor: '#0d1117' }}>
                <p className="text-[12px] font-semibold mb-1" style={{ color: '#f0f6fc' }}>{col.icon} {col.label}</p>
                <p className="text-[12px] leading-[1.5]" style={{ color: '#8b949e' }}>{col.items}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'social-badges':
      return (
        <div className="my-4">
          <h3 className="text-[1.25em] font-semibold mb-3" style={{ color: '#f0f6fc' }}>🔗 Connect</h3>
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
              const url = p === 'email' ? `mailto:${user}@example.com` : p === 'github' ? `https://github.com/${user}` : p === 'portfolio' ? `https://${user}.dev` : `https://${p}.com/${user}`;
              return (
                <a key={p} href={url} target="_blank" rel="noopener noreferrer">
                  <img src={`https://img.shields.io/badge/${d.label}-${d.color}?style=for-the-badge&logo=${d.logo}&logoColor=white`} alt={d.label} />
                </a>
              );
            })}
          </div>
        </div>
      );

    case 'achievements':
      return (
        <div className="my-4 text-center">
          <h3 className="text-[1.25em] font-semibold mb-3 text-left" style={{ color: '#f0f6fc' }}>🏆 GitHub Achievements</h3>
          <img src={`https://github-profile-trophy.vercel.app/?username=${user}&theme=algolia&no-frame=true&column=7`} alt="achievements" className="w-full" />
        </div>
      );

    case 'visitor-counter':
      return (
        <div className="my-4 text-center">
          <img src={`https://api.visitorbadge.io/api/visitors?path=${user}%2F${user}&count_bg=%2338bdf8&titleBg=%23000000&titleColor=%23ffffff&countColor=%23ffffff&style=for-the-badge&label=PROFILE%20VIEWS`} alt="visitor counter" />
        </div>
      );

    case 'current-activity':
      return (
        <div className="my-4">
          <h3 className="text-[1.25em] font-semibold mb-3" style={{ color: '#f0f6fc' }}>⚡ Current Activity</h3>
          <img src={`https://github-readme-activity-graph.vercel.app/graph?username=${user}&bg_color=0d1117&color=38bdf8&line=38bdf8&point=ffffff&area=true&area_color=38bdf8&hide_border=false`} alt="activity graph" className="w-full" />
        </div>
      );

    default:
      return null;
  }
}

export function ReadmePreview({ template, username, theme }: ReadmePreviewProps) {
  const [view, setView] = useState<'preview' | 'code'>('preview');
  const [fullScreen, setFullScreen] = useState(false);
  const user = username || 'octocat';
  const base = typeof window !== 'undefined' ? window.location.origin : '';

  const markdown = useMemo(() => generateMarkdown(template, user, theme, base), [template, user, theme, base]);

  return (
    <div className={`flex flex-col h-full ${fullScreen ? 'fixed inset-0 z-50' : ''}`} style={fullScreen ? { backgroundColor: 'var(--bg-card)' } : {}}>
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 flex-shrink-0" style={{ borderBottom: '2px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
        <div className="flex items-center gap-3">
          <span className="text-lg">{template.icon}</span>
          <span className="text-sm font-black font-archivo uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>{template.name}</span>
          <div className="hidden sm:flex gap-1">
            {template.tags.map((tag) => (
              <span key={tag} className="px-1.5 py-0.5 text-[9px] font-mono uppercase" style={{ color: 'var(--text-muted)', border: '1px solid var(--border-light)' }}>{tag}</span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={() => setView('preview')} className="flex items-center gap-1 px-2 py-1 text-[10px] font-mono font-semibold uppercase transition-all" style={{ color: view === 'preview' ? 'var(--accent)' : 'var(--text-muted)', border: '1px solid var(--border-light)', backgroundColor: view === 'preview' ? 'var(--accent-light)' : 'var(--bg-card)' }}>
            <Eye size={10} /> Preview
          </button>
          <button onClick={() => setView('code')} className="flex items-center gap-1 px-2 py-1 text-[10px] font-mono font-semibold uppercase transition-all" style={{ color: view === 'code' ? 'var(--accent)' : 'var(--text-muted)', border: '1px solid var(--border-light)', backgroundColor: view === 'code' ? 'var(--accent-light)' : 'var(--bg-card)' }}>
            <Code2 size={10} /> Code
          </button>
          <button onClick={() => setFullScreen(!fullScreen)} className="flex items-center gap-1 px-2 py-1 text-[10px] font-mono font-semibold uppercase transition-all" style={{ color: 'var(--text-muted)', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-card)' }}>
            {fullScreen ? <Minimize2 size={10} /> : <Maximize2 size={10} />}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {view === 'preview' ? (
          /* GitHub-style dark README rendering */
          <div className="min-h-full" style={{ backgroundColor: '#0d1117' }}>
            <article className="max-w-[900px] mx-auto px-8 py-10">
              {template.sections.map((section, i) => (
                <Section key={i} section={section} user={user} theme={theme} />
              ))}
            </article>
          </div>
        ) : (
          /* Raw markdown code view */
          <div className="p-4">
            <div className="max-w-3xl mx-auto">
              <pre className="text-[12px] font-mono leading-relaxed whitespace-pre-wrap overflow-x-auto p-6" style={{ color: '#c9d1d9', backgroundColor: '#161b22', border: '1px solid #30363d' }}>
                {markdown}
              </pre>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-4 py-3 flex-shrink-0" style={{ borderTop: '2px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
        <span className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
          {template.sections.length} sections · {template.cardCount} cards · {template.difficulty}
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
            className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider transition-all"
            style={{ color: 'var(--accent)', border: '1px solid var(--accent)', backgroundColor: 'var(--accent-light)' }}
          >
            <Download size={11} />
            Download .md
          </button>
        </div>
      </div>
    </div>
  );
}
