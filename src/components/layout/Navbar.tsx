import React from 'react';
import { THEMES } from '@/lib/themes';
import { Sparkles, Copy, Download, Palette, Code2, Eye } from 'lucide-react';

interface NavbarProps {
  currentTheme: string;
  onThemeChange: (themeId: string) => void;
  onOpenAIModal: () => void;
  onCopyMarkdown: () => void;
  onExportModal: () => void;
  activeView: 'split' | 'editor' | 'preview';
  onViewChange: (view: 'split' | 'editor' | 'preview') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTheme,
  onThemeChange,
  onOpenAIModal,
  onCopyMarkdown,
  onExportModal,
  activeView,
  onViewChange,
}) => {
  return (
    <header className="glass-panel" style={{ borderRadius: 0, borderTop: 0, borderLeft: 0, borderRight: 0, padding: '12px 24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', maxWidth: '1600px', margin: '0 auto' }}>
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '1.2rem',
              color: '#ffffff',
              boxShadow: '0 0 15px rgba(56, 189, 248, 0.4)',
            }}
          >
            GC
          </div>
          <div>
            <h1 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0, letterSpacing: '-0.02em', background: 'linear-gradient(90deg, #ffffff, var(--text-muted))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              GitCraft <span className="badge" style={{ fontSize: '0.65rem', verticalAlign: 'middle', marginLeft: '6px' }}>FOSS v1.0</span>
            </h1>
          </div>
        </div>

        {/* Center View Controls */}
        <div style={{ display: 'flex', background: 'var(--bg-secondary)', padding: '4px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
          <button
            onClick={() => onViewChange('split')}
            style={{
              background: activeView === 'split' ? 'var(--bg-card)' : 'transparent',
              color: activeView === 'split' ? 'var(--accent-cyan)' : 'var(--text-muted)',
              border: 'none',
              padding: '6px 14px',
              borderRadius: '6px',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            Split View
          </button>
          <button
            onClick={() => onViewChange('editor')}
            style={{
              background: activeView === 'editor' ? 'var(--bg-card)' : 'transparent',
              color: activeView === 'editor' ? 'var(--accent-cyan)' : 'var(--text-muted)',
              border: 'none',
              padding: '6px 14px',
              borderRadius: '6px',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Code2 size={14} /> Editor
          </button>
          <button
            onClick={() => onViewChange('preview')}
            style={{
              background: activeView === 'preview' ? 'var(--bg-card)' : 'transparent',
              color: activeView === 'preview' ? 'var(--accent-cyan)' : 'var(--text-muted)',
              border: 'none',
              padding: '6px 14px',
              borderRadius: '6px',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Eye size={14} /> Preview
          </button>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Theme Selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--bg-secondary)', padding: '6px 12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <Palette size={16} color="var(--accent-cyan)" />
            <select
              value={currentTheme}
              onChange={(e) => onThemeChange(e.target.value)}
              style={{
                background: 'transparent',
                color: 'var(--text-primary)',
                border: 'none',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer',
                outline: 'none',
              }}
            >
              {THEMES.map((theme) => (
                <option key={theme.id} value={theme.id} style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
                  {theme.name}
                </option>
              ))}
            </select>
          </div>

          {/* AI Assistant */}
          <button className="btn-secondary" onClick={onOpenAIModal} style={{ borderColor: 'rgba(168, 85, 247, 0.4)', color: 'var(--accent-purple)' }}>
            <Sparkles size={16} /> AI Bio Generator
          </button>

          {/* Copy Markdown */}
          <button className="btn-secondary" onClick={onCopyMarkdown}>
            <Copy size={16} /> Copy Code
          </button>

          {/* Export Modal */}
          <button className="btn-primary" onClick={onExportModal}>
            <Download size={16} /> Export Kit
          </button>
        </div>
      </div>
    </header>
  );
};
