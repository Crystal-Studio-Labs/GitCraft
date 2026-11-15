'use client';

import React, { useState } from 'react';
import { ProfileConfig, SectionType } from '@/types/profile';
import { User, FileText, BarChart3, Code, Share2, Quote, PanelBottom } from 'lucide-react';

interface CardStudioProps {
  config: ProfileConfig;
  onChange: (newConfig: ProfileConfig) => void;
}

export const CardStudio: React.FC<CardStudioProps> = ({ config, onChange }) => {
  const [activeTab, setActiveTab] = useState<SectionType>('header');

  const toggleSection = (id: SectionType) => {
    const updated = config.sections.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s));
    onChange({ ...config, sections: updated });
  };

  const getIcon = (id: SectionType) => {
    switch (id) {
      case 'header': return <User size={16} />;
      case 'bio': return <FileText size={16} />;
      case 'stats': return <BarChart3 size={16} />;
      case 'techstack': return <Code size={16} />;
      case 'socials': return <Share2 size={16} />;
      case 'quotes': return <Quote size={16} />;
      default: return <PanelBottom size={16} />;
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '8px 12px',
    border: '2px solid var(--border-color)',
    backgroundColor: 'var(--bg-input)',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.85rem',
  };

  const labelStyle = {
    display: 'block',
    fontSize: '0.7rem',
    fontWeight: 800,
    fontFamily: 'Archivo Narrow, sans-serif',
    textTransform: 'uppercase' as const,
    color: 'var(--text-muted)',
    marginBottom: '6px',
  };

  return (
    <div className="flex flex-col h-full p-4" style={{ border: 'var(--border-brutal)', boxShadow: 'var(--shadow-brutal)', backgroundColor: 'var(--bg-card)' }}>
      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-2 mb-6 pb-4" style={{ borderBottom: '2px solid var(--border-color)' }}>
        {config.sections.map((sec) => (
          <button
            key={sec.id}
            onClick={() => setActiveTab(sec.id)}
            className="px-3 py-2 font-black font-archivo text-xs uppercase tracking-wider flex items-center gap-2 transition-all"
            style={{
              color: activeTab === sec.id ? 'var(--text-inverse)' : 'var(--text-muted)',
              backgroundColor: activeTab === sec.id ? 'var(--accent)' : 'var(--bg-primary)',
              border: '2px solid var(--border-color)',
              boxShadow: activeTab === sec.id ? 'var(--shadow-sm)' : 'none',
            }}
          >
            {getIcon(sec.id)}
            {sec.title.split(' ')[0]}
          </button>
        ))}
      </div>

      {/* Editor Area */}
      <div className="flex-1 p-4 relative" style={{ border: '2px solid var(--border-light)', backgroundColor: 'var(--bg-primary)' }}>
        <div className="absolute top-2 right-2">
          <button
            onClick={() => toggleSection(activeTab)}
            className="px-3 py-1 font-mono text-[10px] uppercase"
            style={{
              color: config.sections.find((s) => s.id === activeTab)?.enabled ? 'var(--success)' : 'var(--danger)',
              backgroundColor: config.sections.find((s) => s.id === activeTab)?.enabled ? 'var(--success-light)' : 'var(--danger-light)',
              border: '1px solid var(--border-color)',
            }}
          >
            {config.sections.find((s) => s.id === activeTab)?.enabled ? 'Enabled' : 'Disabled'}
          </button>
        </div>

        <div className="mt-4 space-y-4">
          {/* Header Editor */}
          {activeTab === 'header' && config.header && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label style={labelStyle}>Full Name</label>
                <input type="text" value={config.header.name} onChange={(e) => onChange({ ...config, header: { ...config.header, name: e.target.value } })} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Headline Title</label>
                <input type="text" value={config.header.title} onChange={(e) => onChange({ ...config, header: { ...config.header, title: e.target.value } })} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Avatar Image URL</label>
                <input type="text" value={config.header.avatarUrl} onChange={(e) => onChange({ ...config, header: { ...config.header, avatarUrl: e.target.value } })} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Location</label>
                <input type="text" value={config.header.location} onChange={(e) => onChange({ ...config, header: { ...config.header, location: e.target.value } })} style={inputStyle} />
              </div>
            </div>
          )}

          {/* Bio Editor */}
          {activeTab === 'bio' && config.bio && (
            <div>
              <label style={labelStyle}>About Me / Bio Content</label>
              <textarea rows={7} value={config.bio.content} onChange={(e) => onChange({ ...config, bio: { content: e.target.value } })} style={{ ...inputStyle, resize: 'none' }} />
            </div>
          )}

          {/* Stats Editor */}
          {activeTab === 'stats' && config.stats && (
            <div className="space-y-4">
              <div>
                <label style={labelStyle}>GitHub Username</label>
                <input type="text" value={config.stats.githubUsername} onChange={(e) => onChange({ ...config, stats: { ...config.stats, githubUsername: e.target.value } })} style={inputStyle} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {[
                  { key: 'showStatsCard', label: 'Stats Card' },
                  { key: 'showStreakCard', label: 'Streak Card' },
                  { key: 'showLanguagesCard', label: 'Languages' },
                ].map(({ key, label }) => (
                  <label key={key} className="flex items-center gap-3 p-3 cursor-pointer transition-all" style={{ border: '2px solid var(--border-color)', backgroundColor: 'var(--bg-input)' }}>
                    <input
                      type="checkbox"
                      checked={(config.stats as any)[key]}
                      onChange={(e) => onChange({ ...config, stats: { ...config.stats, [key]: e.target.checked } })}
                      className="w-4 h-4 cursor-pointer"
                    />
                    <span className="font-archivo text-xs font-black uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>{label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack */}
          {activeTab === 'techstack' && config.techStack && (
            <div>
              <label style={labelStyle}>Selected Technologies</label>
              <div className="flex flex-wrap gap-2 max-h-[220px] overflow-y-auto p-3" style={{ border: '2px solid var(--border-color)', backgroundColor: 'var(--bg-input)' }}>
                {config.techStack.items.map((item) => (
                  <span key={item.name} className="px-2.5 py-1 text-xs font-mono font-bold" style={{ backgroundColor: `#${item.color}`, color: '#000', border: '1px solid var(--border-color)' }}>
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Socials */}
          {activeTab === 'socials' && config.socials && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label style={labelStyle}>LinkedIn</label>
                <input type="text" value={config.socials.linkedin || ''} onChange={(e) => onChange({ ...config, socials: { ...config.socials, linkedin: e.target.value } })} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Twitter / X</label>
                <input type="text" value={config.socials.twitter || ''} onChange={(e) => onChange({ ...config, socials: { ...config.socials, twitter: e.target.value } })} style={inputStyle} />
              </div>
            </div>
          )}

          {/* Quotes */}
          {activeTab === 'quotes' && config.quote && (
            <div className="space-y-4">
              <div>
                <label style={labelStyle}>Quote / Motto</label>
                <input type="text" value={config.quote.quote} onChange={(e) => onChange({ ...config, quote: { ...config.quote, quote: e.target.value } })} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Author</label>
                <input type="text" value={config.quote.author} onChange={(e) => onChange({ ...config, quote: { ...config.quote, author: e.target.value } })} style={inputStyle} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
