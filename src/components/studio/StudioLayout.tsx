'use client';

import React, { useState, useEffect } from 'react';
import { ProfileConfig } from '@/types/profile';
import { INITIAL_PROFILE } from '@/lib/defaultProfile';
import { compileMarkdown } from '@/utils/markdownCompiler';
import { ProfileAnalyzer } from './ProfileAnalyzer';
import { CardStudio } from './CardStudio';
import { ReadmeCanvas } from './ReadmeCanvas';
import Link from 'next/link';
import { ArrowLeft, Palette, Sparkles, Code2, FileText, SunMoon } from 'lucide-react';

interface StudioLayoutProps {
  onBackToLanding: () => void;
}

export const StudioLayout: React.FC<StudioLayoutProps> = ({ onBackToLanding }) => {
  const [config, setConfig] = useState<ProfileConfig>(INITIAL_PROFILE);
  const [themeId, setThemeId] = useState<string>('minimalist-dark');
  const [dualMode, setDualMode] = useState<boolean>(false);
  const [markdown, setMarkdown] = useState<string>('');
  const [origin, setOrigin] = useState<string>('');

  const themes = [
    { id: 'minimalist-dark', name: 'Midnight Glass' },
    { id: 'cyberpunk', name: 'Neon Aurora' },
    { id: 'sticker-bomb', name: 'Solar Frost' },
  ];

  useEffect(() => {
    setOrigin(window.location.origin);
    const savedConfig = localStorage.getItem('gitcraft_config');
    const savedTheme = localStorage.getItem('gitcraft_studio_theme');
    if (savedConfig) {
      try {
        setConfig(JSON.parse(savedConfig));
      } catch {
        // ignore invalid stored JSON
      }
    }
    if (savedTheme) setThemeId(savedTheme);
  }, []);

  useEffect(() => {
    const compiled = compileMarkdown(config, themeId, origin, { dualMode });
    setMarkdown(compiled);
    localStorage.setItem('gitcraft_config', JSON.stringify(config));
    localStorage.setItem('gitcraft_studio_theme', themeId);
  }, [config, themeId, origin, dualMode]);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ color: 'var(--text-primary)' }}
    >
      {/* Floating Glass Studio Toolbar */}
      <header className="glass-panel rounded-3xl mx-4 mt-4 px-5 py-3.5 flex flex-col md:flex-row justify-between items-center gap-4 z-10">
        <div className="flex items-center gap-3.5">
          <button
            onClick={onBackToLanding}
            aria-label="Back to landing"
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all"
            style={{
              border: '1px solid var(--border-light)',
              backgroundColor: 'var(--bg-secondary)',
              color: 'var(--text-muted)',
              cursor: 'pointer',
            }}
          >
            <ArrowLeft size={16} />
          </button>
          <div>
            <h2
              className="text-lg font-semibold tracking-tight flex items-center gap-2"
              style={{ color: 'var(--text-primary)' }}
            >
              <Sparkles size={16} style={{ color: 'var(--accent)' }} /> Card Studio
            </h2>
            <p className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
              Open Access · Live Preview &amp; Export
            </p>
          </div>
        </div>

        {/* Navigation + Theme Switcher */}
        <div className="flex items-center gap-2.5 flex-wrap justify-center">
          <Link
            href="/cards/svg"
            className="glass-pill flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium transition-all"
            style={{ color: 'var(--accent)' }}
          >
            <Code2 size={13} />
            SVG Cards
          </Link>
          <Link
            href="/templates"
            className="glass-pill flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium transition-all"
            style={{ color: 'var(--accent)' }}
          >
            <FileText size={13} />
            Templates
          </Link>
          <button
            type="button"
            onClick={() => setDualMode((v) => !v)}
            title="Emit GitHub <picture> dark/light SVG embeds"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium transition-all"
            style={{
              color: dualMode ? 'var(--text-inverse)' : 'var(--text-muted)',
              backgroundColor: dualMode ? 'var(--accent)' : 'var(--bg-secondary)',
              border: '1px solid var(--border-light)',
              cursor: 'pointer',
            }}
          >
            <SunMoon size={13} />
            {dualMode ? 'Dual Mode On' : 'Dual Mode'}
          </button>

          <div className="glass-panel rounded-full flex items-center gap-2 px-3 py-1.5">
            <Palette size={14} style={{ color: 'var(--accent)' }} />
            <div className="flex gap-1">
              {themes.map((t) => {
                const active = themeId === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setThemeId(t.id)}
                    className="px-3 py-1 rounded-full text-[11px] font-medium transition-all"
                    style={{
                      color: active ? 'var(--text-inverse)' : 'var(--text-muted)',
                      backgroundColor: active ? 'var(--accent)' : 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    {t.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Main Studio Split-Pane */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-2 p-4 sm:p-6 gap-6 overflow-hidden">
        {/* Left: Editor */}
        <div className="flex flex-col gap-6 overflow-y-auto max-h-[calc(100vh-140px)] pr-1">
          <ProfileAnalyzer config={config} onChange={setConfig} />
          <CardStudio config={config} onChange={setConfig} />
        </div>
        {/* Right: Preview */}
        <div className="max-h-[calc(100vh-140px)]">
          <ReadmeCanvas config={config} markdown={markdown} themeId={themeId} dualMode={dualMode} />
        </div>
      </main>
    </div>
  );
};
