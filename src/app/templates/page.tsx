'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Github,
  Sparkles,
  LayoutGrid,
  Filter,
  X,
  SunMoon,
  Layers,
  Wand2,
} from 'lucide-react';
import Link from 'next/link';
import {
  README_TEMPLATES,
  DESIGN_SKINS,
  DESIGN_STYLES,
  type ReadmeTemplate,
  type DesignSkinId,
  type DesignStyleId,
  type DisplayMode,
} from '@/lib/readmeTemplates';
import { ReadmePreview } from '@/components/templates/ReadmePreview';
import { SVG_THEMES } from '@/lib/svgThemes';

const THEME_NAMES = Object.keys(SVG_THEMES);
const ALL_TAGS = Array.from(new Set(README_TEMPLATES.flatMap((t) => t.tags))).sort();
const DIFFICULTY_COLORS: Record<string, string> = {
  beginner: '#3fb950',
  intermediate: '#d29922',
  advanced: '#f85149',
};

export default function TemplatesPage() {
  const [username, setUsername] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<ReadmeTemplate>(README_TEMPLATES[0]);
  const [selectedTheme, setSelectedTheme] = useState<string>(README_TEMPLATES[0].recommendedTheme || 'default');
  const [selectedSkin, setSelectedSkin] = useState<DesignSkinId>(README_TEMPLATES[0].skin);
  const [selectedStyle, setSelectedStyle] = useState<DesignStyleId>(README_TEMPLATES[0].style);
  const [mode, setMode] = useState<DisplayMode>('dark');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  const filteredTemplates = useMemo(() => {
    if (!activeTag) return README_TEMPLATES;
    return README_TEMPLATES.filter((t) => t.tags.includes(activeTag));
  }, [activeTag]);

  const handleSelectTemplate = (tpl: ReadmeTemplate) => {
    setSelectedTemplate(tpl);
    setSelectedSkin(tpl.skin);
    setSelectedStyle(tpl.style);
    if (SVG_THEMES[tpl.recommendedTheme]) {
      setSelectedTheme(tpl.recommendedTheme);
    }
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setShowPreview(true);
  };

  return (
    <div className="min-h-screen" style={{ color: 'var(--text-primary)' }}>
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 pb-4">
        <Link
          href="/cards"
          className="inline-flex items-center gap-2 text-xs font-mono font-medium mb-6 transition-colors"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowLeft size={13} />
          Back to Card Studio
        </Link>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-4 text-xs font-medium glass-pill rounded-full"
            style={{ color: 'var(--accent)' }}
          >
            <LayoutGrid size={12} />
            {README_TEMPLATES.length} GitSkins-Style Templates · 12 Skins · 10 Styles
          </div>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">
            Pick a <span style={{ color: 'var(--accent)' }}>Template</span>, Ship a Profile
          </h1>
          <p className="text-base md:text-lg max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
            Explore {README_TEMPLATES.length} curated README layouts powered by dynamic SVG skins,
            animated styles, and dark/light <code className="font-mono text-sm">&lt;picture&gt;</code> embeds.
          </p>
        </motion.div>
      </div>

      {/* Controls */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 space-y-4">
        <form onSubmit={handleGenerate} className="flex flex-col sm:flex-row gap-3">
          <div className="glass-card rounded-full flex items-center gap-2 flex-1 px-5 py-3">
            <Github size={16} style={{ color: 'var(--text-muted)' }} />
            <span className="text-sm font-mono" style={{ color: 'var(--text-muted)' }}>
              github.com/
            </span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="torvalds"
              className="flex-1 bg-transparent outline-none text-sm font-mono font-semibold"
              style={{ color: 'var(--text-primary)' }}
            />
          </div>

          {/* Mode Toggle */}
          <div className="glass-panel rounded-full flex items-center gap-1 p-1">
            <SunMoon size={13} className="ml-2 mr-1" style={{ color: 'var(--accent)' }} />
            {(['dark', 'light', 'dual'] as DisplayMode[]).map((m) => {
              const active = mode === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className="px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-all"
                  style={{
                    color: active ? 'var(--text-inverse)' : 'var(--text-muted)',
                    backgroundColor: active ? 'var(--accent)' : 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  {m === 'dual' ? 'Dual' : m}
                </button>
              );
            })}
          </div>

          <button type="submit" className="btn-primary rounded-full px-6 py-3 text-sm flex-shrink-0">
            <Sparkles size={14} />
            Preview README
          </button>
        </form>

        {/* Skin, Style & Theme Bar */}
        <div className="glass-panel rounded-3xl p-4 space-y-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className="inline-flex items-center gap-1.5 text-xs font-medium mr-2"
              style={{ color: 'var(--text-muted)' }}
            >
              <Layers size={12} style={{ color: 'var(--accent)' }} /> Skin:
            </span>
            {DESIGN_SKINS.map((s) => {
              const active = selectedSkin === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedSkin(s.id)}
                  className="px-2.5 py-1 rounded-full text-[11px] font-medium flex items-center gap-1 transition-all"
                  style={{
                    color: active ? 'var(--text-inverse)' : 'var(--text-muted)',
                    backgroundColor: active ? 'var(--accent)' : 'var(--bg-secondary)',
                    border: '1px solid var(--border-light)',
                    cursor: 'pointer',
                  }}
                >
                  <span>{s.icon}</span> {s.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className="inline-flex items-center gap-1.5 text-xs font-medium mr-2"
              style={{ color: 'var(--text-muted)' }}
            >
              <Wand2 size={12} style={{ color: 'var(--accent)' }} /> Style:
            </span>
            {DESIGN_STYLES.map((st) => {
              const active = selectedStyle === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setSelectedStyle(st.id)}
                  className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium transition-all"
                  style={{
                    color: active ? 'var(--accent)' : 'var(--text-muted)',
                    backgroundColor: active ? 'var(--accent-light)' : 'transparent',
                    border: active ? '1px solid var(--accent)' : '1px solid var(--border-light)',
                    cursor: 'pointer',
                  }}
                >
                  {st.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-medium mr-2" style={{ color: 'var(--text-muted)' }}>
              Theme ({THEME_NAMES.length}):
            </span>
            {THEME_NAMES.map((name) => {
              const t = SVG_THEMES[name];
              const active = selectedTheme === name;
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => setSelectedTheme(name)}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-medium transition-all"
                  style={{
                    color: active ? t.text : 'var(--text-muted)',
                    border: active ? `1px solid ${t.accent}` : '1px solid var(--border-light)',
                    backgroundColor: active ? t.bg : 'var(--bg-secondary)',
                    cursor: 'pointer',
                  }}
                >
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: t.accent }}
                  />
                  {name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pb-24 pt-2">
        {showPreview ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
            style={{ minHeight: '75vh' }}
          >
            {/* Template Sidebar */}
            <div className="lg:col-span-3 space-y-2.5 overflow-y-auto max-h-[calc(80vh-20px)] pr-1">
              <div className="mb-3">
                <div className="flex items-center gap-2 mb-2">
                  <Filter size={12} style={{ color: 'var(--text-muted)' }} />
                  <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                    Filter
                  </span>
                  {activeTag && (
                    <button
                      onClick={() => setActiveTag(null)}
                      className="flex items-center gap-1 text-[10px] font-mono"
                      style={{ color: 'var(--accent)', cursor: 'pointer', background: 'none', border: 'none' }}
                    >
                      <X size={10} /> Clear
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {ALL_TAGS.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                      className="px-2.5 py-0.5 rounded-full text-[10px] font-mono transition-all"
                      style={{
                        color: activeTag === tag ? 'var(--text-inverse)' : 'var(--text-muted)',
                        backgroundColor: activeTag === tag ? 'var(--accent)' : 'var(--bg-secondary)',
                        border: '1px solid var(--border-light)',
                        cursor: 'pointer',
                      }}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <h3 className="text-xs font-medium mb-2 px-1" style={{ color: 'var(--text-muted)' }}>
                Templates ({filteredTemplates.length})
              </h3>

              <AnimatePresence mode="popLayout">
                {filteredTemplates.map((tpl) => {
                  const active = selectedTemplate.id === tpl.id;
                  return (
                    <motion.button
                      key={tpl.id}
                      layout
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.18 }}
                      onClick={() => handleSelectTemplate(tpl)}
                      className="glass-panel w-full text-left p-3.5 rounded-2xl transition-all flex items-start gap-3"
                      style={{
                        border: active ? '1px solid var(--accent)' : '1px solid var(--border-light)',
                        backgroundColor: active ? 'var(--accent-light)' : undefined,
                        cursor: 'pointer',
                      }}
                    >
                      <span className="text-xl mt-0.5">{tpl.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-semibold tracking-tight truncate" style={{ color: 'var(--text-primary)' }}>
                            {tpl.name}
                          </p>
                          <span
                            className="text-[9px] font-mono px-1.5 py-0.5 rounded-full flex-shrink-0"
                            style={{
                              color: DIFFICULTY_COLORS[tpl.difficulty],
                              border: `1px solid ${DIFFICULTY_COLORS[tpl.difficulty]}50`,
                              backgroundColor: `${DIFFICULTY_COLORS[tpl.difficulty]}15`,
                            }}
                          >
                            {tpl.difficulty}
                          </span>
                        </div>
                        <p className="text-[11px] mt-1 line-clamp-2" style={{ color: 'var(--text-muted)' }}>
                          {tpl.description}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-[10px] font-mono" style={{ color: 'var(--accent)' }}>
                            {tpl.skin} · {tpl.style}
                          </span>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Preview Panel */}
            <div className="lg:col-span-9" style={{ minHeight: '650px' }}>
              <ReadmePreview
                key={`${selectedTemplate.id}-${username}-${selectedTheme}-${selectedSkin}-${selectedStyle}-${mode}`}
                template={selectedTemplate}
                username={username || 'octocat'}
                theme={selectedTheme}
                skin={selectedSkin}
                style={selectedStyle}
                mode={mode}
              />
            </div>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-4">
            {/* Tag Filter */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
              <Filter size={13} style={{ color: 'var(--text-muted)' }} />
              <button
                onClick={() => setActiveTag(null)}
                className="px-3 py-1 rounded-full text-xs font-mono transition-all"
                style={{
                  color: !activeTag ? 'var(--text-inverse)' : 'var(--text-muted)',
                  backgroundColor: !activeTag ? 'var(--accent)' : 'var(--bg-secondary)',
                  border: '1px solid var(--border-light)',
                  cursor: 'pointer',
                }}
              >
                All ({README_TEMPLATES.length})
              </button>
              {ALL_TAGS.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                  className="px-3 py-1 rounded-full text-xs font-mono transition-all"
                  style={{
                    color: activeTag === tag ? 'var(--text-inverse)' : 'var(--text-muted)',
                    backgroundColor: activeTag === tag ? 'var(--accent)' : 'var(--bg-secondary)',
                    border: '1px solid var(--border-light)',
                    cursor: 'pointer',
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
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ delay: Math.min(i * 0.025, 0.35) }}
                    className="glass-card rounded-3xl overflow-hidden cursor-pointer transition-transform hover:scale-[1.02] flex flex-col"
                    onClick={() => {
                      handleSelectTemplate(tpl);
                      if (!username.trim()) setUsername('octocat');
                      setShowPreview(true);
                    }}
                  >
                    <div className="p-5 flex-1">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-2xl">{tpl.icon}</span>
                        <span
                          className="text-[10px] font-mono px-2.5 py-0.5 rounded-full"
                          style={{
                            color: DIFFICULTY_COLORS[tpl.difficulty],
                            border: `1px solid ${DIFFICULTY_COLORS[tpl.difficulty]}45`,
                            backgroundColor: `${DIFFICULTY_COLORS[tpl.difficulty]}14`,
                          }}
                        >
                          {tpl.difficulty}
                        </span>
                      </div>
                      <h3
                        className="text-base font-semibold tracking-tight mb-1.5"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {tpl.name}
                      </h3>
                      <p className="text-xs leading-relaxed mb-3" style={{ color: 'var(--text-muted)' }}>
                        {tpl.description}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {tpl.tags.map((tag) => (
                          <span
                            key={tag}
                            className="glass-pill px-2 py-0.5 rounded-full text-[10px] font-mono"
                            style={{ color: 'var(--accent)' }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div
                      className="px-5 py-3 flex items-center justify-between"
                      style={{
                        borderTop: '1px solid var(--border-light)',
                        backgroundColor: 'var(--bg-secondary)',
                      }}
                    >
                      <span className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
                        {tpl.skin} · {tpl.style}
                      </span>
                      <span className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
                        Use →
                      </span>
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
