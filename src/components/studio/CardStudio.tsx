'use client';

import React, { useState } from 'react';
import { ProfileConfig, SectionType } from '@/types/profile';
import {
  User,
  FileText,
  BarChart3,
  Code,
  Share2,
  Quote,
  PanelBottom,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';

interface CardStudioProps {
  config: ProfileConfig;
  onChange: (newConfig: ProfileConfig) => void;
}

export const CardStudio: React.FC<CardStudioProps> = ({ config, onChange }) => {
  const [activeTab, setActiveTab] = useState<SectionType>(
    config.sections[0]?.id || 'header'
  );

  const toggleSection = (id: SectionType) => {
    const updated = config.sections.map((s) =>
      s.id === id ? { ...s, enabled: !s.enabled } : s
    );
    onChange({ ...config, sections: updated });
  };

  const moveSection = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= config.sections.length) return;
    const next = [...config.sections];
    const [item] = next.splice(index, 1);
    next.splice(targetIndex, 0, item);
    onChange({ ...config, sections: next });
  };

  const getIcon = (id: SectionType) => {
    switch (id) {
      case 'header':
        return <User size={14} />;
      case 'bio':
        return <FileText size={14} />;
      case 'stats':
        return <BarChart3 size={14} />;
      case 'techstack':
        return <Code size={14} />;
      case 'socials':
        return <Share2 size={14} />;
      case 'quotes':
        return <Quote size={14} />;
      default:
        return <PanelBottom size={14} />;
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '9px 13px',
    border: '1px solid var(--border-light)',
    backgroundColor: 'var(--bg-input)',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.82rem',
    borderRadius: '12px',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '0.72rem',
    fontWeight: 500,
    color: 'var(--text-muted)',
    marginBottom: '6px',
  };

  const activeSection = config.sections.find((s) => s.id === activeTab);

  return (
    <div className="glass-card rounded-3xl flex flex-col h-full p-5 sm:p-6">
      {/* Section Pills with Up/Down Reorder Controls */}
      <div
        className="flex flex-wrap gap-2 mb-5 pb-4"
        style={{ borderBottom: '1px solid var(--border-light)' }}
      >
        {config.sections.map((sec, idx) => {
          const isActive = activeTab === sec.id;
          return (
            <div
              key={sec.id}
              className="flex items-center overflow-hidden rounded-full transition-all"
              style={{
                border: '1px solid var(--border-light)',
                backgroundColor: isActive ? 'var(--accent)' : 'var(--bg-secondary)',
                opacity: sec.enabled ? 1 : 0.6,
              }}
            >
              <button
                type="button"
                onClick={() => setActiveTab(sec.id)}
                className="px-3 py-1.5 text-xs font-medium flex items-center gap-1.5 transition-all"
                style={{
                  color: isActive ? 'var(--text-inverse)' : 'var(--text-muted)',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                {getIcon(sec.id)}
                {sec.title.split(' ')[0]}
              </button>
              <div
                className="flex items-center pr-1"
                style={{ borderLeft: '1px solid rgba(255,255,255,0.12)' }}
              >
                <button
                  type="button"
                  onClick={() => moveSection(idx, -1)}
                  disabled={idx === 0}
                  title={`Move ${sec.title} up`}
                  aria-label={`Move ${sec.title} up`}
                  className="p-1"
                  style={{
                    color: isActive ? 'var(--text-inverse)' : 'var(--text-muted)',
                    opacity: idx === 0 ? 0.25 : 0.85,
                    background: 'transparent',
                    border: 'none',
                    cursor: idx === 0 ? 'default' : 'pointer',
                  }}
                >
                  <ArrowUp size={10} />
                </button>
                <button
                  type="button"
                  onClick={() => moveSection(idx, 1)}
                  disabled={idx === config.sections.length - 1}
                  title={`Move ${sec.title} down`}
                  aria-label={`Move ${sec.title} down`}
                  className="p-1"
                  style={{
                    color: isActive ? 'var(--text-inverse)' : 'var(--text-muted)',
                    opacity: idx === config.sections.length - 1 ? 0.25 : 0.85,
                    background: 'transparent',
                    border: 'none',
                    cursor: idx === config.sections.length - 1 ? 'default' : 'pointer',
                  }}
                >
                  <ArrowDown size={10} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Editor Area */}
      <div className="glass-panel rounded-2xl flex-1 p-5 relative">
        <div className="flex items-center justify-between mb-4">
          <span
            className="text-sm font-semibold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            {activeSection?.title || activeTab}
          </span>
          <button
            type="button"
            onClick={() => toggleSection(activeTab)}
            className="px-3 py-1 rounded-full font-mono text-[11px] font-medium transition-all"
            style={{
              color: activeSection?.enabled ? 'var(--success)' : 'var(--danger)',
              backgroundColor: activeSection?.enabled
                ? 'var(--success-light)'
                : 'var(--danger-light)',
              border: '1px solid var(--border-light)',
              cursor: 'pointer',
            }}
          >
            {activeSection?.enabled ? 'Enabled' : 'Disabled'}
          </button>
        </div>

        <div className="space-y-4">
          {activeTab === 'header' && config.header && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label style={labelStyle}>Full Name</label>
                <input
                  type="text"
                  value={config.header.name}
                  onChange={(e) =>
                    onChange({ ...config, header: { ...config.header, name: e.target.value } })
                  }
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Headline Title</label>
                <input
                  type="text"
                  value={config.header.title}
                  onChange={(e) =>
                    onChange({ ...config, header: { ...config.header, title: e.target.value } })
                  }
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Avatar Image URL</label>
                <input
                  type="text"
                  value={config.header.avatarUrl}
                  onChange={(e) =>
                    onChange({
                      ...config,
                      header: { ...config.header, avatarUrl: e.target.value },
                    })
                  }
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Location</label>
                <input
                  type="text"
                  value={config.header.location}
                  onChange={(e) =>
                    onChange({
                      ...config,
                      header: { ...config.header, location: e.target.value },
                    })
                  }
                  style={inputStyle}
                />
              </div>
            </div>
          )}

          {activeTab === 'bio' && config.bio && (
            <div>
              <label style={labelStyle}>About Me / Bio Content</label>
              <textarea
                rows={7}
                value={config.bio.content}
                onChange={(e) => onChange({ ...config, bio: { content: e.target.value } })}
                style={{ ...inputStyle, resize: 'none' }}
              />
            </div>
          )}

          {activeTab === 'stats' && config.stats && (
            <div className="space-y-4">
              <div>
                <label style={labelStyle}>GitHub Username</label>
                <input
                  type="text"
                  value={config.stats.githubUsername}
                  onChange={(e) =>
                    onChange({
                      ...config,
                      stats: { ...config.stats, githubUsername: e.target.value },
                    })
                  }
                  style={inputStyle}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {(
                  [
                    { key: 'showStatsCard', label: 'Stats Card' },
                    { key: 'showStreakCard', label: 'Streak Card' },
                    { key: 'showLanguagesCard', label: 'Languages' },
                  ] as const
                ).map(({ key, label }) => (
                  <label
                    key={key}
                    className="flex items-center gap-2.5 p-3 rounded-xl cursor-pointer transition-all"
                    style={{
                      border: '1px solid var(--border-light)',
                      backgroundColor: 'var(--bg-input)',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(config.stats[key])}
                      onChange={(e) =>
                        onChange({
                          ...config,
                          stats: { ...config.stats, [key]: e.target.checked },
                        })
                      }
                      className="w-4 h-4 cursor-pointer accent-sky-400"
                    />
                    <span
                      className="text-xs font-medium"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {label}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'techstack' && config.techStack && (
            <div>
              <label style={labelStyle}>Selected Technologies</label>
              <div
                className="flex flex-wrap gap-2 max-h-[220px] overflow-y-auto p-3.5 rounded-2xl"
                style={{
                  border: '1px solid var(--border-light)',
                  backgroundColor: 'var(--bg-input)',
                }}
              >
                {config.techStack.items.map((item) => (
                  <span
                    key={item.name}
                    className="px-3 py-1 rounded-full text-xs font-mono font-medium"
                    style={{
                      backgroundColor: `#${item.color}26`,
                      color: 'var(--text-primary)',
                      border: `1px solid #${item.color}66`,
                    }}
                  >
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'socials' && config.socials && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label style={labelStyle}>GitHub</label>
                <input
                  type="text"
                  value={config.socials.github || ''}
                  onChange={(e) =>
                    onChange({
                      ...config,
                      socials: { ...config.socials, github: e.target.value },
                    })
                  }
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>LinkedIn</label>
                <input
                  type="text"
                  value={config.socials.linkedin || ''}
                  onChange={(e) =>
                    onChange({
                      ...config,
                      socials: { ...config.socials, linkedin: e.target.value },
                    })
                  }
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Twitter / X</label>
                <input
                  type="text"
                  value={config.socials.twitter || ''}
                  onChange={(e) =>
                    onChange({
                      ...config,
                      socials: { ...config.socials, twitter: e.target.value },
                    })
                  }
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Portfolio URL</label>
                <input
                  type="text"
                  value={config.socials.portfolio || ''}
                  onChange={(e) =>
                    onChange({
                      ...config,
                      socials: { ...config.socials, portfolio: e.target.value },
                    })
                  }
                  style={inputStyle}
                />
              </div>
            </div>
          )}

          {activeTab === 'quotes' && config.quote && (
            <div className="space-y-4">
              <div>
                <label style={labelStyle}>Quote / Motto</label>
                <input
                  type="text"
                  value={config.quote.quote}
                  onChange={(e) =>
                    onChange({ ...config, quote: { ...config.quote, quote: e.target.value } })
                  }
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Author</label>
                <input
                  type="text"
                  value={config.quote.author}
                  onChange={(e) =>
                    onChange({ ...config, quote: { ...config.quote, author: e.target.value } })
                  }
                  style={inputStyle}
                />
              </div>
            </div>
          )}

          {activeTab === 'footer' && config.footer && (
            <div className="space-y-4">
              <div>
                <label style={labelStyle}>Footer Signature</label>
                <input
                  type="text"
                  value={config.footer.signature}
                  onChange={(e) =>
                    onChange({
                      ...config,
                      footer: { ...config.footer, signature: e.target.value },
                    })
                  }
                  style={inputStyle}
                />
              </div>
              <label
                className="flex items-center gap-2.5 p-3 rounded-xl cursor-pointer"
                style={{
                  border: '1px solid var(--border-light)',
                  backgroundColor: 'var(--bg-input)',
                }}
              >
                <input
                  type="checkbox"
                  checked={config.footer.showVisitorCount}
                  onChange={(e) =>
                    onChange({
                      ...config,
                      footer: { ...config.footer, showVisitorCount: e.target.checked },
                    })
                  }
                  className="w-4 h-4 cursor-pointer accent-sky-400"
                />
                <span className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>
                  Show Visitor Count Badge
                </span>
              </label>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
