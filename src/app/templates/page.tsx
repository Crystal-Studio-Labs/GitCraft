'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, ArrowLeft, Github, Sparkles, LayoutGrid, Filter, X } from 'lucide-react';
import Link from 'next/link';
import { README_TEMPLATES, type ReadmeTemplate } from '@/lib/readmeTemplates';
import { ReadmePreview } from '@/components/templates/ReadmePreview';
import { SVG_THEMES } from '@/lib/svgThemes';

const THEME_NAMES = Object.keys(SVG_THEMES);
const ALL_TAGS = Array.from(new Set(README_TEMPLATES.flatMap((t) => t.tags)));
const DIFFICULTY_COLORS: Record<string, string> = {
  beginner: '#3fb950',
  intermediate: '#d29922',
  advanced: '#f85149',
};

export default function TemplatesPage() {
  const [username, setUsername] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<ReadmeTemplate>(README_TEMPLATES[0]);
  const [selectedTheme, setSelectedTheme] = useState('default');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  const filteredTemplates = useMemo(() => {
    if (!activeTag) return README_TEMPLATES;
    return README_TEMPLATES.filter((t) => t.tags.includes(activeTag));
  }, [activeTag]);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      setShowPreview(true);
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 pb-4">
        <Link
          href="/cards"
          className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider mb-6 transition-colors"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowLeft size={12} />
          Back to Card Studio
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div
            className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-xs font-semibold uppercase tracking-wider"
            style={{ color: 'var(--accent)', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-card)' }}
          >
            <LayoutGrid size={12} />
            README Templates
          </div>
          <h1 className="text-3xl md:text-5xl font-black font-archivo tracking-tight uppercase mb-3">
            Pick a <span style={{ color: 'var(--accent)' }}>Template</span>, Ship a Profile
          </h1>
          <p className="text-base md:text-lg max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
            Choose a pre-built README layout. Enter your GitHub username and see your full profile come to life
            with real SVG cards, activity graphs, and achievement badges — then copy the markdown.
          </p>
        </motion.div>
      </div>

      {/* Username + Theme Input */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
        <motion.form
          onSubmit={handleGenerate}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col gap-4"
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <div
              className="flex items-center gap-2 flex-1 px-4 py-3"
              style={{ border: 'var(--border-brutal)', boxShadow: 'var(--shadow-sm)', backgroundColor: 'var(--bg-card)' }}
            >
              <Github size={16} style={{ color: 'var(--text-muted)' }} />
              <span className="text-sm font-mono" style={{ color: 'var(--text-muted)' }}>github.com/</span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="torvalds"
                className="flex-1 bg-transparent outline-none text-sm font-mono font-semibold"
                style={{ color: 'var(--text-primary)' }}
              />
            </div>
            <button type="submit" className="btn-primary px-6 py-3 text-sm flex-shrink-0">
              <Sparkles size={14} />
              Preview README
            </button>
          </div>

          {/* Theme + Tag Filter */}
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Theme Picker */}
            <div className="flex flex-wrap gap-1.5 items-center">
              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider mr-1" style={{ color: 'var(--text-muted)' }}>Theme:</span>
              {THEME_NAMES.map((name) => {
                const t = SVG_THEMES[name];
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setSelectedTheme(name)}
                    className="flex items-center gap-1 px-2 py-1 text-[9px] font-mono font-semibold uppercase tracking-wider transition-all"
                    style={{
                      color: selectedTheme === name ? t.text : 'var(--text-muted)',
                      border: selectedTheme === name ? `2px solid ${t.accent}` : '1px solid var(--border-light)',
                      boxShadow: selectedTheme === name ? `0 0 8px ${t.accent}25` : 'none',
                      backgroundColor: selectedTheme === name ? t.bg : 'var(--bg-card)',
                    }}
                  >
                    <span className="w-2 h-2 flex-shrink-0" style={{ backgroundColor: t.accent }} />
                    {name}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.form>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pb-20">
        {showPreview ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
            style={{ minHeight: '75vh' }}
          >
            {/* Template Sidebar */}
            <div className="lg:col-span-3 space-y-2 overflow-y-auto max-h-[calc(75vh-20px)] pr-2">
              {/* Tag Filter */}
              <div className="mb-3">
                <div className="flex items-center gap-2 mb-2">
                  <Filter size={11} style={{ color: 'var(--text-muted)' }} />
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Filter</span>
                  {activeTag && (
                    <button onClick={() => setActiveTag(null)} className="flex items-center gap-1 text-[9px] font-mono" style={{ color: 'var(--accent)' }}>
                      <X size={9} /> Clear
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-1">
                  {ALL_TAGS.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                      className="px-2 py-0.5 text-[9px] font-mono uppercase tracking-wider transition-all"
                      style={{
                        color: activeTag === tag ? 'var(--text-inverse)' : 'var(--text-muted)',
                        backgroundColor: activeTag === tag ? 'var(--accent)' : 'var(--bg-card)',
                        border: '1px solid var(--border-light)',
                      }}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <h3 className="text-xs font-black font-archivo uppercase tracking-wider mb-2 px-1" style={{ color: 'var(--text-muted)' }}>
                Templates ({filteredTemplates.length})
              </h3>

              <AnimatePresence mode="popLayout">
                {filteredTemplates.map((tpl) => (
                  <motion.button
                    key={tpl.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => setSelectedTemplate(tpl)}
                    className="w-full text-left p-3 transition-all flex items-start gap-3"
                    style={{
                      border: selectedTemplate.id === tpl.id ? '2px solid var(--accent)' : '1px solid var(--border-light)',
                      boxShadow: selectedTemplate.id === tpl.id ? 'var(--shadow-md)' : 'none',
                      backgroundColor: selectedTemplate.id === tpl.id ? 'var(--accent-light)' : 'var(--bg-card)',
                    }}
                  >
                    <span className="text-xl mt-0.5">{tpl.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold font-archivo uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>{tpl.name}</p>
                        <span
                          className="text-[8px] font-mono uppercase px-1.5 py-0.5"
                          style={{ color: DIFFICULTY_COLORS[tpl.difficulty], border: `1px solid ${DIFFICULTY_COLORS[tpl.difficulty]}40`, backgroundColor: `${DIFFICULTY_COLORS[tpl.difficulty]}15` }}
                        >
                          {tpl.difficulty}
                        </span>
                      </div>
                      <p className="text-[10px] font-mono mt-1" style={{ color: 'var(--text-muted)' }}>{tpl.description}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[9px] font-mono" style={{ color: 'var(--text-muted)' }}>{tpl.cardCount} cards · {tpl.sections.length} sections</span>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </AnimatePresence>
            </div>

            {/* Preview Panel */}
            <div
              className="lg:col-span-9 overflow-hidden flex flex-col"
              style={{ border: 'var(--border-brutal)', boxShadow: 'var(--shadow-brutal)', backgroundColor: 'var(--bg-card)', minHeight: '650px' }}
            >
              <ReadmePreview
                key={`${selectedTemplate.id}-${username}-${selectedTheme}`}
                template={selectedTemplate}
                username={username || 'octocat'}
                theme={selectedTheme}
              />
            </div>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="py-8">
            {/* Tag Filter */}
            <div className="flex items-center justify-center gap-2 mb-8">
              <Filter size={12} style={{ color: 'var(--text-muted)' }} />
              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider mr-1" style={{ color: 'var(--text-muted)' }}>Filter:</span>
              <button
                onClick={() => setActiveTag(null)}
                className="px-2 py-0.5 text-[10px] font-mono uppercase transition-all"
                style={{
                  color: !activeTag ? 'var(--text-inverse)' : 'var(--text-muted)',
                  backgroundColor: !activeTag ? 'var(--accent)' : 'var(--bg-card)',
                  border: '1px solid var(--border-light)',
                }}
              >
                All
              </button>
              {ALL_TAGS.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                  className="px-2 py-0.5 text-[10px] font-mono uppercase transition-all"
                  style={{
                    color: activeTag === tag ? 'var(--text-inverse)' : 'var(--text-muted)',
                    backgroundColor: activeTag === tag ? 'var(--accent)' : 'var(--bg-card)',
                    border: '1px solid var(--border-light)',
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Template Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <AnimatePresence mode="popLayout">
                {filteredTemplates.map((tpl, i) => (
                  <motion.div
                    key={tpl.id}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: i * 0.05 }}
                    className="cursor-pointer transition-all hover:scale-[1.02] group"
                    style={{ border: 'var(--border-brutal)', boxShadow: 'var(--shadow-brutal)', backgroundColor: 'var(--bg-card)' }}
                    onClick={() => { setSelectedTemplate(tpl); setUsername('octocat'); setShowPreview(true); }}
                  >
                    {/* Mini Preview Thumbnail */}
                    <div className="h-[140px] overflow-hidden relative" style={{ backgroundColor: '#0d1117', borderBottom: '2px solid var(--border-color)' }}>
                      <div className="absolute inset-0 p-3 scale-[0.45] origin-top-left" style={{ width: '222%', height: '222%' }}>
                        <div className="text-[14px] font-bold" style={{ color: '#f0f6fc' }}>
                          {tpl.sections[0]?.type === 'heading' ? tpl.sections[0].text.replace('{user}', 'octocat').replace(/^#+\s*/, '') : `${tpl.icon} ${tpl.name}`}
                        </div>
                        <div className="mt-2 space-y-1">
                          {tpl.sections.filter((s) => s.type === 'cards-row' || s.type === 'cards-grid').slice(0, 2).map((s, j) => (
                            <div key={j} className="flex gap-1">
                              {'cards' in s && s.cards?.map((c, k) => (
                                <div key={k} className="h-6 flex-1 rounded-sm" style={{ backgroundColor: '#161b22', border: '1px solid #30363d' }} />
                              ))}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] to-transparent" />
                      {/* Hover overlay */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}>
                        <span className="text-xs font-mono font-bold uppercase" style={{ color: 'var(--accent)' }}>View Template →</span>
                      </div>
                    </div>

                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl">{tpl.icon}</span>
                        <h3 className="text-base font-black font-archivo uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>{tpl.name}</h3>
                      </div>
                      <p className="text-[11px] font-mono mb-3" style={{ color: 'var(--text-muted)' }}>{tpl.description}</p>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {tpl.tags.map((tag) => (
                          <span key={tag} className="px-1.5 py-0.5 text-[8px] font-mono uppercase" style={{ color: 'var(--accent)', border: '1px solid var(--border-light)', backgroundColor: 'var(--accent-light)' }}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="px-5 py-3 flex items-center justify-between" style={{ borderTop: '2px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-mono" style={{ color: 'var(--text-muted)' }}>{tpl.cardCount} cards</span>
                        <span
                          className="text-[8px] font-mono uppercase px-1.5 py-0.5"
                          style={{ color: DIFFICULTY_COLORS[tpl.difficulty], border: `1px solid ${DIFFICULTY_COLORS[tpl.difficulty]}40` }}
                        >
                          {tpl.difficulty}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono font-semibold uppercase" style={{ color: 'var(--accent)' }}>Use →</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
