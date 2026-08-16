import React, { useState } from 'react';
import { ProfileConfig, SectionType } from '@/types/profile';
import { ChevronDown, ChevronUp, Eye, EyeOff, GripVertical, User, FileText, BarChart3, Code, FolderGit2, Share2, Quote, PanelBottom } from 'lucide-react';

interface BlockEditorProps {
  config: ProfileConfig;
  onChange: (newConfig: ProfileConfig) => void;
}

export const BlockEditor: React.FC<BlockEditorProps> = ({ config, onChange }) => {
  const [activeAccordion, setActiveAccordion] = useState<SectionType | null>('header');

  const toggleSectionEnable = (sectionId: SectionType) => {
    const updatedSections = config.sections.map((s) =>
      s.id === sectionId ? { ...s, enabled: !s.enabled } : s
    );
    onChange({ ...config, sections: updatedSections });
  };

  const moveSection = (index: number, direction: 'up' | 'down') => {
    const newSections = [...config.sections];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newSections.length) return;
    
    const temp = newSections[index];
    newSections[index] = newSections[targetIndex];
    newSections[targetIndex] = temp;
    
    onChange({ ...config, sections: newSections });
  };

  const getSectionIcon = (id: SectionType) => {
    switch (id) {
      case 'header': return <User size={18} color="var(--accent-cyan)" />;
      case 'bio': return <FileText size={18} color="var(--accent-purple)" />;
      case 'stats': return <BarChart3 size={18} color="var(--accent-green)" />;
      case 'techstack': return <Code size={18} color="var(--accent-yellow)" />;
      case 'projects': return <FolderGit2 size={18} color="var(--accent-pink)" />;
      case 'socials': return <Share2 size={18} color="var(--accent-cyan)" />;
      case 'quotes': return <Quote size={18} color="var(--accent-purple)" />;
      case 'footer': return <PanelBottom size={18} color="var(--text-muted)" />;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '20px', height: '100%', overflowY: 'auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
        <h2 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
          Profile Sections & Blocks
        </h2>
        <span className="badge">{config.sections.filter(s => s.enabled).length} Active Sections</span>
      </div>

      {config.sections.map((section, index) => {
        const isOpen = activeAccordion === section.id;

        return (
          <div
            key={section.id}
            className="glass-panel"
            style={{
              transition: 'border-color 0.2s ease',
              borderColor: isOpen ? 'var(--accent-cyan)' : 'var(--border-color)',
            }}
          >
            {/* Accordion Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 18px',
                cursor: 'pointer',
                background: isOpen ? 'rgba(31, 41, 55, 0.9)' : 'transparent',
              }}
              onClick={() => setActiveAccordion(isOpen ? null : section.id)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ cursor: 'grab', color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>
                  <GripVertical size={18} />
                </div>
                {getSectionIcon(section.id)}
                <span style={{ fontWeight: 600, fontSize: '0.95rem', color: section.enabled ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                  {section.title}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }} onClick={(e) => e.stopPropagation()}>
                {/* Move Controls */}
                <button
                  disabled={index === 0}
                  onClick={() => moveSection(index, 'up')}
                  style={{ background: 'transparent', border: 'none', color: index === 0 ? 'var(--border-color)' : 'var(--text-muted)', cursor: index === 0 ? 'default' : 'pointer' }}
                >
                  <ChevronUp size={16} />
                </button>
                <button
                  disabled={index === config.sections.length - 1}
                  onClick={() => moveSection(index, 'down')}
                  style={{ background: 'transparent', border: 'none', color: index === config.sections.length - 1 ? 'var(--border-color)' : 'var(--text-muted)', cursor: index === config.sections.length - 1 ? 'default' : 'pointer' }}
                >
                  <ChevronDown size={16} />
                </button>

                {/* Visibility Toggle */}
                <button
                  onClick={() => toggleSectionEnable(section.id)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: section.enabled ? 'var(--accent-green)' : 'var(--text-muted)',
                    cursor: 'pointer',
                    marginLeft: '8px',
                  }}
                  title={section.enabled ? 'Disable Section' : 'Enable Section'}
                >
                  {section.enabled ? <Eye size={18} /> : <EyeOff size={18} />}
                </button>
              </div>
            </div>

            {/* Accordion Body */}
            {isOpen && (
              <div style={{ padding: '18px', borderTop: '1px solid var(--border-color)', background: 'var(--bg-secondary)' }}>
                {/* Header Inputs */}
                {section.id === 'header' && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>Full Name</label>
                      <input
                        type="text"
                        value={config.header.name}
                        onChange={(e) => onChange({ ...config, header: { ...config.header, name: e.target.value } })}
                        style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>Headline / Title</label>
                      <input
                        type="text"
                        value={config.header.title}
                        onChange={(e) => onChange({ ...config, header: { ...config.header, title: e.target.value } })}
                        style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>Avatar Image URL</label>
                      <input
                        type="text"
                        value={config.header.avatarUrl}
                        onChange={(e) => onChange({ ...config, header: { ...config.header, avatarUrl: e.target.value } })}
                        style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>Location</label>
                      <input
                        type="text"
                        value={config.header.location}
                        onChange={(e) => onChange({ ...config, header: { ...config.header, location: e.target.value } })}
                        style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
                      />
                    </div>
                  </div>
                )}

                {/* Bio Inputs */}
                {section.id === 'bio' && (
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>Bio Markdown Content</label>
                    <textarea
                      rows={6}
                      value={config.bio.content}
                      onChange={(e) => onChange({ ...config, bio: { content: e.target.value } })}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}
                    />
                  </div>
                )}

                {/* Stats Inputs */}
                {section.id === 'stats' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>GitHub Username</label>
                      <input
                        type="text"
                        value={config.stats.githubUsername}
                        onChange={(e) => onChange({ ...config, stats: { ...config.stats, githubUsername: e.target.value } })}
                        style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-primary)', cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          checked={config.stats.showStatsCard}
                          onChange={(e) => onChange({ ...config, stats: { ...config.stats, showStatsCard: e.target.checked } })}
                        />
                        GitHub Stats Card
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-primary)', cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          checked={config.stats.showStreakCard}
                          onChange={(e) => onChange({ ...config, stats: { ...config.stats, showStreakCard: e.target.checked } })}
                        />
                        Streak Counter Card
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-primary)', cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          checked={config.stats.showLanguagesCard}
                          onChange={(e) => onChange({ ...config, stats: { ...config.stats, showLanguagesCard: e.target.checked } })}
                        />
                        Top Languages Card
                      </label>
                    </div>
                  </div>
                )}

                {/* Tech Stack Inputs */}
                {section.id === 'techstack' && (
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '8px' }}>Badge Style</label>
                    <select
                      value={config.techStack.style}
                      onChange={(e) => onChange({ ...config, techStack: { ...config.techStack, style: e.target.value as any } })}
                      style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
                    >
                      <option value="for-the-badge">For-the-Badge (Bold & Modern)</option>
                      <option value="flat">Flat</option>
                      <option value="flat-square">Flat Square</option>
                      <option value="plastic">Plastic</option>
                    </select>

                    <div style={{ marginTop: '14px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {config.techStack.items.map((item) => (
                        <span key={item.name} className="badge" style={{ background: 'var(--bg-card)', color: 'var(--text-primary)', borderColor: 'var(--border-color)' }}>
                          {item.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Social Inputs */}
                {section.id === 'socials' && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>LinkedIn Username</label>
                      <input
                        type="text"
                        value={config.socials.linkedin || ''}
                        onChange={(e) => onChange({ ...config, socials: { ...config.socials, linkedin: e.target.value } })}
                        style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>Twitter / X Handle</label>
                      <input
                        type="text"
                        value={config.socials.twitter || ''}
                        onChange={(e) => onChange({ ...config, socials: { ...config.socials, twitter: e.target.value } })}
                        style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
                      />
                    </div>
                  </div>
                )}

                {/* Quotes Inputs */}
                {section.id === 'quotes' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>Dev Motto / Quote</label>
                      <input
                        type="text"
                        value={config.quote.quote}
                        onChange={(e) => onChange({ ...config, quote: { ...config.quote, quote: e.target.value } })}
                        style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>Author</label>
                      <input
                        type="text"
                        value={config.quote.author}
                        onChange={(e) => onChange({ ...config, quote: { ...config.quote, author: e.target.value } })}
                        style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
                      />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
