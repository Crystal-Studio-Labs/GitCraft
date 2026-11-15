'use client';

import React, { useState, useEffect } from 'react';
import { ProfileConfig } from '@/types/profile';
import { INITIAL_PROFILE } from '@/lib/defaultProfile';
import { compileMarkdown } from '@/utils/markdownCompiler';
import { ProfileAnalyzer } from './ProfileAnalyzer';
import { CardStudio } from './CardStudio';
import { ReadmeCanvas } from './ReadmeCanvas';
import Link from 'next/link';
import { useSession, signIn } from 'next-auth/react';
import { ArrowLeft, Palette, Sparkles, Code2, FileText, Github, Lock } from 'lucide-react';

interface StudioLayoutProps {
  onBackToLanding: () => void;
}

export const StudioLayout: React.FC<StudioLayoutProps> = ({ onBackToLanding }) => {
  const [config, setConfig] = useState<ProfileConfig>(INITIAL_PROFILE);
  const [themeId, setThemeId] = useState<string>('minimalist-dark');
  const [markdown, setMarkdown] = useState<string>('');

  const themes = [
    { id: 'minimalist-dark', name: 'Minimalist Dark' },
    { id: 'cyberpunk', name: 'Cyberpunk Neon' },
    { id: 'sticker-bomb', name: 'Sticker Bomb' },
  ];

  useEffect(() => {
    const savedConfig = localStorage.getItem('gitcraft_config');
    const savedTheme = localStorage.getItem('gitcraft_studio_theme');
    if (savedConfig) {
      try { setConfig(JSON.parse(savedConfig)); } catch (e) {}
    }
    if (savedTheme) setThemeId(savedTheme);
  }, []);

  useEffect(() => {
    const compiled = compileMarkdown(config, themeId);
    setMarkdown(compiled);
    localStorage.setItem('gitcraft_config', JSON.stringify(config));
    localStorage.setItem('gitcraft_studio_theme', themeId);
  }, [config, themeId]);

  const { data: session } = useSession();
  const isLoggedIn = !!session?.user;

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      {/* Sign-in Banner */}
      {!isLoggedIn && (
        <div
          className="px-6 py-3 flex items-center justify-between flex-wrap gap-3"
          style={{ borderBottom: '2px solid var(--accent)', backgroundColor: 'var(--accent-light)' }}
        >
          <div className="flex items-center gap-3">
            <Lock size={14} style={{ color: 'var(--accent)' }} />
            <span className="text-xs font-mono" style={{ color: 'var(--text-primary)' }}>
              <strong>Browse freely.</strong> Sign in to save your work, copy code, and export files.
            </span>
          </div>
          <button
            onClick={() => signIn('github', { callbackUrl: '/cards' })}
            className="flex items-center gap-2 px-4 py-1.5 text-[11px] font-black font-archivo uppercase tracking-wider transition-all"
            style={{ backgroundColor: '#24292e', color: '#ffffff', border: '2px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}
          >
            <Github size={14} /> Sign In
          </button>
        </div>
      )}

      {/* Top Studio Toolbar */}
      <header
        className="px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4 z-10"
        style={{ borderBottom: '2px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}
      >
        <div className="flex items-center gap-4">
          <button
            onClick={onBackToLanding}
            className="p-2 transition-all"
            style={{
              border: '2px solid var(--border-color)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-muted)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <ArrowLeft size={16} />
          </button>
          <div>
            <h2 className="text-xl font-black font-archivo tracking-wider uppercase flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <Sparkles size={18} style={{ color: 'var(--accent)' }} /> Card Studio
            </h2>
            <p className="text-[10px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>Live Preview Mode</p>
          </div>
        </div>

        {/* Theme Switcher + SVG Cards Link */}
        <div className="flex items-center gap-3">
          <Link
            href="/cards/svg"
            className="flex items-center gap-1.5 px-3 py-2 text-[10px] font-mono font-semibold uppercase tracking-wider transition-all"
            style={{
              color: 'var(--accent)',
              border: '2px solid var(--accent)',
              backgroundColor: 'var(--accent-light)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <Code2 size={12} />
            SVG Cards
          </Link>
          <Link
            href="/templates"
            className="flex items-center gap-1.5 px-3 py-2 text-[10px] font-mono font-semibold uppercase tracking-wider transition-all"
            style={{
              color: 'var(--accent)',
              border: '2px solid var(--accent)',
              backgroundColor: 'var(--accent-light)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <FileText size={12} />
            Templates
          </Link>
          <div
            className="flex items-center gap-3 p-2"
            style={{ border: '2px solid var(--border-color)', backgroundColor: 'var(--bg-card)' }}
          >
            <Palette size={16} style={{ color: 'var(--accent)' }} />
            <span className="font-archivo text-xs font-black uppercase mr-2" style={{ color: 'var(--text-muted)' }}>Theme:</span>
          <div className="flex gap-1">
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => setThemeId(t.id)}
                className="px-3 py-1 font-black font-archivo text-[10px] uppercase transition-all"
                style={{
                  color: themeId === t.id ? 'var(--text-inverse)' : 'var(--text-muted)',
                  backgroundColor: themeId === t.id ? 'var(--accent)' : 'var(--bg-primary)',
                  border: '2px solid var(--border-color)',
                  boxShadow: themeId === t.id ? 'var(--shadow-sm)' : 'none',
                }}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>
        </div>
      </header>

      {/* Main Studio Split-Pane */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-2 p-6 gap-6 overflow-hidden">
        {/* Left: Editor */}
        <div className="flex flex-col gap-6 overflow-y-auto max-h-[calc(100vh-140px)] pr-2">
          <ProfileAnalyzer config={config} onChange={setConfig} />
          <CardStudio config={config} onChange={setConfig} />
        </div>
        {/* Right: Preview */}
        <div className="max-h-[calc(100vh-140px)]">
          <ReadmeCanvas config={config} markdown={markdown} themeId={themeId} />
        </div>
      </main>
    </div>
  );
};
